/* Luz de los escenarios de la cadena. Cada oficina se dibuja como pixel art en dos lienzos a la vez: el color y un
   mapa de material (altura, brillo y luz propia). Un sombreador WebGL calcula con ellos, pixel por pixel:
   relieve (normal mapping) con grano procedural, rugosidad, oclusión ambiental, sombras direccionales suaves,
   luces que se mueven, luz que atraviesa hojas y cortinas, reflejo del piso, rayos de ventana con polvo, niebla y
   resplandor. Todo queda en los mismos pixeles gruesos del dibujo. Si el equipo no tiene WebGL, o va lento, se ve el
   dibujo de siempre. Nada se descarga: es código del juego. */
import {store} from '../../core/store.js';
import {Pen,hash} from '../../cinematics/art/pen.js';

/* ---------- a pen that also writes the material ---------- */
const b2=v=>Math.max(0,Math.min(255,Math.round(v*255))),grey=(z,g,e)=>`rgb(${b2(z)},${b2(g)},${b2(e)})`;
const LUM=c=>{if(typeof c!=='string'||c[0]!=='#')return .5;const h=c.length===4?c.replace(/[0-9a-f]/gi,x=>x+x):c;return (parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5,7),16)*.11)/255};
export class LuxPen extends Pen{
 /* c = colour, g = material, e = small picture of what shines (for the glow) */
 constructor(c,g,u,e=null,es=1){super(c,u);this.g=g;this.e=e;this.es=es;this.m={z:.2,gl:.12,em:0}}
 /* the things drawn inside fn have this material: z = how near (0 back wall … 1 front), gl = gloss, em = own light */
 mat(z,gl,em,fn){const o=this.m;this.m={z:z??o.z,gl:gl??o.gl,em:em??o.em};try{fn()}finally{this.m=o}}
 clip(x,y,w,h,fn){const g=this.g;g.save();g.setTransform(this.c.getTransform());g.beginPath();g.rect(x,y,w,h);g.clip();try{super.clip(x,y,w,h,fn)}finally{g.restore()}}
 _g(){const g=this.g;g.setTransform(this.c.getTransform());g.globalAlpha=this.c.globalAlpha>.5?1:0;return g}
 r(x,y,w,h,col){super.r(x,y,w,h,col);if(!w||!h)return;const g=this._g();if(!g.globalAlpha)return;const m=g.getTransform();if(m.b||m.c){g.fillStyle=grey(this.m.z,this.m.gl,this.m.em);g.fillRect(x,y,w,h);return}
  let x0=Math.round(m.a*x+m.e),x1=Math.round(m.a*(x+w)+m.e),y0=Math.round(m.d*y+m.f),y1=Math.round(m.d*(y+h)+m.f);if(x1===x0)x1++;if(y1===y0)y1++;
  const ex=this.e;if(ex&&(this.m.em>.3||x1-x0>6||y1-y0>6)){const s=this.es;ex.fillStyle=this.m.em>.3?col:'#000';ex.fillRect(Math.min(x0,x1)*s,Math.min(y0,y1)*s,Math.abs(x1-x0)*s,Math.abs(y1-y0)*s)}
  g.setTransform(1,0,0,1,0,0);g.fillStyle=grey(this.m.z+(LUM(col)-.5)*.035,this.m.gl,this.m.em);g.fillRect(Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0),Math.abs(y1-y0))}
 poly(pts,col){super.poly(pts,col);const g=this._g();if(!g.globalAlpha)return;g.fillStyle=grey(this.m.z,this.m.gl,this.m.em);g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
 grad(x,y,w,h,st,hz){super.grad(x,y,w,h,st,hz);const g=this._g();if(!g.globalAlpha)return;g.fillStyle=grey(this.m.z,this.m.gl,this.m.em);g.fillRect(x,y,w,h)}
}

/* ---------- the shader ---------- */
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,M,E;uniform vec2 R;uniform float P,T,FL,FR,FOG,AMB,DAY,Q;uniform vec3 SUN,SC,AC;uniform vec4 L[6];uniform vec4 LC[6];uniform vec4 WN;uniform vec2 MO;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.27+ns(p*4.1+3.)*.15;}
vec3 tx(vec2 p){return texture2D(A,vec2(p.x,R.y-p.y)/R).rgb;}
vec3 mt(vec2 p){return texture2D(M,vec2(p.x,R.y-p.y)/R).rgb;}
float ht(vec2 p){vec3 m=mt(p);return m.r+(ns(p/P*1.7)-.5)*.02*(1.-m.g);}
/* the drawing is read at the screen's own pixels, so slow things glide instead of jumping one thick pixel at a time */
void main(){vec2 p=(floor(vec2(v.x,1.-v.y)*R)+.5);
 float z0=mt(p).r;p+=MO*(z0-.45)*P*3.;p=floor(p)+.5;p=clamp(p,vec2(.5),R-.5);
 vec3 m=mt(p),al=tx(p);al=pow(al,vec3(2.2));float h=m.r,gl=m.g,em=m.b;vec2 e=vec2(P,0.);
 float hx=ht(p+e)-ht(p-e),hy=ht(p+e.yx)-ht(p-e.yx),bx=mt(p+e*3.).r-mt(p-e*3.).r,by=mt(p+e.yx*3.).r-mt(p-e.yx*3.).r;
 vec3 n=normalize(vec3(-(hx*3.2+bx*1.5),-(hy*3.2+by*1.5),1.));
 float floorK=smoothstep(FL-P,FL+P,p.y)*step(h,.62);n=normalize(mix(n,normalize(vec3(n.x,-.75,.62)),floorK*.8));
 float ao=0.;for(int i=0;i<8;i++){float a=float(i)*.785+h1(floor(p/P))*.6;vec2 d=vec2(cos(a),sin(a));ao+=max(0.,mt(p+d*P*3.).r-h-.03)*.9+max(0.,mt(p+d*P*8.).r-h-.05)*.55;}ao=clamp(1.-ao*.42,.3,1.);
 float sh=1.;vec2 sd=normalize(-SUN.xy)*P;for(int i=1;i<14;i++){float k=float(i)*1.5;float o=mt(p-sd*k).r-h-k*.011;sh=min(sh,1.-smoothstep(0.,.1,o)*(1.-k/24.));}
 float nl=max(0.,dot(n,normalize(SUN)));vec3 li=AC*AMB*ao*(.82+.18*n.y*-1.)+SC*nl*mix(.18,1.,sh);
 if(WN.z>0.&&p.y>FL&&h<.6){vec2 w0=vec2(p.x+SUN.x*(p.y-FL)*1.7,0.);float pool=smoothstep(WN.x,WN.x+P*8.,w0.x)*(1.-smoothstep(WN.x+WN.z-P*8.,WN.x+WN.z,w0.x))*(1.-smoothstep(FL,R.y,p.y)*.55);pool*=.6+.4*step(.12,fract((w0.x-WN.x)/WN.z*4.));li+=SC*DAY*pool*.55*sh;}
 vec3 V=vec3(0.,0.,1.),H=normalize(normalize(SUN)+V);float sp=pow(max(0.,dot(n,H)),mix(6.,60.,gl))*gl*sh;vec3 spc=SC*sp*.9;
 float leaf=smoothstep(.02,.12,al.g-max(al.r,al.b))*(1.-em);
 for(int i=0;i<6;i++){if(LC[i].a<=0.)continue;vec3 d=vec3(L[i].xy-p,(L[i].z-h)*P*42.+P*10.);float ds=length(d)/(L[i].w);vec3 l=normalize(d);float at=max(0.,1.-ds);at*=at;
  float so=0.;vec2 st=(L[i].xy-p)/9.;for(int j=1;j<7;j++){float o=mt(p+st*float(j)*.55).r-mix(h,L[i].z,float(j)/14.)-.06;so=max(so,smoothstep(0.,.16,o)*.6);}
  float df=max(0.,dot(n,l));li+=LC[i].rgb*LC[i].a*at*(df*(1.-so)+.18+leaf*.5*max(0.,-l.z+.6));vec3 h2=normalize(l+V);spc+=LC[i].rgb*LC[i].a*at*pow(max(0.,dot(n,h2)),mix(8.,70.,gl))*gl*1.3*(1.-so);}
 li+=leaf*SC*.38*(1.-nl)*vec3(.9,1.15,.5);
 vec3 c=al*li+spc;
 if(p.y>FL&&h<.62&&FR>0.){float dy=p.y-FL;float rf=gl*FR;vec2 q=vec2(p.x+(ns(vec2(p.x*.05/P,p.y*.35/P))-.5)*P*5.,FL-dy*1.35);vec3 rr=vec3(0.);for(int i=-1;i<2;i++)for(int j=0;j<2;j++)rr+=pow(tx(q+vec2(float(i)*(1.+dy*.06),-float(j)*(1.+dy*.09))*P*1.4),vec3(2.2));rr/=6.;c+=rr*rf*(.62-.4*dy/max(1.,R.y-FL))*(AC*AMB+SC*.5);}
 c+=al*em*(1.9+.12*sin(T*7.+p.x));
 vec3 bl=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*2.399,r=P*(3.+float(i)*2.6);vec2 q=p+vec2(cos(a),sin(a))*r;bl+=texture2D(E,vec2(q.x,R.y-q.y)/R).rgb*(1.-float(i)*.06);}bl*=bl*.0083;c+=bl*mix(1.5,.55,DAY);
 /* shafts of light from the window, with dust */
 if(WN.z>0.&&DAY>.02){vec2 d=normalize(vec2(-SUN.x,1.15));float s=(p.y-WN.y)/d.y;float x=p.x-d.x*s;float in1=smoothstep(WN.x-P*3.,WN.x+P*5.,x)*(1.-smoothstep(WN.x+WN.z-P*5.,WN.x+WN.z+P*3.,x))*step(WN.y,p.y);
  float band=.55+.45*smoothstep(.35,.65,ns(vec2(x/P*.09,3.)+T*.02));float sf=in1*band*exp(-max(0.,p.y-WN.y-WN.w)/(R.y*.42))*(.55+.45*fbm(p/P*.05+vec2(T*.05,-T*.03)));
  vec2 du=p/P*.33+vec2(T*.13,T*.07);vec2 id=floor(du);float dot1=step(.965,h1(id))*smoothstep(.45,.0,length(fract(du)-.5))*(.5+.5*sin(T*1.3+h1(id+3.)*40.));
  c+=SC*DAY*sf*(.12+dot1*.45)*(1.-em)*step(h,.98);}
 float fg=FOG*fbm(p/P*vec2(.022,.05)+vec2(T*.035,0.))*(1.-h)*smoothstep(R.y*.15,R.y*.9,p.y+R.y*.2);c=mix(c,(AC*AMB+SC*.35)*.62,clamp(fg,0.,.6));
 c=c*(1.+c*.16)/(1.+c*.58);float gy=dot(c,vec3(.3,.59,.11));c=max(vec3(0.),mix(vec3(gy),c,1.18));c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.28);c=pow(max(c,0.),vec3(1./2.2));
 float vg=smoothstep(1.25,.35,length((v-.5)*vec2(1.25,1.1)));c*=mix(.8,1.,vg);c+=(h1(floor(p/P)+floor(T*8.))-.5)*.012;
 gl_FragColor=vec4(c,1.);}`;
let GL=null;
function init(){if(GL!==null)return GL;GL=false;if(typeof document==='undefined')return GL;
 try{const cv=document.createElement('canvas'),g=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!g)return GL;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o};
  const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw new Error('link');g.useProgram(pr);
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  const tex=i=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);return t};
  const U={};['A','M','E','R','P','T','FL','FR','FOG','AMB','DAY','Q','SUN','SC','AC','L','LC','WN','MO'].forEach(k=>U[k]=g.getUniformLocation(pr,k));tex(0);tex(1);{const t=tex(2);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)}g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);
  const mk=()=>{const c=document.createElement('canvas');return [c,c.getContext('2d')]};
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();GL=false});
  GL={cv,g,U,a:mk(),m:mk(),e:mk(),e2:mk()}}catch(e){console.warn('lux',e);GL=false}return GL}
const rgb=c=>{const h=c.replace('#','');return [0,2,4].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2))};
/* is there light to compute, and does this device keep up? (the student can also turn it off with reduced motion: still picture) */
const PERF={ms:0,n:0,s:1,off:false};
export const luxOn=()=>!store.NOLUX&&!PERF.off&&!!init();
const mouse={x:0,y:0,sx:0,sy:0};
if(typeof document!=='undefined')document.addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1},{passive:true});

/* One lit frame. draw(p,{W,H,t,now,k}) paints the scene in a world H units high; look(o) says where the light comes from:
   {floor,reflect,fog,amb,ambient,sun:[x,y,z],sunCol,day,win:[x,y,w,h],lights:[{x,y,z,r,col,k}]}, all in world units. */
export function luxFrame(draw,look,{Wp,Hp,H=90,t=0,now=null,still=false}){const G=init();if(!G)return null;
 const s=PERF.s,w=Math.max(2,Math.min(1500,Math.round(Wp*s))),h=Math.max(2,Math.round(w*Hp/Wp)),z=h/H,t0=performance.now();
 const [ac,ax]=G.a,[mc,mx]=G.m;for(const c of [ac,mc,G.cv])if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const [ec,ex]=G.e,[fc,fx]=G.e2,es=.25,ew=Math.ceil(w*es),eh=Math.ceil(h*es);if(ec.width!==ew||ec.height!==eh){ec.width=ew;ec.height=eh;fc.width=Math.ceil(ew/2);fc.height=Math.ceil(eh/2)}ex.fillStyle='#000';ex.fillRect(0,0,ew,eh);
 ax.setTransform(1,0,0,1,0,0);mx.setTransform(1,0,0,1,0,0);ax.globalAlpha=mx.globalAlpha=1;ax.fillStyle='#000';ax.fillRect(0,0,w,h);mx.fillStyle=grey(.05,.1,0);mx.fillRect(0,0,w,h);ax.imageSmoothingEnabled=false;ax.setTransform(z,0,0,z,0,0);
 const o={W:w/z,H,t,now};draw(new LuxPen(ax,mx,.5,ex,es),o);const k=look(o),{g,U}=G;
 g.viewport(0,0,w,h);g.activeTexture(g.TEXTURE0);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,ac);g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,mc);fx.imageSmoothingEnabled=true;fx.drawImage(ec,0,0,fc.width,fc.height);g.activeTexture(g.TEXTURE2);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,fc);g.uniform1i(U.E,2);
 mouse.sx+=(mouse.x-mouse.sx)*.08;mouse.sy+=(mouse.y-mouse.sy)*.08;
 g.uniform1i(U.A,0);g.uniform1i(U.M,1);g.uniform2f(U.R,w,h);g.uniform1f(U.P,Math.max(1,z*.5));g.uniform1f(U.T,t);g.uniform1f(U.FL,(k.floor??999)*z);g.uniform1f(U.FR,k.reflect??.5);g.uniform1f(U.FOG,k.fog??.25);g.uniform1f(U.AMB,k.amb??.55);g.uniform1f(U.DAY,k.day??1);
 g.uniform3fv(U.SUN,k.sun||[-.6,-.8,.9]);g.uniform3fv(U.SC,rgb(k.sunCol||'#fff1d6').map(v=>v*(k.sunK??1.1)));g.uniform3fv(U.AC,rgb(k.ambient||'#c9d6ee'));
 const W4=k.win?k.win.map(v=>v*z):[0,0,0,0];g.uniform4fv(U.WN,W4);g.uniform2f(U.MO,still?0:mouse.sx,still?0:mouse.sy*.5);
 const la=new Float32Array(24),lc=new Float32Array(24);(k.lights||[]).slice(0,6).forEach((l,i)=>{la.set([l.x*z,l.y*z,l.z??.8,l.r*z],i*4);lc.set([...rgb(l.col||'#ffd9a0'),l.k??1],i*4)});g.uniform4fv(U.L,la);g.uniform4fv(U.LC,lc);
 g.drawArrays(g.TRIANGLES,0,3);
 /* keeps the game smooth: smaller picture first, the plain drawing as a last resort */
 if(!still){PERF.ms+=performance.now()-t0;if(++PERF.n>=30){const a=PERF.ms/PERF.n;PERF.ms=PERF.n=0;if(a>30){if(PERF.s>.6)PERF.s-=.2;else PERF.off=true}}}
 return G.cv}
export const setLuxQuality=s=>{PERF.s=s;PERF.off=false};

/* the hour of the real day tints every office: 0 night … 1 day, and how golden it is */
export function hourOf(now){const d=now||new Date(),h=d.getHours()+d.getMinutes()/60,day=Math.max(0,Math.min(1,Math.min((h-5.3)/1.6,(18.6-h)/1.4))),gold=Math.max(0,1-Math.min(Math.abs(h-6.4),Math.abs(h-17.4))/1.5);return {day,gold,h}}
const lerp=(a,b,k)=>a+(b-a)*k,mixc=(a,b,k)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],k)).toString(16).padStart(2,'0')).join('')};
/* the usual sun, sky and lamps for a room with a window on the left (side=-1) or on the right (side=1) */
export function roomLight(now,{side=-1,win=null,floor=70,lamps=[],reflect=.5,fog=.22,warm='#ffcf8f'}={}){const {day,gold}=hourOf(now);
 return {floor,reflect,fog:fog*(1+gold*.5),amb:lerp(.47,.54,day),ambient:mixc(mixc('#6f7fb8','#cfdcf2',day),'#f0cfae',gold*.45),sun:[side*.75,-.75,.85],sunCol:mixc(mixc('#8fa6e0','#fff3dc',day),'#ffb060',gold*.75),sunK:lerp(.34,1.5,day),day:Math.max(.12,day),win,
  lights:lamps.map(l=>({col:warm,z:.85,...l,k:(l.k??1)*lerp(1.95,l.always?1:.55,day)}))}}

/* a lit copy of a scene for the cinematics (they move the camera over it) */
const SETS={};
export function litSet(key,draw,look,{W,H=90,t,now}){if(!luxOn())return null;const S=SETS[key]||(SETS[key]={cv:document.createElement('canvas'),t:-9});
 if(Math.abs(t-S.t)>.012||!S.cv.width){const Wp=Math.min(2160,Math.round(W*4)),Hp=Math.round(Wp*H/W),f=luxFrame(draw,look,{Wp,Hp,H,t,now,still:true});if(!f)return null;if(S.cv.width!==f.width||S.cv.height!==f.height){S.cv.width=f.width;S.cv.height=f.height}S.cv.getContext('2d').drawImage(f,0,0);S.t=t}
 return S.cv}
export {hash};
