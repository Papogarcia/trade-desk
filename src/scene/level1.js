/* scene/level1.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {ease,skyCol} from './scene.js';
import {B,BG,Bp,LG,T,cone,dk,fbox,glow,hq,mon,opr,pen,shd,wkr} from './hd.js';
import {bird,cat,dog,forklift,palletJack} from '../cinematics/art/actors.js';
/* ===== LEVEL 1: inside the export cargo terminal, from the acceptance counter ===== */

/* detailed flower box for the belt, drawn once per product */
export const BBX={};export function beltBox(prod){if(BBX[prod])return BBX[prod];const c=document.createElement('canvas');c.width=120;c.height=76;const o=store.cx,oh=store.HU;store.cx=c.getContext('2d');store.cx.imageSmoothingEnabled=false;store.HU=2;
 try{fbox(3,12,44,22,prod,5)}finally{store.cx=o;store.HU=oh}return BBX[prod]=c.toDataURL()}
export function drawTerminal(W,H,tt){store.HU=H/150;const Wb=W/store.HU,C=skyCol(),n=C.n,E=store.SE,t=E?tt-E.t0:99,FL=118,cur=store.S&&store.S.cur,cs=cur&&cur.cases?cur.cases[cur.i]:null,small=Wb<520,prod=cs&&cs.p?cs.p.key:'roses';
 /* ceiling and trusses */
 BG([[0,'#1b1d23'],[1,'#2c2f37']],0,0,Wb,16);
 store.cx.strokeStyle='#4a4f5a';store.cx.lineWidth=Math.max(1,store.HU*.8);for(let x=0;x<Wb;x+=26){store.cx.beginPath();store.cx.moveTo(hq(x),hq(3));store.cx.lineTo(hq(x+13),hq(13));store.cx.lineTo(hq(x+26),hq(3));store.cx.stroke()}
 B('#4a4f5a',0,2,Wb,1.4);B('#4a4f5a',0,13,Wb,1.4);B('#5d636f',0,2,Wb,.4);
 /* back wall: insulated panels with gradient */
 BG([[0,'#7b8590'],[.6,'#949ea9'],[1,'#a3acb6']],0,16,Wb,FL-16);
 for(let x=0;x<Wb;x+=20){Bp('#87919c',x,16,1,hq(FL-16));Bp('#aab3bc',x+.7,16,1,hq(FL-16))}
 BG([[0,'#5e6672'],[1,'#4c535e']],0,FL-12,Wb,12);for(let x=0;x<Wb;x+=14){B('#f2b84b',x,FL-12,7,1.6);B('#1b1b1b',x+7,FL-12,7,1.6)}
 /* services on the wall: cable tray, sprinkler pipe with drops, conduit, extinguishers, safety boards */
 BG([[0,'#c0453a'],[1,'#7e2a24']],0,17.2,Wb,1.6);for(let x=22;x<Wb;x+=46){B('#8e2f28',x,17,2,2);B('#c9ced4',x+.6,18.8,.8,2)}
 B('#3a4049',0,34,Wb,.7);for(let x=0;x<Wb;x+=4)B('#2b3038',x,34.7,1,1.2);B('#1b1f25',0,35.9,Wb,.5);
 for(let x=0;x<Wb;x+=20)for(let y=20;y<FL-14;y+=18){B('#6c7580',x+2,y,.7,.7);B('#b9c2cb',x+2,y+.7,.7,.3)}
 for(const k of [.415,.775]){const x=Wb*k;B('#59606c',x+2,36,.7,FL-62);shd(x+2,FL-13,5,1,.4);BG([[0,'#e0483a'],[1,'#8e2a22']],x,FL-28,4.4,13,false);B('#22262c',x+1.2,FL-31,2,3);B('#f4efe2',x+.8,FL-24,2.8,3);B('#d9dde3',x-1.4,FL-38,7.4,7);B('#c62828',x-.6,FL-37.2,5.8,5.4);B('#ffffff',x+1.6,FL-36.4,1.4,3.8)}
 /* lamps */
 for(let x=50;x<Wb;x+=140){B('#9aa0aa',x-1,14,2,4);BG([[0,'#d6dae0'],[1,'#7d828c']],x-8,18,16,3);B('#fffbe8',x-6,21,12,.8);cone(x,21,12,90,FL-21,'#fff6d8',.09);glow(x,21,14,'#fff4cc',.35)}
 /* backlit sign */
 const sg=small?'EXPORT CARGO':'TERMINAL DE CARGA  EXPORTACION',sw=sg.length*4/store.HU+10,sx=Wb*.5-sw/2;B('#0d1b2c',sx-1,20,sw+2,13);BG([[0,'#1f4a75'],[1,'#163a5c']],sx,21,sw,11);T(sg,sx+5,24.5,'#ffffff');glow(Wb*.5,27,sw*.6,'#4a8ad8',.12);
 /* truck docks */
 const dw=small?60:82,dh=FL-38;
 for(let k=0;k<(small?1:2);k++){const x=12+k*(dw+14);B('#2a2e36',x-3,FL-dh-4,dw+6,dh+4);B('#3e434d',x-3,FL-dh-4,dw+6,1);
  B('#1b1b1b',x-4,FL-dh-13,40,8);T('MUELLE '+(k+1),x-2,FL-dh-11.4,'#f2b84b');B(k===0?'#5fbf75':'#ff5a4b',x+dw-4,FL-dh-12,4,4);glow(x+dw-2,FL-dh-10,6,k===0?'#5fbf75':'#ff5a4b',.5);
  B('#1b1b1b',x-4,FL-14,4,12);B('#1b1b1b',x+dw,FL-14,4,12);
  if(k===0){BG([[0,'#0b0d10'],[1,'#1b1f25']],x,FL-dh,dw,dh);const tin=E&&E.kind==='arrive'?ease(Math.min(1,t/3)):1;
   store.cx.save();store.cx.beginPath();store.cx.rect(hq(x),hq(FL-dh),hq(dw),hq(dh));store.cx.clip();store.cx.globalAlpha=tin;const ty=FL-dh+5;
   BG([[0,'#f4f6f8'],[1,'#d3d9e0']],x+4,ty,dw-8,dh-6);B('#aeb6c0',x+dw/2-.6,ty,1.2,dh-6);B('#8e96a0',x+4,ty,dw-8,1);
   BG([[0,'#2f3540'],[1,'#20252c']],x+8,ty+3,dw-16,10);T('REEFER',x+12,ty+5.5,'#7fc6e8');B('#5fbf75',x+dw-16,ty+5,3,2);glow(x+dw-14,ty+6,4,'#5fbf75',.4);
   BG([[0,'#2a3038'],[1,'#151a20']],x+6,ty+14,dw-12,dh-22);
   for(let r=0;r<3;r++)for(let c=0;c<Math.floor((dw-14)/14);c++)fbox(x+8+c*14,FL-10-r*9,12,7,prod,r*5+c);
   B('#c9ccd3',x+4,ty+dh-8,dw-8,2);store.cx.restore()}
  else{for(let y=FL-dh;y<FL;y+=2.4){B('#a2a8b2',x,y,dw,1.4);B('#868c96',x,y+1.4,dw,1)}B('#5d636f',x+dw/2-4,FL-5,8,2)}}
 /* floor: polished concrete with reflections */
 BG([[0,'#6f747d'],[1,'#8a8f98']],0,FL,Wb,150-FL);for(let x=50;x<Wb;x+=140)BG([[0,'rgba(255,250,230,.16)'],[1,'rgba(255,250,230,0)']],x-6,FL,12,30);
 B('#f2b84b',0,FL+6,Wb,.9);B('#f2b84b',0,FL+24,Wb,.9);
 for(let x=12;x<Wb;x+=47){store.cx.globalAlpha=.16;B('#1b1d22',x,FL+9+(x%11),9,1.4);B('#1b1d22',x+2,FL+29,18,.6);store.cx.globalAlpha=1}
 for(let x=0;x<Wb;x+=62)B('rgba(30,34,40,.28)',x,FL,.6,32);B('rgba(255,255,255,.16)',0,FL,Wb,.6);B('rgba(10,12,18,.35)',0,FL-1.2,Wb,1.4);
 /* floor scale with the weight of the current package */
 const SX=small?Wb*.42:Wb*.3;shd(SX,FL+5,32,3,.35);BG([[0,'#5d626c'],[1,'#3f434b']],SX-28,FL+1,56,5);B('#7a808b',SX-28,FL+1,56,.6);for(let k=0;k<6;k++)B('#4b4f58',SX-26+k*9.5,FL+3.5,6,.6);
 B('#2a2d33',SX+31,FL-44,2.6,46);BG([[0,'#2b2f36'],[1,'#121418']],SX+22,FL-58,34,16);B('#260808',SX+24,FL-56,30,10);
 const kg=cs&&cs.gross?Math.round(cs.gross):Math.round(420+Math.sin(tt*.2)*80);T(String(kg),SX+26,FL-53,'#ff3b3b');glow(SX+39,FL-51,16,'#ff2020',.25);T('KG',SX+46,FL-53,'#ff7a6a');
 if(!small){B('#1b1b1b',SX-28,FL-72,38,8);T('BASCULA',SX-26,FL-70.4,'#f2b84b')}
 const st=[[-22,0],[-8,0],[6,0],[-15,-9],[-1,-9],[-8,-18]];st.forEach(([a,b],i)=>fbox(SX+a,FL+b-8,13,8,prod,i));
 /* x-ray tunnel with operator */
 if(!small){const XX=Wb*.43,xw=100;shd(XX+xw/2,FL+1,xw*.6,3,.4);
  B('#4b525c',XX-52,FL-7,xw+104,4);for(let k=0;k<26;k++)B('#2b3038',XX-51+k*8,FL-6.4,1,2.6);B('#3a3f48',XX-52,FL-3,xw+104,3);
  for(let b=0;b<5;b++){const bx=XX-50+((tt*12+b*42)%(xw+96));if(bx<XX+xw*.25-13||bx>XX+xw*.75)fbox(bx,FL-15,13,8,prod,b)}
  BG([[0,'#46566a'],[.5,'#33404f'],[1,'#26303c']],XX,FL-46,xw,40);B('#5d6f84',XX,FL-46,xw,1);BG([[0,'#06080a'],[1,'#141920']],XX+xw*.25,FL-32,xw*.5,26);
  for(let k=0;k<8;k++)B(k%2?'#30373f':'#262b31',XX+xw*.25+k*xw*.0625,FL-32,xw*.06,26);
  B('#f2b84b',XX+5,FL-42,26,7);T('RAYOS X',XX+36,FL-41.6,'#f2b84b');B('#ff3b3b',XX+xw-8,FL-42,3,3);glow(XX+xw-6.5,FL-40.5,5,'#ff3b3b',.4*(1+Math.sin(tt*4))/2);
  const mx=XX+xw+6;mon(mx,FL-58,34,20,(x,y,w,h)=>{BG([[0,'#0b1d33'],[1,'#071322']],x,y,w,h);const off=(tt*12)%w;
   for(let i=0;i<3;i++){const bx=x+((off+i*14)%(w+10))-8;B('#e8902b',bx,y+5,9,7);B('#3e8ad8',bx+2,y+7,3,3);B('#5fbf75',bx+5,y+8,2,3)}B('#ff5a4b',x+w*.5,y,1,h)},tt);
  B('#3a3f48',mx-4,FL-34,40,3);opr(mx+17,FL+4,26,{top:'#c6e83a',hair:'#1b1410',skin:'#8a5a3a'},tt);B('#c6e83a',mx+11,FL-19,12,4)}
 /* single inspection zone */
 if(!small){const IZ=Wb*.625,iw=Wb*.12;for(let x=0;x<iw;x+=8)B('#f2b84b',IZ+x,FL+3,4,.9);B('#f2b84b',IZ,FL+3,.9,18);B('#f2b84b',IZ+iw,FL+3,.9,18);
  B('#1b1b1b',IZ,FL-66,iw,9);T('ZONA INSPECCION',IZ+3,FL-64.4,'#f2b84b');
  BG([[0,'#f4f5f7'],[1,'#dfe2e7']],IZ+3,FL-54,iw*.48,26);for(let r=0;r<4;r++)B('#9aa0ab',IZ+6,FL-49+r*5,iw*.4,.7);B('#3e7fb8',IZ+6,FL-52,10,2);
  T('DIAN',IZ+iw*.56,FL-52,'#1f3a5a');T('ICA',IZ+iw*.56,FL-45,'#2e7d4f');T('POLICIA',IZ+iw*.56,FL-38,'#2f4a2a');
  BG([[0,'#9aa0aa'],[1,'#6f747d']],IZ+4,FL-14,30,3);B('#4b4f58',IZ+6,FL-11,1.5,12);B('#4b4f58',IZ+31,FL-11,1.5,12);fbox(IZ+10,FL-22,16,8,prod,7);B('#e9edf2',IZ+12,FL-26,4,3);
  const dp=(tt*.45)%4,dkk=dp<2?dp/2:2-dp/2,dx=IZ+iw*.5+dkk*iw*.38,df=dp>=2;
  wkr(dx+(df?16:-16),FL+14,36,{top:'#4f6b3e',pants:'#2f3a28',vest:'#c6e83a',txt:1,cap:'#2f4a2a',skin:'#b97d5a',walk:tt*6,flip:df});
  const s2=df?-1:1,moving=dkk>.01&&dkk<.99;shd(dx,FL+14.6,11,1.6,.35);
  dog(pen(),dx,FL+14,17,{t:tt,f:s2,act:moving?'sniff':'sit',dist:moving?dx:undefined,breed:'shepherd',harness:'#2f4266',leash:[dx-s2*16,FL-4],seed:2});
  if(E&&E.kind==='held'&&t<6&&Math.floor(tt*2)%2){B('#7f1d1d',IZ+iw*.08,FL-30,30,11);T('HELD',IZ+iw*.08+6,FL-27,'#ffffff')}}
 /* cold room with strip curtain, mist and the pallet build-up */
 const BU=small?Wb*.64:Wb*.79;B('#1b1b1b',BU-28,FL-84,small?44:78,9);T(small?'FRIO 3C':'CUARTO FRIO 2-4C',BU-26,FL-82.4,'#7fe0d6');
 BG([[0,'#e4e8ec'],[1,'#bfc6ce']],BU-30,FL-74,60,74);B('#9aa3ad',BU-30,FL-74,60,1);
 BG([[0,'#2a4a5e'],[1,'#173040']],BU-24,FL-68,48,68);for(let x=0;x<46;x+=4){const wv=Math.sin(tt*2+x*.4)*.6;store.cx.globalAlpha=.55;B(x%8?'#cfeaf7':'#a9d6ec',BU-23+x+wv,FL-67,3.2,67);store.cx.globalAlpha=1}
 for(let m=0;m<4;m++){const mp=(tt*.25+m*.25)%1;store.cx.globalAlpha=(1-mp)*.25;B('#eaf6ff',BU-20+m*10+mp*6,FL-6-mp*14,8,4);store.cx.globalAlpha=1}
 B('#0e1a26',BU+33,FL-60,16,9);T('3C',BU+36,FL-58,'#7fe0d6');glow(BU+41,FL-55,7,'#7fe0d6',.35);
 let px=BU+50,carry=false,gone=false;if(E&&E.kind==='go'){if(t<1.5)px=BU+50;else if(t<4.5){px=BU+50-52*ease((t-1.5)/3);carry=true}else gone=true}
 if(!gone){const lv=carry?4:1+Math.floor(tt/2.2)%4;shd(px+9,FL+12,14,2,.35);BG([[0,'#a07a4a'],[1,'#7a5a34']],px-4,FL+8,26,3);for(let r=0;r<lv;r++)for(let c=0;c<2;c++)fbox(px-3+c*12,FL+8-(r+1)*7.6,11,7,prod,r*2+c);
  if(lv>=3){store.cx.globalAlpha=.18;BG([[0,'#ffffff'],[.5,'#cfe6f5'],[1,'#ffffff']],px-4,FL+8-lv*7.6-1,26,lv*7.6,false);store.cx.globalAlpha=1}}
 /* forklift */
 const fx=carry?px+34:BU+84+Math.sin(tt*.3)*6;fork(fx,FL+12,true,carry?6:0,tt,carry?null:undefined);
 if(!carry&&!small){const ph=(tt*.8)%4,kk=ph<2?ph/2:2-ph/2;wkr(BU+40+kk*18,FL+14,30,{top:'#f07a2b',vest:'#f2d24b',helmet:'#f2f2f2',walk:kk>.02&&kk<.98?tt*7:0,flip:ph>=2})}
 /* open apron door with the aircraft outside */
 const AD=small?Wb*.87:Wb*.92,aw=Wb-AD-8,ah=FL-34;store.cx.save();store.cx.beginPath();store.cx.rect(hq(AD),hq(FL-ah),hq(aw),hq(ah));store.cx.clip();
 BG([[0,C.a],[1,C.b]],AD,FL-ah,aw,ah-14);B(C.m2,AD,FL-26,aw,6);BG([[0,C.ap],[1,dk(C.ap,.15)]],AD,FL-20,aw,20);
 const pxo=E&&E.kind==='go'&&t>5?AD+4+(t-5)*40:AD+4;BG([[0,'#ffffff'],[1,'#c9ced6']],pxo,FL-34,aw*1.8,13);for(let k=0;k<6;k++)B('#2b3d52',pxo+6+k*5,FL-30,2.4,2.4);B('#e0577a',pxo+4,FL-26,aw*1.8,1.4);
 BG([[0,'#d7dbe2'],[1,'#9aa3ad']],pxo+10,FL-22,12,4);B('#3a3f4a',pxo+12,FL-14,6,3);store.cx.restore();
 B('#2a2e36',AD-4,FL-ah-4,aw+8,4);B('#2a2e36',AD-4,FL-ah,4,ah);
 /* the warehouse cat on a box by the docks and a sparrow that slipped in through the open door */
 if(!small){const cx0=Wb*.215;fbox(cx0-6,FL-7,12,8,'pompons',2);cat(pen(),cx0,FL-7.4,9,{t:tt,seed:3});bird(pen(),AD-9,FL+8,4,{t:tt,seed:5,f:-1});
  shd(Wb*.565,FL+2,9,1.4,.3);palletJack(pen(),Wb*.565,FL+2,13,{t:tt,load:'pallet',seed:4})}
 /* atmosphere */
 if(n>.4){store.cx.globalAlpha=.12;B('#000020',0,0,Wb,FL);store.cx.globalAlpha=1}}
export function fork(x,gy,flip,lift,tt,load){shd(x,gy,20,2.4,.4);forklift(pen(),x,gy,34,{t:tt,f:flip?-1:1,lift:lift?.32:.06,load:load===undefined?(lift?'pallet':null):load,dist:x,driver:{seed:5},beacon:true})}
