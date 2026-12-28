/* La oficina de comercio exterior de la finca exportadora (etapas 0 y 1), en la Sabana de Bogotá: casa de finca de
   muros encalados, zócalo verde, vigas de madera y piso de baldosa de barro. El ventanal mira a las naves de plástico
   con sus camas de flores, la neblina y los cerros. Muestras en baldes, botas, sombrero, mapa de la finca, carpetas,
   cafetera y, al frente, el escritorio de madera. La luz la calcula lux.js. Nada lleva marcas reales. */
import {dk,lt,mix,hash,fr,floor,ySort,iso,desk,chair,monitor,rowsUI,keyboard,mug,papers,lampDesk,clock,plant,shelf,cork,pinned,bin,person,crate,isMob,deskM,zoom} from './props.js';
import {roomLight,hourOf} from './lux.js';
import {shuttle,dog,farmTractor} from '../../cinematics/art/actors.js';
import {store} from '../../core/store.js';
const es=()=>!store.G||store.G.lang!=='en';
const S=Math.sin,C=Math.cos,FL=60;
const PETAL=['#c8203f','#e86a8a','#f2e9e4','#f2b23a','#d94a2c','#a94a9c'];
const lay=W=>W<260
 ?{n:true,wx:W*.05,ww:W*.6,wy:15,wh:37}
 :{n:false,wx:W*.205,ww:W*.45,wy:14,wh:39};

/* ---------- through the window: the Sabana ---------- */
function sabana(p,x,y,w,h,t,day,gold){
 const hz=y+h*.5,vx=x+w*.5,vy=hz-1;
 p.grad(x,y,w,h*.45,[[0,mix('#0f1836','#5f93c4',day)],[1,mix(mix('#2a3660','#e4eef0',day),'#f6c9a0',gold*.7)]]);
 if(day<.4)for(let i=0;i<30;i++)p.px(x+hash(i*17)*w,y+hash(i*41)*h*.22,'#dfe6ff');
 for(let i=0;i<4;i++){const cx=x+fr(t/(110+i*37)+i*.31)*(w+40)-20,cy=y+3+i*2.6,c=mix('#414a74','#f7fafb',day);p.alpha(.75,()=>{p.ell(cx,cy,8+i,1.3,c);p.ell(cx-3,cy-1,4,1.6,c);p.ell(cx+4,cy-1.2,4.4,1.8,c)})}
 /* two ridges of hills with mist between them */
 const ridge=(base,amp,col,seed)=>{const pts=[[x,hz+3]];for(let i=0;i<=16;i++){const u=i/16;pts.push([x+w*u,base-amp*(.55+.35*S(u*7+seed)+.2*hash(i*13+seed))])}pts.push([x+w,hz+3]);p.poly(pts,col)};
 ridge(hz-3,h*.34,mix('#1c2748','#557596',day),2);
 const mist=mix('#56648c','#eef4f5',day);
 p.alpha(.6,()=>{for(let i=0;i<9;i++)p.ell(x+fr(i*.117+t/160)*(w+40)-20,hz-7+S(i*2.1)*1.6,12+hash(i)*9,1.5,mist)});
 ridge(hz,h*.2,mix('#141f36','#35604e',day),5);
 for(let i=0;i<w/3;i++)p.r(x+hash(i*71)*w,hz-1-hash(i*37)*h*.06,1.4,1,mix('#0f1828','#3c6450',day));
 /* the windbreak of pines and eucalyptus */
 for(let i=0;i<w;i+=4.3){const th=3+hash(i*9)*5,c=mix('#0e1c22',hash(i)>.5?'#345b48':'#46705a',day);p.poly([[x+i,hz+1],[x+i+2,hz+1-th],[x+i+4,hz+1]],c)}
 p.grad(x,hz,w,y+h-hz,[[0,mix('#14222a','#668f5c',day)],[1,mix('#0f1a1c','#3c6034',day)]]);
 p.alpha(.35,()=>{for(let i=0;i<8;i++)p.ell(x+fr(i*.13-t/120+1)*(w+30)-15,hz+2.5,10+hash(i*5)*7,1.2,mist)});
 /* dirt road towards the horizon */
 p.poly([[vx-1,vy+2],[vx+1,vy+2],[x+w*.36,y+h],[x+w*.24,y+h]],mix('#241f28','#b99b72',day));
 p.poly([[vx-1,vy+2],[vx+1,vy+2],[x+w*.76,y+h],[x+w*.64,y+h]],mix('#241f28','#b99b72',day));
 nave(p,x+w*.11,y+h*.93,w*.14,h*.36,vx,vy,t,day,0,false);
 nave(p,x+w*.89,y+h*.93,w*.14,h*.36,vx,vy,t,day,1,false);
 nave(p,x+w*.5,y+h*.9,w*.17,h*.4,vx,vy,t,day,2,true);
 /* the farm tractor on the dirt road, far away */
 {const u=fr(t/46),d=u<.5?1:-1,a=u<.5?u*2:2-u*2;farmTractor(p,x+w*(.16+a*.2),hz+h*.13,h*.17,{t,f:d,dist:a*w*.2})}
 /* a worker pushes the cart of buckets along the front */
 const q=fr(t/34),dir=q<.5?1:-1,cx=x+w*.06+(q<.5?q*2:2-q*2)*w*.86,cy=y+h-1;
 person(p,cx,cy,t,{i:1,top:'#2f5d8a',pants:'#27304a',act:'push',f:dir,dist:(q<.5?q*2:2-q*2)*w*.86,outfit:'farm',sc:.62});
 p.r(cx+dir*3-(dir<0?11:0),cy-4.4,11,2,'#5b636b');for(let i=0;i<3;i++){const bx=cx+dir*4.4+dir*i*3.4-1.4;p.r(bx,cy-8,2.8,3.8,'#3b7fa0');for(let k=0;k<3;k++)p.ell(bx+.4+k,cy-9-(k%2),.8,.8,PETAL[(i*2+k)%6])}
 p.ell(cx+dir*5,cy-1.6,1.4,1.4,'#14161a');p.ell(cx+dir*11,cy-1.6,1.4,1.4,'#14161a')}

/* one greenhouse: an arched plastic tunnel running towards the vanishing point */
function nave(p,cx,by,rw,rh,vx,vy,t,day,seed,open){
 const N=10,F=[],B=[],k=.2;
 for(let i=0;i<=N;i++){const a=Math.PI*(1-i/N),u=C(a),v=S(a);const fx=cx+rw*Math.sign(u)*Math.pow(Math.abs(u),.75),fy=by-rh*(.28+.72*Math.pow(v,.8));F.push([fx,fy]);B.push([vx+(fx-vx)*k,vy+(fy-vy)*k])}
 F.unshift([cx-rw,by]);F.push([cx+rw,by]);B.unshift([vx+(cx-rw-vx)*k,vy+(by-vy)*k]);B.push([vx+(cx+rw-vx)*k,vy+(by-vy)*k]);
 const night=day<.35;
 for(let i=0;i<F.length-1;i++){const lit=.5+.5*S(i/(F.length-1)*Math.PI+(seed?.5:-.5));
  p.poly([F[i],F[i+1],B[i+1],B[i]],night?mix('#232c46','#8a6a40',lit*.55):mix('#566f7c','#d5e4e6',lit*lit*(.4+day*.6)))}
 p.alpha(.5,()=>{for(let j=1;j<6;j++){const m=1-Math.pow(j/6,.6)*(1-k);for(let i=1;i<F.length-2;i++)p.r(vx+(F[i][0]-vx)*m,vy+(F[i][1]-vy)*m,.5,.8,night?'#c9a870':'#4e6872')}});
 const inside=night?'#4a3418':mix('#31424c','#b6cfc4',day);
 p.mat(null,.5,night?.7:null,()=>{p.poly(F,inside);
  /* beds of flowers that run to the back */
  for(let j=0;j<4;j++){const a=cx-rw+rw*.1+j*rw*.48,bw=rw*.34,P=(px,m)=>[vx+(px-vx)*m,vy+(by-vy)*m];
   p.poly([P(a,1),P(a+bw,1),P(a+bw,.3),P(a,.3)],mix('#14261c','#3c7040',day));
   for(let d=0;d<8;d++){const m=1-d*.088,y0=vy+(by-vy)*m;for(let c=0;c<3;c++){const [fx]=P(a+bw*(.18+c*.32),m),s=1.5*m;p.r(fx-s*.2,y0-s*1.8,s*.4,s*1.8,mix('#1c3a24','#4f8a48',day));p.ell(fx+S(t*.8+d+c)*.15,y0-s*2.1,s*.7,s*.6,mix(PETAL[(j*2+seed+Math.floor(d/4))%6],'#241a30',(1-day)*.45))}}}
  if(!open){/* a closed end of plastic: the flowers are only guessed */p.alpha(.45,()=>p.poly(F,night?'#b98a48':'#c2d8da'));p.alpha(.55,()=>{for(let i=-2;i<=2;i++)p.r(cx+i*rw*.36,by-rh*.7,.6,rh*.7,night?'#5a4020':'#8ea4ac')})}
  else{p.r(cx-rw,by-rh*.72,.9,rh*.72,'#9aa8ae');p.r(cx+rw-.9,by-rh*.72,.9,rh*.72,'#9aa8ae')}});
 /* the white rim of the arch and a lamp inside */
 for(let i=0;i<F.length-1;i++)for(let s=0;s<1;s+=.2)p.r(F[i][0]+(F[i+1][0]-F[i][0])*s-.4,F[i][1]+(F[i+1][1]-F[i][1])*s,1,1,night?'#9a8a6a':i%2?'#e4eef0':'#fbfdfc');
 if(open){person(p,cx+rw*.04+S(t/5)*1.4,by-rh*.12,t,{i:2,top:'#b0543a',act:'reach',outfit:'farm',sc:.45,long:true});
  if(night)p.mat(null,.3,1,()=>{for(let d=0;d<4;d++){const m=1-d*.2;p.ell(vx+(cx-vx)*m,vy+(by-rh*.75-vy)*m,1.4*m,.8*m,'#ffe0a0')}})}}

/* ---------- the house ---------- */
function house(p,W,day){
 p.mat(.06,.07,0,()=>{p.grad(0,0,W,FL,[[0,'#c9c0ac'],[.4,'#e8e1cf'],[1,'#d8cfba']]);
  for(let x=1;x<W;x+=3.1)for(let y=8;y<44;y+=3.7){const h=hash(Math.floor(x*13+y*71));if(h>.66)p.r(x+h*2,y+h*3,.6+h*1.4,.5,h>.85?'#f4eedf':'#c6bda8')}
  /* cracks and a damp patch of an old farm wall */
  for(const [cx,cy] of [[W*.19,22],[W*.67,44],[W*.93,13]])for(let i=0;i<7;i++)p.r(cx+i*.7+hash(i*3+Math.floor(cx))*1.2,cy+i*.9,.5,1,'#ada38c')});
 /* green wooden wainscot */
 p.mat(.11,.3,0,()=>{p.r(0,45,W,FL-45,'#3f6d58');for(let x=0;x<W;x+=4.4){p.r(x,45,3.8,FL-45,hash(Math.floor(x*7))>.5?'#467860':'#3f6d58');p.r(x+3.8,45,.6,FL-45,'#2a4c3d')}p.r(0,43.6,W,1.8,'#7a5232');p.r(0,43.6,W,.5,'#b98a58');p.r(0,FL-2,W,2,'#2a3a30')});
 /* ceiling beams */
 p.mat(.2,.15,0,()=>{p.r(0,0,W,8,'#5a3a24');for(let x=-6;x<W;x+=12){p.r(x,0,6,8,'#4a2e1c');p.r(x+6,0,.5,8,'#7a5436')}p.r(0,8,W,3.2,'#6e472a');p.r(0,8,W,.6,'#a87448');p.r(0,10.6,W,.6,'#3a2414');for(let x=5;x<W;x+=23)p.r(x,9.2,7+hash(x)*6,.4,'#4a2e1c')})}
function tiles(p,W,H){floor(p,W,FL,H,'#a8603f',{kind:'tile',gl:.5});
 p.mat(.225,.5,0,()=>{for(let k=0;k<5;k++){const y=FL+(H-FL)*Math.pow(k/5,1.3),y2=FL+(H-FL)*Math.pow((k+1)/5,1.3),n=Math.ceil(W/22);for(let i=-n;i<=n;i++){const h=hash(i*31+k*97);if(h<.45)continue;const f=q=>1+(q-FL)/(H-FL),a=W/2+i*15*f(y),b=W/2+i*15*f(y2);
    p.alpha(.55,()=>p.poly([[a+.8,y+.6],[a+15*f(y)-.6,y+.6],[b+15*f(y2)-.6,y2-.4],[b+.8,y2-.4]],h>.72?'#c0724a':'#8c4a30'))}}
  for(let i=0;i<W/5;i++)p.r(hash(i*53)*W,FL+hash(i*97)*(H-FL),1+hash(i),.4,'#e0a072')})}

function bigWindow(p,L,t,day,gold){const {wx:x,wy:y,ww:w,wh:h}=L;
 p.mat(.12,.3,0,()=>p.r(x-4.4,y-3.6,w+8.8,h+7.2,'#b5ab94'));
 p.mat(.03,.5,.12+day*.02,()=>p.clip(x,y,w,h,()=>sabana(p,x,y,w,h,t,day,gold)));
 p.mat(.03,.95,0,()=>p.alpha(.09,()=>{for(const [a,b] of [[.14,.1],[.56,.04],[.82,.08]])p.poly([[x+w*a,y],[x+w*(a+b),y],[x+w*(a+b-.14),y+h],[x+w*(a-.14),y+h]],'#ffffff')}));
 /* condensation of the cold morning on the panes */
 p.mat(.03,.9,0,()=>p.alpha(.28,()=>{for(let i=0;i<60;i++){const h0=hash(i*29);p.r(x+hash(i*11)*w,y+h-1-h0*h0*9,.6,.6+h0,'#eaf6fa')}}));
 p.mat(.27,.35,0,()=>{const f='#6e472a';p.r(x-2.4,y-2.4,w+4.8,2.4,f);p.r(x-2.4,y+h,w+4.8,2.2,f);p.r(x-2.4,y,2.4,h,f);p.r(x+w,y,2.4,h,dk(f,.2));
  const n=L.n?3:4;for(let i=1;i<n;i++){p.r(x+w*i/n-.7,y,1.4,h,f);p.r(x+w*i/n-.7,y,.4,h,'#a87448')}p.r(x,y+8,w,1,f);p.r(x-2.4,y-2.4,w+4.8,.6,'#b98a58')});
 p.mat(.4,.4,0,()=>{p.r(x-5,y+h+2.2,w+10,2.4,'#9a6a42');p.r(x-5,y+h+2.2,w+10,.6,'#d6a46c');p.r(x-5,y+h+4.6,w+10,.8,'#4a2e1c')});
 /* linen curtain tied to one side; the light goes through */
 p.mat(.42,.1,.1*day,()=>{for(const [sx,d] of [[x-6,1],[x+w-3,-1]]){for(let i=0;i<5;i++){const a=sx+i*1.8,sw=S(t*.8+i*.8)*.3;p.poly([[a,y-2],[a+2,y-2],[a+2+(d>0?-i*.5:(4-i)*.5)+sw,y+h*.66],[a+(d>0?-i*.5:(4-i)*.5)+sw,y+h*.66]],i%2?'#eee3c8':'#d8c8a4');p.poly([[a+(d>0?-i*.5:(4-i)*.5),y+h*.66],[a+2+(d>0?-i*.5:(4-i)*.5),y+h*.66],[a+2.2+sw,y+h+4],[a+sw,y+h+4]],i%2?'#e2d4b2':'#cbb993')}p.r(d>0?sx-2:sx+2,y+h*.64,9,1.6,'#a8432f')}
  p.r(x-8,y-3.4,w+16,1.2,'#3a2414');p.ell(x-8,y-3,1,1,'#c9a24a');p.ell(x+w+8,y-3,1,1,'#c9a24a')});
 /* cut samples in glass on the sill */
 p.mat(.44,.8,.08,()=>{[.12,.2,.86].forEach((u,i)=>{const vx=x+w*u,vy=y+h+2.2;for(let j=0;j<3;j++){const fx=vx+j*1.3-1+S(t*.9+i+j)*.2,fy=vy-8-(j%2)*2.4;p.r(vx+1+j*.5,fy,.4,vy-4-fy,'#3f7a3f');p.ell(fx+1,fy,1.3,1.2,PETAL[(i*2+j)%6]);p.r(fx+1.6,fy+3,1.4,.6,'#57a862')}p.alpha(.75,()=>p.r(vx,vy-4.6,3.6,4.6,'#bfe3ea'));p.r(vx+.4,vy-4.4,.5,4,'#ffffff')})})}

/* a galvanised or blue bucket with cut flowers, the samples for the buyer */
function bucket(p,x,y,t,c,seed,body='#3b7fa0'){
 for(let i=0;i<9;i++){const a=(i-4)*.75+S(t*.7+i+seed)*.12,h=9+hash(seed*9+i)*5,fx=x+a*1.3,fy=y-7-h;p.poly([[x-.3,y-7],[x+.3,y-7],[fx+.3,fy],[fx-.2,fy]],'#3f7a3f');p.r(x+a*.7,y-7-h*.55,1.8,.7,'#57a862');p.ell(fx,fy,1.5,1.35,c);p.r(fx-.4,fy-.8,.8,.6,lt(c,.45));p.r(fx-.5,fy+.3,1,.5,dk(c,.3))}
 p.poly([[x-4.4,y-9],[x+4.4,y-9],[x+3.2,y],[x-3.2,y]],body);p.r(x-4.6,y-9.4,9.2,1,lt(body,.3));p.r(x-3.4,y-8,1,7,lt(body,.2));p.r(x+1.8,y-8,1.2,7,dk(body,.25));p.r(x-3.8,y-4.6,7.6,.6,dk(body,.2));p.r(x-1.6,y-6.6,3.2,2,'#f4f0e4')}
function boots(p,x,y){for(const [dx,c] of [[0,'#26312c'],[6,'#1f2a26']]){p.r(x+dx,y-10,3.8,8.4,c);p.r(x+dx,y-10,3.8,1,'#d9a441');p.r(x+dx+.5,y-9,.8,7,lt(c,.22));p.rr(x+dx-.2,y-3,6,3,c);p.r(x+dx-.2,y-.8,6,.8,'#0e1210');p.r(x+dx+1.2,y-2.2,1.6,.6,'#8a6a40')}}
function sombrero(p,x,y){p.ell(x,y,7,1.8,'#d8b878');p.rr(x-3.6,y-5,7.4,4.4,'#e6c98a');p.r(x-3.6,y-2.2,7.4,1.2,'#3a2a1d');p.r(x-2.6,y-4.6,3,.6,'#f6e2ad');for(let i=-6;i<7;i+=2)p.r(x+i,y+.4,.8,.5,'#b59454')}
function pegs(p,x,w,t){p.mat(.34,.3,0,()=>{p.r(x,19,w,2,'#7a5232');p.r(x,19,w,.5,'#b98a58');for(let i=0;i<3;i++)p.r(x+4+i*(w-8)/2,21,1.2,1.6,'#c9a24a')});
 p.mat(.4,.15,0,()=>{sombrero(p,x+5,24);
  /* the ruana and a plastic rain cape */const rx=x+w*.52,sw=S(t*.6)*.25;p.poly([[rx-1.4,22],[rx+1.4,22],[rx+6+sw,40],[rx-6+sw,40]],'#7d3f34');for(let i=0;i<4;i++)p.r(rx-3-i*.7,27+i*3.2,6+i*1.4,.8,i%2?'#e8d3a4':'#2f5d46');for(let i=-5;i<6;i+=1.6)p.r(rx+i+sw,40,.5,2,'#e8d3a4');p.r(rx-.3,24,.6,16,'#5a2a22');
  const q=x+w-4;p.poly([[q-1,22],[q+1,22],[q+4,41],[q-4,41]],'#e3b92c');p.r(q-.3,25,.6,16,'#a8841a')})}
/* the hand-drawn map of the farm: blocks of greenhouses, reservoir, road */
function farmMap(p,x,y,w,h,t){
 p.mat(.26,.2,0,()=>{p.rr(x-2,y-2,w+4,h+4,'#6e472a');p.r(x-2,y-2,w+4,.6,'#b98a58')});
 p.mat(.24,.2,.05,()=>{p.r(x,y,w,h,'#f2e8cc');for(let i=0;i<w*h/12;i++)p.r(x+hash(i*13)*w,y+hash(i*29)*h,.7,.5,'#e0d2ac');
  p.r(x,y,w,4,'#2f5d46');p.text(es()?'MAPA DE LA FINCA':'FARM MAP',x+w/2,y+.6,'#f4ead2',Math.min(3.2,w/12),undefined,'center');
  const cols=['#c8203f','#e86a8a','#e9a62c','#a94a9c','#d94a2c','#7fae6a'];
  for(let i=0;i<6;i++){const bx=x+2+(i%3)*(w-12)/3,by=y+6+Math.floor(i/3)*(h-9)/2,bw=(w-12)/3-1.6,bh=(h-9)/2-2;p.r(bx,by,bw,bh,'#cfe0d2');p.r(bx,by,bw,.6,'#5a7a6a');for(let k=1;k<bw-.8;k+=2)p.r(bx+k,by+1.2,.8,bh-2,cols[i]);p.ell(bx+1,by+1,.8,.8,'#2a241c')}
  p.r(x+1,y+h*.56,w-10,1,'#b08a5a');p.r(x+w-10,y+5,1,h-7,'#b08a5a');p.ell(x+w-5,y+h*.72,3.4,3,'#5f9fc4');p.r(x+w-6,y+h*.68,2,.5,'#cfeaf6');
  p.poly([[x+w-6,y+9],[x+w-3,y+5.6],[x+w-1,y+9]],'#7a4a3a');p.r(x+w-5.6,y+9,4.2,3,'#c9b48a');
  const on=Math.floor(t/2)%6,bx=x+2+(on%3)*(w-12)/3,by=y+6+Math.floor(on/3)*(h-9)/2;p.r(bx+(w-12)/6-1,by-.6,1.6,1.6,'#d0453b')})}
function calendar(p,x,y,now){p.mat(.3,.2,0,()=>{p.r(x,y,12,15,'#fffdf4');p.r(x,y,12,4,'#a8432f');p.text(['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'].map((m,i)=>es()?m:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][i])[(now||new Date()).getMonth()],x+6,y+.6,'#ffffff',3,undefined,'center');
 const d=(now||new Date()).getDate();for(let i=0;i<28;i++)p.r(x+1+(i%7)*1.5,y+5.4+Math.floor(i/7)*2.2,1,1.2,i===(d-1)%28?'#d0453b':'#b9b3a4');p.r(x+4,y-1,4,1.4,'#59606c')})}
function sideboard(p,x,y,w,t){const top=y-17;iso(p,x,y,w,17,8,'#8a5a34');for(let i=0;i<2;i++){p.r(x+1.4+i*(w-2)/2,top+2,(w-2)/2-1.6,13,'#7a4c2c');p.r(x+1.4+i*(w-2)/2,top+2,(w-2)/2-1.6,.5,'#b98a58');p.r(x+w/2-2+i*3.4,top+8,.9,2,'#c9a24a')}
 /* coffee maker: the pot fills drop by drop */
 const cx=x+4;p.r(cx,top-14,9,12,'#2b2e36');p.r(cx,top-14,9,2,'#454a54');p.r(cx+1,top-12,1,9,'#5a606c');p.r(cx,top-3.4,11,1.8,'#1a1c22');
 p.alpha(.8,()=>p.rr(cx+2.4,top-9,6,5.6,'#cfe2ea'));p.r(cx+2.8,top-6.4,5.2,3,'#4a2414');p.r(cx+3,top-8.6,.6,4.6,'#ffffff');p.r(cx+5,top-11+fr(t*1.3)*3,.5,.8,'#4a2414');p.mat(null,.6,1,()=>p.r(cx+6.6,top-13,1.2,1,'#ff5a3a'));
 for(let i=0;i<4;i++){const v=fr(t/3.2+i/4);p.alpha((1-v)*.35,()=>p.ell(cx+6+S(t*1.4+i*2)*1.6,top-15-v*9,.8+v,.8+v*.7,'#ffffff'))}
 mug(p,x+w*.56,top-1.4,t+1,'#2f5d46');mug(p,x+w*.72,top-1,t+2,'#a8432f');
 p.r(x+w-4,top-7,3.6,5.4,'#e8e2d4');p.r(x+w-3.8,top-8,3.2,1.2,'#a8432f')}
function potHanging(p,x,y,t,i){p.r(x-.2,11,.4,y-11,'#6b5a45');p.r(x-4,y,8,1,'#c9774a');p.poly([[x-4,y+1],[x+4,y+1],[x+2.6,y+6],[x-2.6,y+6]],'#b0603a');for(let k=0;k<7;k++){const a=-1.5+k*.5,sw=S(t*.7+k+i)*.5,l=6+hash(k*11+i)*8;p.poly([[x+a*2,y],[x+a*4+sw,y+l*.5],[x+a*4.6+sw,y+l],[x+a*3+sw,y+l*.45]],k%2?'#3f8f55':'#2f7d47');p.ell(x+a*4.6+sw,y+l,1,.8,'#57a862')}}

function studentDesk(p,L,dx,dw,t,now){const wood='#8a5630',top=71,{day}=hourOf(now);
 desk(p,dx,89,dw,{h:18,d:20,col:wood,drawers:!L.n});
 p.mat(.84,.3,0,()=>{for(let i=0;i<dw/4;i++)p.r(dx+2+hash(i*7)*(dw-6),top-5.6+hash(i*13)*4.6,1+hash(i)*3,.4,'#4a2a14')});
 p.mat(.86,.5,0,()=>{
  lampDesk(p,dx+dw*.05,top-.4,'#2f5d46');
  /* the folder with the exporter's papers and its stamp */
  const fx=dx+dw*.15;p.poly([[fx,top+1.8],[fx+17,top+1.8],[fx+21,top-4],[fx+4,top-4]],'#c9a24a');papers(p,fx+2,top+.8,4,12);p.r(fx+10,top-3.8,3,1,'#2f5d46');
  /* a bunch of roses in its sleeve, waiting for the check */
  const bx=dx+dw*.36;p.poly([[bx,top-1],[bx+13,top-3.6],[bx+13,top-.2],[bx,top+1]],'#d6e8ec');p.r(bx+1,top-.8,6,.8,'#3f7a3f');for(let i=0;i<7;i++)p.ell(bx+11+(i%3)*2.2,top-3.4+Math.floor(i/3)*1.4,1.3,1.2,i%2?'#e86a8a':'#c8203f');p.r(bx+4,top-1.8,2,2.4,'#f2b23a');
  keyboard(p,dx+dw*.57,top+1.4,L.n?15:18);p.rr(dx+dw*.57+(L.n?17:21),top-.4,2.6,1.8,'#2b2e36');
  monitor(p,dx+dw*.54,top-2.6,L.n?28:34,17,(x,y,w,h)=>rowsUI(p,x,y,w,h,t,{head:'#1f4f8f',title:es()?'VUCE · EXPORTADOR':'VUCE · EXPORTS'}));
  mug(p,dx+dw*.86,top,t,'#f4efe2');
  if(!L.n){/* phone, calculator and the radio that talks with the greenhouses */
   iso(p,dx+dw*.91,top+.6,7,2.4,4,'#2b2e36');p.r(dx+dw*.91+1,top-3,2,.8,'#59606c');p.mat(null,.7,.5,()=>p.r(dx+dw*.91+3.6,top-3,2.6,1,'#9fd3ea'));
   iso(p,dx+dw*.29,top+1.6,6,1,4,'#e8e4da');for(let i=0;i<6;i++)p.r(dx+dw*.29+1+(i%3)*1.7,top-.2-Math.floor(i/3)*.9,.9,.5,i===5?'#b8372d':'#59606c');
   p.r(dx+dw*.81,top-8,3,7,'#22262c');p.r(dx+dw*.81+.5,top-11,.6,3,'#17191d');p.r(dx+dw*.81+.6,top-6.6,1.8,1.6,'#7fd08a')}});
 if(day<.5)p.mat(.9,.3,1,()=>p.r(dx+dw*.05+3.6,top-13.4,5.8,1,'#fff0c0'))}

/* ---------- phone: the window on the greenhouses, big buckets of flowers, one grower with a bunch, the desk ---------- */
const mob=W=>{const dw=Math.max(34,Math.min(54,W*.37));return {n:true,wx:W*.1,ww:W*.66,wy:15,wh:37,dw,dx:Math.max(24,Math.min(W*.37,W-dw-34))}};
function drawFarmOfficeMobile(p,{W,H=90,t=0,now=null}){const L=mob(W),{wx,ww,dx,dw}=L,{day,gold}=hourOf(now);
 house(p,W,day);tiles(p,W,H);bigWindow(p,L,t,day,gold);
 const lx=W*.87;p.mat(.5,.45,0,()=>zoom(p,lx,11,1.25,()=>{p.r(lx-.2,11,.4,4,'#2a241c');p.poly([[lx-2,14.6],[lx+2,14.6],[lx+7,19],[lx-7,19]],'#2f5d46');p.r(lx-7,19,14,1,'#f4efe2');p.mat(null,.4,1,()=>p.ell(lx,20.6,3.4,1.4,'#ffe6ad'))}));
 p.mat(.4,.15,0,()=>zoom(p,W*.89,38,1.5,()=>sombrero(p,W*.89,38)));
 p.mat(.228,.55,0,()=>p.alpha(.55,()=>p.poly([[wx,FL],[wx+ww,FL],[wx+ww+22,H],[wx+18,H]],mix('#7a4a40','#d69a70',day))));
 const big=(x,y,c,s,body)=>({x,y,w:16,draw:()=>zoom(p,x,y,1.45,()=>bucket(p,x,y,t,c,s,body))}),gx=W*.88;
 ySort(p,[
  big(Math.max(11,W*.1),71,'#c8203f',1),
  big(Math.max(23,W*.25),76,'#f2b23a',3,'#9aa4ae'),
  W>110&&big(W*.34,69,'#e86a8a',2),
  /* the grower comes in from the greenhouse with a fresh bunch */
  {x:gx,y:W<100?89.5:81,w:16,draw:()=>{const gy=W<100?89.5:81;person(p,gx,gy,t,{i:3,sc:1.42,top:'#c2571d',pants:'#27304a',outfit:'farm',act:'check',f:-1,box:false});
    const bx=gx-9,by=gy-21+S(t*1.6)*.4;for(let i=0;i<8;i++){const a=bx-5+(i%4)*3,b=by-8+Math.floor(i/4)*3;p.r(a+.8,b,.8,10,'#3f7a3f');p.ell(a+1,b,2.1,1.9,i%2?'#e86a8a':'#c8203f')}p.poly([[bx-5,by],[bx+7,by-1],[bx+2,by+9]],'#d6e8ec')}},
  deskM(p,{x:dx,w:dw,col:'#8a5630',t,head:'#1f4f8f',title:'VUCE',at:.5,sw:Math.min(36,dw-4),body:(x,y,w,h)=>{const k=Math.floor(t)%3;for(let i=0;i<3;i++){const ry=y+1.6+i*4.3;p.ell(x+4,ry+1.4,1.8,1.6,PETAL[i]);p.r(x+8,ry+.2,w*.45,2.6,i===k?'#1f6fd1':'#b9c4cf');p.r(x+w-6,ry+.2,3.4,2.6,i<=k?'#2f7d47':'#d9a441')}}})
 ],FL,H);
 p.mat(.05,0,0,()=>p.alpha(.05+.04*gold,()=>{for(let i=0;i<5;i++)p.ell(wx+fr(i*.2+t/90)*ww,FL+1+S(i*3)*1.2,9,1.2,'#e8f2f6')}))}
const lampsM=W=>[{x:W*.87,y:23,r:56,k:.65,ceil:1},{x:W*.55,y:55,r:38,k:.9,z:1,col:'#dfeaff',always:1},{x:W*.18,y:50,r:42,k:.6,z:.8,col:'#ffd9a0',always:1},{x:W*.43,y:34,r:100,k:.3,col:'#cfe4ff',always:1}];
function lookFarmOfficeMobile({W,t,now}){const L=mob(W),{day,gold}=hourOf(now),k=roomLight(now,{side:-1,win:[L.wx,L.wy,L.ww,L.wh],floor:FL,warm:'#ffcb8a',lamps:lampsM(W),reflect:.45,fog:.2});
 return {...k,ambient:mix(k.ambient,'#bcd4ee',.4*day*(1-gold)),sunCol:mix(k.sunCol,'#e4f0ff',.45*day*(1-gold)),sunK:k.sunK*.82}}

export function drawFarmOffice(p,{W,H=90,t=0,now=null}){if(isMob(W))return drawFarmOfficeMobile(p,{W,H,t,now});
 const L=lay(W),{n}=L,{day,gold}=hourOf(now);
 house(p,W,day);tiles(p,W,H);bigWindow(p,L,t,day,gold);
 /* hanging enamel lamps and ferns under the beams */
 lamps(W).filter(l=>l.ceil).forEach(l=>p.mat(.5,.45,0,()=>{p.r(l.x-.2,11,.4,4,'#2a241c');p.poly([[l.x-2,14.6],[l.x+2,14.6],[l.x+7,19],[l.x-7,19]],'#2f5d46');p.r(l.x-7,19,14,1,'#f4efe2');p.r(l.x-3,15.6,1.2,2.6,'#57a06a');p.mat(null,.4,1,()=>p.ell(l.x,20.6,3.4,1.4,'#ffe6ad'))}));
 if(n){
  farmMap(p,W*.72,16,W*.25,24,t);p.mat(.34,.4,0,()=>clock(p,W*.69,46,4.2,now));
  p.mat(.4,.15,0,()=>{sombrero(p,W*.665,56)});
 }else{
  /* left side: coat pegs; right side: map, clock, calendar, cork board */
  pegs(p,W*.108,W*.072,t);
  p.mat(.46,.2,0,()=>{potHanging(p,W*.182,13,t,1);potHanging(p,W*.672,14,t,3)});
  farmMap(p,W*.694,15,W*.14,28,t);
  p.mat(.3,.4,0,()=>clock(p,W*.857,21,5.4,now));calendar(p,W*.845,29,now);
  p.mat(.2,.1,0,()=>{cork(p,W*.885,15,W*.095,23);pinned(p,W*.892,17,W*.038,11,'#fffdf2','#2f5d46');pinned(p,W*.937,16.6,W*.036,8,'#fff3b0');pinned(p,W*.934,27,W*.037,9,'#dff0e2','#b8372d');pinned(p,W*.894,30,W*.03,6,'#ffd9e2')})}
 /* shadow of the window on the tiles */
 p.mat(.228,.55,0,()=>{p.alpha(.55,()=>p.poly([[L.wx,FL],[L.wx+L.ww,FL],[L.wx+L.ww+22,H],[L.wx+18,H]],mix('#7a4a40','#d69a70',day)));
  p.alpha(.6,()=>{for(let i=0;i<=4;i++){const a=L.wx+L.ww*i/4;p.poly([[a-.8,FL],[a+.8,FL],[a+23+i,H],[a+18+i,H]],'#8c4a30')}})});
 const dx=n?W*.2:W*.335,dw=n?W*.64:W*.36;
 /* a woven rug under the desk */
 p.mat(.235,.12,0,()=>{p.poly([[dx-6,77],[dx+dw+8,77],[dx+dw+24,90],[dx-20,90]],'#8a3b30');p.poly([[dx-3,79],[dx+dw+6,79],[dx+dw+19,88],[dx-15,88]],'#d8b878');for(let i=0;i<(dw+30)/5;i++){p.r(dx-11+i*5,81,2.4,1.4,'#2f5d46');p.r(dx-10+i*5.2,85,2.4,1.4,'#a8432f')}});
 ySort(p,n?[
  {x:W*.09,y:67,w:14,draw:()=>bucket(p,W*.09,67,t,'#c8203f',1)},
  {x:W*.9,y:66,w:W*.18,draw:()=>sideboard(p,W*.815,66,W*.16,t)},
  {x:W*.755,y:68,w:9,draw:()=>person(p,W*.755,68,t,{i:3,top:'#2f5d8a',pants:'#3a3040',act:'check',long:true})},
  {x:W*.91,y:80,w:14,draw:()=>bucket(p,W*.91,80,t,'#f2b23a',3,'#9aa4ae')},
  {x:W*.11,y:82,w:12,draw:()=>boots(p,W*.07,82)},
  {x:dx+dw/2,y:89,w:dw,z:.8,gl:.45,sh:.4,draw:()=>studentDesk(p,L,dx,dw,t,now)}
 ]:[
  /* shelf of binders, one per procedure */
  {x:W*.055,y:66,w:W*.09,draw:()=>{shelf(p,W*.012,66,W*.082,43,{rows:4,col:'#6e472a',items:['#2f5d46','#a8432f','#1f4f8f','#c9a24a','#6b3d8a']});iso(p,W*.02,23,13,6,5,'#b98f58');p.r(W*.02+2,19,7,2.4,'#f4ead2');iso(p,W*.064,23,8,4,5,'#3f6d58')}},
  {x:W*.11,y:68,w:8,draw:()=>plant(p,W*.108,68,t,{h:17,pot:'#c9774a'})},
  /* a colleague types at a small table by the window */
  {x:W*.235,y:71,w:40,gl:.35,draw:()=>{chair(p,W*.195,70,'#6e472a');person(p,W*.197,71,t,{i:0,top:'#46607a',act:'type'});desk(p,W*.205,71.6,W*.075,{h:12,d:9,col:'#9a6a42',drawers:false});monitor(p,W*.233,59.6,14,9.4,(x,y,w,h)=>{p.r(x,y,w,h,'#eef4ee');p.r(x,y,w,2,'#2f5d46');for(let i=0;i<4;i++){p.ell(x+2,y+3.6+i*1.6,.6,.5,PETAL[i]);p.r(x+4,y+3.4+i*1.6,4+((i+Math.floor(t))%3)*1.6,.6,'#7d8a99')}});papers(p,W*.213,60,3,6);mug(p,W*.268,59.6,t+2,'#c9a24a')}},
  {x:W*.305,y:66,w:14,draw:()=>bucket(p,W*.305,66,t,'#f2e9e4',5,'#9aa4ae')},
  /* coffee corner */
  {x:W*.757,y:66,w:W*.085,draw:()=>sideboard(p,W*.715,66,W*.08,t)},
  {x:W*.822,y:68,w:10,draw:()=>person(p,W*.822,68,t,{i:2,top:'#8a4a5a',act:'drink',f:-1,long:true})},
  /* one comes in from the greenhouse with a fresh bunch */
  (R=>({x:R.x,y:73,w:11,draw:()=>{person(p,R.x,73,t,{i:3,top:'#c2571d',pants:'#27304a',outfit:'farm',act:R.act,from:R.from,k:R.k,lift:R.lift,dist:R.dist,f:R.f,box:false});
    const up=R.act==='lift'?Math.max(0,(R.lift-.5)*2):1,bx=R.hasBox?R.x+R.f*5:R.boxAt==='a'?W*.915+4:W*.865-5,by=R.hasBox?73-11-up*4:71;
    for(let i=0;i<6;i++){const a=bx-2.4+(i%3)*2.4,b=by-5+Math.floor(i/3)*2.2;p.r(a+.6,b,.5,6,'#3f7a3f');p.ell(a+1,b,1.5,1.3,i%2?'#e86a8a':'#c8203f')}p.poly([[bx-3,by],[bx+4,by-1],[bx+1,by+5]],'#d6e8ec')}}))(shuttle(t,{a:W*.915,b:W*.865,speed:5,rest:3,restAct:'talk'})),
  /* the farm dog keeps the door */
  {x:W*.29,y:80,w:14,draw:()=>dog(p,W*.29,80,11,{t,act:'sit',breed:'lab',harness:false,shadow:false,f:-1})},
  /* sample buckets and the boots by the door */
  {x:W*.75,y:78,w:13,draw:()=>bucket(p,W*.75,78,t,'#c8203f',1)},
  {x:W*.785,y:83,w:13,draw:()=>bucket(p,W*.785,83,t,'#f2b23a',3,'#9aa4ae')},
  {x:W*.822,y:76,w:13,draw:()=>bucket(p,W*.822,76,t,'#e86a8a',2)},
  {x:W*.86,y:84,w:13,draw:()=>boots(p,W*.85,84)},
  {x:W*.95,y:84,w:22,draw:()=>{crate(p,W*.925,84,15,10,9,'#c9a06a');crate(p,W*.93,73.6,13,8,8,'#d6b27e');sombrero(p,W*.958,63)}},
  {x:dx+dw/2,y:89,w:dw,z:.8,gl:.45,sh:.4,draw:()=>studentDesk(p,L,dx,dw,t,now)}
 ],FL,H);
 /* cold mist that comes in at the foot of the window */
 p.mat(.05,0,0,()=>p.alpha(.05+.04*gold,()=>{for(let i=0;i<7;i++)p.ell(L.wx+fr(i*.14+t/90)*L.ww,FL+1+S(i*3)*1.2,9,1.2,'#e8f2f6')}))}

const lamps=W=>W<260
 ?[{x:W*.7,y:20,r:70,k:.55,ceil:1},{x:W*.26,y:56,r:36,k:.85,z:1,always:1},{x:W*.86,y:36,r:34,k:.45,col:'#ffd9a0'},{x:W*.35,y:40,r:60,k:.35,col:'#cfe4ff',always:1}]
 :[{x:W*.14,y:20,r:66,k:.6,ceil:1},{x:W*.755,y:19,r:80,k:.6,ceil:1},{x:W*.355,y:56,r:40,k:.95,z:1,always:1},{x:W*.93,y:42,r:52,k:.5,col:'#ffd9a0'},{x:W*.43,y:34,r:110,k:.3,col:'#cfe4ff',always:1},{x:W*.6,y:56,r:30,k:.45,z:1,col:'#bfe0ff',always:1}];
export function lookFarmOffice({W,t,now}){if(isMob(W))return lookFarmOfficeMobile({W,t,now});
 const L=lay(W),{day,gold}=hourOf(now);
 const k=roomLight(now,{side:-1,win:[L.wx,L.wy,L.ww,L.wh],floor:FL,warm:'#ffcb8a',lamps:lamps(W).map(l=>({...l,k:l.k*(1+(l.always?0:.02*S(t*8+l.x)))})),reflect:.45,fog:.24});
 /* the cold light of a morning on the Sabana */
 return {...k,ambient:mix(k.ambient,'#bcd4ee',.4*day*(1-gold)),sunCol:mix(k.sunCol,'#e4f0ff',.45*day*(1-gold)),sunK:k.sunK*.82}}
