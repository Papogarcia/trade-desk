/* scene/level2.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {emit} from '../core/events.js';
import {stage} from '../core/util.js';
import {SHIFT_SECS} from '../core/settings.js';
import {R,WP,drawB,drawScene,ease,ptext,sizeStage,skyCol,truckImg} from './scene.js';
import {B,BG,Bp,T,cone,dk,glow,hq,lt,mon,opr,scrLines,shd,wkr} from './hd.js';
import {cat} from '../cinematics/art/actors.js';
import {pen} from './hd.js';
/* ===== LEVEL 2: air cargo operations control room, upper floor ===== */
export function drawControlRoom(W,H,tt){store.HU=H/150;const Wb=W/store.HU,C=skyCol(),n=C.n,cur=store.S&&store.S.cur,small=Wb<520;
 const gm=cur?6*60+Math.floor(cur.time/SHIFT_SECS*720):6*60+Math.floor(tt/2)%720,hh2=m=>String(Math.floor(((m%1440)+1440)%1440/60)).padStart(2,'0')+String(((m%60)+60)%60).padStart(2,'0');
 /* ceiling with recessed lights */
 BG([[0,'#0b0f14'],[1,'#141b23']],0,0,Wb,12);for(let x=0;x<Wb;x+=30)Bp('#1c242e',x,0,1,hq(12));
 for(let x=24;x<Wb;x+=64){B('#dfe9ef',x,9,26,1.6);glow(x+13,11,20,'#cfe6ff',.18);cone(x+13,11,26,50,40,'#cfe6ff',.05)}
 /* back wall: acoustic slats */
 BG([[0,'#1c2733'],[1,'#141c25']],0,12,Wb,96);for(let x=0;x<Wb;x+=5)Bp('#22303d',x,12,1,hq(96));
 /* cable tray, conduits and acoustic panels with their screws */
 B('#2b3643',0,12,Wb,2.2);B('#3d4b5c',0,12,Wb,.6);for(let x=6;x<Wb;x+=11)B('#141c25',x,13,2,1.2);
 for(let x=2.5;x<Wb;x+=25)for(let y=18;y<96;y+=19){B('#3a4a5c',x,y,.8,.8);B('#0d1319',x,y+.8,.8,.4)}
 /* window with blinds: apron from above */
 const WX0=8,WX1=small?Wb*.21:Wb*.2,WY0=18,WY1=100,ww=WX1-WX0,wh=WY1-WY0;
 store.cx.save();store.cx.beginPath();store.cx.rect(hq(WX0),hq(WY0),hq(ww),hq(wh));store.cx.clip();
 BG([[0,C.a],[1,C.b]],WX0,WY0,ww,40);for(let x=WX0;x<WX1;x+=1.5){const m=9+Math.sin(x*.08)*5+Math.sin(x*.21)*2;B(C.m2,x,WY0+40-m,1.6,m)}
 B(C.g,WX0,WY0+40,ww,5);BG([[0,'#55545c'],[1,'#3f3e46']],WX0,WY0+45,ww,9);for(let x=WX0+2;x<WX1;x+=12)B('#f0f0f0',x,WY0+49,6,.8);
 BG([[0,C.ap],[1,dk(C.ap,.2)]],WX0,WY0+54,ww,wh-54);for(let x=WX0;x<WX1;x+=14)B('#f2b84b',x,WY0+70,8,.8);
 const ppx=WX0+ww*.58,ppy=WY0+52;shd(ppx+2,ppy+3,30,4,.3);BG([[0,'#ffffff'],[1,'#cfd4db']],ppx-30,ppy-2.4,60,5);B('#d7dbe2',ppx-6,ppy-18,9,34);B('#c3c9d1',ppx+20,ppy-7,6,14);B('#e0577a',ppx+24,ppy-6,3,12);B('#9aa3ad',ppx-22,ppy-.6,3,1.4);B('#7a828c',ppx-3,ppy-13,3,4);B('#7a828c',ppx-3,ppy+10,3,4);
 const tg=(tt*9)%(ww+50)-25;B('#f2b84b',WX0+tg,WY0+80,6,3.4);for(let d=1;d<=3;d++){B('#b8bcc4',WX0+tg-d*9.5,WY0+80,8.5,3.4);B('#e9e6dc',WX0+tg-d*9.5+1,WY0+78.6,6.5,1.6)}
 if(n>.2)for(let x=WX0+3;x<WX1;x+=9)glow(x,WY0+45,2,'#ffe08a',.6);
 store.cx.globalAlpha=.55;for(let y=WY0;y<WY0+26;y+=3)B('#c9d1da',WX0,y,ww,1.6);store.cx.globalAlpha=1;
 store.cx.globalAlpha=.08;BG([[0,'#ffffff'],[1,'rgba(255,255,255,0)']],WX0,WY0,ww,wh,false);store.cx.globalAlpha=1;store.cx.restore();
 B('#0a0e12',WX0-3,WY0-3,ww+6,3);B('#0a0e12',WX0-3,WY1,ww+6,4);B('#0a0e12',WX0-3,WY0,3,wh);B('#0a0e12',WX1,WY0,3,wh);B('#0a0e12',WX0+ww/2-1,WY0,2,wh);B('#2b3540',WX0-3,WY1+3,ww+6,1);
 /* video wall: six panels */
 const VX0=small?Wb*.24:Wb*.225,VX1=small?Wb*.79:Wb*.775,VY0=16,VY1=88,vw=VX1-VX0,vh=VY1-VY0;B('#05070a',VX0-3,VY0-3,vw+6,vh+6);B('#1f2a35',VX0-3,VY0-3,vw+6,.8);
 glow(VX0+vw/2,VY0+vh/2,vw*.55,'#3a7ab8',.08);
 const cols=small?2:3,pw=(vw-(cols-1)*1.2)/cols,phh=(vh-1.2)/2;const PX=i=>VX0+i*(pw+1.2),PY=j=>VY0+j*(phh+1.2);
 const pan=(i,j,fn)=>{const x=PX(i),y=PY(j);store.cx.save();store.cx.beginPath();store.cx.rect(hq(x),hq(y),hq(x+pw)-hq(x),hq(y+phh)-hq(y));store.cx.clip();fn(x,y,pw,phh);
  store.cx.globalAlpha=.05;store.cx.fillStyle='#fff';for(let k=0;k<phh;k+=2)store.cx.fillRect(hq(x),hq(y+k),hq(pw),1);store.cx.restore()};
 /* 1 route map */
 pan(0,0,(x,y,w,h)=>{BG([[0,'#0d2a44'],[1,'#071a2c']],x,y,w,h);for(let gx=x;gx<x+w;gx+=8)Bp('#123553',gx,y,1,hq(h));for(let gy=y;gy<y+h;gy+=8)Bp('#123553',x,gy,hq(w),1);
  const X=k=>x+w*k,Y=k=>y+h*k,lnd='#1f5a46',lnd2='#267055';B(lnd,X(.04),Y(.18),w*.7,h*.24);B(lnd2,X(.04),Y(.18),w*.7,1);B(lnd,X(.6),Y(.42),w*.06,h*.14);B(lnd,X(.3),Y(.42),w*.14,h*.1);B(lnd,X(.42),Y(.5),w*.08,h*.12);
  B(lnd,X(.48),Y(.6),w*.26,h*.16);B(lnd,X(.53),Y(.76),w*.18,h*.16);B(lnd,X(.57),Y(.9),w*.08,h*.1);
  T('LIVE ROUTES',x+2,y+2,'#7fc6e8');const BO=[X(.58),Y(.68)],D=[[X(.64),Y(.44),'MIA'],[X(.7),Y(.22),'JFK'],[X(.08),Y(.3),'LAX'],[X(.54),Y(.28),'ATL'],[X(.34),Y(.4),'IAH']];
  D.forEach(([dx,dy,c],i)=>{store.cx.strokeStyle='rgba(127,198,232,.45)';store.cx.lineWidth=1;store.cx.setLineDash([2,2]);store.cx.beginPath();store.cx.moveTo(hq(BO[0]),hq(BO[1]));store.cx.quadraticCurveTo(hq((BO[0]+dx)/2),hq(Math.min(BO[1],dy)-10),hq(dx),hq(dy));store.cx.stroke();store.cx.setLineDash([]);
   const q=(tt*.05+i*.2)%1,mx=(BO[0]+dx)/2,my=Math.min(BO[1],dy)-10,ax=(1-q)*(1-q)*BO[0]+2*(1-q)*q*mx+q*q*dx,ay=(1-q)*(1-q)*BO[1]+2*(1-q)*q*my+q*q*dy;B('#f2b84b',ax-1,ay-1,2.4,2.4);glow(ax,ay,4,'#f2b84b',.5);B('#7fc6e8',dx-1,dy-1,2,2);if(w>90)T(c,dx+(i===2?2:-12),dy+(i===3?-7:2),'#a9c9dc')});
  B('#ff5a4b',BO[0]-1.6,BO[1]-1.6,3.2,3.2);glow(BO[0],BO[1],6+Math.sin(tt*3)*2,'#ff5a4b',.5);if(w>90)T('BOG',BO[0]+4,BO[1]-1,'#ffd0c8')});
 /* 2 departures */
 pan(1,0,(x,y,w,h)=>{BG([[0,'#0c1712'],[1,'#08100c']],x,y,w,h);B('#1d3a2a',x,y,w,8);T(w>70?'CARGO DEPARTURES':'DEPARTURES',x+2,y+2,'#f2b84b');
  const rows=[['SA812','MIA',.92,'#5fbf75'],['AF240','JFK',.64,'#5fbf75'],['CC118','LAX',1,'#ff5a4b'],['CB305','ATL',.48,'#5fbf75'],['SA907','IAH',.78,'#f2b84b']];
  rows.forEach(([f,d,k,c],i)=>{const ry=y+10+i*(h-11)/5;if(i%2)B('#0f1f17',x,ry-1,w,(h-11)/5);T(f,x+2,ry,'#cfd8dc');if(w>80)T(d,x+24,ry,'#9fb8c8');const bx=x+(w>80?38:24),bw=w-(w>80?58:30);
   B('#1e2a24',bx,ry,bw,4);const kk=Math.min(1,k+Math.sin(tt*.4+i)*.03);BG([[0,lt(c,.15)],[1,c]],bx,ry,bw*kk,4,false);if(w>95)T(k>=1?'FULL':Math.round(kk*100)+'%',bx+bw+2,ry,c)})});
 /* 3 cold chain */
 if(cols>2)pan(2,0,(x,y,w,h)=>{BG([[0,'#1a1022'],[1,'#100a16']],x,y,w,h);T('COLD CHAIN 2-4C',x+2,y+2,'#7fe0d6');const gy=y+10,gh=h-14;
  B('#2e8a6a',x+2,gy+gh*.25,w-4,.5);B('#2e8a6a',x+2,gy+gh*.75,w-4,.5);store.cx.beginPath();store.cx.moveTo(hq(x+2),hq(gy+gh));
  for(let i=0;i<=w-4;i+=1){const v=Math.sin((i+tt*14)*.12)*gh*.12+Math.sin((i+tt*9)*.31)*gh*.05;store.cx.lineTo(hq(x+2+i),hq(gy+gh*.5+v))}store.cx.lineTo(hq(x+w-2),hq(gy+gh));store.cx.closePath();store.cx.fillStyle='rgba(127,224,214,.15)';store.cx.fill();
  for(let i=0;i<w-4;i+=1){const v=Math.sin((i+tt*14)*.12)*gh*.12+Math.sin((i+tt*9)*.31)*gh*.05;Bp('#7fe0d6',x+2+i,gy+gh*.5+v,1,1)}});
 /* 4 KPIs */
 pan(0,1,(x,y,w,h)=>{BG([[0,'#101820'],[1,'#0b1117']],x,y,w,h);const kp=[['ON TIME','94%','#5fbf75'],['TONS','182','#7fc6e8'],['ALERTS','2','#ff5a4b']];
  kp.forEach(([a,b,c],i)=>{const kx=x+2+i*(w-4)/3,kw=(w-4)/3-2;B('#172330',kx,y+2,kw,h-4);B(c,kx,y+2,kw,1);if(w>60)T(a,kx+2,y+5,'#8fa5b5');ptext(b,hq(kx+2),hq(y+12),c,store.HU>1.3?2:1)})});
 /* 5 bookings queue */
 pan(1,1,(x,y,w,h)=>{BG([[0,'#141420'],[1,'#0d0d16']],x,y,w,h);T('BOOKING QUEUE',x+2,y+2,'#c9a6ff');for(let i=0;i<3;i++){const ry=y+10+i*6.8,st=(Math.floor(tt*.3)+i)%4;B('#1d1d2c',x+2,ry,w-4,5);T('AWB 279-'+(4410+i*7),x+4,ry+.6,'#cfd8dc');B(['#f2b84b','#5fbf75','#7fc6e8','#ff5a4b'][st],x+w-8,ry+1,4,3)}});
 /* 6 local clocks */
 if(cols>2)pan(2,1,(x,y,w,h)=>{BG([[0,'#0f141a'],[1,'#0a0e12']],x,y,w,h);[['BOG',0],['MIA',0],['NYC',0],['LAX',-180]].forEach(([c,o],i)=>{const cx2=x+4+i*(w-6)/4;T(c,cx2,y+4,'#8fa5b5');T(hh2(gm+o),cx2,y+12,'#f2b84b')});
  T('WX BOG 14C',x+4,y+22,'#7fc6e8')});
 /* kanban board */
 const BX0=small?Wb*.81:Wb*.795,BX1=Wb-8,bw2=BX1-BX0;shd(BX0+bw2/2,80,bw2*.6,2,.4);BG([[0,'#f3f1ea'],[1,'#dedad0']],BX0,18,bw2,60);B('#9a9484',BX0,18,bw2,1.4);B('#9a9484',BX0,77,bw2,1.4);
 T('BOOKINGS',BX0+3,21,'#2a241c');const cw=(bw2-4)/3;['REQ','CONF','LOAD'].forEach((c,i)=>{if(bw2>60)T(c,BX0+3+i*cw,30,'#6b6355');Bp('#c9c3b2',BX0+2+(i+1)*cw-1,36,1,hq(38))});
 const nc=['#f7e27a','#f7b7c8','#a8e0b8','#f7e27a','#9fd0f0','#f7b7c8','#a8e0b8','#f7e27a'];for(let i=0;i<8;i++){const c=i%3,r=Math.floor(i/3);const nx=BX0+4+c*cw,ny=38+r*12+(i%2);shd(nx+6,ny+9,6,1,.2);B(nc[i],nx,ny,Math.min(cw-5,13),9);B(dk(nc[i],.15),nx,ny,Math.min(cw-5,13),1.4);B(dk(nc[i],.4),nx+2,ny+4,8,.6);B(dk(nc[i],.4),nx+2,ny+6,6,.6);B('#c62828',nx+5,ny-1,2,2)}
 /* consoles */
 BG([[0,'#0f151c'],[1,'#0a0f14']],0,100,Wb,50);
 for(let k=0;k<12;k++){const x=Wb*k/11;store.cx.strokeStyle='rgba(120,150,180,.09)';store.cx.lineWidth=1;store.cx.beginPath();store.cx.moveTo(hq(x),hq(112));store.cx.lineTo(hq(Wb/2+(x-Wb/2)*1.5),hq(150));store.cx.stroke()}
 for(let y=118;y<150;y+=(y-108)*.5)B('rgba(120,150,180,.09)',0,y,Wb,.4);B('rgba(0,0,0,.45)',0,99,Wb,2);B('#2a3848',0,101,Wb,.5);
 const desk=(x0,x1,ops)=>{shd((x0+x1)/2,126,(x1-x0)*.55,4,.5);
  const m=Math.max(2,Math.min(6,Math.floor((x1-x0)/40))),mw=(x1-x0-8)/m-5;for(let i=0;i<m;i++){const mx=x0+4+i*(mw+5);mon(mx,84,mw,22,scrLines({t:tt+i}),tt)}
  BG([[0,'#4a5664'],[1,'#2b3540']],x0,111,x1-x0,4);B('#6a7888',x0,111,x1-x0,.6);BG([[0,'#222c36'],[1,'#141b22']],x0+2,115,x1-x0-4,30);B('#2c3846',x0+2,115,x1-x0-4,.8);
  for(let i=0;i<m;i++){const mx=x0+4+i*(mw+5);B('#1b2028',mx+mw*.2,111.6,mw*.6,1.6);glow(mx+mw/2,111,mw*.5,'#4a8ab8',.1)}
  ops.forEach(([k,o])=>opr(x0+(x1-x0)*k,126,36,o,tt));
  B('#e9e6dc',x0+(x1-x0)*.78,110.6,5,1.2);B('#8a5a3c',x0+(x1-x0)*.9,108,3,3.4);if(Math.floor(tt*1.5)%3===0)B('rgba(255,255,255,.25)',x0+(x1-x0)*.9+1,104,1,3)};
 desk(Wb*.04,Wb*.43,[[.3,{top:'#3e7fb8',hair:'#2b1d14',skin:'#c58a5c'}]]);
 desk(Wb*.57,Wb*.96,[[.62,{top:'#5a8a5f',hair:'#111',skin:'#8a5a3c'}]].concat(small?[]:[[.22,{top:'#b8566e',hair:'#4a2c1d',skin:'#d9a07a'}]]));
 /* supervisor walking with a tablet */
 if(!small){const sp2=(tt*.06)%1,sx3=Wb*.47+Math.sin(sp2*Math.PI*2)*Wb*.06,fl3=Math.cos(sp2*Math.PI*2)<0;wkr(sx3,126,40,{top:'#e8e8e8',pants:'#2a2d35',hair:'#2b1d17',skin:'#c98d6a',walk:tt*6,flip:fl3});B('#1b1b1b',sx3+(fl3?-9:5),126-26,4,6);B('#7fc6e8',sx3+(fl3?-8.4:5.6),126-25.4,2.8,4.4)}
 /* plant in the corner */
 if(!small){const pX=Wb*.557,pY=111;B('#3a3f48',pX-4,pY-6,8,7);for(let k=0;k<7;k++){const a=k/6*Math.PI;B('#3e8a4a',pX+Math.cos(a)*5-1,pY-8-Math.sin(a)*6,2.4,4)}}
 if(!small)cat(pen(),Wb*.535,128,10,{t:tt,seed:8});
 /* screen glow over the room, darker at night */
 if(n>.3){store.cx.globalAlpha=(n-.3)*.3;B('#050c18',0,0,Wb,100);store.cx.globalAlpha=1}}

export function drawBooth(W,H,tt){store.HU=H/150;const Wb=W/store.HU;
 const C=store.SE,t=C?tt-C.t0:99,win=Wb*.2;let x=null,f=0,flip=false,carry=false,walk=0;
 if(C){if(C.kind==='arrive'){if(t<3){x=-14+(win+14)*(t/3);walk=tt*8}else x=win}
  else if(C.kind==='wait')x=win;
  else if(C.kind==='go'){if(t<.8)x=win;else if(t<4.5){x=win+(Wb+20-win)*((t-.8)/3.7);walk=tt*8}}
  else if(C.kind==='held'){if(t<.8)x=win;else if(t<4){x=win-(win+24)*((t-.8)/3.2);flip=true;carry=true;walk=tt*8}}}
 if(x!==null){const pl=WP[C.pal]||WP.k0;wkr(x,162,64,{top:pl.v,pants:pl.p,hair:pl.h,skin:pl.s,walk,flip,carry:carry?'roses':null});
  if(!carry&&!(C.kind==='go'&&t>=.8)){B('#f3ead3',x+4,120,9,6);B('#c9bd9e',x+4,123,9,.6)}}
 /* glass partition reflection */
 store.cx.save();store.cx.globalAlpha=.06;store.cx.fillStyle='#fff';store.cx.beginPath();store.cx.moveTo(hq(Wb*.55),0);store.cx.lineTo(hq(Wb*.6),0);store.cx.lineTo(hq(Wb*.49),hq(136));store.cx.lineTo(hq(Wb*.44),hq(136));store.cx.fill();store.cx.restore();
 /* frame */
 B('#2b2735',0,0,Wb,3);B('#2b2735',0,0,4,150);B('#2b2735',Wb-4,0,4,150);B('#3a3542',4,3,1.6,134);B('#3a3542',Wb-5.6,3,1.6,134);
 /* counter: wood with grain and edge highlight */
 shd(Wb*.5,137,Wb*.6,3,.5);BG([[0,'#8a6238'],[.15,'#6b4a2f'],[1,'#4e3522']],0,136,Wb,14);B('#a87a48',0,136,Wb,.8);
 for(let k=0;k<Wb;k+=37)B('rgba(40,24,12,.35)',k,140+(k%3),22,.5);B('#3a2718',0,147,Wb,3);
 /* items on the counter */
 BG([[0,'#2b2735'],[1,'#1d1a24']],Wb*.78,128,24,8);T('DOCS',Wb*.78+3,129.6,'#f2b84b');B('#f3ead3',Wb*.78+2,127,20,1.4);
 B('#efe6cf',Wb*.62,139,12,8);B('#d8ccb0',Wb*.62,145,12,1);B('#e0577a',Wb*.62+2,140.4,4,1);B('#9a8f74',Wb*.62+2,142.4,7,.6);
 B('#3a3542',Wb*.9,140,6,4);B('#c62828',Wb*.9+1,139,4,1.6);B('#5a3e27',Wb*.92+4,138,9,6);B('#2b1d14',Wb*.92+5,139,7,1.6);if(Math.floor(tt*1.4)%3)B('rgba(255,255,255,.2)',Wb*.92+7,133,1,4);
 if(C&&C.kind==='arrive'&&t>=3&&t<4.2){const k=(t-3)/1.2,ex=win+12+(Wb*.5-win)*k,ey=118+20*k;B('#f3ead3',ex,ey,14,9);B('#c9bd9e',ex,ey+7,14,1);B('#8a7d63',ex+2,ey+2,8,.8)}
}

export function drawOpsDesk(W,H,tt){const t=store.SE?tt-store.SE.t0:99;
 if(store.SE&&(store.SE.kind==='arrive'||store.SE.kind==='wait')){const k=store.SE.kind==='wait'?1:ease(Math.min(1,t/4));drawB(truckImg(),-30+(W*.2+30)*k,H-14,false)}
 R('#2b2735',0,0,W,4);R('#2b2735',0,0,5,H);R('#2b2735',W-5,0,5,H);
 R('#4a5560',0,H-12,W,12);R('#6a7580',0,H-12,W,2);
 const mon=(x,w)=>{R('#2b2f36',x,H-40,w,28);R('#0f1a14',x+2,H-38,w-4,22);for(let i=0;i<4;i++){const lw=(w-10)*((Math.sin(tt*.7+i*1.7+x)+1.3)/2.3);R(i===3&&Math.floor(tt*2)%2?'#f2b84b':'#5fbf75',x+4,H-35+i*5,lw,1)}R('#2b2f36',x+w/2-2,H-12,4,0);R('#2b2f36',x+w/2-6,H-13,12,2)};
 mon(8,46);mon(W-56,46);
 R('#1b1b1b',W*.62,H-10,10,4);R('#333',W*.62+1,H-12,8,2);R('#e0577a',W*.75,H-11,4,4);R('#cfcfcf',W*.75+1,H-13,1,2)}
store.lastFrame=0;
export function loop(now){requestAnimationFrame(loop);if(store.RENDERER==='phaser'||store.RM||stage.classList.contains('off')||document.hidden)return;if(now-store.lastFrame<(store.NOLUX?40:15))return;store.lastFrame=now;try{drawScene(now/1000)}catch(e){if(!store.drawWarned){store.drawWarned=1;console.warn('scene draw failed:',e)}}}
/* the game's own setting wins; when the player never chose, follow the system's «reduce motion» */
store.RM=store.G.motion===false||(store.G.motion==null&&typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);document.documentElement.classList.toggle('calm',store.RM);
requestAnimationFrame(loop);
export function stageMode(m){stage.className=m;emit('stage:mode',{mode:m});if(m==='off')return;sizeStage();
 store.SKYCYC=m==='home'||m==='title'||m==='chainhub';
 drawScene(store.RM?30:performance.now()/1000)}
