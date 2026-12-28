/* La oficina de documentos de Ruta Andina Export (Etapa 4): una casona de La Candelaria. Vigas de madera, muro
   grueso encalado, balcones de madera con los tejados y la lluvia que va y viene, archivador de madera rotulado por
   cliente, corcho con la ruta del envío, reloj de péndulo, mesa de sellos, impresora que saca hojas, gente armando
   expedientes y, al frente, el escritorio con lámpara de banquero y el juego de documentos. La luz la calcula
   lux.js. Clientes y lugares ficticios. */
import {dk,lt,mix,hash,fr,wall,floor,ySort,desk,chair,monitor,keyboard,mug,papers,iso,person,plant,isMob,deskM,zoom} from './props.js';
import {roomLight,hourOf} from './lux.js';
import {shuttle,cat} from '../../cinematics/art/actors.js';
const S=Math.sin,FL=60;

const lay=W=>{const n=W<260;return n?
 {n,wins:[[8,17,25,35],[43,17,25,35]],cab:[W*.385,14,W*.245,50],cork:[W*.66,15,W*.32,27]}:
 {n,wins:[[W*.045,18,W*.098,34],[W*.19,18,W*.098,34]],cab:[W*.342,15,W*.185,49],cork:[W*.555,17,W*.19,27]}};
const rainAt=t=>Math.max(0,Math.min(1,(S(t/23)+.15)*3));
const line=(p,x0,y0,x1,y1,col,w=.6)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2)||1;for(let i=0;i<=n;i++)p.r(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w,w,col)};

/* ---------- La Candelaria seen from the window: one town shared by both windows ---------- */
function town(p,x,y,w,h,t,day,gold,rain,x0,full){
 const grey=c=>mix(c,'#5b6677',rain*.45*day);
 p.grad(x,y,w,h,[[0,grey(mix(mix('#121a36','#86b5de',day),'#8a679a',gold*.6))],[1,grey(mix(mix('#3a3f66','#e3eaee',day),'#f5b477',gold*.75))]]);
 for(let i=0;i<3;i++){const cx=x0+fr(t/(80+i*37)+i*.33)*(full+30)-15,cy=y+4+i*3;p.alpha(.55+rain*.35,()=>{const c=grey(mix('#565d80','#f8f8fa',day));p.ell(cx,cy,9,1.8,c);p.ell(cx-3,cy-1.2,4,1.8,c);p.ell(cx+4,cy-1.6,5,2,c)})}
 /* Monserrate and the hills */
 const hz=y+h*.6,pts=[[x0,hz]];for(let i=0;i<=14;i++){const u=i/14;pts.push([x0+full*u,hz-h*(.14+.2*Math.exp(-Math.pow((u-.68)*4,2))+.05*hash(i*19))])}pts.push([x0+full,hz]);p.poly(pts,grey(mix(mix('#1d2a46','#587e68',day),'#7a5c5a',gold*.4)));
 p.r(x0+full*.68-1.5,hz-h*.34-3,3.4,3.4,mix('#bdb8cc','#f6f3ea',day));p.r(x0+full*.68-.4,hz-h*.34-5.4,1,2.4,mix('#bdb8cc','#f6f3ea',day));
 /* a church tower with its bell */
 const tx=x0+full*.27,wallC=grey(mix('#454a66','#f0e4c8',day));p.r(tx,hz-h*.34,6,h*.5,wallC);p.r(tx+4,hz-h*.34,2,h*.5,dk(wallC,.18));p.poly([[tx-.6,hz-h*.34],[tx+3,hz-h*.34-4],[tx+6.6,hz-h*.34]],grey('#9a4a32'));p.r(tx+2.8,hz-h*.34-6,.5,2.4,'#3a3030');p.r(tx+1.8,hz-h*.34+2,2.4,3,'#3a2c2a');p.ell(tx+3,hz-h*.34+3.4+S(t*.8)*.3,.6,.8,'#c9a24a');
 /* houses going down the hill: painted walls, green and blue balconies, clay tile roofs */
 [[.66,7,.1],[.82,9,.13],[1.02,12,.16]].forEach(([base,bw0,hh],L)=>{const by=y+h*base;let bx=x0-4;for(let i=0;bx<x0+full;i++){const k=hash(i*11+L*97),bw=bw0*(.8+k*.7),bh=h*hh*(.8+hash(i*5+L)*.9),top=by-bh;
   const col=grey(mix(mix('#2a2c48',['#f2e6ca','#e0a458','#c9684a','#e9d8a8','#8fb0b8'][(i*3+L)%5],day*.85+.15),'#e8935e',gold*.25));p.r(bx,top,bw,bh+h*.2,col);p.r(bx+bw*.78,top,bw*.22,bh+h*.2,dk(col,.15));
   for(let j=0;j<2;j++){const vx=bx+1.4+j*bw*.45,lit=hash(i*7+j*31+L)<(1-day)*.7+rain*.12;if(lit)p.mat(null,.4,1,()=>p.r(vx,top+2.4,2,2.8,'#ffcf76'));else p.r(vx,top+2.4,2,2.8,'#3b3f4e');p.r(vx-.5,top+5,3,.6,['#2f5d46','#2f4f7a','#6b3a28'][(i+L)%3])}
   const roof=grey(mix('#3a2430','#b5603c',day*.8+.2));p.poly([[bx-1.4,top+.6],[bx+1.6,top-3.4],[bx+bw-1.6,top-3.4],[bx+bw+1.4,top+.6]],roof);for(let rx=bx;rx<bx+bw;rx+=1.8){p.r(rx,top-3,.6,3.4,dk(roof,.25));p.r(rx+.7,top-3,.4,3.4,lt(roof,.18))}p.r(bx+1.6,top-3.8,bw-3.2,.7,lt(roof,.25));
   if(k>.72){p.r(bx+bw*.65,top-6,1.8,3,'#8a5a44');for(let s=0;s<3;s++){const v=fr(t/5+s/3+k);p.alpha((1-v)*.3,()=>p.ell(bx+bw*.65+1+v*3,top-7-v*5,1+v,1,'#cfd3da'))}}
   bx+=bw+1}});
 /* a pigeon crosses now and then */
 const q=fr(t/13);if(q<.4&&rain<.5){const bx=x0+q*2.5*full,by=y+h*.25+S(q*20)*2,f=Math.floor(t*8)%2;p.r(bx,by,2.4,1,'#5b6070');p.r(bx+.6,by+(f?-1:.8),1.2,1,'#8a90a0')}
 if(rain>0){for(let i=0;i<Math.round(w*1.6);i++){const rx=x+fr(hash(i*3+7)+t*.12)*w,ry=y+fr(hash(i*11)+t*(1.7+hash(i)*.5))*h;p.alpha(.5*rain,()=>p.r(rx,ry,.4,2.6,'#dbe9f7'))}}}

/* tall colonial window: thick whitewashed reveal, green balcony, open shutters, drops on the glass */
function balcony(p,[x,y,w,h],t,day,gold,rain,x0,full,plantOn){
 p.mat(.1,.12,0,()=>{p.r(x-6,y-4.6,w+12,h+9,'#e9e0cb');p.r(x-6,y-4.6,w+12,1,'#f8f2e2');p.r(x-3,y-2.4,w+6,h+4.6,'#bfb29a')});
 p.mat(.03,.6,.2+day*.06,()=>p.clip(x,y,w,h,()=>town(p,x,y,w,h,t,day,gold,rain,x0,full)));
 p.mat(.03,.95,0,()=>{p.alpha(.11,()=>p.poly([[x+w*.2,y],[x+w*.38,y],[x+w*.12,y+h],[x-w*.02+1,y+h]],'#ffffff'));
  if(rain>0)for(let i=0;i<9;i++){const u=hash(i*29+x),v=fr(hash(i*13+x)+t*(.05+hash(i)*.08));p.alpha(.6*rain,()=>{p.r(x+u*w,y+v*h,.6,1,'#eef6ff');p.r(x+u*w,y+v*h-3,.3,3,'#b9cbe0')})}});
 const wood='#6b3f26';
 /* wooden arch, mullions and the balcony rail with turned balusters */
 p.mat(.3,.45,0,()=>{for(let i=0;i<6;i++){const c=Math.round(Math.pow(1-i/6,2)*w*.3);p.r(x,y+i,c,1,wood);p.r(x+w-c,y+i,c,1,wood)}p.r(x-1.4,y-1.4,w+2.8,1.6,wood);p.r(x-1.4,y,1.6,h,wood);p.r(x+w-.2,y,1.6,h,dk(wood,.15));
  p.r(x+w/2-.6,y,1.2,h,wood);p.r(x,y+h*.34,w,.9,wood);p.r(x,y+h*.72,w,1.6,'#2f5d46');p.r(x,y+h*.72,w,.4,'#57886a');for(let bx=x+1;bx<x+w-1;bx+=2.8){p.r(bx,y+h*.72+1.6,.9,h*.28-1.6,'#2f5d46');p.r(bx-.2,y+h*.86,1.3,1.6,'#3d7358')}
  p.r(x-3,y+h,w+6,2.4,'#8a5a34');p.r(x-3,y+h,w+6,.6,'#c08a56')});
 /* shutters folded against the wall */
 [[x-6,1],[x+w+1,-1]].forEach(([sx])=>p.mat(.42,.3,0,()=>{p.r(sx,y,5,h,'#2f5d46');p.r(sx,y,.6,h,'#57886a');for(let k=0;k<3;k++){const py=y+2+k*h/3.1;p.r(sx+1,py,3,h/3.1-2.4,'#264c39');p.r(sx+1,py,3,.5,'#1c382a');p.r(sx+1,py+h/3.1-2.9,3,.5,'#4a7c5e')}p.r(sx+2,y+h*.5,1,1,'#c9a24a')}));
 if(plantOn)p.mat(.44,.2,0,()=>{p.r(x+w*.62,y+h-4,6,4,'#b06a3b');p.r(x+w*.62-.4,y+h-4,6.8,1,'#c98452');for(let i=0;i<7;i++){const gx=x+w*.62+i*.95,gy=y+h-5-hash(i*7)*3+S(t*1.2+i)*.3;p.ell(gx,gy,1.2,1.1,i%2?'#3f8a52':'#2f6b40');if(i%3===1)p.ell(gx,gy-1.2,.9,.9,'#d2344b')}})}

function beams(p,W){p.mat(.2,.2,0,()=>{p.r(0,0,W,10,'#4a2c1c');for(let x=0;x<W;x+=4)p.r(x,0,3.2,9,hash(x)>.5?'#8a6a3e':'#7a5a32');p.r(0,9,W,2.4,'#3a2014');p.r(0,9,W,.6,'#7a4a2c')});
 p.mat(.3,.3,0,()=>{for(let x=14;x<W;x+=46){p.r(x,0,6,12,'#3f2416');p.r(x,0,1,12,'#6b3f26');p.r(x-2,11.4,10,2,'#4a2c1c')}})}

/* the wooden archive: every client has their drawers */
const CLIENTS=['NORDIA','LUMO','KAIZE','BRIGA','VERDAL','ALBA','MIKADO','ORSA'];
function archive(p,[x,y,w,h],t,n){const wood='#5c3420',bottom=y+h;
 p.mat(.36,.4,0,()=>{iso(p,x,bottom,w,h,5,wood);p.r(x-1,y-1.6,w+2,2,'#7a4a2c');p.r(x-1,y-1.6,w+2,.5,'#b57a48');p.r(x,bottom-4,w,4,'#3f2214');
  const cols=n?2:3,rows=5,dw=(w-2)/cols,dh=(h-7)/rows,open=Math.floor(t/6)%(cols*rows);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,o=i===open?1.6:0,dx=x+1+c*dw-o,dy=y+1.6+r*dh+o*.6;
   if(o){p.r(dx+1.6,dy-1.6,dw-.6,dh,'#2a160c');for(let k=0;k<6;k++)p.r(dx+1.4+k*(dw-4)/6,dy-2.2+(k%2)*.6,(dw-4)/6-.4,3,['#e9c46a','#f4efe2','#8ecae6','#f4a261','#c9d8a0','#f4efe2'][k])}
   p.r(dx+.4,dy+.4,dw-.8,dh-.8,o?'#7a4a2c':'#6e3f26');p.r(dx+.4,dy+.4,dw-.8,.5,'#9a6238');p.r(dx+.4,dy+dh-.9,dw-.8,.5,'#3f2214');
   p.r(dx+1.6,dy+1.6,dw-3.2,3.6,'#f1e5c4');p.r(dx+1.2,dy+1.4,.5,4,'#c9a24a');p.r(dx+dw-1.7,dy+1.4,.5,4,'#c9a24a');p.text(CLIENTS[i%CLIENTS.length]+(i>7?' 2':''),dx+dw/2,dy+1.8,'#3a2414',Math.min(3.2,dw/6),'monospace','center');
   p.r(dx+dw/2-2,dy+dh-2.6,4,1,'#d9b45a');p.r(dx+dw/2-2,dy+dh-1.6,4,.4,'#7a5a20')}});
 /* box files and an old typewriter case on top */
 p.mat(.38,.25,0,()=>{for(let i=0;i<(n?3:5);i++){const bx=x+3+i*6.4;iso(p,bx,y-1.6,5,7+(i%3),3,['#8a3b30','#2f4f7a','#2f5d46','#8a6a2e','#5a3a5a'][i]);p.r(bx+1,y-7,3,2.4,'#f1e5c4')}})}

/* the route of the shipment on the cork board */
function routeBoard(p,[x,y,w,h],t,n){
 p.mat(.24,.3,0,()=>{p.rr(x-1.8,y-1.8,w+3.6,h+3.6,'#4a2a16');p.r(x-1.8,y-1.8,w+3.6,.6,'#a8703e')});
 p.mat(.18,.06,0,()=>{p.r(x,y,w,h,'#bd9060');for(let i=0;i<w*h/6;i++)p.r(x+hash(i*13)*w,y+hash(i*29)*h,.7,.5,hash(i*3)>.5?'#a67b4e':'#d3aa76')});
 const pts=[[.11,.62],[.36,.3],[.63,.68],[.88,.34]].map(([a,b])=>[x+w*a,y+h*b]),cw=Math.min(14,w*.21),ch=cw*.9;
 p.mat(.27,.15,0,()=>pts.forEach(([cx,cy],i)=>{const lx=cx-cw/2,ly=cy-ch/2;p.alpha(.35,()=>p.r(lx+.8,ly+1,cw,ch,'#2a1a0c'));p.r(lx,ly,cw,ch,['#fffdf2','#fff2b8','#e3f0fb','#f7f0e0'][i]);
   const ix=cx,iy=cy+.4;
   if(i===0){p.r(ix-4,iy-1,8,4,'#f4efe2');p.poly([[ix-5,iy-1],[ix,iy-4],[ix+5,iy-1]],'#2f7d47');p.r(ix-1,iy+.6,2,2.4,'#6b3f26')}/* farm */
   else if(i===1){p.r(ix-5,iy-2,6,4,'#1f6fd1');p.r(ix+1,iy-.6,3.4,2.6,'#b8372d');p.r(ix-4,iy+2,2,1.6,'#1c1a1e');p.r(ix+1.6,iy+2,2,1.6,'#1c1a1e')}/* truck */
   else if(i===2){p.r(ix-5,iy,10,1.8,'#59606c');p.poly([[ix-1,iy],[ix+2,iy],[ix-2,iy-4]],'#59606c');p.poly([[ix-1,iy+1.8],[ix+2,iy+1.8],[ix-2,iy+4.6]],'#59606c');p.r(ix-5,iy-2,1.6,2,'#b8372d')}/* plane */
   else{p.ell(ix,iy,4,3.4,'#2f6f8f');p.r(ix-2.4,iy-1.6,3,1.6,'#8fbf6a');p.r(ix,iy+.6,2.4,1.6,'#8fbf6a')}/* destination */
   p.ell(cx,ly+.4,.9,.9,'#d0302a');p.px(cx-.5,ly,'#ff9a8a')}));
 p.mat(.31,.2,0,()=>{for(let i=0;i<3;i++)line(p,pts[i][0],pts[i][1]-ch/2,pts[i+1][0],pts[i+1][1]-ch/2,'#c0282a',.6);
  const k=Math.floor(t/2.5)%4,[cx,cy]=pts[k];p.r(cx+cw/2-3,cy+ch/2-3,4.4,4.4,'#2f9d55');line(p,cx+cw/2-2.2,cy+ch/2-.8,cx+cw/2-1.2,cy+ch/2+.2,'#ffffff',.7);line(p,cx+cw/2-1.2,cy+ch/2+.2,cx+cw/2+.6,cy+ch/2-2,'#ffffff',.7)});
 p.mat(.27,.15,0,()=>{p.r(x+w*.44,y+h-5,w*.14,4,'#fffdf2');for(let i=0;i<2;i++)p.r(x+w*.455,y+h-4+i*1.4,w*.1,.4,'#8a8272');p.r(x+w*.04,y+1,8,4,'#dff0e2');p.text('AWB',x+w*.04+.8,y+1.4,'#2f5d46',2.8)})}

function pendulum(p,x,y,h,t,now){const wood='#5c3420',d=now||new Date(),hr=(d.getHours()%12+d.getMinutes()/60)/12*6.2832,mi=d.getMinutes()/60*6.2832,cy=y+8;
 p.r(x-6,y,12,15,wood);p.r(x-7,y-1.6,14,2,'#7a4a2c');p.poly([[x-5,y-1.6],[x,y-5],[x+5,y-1.6]],wood);p.ell(x,y-5,1,1,'#c9a24a');
 p.mat(null,.8,.08,()=>{p.ell(x,cy,4.6,4.6,'#c9a24a');p.ell(x,cy,3.8,3.8,'#f7f0da')});for(let i=0;i<12;i+=3)p.r(x+S(i*.5236)*3-.2,cy-Math.cos(i*.5236)*3-.2,.5,.5,'#5a4a30');
 line(p,x,cy,x+S(hr)*2,cy-Math.cos(hr)*2,'#2a241c',.6);line(p,x,cy,x+S(mi)*3,cy-Math.cos(mi)*3,'#7a1f1a',.45);
 p.r(x-4.4,y+15,8.8,h-19,wood);p.r(x-4.4,y+15,.7,h-19,'#9a6238');p.mat(null,.9,0,()=>p.r(x-2.6,y+17,5.2,h-24,'#2a160c'));
 const a=S(t*3.1)*.13,len=h-29;p.mat(null,.9,.1,()=>{line(p,x,y+17,x+S(a)*len,y+17+Math.cos(a)*len,'#d9b45a',.5);p.ell(x+S(a)*len,y+17+Math.cos(a)*len,1.6,1.6,'#e8c45a')});
 p.r(x-5.4,y+h-4,10.8,4,'#6e3f26');p.r(x-5.4,y+h-4,10.8,.6,'#9a6238')}

/* wall sconce: an iron lantern */
function sconce(p,x,y){p.r(x-2,y-1,4,.8,'#1c1a1e');p.r(x-.3,y-4,.6,3,'#1c1a1e');p.mat(null,.5,1,()=>{p.r(x-1.6,y,3.2,4,'#ffd48a');p.r(x-.5,y+1,1,2.4,'#fff3cf')});p.poly([[x-2.6,y],[x,y-2],[x+2.6,y]],'#23201f');p.r(x-2,y+4,4,.8,'#23201f');p.r(x-.3,y,.6,4,'#23201f')}

/* the table of stamps: a carousel, ink pads, the date stamp and the sheet that just got one */
function stampTable(p,x,y,w,t){
 p.r(x+2,y-12,2,12,'#3a2014');p.r(x+w-4,y-12,2,12,'#3a2014');p.r(x+3,y-5,w-6,1.2,'#4a2a18');iso(p,x+w*.25,y-6,w*.4,5,4,'#8a6a3e');
 iso(p,x,y-12,w,2.4,8,'#7a4a2c');const top=y-14.4;
 /* stamp carousel */
 p.r(x+6,top-8,1,8,'#59606c');p.r(x+2,top-1.6,9,1.6,'#2b3138');p.ell(x+6.5,top-7,5,1.2,'#59606c');for(let i=0;i<5;i++){const sx=x+1.6+i*2.4;p.r(sx,top-6.4,1.6,2.6,['#1c1a1e','#8a3b30','#1c1a1e','#2f4f7a','#1c1a1e'][i]);p.r(sx-.2,top-3.8,2,1.2,'#b8372d')}p.ell(x+6.5,top-9,1,1,'#c9a24a');
 iso(p,x+13,top,7,1.8,4,'#2b3138',{top:'#2f4f9a'});
 const beat=fr(t/1.8),up=beat<.5?S(beat*6.283)*5:0,sx=x+w*.7;
 p.poly([[sx-4,top],[sx+7,top],[sx+9.4,top-3],[sx-1.6,top-3]],'#fffdf4');for(let i=0;i<2;i++)p.r(sx-1+i,top-1-i,5,.35,'#8a8272');p.mat(null,.4,0,()=>p.ell(sx+4,top-1.6,1.6,1,'#b8372d'));
 p.ell(sx+1,top-9-up,1.8,1.7,'#8a5a32');p.r(sx+.2,top-8-up,1.6,4,'#6b4024');p.r(sx-1.6,top-4.6-up,5.4,2,'#3a2a1e');p.r(sx-1.6,top-3-up,5.4,.7,'#b8372d')}

function printer(p,x,y,t){/* stand, machine and the sheets that keep coming out */
 p.r(x+1,y-14,2,14,'#3a2014');p.r(x+19,y-14,2,14,'#3a2014');iso(p,x+3,y-4,15,6,5,'#e3dac4');for(let i=0;i<4;i++)p.r(x+4,y-9+i*1.2,13,.4,'#b0a890');
 iso(p,x,y-13,22,2,8,'#7a4a2c');iso(p,x+2,y-15,18,9,7,'#d8d3c6');p.r(x+4,y-21,14,1.6,'#2b3138');p.r(x+3,y-18,8,1,'#9a958a');
 const out=fr(t/4),q=Math.min(1,out/.7);p.mat(null,.4,.12,()=>{p.r(x+5,y-21-q*8,11,q*8+.5,'#ffffff');for(let i=0;i<Math.floor(q*4);i++)p.r(x+6.4,y-27+i*1.8+(1-q)*8,7-(i%2)*2,.5,'#8a8a96')});
 p.mat(null,.6,1,()=>p.r(x+15,y-18,2,1.2,Math.floor(t*2)%2?'#59f08a':'#2e6b45'));
 for(let i=0;i<4;i++)p.r(x+22.4,y-19-i*.6,7,.5,i%2?'#fffdf4':'#e3dac4')}

function banker(p,x,y){p.r(x-3.4,y-1.2,6.8,1.2,'#c9a24a');p.r(x-.5,y-8,1,7,'#d9b45a');p.r(x-.5,y-8,1.6,.8,'#d9b45a');
 p.mat(null,.95,.3,()=>{p.rr(x-7,y-12,14,4,'#1f7a55');p.r(x-5,y-12,6,.7,'#7fe0b0')});p.r(x-7,y-8.4,14,.6,'#c9a24a');p.mat(null,.4,1,()=>p.r(x-5.6,y-8,11.2,1,'#ffe7a8'));p.r(x+4,y-7,.3,3,'#c9a24a')}

/* the set of export documents laid out to be checked against each other */
function docSheet(p,x,y,w,head,t){p.poly([[x,y],[x+w,y],[x+w+2.6,y-5],[x+2.6,y-5]],'#fffaf0');p.poly([[x+2.1,y-3.8],[x+w+2,y-3.8],[x+w+2.6,y-5],[x+2.6,y-5]],head);
 for(let i=0;i<3;i++)p.r(x+1.6-i*.5,y-3+i*.9,w*(.5+hash(i+w+x)*.4),.35,'#8a8272')}

function studentDesk(p,L,dx,dw,t){const wood='#5a2f1c',top=89-18,n=L.n;
 desk(p,dx,89,dw,{h:18,d:22,col:wood,drawers:!n});
 p.mat(.82,.3,0,()=>{p.poly([[dx+dw*.12,top-1],[dx+dw*.68,top-1],[dx+dw*.68+7,top-6.4],[dx+dw*.12+7,top-6.4]],'#2f4a38');});
 p.mat(.86,.5,0,()=>{
  monitor(p,dx+dw*(n?.52:.54),top-5.6,n?26:30,15,(x,y,w,h)=>{p.r(x,y,w,h,'#f6efdd');p.r(x,y,w,2.8,'#5a2f1c');p.text('B/L · AWB',x+1,y+.2,'#ffe9b8',2.6);
   for(let i=0;i<5;i++){const yy=y+4.4+i*2;p.r(x+1.2,yy,w*.3,.7,'#7a6a50');p.r(x+w*.4,yy,w*.34,.7,'#a89a7c');const ok=i<(Math.floor(t)%7);p.r(x+w-4,yy-.4,2,1.4,ok?'#2f9d55':'#d9a441')}});
  banker(p,dx+dw*.1,top-2);
  docSheet(p,dx+dw*(n?.2:.19),top+.4,n?11:13,'#1f4f8f',t);docSheet(p,dx+dw*(n?.33:.31),top-.6,n?11:13,'#2f7d47',t);
  if(!n){docSheet(p,dx+dw*.43,top+.6,13,'#8a3b30',t);keyboard(p,dx+dw*.57,top+1.6,17)}
  /* magnifying glass over the sheet, inkwell with its pen, seal and red stamp */
  const mx=dx+dw*(n?.3:.29)+S(t*.7)*3;p.ell(mx+4,top-2,2.6,1.6,'#c9a24a');p.mat(null,.95,.06,()=>p.ell(mx+4,top-2,1.7,.9,'#cfeaf2'));line(p,mx+6,top-1,mx+9,top+1,'#4a2a16',.9);
  p.rr(dx+dw*.17,top-7,3.6,3.6,'#1c2440');p.r(dx+dw*.17+.8,top-8,2,1,'#c9a24a');line(p,dx+dw*.17+2,top-8,dx+dw*.17+5.4,top-13,'#f4efe2',.7);
  if(!n){const sx=dx+dw*.75;p.ell(sx,top-6.6,1.7,1.6,'#8a5a32');p.r(sx-.7,top-5.6,1.5,3.4,'#6b4024');p.r(sx-2.4,top-2.4,5,1.8,'#3a2a1e');p.r(sx-2.4,top-.8,5,.7,'#b8372d')}
  /* client folders tied with ribbon */
  const fx=dx+dw*(n?.8:.82);['#c98f3a','#7f9fb8','#b5603c','#d9c58a'].forEach((c,i)=>{iso(p,fx+(i%2),top+.6-i*1.9,12,1.7,6,c,{edge:false});p.r(fx+(i%2)+5,top+.6-i*1.9-1.7,.9,1.7,'#8a2b23')});
  mug(p,dx+dw*(n?.94:.95),top+1,t,'#f1e5c4')})}

/* ---------- phone: rain at the old window, the wooden archive, the banker's lamp on the desk, one clerk with a file ---------- */
const mob=W=>{const dw=Math.max(40,Math.min(72,W*.5));return {win:[W*.075,16,W*.24,35],cab:[W*.39,15,Math.max(28,W*.34),49],dw,dx:Math.max(17,W*.17)}};
function archiveM(p,[x,y,w,h],t){const wood='#5c3420',bottom=y+h;
 p.mat(.36,.4,0,()=>{iso(p,x,bottom,w,h,6,wood);p.r(x-1.4,y-2,w+2.8,2.6,'#7a4a2c');p.r(x-1.4,y-2,w+2.8,.7,'#b57a48');p.r(x,bottom-3,w,3,'#3f2214');
  const cols=w>40?3:2,rows=4,dw=(w-2)/cols,dh=(h-5)/rows,open=Math.floor(t/5)%cols;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const o=r===0&&c===open?2.4:0,a=x+1+c*dw-o,b=y+1.6+r*dh+o*.6;
   if(o){p.r(a+2.4,b-2,dw-1,dh,'#2a160c');for(let k=0;k<4;k++)p.r(a+2+k*(dw-4)/4,b-3+(k%2),(dw-4)/4-.6,4,['#e9c46a','#f4efe2','#8ecae6','#f4a261'][k])}
   p.r(a+.6,b+.6,dw-1.2,dh-1.2,o?'#80502e':'#6e3f26');p.r(a+.6,b+.6,dw-1.2,.8,'#a86c40');p.r(a+.6,b+dh-1.4,dw-1.2,.8,'#3f2214');
   p.r(a+dw*.27,b+2.4,dw*.46,3.4,'#c9a24a');p.r(a+dw*.27+.7,b+3,dw*.46-1.4,2.2,['#f1e5c4','#e3f0fb','#fff2b8'][(r+c)%3]);p.r(a+dw*.35,b+dh-3.4,dw*.3,1.4,'#e0bd63')}});
 p.mat(.38,.25,0,()=>{for(let i=0;i<3;i++){const bx=x+2+i*8;iso(p,bx,y-2,6,6+(i%2)*2,3,['#8a3b30','#2f4f7a','#2f5d46'][i])}})}
function drawDocsOfficeMobile(p,{W,H=90,t=0,now=null}){const L=mob(W),{day,gold}=hourOf(now),rain=Math.max(.75,rainAt(t)),{win,dx,dw}=L;
 wall(p,W,FL,'#8f9a7a',{seam:0,low:'#4e2c1c',lowH:12,rail:'#7a4a2c'});floor(p,W,FL,H,'#8a4a30',{kind:'tile',gl:.6});
 balcony(p,win,t,day,gold,rain,win[0]-4,win[2]+8,false);
 beams(p,W);
 archiveM(p,L.cab,t);
 /* a second lamp of the old house, on the wall */
 p.mat(.4,.5,0,()=>zoom(p,W*.87,19,1.3,()=>sconce(p,W*.87,19)));
 p.mat(.23,.1,0,()=>{p.poly([[dx-6,76],[dx+dw+16,76],[dx+dw+30,90],[dx-18,90]],'#6e2430');p.poly([[dx-2,78],[dx+dw+14,78],[dx+dw+24,88],[dx-12,88]],'#8e3540')});
 ySort(p,[
  {x:W*.86,y:W<100?89.5:80,w:16,draw:()=>person(p,W*.86,W<100?89.5:80,t,{i:2,sc:1.42,top:'#6a2f3a',pants:'#2c2a3a',act:'check',long:true,f:-1})},
  deskM(p,{x:dx,w:dw,col:'#5a2f1c',t,head:'#5a2f1c',title:'AWB',at:.7,sw:Math.min(32,dw-16),sh:20,body:(x,y,w,h)=>{const k=Math.floor(t)%4;for(let i=0;i<3;i++){const ry=y+1.6+i*4;p.r(x+2,ry,w*.6,2,'#a89a7c');p.r(x+w-7,ry-.4,4,3,i<k?'#2f9d55':'#d9a441')}},
   extra:(top)=>{const lx=dx+Math.max(11,dw*.17);zoom(p,lx,top,1.6*Math.min(1,dw/48),()=>banker(p,lx,top));zoom(p,dx+dw*.24,top+1,1.25,()=>docSheet(p,dx+dw*.24-6,top+1,12,'#1f4f8f',t))}})
 ],FL,H)}
const lampsM=W=>[{x:W*.27,y:58,r:46,k:1.15,z:1,always:1},{x:W*.55,y:11,r:70,k:.65},{x:W*.87,y:23,r:44,k:.85,always:1},{x:W*.68,y:56,r:30,k:.4,z:1,col:'#fff0d0',always:1}];
function lookDocsOfficeMobile({W,t,now}){const L=mob(W),{day}=hourOf(now),rain=rainAt(t),k=roomLight(now,{side:-1,win:L.win,floor:FL,warm:'#ffbe72',lamps:lampsM(W).map(l=>({...l,k:l.k*(1+.035*S(t*9+l.x))})),reflect:.55,fog:.18});k.amb*=.88;k.sunK*=1-.4*rain*day;return k}

export function drawDocsOffice(p,{W,H=90,t=0,now=null}){if(isMob(W))return drawDocsOfficeMobile(p,{W,H,t,now});
 const L=lay(W),{day,gold}=hourOf(now),rain=rainAt(t),n=L.n;
 /* whitewashed thick wall painted in old green, dark wooden wainscot */
 wall(p,W,FL,'#8f9a7a',{seam:0,low:'#4e2c1c',lowH:14,rail:'#7a4a2c'});
 p.mat(.07,.05,0,()=>{for(let i=0;i<W/9;i++){const x=hash(i*61)*W,y=12+hash(i*67)*28;p.alpha(.3,()=>{p.ell(x,y,3+hash(i)*5,1.4,hash(i*3)>.5?'#a6b090':'#7c8668')})}
  if(!n){const x=W*.302,y=33;[[2,9],[0,12],[1,13],[0,11],[3,8]].forEach(([a,len],r)=>{p.r(x+a,y+r*2,len,2,'#a85a3c');p.r(x+a,y+r*2,len,.4,'#d9c8a8');for(let k=(r%2)*2+2;k<len;k+=4)p.r(x+a+k,y+r*2,.4,2,'#d9c8a8')})}});
 floor(p,W,FL,H,'#8a4a30',{kind:'tile',gl:.6});
 p.mat(.23,.55,0,()=>{for(let i=0;i<W/3;i++){const a=hash(i*5),b=hash(i*9);p.alpha(.35,()=>p.r(a*W,FL+b*(H-FL),4+a*4,1+b*2,a>.5?'#a85c3c':'#6b3622'))}});
 const x0=L.wins[0][0]-4,full=L.wins[1][0]+L.wins[1][2]+4-x0;
 L.wins.forEach((w,i)=>balcony(p,w,t,day,gold,rain,x0,full,i===1));
 beams(p,W);
 archive(p,L.cab,t,n);
 routeBoard(p,L.cork,t,n);
 if(!n){const px=W*.785;p.mat(.34,.45,0,()=>pendulum(p,px,19,46,t,now));
  p.mat(.4,.5,0,()=>sconce(p,W*.315,22));
  /* framed old map and certificates over the stamp table */
  p.mat(.22,.3,0,()=>{const fx=W*.825,fw=W*.072;p.rr(fx,16,fw,19,'#4a2a16');p.r(fx+1.4,17.4,fw-2.8,16.2,'#e8d7ac');p.poly([[fx+4,22],[fx+10,19],[fx+15,24],[fx+12,31],[fx+7,29]],'#b39a66');for(let i=0;i<6;i++)p.r(fx+3+hash(i*7)*(fw-8),19+hash(i*3)*13,2.6,.4,'#7a6440');line(p,fx+6,30,fx+fw-5,20,'#8a2b23',.4);
   const cx=W*.91;p.rr(cx,17,11,13,'#4a2a16');p.r(cx+1,18,9,11,'#f7f1e2');p.r(cx+2.4,20,6,.5,'#8a8272');p.r(cx+2.4,21.6,6,.5,'#8a8272');p.ell(cx+5.5,25,1.8,1.6,'#b8372d')})}
 /* a woven runner on the tiles */
 const dx=n?W*.12:W*.32,dw=n?W*.7:W*.39;
 p.mat(.23,.1,0,()=>{p.poly([[dx-8,75],[dx+dw+14,75],[dx+dw+34,90],[dx-24,90]],'#6e2430');p.poly([[dx-3,77],[dx+dw+12,77],[dx+dw+27,88],[dx-17,88]],'#8e3540');for(let i=0;i<dw/5;i++){const x=dx-10+i*5.6;p.r(x,79,2,1,'#d9a45a');p.r(x+2.4,84,2,1,'#2f4a38');p.r(x+1,81.6,1,1,'#f1e5c4')}});
 ySort(p,[
  /* a colleague files a folder at the archive */
  !n&&{x:W*.3,y:69,w:11,draw:()=>{person(p,W*.3,69,t,{i:1,top:'#6a2f3a',pants:'#2c2a3a',act:'reach',long:true})}},
  /* the one who stamps, behind the stamp table */
  !n&&{x:W*.875,y:66,w:10,draw:()=>person(p,W*.838,69,t,{i:2,top:'#d9c9a0',pants:'#3a2a24',act:'stamp'})},
  !n&&{x:W*.875,y:74,w:38,gl:.45,draw:()=>stampTable(p,W*.848,74,32,t)},
  /* another walks by with a box of files */
  !n&&(R=>({x:R.x,y:70,w:11,draw:()=>{person(p,R.x,70,t,{i:3,top:'#3d5a6e',act:R.act,from:R.from,k:R.k,lift:R.lift,dist:R.dist,f:R.f,box:R.hasBox});
    if(!R.hasBox)iso(p,R.boxAt==='a'?W*.765:W*.565-8,70,8,5,4,'#c98f3a')}}))(shuttle(t,{a:W*.765,b:W*.565,speed:8,rest:3,restAct:'check'})),
  /* the cat of the old house */
  !n&&{x:W*.19,y:69,w:8,sh:0,draw:()=>cat(p,W*.19,69,9,{t,coat:'#b9793f'})},
  {x:n?W*.9:W*.955,y:n?78:82,w:26,gl:.45,draw:()=>printer(p,n?W*.82:W*.932,n?78:82,t)},
  /* umbrella stand by the door, because of the rain */
  !n&&{x:W*.162,y:66,w:8,draw:()=>{const x=W*.162;iso(p,x-2.6,66,5.2,8,3,'#3a2014');[['#2f4f7a',-2],['#8a2b23',1]].forEach(([c,o])=>{line(p,x+o,58,x+o*2.2,45,'#2a1c14',.7);p.poly([[x+o*1.1,57],[x+o*1.4-2,49],[x+o*1.9,46],[x+o*1.6+2,50]],c)});if(rain>0)p.mat(null,.95,0,()=>p.alpha(.4*rain,()=>p.ell(x+1,67,5,.8,'#9fc0e0')))}},
  {x:n?W*.05:W*.014,y:n?68:66,w:9,draw:()=>plant(p,n?W*.05:W*.016,n?68:66,t,{h:n?16:17,pot:'#2f4a38',kind:1})},
  /* the student's desk, in front */
  {x:dx+dw/2,y:89,w:dw,z:.8,gl:.55,sh:.4,draw:()=>studentDesk(p,L,dx,dw,t)}
 ],FL,H);
 if(!n)p.mat(.93,.3,0,()=>chair(p,dx-10,89,'#6e2430'))}

const lamps=W=>{if(W<260)return[{x:W*.12+9,y:61,r:44,k:1.15,z:1,always:1},{x:W*.5,y:12,r:64,k:.7},{x:W*.84,y:14,r:56,k:.6},{x:W*.62,y:58,r:28,k:.4,col:'#fff0d0',z:1,always:1}];
 return[{x:W*.359,y:61,r:58,k:1.15,z:1,always:1},{x:W*.315,y:26,r:40,k:.9,always:1},{x:W*.5,y:12,r:74,k:.65},{x:W*.69,y:13,r:72,k:.7},{x:W*.9,y:44,r:52,k:.85,z:.95,always:1},{x:W*.17,y:12,r:52,k:.3}]};
export function lookDocsOffice({W,t,now}){if(isMob(W))return lookDocsOfficeMobile({W,t,now});
 const L=lay(W),rain=rainAt(t),{day}=hourOf(now),k=roomLight(now,{side:-1,win:[L.wins[0][0],L.wins[0][1],L.wins[1][0]+L.wins[1][2]-L.wins[0][0],L.wins[0][3]],floor:FL,warm:'#ffbe72',lamps:lamps(W).map(l=>({...l,k:l.k*(1+.035*S(t*9+l.x))})),reflect:.55,fog:.2});
 /* a shaded old house: less daylight, more lamp */
 k.amb*=.86;k.sunK*=1-.4*rain*day;return k}
