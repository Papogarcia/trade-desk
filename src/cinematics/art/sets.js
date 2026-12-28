/* Escenarios de las cinemáticas (versión 3).
   Escala común con los personajes: 1 metro = 44 unidades (un adulto mide unas 76). Así una puerta mide 88,
   una mesa 33, un mesón 40, la ventana empieza a 40 del piso y el techo está a 118.
   Profundidad: cada cuarto se dibuja en perspectiva de un punto (piso, techo y paredes laterales que se
   abren hacia el espectador), con sombras de contacto, oclusión en las esquinas, luz de lámparas y
   ventanas, y una capa de primer plano. Lo que se ve por las ventanas y lo del primer plano se mueve con
   paralaje cuando la cámara se desplaza (o.cam).
   o = {W, H, fl (línea donde pisan los personajes), t (segundos), cam (desplazamiento de la cámara)} */
import {dk,lt,mix,hash} from './pen.js';

const sin=Math.sin;
export function drawSet(p,name,o){const f=SETS[name]||SETS.black;f(p,o)}
export function drawSetFront(p,name,o){const f=FRONT[name];if(f)f(p,o)}

/* ---------- scale and shared geometry ---------- */
const M=44;               /* one metre */
const BACK=8;             /* the back wall stands 8 units behind the characters */
const ROOM_H=118;         /* floor to ceiling */
const EYE=62;             /* eye height of the camera, above the characters' floor line */

/* ---------- small drawing helpers ---------- */
const sh=(p,a,fn)=>p.alpha(a,fn);
/* a solid object: rounded corners, light from above (gradient), a soft highlight on top, the shaded side,
   and wood grain when the colour is wood. Nothing is a flat square any more. */
const HSL=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return [h,s,l]};
const woody=c=>{if(!/^#[0-9a-f]{6}$/i.test(c))return false;const [h,s,l]=HSL(c);return h>=14&&h<=42&&s>.25&&s<.75&&l>.16&&l<.6};
function rrPath(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}}
function box(p,x,y,w,h,col,o={}){if(w<=0||h<=0)return;const c=p.c,ol=o.ol||dk(col,.45),r=o.r??Math.min(2.2,w/5,h/5);
 if(Math.min(w,h)<2.5){p.r(x,y,w,h,col);return}
 c.fillStyle=ol;rrPath(c,x,y,w,h,r);c.fill();
 const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.flat?col:lt(col,.1));g.addColorStop(.55,col);g.addColorStop(1,o.flat?col:dk(col,.14));
 c.fillStyle=g;rrPath(c,x+.5,y+.5,w-1,h-1,Math.max(0,r-.5));c.fill();
 if(o.flat)return;
 c.save();rrPath(c,x+.5,y+.5,w-1,h-1,Math.max(0,r-.5));c.clip();
 if(o.grain!==false&&woody(col)&&w>8&&h>5){c.globalAlpha=.22;c.strokeStyle=dk(col,.35);c.lineWidth=.45;for(let k=0,yy=y+2;yy<y+h-1;yy+=2.6,k++){c.beginPath();c.moveTo(x,yy);for(let xx=x;xx<=x+w;xx+=4)c.lineTo(xx,yy+Math.sin(xx*.35+k*1.7)*.5);c.stroke()}c.globalAlpha=1}
 c.globalAlpha=.35;c.fillStyle='#ffffff';c.fillRect(x+1,y+.6,w-2,.55);c.globalAlpha=.18;c.fillStyle='#000';c.fillRect(x+w-1.4,y+1,1,h-2);c.restore()}
function shadowUnder(p,x,y,w,a=.28){sh(p,a,()=>{p.r(x-1,y,w+2,1.5,'#000');p.r(x+1,y+1.5,w-2,1,'#000')})}
function grad(p,x,y,w,h,a,b,horiz){p.grad(x,y,w,h,[[0,a],[1,b]],horiz)}
function clip(p,x,y,w,h,fn){const c=p.c;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();try{fn()}finally{c.restore()}}
function rain(p,x,y,w,h,t,col='#a9b8d8',n=30,len=4){for(let i=0;i<n;i++){const rx=x+((i*37.7+t*30)%w),ry=y+((i*53.3+t*150)%h);p.r(rx,ry,.5,len,col)}}
function plant(p,x,fy,s=1,pot='#b5643a'){/* a potted plant, base at (x, fy): tapered pot with a rim, curved leaves */
 const c=p.c;shadowUnder(p,x-5*s,fy,10*s,.3);
 c.fillStyle=dk(pot,.4);c.beginPath();c.moveTo(x-5.5*s,fy-9*s);c.lineTo(x+5.5*s,fy-9*s);c.lineTo(x+4*s,fy);c.lineTo(x-4*s,fy);c.closePath();c.fill();
 const g=c.createLinearGradient(x-5*s,0,x+5*s,0);g.addColorStop(0,lt(pot,.12));g.addColorStop(.6,pot);g.addColorStop(1,dk(pot,.2));c.fillStyle=g;c.beginPath();c.moveTo(x-5*s,fy-8.6*s);c.lineTo(x+5*s,fy-8.6*s);c.lineTo(x+3.6*s,fy-.4);c.lineTo(x-3.6*s,fy-.4);c.closePath();c.fill();
 box(p,x-6.2*s,fy-10.5*s,12.4*s,2.4*s,lt(pot,.08),{r:1});
 const L=[[-.25,12],[.45,13],[1.1,10],[-.95,11],[1.75,8],[-1.6,9],[.1,15],[.8,11.5],[-.6,13.5]];
 L.forEach(([a,len],i)=>{const col=i%3===0?'#2e6e3d':i%3===1?'#3d8b4f':'#4fa35e',bx=x,by=fy-10*s,tx=bx+Math.sin(a)*len*s,ty=by-Math.cos(a)*len*s+len*len*.012*s,mx=(bx+tx)/2,my=(by+ty)/2,nx=-(ty-by)*.22,ny=(tx-bx)*.22;
  c.fillStyle=col;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(mx+nx,my+ny,tx,ty);c.quadraticCurveTo(mx-nx,my-ny,bx,by);c.fill();
  c.strokeStyle=dk(col,.3);c.lineWidth=.35*s;c.beginPath();c.moveTo(bx,by);c.lineTo(tx,ty);c.stroke()})}
function frameArt(p,x,y,w,h,inner,col='#5a3a24'){box(p,x-1.5,y-1.5,w+3,h+3,col);p.r(x,y,w,h,inner);sh(p,.18,()=>p.r(x+w+1.5,y,1,h+2,'#000'))}
function clock(p,x,y,t,r=5){p.ell(x,y,r,r,'#2b2735');p.ell(x,y,r-1,r-1,'#f4f1ea');for(let k=0;k<12;k+=3){const a=k/12*Math.PI*2;p.px(x+Math.sin(a)*(r-2),y-Math.cos(a)*(r-2),'#555')}
 const a=t*.6,b=t*.05;for(let k=0;k<r-1.5;k+=.5)p.px(x+Math.sin(a)*k,y-Math.cos(a)*k,'#c62828');for(let k=0;k<r-2.5;k+=.5)p.px(x+Math.sin(b)*k,y-Math.cos(b)*k,'#1b1b1b')}
/* a lamp shade: a bell with curved sides, lit from inside */
function shade(p,x,yTop,wT,wB,h,col){const c=p.c;c.fillStyle=dk(col,.35);c.beginPath();c.moveTo(x-wT/2,yTop);c.lineTo(x+wT/2,yTop);c.quadraticCurveTo(x+wB/2-1,yTop+h*.4,x+wB/2,yTop+h);c.lineTo(x-wB/2,yTop+h);c.quadraticCurveTo(x-wB/2+1,yTop+h*.4,x-wT/2,yTop);c.fill();
 const g=c.createLinearGradient(x-wB/2,0,x+wB/2,0);g.addColorStop(0,lt(col,.15));g.addColorStop(.5,col);g.addColorStop(1,dk(col,.18));c.fillStyle=g;c.beginPath();c.moveTo(x-wT/2+.5,yTop+.5);c.lineTo(x+wT/2-.5,yTop+.5);c.quadraticCurveTo(x+wB/2-1.4,yTop+h*.4,x+wB/2-.5,yTop+h-.5);c.lineTo(x-wB/2+.5,yTop+h-.5);c.quadraticCurveTo(x-wB/2+1.4,yTop+h*.4,x-wT/2+.5,yTop+.5);c.fill();
 c.fillStyle='#fff6c8';c.beginPath();c.ellipse(x,yTop+h,wB/2-1,1.2,0,0,Math.PI*2);c.fill()}
/* a row of books on a shelf: spines of different heights and widths, with bands, a title label,
   rounded tops, the odd book leaning, and a bookend */
const BOOKC=['#8a2c2c','#2e5a8a','#2e6e45','#c9a24a','#6a4a8a','#d8d0bc','#a85a2a','#1f3a5a','#b8364a','#4a6a3a'];
function books(p,x,yB,w,maxH,seed=1){const c=p.c;let i=0,xx=x;
 while(xx<x+w-4){const k=Math.floor(hash(seed*31+i)*BOOKC.length),bw=3.5+Math.round(hash(seed*7+i*3)*3),bh=maxH*(.72+hash(seed*13+i*5)*.28),col=BOOKC[k];
  if(xx+bw>x+w-2)break;
  const lean=hash(seed*17+i)>.86&&xx+bw+6<x+w;c.save();if(lean){c.translate(xx,yB);c.rotate(-.22);c.translate(-xx,-yB)}
  box(p,xx,yB-bh,bw,bh,col,{r:.8,grain:false});
  p.r(xx+.6,yB-bh+2,bw-1.2,.6,'#e8c46a');p.r(xx+.6,yB-3,bw-1.2,.6,'#e8c46a');
  if(bh>8)p.r(xx+1,yB-bh*.62,bw-2,Math.min(3,bh*.18),lt(col,.35));
  c.restore();xx+=bw+(lean?4.5:.4);i++}
 /* bookend */
 if(xx<x+w-3){box(p,xx+.5,yB-6,2.6,6,'#3a3a3a',{r:.5})}}
export const labelText=(p,s,x,y,col,size=5)=>p.text(s,x,y,col,size);

/* ---------- the room in one-point perspective ----------
   spec: wall, ceil, floor (two colours), floorKind ('tiles'|'boards'|'carpet'|'concrete'), half (half width of the back wall) */
function room(p,o,spec){const {W,H,fl}=o,cx=W/2,half=spec.half||210,yB=fl-BACK,yT=yB-ROOM_H,V=[cx,fl-EYE],K=6;
 const xL=cx-half,xR=cx+half,ext=(x,y)=>[V[0]+(x-V[0])*K,V[1]+(y-V[1])*K];
 const sideCol=dk(spec.wall,.16),ceil=spec.ceil||lt(spec.wall,.08);
 /* ceiling */
 p.poly([[xL,yT],[xR,yT],ext(xR,yT),ext(xL,yT)],ceil);
 /* side walls (a bit darker: they get less light) */
 p.poly([[xL,yT],[xL,yB],ext(xL,yB),ext(xL,yT)],sideCol);p.poly([[xR,yT],[xR,yB],ext(xR,yB),ext(xR,yT)],sideCol);
 /* back wall with a subtle texture */
 grad(p,xL,yT,half*2,ROOM_H,lt(spec.wall,.04),dk(spec.wall,.06));
 if(spec.paper)for(let x=xL+6;x<xR;x+=12)for(let y=yT+8;y<yB-20;y+=12)p.px(x+((y/12)%2)*6,y,spec.paper);
 if(spec.stripes)for(let x=xL;x<xR;x+=16)sh(p,.05,()=>p.r(x,yT,8,ROOM_H,'#ffffff'));
 /* floor */
 const fA=spec.floor[0],fB=spec.floor[1];p.poly([[xL,yB],[xR,yB],ext(xR,yB),ext(xL,yB)],fA);
 floorPattern(p,spec.floorKind,fA,fB,xL,xR,yB,V,K,H,cx);
 /* mouldings: skirting board, cornice and the room corners */
 const sk=spec.skirt||dk(spec.wall,.35);p.r(xL,yB-4,half*2,4,sk);p.r(xL,yB-4,half*2,.5,lt(sk,.2));
 p.r(xL,yT,half*2,3,spec.cornice||lt(spec.wall,.12));p.r(xL,yT+3,half*2,.5,dk(spec.wall,.2));
 p.poly([[xL,yB-4],[xL,yB],ext(xL,yB),[ext(xL,yB)[0],ext(xL,yB)[1]-4*K]],dk(sk,.1));
 p.poly([[xR,yB-4],[xR,yB],ext(xR,yB),[ext(xR,yB)[0],ext(xR,yB)[1]-4*K]],dk(sk,.1));
 /* ambient occlusion in the corners and under the ceiling */
 sh(p,.22,()=>{grad(p,xL,yB-14,half*2,14,'rgba(0,0,0,0)','#000')});
 sh(p,.25,()=>{grad(p,xL,yT,half*2,10,'#000','rgba(0,0,0,0)')});
 sh(p,.2,()=>{grad(p,xL,yT,10,ROOM_H,'#000','rgba(0,0,0,0)',true);grad(p,xR-10,yT,10,ROOM_H,'rgba(0,0,0,0)','#000',true)});
 p.vl(xL,yT,yB,dk(spec.wall,.3));p.vl(xR,yT,yB,dk(spec.wall,.3));
 return {cx,xL,xR,yB,yT,V}}
function floorPattern(p,kind,a,b,xL,xR,yB,V,K,H,cx){const c=p.c;c.save();c.beginPath();
 const P=(x,y)=>[V[0]+(x-V[0])*K,V[1]+(y-V[1])*K];c.moveTo(xL,yB);c.lineTo(xR,yB);c.lineTo(...P(xR,yB));c.lineTo(...P(xL,yB));c.closePath();c.clip();
 const depth=[1,1.18,1.4,1.68,2.02,2.45,3,3.7,4.6,6];const yAt=d=>V[1]+(yB-V[1])*d;
 if(kind==='tiles'||kind==='concrete'||kind==='carpet'){
  /* rows of tiles that get bigger towards the viewer */
  for(let i=0;i<depth.length-1;i++){const y0=yAt(depth[i]),y1=yAt(depth[i+1]);
   if(kind==='tiles')for(let x=xL-400;x<xR+400;x+=18){const k=(Math.floor((x-xL)/18)+i)%2;const x0=V[0]+(x-V[0])*depth[i],x1=V[0]+(x+18-V[0])*depth[i],x2=V[0]+(x+18-V[0])*depth[i+1],x3=V[0]+(x-V[0])*depth[i+1];
     p.poly([[x0,y0],[x1,y0],[x2,y1],[x3,y1]],k?a:b)}
   p.r(xL-600,y0,(xR-xL)+1200,.6,dk(a,kind==='carpet'?.05:.22))}
  if(kind!=='carpet')for(let x=xL-400;x<=xR+400;x+=18){c.strokeStyle=dk(a,.25);c.lineWidth=.5;c.beginPath();c.moveTo(x,yB);c.lineTo(V[0]+(x-V[0])*6,V[1]+(yB-V[1])*6);c.stroke()}
  if(kind==='carpet')for(let i=0;i<260;i++){const x=xL-300+hash(i*3)*(xR-xL+600),d=1+hash(i*7)*4;p.px(V[0]+(x-V[0])*d,yAt(d),lt(a,.06))}}
 else if(kind==='boards'){for(let x=xL-400;x<=xR+400;x+=9){c.strokeStyle=dk(a,.28);c.lineWidth=.5;c.beginPath();c.moveTo(x,yB);c.lineTo(V[0]+(x-V[0])*6,V[1]+(yB-V[1])*6);c.stroke()}
  for(let i=0;i<depth.length;i++){const y=yAt(depth[i]);for(let x=xL-400;x<xR+400;x+=9)if(hash(Math.round(x)*13+i*7)>.62)p.r(V[0]+(x-V[0])*depth[i],y,9*depth[i],.5,dk(a,.3))}
  for(let i=0;i<40;i++){const d=1+hash(i)*4,x=xL+hash(i*5)*(xR-xL);sh(p,.08,()=>p.r(V[0]+(x-V[0])*d,yAt(d),6*d,.5,'#fff'))}}
 c.restore()}
/* a window on the back wall, with what is outside drawn by view(), moving with parallax */
function windowOn(p,o,x,y,w,h,view,{frame='#e9e4d6',panes=2,curtain=null,sill=true}={}){
 clip(p,x,y,w,h,()=>{p.c.save();p.c.translate((o.cam||0)*.35,0);view(x-20,y,w+40,h);p.c.restore()});
 /* glass reflection */
 sh(p,.1,()=>p.poly([[x+w*.15,y],[x+w*.32,y],[x+w*.12,y+h],[x-0,y+h]],'#ffffff'));
 box(p,x-2,y-2,w+4,2,frame,{flat:1});box(p,x-2,y+h,w+4,2,frame,{flat:1});box(p,x-2,y,2,h,frame,{flat:1});box(p,x+w,y,2,h,frame,{flat:1});
 for(let i=1;i<panes;i++)p.r(x+w*i/panes-.75,y,1.5,h,frame);p.r(x,y+h*.42,w,1.2,frame);
 if(sill){box(p,x-5,y+h+2,w+10,3,lt(frame,.05));shadowUnder(p,x-5,y+h+5,w+10,.2)}
 if(curtain){[[x-12,1],[x+w+2,-1]].forEach(([cx0,s])=>{box(p,cx0,y-6,10,h+14,curtain);for(let k=1;k<10;k+=3)p.r(cx0+k,y-5,1,h+12,dk(curtain,.18));p.r(cx0+(s>0?8:0),y-5,2,h+12,dk(curtain,.3))});p.r(x-16,y-8,w+32,2,'#3a2a1a')}}
/* outside views */
function bogotaNight(p,o,x,y,w,h){const t=o.t;grad(p,x,y,w,h,'#141a36','#4a3062');
 for(let i=0;i<26;i++)p.px(x+hash(i*7)*w,y+hash(i*13)*h*.35,'#e8e8ff');
 /* the eastern hills with Monserrate lit on top */
 p.poly([[x,y+h*.6],[x+w*.2,y+h*.42],[x+w*.4,y+h*.5],[x+w*.58,y+h*.28],[x+w*.75,y+h*.45],[x+w,y+h*.36],[x+w,y+h],[x,y+h]],'#1d2240');
 p.r(x+w*.58-2,y+h*.28-3,4,3,'#f4f1ea');p.glow(x+w*.58,y+h*.28-2,8,'#fff1c8',.5);
 for(let i=0;i<w;i+=5){const bh=8+hash(i+3)*h*.32;p.r(x+i,y+h-bh,5,bh,hash(i)>.5?'#2a2540':'#241f38');for(let j=3;j<bh-2;j+=3)if(hash(i*5+j)>.55)p.r(x+i+1,y+h-bh+j,1.5,1,'#f2d27a')}
 rain(p,x,y,w,h,t,'#a9b8d8',Math.round(w/3))}
function apronDusk(p,o,x,y,w,h){const t=o.t;p.grad(x,y,w,h,[[0,'#38386f'],[.45,'#b45c7a'],[.72,'#f0a05a'],[1,'#f6c88a']]);p.glow(x+w*.72,y+h*.66,40,'#ffd890',.55);
 p.poly([[x,y+h*.66],[x+w*.25,y+h*.58],[x+w*.5,y+h*.64],[x+w*.8,y+h*.55],[x+w,y+h*.6],[x+w,y+h*.74],[x,y+h*.74]],'#5a4a70');
 /* control tower */
 const tx=x+w*.12;p.r(tx,y+h*.32,4,h*.42,'#d9d4c9');p.r(tx-4,y+h*.27,12,6,'#3a4a5a');p.r(tx-3,y+h*.28,10,2,'#bfe3f5');if(Math.floor(t*1.5)%2)p.r(tx+1,y+h*.25,1.5,1.5,'#ff3b3b');
 p.r(x,y+h*.74,w,h*.26,'#5a5866');p.r(x,y+h*.83,w,.8,'#e9e4d6');for(let i=0;i<w;i+=7)p.r(x+i,y+h*.79,1,1,(Math.floor(t*2+i)%3)?'#f2c84b':'#fff6c8');
 /* a 747 freighter parked at the stand, nose loading door open */
 const px=x+w*.42,py=y+h*.88;cargoPlane(p,px,py,1);
 /* a tug with dollies that drives forward, the way it faces */
 const k=((t*6)%(w+60))-30;tug(p,x+k,y+h*.95)}
/* the cargo apron at dusk, seen from the booth: hills and the terminal far away, a runway with a plane
   taking off (always forward), and close by a freighter at its stand being loaded through the open nose,
   a loader that lifts pallets, a tug with dollies, flood lights and a marshal with lit wands */
function apronStand(p,o,x,y,w,h){const t=o.t||0,hz=y+h*.56;
 p.grad(x,y,w,hz-y+1,[[0,'#232a55'],[.45,'#5b4675'],[.8,'#c2677a'],[1,'#f0a066']]);
 for(let i=0;i<18;i++)p.px(x+hash(i*7.1)*w,y+hash(i*3.3)*h*.22,hash(i)>.5?'#e8e8ff':'#b9bce8');
 p.glow(x+w*.78,hz,46,'#ffcf8a',.45);
 /* slow clouds, lit from below */
 for(let i=0;i<4;i++){const cx0=x+((hash(i*9)*w+t*(1.2+i*.3))%(w+60))-30,cy0=y+h*(.12+i*.07),cw=18+hash(i*5)*14;
  p.alpha(.35,()=>{p.ell(cx0,cy0,cw/2,3,'#6e5a8c');p.ell(cx0-cw*.2,cy0-1,cw*.28,3,'#7d6696');p.ell(cx0+cw*.15,cy0-2,cw*.22,3,'#7d6696')});
  p.alpha(.5,()=>p.ell(cx0,cy0+2,cw*.4,1,'#e79a8a'))}
 /* the eastern hills, Monserrate lit on top */
 p.poly([[x,hz-3],[x+w*.14,hz-11],[x+w*.3,hz-7],[x+w*.46,hz-16],[x+w*.6,hz-9],[x+w*.78,hz-13],[x+w,hz-6],[x+w,hz+1],[x,hz+1]],'#4a3f68');
 p.poly([[x,hz-1],[x+w*.2,hz-6],[x+w*.4,hz-3],[x+w*.7,hz-7],[x+w,hz-2],[x+w,hz+1],[x,hz+1]],'#3d3558');
 p.r(x+w*.46-1,hz-18,2,2,'#fff1c8');p.glow(x+w*.46,hz-17,6,'#fff1c8',.45);
 /* the terminal: a long low building with lit windows, and the control tower with its beacon */
 p.r(x+w*.04,hz-6,w*.5,6,'#2c2a40');p.r(x+w*.04,hz-7,w*.5,1,'#45405e');
 for(let i=0;i<w*.5-3;i+=3)if(hash(i*1.7)>.25)p.r(x+w*.04+2+i,hz-4,2,1.2,hash(i)>.6?'#ffe2a0':'#f2c27a');
 p.text('EL DORADO',x+w*.18,hz-11,'#f2b84b',4);
 const tx=x+w*.62;p.r(tx-1,hz-24,4,24,'#3a3650');p.r(tx-4,hz-29,10,5,'#2a2840');p.r(tx-3,hz-28,8,2,'#bfe3f5');p.glow(tx+1,hz-27,8,'#bfe3f5',.3);
 {const b=Math.floor(t*1.2)%2;p.r(tx,hz-31,2,2,b?'#6dff9a':'#ffffff');p.glow(tx+1,hz-30,5,b?'#6dff9a':'#ffffff',.5)}
 /* the runway, its edge lights, and a plane taking off to the right every few seconds */
 p.r(x,hz,w,h-(hz-y),'#4a4c58');p.grad(x,hz,w,h*.5,[[0,'#3e4050'],[1,'#53555f']]);
 p.r(x,hz+2,w,1.5,'#2f303a');for(let i=0;i<w;i+=6)p.r(x+i,hz+1.5,1,1,(Math.floor(t*3+i*.3)%4)?'#f6d27a':'#fff6dc');
 {const T=13,k=(t%T)/T,px=x-30+k*(w+80),lift=k>.45?(k-.45)*44:0,py=hz+1-lift;p.c.save();p.c.translate(px,py);p.c.rotate(k>.45?-.12:0);
  p.r(-10,-2,20,2.5,'#d8dce6');p.poly([[6,-2],[10,-1],[10,.5],[6,.5]],'#d8dce6');p.poly([[-10,-2],[-13,-7],[-11,-7],[-7,-2]],'#c9ccd3');p.r(-3,0,8,1,'#9aa0aa');
  if(Math.floor(t*3)%2)p.r(-12,-7,1,1,'#ff3b3b');p.glow(10,-1,7,'#fff6dc',.5);p.c.restore()}
 /* stand markings */
 p.alpha(.9,()=>{p.r(x,y+h*.79,w,.8,'#e8c23a');p.c.save();p.c.strokeStyle='#e8c23a';p.c.lineWidth=.8;p.c.beginPath();p.c.moveTo(x+w*.12,y+h);p.c.quadraticCurveTo(x+w*.3,y+h*.8,x+w*.62,y+h*.79);p.c.stroke();p.c.restore()});
 p.text('S4',x+w*.5,y+h*.95,'#e8c23a',5);
 /* flood light poles with cones of light */
 for(const fx of [x+w*.06,x+w*.96]){p.r(fx,y+h*.2,1.5,h*.62,'#2a2836');p.r(fx-4,y+h*.18,9.5,3,'#3a3848');p.r(fx-3,y+h*.2,7.5,1,'#fff6dc');p.glow(fx+.7,y+h*.21,14,'#fff1c8',.55);
  p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.07,()=>p.poly([[fx-3,y+h*.21],[fx+4,y+h*.21],[fx+26,y+h],[fx-24,y+h]],'#fff1c8'));p.c.restore()}
 /* the freighter at its stand, nose to the left */
 {const fx=x+w*(o.pf||.835),s0=o.ps||.52;p.c.save();p.c.translate(2*fx,0);p.c.scale(-1,1);freighter(p,fx,y+h*.9,s0,t);p.c.restore();
  p.text('CARGO',fx-112*s0*.62,y+h*.9-22*s0+2.2*s0,'#2a3a52',4.2*s0)}
 /* a tug with three dollies of pallets, driving forward to the right, amber light blinking */
 {const k=((t*7)%(w+90))-60,gy=y+h*.98;dolly(p,x+k-30,gy);dolly(p,x+k-15,gy);p.r(x+k,gy-5,10,4,'#f2b84b');p.r(x+k+1,gy-5,10,1,'#ffd36b');p.r(x+k+2,gy-8,4,3,'#2b2b33');p.r(x+k+2.5,gy-7.5,3,1.5,'#7fb6d6');
  p.r(x+k+1,gy-1,2.5,2,'#141418');p.r(x+k+7,gy-1,2.5,2,'#141418');if(Math.floor(t*4)%2){p.r(x+k+3,gy-9,1.5,1,'#ffb13b');p.glow(x+k+3.7,gy-8.5,4,'#ffb13b',.6)}
  p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.12,()=>p.poly([[x+k+10,gy-3],[x+k+30,gy-6],[x+k+30,gy+1]],'#fff6dc'));p.c.restore()}
}
function dolly(p,x,gy){p.r(x,gy-2,12,1.2,'#5a5f6a');p.r(x+1,gy-1,2,1.5,'#141418');p.r(x+9,gy-1,2,1.5,'#141418');p.r(x+12,gy-1.6,3,.6,'#3a3a3a');
 box(p,x+.5,gy-9,11,7,'#c9ccd3',{r:1.2});for(let i=2;i<11;i+=3)p.r(x+.5+i,gy-8.5,.5,6,'#7a808b');p.r(x+1,gy-6,10,.5,'#7a808b');p.r(x+1,gy-8.6,10,.6,'#e0e3ea')}
function freighter(p,x,gy,s,t){const S=v=>v*s,top=gy-S(22),bot=gy-S(9),L=S(112);
 sh(p,.3,()=>p.ell(x+L*.5,gy,L*.5,S(1.6),'#000'));
 /* the main gear and the nose gear */
 p.r(x+S(14),bot,S(1.2),S(7),'#5a5f6a');p.r(x+S(12.5),gy-S(2.6),S(4),S(2.6),'#141418');
 for(const gx of [S(54),S(62),S(70)]){p.r(x+gx+S(1.5),bot,S(1.2),S(6),'#5a5f6a');p.r(x+gx,gy-S(3),S(4.2),S(3),'#141418');p.r(x+gx+S(.6),gy-S(2.6),S(1),S(1),'#5a5f6a')}
 /* fuselage, with the belly in shade and the top catching the dusk */
 p.poly([[x+S(8),top],[x+L-S(12),top],[x+L,top+S(4)],[x+L,bot-S(3)],[x+L-S(8),bot],[x+S(8),bot]],'#eef0f4');
 p.r(x+S(8),bot-S(3.5),L-S(14),S(3.5),'#c9cdd6');p.r(x+S(8),top,L-S(20),S(1.5),'#ffffff');p.r(x+S(8),top+S(1.5),L-S(20),S(.6),'#f6d8c0');
 /* the hump of the upper deck, with its windows */
 p.poly([[x+S(10),top],[x+S(16),top-S(5)],[x+S(36),top-S(5)],[x+S(44),top]],'#eef0f4');p.r(x+S(16),top-S(5),S(20),S(1),'#ffffff');
 for(let i=0;i<5;i++)p.r(x+S(19+i*3.4),top-S(3),S(1.3),S(1.2),'#2a3a52');p.r(x+S(12.5),top-S(1.8),S(4),S(1.6),'#1b2a42');
 /* the livery: a magenta cheatline and the tail */
 p.r(x+S(8),top+S(6),L-S(18),S(1.6),'#c8326a');p.r(x+S(8),top+S(7.6),L-S(18),S(.6),'#f2b84b');
 p.poly([[x+L-S(20),top],[x+L-S(8),top-S(24)],[x+L-S(2),top-S(24)],[x+L-S(4),top]],'#c8326a');p.poly([[x+L-S(14),top-S(12)],[x+L-S(5),top-S(22)],[x+L-S(3),top-S(22)],[x+L-S(7),top-S(12)]],'#f2b84b');
 p.poly([[x+L-S(14),top+S(4)],[x+L+S(2),top+S(1)],[x+L+S(3),top+S(3)],[x+L-S(10),top+S(6)]],'#d8dce6');
 /* the wing and two engines on the near side */
 p.poly([[x+S(42),bot-S(5)],[x+S(80),bot-S(4)],[x+S(82),bot-S(2.6)],[x+S(44),bot-S(2.6)]],'#aeb3bf');
 for(const ex of [S(46),S(66)]){box(p,x+ex,bot-S(3),S(11),S(4.5),'#d8dce6',{r:S(2)});p.r(x+ex,bot-S(2.4),S(1.4),S(3.2),'#2a2d36');p.r(x+ex+S(2),bot-S(2.6),S(8),S(.7),'#ffffff');p.r(x+ex+S(9),bot-S(2),S(2),S(2.4),'#7a808b')}
 /* the nose, swung up, and the lit main deck behind it, where pallets go in */
 p.r(x+S(2),top+S(1),S(7),bot-top-S(1),'#3a2a1e');p.grad(x+S(3),top+S(2),S(6),bot-top-S(3),[[0,'#ffd99a'],[1,'#c98a48']]);
 for(let i=0;i<2;i++)box(p,x+S(4)+i*S(2.6),bot-S(6),S(2.4),S(4.5),'#c9ccd3',{r:.6});
 p.glow(x+S(5),top+S(7),S(14),'#ffd99a',.35);
 p.poly([[x+S(8),top],[x+S(1),top-S(10)],[x-S(5),top-S(8)],[x-S(2),top-S(1)],[x+S(4),top+S(.5)]],'#eef0f4');p.poly([[x-S(5),top-S(8)],[x+S(1),top-S(10)],[x+S(2),top-S(9)],[x-S(4),top-S(7)]],'#ffffff');
 /* lights: the red beacon, and the logo light on the tail */
 if(Math.floor(t*1.6)%2){p.r(x+S(30),top-S(6.5),S(1.5),S(1.2),'#ff3b3b');p.glow(x+S(30.7),top-S(6),S(7),'#ff3b3b',.6)}
 p.glow(x+L-S(8),top-S(12),S(10),'#fff6dc',.18);
 /* the loader at the nose: its platform rises with a pallet, the pallet rolls in, the platform comes down */
 const T=9,k=(t%T)/T,deck=bot-S(2),gnd=gy-S(5);let ph,pal=true,px=0;
 if(k<.35){ph=gnd+(deck-gnd)*(k/.35)}else if(k<.5){ph=deck;px=(k-.35)/.15*S(7)}else if(k<.85){ph=deck+(gnd-deck)*((k-.5)/.35);pal=false}else{ph=gnd;pal=k>.9}
 const lx=x-S(15);p.r(lx,gy-S(4),S(16),S(3),'#e8c23a');p.r(lx+S(1),gy-S(1),S(3),S(1.4),'#141418');p.r(lx+S(11),gy-S(1),S(3),S(1.4),'#141418');
 p.c.save();p.c.strokeStyle='#5a5f6a';p.c.lineWidth=S(.8);p.c.beginPath();p.c.moveTo(lx+S(2),gy-S(4));p.c.lineTo(lx+S(14),ph);p.c.moveTo(lx+S(14),gy-S(4));p.c.lineTo(lx+S(2),ph);p.c.stroke();p.c.restore();
 p.r(lx,ph,S(17),S(1.4),'#f2c84b');p.r(lx,ph+S(1.4),S(17),S(.5),'#8a6a1a');
 if(pal&&px<S(7)){box(p,lx+S(5)+px,ph-S(7),S(10),S(7),'#c9ccd3',{r:.8});for(let i=1;i<10;i+=2.5)p.r(lx+S(5)+px+S(i),ph-S(6.6),S(.4),S(6.2),'#6a707b');p.r(lx+S(5)+px,ph-S(4),S(10),S(.4),'#6a707b')}
 /* the marshal in an orange vest, waving lit wands */
 const mx=x-S(19),wv=Math.round(Math.sin(t*3)*1.5);p.r(mx,gy-S(7),S(2.4),S(4),'#ff7a1a');p.r(mx+S(.3),gy-S(3),S(.8),S(3),'#2a2d36');p.r(mx+S(1.3),gy-S(3),S(.8),S(3),'#2a2d36');p.r(mx+S(.4),gy-S(8.6),S(1.6),S(1.6),'#c08a5a');
 p.r(mx-S(1.6),gy-S(10)+wv,S(.6),S(3),'#ff8a3b');p.r(mx+S(3.4),gy-S(10)-wv,S(.6),S(3),'#ff8a3b');p.glow(mx-S(1.3),gy-S(9)+wv,S(3),'#ff8a3b',.6);p.glow(mx+S(3.7),gy-S(9)-wv,S(3),'#ff8a3b',.6)}
function cargoPlane(p,px,py,s){p.r(px,py-10*s,76*s,9*s,'#f4f1ea');p.r(px+3*s,py-13*s,14*s,4*s,'#f4f1ea');p.poly([[px+68*s,py-10*s],[px+80*s,py-25*s],[px+84*s,py-25*s],[px+78*s,py-10*s]],'#e0577a');
 p.r(px-6*s,py-8*s,8*s,6*s,'#f4f1ea');p.r(px,py-6*s,76*s,1*s,'#e0577a');for(let i=6;i<62;i+=4)p.r(px+i*s,py-8.5*s,1*s,1*s,'#5a6a80');
 p.poly([[px+26*s,py-5*s],[px+54*s,py-5*s],[px+42*s,py+1*s],[px+20*s,py+1*s]],'#c9ccd3');p.r(px+12*s,py-1*s,3*s,3*s,'#1b1b1b');p.r(px+52*s,py-1*s,3*s,3*s,'#1b1b1b')}
function tug(p,x,y){p.r(x,y-4,8,4,'#f2b84b');p.r(x+5,y-7,3,3,'#3a3a3a');p.r(x+1,y-1,2,2,'#1b1b1b');p.r(x+5,y-1,2,2,'#1b1b1b');for(let i=1;i<3;i++){p.r(x-i*11,y-5,9,4,'#c9ccd3');p.r(x-i*11+1,y-1,2,1.5,'#1b1b1b');p.r(x-i*11+6,y-1,2,1.5,'#1b1b1b');p.r(x-i*11+9,y-2,2,.5,'#3a3a3a')}}
function screenVignette(){}

/* ================= THE FAMILY APARTMENT IN BOGOTÁ, AT NIGHT ================= */
function home(p,o){const {t}=o,R=room(p,o,{wall:'#d8bd94',paper:'#c9a67a',floor:['#a65d3c','#93502f'],floorKind:'tiles',skirt:'#7a5236',cornice:'#efe0c4',half:220});
 const {cx,yB,yT}=R,F=yB;
 /* kitchen corner: tiled backsplash, upper cabinets, counter with gas stove, fridge */
 for(let x=cx-200;x<cx-96;x+=6)for(let y=F-62;y<F-40;y+=6)box(p,x,y,6,6,((x+y)/6)%2?'#e9edf2':'#dfe6ee',{flat:1,ol:'#c9d0da'});
 box(p,cx-200,F-104,104,30,'#c99a64');for(let i=0;i<4;i++){box(p,cx-198+i*26,F-102,24,26,'#d9a96e');p.r(cx-198+i*26+(i%2?2:20),F-82,2,5,'#6b4a30')}
 shadowUnder(p,cx-200,F-74,104,.25);
 box(p,cx-200,F-40,104,40,'#c99a64');for(let i=0;i<4;i++){box(p,cx-198+i*26,F-34,24,32,'#d9a96e');p.r(cx-198+i*26+(i%2?2:20),F-30,2,6,'#6b4a30')}
 box(p,cx-202,F-42,108,3,'#e9e4d6');
 /* stove: four burners, a pot of sancocho with steam, the kettle */
 box(p,cx-156,F-40,30,40,'#e9edf2');box(p,cx-154,F-30,26,18,'#c9ccd3');p.r(cx-152,F-28,22,14,'#2b2b2b');sh(p,.3,()=>p.r(cx-151,F-27,8,12,'#fff'));
 for(let i=0;i<4;i++)p.r(cx-153+i*7,F-37,4,1,'#3a3a3a');box(p,cx-150,F-52,14,10,'#8a8e99');p.r(cx-151,F-53,16,2,'#9aa0aa');p.r(cx-137,F-51,4,1.5,'#3a3a3a');
 p.glow(cx-143,F-42,6,'#5a8aff',.5);
 sh(p,.5,()=>{for(let i=0;i<4;i++){const sy=F-58-((t*6+i*4)%16);p.r(cx-148+i*3+Math.round(sin(t*2+i)),sy,1.5,2.5,'#ffffff')}});
 box(p,cx-122,F-48,9,6,'#c62828');p.r(cx-114,F-47,3,1.5,'#c62828');
 /* fridge with magnets and a child's drawing */
 const fx=cx-232;box(p,fx,F-76,30,76,'#eef1f5');p.r(fx+.5,F-46,29,.8,'#c9ccd3');p.r(fx+25,F-70,2,14,'#9aa0aa');p.r(fx+25,F-40,2,16,'#9aa0aa');
 box(p,fx+4,F-70,13,11,'#fff6c8',{flat:1});p.r(fx+6,F-67,3,3,'#e0577a');p.r(fx+11,F-66,2,4,'#3e7fb8');p.r(fx+7,F-62,4,1,'#3d8b4f');[[3,F-40,'#c62828'],[14,F-34,'#f2b84b'],[7,F-28,'#3e7fb8']].forEach(([dx,y,c])=>p.r(fx+dx,y,3,3,c));
 shadowUnder(p,fx,F,30,.35);
 /* window with curtains over the sink, looking at the rain and Monserrate */
 windowOn(p,o,cx-88,F-96,56,50,(x,y,w,h)=>bogotaNight(p,o,x,y,w,h),{frame:'#efe6d4',curtain:'#a33a3a'});
 /* shelf with radio, a plant and family photos */
 const sx=cx-16;box(p,sx,F-78,58,2.5,'#6b4a30');p.r(sx+3,F-75.5,1.5,4,'#4a3020');p.r(sx+53,F-75.5,1.5,4,'#4a3020');shadowUnder(p,sx,F-75.5,58,.2);
 box(p,sx+3,F-88,14,10,'#5a3a28');p.r(sx+4,F-87,7,6,'#2b2735');p.ell(sx+14,F-83,2,2,'#c9a24a');p.r(sx+15,F-94,.5,6,'#9aa0aa');
 plant(p,sx+27,F-78,.7);[[sx+37,'#3e7fb8'],[sx+47,'#e0577a']].forEach(([x,c])=>{frameArt(p,x,F-88,7,9,c,'#c9a24a');p.r(x+2,F-86,3,3,'#f4d6b0');p.r(x+1.5,F-83,4,4,dk(c,.2))});
 /* family photo and clock */
 frameArt(p,cx+60,F-96,26,18,'#7fa8c8','#c9a24a');for(let i=0;i<4;i++){p.r(cx+62+i*6,F-89,3,3,'#f4d6b0');p.r(cx+61.5+i*6,F-86,4,7,['#3e9b57','#f06ca0','#7b5ea7','#f1ede4'][i])}
 clock(p,cx+108,F-92,t);
 /* living room: TV on a stand, floor lamp, armchair (grandma sits there), front door with umbrella */
 const tvx=cx+64;box(p,tvx-20,F-22,40,22,'#6b4a30');p.r(tvx-18,F-18,17,8,'#5d3e28');p.r(tvx+1,F-18,17,8,'#5d3e28');shadowUnder(p,tvx-20,F,40,.35);
 box(p,tvx-14,F-46,28,22,'#232028');const tvc=['#7fb8e8','#e8a0c0','#f2d27a'][Math.floor(t/2.5)%3];p.r(tvx-12,F-44,24,17,tvc);sh(p,.3,()=>p.dither(tvx-12,F-44,24,17,'#ffffff',2));p.r(tvx-2,F-24,4,2,'#232028');p.glow(tvx,F-36,30,tvc,.18);
 const ax=cx+108;box(p,ax-15,F-40,30,22,'#4f6a4a');box(p,ax-18,F-24,6,24,'#3f5a3a');box(p,ax+12,F-24,6,24,'#3f5a3a');box(p,ax-13,F-20,26,8,'#5f7a5a');p.r(ax-12,F-3,2,3,'#2a1d16');p.r(ax+10,F-3,2,3,'#2a1d16');shadowUnder(p,ax-18,F,36,.35);
 box(p,ax-6,F-36,12,8,'#f2d6a0',{flat:1});for(let k=0;k<12;k+=3)p.r(ax-6+k,F-36,1.5,8,'#e0b070');/* crochet cushion */
 const lx=cx+136;p.r(lx,F-72,1.5,72,'#3a3a3a');shade(p,lx+.7,F-83,9,16,11,'#e8d0a0');p.glow(lx,F-74,34,'#ffd890',.3);p.r(lx-5,F-1,11,1.5,'#3a3a3a');
 const dxr=cx+152;box(p,dxr,F-88,40,88,'#7a4a2e');box(p,dxr+4,F-84,32,38,'#8a5634');box(p,dxr+4,F-42,32,38,'#8a5634');p.ell(dxr+33,F-44,1.5,1.5,'#d8b45a');p.r(dxr+18,F-62,4,2,'#d8b45a');
 p.r(dxr-8,F-70,4,1.5,'#4a3020');box(p,dxr-9,F-68,4,26,'#1f4fa3');p.r(dxr-8,F-42,1,6,'#3a3a3a');/* umbrella on the hook */
 plant(p,dxr-16,F,1.1);
 /* the hanging lamp over the table, with its pool of light */
 p.r(cx+8,yT+3,.8,26,'#2b1d14');shade(p,cx+8.5,yT+28,9,18,8,'#e8c46a');
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.14,()=>p.poly([[cx+1,yT+37],[cx+16,yT+37],[cx+52,F+12],[cx-36,F+12]],'#ffd890'));p.c.restore();
 p.glow(cx+8,yT+34,80,'#ffd890',.32);
 /* cool light from the window on the floor */
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.07,()=>p.poly([[cx-88,F],[cx-32,F],[cx-10,F+26],[cx-86,F+26]],'#8fb4ff'));p.c.restore();
 /* rug under the table */
 p.poly([[cx-60,F+6],[cx+70,F+6],[cx+84,F+20],[cx-74,F+20]],'#3f5585');p.poly([[cx-56,F+7],[cx+66,F+7],[cx+79,F+19],[cx-69,F+19]],'#4f6595');for(let i=-60;i<=70;i+=6)p.px(cx+i,F+13,'#f2b84b')}
function homeFront(p,o){const {t}=o,cx=o.W/2,F=o.fl;
 /* dining table with tablecloth, arepas, coffee and the bills (in front of seated characters) */
 const ty=F-33;
 shadowUnder(p,cx-46,F+2,110,.3);
 p.r(cx-43,ty+8,2.5,25,'#5d3e28');p.r(cx+57,ty+8,2.5,25,'#5d3e28');
 box(p,cx-48,ty,112,3,'#f3ead8');for(let x=cx-48;x<cx+64;x+=6)p.r(x,ty+3,3,6,'#e0577a');p.r(cx-48,ty+3,112,1,'#f3ead8');
 p.ell(cx-22,ty-1,7,1.5,'#f4f1ea');p.ell(cx-22,ty-2,4,1,'#e8c070');p.ell(cx-17,ty-3,3,1,'#d8a858');
 box(p,cx+30,ty-8,6,8,'#c9ccd3');p.r(cx+29,ty-9,8,1.5,'#9aa0aa');p.r(cx+36,ty-6,2,3,'#9aa0aa');p.ell(cx+20,ty-1,3,1,'#f4f1ea');p.r(cx+19,ty-3,2,2,'#6b3a1a');
 sh(p,.5,()=>{for(let i=0;i<2;i++)p.r(cx+19+i,ty-6-((t*4+i*3)%5),.5,2,'#ffffff')});
 [[cx-2,'#fff6c8'],[cx+4,'#f4f1ea'],[cx+9,'#efe9dc']].forEach(([x,c],i)=>{p.r(x,ty-1.5-i*.5,9,1.5,c);p.r(x+1,ty-1.5-i*.5,6,.5,'#9aa0aa')});
 /* chairs */
 [[cx-60,1],[cx+70,-1]].forEach(([x])=>{box(p,x-6,F-44,12,26,'#7a4a2e');box(p,x-7,F-20,14,3,'#8a5634');p.r(x-6,F-17,1.5,17,'#5d3e28');p.r(x+4.5,F-17,1.5,17,'#5d3e28')});
 /* foreground: a big plant and the corner of the sofa, close to the camera (parallax) */
 p.c.save();p.c.translate(-(o.cam||0)*.3,0);
 sh(p,1,()=>{plant(p,cx-196,F+46,2.4,'#7a3e22')});
 box(p,cx+170,F+8,80,40,'#6a2f3c');box(p,cx+166,F,88,14,'#7a3a4a');sh(p,.35,()=>p.r(cx+166,F,88,48,'#000'));
 p.c.restore()}

/* ================= JUAN'S OFFICE AT EL DORADO CARGO, AT DUSK ================= */
function office(p,o){const {t}=o,R=room(p,o,{wall:'#4a5266',floor:['#3a4054','#343a4c'],floorKind:'carpet',skirt:'#2a2f3c',cornice:'#596276',ceil:'#3a4152',half:230});
 const {cx,yB,yT}=R,F=yB;
 /* ceiling light panels and their glow */
 for(let x=cx-180;x<=cx+180;x+=90){box(p,x-14,yT+3,28,2,'#f4f1ea',{flat:1});p.glow(x,yT+6,30,'#fff6d8',.22)}
 /* floor to ceiling windows onto the apron */
 windowOn(p,o,cx-222,yT+6,214,ROOM_H-10,(x,y,w,h)=>apronStand(p,{t:o.t,ps:.78,pf:.5},x,y,w,h),{frame:'#232836',panes:4,sill:false});
 /* warm light from the sunset on the carpet */
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.1,()=>p.poly([[cx-222,F],[cx-8,F],[cx+40,F+40],[cx-200,F+40]],'#ffb86a'));p.c.restore();
 /* world map with the flower routes */
 const mx=cx+18,my=F-104;frameArt(p,mx,my,70,36,'#9ec8d8','#2b2735');[[4,6,16,10],[24,4,12,7],[34,12,9,15],[46,6,20,11],[52,20,11,9]].forEach(([x,y,w,h])=>p.r(mx+x,my+y,w,h,'#7ea86a'));
 p.r(mx+20,my+22,1.5,1.5,'#c62828');[[mx+13,my+11],[mx+50,my+10],[mx+59,my+22]].forEach(([x2,y2])=>{for(let i=0;i<=16;i++){const q=i/16;p.px(mx+20+(x2-mx-20)*q,my+22+(y2-my-22)*q-Math.sin(q*Math.PI)*6,'#e0577a')}p.r(x2,y2,1.5,1.5,'#c62828')});
 /* bookcase with binders, a trophy and roses */
 const bx=cx+110;box(p,bx,F-92,60,92,'#6b4f3a');for(let s=0;s<4;s++){const sy=F-88+s*22;p.r(bx+3,sy,54,19,'#4a3628');p.r(bx+3,sy+19,54,2,'#7a5c44');
  if(s===0){[['#c62828','AWB'],['#3e7fb8','DEX'],['#2e7d4f','INV'],['#f2b84b','PL']].forEach(([c,l],i)=>{box(p,bx+5+i*8,sy+3,7,16,c,{r:.8});p.r(bx+6+i*8,sy+5,5,4,'#f4f1ea');p.text(l,bx+6.2+i*8,sy+5.3,'#2b2735',2.4);p.ell(bx+8.5+i*8,sy+14,1.2,1.2,dk(c,.35))});books(p,bx+38,sy+19,18,15,3)}
  if(s===1){box(p,bx+8,sy+11,10,8,'#c9a24a');p.r(bx+10,sy+4,6,7,'#f2c84b');p.r(bx+30,sy+9,10,10,'#e9edf2');[[0,0,'#d8334a'],[3,-2,'#ef7aa0'],[-2,-3,'#c62828'],[5,1,'#f06292'],[1,-4,'#f06292']].forEach(([dx,dy,c])=>p.r(bx+33+dx,sy+5+dy,3,3,c))}
  if(s===2)books(p,bx+4,sy+19,52,16,7);
  if(s===3){box(p,bx+6,sy+9,22,10,'#c9ccd3');p.r(bx+8,sy+11,18,1,'#9aa0aa');box(p,bx+36,sy+7,14,12,'#b8874e')}}
 shadowUnder(p,bx,F,60,.35);
 /* flag of Colombia and a plant */
 const gx=cx+190;p.r(gx,F-96,1.2,96,'#9aa0aa');p.r(gx+1,F-94,18,6,'#f7d117');p.r(gx+1,F-88,18,3,'#1f4fa3');p.r(gx+1,F-85,18,3,'#ce1126');plant(p,gx+16,F,1.4);
 /* Juan's desk: two monitors, phone, the nameplate, papers, stamp and his coffee */
 const dx=cx-40,dy=F-33;
 box(p,dx+50,F-50,16,18,'#2b2735');box(p,dx+46,F-34,24,4,'#1f1c27');/* his chair, behind */
 box(p,dx,dy,140,4,'#7a5236');box(p,dx+2,dy+4,136,29,'#5a3c26');for(let i=6;i<132;i+=33)box(p,dx+i,dy+8,28,22,'#4f341f');shadowUnder(p,dx,F,140,.4);
 [[dx+18],[dx+48]].forEach(([x],k)=>{box(p,x,dy-22,26,18,'#1b1b1b');p.r(x+1,dy-21,24,15,'#0b2a2e');for(let j=0;j<5;j++)p.r(x+3,dy-19+j*3,8+((j*7+k*3+Math.floor(t))%12),1,j%2?'#38d0b0':'#f2b84b');p.r(x+11,dy-4,4,4,'#2b2b2b');p.glow(x+13,dy-13,22,'#38d0b0',.12)});
 box(p,dx+82,dy-4,12,4,'#2b2735');p.r(dx+84,dy-6,8,2,'#1b1b1b');
 box(p,dx+98,dy-6,30,6,'#c9a24a');p.r(dx+99,dy-5,28,4,'#2b2735');p.text('JUAN',dx+103,dy-6,'#f2c84b',5);
 box(p,dx+4,dy-3,12,3,'#f4f1ea',{flat:1});box(p,dx+5,dy-5,12,2,'#efe9dc',{flat:1});box(p,dx+131,dy-6,6,6,'#f4f1ea');p.r(dx+131,dy-4,6,1,'#c62828');p.r(dx+120,dy-3,6,3,'#5a3a28');p.r(dx+122,dy-6,2,3,'#3a2a1a');
 sh(p,.5,()=>{for(let i=0;i<2;i++)p.r(dx+133+i,dy-9-((t*4+i*3)%5),.5,2,'#ffffff')})}
function officeFront(p,o){const cx=o.W/2,F=o.fl;p.c.save();p.c.translate(-(o.cam||0)*.3,0);
 /* a tall plant and the edge of a glass partition, near the camera */
 plant(p,cx-210,F+50,2.6,'#3a3f4a');sh(p,.18,()=>p.r(cx+230,F-160,6,260,'#bfe3f5'));sh(p,.4,()=>p.r(cx+236,F-160,1,260,'#ffffff'));p.c.restore()}

/* ================= THE BOOTH (ACCEPTANCE COUNTER) ================= */
function booth(p,o){const {t}=o,R=room(p,o,{wall:'#4b4656',floor:['#5a4331','#4e3a2b'],floorKind:'boards',skirt:'#2b2735',cornice:'#5a5466',ceil:'#3e3a48',half:220});
 const {cx,yB,yT}=R,F=yB;
 /* the window onto the cargo apron at dusk */
 windowOn(p,o,cx-200,yT+14,180,70,(x,y,w,h)=>apronStand(p,o,x,y,w,h),{frame:'#2b2735',panes:3,sill:false});
 /* departures board, wall clock, the safety poster */
 const bx=cx+30;box(p,bx,yT+14,72,34,'#141414');p.r(bx+2,yT+16,68,30,'#1b1b1b');['AV 9420  BOARDING','LA 4031  ON TIME','CC 671   CARGO','QT 4210  DELAYED'].forEach((s,i)=>p.text(s,bx+4,yT+17+i*7,i===0?'#38d0b0':i===3?'#ff8a7a':'#f2b84b',5));
 clock(p,cx+122,yT+28,t,6);frameArt(p,cx+150,yT+16,34,26,'#fff6c8','#c62828');p.text('REVISA',cx+152,yT+20,'#c62828',5);p.text('ANTES DE',cx+152,yT+27,'#2b2735',4);p.text('SELLAR',cx+152,yT+33,'#2b2735',4);
 /* back counter with binders and a printer */
 box(p,cx+20,F-40,180,40,'#6b5a4a');box(p,cx+18,F-42,184,3,'#8a7a6a');shadowUnder(p,cx+20,F,180,.35);
 box(p,cx+30,F-56,26,14,'#d8dbe2');p.r(cx+33,F-60,20,4,'#f4f1ea');p.r(cx+34,F-50,18,1,'#2b2b2b');
 books(p,cx+68,F-42,52,17,21);
 box(p,cx+130,F-54,18,12,'#2b2b2b');p.r(cx+132,F-52,14,8,'#38d0b0');
 /* light from the hall window */
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.08,()=>p.poly([[cx-200,F],[cx-20,F],[cx+10,F+30],[cx-190,F+30]],'#e8ecff'));p.c.restore()}
function boothFront(p,o){const cx=o.W/2,F=o.fl;
 /* the acceptance counter in front: from here you look at Juan, as the analyst */
 const top=F-30;shadowUnder(p,cx-260,F+4,520,.25);
 box(p,cx-260,top+2,520,60,'#7a5236');for(let x=cx-256;x<cx+256;x+=40)box(p,x,top+8,36,50,'#86603f');box(p,cx-264,top,528,4,'#9a6a46');
 /* the stamp station: an ink pad, the green and the red rubber stamps; the green one comes down on
    the open document now and then and leaves its mark */
 const t=o.t||0;
 box(p,cx-104,top-4,40,4,'#2b2735',{r:1});p.r(cx-102,top-3.6,17,2.4,'#1f6b3e');p.r(cx-83,top-3.6,17,2.4,'#8a1f1f');p.r(cx-102,top-3.6,17,.6,'#3fa868');p.r(cx-83,top-3.6,17,.6,'#c94a4a');
 const stampAt=(sx,sy,rub)=>{box(p,sx-5,sy-3,10,3,'#3a3340',{r:.8});p.r(sx-5,sy,10,1,rub);p.r(sx-1.5,sy-8,3,5,'#7a4a2a');p.r(sx-1,sy-8,1,5,'#a06a40');
  p.ell(sx,sy-10,3.5,2.6,'#8a5a32');p.r(sx-2,sy-12,2,1,'#c08a5a')};
 /* the document: lines of text, and the green mark once the stamp has come down */
 const doc=[cx-56,top-1.6];box(p,doc[0],doc[1],24,1.6,'#f4f1ea',{flat:1});box(p,doc[0]+1,doc[1]-1.2,24,1.2,'#fffaf0',{flat:1});
 const cyc=(t%4)/4,down=cyc>.42&&cyc<.52,marked=cyc>.47;
 if(marked){p.r(doc[0]+12,doc[1]-1.3,9,1,'#2e9e5a')}
 const lift=cyc<.32?6:cyc<.42?6*(1-(cyc-.32)/.1):cyc<.52?0:cyc<.62?6*(cyc-.52)/.1:6;
 stampAt(doc[0]+16.5,doc[1]-1.3-lift,'#2e7d4f');
 stampAt(cx-75,top-4,'#c62828');
 /* wire trays with brass tags */
 const tray=(tx,lab,col)=>{box(p,tx+1,top-6,20,2,'#fffaf0',{flat:1});box(p,tx+2,top-7.4,19,1.6,'#f4f1ea',{flat:1});
  box(p,tx,top-4,22,4,'#7d838f',{r:1});p.r(tx+1,top-3.6,20,.6,'#a8aeb9');box(p,tx+6,top+1.5,10,3.4,'#c9a24a',{r:.6});p.text(lab,tx+11,top+2.2,col,2.6,undefined,'center')};
 tray(cx-30,'OK','#1f4d2e');
 void down;
 box(p,cx+22,top-3,40,3,'#f4f1ea',{flat:1});box(p,cx+24,top-5,38,2,'#efe9dc',{flat:1});box(p,cx+26,top-7,36,2,'#fff6c8',{flat:1});
 box(p,cx+80,top-10,16,10,'#3a3a3a');p.r(cx+82,top-8,12,4,'#ff3b3b');p.glow(cx+88,top-6,8,'#ff3b3b',.4);
 box(p,cx+110,top-22,30,20,'#1b1b1b');p.r(cx+112,top-20,26,16,'#0b2a2e');for(let j=0;j<4;j++)p.r(cx+114,top-18+j*4,10+j*3,1,'#38d0b0');p.r(cx+123,top-2,4,2,'#2b2b2b')}

/* ================= A STUDENT'S DESK AT NIGHT (THE DREAM) ================= */
function dream(p,o){const {t}=o,R=room(p,o,{wall:'#3f4470',paper:'#4a508a',floor:['#5a4a3a','#4e3f31'],floorKind:'boards',skirt:'#2b2f55',cornice:'#4f558a',ceil:'#353a62',half:200});
 const {cx,yB,yT}=R,F=yB;
 windowOn(p,o,cx-170,F-96,60,48,(x,y,w,h)=>bogotaNight(p,o,x,y,w,h),{frame:'#d8d4e8',curtain:'#5a4a8a'});
 /* corkboard: a world map, sticky notes and the goal */
 const kx=cx-60;box(p,kx,F-104,96,48,'#b8874e');p.r(kx+3,F-101,90,42,'#c99a5e');frameArt(p,kx+8,F-97,44,26,'#9ec8d8','#e9e4d6');[[3,4,10,7],[15,3,8,5],[22,8,7,10],[30,4,11,7]].forEach(([x,y,w,h])=>p.r(kx+8+x,F-97+y,w,h,'#7ea86a'));
 p.text('MY DREAM:',kx+56,F-97,'#2b2735',5);p.text('WORK',kx+56,F-90,'#2b2735',5);p.text('ABROAD',kx+56,F-83,'#c62828',5);
 [['#fff27a',kx+10,F-68],['#ff9ac0',kx+26,F-67],['#9ae0ff',kx+42,F-69]].forEach(([c,x,y])=>{box(p,x,y,12,10,c,{flat:1});p.r(x+2,y+3,8,.5,'#7a705f');p.r(x+2,y+5,6,.5,'#7a705f');p.r(x+5,y-1,2,2,'#c62828')});
 /* bookshelf, bed corner and a guitar */
 const sx=cx+80;box(p,sx,F-70,40,70,'#6b4a30');for(let s=0;s<3;s++){p.r(sx+3,F-66+s*22,34,19,'#4a3020');p.r(sx+3,F-47+s*22,34,1.5,'#7a5a3a');books(p,sx+4,F-47+s*22,32,16,11+s*5)}shadowUnder(p,sx,F,40,.35);
 box(p,cx+128,F-26,80,26,'#3a4a8a');box(p,cx+126,F-30,84,6,'#e9e4d6');box(p,cx+128,F-44,22,16,'#f4f1ea');
 /* the desk: laptop with the certificate, books, mug, globe, lamp */
 const dx=cx-64;box(p,dx,F-33,128,4,'#7a5236');p.r(dx+4,F-29,3,29,'#5a3c26');p.r(dx+121,F-29,3,29,'#5a3c26');box(p,dx+86,F-29,34,26,'#6b4a30');shadowUnder(p,dx,F,128,.35);
 box(p,dx+38,F-56,40,23,'#2b2735');p.r(dx+40,F-54,36,19,'#1f4fa3');p.text('ENGLISH',dx+44,F-53,'#f4f1ea',5);p.text('CERTIFICATION',dx+41,F-46,'#f2c84b',4);p.text('$400',dx+51,F-40,'#ff8a7a',6);
 box(p,dx+34,F-35,48,2,'#9aa0aa');p.glow(dx+58,F-46,46,'#7fb8ff',.35);
 [['GRAMMAR','#c62828'],['TRADE','#2e7d4f'],['IELTS','#f2b84b']].forEach(([l,c],i)=>box(p,dx+6,F-37-i*4,26,4,c));
 box(p,dx+88,F-39,6,6,'#f4f1ea');p.r(dx+94,F-37,2,3,'#f4f1ea');p.ell(dx+106,F-44,6,6,'#3e7fb8');p.r(dx+102,F-47,5,4,'#7ea86a');p.r(dx+108,F-42,4,3,'#7ea86a');p.r(dx+105,F-37,2,4,'#c9a24a');
 p.r(dx+122,F-60,1,27,'#2b2b2b');shade(p,dx+122,F-67,7,13,7,'#f2b84b');p.glow(dx+122,F-56,40,'#ffd890',.4);
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.1,()=>p.poly([[dx+117,F-59],[dx+127,F-59],[dx+150,F-33],[dx+90,F-33]],'#ffd890'));p.c.restore()}
function dreamFront(p,o){const cx=o.W/2,F=o.fl;p.c.save();p.c.translate(-(o.cam||0)*.3,0);
 /* the back of the desk chair, close to the camera */
 box(p,cx-30,F-6,56,60,'#2b2f45');box(p,cx-34,F-12,64,10,'#3a3f5a');sh(p,.35,()=>p.r(cx-34,F-12,64,70,'#000'));p.c.restore()}

/* ================= A BOGOTÁ STREET AT NIGHT, IN THE RAIN ================= */
function street(p,o){const {W,H,fl,t}=o,cx=W/2,F=fl-4,cam=o.cam||0;
 grad(p,0,0,W,F,'#121834','#3a2f52');for(let i=0;i<40;i++)p.px(hash(i*3)*W,hash(i*11)*F*.35,'#e8e8ff');
 /* far: the hills and Monserrate (move the least) */
 p.c.save();p.c.translate(cam*.6,0);
 p.poly([[0,F-80],[cx-260,F-108],[cx-120,F-96],[cx+20,F-128],[cx+150,F-100],[cx+300,F-116],[W,F-92],[W,F-40],[0,F-40]],'#1d2240');p.r(cx+18,F-132,5,4,'#f4f1ea');p.glow(cx+20,F-130,10,'#fff1c8',.5);
 p.c.restore();
 /* middle: brick buildings with balconies and lit windows */
 p.c.save();p.c.translate(cam*.25,0);
 for(let i=-8;i<9;i++){const bx=cx+i*58-29,bh=96+hash(i+9)*44,c=i%3===0?'#8a4a34':i%3===1?'#7a4038':'#6a4a5a';box(p,bx,F-bh,56,bh,c);
  for(let y=F-bh+8;y<F-30;y+=16)for(let x=bx+6;x<bx+50;x+=14){const on=hash(x*7+y)>.45;box(p,x,y,9,11,on?'#f2d27a':'#2b2540');if(on)p.glow(x+4,y+5,8,'#ffd890',.12);p.r(x-1,y+11,11,1.5,dk(c,.3))}
  if(hash(i*5)>.5){p.r(bx+4,F-bh+40,48,1.5,'#3a3a3a');for(let k=0;k<48;k+=4)p.r(bx+4+k,F-bh+34,.8,6,'#3a3a3a')}}
 p.c.restore();
 /* near: shop fronts on the sidewalk (the heladería, a bakery and a pharmacy) */
 const shop=(x,w,name,awn,glass,goods)=>{box(p,x,F-58,w,58,'#e9edf2');box(p,x-2,F-64,w+4,8,awn);for(let k=0;k<w+4;k+=8)p.r(x-2+k,F-56,4,4,dk(awn,.15));p.text(name,x+4,F-63,'#ffffff',6);
  box(p,x+5,F-50,w-10,36,glass);p.glow(x+w/2,F-30,w*.7,'#fff1c8',.3);goods(x,w);box(p,x+w-16,F-44,12,44,'#8a5634');p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.12,()=>p.poly([[x+5,F],[x+w-5,F],[x+w+6,F+22],[x-6,F+22]],'#fff1c8'));p.c.restore()};
 shop(cx-150,80,'PANADERÍA','#c9762e','#fff0d0',(x)=>{for(let i=0;i<5;i++)p.ell(x+16+i*9,F-24,4,2.5,'#d8a050')});
 shop(cx-40,96,'HELADERÍA','#e0577a','#fff6f0',(x)=>{[['#f06292',18],['#f2c84b',32],['#7fd0a0',46],['#8a5634',60]].forEach(([c,dx])=>{p.ell(x+dx,F-32,4,4,c);p.poly([[x+dx-4,F-30],[x+dx+4,F-30],[x+dx,F-20]],'#d8a858')})});
 shop(cx+90,80,'DROGUERÍA','#2e7d4f','#e8fff0',(x)=>{p.r(x+30,F-44,4,12,'#2e7d4f');p.r(x+26,F-40,12,4,'#2e7d4f');for(let i=0;i<6;i++)box(p,x+10+i*9,F-24,6,8,['#3e7fb8','#efe9dc','#c62828'][i%3])});
 /* streetlamp with its cone of light */
 const lx=cx-190;p.r(lx,F-96,2.5,96,'#3a3f48');p.r(lx,F-96,12,2,'#3a3f48');box(p,lx+8,F-95,8,3,'#3a3f48');p.r(lx+9,F-92,6,1.5,'#fff6c8');
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.14,()=>p.poly([[lx+9,F-91],[lx+15,F-91],[lx+40,F+20],[lx-16,F+20]],'#ffe9a8'));p.c.restore();p.glow(lx+12,F-90,40,'#ffe9a8',.4);
 /* sidewalk and kerb */
 grad(p,0,F,W,10,'#7a7e89','#6a6e79');for(let x=0;x<W;x+=16)p.r(x,F,.5,10,'#5a5e69');p.r(0,F+10,W,3,'#9aa0aa');p.r(0,F+13,W,1,'#4a4e59');
 rain(p,0,0,W,F,t,'#9fb3d0',90,5)}
function streetFront(p,o){const {W,H,fl,t}=o,F=fl-4,cam=o.cam||0;
 /* the wet road in front, with fixed lane markings and the reflections of the shops */
 grad(p,0,F+14,W,H,'#2c2a34','#1e1c24');for(let x=0;x<W;x+=26)p.r(x,F+34,13,2,'#e9e4d6');
 sh(p,.18,()=>{p.r(W/2-150,F+16,80,26,'#fff0d0');p.r(W/2-40,F+16,96,30,'#ffd2dc');p.r(W/2+90,F+16,80,26,'#d8ffe6')});
 /* puddles that ripple in the rain */
 [[W/2-120,F+26,26],[W/2+60,F+40,34],[W/2-230,F+46,30]].forEach(([x,y,r],i)=>{p.ell(x,y,r,3,'#3a4466');p.ell(x,y,r-3,2,'#4a5680');const k=(t*1.5+i)%1;sh(p,1-k,()=>p.ell(x+(i*7%11)-5,y,2+k*6,.6+k,'#9fb3d0'))});
 rain(p,0,F+14,W,H-F,t,'#9fb3d0',40,4)}

/* ================= THE EXAM ROOM (no one in it: the camera looks at the result) ================= */
function exam(p,o){const {t}=o,R=room(p,o,{wall:'#e4e8ee',floor:['#b8bcc6','#aeb2bc'],floorKind:'tiles',skirt:'#9aa0aa',cornice:'#f4f6f8',ceil:'#eef1f4',half:220});
 const {cx,yB,yT}=R,F=yB;
 for(let i=-2;i<=2;i++)if(i!==0)windowOn(p,o,cx+i*80-22,yT+20,44,56,(x,y,w,h)=>{grad(p,x,y,w,h,'#7fc0ee','#d8eefa');p.ell(x+w*.3,y+h*.3,8,3,'#ffffff');p.ell(x+w*.7,y+h*.5,10,3,'#ffffff');p.r(x,y+h*.8,w,h*.2,'#6aa05a')},{frame:'#f4f6f8',panes:2});
 box(p,cx-50,yT+16,100,40,'#2b2735');p.r(cx-47,yT+19,94,34,'#1f4fa3');p.text('ENGLISH',cx-42,yT+22,'#f4f1ea',7);p.text('CERTIFICATION · B2',cx-42,yT+32,'#f2b84b',6);p.text('RESULTS',cx-42,yT+42,'#bfe3f5',5);
 clock(p,cx+190,yT+30,t,6);
 /* rows of student desks receding */
 for(let i=-3;i<=3;i++){const x=cx+i*52;box(p,x-15,F-30,30,3,'#c9a24a');p.r(x-13,F-27,1.5,27,'#6b4a30');p.r(x+11.5,F-27,1.5,27,'#6b4a30');box(p,x-8,F-44,16,14,'#3e7fb8');shadowUnder(p,x-15,F,30,.25)}
 p.glow(cx,yT+40,140,'#ffffff',.25)}
function examFront(p,o){const cx=o.W/2,F=o.fl;
 /* your desk, close: the certificate with the score, a pencil and the exam booklet */
 box(p,cx-70,F+4,140,6,'#d8b15a');box(p,cx-66,F+10,132,40,'#b8903e');shadowUnder(p,cx-70,F+10,140,.3);
 box(p,cx-36,F-18,52,24,'#efe9dc');p.r(cx-36,F-18,52,2,'#c9a24a');p.text('CERTIFICATE',cx-31,F-14,'#2b2735',5);p.text('B2 · PASSED',cx-31,F-7,'#2e7d4f',5);p.ell(cx+8,F-1,4,4,'#c62828');p.r(cx+6,F+2,1.5,4,'#c62828');p.r(cx+9,F+2,1.5,4,'#c62828');
 box(p,cx+24,F-4,30,8,'#f4f1ea',{flat:1});p.r(cx+26,F-2,20,.5,'#9aa0aa');p.r(cx+26,F,16,.5,'#9aa0aa');p.r(cx+56,F-2,16,1.5,'#f2b84b');p.r(cx+72,F-2,2,1.5,'#f4a0a0')}

/* ================= THE LOGISTICS CONTROL ROOM ================= */
function ops(p,o){const {t}=o,R=room(p,o,{wall:'#1e2538',floor:['#232838','#1f2433'],floorKind:'concrete',skirt:'#141927',cornice:'#2a3248',ceil:'#181d2c',half:230});
 const {cx,yB,yT}=R,F=yB;
 /* the video wall: flights map and booking boards */
 box(p,cx-200,yT+10,400,62,'#2d3346');
 box(p,cx-196,yT+13,190,56,'#0b1f33');[[10,14,26,14],[44,10,20,10],[66,20,16,22],[92,12,36,16],[140,26,22,14]].forEach(([x,y,w,h])=>p.r(cx-196+x,yT+13+y,w,h,'#1f4a5a'));
 const hub=[cx-196+70,yT+13+36];[[cx-196+22,yT+20],[cx-196+105,yT+22],[cx-196+150,yT+40],[cx-196+40,yT+55]].forEach(([x2,y2],k)=>{for(let i=0;i<=20;i++){const q=i/20;p.px(hub[0]+(x2-hub[0])*q,hub[1]+(y2-hub[1])*q-Math.sin(q*Math.PI)*10,'#f2b84b')}const q=((t*.3+k*.25)%1);p.r(hub[0]+(x2-hub[0])*q-1,hub[1]+(y2-hub[1])*q-Math.sin(q*Math.PI)*10-1,2,2,'#ffffff')});
 for(let s=0;s<3;s++){const sx=cx+4+s*64;box(p,sx,yT+13,60,56,'#0b2a2e');p.text(['FLIGHTS','TRUCKS','SPACE'][s],sx+3,yT+15,'#38d0b0',5);for(let j=0;j<7;j++)p.r(sx+3,yT+23+j*6,14+((j*9+s*5+Math.floor(t*2))%34),1.5,j%2?'#38d0b0':'#f2b84b')}
 p.glow(cx,yT+40,170,'#1f8a7a',.18);
 /* back row of desks with chairs */
 for(let i=-3;i<=3;i++){const x=cx+i*58;box(p,x-22,F-30,44,4,'#3a4156');box(p,x-20,F-26,40,26,'#2a3044');box(p,x-12,F-46,24,14,'#1b1b1b');p.r(x-11,F-45,22,12,'#173a40');p.glow(x,F-40,14,'#38d0b0',.15);shadowUnder(p,x-22,F,44,.35)}}
function opsFront(p,o){const cx=o.W/2,F=o.fl;p.c.save();p.c.translate(-(o.cam||0)*.25,0);
 /* the front consoles, near the camera */
 box(p,cx-260,F+16,520,40,'#2a3044');box(p,cx-262,F+12,524,6,'#3a4156');for(let i=-4;i<=4;i++){const x=cx+i*58;box(p,x-14,F-4,28,16,'#111');p.r(x-13,F-3,26,14,'#0f3036');for(let j=0;j<3;j++)p.r(x-11,F-1+j*4,8+j*4,1,'#38d0b0')}
 sh(p,.3,()=>p.r(cx-262,F-4,524,60,'#000'));p.c.restore()}

/* ================= A CANDLE FOR SOMEONE WHO IS GONE ================= */
function candle(p,o){const {W,H,fl,t}=o,cx=W/2,R=room(p,o,{wall:'#1e1a26',floor:['#17141d','#141118'],floorKind:'boards',skirt:'#110f15',cornice:'#25202e',ceil:'#141118',half:200});
 const F=R.yB;windowOn(p,o,cx-150,F-96,50,48,(x,y,w,h)=>{grad(p,x,y,w,h,'#0e1428','#232a4a');p.ell(x+w*.7,y+h*.3,5,5,'#e8ecf8');for(let i=0;i<10;i++)p.px(x+hash(i)*w,y+hash(i*3)*h*.6,'#c8d0e8')},{frame:'#2a2533'});
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.06,()=>p.poly([[cx-150,F],[cx-100,F],[cx-80,F+30],[cx-150,F+30]],'#8fa4e0'));p.c.restore();
 /* a small table with the candle, the photo and flowers */
 box(p,cx-30,F-33,60,4,'#3a2a20');p.r(cx-26,F-29,2,29,'#2a1d16');p.r(cx+24,F-29,2,29,'#2a1d16');
 const f=Math.round(sin(t*7));box(p,cx-3,F-55,6,22,'#efe9dc');p.ell(cx+f*.5,F-59,1.5,3.5,'#ffcf6a');p.r(cx-.5,F-58,1,2,'#fff6d8');p.glow(cx,F-56,80,'#ffb54a',.5);
 frameArt(p,cx+10,F-58,14,20,'#3a3045','#c9a24a');p.r(cx+14,F-54,6,6,'#a87a5a');p.r(cx+13,F-48,8,8,'#7b5ba3');
 box(p,cx-22,F-44,8,11,'#8ab0c8');[[0,0,'#f2f2f2'],[3,-2,'#f4d0e0'],[-2,-3,'#ffffff']].forEach(([dx,dy,c])=>p.r(cx-19+dx,F-48+dy,3,3,c))}
function black(p,{W,H}){p.r(0,0,W,H,'#0d0c11')}
/* the airport shots use the live scene behind a transparent canvas */
function airport(){}
export const FRONT={home:homeFront,office:officeFront,booth:boothFront,dream:dreamFront,street:streetFront,exam:examFront,ops:opsFront};
/* colour above the room (ceiling or sky), for tall phone screens */
export const SET_TOP={home:'#e6d2b0',office:'#3a4152',booth:'#3e3a48',dream:'#353a62',street:'#121834',exam:'#eef1f4',ops:'#181d2c',candle:'#141118',black:'#0d0c11'};
/* colour below the floor, for tall phone screens */
export const SET_BOTTOM={home:'#93502f',office:'#2c3142',booth:'#4e3a2b',dream:'#4e3f31',street:'#1e1c24',exam:'#aeb2bc',ops:'#1f2433',candle:'#141118',black:'#0d0c11'};
const SETS={home,office,booth,dream,street,exam,ops,candle,black,airport};
/* backdrops added by other parts of the game (the export chain registers each stage's office) */
/* offices of the chain: the camera always keeps the picture full of room, from the ceiling to the desk */
export const ROOMS=new Set();
export function addSet(name,fn,top='#2c3142',bottom='#2c3142'){SETS[name]=fn;SET_TOP[name]=top;SET_BOTTOM[name]=bottom}

/* ================= JUAN'S OFFICE, BEHIND HIM DURING THE REVIEW AND THE INTERVIEW =================
   The back wall of his office as one live picture, H=90 units high and as wide as the screen allows.
   Juan himself is drawn by the page, in front of it, at the centre. now: the player's clock (Date). */
export function drawOfficeWall(p,{W,H=90,t=0,now=null}){const cx=W/2,wide=W>=230,narrow=W<170;
 /* the wall: warm paint with a faint pattern, a picture rail, and wood panelling below */
 p.grad(0,0,W,H,[[0,'#3a3346'],[.6,'#4a4152'],[1,'#3e3646']]);
 for(let x=3;x<W;x+=9)for(let y=8;y<62;y+=9)p.alpha(.07,()=>p.r(x+((y/9)%2)*4.5,y,1,1,'#f2e6d0'));
 p.r(0,0,W,3,'#231f2c');p.r(0,3,W,1,'#5a5068');p.r(0,9,W,.8,'#5e546c');
 p.grad(0,66,W,H-66,[[0,'#6a4a32'],[1,'#4e3524']]);
 for(let x=4;x<W;x+=26){box(p,x,71,22,H-72,'#5e412c',{r:1});p.r(x+1.5,72.5,19,.6,'#7a5638')}
 /* a warm ceiling light */
 p.c.save();p.c.globalCompositeOperation='lighter';p.glow(cx,0,W*.5,'#ffd9a0',.12);p.c.restore();

 /* ---- the window onto the apron, with half-raised blinds ---- */
 const wx=narrow?3:wide?Math.max(8,cx-150):6,ww=narrow?Math.max(30,cx-18):wide?Math.min(100,cx-72-wx):Math.max(40,cx-44-wx),wy=13,wh=46;
 windowOn(p,{t,cam:0},wx,wy,ww,wh,(x,y,w,h)=>apronStand(p,{t},x,y,w,h),{frame:'#2b2735',panes:2,sill:false});
 /* blinds: slats down to a third of the window, the cord, and light falling in */
 for(let y=wy;y<wy+wh*.22;y+=2.2){p.r(wx,y,ww,1.5,'#d9d2c4');p.r(wx,y+1.5,ww,.5,'#9a9284')}p.r(wx-1,wy+wh*.22,ww+2,1.6,'#bdb5a6');p.r(wx+ww-6,wy,.5,wh*.6,'#e8e2d6');p.r(wx+ww-6.6,wy+wh*.6,1.8,2.4,'#c9a24a');
 box(p,wx-4,wy+wh+1,ww+8,3,'#6a5a4a',{r:.8});shadowUnder(p,wx-4,wy+wh+4,ww+8,.25);
 /* on the sill: a small cactus and a model of a freighter */
 {const sx=wx+6,sy=wy+wh+1;box(p,sx-3,sy-5,6,5,'#c8673c',{r:1});p.r(sx-1,sy-12,2.4,7,'#3d8b4f');p.r(sx-3.6,sy-10,1.6,3.4,'#3d8b4f');p.r(sx+2,sy-11,1.6,3,'#3d8b4f');p.r(sx-.4,sy-12,.6,6,'#5cae6a')}
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.06,()=>p.poly([[wx+ww*.1,wy+wh*.32],[wx+ww,wy+wh*.32],[wx+ww+30,H],[wx+ww*.1+18,H]],'#ffcf9a'));p.c.restore();
 /* dust floating in the light */
 for(let i=0;i<10;i++){const k=(t*.05+hash(i*3.1))%1,dx=wx+ww*.2+hash(i*7)*ww+k*20,dy=wy+wh*.4+((hash(i*5)+t*.03*(1+i%3))%1)*(H-wy-wh*.4);p.alpha(.35+.3*Math.sin(t+i),()=>p.r(dx,dy,.6,.6,'#fff1d0'))}

 /* ---- the flag of Colombia on a pole, moving in the air from the vent ---- */
 if(!narrow){const fx=wx+ww+(wide?6:5),fy=22;p.r(fx,fy-2,1,46,'#c9a24a');p.ell(fx+.5,fy-3,1.4,1.4,'#e8c46a');box(p,fx-3,63.5,7,2.6,'#5a4a3a',{r:.6});
  for(let i=0;i<16;i++){const wv=Math.sin(t*2.4-i*.55)*1.1*(i/16),x=fx+1+i;p.r(x,fy+wv,1.05,5,'#fcd116');p.r(x,fy+5+wv,1.05,2.5,'#003893');p.r(x,fy+7.5+wv,1.05,2.5,'#ce1126');if(i%4===0)p.alpha(.18,()=>p.r(x,fy+wv,1,10,'#000'))}}

 /* ---- left of Juan's head: his diploma and a photo of his team ---- */
 {const dx=cx-(narrow?26:40),dy=12;if(!narrow){frameArt(p,dx,dy,22,16,'#f3ead3','#8a6238');p.text('ICC',dx+11,dy+2,'#8f2c45',3.6,undefined,'center');p.text('INCOTERMS',dx+11,dy+6.4,'#2a241c',2.6,undefined,'center');p.text('2020',dx+11,dy+10,'#2a241c',2.8,undefined,'center');p.ell(dx+17,dy+13,1.6,1.6,'#c9a24a');p.r(dx+16.3,dy+14,.7,2,'#c62828');p.r(dx+17.3,dy+14,.7,2,'#c62828')}
  if(wide){const px=dx-1,py=dy+22;frameArt(p,px,py,14,10,'#bfe3f5','#2b2735');p.r(px,py+6,14,4,'#7aa86a');for(let k=0;k<4;k++){const hx=px+2+k*3.2;p.r(hx,py+3,2,4,['#2b4a8a','#c8326a','#3e8a5a','#c9a24a'][k]);p.r(hx+.3,py+1.6,1.4,1.6,'#c08a5a')}}}

 /* ---- right of his head: the clock, with the player's own time ---- */
 {const kx=cx+(narrow?24:38),ky=17,r=7.2,d=now||new Date(),hh=d.getHours()%12+d.getMinutes()/60,mm=d.getMinutes()+d.getSeconds()/60,ss=d.getSeconds()+(d.getMilliseconds?d.getMilliseconds()/1000:0);
  p.ell(kx,ky+1,r+1,r+1,'#00000033');p.ell(kx,ky,r+1,r+1,'#2b2735');p.ell(kx,ky,r,r,'#f3ead3');p.ell(kx-1,ky-1,r-2,r-2,'#fbf4e4');
  for(let k=0;k<12;k++){const a=k/12*Math.PI*2,L=k%3?1:1.8;for(let q=0;q<L;q+=.5)p.px(kx+Math.sin(a)*(r-1-q),ky-Math.cos(a)*(r-1-q),'#3a3346')}
  const hand=(ang,len,col,w)=>{const c=p.c;c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(kx,ky);c.lineTo(kx+Math.sin(ang)*len,ky-Math.cos(ang)*len);c.stroke();c.restore()};
  hand(hh/12*Math.PI*2,r*.5,'#2a241c',1.1);hand(mm/60*Math.PI*2,r*.78,'#2a241c',.75);hand(Math.floor(ss)/60*Math.PI*2,r*.85,'#c0392b',.35);p.ell(kx,ky,.8,.8,'#c0392b')}

 /* ---- the bookcase: books, his binders, a trophy and the model plane ---- */
 const bx=narrow?W-38:cx+(wide?50:44),bw=narrow?36:wide?58:Math.min(58,W-bx-4),by=16,bh=49;
 if(bx+10<W){box(p,bx,by,bw,bh,'#5a3d28',{r:1});p.r(bx+2,by+2,bw-4,bh-4,'#3a2618');
  const rows=3,rh=(bh-4)/rows;
  for(let r=0;r<rows;r++){const yB=by+2+rh*(r+1)-1;p.r(bx+1.5,yB,bw-3,1.6,'#7a5638');p.alpha(.35,()=>p.r(bx+2,yB-rh+1,bw-4,2,'#000'));
   if(r===0){const lab=['AWB','DEX','INV','PL'];lab.forEach((l,i)=>{const x=bx+3+i*5.6;box(p,x,yB-rh+3.5,5,rh-4.5,['#2e5a8a','#8a2c2c','#2e6e45','#c9a24a'][i],{r:.6});p.r(x+.8,yB-rh+6,3.4,4.2,'#f3ead3');p.text(l,x+2.5,yB-rh+6.6,'#2a241c',1.6,undefined,'center')});
    books(p,bx+27,yB,bw-30,rh-3,3)}
   else if(r===1){books(p,bx+3,yB,bw*.58,rh-3,7);/* a little trophy */const tx=bx+bw-11;p.r(tx-2.5,yB-2,5,2,'#5a4a3a');p.r(tx-.6,yB-5,1.2,3,'#c9a24a');p.c.fillStyle='#e8c46a';p.c.beginPath();p.c.moveTo(tx-3,yB-10);p.c.lineTo(tx+3,yB-10);p.c.quadraticCurveTo(tx+2.5,yB-5,tx,yB-5);p.c.quadraticCurveTo(tx-2.5,yB-5,tx-3,yB-10);p.c.fill();p.r(tx-2,yB-9.4,1,3,'#fff1b0')}
   else{books(p,bx+bw*.36,yB,bw*.6,rh-3,11);/* a globe */const gx=bx+8,gy=yB-6;p.r(gx-.4,yB-3,.8,3,'#5a4a3a');p.r(gx-3,yB-1,6,1,'#5a4a3a');p.ell(gx,gy,4,4,'#2e6a9a');p.c.save();p.c.beginPath();p.c.arc(gx,gy,4,0,Math.PI*2);p.c.clip();
    const sp=(t*1.6)%10;for(const [ox,oy,w2,h2] of [[-2,-2,3,2],[1,0,2,3],[-4,1,2,2],[3,-3,2,1.5]]){p.r(gx+ox+sp-5,gy+oy,w2,h2,'#5aa86a');p.r(gx+ox+sp+5,gy+oy,w2,h2,'#5aa86a')}p.c.restore();p.c.save();p.c.strokeStyle='#c9a24a';p.c.lineWidth=.5;p.c.beginPath();p.c.arc(gx,gy,4.8,-2.2,.9);p.c.stroke();p.c.restore()}}
  /* on top: a model freighter on a stand */
  {const mx=bx+bw*.5,my=by+1.5;p.c.save();p.c.translate(mx,my);p.c.scale(.75,.75);p.c.translate(-mx,-my);p.r(mx-.4,my-4,.8,4,'#3a3a3a');p.r(mx-3,my-.8,6,.8,'#3a3a3a');p.r(mx-9,my-7,18,2.4,'#eef0f4');p.r(mx-9,my-5.4,18,.6,'#c8326a');p.poly([[mx+6,my-7],[mx+9,my-11],[mx+10.5,my-11],[mx+9,my-7]],'#c8326a');p.poly([[mx-3,my-5.5],[mx+3,my-5.5],[mx+1,my-3],[mx-5,my-3]],'#aeb3bf');p.ell(mx-9,my-5.8,1.2,1.2,'#eef0f4');p.c.restore()}}

 /* ---- far right, on wide screens: the route map with planes moving along their routes ---- */
 if(wide&&bx+bw+40<W){const mx=bx+bw+8,my=14,mw=Math.min(56,W-mx-6),mh=34;box(p,mx-2,my-2,mw+4,mh+4,'#2b2735',{r:1});p.r(mx,my,mw,mh,'#163049');
  for(let i=0;i<mw;i+=6)p.alpha(.15,()=>p.r(mx+i,my,.4,mh,'#4a7aa9'));for(let j=0;j<mh;j+=6)p.alpha(.15,()=>p.r(mx,my+j,mw,.4,'#4a7aa9'));
  const land=[[.05,.1,.4,.3],[.2,.4,.22,.2],[.3,.6,.2,.38],[.6,.08,.36,.3],[.62,.45,.18,.4]];land.forEach(([a,b,c,d])=>box(p,mx+a*mw,my+b*mh,c*mw,d*mh,'#3e7a4f',{r:2}));
  const bog=[mx+.38*mw,my+.66*mh],dst=[[.42,.28],[.5,.14],[.22,.3],[.72,.2],[.78,.55]];
  dst.forEach(([a,b],i)=>{const ex=mx+a*mw,ey=my+b*mh,c=p.c;c.save();c.setLineDash([.8,.8]);c.strokeStyle='#f2b84b';c.lineWidth=.35;c.beginPath();c.moveTo(bog[0],bog[1]);const qx=(bog[0]+ex)/2-(ey-bog[1])*.15,qy=(bog[1]+ey)/2;c.quadraticCurveTo(qx,qy,ex,ey);c.stroke();c.restore();
   p.ell(ex,ey,.8,.8,'#ffffff');const k=((t*.12+i*.23)%1),u=1-k,px=u*u*bog[0]+2*u*k*qx+k*k*ex,py=u*u*bog[1]+2*u*k*qy+k*k*ey;p.r(px-.6,py-.6,1.3,1.3,'#ffffff');p.alpha(.5,()=>p.glow(px,py,2.5,'#ffffff',.6))});
  p.ell(bog[0],bog[1],1.3,1.3,'#f2b84b');p.text('BOG',bog[0]+1.6,bog[1]+.5,'#f3ead3',2.6);p.text('EXPORT ROUTES',mx+1.5,my+mh-4,'#f2b84b',2.6);
  /* a calendar below it, today circled */
  if(W-mx>30){const cx2=mx+4,cy2=my+mh+6;box(p,cx2,cy2,22,17,'#f3ead3',{r:.8});p.r(cx2,cy2,22,4,'#c8326a');p.r(cx2+5,cy2-1.4,1,2.6,'#3a3a3a');p.r(cx2+16,cy2-1.4,1,2.6,'#3a3a3a');
   for(let j=0;j<3;j++)for(let i=0;i<6;i++)p.r(cx2+2+i*3.3,cy2+6+j*3.4,1.6,1.4,'#9a907e');p.c.save();p.c.strokeStyle='#c0392b';p.c.lineWidth=.45;p.c.beginPath();p.c.ellipse(cx2+2.8+3*3.3,cy2+6.7+3.4,1.9,1.6,0,0,Math.PI*2);p.c.stroke();p.c.restore()}}

 /* ---- the credenza along the back wall: coffee maker with steam, papers, a plant ---- */
 {const ly=66;box(p,0,ly,W,2.6,'#8a6238',{r:.4});p.r(0,ly+2.6,W,.8,'#2e2018');p.alpha(.25,()=>p.r(0,ly+3.4,W,2,'#000'));
  if(!narrow){const kx=wx+ww*.3;box(p,kx-2,ly-14,13,14,'#2b2b33',{r:1.2});p.r(kx,ly-12,9,3,'#3a3a44');p.r(kx+6,ly-11.4,2,1,(Math.floor(t*1.5)%2)?'#ff3b3b':'#7a1f1f');box(p,kx+1.5,ly-6,6,6,'#f4f1ea',{r:.8});p.r(kx+7.5,ly-4.6,1.4,2.6,'#f4f1ea');p.r(kx+2,ly-5,5,1,'#5a3a22');
   for(let i=0;i<3;i++){const k=(t*.5+i/3)%1;p.alpha((1-k)*.45,()=>p.ell(kx+4.5+Math.sin(t*2+i*2)*1.2*k,ly-7-k*12,.9+k*1.3,.9+k*.9,'#f4f1ea'))}
   box(p,kx+15,ly-2,14,2,'#f4f1ea',{flat:1});box(p,kx+16,ly-3.4,13,1.4,'#fff6dc',{flat:1});box(p,kx+17,ly-4.6,12,1.2,'#efe9dc',{flat:1})}
  const pxl=narrow?W-10:bx+bw+(wide?6:4);if(pxl<W-4)plant(p,Math.min(pxl+6,W-8),ly+1,.9,'#b5643a');
  else plant(p,bx-6,ly+1,.75,'#3e7fb8')}
}

/* a cargo plane for the airport shots */
/* dir -1: nose to the left (as parked at the gates); dir 1: nose to the right */
export function drawPlane(p,x,y,s=1,dir=-1){if(dir>0){p.c.save();p.c.translate(2*x+51*s,0);p.c.scale(-1,1);drawPlane(p,x,y,s,-1);p.c.restore();return}p.r(x,y,46*s,7*s,'#f4f1ea');p.r(x+3*s,y-2*s,8*s,3*s,'#f4f1ea');p.poly([[x+40*s,y],[x+48*s,y-10*s],[x+51*s,y-10*s],[x+47*s,y]],'#e0577a');
 p.r(x,y+4*s,46*s,1*s,'#e0577a');p.poly([[x+16*s,y+5*s],[x+34*s,y+5*s],[x+26*s,y+10*s],[x+12*s,y+10*s]],'#c9ccd3');for(let i=4;i<38;i+=4)p.r(x+i*s,y+2*s,1*s,1*s,'#5a6a80');p.r(x+50*s,y-10*s,1*s,1*s,'#ff3b3b')}
