/* scene/mobile.js — composiciones propias para el celular en vertical (store.MOB): no son el escenario del computador
   recortado. Menos cosas, más grandes y con aire entre ellas, con los personajes y máquinas de la biblioteca común.
   Lobby: en una pantalla de ~242 unidades de alto, el panel tapa de 38 % a 68 %: lo importante va de ahí hacia abajo. */
import {store} from '../core/store.js';
import {stage} from '../core/util.js';
import {B,BG,LG,cone,dk,fbox,glow,hq,lt,opr,pen,shd,wkr} from './hd.js';
import {cloud,ease,hdPlane,lerp,mountains,ptext,setSky,skyCol,skyCycle,weather} from './scene.js';
import {HUB,hubWx} from './chainHub.js';
import {bird,cat,cow,crane,dog,drive,farmTractor,forklift,highLoader,shuttle,truck,tug,worker} from '../cinematics/art/actors.js';
const S=Math.sin,fr=v=>v-Math.floor(v),PI2=Math.PI*2;
/* big pixel text: each dot is s canvas units */
const big=(str,x,y,col,s=1)=>ptext(str,hq(x),hq(y),col,Math.max(1,Math.round(s*store.HU)));
const bigW=(str,s=1)=>str.length*4*Math.max(1,Math.round(s*store.HU))/store.HU;
const disc=(col,x,y,r)=>{const c=store.cx;c.fillStyle=col;c.beginPath();c.arc(hq(x),hq(y),Math.max(1,hq(r)),0,PI2);c.fill()};
const poly=(col,pts)=>{const c=store.cx;c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(hq(x),hq(y)):c.moveTo(hq(x),hq(y)));c.closePath();c.fill()};

/* ---------- the outdoor setting shared by both lobbies ---------- */
function begin(){if(store.CINE_SKY!=null)setSky(store.CINE_SKY);else if(store.SKYCYC)setSky(skyCycle(store.lastT||0));const W=store.SW/store.RS,H=store.SH/store.RS,C=skyCol();store.OH=H;return {W,H,C,n:C.n,HZ:Math.round(H*.56)}}
function skyAndHills({W,H,C,n,HZ},tt){
 BG([[0,C.a],[.7,C.b],[1,lt(C.b,.25)]],0,0,W,HZ+1);
 if(n>.3){store.cx.globalAlpha=(n-.3)*1.4;for(let i=0;i<34;i++){if((tt*2+i)%7>.4)B('#ffffff',(i*47.5)%W,(i*71.3)%(HZ*.7),.6,.6)}store.cx.globalAlpha=1}
 if(store.skyT>=0&&store.skyT<.5){const k=store.skyT/.5,x=W*.76,y=HZ-30-k*(HZ*.62);glow(x,y,28,'#ffe2a8',.35);disc('#fffbea',x,y,5.5)}
 if(n>.4){glow(W*.74,H*.17,18,'#cfd8ff',.2);disc('#eef0f8',W*.74,H*.17,4.4);disc('rgba(170,178,205,.55)',W*.74-1.4,H*.17-1,1.1)}
 [[0,.1,40,2.2],[1,.21,28,1.4],[2,.31,48,3]].forEach(([i,fy,w,sp])=>cloud(((tt*sp+i*W*.45)%(W+90))-50,H*fy,w,.9-n*.55,n));
 /* one aircraft climbing away, now and then */
 const pt=fr(tt/45)*2.2;if(pt<1)hdPlane(W+4-pt*(W+90),H*.3-pt*H*.14,.2,'#2f6da8',false,false,.13,0);
 const M=mountains(W);for(let x=0;x<W;x+=1){const a=M.a[x]*.95;B(C.m1,x,HZ-a-6,1.05,a+6);B(lt(C.m1,.13),x,HZ-a-6,1.05,.7);const f=a*(.45+.18*S(x*.09)+.1*S(x*.31));B(lerp(C.m1,'#33503f',.32-n*.2),x,HZ-f,1.05,f)}
 store.cx.globalAlpha=.34-n*.22;BG([[0,'rgba(255,255,255,0)'],[1,lt(C.b,.4)]],0,HZ-30,W,30);store.cx.globalAlpha=1}
function wetAndRain(W,H,tt,n,C,HZ){weather(W,H,tt,n,C,HZ,HZ+4);if(n>0){store.cx.save();store.cx.globalAlpha=.1*n;B('#141a3a',0,0,W,H);store.cx.restore()}}

/* ---------- airport lobby: one big freighter being loaded ---------- */
export function drawOutdoorMob(tt){const G=begin(),{W,H,C,n,HZ}=G,p=pen();skyAndHills(G,tt);
 /* terminal and control tower behind the runway */
 const tx=W*.8;shd(tx+2.5,HZ,10,1.2,.25);BG([[0,'#eef0f3'],[1,'#a9aeb8']],tx,HZ-44,5,44,false);for(const y of [14,28])B('#c3c8d0',tx-1,HZ-y,7,1.2);BG([[0,n>.4?'#f2d27a':'#bfe6f7'],[1,n>.4?'#c9a227':'#5f9fc4']],tx-5,HZ-52,15,7);for(let k=1;k<6;k++)B('rgba(30,40,55,.5)',tx-5+k*2.5,HZ-52,.6,7);B('#8a8e99',tx-6,HZ-54,17,2);B('#dfe2e7',tx-4,HZ-45,13,1.4);B('#6b6f78',tx+2,HZ-62,.9,8);if(Math.floor(tt*1.5)%2)glow(tx+2.5,HZ-62,5,'#ff3b3b',.8);
 const tw=W*.6;BG([[0,lt(C.bl,.2)],[1,dk(C.bl,.12)]],3,HZ-17,tw,17);BG([[0,n>.4?'#c9a24a':'#8fc0de'],[1,n>.4?'#8a6a30':'#4f7f9f']],5,HZ-13,tw-4,9);for(let x=5;x<tw;x+=4.5)B(lt(C.bl,.25),x,HZ-13,.6,9);B(dk(C.bl,.2),5,HZ-9,tw-4,.6);
 for(let k=0;k<3;k++){const x=3+k*tw/3;poly(lt(C.bl,.3),[[x,HZ-17],[x+tw/6,HZ-23],[x+tw/3,HZ-17]]);B(dk(C.bl,.25),x+tw/3-.8,HZ-18,1,3)}
 big('CARGA',8,HZ-12,'#ffffff');
 /* runway strip, grass and apron */
 B(C.g,0,HZ,W,5);BG([[0,'#55545c'],[1,'#45444c']],0,HZ+5,W,12);for(let x=3;x<W;x+=18)B('#e8e8e8',x,HZ+10.4,9,1.2);if(n>.15)for(let x=2;x<W;x+=11){glow(x,HZ+5.6,2.4,'#ffd060',.6*n);glow(x,HZ+16,2.4,'#ffd060',.6*n)}
 B(dk(C.g,.1),0,HZ+17,W,5);for(let x=1;x<W;x+=3.1)B(dk(C.g,.16),x,HZ+18+(x*7)%3,1.2,.7);BG([[0,dk(C.ap,.08)],[1,lt(C.ap,.1)]],0,HZ+22,W,H-HZ-22);
 for(let y=HZ+28;y<H;y+=(y-HZ)*.28)B('rgba(0,0,0,.09)',0,y,W,.45);for(let k=-3;k<=3;k++){store.cx.strokeStyle='rgba(0,0,0,.08)';store.cx.lineWidth=Math.max(1,hq(.4));store.cx.beginPath();store.cx.moveTo(hq(W/2+k*24),hq(HZ+22));store.cx.lineTo(hq(W/2+k*52),hq(H));store.cx.stroke()}
 /* the freighter: whole, three quarters of the width at least */
 const s=Math.min(.82,(W-14)/152),px=(W-153*s)/2,pg=H-39;
 for(let k=0;k<22;k++)B('#f2c84b',px+k*s*7,pg+3,s*4,.8);
 shd(px+80*s,pg+1,70*s,4,.34);hdPlane(px,pg,s,'#e0577a',true,true,0,0);
 if(Math.floor(tt*1.3)%2===0&&(tt*1.3)%1<.3)glow(px+70*s,pg-26*s,n>.3?9:5,'#ff3b3b',.8);
 /* main-deck loader at the side door: it goes up with a pallet and comes down empty */
 const k=fr(tt/9),up=k<.3?ease(k/.3):k<.55?1:k<.85?1-ease((k-.55)/.3):0,lg=pg+12,lx=px+110*s;
 highLoader(p,lx,lg,30,{t:tt,up:up*.45,load:k<.45?'net':null,seed:4});
 if(n>.3){cone(lx,pg-22,3,30,34,'#fff6c8',.12);for(const x of [px+40*s,px+120*s])glow(x,pg+6,16,'#ffe9a8',.16*n)}
 /* ground crew: a tug with its carts behind, a forklift and two people in front */
 const fy=H-3,d=drive(tt,{a:W*.14,b:Math.max(W*.3,lx-30),speed:10});
 forklift(p,d.x,fy,27,{t:tt,f:1,lift:d.lift*.6,load:d.loaded?'pallet':null,dist:d.dist,brake:d.brake,driver:{seed:5}});
 wkr(W*.87,fy-9,19,{top:'#f07a2b',vest:'#c6e83a',helmet:'#f4f4f4',skin:'#8a5a3a',flip:true,arms:fr(tt/7)<.4?'up':null,seed:2});
 const sh=shuttle(tt,{a:W*.64,b:W*.94,speed:7});worker(p,sh.x,H-2,21,{...sh,t:tt,seed:7,vest:'#f2a12c',helmet:'#f2c22c'});
 if(n<.5)for(let i=0;i<3;i++)bird(p,W*.2+i*9,HZ+34+i%2*4,3.4,{t:tt,seed:i*4,f:i%2?1:-1});
 wetAndRain(W,H,tt,n,C,HZ)}

/* ---------- chain lobby: one vertical reading — farm at the back, plant and truck, then quay, crane and ship ---------- */
export function drawHubMob(tt){const G=begin(),{W,H,C,n,HZ}=G,p=pen(),{cont,nt,CC,tree,setNight}=HUB;setNight(n);skyAndHills(G,tt);
 /* plane 1: the farm */
 BG([[0,nt('#8aae60',.75)],[1,nt('#5d8a48',.75)]],0,HZ,W,H-HZ);
 for(let x=2;x<W;x+=8)tree(x,HZ+3,13+S(x*1.7)*4,x%13>6?1:0,.3);
 for(let r=0;r<6;r++){const y=HZ+6+r*4.6;B(nt(r%2?'#6b5238':'#7a5e40',.72),0,y,W*.56,2);for(let x=r%2;x<W*.56;x+=3.4+r*.5){disc(nt('#3f7a3c',.7),x,y,1+r*.28);B(nt('#6aa85a',.7),x-.8,y-1.3-r*.2,1.2,.8)}}
 cow(p,W*.42,HZ+17,14,{t:tt,act:'graze',f:-1});cow(p,W*.86,HZ+15,14,{t:tt+3,act:'graze',f:1,kind:'horse'});
 const tr=fr(tt/30);farmTractor(p,W*(.08+.34*(tr<.5?tr*2:2-tr*2)),HZ+28,21,{t:tt,f:tr<.5?1:-1,dist:tr*80});
 /* plane 2: the pavement, the processing plant and a truck at its dock */
 const Y=HZ+36;BG([[0,nt('#aeada7',.65)],[1,nt('#8e8c86',.65)]],0,Y,W,H-Y);B(nt('#e2c34b',.5),0,Y+.4,W,.6);
 const bw=W*.5,bt=Y-2,by=Y+32,wall=nt('#e3ded3',.6);shd(bw*.5,by,bw*.62,2.4,.35);
 for(let i=0;i<2;i++){const x=2+i*9;BG([[0,nt('#9aa3ab',.6)],[.35,nt('#e9ecef',.6)],[1,nt('#8a929a',.6)]],x,bt-15,8,15+4,false);poly(nt('#d9dde2',.6),[[x-.3,bt-15],[x+4,bt-20],[x+8.3,bt-15]]);for(let y=bt-12;y<bt;y+=3)B(nt('#8a929a',.6),x,y,8,.4)}
 BG([[0,lt(wall,.05)],[1,dk(wall,.14)]],0,bt,bw,by-bt);for(let x=0;x<bw;x+=3)B(dk(wall,.07),x,bt,.4,by-bt);
 for(let x=0;x<bw-1;x+=bw/4){poly(nt('#9aa5ad',.6),[[x,bt],[x,bt-4.6],[x+bw/4,bt]]);B(n>.35?'#ffe3a0':nt('#bcd6e6',.7),x+.4,bt-3.6,1,3.4)}
 B(nt('#355070',.4),2,bt+2,bw-4,6);const lab='PLANTA';big(lab,(bw-bigW(lab))/2,bt+2.8,'#ffffff');
 for(let k=0;k<2;k++){const dx=3+k*(bw/2-1),dw=bw/2-6;B(nt('#3a4252',.4),dx,bt+10,dw,by-bt-10);if(k){for(let y=bt+10.4;y<by;y+=1.1)B(nt('#8a939b',.6),dx,y,dw,.4)}else{B(n>.35?'#ffe3a0':nt('#4a5466',.4),dx+.6,bt+10.6,dw-1.2,by-bt-10.6);fbox(dx+2,by-6,7,6,'roses',1);fbox(dx+10,by-6,7,6,'pompons',3)}
  if(n>.35){glow(dx+dw/2,bt+9,4,'#fff3c4',.55);cone(dx+dw/2,bt+9,1,12,by-bt-8,'#ffe9b0',.14*n)}}
 /* steam */
 for(let k=0;k<5;k++){const v=fr(tt/8+k/5);store.cx.save();store.cx.globalAlpha=.45*(1-v)*(1-n*.4);disc(n>.4?'#b8bac6':'#ffffff',bw*.82+v*9,bt-6-v*14,1.4+v*3.6);store.cx.restore()}
 /* plane 3: the port on the right — sea, a ship with a few big containers, the quay and its crane */
 const sx=W*.54,wy=Y+22,qy=Y+50;BG([[0,nt('#7fb0c9',.8)],[1,nt('#35708e',.8)]],sx,Y+1,W-sx,qy-Y);
 for(let i=0;i<14;i++){const x=sx+2+(i*29%97)/97*(W-sx-5),y=Y+3+(i*53%31);if(fr(tt*.3+i*.37)<.5)B(nt('#e6f2f8',.4),x+S(tt+i),y,2.6,.5)}
 const dy=wy+6+S(tt*1.3)*.3,cw=(W-sx-8)/2;for(let c=0;c<2;c++)for(let r=0;r<2-(c&&1)*0;r++)cont(sx+5+c*(cw+.6),dy-r*10,cw,9.6,CC[(c*3+r*5+1)%CC.length],(c+r)%2===0);
 poly(nt('#25344d',.65),[[sx+1,dy],[W+2,dy],[W+2,qy-3],[sx+9,qy-3]]);B(nt('#e9ecef',.6),sx+1,dy,W-sx,.8);B(nt('#a8352e',.6),sx+8,qy-6,W-sx,3);
 B(nt('#b9b6ae',.6),sx-2,qy-1,W-sx+4,4);B(nt('#e2c34b',.5),sx-2,qy-1,W-sx+4,.6);for(let x=sx+2;x<W;x+=9)B(nt('#1b1c21'),x,qy+.6,1.6,2);
 const k=fr(tt/14);crane(p,W*.78,qy+3,60,{t:tt,trolley:.15+.7*(k<.5?ease(k*2):ease(2-k*2)),drop:fr(tt/7)<.5?.55:.2,cargo:'#c8453a'});
 /* plane 4: the road at the front */
 const ry=H-8;BG([[0,nt('#6f6c67',.6)],[1,nt('#55524e',.6)]],0,ry-8,W,12);for(let x=-((tt*7)%14);x<W;x+=14)B('#e8d58a',x,ry-2.4,6,.7);
 const tk=fr(tt/20),tx=tk<.3?-40+(tk/.3)*(W*.34+40):tk<.55?W*.34:W*.34+ease((tk-.55)/.45)*(W+60-W*.34);
 truck(p,tx,ry,28,{t:tt,f:1,kind:'reefer',dist:tx,color:'#2f6da8',lights:n>.3,smoke:tk>=.55});
 const d=drive(tt,{a:W*.1,b:W*.4,speed:8});forklift(p,d.x,by+4,24,{t:tt,f:1,lift:d.lift*.5,load:d.loaded?'pallet':null,dist:d.dist,driver:{seed:9}});
 wkr(W*.48,by+2,19,{top:'#2a4a7a',cap:'#1d2c4a',skin:'#d9a47e',flip:true,act:'check',seed:4});
 B(nt('#3f6636',.7),0,ry+4,W,H-ry-4);for(let x=0;x<W;x+=2)B(nt('#4f7d42',.75),x,ry+3+(x*7)%3*.5,.8,3);
 dog(p,W*.84,H-1,11,{t:tt,act:'sit',f:-1,breed:'lab',seed:2});
 wetAndRain(W,H,tt,n,C,HZ)}

/* ---------- level 1 on a phone: one dock with its truck, the scale with the current cargo, the door to the apron ---------- */
export function drawTerminalMob(W,H,tt){store.HU=H/150;const Wb=W/store.HU,C=skyCol(),n=C.n,E=store.SE,t=E?tt-E.t0:99,FL=118,p=pen(),cur=store.S&&store.S.cur,cs=cur&&cur.cases?cur.cases[cur.i]:null,prod=cs&&cs.p?cs.p.key:'roses';
 BG([[0,'#1b1d23'],[1,'#2c2f37']],0,0,Wb,14);for(let x=0;x<Wb;x+=30){poly('#4a4f5a',[[x,3],[x+1.6,3],[x+16,12],[x+14,12]]);poly('#4a4f5a',[[x+30,3],[x+28.4,3],[x+14,12],[x+16,12]])}B('#5d636f',0,2,Wb,1.6);B('#4a4f5a',0,12,Wb,1.8);
 BG([[0,'#77818c'],[1,'#a3acb6']],0,14,Wb,FL-14);for(let x=0;x<Wb;x+=30){B('#848e99',x,14,.7,FL-14);B('#b3bcc5',x+.7,14,.7,FL-14);B('#6c7580',x+3,20,1,1);B('#6c7580',x+3,FL-18,1,1)}
 BG([[0,'#5e6672'],[1,'#474e59']],0,FL-10,Wb,10);for(let x=0;x<Wb;x+=16){B('#f2b84b',x,FL-10,8,2);B('#1b1b1b',x+8,FL-10,8,2)}
 /* the dock and the reefer backed into it */
 const dx=10,dw=Wb*.3,top=30;B('#2a2e36',dx-4,top-4,dw+8,FL-top+4);B('#4a505a',dx-4,top-4,dw+8,1.2);BG([[0,'#0b0d10'],[1,'#1b1f25']],dx,top,dw,FL-top);
 const tin=E&&E.kind==='arrive'?ease(Math.min(1,t/3)):1;store.cx.save();store.cx.beginPath();store.cx.rect(hq(dx),hq(top),hq(dw),hq(FL-top));store.cx.clip();store.cx.globalAlpha=tin;const ty=top+5+(1-tin)*8;
 BG([[0,'#f4f6f8'],[1,'#c9d1d9']],dx+4,ty,dw-8,FL-ty-6);B('#2b3038',dx+9,ty+10,dw-18,FL-ty-22);BG([[0,'#dff2ff'],[1,'#7fb8d8']],dx+9,ty+10,dw-18,3);
 for(let r=0;r<3;r++)for(let c=0;c<Math.floor((dw-20)/17);c++)fbox(dx+11+c*17,FL-20-r*12,15,9,prod,r*5+c);
 B('#8e96a0',dx+6,ty+10,3,FL-ty-22);B('#8e96a0',dx+dw-9,ty+10,3,FL-ty-22);B('#c62828',dx+8,FL-9,5,2.4);B('#c62828',dx+dw-13,FL-9,5,2.4);big('REEFER',dx+(dw-bigW('REEFER'))/2,ty+3,'#2f5d8a');store.cx.restore();
 B('#1b1b1b',dx-4,FL-14,4,14);B('#1b1b1b',dx+dw,FL-14,4,14);for(let y=top;y<FL-16;y+=6){B('#f2b84b',dx-3,y,2,3);B('#f2b84b',dx+dw+1,y,2,3)}
 B('#1b1b1b',dx,top-15,dw,9);big('MUELLE 1',dx+(dw-bigW('MUELLE 1'))/2,top-13,'#f2b84b');disc('#5fbf75',dx+dw+8,top,2.4);glow(dx+dw+8,top,8,'#5fbf75',.5);
 /* the apron door with the freighter outside */
 const ax=Wb*.7,aw=Wb-ax-8,ah=FL-28;store.cx.save();store.cx.beginPath();store.cx.rect(hq(ax),hq(28),hq(aw),hq(ah));store.cx.clip();
 BG([[0,C.a],[1,C.b]],ax,28,aw,ah);for(let x=ax;x<Wb;x+=3){const m=10+S(x*.07)*4;B(C.m2,x,FL-34-m,3.2,m)}BG([[0,C.ap],[1,dk(C.ap,.2)]],ax,FL-34,aw,34);for(let x=ax;x<Wb;x+=14)B('#f2b84b',x,FL-10,8,.9);
 const gone=E&&E.kind==='go'&&t>5?(t-5)*50:0;hdPlane(ax+4+gone,FL-16,.72,'#e0577a',true,true,0,0);
 if(n>.3){glow(ax+aw/2,FL-30,30,'#ffe9a8',.14)}store.cx.restore();
 for(let y=28;y<44;y+=2.6){B('#a2a8b2',ax,y,aw,1.5);B('#767c86',ax,y+1.5,aw,1.1)}
 B('#2a2e36',ax-4,24,aw+8,4);B('#2a2e36',ax-4,28,4,ah);B('#2a2e36',ax+aw,28,4,ah);for(let y=30;y<FL;y+=8){B('#f2b84b',ax-3,y,2,4);B('#f2b84b',ax+aw+1,y,2,4)}
 /* lamps */
 for(const x of [Wb*.4,Wb*.62]){B('#9aa0aa',x-1,13,2,7);BG([[0,'#d6dae0'],[1,'#7d828c']],x-9,20,18,4);B('#fffbe8',x-7,24,14,1);cone(x,24,14,70,FL-24,'#fff6d8',.11);glow(x,24,18,'#fff4cc',.35)}
 /* floor */
 BG([[0,'#6f747d'],[1,'#8f949d']],0,FL,Wb,150-FL);B('rgba(255,255,255,.18)',0,FL,Wb,.7);B('#f2b84b',0,FL+7,Wb,1.1);for(let x=20;x<Wb;x+=55)B('rgba(30,34,40,.25)',x,FL,.8,32);
 /* the scale with the current cargo and its weight */
 const sx=Wb*.485;shd(sx,FL+5,30,3.4,.4);BG([[0,'#5d626c'],[1,'#33373f']],sx-28,FL,56,6);B('#8a919c',sx-28,FL,56,.8);
 B('#2a2d33',sx+30,FL-44,3,46);BG([[0,'#2b2f36'],[1,'#121418']],sx+13,FL-66,40,22);B('#260808',sx+15,FL-64,36,13);const kg=String(cs&&cs.gross?Math.round(cs.gross):Math.round(420+S(tt*.2)*80));big(kg,sx+17,FL-62.4,'#ff3b3b',1.5);glow(sx+33,FL-58,18,'#ff2020',.25);big('KG',sx+28,FL-49,'#ff9a8a');
 let px=sx-13,carry=false,gonep=false;if(E&&E.kind==='go'){if(t>=1.5&&t<4.5){px=sx-13+(ax+aw*.5-sx+13)*ease((t-1.5)/3);carry=true}else if(t>=4.5)gonep=true}
 const stack=(x,y)=>{BG([[0,'#a07a4a'],[1,'#7a5a34']],x-13,y-3,30,3.4);for(let r=0;r<2;r++)for(let c=0;c<2;c++)fbox(x-11+c*13,y-3-(r+1)*10,12,9,prod,r*2+c)};
 if(!gonep&&!carry)stack(sx-3,FL+1);
 /* the forklift takes it out when the shipment goes */
 if(carry)forklift(p,px,FL+12,44,{t:tt,f:1,lift:.3,load:'pallet',dist:px,driver:{seed:5}});
 else forklift(p,Wb*.645,FL+12,40,{t:tt,f:-1,lift:.06,load:null,driver:{seed:5},beacon:true});
 if(!carry){const sh=shuttle(tt,{a:Wb*.36,b:Wb*.41,speed:5,carry:false,restAct:'check'});worker(p,sh.x,FL+16,42,{...sh,t:tt,seed:6,vest:'#f2d24b',helmet:'#f2f2f2',top:'#f07a2b'})}
 if(E&&E.kind==='held'&&t<6&&Math.floor(tt*2)%2){B('#7f1d1d',sx-22,FL-44,44,15);big('HELD',sx-bigW('HELD',1.5)/2,FL-40,'#ffffff',1.5)}
 if(n>.4){store.cx.globalAlpha=.12;B('#000020',0,0,Wb,FL);store.cx.globalAlpha=1}}

/* ---------- level 2 on a phone: the window, one big screen and one operator ---------- */
export function drawControlMob(W,H,tt){store.HU=H/150;const Wb=W/store.HU,C=skyCol(),n=C.n,p=pen();
 BG([[0,'#0b0f14'],[1,'#141b23']],0,0,Wb,12);for(let x=20;x<Wb;x+=90){B('#dfe9ef',x,9,34,1.8);glow(x+17,11,26,'#cfe6ff',.2);cone(x+17,11,34,66,50,'#cfe6ff',.06)}
 BG([[0,'#1c2733'],[1,'#141c25']],0,12,Wb,96);for(let x=0;x<Wb;x+=7)B('#22303d',x,12,.8,96);
 /* window */
 const x0=10,ww=Wb*.33,y0=20,wh=80;store.cx.save();store.cx.beginPath();store.cx.rect(hq(x0),hq(y0),hq(ww),hq(wh));store.cx.clip();
 BG([[0,C.a],[1,C.b]],x0,y0,ww,42);for(let x=x0;x<x0+ww;x+=2){const m=10+S(x*.08)*5;B(C.m2,x,y0+42-m,2.2,m)}B(C.g,x0,y0+42,ww,5);BG([[0,C.ap],[1,dk(C.ap,.2)]],x0,y0+47,ww,wh-47);
 shd(x0+ww*.5,y0+64,ww*.42,3,.35);hdPlane(x0+ww*.04,y0+64,ww*.92/152,'#e0577a',true,true,0,0);
 const tg=fr(tt/14)*(ww+80)-50;tug(p,x0+tg,y0+76,9,{t:tt,f:1,carts:2,dist:tg});
 if(n>.2)for(let x=x0+4;x<x0+ww;x+=12)glow(x,y0+48,2.4,'#ffe08a',.7);store.cx.restore();
 for(const [a,b,w,h] of [[x0-3,y0-3,ww+6,3],[x0-3,y0+wh,ww+6,4],[x0-3,y0,3,wh],[x0+ww,y0,3,wh],[x0+ww/2-1,y0,2,wh]])B('#0a0e12',a,b,w,h);
 /* one big screen: the live routes */
 const vx=x0+ww+16,vw=Wb-vx-12,vy=18,vh=70;B('#05070a',vx-3,vy-3,vw+6,vh+6);B('#1f2a35',vx-3,vy-3,vw+6,1);glow(vx+vw/2,vy+vh/2,vw*.6,'#3a7ab8',.09);
 BG([[0,'#0d2a44'],[1,'#071a2c']],vx,vy,vw,vh);for(let x=vx;x<vx+vw;x+=12)B('#123553',x,vy,.6,vh);for(let y=vy;y<vy+vh;y+=12)B('#123553',vx,y,vw,.6);
 const X=k=>vx+vw*k,Y=k=>vy+vh*k;poly('#1f5a46',[[X(.04),Y(.24)],[X(.44),Y(.2)],[X(.62),Y(.34)],[X(.5),Y(.46)],[X(.36),Y(.44)],[X(.4),Y(.6)],[X(.28),Y(.5)],[X(.08),Y(.42)]]);poly('#267055',[[X(.46),Y(.6)],[X(.68),Y(.58)],[X(.78),Y(.7)],[X(.66),Y(.96)],[X(.6),Y(.98)],[X(.54),Y(.76)]]);
 const BO=[X(.6),Y(.68)];[[X(.53),Y(.4),'MIA'],[X(.64),Y(.2),'JFK'],[X(.12),Y(.34),'LAX']].forEach(([dx,dy,c],i)=>{const mx=(BO[0]+dx)/2,my=Math.min(BO[1],dy)-12;store.cx.strokeStyle='rgba(127,198,232,.6)';store.cx.lineWidth=Math.max(1,hq(.7));store.cx.setLineDash([4,3]);store.cx.beginPath();store.cx.moveTo(hq(BO[0]),hq(BO[1]));store.cx.quadraticCurveTo(hq(mx),hq(my),hq(dx),hq(dy));store.cx.stroke();store.cx.setLineDash([]);
  const q=fr(tt*.09+i*.33),ax=(1-q)*(1-q)*BO[0]+2*(1-q)*q*mx+q*q*dx,ay=(1-q)*(1-q)*BO[1]+2*(1-q)*q*my+q*q*dy;disc('#f2b84b',ax,ay,1.8);glow(ax,ay,6,'#f2b84b',.5);disc('#7fc6e8',dx,dy,1.6);big(c,dx+3,dy-2,'#d5ecf8')});
 disc('#ff5a4b',BO[0],BO[1],2.4);glow(BO[0],BO[1],8+S(tt*3)*2,'#ff5a4b',.5);big('BOG',BO[0]+5,BO[1]-2,'#ffd0c8');big('LIVE ROUTES',vx+4,vy+4,'#7fc6e8');
 /* floor, one desk and one operator */
 BG([[0,'#0f151c'],[1,'#0a0f14']],0,104,Wb,46);for(let y=116;y<150;y+=(y-106)*.5)B('rgba(120,150,180,.1)',0,y,Wb,.6);
 const a=vx+4,b=vx+vw-4;shd((a+b)/2,130,(b-a)*.58,4,.5);const mw=(b-a-18)/3;for(let i=0;i<3;i++){const x=a+4+i*(mw+5),y=92;B('#1a1d22',x+mw/2-1.6,y+18,3.2,5);B('#0d0f12',x-1.4,y-1.4,mw+2.8,20);BG([[0,'#0f1d2a'],[1,'#0a131c']],x,y,mw,17);for(let l=0;l<4;l++)B(l%3?'#5fbf75':'#7fc6e8',x+2,y+2.4+l*3.6,(mw-5)*(.35+((l*37+Math.floor(tt*.7+l+i*3))%6)/10),1.2);glow(x+mw/2,y+19,mw*.7,'#4a8ab8',.14)}
 BG([[0,'#4a5664'],[1,'#2b3540']],a,114,b-a,5);B('#6a7888',a,114,b-a,.8);BG([[0,'#222c36'],[1,'#141b22']],a+3,119,b-a-6,26);
 opr(a+(b-a)*.5,142,44,{top:'#3e7fb8',hair:'#2b1d14',skin:'#c58a5c'},tt);
 const sh=shuttle(tt,{a:x0+16,b:x0+ww-8,speed:7,carry:false,restAct:'check'});worker(p,sh.x,142,46,{...sh,t:tt,seed:11,top:'#e8e8e8',pants:'#2a2d35',outfit:'office'});
 cat(p,Wb-14,142,11,{t:tt,seed:8,f:-1});
 if(n>.3){store.cx.globalAlpha=(n-.3)*.3;B('#050c18',0,0,Wb,100);store.cx.globalAlpha=1}}
