/* La oficina de ventas internacionales de Ruta Andina Export (Etapa 2): piso alto y moderno. Ventanal de piso a
   techo sobre Bogotá y los cerros, mapamundi con rutas, cuatro relojes con la hora real, tablero con la escalera de
   precios, videollamada con un comprador, muestrario de lo que se exporta (flores, frutas, café, cosméticos, dulces),
   compañeros de ventas y, al frente, el escritorio de cotizar. La luz la calcula lux.js. */
import {dk,lt,mix,hash,fr,wall,floor,ySort,shadow,desk,chair,monitor,keyboard,mug,papers,lampDesk,clock,plant,iso,person,isMob,deskM,zoom} from './props.js';
import {roomLight,hourOf} from './lux.js';
import {shuttle} from '../../cinematics/art/actors.js';
const S=Math.sin,FL=60;

const lay=W=>{const n=W<260;return n?
 {n,win:[5,13,W*.39,43],map:[W*.46,15,W*.25,20],tv:[W*.75,15,W*.23,19],clk:[W*.475,W*.54,W*.605,W*.67],cy:41,board:[W*.74,37,W*.25,14]}:
 {n,win:[W*.022,11,W*.315,46],map:[W*.372,17,W*.2,27],tv:[W*.815,16,W*.16,23],clk:[W*.61,W*.652,W*.694,W*.736],cy:20,board:[W*.597,32,W*.182,20]}};

/* real offset of each city, summer time included */
const ZONES=[['BOG','America/Bogota'],['MIA','America/New_York'],['LON','Europe/London'],['TYO','Asia/Tokyo']];
let FMT=null;
function offsets(now){const d=now||new Date();FMT=FMT||ZONES.map(([,z])=>new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}));
 const u=d.getUTCHours()*60+d.getUTCMinutes();return FMT.map(f=>{const [h,m]=f.format(d).split(':').map(Number);let o=(h*60+m-u)/60;if(o>14)o-=24;if(o<-12)o+=24;return o})}

/* ---------- Bogotá seen from a high floor ---------- */
function bogota(p,x,y,w,h,t,day,gold){
 const sky=c=>mix(mix('#111a38','#7fb6e6',day),c,gold*.55);
 p.grad(x,y,w,h,[[0,sky('#6d5f9c')],[.45,mix(mix('#2b3560','#cfe6f6',day),'#f7b47a',gold*.8)],[1,mix(mix('#39416b','#e6f0f4',day),'#f2c79a',gold*.6)]]);
 if(day<.4)for(let i=0;i<26;i++)p.px(x+hash(i*17)*w,y+hash(i*41)*h*.25,'#dfe6ff');
 for(let i=0;i<4;i++){const cx=x+fr(t/(90+i*31)+i*.29)*(w+40)-20,cy=y+4+i*3.4;p.alpha(.6+day*.3,()=>{const c=mix('#59608a','#ffffff',day);p.ell(cx,cy,7+i,1.4,c);p.ell(cx-2,cy-1,3.4,1.5,c);p.ell(cx+3,cy-1.4,4,1.8,c)})}
 /* the eastern hills: two ridges, the church on top and the cable car */
 const hz=y+h*.62,ridge=(k,amp,col,seed)=>{const pts=[[x,hz+k]];for(let i=0;i<=12;i++){const u=i/12;pts.push([x+w*u,hz+k-amp*(.45+.4*S(u*6.5+seed)+.18*hash(i*13+seed))])}pts.push([x+w,hz+k]);p.poly(pts,col)};
 ridge(-3,h*.3,mix(mix('#2e3a68','#7c9fb8',day),'#9a6f8e',gold*.5),1);ridge(2,h*.2,mix(mix('#222d50','#4f7f66',day),'#6f5a52',gold*.45),4);
 for(let i=0;i<w/2.4;i++){const u=hash(i*71),v=hash(i*37);p.r(x+u*w,hz+2-v*h*.11,1.2,1,mix('#121b30','#40694f',day))}
 const mx=x+w*.72,my=y+h*.24;p.poly([[mx-9,y+h*.5],[mx-2,my+2],[mx+4,my+2],[mx+12,y+h*.5]],mix('#1b2641','#5d8a70',day));
 p.r(mx-1.6,my-2,4.6,4,mix('#c9c4d6','#f4f1ea',day));p.poly([[mx-2.2,my-2],[mx+.7,my-4.4],[mx+3.6,my-2]],mix('#7a4a4a','#b8603f',day));p.r(mx+2.6,my-6,1,4,'#e8e4da');p.mat(null,.4,.9,()=>p.r(mx-.4,my-.4,1,1.4,day<.6?'#ffd98a':'#a9b4bd'));
 for(let i=0;i<14;i++)p.px(mx-1-i*1.5,my+3+i*.85,'#3a4250');const gu=fr(t/17),gx=mx-1-(gu<.5?gu*2:2-gu*2)*20;p.r(gx,my+3+(mx-1-gx)*.57,2,1.8,'#d0453b');
 /* the city: three depths of towers and houses, brick and glass; windows light up as it gets dark */
 [[.66,.16,4,'#8d99ac'],[.8,.26,6,'#a9745c'],[1,.4,9,'#6f7f92']].forEach(([base,tall,bw0,col],L)=>{const gy=y+h*base;let bx=x-1;for(let i=0;bx<x+w;i++){const k=hash(i*7+L*101),bw=bw0*(.6+k*.8),bh=h*tall*(.35+hash(i*13+L*7)*.75),c=mix(mix('#141a30',col,day*.85+.15),'#c88a6a',gold*.22),top=gy-bh;
   p.r(bx,top,bw,bh+h*(1-base),k>.66?mix(c,'#b0653f',.35*day):c);p.r(bx,top,bw,.6,lt(c,.22));p.r(bx+bw*.72,top+.6,bw*.28,bh+h*(1-base)-.6,dk(c,.18));
   if(k>.7){p.r(bx+bw*.3,top-1.6,bw*.3,1.6,dk(c,.2));p.r(bx+bw*.45,top-4,.4,2.4,'#59606c');if(Math.floor(t+i)%3===0)p.mat(null,.3,1,()=>p.px(bx+bw*.45,top-4.4,'#ff5a4a'))}
   for(let wy=top+2;wy<gy;wy+=2.6+L*.4)for(let wx=bx+1;wx<bx+bw-1.2;wx+=2.2){const r=hash(Math.floor(wx*31+wy*17)+L);if(r<(1-day)*.62)p.mat(null,.4,.95,()=>p.r(wx,wy,1,1,r<.1?'#bfe0ff':'#ffd58a'));else p.r(wx,wy,1,1,mix(c,day>.5?'#d8ecf7':'#0c1020',.45))}
   bx+=bw+.8+hash(i*3+L)}
  if(L===1){p.r(x,gy+2,w,2.4,mix('#1a1f30','#5b626c',day));for(let i=0;i<5;i++){const dir=i%2?1:-1,cx=x+fr(dir*t/(11+i*2)+i*.21)*(w+8)-4;p.r(cx,gy+2.3+(i%2),2.4,1,['#e9c46a','#c0392b','#e8e8ee','#2f6fb0','#e9c46a'][i]);if(day<.6)p.mat(null,.5,1,()=>p.px(cx+(dir>0?2.4:-.4),gy+2.5+(i%2),dir>0?'#fff3c4':'#ff6a55'))}
   for(let i=0;i<w/6;i++)p.ell(x+i*6+hash(i*5)*3,gy+1.4,1.6,1.3,mix('#101a22','#3f7a4a',day))}});
 /* a plane leaving El Dorado */
 const ph=fr(t/29+.2);if(ph<.6){const px=x+w*(ph/.6)*1.1-8,py=y+h*.36-ph*h*.42;p.poly([[px,py],[px+9,py-1.2],[px+10,py],[px+1,py+1.4]],mix('#8a93b8','#f4f6f8',day));p.r(px,py-2.4,1.4,2.4,'#b8372d');p.poly([[px+4,py],[px+6.6,py],[px+3,py+3]],'#c9d1da');p.mat(null,.3,1,()=>p.px(px+10,py-.4,Math.floor(t*3)%2?'#ffd98a':'#ffffff'))}}

/* floor-to-ceiling glass with thin black mullions, linen curtain and blind */
function curtainWall(p,[x,y,w,h],t,day,gold){
 p.mat(.03,.55,.2+day*.06,()=>p.clip(x,y,w,h,()=>bogota(p,x,y,w,h,t,day,gold)));
 p.mat(.03,.95,0,()=>p.alpha(.1,()=>{for(const [a,b] of [[.1,.1],[.46,.05],[.78,.09]])p.poly([[x+w*a,y],[x+w*(a+b),y],[x+w*(a+b-.16),y+h],[x+w*(a-.16),y+h]],'#ffffff')}));
 p.mat(.3,.6,0,()=>{p.r(x-2,y-2,w+4,2,'#2b2e35');for(let i=0;i<=4;i++){const mx=x+i*(w-1)/4;p.r(mx,y,1,h,'#2b2e35');p.r(mx,y,.3,h,'#6a707c')}p.r(x,y+h*.74,w,.8,'#2b2e35');p.r(x-2,y+h,w+4,2.6,'#3b3f48');p.r(x-2,y+h,w+4,.6,'#8b909c')});
 p.mat(.34,.3,.05,()=>{p.r(x-1,y,w+2,3.4,'#e6ddcb');p.r(x-1,y+3,w+2,.7,'#b9ae97')});
 p.mat(.4,.12,0,()=>{for(let i=0;i<6;i++){const cx=x-4+i*1.9+S(t*.7+i)*.25;p.r(cx,y-2,2,h+5,i%2?'#e7d9be':'#cdb894');p.r(cx,y-2,.5,h+5,'#f4ead6')}p.r(x-4.4,y+h*.6,12,1.4,'#a8763f')})}

function slats(p,x,w){p.mat(.09,.25,0,()=>{p.r(x,0,w,FL-2,'#6e4a2c');for(let i=0;i<w;i+=3){p.r(x+i,0,2,FL-2,i%9?'#a8743f':'#b5824b');p.r(x+i,0,.5,FL-2,'#d29c60');for(let k=0;k<5;k++)p.r(x+i+.6,hash(i*7+k)*(FL-6),.4,2+hash(k+i)*4,'#8d5f32')}})}

function worldMap(p,[x,y,w,h],t){
 p.mat(.24,.35,0,()=>{p.rr(x-2,y-2,w+4,h+4,'#3a2a1d');p.r(x-2,y-2,w+4,.6,'#7a5a3c')});
 p.mat(.18,.45,.16,()=>{p.r(x,y,w,h,'#1f4a63');for(let i=1;i<6;i++)p.r(x+w*i/6,y,.3,h,'#2b5d78');for(let i=1;i<4;i++)p.r(x,y+h*i/4,w,.3,'#2b5d78');
  const P=a=>a.map(([u,v])=>[x+w*u,y+h*v]),land='#e8d3a4',L=pts=>{p.poly(P(pts),land)};
  L([[.04,.18],[.12,.08],[.24,.1],[.33,.16],[.27,.26],[.3,.3],[.23,.44],[.19,.46],[.14,.36],[.09,.32]]);L([[.33,.04],[.42,.03],[.4,.13],[.35,.14]]);
  L([[.19,.47],[.23,.45],[.25,.54],[.21,.53]]);L([[.23,.54],[.3,.52],[.37,.62],[.33,.74],[.29,.92],[.27,.9],[.26,.72],[.22,.62]]);
  L([[.45,.22],[.47,.13],[.55,.08],[.6,.14],[.57,.27],[.5,.3],[.45,.3]]);L([[.45,.36],[.55,.34],[.62,.46],[.57,.56],[.55,.76],[.51,.77],[.49,.56],[.44,.48]]);
  L([[.58,.12],[.72,.06],[.92,.12],[.95,.22],[.86,.3],[.85,.44],[.78,.52],[.74,.42],[.69,.56],[.65,.42],[.58,.36]]);L([[.89,.3],[.92,.28],[.9,.4]]);L([[.81,.68],[.9,.64],[.95,.76],[.9,.83],[.82,.8]]);
  for(let i=0;i<70;i++){const u=hash(i*19),v=hash(i*43);p.alpha(.22,()=>p.r(x+u*w,y+v*h,1,.6,u>.5?'#fff4d6':'#5a7a6a'))}});
 /* routes from Bogotá, with something travelling along each */
 const bog=[x+w*.262,y+h*.57],dst=[[x+w*.215,y+h*.4],[x+w*.245,y+h*.29],[x+w*.47,y+h*.2],[x+w*.53,y+h*.18],[x+w*.9,y+h*.34]];
 p.mat(.26,.3,.6,()=>{dst.forEach((d,j)=>{const up=4+Math.abs(d[0]-bog[0])*.14,at=u=>[bog[0]+(d[0]-bog[0])*u,bog[1]+(d[1]-bog[1])*u-S(u*Math.PI)*up];
   for(let i=0;i<=28;i+=2){const [a,b]=at(i/28);p.r(a,b,.7,.7,'#ff8a5c')}const [a,b]=at(fr(t/7+j*.23));p.r(a-.8,b-.4,2,1,'#ffffff');p.r(a-.1,b-1.1,.6,2.4,'#ffffff')});
  dst.forEach((d,j)=>{const on=Math.floor(t*2+j)%5===0;p.r(d[0]-1,d[1]-1,2,2,on?'#fff1a8':'#8ee0d0')});p.ell(bog[0],bog[1],2,1.6,'#ffc24d');p.r(bog[0]-.6,bog[1]-.6,1.4,1.4,'#8a2b23')})}

/* the ladder of trade terms: each step carries more of the trip and of the price */
function priceBoard(p,[x,y,w,h],t){
 p.mat(.26,.7,0,()=>{p.rr(x-1.4,y-1.4,w+2.8,h+2.8,'#8b909c');p.r(x-1.4,y-1.4,w+2.8,.5,'#cdd2dc')});
 p.mat(.22,.75,.14,()=>{p.r(x,y,w,h,'#f6f7f4');for(let i=0;i<14;i++)p.alpha(.5,()=>p.r(x+hash(i*5)*(w-6),y+hash(i*9)*h,5,.4,'#dfe3e8'));
  const sw=(w-3)/4,fs=Math.min(4.4,sw*.46),hl=Math.floor(t/3)%4,st=Math.min(2.7,(h-9.5)/3);
  [['EXW','#2f7d47'],['FCA','#1f6fd1'],['CPT','#6b3d8a'],['CIP','#b8372d']].forEach(([s,c],i)=>{const sx=x+1.5+i*sw,sh=Math.min(3.6,h*.2)+i*st,sy=y+h-2-sh;p.r(sx,sy,sw-.8,sh,c);p.r(sx,sy,sw-.8,.6,lt(c,.35));p.r(sx+sw*.62,sy+.6,sw*.38-.8,sh-.6,dk(c,.16));
   for(let k=1;k<=i;k++)p.r(sx+1,sy+k*st,sw-2.8,.5,lt(c,.5));p.text(s,sx+(sw-.8)/2,sy-fs-1,i===hl?c:dk(c,.3),fs,'monospace','center');if(i===hl)p.r(sx,sy-.9,sw-.8,.6,c)});
  p.r(x+1,y+h-1.6,w-2,.5,'#59606c')});
 p.mat(.34,.4,0,()=>{p.r(x+w*.1,y+h+1.4,w*.8,1,'#8b909c');['#b8372d','#1f6fd1','#2f7d47'].forEach((c,i)=>{p.r(x+w*.2+i*5,y+h+.6,3.6,.9,c)})})}

/* the call with a buyer on the other side of the world */
function videoCall(p,[x,y,w,h],t){
 p.mat(.3,.7,0,()=>{p.rr(x-1.6,y-1.6,w+3.2,h+3.2,'#15161b');p.r(x-1.6,y-1.6,w+3.2,.5,'#575d69')});
 p.mat(.26,.8,.66,()=>p.clip(x,y,w,h,()=>{p.grad(x,y,w,h,[[0,'#c9d6dd'],[1,'#93a8b5']]);
  /* their office */p.r(x+w*.04,y+h*.12,w*.26,h*.5,'#e8eef2');p.r(x+w*.17,y+h*.12,.6,h*.5,'#8b9aa4');p.r(x+w*.72,y+h*.22,w*.24,.8,'#7a6248');p.r(x+w*.72,y+h*.46,w*.24,.8,'#7a6248');
  for(let i=0;i<5;i++)p.r(x+w*.74+i*w*.04,y+h*.22-3-hash(i*3),w*.025,3+hash(i*3),['#b8372d','#1f4f8f','#e9c46a','#2f7d47','#6b3d8a'][i]);p.ell(x+w*.84,y+h*.4,2.6,2.2,'#3f8a52');
  /* the buyer: talking, nodding */const cx=x+w*.5,nod=S(t*1.7)*.35,hy=y+h*.24+nod,u=h/24;
  p.poly([[cx-11*u,y+h],[cx-8*u,hy+13*u],[cx,hy+11*u],[cx+8*u,hy+13*u],[cx+11*u,y+h]],'#3b4a78');p.poly([[cx-2*u,hy+11*u],[cx+2*u,hy+11*u],[cx,hy+16*u]],'#f4efe2');
  p.r(cx-1.6*u,hy+9*u,3.2*u,3*u,'#c48a63');p.rr(cx-4.4*u,hy,8.8*u,10*u,'#e0ac85');p.r(cx-5*u,hy-1.6*u,10*u,3.6*u,'#8a5a2a');p.r(cx-5*u,hy,2.2*u,9*u,'#8a5a2a');p.r(cx+3*u,hy,2*u,5*u,'#77491f');
  const bl=fr(t/3.4)<.05;p.r(cx-2.4*u,hy+4*u,1.4*u,bl?.4:1.2*u,'#241a16');p.r(cx+1.2*u,hy+4*u,1.4*u,bl?.4:1.2*u,'#241a16');p.r(cx-1.6*u,hy+7.4*u,3.2*u,Math.max(.5,Math.abs(S(t*9))*1.5*u*(S(t*.6)>-.4?1:0)),'#8a3b34');
  p.r(cx-5.6*u,hy+3*u,1.6*u,4*u,'#20222a');p.r(cx-5*u,hy+6.6*u,3*u,.8*u,'#20222a');
  /* call bar */p.alpha(.75,()=>p.r(x,y+h-3.6,w,3.6,'#14161c'));['#59f08a','#e8e8ee','#e8e8ee','#e0483c'].forEach((c,i)=>p.r(x+w*.5-7+i*4,y+h-2.6,2,1.8,c));
  p.r(x+1,y+h-2.8,1,1.6,'#59f08a');p.r(x+2.6,y+h-2.8,1,1+Math.abs(S(t*7))*.8,'#59f08a');p.r(x+4.2,y+h-2.8,1,.6+Math.abs(S(t*5+1)),'#59f08a');
  p.r(x+w-16,y+1.4,14.6,4,'#14161c');p.text('NL · LIVE',x+w-15.2,y+1.7,'#ffffff',2.6)}));
 p.mat(.36,.5,0,()=>{p.r(x+w*.34,y+h+2,w*.32,2,'#23252c');p.r(x+w*.48,y+h+2.6,1.2,.8,Math.floor(t*2)%2?'#59f08a':'#2e6b45')})}

/* ---------- the sample showcase: what the company sells ---------- */
function showcase(p,x,y,w,h,t){const wood='#8a5a34',d=7;
 p.r(x+1,y-3,2,3,dk(wood,.4));p.r(x+w-3,y-3,2,3,dk(wood,.4));iso(p,x,y-2.6,w,h,d,wood);
 const ix=x+1.6,iw=w-3.2,top=y-2.6-h+1.6,ih=h-3.2,rh=ih/3;
 p.mat(null,.6,.14,()=>{p.r(ix,top,iw,ih,'#f0e2c6');for(let i=0;i<iw;i+=4)p.r(ix+i,top,.4,ih,'#ddcba8')});
 for(let k=0;k<3;k++){const by=top+rh*(k+1);p.mat(null,.5,1,()=>p.r(ix,top+rh*k,iw,.7,'#fff2c4'));p.r(ix,by-1,iw,1,dk(wood,.1));p.r(ix,by-1,iw,.3,lt(wood,.3))}
 let by=top+rh-1;/* flowers: roses, sunflower, hydrangea in glass vases */
 [['#d23b55','#f08aa6'],['#f2b22c','#ffd45c'],['#8a6fd1','#b7a1ea'],['#f4f0ec','#ffd9e2']].forEach(([a,b],i)=>{const vx=ix+2+i*(iw-8)/3;p.alpha(.8,()=>p.r(vx,by-4,4,4,'#a9d8e6'));p.r(vx+.5,by-4,.6,3.4,'#eafaff');for(let j=0;j<3;j++){const fx=vx-.2+j*1.7,fy=by-7-(j%2)*1.8+S(t*.9+i+j)*.2;p.r(fx+.9,fy+1,.5,by-4-fy-1,'#3f7a3f');p.r(fx+.2,fy+2.6,1.4,.7,'#57a862');p.ell(fx+1,fy,1.3,1.2,j%2?b:a);p.px(fx+.8,fy-.4,lt(a,.4))}});
 by+=rh;/* fruit: bananas, uchuva, gulupa, avocado in a crate and baskets */
 p.r(ix+1,by-3,iw*.26,3,'#c9a06a');for(let i=0;i<4;i++){p.poly([[ix+1.4+i*2,by-3],[ix+4.4+i*2,by-6.6],[ix+5.6+i*2,by-6],[ix+3+i*2,by-3]],'#f2c733');p.r(ix+4.4+i*2,by-7,.7,.8,'#6b5a1e')}
 for(let i=0;i<9;i++)p.ell(ix+iw*.36+(i%5)*2.2+(i>4?1.1:0),by-1.4-(i>4?1.8:0),1,1,i%3?'#f0932b':'#f6b13c');p.r(ix+iw*.34,by-.9,12,.9,'#a5744a');
 for(let i=0;i<5;i++)p.ell(ix+iw*.66+(i%3)*2.6+(i>2?1.3:0),by-2-(i>2?2.2:0),1.4,1.4,i%2?'#5b2a5e':'#7a3b78');
 for(let i=0;i<2;i++){const ax=ix+iw*.88+i*3.4;p.ell(ax,by-2.6,1.5,2.4,'#3c6b2f');p.ell(ax,by-4.4,.9,1,'#4f8a3a');p.px(ax-.6,by-3.4,'#8fc070')}
 by+=rh;/* coffee sacks and beans, cosmetics, sweets */
 for(let i=0;i<2;i++){const cx=ix+1.4+i*6.4;p.poly([[cx,by],[cx+5.4,by],[cx+4.8,by-6.6],[cx+.6,by-6.6]],i?'#2f5d46':'#a8743f');p.r(cx+.6,by-7.4,4.2,.9,i?'#1f3f30':'#7a5230');p.r(cx+1.2,by-4.6,3,2.4,'#f4ead2');p.ell(cx+2.7,by-3.5,.9,.7,'#5a3018')}
 p.alpha(.75,()=>p.r(ix+14,by-5,4.6,5,'#bfe4ee'));for(let i=0;i<10;i++)p.r(ix+14.5+(i%3)*1.3,by-1.2-Math.floor(i/3)*1.1,1,.8,i%2?'#5a3018':'#7a4526');p.r(ix+14,by-6,4.6,1,'#8b909c');
 [['#e7b7c8',5.6],['#c9d8b0',4],['#e9d3a0',6.4]].forEach(([c,bh],i)=>{const cx=ix+iw*.46+i*3.6;p.r(cx,by-bh,2.6,bh,c);p.r(cx,by-bh,.5,bh,lt(c,.5));p.r(cx+.6,by-bh-1.4,1.4,1.4,'#c9a24a')});p.rr(ix+iw*.46+11,by-2.6,4.6,2.6,'#f4f0ec');p.r(ix+iw*.46+11,by-3.2,4.6,.8,'#c9a24a');
 p.alpha(.6,()=>p.rr(ix+iw-10,by-6,6,6,'#cfe9f2'));for(let i=0;i<12;i++)p.r(ix+iw-9.2+(i%4)*1.2,by-1.4-Math.floor(i/4)*1.3,1,1,['#e0483c','#f2b22c','#2f9d6a','#d64a8a'][(i*3)%4]);p.r(ix+iw-10,by-6.8,6,1,'#b8372d');
 p.r(ix+iw-3,by-2,3,2,'#a8432f');p.r(ix+iw-3,by-3.6,3,1.5,'#e9c46a');
 p.mat(null,.95,0,()=>p.alpha(.1,()=>{p.poly([[ix+iw*.2,top],[ix+iw*.34,top],[ix+iw*.14,top+ih],[ix,top+ih]],'#ffffff');p.poly([[ix+iw*.7,top],[ix+iw*.76,top],[ix+iw*.56,top+ih],[ix+iw*.5,top+ih]],'#ffffff')}))}

function globe(p,x,y,t){p.r(x-3,y-1,6,1,'#5a3a20');p.r(x-.5,y-3,1,2,'#c9a24a');p.mat(null,.85,0,()=>{p.ell(x,y-7,4,4,'#2f6f8f');for(let i=0;i<5;i++){const u=fr(t/14+i/5)*7-3.5,v=(hash(i*9)-.5)*5;if(u*u+v*v<13)p.r(x+u-.8,y-7+v,1.8+hash(i)*1.2,1.4,'#8fbf6a')}p.px(x-2,y-9.4,'#e6f6ff')})}
function phone(p,x,y,t){iso(p,x,y,9,2.4,4,'#2b2e36');p.poly([[x+.6,y-2.6],[x+3,y-2.6],[x+4.8,y-4],[x+2.4,y-4]],'#171a20');p.mat(null,.7,.6,()=>p.r(x+4.4,y-3.6,3,.9,'#9fd3ea'));if(Math.floor(t*1.3)%7===0)p.mat(null,.5,1,()=>p.px(x+8,y-2,'#59f08a'))}
function pendant(p,x,y){p.r(x-.2,0,.4,y-3,'#23252c');p.poly([[x-1.4,y-4],[x+1.4,y-4],[x+5,y],[x-5,y]],'#c25f3e');p.r(x-5,y,10,.9,'#8a3b26');p.r(x-2.4,y-3,1,2.6,'#e08a64');p.mat(null,.4,1,()=>p.ell(x,y+1.6,2.8,1.3,'#ffe6ad'))}

function studentDesk(p,L,dx,dw,t){const oak='#a4713f',top=89-18;
 desk(p,dx,89,dw,{h:18,d:20,col:oak,drawers:!L.n});
 p.mat(.86,.5,0,()=>{
  /* the screen with the quote being built */
  const mw=L.n?30:36;monitor(p,dx+dw*.4,top-2.4,mw,17,(x,y,w,h)=>{p.r(x,y,w,h,'#fbf8f2');p.r(x,y,w,3,'#b4552f');p.text('QUOTE · USD',x+1,y+.2,'#ffffff',2.6);
   for(let i=0;i<4;i++){p.r(x+1.4,y+4.6+i*2.4,w*.28,.8,'#7d8a99');p.r(x+w*.36,y+4.6+i*2.4,w*.16,.8,'#c3ccd6');p.r(x+w*.56,y+4.4+i*2.4,w*.12+hash(i*5)*3,1.2,['#2f7d47','#1f6fd1','#6b3d8a','#b8372d'][i])}
   for(let i=0;i<4;i++){const bh=3+i*2.4;p.r(x+w*.76+i*2,y+h-1.6-bh,1.4,bh,['#2f7d47','#1f6fd1','#6b3d8a','#b8372d'][i])}p.r(x+1.4,y+h-2.6,w*.5,1.4,'#f2d98a');if(Math.floor(t*2)%2)p.r(x+1.4+w*.5,y+h-2.6,.6,1.4,'#1a1c22')});
  keyboard(p,dx+dw*.43,top+1.2,18);p.rr(dx+dw*.43+20,top-.8,2.6,1.8,'#2b2e36');
  lampDesk(p,dx+dw*.05,top-.4,'#c25f3e');
  phone(p,dx+dw*.19,top+.2,t);
  /* price list, business cards and yellow notes */
  papers(p,dx+dw*.24,top+1.6,4,11);p.r(dx+dw*.24+3,top-2.4,6,.6,'#1f6fd1');
  p.r(dx+dw*.36,top-1.4,3.6,2,'#ffe27a');p.r(dx+dw*.36+1,top-2.6,3,1.4,'#ffb86b');
  mug(p,dx+dw*.77,top-.2,t,'#c25f3e');
  globe(p,dx+dw*.9,top-.6,t);
  if(!L.n){/* the sample that is about to be shipped, and the calculator */iso(p,dx+dw*.83,top+1,8,5,4,'#2f5d46');p.r(dx+dw*.83+2,top-3,4,2.4,'#f4ead2');iso(p,dx+dw*.69,top+1.4,6,1,4,'#e8e4da');for(let i=0;i<6;i++)p.r(dx+dw*.69+1+(i%3)*1.7,top-.4-Math.floor(i/3)*.9,.9,.5,i===5?'#b8372d':'#59606c')}})}

/* ---------- phone: the window on the hills, the big map of routes, one seller on the phone, the quote on the desk ---------- */
const mob=W=>{const dw=Math.max(36,Math.min(62,W*.43));return {win:[W*.055,13,W*.49,41],map:[W*.63,16,W*.31,27],dw,dx:Math.max(18,W*.27)}};
function drawSalesOfficeMobile(p,{W,H=90,t=0,now=null}){const L=mob(W),{day,gold}=hourOf(now),[mx,my,mw,mh]=L.map,{dx,dw}=L;
 wall(p,W,FL,'#eadfcb',{seam:0,rail:'#6e4a2c'});floor(p,W,FL,H,'#a98a68',{kind:'stone',gl:.82});
 p.mat(.08,.1,0,()=>{p.r(mx-6,0,W-mx+6,FL-2,'#b05f3f');p.r(mx-6,0,.8,FL-2,'#7d3f29');for(let i=0;i<60;i++)p.r(mx-5+hash(i*7)*(W-mx+3),hash(i*13)*(FL-6),1+hash(i)*2,.5,i%2?'#bd6d4a':'#a35537')});
 curtainWall(p,L.win,t,day,gold);
 worldMap(p,L.map,t);
 p.mat(.5,.3,0,()=>pendant(p,W*.6,11));
 ySort(p,[
  {x:W*.09,y:70,w:14,draw:()=>plant(p,Math.max(8,W*.075),70,t,{h:30,pot:'#e8e2d4'})},
  {x:W*.85,y:W<100?89.5:80,w:16,draw:()=>person(p,W*.85,W<100?89.5:80,t,{i:1,sc:1.42,top:'#2f7d72',act:'phone',long:true,f:-1})},
  deskM(p,{x:dx,w:dw,col:'#a4713f',t,head:'#b4552f',title:'USD',at:.46,sw:Math.min(36,dw-4),body:(x,y,w,h)=>{const hl=Math.floor(t/2)%4;['#2f7d47','#1f6fd1','#6b3d8a','#b8372d'].forEach((c,i)=>{const bw=(w-6)/4,bh=4+i*2.6;p.r(x+3+i*bw,y+h-1.4-bh,bw-1.4,bh,i===hl?lt(c,.25):c);p.r(x+3+i*bw,y+h-1.4-bh,bw-1.4,.8,lt(c,.5))})},
   extra:(top,m)=>{const sx=Math.max(dx+6,m-7);zoom(p,sx,top,1.4,()=>globe(p,sx,top,t))}})
 ],FL,H)}
const lampsM=W=>[{x:W*.6,y:12,r:70,k:.8},{x:W*.47,y:54,r:40,k:.85,z:1,col:'#dfeaff',always:1},{x:W*.82,y:14,r:56,k:.6},{x:W*.2,y:50,r:36,k:.4,always:1}];
function lookSalesOfficeMobile({W,t,now}){const L=mob(W),{day}=hourOf(now),k=roomLight(now,{side:-1,win:L.win,floor:FL,warm:'#ffc98a',lamps:lampsM(W),reflect:.75,fog:.12});k.amb*=1.02;k.sunK*=.6+.4*(1-day);return k}

export function drawSalesOffice(p,{W,H=90,t=0,now=null}){if(isMob(W))return drawSalesOfficeMobile(p,{W,H,t,now});
 const L=lay(W),{day,gold}=hourOf(now),n=L.n,[wx,wy,ww,wh]=L.win;
 wall(p,W,FL,'#eadfcb',{seam:0,rail:'#6e4a2c'});
 floor(p,W,FL,H,'#a98a68',{kind:'stone',gl:.82});
 p.mat(.23,.8,0,()=>{for(let i=0;i<6;i++)p.alpha(.5,()=>p.r(0,FL+i*i*.9+2,W,.35,'#80664a'))});
 /* terracotta wall for the map, wood slats around the call screen */
 const [mx,my,mw,mh]=L.map,[tx,ty,tw]=L.tv;
 p.mat(.08,.1,0,()=>{p.r(mx-6,0,mw+12,FL-2,'#b05f3f');for(let i=0;i<mw*3;i++){const h=hash(i*13);p.r(mx-6+hash(i*7)*(mw+10),h*(FL-6),1+h*2,.5,h>.5?'#bd6d4a':'#a35537')}p.r(mx-6,0,.8,FL-2,'#7d3f29');p.r(mx+mw+5,0,.8,FL-2,'#d08763')});
 slats(p,tx-(n?3:6),W-tx+(n?3:6));
 p.mat(.2,.2,0,()=>{p.r(0,0,W,6,'#d8cbb2');p.r(0,6,W,1,'#8f7c60');for(let x=8;x<W;x+=34){p.r(x,1.6,20,1.6,'#8f8470');p.mat(null,.2,1,()=>p.r(x+1,2,18,.8,'#fff3d2'))}});
 curtainWall(p,L.win,t,day,gold);
 worldMap(p,L.map,t);
 /* four clocks with the real hour of each city */
 const off=offsets(now);p.mat(.3,.5,0,()=>{p.r(L.clk[0]-(n?6:8),L.cy-(n?5.4:7),L.clk[3]-L.clk[0]+(n?12:16),n?13.6:16,'#2b2420');});
 p.mat(.34,.55,.1,()=>ZONES.forEach(([c],i)=>{clock(p,L.clk[i],L.cy,n?3.6:4.8,now,off[i]);p.text(c,L.clk[i],L.cy+(n?4.2:5.2),'#ffd9a0',n?3.4:4.4,"'Pixelify Sans',monospace",'center')}));
 priceBoard(p,L.board,t);
 videoCall(p,L.tv,t);
 if(!n)p.mat(.3,.4,0,()=>{p.text('RUTA ANDINA',mx+mw*.28,my+mh+5,'#fff1da',5.2,"'Pixelify Sans',monospace",'center')});
 if(!n){/* under the map: a low sideboard with shipment samples ready to send, and framed certificates */
  p.mat(.28,.3,0,()=>{for(let i=0;i<3;i++){const fx=W*.79+i*.1;if(i)continue;p.r(fx,44,9,11,'#3a2a1d');p.r(fx+1,45,7,9,'#f7f1e2');p.ell(fx+4.5,48,1.8,1.6,'#c9a24a');p.r(fx+2,51,5,.5,'#8a8272');p.r(fx+2.6,52.4,3.8,.5,'#8a8272')}})}
 p.mat(.5,.3,0,()=>{(n?[W*.62]:[W*.185,W*.353,W*.582,W*.79]).forEach(x=>pendant(p,x,n?8:11))});
 const dx=n?W*.14:W*.335,dw=n?W*.6:W*.375;
 p.mat(.23,.15,0,()=>{p.poly([[dx-8,76],[dx+dw+10,76],[dx+dw+28,90],[dx-22,90]],'#2f5f66');p.poly([[dx-4,78],[dx+dw+9,78],[dx+dw+22,88],[dx-15,88]],'#3b767c');for(let i=0;i<90;i++)p.r(dx-12+hash(i*11)*(dw+28),78+hash(i*23)*10,1.4,.5,i%3?'#4a8a8e':'#d9a45a')});
 ySort(p,[
  {x:n?W*.42:W*.292,y:n?64:66,w:12,draw:()=>plant(p,n?W*.43:W*.295,n?64:66,t,{h:n?22:30,pot:'#e8e2d4'})},
  /* a seller with a headset at a side desk */
  !n&&{x:W*.228,y:73,w:38,gl:.4,draw:()=>{const x=W*.2;chair(p,x-1,72.6,'#8a3b30');person(p,x,73,t,{i:2,top:'#2f7d72',act:'type',long:true});p.r(x-2.2,73-22.6,3.8,.8,'#1c1e24');p.rr(x-1.8,73-20.6,2.2,3,'#1c1e24');p.r(x,73-17.4,3.2,.6,'#1c1e24');
    desk(p,x+6,73.4,30,{h:12,d:9,col:'#c9a070',drawers:false});monitor(p,x+17,73.4-12,14,9.4,(a,b,w,h)=>{p.r(a,b,w,h,'#eef4fb');p.r(a,b,w,2,'#1f4f8f');for(let i=0;i<4;i++){p.ell(a+2,b+3.6+i*1.6,.6,.5,'#c25f3e');p.r(a+4,b+3.4+i*1.6,5+((i+Math.floor(t))%3),.6,'#7d8a99')}});mug(p,x+32,61,t+1,'#f4efe2');papers(p,x+8,61.6,3,6)}},
  /* a colleague with coffee notes by the window */
  !n&&{x:W*.318,y:70,w:10,draw:()=>person(p,W*.318,70,t,{i:3,top:'#c9a24a',pants:'#3a3040',act:'drink'})},
  /* another one prepares a sample at the showcase */
  !n&&(R=>({x:R.x,y:72,w:11,draw:()=>{person(p,R.x,72,t,{i:1,top:'#e8e2d4',pants:'#46475c',long:true,act:R.act,from:R.from,k:R.k,lift:R.lift,dist:R.dist,f:R.f,box:R.hasBox});
    if(!R.hasBox)iso(p,R.boxAt==='a'?W*.752:W*.655-9,72,7,5,4,'#2f5d46')}}))(shuttle(t,{a:W*.752,b:W*.655,speed:6,rest:4,restAct:'talk'})),
  {x:n?W*.875:W*.875,y:n?75:78,w:n?44:76,gl:.55,draw:()=>n?showcase(p,W*.76,78,W*.21,22,t):showcase(p,W*.775,78,W*.195,31,t)},
  !n&&{x:W*.985,y:80,w:12,draw:()=>plant(p,W*.987,80,t+2,{h:24,pot:'#c25f3e',kind:1})},
  /* the student's desk, in front */
  {x:dx+dw/2,y:89,w:dw,z:.8,gl:.55,sh:.4,draw:()=>studentDesk(p,L,dx,dw,t)}
 ],FL,H);
 if(!n)p.mat(.92,.25,0,()=>chair(p,dx-9,89,'#c25f3e'))}

const lamps=W=>W<260?[{x:W*.62,y:11,r:62,k:.8},{x:W*.2,y:55,r:34,k:.9,z:1,always:1},{x:W*.87,y:50,r:30,k:.55,always:1},{x:W*.86,y:26,r:36,k:.45,col:'#bfe0ff',always:1}]:
 [{x:W*.19,y:14,r:74,k:.8},{x:W*.56,y:14,r:96,k:.9},{x:W*.79,y:14,r:56,k:.6},{x:W*.355,y:55,r:40,k:1,z:1,always:1},{x:W*.87,y:47,r:40,k:.65,always:1},{x:W*.89,y:28,r:46,k:.5,col:'#bfe0ff',always:1}];
export function lookSalesOffice({W,t,now}){if(isMob(W))return lookSalesOfficeMobile({W,t,now});
 const L=lay(W),{day}=hourOf(now),k=roomLight(now,{side:-1,win:L.win,floor:FL,warm:'#ffc98a',lamps:lamps(W).map(l=>({...l,k:l.k*(1+.02*S(t*8+l.x))})),reflect:.75,fog:.14});
 k.amb*=1.02;k.sunK*=.6+.4*(1-day);return k}
