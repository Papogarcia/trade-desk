/* La terminal de carga aérea ficticia (Etapa 7): bodega de acero oscuro con el portón abierto a la plataforma, un avión
   carguero que recibe ULD por el elevador, estibas con malla, cuarto frío, banda de rayos X, montacargas, balizas y, al
   frente, el puesto de trabajo del agente de carga. De día y de noche. La luz la calcula lux.js. Sin marcas reales. */
import {dk,lt,mix,hash,fr,floor,ySort,iso,crate,keyboard,monitor,rowsUI,mug,papers,lampDesk,clock,person,isMob,deskM,zoom} from './props.js';
import {roomLight,hourOf} from './lux.js';
import {forklift,highLoader,tug,drive,shuttle} from '../../cinematics/art/actors.js';
import {store} from '../../core/store.js';
const es=()=>!store.G||store.G.lang!=='en';
const S=Math.sin,C=Math.cos,FL=60;
const lay=W=>W<260
 ?{n:true,cx:W*.025,cw:W*.17,dx:W*.23,dw:W*.53,xr:W*.79,xw:W*.2}
 :{n:false,cx:W*.022,cw:W*.135,dx:W*.19,dw:W*.485,xr:W*.705,xw:W*.2};

/* ---------- isometric air cargo units ---------- */
/* a lower-deck container with its bevelled corner */
function uld(p,x,y,w,h,d,col,num){const dx=d*.62,dy=d*.36,c=w*.24;
 p.poly([[x+c*.0,y-h],[x+w,y-h],[x+w+dx,y-h-dy],[x+dx,y-h-dy]],lt(col,.25));
 p.poly([[x+w,y-h],[x+w+dx,y-h-dy],[x+w+dx,y-dy],[x+w,y-h*.0]],dk(col,.3));
 p.poly([[x,y-h],[x+w,y-h],[x+w,y],[x+c,y],[x,y-h*.36]],col);
 p.r(x,y-h,w,.6,lt(col,.4));for(let i=1;i<4;i++)p.r(x+w*i/4,y-h+1,.4,h-1.6,dk(col,.18));p.r(x+c,y-.8,w-c,.8,dk(col,.45));
 p.r(x+w*.3,y-h*.82,w*.42,h*.62,dk(col,.1));p.r(x+w*.51,y-h*.82,.4,h*.62,dk(col,.4));p.r(x+w*.33,y-h*.7,w*.14,h*.14,'#f4f0e4');if(num&&h>9)p.text(num,x+w*.5,y-h*.98,'#2b3138',2.4,'monospace','center')}
/* a pallet under its cargo net */
function netted(p,x,y,w,h,d,seed){iso(p,x,y,w,1.6,d,'#aab3bb');const cols=['#c9a06a','#d6b27e','#b88d55','#e4e0d4'];
 const bw=(w-2)/3;for(let r=0;r<2;r++)for(let i=0;i<3;i++){const bh=(h-2)/2*(r?.7+hash(seed+i)*.3:1);iso(p,x+1+i*bw,y-1.6-r*(h-2)/2,bw-.4,bh,d*.8,cols[(i+r+seed)%4])}
 const top=y-h*.92;for(let k=-h;k<w;k+=3.4)for(let j=0;j<h*.9;j+=.9){const a=x+k+j*.75,b=x+k+h*.7-j*.75;if(a>x&&a<x+w)p.r(a,y-1.6-j,.55,.8,'#2f3a26');if(b>x&&b<x+w)p.r(b,y-1.6-j,.55,.8,'#2f3a26')}
 p.r(x,top,w,.6,'#2f3a26');for(let i=0;i<=w;i+=w/4)p.r(x+i-.5,y-1.4,1.2,1.2,'#e5b323')}
function beacon(p,x,y,t,ph=0){const a=t*5+ph,on=S(a)>0;p.r(x-1,y,2.4,1,'#22262c');p.mat(null,.8,on?1:.3,()=>p.rr(x-.8,y-2,2,2.2,on?'#ffb020':'#7a5210'));
 if(on)p.alpha(.14,()=>p.poly([[x,y-1],[x+C(a)*16,y-4+S(a)*2],[x+C(a)*16,y+3+S(a)*2]],'#ffc24d'))}

/* ---------- the apron seen through the big door ---------- */
function apron(p,x,y,w,h,t,day,gold,n,close=false){
 const gy=y+h*.5;
 p.grad(x,y,w,h*.52,[[0,mix('#070c22','#5f9ad0',day)],[1,mix(mix('#2a2450','#d7eaf4',day),'#f4a96a',gold*.8)]]);
 if(day<.45)for(let i=0;i<40;i++)p.mat(null,.1,.8,()=>p.px(x+hash(i*17)*w,y+hash(i*41)*h*.42,i%5?'#cfd8ff':'#ffffff'));
 for(let i=0;i<4;i++){const cx=x+fr(t/(100+i*33)+i*.27)*(w+40)-20,cy=y+4+i*3,c=mix('#2c3358','#f6f9fb',day);p.alpha(.7,()=>{p.ell(cx,cy,9+i,1.3,c);p.ell(cx-3,cy-1,4,1.6,c)})}
 /* hills, terminal and control tower far away */
 const pts=[[x,gy]];for(let i=0;i<=14;i++)pts.push([x+w*i/14,gy-5-hash(i*13)*5-S(i*.8)*2]);pts.push([x+w,gy]);p.poly(pts,mix('#121834','#6f91a6',day));
 p.r(x+w*.02,gy-8,w*.2,8,mix('#1c2240','#b9c6d0',day));for(let i=0;i<w*.2-3;i+=3)p.mat(null,.5,day<.5?.9:0,()=>p.r(x+w*.02+1.5+i,gy-5.6,1.8,1.6,day<.5?(hash(i*7)>.3?'#ffd27a':'#4a5070'):'#5f7f96'));
 const tx=x+w*.9;p.r(tx,gy-22,2.6,22,mix('#232a4a','#c3ced6',day));p.poly([[tx-3,gy-22],[tx+5.6,gy-22],[tx+4.4,gy-26],[tx-1.8,gy-26]],mix('#39426a','#dfe8ee',day));p.mat(null,.8,.8,()=>p.r(tx-1.6,gy-25,5.8,1.8,day<.5?'#8fe0d0':'#7fc0e0'));
 /* floodlight masts */
 for(const u of [.06,.76]){const mx=x+w*u;p.r(mx,gy-27,.9,27,'#3a414c');p.r(mx-3,gy-28,7,2,'#2b3138');if(day<.6){p.mat(null,.3,1,()=>{for(let i=0;i<3;i++)p.r(mx-2.6+i*2.4,gy-27.4,1.6,1.2,'#fff2c8')});p.alpha(.09,()=>p.poly([[mx-2,gy-26],[mx+3,gy-26],[mx+22,y+h],[mx-18,y+h]],'#ffe9b0'))}}
 /* another plane takes off far away */
 {const q=fr(t/26+.4);if(q<.7){const ax=x+w*(1.05-q*1.5),ay=gy-12-q*q*44;p.r(ax,ay,9,1.4,mix('#4a5480','#f4f6f8',day));p.r(ax+7,ay-2.4,1.6,2.6,'#2f8a86');p.r(ax+3,ay+1,3,1,'#8a93a8');p.mat(null,.3,1,()=>p.px(ax,ay,fr(t*1.4)<.5?'#ff5040':'#ffffff'))}}
 /* concrete apron, joints and taxi lines */
 p.grad(x,gy,w,y+h-gy,[[0,mix('#232838','#a9b0b4',day)],[1,mix('#151926','#8a9096',day)]]);
 for(let i=0;i<9;i++)p.poly([[x+w*i/9+8,gy],[x+w*i/9+8.6,gy],[x+w*i/9-4,y+h],[x+w*i/9-5,y+h]],mix('#0e111c','#7a8086',day));
 p.r(x,gy+h*.3,w,1,'#e5b323');p.r(x,gy+h*.05,w,.6,mix('#5a5a50','#e9eef0',day));
 if(close)freighter(p,x+w*.02,y-h*.14,w*1.5,h*1.07,t,day,false);else freighter(p,x+w*(n?.02:.04),y+h*.01,w*(n?1.02:.92),h*.73,t,day,n)}

/* a twin freighter, nose to the left, main cargo door raised, and the loader that lifts the units */
function freighter(p,x,y,w,h,t,day,n){
 const body=mix('#8089ab','#f2f5f7',day),shade=mix('#4c5478','#c2ccd5',day),belly=mix('#3a4064','#9aa6b2',day),teal=mix('#1d5560','#1f8a86',day),gy=y+h*.93;
 const X=u=>x+w*u,Y=v=>y+h*v;
 /* shadow under the plane */p.alpha(.35,()=>p.ell(X(.48),gy,w*.4,2,'#04060c'));
 /* tail and far stabiliser */
 p.poly([[X(.76),Y(.36)],[X(.9),Y(.02)],[X(.99),Y(.02)],[X(.93),Y(.42)]],teal);p.poly([[X(.84),Y(.2)],[X(.955),Y(.2)],[X(.945),Y(.28)],[X(.81),Y(.28)]],'#e9a62c');
 /* fuselage: nose, barrel, tail cone */
 p.poly([[X(.04),Y(.55)],[X(.07),Y(.44)],[X(.13),Y(.36)],[X(.22),Y(.33)],[X(.76),Y(.33)],[X(.95),Y(.37)],[X(.99),Y(.42)],[X(.82),Y(.63)],[X(.72),Y(.69)],[X(.16),Y(.69)],[X(.08),Y(.65)]],body);
 p.poly([[X(.05),Y(.58)],[X(.9),Y(.54)],[X(.72),Y(.69)],[X(.16),Y(.69)],[X(.08),Y(.65)]],shade);p.poly([[X(.1),Y(.65)],[X(.76),Y(.65)],[X(.72),Y(.69)],[X(.16),Y(.69)]],belly);
 p.r(X(.09),Y(.535),w*.78,h*.028,teal);p.r(X(.09),Y(.57),w*.77,h*.008,'#e9a62c');p.r(X(.22),Y(.335),w*.54,.7,lt(body,.5));
 /* cockpit windows */p.mat(null,.95,day<.5?.4:0,()=>{for(let i=0;i<3;i++)p.poly([[X(.085+i*.024),Y(.45-i*.02)],[X(.104+i*.024),Y(.43-i*.02)],[X(.104+i*.024),Y(.48-i*.015)],[X(.085+i*.024),Y(.5-i*.015)]],day<.5?'#8fd0e8':'#2b4660')});
 for(let i=0;i<9;i++)p.r(X(.17+i*.068),Y(.4),.4,h*.12,shade);
 /* main deck door swung up, the hold lit inside */
 const dx=X(n?.22:.2),dw=w*.14;p.mat(null,.3,.55,()=>{p.r(dx,Y(.37),dw,h*.19,'#3a2e1c');p.r(dx+1,Y(.37)+1,dw-2,1.4,'#ffe2a0');for(let i=2;i<dw-3;i+=4)p.r(dx+i,Y(.44),3,h*.1,i%8?'#8a6a3a':'#a8874a')});
 p.poly([[dx,Y(.37)],[dx+dw,Y(.37)],[dx+dw+3,Y(.19)],[dx+3,Y(.19)]],shade);p.r(dx+3,Y(.19),dw,1,lt(body,.3));p.r(dx+2,Y(.2),.6,h*.17,'#59606c');p.r(dx+dw-1,Y(.2),.6,h*.17,'#59606c');
 /* wing and engine */
 p.poly([[X(.42),Y(.56)],[X(.58),Y(.55)],[X(.8),Y(.68)],[X(.78),Y(.71)]],belly);p.poly([[X(.4),Y(.555)],[X(.56),Y(.55)],[X(.78),Y(.66)],[X(.74),Y(.675)]],shade);p.r(X(.775),Y(.6),1,h*.08,teal);
 const ex=X(.46),ey=Y(.68),er=h*.115;p.r(ex+2,ey-er-1,w*.05,3,shade);p.rr(ex-.8,ey-er-.8,w*.12+1.6,er*2+1.6,belly);p.rr(ex,ey-er,w*.12,er*2,mix('#28606c','#2f9a94',day));p.r(ex+1,ey-er+.6,w*.12-2,1,lt(teal,.45));p.r(ex,ey+er*.3,w*.12,er*.7,teal);p.r(ex+w*.035,ey-er,1.2,er*2,'#e9a62c');p.ell(ex+1,ey,2.4,er,'#59606c');p.ell(ex+1,ey,1.6,er*.8,'#14161c');
 for(let j=0;j<4;j++){const a=t*9+j*1.57;for(let r=1;r<er*.7;r+=.8)p.r(ex+1+S(a)*r*.25,ey+C(a)*r,.6,.6,'#7d8694')}p.r(ex+w*.12,ey-er*.55,2.4,er*1.1,'#4a515c');
 /* landing gear */for(const [u,r] of [[.17,2.2],[.55,2.8],[.61,2.8]]){p.r(X(u),Y(.68),1.2,gy-Y(.68)-r,'#59606c');p.ell(X(u)+.5,gy-r,r,r,'#0e1016');p.ell(X(u)+.5,gy-r,r*.4,r*.4,'#8a93a0')}
 /* high loader raising a pallet to the door, its operator on the platform */
 {const up=(S(t*.45)+1)/2*.56,lx=dx+dw*.55,py=gy-(7+up*21)*.6;highLoader(p,lx,gy,18,{t,up,load:'net'});person(p,lx-9,py,t,{i:2,act:'signal',vest:'#f2c22c',helmet:'#f4f4f4',sc:.36});beacon(p,lx-14,gy-5,t)}
 /* tug pulling dollies across the apron */
 {const q=fr(t/21);tug(p,x+w*(1.12-q*1.35),y+h*.88,8.4,{t,f:-1,dist:q*1.35*w,carts:3})}
 /* marshaller with light wands */
 person(p,X(.02)+4,gy+2,t,{i:1,top:'#2f3e5a',act:'signal',vest:'#c6e04a',helmet:'#f4f4f4',sc:.48});
 /* aircraft lights */p.mat(null,.3,1,()=>{if(fr(t/1.6)<.14){p.px(X(.5),Y(.32),'#ff3a30');p.px(X(.45),Y(.7),'#ff3a30')}if(fr(t/1.1)<.1)p.px(X(.99),Y(.41),'#ffffff');p.px(X(.785),Y(.69),'#59f08a')})}

/* ---------- the warehouse ---------- */
function shell(p,W){
 p.mat(.05,.35,0,()=>{p.r(0,0,W,FL,'#46566a');for(let x=0;x<W;x+=5){p.r(x,0,2.2,FL,'#52647a');p.r(x+2.2,0,.5,FL,'#6a7e96');p.r(x+4.4,0,.6,FL,'#2e3a4a')}
  p.r(0,FL-9,W,9,'#3a4656');for(let i=0;i<W/6;i++){const h=hash(i*41+3);p.alpha(.3,()=>p.r(h*W,FL-8+hash(i*7)*7,1+h*4,.5,'#9aa8b8'))}
  for(let x=2;x<W;x+=6)p.poly([[x,FL-3],[x+3,FL-3],[x+1,FL],[x-2,FL]],'#d9a41f')});
 /* steel truss, cable tray and ducts */
 p.mat(.24,.5,0,()=>{p.r(0,0,W,3,'#1c232e');p.r(0,9,W,1.4,'#28313e');for(let x=0;x<W;x+=16){p.poly([[x,9],[x+1.2,9],[x+9,3],[x+7.8,3]],'#28313e');p.poly([[x+16,9],[x+14.8,9],[x+8,3],[x+9.2,3]],'#1f2732')}
  p.r(0,11,W,.6,'#e5b323')})}
function doorFrame(p,x,y,w,t,day){const h=FL-y;
 p.mat(.3,.5,0,()=>{/* rolled shutter above */p.rr(x-3,y-7,w+6,7,'#8a96a4');for(let i=0;i<5;i++)p.r(x-3,y-6+i*1.3,w+6,.4,'#59636f');p.r(x,y,w,1.6,'#aab5c0');
  for(const [a,c] of [[x-4,'#59636f'],[x+w,'#48515c']]){p.r(a,y,4,h,c);for(let i=1;i<h;i+=6)p.poly([[a,y+i+3],[a+4,y+i],[a+4,y+i+3],[a,y+i+6]],'#e5b323')}
  p.r(x-4.6,FL-5,5,5,'#1c2026');p.r(x+w-.4,FL-5,5,5,'#1c2026')})}
function coldRoom(p,x,w,t,n){const y=23,h=FL-y;
 p.mat(.2,.6,0,()=>{p.r(x-2,y-8,w+4,h+8,'#dfe8ee');for(let k=x-2;k<x+w+2;k+=(w+4)/4)p.r(k,y-8,.4,h+8,'#b4c2cc');p.r(x-2,y-8,w+4,.6,'#ffffff')});
 /* the sliding door, half open: cold blue inside with flowers on shelves */
 const open=w*.46;
 p.mat(.07,.3,.35,()=>p.clip(x+1,y,open,h,()=>{p.grad(x+1,y,open,h,[[0,'#1d4a72'],[1,'#5a9cbf']]);for(let r=0;r<3;r++){const sy=y+10+r*11;p.r(x+1,sy,open,.8,'#bfd4e0');for(let i=0;i<open-3;i+=5){p.r(x+2+i,sy-4.4,4,4.4,(i+r)%2?'#e4ecf0':'#c9a06a');for(let k=0;k<3;k++)p.ell(x+3+i+k,sy-5.4-(k%2),.6,.7,['#d94a5c','#f2e9e4','#e9c46a'][(k+r)%3])}}p.r(x+3,y+1,open-5,1,'#e8fbff')}));
 p.mat(.3,.75,0,()=>{p.r(x+1+open,y,w-open-2,h,'#c3d0da');p.r(x+1+open,y,1,h,'#f4f9fc');for(let k=y+6;k<FL;k+=7)p.r(x+2+open,k,w-open-4,.5,'#9fb0bd');p.r(x+open+3,y+18,1.4,9,'#3a444e');p.r(x,y-1.6,w,1.6,'#6b7a86')});
 p.mat(.32,.8,.6,()=>{p.r(x+w*.14,y-6.4,w*.72,5,'#0d1b12');p.text('+2.0 °C',x+w/2,y-6,fr(t*1.3)<.5?'#6dff9c':'#4fe088',Math.min(3.8,w/8),'monospace','center')});
 p.mat(.3,.4,.2,()=>{p.r(x+open+4,y+4,w-open-8,7,'#1f4e79');if(!n)p.text(es()?'FRÍO':'COLD',x+open+4+(w-open-8)/2,y+4.8,'#ffffff',4.6,undefined,'center')});
 for(let i=0;i<10;i++){const v=fr(t/5+hash(i*13));p.alpha((1-v)*.2,()=>p.ell(x+hash(i*29)*open+v*6,FL-1+v*5-S(v*3)*2,2+v*4,.8+v*1.4,'#e8f7ff'))}}
/* X-ray tunnel with its roller belt; the boxes go through */
function xray(p,x,y,w,t){const top=y-10;
 for(const k of [x+1,x+w*.33,x+w*.66,x+w-2])p.r(k,top,1.4,10,'#3a434e');iso(p,x,top+1.6,w,2.6,7,'#8d99a6');
 for(let i=1;i<w-1;i+=2.6){p.r(x+i,top-1.4,1.6,.8,'#e0e6ec');p.r(x+i+.6,top-2.6,1.6,.6,'#aab4be')}
 const box=(u,i)=>crate(p,x+u*(w-8),top-1.4,7,5+(i%2)*2,5,i%2?'#c9a06a':'#d6b27e');
 const us=[0,1,2].map(i=>fr(t/9+i/3));us.forEach((u,i)=>{if(u<.36||u>.62)box(u,i)});
 const tx=x+w*.33,tw=w*.36;iso(p,tx,top-.4,tw,17,10,'#d5dbe1');p.r(tx,top-17.4,tw,2.4,'#2f8a86');p.r(tx+1.6,top-11,tw-3.2,9.6,'#12161c');
 p.alpha(.85,()=>{for(let i=0;i<tw-3.6;i+=2){const s=S(t*4+i)*.3;p.r(tx+2+i+s,top-11,1.4,7.4,'#3a3f46')}});
 p.mat(null,.5,.8,()=>{p.r(tx+2,top-10.6,tw-4,.6,'#6fd8ff');p.r(tx+tw*.2,top-14,2,1.4,'#ffb020');p.r(tx+tw*.2+3,top-14,2,1.4,fr(t)<.5?'#59f08a':'#1d5a38')});
 /* the operator's screen with the false-colour image */
 const mx=x+Math.min(w*.7,w-17),my=top-22;p.r(mx+6,my+11,.9,11,'#3a434e');p.rr(mx-1,my-1,16,12.6,'#14171d');p.mat(null,.8,.85,()=>{p.r(mx,my,14,10.6,'#e9eef2');const k=Math.floor(t/3)%3;p.r(mx+2,my+3,9,6,'#e8a04a');p.r(mx+3+k,my+4,4,3,'#4a9a5a');p.ell(mx+9-k,my+6,1.8,1.8,'#2f6fd1');p.r(mx+2,my+1,6,.8,'#59606c');p.r(mx,my+2+fr(t/2)*8,14,.4,'#2f8a86')})}
function fixtures(p,x,y){/* dangerous goods placards, extinguisher and first aid */
 p.mat(.3,.5,0,()=>{for(const [i,c] of [['#c0392b'],['#f2b22c'],['#f4f4f0'],['#2f6fd1']].entries()){const a=x+i*7,b=y;p.poly([[a,b],[a+3,b-3],[a+6,b],[a+3,b+3]],c[0]);p.r(a+2.6,b-1,.8,2,'#14161c')}
  p.rr(x+31,y+3,4,11,'#c0392b');p.r(x+32.2,y+1.4,1.6,1.8,'#14161c');p.r(x+31.6,y+6,2.8,3,'#f4efe2')})}
function shelving(p,x,w){p.mat(.2,.4,0,()=>{for(const k of [0,w/2,w])p.r(x+k-.6,17,1.4,FL-17,'#2f5f9e');for(const sy of [30,45]){p.r(x,sy,w,1.3,'#d9791e');p.r(x,sy+1.3,w,.4,'#8a4a10')}});
 p.mat(.17,.12,0,()=>{for(const [j,sy] of [30,45,59].entries()){let bx=x+1.4,i=0;while(bx<x+w-4){const h=hash(j*31+i*17+x),bw=Math.min(5+h*4,x+w-1-bx),bh=5+h*4.6,c=['#c9a06a','#b88d55','#d6b27e','#e4e0d4'][(i+j)%4];p.r(bx,sy-bh,bw,bh,c);p.r(bx,sy-bh,bw,.5,lt(c,.3));p.r(bx+1,sy-bh*.65,2.4,1.8,'#f7f3e6');if(h>.55)p.r(bx+bw*.55,sy-bh,.8,bh,'#2f8a86');bx+=bw+.5;i++}}})}

function workstation(p,L,dx,dw,t,now){const top=71,q=dx+dw;
 p.r(dx+2,top+3,2.4,89-top-3,'#232b36');p.r(q-5,top+3,2.4,89-top-3,'#232b36');p.r(dx+4,83,dw-8,1.4,'#323c49');
 /* under the counter: rolls of labels, the spare net, the floor scale's box */
 for(let i=0;i<3;i++){p.ell(dx+12+i*7,80,3,3,'#e8e4da');p.ell(dx+12+i*7,80,1,1,'#6b5a45')}netted(p,q-34,87,16,10,8,1);
 iso(p,dx,top+3,dw,3,19,'#7d8a98',{top:'#b4bfca'});p.r(dx,top+.6,dw,.8,'#2f8a86');
 p.mat(.87,.55,0,()=>{
  lampDesk(p,dx+dw*.035,top-2,'#2f8a86');
  /* clipboard with the manifest */papers(p,dx+dw*.11,top-1,5,13);p.r(dx+dw*.11+4,top-6.4,7,1,'#59606c');
  /* label printer pushing out a waybill label */
  const lx=dx+dw*.23,o=fr(t/6)*3.6;iso(p,lx,top-1.6,11,7,6,'#2f3742');p.r(lx+1.4,top-5.6,8,1,'#0e1016');p.r(lx+2.4,top-5,6,2+o,'#fffdf4');for(let i=0;i<5;i++)p.r(lx+3+i,top-4.2,.5,1.4+o*.5,'#14161c');p.mat(null,.6,1,()=>p.r(lx+8.6,top-7.6,1,1,'#59f08a'));
  monitor(p,dx+dw*.39,top-2.6,L.n?29:32,15,(x,y,w,h)=>rowsUI(p,x,y,w,h,t,{head:'#146c74',title:es()?'GUÍA AÉREA':'AIR WAYBILL'}));
  keyboard(p,dx+dw*.41,top+1.4,L.n?16:19);p.rr(dx+dw*.41+(L.n?18:22),top-.4,2.6,1.8,'#2b2e36');
  if(!L.n)monitor(p,dx+dw*.62,top-3,19,11,(x,y,w,h)=>{p.r(x,y,w,h,'#0f1a28');p.r(x,y,w,2.4,'#1f4e79');for(let i=0;i<4;i++){const ok=(i+Math.floor(t/4))%4;p.r(x+1.4,y+4+i*2.1,w*.34,.8,'#8aa4c0');p.r(x+w*.52,y+3.8+i*2.1,w*.4,1.2,['#3fae62','#3fae62','#e6b04a','#4a7ab0'][ok])}});
  /* barcode gun on its cradle */const sx=dx+dw*(L.n?.74:.775);p.r(sx,top-3,6,1.6,'#2b3138');p.r(sx+1.4,top-8,2.4,5,'#343a42');p.rr(sx-1,top-11,8,3.6,'#e5a823');p.mat(null,.5,1,()=>p.r(sx-1.4,top-10,.8,1.4,'#ff5040'));
  /* security seals, radio and the hi-vis vest folded */
  if(!L.n){for(let i=0;i<4;i++){p.r(dx+dw*.835+i*2.4,top-3-(i%2),1.4,2.8,'#f2b22c');p.r(dx+dw*.835+i*2.4+.4,top-5-(i%2),.5,2,'#c9ced4')}
   p.r(dx+dw*.335,top-9,3,8,'#22262c');p.r(dx+dw*.335+.5,top-12,.6,3,'#14161c');p.r(dx+dw*.335+.6,top-7.6,1.8,1.8,'#7fd08a');
   const vx=q-dw*.075;p.poly([[vx,top-1],[vx+12,top-1],[vx+15,top-5],[vx+3,top-5]],'#c6e04a');p.r(vx+3,top-3.4,10,.8,'#eef2f4');
   p.rr(vx+4,top-8,7,3.6,'#f2c22c');p.r(vx+3,top-4.8,9,.8,'#b8901a')}
  mug(p,dx+dw*(L.n?.9:.56),top+1.2,t,'#146c74')})}

const doorBox=(W,L)=>L.n?{x:W*.23,w:W*.54}:{x:W*.19,w:W*.485};
const lamps=(W,day)=>{const L=lay(W);const a=L.n
 ?[{x:W*.5,y:12,r:64,k:.6,col:'#dfeaff'},{x:L.cx+L.cw*.4,y:40,r:34,k:.8,z:.5,col:'#7fd4ff',always:1},{x:L.dx+L.dw*.1,y:57,r:36,k:.95,z:1,col:'#ffd29a',always:1},{x:W*.87,y:34,r:44,k:.7,col:'#ffcf8f'},{x:W*.5,y:46,r:52,k:.5,z:.4,col:'#ffb45a'},{x:L.dx+L.dw*.55,y:56,r:28,k:.45,z:1,col:'#bfe0ff',always:1}]
 :[{x:W*.12,y:13,r:74,k:.65,col:'#dfeaff'},{x:L.cx+L.cw*.4,y:40,r:44,k:.9,z:.5,col:'#7fd4ff',always:1},{x:L.dx+L.dw*.07,y:57,r:42,k:1,z:1,col:'#ffd29a',always:1},{x:W*.79,y:14,r:92,k:.85,col:'#ffcf8f'},{x:L.dx+L.dw*.5,y:44,r:96,k:.55,z:.35,col:'#ffb45a'},{x:L.dx+L.dw*.55,y:55,r:34,k:.5,z:1,col:'#bfe0ff',always:1}];return a};

/* ---------- phone: the nose of the freighter in the big door, one large ULD, one loadmaster, the desk ---------- */
const mob=W=>{const dw=Math.max(34,Math.min(58,W*.4));return {door:{x:W*.07,w:W*.77},dw,dx:Math.max(22,Math.min(W*.37,W-dw-32))}};
function drawCargoTerminalMobile(p,{W,H=90,t=0,now=null}){const L=mob(W),D=L.door,{dx,dw}=L,{day,gold}=hourOf(now),dy=16;
 shell(p,W);
 p.mat(.45,.4,0,()=>{const x=W*.92;p.r(x-.3,10,.6,7,'#14161c');p.poly([[x-3,17],[x+3,17],[x+6,21],[x-6,21]],'#8d99a6');p.mat(null,.4,1,()=>p.r(x-5,21,10,1.4,'#fff4d8'))});
 floor(p,W,FL,H,'#4d5866',{kind:'concrete',gl:.78});
 p.mat(.03,.3,.14+(1-day)*.04,()=>p.clip(D.x,dy,D.w,FL-dy,()=>apron(p,D.x,dy,D.w,FL-dy,t,day,gold,false,true)));
 doorFrame(p,D.x,dy,D.w,t,day);beaconAt(p,D.x-2,dy+9,t);beaconAt(p,D.x+D.w+2,dy+9,t+1);
 p.mat(.228,.75,0,()=>{p.alpha(.55,()=>p.poly([[D.x,FL],[D.x+D.w,FL],[D.x+D.w+26,H],[D.x-12,H]],mix('#5a4a42','#9aa6ae',day)));p.r(0,66.5,W,1,'#e5b323')});
 const ux=Math.max(3,W*.045),px=W*.89;
 ySort(p,[
  {x:ux+16,y:74,w:32,draw:()=>zoom(p,ux,74,1.4,()=>uld(p,ux,74,19,17,10,'#b9c5d0','AKE'))},
  {x:px,y:W<100?89.5:82,w:16,draw:()=>person(p,px,W<100?89.5:82,t,{i:1,sc:1.42,top:'#2f6f8a',act:'scan',f:-1,vest:'#f2a12c',helmet:'#f4f4f4',long:true})},
  deskM(p,{x:dx,w:dw,col:'#7d8a98',t,head:'#146c74',title:es()?'GUÍA AÉREA':'AIR WAYBILL',at:.5,sw:Math.min(38,dw-4),body:(x,y,w,h)=>{const k=Math.floor(t)%4;p.r(x+w*.2,y+5,w*.6,2.4,'#59606c');p.poly([[x+w*.42,y+5],[x+w*.54,y+5],[x+w*.36,y+1]],'#59606c');p.poly([[x+w*.42,y+7.4],[x+w*.54,y+7.4],[x+w*.36,y+11.4]],'#59606c');for(let i=0;i<4;i++)p.r(x+3+i*(w-6)/4,y+h-3,(w-6)/4-1,2,i<=k?'#3fae62':'#c3ced8')}})
 ],FL,H)}
const lampsM=W=>[{x:W*.92,y:22,r:70,k:.75,col:'#ffcf8f'},{x:W*.45,y:44,r:80,k:.6,z:.35,col:'#ffb45a'},{x:W*.55,y:54,r:36,k:.7,z:1,col:'#bfe0ff',always:1},{x:W*.16,y:40,r:46,k:.8,z:.8,col:'#dfeaff',always:1}];
function lookCargoTerminalMobile({W,t,now}){const L=mob(W),{day}=hourOf(now),D=L.door,k=roomLight(now,{side:-1,win:[D.x,16,D.w,44],floor:FL,warm:'#ffcf8f',lamps:lampsM(W),reflect:.8,fog:.18});
 return {...k,ambient:mix(k.ambient,day<.5?'#5a78c8':'#c4d8ec',.3),sunK:k.sunK*.75}}

export function drawCargoTerminal(p,{W,H=90,t=0,now=null}){if(isMob(W))return drawCargoTerminalMobile(p,{W,H,t,now});
 const L=lay(W),{n}=L,{day,gold}=hourOf(now),D=doorBox(W,L),dy=17;
 shell(p,W);
 /* high-bay lamps */
 (n?[W*.12,W*.87]:[W*.09,W*.72,W*.92]).forEach(x=>p.mat(.45,.4,0,()=>{p.r(x-.3,10,.6,3,'#14161c');p.poly([[x-3,13],[x+3,13],[x+6,16.4],[x-6,16.4]],'#8d99a6');p.mat(null,.4,1,()=>p.r(x-5,16.4,10,1.2,'#fff4d8'))}));
 floor(p,W,FL,H,'#4d5866',{kind:'concrete',gl:.78});
 p.mat(.03,.3,.14+(1-day)*.04,()=>p.clip(D.x,dy,D.w,FL-dy,()=>apron(p,D.x,dy,D.w,FL-dy,t,day,gold,n)));
 doorFrame(p,D.x,dy,D.w,t,day);
 /* floor: what enters by the door, guide lines, roller deck and keep-clear box */
 p.mat(.228,.75,0,()=>{p.alpha(.55,()=>p.poly([[D.x,FL],[D.x+D.w,FL],[D.x+D.w+30,H],[D.x-14,H]],mix('#5a4a42','#9aa6ae',day)));
  for(const [a,k] of [[D.x,-1],[D.x+D.w,1]])p.poly([[a,FL],[a+1,FL],[a+k*22+2,H],[a+k*22,H]],'#e5b323');
  p.r(0,66.5,W,.8,'#e5b323');for(let x=3;x<W;x+=8)p.poly([[x,79],[x+4,79],[x+2,80.4],[x-2,80.4]],'#e5b323')});
 coldRoom(p,L.cx,L.cw,t,n);
 if(!n){shelving(p,W*.905,W*.09);
  p.mat(.28,.4,0,()=>{clock(p,W*.73,23,5.4,now);p.rr(W*.752,18,W*.078,12,'#0f1a28')});p.mat(.3,.7,.7,()=>{p.text(es()?'VUELO 7C':'FLIGHT 7C',W*.791,19.4,'#ffd34d',3.8,'monospace','center');p.text(es()?'CIERRE 18:30':'CUT-OFF 18:30',W*.791,24.6,fr(t/2)<.7?'#6dff9c':'#2f8a58',4,'monospace','center')});
  p.mat(.3,.5,0,()=>fixtures(p,W*.833,23));beaconAt(p,D.x-2,dy+9,t);beaconAt(p,D.x+D.w+2,dy+9,t+1)}
 else p.mat(.28,.4,0,()=>clock(p,W*.87,23,5,now));
 const F=drive(t,{a:D.x+D.w*.09,b:D.x+D.w*(n?.3:.38),speed:8}),lifter=()=>forklift(p,F.x,66.5,26,{t,dist:F.dist,lift:F.lift,load:F.loaded?'net':null,brake:F.brake,color:'#e07b1c'});
 const C=shuttle(t,{a:W*.885,b:L.xr-4,speed:6,rest:2.2,restAct:'check'});
 ySort(p,n?[
  {x:W*.11,y:72,w:24,draw:()=>uld(p,W*.035,72,19,17,10,'#b9c5d0','AKE')},
  {x:F.x,y:66.5,w:32,draw:lifter},
  {x:W*.89,y:72,w:36,draw:()=>xray(p,L.xr,72,L.xw,t)},
  {x:W*.87,y:85,w:24,draw:()=>netted(p,W*.79,85,W*.16,14,9,0)},
  {x:L.dx+L.dw/2,y:89,w:L.dw,gl:.55,z:.8,sh:.4,draw:()=>workstation(p,L,L.dx,L.dw,t,now)}
 ]:[
  {x:W*.055,y:73,w:30,draw:()=>uld(p,W*.018,73,24,21,13,'#b9c5d0','AKE 2041')},
  {x:W*.135,y:69,w:28,draw:()=>netted(p,W*.105,69,24,19,11,3)},
  {x:W*.175,y:72,w:10,draw:()=>person(p,W*.176,72,t,{i:1,top:'#2f6f8a',act:'scan',vest:'#f2a12c',helmet:'#f4f4f4',long:true})},
  {x:F.x,y:66.5,w:34,draw:lifter},
  {x:W*.8,y:73,w:W*.2,draw:()=>xray(p,L.xr,73,L.xw,t)},
  {x:W*.73,y:76,w:10,draw:()=>person(p,W*.725,77,t,{i:0,top:'#2f3e5a',pants:'#20283a',act:'phone',vest:'#c6e04a'})},
  {x:W*.955,y:71,w:22,draw:()=>uld(p,W*.93,71,19,17,10,'#8fa9c2','PMC')},
  {x:W*.94,y:86,w:34,draw:()=>netted(p,W*.9,86,32,22,13,0)},
  /* a colleague carries a box to the X-ray */
  {x:C.x,y:84,w:10,draw:()=>{person(p,C.x,84,t,{i:2,top:'#46607a',act:C.act,from:C.from,k:C.k,lift:C.lift,dist:C.dist,f:C.f,box:C.hasBox,vest:'#f2a12c',helmet:'#f2c22c'});
    if(!C.hasBox)crate(p,(C.boxAt==='a'?W*.885+2:L.xr-13),84,7,5.6,4)}},
  {x:L.dx+L.dw/2,y:89,w:L.dw,gl:.55,z:.8,sh:.4,draw:()=>workstation(p,L,L.dx,L.dw,t,now)}
 ],FL,H)}
function beaconAt(p,x,y,t){p.mat(.34,.4,0,()=>beacon(p,x,y,t))}

export function lookCargoTerminal({W,t,now}){if(isMob(W))return lookCargoTerminalMobile({W,t,now});
 const L=lay(W),{day,gold}=hourOf(now),D=doorBox(W,L);
 const k=roomLight(now,{side:-1,win:[D.x,17,D.w,43],floor:FL,warm:'#ffcf8f',lamps:lamps(W).map(l=>({...l,k:l.k*(1+(l.always?0:.02*S(t*9+l.x)))})),reflect:.8,fog:.2});
 return {...k,ambient:mix(k.ambient,day<.5?'#5a78c8':'#c4d8ec',.3),sunK:k.sunK*.75}}
