/* Escenarios de las cinemáticas (versión 3).
   Escala común con los personajes: 1 metro = 44 unidades (un adulto mide unas 76). Así una puerta mide 88,
   una mesa 33, un mesón 40, la ventana empieza a 40 del piso y el techo está a 118.
   Profundidad: cada cuarto se dibuja en perspectiva de un punto (piso, techo y paredes laterales que se
   abren hacia el espectador), con sombras de contacto, oclusión en las esquinas, luz de lámparas y
   ventanas, y una capa de primer plano. Lo que se ve por las ventanas y lo del primer plano se mueve con
   paralaje cuando la cámara se desplaza (o.cam).
   o = {W, H, fl (línea donde pisan los personajes), t (segundos), cam (desplazamiento de la cámara)} */
import {dk,lt,mix,hash} from './pen.js';
/* people, animals and machines of the shared library (also used by the chain offices) */
/* furniture and materials: every piece of the story sets comes from here */
import {compact,sh,tex,still,rrPath,box,soft,contact,drop,depth,panel,handle,knob,rivet,cable,beam,slab,turnedLeg,metalLeg,fabric,leather,desk,coffeeTable,diningTable,plate,cup,woodChair,officeChair,execChair,visitorChair,sofa,armchair,books,vase,trophy,boxFile,bookshelf,fileCabinet,credenza,bed,fridge,stove,counter,shade,floorLamp,tableLamp,pendant,rug,picture,curtain,rod,plant,tv,coatRack,opsConsole,boothCounter,schoolDesk} from './furniture.js';
import {worker,tug as apronTug,highLoader,cat,bird} from './actors.js';
import {drawCharacter} from './characters.js';

const sin=Math.sin;
export function drawSet(p,name,o){const f=SETS[name]||SETS.black;f(p,o)}
export function drawSetFront(p,name,o){const f=FRONT[name];if(f)f(p,o)}

/* ---------- scale and shared geometry ---------- */
const M=44;               /* one metre */
const BACK=8;             /* the back wall stands 8 units behind the characters */
const ROOM_H=118;         /* floor to ceiling */
const EYE=62;             /* eye height of the camera, above the characters' floor line */

/* ---------- small drawing helpers ---------- */
function shadowUnder(p,x,y,w,a=.28){sh(p,a,()=>{p.r(x-1,y,w+2,1.5,'#000');p.r(x+1,y+1.5,w-2,1,'#000')})}
function grad(p,x,y,w,h,a,b,horiz){p.grad(x,y,w,h,[[0,a],[1,b]],horiz)}
function clip(p,x,y,w,h,fn){const c=p.c;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();try{fn()}finally{c.restore()}}
function rain(p,x,y,w,h,t,col='#a9b8d8',n=30,len=4){for(let i=0;i<n;i++){const rx=x+((i*37.7+t*30)%w),ry=y+((i*53.3+t*150)%h);p.r(rx,ry,.5,len,col)}}
function frameArt(p,x,y,w,h,inner,col='#5a3a24'){box(p,x-1.5,y-1.5,w+3,h+3,col);p.r(x,y,w,h,inner);sh(p,.18,()=>p.r(x+w+1.5,y,1,h+2,'#000'))}
function clock(p,x,y,t,r=5){p.ell(x,y,r,r,'#2b2735');p.ell(x,y,r-1,r-1,'#f4f1ea');for(let k=0;k<12;k+=3){const a=k/12*Math.PI*2;p.px(x+Math.sin(a)*(r-2),y-Math.cos(a)*(r-2),'#555')}
 const a=t*.6,b=t*.05;for(let k=0;k<r-1.5;k+=.5)p.px(x+Math.sin(a)*k,y-Math.cos(a)*k,'#c62828');for(let k=0;k<r-2.5;k+=.5)p.px(x+Math.sin(b)*k,y-Math.cos(b)*k,'#1b1b1b')}
export const labelText=(p,s,x,y,col,size=5)=>p.text(s,x,y,col,size);

/* ---------- the room in one-point perspective ----------
   spec: wall, ceil, floor (two colours), floorKind ('tiles'|'boards'|'carpet'|'concrete'), half (half width of the back wall) */
function roomShell(p,W,H,fl,spec){const cx=W/2,half=spec.half||210,yB=fl-BACK,yT=yB-ROOM_H,V=[cx,fl-EYE],K=6;
 const xL=cx-half,xR=cx+half,ext=(x,y)=>[V[0]+(x-V[0])*K,V[1]+(y-V[1])*K];
 const sideCol=dk(spec.wall,.16),ceil=spec.ceil||lt(spec.wall,.08);
 /* ceiling */
 p.poly([[xL,yT],[xR,yT],ext(xR,yT),ext(xL,yT)],ceil);
 /* phones look up much higher: wooden beams in perspective give the tall ceiling depth instead of a blank */
 if(compact()){const by=k=>V[1]+(yT-V[1])*k,bx=(x,k)=>V[0]+(x-V[0])*k,bc=dk(ceil,.2);
  for(const k of [1.16,1.52,2.04,2.8]){const y=by(k),h=2.6*k;p.r(bx(xL,k),y-h,half*2*k,h,bc);p.r(bx(xL,k),y-.8,half*2*k,.8,lt(bc,.22));p.r(bx(xL,k),y,half*2*k,h*.7,'rgba(0,0,0,.16)')}}
 /* side walls (a bit darker: they get less light) */
 p.poly([[xL,yT],[xL,yB],ext(xL,yB),ext(xL,yT)],sideCol);p.poly([[xR,yT],[xR,yB],ext(xR,yB),ext(xR,yT)],sideCol);
 /* back wall with a subtle texture */
 grad(p,xL,yT,half*2,ROOM_H,lt(spec.wall,.04),dk(spec.wall,.06));
 if(spec.paper)for(let x=xL+6;x<xR;x+=12)for(let y=yT+8;y<yB-20;y+=12)p.px(x+((y/12)%2)*6,y,spec.paper);
 tex(p,'plaster',xL,yT,half*2,ROOM_H,.9);
 /* light falls from above: a brighter patch high on the wall and a heavier foot */
 soft(p,cx,yT+24,half*.9,ROOM_H*.55,.1,'255,240,215');
 if(spec.stripes)for(let x=xL;x<xR;x+=16)sh(p,.05,()=>p.r(x,yT,8,ROOM_H,'#ffffff'));
 /* floor */
 const fA=spec.floor[0],fB=spec.floor[1];p.poly([[xL,yB],[xR,yB],ext(xR,yB),ext(xL,yB)],fA);
 floorPattern(p,spec.floorKind,fA,fB,xL,xR,yB,V,K,H,cx);
 {const c=p.c;c.save();c.beginPath();c.moveTo(xL,yB);c.lineTo(xR,yB);c.lineTo(...ext(xR,yB));c.lineTo(...ext(xL,yB));c.closePath();c.clip();
  tex(p,spec.floorKind==='boards'?'wood':spec.floorKind==='carpet'?'cloth':'concrete',xL-300,yB,half*2+600,90,spec.floorKind==='carpet'?1:.7);
  grad(p,xL-300,yB,half*2+600,9,'rgba(0,0,0,.34)','rgba(0,0,0,0)');soft(p,cx,yB+26,half*.75,22,.12,'255,240,210');c.restore()}
 /* plaster texture and panel joints on the side walls, in perspective */
 for(const sx of [xL,xR]){for(const u of [.035,.11,.2]){const k=1+u;p.c.strokeStyle=dk(sideCol,.14);p.c.lineWidth=.7;p.c.beginPath();p.c.moveTo(V[0]+(sx-V[0])*k,V[1]+(yT-V[1])*k);p.c.lineTo(V[0]+(sx-V[0])*k,V[1]+(yB-V[1])*k);p.c.stroke()}}
 /* ceiling joints running towards the viewer */
 for(let x=xL+44;x<xR-20;x+=62)p.poly([[x,yT],[x+1,yT],ext(x+1,yT),ext(x,yT)],dk(ceil,.12));
 /* mouldings: skirting board, cornice and the room corners */
 const sk=spec.skirt||dk(spec.wall,.35);p.r(xL,yB-4,half*2,4,sk);p.r(xL,yB-4,half*2,.5,lt(sk,.2));
 p.r(xL,yB-3,half*2,.6,dk(sk,.2));p.r(xL,yB-.8,half*2,.8,dk(sk,.35));
 {const cn=spec.cornice||lt(spec.wall,.12);p.r(xL,yT,half*2,3,cn);p.r(xL,yT,half*2,.8,dk(cn,.18));p.r(xL,yT+2.2,half*2,.8,lt(cn,.2));p.r(xL,yT+3,half*2,1.4,dk(spec.wall,.16));grad(p,xL,yT+4.4,half*2,4,'rgba(0,0,0,.16)','rgba(0,0,0,0)')}
 p.poly([[xL,yB-4],[xL,yB],ext(xL,yB),[ext(xL,yB)[0],ext(xL,yB)[1]-4*K]],dk(sk,.1));
 p.poly([[xR,yB-4],[xR,yB],ext(xR,yB),[ext(xR,yB)[0],ext(xR,yB)[1]-4*K]],dk(sk,.1));
 /* ambient occlusion in the corners and under the ceiling */
 sh(p,.22,()=>{grad(p,xL,yB-14,half*2,14,'rgba(0,0,0,0)','#000')});
 sh(p,.25,()=>{grad(p,xL,yT,half*2,10,'#000','rgba(0,0,0,0)')});
 sh(p,.2,()=>{grad(p,xL,yT,10,ROOM_H,'#000','rgba(0,0,0,0)',true);grad(p,xR-10,yT,10,ROOM_H,'rgba(0,0,0,0)','#000',true)});
 p.vl(xL,yT,yB,dk(spec.wall,.3));p.vl(xR,yT,yB,dk(spec.wall,.3));
}
const shell=still(roomShell,'room',()=>[-3000,-3000,4000,3000]);
function room(p,o,spec){const {W,H,fl}=o,cx=W/2,half=spec.half||210,yB=fl-BACK,yT=yB-ROOM_H,V=[cx,fl-EYE];
 shell(p,W,H,fl,spec);
 if(compact()&&spec.lamps){const k=1.52,y=V[1]+(yT-V[1])*k;for(const d of [-1,1])pendant(p,cx+d*38*k,y,30,{col:spec.lamps,w:17})}
 return {cx,xL:cx-half,xR:cx+half,yB,yT,V}}
function floorPattern(p,kind,a,b,xL,xR,yB,V,K,H,cx){const c=p.c;c.save();c.beginPath();
 const P=(x,y)=>[V[0]+(x-V[0])*K,V[1]+(y-V[1])*K];c.moveTo(xL,yB);c.lineTo(xR,yB);c.lineTo(...P(xR,yB));c.lineTo(...P(xL,yB));c.closePath();c.clip();
 const depth_=[1,1.18,1.4,1.68,2.02,2.45,3,3.7,4.6,6];const yAt=d=>V[1]+(yB-V[1])*d;
 if(kind==='tiles'||kind==='concrete'||kind==='carpet'){
  /* rows of tiles that get bigger towards the viewer */
  for(let i=0;i<depth_.length-1;i++){const y0=yAt(depth_[i]),y1=yAt(depth_[i+1]);
   if(kind==='tiles')for(let x=xL-400;x<xR+400;x+=18){const k=(Math.floor((x-xL)/18)+i)%2;const x0=V[0]+(x-V[0])*depth_[i],x1=V[0]+(x+18-V[0])*depth_[i],x2=V[0]+(x+18-V[0])*depth_[i+1],x3=V[0]+(x-V[0])*depth_[i+1];
     const n=Math.abs(Math.floor((x+4000)/18)*31+i*7),col=mix(k?a:b,hash(n)>.5?'#ffffff':'#000000',Math.round(Math.abs(hash(n)-.5)*16)/100);
     p.poly([[x0,y0],[x1,y0],[x2,y1],[x3,y1]],col);p.r(x0+1,y0+.7,(x1-x0)*.7,.6,lt(col,.14))}
   p.r(xL-600,y0,(xR-xL)+1200,.6,dk(a,kind==='carpet'?.05:.22))}
  if(kind!=='carpet')for(let x=xL-400;x<=xR+400;x+=18){c.strokeStyle=dk(a,.25);c.lineWidth=.5;c.beginPath();c.moveTo(x,yB);c.lineTo(V[0]+(x-V[0])*6,V[1]+(yB-V[1])*6);c.stroke()}
  if(kind==='carpet')for(let i=0;i<260;i++){const x=xL-300+hash(i*3)*(xR-xL+600),d=1+hash(i*7)*4;p.px(V[0]+(x-V[0])*d,yAt(d),lt(a,.06))}}
 else if(kind==='boards'){for(let i=0;i<depth_.length-1;i++)for(let x=xL-400;x<xR+400;x+=9){const n=Math.round(x-xL)*7+i*3+9000,q=hash(n);if(q<.55)continue;const y0=yAt(depth_[i]),y1=yAt(depth_[i+1]);p.poly([[V[0]+(x-V[0])*depth_[i],y0],[V[0]+(x+9-V[0])*depth_[i],y0],[V[0]+(x+9-V[0])*depth_[i+1],y1],[V[0]+(x-V[0])*depth_[i+1],y1]],q>.78?mix(a,'#ffffff',.07):mix(a,'#000000',.1))}
  for(let x=xL-400;x<=xR+400;x+=9){c.strokeStyle=dk(a,.28);c.lineWidth=.5;c.beginPath();c.moveTo(x,yB);c.lineTo(V[0]+(x-V[0])*6,V[1]+(yB-V[1])*6);c.stroke()}
  for(let i=0;i<depth_.length;i++){const y=yAt(depth_[i]);for(let x=xL-400;x<xR+400;x+=9)if(hash(Math.round(x)*13+i*7)>.62)p.r(V[0]+(x-V[0])*depth_[i],y,9*depth_[i],.5,dk(a,.3))}
  for(let i=0;i<40;i++){const d=1+hash(i)*4,x=xL+hash(i*5)*(xR-xL);sh(p,.08,()=>p.r(V[0]+(x-V[0])*d,yAt(d),6*d,.5,'#fff'))}}
 c.restore()}
/* a window on the back wall, with what is outside drawn by view(), moving with parallax */
function windowOn(p,o,x,y,w,h,view,{frame='#e9e4d6',panes=2,curtain:curtain_=null,sill=true}={}){
 drop(p,x-3,y-3,w+6,h+6,.3);
 clip(p,x,y,w,h,()=>{p.c.save();p.c.translate((o.cam||0)*.35,0);view(x-20,y,w+40,h);p.c.restore();
  /* the thickness of the wall: the reveal throws its shadow inside, and catches light on the far side */
  grad(p,x,y,w,4.5,'rgba(0,0,0,.45)','rgba(0,0,0,0)');grad(p,x,y,3.5,h,'rgba(0,0,0,.4)','rgba(0,0,0,0)',true)});
 /* glass reflection: two slanted bands */
 sh(p,.1,()=>p.poly([[x+w*.15,y],[x+w*.32,y],[x+w*.12,y+h],[x-0,y+h]],'#ffffff'));sh(p,.07,()=>p.poly([[x+w*.62,y],[x+w*.68,y],[x+w*.5,y+h],[x+w*.44,y+h]],'#ffffff'));
 /* the frame, with a lit and a shaded edge, mullions and a handle */
 const bar=(a,b,cw,ch)=>{p.r(a,b,cw,ch,frame);if(cw>ch){p.r(a,b,cw,.6,lt(frame,.3));p.r(a,b+ch-.6,cw,.6,dk(frame,.35))}else{p.r(a,b,.6,ch,lt(frame,.3));p.r(a+cw-.6,b,.6,ch,dk(frame,.35))}};
 for(let i=1;i<panes;i++)bar(x+w*i/panes-1,y,2,h);bar(x,y+h*.42,w,1.6);
 bar(x-3,y-3,w+6,3);bar(x-3,y+h,w+6,3);bar(x-3,y,3,h);bar(x+w,y,3,h);
 if(panes>1){const hx=x+w/panes;knob(p,hx-2.4,y+h*.56,1.4,5)}
 if(sill){const c=frame;p.poly([[x-6,y+h+3],[x+w+6,y+h+3],[x+w+9,y+h+5.5],[x-9,y+h+5.5]],lt(c,.15));box(p,x-9,y+h+5.5,w+18,2.6,dk(c,.08),{flat:1});drop(p,x-9,y+h+8,w+18,1.5,.3)}
 if(curtain_){curtain(p,x-13,1,y-6,y+h+12,13,curtain_);curtain(p,x+w+13,-1,y-6,y+h+12,13,curtain_);rod(p,x-17,x+w+17,y-9)}}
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
 /* a tug with dollies of pallets, driving forward to the right */
 {const th=h*.17,k=((t*7)%(w+110))-50,gy=y+h*.985;apronTug(p,x+k,gy,th,{t,dist:k,carts:3})}
 /* a high loader waiting by the next stand, and two of the ground crew: one checks the load, one walks the line */
 highLoader(p,x+w*(o.pf!=null&&o.pf<.7?.86:.16),y+h*.86,h*.2,{t,up:.35});
 {const gy=y+h*.93,span=w*.3,u=(t*5)%(span*2),q=u<span?u:span*2-u;worker(p,x+w*.2+q,gy,h*.17,{t,act:'walk',dist:u,f:u<span?1:-1,seed:3,outfit:'warehouse',vest:'#ffb02e',helmet:'#f2f2f2'})}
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
 /* skin panels, rivet line, cargo door and static wicks */
 sh(p,.35,()=>{for(let i=16;i<96;i+=9)p.r(x+S(i),top+S(1),S(.35),bot-top-S(2),'#8a92a4');p.r(x+S(8),top+S(9.6),L-S(20),S(.35),'#8a92a4')});
 sh(p,.6,()=>{for(let i=12;i<98;i+=3)p.r(x+S(i),top+S(4.6),S(.5),S(.5),'#7a8296')});
 p.r(x+S(78),top+S(2.4),S(12),S(.5),'#7a8296');p.r(x+S(78),top+S(2.4),S(.5),S(8),'#7a8296');p.r(x+S(90),top+S(2.4),S(.5),S(8),'#7a8296');p.r(x+S(78),top+S(10.4),S(12.5),S(.5),'#7a8296');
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
 worker(p,x-S(19),gy,S(14),{t,act:'signal',f:1,seed:7,outfit:'warehouse',vest:'#ff7a1a',helmet:'#f2c84b'});p.glow(x-S(19),gy-S(12),S(6),'#ff8a3b',.45)}
function cargoPlane(p,px,py,s){p.r(px,py-10*s,76*s,9*s,'#f4f1ea');p.r(px+3*s,py-13*s,14*s,4*s,'#f4f1ea');p.poly([[px+68*s,py-10*s],[px+80*s,py-25*s],[px+84*s,py-25*s],[px+78*s,py-10*s]],'#e0577a');
 p.r(px-6*s,py-8*s,8*s,6*s,'#f4f1ea');p.r(px,py-6*s,76*s,1*s,'#e0577a');for(let i=6;i<62;i+=4)p.r(px+i*s,py-8.5*s,1*s,1*s,'#5a6a80');
 p.poly([[px+26*s,py-5*s],[px+54*s,py-5*s],[px+42*s,py+1*s],[px+20*s,py+1*s]],'#c9ccd3');p.r(px+12*s,py-1*s,3*s,3*s,'#1b1b1b');p.r(px+52*s,py-1*s,3*s,3*s,'#1b1b1b')}
function tug(p,x,y){p.r(x,y-4,8,4,'#f2b84b');p.r(x+5,y-7,3,3,'#3a3a3a');p.r(x+1,y-1,2,2,'#1b1b1b');p.r(x+5,y-1,2,2,'#1b1b1b');for(let i=1;i<3;i++){p.r(x-i*11,y-5,9,4,'#c9ccd3');p.r(x-i*11+1,y-1,2,1.5,'#1b1b1b');p.r(x-i*11+6,y-1,2,1.5,'#1b1b1b');p.r(x-i*11+9,y-2,2,.5,'#3a3a3a')}}
function screenVignette(){}

/* ================= THE FAMILY APARTMENT IN BOGOTÁ, AT NIGHT ================= */
function home(p,o){const {t}=o,m=compact(),R=room(p,o,{wall:'#d8bd94',paper:m?null:'#c9a67a',floor:['#a65d3c','#93502f'],floorKind:'tiles',skirt:'#7a5236',cornice:'#efe0c4',half:220});
 const {cx,yB,yT,V}=R,F=yB;
 /* a panelled wainscot behind the living room */
 {const x0=cx-28,w=248,y0=F-34,pw=m?40:24;grad(p,x0,y0,w,30,'#b98a5e','#9c6f48');for(let x=x0+4;x<x0+w-pw+2;x+=pw)panel(p,x,y0+5,pw-4,21,'#ad7e54',2);slab(p,x0-2,y0-2.5,w+4,'#c99a6a',{t:3,top:2.4});grad(p,x0,y0+1,w,3,'rgba(0,0,0,.3)','rgba(0,0,0,0)')}
 /* kitchen corner: tiled backsplash, upper cabinets, counter with gas stove, fridge */
 for(let x=cx-200,i=0;x<cx-96;x+=8,i++)for(let y=F-74,j=0;y<F-42;y+=8,j++){const c=hash(i*9+j*5)>.8?'#cfe0ea':(i+j)%2?'#e9edf2':'#e0e6ee';p.r(x,y,8,8,'#b9c2cc');p.r(x+.5,y+.5,7,7,c);p.r(x+.5,y+.5,7,.7,'#ffffff');p.r(x+1,y+1,.7,3,'#ffffff')}
 drop(p,cx-200,F-106,104,33,.34);depth(p,V,cx-200,F-106,104,32,'#b98a55',.08);box(p,cx-200,F-106,104,32,'#b98a55');
 {const n=m?2:4,w=102/n;for(let i=0;i<n;i++){const x=cx-199+i*w;panel(p,x,F-104,w-1,28,'#d9a96e',3);if(!m&&i===1){box(p,x+4,F-100,w-9,20,'#2a3a48',{r:1});for(const [dx,c] of [[5,'#f4f1ea'],[10,'#e0577a'],[15,'#f4f1ea']]){p.r(x+dx,F-88,3.6,6,c);p.r(x+dx,F-88,1,6,'#ffffff')}p.r(x+4,F-82,w-9,1,'#d9a96e');sh(p,.25,()=>p.poly([[x+5,F-99],[x+11,F-99],[x+5,F-86]],'#fff'))}handle(p,x+w/2,F-79,8,'#d8dce6')}}
 slab(p,cx-202,F-108,108,'#e2bd88',{t:3,top:2.6});
 if(!m){[[cx-190,9,7,'#b5643a'],[cx-176,7,5,'#c8794a'],[cx-118,13,6,'#a8844e']].forEach(([x,w,h,c])=>{box(p,x,F-108-h,w,h,c,{r:2});p.r(x+1,F-108-h+1.5,w-2,.6,dk(c,.3))});
  p.r(cx-126,F-72,28,1,'#8a8e99');p.r(cx-126,F-72,28,.4,'#e8ecf2');[cx-121,cx-112,cx-104].forEach((x,i)=>{p.r(x,F-71,.6,4,'#5a5f6a');if(i===0){p.ell(x,F-63,4,4,'#3a3a42');p.ell(x-1,F-64,2,2,'#6a6a74')}else if(i===1){p.r(x-.3,F-67,1.2,8,'#9aa0aa');p.ell(x+.3,F-58,2,1.6,'#b9c0ca')}else{fabric(p,x-3,F-68,7,11,'#e0577a',1);p.r(x-2,F-64,5,1,'#f7c8d4')}})}
 counter(p,cx-200,F,104,{V,col:'#c99a64'});
 /* the sink with its tap and a drop that falls */
 p.ell(cx-182,F-44,11,1.8,'#8a909c');p.ell(cx-182,F-44,9,1.2,'#5a606c');p.r(cx-186,F-56,1.6,12,'#c9ccd3');p.r(cx-186,F-56,8,1.6,'#e8ecf2');p.r(cx-179,F-55,1.4,3,'#9aa0aa');
 {const k=(t*.9)%1;sh(p,.8,()=>p.r(cx-178.6,F-52+k*k*7,.6,1.2+k,'#bfe3f5'))}
 /* the stove, the pot of sancocho and its steam */
 stove(p,cx-156,F,30,{V,t});
 for(let i=0;i<9;i++){const h=2+1.1*sin(t*9+i*1.9);p.r(cx-151+i*1.2,F-44-h*.5,.8,h*.6,i%2?'#6aa8ff':'#a8d0ff')}p.glow(cx-146,F-44,10,'#5a8aff',.5);
 box(p,cx-154,F-57,15,13,'#8a8e99',{r:3});tex(p,'brushed',cx-153,F-56,13,11,1);p.r(cx-152,F-55,2,9,'#dfe3ea');slab(p,cx-155,F-58,17,'#aeb4c0',{t:1.6,top:1.6});p.r(cx-148,F-62,4,2,'#2a2a30');p.r(cx-157,F-54,3,2,'#2a2a30');p.r(cx-139,F-54,3,2,'#2a2a30');
 {const c=p.c;for(let i=0;i<5;i++){const k=(t*.3+i*.2)%1;c.globalAlpha=sin(k*Math.PI)*.36;p.ell(cx-147+sin(t*1.3+i*1.7+k*4)*2.5,F-63-k*18,1.4+k*3,1.6+k*2.4,'#ffffff')}c.globalAlpha=1}
 /* on the counter */
 if(!m){[['#d8a858',-123,8],['#c62828',-117,10],['#6a8a4a',-111,9]].forEach(([c,dx,h])=>{box(p,cx+dx,F-44-h,5,h,c,{r:1.2});p.r(cx+dx+.8,F-44-h-1.4,3.4,1.6,'#8a6a4a');p.r(cx+dx+1,F-44-h+1.5,.8,h-3,'rgba(255,255,255,.55)')});box(p,cx-104,F-58,7,14,'#c99a64',{r:2});p.r(cx-101.5,F-56,2,2,'#7a5236')}
 /* fridge with magnets and a child's drawing */
 const fx=cx-233;fridge(p,fx,F,31,78,{V});
 drop(p,fx+4,F-70,13,11,.2);box(p,fx+4,F-70,13,11,'#fff6c8',{flat:1});p.r(fx+6,F-67,3,3,'#e0577a');p.r(fx+11,F-66,2,4,'#3e7fb8');p.r(fx+7,F-62,4,1,'#3d8b4f');if(!m)[[3,F-40,'#c62828'],[14,F-34,'#f2b84b'],[7,F-28,'#3e7fb8']].forEach(([dx,y,c])=>{p.r(fx+dx+.6,y+.8,3,3,'rgba(0,0,0,.3)');p.r(fx+dx,y,3,3,c);p.r(fx+dx,y,1,1,lt(c,.5))});
 /* window with curtains, looking at the rain and Monserrate */
 windowOn(p,o,cx-88,F-96,56,50,(x,y,w,h)=>bogotaNight(p,o,x,y,w,h),{frame:'#efe6d4',curtain:'#a33a3a'});
 plant(p,cx-44,F-41,.45,'#c8673c',t);p.ell(cx-46,F-50,1.4,1.4,'#e0577a');p.ell(cx-42,F-51,1.4,1.4,'#e0577a');
 if(m){/* phones: one big family picture instead of the small things */
  picture(p,cx-8,F-100,46,30,{col:'#c9a24a',art:'land'});for(let i=0;i<4;i++){const x=cx-1+i*9;p.ell(x+3,F-84,3,3,'#f4d6b0');p.ell(x+3,F-86,3.2,1.8,['#4a2c1d','#3a2418','#d8d4cf','#2a1a10'][i]);box(p,x,F-81,6,8,['#3e9b57','#f06ca0','#7b5ea7','#f1ede4'][i],{r:2})}
  drop(p,cx+66,F-98,16,16,.3);clock(p,cx+74,F-90,t,9)}
 else{
  const sx=cx-16;drop(p,sx,F-78,58,3,.35);depth(p,V,sx,F-78,58,2.5,'#6b4a30',.07);slab(p,sx,F-78,58,'#7a5636',{t:2.6,top:2.4});[sx+3,sx+53].forEach(x=>p.poly([[x,F-75.5],[x+2,F-75.5],[x+2,F-69],[x,F-72]],'#4a3020'));
  drop(p,sx+3,F-89,14,10,.25);box(p,sx+3,F-89,14,10,'#5a3a28',{r:2.6});p.r(sx+4,F-88,7,7,'#2b2735');for(let k=0;k<6;k+=1.4)p.r(sx+4.5,F-87.4+k,6,.5,'#6a6478');p.ell(sx+14,F-84,2,2,'#c9a24a');p.r(sx+15,F-95,.5,6,'#9aa0aa');
  plant(p,sx+27,F-79,.7,'#b5643a',t);[[sx+37,'#3e7fb8'],[sx+47,'#e0577a']].forEach(([x,c])=>{frameArt(p,x,F-89,7,9,c,'#c9a24a');p.r(x+2,F-87,3,3,'#f4d6b0');p.r(x+1.8,F-87.6,3.4,1.2,'#4a2c1d');p.r(x+1.5,F-84,4,4,dk(c,.2))});
  drop(p,cx+58.5,F-97.5,29,21,.35);frameArt(p,cx+60,F-96,26,18,'#7fa8c8','#c9a24a');p.r(cx+60,F-83,26,5,'#6a9a5a');for(let i=0;i<4;i++){p.r(cx+62+i*6,F-89,3,3,'#f4d6b0');p.r(cx+61.8+i*6,F-90,3.4,1.4,['#4a2c1d','#3a2418','#d8d4cf','#2a1a10'][i]);p.r(cx+61.5+i*6,F-86,4,8,['#3e9b57','#f06ca0','#7b5ea7','#f1ede4'][i])}
  drop(p,cx+122,F-92,16,20,.3);box(p,cx+122,F-92,16,20,'#f4f1ea',{flat:1});p.r(cx+122,F-92,16,5,'#c62828');for(let j=0;j<4;j++)for(let i=0;i<5;i++)p.r(cx+123.5+i*3,F-85+j*3,1.8,1.6,(i===2&&j===1)?'#c62828':'#b9b1a2');p.r(cx+129.5,F-94,1,3,'#3a3a3a');
  drop(p,cx+103,F-97,10,10,.3);clock(p,cx+108,F-92,t,6)}
 /* living room: the television on its cabinet, grandma's armchair, a floor lamp, the front door */
 const tvx=cx+64;credenza(p,tvx-22,F,44,22,{V,doors:2,col:'#6b4a30'});
 tv(p,tvx,F-25,32,23,(x,y,w,h)=>{const cols=['#7fb8e8','#e8a0c0','#f2d27a'],k=t/3.2,i=Math.floor(k)%3,f=Math.min(1,(k%1)*4),col=mix(cols[(i+2)%3],cols[i],Math.round(f*12)/12);grad(p,x,y,w,h,lt(col,.35),col);p.poly([[x,y+h*.75],[x+w*.3,y+h*.45],[x+w*.55,y+h*.66],[x+w,y+h*.4],[x+w,y+h],[x,y+h]],dk(col,.3));const nx=x+w*.3+sin(t*.6)*2;p.ell(nx,y+h*.42,2.6,2.8,dk(col,.55));box(p,nx-4.6,y+h*.56,9.6,h*.44,dk(col,.55),{r:3});for(let q=y;q<y+h;q+=2)sh(p,.1,()=>p.r(x,q,w,.6,'#000'));p.glow(tvx,y+h/2,30,col,.18)});
 cable(p,tvx+16,F-30,tvx+22,F-4,6);
 armchair(p,cx+108,F,{col:'#4f6a4a',s:1.05});
 fabric(p,cx+101,F-39,14,11,'#f2d6a0',4);p.ell(cx+108,F-33.6,1.6,1.6,'#c62828');
 floorLamp(p,cx+136,F,{h:80});
 /* the front door: casing, four raised panels, lock and the mat */
 const dxr=cx+152;box(p,dxr-3,F-91,46,91,'#e2c69c',{flat:1});p.r(dxr,F-88,40,88,'#3a2012');box(p,dxr+1,F-87,38,87,'#7a4a2e',{r:.6});[[4,83,15,36],[21,83,15,36],[4,42,15,37],[21,42,15,37]].forEach(([x,y,w,h])=>panel(p,dxr+x,F-y,w,h,'#8a5634',2.6));
 p.ell(dxr+33,F-44,2.2,2.2,'#8a6a2a');p.ell(dxr+32.6,F-44.4,1.4,1.4,'#f2d27a');p.r(dxr+31,F-52,4,3,'#d8b45a');p.r(dxr+18,F-66,4,3,'#d8b45a');[6,34].forEach(y=>p.r(dxr+1.5,F-87+y,1.6,7,'#c9a24a'));
 p.r(dxr-9,F-70,7,1.8,'#4a3020');box(p,dxr-10,F-69,5,28,'#1f4fa3',{r:2.4});p.r(dxr-8,F-68,.6,26,'#5a8ae0');p.r(dxr-7.8,F-41,1,7,'#8a8e99');
 p.poly([[dxr+2,F+1],[dxr+38,F+1],[dxr+44,F+7],[dxr-3,F+7]],'#6a4a32');for(let k=0;k<36;k+=4)p.r(dxr+2+k,F+3,2,2.5,'#8a6a48');
 coatRack(p,cx+206,F,{coat:'#3a4a6a'});
 if(!m){plant(p,dxr-18,F,1.1,'#b5643a',t);[[cx+40,F-12],[dxr-8,F-24]].forEach(([x,y])=>{box(p,x,y,5,7,'#efe9dc',{r:.8});p.r(x+1.4,y+2,.8,1.8,'#5a554a');p.r(x+3,y+2,.8,1.8,'#5a554a')})}
 /* the hanging lamp over the table, with its pool of light */
 pendant(p,cx+8,yT+3,26,{w:20});beam(p,[[cx,yT+39],[cx+16,yT+39],[cx+52,F+12],[cx-36,F+12]],yT+39,F+12,'#ffd890',.2);p.glow(cx+8,yT+36,80,'#ffd890',.32);
 beam(p,[[cx-88,F],[cx-32,F],[cx-10,F+26],[cx-86,F+26]],F,F+26,'#8fb4ff',.1);
 rug(p,cx+5,F+5,m?150:136,17)}
function homeFront(p,o){const {t}=o,cx=o.W/2,F=o.fl,m=compact(),ty=F-33;
 /* the dining table with its cloth (in front of seated characters), coffee, arepas and the bills */
 diningTable(p,cx+8,F,112,{col:'#6b4a30',cloth:'#f3ead8',stripe:'#d8566f'});
 plate(p,cx-22,ty-1,9);[[cx-25.4,ty-2.8],[cx-19.4,ty-3],[cx-22.4,ty-4.8]].forEach(([x,y])=>{p.ell(x,y,3.6,1.4,'#c8944a');p.ell(x-.3,y-.5,2.9,.9,'#f0c878');p.r(x-1,y-.6,1,.6,'#a86a2a');p.r(x+1,y,.8,.5,'#a86a2a')});
 soft(p,cx+34,ty-.5,8,1.6,.3);box(p,cx+30,ty-12,8,11.4,'#c9ccd3',{r:2.6});tex(p,'brushed',cx+31,ty-11,6,9,1);p.r(cx+31.4,ty-11,1.2,9,'#ffffff');slab(p,cx+29,ty-13.4,10,'#9aa0aa',{t:1.6,top:1});p.r(cx+33,ty-16,2,2,'#2a2a30');p.r(cx+38,ty-10,3,1.2,'#5a5f6a');p.r(cx+40,ty-10,1.2,5,'#5a5f6a');p.r(cx+38,ty-6,2.6,1,'#5a5f6a');p.poly([[cx+30,ty-9],[cx+26.6,ty-12],[cx+30,ty-6]],'#b9c0ca');
 cup(p,cx+19,ty-.4,t);
 [[cx-4,-1.4,'#fff6c8'],[cx+2,-2.2,'#f4f1ea'],[cx+6,-2.8,'#efe9dc']].forEach(([x,dy,c],i)=>{p.poly([[x,ty+dy],[x+9,ty+dy-.4],[x+10,ty+dy+1.6],[x+.6,ty+dy+1.8]],c);p.r(x+1.6,ty+dy+.2,5.4,.5,'#9aa0aa');p.r(x+1.8,ty+dy+1,3.4,.5,i?'#9aa0aa':'#c62828')});
 if(!m){p.r(cx-10,ty-1.2,7,.9,'#f2b84b');p.r(cx-3,ty-1.2,1.2,.9,'#3a2a1a');[[cx+46,-1],[cx+49,-1],[cx+47.5,-2],[cx+54,-1.2]].forEach(([x,dy])=>{p.ell(x,ty+dy,1.6,.7,'#c9a24a');p.r(x-.8,ty+dy-.6,1,.4,'#fff1b0')})}
 /* a chair at each end */
 woodChair(p,cx-61,F+1,{cushion:'#a33a3a'});woodChair(p,cx+74,F+1,{cushion:'#a33a3a'});
 /* foreground: a big plant and the end of the sofa, close to the camera (parallax) */
 p.c.save();p.c.translate(-(o.cam||0)*.3,0);
 plant(p,cx-196,F+46,2.4,'#7a3e22',t);
 sofa(p,cx+216,F+46,100,{col:'#6a2f3c',seats:2,pillow:'#c9863a'});
 p.c.restore()}

/* ================= JUAN'S OFFICE AT EL DORADO CARGO, AT DUSK ================= */
/* the outline of the continents, as fractions of the map */
const LAND=[[[.06,.2],[.16,.1],[.3,.14],[.34,.26],[.27,.34],[.25,.46],[.18,.44],[.14,.34],[.07,.3]],[[.25,.5],[.34,.52],[.38,.62],[.32,.78],[.28,.92],[.26,.72],[.23,.6]],[[.44,.18],[.56,.12],[.6,.24],[.5,.32],[.45,.28]],[[.46,.38],[.58,.36],[.63,.48],[.55,.72],[.5,.62],[.45,.48]],[[.6,.14],[.8,.1],[.95,.18],[.9,.34],[.8,.36],[.76,.52],[.7,.42],[.6,.34]],[[.8,.66],[.92,.62],[.95,.76],[.83,.8]]];
function worldMap(p,x,y,w,h){grad(p,x,y,w,h,'#aad4e2','#84b4cc');for(let i=w/6;i<w;i+=w/6)p.r(x+i,y,.4,h,'#c8e4ee');for(let j=h/4;j<h;j+=h/4)p.r(x,y+j,w,.4,'#c8e4ee');
 LAND.forEach((pts,i)=>{p.poly(pts.map(([a,b])=>[x+a*w+.8,y+b*h+.9]),'rgba(20,50,70,.35)');p.poly(pts.map(([a,b])=>[x+a*w,y+b*h]),['#8ab472','#7ea86a','#a8b878','#c8a868','#8ab472','#b89858'][i]);p.r(x+pts[0][0]*w,y+pts[0][1]*h,w*.07,.6,'#cfe0a8')})}
function office(p,o){const {t}=o,m=compact(),R=room(p,o,{lamps:'#c9a24a',wall:'#4a5266',floor:['#3a4054','#343a4c'],floorKind:'carpet',skirt:'#2a2f3c',cornice:'#596276',ceil:'#3a4152',half:230});
 const {cx,yB,yT,V}=R,F=yB;
 /* a wall of wooden slats behind the desk */
 {const x0=cx+2,w=104,y0=yT+4,h=ROOM_H-8,st=m?11:6;p.r(x0,y0,w,h,'#2e2620');for(let x=x0+1;x<x0+w-st+1;x+=st){grad(p,x,y0,st-1.6,h,'#7a5c42','#5a422e');p.r(x,y0,.7,h,'#9a7a58');p.r(x+st-2.3,y0,.7,h,'#3a2a1e')}tex(p,'wood',x0,y0,w,h,.8)}
 if(!m)for(let i=0;i<2;i++){const x=cx+174+i*26;drop(p,x,yT+16,22,44,.3);fabric(p,x,yT+16,22,44,'#5a6480',2)}
 /* ceiling light panels, their housings and their light */
 for(let x=cx-180;x<=cx+180;x+=90){p.poly([[x-17,yT+3],[x+17,yT+3],[x+14,yT+7],[x-14,yT+7]],'#2a3040');box(p,x-14,yT+5,28,2.4,'#fffaf0',{flat:1});beam(p,[[x-14,yT+7],[x+14,yT+7],[x+34,yT+52],[x-34,yT+52]],yT+7,yT+52,'#fff0d0',.09);p.glow(x,yT+8,30,'#fff6d8',.22)}
 /* floor to ceiling windows onto the apron */
 windowOn(p,o,cx-222,yT+6,214,ROOM_H-10,(x,y,w,h)=>apronStand(p,{t:o.t,ps:.78,pf:.5},x,y,w,h),{frame:'#232836',panes:m?3:4,sill:false});
 p.r(cx-225,F-5,220,2,'#596276');
 for(let i=0;i<4;i++){const x=cx-222+i*53.5;beam(p,[[x+3,F],[x+50,F],[x+84,F+44],[x+30,F+44]],F,F+44,'#ffb86a',.14)}
 /* world map with the flower routes */
 const mx=cx+18,my=F-104;drop(p,mx-2,my-2,74,40,.4);box(p,mx-2.6,my-2.6,75.2,41.2,'#3a2a1e',{r:1.2});worldMap(p,mx,my,70,36);
 p.r(mx+19.5,my+20.5,2,2,'#c62828');[[mx+13,my+9],[mx+38,my+8],[mx+59,my+14]].forEach(([x2,y2],k)=>{for(let i=0;i<=16;i++){const q=i/16;p.px(mx+20+(x2-mx-20)*q,my+22+(y2-my-22)*q-Math.sin(q*Math.PI)*6,'#c8326a')}p.ell(x2,y2,1.2,1.2,'#c62828');const q=(t*.12+k*.33)%1;p.r(mx+20+(x2-mx-20)*q-1,my+22+(y2-my-22)*q-Math.sin(q*Math.PI)*6-.5,2.4,1.2,'#ffffff')});
 sh(p,.14,()=>p.poly([[mx+6,my],[mx+20,my],[mx+4,my+36],[mx,my+36],[mx,my+16]],'#fff'));
 if(!m)[[cx+32,'BOG',0],[cx+66,'MIA',1.1]].forEach(([x,l,d])=>{drop(p,x-5,F-61,10,10,.3);clock(p,x,F-56,t+d*40,5);p.text(l,x,F-49.5,'#d8dce6',3,undefined,'center')});
 /* the waiting corner by the window: a leather sofa, a low table with magazines and coffee */
 rug(p,cx-138,F+2,116,20,{col:'#4a3a58',edge:'#2e2440',motif:'#c9a24a'});
 sofa(p,cx-142,F,m?92:100,{col:'#5a3022',mat:'leather',seats:m?2:3,pillow:'#c9a24a'});
 coffeeTable(p,cx-128,F+13,m?44:52,'#5a3a26');
 box(p,cx-142,F-4.6,14,2.6,'#e9e4d6',{flat:1});p.r(cx-141,F-4.2,12,.8,'#c8326a');cup(p,cx-112,F-2,t);
 /* the bookcase with files, a trophy and roses */
 bookshelf(p,cx+110,F,62,96,{V,col:'#5e4432',seed:2});
 /* flag of Colombia and a plant */
 const gx=cx+190;contact(p,gx,F,10);p.r(gx,F-96,1.4,96,'#9aa0aa');p.r(gx,F-96,.5,96,'#e8ecf2');p.ell(gx+.7,F-97,1.8,1.8,'#e8c46a');box(p,gx-4,F-2.6,9,2.6,'#5a4a3a',{r:1});
 for(let i=0;i<20;i++){const wv=sin(t*2.2-i*.5)*1.3*(i/20),x=gx+1.4+i;p.r(x,F-94+wv,1.1,6,'#f7d117');p.r(x,F-88+wv,1.1,3,'#1f4fa3');p.r(x,F-85+wv,1.1,3,'#ce1126');sh(p,.18*Math.max(0,sin(i*.8-t*2.2)),()=>p.r(x,F-94+wv,1.1,12,'#000'))}
 plant(p,gx+16,F,1.4,'#b5643a',t);
 if(!m){coatRack(p,cx+232,F,{coat:'#2c3e6b'})}
 /* Juan's desk: the manager's chair behind, two screens, phone, nameplate, papers, stamp and coffee */
 const dx=cx-40,dy=F-33;
 execChair(p,cx+56,F-2,{col:'#3e2620',s:1.08});
 desk(p,dx,F,140,{V,col:'#6a432c'});
 [[dx+18],[dx+48]].forEach(([x],k)=>{soft(p,x+13,dy-3,13,1.8,.45);box(p,x+7,dy-3.6,12,1.8,'#4a4a54',{r:.6});p.r(x+11.4,dy-8,3.4,5,'#2e2e38');box(p,x-.5,dy-27,27,20,'#1b1b1f',{r:1.4});grad(p,x+1,dy-25.6,24,16.6,'#163f49','#081c20');
  if(k===0){for(let j=0;j<5;j++){p.r(x+3,dy-23+j*2.8,2,.8,'#6a8a90');p.r(x+6,dy-23+j*2.8,7+11*(.5+.5*sin(t*.45+j*2.3)),.8,j%2?'#38d0b0':'#f2b84b')}}else{for(let i=0;i<7;i++){const v=3+8*(.5+.5*sin(t*.6+i*1.4));p.r(x+3+i*3.2,dy-12-v,2,v,i%3?'#38d0b0':'#f2b84b')}p.r(x+3,dy-12,22,.5,'#9ac8c8')}
  sh(p,.14,()=>p.poly([[x+1,dy-25.6],[x+10,dy-25.6],[x+1,dy-12]],'#fff'));p.r(x+22,dy-8.4,1.2,.6,'#6dff9a');p.glow(x+13,dy-17,22,'#38d0b0',.12)});
 cable(p,dx+31,dy,dx+40,F-10,8);
 box(p,dx+26,dy-3.4,24,2.2,'#3a3a46',{r:.6});for(let i=28;i<48;i+=2.4)p.r(dx+i,dy-3,1.4,.6,'#9a9aaa');
 box(p,dx+82,dy-6,13,4.4,'#2b2735',{r:.8});for(let i=0;i<6;i++)p.r(dx+86+(i%3)*2.2,dy-5.2+(i>2)*1.6,1.2,.9,'#c9ccd3');box(p,dx+82,dy-9,13,2.8,'#1b1b1b',{r:1.3});cable(p,dx+82,dy-8,dx+80,dy-2,3);
 soft(p,dx+113,dy-2,18,1.6,.45);box(p,dx+98,dy-9,30,7.6,'#c9a24a',{r:1});p.r(dx+99,dy-8,28,5.6,'#2b2735');p.text('JUAN',dx+113,dy-7.8,'#f2c84b',5,undefined,'center');
 box(p,dx+2,dy-4.6,14,3,'#f4f1ea',{flat:1});for(let k=0;k<3;k++)p.r(dx+2,dy-4+k,14,.4,'#b9b1a2');box(p,dx+4,dy-7,13,2.4,'#8a2c2c',{flat:1});p.r(dx+5,dy-6.6,11,.6,'#efe9dc');
 box(p,dx+119,dy-4.4,7,3,'#5a3a28',{r:1});p.r(dx+121,dy-8.4,3,4,'#8a5a32');p.ell(dx+122.5,dy-8.8,2,1.4,'#a86a3a');
 cup(p,dx+134,dy-1.6,t)}
function officeFront(p,o){const cx=o.W/2,F=o.fl,t=o.t;p.c.save();p.c.translate(-(o.cam||0)*.3,0);
 /* a tall plant and the edge of a glass partition, near the camera */
 plant(p,cx-214,F+50,2.6,'#3a3f4a',t);sh(p,.18,()=>p.r(cx+236,F-160,6,260,'#bfe3f5'));sh(p,.4,()=>p.r(cx+242,F-160,1,260,'#ffffff'));[F-118,F-30].forEach(y=>{box(p,cx+234,y,10,7,'#8a909c',{r:1.5});rivet(p,cx+236,y+3);rivet(p,cx+241,y+3)});p.c.restore()}

/* ================= THE BOOTH (ACCEPTANCE COUNTER) ================= */
function booth(p,o){const {t}=o,m=compact(),R=room(p,o,{lamps:'#8fb0a0',wall:'#4b4656',floor:['#5a4331','#4e3a2b'],floorKind:'boards',skirt:'#2b2735',cornice:'#5a5466',ceil:'#3e3a48',half:220});
 const {cx,yB,yT,V}=R,F=yB;
 /* riveted steel panels, a cable tray and a pipe along the top */
 for(let x=cx-218;x<cx+220;x+=44){p.r(x,yT+5,.8,ROOM_H-10,'rgba(0,0,0,.28)');p.r(x+.8,yT+5,.6,ROOM_H-10,'rgba(255,255,255,.09)');for(let y=yT+10;!m&&y<F-6;y+=20){rivet(p,x+2.4,y,'#6a6478');rivet(p,x-3.4,y,'#6a6478')}}
 {p.r(cx-220,yT+6,440,3.2,'#6a7080');p.r(cx-220,yT+6,440,.9,'#aab0be');p.r(cx-220,yT+9.2,440,1,'rgba(0,0,0,.35)');for(let x=cx-200;x<cx+220;x+=38){p.r(x,yT+4,2,6.6,'#3a3e4a');rivet(p,x,yT+5)}cable(p,cx+12,yT+9,cx+44,yT+15,3);cable(p,cx+92,yT+9,cx+118,yT+24,2)}
 /* the window onto the cargo apron at dusk */
 windowOn(p,o,cx-200,yT+14,180,70,(x,y,w,h)=>apronStand(p,o,x,y,w,h),{frame:'#2b2735',panes:3,sill:false});
 /* departures board, wall clock, the safety poster */
 const bx=cx+30;[bx+8,bx+62].forEach(x=>p.r(x,yT+4,1.4,11,'#2a2a32'));drop(p,bx,yT+14,72,34,.45);box(p,bx,yT+14,72,34,'#24242c',{r:2});p.r(bx+2,yT+16,68,30,'#101014');for(let i=1;i<4;i++)p.r(bx+2,yT+15.6+i*7,68,.5,'#2a2a34');['AV 9420  BOARDING','LA 4031  ON TIME','CC 671   CARGO','QT 4210  DELAYED'].forEach((s,i)=>p.text(s,bx+4,yT+17+i*7,i===0?'#38d0b0':i===3?'#ff8a7a':'#f2b84b',5));[[1,15],[69,15],[1,45],[69,45]].forEach(([a,b])=>rivet(p,bx+a,yT+b));p.glow(bx+36,yT+30,30,'#f2b84b',.12);
 drop(p,cx+116,yT+22,13,13,.35);clock(p,cx+122,yT+28,t,6.5);drop(p,cx+148.5,yT+14.5,37,29,.35);frameArt(p,cx+150,yT+16,34,26,'#fff6c8','#c62828');p.text('REVISA',cx+152,yT+20,'#c62828',5);p.text('ANTES DE',cx+152,yT+27,'#2b2735',4);p.text('SELLAR',cx+152,yT+33,'#2b2735',4);p.ell(cx+178,yT+36,3,3,'#c62828');p.r(cx+176.6,yT+35.6,3,1,'#fff6c8');
 /* a shelf of parcels waiting, each with its tape and label */
 {const sy=yT+62;drop(p,cx+34,sy,150,3,.35);depth(p,V,cx+34,sy,150,3,'#7a6450',.08);box(p,cx+34,sy,150,3,'#7a6450');[cx+40,cx+108,cx+176].forEach(x=>p.poly([[x,sy+3],[x+2,sy+3],[x+2,sy+10],[x,sy+6]],'#4a3a2c'));
  (m?[[40,32,18],[78,28,15],[112,34,19]]:[[38,22,13],[62,16,17],[80,26,10],[112,18,15],[134,21,11],[158,20,16]]).forEach(([dx,w,h],i)=>{const x=cx+dx,c=['#b8874e','#c99a64','#a87a48'][i%3];depth(p,V,x,sy-h,w,h,c,.05);box(p,x,sy-h,w,h,c,{r:.8});p.r(x+w*.44,sy-h,w*.14,h,'#e0c49a');box(p,x+2,sy-h+h*.45,w*.3,h*.34,'#f4f1ea',{flat:1});p.r(x+3,sy-h+h*.55,w*.2,.5,'#5a5f6a');p.r(x+3,sy-h+h*.66,w*.16,.5,'#5a5f6a');p.r(x+w-5,sy-h+2,1,3,'#5a3a24');p.r(x+w-3,sy-h+2,1,3,'#5a3a24')})}
 /* the back cabinet with binders and a printer, the chair of the booth and a filing cabinet */
 officeChair(p,cx-34,F,{col:'#3a3f5a'});
 credenza(p,cx+20,F,180,42,{V,doors:m?3:5,col:'#6b5a4a',feet:false});
 depth(p,V,cx+30,F-59,28,15,'#d8dbe2',.08);p.r(cx+34,F-68,20,10,'#f4f1ea');for(let k=0;k<3;k++)p.r(cx+36,F-66+k*2.4,15,.6,'#9aa0aa');box(p,cx+30,F-59,28,15,'#d8dbe2',{r:3});p.r(cx+34,F-53,20,2.4,'#2b2b2b');{const pk=(t*.2)%1;p.r(cx+36,F-52,16,Math.min(6,pk*10),'#fffaf0')}p.r(cx+53,F-57,2,1.4,'#6dff9a');
 books(p,cx+68,F-45,52,17,21);
 tv(p,cx+142,F-45,26,18,(x,y,w,h)=>{grad(p,x,y,w,h,'#1c4652','#0b2229');for(let j=0;j<4;j++)p.r(x+2,y+2+j*3,6+(w-12)*(.5+.5*sin(t*.5+j*2)),1,j%2?'#38d0b0':'#f2b84b')});
 if(!m){tableLamp(p,cx+188,F-45,{col:'#2e7d5a',glow:26})}
 fileCabinet(p,cx-232,F,26,58,{V});
 /* a luggage scale and a fire extinguisher */
 {const ex=cx+210;soft(p,ex,F,9,2,.5);box(p,ex-5,F-30,10,30,'#c62828',{r:4});p.r(ex-3,F-27,1.6,24,'#ff8a7a');box(p,ex-3,F-35,6,5,'#3a3a42');p.r(ex+2,F-34,6,1.2,'#1b1b1b');cable(p,ex+7,F-33,ex+4,F-14,4);box(p,ex-4,F-22,8,8,'#f4f1ea',{flat:1});p.r(ex-2,F-20,4,1,'#c62828')}
 /* light from the hall window */
 for(let i=0;i<3;i++){const x=cx-200+i*60;beam(p,[[x+4,F],[x+56,F],[x+70,F+34],[x+12,F+34]],F,F+34,'#e8ecff',.11)}}
function boothFront(p,o){const cx=o.W/2,F=o.fl;
 /* the acceptance counter in front: from here you look at Juan, as the analyst */
 const top=F-30;boothCounter(p,cx-264,cx+264,top);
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
 tableLamp(p,cx-132,top-1,{col:'#8a2c2c',glow:24});
 void down;
 box(p,cx+22,top-3,40,3,'#f4f1ea',{flat:1});box(p,cx+24,top-5,38,2,'#efe9dc',{flat:1});box(p,cx+26,top-7,36,2,'#fff6c8',{flat:1});
 box(p,cx+80,top-10,16,10,'#3a3a3a');p.r(cx+82,top-8,12,4,'#ff3b3b');p.glow(cx+88,top-6,8,'#ff3b3b',.4);
 box(p,cx+110,top-22,30,20,'#1b1b1b');p.r(cx+112,top-20,26,16,'#0b2a2e');for(let j=0;j<4;j++)p.r(cx+114,top-18+j*4,10+j*3,1,'#38d0b0');p.r(cx+123,top-2,4,2,'#2b2b2b')}

/* ================= A STUDENT'S DESK AT NIGHT (THE DREAM) ================= */
function dream(p,o){const {t}=o,m=compact(),R=room(p,o,{wall:'#3f4470',paper:'#4a508a',floor:['#5a4a3a','#4e3f31'],floorKind:'boards',skirt:'#2b2f55',cornice:'#4f558a',ceil:'#353a62',half:200});
 const {cx,yB,yT,V}=R,F=yB;
 for(let x=cx-196;x<cx+200;x+=15){sh(p,.09,()=>p.r(x,yT+5,6,ROOM_H-10,'#8a90d0'));for(let y=yT+12;y<F-8;y+=17){p.r(x+2,y,1.6,1.6,'#5a60a0');p.r(x+2.4,y-1.4,.8,.8,'#6a70b0')}}
 windowOn(p,o,cx-170,F-96,60,48,(x,y,w,h)=>bogotaNight(p,o,x,y,w,h),{frame:'#d8d4e8',curtain:'#5a4a8a'});
 /* a string of little lights across the wall */
 {const c=p.c;c.strokeStyle='#1e2040';c.lineWidth=.5;for(let k=0;k<5;k++){const x0=cx-100+k*44,x1=x0+44;cable(p,x0,yT+8,x1,yT+8,11,'#1e2040');for(let i=1;i<6;i++){const q=i/6,x=x0+(x1-x0)*q,y=yT+8+22*q*(1-q),col=['#ffd27a','#ff9ac0','#9ae0ff'][(i+k)%3];p.r(x-.5,y,1,1.6,'#2a2a40');p.ell(x,y+3,1.4,1.8,col);p.glow(x,y+3,6,col,.22+.1*sin(t*2+i*1.7+k))}}}
 /* corkboard: a world map, sticky notes and the goal */
 const kx=cx-60;drop(p,kx,F-104,96,48,.45);box(p,kx,F-104,96,48,'#a8774a',{r:2});p.r(kx+3,F-101,90,42,'#c99a5e');tex(p,'concrete',kx+3,F-101,90,42,1);grad(p,kx+3,F-101,90,5,'rgba(0,0,0,.35)','rgba(0,0,0,0)');
 drop(p,kx+7,F-98,46,28,.4);frameArt(p,kx+8,F-97,44,26,'#9ec8d8','#e9e4d6');worldMap(p,kx+8,F-97,44,26);[[13,8],[24,6],[37,10]].forEach(([a,b],i)=>{cable(p,kx+20,F-82,kx+8+a,F-97+b,0,'#c62828',.4);p.ell(kx+8+a,F-97+b,1,1,['#f2c84b','#c62828','#7b5ea7'][i])});p.ell(kx+20,F-82,1.2,1.2,'#1f4fa3');
 p.text('MY DREAM:',kx+56,F-97,'#2b2735',5);p.text('WORK',kx+56,F-90,'#2b2735',5);p.text('ABROAD',kx+56,F-83,'#c62828',5);p.r(kx+56,F-77.4,26,.8,'#c62828');
 [['#fff27a',kx+10,F-68],['#ff9ac0',kx+26,F-67],['#9ae0ff',kx+42,F-69]].forEach(([c,x,y])=>{drop(p,x,y,12,10,.3);box(p,x,y,12,10,c,{flat:1});p.poly([[x+12,y+7],[x+12,y+10],[x+9,y+10]],dk(c,.25));p.r(x+2,y+3,8,.5,'#7a705f');p.r(x+2,y+5,6,.5,'#7a705f');p.r(x+2,y+7,5,.5,'#7a705f');p.ell(x+6,y,1.3,1.3,'#c62828');p.r(x+5.4,y-.8,.7,.7,'#ffb0b0')});
 /* a postcard and a boarding pass pinned on the board */
 if(!m)[[kx+60,F-72,'#f0a066','#3a3f7a'],[kx+76,F-69,'#e9e4d6','#1f4fa3']].forEach(([x,y,a,b])=>{drop(p,x,y,14,9,.3);box(p,x,y,14,9,a,{flat:1});p.r(x+1,y+5,12,3,b);p.ell(x+7,y,1.1,1.1,'#f2c84b')});
 /* poster of a city abroad */
 {const x=cx+46,y=F-104;drop(p,x,y,26,32,.4);box(p,x,y,26,32,'#e9e4d6',{flat:1});grad(p,x+2,y+2,22,24,'#f0a066','#c2677a');[[3,10],[7,16],[11,21],[15,13],[19,8]].forEach(([a,h])=>{p.r(x+a,y+26-h,3.4,h,'#2b2f55');for(let k=2;k<h-1;k+=3)p.r(x+a+1,y+26-h+k,1,1,'#f2d27a')});p.text('TORONTO',x+13,y+26.6,'#2b2735',3.6,undefined,'center')}
 /* bookshelf and bed */
 bed(p,cx+126,F,84,{cover:'#3a4a8a'});
 bookshelf(p,cx+78,F,44,72,{V,seed:5,doors:false});
 plant(p,cx+110,F-75,.6,'#b5643a',t);
 /* the guitar against the wall */
 {const c=p.c;c.save();c.translate(cx-96,F);c.rotate(-.14);soft(p,0,0,11,2,.4);p.ell(0,-10,9,9,'#8a4a22');p.ell(0,-22,6.4,6.4,'#8a4a22');p.ell(0,-10,8,8,'#c9823a');p.ell(0,-22,5.4,5.4,'#c9823a');p.r(-6,-18,12,5,'#c9823a');p.ell(0,-17,2.6,2.6,'#2a1a10');p.r(-3.4,-9,6.8,1.6,'#3a2418');p.r(-1.4,-48,2.8,28,'#4a2c18');p.r(-2.4,-55,4.8,8,'#3a2012');for(let k=0;k<3;k++){rivet(p,-3.6,-54+k*2.4,'#d8dce6');rivet(p,2.6,-54+k*2.4,'#d8dce6')}for(let y=-46;y<-22;y+=4)p.r(-1.4,y,2.8,.4,'#b9b1a2');[-.7,0,.7].forEach(k=>p.r(k,-47,.25,38,'#f4f1ea'));c.restore()}
 /* the desk: laptop with the certificate, books, mug, globe, lamp */
 const dx=cx-64;rug(p,cx-5,F+8,130,17,{col:'#5a4a82',edge:'#3e3060',motif:'#c9a8e8'});
 desk(p,dx,F,128,{style:'simple',col:'#6a4830'});
 box(p,dx+88,F-29,32,22,'#6b4a30',{r:1});panel(p,dx+90,F-27,28,9,'#75512f',.8);panel(p,dx+90,F-17,28,9,'#75512f',.8);handle(p,dx+104,F-23,8);handle(p,dx+104,F-13,8);
 box(p,dx+38,F-57,40,24,'#2b2735',{r:1.6});grad(p,dx+40,F-55,36,20,'#2a62c0','#173a80');p.text('ENGLISH',dx+58,F-53.6,'#f4f1ea',5,undefined,'center');p.text('CERTIFICATION',dx+58,F-47,'#f2c84b',4,undefined,'center');p.text('$400',dx+58,F-41.6,'#ff8a7a',6,undefined,'center');sh(p,.12,()=>p.poly([[dx+40,F-55],[dx+52,F-55],[dx+40,F-40]],'#fff'));
 p.poly([[dx+36,F-35.5],[dx+80,F-35.5],[dx+84,F-33],[dx+32,F-33]],'#b9c0ca');for(let i=40;i<76;i+=3)p.r(dx+i,F-35,1.8,.7,'#5a5f6a');p.glow(dx+58,F-46,46,'#7fb8ff',.35);
 [['GRAMMAR','#c62828'],['TRADE','#2e7d4f'],['IELTS','#f2b84b']].forEach(([l,c],i)=>{const y=F-37.6-i*4.4,x=dx+6+(i%2)*1.6;box(p,x,y,26,4.4,c,{r:.8});p.r(x+22,y+.8,3.4,2.8,'#f4f1ea');p.r(x+2,y+1,1,2.4,'#f2e6c0');p.text(l,x+12,y+.6,'#fff6e0',3,undefined,'center')});
 cup(p,dx+91,F-34,t,'#f4f1ea');for(let i=0;i<3;i++){p.r(dx+96+i*2,F-46-(i%2)*2,1,6,['#f2b84b','#c62828','#2e7d4f'][i])}box(p,dx+95,F-41,7,7,'#3e7fb8',{r:1.4})
 /* the globe on its stand */
 p.ell(dx+106,F-35.6,5,1.2,'#8a6a2a');p.r(dx+105,F-39,2,3.4,'#c9a24a');p.ell(dx+106,F-45,6.6,6.6,'#2e6a9a');p.ell(dx+105,F-46,4.6,4.6,'#3e7fb8');{const sp_=(t*1.2)%13;p.c.save();p.c.beginPath();p.c.arc(dx+106,F-45,6.6,0,Math.PI*2);p.c.clip();for(const [a,b,w,h] of [[-6,-4,5,4],[-1,0,3,5],[3,-3,4,3]])for(const k of [0,13])p.r(dx+100+a+sp_+k-2,F-45+b,w,h,'#7ea86a');p.c.restore()}p.r(dx+103,F-49.6,2,1.4,'#cfe8ff');{const c=p.c;c.strokeStyle='#c9a24a';c.lineWidth=.8;c.beginPath();c.arc(dx+106,F-45,7.8,-2.3,1);c.stroke()}
 /* the lamp: base, two arms, joints and the shade */
 box(p,dx+116,F-36,13,3,'#2b2b2b',{r:1.4});p.c.strokeStyle='#3a3a42';p.c.lineWidth=1.4;p.c.beginPath();p.c.moveTo(dx+122,F-35);p.c.lineTo(dx+128,F-49);p.c.lineTo(dx+122,F-62);p.c.stroke();p.ell(dx+128,F-49,1.6,1.6,'#9aa0aa');shade(p,dx+122,F-67,7,13,7,'#f2b84b');p.ell(dx+122,F-60,2,1.4,'#fffbe0');p.glow(dx+122,F-56,40,'#ffd890',.4);
 beam(p,[[dx+117,F-59],[dx+127,F-59],[dx+150,F-33],[dx+90,F-33]],F-59,F-33,'#ffd890',.2);soft(p,dx+112,F-34,30,3,.3,'255,216,144');}
function dreamFront(p,o){const cx=o.W/2,F=o.fl;p.c.save();p.c.translate(-(o.cam||0)*.3,0);
 /* the desk chair, close to the camera */
 officeChair(p,cx-2,F+52,{col:'#343a5a',s:1.35,head:false});sh(p,.22,()=>soft(p,cx-2,F+20,44,40,.7));p.c.restore()}

/* ================= A BOGOTÁ STREET AT NIGHT, IN THE RAIN ================= */
function street(p,o){const {W,H,fl,t}=o,cx=W/2,F=fl-4,cam=o.cam||0;
 grad(p,0,0,W,F,'#121834','#3a2f52');for(let i=0;i<40;i++)p.px(hash(i*3)*W,hash(i*11)*F*.35,'#e8e8ff');
 /* far: the hills and Monserrate (move the least) */
 p.c.save();p.c.translate(cam*.6,0);
 p.poly([[0,F-92],[cx-300,F-124],[cx-150,F-104],[cx-20,F-118],[cx+90,F-134],[cx+230,F-112],[cx+360,F-128],[W,F-106],[W,F-40],[0,F-40]],'#2a2c50');
 p.poly([[0,F-80],[cx-260,F-108],[cx-120,F-96],[cx+20,F-128],[cx+150,F-100],[cx+300,F-116],[W,F-92],[W,F-40],[0,F-40]],'#1d2240');p.r(cx+18,F-132,5,4,'#f4f1ea');p.glow(cx+20,F-130,10,'#fff1c8',.5);
 for(let i=0;i<70;i++){const x=cx-300+hash(i*5.3)*600,y=F-78-hash(i*9.1)*28;p.r(x,y,1,1,hash(i)>.4?'#f2d27a':'#9ae0ff')}
 p.c.restore();
 /* middle: brick buildings with balconies and lit windows */
 p.c.save();p.c.translate(cam*.25,0);
 for(let i=-8;i<9;i++){const bx=cx+i*58-29,bh=96+hash(i+9)*44,c=i%3===0?'#8a4a34':i%3===1?'#7a4038':'#6a4a5a',top=F-bh;
  /* the side of each building, the brick face, the cornice and what is on the roof */
  p.poly([[bx+56,top],[bx+59,top+3],[bx+59,F],[bx+56,F]],dk(c,.45));box(p,bx,top,56,bh,c,{r:.6});tex(p,'brick',bx+.5,top+1,55,bh-1,1);grad(p,bx,top+40,56,bh-40,'rgba(0,0,0,0)','rgba(10,8,24,.35)');
  box(p,bx-2,top-3,60,4,lt(c,.22),{flat:1});p.r(bx-1,top+1,58,1.6,'rgba(0,0,0,.35)');for(let k=2;k<56;k+=6)p.r(bx+k,top+1,2,2,dk(c,.2));
  if(hash(i*7+1)>.45){box(p,bx+30,top-13,14,10,'#4a4e5c',{r:3});p.r(bx+32,top-11,1.4,7,'#8a909c');p.r(bx+31,top-4,1,2,'#2a2a34');p.r(bx+42,top-4,1,2,'#2a2a34')}else{p.r(bx+12,top-14,.8,11,'#3a3a48');p.r(bx+7,top-12,11,.6,'#3a3a48');p.r(bx+9,top-9,7,.6,'#3a3a48')}
  p.r(bx+51,top+2,2.4,bh-4,dk(c,.35));p.r(bx+51,top+2,.7,bh-4,lt(c,.15));for(let y=top+10;y<F-6;y+=22)p.r(bx+50.4,y,3.6,1.4,'#3a3a48');
  for(let y=top+9;y<F-30;y+=18)for(let x=bx+6;x<bx+46;x+=15){const h_=hash(x*7+y),on=h_>.45;p.r(x-1.4,y-1.6,12,14,dk(c,.4));p.r(x-1.4,y-2.6,12,1.8,lt(c,.25));
   p.r(x,y,9,11,on?'#f2d27a':'#232040');if(on){grad(p,x,y,9,11,'#ffe8a8','#e0a85a');p.r(x,y,2.4,11,h_>.7?'#c8677a':'#8aa0c8');if(h_>.8){p.ell(x+6,y+5,1.6,1.8,'#5a3a30');p.r(x+4,y+7,4.6,4,'#5a3a30')}p.glow(x+4,y+5,8,'#ffd890',.12)}else{p.poly([[x,y],[x+4,y],[x,y+6]],'#3a3a68')}
   p.r(x+4.2,y,.8,11,dk(c,.3));p.r(x,y+4,9,.6,dk(c,.3));p.r(x-2,y+11,13,2,lt(c,.18));p.r(x-2,y+13,13,1,'rgba(0,0,0,.4)')}
  if(hash(i*5)>.5){const y=top+40;p.poly([[bx+3,y],[bx+53,y],[bx+55,y+3],[bx+1,y+3]],'#4a4a56');p.r(bx+1,y+3,54,1.2,'#23232c');p.r(bx+3,y-7,50,1,'#5a5a68');for(let k=0;k<50;k+=3.4)p.r(bx+3+k,y-6,.7,6,'#4a4a56');if(hash(i*3)>.4){box(p,bx+8,y-4,6,4,'#b5643a',{r:1});p.ell(bx+11,y-7,3.4,3,'#3d7a4f')}if(hash(i*11)>.6)cat(p,bx+40,y,8,{t,seed:i,f:-1,shadow:false})}}
 /* wires between the buildings, with a pigeon asleep on one */
 for(let i=-4;i<4;i++)cable(p,cx+i*116,F-84,cx+i*116+116,F-84,9,'#15131f',.5);bird(p,cx-206,F-76,6,{t,seed:4,act:'peck'});
 p.c.restore();
 /* near: shop fronts on the sidewalk (the heladería, a bakery and a pharmacy) */
 const shop=(x,w,name,awn,glass,goods,who)=>{const c=p.c;depth(p,[cx,F-EYE],x,F-58,w,58,'#c9c4cc',.05);box(p,x,F-58,w,58,'#e9edf2',{r:.6});tex(p,'plaster',x,F-58,w,58,1);p.r(x,F-9,w,9,'#6a6478');for(let k=3;k<w-3;k+=9)panel(p,x+k,F-8,8,7,'#777088',.8);
  /* the window: the lit room, its shelves, whoever is serving and the goods */
  p.r(x+3,F-52,w-6,40,'#3a2a2a');grad(p,x+5,F-50,w-10,36,lt(glass,.1),mix(glass,'#d8a060',.35));
  clip(p,x+5,F-50,w-10,36,()=>{for(let k=0;k<2;k++){p.r(x+6,F-44+k*7,w-30,1,'#8a6a4a');for(let i=2;i<w-34;i+=6)p.r(x+6+i,F-48+k*7+(i%3),3.4,4-(i%3),['#c9762e','#e0577a','#3e7fb8','#2e7d4f','#f2c84b'][(i+k*2)%5])}
   worker(p,x+w*.62,F-8,52,{t,act:who.act,f:-1,seed:who.seed,outfit:'farm',top:who.top,apron:who.apron,hat:null,cap:who.cap,shadow:false});
   box(p,x+5,F-27,w-24,13,'#8a5a3a',{r:.6});p.r(x+5,F-28,w-24,1.6,'#d8b488');tex(p,'wood',x+5,F-26,w-24,12,1);goods(x,w)});
  p.r(x+4+(w-10)*.5,F-50,1.2,36,'#e9edf2');p.r(x+5,F-51,w-10,1.4,'#5a4a4a');sh(p,.18,()=>p.poly([[x+10,F-50],[x+24,F-50],[x+11,F-14],[x+5,F-14],[x+5,F-32]],'#ffffff'));box(p,x+2,F-14,w-4,3,'#d8d4cc',{flat:1});
  p.glow(x+w/2,F-30,w*.7,'#fff1c8',.3);
  /* the door, with its glass and the open sign */
  p.r(x+w-17,F-46,14,46,'#4a2c1a');box(p,x+w-16,F-45,12,45,'#8a5634',{r:.6});p.r(x+w-14,F-42,8,22,glass);sh(p,.3,()=>p.poly([[x+w-14,F-42],[x+w-9,F-42],[x+w-14,F-28]],'#fff'));panel(p,x+w-14.6,F-17,9.2,14,'#8a5634',1);knob(p,x+w-7,F-20,1.4,4);box(p,x+w-13,F-37,6,4,'#c62828',{flat:1});p.r(x+w-12,F-36,4,.8,'#fff');
  /* the sign and the striped awning with its scalloped edge and shadow */
  box(p,x-2,F-70,w+4,9,dk(awn,.35),{r:1.5});p.text(name,x+w/2,F-68.6,'#ffffff',6,undefined,'center');p.glow(x+w/2,F-65,w*.4,awn,.14);
  p.poly([[x-1,F-61],[x+w+1,F-61],[x+w+5,F-53],[x-5,F-53]],awn);for(let k=0;k<w+2;k+=10){p.poly([[x-1+k,F-61],[x+4+k,F-61],[x+4+k+(k+5-w/2)*.06,F-53],[x-1+k+(k-w/2)*.06,F-53]],lt(awn,.45))}
  for(let k=-5;k<w+4;k+=5){const col=(Math.floor((k+5)/5)%2)?awn:lt(awn,.35);p.r(x+k,F-53,5,2.4,col);p.r(x+k+1,F-50.6,3,1.2,col)}p.r(x-5,F-53,w+10,.7,dk(awn,.3));grad(p,x+3,F-49,w-6,6,'rgba(0,0,0,.35)','rgba(0,0,0,0)');
  beam(p,[[x+5,F],[x+w-5,F],[x+w+6,F+22],[x-6,F+22]],F,F+22,'#fff1c8',.2)};
 shop(cx-150,80,'PANADERÍA','#c9762e','#fff0d0',(x)=>{for(let i=0;i<5;i++){p.ell(x+14+i*9,F-30,4,2.4,'#a86a2a');p.ell(x+14+i*9,F-30.6,3.4,1.8,'#e0ac58');p.r(x+12+i*9,F-31.4,1,1,'#f8d898');p.r(x+15+i*9,F-31.4,1,1,'#f8d898')}},{act:'idle',seed:11,top:'#efe9dc',apron:'#c9762e',cap:'#f4f1ea'});
 shop(cx-40,96,'HELADERÍA','#e0577a','#fff6f0',(x)=>{[['#f06292',14],['#f2c84b',27],['#7fd0a0',40],['#8a5634',53]].forEach(([c,dx])=>{box(p,x+dx-5,F-30,10,3,'#d8dce6',{r:1});p.ell(x+dx,F-31,4,3,c);p.r(x+dx-2,F-33,2,1,lt(c,.45))});p.ell(x+68,F-36,3,3,'#f06292');p.poly([[x+65,F-35],[x+71,F-35],[x+68,F-28]],'#d8a858');p.r(x+67,F-39,1.6,1.6,'#c62828')},{act:'reach',seed:6,top:'#f06ca0',apron:'#f4f1ea',cap:'#f4f1ea'});
 shop(cx+90,80,'DROGUERÍA','#2e7d4f','#e8fff0',(x)=>{for(let i=0;i<5;i++){box(p,x+9+i*9,F-35,6,8,['#3e7fb8','#efe9dc','#c62828'][i%3],{r:1});p.r(x+10+i*9,F-32,4,2.4,'#ffffff')}p.r(x+56,F-46,4,12,'#2e7d4f');p.r(x+52,F-42,12,4,'#2e7d4f');p.glow(x+58,F-40,9,'#6dff9a',.3)},{act:'check',seed:8,top:'#eef1f3',apron:'#2e7d4f',cap:null});
 /* streetlamp with its cone of light */
 const lx=cx-190;soft(p,lx+1,F+2,10,3,.5);box(p,lx-2,F-6,6.5,6,'#2a2e38',{r:1});p.r(lx+.6,F-96,.7,96,'#8a909c');p.r(lx,F-96,2.5,96,'#3a3f48');p.r(lx+.4,F-96,.6,96,'#8a909c');p.r(lx,F-96,12,2,'#3a3f48');box(p,lx+8,F-95,8,3,'#3a3f48');p.r(lx+9,F-92,6,1.5,'#fff6c8');
 p.c.save();p.c.globalCompositeOperation='lighter';sh(p,.14,()=>p.poly([[lx+9,F-91],[lx+15,F-91],[lx+40,F+20],[lx-16,F+20]],'#ffe9a8'));p.c.restore();p.glow(lx+12,F-90,40,'#ffe9a8',.4);
 /* a hydrant, a bench and a litter bin on the sidewalk */
 {const hx=cx+184;soft(p,hx,F+3,8,2,.5);box(p,hx-3,F-10,7,13,'#c62828',{r:2});p.r(hx-1.6,F-9,1.2,11,'#ff8a7a');box(p,hx-5,F-7,3,3,'#a82020');box(p,hx+3,F-7,3,3,'#a82020');box(p,hx-4,F-12,9,2.6,'#d8343c');
  const bx_=cx+66;soft(p,bx_+10,F+4,15,2,.5);slab(p,bx_,F-14,22,'#8a5a3a',{t:2.4,top:1.6});slab(p,bx_,F-9,22,'#8a5a3a',{t:2.4,top:1.6});slab(p,bx_-1,F-4,24,'#9a6a46',{t:2.6,top:3});p.r(bx_+2,F-14,1.4,19,'#2a2e38');p.r(bx_+19,F-14,1.4,19,'#2a2e38')}
 /* sidewalk and kerb */
 grad(p,0,F,W,10,'#7a7e89','#6a6e79');tex(p,'concrete',0,F,W,10,1);for(let x=0;x<W;x+=16){p.r(x,F,.7,10,'#4a4e59');p.r(x+.7,F,.6,10,'#9aa0aa')}p.r(0,F,W,1.4,'rgba(0,0,0,.35)');p.r(0,F+10,W,3,'#9aa0aa');p.r(0,F+13,W,1,'#4a4e59');
 rain(p,0,0,W,F,t,'#9fb3d0',90,5)}
function streetFront(p,o){const {W,H,fl,t}=o,F=fl-4,cam=o.cam||0;
 /* the wet road in front, with fixed lane markings and the reflections of the shops */
 grad(p,0,F+14,W,H,'#2c2a34','#1e1c24');for(let x=0;x<W;x+=26)p.r(x,F+34,13,2,'#e9e4d6');
 tex(p,'concrete',0,F+14,W,H-F,1);
 /* the lights of the shops and the lamp, stretched and broken on the wet asphalt */
 {const c=p.c;c.save();c.globalCompositeOperation='lighter';for(const [x0,w,col] of [[-145,70,'#ffdca0'],[-35,86,'#ffb0c8'],[95,70,'#b8ffd0'],[-186,14,'#ffe9a8']])for(let i=0;i<w;i+=4.3){const x=W/2+x0+i,len=8+hash(i+x0)*30,wob=Math.sin(t*2+i)*.8;c.globalAlpha=.05+hash(i*3+x0)*.13;for(let y=0;y<len;y+=3)p.r(x+wob*(y/8),F+16+y,1.6+hash(i*5)*1.6,1.8,col)}c.restore()}
 /* a drain grate */
 box(p,W/2+112,F+15,20,5,'#3a3c46',{r:1});for(let k=2;k<19;k+=3)p.r(W/2+112+k,F+16,1.2,3,'#101016');
 /* puddles that ripple in the rain */
 [[W/2-120,F+26,26],[W/2+60,F+40,34],[W/2-230,F+46,30]].forEach(([x,y,r],i)=>{p.ell(x,y,r,3,'#3a4466');p.ell(x,y,r-3,2,'#4a5680');const k=(t*1.5+i)%1;sh(p,1-k,()=>p.ell(x+(i*7%11)-5,y,2+k*6,.6+k,'#9fb3d0'))});
 rain(p,0,F+14,W,H-F,t,'#9fb3d0',40,4)}

/* ================= THE EXAM ROOM (no one in it: the camera looks at the result) ================= */
function exam(p,o){const {t}=o,m=compact(),R=room(p,o,{lamps:'#dfe6ee',wall:'#e4e8ee',floor:['#b8bcc6','#aeb2bc'],floorKind:'tiles',skirt:'#9aa0aa',cornice:'#f4f6f8',ceil:'#eef1f4',half:220});
 const {cx,yB,yT,V}=R,F=yB;
 /* a painted lower wall with its rail */
 grad(p,cx-220,F-34,440,30,'#9db4c8','#8aa0b6');tex(p,'plaster',cx-220,F-34,440,30,1);box(p,cx-220,F-36,440,2.8,'#c9ccd3',{flat:1});p.r(cx-220,F-33.2,440,1.2,'rgba(0,0,0,.2)');
 for(let i=-2;i<=2;i++)if(i!==0){const wx=cx+i*80-22;windowOn(p,o,wx,yT+20,44,56,(x,y,w,h)=>{grad(p,x,y,w,h,'#7fc0ee','#d8eefa');const d=(t*1.4)%30;for(const [a,b,r] of [[.3,.26,9],[.72,.45,11]]){const cx_=x+w*a+d-15;p.ell(cx_,y+h*b,r,3,'#ffffff');p.ell(cx_-3,y+h*b-2,r*.5,3,'#ffffff')}
   p.poly([[x,y+h*.76],[x+w*.3,y+h*.6],[x+w*.55,y+h*.72],[x+w*.8,y+h*.56],[x+w,y+h*.7],[x+w,y+h],[x,y+h]],'#8aa8b8');p.r(x,y+h*.8,w,h*.2,'#6aa05a');for(let k=4;k<w;k+=11){p.r(x+k,y+h*.74,1.4,6,'#6a4a30');p.ell(x+k+.7,y+h*.72,4,4,'#4a8a48');p.ell(x+k-.5,y+h*.7,2,2,'#6aaa58')}},{frame:'#f4f6f8',panes:2});
  beam(p,[[wx,F],[wx+44,F],[wx+70,F+38],[wx+18,F+38]],F,F+38,'#fff6d8',.16);
  /* a radiator under each window */
  drop(p,wx+4,F-30,36,22,.25);for(let k=0;k<36;k+=5){box(p,wx+4+k,F-31,4,24,'#e8ecf2',{r:1.8})}p.r(wx+3,F-27,38,1.4,'#c9ccd3');p.r(wx+3,F-12,38,1.4,'#c9ccd3');p.r(wx+6,F-7,1.4,7,'#9aa0aa')}
 drop(p,cx-50,yT+16,100,40,.35);box(p,cx-52,yT+14,104,44,'#b8bcc6',{r:1.5});box(p,cx-50,yT+16,100,40,'#2b2735');grad(p,cx-47,yT+19,94,34,'#2a62b8','#183c78');p.text('ENGLISH',cx-42,yT+22,'#f4f1ea',7);p.text('CERTIFICATION · B2',cx-42,yT+32,'#f2b84b',6);p.text('RESULTS',cx-42,yT+42,'#bfe3f5',5);{const k=(t*.25)%1;p.r(cx-42,yT+50,60*Math.min(1,k*1.6),1.2,'#6dff9a')}p.ell(cx+34,yT+42,7,7,'#f2b84b');p.text('✓',cx+34,yT+38.4,'#183c78',8,undefined,'center');sh(p,.1,()=>p.poly([[cx-47,yT+19],[cx-20,yT+19],[cx-47,yT+44]],'#fff'));p.glow(cx,yT+36,60,'#7fb8ff',.16);p.r(cx-30,yT+58,60,2,'#8a909c');
 drop(p,cx+184,yT+24,13,13,.3);clock(p,cx+190,yT+30,t,6.5);
 /* ceiling lamps */
 for(const x of [cx-120,cx,cx+120]){p.r(x-12,yT+3,.8,6,'#9aa0aa');p.r(x+12,yT+3,.8,6,'#9aa0aa');box(p,x-18,yT+8,36,4,'#d8dbe2',{r:1.5});p.r(x-16,yT+11.4,32,1.4,'#fffdf0');p.glow(x,yT+13,24,'#fffdf0',.25)}
 /* the examiner's desk under the screen, a bookcase and a plant */
 if(!m){bookshelf(p,cx-228,F,36,84,{V,col:'#8a6a4a',seed:9});plant(p,cx-132,F,1.3,'#8a909c',t)}
 desk(p,cx-38,F-12,76,{h:26,style:'simple',col:'#8a6a4a'});books(p,cx-30,F-41,18,9,4);vase(p,cx+4,F-41,9,'#c8673c');box(p,cx+16,F-44,14,3,'#f4f1ea',{flat:1});
 /* rows of student desks receding: the far ones are smaller and higher */
 if(!m)for(let i=-4;i<=3;i++)schoolDesk(p,cx+i*46+23,F-7,.6);
 if(m)for(let i=-1;i<=1;i++)schoolDesk(p,cx+i*62,F+2,1.22,{paper:i!==0});else for(let i=-3;i<=3;i++)schoolDesk(p,cx+i*54,F+1,.96,{paper:(i+9)%2===0});
 /* the classroom door and a notice board */
 {const x=cx+196;box(p,x-3,F-91,36,91,'#c9ccd3',{flat:1});box(p,x,F-88,30,88,'#a87a52',{r:.6});panel(p,x+4,F-44,22,38,'#b0845a',2);p.r(x+6,F-80,18,24,'#bfe3f5');p.r(x+6,F-80,18,.8,'#6a4a30');sh(p,.35,()=>p.poly([[x+6,F-80],[x+15,F-80],[x+6,F-64]],'#fff'));knob(p,x+3,F-48,4,2)}
 p.glow(cx,yT+40,140,'#ffffff',.25)}
function examFront(p,o){const cx=o.W/2,F=o.fl;
 /* your desk, close: the certificate with the score, a pencil and the exam booklet */
 soft(p,cx,F+40,90,12,.4);box(p,cx-66,F+8,132,44,'#a87e34',{r:1});panel(p,cx-60,F+14,120,32,'#b08838',3);for(const x of [cx-64,cx+64])turnedLeg(p,x,F+8,F+56,6,'#8a6a30');slab(p,cx-72,F+4,144,'#d8ac52',{t:5,top:6});grad(p,cx-66,F+9,132,8,'rgba(0,0,0,.4)','rgba(0,0,0,0)');drop(p,cx-36,F-18,52,24,.35);
 box(p,cx-36,F-18,52,24,'#efe9dc');p.r(cx-36,F-18,52,2,'#c9a24a');p.text('CERTIFICATE',cx-31,F-14,'#2b2735',5);p.text('B2 · PASSED',cx-31,F-7,'#2e7d4f',5);p.ell(cx+8,F-1,4,4,'#c62828');p.r(cx+6,F+2,1.5,4,'#c62828');p.r(cx+9,F+2,1.5,4,'#c62828');
 box(p,cx+24,F-4,30,8,'#f4f1ea',{flat:1});p.r(cx+26,F-2,20,.5,'#9aa0aa');p.r(cx+26,F,16,.5,'#9aa0aa');p.r(cx+56,F-2,16,1.5,'#f2b84b');p.r(cx+72,F-2,2,1.5,'#f4a0a0')}

/* ================= THE LOGISTICS CONTROL ROOM ================= */
function ops(p,o){const {t}=o,m=compact(),R=room(p,o,{lamps:'#4a7a90',wall:'#1e2538',floor:['#232838','#1f2433'],floorKind:'concrete',skirt:'#141927',cornice:'#2a3248',ceil:'#181d2c',half:230});
 const {cx,yB,yT,V}=R,F=yB;
 /* acoustic baffles, cable tray and the little ceiling spots */
 for(let x=cx-228;x<cx+228;x+=19){p.r(x,yT+4,.8,ROOM_H-8,'#141a2a');p.r(x+.8,yT+4,.6,ROOM_H-8,'#2c3650')}
 p.r(cx-230,yT+4,460,3,'#3a4258');p.r(cx-230,yT+4,460,.8,'#6a748e');for(let x=cx-210;x<cx+230;x+=52){box(p,x,yT+6,9,4,'#10131f',{r:1.5});p.r(x+2,yT+9,5,1,'#cfeaff');beam(p,[[x+2,yT+10],[x+7,yT+10],[x+18,yT+44],[x-9,yT+44]],yT+10,yT+44,'#9ad0ff',.1);p.glow(x+4.5,yT+10,12,'#bfe3ff',.2)}
 /* server racks at the ends, with blinking lights */
 for(const rx of [cx-228,cx+204]){soft(p,rx+12,F+1,20,4,.5);depth(p,V,rx,F-92,24,92,'#232a3c',.08);box(p,rx,F-92,24,92,'#232a3c',{r:1});for(let y=F-88;y<F-6;y+=6){box(p,rx+2,y,20,5,'#141927',{flat:1});for(let k=0;k<4;k++)p.r(rx+4+k*3,y+2,1.2,1.2,(Math.floor(t*3+hash(y+k*7+rx)*9)%4)?'#38d0b0':'#f2b84b');p.r(rx+17,y+1,3,3,'#2a3248')}cable(p,rx+12,F-92,rx+40,yT+6,2,'#0d101a',.8)}
 /* the video wall: flights map and booking boards */
 drop(p,cx-200,yT+10,400,62,.45);depth(p,V,cx-200,yT+10,400,62,'#2d3346',.04);box(p,cx-200,yT+10,400,62,'#2d3346',{r:2});
 p.r(cx-196,yT+13,190,56,'#0b1f33');grad(p,cx-196,yT+13,190,56,'#123050','#081828');for(let i=19;i<190;i+=19)p.r(cx-196+i,yT+13,.4,56,'#1a3a5a');for(let j=11;j<56;j+=11)p.r(cx-196,yT+13+j,190,.4,'#1a3a5a');
 sh(p,.85,()=>LAND.forEach(pts=>p.poly(pts.map(([a,b])=>[cx-190+a*176,yT+15+b*50]),'#1f5a6a')));sh(p,.5,()=>LAND.forEach(pts=>pts.forEach(([a,b])=>p.r(cx-190+a*176,yT+15+b*50,2,.6,'#38d0b0'))));
 const hub=[cx-196+52,yT+13+32];[[cx-196+22,yT+25],[cx-196+100,yT+24],[cx-196+160,yT+32],[cx-196+40,yT+60],[cx-196+168,yT+55]].forEach(([x2,y2],k)=>{for(let i=0;i<=24;i++){const q=i/24;p.px(hub[0]+(x2-hub[0])*q,hub[1]+(y2-hub[1])*q-Math.sin(q*Math.PI)*10,'#f2b84b')}p.ell(x2,y2,1.4,1.4,'#ffffff');const q=((t*.12+k*.21)%1),px=hub[0]+(x2-hub[0])*q,py=hub[1]+(y2-hub[1])*q-Math.sin(q*Math.PI)*10;p.r(px-1.6,py-.6,3.4,1.2,'#ffffff');p.r(px-.4,py-1.8,1,3.6,'#ffffff');p.glow(px,py,5,'#ffffff',.3)});
 p.ell(hub[0],hub[1],2.2,2.2,'#f2b84b');p.text('BOG',hub[0]+3,hub[1]+1,'#f3ead3',4);
 for(let s=0;s<3;s++){const sx=cx+4+s*64;box(p,sx,yT+13,60,56,'#0b2a2e');grad(p,sx+1,yT+14,58,8,'#154a50','#0b2a2e');p.text(['FLIGHTS','TRUCKS','SPACE'][s],sx+3,yT+15,'#38d0b0',5);for(let j=0;j<7;j++){const w=31+17*sin(t*.3+j*2.6+s*1.7);p.r(sx+3,yT+23+j*6,3,2.4,(j+s)%4?'#6dff9a':'#ff8a7a');p.r(sx+8,yT+23.4+j*6,Math.min(w,48),1.5,j%2?'#38d0b0':'#f2b84b');p.r(sx+3,yT+27.4+j*6,54,.4,'#144048')}sh(p,.08,()=>p.poly([[sx+4,yT+14],[sx+20,yT+14],[sx+4,yT+50]],'#fff'))}
 p.glow(cx,yT+40,170,'#1f8a7a',.18);
 /* the row of consoles with their chairs, and the night shift working at them */
 const step=m?72:58;for(let i=-3;i<=3;i++){const x=cx+i*step;
  if(i===-2||i===-1||i===2||i===3){const d=i<0?1:-1,wx=x-d*24;officeChair(p,wx-d*3,F,{col:'#252b3e',s:.82,head:false});worker(p,wx,F,60,{t,act:(i===-1||i===2)?'type':(i===3?'phone':'check'),f:d,seed:i+9,outfit:'office',shadow:false})}
  opsConsole(p,x,F,m?52:42,{t,V,screens:m?1:2,seed:i*2.3})}}
function opsFront(p,o){const {t}=o,cx=o.W/2,F=o.fl;p.c.save();p.c.translate(-(o.cam||0)*.25,0);
 /* the front consoles, near the camera */
 box(p,cx-260,F+16,520,40,'#2a3044');for(let x=cx-258;x<cx+256;x+=44){panel(p,x,F+21,40,30,'#303750',2.4);for(let k=0;k<5;k++)p.r(x+8+k*3,F+26,1.4,6,'#141927')}
 slab(p,cx-262,F+12,524,'#465076',{t:6,top:5});p.r(cx-262,F+18,524,1.6,'rgba(0,0,0,.45)');
 const st=compact()?78:58;for(let i=-4;i<=4;i++){const x=cx+i*st;
  tv(p,x,F+10,32,17,(vx,vy,vw,vh)=>{grad(p,vx,vy,vw,vh,'#1a525c','#0a2228');for(let j=0;j<3;j++){p.r(vx+2,vy+2+j*3.8,2,1,'#f2b84b');p.r(vx+5,vy+2+j*3.8,5+(vw-10)*(.5+.5*sin(t*.55+j*2+i*1.7)),1,'#38d0b0')}p.glow(x,vy+vh/2,18,'#38d0b0',.12)});
  box(p,x-12,F+12.4,24,3.4,'#232838',{r:.8});for(let k=-10;k<10;k+=2.6)p.r(x+k,F+13.2,1.6,1,'#8a90a8')}
 sh(p,.2,()=>p.r(cx-262,F-12,524,68,'#000'));p.c.restore()}

/* ================= A CANDLE FOR SOMEONE WHO IS GONE ================= */
function candle(p,o){const {t}=o,m=compact(),cx=o.W/2,R=room(p,o,{wall:'#1e1a26',floor:['#17141d','#141118'],floorKind:'boards',skirt:'#110f15',cornice:'#25202e',ceil:'#141118',half:200});
 const F=R.yB,V=R.V;
 for(let x=cx-190;x<cx+200;x+=13){sh(p,.14,()=>p.r(x,F-112,5,108,'#3a3048'));for(let y=F-104;y<F-44;y+=15)p.r(x+1.8,y,1.4,1.4,'#342c42')}
 /* wooden wainscot */
 p.r(cx-200,F-36,400,32,'#18131c');for(let x=cx-196;x<cx+196;x+=28)panel(p,x,F-32,24,24,'#1f1824',2.4);box(p,cx-200,F-38,400,3,'#2c2434',{flat:1});
 windowOn(p,o,cx-150,F-96,50,48,(x,y,w,h)=>{grad(p,x,y,w,h,'#0e1428','#232a4a');p.ell(x+w*.7,y+h*.3,5,5,'#e8ecf8');p.ell(x+w*.66,y+h*.27,1.4,1.4,'#c8cce0');for(let i=0;i<14;i++)p.px(x+hash(i)*w,y+hash(i*3)*h*.6,'#c8d0e8');for(let i=0;i<w;i+=7){const bh=5+hash(i+3)*12;p.r(x+i,y+h-bh,7,bh,'#10142a');if(hash(i*9)>.6)p.r(x+i+2,y+h-bh+3,1.4,1,'#f2d27a')}},{frame:'#2a2533',curtain:'#2c2038'});
 beam(p,[[cx-150,F],[cx-100,F],[cx-80,F+30],[cx-150,F+30]],F,F+30,'#8fa4e0',.09);
 /* family photos still on the wall, and the empty chair */
 [[cx+52,F-92,18,22],[cx+76,F-84,14,14],[cx+54,F-64,12,12]].forEach(([x,y,w,h])=>{drop(p,x-1.5,y-1.5,w+3,h+3,.4);frameArt(p,x,y,w,h,'#2a2634','#6a5430');p.ell(x+w/2,y+h*.38,w*.16,w*.16,'#7a5a4a');p.r(x+w*.25,y+h*.55,w*.5,h*.45,'#4a3a5a')});
 rug(p,cx-8,F+4,150,20,{col:'#3a2a40',edge:'#241a2c',motif:'#6a5430'});
 woodChair(p,cx-66,F+1,{col:'#4a3224',s:1.05,cushion:'#4a3a5e'});for(let k=-6;k<7;k+=2.6)p.r(cx-66+k,F-21,.8,3.4,'#6a5a80')/* grandma's shawl fringe */;
 if(!m){bookshelf(p,cx+104,F,46,84,{V:R.V,col:'#3a2a24',seed:6});armchair(p,cx-182,F,{col:'#3a2e44',s:1.05})}
 /* a small table with the candle, the photo and flowers */
 contact(p,cx,F,64);for(const d of [-1,1]){turnedLeg(p,cx+d*19,F-29,F-4,3,'#3a2a20');turnedLeg(p,cx+d*25,F-29,F,4.4,'#4a3426')}p.r(cx-25,F-11,50,2,'#33241c');
 box(p,cx-26,F-29,52,6,'#3a2a20',{r:.6});handle(p,cx,F-26,9,'#8a6a2a');slab(p,cx-31,F-33,62,'#4e3628',{t:4,top:4.4});
 p.ell(cx,F-35.6,13,2.2,'#d8d2c2');for(let x=cx-11;x<=cx+11;x+=4)p.r(x,F-34.4,2,2,'#efe9dc');
 const f=sin(t*7)*.6+sin(t*11.3)*.4;
 p.ell(cx,F-35.8,6,1.3,'#8a6a2a');box(p,cx-3.4,F-56,7,20.4,'#efe9dc',{r:1.4});p.r(cx-2.4,F-55,1.4,18,'#ffffff');p.r(cx+1.8,F-55,1.4,18,'#c9bfa8');p.ell(cx,F-56,3.4,1,'#fff3d0');p.r(cx-3.6,F-54,1.4,5,'#fff8e4');p.ell(cx-3,F-49,1,1.4,'#fff8e4');p.r(cx+2.4,F-55,1.2,3,'#fff8e4');
 p.r(cx-.3,F-59,.7,3,'#2a1d16');
 {const c=p.c,fl_=(rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(cx+f*1.2,F-58-ry*2.4);c.quadraticCurveTo(cx+rx*1.5,F-59,cx,F-57.4);c.quadraticCurveTo(cx-rx*1.5,F-59,cx+f*1.2,F-58-ry*2.4);c.fill()};fl_(2.6,3.4,'#ff9a3a');fl_(1.7,2.5,'#ffcf6a');fl_(.8,1.4,'#fff6d8');p.r(cx-.6,F-58.6,1.2,1.2,'#6a8aff')}
 p.glow(cx,F-60,14,'#ffd27a',.5);p.glow(cx,F-56,80,'#ffb54a',.45);soft(p,cx,F-34,34,4,.28,'255,180,74');
 drop(p,cx+8.5,F-59.5,17,23,.4);frameArt(p,cx+10,F-58,14,20,'#3a3045','#c9a24a');p.ell(cx+17,F-50.5,3.2,3.4,'#a87a5a');p.r(cx+13.8,F-54.6,6.4,2,'#d8d4cf');p.poly([[cx+12,F-39],[cx+13,F-46],[cx+21,F-46],[cx+22,F-39]],'#7b5ba3');p.r(cx+10.4,F-57.6,13.2,.5,'#fff1c8');p.poly([[cx+19,F-58],[cx+22,F-58],[cx+24,F-55],[cx+24,F-53]],'#101014');/* a black ribbon */
 box(p,cx-22,F-45,9,11,'#8ab0c8',{r:2.5});p.r(cx-20.6,F-43,1.4,7,'#d8eefa');[[0,0,'#f2f2f2'],[4,-2,'#f4d0e0'],[-3,-3,'#ffffff'],[1,-6,'#f4d0e0'],[-4,1,'#ffffff']].forEach(([dx,dy,c])=>{p.r(cx-18+dx*.5,F-47+dy,.6,3-dy,'#3d6a48');for(const [a,b] of [[-1.6,0],[1.6,0],[0,-1.6],[0,1.6]])p.ell(cx-18+dx+a,F-49+dy+b,1.2,1.2,c);p.r(cx-18.4+dx,F-49.4+dy,1,1,'#f2b84b')});p.r(cx-25,F-35.4,2,1,'#f2f2f2')}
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
export function drawOfficeWall(p,{W,H=90,t=0,now=null,chair=true}){const cx=W/2,wide=W>=230,narrow=W<170;
 /* the wall: warm paint with a faint pattern, a picture rail, and wood panelling below */
 p.grad(0,0,W,H,[[0,'#3a3346'],[.6,'#4a4152'],[1,'#3e3646']]);
 for(let x=3;x<W;x+=9)for(let y=8;y<62;y+=9)p.alpha(.07,()=>p.r(x+((y/9)%2)*4.5,y,1,1,'#f2e6d0'));
 tex(p,'plaster',0,0,W,66,1);
 for(let x=((cx%52)+52)%52;x<W;x+=52){p.r(x,10,.8,56,'rgba(0,0,0,.22)');p.r(x+.8,10,.6,56,'rgba(255,255,255,.08)')}
 p.r(0,0,W,3,'#231f2c');p.r(0,3,W,1,'#5a5068');p.r(0,4,W,3,'#362f44');grad(p,0,7,W,5,'rgba(0,0,0,.3)','rgba(0,0,0,0)');p.r(0,9,W,.8,'#5e546c');
 for(const lx of [cx-W*.3,cx+W*.3]){box(p,lx-9,3.4,18,3,'#d8d2c4',{r:1});p.r(lx-7,6,14,.8,'#fffbe8');beam(p,[[lx-8,7],[lx+8,7],[lx+22,48],[lx-22,48]],7,48,'#ffe4b0',.09)}
 p.grad(0,66,W,H-66,[[0,'#6a4a32'],[1,'#4e3524']]);
 for(let x=4;x<W;x+=26){box(p,x,71,22,H-72,'#5e412c',{r:1});p.r(x+1.5,72.5,19,.6,'#7a5638');panel(p,x+2,74,18,H-77,'#63452f',2)}tex(p,'wood',0,66,W,H-66,1);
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
 {const kx=cx+(narrow?(chair?24:0):38),ky=narrow&&!chair?15:17,r=7.2,d=now||new Date(),hh=d.getHours()%12+d.getMinutes()/60,mm=d.getMinutes()+d.getSeconds()/60,ss=d.getSeconds()+(d.getMilliseconds?d.getMilliseconds()/1000:0);
  p.ell(kx,ky+1,r+1,r+1,'#00000033');p.ell(kx,ky,r+1,r+1,'#2b2735');p.ell(kx,ky,r,r,'#f3ead3');p.ell(kx-1,ky-1,r-2,r-2,'#fbf4e4');
  for(let k=0;k<12;k++){const a=k/12*Math.PI*2,L=k%3?1:1.8;for(let q=0;q<L;q+=.5)p.px(kx+Math.sin(a)*(r-1-q),ky-Math.cos(a)*(r-1-q),'#3a3346')}
  const hand=(ang,len,col,w)=>{const c=p.c;c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(kx,ky);c.lineTo(kx+Math.sin(ang)*len,ky-Math.cos(ang)*len);c.stroke();c.restore()};
  hand(hh/12*Math.PI*2,r*.5,'#2a241c',1.1);hand(mm/60*Math.PI*2,r*.78,'#2a241c',.75);hand(Math.floor(ss)/60*Math.PI*2,r*.85,'#c0392b',.35);p.ell(kx,ky,.8,.8,'#c0392b')}

 /* ---- the bookcase: books, his binders, a trophy and the model plane ---- */
 const bx=narrow?W-38:cx+(wide?50:44),bw=narrow?36:wide?58:Math.min(58,W-bx-4),by=16,bh=49;
 if(bx+10<W){bookshelf(p,bx,by+bh+1,bw,bh+1,{V:[cx,H*.45],col:'#5a3d28',seed:2,doors:false});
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
 {const ly=66;credenza(p,-6,ly+30,W+12,30,{col:'#6a482e',doors:Math.max(3,Math.round(W/44)),feet:false});
  if(!narrow){const kx=wx+ww*.3;box(p,kx-2,ly-14,13,14,'#2b2b33',{r:1.2});p.r(kx,ly-12,9,3,'#3a3a44');p.r(kx+6,ly-11.4,2,1,(sin(t*3)>0)?'#ff3b3b':'#7a1f1f');box(p,kx+1.5,ly-6,6,6,'#f4f1ea',{r:.8});p.r(kx+7.5,ly-4.6,1.4,2.6,'#f4f1ea');p.r(kx+2,ly-5,5,1,'#5a3a22');
   for(let i=0;i<3;i++){const k=(t*.5+i/3)%1;p.alpha((1-k)*.45,()=>p.ell(kx+4.5+Math.sin(t*2+i*2)*1.2*k,ly-7-k*12,.9+k*1.3,.9+k*.9,'#f4f1ea'))}
   box(p,kx+15,ly-2,14,2,'#f4f1ea',{flat:1});box(p,kx+16,ly-3.4,13,1.4,'#fff6dc',{flat:1});box(p,kx+17,ly-4.6,12,1.2,'#efe9dc',{flat:1})}
  const pxl=narrow?W-10:bx+bw+(wide?6:4);if(pxl<W-4)plant(p,Math.min(pxl+6,W-8),ly+1,.9,'#b5643a');
  else plant(p,bx-6,ly+1,.75,'#3e7fb8')}
 /* his chair, tall buttoned leather: it frames Juan, who is drawn by the page in front of it */
 if(chair)execChair(p,cx,104,{col:'#4a2a20',s:1.12});
}

/* ================= THE REVIEW AND INTERVIEW SCENE =================
   One picture: the room (Juan's office, or the operations room on level 2), Juan in his chair from the
   waist up and his desk in front. W and H are world units of the whole canvas. */
export function drawJuanScene(p,{W,H=150,t=0,now=null,level=1,talk=false,still=false,lang='es'}){
 const c=p.c,cx=W/2,narrow=W<200,es=lang==='es',T=H-(narrow?36:40),js=narrow?1.46:1.55;
 if(level===2)drawOpsWall(p,{W,H,t,now,lang,T});
 else{const k=narrow?1.12:1.22,floor=96*k;
  grad(p,0,floor-8,W,H-floor+8,'#4a3224','#2e1f18');for(let x=((cx%22)+22)%22-22;x<W;x+=22)p.r(x,floor-4,.8,H-floor+4,'rgba(0,0,0,.3)');tex(p,'wood',0,floor-8,W,H-floor+8,1);
  c.save();c.scale(k,k);drawOfficeWall(p,{W:W/k,H:100,t,now,chair:false});c.restore();
  grad(p,0,floor,W,8,'rgba(0,0,0,.4)','rgba(0,0,0,0)')}
 /* Juan's chair, Juan, the desk, and his hands over the edge of it */
 const dw=Math.min(narrow?W-8:214,W-8),dx=cx-dw/2,V=[cx,H*.35],back=T-4.2,fy=back+23.8*js;
 execChair(p,cx,fy+1,{col:'#4a2a20',s:narrow?.98:1.04});
 const juan=()=>{c.save();c.translate(cx,fy);c.scale(js,js);drawCharacter(p,'juan',0,0,{t,seated:true,pose:talk?'desktalk':'desk',talk,expr:talk?'neutral':'smile',still,shadow:false,id:'iv-juan'});c.restore()};
 juan();
 box(p,dx+8,T+6,dw-16,H-T-9,'#3a261a',{r:.6});
 desk(p,dx,H-3,dw,{h:H-3-T,col:'#5e3a26',V});
 p.clip(cx-40,0,80,T-1.4,juan);
 /* on the desk: the lit lamp, the telephone, stamped papers, the leather folder and his coffee */
 const lx=dx+(narrow?13:24);tableLamp(p,lx,T-1,{col:'#2e6a50',s:narrow?1:1.25,glow:narrow?28:40});
 const paper=(x,y,w,ink,round)=>{p.poly([[x+2,y-3.2],[x+w+2,y-3.2],[x+w,y],[x,y]],'#f4efe0');p.r(x,y,w,.7,'#b9ae98');for(let i=0;i<3;i++)p.r(x+4+i*.4,y-2.5+i*.8,w*.5,.35,'#8a8478');
  c.save();c.strokeStyle=ink;c.lineWidth=.55;c.beginPath();if(round)c.ellipse(x+w-3,y-1.6,2.6,1.3,0,0,Math.PI*2);else c.rect(x+w-6,y-2.6,5.4,2);c.stroke();c.restore()};
 if(!narrow){paper(dx+42,T-.6,20,'#2e7d4f',false);paper(dx+45,T-1.6,20,'#c0392b',true)}
 /* the folder lies in front of him, open a little, with its stitching and a brass corner */
 {const fx=cx-15;p.poly([[fx+3,T-3.6],[fx+27,T-3.6],[fx+30,T],[fx,T]],'#6a2f28');p.r(fx,T,30,1.3,'#3c1a16');for(let x=fx+3;x<fx+28;x+=2)p.r(x,T-.8,1,.35,'#d8a878');p.poly([[fx+24,T-3.6],[fx+27,T-3.6],[fx+28,T-2.2],[fx+26,T-2.2]],'#d8a848')}
 {const ex=dx+dw-(narrow?17:46);paper(ex-(narrow?14:26),T-.8,narrow?12:19,'#c0392b',true);
  soft(p,ex+8,T-.4,11,1.6,.4);box(p,ex,T-5,16,4.6,'#25252d',{r:1.2});for(let i=0;i<6;i++)p.r(ex+7+(i%3)*2.6,T-4.2+(i>2)*1.5,1.4,.8,'#c9ccd3');box(p,ex-1,T-7.6,18,2.8,'#16161c',{r:1.4});p.r(ex,T-7.2,16,.6,'#5a5a68');cable(p,ex+16,T-4,ex+19,T-1,2)}
 if(!narrow){cup(p,dx+dw-20,T-.8,t);box(p,dx+dw-66,T-3,7,2.4,'#5a3a28',{r:.8});p.r(dx+dw-64,T-6.4,3,3.6,'#8a5a32');p.ell(dx+dw-62.5,T-6.8,2,1.3,'#a86a3a')}
 /* the bronze name plate on the front of the desk */
 {const name='JUAN · '+(level===2?'OPERATIONS':'EXPORT MANAGER'),fs=narrow?6:6.6,w=name.length*fs*.54+12,x=cx-w/2,y=T+10;
  drop(p,x,y,w,fs+6,.4);box(p,x-1.4,y-1.4,w+2.8,fs+8.8,'#6a4a22',{r:1.4});grad(p,x,y,w,fs+6,'#c9974a','#7a5224');p.r(x,y,w,.7,'#f6d898');p.r(x,y+fs+5.2,w,.8,'#4a3014');
  for(const sx of [x+2.4,x+w-3.4])rivet(p,sx,y+(fs+6)/2-.5,'#e8c478');p.text(name,cx+.4,y+3.4,'#f8e4b0',fs,undefined,'center');p.text(name,cx,y+2.9,'#2a1a08',fs,undefined,'center')}
}

/* level 2: the operations room, with the day's departures, the routes, the Incoterms and the consoles */
export function drawOpsWall(p,{W,H=150,t=0,now=null,lang='es',T=H-40}){
 const c=p.c,cx=W/2,narrow=W<200,es=lang==='es',floor=T+8;
 /* figures must read at a glance: a plain monospaced face on the boards and the poster */
 const MONO="'IBM Plex Mono',monospace",say=(s,x,y,col,size,align)=>p.text(s,x,y,col,size,MONO,align);
 p.grad(0,0,W,floor,[[0,'#182436'],[.55,'#28384e'],[1,'#1e2a3c']]);tex(p,'plaster',0,0,W,floor,.8);
 for(let x=((cx%46)+46)%46;x<W;x+=46){p.r(x,6,.8,floor-10,'rgba(0,0,0,.3)');p.r(x+.8,6,.5,floor-10,'rgba(255,255,255,.07)')}
 p.r(0,0,W,3,'#10161f');p.r(0,3,W,1,'#4a607c');
 for(const lx of [cx-W*.3,cx+W*.3]){box(p,lx-12,3,24,3,'#dfe8ee',{r:1});beam(p,[[lx-10,6],[lx+10,6],[lx+28,60],[lx-28,60]],6,60,'#cfe6ff',.09);p.glow(lx,7,26,'#d8ecff',.2)}
 grad(p,0,floor,W,H-floor,'#232c3a','#141922');tex(p,'concrete',0,floor,W,H-floor,1);p.r(0,floor,W,1,'#5a6c84');
 /* the departures board */
 {const bw=narrow?Math.min(66,cx-6):112,bh=narrow?33:56,x=narrow?3:Math.max(4,cx-166),y=8,fs=narrow?4.2:5.4;
  drop(p,x,y,bw,bh,.45);box(p,x-2,y-2,bw+4,bh+4,'#2b3342',{r:1.6});p.r(x,y,bw,bh,'#0b0d12');
  say(es?'SALIDAS · CARGA':'DEPARTURES · CARGO',x+3,y+2,'#f2c84b',fs);
  const blink=Math.floor(t/3)%2,rows=[['SA812','MIA','21:00',blink?'BOARDING':'ON TIME'],['AF240','JFK','22:30','BOOKED'],['CC118','LAX','23:15','FULL'],['CB305','ATL','00:40','ON TIME'],['SA907','IAH','01:20','DELAYED']].slice(0,narrow?4:5);
  rows.forEach((r,i)=>{const yy=y+(narrow?8.6:12)+i*(narrow?5.8:8.4),col=r[3]==='FULL'||r[3]==='DELAYED'?'#ff6a5e':r[3]==='BOARDING'?'#7fe08a':'#f2c84b';
   p.r(x+2,yy+fs+.8,bw-4,.4,'#232833');(narrow?[[r[0],0],[r[1],.36],[r[3],.57]]:[[r[0],0],[r[1],.24],[r[2],.42],[r[3],.63]]).forEach(([v,a],k,all)=>say(v,x+3+a*(bw-5),yy,k===all.length-1?col:'#e8e2cc',narrow?3.8:fs-.4))});
  sh(p,.07,()=>p.poly([[x+4,y],[x+bw*.3,y],[x+4,y+bh]],'#ffffff'))}
 /* the route map with the planes on their way */
 {const mw=narrow?44:66,mh=narrow?26:35,mx=narrow?4:cx-46,my=narrow?47:12;
  if(narrow||mx>=Math.max(4,cx-166)+114){drop(p,mx,my,mw,mh,.4);box(p,mx-2,my-2,mw+4,mh+4,'#2b3342',{r:1.2});p.r(mx,my,mw,mh,'#153150');
   clip(p,mx,my,mw,mh,()=>worldMap(p,mx,my,mw,mh));
   const b=[mx+.3*mw,my+.56*mh];[[.26,.38],[.5,.22],[.18,.3],[.76,.24],[.86,.7]].forEach(([a,d],i)=>{const ex=mx+a*mw,ey=my+d*mh,qx=(b[0]+ex)/2,qy=Math.min(b[1],ey)-6;
    c.save();c.setLineDash([1,1]);c.strokeStyle='#8f2c45';c.lineWidth=.45;c.beginPath();c.moveTo(...b);c.quadraticCurveTo(qx,qy,ex,ey);c.stroke();c.restore();p.ell(ex,ey,.9,.9,'#c62828');
    const k=(t*.12+i*.23)%1,u=1-k;p.r(u*u*b[0]+2*u*k*qx+k*k*ex-.8,u*u*b[1]+2*u*k*qy+k*k*ey-.6,1.8,1.2,'#ffffff')});
   p.ell(b[0],b[1],1.5,1.5,'#f2b84b');p.text('BOG',b[0]+2,b[1]+.5,'#10202c',narrow?3:3.8)}}
 /* the Incoterms poster, large enough to read */
 {const w=narrow?Math.min(52,cx-20):66,x=narrow?W-w-3:cx+28,y=narrow?8:10,h=narrow?47:56,fs=narrow?4:4.8;
  drop(p,x,y,w,h,.45);box(p,x-2,y-2,w+4,h+4,'#8a6238',{r:1});p.r(x,y,w,h,'#f3ead3');const m=x+w/2;let yy=y+2.5;
  const line=(s,col,size=fs,gap=1.6)=>{say(s,m,yy,col,size,'center');yy+=size+gap};
  line('INCOTERMS 2020','#8f2c45',fs+(narrow?.6:1.4),2.4);line(es?'Cualquier modo':'Any mode','#1f5f94');line('EXW FCA CPT CIP','#2a241c');line('DAP DPU DDP','#2a241c');line(es?'Solo mar y río':'Sea & inland water','#1f5f94');line('FAS FOB CFR CIF','#2a241c');line(es?'Aéreo: nunca FOB':'Air: never FOB','#b02a20',fs,0)}
 /* the clock with the player's time */
 {const kx=narrow?cx-2:cx+112,ky=narrow?11:18,r=narrow?6:9,d=now||new Date();if(narrow?cx>74:kx+r<W){clock(p,kx,ky,t,r+1);p.ell(kx,ky,r-1,r-1,'#f4f1ea');
  const hand=(a,l,col,w)=>{c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(kx,ky);c.lineTo(kx+Math.sin(a)*l,ky-Math.cos(a)*l);c.stroke();c.restore()};
  hand((d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,r*.5,'#2a241c',1.2);hand(d.getMinutes()/60*Math.PI*2,r*.75,'#2a241c',.8);hand(d.getSeconds()/60*Math.PI*2,r*.8,'#c0392b',.4)}}
 if(!narrow){/* rate screen, filing cabinets and the two consoles with their bookings */
  {const x=cx+106,y=36,w=56;if(x+w<W-2){box(p,x-2,y-2,w+4,34,'#20242c',{r:1.4});p.r(x,y,w,30,'#0e1c16');['RATE MIA 2.05','SPACE 1,240 KG','COLD ROOM: YES','CUT-OFF 18:00'].forEach((s,i)=>say(s,x+3,y+2.5+i*6.4,'#a7e3b0',4.6));if((t*1.4)%1<.55)p.r(x+3,y+28,3,.8,'#a7e3b0');p.glow(x+w/2,y+15,30,'#38d0a0',.1)}}
  fileCabinet(p,cx+170,floor,30,52,{col:'#7a8294'});fileCabinet(p,cx-188,floor,28,44,{col:'#7a8294'});
  for(const [x,side] of [[cx-108,0],[cx+116,1]]){opsConsole(p,x,floor+4,62,{t,screens:2,seed:side*3.1});officeChair(p,x+(side?20:-20),floor+16,{col:side?'#3a4a6a':'#4a3a58',s:.9})}
  {const x=cx-135,y=floor-48;box(p,x,y,52,14,'#141a22',{r:1});for(let i=0;i<3;i++){const on=((t*.7+i*.0)%4)>i;if(on)say('BK-4821'+(3+i)+' OK',x+3,y+1.5+i*4.1,'#7fe08a',3.6)}}
  plant(p,cx+206,floor+2,1.1,'#3e7fb8',t)}
}

/* a cargo plane for the airport shots */
/* dir -1: nose to the left (as parked at the gates); dir 1: nose to the right */
export function drawPlane(p,x,y,s=1,dir=-1){if(dir>0){p.c.save();p.c.translate(2*x+51*s,0);p.c.scale(-1,1);drawPlane(p,x,y,s,-1);p.c.restore();return}p.r(x,y,46*s,7*s,'#f4f1ea');p.r(x+3*s,y-2*s,8*s,3*s,'#f4f1ea');p.poly([[x+40*s,y],[x+48*s,y-10*s],[x+51*s,y-10*s],[x+47*s,y]],'#e0577a');
 p.r(x,y+4*s,46*s,1*s,'#e0577a');p.poly([[x+16*s,y+5*s],[x+34*s,y+5*s],[x+26*s,y+10*s],[x+12*s,y+10*s]],'#c9ccd3');for(let i=4;i<38;i+=4)p.r(x+i*s,y+2*s,1*s,1*s,'#5a6a80');p.r(x+50*s,y-10*s,1*s,1*s,'#ff3b3b')}
