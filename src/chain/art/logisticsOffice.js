/* El centro de control de logística de Ruta Andina Export (Etapa 5): ventanal panorámico al puerto (grúas pórtico que
   mueven contenedores, barco, avión que despega), tablero grande de salidas, mapa retroiluminado de rutas aéreas y
   marítimas, relojes de tres ciudades, servidores, radios, consolas con compañeros y, al frente, la mesa con dos
   pantallas y un contenedor a escala. Azules y luz de pantallas; la calcula lux.js. Sin marcas reales. */
import {dk,lt,mix,hash,fr,floor,ySort,iso,chair,keyboard,monitor,mug,papers,lampDesk,clock,plant,person,desk,isMob,deskM,zoom} from './props.js';
import {roomLight,hourOf} from './lux.js';
import {crane,truck,shuttle} from '../../cinematics/art/actors.js';
import {store} from '../../core/store.js';
const es=()=>!store.G||store.G.lang!=='en';
const S=Math.sin,FL=60;
const lay=W=>W<260
 ?{n:true,wx:W*.035,ww:W*.52,bx:W*.6,bw:W*.37}
 :{n:false,wx:W*.135,ww:W*.36,bx:W*.53,bw:W*.21};
const BOX=['#c0442f','#2f7d5a','#2a6fc4','#e0b23c','#7a55a8','#c9ced4'];

function containerBox(p,x,y,w,h,col){p.r(x,y,w,h,col);p.r(x,y,w,.5,lt(col,.3));p.r(x,y+h-.4,w,.4,dk(col,.35));for(let k=x+1.2;k<x+w-.5;k+=1.6)p.r(k,y+.8,.4,h-1.4,dk(col,.2))}
function port(p,x,y,w,h,t,day,n){const hz=y+h*.52,quay=y+h*.82;
 p.grad(x,y,w,h*.54,[[0,mix('#0b1232','#5fa3e0',day)],[1,mix('#2a3766','#d5ecf8',day)]]);
 if(day<.4)for(let i=0;i<40;i++)p.px(x+hash(i*13)*w,y+hash(i*31)*h*.35,mix('#2a3766','#ffffff',.4+.6*hash(i+Math.floor(t*2))));
 else for(let i=0;i<4;i++){const cx=x+((i*w*.31+t*1.2)%(w+30))-15,cy=y+3+(i%2)*4;p.alpha(.55,()=>{p.ell(cx,cy,8,1.6,'#ffffff');p.ell(cx+4,cy-1.4,4,1.6,'#ffffff')})}
 /* far hills and city across the bay */
 for(let i=0;i<w;i+=3){const bh=2+S(i*.07)*2+hash(i*3)*1.5;p.r(x+i,hz-bh,3,bh,mix('#141c3a','#8aa8bd',day));if(day<.55&&hash(i*11)>.55)p.r(x+i+1,hz-bh*hash(i*7),.8,.8,'#ffd27a')}
 p.grad(x,hz,w,quay-hz,[[0,mix('#1a2a50','#5f9cc4',day)],[1,mix('#0d1934','#2f6c96',day)]]);
 for(let i=0;i<26;i++){const k=hash(i*5);p.r(x+fr(k+t*(.004+.004*(i%3)))*w,hz+1+hash(i*17)*(quay-hz-2),2+k*3,.5,mix('#35528a','#c4e6fb',day))}
 /* container ship that moves slowly */
 const sx=x+w*.06+S(t/25)*w*.04,sw=w*.4,sy=hz+(quay-hz)*.62;
 for(let c=0;c<8;c++)for(let r=0;r<2+((c*5)%3);r++)containerBox(p,sx+3+c*(sw*.094),sy-3-r*3,sw*.09,2.8,BOX[(c*3+r)%6]);
 p.poly([[sx-2,sy],[sx+sw,sy],[sx+sw-4,sy+4.6],[sx+2,sy+4.6]],mix('#1c2136','#33405c',day));p.r(sx-2,sy,sw+2,.8,'#c0442f');p.r(sx+sw-9,sy-12,6,12,'#e8edf2');for(let k=0;k<3;k++)p.r(sx+sw-8,sy-10.6+k*3,4,1.2,day<.5?'#ffd98a':'#35526e');p.r(sx+sw-7,sy-15,2,3,'#c0442f');
 /* quay, stacks and the two gantry cranes */
 p.r(x,quay,w,y+h-quay,mix('#232a3c','#8b939c',day));p.r(x,quay,w,.7,'#e5b323');
 for(let c=0;c<Math.floor(w/11);c++)for(let r=0;r<1+Math.floor(hash(c*29)*3);r++)containerBox(p,x+1+c*11,y+h-4-r*3.6,10,3.4,BOX[(c+r*2)%6]);
 for(const [j,k] of [[0,.63],[1,.87]]){const cx=x+w*k,ch=(quay-y-h*.14-j*2)*1.08,q=fr(t/(13+j*4)+j*.4),tr=q<.5?q*2:2-q*2;
  crane(p,cx,quay+.5,ch,{t:t+j*.5,trolley:tr,drop:(1-Math.abs(S(q*6.283)))*.92,cargo:BOX[(j*2+Math.floor(t/13))%6]});
  if(day<.6)p.glow(cx,quay-ch*.8,8,'#ffe2a0',.3)}
 /* at night the city, the ship and the quay switch on */
 if(day<.5)p.mat(null,null,1,()=>{for(let i=2;i<w;i+=5)if(hash(i*23)>.35)p.r(x+i,hz-1-hash(i*7)*2,.8,.8,'#ffd27a');for(let k=0;k<3;k++)p.r(sx+sw-8,sy-10.6+k*3,4,1,'#ffd98a');for(let i=6;i<w;i+=22){p.r(x+i,quay+.8,1,1,'#ffedb8');p.alpha(.35,()=>p.r(x+i,quay-5-hash(i)*5,.6,5,'#ffd27a'))}});
 /* yard truck */{const q=fr(t/17);truck(p,x+q*(w+40)-20,quay+5.6,8,{t,kind:'container',dist:q*(w+40),color:'#e8edf2',trailer:'#2a6fc4',lights:day<.5})}
 /* the plane that takes off */
 const u=fr(t/16),px=x+u*(w+44)-20,py=y+h*.4-Math.pow(u,1.7)*h*.4,a=-u*.28,cs=Math.cos(a),sn=S(a),R=(dx,dy)=>[px+dx*cs-dy*sn,py+dx*sn+dy*cs];
 p.poly([R(-9,-1),R(9,-1),R(12,.4),R(9,1.6),R(-8,1.4)],'#f4f7fa');p.poly([R(-9,-1),R(-10.6,-6),R(-8,-6),R(-4.6,-1)],'#2a6fc4');p.poly([R(-1,.6),R(3.4,.6),R(-3.4,5.4),R(-5.4,5.4)],'#c3ccd6');p.r(...R(7,-.6),1.2,.7,'#23344e');
 if(fr(t*1.3)<.2)p.r(...R(-5,5),1,1,'#ff5040')}

function departures(p,x,y,w,h,t,n){p.rr(x-1.6,y-1.6,w+3.2,h+3.2,'#0d1017');p.r(x-1.6,y-1.6,w+3.2,.6,'#56627a');
 p.mat(.12,.7,.65,()=>p.clip(x,y,w,h,()=>{p.r(x,y,w,h,'#10151f');p.r(x,y,w,4.6,'#14406e');p.text(es()?'SALIDAS':'DEPARTURES',x+1.5,y+.5,'#eaf6ff',3.4);
  const rows=6,rh=(h-6)/rows,shift=Math.floor(t/3),dest=['MIA','AMS','RTM','MAD','JFK','PTY','LHR','HAM'],codes=['CTG','BOG','BUN','BAQ'];
  for(let i=0;i<rows;i++){const ry=y+5.4+i*rh,k=(i+shift)%8,flip=i===rows-1&&fr(t/3)<.18;p.r(x+1,ry+rh-.5,w-2,.3,'#263041');
   if(flip){for(let c=0;c<9;c++)p.r(x+2+c*(w-12)/9,ry+hash(c+Math.floor(t*14))*2,w/14,.8,'#8a94a6');continue}
   p.text(codes[k%4],x+1.5,ry-.2,'#ffc75a',Math.min(3,rh+.6));p.text(dest[k],x+w*.27,ry-.2,'#dfe8f2',Math.min(3,rh+.6));
   /* plane or ship, hour bar and status light */const sea=k%3===2,ix=x+w*.5;if(sea){p.r(ix,ry+1.6,4,1,'#7fc4ff');p.r(ix+1,ry+.6,1.6,1,'#7fc4ff')}else{p.r(ix,ry+1.2,4,.7,'#dfe8f2');p.r(ix+1.4,ry+.2,.8,2.6,'#dfe8f2')}
   for(let c=0;c<4;c++)p.r(x+w*.63+c*2.2+(c>1?1:0),ry+.6,1.6,1.8,'#ffc75a');
   const st=(k+Math.floor(t/9))%5;p.r(x+w*.86,ry+.6,w*.11,1.8,st===3?'#e0503f':st===1?'#e6b04a':'#3fbf74')}}));
 p.mat(.14,.8,0,()=>{for(const k of [.25,.75]){p.r(x+w*k-.4,0,.8,y-1.6,'#2b3242')}})}

function routeMap(p,x,y,w,h,t){p.rr(x-1.4,y-1.4,w+2.8,h+2.8,'#33415c');
 p.mat(.1,.75,.5,()=>p.clip(x,y,w,h,()=>{p.r(x,y,w,h,'#0c2440');for(let i=1;i<8;i++)p.r(x+w*i/8,y,.3,h,'#17375c');for(let i=1;i<4;i++)p.r(x,y+h*i/4,w,.3,'#17375c');
  const P=(pts)=>p.poly(pts.map(([a,b])=>[x+w*a,y+h*b]),'#3b7f8f');
  P([[.04,.12],[.2,.06],[.3,.2],[.25,.4],[.2,.46],[.17,.4],[.08,.32]]);P([[.23,.52],[.32,.5],[.39,.64],[.31,.95],[.27,.78]]);P([[.46,.18],[.56,.08],[.62,.2],[.53,.34],[.47,.32]]);P([[.47,.4],[.6,.38],[.64,.55],[.56,.82],[.51,.62]]);P([[.62,.1],[.95,.1],[.92,.34],[.8,.5],[.66,.38]]);P([[.82,.68],[.94,.66],[.95,.82],[.84,.84]]);
  const o=[.25,.53];for(const [i,[dx,dy,sea]] of [[.2,.36,0],[.5,.24,0],[.52,.22,1],[.17,.3,1],[.84,.34,0]].entries()){const arc=sea?-.1:.22,pt=q=>[x+w*(o[0]+(dx-o[0])*q),y+h*(o[1]+(dy-o[1])*q)-S(q*3.1416)*h*arc];
   for(let s=0;s<=30;s++){if(sea&&s%2)continue;p.r(...pt(s/30),.7,.7,sea?'#4fd8ff':'#ffc75a')}const q=fr(t/(7+i*2)+i*.23),[mx,my]=pt(q);p.r(mx-1,my-.4,2.4,1.2,'#ffffff');if(!sea)p.r(mx-.2,my-1.2,.8,2.8,'#ffffff');p.ell(x+w*dx,y+h*dy,.9,.9,'#e8f4ff')}
  const r=fr(t/2)*4;p.ell(x+w*o[0],y+h*o[1],1.6,1.6,'#ff6a55');p.alpha((1-r/4)*.5,()=>p.ell(x+w*o[0],y+h*o[1],1.6+r,1.6+r,'#ff6a55'))}))}

function server(p,x,y,t){iso(p,x,y,17,42,7,'#1b2230');p.r(x+1.4,y-40,14.2,38,'#0b0f18');for(let r=0;r<11;r++){const ry=y-39+r*3.4;p.r(x+2,ry,13,2.6,'#252e40');for(let k=0;k<6;k++)p.r(x+3+k*.9,ry+.8,.4,1,'#0b0f18');
 for(let k=0;k<3;k++)p.mat(null,.7,hash(r*7+k+Math.floor(t*3+r))>.35?1:0,()=>p.r(x+10+k*1.6,ry+1,.9,.8,k===2?'#ffc14a':'#4dffb0'))}
 for(let i=0;i<4;i++)p.poly([[x+3+i*3,y-2],[x+4+i*3,y-2],[x+2+i*3,y+1.5],[x+1+i*3,y+1.5]],i%2?'#2a6fc4':'#e0b23c')}
function headset(p,x,y){p.r(x-3.2,y-21.6,6.4,.8,'#14171e');p.r(x-3.6,y-20.8,1.8,3,'#2b3242');p.r(x-2,y-18,.5,2,'#14171e');p.r(x-1.6,y-16.6,3.6,.5,'#14171e')}
/* a console with a colleague in headset seen from the side */
function console_(p,x,y,t,i,{f=1,top='#2a5a86',long=false}={}){const px=x+(f>0?3:29),dx=f>0?px+2:x;chair(p,px-f*2,y-1,'#222c40');person(p,px,y-1,t,{i,top,act:'type',f,long});headset(p,px,y-1);
 desk(p,dx,y,26,{h:12,d:9,col:'#39455e',drawers:false});monitor(p,dx+(f>0?9:3),y-12.6,14,9,(mx,my,mw,mh)=>{p.r(mx,my,mw,mh,'#0e2038');p.r(mx,my,mw,1.8,'#2a6fc4');for(let k=0;k<5;k++){p.r(mx+1,my+2.6+k*1.3,3,.6,'#8fb8e8');p.r(mx+5,my+2.6+k*1.3,2+hash(k*9+i+Math.floor(t/2))*6,.6,k===Math.floor(t+i)%5?'#ffc75a':'#4fd8ff')}},{em:.9});keyboard(p,dx+(f>0?3:13),y-13,9)}
function radios(p,x,y,t){iso(p,x,y,18,3,5,'#20283a');for(let k=0;k<3;k++){const rx=x+2+k*5.4;p.r(rx,y-12,3.8,9,'#141821');p.r(rx+2.6,y-16,.8,4,'#0d0f14');p.r(rx+.7,y-10.6,2.4,2.2,'#7fd8ff');p.r(rx+.7,y-7,2.4,.4,'#525c70');p.r(rx+.7,y-6,2.4,.4,'#525c70');p.mat(null,.6,1,()=>p.r(rx+1.4,y-2,1,.8,(k+Math.floor(t))%3?'#4dff8a':'#ffb020'))}}
function cabinetBlue(p,x,y){iso(p,x,y,24,19,8,'#2c3a58');for(let i=0;i<3;i++){p.r(x+1,y-17.6+i*5.8,22,5,'#35466a');p.r(x+9,y-16+i*5.8,6,.8,'#c8d2e0')}
 /* printer with a sheet that comes out */iso(p,x+3,y-22,15,6,6,'#c9d2de');p.r(x+5,y-30,10,3,'#fffdf4');p.r(x+6,y-25.4,9,1,'#14161a');p.r(x+14,y-24,1.2,1,'#4dff8a')}

function bench(p,x,y,w){const top=y-18;p.r(x+3,top+2,3,y-top-2,'#151b29');p.r(x+w-6,top+2,3,y-top-2,'#151b29');p.r(x+w+7,top-5,2,15,'#10141f');
 p.r(x+6,top+3,w-12,9,'#222c44');p.r(x+6,top+3,w-12,.5,'#3a4868');p.mat(null,.6,.9,()=>p.r(x+8,top+11,w-16,.7,'#38c8ff'));
 iso(p,x,top+3,w,3,19,'#2b3752',{top:'#46557a'});p.r(x,top+.4,w,.6,'#8fb0e0')}
function benchTop(p,x,y,w,t){const top=y-18,q=x+w,sw=Math.min(31,w*.2);
 /* left screen: today's timeline against the cut-off */
 monitor(p,x+w*.3,top-4,sw,16,(mx,my,mw,mh)=>{p.r(mx,my,mw,mh,'#0d1c33');p.r(mx,my,mw,3,'#1c5ba0');p.text(es()?'CORTE':'CUT-OFF',mx+1,my+.2,'#ffffff',2.6);
  for(let i=0;i<4;i++){const ry=my+4.4+i*2.8;p.r(mx+1,ry,4,1,'#8fb8e8');p.r(mx+6,ry+.3,mw-7,.4,'#24466e');p.r(mx+6+i*2.4,ry-.2,6+hash(i*11)*6,1.5,['#4fd8ff','#3fbf74','#ffc75a','#4fd8ff'][i])}
  p.r(mx+mw*.78,my+3.4,.6,mh-4,'#ff5a48');p.r(mx+6+fr(t/12)*(mw-8),my+3.4,.4,mh-4,'#ffffff')},{em:.85});
 /* right screen: the route map */
 monitor(p,x+w*.3+sw+5,top-4,sw,16,(mx,my,mw,mh)=>{p.r(mx,my,mw,mh,'#0b2a40');for(const [a,b,c,d] of [[.18,.3,4,3],[.3,.72,2.4,3],[.55,.3,3.4,2],[.56,.66,2.6,3],[.8,.34,5,2.4]])p.ell(mx+mw*a,my+mh*b,c,d,'#2f7f7a');
  for(let s=0;s<=20;s++){if((s+Math.floor(t*5))%3)p.r(mx+mw*(.27+s/20*.55),my+mh*(.55-s/20*.21)-S(s/20*3.14)*4,.7,.7,'#ffc75a')}p.r(mx+mw*.26,my+mh*.54,1.6,1.6,'#ff6a55');p.r(mx+1,my+mh-2.6,mw*.5,1.4,'#e8f4ff')},{em:.85});
 keyboard(p,x+w*.33,top-.6,18);keyboard(p,x+w*.33+sw+7,top-.6,14);
 /* desk phone, radio, notes, air waybill */
 lampDesk(p,x+w*.05,top-1.6,'#2a6fc4');papers(p,x+w*.1,top-.6,5,13);p.r(x+w*.1+2.6,top-5.4,8,1,'#2a6fc4');
 const px=x+w*.22;iso(p,px,top-1.6,10,3,6,'#1a1f2c');p.r(px+1,top-8,3,3.4,'#2b3242');p.r(px+.4,top-9,7,1.4,'#10131b');for(let i=0;i<6;i++)p.r(px+5+(i%3)*1.6,top-7+Math.floor(i/3)*1.4,.9,.7,'#aeb8cc');
 /* scale model of a container with its doors */
 const cx=x+w*.74;iso(p,cx,top-1,19,9,8,'#c0442f');for(let i=0;i<8;i++)p.r(cx+1.2+i*2.2,top-9,.9,7.4,'#9c3424');p.r(cx+1,top-6.4,17,2.4,'#f4efe2');p.r(cx+3,top-5.6,9,.7,'#22344e');p.r(cx-.4,top-10.4,20,.6,'#e8705a');p.r(cx+2,top,15,1,'#3a4256');
 /* little model plane on its stand */const ax=x+w*.9;p.r(ax+4,top-9,.8,8,'#aeb8cc');p.r(ax+2,top-1.6,5,1,'#3a4256');p.poly([[ax-2,top-9],[ax+10,top-11.6],[ax+12,top-10.4],[ax,top-8]],'#f4f7fa');p.poly([[ax-2,top-9],[ax-2.6,top-13],[ax-.6,top-12.6],[ax+1,top-9.6]],'#2a6fc4');p.poly([[ax+3,top-9.6],[ax+6.6,top-10.4],[ax+2,top-6.6],[ax+.6,top-6.6]],'#c3ccd6');
 mug(p,q-w*.02,top-.6,t,'#4fb0e0')}

const lamps=(W,L)=>L.n
 ?[{x:W*.5,y:50,r:48,k:.75,z:.95,col:'#8fd4ff',always:1},{x:L.bx+L.bw/2,y:32,r:50,k:.7,z:.5,col:'#ffd08a',always:1},{x:W*.55,y:6,r:80,k:.6,col:'#cfe4ff'},{x:W*.2,y:56,r:34,k:.8,z:1,col:'#ffd9a0',always:1}]
 :[{x:W*.48,y:52,r:60,k:.8,z:.95,col:'#7fd0ff',always:1},{x:L.bx+L.bw/2,y:32,r:55,k:.6,z:.5,col:'#ffcf8a',always:1},{x:W*.87,y:30,r:55,k:.75,z:.5,col:'#5fd8ff',always:1},{x:W*.09,y:42,r:40,k:.8,z:.55,col:'#4dffb0',always:1},{x:W*.34,y:57,r:38,k:.85,z:1,col:'#ffd9a0',always:1},{x:W*.6,y:4,r:110,k:.55,col:'#cfe4ff'}];

/* ---------- phone: the window on the port (cranes, ship, plane), one coordinator on the radio, the desk ---------- */
const mob=W=>{const dw=Math.max(36,Math.min(62,W*.43));return {wx:W*.05,ww:W*.88,wy:14,wh:39,dw,dx:W<100?W*.18:Math.max(22,Math.min(W*.42,W-dw-10))}};
function drawLogisticsOfficeMobile(p,{W,H=90,t=0,now=null}){const L=mob(W),{wx,ww,wy,wh,dx,dw}=L,{day}=hourOf(now);
 p.mat(.05,.12,0,()=>{p.grad(0,0,W,FL,[[0,'#17233c'],[.5,'#2b3d60'],[1,'#213050']])});
 p.mat(.2,.3,0,()=>{p.r(0,0,W,8,'#111a2e');p.r(0,FL-6,W,6,'#141e34');p.r(0,FL-6,W,.6,'#43587e')});
 p.mat(.22,.3,1,()=>{p.r(0,8.4,W,1,'#5fc8ff');p.r(0,FL-1.8,W,.8,'#2a8fd8')});
 p.mat(.03,.5,.12+day*.2,()=>p.clip(wx,wy,ww,wh,()=>port(p,wx,wy,ww,wh,t,day,true)));
 p.mat(.03,.9,0,()=>p.alpha(.1,()=>{for(const k of [.14,.62])p.poly([[wx+ww*k,wy],[wx+ww*(k+.1),wy],[wx+ww*(k-.04),wy+wh],[wx+ww*(k-.14),wy+wh]],'#ffffff')}));
 p.mat(.24,.55,0,()=>{p.r(wx-2.4,wy-2.4,ww+4.8,2.4,'#566788');p.r(wx-2.4,wy+wh,ww+4.8,2.4,'#44557a');for(const k of [0,.5,1])p.r(wx+ww*k-(k===0?2:k===1?0:1),wy,2,wh,'#4a5b80');p.r(wx-4,wy+wh+2.4,ww+8,2,'#8296b8')});
 floor(p,W,FL,H,'#34456a',{kind:'tile',gl:.75});
 p.mat(.23,.6,.8,()=>{for(const k of [-.4,.4])p.poly([[W/2+W*k,FL],[W/2+W*k+.8,FL],[W/2+W*k*1.7+1.6,H],[W/2+W*k*1.7,H]],'#38b8f0')});
 const px=W<100?W*.85:Math.max(19,W*.19),py=W<100?89.5:80;
 ySort(p,[
  {x:px,y:py,w:16,draw:()=>{person(p,px,py,t,{i:2,sc:1.42,top:'#4a78b0',pants:'#1c2438',act:'phone',long:true});zoom(p,px,py,1.42,()=>headset(p,px,py))}},
  deskM(p,{x:dx,w:dw,col:'#2b3752',t,head:'#1c5ba0',title:es()?'CORTE':'CUT-OFF',at:.45,sw:Math.min(36,dw-4),body:(x,y,w,h)=>{for(let i=0;i<3;i++){const ry=y+2+i*4.2;p.r(x+2,ry+1,w-4,.8,'#b9c8da');p.r(x+2+i*w*.14,ry,w*.45,2.8,['#2a8fd8','#3fbf74','#e6a23a'][i])}p.r(x+w*.82,y+1,1,h-2,'#e0483c');p.r(x+2+fr(t/12)*(w-4),y+1,.7,h-2,'#1c2438')},
   extra:(top,m)=>{const bx=m+Math.min(36,dw-4)+2;if(dx+dw-bx>12){iso(p,bx,top+1,13,7,6,'#c0442f');for(let i=0;i<5;i++)p.r(bx+1.4+i*2.4,top-5,1,5.4,'#9c3424')}}})
 ],FL,H)}
const lampsM=W=>[{x:W*.5,y:8,r:90,k:.55,col:'#cfe4ff'},{x:W*.6,y:54,r:46,k:.85,z:.95,col:'#8fd4ff',always:1},{x:W*.14,y:48,r:46,k:.8,z:.9,col:'#ffd9a0',always:1},{x:W*.9,y:40,r:44,k:.5,z:.5,col:'#ffcf8a',always:1}];
function lookLogisticsOfficeMobile({W,t,now}){const L=mob(W),k=roomLight(now,{side:-1,win:[L.wx,L.wy,L.ww,L.wh],floor:FL,lamps:lampsM(W),reflect:.75,fog:.16});return {...k,ambient:mix(k.ambient,'#7f9ce0',.45),amb:k.amb*.95,sunK:k.sunK*.75}}

export function drawLogisticsOffice(p,{W,H=90,t=0,now=null}){if(isMob(W))return drawLogisticsOfficeMobile(p,{W,H,t,now});
 const L=lay(W),{n,wx,ww,bx,bw}=L,{day}=hourOf(now),wy=15,wh=36;
 /* acoustic panels, ribs and a light line under the ceiling */
 p.mat(.05,.12,0,()=>{p.grad(0,0,W,FL,[[0,'#17233c'],[.5,'#2b3d60'],[1,'#213050']]);for(let x=0;x<W;x+=13){p.r(x,9,12,FL-15,x%26?'#2d4066':'#283a5e');p.r(x+12,9,1,FL-15,'#16223a');for(let y=12;y<FL-8;y+=3.2)for(let k=1.5;k<11;k+=2.6)if(hash(x*5+y*31+k)>.5)p.r(x+k,y,.6,.6,'#1d2b48')}});
 p.mat(.2,.3,0,()=>{p.r(0,0,W,8,'#111a2e');for(let x=6;x<W;x+=34){p.r(x,2,22,3,'#1d2942');for(let k=0;k<6;k++)p.r(x+2+k*3.4,2.6,2,1.8,'#0b101e')}p.r(0,FL-6,W,6,'#141e34');p.r(0,FL-6,W,.6,'#43587e')});
 p.mat(.22,.3,1,()=>{p.r(0,8.4,W,.8,'#5fc8ff');p.r(0,FL-1.8,W,.7,'#2a8fd8')});
 /* panoramic window */
 p.mat(.03,.5,.12+day*.2,()=>p.clip(wx,wy,ww,wh,()=>port(p,wx,wy,ww,wh,t,day,n)));
 p.mat(.03,.9,0,()=>p.alpha(.1,()=>{for(const k of [.14,.62])p.poly([[wx+ww*k,wy],[wx+ww*(k+.1),wy],[wx+ww*(k-.04),wy+wh],[wx+ww*(k-.14),wy+wh]],'#ffffff')}));
 p.mat(.24,.55,0,()=>{p.r(wx-2.4,wy-2.4,ww+4.8,2.4,'#566788');p.r(wx-2.4,wy+wh,ww+4.8,2.4,'#44557a');for(let i=0;i<=(n?2:4);i++)p.r(wx+(ww)*i/(n?2:4)-.9-(i===0?1:0)+(i===(n?2:4)?1:0),wy,1.8,wh,'#4a5b80');p.r(wx-4,wy+wh+2.4,ww+8,2,'#8296b8')});
 departures(p,bx,14,bw,n?28:33,t,n);
 if(!n){routeMap(p,W*.775,24,W*.205,26,t);
  /* world clocks */
  for(const [i,[c,off]] of [['BOG',-5],['MIA',-5],['AMS',1]].entries()){const x=W*.795+i*W*.078;p.mat(.26,.5,0,()=>clock(p,x,15.6,4.6,now,off));p.mat(.26,.3,.6,()=>p.text(c,x,19.8,'#bfe4ff',2.8,undefined,'center'))}
  /* shelf with binders and a model ship above the server side */
  p.mat(.24,.35,0,()=>{p.r(W*.01,24,W*.09,1.4,'#8296b8');for(let i=0;i<7;i++){const h=8+hash(i*3)*2.4;p.r(W*.012+i*W*.0085,24-h,W*.007,h,BOX[i%6]);p.r(W*.012+i*W*.0085+.6,24-h+1.6,W*.004,2,'#f4f0e4')}const sx=W*.076;p.poly([[sx,20.6],[sx+W*.022,20.6],[sx+W*.019,24],[sx+2,24]],'#c9d2de');for(let k=0;k<3;k++)p.r(sx+2+k*2.6,18.4,2.4,2.2,BOX[k]);p.r(sx+W*.017,17,1.6,3.6,'#f4f7fa')})}
 floor(p,W,FL,H,'#34456a',{kind:'tile',gl:.75});
 p.mat(.23,.6,.8,()=>{for(const k of [-.38,.38])p.poly([[W/2+W*k,FL],[W/2+W*k+.6,FL],[W/2+W*k*1.8+1.4,H],[W/2+W*k*1.8,H]],'#38b8f0')});
 const dx=n?W*.15:W*.285,dw=n?W*.69:W*.43;
 ySort(p,n?[
  {x:W*.82,y:68,w:30,draw:()=>console_(p,W*.74,68,t,1,{f:-1,top:'#3f6fa8',long:true})},
  {x:W*.09,y:66,w:9,draw:()=>plant(p,W*.085,66,t,{h:18,pot:'#4a5a80'})},
  {x:W*.93,y:82,w:18,draw:()=>radios(p,W*.87,82,t)},
  {x:dx+dw/2,y:89,w:dw,gl:.6,z:.8,sh:.45,draw:()=>{bench(p,dx,89,dw);p.mat(.87,.55,0,()=>benchTop(p,dx,89,dw,t))}}
 ]:[
  {x:W*.035,y:68,w:22,draw:()=>server(p,W*.012,68,t)},
  {x:W*.082,y:68,w:22,draw:()=>server(p,W*.012+19,68,t+5)},
  {x:W*.165,y:70,w:40,draw:()=>console_(p,W*.135,70,t,0,{top:'#2f6f9a'})},
  /* a coordinator walks between the board and the consoles, stops to check and goes back */
  (R=>({x:R.x,y:63,w:9,draw:()=>person(p,R.x,63,t,{i:2,top:'#4a78b0',pants:'#1c2438',act:R.act,from:R.from,k:R.k,dist:R.dist,f:R.f})}))(shuttle(t,{a:W*.475,b:W*.575,carry:false,speed:6,rest:4,restAct:'check'})),
  {x:W*.77,y:71,w:40,draw:()=>console_(p,W*.735,71,t,1,{f:-1,top:'#3f6fa8',long:true})},
  {x:W*.965,y:70,w:10,draw:()=>plant(p,W*.966,70,t,{h:24,pot:'#4a5a80'})},
  {x:W*.82,y:86,w:20,draw:()=>radios(p,W*.8,86,t)},
  {x:W*.935,y:86,w:26,draw:()=>cabinetBlue(p,W*.91,86)},
  {x:dx+dw/2,y:89,w:dw,gl:.6,z:.8,sh:.45,draw:()=>{bench(p,dx,89,dw);p.mat(.87,.55,0,()=>benchTop(p,dx,89,dw,t))}}
 ],FL,H);
 if(!n)p.mat(.92,.25,0,()=>chair(p,dx-9,91,'#1f2940'))}

export function lookLogisticsOffice({W,t,now}){if(isMob(W))return lookLogisticsOfficeMobile({W,t,now});
 const L=lay(W),{day}=hourOf(now),k=roomLight(now,{side:-1,win:[L.wx,15,L.ww,36],floor:FL,lamps:lamps(W,L).map(l=>({...l,k:l.k*(1+(l.always?0:.02*S(t*8+l.x)))})),reflect:.75,fog:.2});
 return {...k,ambient:mix(k.ambient,'#7f9ce0',.45),amb:k.amb*.92,sunK:k.sunK*.75}}
