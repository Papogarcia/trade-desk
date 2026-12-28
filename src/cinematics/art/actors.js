/* Biblioteca común de personajes, animales y máquinas, en pixel art. La usan las cinemáticas, las oficinas de la cadena
   y (con hdPen) las escenas viejas, así todos los mundos comparten los mismos personajes.
   Cada función es pura de (t, o): sin estado ni azar sin semilla. x = centro, gy = suelo, h = alto en unidades del mundo.
   f = 1 mira a la derecha, -1 a la izquierda. Con movimiento reducido (store.RM) todo queda quieto y completo. */
import {Pen,mix as mix0,hash} from './pen.js';
import {store} from '../../core/store.js';

const S=Math.sin,C=Math.cos,PI=Math.PI,TAU=PI*2,abs=Math.abs,min=Math.min,max=Math.max,rnd=Math.round;
const fr=v=>v-Math.floor(v),clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=v=>{v=clamp(v);return v*v*(3-2*v)},lerp=(a,b,k)=>a+(b-a)*k;
const clock=o=>store.RM?0:(o.t||0);

const MIX=new Map();
const mix=(a,b,k)=>{const key=a+b+k;let v=MIX.get(key);if(!v){v=mix0(a,b,k);if(MIX.size<4000)MIX.set(key,v)}return v};
const dk=(c,k=.25)=>mix(c,'#000000',k),lt=(c,k=.25)=>mix(c,'#ffffff',k);

/* a Pen over the old scenes' canvas, with their transform (scale store.HU) */
export function hdPen(){const c=store.cx,p=new Pen(c,.5),HU=store.HU||1;p.hq=HU;
 const wrap=k=>(...a)=>{c.save();c.scale(HU,HU);try{return Pen.prototype[k].apply(p,a)}finally{c.restore()}};
 for(const k of ['r','img','grad','glow','poly','text'])p[k]=wrap(k);
 p.clip=(x,y,w,h,fn)=>{c.save();c.beginPath();c.rect(x*HU,y*HU,w*HU,h*HU);c.clip();try{fn()}finally{c.restore()}};
 return p}

/* ---------- brush: local shapes rasterised into square "art pixels", one fill per shape ---------- */
const HEX=new Map();
const tone=c=>{let t=HEX.get(c);if(!t){t=[lt(c,.2),c,dk(c,.26),dk(c,.5)];HEX.set(c,t)}return t};
const LUM=c=>c[0]!=='#'||c.length<7?.5:(parseInt(c.slice(1,3),16)*.3+parseInt(c.slice(3,5),16)*.59+parseInt(c.slice(5,7),16)*.11)/255;
const byte=v=>clamp(rnd(v*255),0,255);
class Brush{
 /* (x,gy) = origin in world units, s = world units per local unit, f = mirror */
 constructor(p,x,gy,s,f=1){const m=p.c.getTransform(),hq=p.hq||1,a=m.a*hq,d=m.d*hq;this.p=p;this.x=x;this.gy=gy;this.s=s;this.f=f;
  const Q=this.Q=max(1,rnd(abs(a)*.5));this.X0=rnd(a*x+m.e);this.Y0=rnd(d*gy+m.f);this.m=m;this.kx=a*s*f/Q;this.ky=d*s/Q;this.px=s*abs(a)/Q;/* art pixels per local unit */}
 child(dx,dy,s=1,f=1){return new Brush(this.p,this.x+dx*this.s*this.f,this.gy+dy*this.s,this.s*s,this.f*f)}
 /* world position of a local point */
 wx(x){return this.x+x*this.s*this.f}
 wy(y){return this.gy+y*this.s}
 /* list = x,y,w,h in art pixels. Rows that repeat are merged, and coordinates go in the canvas's own units (no setTransform). */
 _emit(list,col){let n=list.length;if(!n)return;const p=this.p,c=p.c,Q=this.Q,m=this.m;
  let j=0;for(let i=4;i<n;i+=4){if(list[i]===list[j]&&list[i+2]===list[j+2]&&list[i+1]===list[j+1]+list[j+3])list[j+3]+=list[i+3];else{j+=4;list[j]=list[i];list[j+1]=list[i+1];list[j+2]=list[i+2];list[j+3]=list[i+3]}}n=j+4;
  const x0=(this.X0-m.e)/m.a,y0=(this.Y0-m.f)/m.d,qx=Q/m.a,qy=Q/m.d,put=g=>{for(let i=0;i<n;i+=4)g.fillRect(x0+list[i]*qx,y0+list[i+1]*qy,list[i+2]*qx,list[i+3]*qy)};
  c.fillStyle=col;put(c);
  if(p.g&&c.globalAlpha>.5){const mm=p.m,g=p.g;g.setTransform(m);g.globalAlpha=1;g.fillStyle=`rgb(${byte(mm.z+(LUM(col)-.5)*.035)},${byte(mm.gl)},${byte(mm.em)})`;put(g);
   if(p.e&&mm.em>.3){const e=p.e,k=p.es;e.fillStyle=col;for(let i=0;i<n;i+=4)e.fillRect((this.X0+list[i]*Q)*k,(this.Y0+list[i+1]*Q)*k,list[i+2]*Q*k,list[i+3]*Q*k)}}}
 poly(pts,col){const n=pts.length,X=new Array(n),Y=new Array(n);let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;
  for(let i=0;i<n;i++){const x=X[i]=pts[i][0]*this.kx,y=Y[i]=pts[i][1]*this.ky;if(y<y0)y0=y;if(y>y1)y1=y;if(x<x0)x0=x;if(x>x1)x1=x}
  const a=rnd(y0),b=rnd(y1),out=[];
  if(b<=a){out.push(rnd(x0),a,max(1,rnd(x1)-rnd(x0)),1);return this._emit(out,col)}
  for(let row=a;row<b;row++){const yy=row+.5,xs=[];for(let i=0,j=n-1;i<n;j=i++)if((Y[i]>yy)!==(Y[j]>yy))xs.push(X[i]+(yy-Y[i])*(X[j]-X[i])/(Y[j]-Y[i]));
   xs.sort((u,v)=>u-v);for(let k=0;k+1<xs.length;k+=2){const l=rnd(xs[k]),r=rnd(xs[k+1]);out.push(l,row,max(1,r-l),1)}}
  this._emit(out,col)}
 rect(x,y,w,h,col){const u=x*this.kx,v=(x+w)*this.kx,t=y*this.ky,b=(y+h)*this.ky,l=rnd(min(u,v)),a=rnd(min(t,b));this._emit([l,a,max(1,rnd(max(u,v))-l),max(1,rnd(max(t,b))-a)],col)}
 /* a single art pixel at a local point */
 dot(x,y,col,w=1,h=1){this._emit([Math.floor(x*this.kx-(w-1)/2),Math.floor(y*this.ky-(h-1)/2),w,h],col)}
 ell(x,y,rx,ry,col){const cx=x*this.kx,cy=y*this.ky,ax=abs(rx*this.kx),ay=abs(ry*this.ky),a=rnd(cy-ay),b=rnd(cy+ay),out=[];
  for(let row=a;row<b;row++){const v=(row+.5-cy)/ay,w=ax*Math.sqrt(max(0,1-v*v)),l=rnd(cx-w),r=rnd(cx+w);if(r>l)out.push(l,row,r-l,1)}
  if(!out.length)out.push(rnd(cx-.5),rnd(cy-.5),1,1);this._emit(out,col)}
 /* tapered capsule from a to b */
 cap(ax,ay,bx,by,ra,rb,col){const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,ex=dx/L,ey=dy/L;
  this.poly([[ax+nx*ra,ay+ny*ra],[bx+nx*rb,by+ny*rb],[bx+nx*rb*.6+ex*rb*.8,by+ny*rb*.6+ey*rb*.8],[bx-nx*rb*.6+ex*rb*.8,by-ny*rb*.6+ey*rb*.8],[bx-nx*rb,by-ny*rb],[ax-nx*ra,ay-ny*ra],[ax-nx*ra*.6-ex*ra*.8,ay-ny*ra*.6-ey*ra*.8],[ax+nx*ra*.6-ex*ra*.8,ay+ny*ra*.6-ey*ra*.8]],col)}
 /* a limb segment in three tones: base, shadow on the back, light on the front */
 limb(ax,ay,bx,by,ra,rb,col,full=true){this.cap(ax,ay,bx,by,ra,rb,col);if(!full)return;const t=tone(col),dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1;let nx=-dy/L,ny=dx/L;if(nx<0){nx=-nx;ny=-ny}
  const band=(k,w,c)=>this.poly([[ax+nx*ra*k,ay+ny*ra*k],[bx+nx*rb*k,by+ny*rb*k],[bx+nx*rb*(k+w),by+ny*rb*(k+w)],[ax+nx*ra*(k+w),ay+ny*ra*(k+w)]],c);
  band(-.95,.6,t[2]);band(.4,.45,t[0])}
 line(ax,ay,bx,by,w,col){const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,h=max(w,1/this.px)/2,nx=-dy/L*h,ny=dx/L*h;this.poly([[ax+nx,ay+ny],[bx+nx,by+ny],[bx-nx,by-ny],[ax-nx,ay-ny]],col)}
 mat(gl,em,fn){this.p.mat(null,gl,em,fn)}
 glow(x,y,r,col,a){this.p.glow(this.wx(x),this.wy(y),r*this.s,col,a)}
 shadow(x,w,a=.3){const p=this.p;p.alpha(a,()=>{this.ell(x,.1,w,w*.1+.4,'#0b0912');this.ell(x,.1,w*.7,w*.06+.3,'#0b0912')})}
}
/* two bones: returns the middle joint and the reachable end. bend = which side the joint sticks out (sign of x) */
function ik(ax,ay,tx,ty,l1,l2,bend){let dx=tx-ax,dy=ty-ay,d=Math.hypot(dx,dy)||.001;const m=l1+l2-.02;if(d>m){dx*=m/d;dy*=m/d;d=m}if(d<abs(l1-l2)+.1)d=abs(l1-l2)+.1;
 const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(max(0,l1*l1-a*a)),ux=dx/d,uy=dy/d;let nx=-uy,ny=ux;if(nx*bend<0||(nx===0&&ny*bend<0)){nx=-nx;ny=-ny}
 return [ax+ux*a+nx*h,ay+uy*a+ny*h,ax+dx,ay+dy]}

/* ====================================================================== people */
export const SKINS=['#e8bb98','#d9a47e','#c98e6a','#a8714e','#8a5a3c','#6b432c'];
export const HAIRS=['#2a1c14','#4a2f1e','#1c1a1e','#6b4a2e','#8a5a2a','#9a9590'];
const STRIDE=14;
/* a gait: foot under the body, planted while in stance (it moves back exactly as fast as the body advances) */
function foot(u,len){u=fr(u);if(u<.5){const v=u/.5;return [len/4-len/2*v,0,v<.15?-.28*(1-v/.15):v>.75?(v-.75)*1.6:0]}const v=(u-.5)/.5;return [-len/4+len/2*ease(v),-S(v*PI)*2.3,lerp(.5,-.28,ease(v))]}

/* every action is a set of joint targets, so two of them can be mixed. Hands are relative to the shoulder. */
function pose(act,t,seed,ph,k){
 const br=S(t*1.9+seed*2.1),sway=S(t*.37+seed*3.3),blink=fr(t/3.7+hash(seed*7+3))<.035?1:0,lw=fr(t/9.3+hash(seed*5+1)),look=lw<.18?-1:lw>.82?.6:0;
 const P={hx:sway*.45,hy:0,lean:.02,br:br*.16,nod:0,look,blink,mouth:0,f1x:1.5,f1y:0,f1a:0,f2x:-1.3,f2y:0,f2a:0,h1x:.9+sway*.2,h1y:9.1+br*.1,h2x:-.7-sway*.2,h2y:9.1+br*.1,seat:0,prop:'',k:k??0,phase:0};
 const walk=()=>{const u=fr(ph),a=foot(u,STRIDE),b=foot(u+.5,STRIDE);P.f1x=a[0]+.2;P.f1y=a[1];P.f1a=a[2];P.f2x=b[0]-.2;P.f2y=b[1];P.f2a=b[2];P.hy=C(u*TAU*2)*.4+.65;P.hx=S(u*TAU*2)*.2;P.lean=.07;P.br=0;P.look=0;P.nod=C(u*TAU*2)*.15;
  const sw=S(u*TAU+PI/2);P.h1x=-sw*3.4+.4;P.h1y=8.7-abs(sw)*.8+(sw>0?.2:-.4);P.h2x=sw*3.4-.2;P.h2y=8.7-abs(sw)*.8};
 /* every now and then an idle person adjusts the helmet or the glasses */
 const aw=fr(t/13.7+hash(seed*11+2))*13.7;
 if(act==='idle'||act==='stand'){if(aw<1.7){const q=ease(min(aw,1.7-aw)/.45);P.h1x=lerp(P.h1x,2.6,q);P.h1y=lerp(P.h1y,-4.2+S(t*9)*.25*q,q);P.nod=.35*q}}
 else if(act==='walk')walk();
 else if(act==='carry'){walk();P.lean=.1;P.h1x=5.2;P.h1y=4.9;P.h2x=4.4;P.h2y=4.6;P.prop='box';if(!(k>0)){}}
 else if(act==='push'){walk();P.lean=.34;P.hy+=.5;P.h1x=6.6;P.h1y=6.2;P.h2x=6;P.h2y=6;P.nod=.2}
 else if(act==='type'||act==='sit'||act==='drive'){P.seat=1;P.hx=0;P.hy=0;P.lean=act==='drive'?.04:.1;P.f1x=6.2;P.f2x=4.8;P.br=br*.14;
  if(act==='type'){const a=S(t*13+seed),b=S(t*11+seed*2),pause=fr(t/7+hash(seed))>.82;P.h1x=6.4+(pause?0:S(t*3+seed)*.5);P.h1y=6+(pause?0:max(0,a)*.7);P.h2x=5.4;P.h2y=6.2+(pause?0:max(0,b)*.7);P.nod=.25}
  else if(act==='drive'){P.h1x=5.8;P.h1y=5.4+S(t*2)*.15;P.h2x=4.6;P.h2y=5}
  else{P.h1x=4.4;P.h1y=8;P.h2x=3.4;P.h2y=8.2}}
 else if(act==='check'){const up=fr(t/6.5+hash(seed))>.72;P.h2x=3.6;P.h2y=4.6;const wr=up?0:1;P.h1x=4.6+S(t*9)*.35*wr;P.h1y=4.2+S(t*13)*.25*wr+(up?1.5:0);P.nod=up?-.1:.55;P.look=up?.6:0;P.prop='clip'}
 else if(act==='scan'){const c=fr(t/3+hash(seed));const out=ease(min(c,.7-c)/.2);P.h1x=lerp(3.5,8.4,out);P.h1y=lerp(6,3.4,out);P.h2x=1.2;P.h2y=8.6;P.lean=.06+out*.08;P.nod=.3*out;P.prop='scanner';P.k=c>.24&&c<.52?1:0}
 else if(act==='phone'){P.h1x=.9;P.h1y=-2.4;P.h2x=2.4+S(t*2.3+seed)*1.4*(fr(t/5)<.6?1:0);P.h2y=6.4+C(t*3+seed)*.8;P.mouth=fr(t*2.7+seed)<.45?1:0;P.nod=S(t*1.3)*.18;P.prop='phone'}
 else if(act==='signal'||act==='wave'){const w=S(t*3+seed);P.h1x=5.6+w*2;P.h1y=-5.6+abs(w)*1.6;P.h2x=act==='wave'?-.7:-4.6-w*1.6;P.h2y=act==='wave'?9:-5.2+abs(w)*1.4;P.f1x=2.6;P.f2x=-2.4;P.look=0;if(act==='signal')P.prop='batons'}
 else if(act==='point'){const c=fr(t/5+hash(seed)),q=ease(min(c,.75-c)/.18);P.h1x=lerp(P.h1x,9,q);P.h1y=lerp(P.h1y,-1.2+S(t*4)*.25,q);P.mouth=q>.5&&fr(t*2.3)<.4?1:0;P.look=q>.9?0:P.look;P.prop='point'}
 else if(act==='talk'){const a=S(t*2.6+seed),b=S(t*1.7+seed*2);P.h1x=4.6+a*1.6;P.h1y=4.2+b*1.6;P.h2x=fr(t/8+hash(seed))<.4?2.8+b:-.7;P.h2y=fr(t/8+hash(seed))<.4?6:9;P.mouth=fr(t*3.1+seed)<.5?1:0;P.nod=S(t*3.1)*.2;P.look=0}
 else if(act==='drink'){const c=fr(t/5.5+hash(seed)),q=ease(min(c,.55-c)/.16);P.h1x=lerp(4.4,2.5,q);P.h1y=lerp(5.4,-1.4,q);P.nod=-.45*q;P.prop='cup'}
 else if(act==='stamp'){const c=fr(t/1.8),up=c<.5?S(c*TAU):0;P.h1x=6.4;P.h1y=6.4-up*4.6;P.h2x=5;P.h2y=6.6;P.lean=.16-up*.04;P.nod=.4;P.prop='stamp'}
 else if(act==='reach'){const a=S(t*2.2+seed);P.h1x=7.4+a*.6;P.h1y=2.4+a*1.2;P.h2x=6.4;P.h2y=3.4-a;P.lean=.1;P.nod=.2}
 else if(act==='lift'){/* k: 0 standing empty · .5 squatting at the box · 1 standing with it */
  const q=k??(c=>c<.18?0:c<.36?(c-.18)/.36:c<.46?.5:c<.64?.5+(c-.46)/.36:c<.84?1:1-(c-.84)/.16)(fr(t/6+hash(seed)));
  const down=ease(q<.5?q*2:2-q*2);P.hy=down*6;P.hx=-down*1.8;P.lean=.05+down*.62;P.f1x=3;P.f2x=-1.8;P.br=0;P.nod=down*.4;P.look=0;
  if(q<=.5){P.h1x=lerp(.9,4.4,down);P.h1y=lerp(9,9.6,down);P.h2x=lerp(-.7,3.6,down);P.h2y=lerp(9,9.4,down)}
  else{P.h1x=lerp(5.2,4.4,down);P.h1y=lerp(4.9,9.6,down);P.h2x=lerp(4.4,3.6,down);P.h2y=lerp(4.6,9.4,down)}
  P.k=q;P.prop=q>=.5?'box':''}
 return P}
const mixPose=(a,b,k)=>{if(k>=1)return b;if(k<=0)return a;const o={};for(const n in b)o[n]=typeof b[n]==='number'&&typeof a[n]==='number'?lerp(a[n],b[n],k):(k>.5?b[n]:a[n]);return o};

/* who is it: look and clothes from the seed, overridden by the options */
function persona(o){const sd=o.seed??o.i??0,f=o.long??o.woman??(hash(sd*13+5)>.62),out=o.outfit||(o.vest||o.helmet?'warehouse':'office');
 return {sd,woman:!!f,out,skin:o.skin||SKINS[(sd*3+1)%6],hair:o.hair||HAIRS[(sd*5+2)%5],
  style:o.hairStyle??(f?[2,3,6,4][sd%4]:[0,1,5,4,0,1][sd%6]),beard:o.beard??(!f&&sd%5===3),glasses:o.glasses??(sd%4===2),
  top:o.top||(out==='customs'?'#2f4266':out==='lab'?'#eef1f3':out==='farm'?'#6f86ab':'#2f5d8a'),pants:o.pants||(out==='customs'?'#1f2638':out==='farm'?'#3d4a63':'#2c3040'),
  vest:o.vest||null,helmet:o.helmet||null,cap:o.cap||(out==='customs'&&!o.helmet?'#22304e':null),hat:o.hat||(out==='farm'&&!o.helmet?'#d8b878':null),
  gloves:o.gloves||(out==='warehouse'?'#4a4f57':null),boots:out==='warehouse'?'#6b4a2a':out==='farm'?'#3a3026':'#1c1a1e',apron:o.apron||(out==='farm'?'#4a6b4a':null),tie:o.tie??(out==='office'&&!f&&sd%3===0)}}

function head(B,x,y,P,c,lod){
 const sk=tone(c.skin),hr=tone(c.hair),lx=P.look*.35,face=P.look<-.5?-.45:0;
 if(c.style===2){B.poly([[x-3,y-1.5],[x-.4,y-2],[x-.6,y+4.4],[x-2.4,y+5.2],[x-3.4,y+2]],hr[2])}
 if(c.style===6){const sw=S(P.phase*TAU*2)*.3;B.limb(x-2.4,y-1.2,x-4.2+sw,y+3.4,1.1,.5,c.hair,lod>1)}
 B.ell(x,y,2.55,2.95,sk[1]);B.poly([[x-.6,y+1],[x+2.5,y+.6],[x+2.1,y+2.6],[x+.7,y+3.2],[x-.6,y+2.4]],sk[1]);
 if(lod>1){B.poly([[x-2.4,y],[x-1.2,y+2.6],[x+.8,y+3],[x-.8,y+1.2]],sk[2]);
  /* nose, ear, eye, brow, mouth */
  B.poly([[x+2.3+face,y-.5],[x+3.3+face,y+.9],[x+2.2+face,y+1.2]],sk[1]);B.dot(x+2.7+face,y+1.15,sk[2]);
  B.ell(x-.5+lx*.3,y+.35,.65,.95,sk[2]);B.dot(x-.4+lx*.3,y+.4,sk[3]);
  const ex=x+1.45+lx+face;B.dot(ex,y-.15,P.blink?sk[2]:'#1a1418',1,P.blink?1:max(1,rnd(B.px*.55)));if(!P.blink&&B.px>2.6)B.dot(ex-.45,y-.2,'#f4efe8');
  B.line(ex-.65,y-1.05-P.nod*.2,ex+.75,y-1,.45,hr[2]);
  if(P.mouth)B.rect(x+1.1+face,y+1.75,1.1,.75,'#4a2020');else B.line(x+1+face,y+1.95,x+2.15+face,y+1.9,.4,mix(c.skin,'#5a1f1f',.45));
  B.dot(x+1.5,y+.8,mix(c.skin,'#d8604a',.22))}
 else{B.dot(x+1.5,y-.1,'#1a1418')}
 if(c.beard){B.poly([[x-.9,y+.9],[x+.6,y+1.5],[x+2.4,y+1.4],[x+2.2,y+2.9],[x+.8,y+3.5],[x-.7,y+2.6]],hr[1]);if(lod>1){B.line(x+1.1,y+2,x+2.1,y+1.95,.4,sk[2])}}
 /* hair */
 const st=c.style,covered=c.helmet||c.cap||c.hat;
 if(st===5){B.poly([[x-2.7,y-.4],[x-2.2,y-1.6],[x-.9,y-.6],[x-1.6,y+1.2],[x-2.4,y+1]],hr[1])}
 else{B.poly([[x-2.8,y+1.4],[x-3,y-1.2],[x-2,y-2.8],[x+.2,y-3.4],[x+2,y-2.8],[x+2.8,y-1.4],[x+1.2,y-1.7],[x-.4,y-1.4],[x-1.2,y+.1],[x-1.6,y+1.9]],hr[1]);
  if(st===1)B.poly([[x+.4,y-3.2],[x+3.1,y-2],[x+2.6,y-.9],[x+.8,y-2]],hr[1]);
  if(st===4){for(const [a,b,r] of [[-2.2,-2,1.4],[-.6,-3,1.6],[1.2,-2.9,1.4],[-2.8,-.2,1.2],[-2.4,1.3,1]])B.ell(x+a,y+b,r,r,hr[1])}
  if(st===3)B.ell(x-3,y-1.6,1.5,1.5,hr[1]);
  if(st===2)B.poly([[x-1.9,y-1.4],[x-.3,y-1.2],[x-.5,y+2.2],[x-1.8,y+3.8],[x-2.8,y+2]],hr[1]);
  if(lod>1){B.line(x-1.8,y-2.3,x+.8,y-2.9,.5,hr[0]);if(st===3){B.dot(x-3.3,y-2.2,hr[0])}B.line(x-2.3,y-.6,x-2,y+.8,.4,hr[2])}}
 if(c.glasses&&lod>1){const ex=x+1.45+lx+face;for(const [a,b,w,h] of [[-.85,-.75,1.8,.35],[-.85,.55,1.8,.35],[-.85,-.75,.35,1.6],[.65,-.75,.35,1.6]])B.rect(ex+a,y+b,w,h,'#2a2d36');B.line(ex-.8,y-.3,x-.5,y-.1,.35,'#2a2d36')}
 if(c.helmet){const h=tone(c.helmet);
  B.poly([[x-3.1,y-1.1],[x-2.9,y-2.9],[x-1.6,y-4.2],[x+.4,y-4.5],[x+2,y-3.9],[x+2.9,y-2.4],[x+3,y-1.3]],h[1]);
  B.mat(.85,0,()=>{B.poly([[x-1.8,y-3.3],[x-.4,y-4.1],[x+1,y-3.9],[x-.2,y-3.3],[x-1.3,y-2.4]],h[0])});
  B.rect(x-3.5,y-1.6,6.9,.75,h[2]);B.poly([[x+2.6,y-1.7],[x+4.5,y-1.2],[x+4.3,y-.65],[x+2.6,y-.95]],h[1]);
  if(lod>1){B.line(x-.2,y-4.4,x+.2,y-1.7,.45,h[2]);B.line(x-.9,y-1,x+.2,y+2.4,.3,'#2a2d36')}}
 else if(c.cap){const h=tone(c.cap);B.poly([[x-2.9,y-1.3],[x-2.6,y-3],[x-.6,y-4],[x+1.6,y-3.7],[x+2.7,y-2.4],[x+2.8,y-1.6]],h[1]);B.rect(x-2.9,y-1.8,5.7,.8,h[2]);B.poly([[x+2.4,y-1.9],[x+4.7,y-1.3],[x+4.5,y-.75],[x+2.4,y-1]],h[3]);if(lod>1){B.dot(x+1.6,y-2.3,'#c9b45a');B.line(x-1.8,y-3.1,x+.4,y-3.7,.4,h[0])}}
 else if(c.hat){const h=tone(c.hat);B.ell(x,y-1.9,5,.95,h[1]);B.poly([[x-2.6,y-2],[x-2.2,y-4.4],[x,y-4],[x+2.2,y-4.4],[x+2.6,y-2]],h[1]);B.rect(x-2.6,y-2.9,5.2,.8,'#5a3a2a');if(lod>1){B.line(x-4.4,y-1.6,x+4.4,y-1.6,.35,h[2]);B.line(x-1.8,y-4,x-.6,y-3.8,.45,h[0])}}
 else if(!covered&&st===0&&lod>1)B.line(x+.2,y-3.1,x+1.9,y-2.5,.4,hr[0])}

function box(B,cx,cy,w=7,hh=5.6,col='#c9a06a'){const t=tone(col),x=cx-w/2,y=cy-hh/2;B.poly([[x,y],[x+1.6,y-1.3],[x+w+1.6,y-1.3],[x+w,y]],t[0]);B.poly([[x+w,y],[x+w+1.6,y-1.3],[x+w+1.6,y+hh-1.3],[x+w,y+hh]],t[2]);B.rect(x,y,w,hh,t[1]);
 B.rect(x+w*.42,y,w*.16,hh,'#e6cfa0');B.rect(x+w*.1,y+hh*.45,w*.24,hh*.3,'#f4efe2');B.line(x+w*.12,y+hh*.6,x+w*.3,y+hh*.6,.35,'#5b636b');B.line(x,y+hh-.2,x+w,y+hh-.2,.45,t[2]);B.line(x+w*.7,y+1,x+w*.7,y+2.6,.4,t[3]);B.line(x+w*.82,y+1,x+w*.82,y+2.6,.4,t[3])}

function person(B,o,c,P,lod){
 const sit=P.seat,hipx=P.hx-sit*.6,hipy=-12.9+sit*5+P.hy,lean=P.lean,cs=C(lean),sn=S(lean),w=c.woman?.9:1;
 /* torso frame: u across (+ forward), v up from the hip */
 const T=(u,v)=>[hipx+u*cs+v*sn,hipy+u*sn-v*cs];
 const sh=T(.1,8.2+P.br),neck=T(.45,9.4+P.br),far=o.shade??1;
 const sk=c.skin,boot=c.boots;
 const leg=(near,fx,fy,fa)=>{const col=near?c.pants:dk(c.pants,.24*far),hx=hipx+(near?.35:-.35),ax=fx,ay=fy-1.3,j=ik(hx,hipy+.4,ax,ay,5.95,5.85,1);
  B.limb(hx,hipy+.4,j[0],j[1],1.85*w,1.35,col,lod>1&&near);B.limb(j[0],j[1],j[2],j[3],1.35,.95,col,lod>1&&near);
  if(lod>1){B.line(j[0]-.9,j[1]+.2,j[0]+1,j[1]-.5,.45,dk(col,.28))}
  const ca=C(fa),sa=S(fa),R=(u,v)=>[j[2]+u*ca-v*sa,j[3]+u*sa+v*ca],bt=near?boot:dk(boot,.3);
  B.poly([R(-1.1,-.6),R(.9,-.6),R(1.5,.3),R(2.9,.6),R(3,1.35),R(-1.3,1.35)],bt);
  if(lod>1){B.poly([R(-1.3,.95),R(3,.95),R(3,1.35),R(-1.3,1.35)],'#14100f');if(near){B.line(...R(.2,-.3),...R(1.2,.2),.4,lt(boot,.35));B.dot(...R(2.4,.55),lt(boot,.3))}}};
 const arm=(near,hx,hy)=>{const s=T(near?-.2:.5,8+P.br),col=near?c.top:dk(c.top,.28*far),j=ik(s[0],s[1],s[0]+hx,s[1]+hy,4.7,4.4,hy<-1?.2:-1);
  B.limb(s[0],s[1],j[0],j[1],1.45*w,1.05,col,lod>1&&near);
  if(c.out==='farm'||(c.out==='office'&&c.sd%3===1)){const mx=lerp(j[0],j[2],.3),my=lerp(j[1],j[3],.3);B.limb(j[0],j[1],mx,my,1.05,.95,col,false);B.limb(mx,my,j[2],j[3],.85,.65,near?sk:dk(sk,.2),false)}
  else{B.limb(j[0],j[1],j[2],j[3],1.05,.75,col,lod>1&&near);if(lod>1)B.line(lerp(j[0],j[2],.82)-.7,lerp(j[1],j[3],.82),lerp(j[0],j[2],.82)+.7,lerp(j[1],j[3],.82),.55,dk(col,.3))}
  if(lod>1&&near)B.line(j[0]-.7,j[1]-.3,j[0]+.5,j[1]+.5,.4,dk(col,.28));
  const g=c.gloves||sk,gc=near?g:dk(g,.22);B.ell(j[2]+.15,j[3]+.25,.95,.95,gc);if(lod>1){B.dot(j[2]+.95,j[3]+.2,gc);B.dot(j[2]+.4,j[3]+.8,dk(gc,.25))}
  if(c.vest&&near&&lod>1)B.line(j[2]-.8,j[3]-.7,j[2]+.4,j[3]-1,.6,'#e9e4d8');
  return [j[2],j[3]]};
 const H2=arm(false,P.h2x,P.h2y);
 if(P.prop==='batons'){B.mat(.4,1,()=>B.line(H2[0],H2[1],H2[0]-1.5,H2[1]-4.6,1,'#ff7a2a'))}
 leg(false,P.f2x-sit*.2,P.f2y,P.f2a);
 if(sit)leg(true,P.f1x,P.f1y,P.f1a);
 /* torso */
 const top=tone(c.top),W=(u,v)=>T(u*w,v);
 const body=[W(-2.3,-.7),W(-2.2,3),W(-2.9,6.2),W(-2.4,8.8+P.br),W(-.8,9.7+P.br),W(1.6,9.5+P.br),W(2.9,7.6+P.br),W(c.woman?3.4:2.9,6),W(2,3),W(2.3,-.7)];
 B.poly(body,top[1]);
 if(lod>1){B.poly([W(-2.3,-.5),W(-2.2,3),W(-2.9,6.2),W(-2.4,8.6),W(-1.3,9),W(-1.7,6),W(-1.1,3),W(-1.2,-.5)],top[2]);B.poly([W(1.9,8.6),W(2.8,7.4),W(2.6,5.8),W(1.5,3),W(1.8,-.4),W(1,-.4),W(.8,3),W(1.7,6.4)],top[0]);
  B.line(...W(-1.2,2.4),...W(1.2,1.6),.4,top[2]);B.line(...W(-1.8,5.6),...W(-.4,4.4),.4,top[2]);B.line(...W(1.5,8.8),...W(1.3,0),.35,top[2])}
 /* collar, shirt, tie, badge */
 if(c.out==='office'||c.out==='lab'||c.out==='customs'){B.poly([W(.5,9.6),W(2.2,9.2),W(1.8,6.6)],c.out==='customs'?'#cfe0f2':'#f4efe2');if(c.tie)B.poly([W(1.5,8.6),W(2.1,8.4),W(2,4.2),W(1.5,3.6),W(1.2,4.4)],'#a8363a');
  if(lod>1){B.line(...W(.4,9.6),...W(1.5,6.4),.5,top[0]);if(c.out==='office'&&!c.tie){B.line(...W(.6,8.9),...W(.9,5.4),.3,'#e9c46a');B.rect(...W(.4,5.6),1.3,1.6,'#f4f7fa');B.dot(W(1,4.9)[0],W(1,4.9)[1],'#2f6fd1')}}
  if(c.out==='customs'&&lod>1){B.line(...W(-1.6,9.1),...W(.2,9.7),.8,'#c9a24a');B.rect(...W(-1,6.8),1.4,1,'#c9d1da');B.line(...W(-2,3.4),...W(2,3.4),.35,top[2])}}
 else if(lod>1){B.line(...W(.2,9.6),...W(1.8,8.2),.7,top[0]);B.line(...W(1.8,9.4),...W(1.8,8.2),.5,top[2])}
 if(c.vest){const v=tone(c.vest);B.mat(.75,.1,()=>{B.poly([W(-2.4,.6),W(-2.3,3),W(-3,6.2),W(-2.5,8.9),W(-.6,9.7),W(.4,9.4),W(.9,6),W(.9,.6)],v[1]);B.poly([W(1.7,9.2),W(2.9,7.7),W(3,6),W(2.2,3),W(2.4,.6),W(1.6,.6),W(1.5,6)],v[1]);
   if(lod>1)B.poly([W(-2.4,.8),W(-2.3,3),W(-2.9,6.2),W(-2.3,8.4),W(-1.7,6),W(-1.5,.8)],v[2])});
  B.mat(.95,.22,()=>{const band=(a,b,h)=>{B.poly([W(-2.5,a),W(.9,b),W(.9,b+h),W(-2.6,a+h)],'#e8eef0');B.poly([W(1.55,b),W(2.5,b),W(2.6,b+h),W(1.55,b+h)],'#e8eef0')};band(2,2.1,1);if(lod>1)band(4.2,4.3,.55);if(lod>1)B.line(...W(-1.2,9.2),...W(-1.4,4.6),.7,'#dfe6a0')});
  if(lod>1){B.line(...W(.95,6),...W(.95,.8),.35,v[3]);B.rect(...W(-.9,7.6),1.3,2.2,'#22262c');B.line(W(-.2,7.6)[0],W(-.2,7.6)[1],W(-.3,9.6)[0],W(-.3,9.6)[1],.35,'#22262c');B.dot(W(-.3,6.4)[0],W(-.3,6.4)[1],'#59f08a')}}
 if(c.apron){const a=tone(c.apron);B.poly([W(.2,6.4),W(2.7,6.2),W(2.6,0),W(2.9,-3.4),W(-.6,-3.2),W(-.2,3)],a[1]);if(lod>1){B.line(...W(.3,6.4),...W(.6,9.4),.4,a[2]);B.rect(...W(.2,1.6),2,.4,a[3]);B.line(...W(.2,3),...W(0,-3),.4,a[0])}}
 if(c.out==='lab'){B.poly([W(-2.4,0),W(2.4,0),W(2.9,-4.4),W(-2.6,-4.2)],top[1]);if(lod>1)B.line(...W(1.4,0),...W(1.7,-4.2),.4,top[2])}
 else{B.poly([W(-2.35,.4),W(2.35,.4),W(2.35,-.7),W(-2.35,-.7)],c.out==='office'?'#1c1a1e':'#2a2422');if(lod>1)B.dot(W(1.6,-.1)[0],W(1.6,-.1)[1],'#c9b45a')}
 if(!sit)leg(true,P.f1x,P.f1y,P.f1a);
 /* neck and head */
 const hx=neck[0]+.35+P.nod*.7+P.look*.15,hy=neck[1]-3+abs(P.nod)*.35+(P.nod>0?P.nod*.3:0);
 B.limb(neck[0],neck[1]+.4,hx-.3,hy+1.6,1.15,1,dk(sk,.14),false);
 head(B,hx,hy,P,c,lod);
 /* things in the hands, then the near arm */
 if(P.prop==='box'&&o.box!==false){const s=sh,bx=s[0]+(P.h1x+P.h2x)/2+1.6,by=s[1]+(P.h1y+P.h2y)/2-.4;box(B,bx,by,7,5.6,o.boxCol)}
 if(P.prop==='clip'){B.poly([[H2[0]-.6,H2[1]-3.6],[H2[0]+2.6,H2[1]-3],[H2[0]+1.8,H2[1]+2.2],[H2[0]-1.4,H2[1]+1.6]],'#7a5232');B.poly([[H2[0]-.2,H2[1]-3],[H2[0]+2.1,H2[1]-2.6],[H2[0]+1.4,H2[1]+1.5],[H2[0]-.9,H2[1]+1.1]],'#fffdf2');if(lod>1){for(let i=0;i<3;i++)B.line(H2[0]-.1,H2[1]-1.9+i*1.1,H2[0]+1.5,H2[1]-1.6+i*1.1,.3,'#8a8272');B.line(H2[0]+.3,H2[1]-3.2,H2[0]+1.6,H2[1]-3,.6,'#9aa4ae')}}
 const H1=arm(true,P.h1x,P.h1y),[ax,ay]=H1;
 if(P.prop==='clip')B.line(ax+.2,ay-.6,ax+1.2,ay+1.4,.45,'#1f6fd1');
 else if(P.prop==='scanner'){B.poly([[ax-.4,ay-1.4],[ax+2.6,ay-1.6],[ax+2.8,ay],[ax+.8,ay+.2],[ax+.6,ay+1.8],[ax-.4,ay+1.6]],'#2f343c');B.rect(ax+2.2,ay-1.3,.7,1,'#9fd3ea');if(P.k>.5)B.mat(.3,1,()=>{B.line(ax+3,ay-.8,ax+8,ay+1.6,.4,'#ff3a30');B.line(ax+8,ay-.4,ax+8,ay+3.4,.4,'#ff6a55')})}
 else if(P.prop==='phone'){B.rect(ax-.3,ay-1.8,1.2,3,'#1c1e26');B.mat(.6,.8,()=>B.dot(ax+.2,ay-1,'#9fd3ea'))}
 else if(P.prop==='cup'){B.rect(ax+.2,ay-1.8,2.1,2.4,'#e9e4d8');B.rect(ax+.2,ay-1.8,2.1,.5,'#c25f3e')}
 else if(P.prop==='stamp'){B.ell(ax+.5,ay-.5,1,1,'#8a5a32');B.rect(ax+.1,ay,.8,2.2,'#6b4024');B.rect(ax-.9,ay+2,2.8,1,'#3a2a1e')}
 else if(P.prop==='batons')B.mat(.4,1,()=>B.line(ax,ay,ax+1.2,ay-4.8,1,'#ff7a2a'));
 else if(P.prop==='point'&&lod>1)B.line(ax+.6,ay+.1,ax+1.9,ay-.15,.55,c.gloves||sk)}

/* o: {t, act, from, k (mix from→act), dist (world units walked), f, seed, top, pants, skin, hair, hairStyle, woman, beard, glasses,
   outfit: office|warehouse|customs|farm|lab, vest, helmet, cap, hat, apron, box:false, boxCol, lift (0..1 for act 'lift'), shadow} */
export function worker(p,x,gy,h,o={}){const c=persona(o),sd=c.sd,s=h/28,B=new Brush(p,x,gy,s,o.f||1),real=28*B.px*B.Q,lod=real<14?0:real<40?1:2,t=clock(o),
  rm=store.RM,ph=rm?0:o.dist!=null?abs(o.dist)/(STRIDE*s):t*1.05+hash(sd*3)*.99;
 let act=o.act||'idle';if(act==='stand')act='idle';
 let P=pose(act,t,sd,ph,o.lift);P.phase=act==='walk'||act==='carry'||act==='push'?ph:0;
 if(o.from&&o.k!=null&&o.k<1){const A=pose(o.from==='stand'?'idle':o.from,t,sd,ph,o.lift);A.phase=P.phase;P=mixPose(A,P,ease(o.k))}
 if(rm){P.blink=0;P.mouth=0;P.look=0}
 if(lod===0){const top=c.vest||c.top;B.rect(P.f2x*.6-1,-12,2.4,12,dk(c.pants,.2));B.rect(P.f1x*.6-1,-12,2.4,12,c.pants);B.rect(-3,-22,6,11,top);B.ell(.5,-25,2.8,3,c.skin);B.rect(-2.5,-29,6,2.6,c.helmet||c.cap||c.hat||c.hair);return}
 if(o.shadow)B.shadow(0,6);
 person(B,o,c,P,lod)}

/* ---------- believable rounds (pure functions of t) ---------- */
/* a round between a and b: pick up at a, walk, set down at b, rest, walk back, rest.
   Returns everything worker() needs: {x,f,act,from,k,dist,lift,phase,hasBox,boxAt} */
export function shuttle(t,{a,b,speed=8,carry=true,pick=1.7,rest=2.2,restAct='idle',workAct=null,offset=0}){
 const dir=b>=a?1:-1,D=abs(b-a),walk=D/speed+.6,work=carry?pick:0,T=2*(walk+rest+work);let u=store.RM?0:((t+offset)%T+T)%T;
 const prog=q=>{const w=.6/walk,v=q/walk;/* soft start and stop */return D*(v<w?v*v/(2*w):v>1-w?(1-w)-(1-v)*(1-v)/(2*w):v-w/2)/(1-w)};
 const res=o=>({f:dir,dist:0,act:'idle',k:1,from:null,lift:undefined,hasBox:false,boxAt:'a',...o});
 const seg=(go)=>{const d=prog(u),edge=clamp(min(d,D-d)/3),loaded=go&&carry;return res({x:go?a+dir*d:b-dir*d,f:go?dir:-dir,dist:d,act:loaded?'carry':'walk',from:loaded?'carry':'idle',k:loaded?1:edge,hasBox:loaded,boxAt:loaded?'hand':go?'a':'b'})};
 if(carry){if(u<pick){const q=u/pick;return res({x:a,act:'lift',lift:q,hasBox:q>=.5,boxAt:q>=.5?'hand':'a'})}u-=pick}
 if(u<walk){const s=seg(true);if(carry){/* standing → carrying, without a jump */const d=prog(u);if(d<2.5){s.from='lift';s.lift=1;s.k=d/2.5}else if(D-d<2.5){s.act='lift';s.lift=1;s.from='carry';s.k=1-(D-d)/2.5}}return s}u-=walk;
 if(carry){if(u<pick){const q=1-u/pick;return res({x:b,act:'lift',lift:q,hasBox:q>=.5,boxAt:q>=.5?'hand':'b'})}u-=pick}
 if(u<rest)return res({x:b,act:workAct||restAct,from:'idle',k:min(u,rest-u)/.4,boxAt:'b'});u-=rest;
 if(u<walk)return seg(false);u-=walk;
 return res({x:a,f:dir,act:restAct,from:'idle',k:min(u,rest-u)/.4})}
/* a machine that goes a → b, waits (forks down), comes back reversing (it keeps facing the same way) */
export function drive(t,{a,b,speed=9,rest=2.6,offset=0}){const D=abs(b-a),go=D/speed+.8,T=2*(go+rest);let u=store.RM?0:((t+offset)%T+T)%T;
 const dir=b>=a?1:-1,e=v=>D*ease(v/go);
 if(u<rest)return {x:a,dist:0,lift:ease(u/rest)*.55+.04,loaded:true,brake:0,moving:false};u-=rest;
 if(u<go)return {x:a+dir*e(u),dist:e(u),lift:.59,loaded:true,brake:clamp((u/go-.75)*4)*clamp((1-u/go)*8),moving:true};u-=go;
 if(u<rest){const q=u/rest;return {x:b,dist:D,lift:q<.6?.59*(1-ease(q/.6))+.04:.04,loaded:q<.6,brake:0,moving:false}}u-=rest;
 return {x:b-dir*e(u),dist:D-e(u),lift:.04,loaded:false,brake:0,moving:true}}

/* ====================================================================== animals */
/* dog: o {t, act: trot|stand|sniff|sit, breed: shepherd|lab, dist, f, seed, harness (colour or false), leash:[x,y] world} */
export function dog(p,x,gy,h,o={}){const s=h/16,B=new Brush(p,x,gy,s,o.f||1),t=clock(o),rm=store.RM,sd=o.seed||0,act=o.act||'stand',lab=(o.breed||'shepherd')==='lab';
 const lod=16*B.px*B.Q<22?1:2,coat=o.coat||(lab?'#d6a860':'#b0753c'),dark=lab?dk(coat,.14):'#2e211a',light=lab?lt(coat,.22):'#d9a866',c=tone(coat);
 const ph=rm?0:o.dist!=null?abs(o.dist)/(13*s):t*1.7,trot=act==='trot'||act==='walk'||(act==='sniff'&&o.dist!=null),sniff=act==='sniff',sit=act==='sit';
 const bob=trot?C(ph*TAU*2)*.35:0,br=rm?0:S(t*(sit?7:5)+sd)*.12;
 const chest=sit?[3.2,-8.6]:[4,-8+bob+(sniff?.8:0)],hip=sit?[-3.4,-3.6]:[-4.4,-8+bob*.6];
 const paw=(u,base)=>{if(!trot)return [base,0];const f=foot(u,13);return [base+f[0],f[1]*.85]};
 const front=(near,u,base)=>{const q=sit?[base,0]:paw(u,base),col=near?coat:dk(coat,.28),sx=chest[0]-.2,sy=chest[1]+.6,j=ik(sx,sy,q[0],q[1]-1,3.7,sit?4.4:3.9,-1);
  B.limb(sx,sy,j[0],j[1],1.55,.85,col,near&&lod>1);B.limb(j[0],j[1],j[2],j[3],.85,.55,col,false);B.ell(j[2]+.5,j[3]+.5,1.1,.65,near?light:dk(light,.3));if(near&&lod>1)B.dot(j[2]+1.2,j[3]+.7,c[3])};
 const back=(near,u,base)=>{const col=near?coat:dk(coat,.28);if(sit){B.ell(hip[0]+(near?.4:-.6),-2.9,2.9,2.7,col);B.limb(hip[0]-.6,-1,hip[0]+3.4,-.8,1,.7,col,false);B.ell(hip[0]+3.8,-.6,1.2,.65,near?light:dk(light,.3));return}
  const q=paw(u,base),hx=hip[0],hy=hip[1]+.6,hk=[q[0]-1.3,q[1]-2.9],j=ik(hx,hy,hk[0],hk[1],3.4,3.2,1);
  B.limb(hx,hy,j[0],j[1],2.1,1,col,near&&lod>1);B.limb(j[0],j[1],j[2],j[3],1,.65,col,false);B.limb(j[2],j[3],q[0],q[1]-.7,.65,.5,col,false);B.ell(q[0]+.5,q[1]-.5,1.1,.65,near?light:dk(light,.3))};
 if(o.shadow!==false)B.shadow(0,9,.28);
 back(false,ph+.0,-4.6);front(false,ph+.5,3.2);
 /* tail */
 const wag=rm?0:S(t*(sit?11:act==='stand'?5:8)+sd);let tx=hip[0]-1.4,ty=hip[1]-.8,an=sit?2.9+wag*.3:sniff?-2.5+wag*.2:trot?-2.75+wag*.12:2.35+wag*.25;
 for(let i=0;i<4;i++){const nx=tx+C(an)*1.9,ny=ty+S(an)*1.9;B.cap(tx,ty,nx,ny,1.15-i*.2,.95-i*.2,i>1&&!lab?dark:coat);tx=nx;ty=ny;an+=sit?wag*.22:(lab?.12:-.22)+wag*.12}
 /* body: hindquarters, barrel and deep chest */
 B.ell(hip[0],hip[1],2.9,2.8+br*.3,coat);B.poly([[hip[0]-.4,hip[1]-2.7],[chest[0]-.4,chest[1]-3.3],[chest[0]+2,chest[1]-1],[chest[0]+1.4,chest[1]+2.4+br],[chest[0]-1.6,chest[1]+3+br],[hip[0]+1,hip[1]+2]],coat);B.ell(chest[0],chest[1],2.9,3.2+br,coat);
 if(lod>1){B.poly([[hip[0]-2,hip[1]+1],[hip[0]+1,hip[1]+1.6],[chest[0]-1.6,chest[1]+2.6],[chest[0]+1,chest[1]+2.2],[chest[0]+.6,chest[1]+3+br],[chest[0]-2,chest[1]+3+br],[hip[0]+1,hip[1]+2.6]],c[2]);B.ell(chest[0]+1.3,chest[1]+1,1.5,2,light);B.line(hip[0]-1,hip[1]-2.2,hip[0]+1.6,hip[1]-1,.6,c[0])}
 if(!lab)B.poly([[hip[0]-2,hip[1]-1.8],[hip[0],hip[1]-2.9],[chest[0]-.4,chest[1]-3.4],[chest[0]+.6,chest[1]-2.4],[chest[0]-2,chest[1]+.4],[hip[0]+1.4,hip[1]-.2]],dark);
 back(true,ph+.5,-3.4);front(true,ph,4.6);
 /* neck and head */
 let hx,hy,a;if(sniff){hx=9.4+(rm?0:S(t*2.3)*.6);hy=-4.2+(rm?0:S(t*9)*.3);a=.75}else if(sit){hx=6;hy=-14.2+wag*.15;a=.05}else{hx=8.4;hy=-12.4+bob*.6+(trot?0:br);a=trot?.12:(rm?0:S(t*.7+sd)*.12)}
 B.limb(chest[0]+.3,chest[1]-1,hx-.6,hy+.8,2.5,1.55,coat,lod>1);
 const ca=C(a),sa=S(a),R=(u,v)=>[hx+u*ca-v*sa,hy+u*sa+v*ca],bounce=rm?0:trot?S(ph*TAU*2)*.5:S(t*1.3+sd)*.12*(fr(t/4)<.2?3:1);
 const ear=(k,col)=>{if(lab)B.poly([R(-1.6+k,-1.9),R(.2+k,-2),R(.1+k-bounce*.4,.6+bounce),R(-1.5+k-bounce*.6,1.6+bounce),R(-2.2+k,-.2)],col);else B.poly([R(-1.8+k,-1.4),R(-.3+k,-2),R(-1.3+k-bounce*.8,-5+abs(bounce)*.5)],col)};
 ear(1.6,dk(dark,.15));
 B.ell(hx,hy,2.4,2.3,coat);const open=!sniff&&!rm&&act!=='bark';
 if(open){const jaw=.5+abs(S(t*6.5))*.45;B.poly([R(1,.9),R(4.6,.9+jaw*.4),R(4,1.6+jaw),R(1.2,2)],dk(coat,.4));B.poly([R(2.2,1.4),R(3.8,1.5),R(3.7,2.3+jaw),R(2.9,2.8+jaw),R(2.4,2)],'#e8707a')}
 B.poly([R(.8,-1.2),R(2.6,-.9),R(4.9,-.3),R(5.2,.9),R(4.4,1.3),R(1,1.6)],lab?coat:dark);B.poly([R(1,1),R(4.4,1.1),R(4,1.8),R(1,2.2)],light);
 B.ell(...R(5,-.05),.8,.7,'#14100e');if(lod>1){B.dot(...R(.75,-.75),'#14100e',1,1);B.dot(...R(.75,-1.4),light);B.dot(...R(5.2,-.4),'#6a5a55')}
 ear(0,lab?dk(coat,.2):dark);if(!lab&&lod>1)B.line(...R(-1.3,-2),...R(-1.3,-3.8),.45,'#a5665a');
 /* harness with a handle, and the leash that sags to the handler */
 const har=o.harness===undefined?'#2f4f7a':o.harness;
 if(har){B.mat(.6,.05,()=>{B.poly([[chest[0]-2.4,chest[1]-3.1],[chest[0]+.6,chest[1]-3.3],[chest[0]+1.4,chest[1]+1],[chest[0]+.6,chest[1]+3.2],[chest[0]-.8,chest[1]+3.2],[chest[0]-.6,chest[1]-.6],[chest[0]-2.6,chest[1]-1]],har);B.line(chest[0]+.4,chest[1]-1.6,chest[0]+2.4,chest[1]+.6,.8,har)});
  if(lod>1){B.line(chest[0]-1.9,chest[1]-2.2,chest[0]+.4,chest[1]-2.3,.55,'#e8eef0');B.line(chest[0]-1.8,chest[1]-3.3,chest[0]-.4,chest[1]-4.3,.5,'#22262c');B.line(chest[0]-.4,chest[1]-4.3,chest[0]+.6,chest[1]-3.3,.5,'#22262c');B.dot(chest[0]+.2,chest[1]-.6,'#e9c46a')}}
 if(o.leash){const [lx,ly]=o.leash,x0=(lx-x)/(s*B.f),y0=(ly-gy)/s,x1=chest[0]-.6,y1=chest[1]-4;let px=x0,py=y0;for(let i=1;i<=8;i++){const u=i/8,nx=lerp(x0,x1,u),ny=lerp(y0,y1,u)+S(u*PI)*2.6;B.line(px,py,nx,ny,.45,'#1c1a1e');px=nx;py=ny}}}

/* cat: sits, looks and swings its tail, or walks (o.act 'walk') */
export function cat(p,x,gy,h,o={}){const s=h/12,B=new Brush(p,x,gy,s,o.f||1),t=clock(o),sd=o.seed||0,coat=o.coat||'#6d6a72',c=tone(coat),walk=o.act==='walk',ph=store.RM?0:o.dist!=null?abs(o.dist)/(9*s):t*1.3;
 B.shadow(0,6,.25);const sw=S(t*1.6+sd);let tx=walk?-4.4:-3.4,ty=walk?-6:-1.2,an=walk?-2.1:PI-.2;for(let i=0;i<5;i++){const nx=tx+C(an)*1.5,ny=ty+S(an)*1.5;B.cap(tx,ty,nx,ny,.7,.6,i===4?c[0]:coat);tx=nx;ty=ny;an+=(walk?.28:.36)+sw*.14}
 let hx,hy;
 if(walk){for(const [base,u,near] of [[-3.4,0,0],[2.6,.5,0],[-2.8,.5,1],[3.2,0,1]]){const q=foot(ph+u,9);B.limb(base*.9,-4.4,base+q[0],q[1]-.5,1,.55,near?coat:c[2],false)}B.ell(0,-5.2+C(ph*TAU*2)*.2,4.6,2.3,coat);hx=4.8;hy=-7.4}
 else{B.ell(-.8,-3,3.4,3,coat);B.poly([[-1,-5.6],[2,-8],[3.2,-4],[2.8,0],[.6,0]],coat);B.limb(2.4,-4,2.7,-.4,.8,.6,coat,false);B.ell(3.1,-.4,.9,.5,c[0]);B.ell(1,-.5,1.6,.6,c[0]);hx=2.4;hy=-8.8}
 B.ell(hx,hy,2.4,2.2,coat);for(const k of [-1.5,1])B.poly([[hx+k-.9,hy-1.4],[hx+k+.9,hy-1.6],[hx+k,hy-3.8-(k>0&&fr(t/5)<.1?.5:0)]],k>0?coat:c[2]);
 const blink=fr(t/4.3+sd*.3)<.05;B.dot(hx+.4,hy-.3,blink?c[3]:'#c9e06a');B.dot(hx+1.8,hy-.3,blink?c[3]:'#c9e06a');B.dot(hx+1.7,hy+.7,'#e89a9a');B.line(hx+1.8,hy+.9,hx+4,hy+.5,.3,c[0]);B.line(-2.4,-5,-.2,-5.4,.5,c[2])}

/* bird: o.act 'peck' (pigeon on the ground) or 'fly' (flaps and glides); gy = its feet, or its body when flying */
export function bird(p,x,gy,h,o={}){const s=h/6,B=new Brush(p,x,gy,s,o.f||1),t=clock(o),sd=o.seed||0,coat=o.coat||'#8a93a8',c=tone(coat);
 if((o.act||'peck')==='fly'){const cyc=fr(t/3+hash(sd)),w=cyc<.65?S(t*13+sd):.25;B.poly([[-1,0],[-.4,-.4],[-.4-1.6,-w*3.6],[1,-w*.8]],c[2]);B.ell(0,0,2.2,1,coat);B.poly([[-1.8,-.3],[-4,-.9],[-3.8,.7],[-1.6,.5]],c[2]);B.ell(2,-.5,.9,.9,coat);B.dot(3.1,-.4,'#e9a62c');B.dot(2.3,-.7,'#14100e');B.poly([[-.4,0],[1.4,-.2],[-1.4,-w*4.2+.2]],c[0]);return}
 const k=fr(t/2.6+hash(sd*7)),peck=k<.4?abs(S(k*PI*7.5)):0,hop=k>.8?abs(S((k-.8)*PI*10))*.6:0;
 B.line(-.4,-1.4-hop,-.7,-hop,.4,'#c25f5f');B.line(.8,-1.4-hop,1,-hop,.4,'#c25f5f');
 B.ell(0,-2.6-hop,2.3,1.5,coat);B.poly([[-1.6,-3.2-hop],[-4,-2.6-hop],[-3.6,-1.8-hop],[-1.4,-1.8-hop]],c[2]);B.poly([[-1.2,-3.2-hop],[1,-3-hop],[-2.4,-2-hop]],c[2]);
 const hx=2+peck*1.1,hy=-4.4+peck*3-hop;B.limb(1.2,-3-hop,hx,hy,.9,.7,mix(coat,'#4a8a7a',.35),false);B.ell(hx,hy,1.1,1,c[2]);B.dot(hx+1.3,hy+.3+peck*.4,'#e9a62c');B.dot(hx+.4,hy-.2,'#ff8a3a')}

/* cow or horse for the fields: o {t, kind:'cow'|'horse', act:'graze'|'walk'|'stand', dist, f} */
export function cow(p,x,gy,h,o={}){const s=h/20,B=new Brush(p,x,gy,s,o.f||1),t=clock(o),horse=o.kind==='horse',coat=o.coat||(horse?'#8a5230':'#eee8de'),spot=horse?'#2e1c12':'#2f2a28',c=tone(coat),walk=o.act==='walk',ph=store.RM?0:o.dist!=null?abs(o.dist)/(14*s):t*.8;
 B.shadow(0,13,.28);const leg=(base,u,near)=>{const q=walk?foot(ph+u,14):[0,0],col=near?coat:dk(coat,.3),j=ik(base,-9,base+q[0]*.7,q[1]-1,4.3,4.2,base<0?1:-1);B.limb(base,-10,j[0],j[1],horse?1.9:2.2,1,col,near);B.limb(j[0],j[1],j[2],j[3],.9,.7,horse&&!near?spot:col,false);B.rect(j[2]-.9,j[3]-.1,2,1.2,spot)};
 leg(-6.6,0,0);leg(4.6,.5,0);
 const sw=S(t*1.7);B.limb(-9,-13.5,-10.6+sw,-7,horse?1.3:.55,horse?.7:.45,horse?spot:coat,false);if(!horse)B.ell(-10.6+sw,-6,1,1.4,spot);
 B.ell(-5.6,-11.6,4.4,4,coat);B.ell(4,-11.6,4,4.4,coat);B.poly([[-6,-15.4],[4,-15.8],[5,-8],[-5,-7.8]],coat);
 if(!horse){B.ell(-3,-12.6,3,2.2,spot);B.ell(3,-10,2.2,1.8,spot);B.ell(-7.6,-10.4,1.6,2,spot);B.ell(-2,-7.4,2.2,1.4,'#e8a0a0')}else B.line(-7,-14.6,3,-14.8,.8,c[0]);
 B.line(-7,-8.6,5,-8.6,1,c[2]);leg(-5.4,.5,1);leg(5.8,0,1);
 const g=o.act==='walk'||o.act==='stand'?0:ease(S(t*.45)*2+.5),hx=lerp(10.5,11.5,g),hy=lerp(horse?-20:-17,-3.4+S(t*5)*.25*g,g);
 B.limb(5.6,-13.6,hx-.6,hy,horse?2.6:3,1.7,coat,true);if(horse)B.limb(4.6,-15.6,hx-1.6,hy-2,1,.8,spot,false);
 B.ell(hx,hy,2.4,2.2,coat);B.poly([[hx,hy-1.8],[hx+3.6,hy+.6],[hx+3.4,hy+2.4],[hx+.2,hy+1.8]],horse?coat:'#d9a0a0');B.dot(hx+3,hy+1.2,'#3a1c1c');B.dot(hx+.6,hy-.4,'#14100e');
 B.poly([[hx-1.6,hy-1.4],[hx-3,hy-2.8-(fr(t/3)<.1?.7:0)],[hx-.6,hy-2.2]],horse?coat:spot);if(!horse)B.line(hx-.2,hy-2.2,hx+.8,hy-3.8,.7,'#d9c9a0')}

/* ====================================================================== machines */
const GOMA='#15161b',ACERO='#3a4049';
/* a wheel that turns with the distance: tyre with tread, rim with bolts */
function wheel(B,x,y,r,ang,hub='#c9ced4'){B.ell(x,y,r,r,GOMA);for(let i=0;i<12;i++){const a=ang+i*TAU/12;B.dot(x+C(a)*r*.82,y+S(a)*r*.82,'#3b3e47')}
 B.ell(x,y,r*.56,r*.56,'#777f89');B.ell(x,y,r*.44,r*.44,hub);for(let i=0;i<5;i++){const a=ang+i*TAU/5;B.dot(x+C(a)*r*.3,y+S(a)*r*.3,'#4a515c')}
 B.line(x,y,x+C(ang)*r*.42,y+S(ang)*r*.42,.55,'#8a929c');B.ell(x,y,r*.14,r*.14,'#2b2f36')}
const spin=(o,r,s)=>store.RM?0:((o.dist||0)*(o.f||1)>=0||o.dist!=null?(o.dist||0)/(r*s):0);
const beacon=(B,x,y,t,on=true)=>{B.rect(x-.9,y,1.8,.7,'#22262c');const lit=!store.RM&&on&&fr(t*1.7)<.5;B.mat(.8,lit?1:.3,()=>B.poly([[x-.8,y],[x-.6,y-1.3],[x+.6,y-1.3],[x+.8,y]],lit?'#ffc040':'#a86a14'));if(lit){B.dot(x-.2,y-1,'#fff2c0');B.glow(x,y-.6,7,'#ffb020',.35)}};
const grime=(B,x,y,w,h,col,n,seed)=>{for(let i=0;i<n;i++)B.dot(x+hash(seed+i*7)*w,y+hash(seed+i*13)*h,i%3?dk(col,.22):lt(col,.16))};
/* cargo used on forks, jacks and trailers. (x, y) = bottom left */
function cargo(B,x,y,w,h,kind,seed=1){const wood='#a87b45';
 if(kind==='crate'){box(B,x+w*.42,y-h*.35,w*.8,h*.7);return}
 B.rect(x,y-1,w,1,wood);for(const k of [0,.45,.9])B.rect(x+w*k,y-.2,w*.1,1.2,dk(wood,.25));
 const cw=w/2,n=2;for(let r=0;r<n;r++)for(let i=0;i<2;i++){const ch=(h-1)/n,c=['#c9a06a','#d6b27e','#b88d55'][(r+i+seed)%3],a=x+i*cw,b=y-1-(r+1)*ch;B.rect(a+.1,b+.1,cw-.2,ch-.2,c);B.rect(a+.1,b+.1,cw-.2,.5,lt(c,.25));B.rect(a+cw*.42,b,cw*.16,ch,'#e6cfa0');B.rect(a+.6,b+ch*.45,cw*.28,ch*.3,'#f4efe2');B.line(a+cw-.3,b,a+cw-.3,b+ch,.4,dk(c,.3))}
 if(kind==='net'){B.p.alpha(.75,()=>{for(let k=-h+2;k<w;k+=3.8){B.line(x+max(0,k),y-1-max(0,-k),x+min(w,k+h),y-1-min(h,w-k),.3,'#3a4630');B.line(x+w-max(0,k),y-1-max(0,-k),x+w-min(w,k+h),y-1-min(h,w-k),.3,'#3a4630')}})}
 else{B.p.alpha(.14,()=>B.rect(x,y-h,w,h-1,'#dff2ff'));B.p.alpha(.5,()=>{B.line(x+1.6,y-h+1.6,x+w*.2,y-3,.45,'#f4fbff');B.line(x+w*.62,y-h+1.6,x+w*.76,y-4,.45,'#f4fbff')})}}

/* counterbalance forklift. o {t, f, dist, lift 0..1, load:'pallet'|'crate'|'net'|null, color, brake 0..1, driver:{...}|false, beacon} */
export function forklift(p,x,gy,h,o={}){const s=h/32,B=new Brush(p,x,gy,s,o.f||1),t=clock(o),col=o.color||'#e8a61f',c=tone(col),brake=o.brake||0,lift=o.lift??.15,up=lift*16;
 B.shadow(2,17,.34);
 /* the blue warning spot on the floor, ahead */
 B.mat(.2,.9,()=>p.alpha(.55,()=>{B.ell(27,.2,3.6,.8,'#3a86ff');B.ell(27,.2,1.8,.45,'#bfe0ff')}));B.glow(27,0,6,'#3a86ff',.25);
 const pitch=brake*.9;/* dips forward when it brakes */
 const U=B.child(0,0);U.kx=B.kx;const Y=v=>v;const Bb=B.child(0,pitch*s>0?pitch*.6:0);
 /* mast: two rails, hydraulic cylinder, chains and carriage */
 Bb.rect(9.4,-31+pitch,1.5,28,'#252a31');Bb.rect(11.8,-31+pitch,1.5,28,ACERO);Bb.rect(9.4,-31+pitch,3.9,1,'#4a515c');Bb.rect(9.4,-17,3.9,.8,'#252a31');
 if(lift>.45){Bb.rect(10.2,-31-up*.5,.8,up*.5,'#4a515c');Bb.rect(12.2,-31-up*.5,.8,up*.5,'#59606c')}
 Bb.rect(10.7,-28,.8,24,'#c9ced4');Bb.rect(10.5,-16,1.2,12,'#8a929c');
 for(let y=-30;y<-4-up;y+=1.4){Bb.dot(13.6,y,'#5b636b');Bb.dot(14,y+.7,'#2b2f36')}
 const fy=-3-up;Bb.rect(12.8,fy-9,1.6,10,'#2b2f36');Bb.rect(12.8,fy-9,3,1,'#2b2f36');Bb.rect(12.8,fy-5,3,1,'#2b2f36');
 if(o.load)cargo(Bb,14.8,fy,11,10,o.load,o.seed||1);
 Bb.poly([[13.6,fy-7],[14.8,fy-7],[14.8,fy],[26.5,fy],[27.4,fy+.9],[13.6,fy+.9]],'#4a515c');Bb.line(14.8,fy+.1,26.4,fy+.1,.4,'#8a929c');
 /* tilt cylinder */
 Bb.line(5,-8,9.6,-10,1,'#2b2f36');Bb.line(7.4,-9,9.6,-10,.6,'#c9ced4');
 /* overhead guard, seat, wheel column and the driver */
 Bb.line(-8,-11,-6.4,-27.6,1.3,'#2b2f36');Bb.line(7.4,-11,5.4,-27.6,1.3,'#343a43');Bb.rect(-8,-29,15,1.6,ACERO);Bb.rect(-8,-29,15,.5,'#6a727d');for(let i=0;i<4;i++)Bb.rect(-5.6+i*2.8,-28.6,1.2,.8,'#1c1f25');
 Bb.poly([[-7.6,-12],[-6,-19],[-4.6,-19],[-5,-13],[-.4,-12.4],[-.4,-11]],'#22262c');
 if(o.driver!==false){const d=o.driver||{};worker(p,Bb.wx(-2.2),Bb.wy(-3.6),24*s,{t,act:'drive',f:o.f||1,seed:d.seed??3,top:d.top||'#c2571d',pants:'#2c3040',vest:d.vest||'#c6e04a',helmet:d.helmet||'#f2c22c',...d})}
 Bb.line(4.6,-11,3,-15.4,.8,'#22262c');Bb.line(1.8,-16.6,4.2,-14.4,.8,'#14161b');
 /* chassis: counterweight with rounded back, engine cover, step, grille and decals */
 Bb.poly([[-13.6,-3.4],[-14.4,-6],[-14.2,-11],[-12.6,-13],[-7.4,-13.2],[-5.8,-11],[1.6,-10.6],[3,-12],[8,-11.6],[9.6,-9],[9.8,-3.4]],c[1]);
 Bb.poly([[-14.2,-10.8],[-12.6,-13],[-7.4,-13.2],[-6.2,-11.6],[-12,-11.4]],c[0]);Bb.poly([[-14.4,-6],[-14.2,-11],[-11.6,-11.4],[-11.4,-3.4],[-13.6,-3.4]],c[2]);
 Bb.line(-11.2,-11,-11.2,-3.8,.4,c[3]);Bb.line(-5.8,-10.6,1.6,-10.2,.5,c[0]);for(let i=0;i<5;i++)Bb.line(-10.2+i*1.1,-10,-10.2+i*1.1,-7.4,.45,c[3]);
 for(let i=0;i<7;i++)Bb.poly([[-13.6+i*1.2,-5.4],[-12.8+i*1.2,-5.4],[-13.4+i*1.2,-4],[-14.2+i*1.2,-4]],i%2?'#1c1f25':'#f2c22c');
 Bb.rect(-.6,-9.4,4.6,3,'#f4efe2');Bb.line(0,-8.6,3.4,-8.6,.4,'#2f5d8a');Bb.line(0,-7.4,2.4,-7.4,.4,'#b8372d');for(const a of [-12.8,-4.6,.6,8.6])Bb.dot(a,-4.2,c[3]);Bb.rect(-4.2,-5.4,3.2,.9,'#2b2f36');grime(Bb,-13,-7,22,3.4,col,16,4);
 /* gas cylinder behind, lamps, beacon, mirror */
 Bb.ell(-11.6,-15,3.1,2,'#c9ced4');Bb.rect(-13.4,-17,5,4,'#c9ced4');Bb.ell(-8.6,-15,1.2,2,'#9aa3ad');Bb.line(-12.4,-16.4,-9.4,-16.4,.6,'#eef2f4');Bb.rect(-12,-17.1,.8,4.2,'#3a4049');Bb.rect(-13,-13.4,6,.6,'#3a4049');
 beacon(Bb,-4,-29.7,t);
 Bb.mat(.7,1,()=>{Bb.rect(5.6,-24.6,1.6,1.4,'#fff2c0')});Bb.mat(.5,.6,()=>Bb.rect(-14.4,-9.2,.9,1.6,brake>.2?'#ff5040':'#8a2b23'));
 /* wheels and fenders */
 const a1=spin(o,5.2,s),a2=spin(o,4,s);B.ell(6.4,-5.2,6.2,6.2,'#1c1f25');wheel(B,6.4,-5.2,5.2,a1,col);B.ell(-9.6,-4,4.8,4.8,'#1c1f25');wheel(B,-9.6,-4,4,a2,col)}

/* pallet jack; the person pushing stands behind the handle (x - 14*h/14 for f=1) */
export function palletJack(p,x,gy,h,o={}){const s=h/14,B=new Brush(p,x,gy,s,o.f||1),col=o.color||'#d9791e',c=tone(col);
 B.shadow(4,13,.3);wheel(B,12,-1.2,1.2,spin(o,1.2,s));B.rect(-3,-3,18,1.4,c[1]);B.rect(-3,-3,18,.4,c[0]);
 if(o.load!==null)cargo(B,0,-3,13,o.tall||12,o.load||'pallet',o.seed||2);
 B.poly([[-5,-6.4],[-2,-6.4],[-1.4,-1.6],[-5,-1.6]],c[1]);B.rect(-5,-6.4,3,.6,c[0]);B.rect(-4.4,-5,1.6,2.4,'#2b2f36');
 B.line(-4,-6,-8.6,-13,1,'#2b2f36');B.line(-9.8,-13.6,-7.4,-12.6,1.2,'#14161b');wheel(B,-3.8,-1.8,1.8,spin(o,1.8,s))}

/* truck: o {kind:'reefer'|'box'|'container'|'tractor', dist, f, color (cab), trailer (colour), lights, smoke, label} — about 86×h/34 long */
export function truck(p,x,gy,h,o={}){const s=h/34,B=new Brush(p,x,gy,s,o.f||1),t=clock(o),kind=o.kind||'reefer',col=o.color||'#2f6fb0',c=tone(col),a=spin(o,4.3,s),bob=store.RM||!o.dist?0:S((o.dist||0)/s*.55)*.35,T=B.child(0,bob);
 B.shadow(-4,46,.34);
 if(kind!=='tractor'){const tc=o.trailer||'#eef1f3',k=tone(tc);
  T.rect(-46,-12,60,3,'#2b2f36');
  if(kind==='container'){const cc=o.trailer||'#b8452f',q=tone(cc);T.rect(-46,-33,60,21,q[1]);for(let i=0;i<24;i++){T.rect(-44.6+i*2.4,-31.6,1,18,q[2]);T.rect(-43.6+i*2.4,-31.6,.5,18,q[0])}T.rect(-46,-33,60,1.4,q[0]);T.rect(-46,-13.4,60,1.4,q[3])}
  else{T.rect(-46,-33,60,21,k[1]);T.rect(-46,-33,60,1.2,'#ffffff');T.rect(-46,-13.6,60,1.6,k[2]);for(let i=1;i<14;i++)T.line(-46+i*4.3,-31.6,-46+i*4.3,-14,.45,k[2]);for(let i=0;i<28;i++)T.dot(-45+i*2.14,-32,k[3]);
   T.rect(-37,-26,30,7,o.stripe||'#2f8a86');T.rect(-37,-18.6,30,1,'#e9a62c');for(let i=0;i<3;i++){T.ell(-33+i*4,-22.5,1.6,1.6,['#e86a8a','#e9c46a','#f4f4f0'][i]);T.dot(-33+i*4,-22.5,'#b8372d')}T.line(-19,-23.6,-10,-23.6,1,'#f4f7fa');T.line(-19,-21,-12,-21,.6,'#cfe0f2')}
  if(kind==='reefer'){T.rect(14,-33,5,12,'#c9ced4');T.rect(14,-33,5,1,'#eef2f4');for(let i=0;i<5;i++)T.rect(14.8,-30.6+i*1.5,3.4,.6,'#59606c');T.mat(.6,1,()=>T.rect(17,-23,1,1,'#59f08a'))}
  T.rect(-46.6,-33,1.4,21,'#8b949e');T.mat(.5,.9,()=>{T.rect(-46.8,-14,1.2,2,'#ff4a3a');for(let i=0;i<5;i++)T.dot(-44+i*14,-12.6,'#ffb020')});
  grime(T,-46,-17,60,4,tc,26,9);T.rect(-30,-9,1.4,7,'#2b2f36');T.rect(-31,-2,3.4,1,'#3a4049');T.rect(-24,-9,12,3.4,'#59606c');T.line(-23,-8.4,-13,-8.4,.5,'#9aa3ad')}
 /* tractor unit */
 T.rect(9,-11,28,3.4,'#22262c');
 T.poly([[17,-8],[17,-28],[19,-30.4],[29,-30.4],[31.4,-27],[32.8,-19.4],[38,-18.4],[39.4,-15.6],[39.4,-8]],c[1]);
 T.poly([[17,-28],[19,-30.4],[29,-30.4],[30.6,-28.2],[18,-28]],c[0]);T.rect(17,-28,2,20,c[2]);T.poly([[19,-30.4],[22,-33.4],[28,-30.4]],c[2]);
 T.mat(.95,.1,()=>{T.poly([[24,-27],[29.6,-27],[31.4,-20],[24,-20]],'#2b4660');T.poly([[25,-26.6],[26.8,-26.6],[25.4,-20.4],[24.4,-20.4]],'#8fc4de')});
 if(o.driver!==false){T.ell(27.4,-23,1.5,1.7,SKINS[2]);T.rect(25.9,-25,3.2,1.2,'#2a1c14');T.poly([[25,-20],[25.8,-21.6],[29,-21.6],[29.6,-20]],'#c2571d')}
 T.line(23.4,-27.6,23.4,-9,.45,c[3]);T.line(31,-19.6,31,-9,.45,c[3]);T.rect(24.4,-17.6,2.4,.8,'#e8eef0');T.rect(33,-16.6,5,.6,c[0]);
 for(let i=0;i<4;i++)T.rect(36,-15+i*1.5,3.4,.7,'#2b2f36');T.rect(17.6,-9,6,2.4,'#9aa3ad');T.line(18,-8,23,-8,.5,'#59606c');T.rect(36.6,-9.4,4,3,'#c9ced4');T.rect(36.6,-7,4,.8,'#59606c');
 T.mat(.6,1,()=>T.rect(38.6,-12,1.4,2,o.lights===false?'#c9c4a8':'#fff2c0'));T.mat(.5,.9,()=>T.dot(39,-9.8,'#ffb020'));if(o.lights){B.p.alpha(.12,()=>T.poly([[40,-11.6],[62,-14],[62,-2],[40,-9.8]],'#fff2c0'))}
 T.line(31,-25,34.4,-24.6,.6,'#22262c');T.rect(34,-26.6,1.4,4.6,'#2b2f36');T.dot(34.6,-25.6,'#8fc4de');
 T.rect(14.6,-31,1.6,21,'#8b949e');T.rect(14.6,-31,.5,21,'#d6dbe0');T.rect(14.2,-32,2.4,1,'#59606c');
 if(o.smoke!==false&&!store.RM)for(let i=0;i<4;i++){const v=fr(t*.8+i/4);p.alpha((1-v)*.28,()=>T.ell(15.4-v*5,-33-v*7,1+v*2.2,.8+v*1.8,'#cfd3da'))}
 grime(T,18,-13,20,4,col,14,5);
 const wh=(x)=>{B.ell(x,-4.3,5.4,5.4,'#1c1f25');wheel(B,x,-4.3,4.3,a)};
 T.poly([[29.4,-4],[30,-10],[33,-11.4],[36,-10],[36.8,-4],[35.6,-4],[35,-8.4],[33,-9.6],[31,-8.4],[30.6,-4]],'#22262c');wh(33);wh(19);wh(10);if(kind!=='tractor'){wh(-31);wh(-40.4)}}

/* van or pickup: o {kind:'van'|'pickup', dist, f, color} */
export function van(p,x,gy,h,o={}){const s=h/20,B=new Brush(p,x,gy,s,o.f||1),col=o.color||'#e8ecee',c=tone(col),a=spin(o,3.4,s),pick=o.kind==='pickup';B.shadow(0,22,.32);
 if(pick){B.poly([[-20,-4],[-20,-10],[-4,-10],[-4,-17],[6,-17],[10,-11.6],[19,-10],[20,-7],[20,-4]],c[1]);B.rect(-20,-10,16,.7,c[0]);B.rect(-18.6,-13,5.4,3,'#c9a06a');B.rect(-12.6,-12.4,6,2.4,'#b88d55')}
 else{B.poly([[-20,-4],[-20,-18],[-18,-19.4],[6,-19.4],[9,-18],[13.6,-11.6],[19,-10],[20,-7],[20,-4]],c[1]);B.rect(-18,-19.4,24,.8,c[0]);B.line(-6,-18,-6,-4.6,.45,c[2]);B.line(2,-18,2,-4.6,.45,c[2]);B.rect(-18,-12,22,2.4,o.stripe||'#2f8a86');B.rect(-18,-9.2,22,.7,'#e9a62c');B.rect(-.6,-9,2,.6,'#59606c')}
 B.mat(.95,.1,()=>{B.poly([[3.4,-16],[7.4,-16],[11.6,-11.4],[3.4,-11.4]],'#2b4660');B.poly([[4.4,-15.6],[5.8,-15.6],[4.6,-11.8],[3.8,-11.8]],'#8fc4de')});B.ell(6.4,-12.8,1.1,1.3,SKINS[1]);
 B.rect(-20,-5.4,40,1.6,c[3]);B.mat(.6,1,()=>B.rect(19,-9.4,1.2,1.8,'#fff2c0'));B.mat(.5,.8,()=>B.rect(-20.4,-10,1,2.4,'#ff4a3a'));grime(B,-20,-7,40,2,col,18,6);
 for(const x of [-12.6,12.6]){B.ell(x,-3.6,4.4,4.4,'#1c1f25');wheel(B,x,-3.4,3.4,a)}}

/* farm tractor */
export function farmTractor(p,x,gy,h,o={}){const s=h/26,B=new Brush(p,x,gy,s,o.f||1),col=o.color||'#3f8f45',c=tone(col),t=clock(o);B.shadow(1,19,.32);
 B.poly([[-9,-7],[-9,-13],[-2,-13],[2,-12],[15,-12],[16,-8],[14,-5],[-2,-5]],c[1]);B.rect(2,-12,13,.8,c[0]);for(let i=0;i<5;i++)B.line(8+i*1.3,-10.6,8+i*1.3,-7,.45,c[3]);B.rect(14.6,-11,1.6,5,'#2b2f36');
 B.line(8,-12,8,-22,1.1,'#3a4049');B.rect(7.2,-22.6,1.8,1,'#22262c');if(!store.RM)for(let i=0;i<3;i++){const v=fr(t+i/3);p.alpha((1-v)*.25,()=>B.ell(8-v*4,-23-v*6,1+v*2,.8+v*1.6,'#cfd3da'))}
 B.line(-9,-13,-8,-24,.9,'#2b2f36');B.line(1,-12,0,-24,.9,'#2b2f36');B.rect(-10,-25.4,12.4,1.6,c[2]);
 worker(p,B.wx(-4),B.wy(-7),19*s,{t,act:'drive',f:o.f||1,seed:o.seed??4,outfit:'farm'});
 B.line(1,-12,-.4,-15,.7,'#22262c');B.mat(.6,1,()=>B.rect(15.4,-11,1,1.4,'#fff2c0'));beacon(B,-3,-26,t);
 B.ell(-8,-8,9,9,c[2]);wheel(B,-8,-7.6,7.6,spin(o,7.6,s),'#e9c46a');B.ell(11.6,-4.4,5,5,c[2]);wheel(B,11.6,-4.2,4.2,spin(o,4.2,s),'#e9c46a')}

/* baggage / dolly tug with up to 3 loaded dollies behind */
export function tug(p,x,gy,h,o={}){const s=h/16,B=new Brush(p,x,gy,s,o.f||1),col=o.color||'#e8e8ee',c=tone(col),a=spin(o,2.6,s),t=clock(o),n=o.carts??2;
 for(let i=0;i<n;i++){const ox=-24-i*18;B.shadow(ox,8,.28);B.line(ox+8,-3,ox+11,-3,.8,'#14161c');B.rect(ox-8,-4.4,16,1.4,'#59606c');const u=['#c9d1da','#8fa9c2','#c9d1da'][i];
  B.poly([[ox-6,-4.4],[ox-7,-10],[ox-4,-13],[ox+6,-13],[ox+6,-4.4]],u);B.line(ox-4,-13,ox+6,-13,.6,lt(u,.4));for(let k=0;k<3;k++)B.line(ox-2+k*2.6,-12,ox-2+k*2.6,-5,.4,dk(u,.2));B.rect(ox+1,-10,3.6,2.4,'#f4f0e4');for(const w of [-5.4,5.4])wheel(B,ox+w,-1.8,1.8,a*1.4)}
 B.shadow(0,12,.3);B.poly([[-11,-3],[-11,-8],[-6,-8.6],[2,-8.6],[4,-10],[11,-9],[12,-6],[12,-3]],c[1]);B.rect(-11,-8,13,.6,c[0]);B.rect(-11,-4.4,23,1.4,c[2]);
 worker(p,B.wx(-3.4),B.wy(-4),15*s,{t,act:'drive',f:o.f||1,seed:o.seed??1,vest:'#c6e04a',helmet:'#f4f4f4'});
 B.line(2,-9,0,-11,.6,'#22262c');B.line(-8.4,-8,-8,-16,.7,'#3a4049');B.line(5,-9.6,3.6,-16,.7,'#3a4049');B.rect(-9,-17,14,1.2,'#f2c22c');beacon(B,-2,-17.6,t);B.mat(.6,1,()=>B.rect(11.2,-7,1,1.4,'#fff2c0'));
 wheel(B,-6.6,-2.6,2.6,a);wheel(B,7,-2.6,2.6,a)}

/* high loader: scissor platform; up 0..1. (x,gy) = centre on the ground; o.load draws what rides on top */
export function highLoader(p,x,gy,h,o={}){const s=h/30,B=new Brush(p,x,gy,s,o.f||1),up=o.up??.5,top=-7-up*21,t=clock(o),col=o.color||'#e0a91f',c=tone(col);B.shadow(0,19,.3);
 for(let i=0;i<2;i++){const y0=-5+(top+5)*i/2,y1=-5+(top+5)*(i+1)/2;B.line(-12,y0,12,y1,1.1,'#4a515c');B.line(12,y0,-12,y1,1.1,'#3a414c');B.ell(0,(y0+y1)/2,.9,.9,'#c9ced4')}
 B.line(-3,-5,3,(top-5)/2,1,'#c9ced4');
 B.rect(-18,-7,36,4,c[1]);B.rect(-18,-7,36,.8,c[0]);for(let i=0;i<10;i++)B.poly([[-18+i*3.6,-4.6],[-16.4+i*3.6,-4.6],[-17.4+i*3.6,-3],[-19+i*3.6,-3]],'#1c1f25');
 B.rect(13,-13,7,6,c[1]);B.mat(.95,.1,()=>B.rect(14.4,-12,4.4,3,'#8fc4de'));beacon(B,16.6,-13.6,t);
 B.rect(-14,top,28,2,c[1]);B.rect(-14,top,28,.6,c[0]);for(let i=0;i<9;i++)B.dot(-12+i*3,top+.3,'#59606c');for(const k of [-14,13.4])B.rect(k,top-6,.6,6,col);B.rect(-14,top-6,8,.5,col);
 if(o.load!==null)cargo(B,-9,top,17,11,o.load||'net',o.seed||3);
 for(const x of [-13,-6,6,13])wheel(B,x,-2.2,2.2,spin(o,2.2,s))}

/* belt loader with boxes riding up; up 0..1 sets the slope */
export function beltLoader(p,x,gy,h,o={}){const s=h/20,B=new Brush(p,x,gy,s,o.f||1),up=o.up??.6,t=clock(o),y0=-7,y1=-7-up*13,col=o.color||'#e8e8ee',c=tone(col);B.shadow(0,20,.3);
 B.line(4,-6,6,(y0+y1)/2,1,'#59606c');B.line(-6,-6,-4,(y0+y1)/2+2,1,'#59606c');
 B.rect(-16,-7,30,3.6,c[1]);B.rect(-16,-4.4,30,1,c[2]);B.rect(8,-12,6,5,c[1]);B.mat(.95,.1,()=>B.rect(9,-11,4,2.4,'#8fc4de'));
 B.line(-20,y0,20,y1,2.6,'#2b2f36');B.line(-20,y0-1,20,y1-1,.6,'#59606c');B.line(-20,y0+1.4,20,y1+1.4,.7,'#e5b323');
 for(let i=0;i<3;i++){const u=store.RM?i/3+.1:fr(t/6+i/3);box(B,-18+u*36,y0+(y1-y0)*u-3.4,5,3.8,i%2?'#c9a06a':'#d6b27e')}
 beacon(B,11,-12.6,t);for(const x of [-11,9])wheel(B,x,-3,3,spin(o,3,s))}

/* reach stacker: boom 0..1 raises the container */
export function reachStacker(p,x,gy,h,o={}){const s=h/46,B=new Brush(p,x,gy,s,o.f||1),up=o.boom??.5,col=o.color||'#e8a61f',c=tone(col),t=clock(o),ex=21,ey=-22-up*18;B.shadow(2,30,.32);
 B.poly([[-22,-7],[-22,-16],[-15,-18],[14,-14],[18,-12],[18,-7]],c[1]);B.rect(-22,-16,8,1,c[0]);for(let i=0;i<5;i++)B.line(-20+i*1.4,-14,-20+i*1.4,-9,.5,c[3]);grime(B,-22,-11,40,4,col,18,8);
 B.rect(-7,-27,11,12,'#2b2f36');B.mat(.95,.1,()=>B.rect(-5.6,-25.6,8.4,7,'#8fc4de'));B.line(-3,-25.6,-5,-19,.6,'#cfe8f4');worker(p,B.wx(-2.4),B.wy(-14.6),13*s,{t,act:'drive',f:o.f||1,seed:o.seed??2,helmet:'#f4f4f4',vest:'#f2a12c',shade:.4});B.rect(-7,-19,11,1,'#22262c');beacon(B,-2,-28,t);
 B.line(-16,-18,6,-20-up*9,1.6,'#4a515c');B.line(-18,-20,ex,ey,3.6,c[1]);B.line(-18,-21.4,ex,ey-1.4,.8,c[0]);B.line(2,-20+(ey+20)*.51,ex,ey,2.2,c[2]);
 B.rect(ex-2,ey,4,3,'#2b2f36');B.rect(ex-13,ey+3,26,2,'#3a4049');
 if(o.load!==false){const cc=o.cargo||'#2a6fc4',q=tone(cc);B.rect(ex-13,ey+5,26,11,q[1]);for(let i=0;i<10;i++)B.rect(ex-11.6+i*2.5,ey+6,1,9,q[2]);B.rect(ex-13,ey+5,26,.8,q[0]);B.rect(ex-13,ey+15.2,26,.8,q[3])}
 for(const [x,r] of [[-15,6.4],[11,7.4]]){B.ell(x,-r,r+1,r+1,'#1c1f25');wheel(B,x,-r,r,spin(o,r,s),col)}}

/* quay gantry crane seen from the side: trolley 0..1 along the boom, drop 0..1 of the spreader */
export function crane(p,x,gy,h,o={}){const s=h/60,B=new Brush(p,x,gy,s,o.f||1),col=o.color||'#e8952a',c=tone(col),t=clock(o),tr=o.trolley??.5,drop=o.drop??.5,tx=-24+tr*42,yd=-49+drop*38;
 for(const k of [-9,9]){B.line(k,0,k*.8,-52,1.8,c[1]);B.line(k-.6,0,k*.8-.6,-52,.5,c[0]);B.rect(k-3,-2,6,2,'#2b2f36');for(const w of [-1.6,1.6])wheel(B,k+w,-.9,1,0)}
 B.line(-8.6,-10,8,-30,.7,c[2]);B.line(8.6,-10,-8,-30,.7,c[2]);B.rect(-9,-31,18,1.4,c[2]);B.line(-7.6,-30,7.4,-52,.7,c[2]);
 B.rect(-28,-55,52,3,c[1]);B.rect(-28,-55,52,.7,c[0]);for(let i=-27;i<23;i+=3.4){B.line(i,-52.4,i+1.7,-54.6,.35,c[3]);B.line(i+1.7,-54.6,i+3.4,-52.4,.35,c[3])}
 B.line(-1,-55,1,-62,1,c[1]);B.line(3,-55,1,-62,1,c[2]);B.line(1,-62,-27,-55,.35,'#2b2f36');B.line(1,-62,23,-55,.35,'#2b2f36');B.rect(10,-60,9,5,'#c9d1da');B.mat(.9,.2,()=>B.rect(11,-59,3,2,'#8fc4de'));
 B.rect(tx-3,-52,6,2.4,'#2b2f36');B.rect(tx-2,-49.6,4,3,'#3a4049');B.mat(.9,.3,()=>B.rect(tx-1,-49,2,1.6,'#8fd0e8'));
 for(const k of [-2.4,2.4])B.line(tx+k*.4,-49,tx+k,yd,.35,'#1c2028');B.rect(tx-6,yd,12,1.4,'#4a515c');
 if(o.load!==false){const cc=o.cargo||'#2f7d5a',q=tone(cc);B.rect(tx-7,yd+1.4,14,7,q[1]);for(let i=0;i<6;i++)B.rect(tx-6+i*2.3,yd+2.2,.8,5.4,q[2]);B.rect(tx-7,yd+1.4,14,.6,q[0])}
 B.mat(.4,1,()=>B.dot(1,-62.6,!store.RM&&fr(t)<.5?'#ff5040':'#a8332a',2,2))}

export function drone(p,x,y,h,o={}){const s=h/6,B=new Brush(p,x,y+(store.RM?0:S(clock(o)*2.4)*h*.15),s,o.f||1),t=clock(o);
 B.line(-7,-2,7,-2,.9,'#2b2f36');B.ell(0,-1,3.4,2,'#d6dbe0');B.ell(0,-1.8,2.4,.9,'#eef2f4');B.ell(1.6,.8,1.2,1.2,'#14161b');B.mat(.9,.6,()=>B.dot(2,.8,'#8fd0e8'));
 for(const k of [-7,7]){B.rect(k-.4,-3.4,.8,1.4,'#59606c');const w=store.RM?3.4:abs(S(t*40+k))*3.4+.8;B.line(k-w,-3.6,k+w,-3.6,.5,'#9aa3ad')}B.mat(.4,1,()=>B.dot(-2.6,-.6,fr(t*1.5)<.5?'#59f08a':'#1d5a38'))}
