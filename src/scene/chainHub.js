/* scene/chainHub.js — fondo del menú de la cadena exportadora: el recorrido general de una exportación,
   de izquierda a derecha, sin atarlo a un producto. Mismo motor y misma escala que el aeropuerto del menú
   principal (scene.js): el cielo con su día de cinco minutos, las nubes y la lluvia.
   Izquierda: el campo de cultivos y la planta de proceso con sus silos y su muelle de carga.
   Centro: el centro logístico con el patio de contenedores, su grúa pórtico y una apiladora.
   Derecha: la aduana con su escáner y su báscula, y el puerto con un buque portacontenedores y sus grúas.
   Proporciones: todo se dibuja a escala con la profundidad (upmAt da unidades por metro en cada altura);
   las personas solo un poco más grandes que la realidad para que se lean, y siempre en aceras, muelles o
   plataformas, nunca encima de un vehículo. Lo que se mueve se ordena por profundidad antes de dibujarlo.
   El clima es al azar: largos ratos secos, a veces llovizna o aguacero; después el suelo queda mojado y
   aparecen charcos en lugares distintos cada vez, que se van secando. */
import {LAMPS} from '../cinematics/art/relight.js';
import {store} from '../core/store.js';
import {B,BG,LG,dk,glow,hq,lt,shd,cone,wkr,pen,sceneT} from './hd.js';
import {forklift as forkArt,cow,dog,bird} from '../cinematics/art/actors.js';
import {R,lerp,skyCol,setSky,skyCycle,mountains,cloud,weather,upmAt,hdPlane,WP} from './scene.js';
const S=Math.sin,C2=Math.cos,fr=x=>x-Math.floor(x),cx=()=>store.cx,PI2=Math.PI*2;
const hash=n=>{n=(n<<13)^n;return ((n*(n*n*15731+789221)+1376312589)&0x7fffffff)/0x7fffffff};
let NN=0;const FAILED={};const nt=(c,k=.65)=>lerp(c,'#1d2333',NN*k);
const poly=(col,pts)=>{const c=cx();c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(hq(x),hq(y)):c.moveTo(hq(x),hq(y)));c.closePath();c.fill()};
const ell=(col,x,y,rx,ry)=>{const c=cx();c.fillStyle=col;c.beginPath();c.ellipse(hq(x),hq(y),Math.max(.5,hq(rx)),Math.max(.5,hq(ry)),0,0,PI2);c.fill()};
const line=(col,w,pts)=>{const c=cx();c.strokeStyle=col;c.lineWidth=Math.max(1,hq(w));c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(hq(x),hq(y)):c.moveTo(hq(x),hq(y)));c.stroke()};
function sign(txt,x,y,size,col,bg){const c=cx();c.save();c.font=`${Math.max(6,hq(size))}px 'Pixelify Sans',monospace`;const w=c.measureText(txt).width/store.HU;
 B(dk(bg,.35),x-1.2,y-1,w+2.4,size+1.6);B(bg,x-.8,y-.7,w+1.6,size+1);B(lt(bg,.18),x-.8,y-.7,w+1.6,.3);c.fillStyle=col;c.textBaseline='top';c.fillText(txt,hq(x),hq(y-.1));
 if(NN>.4)glow(x+w/2,y+size/2,w*.7,col,.25*NN);c.restore();return w}
const CC=['#c8453a','#2f6da8','#3f8a55','#e08a2e','#8a8f96','#e9ecef','#7a4b8c','#2a9a9a','#b8892e','#355070'];

/* ---------- people: a little larger than life so they read, never larger than the trucks around them ---------- */
function ppl(x,gy,pal,f,flip,o={}){const u=upmAt(gy),P=WP[pal]||WP.k0,crew=pal==='a'||pal==='b'||pal==='c';
 wkr(x,gy,Math.max(1.78*u*1.22,7/store.HU),{top:nt(o.top||P.c,.6),pants:nt(P.p,.6),skin:nt(P.s,.45),hair:P.h,helmet:crew?nt(P.h,.5):o.helmet||null,vest:crew?nt(P.v,.5):o.vest||null,cap:o.cap||null,walk:o.still?0:f*1.57||.01,flip,arms:o.arms||null,seed:pal.charCodeAt(0)+pal.length})}
/* ---------- vehicles at true scale ---------- */
/* a shipping container from the side: corrugated walls, frame, corner castings, doors at one end */
function cont(x,gy,L,h,col,doorsRight=true){const c=nt(col,.6),top=gy-h;
 BG([[0,lt(c,.1)],[1,dk(c,.22)]],x,top,L,h);
 const step=Math.max(.5,L/24);for(let k=x+step*.6;k<x+L-.4;k+=step){B(dk(c,.2),k,top+.3,Math.min(.2,step*.35),h-.6);B(lt(c,.12),k+Math.min(.2,step*.35),top+.3,Math.min(.12,step*.2),h-.6)}
 B(lt(c,.25),x,top-.3,L,.3);B(dk(c,.5),x,top,L,.25);B(dk(c,.5),x,gy-.28,L,.28);B(dk(c,.45),x,top,.32,h);B(dk(c,.45),x+L-.32,top,.32,h);
 if(h>1.6){for(const [a,b] of [[x,top],[x+L-.5,top],[x,gy-.5],[x+L-.5,gy-.5]])B(dk(c,.6),a,b,.5,.5)}
 if(L>6){const dx=doorsRight?x+L-L*.13:x+.35;B(dk(c,.28),dx,top+.35,L*.11,h-.7);for(const k of [.035,.075])B(lt(c,.3),dx+L*k,top+.45,Math.max(.12,L*.006),h-.9);
  B(lt(c,.55),doorsRight?x+L*.22:x+L*.5,top+h*.3,L*.2,Math.max(.3,h*.12));B(lt(c,.4),doorsRight?x+L*.22:x+L*.5,top+h*.5,L*.12,Math.max(.2,h*.07))}}
/* a Colombian-style long-hood tractor with a container chassis. o: {col, cab, reefer} (col null = empty chassis) */
function truck(x,gy,dir,o={}){const u=upmAt(gy),f=dir>0,L=19.3*u,xr=f?x-L/2:x+L/2;
 const P=(c,a,y,w,h)=>B(c,f?xr+a*u:xr-(a+w)*u,gy-(y+h)*u,w*u,h*u),cab=nt(o.cab||'#c8453a',.55);
 shd(x,gy,L*.55,.55*u,.42);
 /* trailer chassis and the container */
 P(nt('#2a2d33'),0,1.05,12.6,.28);P(nt('#3a3d44'),.6,.55,.5,.5);P(nt('#3a3d44'),10.2,.55,.2,.6);
 if(o.col){const cl=12.2,cxL=f?xr+.2*u:xr-(.2+cl)*u;cont(cxL,gy-1.33*u,cl*u,2.6*u,o.col,!f);
  if(o.reefer){P(nt('#b9bec4'),11.4,1.6,.9,2);for(let k=0;k<4;k++)P(nt('#6c7078'),11.5,1.9+k*.42,.7,.14)}}
 /* tractor: frame, sleeper, cab, long hood, grille, bumper, stacks, tank, mirrors */
 P(nt('#2a2d33'),12,.75,7.2,.35);P(nt('#5a5f68'),12.2,1.1,1,.18);
 P(cab,13.1,1.15,1.8,2.75);P(dk(cab,.15),13.1,1.15,1.8,.25);P(lt(cab,.18),13.1,3.75,1.8,.15);
 P(cab,14.9,1.15,1.9,2.6);P(nt('#9ec7df',.7),15.8,2.6,.85,.95);P(lt(nt('#9ec7df',.7),.4),15.85,3.3,.3,.2);P(dk(cab,.25),15.65,1.3,.06,2.3);
 poly(cab,[[f?xr+16.8*u:xr-16.8*u,gy-2.85*u],[f?xr+19*u:xr-19*u,gy-2.55*u],[f?xr+19*u:xr-19*u,gy-1.05*u],[f?xr+16.8*u:xr-16.8*u,gy-1.05*u]]);
 P(lt(cab,.2),16.9,2.6,1.9,.15);P(nt('#d9dde2',.4),18.85,1.15,.2,1.35);for(let k=0;k<5;k++)P(nt('#8a8f96',.4),18.88,1.3+k*.24,.14,.08);
 P(nt('#d9dde2',.4),18.6,.6,.75,.45);P(nt('#f2f2ee',.3),18.9,1.65,.22,.3);P(nt('#e08a2e',.4),17.2,2.45,.25,.15);
 P(nt('#c9ced4',.4),14.65,1.2,.16,3.6);P(nt('#8a8f96'),14.6,4.6,.26,.12);P(nt('#c9ced4',.4),15.1,.65,1.4,.5);P(dk(nt('#c9ced4',.4),.2),15.1,.65,1.4,.1);
 P(nt('#2a2d33'),16.75,2.7,.12,.9);P(nt('#1b1c21'),16.45,3.2,.3,.45);P(nt('#1b1c21'),14.3,.3,.18,.85);P(nt('#1b1c21'),.05,.3,.18,.8);
 /* wheels with rims */
 for(const a of [1.4,2.5,12.9,14,17.9]){const wx=f?xr+a*u:xr-a*u,r=.52*u;ell('#141519',wx,gy-r,r,r);ell(nt('#7a7f88',.4),wx,gy-r,r*.48,r*.48);ell(nt('#c9ced4',.4),wx-r*.12,gy-r-r*.12,r*.16,r*.16)}
 if(NN>.3){const hx=f?xr+19.1*u:xr-19.1*u;glow(hx,gy-1.8*u,3.2*u,'#fff3c4',.65*NN);glow(xr,gy-1.2*u,1.4*u,'#ff4a3a',.5*NN);
  cx().save();cx().globalCompositeOperation='lighter';cx().globalAlpha=.16*NN;cx().fillStyle=LG(hx,0,hx+(f?14:-14)*u,0,[[0,'#fff1c8'],[1,'rgba(0,0,0,0)']]);cx().beginPath();cx().moveTo(hq(hx),hq(gy-1.9*u));cx().lineTo(hq(hx+(f?14:-14)*u),hq(gy-2.6*u));cx().lineTo(hq(hx+(f?14:-14)*u),hq(gy+.6*u));cx().lineTo(hq(hx),hq(gy-1.2*u));cx().fill();cx().restore()}}
/* a pick-up */
function pickup(x,gy,dir,col){const u=upmAt(gy),f=dir>0,L=5.3*u,xr=f?x-L/2:x+L/2,P=(c,a,y,w,h)=>B(c,f?xr+a*u:xr-(a+w)*u,gy-(y+h)*u,w*u,h*u),c=nt(col,.55);
 shd(x,gy,L*.55,.4*u,.38);P(c,0,.45,5.3,.75);P(c,2.2,1.2,1.6,.7);P(nt('#9ec7df',.7),2.9,1.3,.8,.5);P(lt(c,.2),0,1.15,2.2,.12);P(nt('#d9dde2',.4),5.1,.5,.25,.35);
 for(const a of [1,4.2]){const wx=f?xr+a*u:xr-a*u,r=.38*u;ell('#141519',wx,gy-r,r,r);ell(nt('#9aa0a6',.4),wx,gy-r,r*.45,r*.45)}
 if(NN>.3)glow(f?xr+5.3*u:xr-5.3*u,gy-.9*u,2.4*u,'#fff3c4',.55*NN)}
/* a small forklift carrying a pallet of export boxes */
function forklift(x,gy,dir,lift,load=true){const u=upmAt(gy);shd(x,gy,2.2*u,.35*u,.35);forkArt(pen(),x,gy,Math.max(3.4*u,9),{f:dir,lift:Math.min(.9,lift*.45),load:load?'pallet':null,t:sceneT(),dist:x,color:nt('#e7b12d',.5),driver:{seed:9}})}
/* a pallet stack of export boxes */
function pallet(x,gy,u,rows=2,cols=3){B(nt('#8a6a42'),x,gy-.2*u,cols*.62*u,.2*u);for(let k=0;k<rows;k++)for(let j=0;j<cols;j++){const bx=x+j*.62*u,by=gy-.2*u-(k+1)*.5*u;B(nt(k%2?'#c4955a':'#cfa266'),bx+.02*u,by,.58*u,.48*u);B(nt('#e8cf9c'),bx+.26*u,by,.06*u,.48*u);B(nt('#9b7444'),bx+.02*u,by+.44*u,.58*u,.04*u)}}

/* ---------- trees: layered crowns with light and shadow; eucalyptus taller and lighter ---------- */
function tree(x,gy,h,kind,haze=0){const hz=lerp('#7d93a8','#33503f',.3),c0=nt(lerp(kind?'#4f7d54':'#3d6b43',hz,haze),.75),tr=nt(lerp('#6b5a46',hz,haze),.7);
 const w=kind?h*.24:h*.34;B(tr,x-Math.max(.25,h*.04),gy-h*.42,Math.max(.5,h*.08),h*.42);if(kind)B(dk(tr,.2),x+h*.02,gy-h*.62,Math.max(.3,h*.04),h*.25);
 ell(dk(c0,.22),x+w*.12,gy-h*.56,w,h*(kind?.4:.33));ell(c0,x-w*.1,gy-h*.64,w*.86,h*(kind?.36:.3));ell(lt(c0,.14),x-w*.28,gy-h*.74,w*.52,h*(kind?.22:.18));
 ell(lt(c0,.28),x-w*.36,gy-h*.8,w*.22,h*.08);if(h>5){ell(dk(c0,.3),x+w*.45,gy-h*.5,w*.35,h*.14)}}

/* ---------- the sky ---------- */
function sky(W,H,HZ,C,n,tt){
 BG([[0,C.a],[.7,C.b],[1,lt(C.b,.25)]],0,0,W,HZ+1);
 if(n>.3){cx().globalAlpha=(n-.3)*1.4;for(let i=0;i<70;i++){const sx=(i*137.5)%W,sy=(i*71.3)%(HZ*.8);if((tt*2+i)%7>.4)R('#fff',sx,sy,1,1)}cx().globalAlpha=1}
 if(store.skyT>=0&&store.skyT<.5){const k=store.skyT/.45,sx=W*(.3+.15*k),sy=HZ-20-k*(HZ+8);glow(sx,sy,55,'#ffe2a8',.3*(1-k*.4));glow(sx,sy,16,'#fff4cc',.6);cx().fillStyle=k<.2?'#ffd59a':'#fffbea';cx().beginPath();cx().arc(hq(sx),hq(sy),Math.max(2,hq(4.6)),0,PI2);cx().fill()}
 if(n>.4){const mx=W*.78,my=HZ*.28;glow(mx,my,22,'#cfd8ff',.18);cx().fillStyle='#eef0f8';cx().beginPath();cx().arc(hq(mx),hq(my),Math.max(2,hq(3.4)),0,PI2);cx().fill()}
 const w=hubWx(tt);for(let i=0;i<6+Math.round(w.cloud*4);i++){const cw=[26,36,20,30,42,24,34,28,40,22][i],cy=[10,22,7,28,16,34,12,25,4,19][i]*(HZ/80),sp=[3,2,4,2.5,1.6,3.4,2.2,2.8,1.8,3][i];const x=((tt*sp+i*W/3.1)%(W+90))-50;cloud(x,cy,cw,(.92-n*.55)*(i<6?1:w.cloud),n,w.cloud*.6)}
 if(w.cloud>0){cx().save();cx().globalAlpha=.3*w.cloud;BG([[0,'#5a6270'],[1,'rgba(90,98,112,0)']],0,0,W,HZ);cx().restore()}
 const bt=tt%46;if(bt<16){for(let i=0;i<5;i++){const bx=W+10-bt*(W+20)/16-(i%2)*5+i*3,by=HZ*.3+i*3+(i%2)*2,up=Math.floor(tt*6+i)%2;R('#2b2733',bx,by,1,1);R('#2b2733',bx-1,by-up,1,1);R('#2b2733',bx+1,by-up,1,1)}}
 /* seagulls gliding over the port */
 for(let k=0;k<3;k++){const gx=W*.7+S(tt*.21+k*2.1)*W*.18,gy=HZ-14-k*5+S(tt*.6+k)*2,fl=Math.floor(tt*3+k)%3;const c=n>.4?'#c9ced8':'#ffffff';R(c,gx,gy,1,1);R(c,gx-1,gy-(fl?1:0),1,1);R(c,gx+1,gy-(fl?1:0),1,1);R(c,gx-2,gy-(fl===2?1:0),1,1);R(c,gx+2,gy-(fl===2?1:0),1,1)}
 /* a cargo plane climbing out of the airport behind the port, every 70 seconds */
 const pt=(tt%70)/26;if(pt<1){const px=W*1.02-pt*(W*1.15),py=HZ-8-pt*(HZ*.62);try{hdPlane(px,py,-.075,'#2f6da8',false,false,.13,0)}catch(e){}
  if(n>.35){if(Math.floor(tt*2)%2)glow(px+1,py-1,2.5,'#ff5a4a',.8)}}}

/* ---------- mountains, forested foothills and the plain (still layer) ---------- */
function hills(W,HZ,C,n){const M=mountains(W);
 for(let x=0;x<W;x++){R(C.m1,x,HZ-M.a[x]-6,1,M.a[x]+6);B(lt(C.m1,.12),x,HZ-M.a[x]-6,1,.6)}
 /* rock and gullies on the far slopes */
 for(let i=0;i<60;i++){const x=hash(i*13)*W,a=M.a[Math.min(M.a.length-1,Math.round(x))]||0;if(a<8)continue;const y=HZ-6-a*(.35+hash(i*7)*.5);B(lerp(C.m1,'#2a2f40',.12),x,y,1.4,.5);B(lerp(C.m1,'#ffffff',.07),x-.4,y-.4,1,.4)}
 for(let x=0;x<W;x++){const a=M.a[x],f=(S(x*.05)+S(x*.021+1.3)*.8+S(x*.13)*.3+2.1)/4.2,fh=a*(.3+.4*f);B(lerp(C.m1,'#33503f',.32-n*.2),x,HZ-6-fh,1,fh);B(lerp(C.m1,'#2a4434',.24-n*.14),x,HZ-6-fh*.45,1,fh*.45)}
 for(let x=0;x<W;x++){const tb=3+M.b[x]*.25;R(C.m2,x,HZ-tb+2,1,tb)}
 cx().globalAlpha=.32-n*.22;BG([[0,'rgba(255,255,255,0)'],[1,lt(C.b,.35)]],0,HZ-40,W,40);cx().globalAlpha=1;
 /* a line of trees along the foothills, small and hazy, with a couple of farmhouses between them */
 for(let x=1;x<W*.62;x+=2.6){if(hash(Math.round(x*7))>.78)continue;const h=3+hash(Math.round(x*3))*2.2;tree(x,HZ+.4,h,hash(Math.round(x*11))>.6?1:0,.45)}
 for(const fx of [.05,.19,.33]){const x=W*fx;B(nt('#efe8da',.7),x,HZ-2.2,4,2.6);poly(nt('#a9533c',.7),[[x-.5,HZ-2],[x+2,HZ-3.8],[x+4.5,HZ-2]]);B(nt('#6b4a32',.6),x+1.6,HZ-1.4,.8,1.8)}}
function mist(W,HZ,C,n,tt){const M=mountains(W);
 for(let k=0;k<5;k++){const x0=((k*W*.27+tt*(.6+k*.15))%(W+80))-40,cy=HZ-(M.a[Math.max(0,Math.min(M.a.length-1,Math.round(x0)))]||0)*.5-6;cx().save();cx().globalAlpha=(.22-n*.12)*(k%2?.8:1);BG([[0,'rgba(255,255,255,0)'],[.5,lerp('#ffffff',C.b,.3)],[1,'rgba(255,255,255,0)']],x0-30,cy-2,60,4,false);cx().restore()}}
function plain(W,HZ,C,n){const G=C.g,BAY=W*.6;R(G,0,HZ,W,12);
 const fields=[[0,.14,'#7fa35c'],[.14,.27,'#c2b25e'],[.27,.4,'#6f9a55'],[.4,.52,'#a9b866'],[.52,BAY/W,'#7c9e5a']];
 fields.forEach(([a,b,c])=>{B(nt(c,.75),W*a,HZ+.6,W*(b-a),3.4);for(let y=HZ+1;y<HZ+4;y+=.7)B(nt(dk(c,.1),.75),W*a,y,W*(b-a),.25);B(nt(lt(c,.15),.75),W*a,HZ+.6,W*(b-a),.3)});
 /* the town on the left, with its church and lights */
 const tx=W*.1;for(let k=0;k<9;k++){const bx=tx+k*3.4-12,bh=2+hash(k*7)%3;B(nt(['#d9cbb2','#e6dccb','#cdbb9c'][k%3],.7),bx,HZ-bh+.6,3,bh);B(nt('#b5533c',.7),bx-.3,HZ-bh,3.6,.8);B(nt('#6b5a46',.5),bx+.9,HZ-bh+1.6,.6,.6);if(n>.4&&k%2)B('#f2d27a',bx+1,HZ-bh+1.6,.8,.7)}
 B(nt('#efe6d4',.7),tx+2,HZ-8,2.6,8.6);B(nt('#efe6d4',.7),tx+.4,HZ-4,6,4.6);poly(nt('#8f3d2c',.7),[[tx+1.8,HZ-8],[tx+3.3,HZ-11],[tx+4.8,HZ-8]]);B(nt('#6b4a32',.5),tx+3,HZ-6.6,.6,.9);
 if(n>.4){glow(tx+3.3,HZ-6,6,'#f2d27a',.35*n);B('#f2d27a',tx+2.8,HZ-6.4,1,1)}
 /* windbreaks of eucalyptus and native trees across the fields */
 [[HZ+1,1],[HZ+4.6,1.35]].forEach(([gy,s],r)=>{for(let x=-2+r*3;x<BAY-4;x+=4.6*s){if(hash(Math.round(x*3+r*77))>.8)continue;tree(x,gy,(4.2+hash(Math.round(x))*3)*s,hash(Math.round(x*5+r))>.45?1:0,.12)}});
 /* the sea: a bay that opens to the right, with the far shore */
 const sy=HZ-.5,sh=17;BG([[0,nt('#7fb0c9',.8)],[1,nt('#3d7896',.8)]],BAY,sy,W-BAY,sh);for(let y=sy+2;y<sy+sh;y+=2.2)B(nt('#8fc0d6',.8),BAY,y,W-BAY,.2);
 poly(nt('#6f9a55',.75),[[BAY-6,HZ],[BAY+10,HZ],[BAY+2,sy+sh],[BAY-6,sy+sh]]);B(nt('#d8cba5',.6),BAY+2,sy+1,8,.6);
 /* the far shore: low hills and the silhouette of the other terminal */
 for(let x=W*.8;x<W;x+=1)B(nt('#5d7a8a',.7),x,HZ-1.6-S(x*.08)*1.2,1,2+S(x*.08)*1.2);for(let k=0;k<5;k++)B(nt('#7a8a96',.7),W*.84+k*4,HZ-4,.5,3.4);
 if(n>.4){for(let k=0;k<6;k++)B('#f2d27a',W*.83+k*3.2,HZ-1.2,.5,.5)}}
function sea(W,HZ,C,n,tt){const BAY=W*.6,sy=HZ-.5,sh=17;
 for(let i=0;i<40;i++){const gx=BAY+8+hash(i*5)*(W-BAY-8),gy=sy+1+hash(i*9)*(sh-2),ph=fr(tt*.25+hash(i));if(ph<.5)B(nt(n>.4?'#9fb3d0':'#e6f2f8',.4),gx+S(tt+i)*.5,gy,1.6+hash(i)*1.4,.3)}
 if(n>.35){cx().save();cx().globalCompositeOperation='lighter';cx().globalAlpha=.25*n;for(let k=0;k<6;k++)B('#f2d27a',W*.83+k*3.2,HZ+1+S(tt*2+k)*.3,.5,3);cx().restore()}
 const shx=W*.93-fr(tt/160)*W*.25;B(nt('#2a3448',.7),shx,HZ+1.4,11,1.2);B(nt('#e9ecef',.7),shx+.6,HZ-.2,2,1.6);for(let k=0;k<5;k++)B(nt(CC[k*2%CC.length],.7),shx+3+k*1.5,HZ+.6,1.4,.8)}

/* the ground: fields on the left, pavement with its marks on the right */
function ground(W,H,HZ,C,n){BG([[0,nt('#7aa35b',.72)],[1,nt('#5d8a48',.72)]],0,HZ+10,W*.62,H-HZ-10);
 for(let i=0;i<220;i++){const x=hash(i*3)*W*.32,y=HZ+28+hash(i*7)*(H-HZ-46);B(nt(hash(i)>.5?'#6c9550':'#8bb067',.72),x,y,1.1,.35)}
 const P0=W*.31;BG([[0,nt('#aeada7',.65)],[1,nt('#8e8c86',.65)]],P0,HZ+17,W-P0,H-17-HZ-17);
 /* slabs, cracks, patches, oil stains, drains and painted lanes */
 for(let y=HZ+19;y<H-18;y+=3+((y*7)%3)){B(nt('#9d9b95',.65),P0,y,W-P0,.18)}
 for(let i=0;i<70;i++){const x=P0+hash(i*17)*(W-P0),y=HZ+19+hash(i*29)*(H-HZ-38),k=hash(i*41);
  if(k<.35)line(nt('#7f7d78',.65),.18,[[x,y],[x+1.2,y+.4],[x+2,y+.2]]);else if(k<.55)ell(nt('#5f5e5a',.7),x,y,1.6+k*2,.35+k*.3);else if(k<.68){B(nt('#9a988f',.65),x,y,3,1.2);B(nt('#b6b4ad',.65),x,y,3,.15)}else if(k<.76){B(nt('#4a4b4f'),x,y,1.4,.5);for(let j=0;j<3;j++)B(nt('#2a2b2f'),x+.2+j*.4,y+.1,.2,.3)}}
 for(let x=P0+4;x<W;x+=8)B(nt('#e6e2d4',.55),x,HZ+30,4,.3);for(let x=P0+4;x<W;x+=8)B(nt('#e6e2d4',.55),x,HZ+58.5,4,.3);
 B(nt('#e2c34b',.5),P0,HZ+17.6,W-P0,.3);B(nt('#e2c34b',.5),P0,H-18.4,W-P0,.3);
 /* a hedge with shrubs where the fields meet the pavement */
 for(let y=HZ+18;y<H-18;y+=1.8){ell(nt('#3f6a3a',.75),P0-.6,y,1.3,1);ell(nt('#567f4a',.75),P0-1,y-.4,.7,.5)}}

/* ---------- production: crop rows, a small barn, the processing plant with silos and its dock ---------- */
const plantGeo=(W,HZ)=>{const gy=HZ+46,u2=upmAt(gy),x0=W*.02,x1=W*.31,hB=11*u2,top=gy-hB,sw=4.4*u2,sh=13*u2,sxs=[0,1,2].map(k=>x0+1+k*(sw+.9*u2)),sx2=sxs[2]+sw,bx=sx2+2.4*u2;
 return {gy,u2,x0,x1,hB,top,sw,sh,sxs,sx2,bx,chx:bx+(x1-bx)*.74,dy:gy-1.6*u2}};
function fields(W,HZ,n){const x1f=W*.3;{/* rows of crops running into the distance, plant by plant */
  for(let r=0;r<7;r++){const y=HZ+11+r*2.35,sz=.45+r*.12;B(nt(r%2?'#6b5238':'#7a5e40',.72),0,y+1.2,x1f,.6);
   for(let x=(r*1.3)%2;x<x1f;x+=1.2+r*.18){const c=nt(hash(Math.round(x*9+r))>.5?'#3f7a3c':'#4a8a42',.72);ell(dk(c,.2),x+.1,y+1,sz*1.1,sz*.7);ell(c,x,y+.8,sz,sz*.62);B(lt(c,.25),x-sz*.4,y+.5,sz*.4,sz*.2)}}
  B(nt('#b9a682',.7),0,HZ+27.6,x1f,.9);for(let x=0;x<x1f;x+=2.4)B(nt('#a38f6c',.7),x,HZ+27.9,1,.25);
  /* a small barn with a water tank */
  const bx0=W*.235,by=HZ+12;B(nt('#b84a36',.6),bx0,by-4,6,4);poly(nt('#7a3424',.6),[[bx0-.5,by-4],[bx0+3,by-6.4],[bx0+6.5,by-4]]);B(nt('#efe6d4',.6),bx0+2.3,by-2.6,1.4,2.6);for(let k=0;k<3;k++)B(nt('#efe6d4',.6),bx0+.4+k*2,by-4,.15,4);
  B(nt('#8e99a2'),bx0+7.4,by-6.6,.25,6.6);B(nt('#8e99a2'),bx0+9,by-6.6,.25,6.6);ell(nt('#cfd5da',.6),bx0+8.3,by-7.2,1.6,1.3);B(nt('#b9bec4',.6),bx0+6.7,by-7.2,3.2,1.2)}}
function tractor(W,HZ,n,tt){{/* a tractor working the rows, with its dust */
  const t=fr(tt/38),gy=HZ+25.2,u=upmAt(gy),tx=6+(t<.5?t*2:2-t*2)*(W*.2),dir=t<.5?1:-1,X=a=>tx+a*dir*u;shd(tx,gy,2.4*u,.3*u,.3);
  B(nt('#3f8a55',.6),Math.min(X(-1.6),X(1.4)),gy-1.5*u,3*u,.9*u);B(nt('#3f8a55',.6),Math.min(X(-1.6),X(-.2)),gy-2.6*u,1.4*u,1.2*u);B(nt('#9ec7df',.6),Math.min(X(-1.4),X(-.4)),gy-2.45*u,1*u,.7*u);B(nt('#2a2d33'),Math.min(X(.9),X(1)),gy-2.4*u,.12*u,.9*u);
  ell('#141519',X(-1),gy-.75*u,.75*u,.75*u);ell(nt('#e7b12d',.5),X(-1),gy-.75*u,.32*u,.32*u);ell('#141519',X(1.1),gy-.45*u,.45*u,.45*u);ell(nt('#e7b12d',.5),X(1.1),gy-.45*u,.18*u,.18*u);
  for(let k=0;k<5;k++){const v=fr(tt*.7+k/5);cx().save();cx().globalAlpha=.22*(1-v)*(1-n*.7);ell('#d8c8a0',X(-2.2-v*5),gy-.4*u-v*1.2,(.5+v*1.2)*u,(.35+v*.4)*u);cx().restore()}}}
function production(W,HZ,C,n,tt,L){const SS=L!==1,LL=L!==0;
 /* the processing plant */
 const {gy,u2,x0,x1,hB,top,sw,sh,sxs,sx2,bx,chx,dy}=plantGeo(W,HZ);
 if(SS){shd((x0+x1)/2,gy+.6,(x1-x0)*.55,2,.35);
  /* silos: ribbed walls, conical roofs, a ladder and the catwalk */
  sxs.forEach(sx=>{const c=nt('#cfd5da',.6);BG([[0,dk(c,.16)],[.3,lt(c,.18)],[.6,c],[1,dk(c,.3)]],sx,gy-sh,sw,sh,false);for(let y=gy-sh+1;y<gy;y+=1.2)B(dk(c,.14),sx,y,sw,.18);
   poly(lt(c,.05),[[sx-.2,gy-sh],[sx+sw/2,gy-sh-2*u2],[sx+sw+.2,gy-sh]]);poly(dk(c,.12),[[sx+sw/2,gy-sh-2*u2],[sx+sw+.2,gy-sh],[sx+sw*.6,gy-sh]]);
   B(nt('#6c7078'),sx+sw*.78,gy-sh,.12,sh);B(nt('#6c7078'),sx+sw*.92,gy-sh,.12,sh);for(let y=gy-sh+.5;y<gy;y+=.7)B(nt('#6c7078'),sx+sw*.78,y,sw*.14+.12,.1);
   B(nt('#8a8f96'),sx+sw/2-.15,gy-sh-2.4*u2,.3,.6);B(nt('#5a5f68'),sx+sw*.3,gy-2.2*u2,sw*.4,2.2*u2);B(nt('#3a3d44'),sx+sw*.36,gy-1.6*u2,sw*.28,1.2*u2)});
  B(nt('#8e99a2'),sxs[0],gy-sh-2.2*u2-.5,sx2-sxs[0],.4);for(let x=sxs[0];x<sx2;x+=1.2)B(nt('#8e99a2'),x,gy-sh-2.2*u2-1.4,.1,1);B(nt('#8e99a2'),sxs[0],gy-sh-2.2*u2-1.4,sx2-sxs[0],.12);
  /* the conveyor truss from the silos to the building */
  const cy0=gy-sh-1.2*u2,cy1=top+1.4;line(nt('#6c7078'),.55,[[sx2-.6,cy0],[bx+3,cy1]]);line(nt('#6c7078'),.2,[[sx2-.6,cy0+1.2],[bx+3,cy1+1.2]]);
  for(let k=0;k<=6;k++){const t=k/6,qx=sx2-.6+(bx+3-sx2+.6)*t,qy=cy0+(cy1-cy0)*t;line(nt('#6c7078'),.12,[[qx,qy],[qx+((bx+3-sx2)/6)*.5,qy+1.2+(cy1-cy0)/12]])}
  /* the building: walls with panels, a saw-tooth roof with skylights, the sign on its own band */
  const wall=nt('#e3ded3',.62);BG([[0,lt(wall,.05)],[1,dk(wall,.14)]],bx,top,x1-bx,hB);for(let x=bx;x<x1;x+=1.2)B(dk(wall,.06),x,top,.25,hB);B(dk(wall,.2),bx,top+hB*.42,x1-bx,.25);
  for(let x=bx;x<x1-.5;x+=4.6){poly(nt('#9aa5ad',.6),[[x,top],[x,top-3.2],[x+4.6,top]]);poly(nt('#7e8a93',.6),[[x,top-3.2],[x+.6,top-3.2],[x+4.6,top]]);B(n>.35?'#ffe3a0':nt('#bcd6e6',.7),x+.25,top-2.9,.6,2.7)}
  B(nt('#2f4766',.4),bx+1.5,top+1,(x1-bx)*.62,3.4);sign('PLANTA DE PROCESO',bx+2.6,top+1.6,2.2,'#ffffff','#355070');
  for(let x=bx+(x1-bx)*.68;x<x1-2.5;x+=3.4){const lit=n>.35;B(lit?'#ffe3a0':nt('#9ec7df',.9),x,top+1.2,2.6,2.2);B(nt('#6c7078'),x,top+2.2,2.6,.15);if(lit)glow(x+1.3,top+2.3,4,'#ffd98a',.3)}
  /* the chimney with its red bands and a ladder */
  B(nt('#b7b2aa'),chx,top-13,1.8,13);B(dk(nt('#b7b2aa'),.2),chx+1.2,top-13,.6,13);for(const k of [1,4,7])B(nt('#c8453a'),chx,top-13+k,1.8,1);B(nt('#6c7078'),chx-.3,top-13.4,2.4,.5);for(let y=top-12;y<top;y+=.8)B(nt('#6c7078'),chx+1.9,y,.4,.1);
  /* the dock: platform, three bays with roll-up doors, bumpers and lamps, pallets waiting */
  B(nt('#9aa0a6',.6),bx,dy,x1-bx,1.6*u2);B(nt('#f2b84b',.5),bx,dy,x1-bx,.3);for(let x=bx+1;x<x1;x+=2)B(nt('#5a5f68'),x,dy+.4,.5,.6);
  for(let k=0;k<3;k++){const dx=bx+2+k*((x1-bx-4)/3),dw=(x1-bx-4)/3-2;B(nt('#3a4252',.4),dx,top+hB*.46,dw,dy-(top+hB*.46));
   if(k!==1)for(let y=top+hB*.46+.3;y<dy;y+=.65)B(nt('#8a939b',.6),dx,y,dw,.25);else{B(n>.35?'#ffe3a0':nt('#4a5466',.4),dx+.3,top+hB*.46+.3,dw-.6,dy-top-hB*.46-.3);pallet(dx+.6,dy,u2*.8,2,3)}
   B(nt('#1b1c21'),dx-.5,dy-1.2,.5,1.2);B(nt('#1b1c21'),dx+dw,dy-1.2,.5,1.2);if(n>.35){glow(dx+dw/2,top+hB*.44,3,'#fff3c4',.5);cone(dx+dw/2,top+hB*.44,1,6,dy-top-hB*.44,'#ffe9b0',.12*n)}}
  pallet(x1-6*u2*.8,dy,u2*.8,3,3)}
 if(LL){/* steam from the chimney: soft puffs that grow, drift with the wind and fade */
  const wind=.6+S(tt*.05)*.4;for(let k=0;k<9;k++){const v=fr(tt/9+k/9),px=chx+.9+v*v*14*wind+S(tt*.7+k)*.6,py=top-13.4-v*10-S(v*3)*1.5,r=1.1+v*4.2;
   cx().save();cx().globalAlpha=.55*(1-v)*(v<.08?v/.08:1)*(1-n*.35);const g=cx().createRadialGradient(hq(px-r*.3),hq(py-r*.3),0,hq(px),hq(py),Math.max(1,hq(r)));g.addColorStop(0,n>.4?'#c9cbd6':'#ffffff');g.addColorStop(.6,n>.4?'#9a9cab':'#e8e9ee');g.addColorStop(1,'rgba(220,222,230,0)');cx().fillStyle=g;cx().beginPath();cx().arc(hq(px),hq(py),Math.max(1,hq(r)),0,PI2);cx().fill();cx().restore()}
  /* boxes riding the conveyor */
  const cy0=gy-sh-1.2*u2,cy1=top+1.4;for(let k=0;k<6;k++){const v=fr(tt/7+k/6),qx=sx2-.6+(bx+3-(sx2-.6))*v,qy=cy0+(cy1-cy0)*v;B(nt('#c4955a'),qx-.3,qy-.75,.6,.5)}}}
/* the animals of the farm: cows and a horse grazing behind the plant's fence, hens' place taken by pigeons, the farm dog */
function fauna(W,HZ,n,tt){const u=W*.3,p=pen(),herd=[[.165,54,'cow',1],[.265,56,'horse',-1],[.205,61,'cow',-1],[.06,62,'cow',1]];
 for(const [fx,dy,kind,f] of herd){const gy=HZ+dy,h=2.1*upmAt(gy);shd(W*fx,gy,h*.6,h*.09,.3);cow(p,W*fx,gy,h,{t:tt+fx*40,kind,f,act:'graze',coat:n>.4?nt(kind==='horse'?'#8a5230':'#eee8de',.55):undefined})}
 for(let i=0;i<5;i++)if(n<.5)bird(p,u*.3+i*3.2,HZ+59+(i%2),3,{t:tt,seed:i*3,f:i%2?1:-1});
 const k=fr(tt/28),dx=W*.02+(k<.5?k*2:2-k*2)*u*.75,gy=HZ+63.5;dog(p,dx,gy,1.1*upmAt(gy),{t:tt,f:k<.5?1:-1,act:'trot',dist:dx,seed:4,breed:'lab'})}
/* the moving part of the plant: forklift and staff, ordered by depth with the rest */
function productionLive(W,HZ,tt,out){const {gy,x1,bx,dy}=plantGeo(W,HZ);
 /* a truck waiting at the dock, in front of the forklift's lane */
 out.push([gy+2.4,()=>cached('dockTruck',()=>truck(bx-2,gy+2.4,1,{col:'#2f6da8',cab:'#e9ecef'}))]);
 const fp=fr(tt/11),fx=bx+5+(fp<.5?fp*2:2-fp*2)*(x1-bx-12);out.push([dy,()=>forklift(fx,dy,fp<.5?1:-1,fp<.5?1.1:.15,fp<.5)]);
 out.push([dy,()=>ppl(x1-4,dy,'sup',0,true,{still:true})]);
 const pw=fr(tt/26),px=W*.04+pw*(W*.2);out.push([gy+5.2,()=>ppl(px,gy+5.2,'k1',Math.floor(tt*4)%4,false)])}

/* ---------- logistics: warehouse, container yard, gantry crane and a reach stacker ---------- */
function logistics(W,HZ,C,n,tt,L){const x0=W*.33,x1=W*.62,gy=HZ+21,top=gy-12;
 if(L===0){const wall=nt('#d9dde2',.62);
  BG([[0,lt(wall,.04)],[1,dk(wall,.14)]],x0,top,x1-x0,12);for(let x=x0;x<x1;x+=1)B(dk(wall,.06),x,top,.22,12);B(dk(wall,.2),x0,top+5,x1-x0,.2);
  poly(nt('#8e99a2',.6),[[x0-1,top],[x0+2,top-2.6],[x1-2,top-2.6],[x1+1,top]]);for(let x=x0+3;x<x1-3;x+=5)B(n>.35?'#ffe3a0':nt('#c4d4de',.7),x,top-2.2,2.4,.8);
  /* the office block with its windows */
  B(nt('#f2f2ee',.55),x0,top-4,9,16);for(let r=0;r<4;r++)for(let k=0;k<3;k++){const lit=n>.35&&hash(r*7+k)>.3;B(lit?'#ffe3a0':nt('#8ab4cc',.8),x0+1+k*2.7,top-3+r*3.4,2,2)}
  sign('CENTRO LOGÍSTICO',x0+11,top+1.2,2.2,'#ffffff','#2f6da8');
  for(let k=0;k<5;k++){const dx=x0+12+k*((x1-x0-14)/5);B(nt('#3a4252',.4),dx,gy-5.5,3.6,5.5);for(let y=gy-5.2;y<gy;y+=.7)B(nt('#8a939b',.6),dx,y,3.6,.22);B(nt('#f2b84b',.5),dx-.3,gy-6,4.2,.3)}
  /* light masts */
  for(let k=0;k<3;k++){const mx=x0+6+k*(x1-x0-12)/2;B(nt('#8e99a2'),mx,HZ+1,.5,24);B(nt('#8e99a2'),mx-1.6,HZ+1,3.7,.7);for(let j=0;j<3;j++)B(nt('#e9ecef',.4),mx-1.4+j*1.2,HZ+1.6,.8,.5)}
  /* container rows, back to front, at true scale */
  const rows=[[HZ+27,2],[HZ+33.5,3],[HZ+40.5,3]];
  rows.forEach(([ry,hgt],ri)=>{const u=upmAt(ry),Lc=12.2*u*.78,h=2.6*u*.78;for(let k=0,x=x0+1+((ri*5)%4);x<x1-Lc*.55;k++,x+=Lc+(k%2?2.6:.3)){const hh=1+((k*7+ri*3)%hgt);for(let j=0;j<hh;j++)cont(x,ry-j*h,Lc,h,CC[(k*3+j*5+ri*7)%CC.length],(k+j)%2===0)}})}
 if(L===1&&n>.35){for(let k=0;k<3;k++){const mx=x0+6+k*(x1-x0-12)/2;glow(mx+.2,HZ+2,6,'#fff3c4',.55);cone(mx+.2,HZ+2.5,2,26,24,'#ffe9b0',.08*n)}}}
function logisticsLive(W,HZ,tt,n,out){const x0=W*.33,x1=W*.62;
 /* the rubber-tyred gantry crane over the middle rows */
 const by=HZ+41.5,gu=upmAt(by),gh=20*gu,gw=24*gu,g0=x0+3+(S(tt/16)*.5+.5)*(x1-x0-gw-6);
 out.push([by,()=>{const col=nt('#e7b12d',.5),dkc=dk(col,.22);
  for(const lx of [g0,g0+gw]){B(col,lx,by-gh,1.2,gh);B(dkc,lx+.8,by-gh,.4,gh);for(let y=by-gh+2;y<by-2;y+=3)line(dkc,.12,[[lx,y],[lx+1.2,y+2.6]]);B('#16171b',lx-.8,by-1.3,2.8,1.3);ell(nt('#5a5f68'),lx+.6,by-.65,.5,.5)}
  B(col,g0,by-gh,gw+1.2,1.8);B(dkc,g0,by-gh+1.8,gw+1.2,.3);for(let x=g0+1;x<g0+gw;x+=2)line(dkc,.12,[[x,by-gh+.2],[x+1,by-gh+1.6]]);
  const tx=g0+gw*.5+S(tt/5)*gw*.25;B(nt('#3a3d44'),tx-1.6,by-gh+1.8,3.6,1.6);B(nt('#9ec7df',.6),tx-1.2,by-gh+2.1,1.2,.8);
  const ly=by-gh+4+(S(tt/3.2)*.5+.5)*(gh*.45);B(nt('#2a2d33'),tx-.8,by-gh+3.4,.1,ly-(by-gh+3.4));B(nt('#2a2d33'),tx+.8,by-gh+3.4,.1,ly-(by-gh+3.4));B(nt('#2a2d33'),tx-2.6,ly,5.6,.4);
  const cl=12.2*gu*.78;cont(tx-cl/2,ly+.4+2.6*gu*.78,cl,2.6*gu*.78,'#c8453a');if(n>.35){glow(tx,by-gh+3.6,4,'#fff3c4',.5);cone(tx,by-gh+3.8,1,9,gh-5,'#ffe9b0',.12*n)}
  if(Math.floor(tt*2)%2)glow(g0+.6,by-gh-.2,1.4,'#ffb340',.7)}]);
 /* the front row of the yard, in front of the gantry crane */
 out.push([HZ+48,()=>cached('yardFront',()=>{const ry=HZ+48,u=upmAt(ry),Lc=12.2*u*.78,h=2.6*u*.78;for(let k=0,x=x0+4;x<x1-Lc*.55;k++,x+=Lc+(k%2?2.6:.3)){const hh=1+((k*7+9)%2);for(let j=0;j<hh;j++)cont(x,ry-j*h,Lc,h,CC[(k*3+j*5+21)%CC.length],(k+j)%2===0)}})]);
 /* a reach stacker shuttling at the front of the yard */
 const ry=HZ+51,ru=upmAt(ry),rp=fr(tt/22),rx=x0+4+(rp<.5?rp*2:2-rp*2)*(x1-x0-20),rd=rp<.5?1:-1;
 out.push([ry,()=>{const f=rd>0,X=a=>f?rx+a*ru:rx-a*ru,P=(c,a,y,w,h)=>B(c,f?rx+a*ru:rx-(a+w)*ru,ry-(y+h)*ru,w*ru,h*ru),col=nt('#e08a2e',.5);shd(rx+2*ru*rd,ry,5*ru,.4*ru,.35);
  P(col,0,.5,5.6,1.3);P(dk(col,.2),0,.5,5.6,.3);P(nt('#3a3d44'),3.4,1.8,1.8,1.7);P(nt('#9ec7df',.6),3.6,2.3,1.3,.9);
  const ang=-.35;cx().save();cx().translate(hq(X(1)),hq(ry-2*ru));cx().rotate(f?ang:-ang+Math.PI);B(col,0,-.5*ru,8*ru,1*ru);B(dk(col,.25),0,.2*ru,8*ru,.3*ru);cx().restore();
  const ex=X(1)+(f?1:-1)*C2(ang)*8*ru,ey=ry-2*ru+S(ang)*8*ru;B(nt('#2a2d33'),ex-1.6*ru,ey,3.2*ru,.4*ru);if(rp<.5)cont(ex-3.1*ru,ey+.4*ru+2.6*ru*.78,6.1*ru,2.6*ru*.78,'#2a9a9a');
  for(const a of [1,4.4]){const wx=X(a),r=.6*ru;ell('#141519',wx,ry-r,r,r);ell(nt('#9aa0a6',.4),wx,ry-r,r*.45,r*.45)}}]);
 /* a worker walking along the yard's walkway */
 const wy=HZ+55,wp=fr(tt/30);out.push([wy,()=>ppl(x0+2+wp*(x1-x0-4),wy,'a',Math.floor(tt*4)%4,false)])}

/* ---------- the port: quay, a container ship and two ship-to-shore cranes ---------- */
const CRANES=W=>[[W*.7,0],[W*.865,1]];
function port(W,HZ,C,n,tt,L){const qx=W*.6,qy=HZ+17,sx0=qx+6,sx1=W+30,wl=qy-1.4,su=upmAt(qy-2);
 if(L===0){/* the ship: hull with plating, bow with anchor and name, white line, red bottom */
  const fb=7*su,deck=wl-fb;poly(nt('#25344d',.65),[[sx0,deck-1.2],[sx1,deck],[sx1,wl],[sx0+6,wl]]);B(nt('#a8352e',.6),sx0+5.2,wl-1.1,sx1-sx0,1.1);B(nt('#e9ecef',.6),sx0+.6,deck-.2,sx1-sx0,.4);
  for(let x=sx0+8;x<sx1;x+=5.5*su)B(nt('#1d2a40',.65),x,deck+.4,.15,fb-1.5);for(let x=sx0+9;x<sx0+30;x+=2.2)ell(nt('#9ec7df',.6),x,deck+1.6,.25,.25);
  B(nt('#1b1c21'),sx0+2.6,deck+1.2,.8,1.6);B(nt('#3a3d44'),sx0+2.4,deck+2.6,1.3,.4);
  cx().save();cx().fillStyle=nt('#f2f2ee',.5);cx().font=`${Math.max(5,hq(1.6))}px 'Pixelify Sans'`;cx().textBaseline='top';cx().fillText('MV ANDINA',hq(sx0+6),hq(deck+.8));cx().restore();
  /* bow mast, cargo bays with lashing bridges, the deckhouse, bridge wings, radar mast and funnel */
  B(nt('#e9ecef',.6),sx0+1,deck-5,.25,4);B(nt('#e9ecef',.6),sx0+.4,deck-3.6,1.4,.2);
  const bridgeX=sx0+(sx1-sx0)*.62,ch=2.6*su*.95,cl=6.1*su;
  for(let k=0,x=sx0+5;x<sx1-2;k++,x+=cl+.35){if(x>bridgeX-1&&x<bridgeX+9)continue;const hh=3+((k*5)%3);B(nt('#6c7078'),x-.3,deck-hh*ch-.6,.2,hh*ch+.6);for(let j=0;j<hh;j++)cont(x,deck-j*ch,cl,ch,CC[(k*3+j*7)%CC.length],j%2===0)}
  const bh=12*su;B(nt('#f2f2ee',.6),bridgeX,deck-bh,8,bh);B(dk(nt('#f2f2ee',.6),.12),bridgeX+6,deck-bh,2,bh);for(let r=0;r<5;r++){B(nt('#3a5068',.5),bridgeX+.5,deck-bh+1.2+r*2.1,6.5,.7);if(n>.35)for(let k=0;k<5;k++)if(hash(r*9+k)>.4)B('#ffe3a0',bridgeX+.7+k*1.3,deck-bh+1.25+r*2.1,.9,.6)}
  B(nt('#f2f2ee',.6),bridgeX-1.6,deck-bh,11.2,.7);B(nt('#3a5068',.5),bridgeX-1.4,deck-bh+.15,10.8,.35);
  B(nt('#e9ecef',.6),bridgeX+3.4,deck-bh-4.4,.35,4.4);B(nt('#e9ecef',.6),bridgeX+2,deck-bh-3.2,3.2,.25);B(nt('#d9dde2',.6),bridgeX+2.4,deck-bh-4.8,2.4,.4);
  B(nt('#c8453a',.6),bridgeX+8.6,deck-bh-3,2.6,bh*.55);B(nt('#f2f2ee',.6),bridgeX+8.6,deck-bh-1.6,2.6,.6);B(nt('#1b1c21'),bridgeX+8.6,deck-bh-3.4,2.6,.5);
  ell(nt('#e08a2e',.5),bridgeX+4.2,deck-bh*.35,2,.7);B(nt('#e9ecef',.6),bridgeX+2.2,deck-bh*.35-.9,4,.2);
  /* the strip of water between the hull and the quay, and the mooring lines */
  B(nt('#2d5e78',.7),qx,wl,W-qx,.8);for(let x=qx;x<W;x+=3)B(nt('#5d8ea8',.7),x,wl+.2,1.4,.15);
  for(const [a,b] of [[sx0+4,qx+3],[sx0+12,qx+8],[bridgeX+6,bridgeX+2]])line(nt('#d8cba5',.5),.12,[[a,deck+1],[b,qy-1.5]]);
  /* the quay: concrete edge, fenders, bollards, crane rails */
  B(nt('#b9b6ae',.6),qx,qy-1.2,W-qx,2.6);B(nt('#d2cfc7',.6),qx,qy-1.2,W-qx,.3);B(nt('#6f6c66',.6),qx,qy+1.1,W-qx,.6);
  for(let x=qx+2;x<W;x+=6){B(nt('#1b1c21'),x,qy-1,1,1.8);B(nt('#3a3d44'),x+3,qy-1.8,.7,.8);ell(nt('#3a3d44'),x+3.35,qy-1.8,.5,.25)}
  for(const ry of [qy+3.2,qy+10.4]){B(nt('#6f6c66',.6),qx,ry,W-qx,.3);B(nt('#c9c7bf',.6),qx,ry-.1,W-qx,.1)}
  /* the cranes: box-truss legs, portal and sill beams, machinery house, lattice boom, A-frame with forestays */
  CRANES(W).forEach(([c0,ci])=>{const base=qy+10.4,cu=upmAt(base),ht=34*cu,gau=12*cu,col=nt(ci?'#c8453a':'#e9ecef',.5),leg=nt(ci?'#9a2f28':'#b9bec4',.5),dl=dk(leg,.25);
   for(const lx of [c0,c0+gau]){B(leg,lx,base-ht,1.3,ht);B(dl,lx+.9,base-ht,.4,ht);for(let y=base-ht+1;y<base-2;y+=3.4){line(dl,.15,[[lx,y],[lx+1.3,y+3.4]]);line(dl,.15,[[lx+1.3,y],[lx,y+3.4]])}B(nt('#3a3d44'),lx-.8,base-1.6,2.9,1.2);for(let k=0;k<3;k++)ell('#141519',lx-.3+k*1,base-.35,.4,.4)}
   B(col,c0-.4,base-ht*.42,gau+2.1,1.4);B(dl,c0-.4,base-ht*.42+1.4,gau+2.1,.3);B(col,c0-.4,base-ht,gau+2.1,2);
   for(let x=c0;x<c0+gau;x+=1.6)line(dl,.14,[[x,base-ht*.42],[x+.8,base-ht*.42+1.4]]);
   B(nt('#f2f2ee',.5),c0+gau*.25,base-ht-3.4,gau*.6,3.4);B(dk(nt('#f2f2ee',.5),.15),c0+gau*.25,base-ht-.7,gau*.6,.7);for(let k=0;k<4;k++)B(nt('#6c7078'),c0+gau*.3+k*1.6,base-ht-2.6,.9,.5);
   const at=base-ht-12,am=c0+gau*.5;poly(leg,[[c0+.5,base-ht],[am-.5,at],[am+.5,at],[c0+gau+.8,base-ht]]);poly(nt(ci?'#b83a32':'#d2d6db',.5),[[c0+2.2,base-ht],[am-.2,at+2],[am+.2,at+2],[c0+gau-1,base-ht]]);
   for(let k=0;k<4;k++)B(k%2?'#f2f2ee':'#c8453a',am-.5,at-1.2+k*.6,1,.6);
   const bL=c0-22,bR=c0+gau+20,by=base-ht-.6;B(col,bL,by-1.6,bR-bL,.5);B(col,bL,by+.4,bR-bL,.5);for(let x=bL;x<bR-1.4;x+=1.4)line(dl,.14,[[x,by+.4],[x+.7,by-1.1],[x+1.4,by+.4]]);
   line(dl,.16,[[am,at],[bL+1,by-1.6]]);line(dl,.16,[[am,at],[bL+12,by-1.6]]);line(dl,.16,[[am,at],[bR-1,by-1.6]]);
   B(nt('#e9ecef',.5),c0+gau+1.4,base-ht-1.4,.4,ht*.4);for(let y=base-ht+1;y<base-ht*.6;y+=.9)B(nt('#e9ecef',.5),c0+gau+1.4,y,.9,.1)})}
 if(L===1){CRANES(W).forEach(([c0,ci])=>{const base=qy+10.4,cu=upmAt(base),ht=34*cu,gau=12*cu,by=base-ht-.6,am=c0+gau*.5,at=base-ht-12;
   /* the trolley takes a container from the ship and lowers it onto the truck below */
   const ph=fr(tt/18+ci*.5),out=c0-18,inn=c0+gau*.5,tr=ph<.35?ph/.35:ph<.5?1:ph<.85?1-(ph-.5)/.35:0,trx=out+(inn-out)*tr;
   const tu=upmAt(base+1.4),cl0=12.2*cu*.62,ch0=2.6*cu*.62,full=Math.max(2,(base+1.4-1.33*tu)-(by+3.1+.45+ch0)),drop=ph<.35?2:ph<.5?2+(ph-.35)/.15*(full-2):ph<.6?full-(ph-.5)/.1*(full-2):2,carry=ph<.47;
   B(nt('#2a2d33'),trx-1.6,by+.9,3.2,1.2);B(nt('#3a5068',.5),trx-1.2,by+2.1,2.4,1);B(nt('#9ec7df',.6),trx-.9,by+2.3,1.8,.5);
   const sy=by+3.1+drop;B(nt('#2a2d33'),trx-1.2,by+3.1,.1,drop);B(nt('#2a2d33'),trx+1.1,by+3.1,.1,drop);B(nt('#e7b12d',.5),trx-2.8,sy,5.6,.45);
   if(carry){cont(trx-cl0/2,sy+.45+ch0,cl0,ch0,CC[(Math.floor(tt/18)+ci*3)%CC.length])}
   if(n>.35){glow(trx,by+2.6,3,'#fff3c4',.55);cone(trx,by+3,1.4,9,ht*.7,'#ffe9b0',.1*n)}
   const bl=Math.floor(tt*1.4+ci)%2;glow(am,at-1.4,2.4,'#ff3a2a',bl?.85:.25);glow(c0-21.6,by-1.4,1.6,'#ff3a2a',bl?.25:.8)})}}
function portLive(W,HZ,tt,out){const qy=HZ+17;
 CRANES(W).forEach(([c0,ci])=>{const base=qy+10.4,cu=upmAt(base),gau=12*cu,ty=base+1.4;out.push([ty,()=>cached('craneTruck'+ci,()=>truck(c0+gau*.5,ty,ci?-1:1,{col:null,cab:ci?'#2f6da8':'#e7b12d'}))])});
 /* lashers and a tally clerk on the quay, between the crane legs and the trucks */
 const ly=qy+13.2;out.push([ly,()=>ppl(W*.66+S(tt*.3)*3,ly,'b',Math.floor(tt*3)%4,S(tt*.3+1.6)<0)]);out.push([ly,()=>ppl(W*.8+fr(tt/18)*10,ly,'a',Math.floor(tt*4)%4,false)]);
 out.push([ly,()=>ppl(W*.96,ly,'c',0,true,{still:true,arms:'side'})])}

/* ---------- customs: canopy over the lanes, booths on islands, scanner portal, scale and barrier ---------- */
const custGeo=(W,HZ)=>{const gy=HZ+60,x0=W*.655,cw=W*.36;return {gy,x0,cw,isl:[x0+cw*.33,x0+cw*.66],ax:x0+cw*.06}};
function customs(W,HZ,C,n,tt,L){const {gy,x0,cw,isl,ax}=custGeo(W,HZ);
 if(L===0){/* the islands, booths with officers behind the glass, the canopy and its lights */
  for(const ix of isl){B(nt('#c9c7bf',.6),ix-1,gy-1,8,1.2);B(nt('#e2c34b',.5),ix-1,gy-1,8,.25);for(let k=0;k<4;k++)B(k%2?nt('#1b1c21'):nt('#e2c34b',.5),ix-1.4,gy-1.6+k*.4,.4,.4);
   B(nt('#f2f2ee',.55),ix,gy-7.6,6,6.6);B(nt('#2a4a7a',.55),ix-.3,gy-8.2,6.6,.7);const lit=n>.35;B(lit?'#ffe3a0':nt('#9ec7df',.8),ix+.6,gy-6.6,4.8,2.6);
   B(nt('#c98d6a',.45),ix+2.4,gy-5.6,1.2,1.2);B(nt('#2b1d14'),ix+2.4,gy-5.9,1.2,.45);B(nt('#2a4a7a',.5),ix+2,gy-4.4,2,.7);B(nt('#6c7078'),ix+.6,gy-4,4.8,.2);if(lit)glow(ix+3,gy-5.3,4,'#ffd98a',.3)}
  B(nt('#e9ecef',.55),x0,gy-16,cw,1.8);B(nt('#c8453a',.55),x0,gy-14.2,cw,.6);for(let x=x0+2;x<x0+cw;x+=cw/4){B(nt('#8e99a2',.55),x,gy-13.6,.9,12.6);B(nt('#6c7078'),x-.3,gy-1.2,1.5,.4)}
  sign('ADUANA · CONTROL DE CARGA',x0+cw*.2,gy-19.8,2.3,'#ffffff','#2a4a7a');for(let k=0;k<2;k++)sign(`CARRIL ${k+1}`,isl[k]-5.4,gy-13,1.6,'#15131b','#3fd36b');
  if(n>.35){for(let x=x0+6;x<x0+cw;x+=cw/4){glow(x,gy-13.6,4,'#fff3c4',.5);cone(x,gy-13.6,1,8,12,'#ffe9b0',.12*n)}}
  /* the scanner portal with its warning stripes */
  B(nt('#6c7078'),ax,gy-12,1.5,12);B(nt('#6c7078'),ax+11,gy-12,1.5,12);B(nt('#6c7078'),ax,gy-12.8,12.5,1.6);for(let k=0;k<12;k+=1)B(k%2?nt('#1b1c21'):nt('#f2b84b',.5),ax+k,gy-12.8,1,.4);
  B(nt('#3a3d44'),ax+.3,gy-11,1,3);B(nt('#3a3d44'),ax+11.2,gy-11,1,3);
  /* the weighbridge plate with its display, cones and the flag pole */
  B(nt('#5d5b56',.6),isl[0]+7.5,gy-.3,cw*.22,.6);B(nt('#3a3d44'),isl[0]+8,gy-6,4.4,2.4);B(nt('#6c7078'),isl[0]+10,gy-3.6,.3,3.6);
  for(const k of [0,1,2]){const cx0=x0+cw*.5+k*2.4;poly(nt('#e08a2e',.5),[[cx0-.4,gy+3.4],[cx0,gy+1.6],[cx0+.4,gy+3.4]]);B(nt('#f2f2ee',.5),cx0-.25,gy+2.4,.5,.25)}
  B(nt('#8e99a2'),x0+cw*.95,gy-23,.4,23);
}
 if(L===1){/* scanner lamps, the scale display and the flag */
  B(Math.floor(tt*2)%2?'#3fd36b':'#3a6a4a',ax+.5,gy-10.6,.6,.6);B(Math.floor(tt*2+1)%2?'#3fd36b':'#3a6a4a',ax+11.4,gy-10.6,.6,.6);
  const t=fr(tt/22),tx=x0-30+t*(cw+60),onScale=Math.abs(tx-(isl[0]+11))<10;cx().save();cx().fillStyle=onScale?'#ffb340':'#7a5a2a';cx().font=`${Math.max(5,hq(1.2))}px 'Pixelify Sans'`;cx().textBaseline='top';cx().fillText(onScale?'28.4 t':'0.0 t',hq(isl[0]+8.4),hq(gy-5.6));cx().restore();
  const wv=S(tt*3)*.3,fx=x0+cw*.95+.4;for(let k=0;k<6;k++){const o=S(tt*3+k*.7)*.25;B('#f2c230',fx+k*.6,gy-23+wv+o,.6,1.1);B('#2f5fb0',fx+k*.6,gy-21.9+wv+o,.6,.55);B('#c8302a',fx+k*.6,gy-21.35+wv+o,.6,.55)}}}
function customsLive(W,HZ,tt,out){const {gy,x0,cw,isl}=custGeo(W,HZ);
 const t=fr(tt/22),tx=x0-30+t*(cw+60),ty=gy+.8;out.push([ty,()=>truck(tx,ty,1,{col:CC[Math.floor(tt/22)%CC.length],cab:'#e9ecef'})]);
 /* the barrier on the first island lifts while the truck goes through */
 const bar=Math.max(0,Math.min(1,1-Math.abs(tx-(isl[0]+16))/14));out.push([gy-1,()=>{const pvx=isl[0]+6.2,pvy=gy-3;B(nt('#2a2d33'),pvx-.6,pvy-.4,1.2,3.4);cx().save();cx().translate(hq(pvx),hq(pvy));cx().rotate(-bar*1.35);for(let k=0;k<7;k++)B(k%2?'#ffffff':'#d8302a',k*1.5,-.3,1.5,.6);cx().restore()}]);
 /* an officer standing on the second island, beside the booth */
 out.push([gy-1,()=>ppl(isl[1]+6.4,gy-1,'sup',0,true,{still:true,top:'#2a4a7a',cap:'#1d2c4a'})])}

/* ---------- the access road and its sidewalk ---------- */
function road(W,H,HZ,C,n,tt,L){const y0=H-17,y1=H-9;
 if(L===0){BG([[0,nt('#7d7a75',.6)],[1,nt('#615e5a',.6)]],0,y0,W,y1-y0);for(let i=0;i<40;i++){const x=hash(i*31)*W,y=y0+.6+hash(i*13)*(y1-y0-1.2);B(nt(hash(i)>.5?'#6f6c67':'#86837d',.6),x,y,1.4+hash(i*3)*2,.2)}
  /* sidewalk with curb, lamps, signs */
  B(nt('#c9c4b8',.6),0,y0-1.6,W,1.6);for(let x=0;x<W;x+=2.2)B(nt('#b3aea2',.6),x,y0-1.6,.12,1.6);B(nt('#e8e3d6',.6),0,y0-.3,W,.3);B(nt('#5d5a55',.6),0,y1,W,.4);
  for(let x=W*.08;x<W;x+=W*.22){B('#4a4f58',x,y0-12,.6,12);B('#4a4f58',x-2.2,y0-12,5,.5);B(nt('#e9ecef',.4),x-2.4,y0-11.7,1.4,.4);B(nt('#e9ecef',.4),x+1.6,y0-11.7,1.4,.4)}
  for(const [sx,t] of [[W*.27,'PUERTO →'],[W*.52,'ZONA LOGÍSTICA →']]){B(nt('#6c7078'),sx+3,y0-9,.4,7.4);sign(t,sx,y0-12,1.6,'#ffffff','#2f7a4a')}}
 if(L===1){for(let x=-((tt*6)%10);x<W;x+=10)B('#e8d58a',x,(y0+y1)/2,4,.4);
  if(n>.3){for(let x=W*.08;x<W;x+=W*.22){for(const d of [-1.7,2.3]){glow(x+d,y0-11.4,5,'#fff3c4',.7);cone(x+d,y0-11.2,.6,8,11,'#ffe9b0',.12*n)}}}}}
function roadLive(W,H,tt,out){const y0=H-17,y1=H-9,g1=y1-1.2,g2=y0+2.4;
 const t1=fr(tt/24);out.push([g1,()=>truck(-40+t1*(W+80),g1,1,{col:CC[(Math.floor(tt/24)*3)%CC.length],cab:'#c8453a'})]);
 const t3=fr(tt/31+.55);out.push([g1,()=>truck(-40+t3*(W+80),g1,1,{col:'#eef1f3',cab:'#2f6da8',reefer:true})]);
 const t2=fr(tt/19+.4);out.push([g2,()=>truck(W+40-t2*(W+80),g2,-1,{col:CC[(Math.floor(tt/19)*5+2)%CC.length],cab:'#e9ecef'})]);
 const t4=fr(tt/13+.2);out.push([g2,()=>pickup(W+20-t4*(W+40),g2,-1,'#3f8a55')]);
}
/* grass, shrubs and the fence in front of the traffic */
function front(W,H,n){const y1=H-9;BG([[0,nt('#5e8a4c',.7)],[1,nt('#3f6636',.7)]],0,y1,W,H-y1);
 for(let x=0;x<W;x+=1.3){const by=y1+1+((x*7)%3)*.6,h=1.2+hash(Math.round(x*10))*1.6;B(nt(hash(Math.round(x*3))>.5?'#4f7d42':'#3f6a3a',.75),x,by-h,.55,h+H-by);B(nt('#6c9a52',.75),x+.1,by-h,.25,.4);
  if(hash(Math.round(x*17))>.9)B(nt(['#f2c230','#ffffff','#e8a0c0'][Math.round(x)%3],.6),x,by-h-.3,.6,.6)}
 for(let i=0;i<14;i++){const x=hash(i*91)*W;ell(nt('#3a6236',.75),x,y1+2.6,2.6,1.6);ell(nt('#4f7d48',.75),x-.6,y1+1.9,1.6,1);ell(nt('#8a8f86',.6),x+3.4,y1+3.6,.8,.45)}
 for(let x=2;x<W;x+=9){B(nt('#8a6238',.6),x,y1-3.4,.7,3.6);B(nt('#a57a48',.6),x,y1-3.4,.25,3.6)}B(nt('#a57a48',.6),0,y1-3,W,.5);B(nt('#a57a48',.6),0,y1-1.6,W,.5)}

/* pieces shared with the phone composition (scene/mobile.js) */
export const HUB={cont,truck,pickup,pallet,tree,ppl,nt,sign,poly,ell,line,CC,setNight:v=>NN=v};
/* ---------- random weather: long dry spells, sometimes drizzle or a downpour; puddles in new places ---------- */
/* an integer hash that stays exact for large numbers (the weather plan and the puddles use big seeds) */
const h2=n=>{n|=0;n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);n^=n>>>16;return (n>>>0)/4294967296};
/* the seed does not use Math.random: the game's case generator owns that sequence (tests fix it) */
const SEED=(()=>{try{return crypto.getRandomValues(new Uint32Array(1))[0]%1000000}catch(_){return Date.now()%1000000}})();const PLAN=[];
function planTo(tt){let t=PLAN.length?PLAN[PLAN.length-1].end:-30,i=PLAN.length;
 while(t<=tt+600){const r=h2(SEED+i*31),rain=i>0&&r<.3,dur=rain?70+h2(SEED+i*7)*120:110+h2(SEED+i*13)*260;PLAN.push({i,start:t,end:t+dur,rain,heavy:rain&&h2(SEED+i*17)<.4});t+=dur;i++}}
export function hubWx(tt){if(store.FORCE_WX)return store.FORCE_WX;planTo(tt);let seg=null;for(const s of PLAN){if(tt>=s.start&&tt<s.end){seg=s;break}}
 if(!seg)return {r:0,heavy:false,cloud:0,wet:0,p:0,seg:null};
 const a=tt-seg.start,b=seg.end-tt;
 if(seg.rain){const k=Math.min(1,a/15,b/15),r=Math.max(0,k)*(seg.heavy?1:.55);return {r,heavy:seg.heavy,cloud:Math.min(1,a/20+.3,b/20+.3),wet:Math.min(1,a/25),p:a,seg}}
 /* after a rain the ground dries little by little; clouds gather before the next rain */
 const next=PLAN.find(s=>s.start>=seg.end),pre=next&&next.rain?Math.max(0,1-b/40):0;
 const last=PLAN.filter(s=>s.rain&&s.end<=tt).pop(),dry=last?Math.max(0,1-(tt-last.end)/(last.heavy?150:100)):0;
 return {r:0,heavy:false,cloud:Math.max(pre,dry*.4),wet:dry,p:a,seg:last||seg}}
function puddles(W,H,HZ,C,n,tt){const w=hubWx(tt);if(w.wet<=0||!w.seg)return;const id=w.seg.i;
 /* open pavement only: the quay apron, the lanes in front of the yard and customs, and the road */
 const Z=[[.62,1,HZ+29,HZ+38],[.33,1,HZ+56,HZ+65],[0,1,H-16.4,H-10.2]];
 for(let i=0;i<10;i++){const z=Z[i%3],fx=z[0]+h2(SEED+id*97+i*13)*(z[1]-z[0]),fy=h2(SEED+id*53+i*29),y=z[2]+fy*(z[3]-z[2]),x=W*fx,u=upmAt(y),sz=(5+h2(SEED+id*7+i)*7);
  const rx=sz*u*(.3+.7*w.wet)*.6,ry=rx*.22;if(rx<.5)continue;
  const shape=(k,pad)=>{cx().beginPath();for(let a=0;a<=36;a++){const t=a/36*PI2,rr=1+.17*S(2*t+i*1.7)+.1*S(3*t+i)+.04*S(6*t+i*3);const X2=hq(x+C2(t)*rr*(rx*k+pad)),Y2=hq(y+S(t)*rr*(ry*k+pad*.4));a?cx().lineTo(X2,Y2):cx().moveTo(X2,Y2)}cx().closePath()};
  cx().save();shape(1.35,.6);cx().fillStyle='rgba(15,18,26,'+(.22*w.wet)+')';cx().fill();cx().restore();
  cx().save();shape(1,0);cx().clip();const top=hq(y-ry*1.4),bot=hq(y+ry*1.4),g=cx().createLinearGradient(0,top,0,bot);g.addColorStop(0,lerp(C.b,'#ffffff',.15));g.addColorStop(.55,lerp(C.a,'#5a6478',.35));g.addColorStop(1,lerp(C.a,'#1a1e28',.55));
  cx().globalAlpha=.88;cx().fillStyle=g;cx().fillRect(hq(x-rx*1.4),top,hq(rx*2.8),bot-top);cx().globalAlpha=.2;for(let k=0;k<2;k++)B('#1a1e28',x-rx*.6+k*rx*.8,y-ry*.1,rx*.1,ry*1.4);
  if(n>.3){cx().globalCompositeOperation='lighter';for(let k=0;k<2;k++){const lx2=x-rx*.3+k*rx*.55;cx().globalAlpha=.5;cx().fillStyle=LG(0,y-ry,0,y+ry,[[0,'#ffe9a8'],[1,'rgba(0,0,0,0)']]);cx().fillRect(hq(lx2-.8),hq(y-ry),Math.max(1,hq(1.6)),hq(ry*2))}cx().globalCompositeOperation='source-over'}
  cx().globalAlpha=.5;B('#ffffff',x-rx*.55,y-ry*.55,rx*.35,Math.max(.3,ry*.12));B('#ffffff',x+rx*.15,y-ry*.3,rx*.15,Math.max(.25,ry*.08));
  if(w.r>0){cx().strokeStyle='#eef4fb';cx().lineWidth=1;for(let k=0;k<5;k++){const ph=((tt*1.3+k*.21+i*.13)%1),cxr=x+((k*37+i*11)%10-5)/10*rx*1.4,cyr=y+((k*17+i)%6-3)/6*ry,rr=rx*.35*ph;cx().globalAlpha=.65*w.r*(1-ph);cx().beginPath();cx().ellipse(hq(cxr),hq(cyr),Math.max(1,hq(rr)),Math.max(1,hq(rr*.25)),0,0,PI2);cx().stroke()}}
  cx().restore();cx().save();shape(1,0);cx().strokeStyle='rgba(255,255,255,'+(.18*w.wet)+')';cx().lineWidth=1;cx().stroke();cx().restore()}}

/* ---------- the frame ---------- */
/* the still layers are drawn once into their own canvas and only redrawn when the size or the light changes */
const CACHE={};
function cached(id,draw){const key=[store.SW,store.SH,store.RS,Math.round(store.skyT*120)].join('|');let c=CACHE[id];
 if(!c||c.key!==key){if(!c||c.cv.width!==store.SW||c.cv.height!==store.SH){c=CACHE[id]={cv:document.createElement('canvas')};c.cv.width=store.SW;c.cv.height=store.SH}
  const g=c.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.cv.width,c.cv.height);g.imageSmoothingEnabled=false;const keep=store.cx,n0=LAMPS.length;store.cx=g;c.key='';
  try{draw();c.key=key;c.lamps=LAMPS.slice(n0);LAMPS.length=n0}finally{store.cx=keep}}
 (c.lamps||[]).forEach(l=>LAMPS.push(l));
 cx().drawImage(c.cv,0,0)}
export function drawChainHub(tt){if(store.CINE_SKY!=null)setSky(store.CINE_SKY);else if(store.SKYCYC)setSky(skyCycle(tt));const W=store.SW/store.RS,H=store.SH/store.RS,C=skyCol(),n=C.n;NN=n;store.OH=H;const HZ=H-84;
 /* everything that moves, sorted by depth so nothing walks through anything */
 const live=()=>{const out=[];productionLive(W,HZ,tt,out);logisticsLive(W,HZ,tt,n,out);portLive(W,HZ,tt,out);customsLive(W,HZ,tt,out);roadLive(W,H,tt,out);out.sort((a,b)=>a[0]-b[0]);for(const [,f] of out)f()};
 for(const [k,f] of [['sky',()=>sky(W,H,HZ,C,n,tt)],['back',()=>cached('back',()=>{hills(W,HZ,C,n);plain(W,HZ,C,n);ground(W,H,HZ,C,n);fields(W,HZ,n);road(W,H,HZ,C,n,0,0)})],['tractor',()=>tractor(W,HZ,n,tt)],['puddles',()=>puddles(W,H,HZ,C,n,tt)],['mist',()=>mist(W,HZ,C,n,tt)],['sea',()=>sea(W,HZ,C,n,tt)],
  ['places',()=>cached('places',()=>{port(W,HZ,C,n,0,0);production(W,HZ,C,n,0,0);logistics(W,HZ,C,n,0,0);customs(W,HZ,C,n,0,0)})],
  ['port',()=>port(W,HZ,C,n,tt,1)],['production',()=>production(W,HZ,C,n,tt,1)],['logistics',()=>logistics(W,HZ,C,n,tt,1)],['customs',()=>customs(W,HZ,C,n,tt,1)],['road',()=>road(W,H,HZ,C,n,tt,1)],
  ['fauna',()=>fauna(W,HZ,n,tt)],['live',live],['front',()=>cached('front',()=>front(W,H,n))],['weather',()=>weather(W,H,tt,n,C,HZ,HZ+17)]]){
  const t0=store.HUBPROF?performance.now():0;try{f()}catch(e){const c=cx();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.setTransform(1,0,0,1,0,0);if(!FAILED[k]){FAILED[k]=1;console.warn('chain background, layer '+k+':',e)}}
  if(store.HUBPROF)store.HUBPROF[k]=(store.HUBPROF[k]||0)+performance.now()-t0}
 if(n>0){cx().save();cx().globalAlpha=.18*n;cx().fillStyle='#141a3a';cx().fillRect(0,0,store.SW,store.SH);cx().restore()}}
