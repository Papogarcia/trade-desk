/* Biblioteca de muebles de las cinemáticas, contra la interfaz Pen (pen.js).
   Cada pieza tiene volumen (cara superior vista un poco desde arriba, frente y lateral con luz que entra
   por la izquierda), espesor en los tableros, patas torneadas o metálicas, sombra de contacto y oclusión
   debajo. Materiales: madera con veta, nudos y canto; cuero capitoneado con costuras; tela con pliegues;
   metal cepillado; vidrio con reflejo.
   Convención: x = centro (salvo que se diga), fy = piso, medidas en unidades del mundo (1 m = 44).
   Son puras: lo que se mueve depende solo de t y se interpola de forma continua. */
import {dk,lt,mix,hash} from './pen.js';

/* phones held upright: the sets compose with fewer and bigger pieces */
export const compact=()=>typeof innerWidth==='number'&&innerWidth<700&&innerHeight>innerWidth;

const sin=Math.sin,TAU=Math.PI*2;
export const sh=(p,a,fn)=>p.alpha(a,fn);

/* Still pieces are painted once into their own canvas and then only copied, so the 60 fps frames go to
   what moves. The key holds the arguments and the camera: while the camera travels they are painted
   directly; as soon as it rests (the same key twice) they are kept. box() is a generous outline. */
const KEPT=new Map(),SEEN=new Set();let painting=false;
export function still(fn,name,boxOf){return(p,...args)=>{const c=p.c;if(painting||!c.getTransform||typeof document==='undefined')return fn(p,...args);
 const m=c.getTransform();if(m.b||m.c)return fn(p,...args);
 const key=name+JSON.stringify(args)+[m.a,m.d,m.e,m.f].map(v=>v.toFixed(2))+c.canvas.width+'x'+c.canvas.height+compact();
 let it=KEPT.get(key);
 if(!it){if(!SEEN.has(key)){if(SEEN.size>400)SEEN.clear();SEEN.add(key);return fn(p,...args)}
  let [a,b,d,e]=boxOf(...args);const pad=(d-a)*.14;a-=pad;d+=pad;e+=pad*.8;/* wide pieces cast wide shadows */
  const X=Math.max(0,Math.floor(m.a*a+m.e)),Y=Math.max(0,Math.floor(m.d*b+m.f)),W=Math.min(c.canvas.width,Math.ceil(m.a*d+m.e))-X,H=Math.min(c.canvas.height,Math.ceil(m.d*e+m.f))-Y;
  if(W<=0||H<=0)return;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.setTransform(m.a,0,0,m.d,m.e-X,m.f-Y);
  painting=true;try{fn(new p.constructor(g,p.u),...args)}finally{painting=false}
  it={cv,X,Y};KEPT.set(key,it);if(KEPT.size>60)KEPT.delete(KEPT.keys().next().value)}
 c.setTransform(1,0,0,1,0,0);c.drawImage(it.cv,it.X,it.Y);c.setTransform(m)}}

/* ---------- textures: made once, one fill each ---------- */
const PAT=new Map();
function pattern(c,kind){let pt=PAT.get(kind);if(pt!==undefined)return pt;pt=null;
 if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d');
  const R=(x,y,w,h,col,a)=>{g.globalAlpha=a;g.fillStyle=col;g.fillRect(x,y,w,h)};
  if(kind==='plaster'){for(let i=0;i<900;i++)R(hash(i*3+1)*96|0,hash(i*7+2)*96|0,1+(i%3===0),1,i%2?'#ffffff':'#000000',.05+hash(i)*.06);
   for(let i=0;i<14;i++)R(hash(i*11)*90|0,hash(i*13)*90|0,3+hash(i*5)*9|0,2+hash(i*9)*4|0,'#000000',.025)}
  if(kind==='wood'){for(let y=1;y<96;y+=4){const a=.07+hash(y)*.13;for(let x=0;x<96;x+=3){const d=Math.round(sin(x*TAU/96*2+y)*1.6+sin(x*TAU/96*5+y*.7)*.8);R(x,y+d,3,1,'#000000',a);R(x,y+1+d,3,1,'#ffdfb0',.06)}}
   for(let i=0;i<5;i++){const x=8+hash(i*17)*74|0,y=6+hash(i*23)*80|0;for(const [rx,ry,al] of [[7,4,.1],[4,2,.16],[2,1,.34]])for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j*j)/(ry*ry+.5)));R(x-w,y+j,1,1,'#000000',al+.06);R(x+w,y+j,1,1,'#000000',al+.06)}R(x-1,y,3,1,'#000000',.3)}
   for(let i=0;i<120;i++)R(hash(i*31)*96|0,hash(i*37)*96|0,2,1,'#000000',.1)}
  if(kind==='cloth'){for(let y=0;y<96;y+=2)for(let x=(y/2)%2;x<96;x+=2){R(x,y,1,1,'#ffffff',.08);R(x,y+1,1,1,'#000000',.09)}}
  if(kind==='leather'){for(let i=0;i<1100;i++){const x=hash(i*3+2)*95|0,y=hash(i*7+1)*95|0;R(x,y,1,1,'#000000',.09);R(x+1,y,1,1,'#ffffff',.05)}for(let i=0;i<22;i++){let x=hash(i*11)*90|0,y=hash(i*19)*90|0;for(let k=0;k<6;k++){R(x+k,y+(hash(i*29+k)>.5),1,1,'#000000',.11)}}}
  if(kind==='brushed'){for(let y=0;y<96;y++)for(let x=(hash(y)*20|0);x<96;x+=10+(hash(x*7+y)*14|0))R(x,y,6+(hash(x+y*13)*14|0),1,hash(x*3+y)>.5?'#ffffff':'#000000',.07+hash(y*5+x)*.07)}
  if(kind==='brick'){for(let r=0;r<12;r++)for(let k=-1;k<7;k++){const x=k*16+(r%2)*8,y=r*8,q=hash(r*31+((k+6)%6)*7);R(x,y,15,7,q>.5?'#ffffff':'#000000',Math.abs(q-.5)*.22);R(x,y,15,1,'#ffffff',.1);R(x,y+6,15,1,'#000000',.14);R(x,y+7,16,1,'#e8d8c8',.22);R(x+15,y,1,7,'#e8d8c8',.18)}}
  if(kind==='concrete'){for(let i=0;i<700;i++)R(hash(i*3+5)*96|0,hash(i*7+9)*96|0,1+(i%4===0)*2,1,i%3?'#000000':'#ffffff',.06+hash(i)*.08)}
  pt=c.createPattern(cv,'repeat');if(pt&&pt.setTransform&&typeof DOMMatrix!=='undefined')pt.setTransform(new DOMMatrix([.5,0,0,.5,0,0]))}
 PAT.set(kind,pt);return pt}
export function tex(p,kind,x,y,w,h,a=1){const c=p.c,pt=pattern(c,kind);if(!pt||w<=0||h<=0)return;const o=c.globalAlpha;c.globalAlpha=o*a;c.fillStyle=pt;c.fillRect(x,y,w,h);c.globalAlpha=o}

/* ---------- basic solids ---------- */
const HSL=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return [h,s,l]};
const woody=c=>{if(!/^#[0-9a-f]{6}$/i.test(c))return false;const [h,s,l]=HSL(c);return h>=14&&h<=42&&s>.25&&s<.75&&l>.16&&l<.6};
export function rrPath(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}}
/* a solid block: rounded corners, light from above, a highlight on top, the shaded side; wood gets grain */
export function box(p,x,y,w,h,col,o={}){if(w<=0||h<=0)return;const c=p.c,ol=o.ol||dk(col,.45),r=o.r??Math.min(2.2,w/5,h/5);
 if(Math.min(w,h)<2.5){p.r(x,y,w,h,col);return}
 c.fillStyle=ol;rrPath(c,x,y,w,h,r);c.fill();
 const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.flat?col:lt(col,.1));g.addColorStop(.55,col);g.addColorStop(1,o.flat?col:dk(col,.14));
 c.fillStyle=g;rrPath(c,x+.5,y+.5,w-1,h-1,Math.max(0,r-.5));c.fill();
 if(o.flat)return;
 c.save();rrPath(c,x+.5,y+.5,w-1,h-1,Math.max(0,r-.5));c.clip();
 if(o.grain!==false&&woody(col)&&w>8&&h>5)tex(p,'wood',x,y,w,h,.75);
 c.globalAlpha=.35;c.fillStyle='#ffffff';c.fillRect(x+1,y+.6,w-2,.55);c.globalAlpha=.18;c.fillStyle='#000';c.fillRect(x+w-1.4,y+1,1,h-2);c.restore()}
/* a soft round shadow (contact with the floor, ambient occlusion) */
export function soft(p,x,y,rx,ry,a=.4,col='0,0,0'){const c=p.c;c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.6,`rgba(${col},${a*.55})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(-rx,-rx,rx*2,rx*2);c.restore()}
/* the contact shadow of a piece that stands on the floor: a wide soft one and a tight dark line */
export function contact(p,x,fy,w,a=.5){soft(p,x+w*.04,fy+.6,w*.66,Math.max(2.5,w*.07),a*.8);soft(p,x,fy,w*.5,1.6,a)}
/* the shadow something throws on the wall behind: three soft layers, down and to the right */
export function drop(p,x,y,w,h,a=.22){const c=p.c,o=c.globalAlpha;c.fillStyle='#000';for(let i=1;i<=3;i++){c.globalAlpha=o*a*.45;rrPath(c,x+i,y+i*1.2,w,h,2+i);c.fill()}c.globalAlpha=o}
/* one-point projection: the faces of a box that stands out from the wall, receding towards the eye point V */
export function depth(p,V,x,y,w,h,col,d=.07){const k=1-d,B=(a,b)=>[V[0]+(a-V[0])*k,V[1]+(b-V[1])*k];
 if(y>V[1])p.poly([[x,y],[x+w,y],B(x+w,y),B(x,y)],lt(col,.2));else if(y+h<V[1])p.poly([[x,y+h],[x+w,y+h],B(x+w,y+h),B(x,y+h)],dk(col,.45));
 if(x>V[0])p.poly([[x,y],[x,y+h],B(x,y+h),B(x,y)],dk(col,.18));else if(x+w<V[0])p.poly([[x+w,y],[x+w,y+h],B(x+w,y+h),B(x+w,y)],dk(col,.32))}
/* a raised panel (door, drawer front) */
export function panel(p,x,y,w,h,col,d=1.2){p.r(x,y,w,h,dk(col,.34));p.r(x,y,w-.6,h-.6,lt(col,.26));p.r(x+.6,y+.6,w-1.2,h-1.2,col);
 if(w>d*2+3&&h>d*2+3){p.r(x+d+.6,y+d+.6,w-2*d-1.2,.7,dk(col,.3));p.r(x+d+.6,y+d+.6,.7,h-2*d-1.2,dk(col,.22));p.r(x+d+1.3,y+h-d-1.3,w-2*d-2,.7,lt(col,.22));p.r(x+w-d-1.3,y+d+1.3,.7,h-2*d-2.6,lt(col,.15))}
 if(woody(col))tex(p,'wood',x+.6,y+.6,w-1.2,h-1.2,.55)}
/* a metal handle: a bar on two posts, with its shadow */
export function handle(p,x,y,w=8,col='#c9a24a'){p.r(x-w/2+.8,y+1.2,w,1.6,'rgba(0,0,0,.4)');p.r(x-w/2,y,1.2,2,dk(col,.3));p.r(x+w/2-1.2,y,1.2,2,dk(col,.3));p.r(x-w/2,y-.4,w,1.4,col);p.r(x-w/2+.5,y-.4,w-1,.5,lt(col,.55))}
export function knob(p,x,y,w=2,h=5){p.r(x+.6,y+.8,w,h,'rgba(0,0,0,.35)');p.r(x,y,w,h,'#8a8070');p.r(x,y,w*.45,h-1,'#e8e2d0')}
export const rivet=(p,x,y,col='#8a909c')=>{p.r(x,y,1,1,lt(col,.35));p.r(x+.5,y+.5,1,1,dk(col,.35))};
export function cable(p,x1,y1,x2,y2,sag,col='#1a1a20',w=.5){const c=p.c;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2,Math.max(y1,y2)+sag,x2,y2);c.stroke()}
/* a beam of light */
export function beam(p,pts,y0,y1,col,a){const c=p.c,g=c.createLinearGradient(0,y0,0,y1);const n=parseInt(col.slice(1),16),rgb=`${n>>16&255},${n>>8&255},${n&255}`;g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},${a*.12})`);
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.restore()}

/* ---------- wood ---------- */
/* a thick board seen a little from above: the top face with its veins, a lit front edge and the underside */
export function slab(p,x,y,w,col,{t=3.6,top=4,over=0}={}){
 p.poly([[x+top*.8,y-top],[x+w-top*.8,y-top],[x+w+over,y],[x-over,y]],lt(col,.2));
 p.c.save();p.c.beginPath();p.c.moveTo(x+top*.8,y-top);p.c.lineTo(x+w-top*.8,y-top);p.c.lineTo(x+w,y);p.c.lineTo(x,y);p.c.closePath();p.c.clip();tex(p,'wood',x,y-top,w,top,1);sh(p,.16,()=>p.poly([[x+w*.18,y-top],[x+w*.36,y-top],[x+w*.28,y],[x+w*.1,y]],'#ffffff'));p.c.restore();
 p.r(x+top*.8,y-top,w-top*1.6,.6,dk(col,.2));
 p.r(x-over,y,w+over*2,t,col);p.r(x-over,y,w+over*2,.8,lt(col,.45));p.r(x-over,y+t-1,w+over*2,1,dk(col,.45));tex(p,'wood',x,y+.8,w,t-1.8,1);
 p.r(x-over,y,1,t,lt(col,.2));p.r(x+w+over-1.4,y,1.4,t,dk(col,.3))}
/* a turned wooden leg, from y down to fy */
export function turnedLeg(p,x,y,fy,w,col){const h=fy-y,seg=[[0,.16,1.15],[.16,.22,.6],[.22,.62,.95],[.62,.68,1.2],[.68,.9,.7],[.9,.94,1.05],[.94,1,.6]];
 for(const [a,b,k] of seg){const ww=w*k,yy=y+h*a,hh=h*(b-a)+.2;p.r(x-ww/2,yy,ww,hh,col);p.r(x-ww/2,yy,ww*.28,hh,lt(col,.22));p.r(x+ww*.18,yy,ww*.32,hh,dk(col,.3))}
 p.r(x-w*.45,fy-1,w*.9,1,dk(col,.5))}
export function metalLeg(p,x,y,fy,w=2.4,col='#7d838f'){p.r(x-w/2,y,w,fy-y,col);p.r(x-w/2+w*.15,y,w*.22,fy-y,'#f2f4f8');p.r(x+w*.2,y,w*.3,fy-y,dk(col,.35));p.r(x-w*.8,fy-1.2,w*1.6,1.2,'#2a2a32')}

/* ---------- upholstery ---------- */
export function fabric(p,x,y,w,h,col,r=4){box(p,x,y,w,h,col,{r});p.c.save();rrPath(p.c,x+.5,y+.5,w-1,h-1,r);p.c.clip();tex(p,'cloth',x,y,w,h,1);
 const c=p.c,g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'rgba(255,255,255,.14)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.26)');c.fillStyle=g;c.fillRect(x,y,w,h);p.c.restore();
 p.r(x+r*.7,y+1.1,w-r*1.4,.6,lt(col,.28))}
export function leather(p,x,y,w,h,col,{r=4,tuft=0,stitch=true}={}){box(p,x,y,w,h,col,{r});const c=p.c;c.save();rrPath(c,x+.5,y+.5,w-1,h-1,r);c.clip();tex(p,'leather',x,y,w,h,1);
 soft(p,x+w*.34,y+h*.26,w*.4,h*.3,.2,'255,235,210');soft(p,x+w*.8,y+h*.9,w*.5,h*.5,.3);
 if(tuft){const sx=w/(tuft+.4),sy=sx*.82;for(let j=0;y+5+j*sy<y+h-3;j++)for(let i=0;i<tuft+1;i++){const bx=x+sx*(i+(j%2?.7:.2)),by=y+5+j*sy;if(bx>x+w-2)continue;
   c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=.55;c.beginPath();c.moveTo(bx,by);c.lineTo(bx+sx/2,by+sy);c.moveTo(bx,by);c.lineTo(bx-sx/2,by+sy);c.stroke();
   soft(p,bx+sx*.05,by+sy*.55,sx*.3,sy*.34,.16,'255,235,210');soft(p,bx,by,2.4,2,.55);p.r(bx-.7,by-.7,1.4,1.4,dk(col,.35));p.r(bx-.7,by-.7,.7,.7,lt(col,.45))}}
 c.restore();
 if(stitch&&w>10&&h>8){const s=lt(col,.34);for(let k=3;k<w-4;k+=3){p.r(x+k,y+2,1.5,.45,s);p.r(x+k,y+h-2.6,1.5,.45,s)}for(let k=4;k<h-4;k+=3){p.r(x+2,y+k,.45,1.5,s);p.r(x+w-2.6,y+k,.45,1.5,s)}}}

/* ---------- desks and tables ---------- */
/* an executive or a simple desk. x = left edge, fy = floor, w wide, h high (top surface) */
function desk_(p,x,fy,w,{h=33,col='#6a4830',style='exec',V}={}){const y=fy-h;
 soft(p,x+w/2+3,fy+1.5,w*.58,7,.45);soft(p,x+w/2,fy-h*.4,w*.46,h*.55,.28);
 if(style==='exec'){const pw=Math.min(36,w*.27);
  /* the back panel between the pedestals, recessed and in shade */
  box(p,x+pw,y+4,w-pw*2,h-10,dk(col,.28),{r:.6});panel(p,x+pw+4,y+7,w-pw*2-8,h-17,dk(col,.2),1.8);
  for(const [px,side] of [[x+2,0],[x+w-2-pw,1]]){if(V)depth(p,V,px,y+4,pw,h-7,col,.1);box(p,px,y+4,pw,h-7,col,{r:.8});
   const hs=[7,7,h-25];let yy=y+6;for(const dh of hs){panel(p,px+2,yy,pw-4,dh,lt(col,.04),.7);handle(p,px+pw/2,yy+Math.min(3,dh/2-.5),9);yy+=dh+1}
   p.r(px+1,fy-3,pw-2,3,dk(col,.55));p.r(px+1,fy-3,pw-2,.6,dk(col,.2))}}
 else{box(p,x+4,y+4,w-8,7,dk(col,.12),{r:.6});handle(p,x+w*.3,y+6,9);handle(p,x+w*.7,y+6,9);
  for(const lx of [x+5,x+w-5])turnedLeg(p,lx,y+4,fy,4,col);for(const lx of [x+13,x+w-13])turnedLeg(p,lx,y+11,fy-3,2.6,dk(col,.3))}
 slab(p,x,y,w,col,{t:4,top:4.4,over:2});grad(p,x+2,y+4,w-4,4,'rgba(0,0,0,.42)','rgba(0,0,0,0)')}
function grad(p,x,y,w,h,a,b){p.grad(x,y,w,h,[[0,a],[1,b]])}
function coffeeTable_(p,x,fy,w=52,col='#6a4830'){contact(p,x,fy,w);const y=fy-15;box(p,x-w/2+5,y+8,w-10,2,dk(col,.15),{r:.5});
 turnedLeg(p,x-w/2+4,y+3,fy,3.2,col);turnedLeg(p,x+w/2-4,y+3,fy,3.2,col);slab(p,x-w/2,y,w,col,{t:3,top:4})}
/* a dining table with its cloth hanging in folds (x = centre); the dishes are drawn by the set */
function diningTable_(p,x,fy,w,{h=33,col='#6b4a30',cloth='#f3ead8',stripe='#c94a68',drop:dh=9}={}){const y=fy-h,x0=x-w/2;
 soft(p,x+4,fy+3,w*.62,8,.42);soft(p,x,fy-h*.35,w*.4,h*.4,.24);
 for(const lx of [x0+14,x0+w-14])turnedLeg(p,lx,y+6,fy-4,3,dk(col,.35));
 box(p,x0+4,y+dh,w-8,3,dk(col,.2),{r:.5});
 for(const lx of [x0+6,x0+w-6])turnedLeg(p,lx,y+4,fy,5,col);
 p.poly([[x0+4,y-4],[x0+w-4,y-4],[x0+w,y],[x0,y]],lt(cloth,.3));p.r(x0+3,y-3,w-6,.6,stripe);p.r(x0+1.6,y-1.4,w-3.2,.6,stripe);
 p.r(x0,y,w,3,cloth);p.r(x0,y,w,.8,'#ffffff');
 const n=Math.floor(w/8),sw=w/n;
 for(let i=0;i<n;i++){const xx=x0+i*sw,d=dh+Math.round(sin(i*2.1)*1.6);p.r(xx,y+3,sw+.2,d-3,cloth);p.r(xx+sw*.1,y+3,sw*.34,d-3,stripe);p.r(xx+sw*.62,y+3,sw*.38,d-3,'rgba(60,20,20,.16)');p.r(xx+sw*.02,y+3,sw*.12,d-3,'rgba(255,255,255,.35)');p.r(xx,y+d,sw,.8,dk(cloth,.3))}
 p.r(x0,y+3,w,1.2,'rgba(0,0,0,.14)');tex(p,'cloth',x0,y,w,dh,1)}
export function plate(p,x,y,r=7){soft(p,x+1,y+.8,r*1.3,2,.3);p.ell(x,y-.4,r+1,2,'#c9c2b0');p.ell(x,y-.9,r,1.6,'#f7f4ec');p.ell(x,y-.9,r*.62,1,'#e2dccb')}
export function cup(p,x,y,t,col='#f4f1ea',steam=true){soft(p,x+1,y,6,1.2,.3);box(p,x-2.8,y-6,5.6,6,col,{r:1.6});p.r(x+2.6,y-4.8,1.8,.9,col);p.r(x+3.6,y-4.8,.9,3,col);p.r(x+2.6,y-2.4,1.8,.9,col);p.ell(x,y-5.8,2.2,.6,'#5a3418');p.r(x-2.3,y-3,4.6,1,'#c62828');p.r(x-2,y-5,.8,4,'#ffffff');
 if(steam){const c=p.c,a=c.globalAlpha;for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;c.globalAlpha=a*sin(k*Math.PI)*.42;p.ell(x+sin(t*1.4+i*2.1+k*3)*1.5,y-7-k*11,.7+k*1.5,.9+k*1.1,'#ffffff')}c.globalAlpha=a}}

/* ---------- seats ---------- */
/* a wooden chair seen from the front (x = centre) */
function woodChair_(p,x,fy,{col='#7a4a2e',seatH=19,back=46,cushion=null,s=1}={}){const S=v=>v*s;contact(p,x,fy,S(18));
 for(const d of [-1,1]){turnedLeg(p,x+d*S(4.6),fy-S(seatH),fy-S(5),S(1.8),dk(col,.35))}
 for(const d of [-1,1]){const q=x+d*S(6);p.r(q-S(1.2),fy-S(back),S(2.4),S(back-seatH),col);p.r(q-S(1.2),fy-S(back),S(.7),S(back-seatH),lt(col,.3));p.r(q+S(.4),fy-S(back),S(.8),S(back-seatH),dk(col,.3));p.ell(q,fy-S(back)-S(.6),S(1.7),S(1.7),lt(col,.08))}
 box(p,x-S(5),fy-S(back-1),S(10),S(6),lt(col,.06),{r:S(2.4)});p.r(x-S(3),fy-S(back-3.4),S(6),S(.6),dk(col,.3));box(p,x-S(5),fy-S(back-10),S(10),S(3),col,{r:S(1)});
 for(const k of [-2.6,0,2.6]){p.r(x+S(k)-S(.6),fy-S(back-13),S(1.3),S(back-13-seatH),col);p.r(x+S(k)-S(.6),fy-S(back-13),S(.45),S(back-13-seatH),lt(col,.3))}
 slab(p,x-S(8),fy-S(seatH),S(16),lt(col,.08),{t:S(2.6),top:S(3)});
 if(cushion)fabric(p,x-S(7),fy-S(seatH+4),S(14),S(3.4),cushion,S(1.6));
 for(const d of [-1,1])turnedLeg(p,x+d*S(6.4),fy-S(seatH-2.4),fy,S(2.4),col);p.r(x-S(6),fy-S(7),S(12),S(1),dk(col,.25))}
/* the five-star base with its castors and the gas cylinder */
function castorBase(p,x,fy,s,cy,col='#2a2a32'){const S=v=>v*s;
 for(const [dx,dy] of [[-12,-2],[-7,0],[7,0],[12,-2],[0,-3]]){const c=p.c;c.strokeStyle=col;c.lineWidth=S(2.2);c.beginPath();c.moveTo(x,fy-S(7));c.quadraticCurveTo(x+S(dx*.6),fy-S(7),x+S(dx),fy-S(3.4)+S(dy*.3));c.stroke();
  c.strokeStyle='#8a909c';c.lineWidth=S(.5);c.beginPath();c.moveTo(x,fy-S(7.8));c.quadraticCurveTo(x+S(dx*.6),fy-S(7.8),x+S(dx),fy-S(4.2)+S(dy*.3));c.stroke();
  p.ell(x+S(dx),fy-S(1.6)+S(dy*.3),S(1.9),S(1.9),'#141418');p.ell(x+S(dx-.4),fy-S(2)+S(dy*.3),S(.7),S(.7),'#8a909c')}
 p.r(x-S(1.8),fy-S(cy),S(3.6),S(cy-7),'#4a4e5a');p.r(x-S(1.1),fy-S(cy),S(.9),S(cy-7),'#e8ecf4');p.r(x-S(2.4),fy-S(11),S(4.8),S(4),col)}
/* an ergonomic office chair: head rest, mesh back with lumbar support, arms, seat, gas lift and castors */
function officeChair_(p,x,fy,{col='#343a50',s=1,head=true}={}){const S=v=>v*s;contact(p,x,fy,S(30));
 castorBase(p,x,fy,s,19);
 p.r(x-S(2),fy-S(30),S(4),S(12),'#22242c');
 box(p,x-S(11),fy-S(51),S(22),S(27),'#1c1d26',{r:S(8)});fabric(p,x-S(9.4),fy-S(49.4),S(18.8),S(23.6),col,S(7));
 for(let k=-46;k<-30;k+=2.4)p.r(x-S(8),fy+S(k),S(16),S(.5),'rgba(0,0,0,.22)');fabric(p,x-S(8),fy-S(34),S(16),S(7),lt(col,.1),S(3));
 if(head){p.r(x-S(3),fy-S(55),S(1),S(5),'#8a909c');p.r(x+S(2),fy-S(55),S(1),S(5),'#8a909c');fabric(p,x-S(7),fy-S(62),S(14),S(8),col,S(3.6))}
 for(const d of [-1,1]){p.r(x+d*S(12.4)-S(.9),fy-S(31),S(1.8),S(10),'#4a4e5a');box(p,x+d*S(12.6)-S(3),fy-S(33.4),S(6),S(3),'#20222a',{r:S(1.4)})}
 fabric(p,x-S(12),fy-S(24),S(24),S(6),lt(col,.05),S(2.8));p.r(x-S(10),fy-S(18),S(20),S(1.4),'#16171d')}
/* the manager's chair: tall buttoned leather */
function execChair_(p,x,fy,{col='#4a2a22',s=1}={}){const S=v=>v*s;contact(p,x,fy,S(34));
 castorBase(p,x,fy,s,19,'#24222a');
 leather(p,x-S(13),fy-S(62),S(26),S(42),col,{r:S(9),tuft:3});
 leather(p,x-S(8),fy-S(68),S(16),S(9),lt(col,.05),{r:S(4)});
 for(const d of [-1,1]){p.r(x+d*S(14.4)-S(1),fy-S(30),S(2),S(10),'#b9bec9');leather(p,x+d*S(15)-S(3.6),fy-S(34),S(7.2),S(5.4),col,{r:S(2.6),stitch:false});leather(p,x+d*S(13.6)-S(2),fy-S(29),S(4),S(9),dk(col,.15),{r:S(1.6),stitch:false})}
 leather(p,x-S(13),fy-S(24),S(26),S(7.4),lt(col,.04),{r:S(3.2)})}
/* a visitor chair: cantilever steel and padded leather */
export function visitorChair(p,x,fy,{col='#2f4660',s=1}={}){const S=v=>v*s;contact(p,x,fy,S(24));
 for(const d of [-1,1]){const q=x+d*S(10.4),c=p.c;c.strokeStyle='#9aa0ac';c.lineWidth=S(1.8);c.beginPath();c.moveTo(q-d*S(1.6),fy-S(34));c.lineTo(q,fy-S(27));c.lineTo(q,fy-S(3));c.quadraticCurveTo(q,fy-S(.8),q-d*S(3),fy-S(.8));c.stroke();c.strokeStyle='#f2f4f8';c.lineWidth=S(.5);c.beginPath();c.moveTo(q-S(.4),fy-S(27));c.lineTo(q-S(.4),fy-S(3));c.stroke()}
 p.r(x-S(10),fy-S(1.4),S(20),S(1.4),'#7a808c');
 leather(p,x-S(9),fy-S(39),S(18),S(18),col,{r:S(5),tuft:0});
 for(const d of [-1,1])box(p,x+d*S(10.4)-S(2.6),fy-S(30),S(5.2),S(2.6),'#24242c',{r:S(1.2)});
 leather(p,x-S(10),fy-S(20),S(20),S(6),lt(col,.06),{r:S(2.6)})}
/* a sofa (x = centre): arms, two or three seat cushions, back cushions, wooden feet */
function sofa_(p,x,fy,w=96,{col='#6b3a44',seats=3,mat='fabric',pillow='#e0a84a'}={}){const x0=x-w/2,put=mat==='leather'?(a,b,c,d,e,r)=>leather(p,a,b,c,d,e,{r}):(a,b,c,d,e,r)=>fabric(p,a,b,c,d,e,r);
 contact(p,x,fy,w+8,.55);
 put(x0+4,fy-38,w-8,26,dk(col,.1),7);
 const cw=(w-22)/seats;for(let i=0;i<seats;i++){put(x0+11+i*cw+.4,fy-40,cw-.8,24,col,6);soft(p,x0+11+i*cw+cw/2,fy-22,cw*.5,5,.3)}
 put(x0+8,fy-15,w-16,10,dk(col,.16),2);
 for(let i=0;i<seats;i++){put(x0+11+i*cw+.3,fy-20,cw-.6,8,lt(col,.07),3.4)}
 for(const [ax,d] of [[x0,1],[x0+w-13,-1]]){put(ax,fy-28,13,25,col,5.4);put(ax-1,fy-30,15,8,lt(col,.04),4)}
 for(const fx of [x0+5,x0+w-5])turnedLeg(p,fx,fy-4,fy,3.6,'#3a2418');
 if(pillow){const c=p.c;c.save();c.translate(x0+20,fy-25);c.rotate(-.2);fabric(p,-7,-7,14,13,pillow,4.4);p.r(-4,-1,8,1.2,dk(pillow,.25));c.restore()}}
/* an armchair (poltrona) with rolled arms */
function armchair_(p,x,fy,{col='#4f6a4a',s=1,mat='fabric'}={}){const S=v=>v*s,put=mat==='leather'?(a,b,c,d,e,r,o={})=>leather(p,a,b,c,d,e,{r,...o}):(a,b,c,d,e,r)=>fabric(p,a,b,c,d,e,r);
 contact(p,x,fy,S(44),.55);
 put(x-S(16),fy-S(46),S(32),S(30),col,S(11),{tuft:3});
 if(mat!=='leather'){sh(p,.22,()=>p.r(x-S(.3),fy-S(43),S(.7),S(20),'#000'));for(const [a,b] of [[-8,-39],[8,-39],[0,-32]]){soft(p,x+S(a),fy+S(b),S(2.6),S(2.4),.5);p.r(x+S(a)-.7,fy+S(b)-.7,1.4,1.4,dk(col,.3));p.r(x+S(a)-.7,fy+S(b)-.7,.7,.7,lt(col,.4))}}
 put(x-S(14),fy-S(14),S(28),S(10),dk(col,.14),S(2));
 put(x-S(13),fy-S(21),S(26),S(9),lt(col,.1),S(3.4));p.r(x-S(11),fy-S(19.4),S(22),.6,lt(col,.35));
 for(const d of [-1,1]){const ax=x+d*S(16.5);put(ax-S(4.5),fy-S(27),S(9),S(23),dk(col,.06),S(3));put(ax-S(5.6),fy-S(31),S(11.2),S(8),col,S(4));p.ell(ax,fy-S(27),S(2.6),S(2.6),dk(col,.2));p.ell(ax,fy-S(27),S(1),S(1),lt(col,.25))}
 for(const d of [-1,1])turnedLeg(p,x+d*S(17),fy-S(4.6),fy,S(3.4),'#3a2418')}

/* ---------- storage ---------- */
const BOOKC=['#8a2c2c','#2e5a8a','#2e6e45','#c9a24a','#6a4a8a','#d8d0bc','#a85a2a','#1f3a5a','#b8364a','#4a6a3a'];
/* a row of books (x = left, yB = shelf): spines of different sizes with bands and labels, some leaning
   or lying flat */
export function books(p,x,yB,w,maxH,seed=1){const c=p.c;let i=0,xx=x;
 while(xx<x+w-4){const k=Math.floor(hash(seed*31+i)*BOOKC.length),bw=2.8+hash(seed*7+i*3)*3.4,bh=maxH*(.68+hash(seed*13+i*5)*.32),col=BOOKC[k];
  if(xx+bw>x+w-2)break;
  if(hash(seed*41+i)>.9&&xx+11<x+w){for(let j=0;j<3;j++){const cc=BOOKC[(k+j*3)%10],ww=10-j*1.4;box(p,xx+j*.7,yB-2.4*(j+1),ww,2.5,cc,{r:.6,grain:false});p.r(xx+j*.7+ww-2,yB-2.4*(j+1)+.6,1.6,1.3,'#f2ead8')}xx+=11;i++;continue}
  const lean=hash(seed*17+i)>.86&&xx+bw+6<x+w;c.save();if(lean){c.translate(xx,yB);c.rotate(-.22);c.translate(-xx,-yB)}
  box(p,xx,yB-bh,bw,bh,col,{r:.7,grain:false});p.r(xx+.6,yB-bh+.8,.8,bh-1.6,lt(col,.3));
  p.r(xx+.6,yB-bh+2,bw-1.2,.6,'#e8c46a');p.r(xx+.6,yB-3,bw-1.2,.6,'#e8c46a');
  if(bh>8)p.r(xx+.8,yB-bh*.62,bw-1.6,Math.min(3.2,bh*.2),i%2?lt(col,.4):'#efe6d0');
  c.restore();xx+=bw+(lean?4.5:.35);i++}
 if(xx<x+w-3){box(p,xx+.5,yB-6,2.6,6,'#3a3a3a',{r:.5})}}
export function vase(p,x,yB,h=10,col='#3e7fb8'){soft(p,x+1,yB,6,1.2,.35);const c=p.c,g=c.createLinearGradient(x-4,0,x+4,0);g.addColorStop(0,lt(col,.4));g.addColorStop(.45,col);g.addColorStop(1,dk(col,.4));c.fillStyle=g;c.beginPath();c.moveTo(x-1.6,yB-h);c.lineTo(x+1.6,yB-h);c.quadraticCurveTo(x+1,yB-h*.7,x+4,yB-h*.4);c.quadraticCurveTo(x+4,yB,x+2,yB);c.lineTo(x-2,yB);c.quadraticCurveTo(x-4,yB,x-4,yB-h*.4);c.quadraticCurveTo(x-1,yB-h*.7,x-1.6,yB-h);c.fill();p.r(x-2,yB-h-.6,4,1.2,lt(col,.2));p.r(x-2.4,yB-h*.42,.8,h*.25,'#ffffff')}
export function trophy(p,x,yB,s=1){const c=p.c;box(p,x-4*s,yB-3*s,8*s,3*s,'#5a3a28',{r:.6});p.r(x-1*s,yB-7*s,2*s,4*s,'#c9a24a');const g=c.createLinearGradient(x-5*s,0,x+5*s,0);g.addColorStop(0,'#fff1a8');g.addColorStop(.4,'#f2c84b');g.addColorStop(1,'#a87a1a');c.fillStyle=g;c.beginPath();c.moveTo(x-5*s,yB-15*s);c.lineTo(x+5*s,yB-15*s);c.quadraticCurveTo(x+4.5*s,yB-7*s,x,yB-6.6*s);c.quadraticCurveTo(x-4.5*s,yB-7*s,x-5*s,yB-15*s);c.fill();c.strokeStyle='#c9a24a';c.lineWidth=.8*s;for(const d of [-1,1]){c.beginPath();c.arc(x+d*5*s,yB-12*s,2.2*s,-1.6,1.6,d<0);c.stroke()}}
export function boxFile(p,x,yB,w,h,col,label){box(p,x,yB-h,w,h,col,{r:.8,grain:false});p.r(x+.8,yB-h+2,w-1.6,4,'#f4f1ea');if(label)p.text(label,x+w/2,yB-h+2.4,'#2b2735',2.4,undefined,'center');p.ell(x+w/2,yB-3.4,1.2,1.2,dk(col,.4));p.r(x+w/2-.6,yB-4,1,1,'#d8dce6')}
/* a bookcase (x = left): crown, shelves with books and things, lower doors */
function bookshelf_(p,x,fy,w,h,{col='#6b4a32',V,seed=3,doors=true,items=true}={}){const y=fy-h;contact(p,x+w/2,fy,w+8,.55);drop(p,x,y,w,h,.3);
 if(V)depth(p,V,x,y,w,h,col,.09);box(p,x,y,w,h,col,{r:1});slab(p,x-2,y-3,w+4,lt(col,.06),{t:4,top:2.6});
 const dh=doors?h*.26:5,n=Math.max(2,Math.round((h-dh-4)/21)),sp=(h-dh-3)/n;
 for(let s=0;s<n;s++){const sy=y+3+s*sp,yB=sy+sp-2.6,ix=x+3.4,iw=w-6.8;p.r(ix,sy,iw,sp-1,dk(col,.5));
  p.poly([[ix,sy],[ix+3.4,sy+2.4],[ix+3.4,yB],[ix,yB+1.6]],dk(col,.32));grad(p,ix,sy,iw,7,'rgba(0,0,0,.5)','rgba(0,0,0,0)');
  const k=(s+seed)%4,H=sp-6;
  if(!items||k===0)books(p,ix+2,yB,iw-4,H,seed*7+s);
  else if(k===1){books(p,ix+2,yB,iw*.58,H,seed*11+s);trophy(p,ix+iw*.8,yB,Math.min(1,H/16))}
  else if(k===2){const bw=Math.min(8,(iw*.5)/3.4);['#c62828','#3e7fb8','#2e7d4f'].forEach((c,i)=>boxFile(p,ix+2+i*(bw+.6),yB,bw,H,c,['AWB','DEX','INV'][i]));books(p,ix+2+3*(bw+.6)+1,yB,iw-5-3*(bw+.6),H,seed*13+s)}
  else{vase(p,ix+8,yB,Math.min(11,H),'#c8673c');books(p,ix+15,yB,iw*.44,H*.9,seed*17+s);box(p,ix+iw-14,yB-9,11,9,'#b8874e',{r:1});p.r(ix+iw-10,yB-9,3,9,'#d8b080')}
  slab(p,ix,yB+.6,iw,lt(col,.14),{t:2,top:1.4})}
 if(doors){const by=fy-dh;for(const i of [0,1]){const bw=(w-5)/2,bx=x+2+i*(bw+1);panel(p,bx,by,bw,dh-4,lt(col,.04),2.2);handle(p,bx+(i?5:bw-5),by+4,5)}}
 p.r(x+1,fy-3.4,w-2,3.4,dk(col,.5));p.r(x+1,fy-3.4,w-2,.6,lt(col,.1))}
/* a steel filing cabinet (x = left) */
function fileCabinet_(p,x,fy,w=28,h=52,{col='#8a94a6',V}={}){const y=fy-h,n=Math.max(2,Math.round(h/17)),dh=(h-5)/n;contact(p,x+w/2,fy,w+8);
 if(V)depth(p,V,x,y,w,h,col,.11);box(p,x,y,w,h,col,{r:1.4});tex(p,'brushed',x+1,y+1,w-2,h-2,1);
 for(let i=0;i<n;i++){const yy=y+2+i*dh;panel(p,x+2,yy,w-4,dh-1.2,col,.8);handle(p,x+w/2,yy+dh*.52,w*.34,'#d8dce6');box(p,x+w/2-5,yy+2.2,10,3.6,'#c9ccd3',{r:.4,flat:1});p.r(x+w/2-3.6,yy+3,7.2,2,'#f4f1ea');p.r(x+w/2-2.6,yy+3.8,5,.5,'#5a5f6a')}
 p.ell(x+w-4.4,y+4.6,1.3,1.3,'#d8dce6');p.r(x+w-4.6,y+4,.5,1.4,'#3a3e48');slab(p,x-1,y-1.6,w+2,lt(col,.1),{t:2,top:2});p.r(x+1,fy-2.6,w-2,2.6,dk(col,.55))}
/* a low cabinet or credenza (x = left) with doors, drawers in the middle and turned feet */
function credenza_(p,x,fy,w,h=30,{col='#6b4a32',V,doors=3,feet=true}={}){const y=fy-h,ft=feet?5:0;contact(p,x+w/2,fy,w+6,.5);
 if(V)depth(p,V,x,y,w,h-ft,col,.11);box(p,x,y,w,h-ft,col,{r:1});const bw=(w-4)/doors;
 for(let i=0;i<doors;i++){const bx=x+2+i*bw;if(doors>2&&i===(doors>>1)){const dh=(h-ft-5)/3;for(let j=0;j<3;j++){panel(p,bx+.6,y+2.6+j*dh,bw-1.2,dh-.6,lt(col,.05),.6);handle(p,bx+bw/2,y+2.6+j*dh+dh*.4,8)}}
  else{panel(p,bx+.6,y+2.6,bw-1.2,h-ft-5,lt(col,.03),2.4);knob(p,bx+(i%2?3:bw-5),y+(h-ft)*.45,1.8,5)}}
 if(feet){for(const fx of [x+4,x+w-4])turnedLeg(p,fx,fy-ft,fy,3.6,dk(col,.2))}
 slab(p,x-2,y,w+4,lt(col,.1),{t:3,top:3.6});grad(p,x,y+3,w,3,'rgba(0,0,0,.35)','rgba(0,0,0,0)')}
export function nightstand(p,x,fy,w=24,{col='#6b4a32'}={}){contact(p,x,fy,w+6);box(p,x-w/2,fy-24,w,19,col,{r:.8});panel(p,x-w/2+2,fy-22,w-4,7,lt(col,.05),.6);handle(p,x,fy-19,7);panel(p,x-w/2+2,fy-14,w-4,8,lt(col,.05),.8);knob(p,x-1,fy-12,2,3);
 for(const d of [-1,1])turnedLeg(p,x+d*(w/2-3),fy-5,fy,3,dk(col,.2));slab(p,x-w/2-1,fy-26,w+2,lt(col,.1),{t:2.4,top:2.8})}
/* a bed seen from its side: head board on the left, mattress, pillow, folded blanket */
function bed_(p,x,fy,w=90,{col='#6b4a30',cover='#3a4a8a'}={}){contact(p,x+w/2,fy,w+10,.55);
 box(p,x-5,fy-54,9,54,col,{r:3.4});p.ell(x-.5,fy-55,5,3,lt(col,.1));box(p,x+w-4,fy-34,8,34,col,{r:2.6});
 box(p,x+2,fy-18,w-4,13,col,{r:1});panel(p,x+8,fy-16,w/2-12,9,lt(col,.05),1);panel(p,x+w/2+2,fy-16,w/2-12,9,lt(col,.05),1);
 fabric(p,x+2,fy-28,w-5,11,'#e9e4d6',3.6);fabric(p,x+28,fy-31,w-31,15,cover,4.6);
 for(let k=x+40;k<x+w-6;k+=14){p.r(k,fy-28,.8,11,dk(cover,.3));p.r(k+.8,fy-28,.6,11,lt(cover,.2))}fabric(p,x+26,fy-32,9,17,'#e9e4d6',3);
 fabric(p,x+5,fy-39,22,13,'#f4f1ea',6);p.r(x+10,fy-33,12,.6,'#c9c4b8')}

/* ---------- kitchen ---------- */
function fridge_(p,x,fy,w=30,h=76,{V,col='#dfe5ec'}={}){contact(p,x+w/2,fy,w+8,.55);if(V)depth(p,V,x,fy-h,w,h,col,.1);box(p,x,fy-h,w,h,col,{r:3});tex(p,'brushed',x+1,fy-h+1,w-2,h-2,.8);
 const c=p.c,g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'rgba(255,255,255,.1)');g.addColorStop(.16,'rgba(255,255,255,.65)');g.addColorStop(.3,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,60,90,.22)');c.fillStyle=g;c.fillRect(x+1,fy-h+2,w-2,h-6);
 const sp=fy-h*.6;p.r(x+.5,sp,w-1,1.2,'#7a828e');p.r(x+.5,sp+1.2,w-1,.8,'#ffffff');
 for(const [a,l] of [[fy-h+7,h*.4-12],[sp+5,18]]){p.r(x+w-4.2,a+1.4,2.4,l,'rgba(0,0,0,.3)');box(p,x+w-5.4,a,2.8,l,'#aeb4c0',{r:1.2});p.r(x+w-4.8,a+1,.7,l-2,'#ffffff')}
 p.r(x+2,fy-3.4,w-4,3.4,'#4a4e5a');for(let k=4;k<w-4;k+=2.6)p.r(x+k,fy-2.6,1.2,1.8,'#20222a')}
/* a gas stove: back guard, four burners with grates, oven with window and handle */
export function stove(p,x,fy,w=30,{V,t=0}={}){contact(p,x+w/2,fy,w+6);if(V)depth(p,V,x,fy-40,w,40,'#d8dde4',.14);
 box(p,x+1,fy-47,w-2,8,'#c9ccd3',{r:1.4});
 box(p,x,fy-40,w,40,'#e4e8ee',{r:1});tex(p,'brushed',x+1,fy-39,w-2,38,1);
 p.r(x+1,fy-37.6,w-2,5,'#aeb4c0');for(let i=0;i<4;i++){const kx=x+4.6+i*(w-9)/3;p.ell(kx,fy-35,1.7,1.7,'#24242c');p.r(kx-.25,fy-36.8,.6,1.8,'#f4f1ea')}
 box(p,x+2,fy-31,w-4,22,'#c2c7d0',{r:1.2});box(p,x+4,fy-26,w-8,13,'#16141a',{r:1.2});grad(p,x+4.5,fy-19,w-9,6,'rgba(255,140,60,0)','rgba(255,140,60,.6)');for(let k=fy-22;k<fy-15;k+=3)p.r(x+5,k,w-10,.4,'#8a8a92');
 sh(p,.25,()=>p.poly([[x+6,fy-26],[x+12,fy-26],[x+7,fy-13],[x+4,fy-13]],'#fff'));handle(p,x+w/2,fy-29.4,w-12,'#8a909c');p.r(x+2,fy-6,w-4,6,'#9aa0ac');panel(p,x+3,fy-5.4,w-6,4.6,'#aeb4c0',.5);
 p.r(x-1,fy-41.6,w+2,2,'#3a3a42');p.r(x-1,fy-41.6,w+2,.5,'#8a909c');for(let i=0;i<3;i++){const gx=x+2+i*(w-10)/2;p.r(gx,fy-43,6,1,'#16161c');p.r(gx+.6,fy-44.2,1,1.4,'#16161c');p.r(gx+4.4,fy-44.2,1,1.4,'#16161c')}}
/* a kitchen counter (x = left): stone top, drawers over doors, plinth */
function counter_(p,x,fy,w,{h=40,col='#b98a55',top='#e9e4d6',V,bays=4}={}){contact(p,x+w/2,fy,w,.45);if(V)depth(p,V,x,fy-h,w,h,col,.13);
 box(p,x,fy-h,w,h,col,{r:.8});const bw=(w-4)/bays;
 for(let i=0;i<bays;i++){const bx=x+2+i*bw;panel(p,bx+.6,fy-h+4,bw-1.2,8,lt(col,.06),.6);handle(p,bx+bw/2,fy-h+7,8,'#d8dce6');panel(p,bx+.6,fy-h+13.4,bw-1.2,h-18,lt(col,.04),2.4);handle(p,bx+(i%2?5:bw-5),fy-h+17,4,'#d8dce6')}
 p.r(x+2,fy-4,w-4,4,dk(col,.55));slab(p,x-2,fy-h-2,w+4,top,{t:3,top:4});for(let i=0;i<w*.6;i++)p.r(x+hash(i*5)*w,fy-h-5.6+hash(i*9)*6,1,.5,i%2?dk(top,.22):'#ffffff');grad(p,x,fy-h+1,w,3.4,'rgba(0,0,0,.35)','rgba(0,0,0,0)')}

/* ---------- lamps ---------- */
export function shade(p,x,yTop,wT,wB,h,col){const c=p.c;c.fillStyle=dk(col,.35);c.beginPath();c.moveTo(x-wT/2,yTop);c.lineTo(x+wT/2,yTop);c.quadraticCurveTo(x+wB/2-1,yTop+h*.4,x+wB/2,yTop+h);c.lineTo(x-wB/2,yTop+h);c.quadraticCurveTo(x-wB/2+1,yTop+h*.4,x-wT/2,yTop);c.fill();
 const g=c.createLinearGradient(x-wB/2,0,x+wB/2,0);g.addColorStop(0,lt(col,.2));g.addColorStop(.5,col);g.addColorStop(1,dk(col,.24));c.fillStyle=g;c.beginPath();c.moveTo(x-wT/2+.5,yTop+.5);c.lineTo(x+wT/2-.5,yTop+.5);c.quadraticCurveTo(x+wB/2-1.4,yTop+h*.4,x+wB/2-.5,yTop+h-.5);c.lineTo(x-wB/2+.5,yTop+h-.5);c.quadraticCurveTo(x-wB/2+1.4,yTop+h*.4,x-wT/2+.5,yTop+.5);c.fill();
 p.r(x-wT/2,yTop,wT,1,lt(col,.3));p.r(x-wB/2,yTop+h-1.6,wB,1,dk(col,.2));
 c.fillStyle='#fff6c8';c.beginPath();c.ellipse(x,yTop+h,wB/2-1,1.2,0,0,TAU);c.fill()}
export function floorLamp(p,x,fy,{h=80,col='#e8d0a0',lit=true}={}){contact(p,x,fy,18);p.ell(x,fy-1,7,1.8,'#2a2a32');p.ell(x,fy-1.6,5,1.2,'#8a909c');metalLeg(p,x,fy-h+8,fy-2,2,'#5a5f6a');p.ell(x,fy-h*.55,1.8,2.4,'#c9a24a');
 shade(p,x,fy-h-3,10,19,13,col);if(lit){beam(p,[[x-8,fy-h+10],[x+8,fy-h+10],[x+20,fy],[x-20,fy]],fy-h+10,fy,'#ffd890',.13);p.glow(x,fy-h+8,34,'#ffd890',.3)}}
export function tableLamp(p,x,yB,{col='#2e7d5a',s=1,lit=true,glow=30}={}){const S=v=>v*s;soft(p,x+1,yB,S(9),S(1.6),.4);p.ell(x,yB-S(1),S(5),S(1.5),'#c9a24a');p.r(x-S(.8),yB-S(13),S(1.6),S(12),'#c9a24a');p.r(x-S(.6),yB-S(13),S(.5),S(12),'#fff1b0');
 shade(p,x,yB-S(19),S(8),S(15),S(7.4),col);p.r(x+S(5),yB-S(12),S(.4),S(5),'#c9a24a');if(lit){beam(p,[[x-S(6),yB-S(11.6)],[x+S(6),yB-S(11.6)],[x+S(14),yB],[x-S(14),yB]],yB-S(11.6),yB,'#ffd890',.2);p.glow(x,yB-S(12),S(glow),'#ffd890',.3)}}
export function pendant(p,x,yTop,len,{col='#e8c46a',w=20}={}){p.r(x-5,yTop,10,2,'#4a3020');p.r(x-.4,yTop,.9,len,'#2b1d14');shade(p,x,yTop+len,w*.5,w,9,col);p.ell(x,yTop+len+10,2.6,1.8,'#fffbe0')}

/* ---------- decoration ---------- */
function rug_(p,x,y,w,d,{col='#4f6595',edge='#33476e',motif='#f2b84b'}={}){const q=(u,v)=>[x+u*(w/2+v*14),y+v*d];
 p.poly([q(-1,0),q(1,0),q(1,1),q(-1,1)],edge);p.poly([q(-.93,.1),q(.93,.1),q(.93,.9),q(-.93,.9)],col);p.poly([q(-.8,.24),q(.8,.24),q(.8,.76),q(-.8,.76)],dk(col,.12));p.poly([q(-.76,.3),q(.76,.3),q(.76,.7),q(-.76,.7)],col);
 for(let u=-.66;u<=.67;u+=.133){const [mx,my]=q(u,.5);p.poly([[mx,my-d*.17],[mx+2.6,my],[mx,my+d*.17],[mx-2.6,my]],motif);p.r(mx-.5,my-.5,1,1,'#e0577a')}
 p.c.save();p.c.beginPath();[q(-1,0),q(1,0),q(1,1),q(-1,1)].forEach(([a,b],i)=>i?p.c.lineTo(a,b):p.c.moveTo(a,b));p.c.closePath();p.c.clip();tex(p,'cloth',x-w/2-20,y,w+40,d,1);p.c.restore();
 for(let v=0;v<=1;v+=.09){const [a,b]=q(-1,v),[c,e]=q(1,v);p.r(a-3,b,3,.6,'#e8dcc0');p.r(c,e,3,.6,'#e8dcc0')}}
export function picture(p,x,y,w,h,{col='#5a3a24',art='land'}={}){drop(p,x-2,y-2,w+4,h+4,.35);box(p,x-2.4,y-2.4,w+4.8,h+4.8,col,{r:1});p.r(x-.8,y-.8,w+1.6,h+1.6,dk(col,.4));p.r(x,y,w,h,'#f2ead8');const m=Math.min(w,h)*.12,ix=x+m,iy=y+m,iw=w-m*2,ih=h-m*2;
 if(art==='land'){p.grad(ix,iy,iw,ih,[[0,'#8ec4e8'],[1,'#f2d8a8']]);p.poly([[ix,iy+ih*.7],[ix+iw*.3,iy+ih*.35],[ix+iw*.55,iy+ih*.62],[ix+iw*.75,iy+ih*.44],[ix+iw,iy+ih*.66],[ix+iw,iy+ih],[ix,iy+ih]],'#5a7a8a');p.poly([[ix,iy+ih*.78],[ix+iw*.5,iy+ih*.66],[ix+iw,iy+ih*.82],[ix+iw,iy+ih],[ix,iy+ih]],'#5a8a4a');p.ell(ix+iw*.78,iy+ih*.24,iw*.08,iw*.08,'#fff1b0')}
 else if(art==='plane'){p.grad(ix,iy,iw,ih,[[0,'#2a3a6a'],[1,'#e8905a']]);p.r(ix+iw*.2,iy+ih*.5,iw*.56,ih*.1,'#f4f1ea');p.poly([[ix+iw*.68,iy+ih*.5],[ix+iw*.76,iy+ih*.24],[ix+iw*.82,iy+ih*.24],[ix+iw*.78,iy+ih*.5]],'#c8326a');p.poly([[ix+iw*.38,iy+ih*.58],[ix+iw*.56,iy+ih*.58],[ix+iw*.3,iy+ih*.82],[ix+iw*.26,iy+ih*.82]],'#c9ccd3')}
 sh(p,.18,()=>p.poly([[x,y],[x+w*.3,y],[x,y+h*.6]],'#ffffff'))}
/* a curtain with real fall, gathered by a tie-back (x0 = its outer edge, s = 1 left side, -1 right) */
export function curtain(p,x0,s,top,bot,w,col){const c=p.c,mid=top+(bot-top)*.66,o=x0,i=x0+s*w,xa=Math.min(o,i)-3;
 const path=()=>{c.beginPath();c.moveTo(o,top);c.lineTo(i,top);c.bezierCurveTo(i,top+(mid-top)*.5,i-s*w*.2,mid-8,o+s*w*.42,mid);c.bezierCurveTo(o+s*w*.9,mid+9,i-s*w*.12,bot-12,i-s*w*.05,bot);c.quadraticCurveTo((o+i)/2,bot+3,o,bot);c.closePath()};
 drop(p,Math.min(o,i),top,w*.8,bot-top,.18);c.fillStyle=dk(col,.14);path();c.fill();c.save();path();c.clip();
 for(let k=xa;k<xa+w+8;k+=3.8){p.grad(k,top,1.9,bot-top,[[0,lt(col,.2)],[1,lt(col,.04)]]);p.r(k+2.4,top,1.1,bot-top+4,dk(col,.34));p.r(k+1.9,top,.5,bot-top+4,dk(col,.15))}
 tex(p,'cloth',xa,top,w+8,bot-top+4,1);c.restore();
 const tx=s>0?o:o-w*.5;p.r(tx,mid-1.2,w*.5,2.4,'#d8b45a');p.r(tx,mid+1.2,w*.5,.7,'#8a6a2a');p.r(tx+w*.2,mid+1.2,1.4,4,'#d8b45a')}
export function rod(p,x0,x1,y){p.r(x0,y,x1-x0,2.4,'#3a2a1a');p.r(x0,y,x1-x0,.7,'#8a6a4a');for(const x of [x0,x1]){p.ell(x,y+1,2,2,'#c9a24a');p.r(x-.8,y,.8,.8,'#fff1b0')}for(let k=x0+5;k<x1-3;k+=7)p.r(k,y+1.4,1.4,2.6,'#c9a24a')}
/* a potted plant (base at x, fy): tapered pot with a rim and soil, curved leaves that sway very softly */
export function plant(p,x,fy,s=1,pot='#b5643a',t=0){const c=p.c;soft(p,x+1.4*s,fy,9*s,2*s,.45);
 c.fillStyle=dk(pot,.4);c.beginPath();c.moveTo(x-5.5*s,fy-9*s);c.lineTo(x+5.5*s,fy-9*s);c.lineTo(x+4*s,fy);c.lineTo(x-4*s,fy);c.closePath();c.fill();
 const g=c.createLinearGradient(x-5*s,0,x+5*s,0);g.addColorStop(0,lt(pot,.22));g.addColorStop(.55,pot);g.addColorStop(1,dk(pot,.28));c.fillStyle=g;c.beginPath();c.moveTo(x-5*s,fy-8.6*s);c.lineTo(x+5*s,fy-8.6*s);c.lineTo(x+3.6*s,fy-.4);c.lineTo(x-3.6*s,fy-.4);c.closePath();c.fill();
 box(p,x-6.2*s,fy-10.5*s,12.4*s,2.4*s,lt(pot,.08),{r:1});p.ell(x,fy-10.4*s,5*s,.9*s,'#3a2618');
 [[-.25,13],[.45,14],[1.15,11],[-1,12],[1.75,9],[-1.65,10],[.1,17],[.8,13],[-.6,15],[-.1,9],[.55,8]].forEach(([a0,len],i)=>{const a=a0+sin(t*.8+i*1.7)*.035,col=['#2e6e3d','#3d8b4f','#4fa35e'][i%3],bx=x,by=fy-10*s,tx=bx+sin(a)*len*s,ty=by-Math.cos(a)*len*s+len*len*.012*s,mx=(bx+tx)/2,my=(by+ty)/2,nx=-(ty-by)*.24,ny=(tx-bx)*.24;
  c.fillStyle=col;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(mx+nx,my+ny,tx,ty);c.quadraticCurveTo(mx-nx,my-ny,bx,by);c.fill();
  c.fillStyle=lt(col,.14);c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(mx+nx*(a<0?1:-1)*.8,my+ny*(a<0?1:-1)*.8,tx,ty);c.quadraticCurveTo(mx,my,bx,by);c.fill();
  c.strokeStyle=dk(col,.3);c.lineWidth=.35*s;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(mx,my,tx,ty);c.stroke()})}
/* a flat screen on its foot; view(x,y,w,h) draws the picture */
export function tv(p,x,yB,w,h,view){soft(p,x,yB,w*.45,1.8,.45);box(p,x-6,yB-1.6,12,1.8,'#3a3a46',{r:.6});p.r(x-1.6,yB-4,3.2,3,'#22222a');
 box(p,x-w/2,yB-4-h,w,h,'#17161c',{r:1.6});view(x-w/2+1.6,yB-4-h+1.6,w-3.2,h-3.6);sh(p,.22,()=>p.poly([[x-w/2+1.6,yB-h-2.4],[x-w*.14,yB-h-2.4],[x-w/2+1.6,yB-h*.35]],'#ffffff'));p.r(x+w/2-4,yB-5.6,1,1,'#6dff9a');p.r(x-w/2+1,yB-4-h+.5,w-2,.5,'#6a6a78')}
function coatRack_(p,x,fy,{coat='#3a4a6a'}={}){contact(p,x,fy,18);const c=p.c;for(const d of [-1,0,1]){c.strokeStyle='#3a2418';c.lineWidth=1.8;c.beginPath();c.moveTo(x,fy-8);c.quadraticCurveTo(x+d*5,fy-7,x+d*8,fy-.6);c.stroke()}
 p.r(x-1.3,fy-80,2.6,74,'#5a3a24');p.r(x-1,fy-80,.7,74,'#8a6040');p.ell(x,fy-81,2.4,2.4,'#6b4a30');for(const d of [-1,1]){p.r(x+(d<0?-7:1),fy-74,6,1.4,'#5a3a24');p.ell(x+d*7,fy-74.6,1.2,1.2,'#c9a24a')}
 if(coat){c.fillStyle=coat;c.beginPath();c.moveTo(x-6,fy-74);c.quadraticCurveTo(x-13,fy-62,x-12,fy-38);c.lineTo(x-2,fy-36);c.quadraticCurveTo(x-1,fy-60,x-6,fy-74);c.fill();p.r(x-7,fy-70,1,30,dk(coat,.3));p.r(x-10,fy-60,.7,20,lt(coat,.2));p.r(x-9,fy-68,4,1,lt(coat,.3))}
 box(p,x+3,fy-75,9,4,'#8a7a5a',{r:2});p.ell(x+7.5,fy-75.5,3,2,'#9a8a6a')}
/* a control desk of the operations room (x = centre): sloped top with keys, screens on arms */
export function opsConsole(p,x,fy,w,{t=0,V,screens=2,seed=0}={}){const x0=x-w/2,col='#343c56';contact(p,x,fy,w+6,.55);
 if(V)depth(p,V,x0,fy-28,w,28,col,.13);box(p,x0+2,fy-26,w-4,26,col,{r:1});tex(p,'brushed',x0+3,fy-25,w-6,24,.8);
 for(const bx of [x0+5,x0+w-19]){panel(p,bx,fy-22,14,18,'#3c445e',1.6);for(let k=0;k<4;k++)p.r(bx+3+k*2.2,fy-19,1,6,'#161a28')}
 p.r(x0+22,fy-22,w-44,18,'#1b2032');grad(p,x0+22,fy-22,w-44,6,'rgba(0,0,0,.5)','rgba(0,0,0,0)');
 slab(p,x0-1,fy-30,w+2,'#4c567a',{t:3,top:4.6});p.r(x0,fy-27,w,.8,'rgba(56,208,176,.55)');
 const sw=Math.min(24,(w-8)/screens);
 for(let i=0;i<screens;i++){const sx=x+(i-(screens-1)/2)*(sw+2);p.r(sx-1,fy-36,2,5,'#4a5270');box(p,sx-sw/2,fy-51,sw,16,'#14161e',{r:1.2});p.grad(sx-sw/2+1.2,fy-49.8,sw-2.4,13.2,[[0,'#1c4652'],[1,'#0b2229']]);
  for(let j=0;j<4;j++){const L=4+(sw-10)*(.5+.5*sin(t*.5+j*1.9+i*2+seed));p.r(sx-sw/2+3,fy-48+j*2.8,1.4,1,'#f2b84b');p.r(sx-sw/2+6,fy-48+j*2.8,L,1,j%2?'#38d0b0':'#7fd8ff')}
  sh(p,.12,()=>p.poly([[sx-sw/2+1.2,fy-49.8],[sx-sw/2+9,fy-49.8],[sx-sw/2+1.2,fy-41]],'#fff'));p.glow(sx,fy-43,14,'#38d0b0',.12)}
 box(p,x-10,fy-32.6,20,2.2,'#20242f',{r:.6});for(let k=-9;k<9;k+=2.2)p.r(x+k,fy-32.1,1.4,.8,'#9aa0b8')}
/* the acceptance counter of the booth: from x0 to x1, its top at y, going down off the picture */
function boothCounter_(p,x0,x1,y,{col='#7a5236'}={}){const w=x1-x0;
 box(p,x0,y+4,w,60,col,{r:.6});
 for(let x=x0+4,i=0;x<x1-36;x+=40,i++){panel(p,x,y+10,36,48,lt(col,.05),4);panel(p,x+8,y+18,20,32,col,1.4);for(const [a,b] of [[2,12],[33,12],[2,55],[33,55]])rivet(p,x+a,y+b,'#c9a24a')}
 for(let x=x0+1;x<x1;x+=40){p.r(x,y+6,2,56,dk(col,.35));p.r(x+2,y+6,.7,56,lt(col,.2))}
 grad(p,x0,y+4,w,8,'rgba(0,0,0,.45)','rgba(0,0,0,0)');
 p.r(x0,y+38,w,2,'#c9a24a');p.r(x0,y+38,w,.6,'#fff1b0');p.r(x0,y+40,w,.8,'#6a4a1a');
 slab(p,x0-3,y,w+6,lt(col,.14),{t:4.6,top:4.6})}
/* a school desk with its chair behind (s = size) */
function schoolDesk_(p,x,fy,s,{paper=false,chair='#3e7fb8'}={}){const S=v=>v*s,y=fy-S(30);soft(p,x+S(2),fy,S(21),S(3.2),.34);
 for(const d of [-1,1]){metalLeg(p,x+d*S(7),fy-S(34),fy-S(4),S(1.6),'#6a707c')}
 box(p,x-S(9),fy-S(46),S(18),S(13),chair,{r:S(3.4)});p.r(x-S(6.4),fy-S(44),S(12.8),S(1),lt(chair,.4));p.r(x-S(4),fy-S(38),S(8),S(1.6),dk(chair,.35));
 box(p,x-S(13),y+S(4),S(26),S(7),'#8a6a34',{r:S(.8)});p.r(x-S(11),y+S(6),S(22),S(3),'#4a3820');
 for(const d of [-1,1])metalLeg(p,x+d*S(14),y+S(3),fy,S(2),'#7d838f');p.r(x-S(14),fy-S(8),S(28),S(1.4),'#5a606c');
 slab(p,x-S(16),y,S(32),'#c29a48',{t:S(3),top:S(3.6)});
 if(paper){box(p,x-S(8),y-S(3.4),S(11),S(2.6),'#f4f1ea',{flat:1});p.r(x-S(6.6),y-S(2.6),S(7),S(.5),'#9aa0aa');p.r(x+S(5),y-S(2.4),S(7),S(1.1),'#f2b84b')}}

export const bookshelf=still(bookshelf_,'bookshelf',(x,fy,w,h)=>[x-16,fy-h-26,x+w+20,fy+12]);
export const desk=still(desk_,'desk',(x,fy,w,o={})=>[x-22,fy-(o.h||33)-24,x+w+26,fy+14]);
export const coffeeTable=still(coffeeTable_,'coffeeTable',(x,fy,w=52)=>[x-w/2-16,fy-36,x+w/2+20,fy+12]);
export const diningTable=still(diningTable_,'diningTable',(x,fy,w,o={})=>[x-w/2-22,fy-(o.h||33)-20,x+w/2+26,fy+14]);
export const woodChair=still(woodChair_,'woodChair',(x,fy,o={})=>{const s=o.s||1;return[x-22*s,fy-70*s,x+24*s,fy+12]});
export const officeChair=still(officeChair_,'officeChair',(x,fy,o={})=>{const s=o.s||1;return[x-34*s,fy-90*s,x+36*s,fy+14]});
export const execChair=still(execChair_,'execChair',(x,fy,o={})=>{const s=o.s||1;return[x-40*s,fy-100*s,x+42*s,fy+16]});
export const sofa=still(sofa_,'sofa',(x,fy,w=96)=>[x-w/2-30,fy-76,x+w/2+34,fy+18]);
export const armchair=still(armchair_,'armchair',(x,fy,o={})=>{const s=o.s||1;return[x-46*s,fy-76*s,x+50*s,fy+18]});
export const fileCabinet=still(fileCabinet_,'fileCabinet',(x,fy,w=28,h=52)=>[x-18,fy-h-24,x+w+22,fy+12]);
export const credenza=still(credenza_,'credenza',(x,fy,w,h=30)=>[x-18,fy-h-24,x+w+22,fy+12]);
export const bed=still(bed_,'bed',(x,fy,w=90)=>[x-24,fy-78,x+w+28,fy+18]);
export const fridge=still(fridge_,'fridge',(x,fy,w=30,h=76)=>[x-20,fy-h-24,x+w+24,fy+12]);
export const counter=still(counter_,'counter',(x,fy,w,o={})=>[x-20,fy-(o.h||40)-26,x+w+24,fy+14]);
export const rug=still(rug_,'rug',(x,y,w,d)=>[x-w/2-24,y-4,x+w/2+24,y+d+5]);
export const boothCounter=still(boothCounter_,'boothCounter',(x0,x1,y)=>[x0-20,y-30,x1+20,y+110]);
export const schoolDesk=still(schoolDesk_,'schoolDesk',(x,fy,s)=>[x-30*s,fy-60*s,x+32*s,fy+10*s]);
export const coatRack=still(coatRack_,'coatRack',(x,fy)=>[x-22,fy-96,x+22,fy+8]);
