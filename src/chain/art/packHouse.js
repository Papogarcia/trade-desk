/* La bodega de empaque de Ruta Andina Export (Etapa 3): nave amplia de concreto y lámina con tragaluces, dos cuartos
   fríos con cortina de tiras y vaho, estantería, muelle con camión refrigerado, estibas en isométrico, zunchadora,
   báscula de piso con pantalla, mesa de inspección con lámpara, montacargas que va y viene y, al frente, la mesa del
   coordinador. La luz la calcula lux.js. Nada lleva marcas reales. */
import {dk,lt,mix,hash,fr,floor,ySort,iso,crate,palletLoad,keyboard,monitor,mug,papers,lampDesk,clock,person,isMob,deskM,zoom} from './props.js';
import {roomLight,hourOf} from './lux.js';
import {forklift,palletJack,drive,shuttle} from '../../cinematics/art/actors.js';
import {store} from '../../core/store.js';
/* signs follow the language of the interface */
const es=()=>!store.G||store.G.lang!=='en';
const S=Math.sin,FL=60;
const lay=W=>W<260
 ?{n:true,c1:W*.035,cw:W*.215,c2:W*.275,dk:W*.72,dw:W*.25,sky:[W*.5,9,W*.18,8]}
 :{n:false,c1:W*.025,cw:W*.105,c2:W*.145,dk:W*.805,dw:W*.17,sky:[W*.38,9,W*.17,8]};

function shell(p,W,t,day,L){
 /* corrugated sheet above, concrete block below */
 p.mat(.05,.35,0,()=>{p.r(0,0,W,24,'#8a949e');for(let x=0;x<W;x+=4){p.r(x,0,1.6,24,'#9ca6b0');p.r(x+2.8,0,.6,24,'#727c86')}for(let i=0;i<W/9;i++){const h=hash(i*41+3);p.alpha(.25,()=>p.r(h*W,6+hash(i*7)*14,.6,2+h*5,'#8a5a3a'))}});
 p.mat(.06,.05,0,()=>{p.r(0,24,W,FL-24,'#c3c6c4');for(let r=0;r<8;r++){const y=24+r*4.6;p.r(0,y,W,.4,'#a5a9a8');for(let x=(r%2)*6;x<W;x+=12){p.r(x,y,.4,4.6,'#a5a9a8');const h=hash(x*7+r*131);if(h>.55)p.r(x+2+h*6,y+1+h*2,1+h*2,.5,h>.8?'#d6d8d4':'#adb0ae')}}});
 /* skylights */
 const sk=day>.4?mix('#a8cfe8','#eef8ff',day):mix('#1a2444','#3b4a72',day);
 for(let i=0;i<5;i++){const x=W*(.04+i*.2);p.mat(.07,.8,.15+day*.5,()=>p.r(x,2,W*.09,7,sk));p.mat(.12,.3,0,()=>{for(let k=0;k<4;k++)p.r(x+k*W*.03-.3,2,.7,7,'#4c545e')});
  if(day>.15)p.alpha((.05+.02*S(t/7+i*2))*day,()=>p.poly([[x,9],[x+W*.09,9],[x+W*.15,82],[x+W*.01,82]],'#fff6d8'))}
 /* steel truss and columns */
 p.mat(.3,.45,0,()=>{p.r(0,11,W,1.6,'#3c4754');p.r(0,17,W,1.2,'#333d49');for(let x=0;x<W;x+=14){p.poly([[x,17],[x+1,17],[x+8,12],[x+7,12]],'#3c4754');p.poly([[x+14,17],[x+13,17],[x+7,12],[x+8,12]],'#333d49')}});
 /* sprinkler and conduit pipes */
 p.mat(.2,.7,0,()=>{p.r(0,20,W,.9,'#b8372d');for(let x=9;x<W;x+=26){p.r(x,20.8,.7,1.6,'#b8372d');p.r(x-.6,22.2,1.9,.5,'#c9ced4')}p.r(0,23,W,.5,'#7c858e')})}

function coldRoom(p,x,w,t,label,temp,kind){const y=30,h=FL-y;
 /* insulated panel around the door */
 p.mat(.2,.5,0,()=>{p.r(x-3,y-13,w+6,h+13,'#e6ebef');for(let k=x-3;k<x+w+3;k+=(w+6)/4)p.r(k,y-13,.4,h+13,'#bcc6ce');p.r(x-3,y-13,w+6,.6,'#ffffff')});
 p.mat(.08,.3,.2,()=>p.clip(x,y,w,h,()=>{p.grad(x,y,w,h,[[0,'#26506e'],[1,'#4b84a4']]);
  for(let r=0;r<3;r++){const sy=y+9+r*8.5;p.r(x,sy,w,.8,'#aebfcb');for(let i=0;i<Math.floor((w-1)/5);i++){const bx=x+1+i*5;
    if(kind){p.r(bx,sy-4,4.4,4,(i+r)%2?'#c9a06a':'#b98f58');for(let k=0;k<3;k++)p.ell(bx+1+k*1.2,sy-4.6,.6,.6,['#e8862c','#f2b23a','#6fae3d'][(i+r)%3])}
    else{p.r(bx+1,sy-3,2.6,3,'#6f8796');for(let k=0;k<3;k++){p.r(bx+1.4+k*.8,sy-5.6-(k%2),.4,3,'#2f7d47');p.ell(bx+1.4+k*.9,sy-6-(k%2),.7,.7,['#d94a5c','#f2e9e4','#f08aa0','#e9c46a'][(i+k+r)%4])}}}}
  p.r(x+w*.3,y+1,w*.4,1.2,'#dff4ff')}));
 /* PVC strips that sway a little; the light goes through them */
 for(let i=0;i<w-.5;i+=2.6){const sw=S(t*1.3+i*.7)*.35*(i>w*.3&&i<w*.7?1.8:1);p.alpha(.3,()=>p.poly([[x+i,y],[x+i+2.9,y],[x+i+2.9+sw,FL-1],[x+i+sw,FL-1]],'#cfeefb'));p.alpha(.45,()=>p.poly([[x+i+.4,y],[x+i+.9,y],[x+i+.9+sw,FL-1],[x+i+.4+sw,FL-1]],'#ffffff'))}
 p.mat(.3,.6,0,()=>{p.r(x-1.2,y-1.4,w+2.4,1.8,'#8d99a5');p.r(x-1.2,y,1.2,h,'#8d99a5');p.r(x+w,y,1.2,h,'#6f7b87')});
 /* sign and digital thermometer */
 p.mat(.3,.5,.25,()=>{p.r(x,y-11.5,w,4.6,'#1f4e79');p.text(label,x+w/2,y-11.2,'#ffffff',Math.min(3.8,w/7),undefined,'center')});
 p.mat(.32,.8,.55,()=>{p.r(x+w*.16,y-6.4,w*.68,4.8,'#0d1b12');p.text(temp,x+w/2,y-6,Math.floor(t*2)%2?'#6dff9c':'#46d877',3.8,"'Jersey 20','IBM Plex Mono',monospace",'center')});
 p.mat(.3,.5,.9,()=>p.r(x+w*.88,y-5,1.2,1.2,'#8fe8ff'))}
function vapor(p,x,w,t){for(let i=0;i<12;i++){const v=fr(t/6+hash(i*13+x)),px=x+hash(i*29+x)*w+S(t*.6+i)*2+(v-.5)*5;p.alpha((1-v)*.22,()=>p.ell(px,FL-.5+v*5-S(v*3)*2.5,2+v*4,.8+v*1.4,'#e8f7ff'))}}

function evaporator(p,x,y,t){p.mat(.34,.5,0,()=>{iso(p,x,y,19,7,5,'#d5dade');for(const k of [5,13]){p.ell(x+k,y-3.5,3,3,'#3a434d');const a=t*7+k;for(let j=0;j<3;j++){const q=a+j*2.094;for(let r=.6;r<2.8;r+=.6)p.r(x+k+S(q)*r-.3,y-3.5+Math.cos(q)*r-.3,.7,.7,'#aeb8c2')}p.r(x+k-.5,y-4,1,1,'#e9eef2')}})}

function dock(p,x,w,t,day,n){const y=25,h=FL-y;
 p.mat(.04,.3,.1+day*.25,()=>p.clip(x,y,w,h,()=>{p.grad(x,y,w,h*.6,[[0,mix('#121a36','#8cc2ea',day)],[1,mix('#34406a','#e8f2f6',day)]]);
  for(let i=0;i<6;i++){const bw=w/6,bh=6+hash(i*19)*8;p.r(x+i*bw,y+h*.55-bh,bw-.6,bh,mix('#1c2340','#8fa3b4',day));if(day<.5)for(let k=0;k<4;k++)if(hash(i*7+k*3)>.5)p.r(x+i*bw+1+(k%2)*2.4,y+h*.55-bh+1.5+Math.floor(k/2)*2.4,1,1,'#ffd27a')}
  p.r(x,y+h*.55,w,h*.45,mix('#2b2f3c','#8f969c',day))}));
 /* the refrigerated truck, backed in with its doors open */
 const tx=x+w*.14,tw=w*.7;p.mat(.14,.5,0,()=>{p.r(tx,y+7,tw,h-12,'#f1f4f6');p.r(tx,y+7,tw,1.4,'#ffffff');for(let k=tx+3;k<tx+tw;k+=4)p.r(k,y+8.4,.4,h-14,'#d3d9de');
  p.r(tx+tw*.3,y+2.4,tw*.4,4.6,'#8b949e');for(let k=0;k<5;k++)p.r(tx+tw*.32+k*2,y+3.4,1,2.6,'#4a535c')});
 p.mat(.06,.2,.12,()=>p.r(tx+tw*.22,y+11,tw*.56,h-18,'#274b66'));
 p.mat(.1,.2,0,()=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++){const bw=tw*.56/3;p.r(tx+tw*.22+c*bw+.3,FL-7-4.6*(r+1),bw-.6,4.2,(r+c)%2?'#c9a06a':'#b88d55')}});
 p.mat(.2,.5,0,()=>{p.r(tx+tw*.14,y+10,tw*.08,h-16,'#dde3e8');p.r(tx+tw*.78,y+10,tw*.08,h-16,'#c3cbd2');p.r(tx,FL-5,tw,2,'#3a424b');p.ell(tx+4,FL-2,2.6,2.4,'#15171b');p.ell(tx+tw-4,FL-2,2.6,2.4,'#15171b')});
 p.mat(.14,.5,1,()=>{p.r(tx+1,FL-5,2,1,'#ff4a3a');p.r(tx+tw-3,FL-5,2,1,'#ff4a3a')});
 /* door frame, rolled door, bumpers and the dock light */
 p.mat(.3,.3,0,()=>{p.r(x-2.4,y-1,2.4,h+1,'#4a535c');p.r(x+w,y-1,2.4,h+1,'#3c444c');p.r(x-2.4,y-6,w+4.8,5,'#77828d');for(let i=0;i<4;i++)p.r(x,y-6+i*1.3,w,.4,'#515b65');p.r(x,y-1,w,2.4,'#aab3bb');
  for(let i=0;i<h;i+=4){p.r(x-2.4,y+i,2.4,2,'#e5b323');p.r(x+w,y+i+2,2.4,2,'#e5b323')}p.r(x+1,FL-4,3,4,'#1d1f22');p.r(x+w-4,FL-4,3,4,'#1d1f22')});
 if(!n){const go=Math.floor(t/8)%2;p.mat(.32,.6,0,()=>p.r(x-7.4,30,3.6,8,'#22262c'));p.mat(.34,.6,go?0:1,()=>p.ell(x-5.6,32,1.1,1.1,go?'#4a2220':'#ff5040'));p.mat(.34,.6,go?1:0,()=>p.ell(x-5.6,36,1.1,1.1,go?'#4dff8a':'#1d3a28'))}}

function racking(p,x,w){const post='#2f5f9e';
 p.mat(.24,.4,0,()=>{for(const k of [0,w/2,w])p.r(x+k-.6,28,1.4,FL-28,post);for(const sy of [38,49,59]){p.r(x,sy,w,1.3,'#d9791e');p.r(x,sy+1.3,w,.4,'#8a4a10')}});
 p.mat(.18,.12,0,()=>{for(const [j,sy] of [38,49,59].entries()){let bx=x+1.4,i=0;while(bx<x+w-6){const h=hash(j*31+i*17+x),bw=5+h*3,bh=4.5+h*3;if(h>.12){const c=['#c9a06a','#b88d55','#d6b27e','#e4e0d4'][(i+j)%4];p.r(bx,sy-bh,Math.min(bw,x+w-1-bx),bh,c);p.r(bx,sy-bh,Math.min(bw,x+w-1-bx),.5,lt(c,.3));p.r(bx+1,sy-bh*.65,2.6,1.8,'#f7f3e6');p.r(bx+bw*.55,sy-bh,.8,bh,dk(c,.14))}bx+=bw+.5;i++}}})}

function wallKit(p,x,t){/* fire extinguisher, electrical panel, green exit sign and first aid */
 p.mat(.3,.7,0,()=>{p.rr(x,44,4,11,'#c0392b');p.r(x+1.2,42.4,1.6,1.8,'#22262c');p.r(x+.6,47,2.8,3,'#f4efe2');p.r(x-.4,39,4.8,2.4,'#b8372d')});
 p.mat(.26,.5,0,()=>{iso(p,x+8,50,8,12,2,'#9aa4ae');p.r(x+9,40,6,.5,'#5b646d');p.r(x+11,43,2,2.4,'#e5b323');p.r(x+11.7,43.4,.6,1.6,'#22262c');p.r(x+11.6,24,.6,14,'#7c858e')});
 p.mat(.3,.4,.6,()=>{p.r(x+6,27,12,4.6,'#1f8a4c');p.r(x+8,28.8,5,1,'#ffffff');p.poly([[x+13,27.8],[x+16,29.3],[x+13,30.8]],'#ffffff')})}

function scale(p,x,y,t){iso(p,x,y,20,2.6,11,'#8d969f',{top:'#b9c2ca'});for(let k=1;k<5;k++)p.poly([[x+k*4,y-2.6],[x+k*4+.5,y-2.6],[x+k*4+7,y-6.4],[x+k*4+6.5,y-6.4]],'#8d969f');
 p.r(x+24,y-20,1.6,20,'#5b636b');p.r(x+20,y-.8,10,1,'#4a525a');crate(p,x+3,y-3.6,11,8,7,'#c9a06a');
 p.rr(x+18.5,y-29,14,9,'#232a31');p.mat(null,.8,.85,()=>{p.r(x+19.6,y-28,11.8,5,'#1a1206');p.text((392.2+S(t*3)*.1).toFixed(1),x+25.5,y-27.8,'#ffb84a',4,undefined,'center')});p.r(x+20,y-21.8,2,1,'#59f08a');p.r(x+23,y-21.8,2,1,'#b8372d')}
function strapper(p,x,y,t){const run=fr(t/5)<.55;iso(p,x,y,22,13,9,'#e8e6df');p.r(x+1,y-10,7,7,'#2b3138');p.ell(x+4.5,y-6.5,3,3,'#2f6fd1');p.ell(x+4.5,y-6.5,1,1,'#cfd8e2');if(run)p.r(x+4.5+S(t*12)*2,y-6.5+Math.cos(t*12)*2,.8,.8,'#ffffff');
 p.r(x+10,y-10,10,1,'#9aa3ad');p.r(x+17,y-7,3,1.4,'#b8372d');p.mat(null,.6,1,()=>p.r(x+17,y-10.4,1.4,1,run?'#59f08a':'#ffb14a'));
 /* the arch with the band round the box */
 p.r(x+4,y-29,1.6,16,'#6b737c');p.r(x+19,y-31,1.6,18,'#59616a');p.r(x+4,y-29,16.6,1.8,'#7d868f');crate(p,x+7.5+(run?0:S(t)*.6),y-13.4,9,8,6,'#d6b27e');p.r(x+11.4,y-21.4,1,8,'#1f6fd1');p.r(x+7.5,y-17.4,9,.7,'#1f6fd1')}
function inspection(p,x,y,t){p.r(x+1,y-13,1.4,13,'#5b636b');p.r(x+30,y-13,1.4,13,'#5b636b');p.r(x+2,y-6,28,.9,'#6b737c');iso(p,x,y-12.6,32,2,10,'#b9c1c9');
 /* flower boxes opened for the sample, ruler and clipboard */
 iso(p,x+2,y-15,11,3.4,6,'#d9b27a');for(let i=0;i<8;i++){const fx=x+3.4+i*1.25;p.r(fx,y-22+(i%3),.5,4,'#3f8f55');p.ell(fx,y-22.6+(i%3),.9,.9,['#d94a5c','#f2e9e4','#f08aa0'][i%3])}
 for(let i=0;i<4;i++)p.ell(x+18+i*2.6,y-16-(i%2),1.3,1.2,i===3?'#c0392b':'#e9a62c');p.r(x+26,y-19,5,4,'#f4efe2');p.r(x+26,y-19,5,.9,'#5b636b');
 p.r(x+15,y-34,.9,19,'#3c434a');p.r(x+15,y-34,7,1,'#3c434a');p.poly([[x+18,y-33],[x+26,y-33],[x+24,y-30],[x+20,y-30]],'#2f7d6d');p.mat(null,.5,1,()=>p.r(x+19,y-30,6,.9,'#fff2c0'));p.alpha(.09,()=>p.poly([[x+19,y-29],[x+25,y-29],[x+31,y-15],[x+12,y-15]],'#fff2c0'))}
function buckets(p,x,y,t){for(let b=0;b<3;b++){const bx=x+b*7,by=y-(b%2)*1.6;for(let i=0;i<7;i++){const a=(i-3)*.9+S(t*.7+i+b)*.15,h=8+hash(b*9+i)*4;p.poly([[bx+2.6,by-6],[bx+3,by-6-h*.6],[bx+3+a*1.5,by-6-h],[bx+3.6,by-6-h*.5]],'#3f8f55');p.ell(bx+3+a*1.5,by-6.4-h,1.1,1,['#d94a5c','#f2e9e4','#e9c46a'][b])}iso(p,bx,by,6,7,3.6,'#3b7fa0')}}

function bench(p,x,y,w,t){const q=x+w,top=y-18;
 p.r(x+2,top+3,2,y-top-3,'#3c454f');p.r(q-4,top+3,2,y-top-3,'#3c454f');p.r(q+8,top-4,1.6,14,'#2c333b');p.r(x+3,y-5,w-6,1.2,'#4d5761');
 /* stock under the table */
 for(let i=0;i<3;i++)iso(p,x+9+i*.6,y-6-i*2.2,20,1.8,10,i%2?'#c9a06a':'#b88d55');crate(p,q-38,y-5.6,12,9,8,'#d6b27e');
 iso(p,x,top+3,w,3,19,'#8f9aa5',{top:'#c3cbd2'});p.r(x,top+.6,w,.8,'#e5b323')}
function benchTop(p,x,y,w,t){const q=x+w,top=y-18;
 monitor(p,x+w*.37,top-4,30,16,(mx,my,mw,mh)=>{p.r(mx,my,mw,mh,'#eef3f8');p.r(mx,my,mw,3,'#1f6f54');p.text(es()?'EMPAQUE':'PACKING',mx+1,my+.2,'#ffffff',2.6);
  /* pallet plan seen from above and weight bars */
  for(let i=0;i<8;i++){const on=i<=Math.floor(t)%8;p.r(mx+2+(i%4)*3.6,my+4.6+Math.floor(i/4)*4.6,3.2,4,on?'#3fae62':'#c3ced8')}for(let i=0;i<4;i++){p.r(mx+18,my+4.6+i*2.6,10,1.2,'#d5dde5');p.r(mx+18,my+4.6+i*2.6,4+hash(i*7)*6,1.2,i===2?'#d9a441':'#2f7fd0')}});
 keyboard(p,x+w*.4,top-1,18);
 lampDesk(p,x+w*.06,top-2,'#d9791e');papers(p,x+w*.11,top-1,5,13);p.r(x+w*.11+3,top-6,8,.7,'#1f6fd1');
 /* radio charging */
 const rx=x+w*.265;iso(p,rx,top-2,6,2.6,4,'#22262c');p.r(rx+1,top-12,3.6,8,'#2f343b');p.r(rx+3.6,top-16,.7,4,'#17191d');p.r(rx+1.6,top-10.6,2.4,2,'#7fd08a');p.mat(null,.6,1,()=>p.r(rx+.6,top-3.8,1,.8,'#59f08a'));
 /* label printer with a label coming out */
 const lx=x+w*.62,o=fr(t/6)*3.4;iso(p,lx,top-2,11,7,6,'#3b424b');p.r(lx+1.4,top-6,8,1,'#14161a');p.r(lx+2.4,top-6+.6,6,2+o,'#fffdf4');for(let i=0;i<5;i++)p.r(lx+3+i,top-4.8,.5,1.4+o*.5,'#1c1e22');p.mat(null,.6,1,()=>p.r(lx+8.6,top-8,1,1,'#59f08a'));
 /* barcode scanner and tape gun */
 const sx=x+w*.71;p.r(sx,top-3,6,1.6,'#2b3138');p.r(sx+1.4,top-8,2.4,5,'#343a42');p.rr(sx-1,top-11,8,3.6,'#e5a823');p.r(sx-1.6,top-10.2,1,2,'#c0392b');
 const tx=x+w*.775;p.ell(tx+3,top-6,3.4,3.4,'#c8a26b');p.ell(tx+3,top-6,1.4,1.4,'#8d969f');p.r(tx+5,top-4,6,1.6,'#b8372d');p.r(tx+8.6,top-3,2,3,'#22262c');
 /* open sample box with fruit, probe thermometer, hard hat and coffee */
 const fx=x+w*.86;iso(p,fx,top-1,13,4,7,'#d9b27a');for(let i=0;i<5;i++){p.ell(fx+3+i*2.4,top-7-(i%2)*1.2,1.8,1.5,i%2?'#e8862c':'#f2b23a');p.r(fx+2.6+i*2.4,top-8.4-(i%2)*1.2,.8,.6,'#3f8f55')}
 p.r(fx+10.6,top-13,.6,7,'#c9ced4');p.rr(fx+9,top-16,4,3.6,'#22262c');p.mat(null,.6,.9,()=>p.r(fx+9.6,top-15,2.8,1.4,'#6dff9c'));
 const hx=x+w*.19;p.rr(hx,top-7,11,4.6,'#f2c22c');p.r(hx+3,top-8.4,5,1.6,'#f2c22c');p.r(hx-1,top-2.8,13,1,'#c99a18');p.r(hx+4.6,top-8.4,1.4,5.4,'#ffe27a');
 mug(p,q-w*.015,top-1,t,'#d9534a')}

const lamps=(W,L)=>L.n
 ?[{x:L.c1+L.cw,y:47,r:46,k:1,z:.5,col:'#7fd4ff',always:1},{x:W*.54,y:13,r:70,k:.85},{x:W*.3,y:56,r:36,k:.9,z:1,col:'#ffd9a0',always:1}]
 :[{x:L.c1+L.cw*.6,y:48,r:50,k:1.1,z:.5,col:'#7fd4ff',always:1},{x:L.c2+L.cw*.4,y:48,r:50,k:1,z:.5,col:'#8fffd8',always:1},{x:W*.4,y:14,r:80,k:.85},{x:W*.66,y:14,r:80,k:.85},{x:W*.35,y:56,r:40,k:.9,z:1,col:'#ffd9a0',always:1},{x:L.dk+L.dw*.5,y:30,r:52,k:.7,col:'#fff1d0'}];

/* ---------- phone: one bright cold room, the forklift with its pallet, one checker, the packing desk ---------- */
const mob=W=>{const dw=Math.max(34,Math.min(52,W*.36));return {cx:W*.075,cw:Math.max(22,W*.3),dw,dx:Math.max(17,W*.14),sky:[W*.5,9,W*.18,8]}};
function drawPackHouseMobile(p,{W,H=90,t=0,now=null}){const L=mob(W),{cx,cw,dx,dw}=L,{day}=hourOf(now),k=1.1;
 shell(p,W,t,day,L);
 floor(p,W,FL,H,'#868d93',{kind:'concrete',gl:.66});
 p.mat(.23,.55,0,()=>{p.r(0,64.6,W,1,'#e5b323');for(let x=cx;x<cx+cw;x+=4)p.r(x,61,2,2,'#e5b323')});
 zoom(p,cx,FL,k,()=>coldRoom(p,cx,cw/k,t,es()?'FLORES':'FLOWERS','0.5°C',0));
 const F=drive(t,{a:W*.66,b:W*.71,speed:5});
 ySort(p,[
  {x:W*.66,y:65,w:30,draw:()=>palletLoad(p,W*.5,65,{cols:2,rows:3,w:9,h:7,d:11,wrap:true})},
  {x:F.x,y:76,w:40,draw:()=>forklift(p,F.x,76,37,{t,dist:F.dist,lift:F.lift,load:F.loaded?'pallet':null,brake:F.brake})},
  {x:W*.91,y:W<100?89.5:85,w:15,draw:()=>person(p,W*.91,W<100?89.5:85,t,{i:1,sc:1.42,top:'#2f6f8a',act:'check',vest:'#f2a12c',helmet:'#f4f4f4',long:true,f:-1})},
  deskM(p,{x:dx,w:dw,col:'#8f9aa5',t,head:'#1f6f54',title:es()?'EMPAQUE':'PACKING',at:.55,sw:Math.min(36,dw-4),body:(x,y,w,h)=>{const on=Math.floor(t)%9;for(let i=0;i<8;i++)p.r(x+3+(i%4)*(w-6)/4,y+1.4+Math.floor(i/4)*6.4,(w-6)/4-1.2,5.4,i<=on?'#3fae62':'#c3ced8')},
   extra:(top,m)=>{if(m-dx>8)zoom(p,dx+3,top,1.3,()=>crate(p,dx+3,top,7,5.6,4,'#d9b27a'))}})
 ],FL,H);
 p.mat(.3,0,0,()=>vapor(p,cx,cw,t))}
const lampsM=W=>{const L=mob(W);return [{x:L.cx+L.cw*.5,y:44,r:52,k:1.15,z:.5,col:'#7fd4ff',always:1},{x:W*.58,y:12,r:80,k:.85},{x:W*.82,y:36,r:46,k:.6,col:'#ffd9a0'},{x:W*.34,y:56,r:34,k:.7,z:1,col:'#ffd9a0',always:1}]};
function lookPackHouseMobile({W,t,now}){const L=mob(W),k=roomLight(now,{side:1,win:L.sky,floor:FL,lamps:lampsM(W),reflect:.6,fog:.22,warm:'#fff0cc'});return {...k,ambient:mix(k.ambient,'#c4d4e0',.25*hourOf(now).day)}}

export function drawPackHouse(p,{W,H=90,t=0,now=null}){if(isMob(W))return drawPackHouseMobile(p,{W,H,t,now});
 const L=lay(W),{n}=L,{day}=hourOf(now);
 shell(p,W,t,day,L);
 floor(p,W,FL,H,'#868d93',{kind:'concrete',gl:.62});
 /* painted safety lanes, joints and drain */
 p.mat(.23,.55,0,()=>{p.r(0,64.6,W,.8,'#e5b323');p.r(0,78,W,1,'#e5b323');for(let x=4;x<W;x+=9)p.poly([[x,78],[x+3,78],[x+1,79],[x-2,79]],'#22262c');
  for(const x of [L.dk,L.dk+L.dw])p.poly([[x,FL],[x+.8,FL],[x+(x-W/2)*.4+1.8,H],[x+(x-W/2)*.4,H]],'#e5b323');
  for(const [x,w] of [[L.c1,L.cw],[L.c2,L.cw]]){for(let k=0;k<w;k+=3)p.r(x+k,61,1.6,1.6,'#e5b323')}
  if(!n){iso(p,W*.55,86,14,.4,4,'#4c535a');for(let i=0;i<6;i++)p.r(W*.551+i*2.4,85,1,.5,'#22262c')}});
 coldRoom(p,L.c1,L.cw,t,es()?'FLORES':'FLOWERS','0.5°C',0);coldRoom(p,L.c2,L.cw,t+.4,es()?'FRUTAS':'FRUIT','8.0°C',1);
 if(!n){evaporator(p,L.c1+L.cw*.2,17,t);evaporator(p,L.c2+L.cw*.3,17,t+2);
  racking(p,W*.285,W*.105);wallKit(p,W*.402,t);
  p.mat(.28,.4,0,()=>clock(p,W*.56,31,5.4,now));
  p.mat(.14,.2,0,()=>{const x=W*.452;p.r(x,26,W*.078,12,'#1f4e79');p.r(x,26,W*.078,.6,'#5b8fc4');p.text(es()?'EMPAQUE':'PACKING',x+W*.039,27,'#ffffff',4,undefined,'center');p.text(es()?'EXPORTACIÓN':'EXPORTS',x+W*.039,32,'#cfe0f2',3,undefined,'center')});
  racking(p,W*.59,W*.125);
  /* air temperature logger and safety poster */
  p.mat(.28,.6,0,()=>{p.rr(W*.73,32,9,12,'#e8ebee');p.r(W*.73+1,33,7,4,'#10202a')});p.mat(.3,.8,.6,()=>{for(let i=0;i<6;i++)p.r(W*.73+1.4+i,35+S(i*1.7+t)*1,.8,.6,'#59f08a')});
  p.mat(.12,.1,0,()=>{p.r(W*.752,30,9,13,'#fffdf2');p.r(W*.752,30,9,3,'#e5b323');for(let i=0;i<4;i++){p.r(W*.752+1,34.4+i*2,1.2,1.2,'#1f8a4c');p.r(W*.752+3,34.8+i*2,5,.5,'#77736a')}})}
 else{p.mat(.28,.4,0,()=>clock(p,W*.6,27,5,now));wallKit(p,W*.53,t)}
 dock(p,L.dk,L.dw,t,day,n);
 const F=drive(t,{a:n?W*.66:W*.695,b:n?W*.74:W*.772,speed:7}),lifter=y=>forklift(p,F.x,y,28,{t,dist:F.dist,lift:F.lift,load:F.loaded?'pallet':null,brake:F.brake});
 const C=shuttle(t,{a:W*.958,b:W*.842,speed:8,rest:2.4,restAct:'check'}),J=drive(t,{a:W*.385,b:W*.495,speed:6,rest:2,offset:5});
 const bx=n?W*.14:W*.285,bw=n?W*.68:W*.43;
 ySort(p,n?[
  {x:W*.11,y:69,w:24,draw:()=>buckets(p,W*.04,69,t)},
  {x:W*.55,y:65,w:30,draw:()=>palletLoad(p,W*.475,65,{cols:3,rows:3,w:7,h:5.6,d:11,wrap:true})},
  {x:F.x,y:74,w:34,draw:()=>lifter(74)},
  {x:W*.88,y:86,w:30,draw:()=>scale(p,W*.8,86,t)},
  {x:W*.63,y:67,w:8,draw:()=>person(p,W*.63,67,t,{i:1,top:'#2f6f8a',act:'check',vest:'#f2a12c',helmet:'#f4f4f4',long:true})},
  {x:bx+bw/2,y:89,w:bw,gl:.55,z:.8,sh:.4,draw:()=>{bench(p,bx,89,bw,t);p.mat(.87,.5,0,()=>benchTop(p,bx,89,bw,t))}}
 ]:[
  {x:W*.075,y:74,w:24,draw:()=>palletLoad(p,W*.03,74,{cols:3,rows:2,w:8,h:6,d:12})},
  {x:W*.155,y:68,w:24,draw:()=>buckets(p,W*.128,68,t)},
  {x:W*.235,y:69,w:28,draw:()=>strapper(p,W*.205,69,t)},
  {x:W*.195,y:70,w:8,draw:()=>person(p,W*.19,70,t,{i:2,top:'#46607a',act:'reach',vest:'#f2a12c',helmet:'#f4f4f4'})},
  {x:W*.335,y:65,w:30,draw:()=>palletLoad(p,W*.3,65,{cols:3,rows:3,w:7.6,h:5.6,d:11,wrap:true})},
  {x:W*.45,y:64.6,w:26,draw:()=>palletLoad(p,W*.425,64.6,{cols:3,rows:2,w:7,h:5.6,d:11,col:'#d6b27e'})},
  {x:W*.56,y:65,w:34,draw:()=>inspection(p,W*.527,65,t)},
  {x:W*.6,y:64,w:8,draw:()=>person(p,W*.618,64,t,{i:1,top:'#2f6f8a',act:'scan',f:-1,vest:'#c6e04a',helmet:'#f4f4f4',long:true})},
  {x:F.x,y:71,w:36,draw:()=>lifter(71)},
  /* a pallet jack takes boxes to the inspection table and comes back */
  {x:J.x,y:70.5,w:30,draw:()=>{palletJack(p,J.x,70.5,13,{dist:J.dist,load:J.loaded?'pallet':null});person(p,J.x-12.5,70.5,t,{i:4,act:J.moving?'push':'idle',from:J.moving?null:'push',k:J.moving?1:.8,dist:J.dist,vest:'#c6e04a',helmet:'#f4f4f4'})}},
  {x:W*.768,y:86,w:36,draw:()=>scale(p,W*.732,86,t)},
  {x:W*.9,y:79,w:36,draw:()=>palletLoad(p,W*.868,79,{cols:3,rows:4,w:8,h:5.6,d:12,wrap:true})},
  {x:C.x,y:85,w:12,draw:()=>{person(p,C.x,85,t,{i:0,top:'#5a6b3a',act:C.act,from:C.from,k:C.k,lift:C.lift,dist:C.dist,f:C.f,box:C.hasBox,vest:'#f2a12c',helmet:'#f2c22c'});
    if(!C.hasBox)crate(p,(C.boxAt==='a'?W*.958+2:W*.842-10),85,7,5.6,4)}},
  {x:bx+bw/2,y:89,w:bw,gl:.55,z:.8,sh:.4,draw:()=>{bench(p,bx,89,bw,t);p.mat(.87,.5,0,()=>benchTop(p,bx,89,bw,t))}}
 ],FL,H);
 p.mat(.3,0,0,()=>{vapor(p,L.c1,L.cw,t);vapor(p,L.c2,L.cw,t+2.7)})}

export function lookPackHouse({W,t,now}){if(isMob(W))return lookPackHouseMobile({W,t,now});
 const L=lay(W),k=roomLight(now,{side:1,win:L.sky,floor:FL,lamps:lamps(W,L).map(l=>({...l,k:l.k*(1+(l.always?0:.025*S(t*9+l.x)))})),reflect:.6,fog:.26,warm:'#fff0cc'});
 return {...k,ambient:mix(k.ambient,'#c4d4e0',.25*hourOf(now).day)}}
