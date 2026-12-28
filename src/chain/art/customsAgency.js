/* La agencia de aduanas ficticia (Etapa 6). Ventanal a la zona de inspección (perro detector, montacargas, estibas en
   el muelle), archivadores con expedientes, tablero de estados del sistema aduanero simulado, dos auxiliares en su
   trabajo y, al frente, el escritorio con la pantalla de la SAE, sellos y tampón. La luz la calcula lux.js. */
import {dk,lt,mix,hash,fr,wall,floor,windowBox,blinds,ySort,desk,chair,monitor,rowsUI,keyboard,mug,papers,lampDesk,lampCeil,clock,plant,shelf,cabinet,board,cork,pinned,bin,person,palletLoad,iso,crate,isMob,deskM} from './props.js';
import {roomLight,hourOf} from './lux.js';
import {forklift,dog,drive,shuttle} from '../../cinematics/art/actors.js';
import {store} from '../../core/store.js';
const S=Math.sin,FL=60;
const lay=W=>{const n=W<260;return {n,wx:n?W*.05:W*.235,ww:n?W*.5:W*.36,wy:15,wh:31}};
function yard(p,x,y,w,h,t,day){p.grad(x,y,w,h*.62,[[0,mix('#18203c','#8fc0e6',day)],[1,mix('#3a4468','#e8f1f6',day)]]);
 /* control tower and hangars far away, then the bay under its roof */
 for(let i=0;i<7;i++){const bw=w/7,bh=h*(.14+hash(i*17)*.13);p.r(x+i*bw,y+h*.5-bh,bw-1,bh,mix('#2c3450','#a9b9c6',day));for(let k=0;k<4;k++)if(hash(i*9+k)>.45)p.r(x+i*bw+2+k*bw/5,y+h*.5-bh+2,1,1,day<.5?'#ffd98a':'#c9d8e2')}
 p.r(x+w*.82,y+h*.1,3,h*.4,mix('#39425e','#c3ced6',day));p.r(x+w*.82-2,y+h*.06,7,4,mix('#4a5578','#dfe8ee',day));p.r(x+w*.82-1.4,y+h*.08,5.8,1.4,'#7fd0e8');
 p.r(x,y+h*.5,w,h*.5,mix('#4a4f5c','#a4abb1',day));for(let i=0;i<w;i+=11)p.poly([[x+i,y+h*.72],[x+i+6,y+h*.72],[x+i+4,y+h*.76],[x+i-2,y+h*.76]],'#e9c46a');
 for(let i=0;i<3;i++)palletLoad(p,x+w*(.07+i*.17),y+h*.72,{cols:2,rows:2+(i%2),w:5,h:4,d:7,wrap:i===1});
 const F=drive(t,{a:x+w*.57,b:x+w*.74,speed:5});forklift(p,F.x,y+h*.87,21,{t,dist:F.dist,lift:F.lift,load:F.loaded?'pallet':null,brake:F.brake});
 /* the detector dog sniffs along the pallets and sits to mark one; its handler stops and takes note */
 const R=shuttle(t,{a:x+w*.07,b:x+w*.36,carry:false,speed:3.6,rest:3.4,restAct:'check'}),gy=y+h*.93,moving=R.act==='walk';
 person(p,R.x,gy,t,{i:2,outfit:'customs',act:R.act,from:R.from,k:R.k,dist:R.dist,f:R.f,sc:.62});
 dog(p,R.x+R.f*9,gy+.6,8.6,{t,f:R.f,act:moving?'sniff':'sit',dist:moving?R.dist:undefined,harness:'#2f4f7a',leash:[R.x+R.f*2.6,gy-8]})}
/* ---------- phone: the window, the detector dog at the pallets and its handler, the desk ---------- */
const mob=W=>{const dw=Math.max(34,Math.min(60,W*.42));return {wx:W*.05,ww:W*.6,wy:15,wh:35,dw,dx:Math.max(20,Math.min(W*.53,W-dw-9))}};
function yardM(p,x,y,w,h,t,day){p.grad(x,y,w,h*.6,[[0,mix('#18203c','#86bbe2',day)],[1,mix('#3a4468','#e8f1f6',day)]]);
 for(let i=0;i<4;i++){const bw=w/4,bh=h*(.16+hash(i*17)*.14),top=y+h*.56-bh;p.r(x+i*bw,top,bw-2,bh,mix('#2c3450','#a9b9c6',day));p.r(x+i*bw,top,bw-2,1,mix('#46507a','#e2ebf0',day));for(let k=0;k<3;k++)p.r(x+i*bw+3+k*(bw-8)/3,top+3,2,2,day<.5&&hash(i*9+k)>.35?'#ffd98a':'#6f8494')}
 const tx=x+w*.78;p.r(tx,y+h*.1,4,h*.46,mix('#39425e','#c3ced6',day));p.r(tx-3,y+h*.04,10,6,mix('#4a5578','#dfe8ee',day));p.r(tx-2,y+h*.07,8,2.4,'#7fd0e8');
 p.r(x,y+h*.56,w,h*.44,mix('#4a4f5c','#a4abb1',day));for(let i=0;i<w;i+=16)p.poly([[x+i,y+h*.8],[x+i+9,y+h*.8],[x+i+6,y+h*.86],[x+i-3,y+h*.86]],'#e9c46a');
 const F=drive(t,{a:x+w*.76,b:x+w*.86,speed:6});forklift(p,F.x,y+h*.93,24,{t,dist:F.dist,lift:F.lift,load:F.loaded?'pallet':null,brake:F.brake})}
function drawCustomsAgencyMobile(p,{W,H=90,t=0,now=null}){const L=mob(W),{wx,ww,wy,wh,dx,dw}=L,{day}=hourOf(now);
 wall(p,W,FL,'#d8cfbd',{seam:0,low:'#8b7458',lowH:11,rail:'#5e4a35',beam:'#5a4a3a'});floor(p,W,FL,H,'#75604a',{kind:'wood',gl:.55});
 windowBox(p,wx,wy,ww,wh,(x,y,w,h)=>yardM(p,x,y,w,h,t,day),{cols:2,rows:1});blinds(p,wx,wy,ww,4);
 /* one sign, and the lane light of the inspection under it */
 const bx=W*.71,bw=Math.max(20,W*.25),mid=bx+bw/2;
 p.mat(.3,.5,.25,()=>{p.rr(bx,16,bw,11,'#2f5d3a');p.r(bx+1,17,bw-2,.6,'#7fae8a');p.text(store.G&&store.G.lang==='en'?'CUSTOMS':'ADUANA',mid,18.6,'#ffffff',Math.min(6,bw/5),undefined,'center')});
 p.mat(.3,.6,0,()=>{p.rr(mid-11,30,22,9,'#2b3138')});const on=Math.floor(t/4)%3;
 p.mat(.34,.6,0,()=>{['#e0483c','#e6b04a','#3fce72'].forEach((c,i)=>p.mat(null,.6,i===2-on?1:0,()=>p.ell(mid-6.5+i*6.5,34.5,2.4,2.4,i===2-on?c:dk(c,.6))))});
 p.mat(.42,.3,0,()=>lampCeil(p,W*.36,8,22));
 const R=shuttle(t,{a:W*.4,b:W*.36,carry:false,speed:3.6,rest:3.6,restAct:'check'}),moving=R.act==='walk',dogX=Math.max(14,R.x-15),front=W<100;
 ySort(p,[
  {x:W*.1,y:69,w:24,draw:()=>palletLoad(p,Math.max(2,W*.035),69,{cols:2,rows:3,w:9,h:7,d:11,wrap:true})},
  {x:R.x,y:73,w:15,draw:()=>person(p,R.x,73,t,{i:2,sc:1.38,outfit:'customs',act:R.act,from:R.from,k:R.k,dist:R.dist,f:-1})},
  {x:dogX,y:front?87:75,w:22,z:front?.9:.5,draw:()=>dog(p,front?Math.max(24,W*.42):dogX,front?87:75,16,{t,f:-1,act:moving?'walk':'sniff',dist:moving?R.dist:undefined,harness:'#2f4f7a'})},
  deskM(p,{x:dx,w:dw,col:'#6a4830',t,head:'#2f5d3a',title:'SAE',at:.48,sw:Math.min(36,dw-4),body:(x,y,w,h)=>{const k=Math.floor(t/2)%3;for(let i=0;i<3;i++){const ry=y+1.6+i*4.4;p.r(x+2,ry,w*.55,2.6,i===k?'#1f6fd1':'#b9c4cf');p.ell(x+w-5,ry+1.3,1.8,1.8,['#3fae62','#e6b04a','#3fae62'][i])}},
   extra:(top,mx)=>{const sx=Math.max(dx+2,mx-9),up=Math.max(0,S(t*1.6))*4;p.poly([[sx-2,top+1],[sx+9,top+1],[sx+11,top-2.6],[sx,top-2.6]],'#fffdf4');p.r(sx+2,top-1,5,.8,'#b8372d');p.ell(sx+3.5,top-10-up,2.8,2.6,'#9a653a');p.r(sx+2,top-9-up,3,6,'#7a4d2b');p.r(sx-.5,top-4-up,8,2.6,'#4a3220');p.r(sx-.5,top-2-up,8,.8,'#b8372d')}})
 ],FL,H)}
const lampsM=W=>[{x:W*.36,y:10,r:80,k:.85,ceil:1},{x:W*.84,y:24,r:36,k:.5},{x:W*.6,y:54,r:40,k:.85,z:1,col:'#cfe4ff',always:1},{x:W*.14,y:46,r:40,k:.5,z:.6,col:'#ffd9a0',always:1}];
function lookCustomsAgencyMobile({W,t,now}){const L=mob(W);return roomLight(now,{side:-1,win:[L.wx,L.wy,L.ww,L.wh],floor:FL,lamps:lampsM(W),reflect:.55,fog:.18})}

export function drawCustomsAgency(p,{W,H=90,t=0,now=null}){if(isMob(W))return drawCustomsAgencyMobile(p,{W,H,t,now});
 const {n,wx,ww,wy,wh}=lay(W),{day}=hourOf(now);
 wall(p,W,FL,'#d8cfbd',{low:'#8b7458',lowH:13,rail:'#5e4a35',beam:'#5a4a3a'});floor(p,W,FL,H,'#75604a',{kind:'wood',gl:.55});
 windowBox(p,wx,wy,ww,wh,(x,y,w,h)=>yard(p,x,y,w,h,t,day),{cols:n?2:4,rows:1});blinds(p,wx,wy,ww,6);
 /* on the wall */
 const bx=n?W*.62:W*.635,bw=n?W*.33:W*.17;
 p.mat(.3,.6,0,()=>board(p,bx,15,bw,17,t,(x,y,w,h)=>{p.r(x,y,w,3,'#2f5d3a');p.text('SAE',x+1,y+.2,'#ffffff',2.8);for(let i=0;i<5;i++){const k=(i+Math.floor(t/4))%5,ry=y+4.4+i*2.5;p.r(x+1,ry,w*.2,1.2,'#cfd8e0');p.r(x+w*.27,ry,w*.38,1.2,'#7d8a99');p.r(x+w*.72,ry,w*.24,1.2,['#3fae62','#e6b04a','#3fae62','#d2483d','#3fae62'][k])}}));
 if(!n){p.mat(.2,.1,0,()=>{cork(p,W*.835,15,W*.1,20);pinned(p,W*.842,17,W*.036,11,'#fffdf2','#2f5d3a');pinned(p,W*.886,16.6,W*.038,8,'#fff3b0');pinned(p,W*.888,26.6,W*.034,7,'#dff0e2','#b8372d')});p.mat(.25,.4,0,()=>clock(p,W*.965,20,5,now))}
 lamps(W).filter(l=>l.ceil).forEach(l=>p.mat(.42,.3,0,()=>lampCeil(p,l.x,l.y-2,20)));
 const dx=n?W*.2:W*.3,dw=n?W*.62:W*.42;
 ySort(p,[
  !n&&{x:W*.07,y:66,w:34,gl:.45,draw:()=>{cabinet(p,W*.02,66,15,38,{open:1});cabinet(p,W*.02+15.6,66,15,38,{});p.r(W*.02+3,22,9,6,'#c9a06a');p.r(W*.02+18,25,10,3,'#e9c46a')}},
  !n&&{x:W*.155,y:67,w:22,draw:()=>shelf(p,W*.13,67,24,40,{rows:4})},
  {x:n?W*.93:W*.605,y:66,w:9,draw:()=>plant(p,n?W*.93:W*.605,66,t,{h:24})},
  /* a colleague who types at a side desk, and another who checks a file on his feet */
  !n&&{x:W*.8,y:71,w:40,gl:.4,draw:()=>{person(p,W*.768,70,t,{i:1,top:'#8a4a5a',act:'type',long:true});desk(p,W*.775,71,34,{h:12,d:9,col:'#8a6543'});monitor(p,W*.805,58.6,14,9,(x,y,w,h)=>rowsUI(p,x,y,w,h,t+3,{head:'#1f4f8f'}));papers(p,W*.857,58,4,8)}},
  !n&&{x:W*.945,y:74,w:11,draw:()=>person(p,W*.945,74,t,{i:0,top:'#46607a',act:'scan',f:-1})},
  /* an auxiliary takes a sample from the pile to the inspection spot, sets it down and comes back */
  !n&&(R=>({x:R.x,y:73,w:11,draw:()=>{person(p,R.x,73,t,{i:5,outfit:'customs',act:R.act,from:R.from,k:R.k,lift:R.lift,dist:R.dist,f:R.f,box:R.hasBox});
    if(!R.hasBox)crate(p,(R.boxAt==='a'?W*.262-8:W*.575+3),73,6,5,4)}}))(shuttle(t,{a:W*.262,b:W*.575,speed:11,rest:3,restAct:'talk'})),
  /* boxes with samples that arrived for the inspection */
  !n&&{x:W*.235,y:76,w:22,draw:()=>{crate(p,W*.205,76,11,8,7);crate(p,W*.238,77,10,7,6,'#b98f58');crate(p,W*.212,67.6,9,6,6,'#d6b27e')}},
  {x:n?W*.08:W*.735,y:82,w:8,draw:()=>bin(p,n?W*.06:W*.735,82)},
  /* the student's desk, in front */
  {x:dx+dw/2,y:88,w:dw,gl:.5,z:.8,sh:.4,draw:()=>{desk(p,dx,89,dw,{h:18,d:20,col:'#6a4830'});const q=dx+dw;
   p.mat(.86,.5,0,()=>{monitor(p,dx+dw*.36,67.4,30,16,(x,y,w,h)=>rowsUI(p,x,y,w,h,t,{title:'SAE · ADUANA'}));keyboard(p,dx+dw*.38,71.2,18);papers(p,dx+dw*.12,70,7,15);p.r(dx+dw*.12+3,65,9,.8,'#b8372d');
    lampDesk(p,dx+dw*.07,69.6);mug(p,q-dw*.08,70.6,t)});
   /* ink pad, wooden stamp that comes down now and then, and the stamped sheet */
   p.mat(.88,.35,0,()=>{const sx=dx+dw*.76,up=Math.max(0,S(t*1.1))*4;iso(p,sx-13,70.6,9,2,5,'#2b3138',{top:'#b8372d'});p.poly([[sx-2,71],[sx+12,71],[sx+14.6,67.6],[sx+.6,67.6]],'#fffdf4');p.r(sx+4,69,6,.5,'#b8372d');p.r(sx+4,70,4,.5,'#b8372d');
    p.ell(sx+5.6,57-up,2.6,2.4,'#9a653a');p.ell(sx+5,56.4-up,1,.8,'#c98f5c');p.r(sx+4.3,59-up,2.8,6,'#7a4d2b');iso(p,sx+1.4,68-up,8.4,2.6,3.6,'#4a3220');p.r(sx+1.4,68-up,8.4,.8,'#b8372d')})}}
 ],FL,H);
 if(!n)p.mat(.92,.2,0,()=>chair(p,dx-9,91,'#34404e'))}
const lamps=W=>W<260?[{x:W*.5,y:9,r:70,k:.8,ceil:1},{x:W*.24+6,y:55,r:34,k:.9,z:1,always:1}]:[{x:W*.12,y:9,r:78,k:.75,ceil:1},{x:W*.47,y:9,r:84,k:.7,ceil:1},{x:W*.83,y:9,r:78,k:.75,ceil:1},{x:W*.33+6,y:55,r:38,k:1,z:1,always:1},{x:W*.485,y:57,r:30,k:.5,z:1,col:'#bfe0ff',always:1}];
export function lookCustomsAgency({W,t,now}){if(isMob(W))return lookCustomsAgencyMobile({W,t,now});
 const L=lay(W);return roomLight(now,{side:-1,win:[L.wx,L.wy,L.ww,L.wh],floor:FL,lamps:lamps(W).map(l=>({...l,k:l.k*(1+(l.always?0:.03*S(t*9+l.x)))})),reflect:.55,fog:.2})}
