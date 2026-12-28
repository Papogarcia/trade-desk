/* Luz sobre el cuadro terminado, para las escenas que se dibujan en un solo lienzo: el lobby, los niveles 1 y 2, el
   lobby de la cadena, las cinemáticas de la historia y la oficina de Juan. Las oficinas de la cadena usan lux.js, que
   además sabe la altura de cada cosa; aquí el relieve se saca del propio dibujo. Un sombreador agrega, en los mismos
   pixeles gruesos: relieve y grano, oclusión en los rincones, luces que alumbran lo que tienen cerca (las mismas que la
   escena ya dibuja con glow), rayos de sol, niebla que se mueve, reflejo del piso mojado o encerado y resplandor.
   Sin WebGL, con el equipo lento o en las pruebas, se ve el dibujo de siempre. */
import {store} from '../../core/store.js';
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const N=10;
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,E;uniform vec2 R;uniform float P,T,FL,FR,FOG,HZ,DAY,BUMP,RAY,BLM,GRD;uniform vec3 SUN,SC,FC;uniform float CLD,CON;uniform vec4 GC;uniform vec4 L[${N}];uniform vec4 LC[${N}];
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.27+ns(p*4.1+3.)*.15;}
vec3 tx(vec2 p){return texture2D(A,vec2(p.x,R.y-p.y)/R).rgb;}
vec3 sm(vec2 p){return texture2D(E,vec2(p.x,R.y-p.y)/R).rgb;}
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){vec2 p=vec2(v.x,1.-v.y)*R;vec3 s=tx(p),al=pow(s,vec3(2.2));float l0=lu(s);vec2 e=vec2(P,0.);
 /* relief taken from the drawing: small edges, and the wider shape from the blurred copy */
 float gx=lu(tx(p+e))-lu(tx(p-e)),gy=lu(tx(p+e.yx))-lu(tx(p-e.yx)),bx=lu(sm(p+e*4.))-lu(sm(p-e*4.)),by=lu(sm(p+e.yx*4.))-lu(sm(p-e.yx*4.));
 float gr=(ns(p/P*.9)-.5)*.5+(ns(p/P*.23+9.)-.5);
 vec3 n=normalize(vec3(-(gx*.8+bx*1.1)*BUMP,-(gy*.8+by*1.1)*BUMP,1.));
 float sky=step(p.y,HZ);
 /* corners: darker than what surrounds them */
 float ao=0.;for(int i=0;i<6;i++){float a=float(i)*1.047+.4;vec2 d=vec2(cos(a),sin(a));ao+=max(0.,lu(tx(p+d*P*3.))-l0-.05)+max(0.,lu(sm(p+d*P*9.))-l0-.04)*.7;}ao=clamp(1.-ao*.16,.72,1.);
 float nl=dot(n,normalize(SUN))/max(.2,normalize(SUN).z);
 vec3 li=vec3(ao)*(1.+gr*.09*(1.-sky*.8))+SC*(nl-1.)*.55*(1.-sky*.7);
 vec3 c=al*max(li,vec3(.12));
 float haze=0.;vec3 hz=vec3(0.);
 for(int i=0;i<${N};i++){if(LC[i].a<=0.)continue;vec2 d=L[i].xy-p;float ds=length(d)/L[i].z,at=max(0.,1.-ds);at*=at;vec3 ld=normalize(vec3(d,L[i].z*.35));float fl=1.+.05*sin(T*5.+L[i].x);
  c+=al*LC[i].rgb*LC[i].a*at*max(0.,dot(n,ld))*1.7*fl*(1.-sky*.75);hz+=LC[i].rgb*LC[i].a*at*.035*(.6+fbm(p/P*.03+T*.04));}
 /* warm on the side of the sun, cool away from it; shadows of the clouds cross the ground */
 {float w=smoothstep(-.1,1.1,.5+(v.x-.5)*sign(SUN.x));c*=mix(vec3(.93,.97,1.07),vec3(1.09,1.02,.92),w*DAY+.5*(1.-DAY));float cs=smoothstep(.5,.72,fbm(vec2(p.x/P*.0055+T*.02,(p.y-HZ)/P*.022)))*(1.-sky)*smoothstep(HZ,HZ+P*30.,p.y);c*=1.-cs*CLD*vec3(.42,.36,.27);}
 /* polished or wet floor */
 if(FR>0.&&p.y>FL){float dy=p.y-FL;vec2 q=vec2(p.x+(ns(vec2(p.x*.06/P,p.y*.4/P+T*.2))-.5)*P*4.,FL-dy*1.2);vec3 rr=pow(sm(q),vec3(2.2))*.6+pow(tx(q),vec3(2.2))*.4;float pud=mix(1.,smoothstep(.42,.62,fbm(p/P*vec2(.012,.05))),.55);float dc=max(length(s-GC.rgb),length(sm(p)-GC.rgb)*.8);float k=FR*(GC.a>0.?1.-smoothstep(.12,.24,dc):1.)*pud*(1.-dy/max(1.,R.y-FL)*.5);c=c*(1.-.3*k)+rr*k*.6*(.35+smoothstep(.12,.75,lu(rr))*1.1);}
 /* glow of what shines, and rays that come from the sun */
 vec3 bl=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*2.399,r=P*(2.5+float(i)*2.4);vec3 b=sm(p+vec2(cos(a),sin(a))*r);bl+=b*smoothstep(.62,1.,lu(b))*(1.-float(i)*.06);}c+=pow(bl/12.,vec3(1.6))*BLM;
 if(RAY>0.){vec2 sp=vec2(R.x*(.5+SUN.x*.55),HZ*.18),d=(p-sp)/14.;vec3 ry=vec3(0.);float w=1.;vec2 q=p;for(int i=0;i<14;i++){q-=d*.85;vec3 b=sm(q);ry+=b*smoothstep(.6,.95,lu(b))*w*step(q.y,HZ);w*=.93;}c+=SC*ry/14.*RAY*(.7+.3*ns(p/P*.02+T*.05));}
 c+=hz;
 /* fog that drifts, thicker near the horizon and the ground */
 float f=FOG*fbm(p/P*vec2(.016,.045)+vec2(T*.03,0.))*exp(-abs(p.y-HZ)/(R.y*GRD));c=mix(c,FC*(.55+.45*lu(c)+.25*DAY),clamp(f,0.,.5));
 c=pow(max(c,0.),vec3(1./2.2));float g=lu(c);c=mix(vec3(g),c,1.18);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),CON);
 float vg=smoothstep(1.3,.4,length((v-.5)*vec2(1.2,1.05)));c*=mix(.86,1.,vg);c+=(h1(p+floor(T*8.))-.5)*.012;
 gl_FragColor=vec4(c,1.);}`;
let G=null;
function init(){if(G!==null)return G;G=false;if(typeof document==='undefined')return G;
 try{const cv=document.createElement('canvas'),g=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!g)return G;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o};
  const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw new Error('link');g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  [g.NEAREST,g.LINEAR].forEach((f,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const [k,v] of [[g.TEXTURE_MIN_FILTER,f],[g.TEXTURE_MAG_FILTER,f],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v)});g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);
  const U={};['A','E','R','P','T','FL','FR','FOG','HZ','DAY','BUMP','RAY','BLM','GRD','SUN','SC','FC','L','LC','CLD','CON','GC'].forEach(k=>U[k]=g.getUniformLocation(pr,k));
  const s1=document.createElement('canvas'),s2=document.createElement('canvas');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();G=false});
  G={cv,g,U,s1,s2,x1:s1.getContext('2d'),x2:s2.getContext('2d')}}catch(e){console.warn('relight',e);G=false}return G}
const lin=v=>Math.pow(v/255,2.2);
const RGB={};
function rgb(c){if(RGB[c])return RGB[c];let o=[255,230,190];if(typeof c==='string'){if(c[0]==='#'){const h=c.length===4?c.slice(1).replace(/./g,x=>x+x):c.slice(1);o=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))}else{const m=c.match(/[\d.]+/g);if(m)o=m.slice(0,3).map(Number)}}return RGB[c]=o.map(lin)}
/* the lamps of the frame: glow() of scene/hd.js and of the cinematics' pen write them here, in canvas pixels */
export const LAMPS=[];
export const lampsStart=()=>{LAMPS.length=0};
export const lamp=(x,y,r,col,a)=>{if(LAMPS.length<400)LAMPS.push([x,y,r,col,a])};
const PERF={ms:0,n:0,off:false};
export const relightOn=()=>!store.NOLUX&&!PERF.off&&!!init();
/* lights the picture already drawn on cv, in place. k: {px: size of an art pixel, t, floor, reflect, fog, fogCol, horizon,
   sun:[x,y,z], sunCol, sunK, day, bump, rays, bloom, ground, lampK}; lengths in canvas pixels */
export function relight(cv,k={}){if(!relightOn())return false;const {g,U,x1,x2,s1,s2}=G,w=cv.width,h=cv.height;if(w<4||h<4)return false;const t0=performance.now();
 if(G.cv.width!==w||G.cv.height!==h){G.cv.width=w;G.cv.height=h}
 const a=Math.ceil(w/6),b=Math.ceil(h/6);if(s1.width!==a||s1.height!==b){s1.width=a;s1.height=b;s2.width=Math.ceil(a/1.5);s2.height=Math.ceil(b/1.5)}x1.imageSmoothingEnabled=x2.imageSmoothingEnabled=true;x1.drawImage(cv,0,0,a,b);x2.drawImage(s1,0,0,s2.width,s2.height);
 g.viewport(0,0,w,h);g.activeTexture(g.TEXTURE0);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,cv);g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,s2);
 g.uniform1i(U.A,0);g.uniform1i(U.E,1);g.uniform2f(U.R,w,h);const f=(n,v)=>g.uniform1f(U[n],v);
 f('P',Math.max(1,k.px||2));f('T',k.t||0);f('FL',k.floor??h*2);f('FR',k.reflect||0);f('FOG',k.fog||0);f('HZ',k.horizon||0);f('DAY',k.day??1);f('BUMP',k.bump??1);f('RAY',k.rays||0);f('BLM',k.bloom??.8);f('GRD',k.ground??.22);f('CLD',k.clouds||0);f('CON',k.contrast??.35);
 g.uniform3fv(U.SUN,k.sun||[-.5,-.7,.8]);g.uniform3fv(U.SC,rgb(k.sunCol||'#fff1d6').map(v=>v*(k.sunK??1)));g.uniform3fv(U.FC,rgb(k.fogCol||'#cdd8e6'));
 /* the colour of the ground (the most common one near the bottom): what stands on it does not reflect */
 if(k.wetGround){if(!G.gc||G.gw!==w||++G.gn>24){G.gn=0;G.gw=w;const y=Math.floor(s2.height*k.wetGround),d=x2.getImageData(0,y,s2.width,2).data,q={};let best=null;for(let i=0;i<d.length;i+=4){const id=(d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4),o=q[id]||(q[id]=[0,0,0,0]);o[0]+=d[i];o[1]+=d[i+1];o[2]+=d[i+2];o[3]++;if(!best||o[3]>best[3])best=o}const c=best.slice(0,3).map(v=>v/best[3]/255);G.gc=G.gc?G.gc.map((v,i)=>v+(c[i]-v)*.5):c}g.uniform4f(U.GC,...G.gc,1)}else g.uniform4f(U.GC,0,0,0,0);
 const la=new Float32Array(N*4),lc=new Float32Array(N*4),lk=k.lampK??1;
 LAMPS.map(l=>[l,l[2]*Math.min(1,l[4])]).filter(l=>l[1]>1&&l[0][0]>-l[0][2]&&l[0][0]<w+l[0][2]).sort((p,q)=>q[1]-p[1]).slice(0,N).forEach(([l],i)=>{la.set([l[0],l[1],l[2]*2.1,0],i*4);lc.set([...rgb(l[3]),Math.min(1,l[4])*lk],i*4)});
 g.uniform4fv(U.L,la);g.uniform4fv(U.LC,lc);g.drawArrays(g.TRIANGLES,0,3);
 const c=cv.getContext('2d');c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.imageSmoothingEnabled=false;c.drawImage(G.cv,0,0);c.restore();
 if(!store.RM){PERF.ms+=performance.now()-t0;if(++PERF.n>=40){if(PERF.ms/PERF.n>26&&!window.__LUX)PERF.off=true;PERF.ms=PERF.n=0}}
 return true}
