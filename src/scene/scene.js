/* scene/scene.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {emit} from '../core/events.js';
import {setRain} from '../audio/sfx.js';
import {$,stage} from '../core/util.js';
import {A} from '../audio/audio.js';
import {EXPORTERS} from '../data/trade.js';
import {B,BG,LG,cone,dk,fbox,glow,hq,lt,pen,shd,wkr} from './hd.js';
import {drawTerminal} from './level1.js';
import {drawBooth,drawControlRoom,drawOpsDesk} from './level2.js';
import {drawChainHub,hubWx} from './chainHub.js';
import {drawOutdoorMob,drawTerminalMob,drawControlMob,drawHubMob} from './mobile.js';
import {tug,bird} from '../cinematics/art/actors.js';
import {relight,relightOn,lampsStart} from '../cinematics/art/relight.js';
/* ================= scene (pixel canvas) ================= */
stage.innerHTML='<canvas id="scv"></canvas>';
export const cv=$('#scv');store.cx=cv.getContext('2d');
store.SW=0;store.SH=0;store.skyT=.45;store.MT=null;store.lastHT=0;store.RS=1;store.RSo=1;
export const mkC=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g);return c};
export const pmap=(rows,pal)=>mkC(Math.max(...rows.map(r=>r.length)),rows.length,g=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch]){g.fillStyle=pal[ch];g.fillRect(x,y,1,1)}})));
export function sizeStage(){const r=stage.getBoundingClientRect();if(r.width<2||r.height<2)return false;
 const shift=stage.classList.contains('shift'),w=Math.round(r.width),h=Math.round(r.height);
 /* a phone held upright gets its own composition (scene/mobile.js) instead of a cut and enlarged desktop one */
 store.MOB=shift?w<h*2.4:w/300<h/150*.8&&h>w*1.02;
 store.RSo=shift?1:store.MOB?h*(h>w*1.4?.62:.84)/150:Math.max(1,Math.min(h/150,w/300));
 if(w!==store.SW||h!==store.SH){store.SW=w;store.SH=h;cv.width=w;cv.height=h;store.cx.imageSmoothingEnabled=false;store.MT=null}return true}
addEventListener('resize',()=>{if(!stage.classList.contains('off'))sizeStage()});
export function setSky(t){store.skyT=Math.max(-.2,Math.min(1,t))}
export const lerp=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
export const SKY=[{t:0,a:'#f4a483',b:'#fde2b8',m1:'#8b8aa3',m2:'#6b6f8a',g:'#8aa86a',ap:'#a8a2a0',bl:'#d9d4c9'},{t:.5,a:'#5fb0e6',b:'#cfeaf7',m1:'#7d93a8',m2:'#5d7a6c',g:'#7aa35b',ap:'#9a98a0',bl:'#e4e0d6'},{t:.85,a:'#7d76b0',b:'#f0b0a4',m1:'#8a6f88',m2:'#5a4a60',g:'#6f8a4f',ap:'#8e8590',bl:'#d8c4bb'},{t:1,a:'#1e1d45',b:'#7a4a63',m1:'#3e3a5c',m2:'#2c2944',g:'#3a4a34',ap:'#55505f',bl:'#6e6878'}];
export const PREDAWN={a:'#2e3a6e',b:'#b98a9a',m1:'#4e5070',m2:'#3a3e58',g:'#4a5a44',ap:'#6a6672',bl:'#8a8494'};
export function skyCol(){const t=store.skyT;if(t<0){const k=(t+.2)/.2,N=SKY[SKY.length-1],A=k<.6?N:PREDAWN,Bq=k<.6?PREDAWN:SKY[0],q=k<.6?k/.6:(k-.6)/.4,o={};for(const key of ['a','b','m1','m2','g','ap','bl'])o[key]=lerp(A[key],Bq[key],q);o.n=Math.max(0,1-k*1.1);return o}
 let i=0;while(i<SKY.length-2&&t>SKY[i+1].t)i++;const a=SKY[i],b=SKY[i+1],k=(t-a.t)/(b.t-a.t||1);const o={};for(const key of ['a','b','m1','m2','g','ap','bl'])o[key]=lerp(a[key],b[key],k);o.n=Math.max(0,Math.min(1,(t-.8)/.2));return o}
export const ease=x=>{x=Math.max(0,Math.min(1,x));return x<.5?2*x*x:1-((-2*x+2)**2)/2};
export const cl01=x=>Math.max(0,Math.min(1,x));
export const R=(c,x,y,w,h)=>{store.cx.fillStyle=c;if(store.RS===1){store.cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));return}const X=Math.round(x*store.RS),Y=Math.round(y*store.RS);store.cx.fillRect(X,Y,Math.max(1,Math.round((x+w)*store.RS)-X),Math.max(1,Math.round((y+h)*store.RS)-Y))};

/* tiny pixel font */
export const GL={E:["###","#..","##.","#..","###"],L:["#..","#..","#..","#..","###"],D:["##.","#.#","#.#","#.#","##."],O:["###","#.#","#.#","#.#","###"],R:["##.","#.#","##.","#.#","#.#"],A:[".#.","#.#","###","#.#","#.#"],C:["###","#..","#..","#..","###"],G:["###","#..","#.#","#.#","###"],B:["##.","#.#","##.","#.#","##."],O0:["###","#.#","#.#","#.#","###"],' ':["...","...","...","...","..."],'4':["#.#","#.#","###","..#","..#"],H:["#.#","#.#","###","#.#","#.#"],S:["###","#..","###","..#","###"]};
{const __F={"A": ["###", "#.#", "###", "#.#", "#.#"], "B": ["##.", "#.#", "##.", "#.#", "##."], "C": ["###", "#..", "#..", "#..", "###"], "D": ["##.", "#.#", "#.#", "#.#", "##."], "E": ["###", "#..", "##.", "#..", "###"], "F": ["###", "#..", "##.", "#..", "#.."], "G": ["###", "#..", "#.#", "#.#", "###"], "H": ["#.#", "#.#", "###", "#.#", "#.#"], "I": ["###", ".#.", ".#.", ".#.", "###"], "J": ["..#", "..#", "..#", "#.#", "###"], "K": ["#.#", "#.#", "##.", "#.#", "#.#"], "L": ["#..", "#..", "#..", "#..", "###"], "M": ["#.#", "###", "###", "#.#", "#.#"], "N": ["##.", "#.#", "#.#", "#.#", "#.#"], "O": ["###", "#.#", "#.#", "#.#", "###"], "P": ["###", "#.#", "###", "#..", "#.."], "Q": ["###", "#.#", "#.#", "###", "..#"], "R": ["##.", "#.#", "##.", "#.#", "#.#"], "S": ["###", "#..", "###", "..#", "###"], "T": ["###", ".#.", ".#.", ".#.", ".#."], "U": ["#.#", "#.#", "#.#", "#.#", "###"], "V": ["#.#", "#.#", "#.#", "#.#", ".#."], "W": ["#.#", "#.#", "###", "###", "#.#"], "X": ["#.#", "#.#", ".#.", "#.#", "#.#"], "Y": ["#.#", "#.#", ".#.", ".#.", ".#."], "Z": ["###", "..#", ".#.", "#..", "###"], "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"], "3": ["###", "..#", "###", "..#", "###"], "4": ["#.#", "#.#", "###", "..#", "..#"], "5": ["###", "#..", "###", "..#", "###"], "6": ["###", "#..", "###", "#.#", "###"], "7": ["###", "..#", "..#", ".#.", ".#."], "8": ["###", "#.#", "###", "#.#", "###"], "9": ["###", "#.#", "###", "..#", "###"], "%": ["#.#", "..#", ".#.", "#..", "#.#"], "-": ["...", "...", "###", "...", "..."], ":": ["...", ".#.", "...", ".#.", "..."], ".": ["...", "...", "...", "...", ".#."]};Object.keys(__F).forEach(k=>{if(!GL[k])GL[k]=__F[k]});}
export function ptext(str,x,y,col,s){s=s||1;let px=x;for(const ch of str){const g=GL[ch]||GL[' '];g.forEach((row,ry)=>[...row].forEach((v,rx)=>{if(v==='#')R(col,px+rx*s,y+ry*s,s,s)}));px+=4*s}}

/* sprites */
export const SC={};
export function planeImg(tail,gear,door){const k='p'+tail+gear+door;if(SC[k])return SC[k];
 return SC[k]=mkC(152,42,g=>{const F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};const body='#eef0f3',sh='#c9ccd4',dk='#9aa0ab';
  for(let y=2;y<19;y++){const l=Math.round(132-(y-2)*.85),r=Math.round(142+(y-2)*.3);F(tail,l,y,r-l,1)}
  F('#fff',134,8,3,1);F('#fff',135,7,1,3);
  F(body,10,14,42,5);F(body,8,16,2,3);F('#26304a',11,15,6,2);
  F(body,6,19,132,12);F(body,4,21,2,8);F(body,2,23,2,5);F(body,138,19,6,9);F(body,144,20,5,6);
  F(sh,6,28,132,3);F(sh,4,27,2,2);F(tail,6,24,140,2);F('#fff',6,26,140,1);
  F('#b7bac3',128,22,22,2);F(dk,147,21,3,1);
  F('#8a8e99',52,27,48,3);F('#7d828d',60,30,38,2);F('#7d828d',94,32,8,1);
  F(dk,46,31,15,5);F('#3a3f4a',45,32,2,3);F('#b7bac3',46,31,15,1);F(dk,70,32,15,5);F('#3a3f4a',69,33,2,3);F('#b7bac3',70,32,15,1);
  if(door){F('#2a2a30',104,19,12,10);F('#3a3a42',105,20,10,8);F(body,103,10,14,8);F(sh,103,17,14,1)}else{F(sh,104,19,12,1);F(sh,104,28,12,1);F(sh,104,19,1,10);F(sh,115,19,1,10)}
  if(gear){F('#555',15,31,2,6);F('#1b1b1b',13,36,6,3);[72,84,96].forEach(x=>{F('#555',x,31,2,6);F('#1b1b1b',x-2,36,7,3)})}})}
export const LEG=[["..pp..","..pp..","..kk.."],["..p.p.",".p...p",".k...k"],["..pp..","..pp..","..kk.."],[".p.p..","p...p.","k...k."]];
export function personRows(pose,f){const lg=LEG[f%4];
 if(pose==='up')return ["w.hh.w","c.ss.c","c.ss.c",".cvvc.","..vv..","..vv..","..vv..","..pp..",...LEG[0]];
 if(pose==='side')return ["..hh..","..ss..","..ss..","wcvvcw","..vv..","..vv..","..vv..","..pp..",...LEG[0]];
 if(pose==='carry')return ["..hh..","..ss..","..ss..",".bbbb.",".bbbb.",".sbbs.","..vv..","..pp..",...lg];
 if(pose==='sup')return ["..hh..","..ss..","..ss..",".cvvc.",".cvvbb",".svvbb","..vv..","..pp..",...lg];
 if(pose==='bend')return ["......","..hh..","..ss..",".cvvc.",".svvs.","..vv..","..vv..","..pp..",...LEG[0]];
 return ["..hh..","..ss..","..ss..",".cvvc.",".cvvc.",".svvs.","..vv..","..pp..",...lg]}
export const WP={
 a:{h:'#f2d24b',s:'#b97d5a',v:'#f07a2b',c:'#f07a2b',p:'#2c3550',k:'#1b1b1b',b:'#b98a55',w:'#ff5a2b'},
 b:{h:'#f3f3f3',s:'#8a5a3a',v:'#c6e83a',c:'#c6e83a',p:'#3a3a40',k:'#1b1b1b',b:'#b98a55',w:'#ff5a2b'},
 c:{h:'#f07a2b',s:'#d9a07a',v:'#f2d24b',c:'#f2d24b',p:'#2c3550',k:'#1b1b1b',b:'#c79a62',w:'#ff5a2b'},
 sup:{h:'#2b1d17',s:'#c98d6a',v:'#e8e8e8',c:'#e8e8e8',p:'#3a3a40',k:'#1b1b1b',b:'#8a6238'},
 k0:{h:'#2b1d17',s:'#c98d6a',v:'#e0577a',c:'#e0577a',p:'#2c3550',k:'#1b1b1b',b:'#b98a55'},
 k1:{h:'#1b1410',s:'#8a5a3a',v:'#3e9b57',c:'#3e9b57',p:'#3a3a40',k:'#1b1b1b',b:'#b98a55'},
 k2:{h:'#4a2c1d',s:'#d9a07a',v:'#3e7fb8',c:'#3e7fb8',p:'#2c3550',k:'#1b1b1b',b:'#b98a55'},
 k3:{h:'#111111',s:'#b97d5a',v:'#f07a2b',c:'#f07a2b',p:'#3a3a40',k:'#1b1b1b',b:'#b98a55'},
 sil:{h:'#1b1922',s:'#1b1922',v:'#1b1922',c:'#1b1922',p:'#1b1922',k:'#1b1922',b:'#2b2733'}};
export function personImg(pal,pose,f){const k='h'+pal+pose+f;return SC[k]||(SC[k]=pmap(personRows(pose,f),WP[pal]))}
export function person(x,gy,pal,pose,f,flip){if(store.HDO){const pl=WP[pal]||WP.k0,crew=pal==='a'||pal==='b'||pal==='c';wkr(x,gy,Math.max(1.75*upmAt(gy)*1.6,9/store.HU),{top:pl.c,pants:pl.p,skin:pl.s,hair:pl.h,helmet:crew?pl.h:null,vest:crew?pl.v:null,walk:(pose==='up'||pose==='side')?0:f*1.57,flip,arms:(pose==='up'||pose==='side')?pose:null,carry:pose==='carry'?'roses':null});return}const img=personImg(pal,pose,f);drawB(img,x,gy-((pose==='n'||pose==='carry'||pose==='sup')&&f%2?1:0),flip)}
export function tagCar(w,h,f){const c=mkC(w,h,f);c._car=1;return c}
export function tagU(n,w,h,f){const c=mkC(w,h,f);c._uld=n;return c}
export function drawB(c,x,gy,flip,s){if(store.HDO&&c._uld){hdULD(c._uld,x,gy,(s||1)*upmAt(gy)*3.2/14);return}if(store.HDO){const f=vehF(c,gy);if(f!==1){s=(s||1)*f;shd(x,gy,c.width*s*.55,1.2,.35)}}s=(s||1)*store.RS;const w=c.width*s,h=c.height*s;store.cx.save();store.cx.translate(Math.round(x*store.RS),Math.round(gy*store.RS));if(flip)store.cx.scale(-1,1);store.cx.drawImage(c,Math.round(-w/2),Math.round(-h),Math.round(w),Math.round(h));store.cx.restore()}
export const truckImg=()=>SC.trk||(SC.trk=mkC(46,18,g=>{const F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};F('#f2f0ea',0,2,30,11);F('#d9d6cc',0,12,30,1);F('#2e7d4f',0,9,30,1.4);F('#c62828',0,10.4,30,.6);F('#4a505a',26,0,4,8);F('#1b1b1b',26.6,1,2.8,.6);F('#1b1b1b',26.6,2.6,2.8,.6);[[4,'#d8334a'],[7,'#f2c84b'],[10,'#ef7aa0']].forEach(([x,c])=>{F('#3d8b4f',x+1,5,.8,3.5);F(c,x,3.2,2.6,2.2)});F('#3d8b4f',7,6.5,2,1);F('#3e7fb8',14,4,10,1.2);F('#3e7fb8',14,6.2,7,1);F('#3a3f4a',32,9,2,4);F('#3e7fb8',34,4,11,9);F('#bfe3f5',38,5,6,4);F('#2c5f8c',34,11,11,2);F('#555',0,13,45,2);[4,12,38].forEach(x=>{F('#1b1b1b',x,14,5,4);F('#888',x+2,15,1,1)})}));
export const carImg=col=>SC['car'+col]||(SC['car'+col]=tagCar(20,8,g=>{const F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};F(col,1,3,18,3);F(col,5,0,10,3);F('#bfe3f5',6,1,3,2);F('#bfe3f5',11,1,3,2);F('#1b1b1b',3,5,4,3);F('#1b1b1b',13,5,4,3);F('#ffe9a8',18,3,2,1)}));
export const tugImg=()=>SC.tug||(SC.tug=mkC(16,10,g=>{const F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};F('#e3a32b',0,4,15,4);F('#3a3542',9,0,1,4);F('#3a3542',14,0,1,4);F('#3a3542',9,0,6,1);F('#b97d5a',11,2,2,2);F('#1b1b1b',1,7,4,3);F('#1b1b1b',10,7,4,3)}));
export const dollyImg=()=>SC.dl||(SC.dl=mkC(16,4,g=>{g.fillStyle='#6a6972';g.fillRect(0,0,16,2);g.fillStyle='#1b1b1b';g.fillRect(1,2,3,2);g.fillRect(12,2,3,2);g.fillRect(16-16,1,1,1)}));
export const uldImg=n=>SC['u'+n]||(SC['u'+n]=tagU(n,14,12,g=>{const F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};F('#9a98a0',0,10,14,2);const rows=Math.min(5,Math.ceil(n/3));let k=0;for(let r=0;r<rows;r++)for(let col=0;col<3;col++){if(k++>=n)break;F(k%2?'#b98a55':'#c79a62',col*4+1,8-r*2,4,2);F('#8a6238',col*4+1,9-r*2,4,1)}if(n>=12){g.fillStyle='#2b2733';for(let x=1;x<14;x+=3)g.fillRect(x,0,1,10);for(let y=1;y<10;y+=3)g.fillRect(1,y,12,1)}}));
export const forkImg=()=>SC.fk||(SC.fk=pmap(["......rrr.....","......r.r.....","......r.r....m","..yyyyyyyy...m",".yyyyyyyyy...m",".yyywwyyyy...m",".yyyyyyyyymmmm",".yyyyyyyyy...m","..kk....kk...."],{y:'#f2b84b',r:'#3a3542',w:'#bfe3f5',m:'#777',k:'#1b1b1b'}));

/* static-ish background pieces */
export function mountains(W){W=Math.round(W);if(store.MT&&store.MT.w===W)return store.MT;const a=[],b=[];let s1=7,s2=3;const rn=()=>{s1=(s1*9301+49297)%233280;return s1/233280};
for(let x=0;x<=W;x++){const r=x/W,peak=Math.exp(-(((r-.68)/.13)**2))*12+Math.exp(-(((r-.32)/.1)**2))*7;a.push(30+peak+Math.sin(x/41)*6+Math.sin(x/15+1)*3+Math.sin(x/6)*1.1+Math.sin(x/2.3)*.4);b.push(12+Math.sin(x/23+2)*3.5+Math.sin(x/9)*1.6+Math.sin(x/3.1)*.5)}
 const bl=[];let x=0;while(x<W){const w=4+Math.floor(rn()*9),h=4+Math.floor(rn()*16);bl.push([x,w,h,rn()]);x+=w+Math.floor(rn()*3)}
 return store.MT={w:W,a,b,bl}}

/* the frame */
/* the light of each place, over the finished picture (cinematics/art/relight.js) */
function lightStage(tt,where){if(!relightOn())return;const C=skyCol(),n=C.n,h=cv.height,w=wx(tt),gold=Math.max(0,1-Math.abs(store.skyT-.9)/.25,1-Math.abs(store.skyT)/.2),wet=w.wet||0,u=h/150;
 const sunCol=lerp(lerp('#fff3dc','#ffb870',gold),'#8fa6e0',n),out={px:Math.max(1,u*.5),t:tt,day:1-n,sun:[store.skyT<.5?-.6:.6,-.7,.75],sunCol,sunK:lerpN(1.15,.55,n),fogCol:lerp(C.b,'#56648c',n*.7),lampK:lerpN(.4,1.7,n),bump:2.1,clouds:(1-n)*(.55+.4*(w.r||0)),contrast:.42};
 if(store.MOB&&(where==='hub'||where==='out'))relight(cv,{...out,wetGround:.86,horizon:h*.715,floor:h*.84,reflect:.08+wet*.6,fog:.1+wet*.14+n*.18,rays:(1-n)*(1-(w.r||0))*.4,bloom:lerpN(.35,1.1,n)});
 else if(where==='hub')relight(cv,{...out,wetGround:.83,horizon:h-84*u,floor:h-62*u,reflect:.08+wet*.75,fog:.13+wet*.14+n*.2,rays:(1-n)*(1-(w.r||0))*.5,bloom:lerpN(.35,1.1,n)});
 else if(where==='out')relight(cv,{...out,wetGround:.79,horizon:h-62*u,floor:h-44*u,reflect:.14+wet*.75,fog:.12+wet*.14+n*.18,rays:(1-n)*(1-(w.r||0))*.5,bloom:lerpN(.35,1.1,n)});
 else if(where==='ops')relight(cv,{...out,sun:[0,-.8,.7],sunK:.7,lampK:1.1,clouds:0,floor:h*.86,reflect:.35,fog:.12,horizon:h*.6,ground:.5,bloom:1,fogCol:'#5f86a8'});
 else relight(cv,{...out,sunK:.8,lampK:lerpN(.8,1.5,n),clouds:0,floor:h*118/150,reflect:.4+wet*.2,fog:.13,horizon:h*.55,ground:.35,bloom:.8})}
const lerpN=(a,b,k)=>a+(b-a)*k;
export function drawScene(tt){if(!sizeStage())return;lampsStart();store.RS=1;store.HDO=false;store.lastT=tt;
 if(stage.classList.contains('shift')&&stage.classList.contains('ops')){(store.MOB?drawControlMob:drawControlRoom)(store.SW,store.SH,tt);lightStage(tt,'ops');return}
 if(stage.classList.contains('shift')){(store.MOB?drawTerminalMob:drawTerminal)(store.SW,store.SH,tt);drawBooth(store.SW,store.SH,tt);lightStage(tt,'shift');return}
 store.RS=store.RSo;store.HU=store.RS;store.HDO=true;let where='out';try{if(stage.classList.contains('chainhub')&&store.view==='chain'){store.WXFN=hubWx;(store.MOB?drawHubMob:drawChainHub)(tt);where='hub'}else{store.WXFN=null;(store.MOB?drawOutdoorMob:drawOutdoor)(tt)}}finally{store.RS=1;store.HDO=false}lightStage(tt,where)}
store.HDO=false;store.OH=150;store.SKYCYC=false;
/* outside the shifts the airport runs its own 5-minute day: short dawn and day, long night (flower flights leave mostly at night) */
store.SKYP=0;export function skyCycle(tt){const p=tt%300;store.SKYP=p;return p<140?1:p<175?-.2+.2*(p-140)/35:p<205?.2*(p-175)/30:p<255?.2+.55*(p-205)/50:.75+.25*(p-255)/45}
/* units per meter at a ground line gy: the 747 at the stand (152 units = 70 m) is the reference */
export function dsAt(gy){const k=(gy-(store.OH-62))/46;return k<=1?.45+.55*Math.max(-.7,k):1+(gy-(store.OH-16))*.04}
export function upmAt(gy){return dsAt(gy)/.46}
export function vehF(c,gy){const u=upmAt(gy);if(c===SC.trk)return u*12/46;if(c._car)return u*4.5/20;if(c===SC.fk)return u*3.4/14;if(c===SC.tug)return u*3.4/16;if(c===SC.dl)return u*3.4/16;return 1}

export function cloud(x,y,w,a,n,gr){store.cx.save();store.cx.globalAlpha=a;const base=lerp(lerp('#ffffff','#9aa3b8',n*.8),'#5a6270',gr||0),sh=dk(base,.12);
 const P=[[0,0,w,4],[w*.12,-3,w*.5,4],[w*.4,-5,w*.34,5],[w*.62,-2,w*.3,3]];P.forEach(([dx,dy,ww,hh])=>{B(base,x+dx,y+dy,ww,hh)});B(sh,x+w*.05,y+3,w*.9,1.2);B(lt(base,.4),x+w*.45,y-5,w*.2,1);store.cx.restore()}
export function hdULD(n,x,gy,s){s=s||1;const rows=Math.min(5,Math.ceil(n/3));shd(x,gy,9*s,1.4*s,.35);BG([[0,'#a8a6ae'],[1,'#7f7d86']],x-7*s,gy-2*s,14*s,2*s);
 let k=0;for(let r=0;r<rows;r++)for(let c=0;c<3&&k<n;c++,k++)fbox(x-6.6*s+c*4.4*s,gy-2*s-(r+1)*2.1*s,3.9*s,1.9*s,['roses','carnations','pompons','hydrangeas'][(r+c)%4],k);
 if(n>=9){store.cx.globalAlpha=.16;BG([[0,'#ffffff'],[.5,'#cfe6f5'],[1,'#ffffff']],x-7*s,gy-2*s-rows*2.1*s-.5,14*s,rows*2.1*s,false);store.cx.globalAlpha=1}}

/* Bogota's skyline between the airport and the eastern hills: red-brick blocks, concrete and glass towers,
   and two landmarks: the twin glass towers (BD Bacata style) and a tall tower whose facade lights change at night */
export function drawCity(M,W,HZ,C,n,tt){const haze=.32;
 const col=t=>t===0?lerp('#9a4f38',C.b,haze):t===1?lerp('#6f8796',C.b,haze):lerp('#cfc8bb',C.b,haze);
 const win=(x,y,w,h,t,seed)=>{for(let yy=y+1.2;yy<y+h-1;yy+=1.7)for(let xx=x+.8;xx<x+w-.8;xx+=1.5){const k=(Math.floor(xx*7)+Math.floor(yy*3)+seed)%7;
   if(n>.4){if(k<3)B(k===0?'#ffe9b0':'#f2d27a',xx,yy,.8,.8)}else B(t===1?lerp('#a9c6d8',C.b,.3):dk(col(t),.22),xx,yy,.8,.8)}};
 M.bl.forEach(([x,w,h,r],i)=>{const t=r<.45?0:r<.75?2:1,hh=Math.min(h*.6+2,14),c=col(t);
  BG([[0,lt(c,.1)],[1,dk(c,.12)]],x,HZ-hh-2,w,hh+2,false);B(lt(c,.2),x,HZ-hh-2,w,.5);win(x,HZ-hh-2,w,hh+2,t,i);
  if(i%5===0)B(dk(c,.3),x+w*.3,HZ-hh-3.2,w*.25,1.2);if(i%7===0){B('#6b6f78',x+w*.6,HZ-hh-5,.4,3);if(n>.3&&Math.floor(tt*1.4+i)%2)glow(x+w*.6+.2,HZ-hh-5,2,'#ff3b3b',.8)}});
 /* twin glass towers */
 const bx=W*.43;[[0,22],[6.5,19]].forEach(([dx,th])=>{BG([[0,lerp('#5d7f9a',C.b,.25)],[1,lerp('#2f4a62',C.b,.25)]],bx+dx,HZ-th-2,5.5,th+2,false);for(let yy=HZ-th;yy<HZ-1;yy+=1.4)B(n>.4?'#d9b860':'rgba(255,255,255,.18)',bx+dx+.4,yy,4.7,.35);
  B(lt('#7fa8c8',.2),bx+dx,HZ-th-2,5.5,.6);if(n>.4)glow(bx+dx+2.7,HZ-th-2,5,'#ffffff',.3)});B('#8a8e99',bx+2.6,HZ-28,.4,4);if(Math.floor(tt*1.4)%2)glow(bx+2.8,HZ-28,2.5,'#ff3b3b',.9);
 /* tall tower with a lit crown and a facade that changes colour at night */
 const cxp=W*.39,ch=20;BG([[0,lerp('#d9d6cf',C.b,.25)],[1,lerp('#9aa0aa',C.b,.25)]],cxp,HZ-ch-2,6,ch+2,false);
 if(n>.4){const hue=(tt*40)%360;for(let yy=HZ-ch;yy<HZ-1;yy+=1.2)B(`hsl(${(hue+yy*14)%360},85%,60%)`,cxp+.4,yy,5.2,.8);glow(cxp+3,HZ-ch/2,14,`hsl(${hue},85%,60%)`,.25)}
 else for(let yy=HZ-ch;yy<HZ-1;yy+=1.2)B(lerp('#7d8694',C.b,.3),cxp+.6,yy,4.8,.4);
 B(lerp('#bfc4cc',C.b,.2),cxp+1.2,HZ-ch-5,3.6,3);B('#8a8e99',cxp+2.8,HZ-ch-9,.4,4);
 /* brick towers with curved tops (Torres del Parque style) */
 [[W*.33,12],[W*.345,14],[W*.36,10]].forEach(([tx,th])=>{const c=lerp('#a8583f',C.b,.28);BG([[0,lt(c,.12)],[1,dk(c,.15)]],tx,HZ-th-2,4.4,th+2,false);for(let yy=HZ-th;yy<HZ-1;yy+=1.6)for(let k=0;k<3;k++)B(n>.4&&((yy*3+k)%4<2)?'#f2d27a':dk(c,.3),tx+.6+k*1.3,yy,.7,.7);
  store.cx.fillStyle=lt(c,.1);store.cx.beginPath();store.cx.arc(hq(tx+2.2),hq(HZ-th-2),hq(2.2),Math.PI,0);store.cx.fill()})}

/* apron surface: joints that converge with distance, stains, tyre marks, a pedestrian walkway, hydrant pits */
export function apronDetail(W,H,AP0,RD,C,n,tt){const vx=W*.5,d0=dsAt(AP0),d1=dsAt(RD);store.cx.strokeStyle='rgba(0,0,0,.09)';store.cx.lineWidth=Math.max(1,store.HU*.35);store.cx.beginPath();
 for(let x=-W;x<2*W;x+=34){const xt=vx+(x-vx)*d0/d1;store.cx.moveTo(hq(xt),hq(AP0));store.cx.lineTo(hq(x),hq(RD))}store.cx.stroke();
 let y=AP0+3;while(y<RD){B('rgba(0,0,0,.07)',0,y,W,.4);y+=3+dsAt(y)*7}
 for(let k=0;k<14;k++){const sx=(k*197+31)%W,sy=AP0+6+(k*53)%(RD-AP0-8),sz=dsAt(sy);shd(sx,sy,4*sz,1*sz,.18)}
 store.cx.strokeStyle='rgba(20,20,25,.12)';store.cx.lineWidth=Math.max(1,store.HU*.6);for(let k=0;k<5;k++){const sy=AP0+10+k*6,sx=W*.2+k*W*.15;store.cx.beginPath();store.cx.moveTo(hq(sx),hq(sy));store.cx.quadraticCurveTo(hq(sx+30),hq(sy+3),hq(sx+60),hq(sy+1));store.cx.stroke()}
 const zy=H-14;for(let k=0;k<6;k++)B('rgba(255,255,255,.55)',W*.3+k*2.6,zy-1.4,1.6,3);
 for(let k=0;k<3;k++){const hx=W*.43+k*30,hy=H-27;B('#f2c84b',hx-1.4,hy-.5,2.8,1);B('#3a3a40',hx-.9,hy-.3,1.8,.6)}}
/* the cargo terminal in the foreground, seen a little from above: roof, side wall, facade, docks */
export function cargoFG(W,H,C,n,tt){const GB=H-21,u=upmAt(GB),X1=Math.round(W*.27),BH=15*u,RF=11,SH2=4.5,wc=lerp(C.bl,'#9a9086',.3);
 shd(X1*.5,GB+1,X1*.65,2.4,.35);
 /* roof (top face) */
 store.cx.fillStyle=LG(0,GB-BH-RF,0,GB-BH,[[0,lt(wc,.05)],[1,lt(wc,.22)]]);store.cx.beginPath();store.cx.moveTo(hq(-8),hq(GB-BH));store.cx.lineTo(hq(X1),hq(GB-BH));store.cx.lineTo(hq(X1+SH2),hq(GB-BH-RF));store.cx.lineTo(hq(-8+SH2),hq(GB-BH-RF));store.cx.fill();
 for(let k=1;k<8;k++){const yy=GB-BH-k*RF/8;B('rgba(0,0,0,.07)',-8+SH2*k/8,yy,X1+8,.3)}
 for(let k=0;k<5;k++){const sx=X1*.1+k*X1*.18,sy=GB-BH-RF*.55;B(n>.4?'#f2d27a':'#9fc3d8',sx,sy,X1*.09,2.4);B('rgba(255,255,255,.5)',sx,sy,X1*.09,.4)}
 [[.22,.25],[.6,.6]].forEach(([a,b])=>{const hx=X1*a,hy=GB-BH-RF*b;shd(hx+3,hy+.6,5,.8,.3);BG([[0,'#c9ccd3'],[1,'#8a8e99']],hx,hy-4,7,4);for(let k=0;k<3;k++)B('#5d636f',hx+1+k*2,hy-3.4,1.2,1.2)});
 B('#8a8e99',X1*.8,GB-BH-RF*.4-6,1.2,6);B('#5d636f',X1*.8-.6,GB-BH-RF*.4-6.6,2.4,.8);
 /* side wall */
 store.cx.fillStyle=LG(X1,0,X1+SH2,0,[[0,dk(wc,.18)],[1,dk(wc,.3)]]);store.cx.beginPath();store.cx.moveTo(hq(X1),hq(GB));store.cx.lineTo(hq(X1),hq(GB-BH));store.cx.lineTo(hq(X1+SH2),hq(GB-BH-RF));store.cx.lineTo(hq(X1+SH2),hq(GB-RF*.9));store.cx.fill();
 /* facade */
 BG([[0,lt(wc,.1)],[1,dk(wc,.1)]],-8,GB-BH,X1+8,BH);B(lt(wc,.3),-8,GB-BH,X1+8,.6);for(let x=-6;x<X1;x+=3.2)B('rgba(0,0,0,.06)',x,GB-BH,.4,BH);
 for(let x=2;x<X1-4;x+=5){B(n>.4?(Math.floor(x*7)%3?'#f2d27a':'#6b5a3a'):'#5f7f9a',x,GB-BH+3,3.4,2.2)}
 const sgw=64,sgx=X1*.08;B('#14121a',sgx-1,GB-BH+7,sgw+2,10);B('#2b2735',sgx,GB-BH+8,sgw,8);ptext('EL DORADO CARGO',sgx+2,GB-BH+9.5,'#f2b84b',1);glow(sgx+sgw/2,GB-BH+12,32,'#f2b84b',n>.3?.28:.08);
 const DH=5.5*u,DW=6*u,nd=Math.max(3,Math.floor(X1/(DW*1.7)));CFG.doorX=null;
 for(let i=0;i<nd;i++){const dx=X1*.04+i*(X1*.94/nd),open=i===Math.floor(nd/2);B('#3a3542',dx-.8,GB-DH-.8,DW+1.6,DH+.8);BG([[0,'#5d636f'],[1,'#3a3f48']],dx-1.4,GB-DH-2.6,DW+2.8,1.8);B(n>.3?'#ffe9a8':'#c9ccd3',dx+DW/2-1,GB-DH-1,2,.6);if(n>.3)cone(dx+DW/2,GB-DH-.6,2,DW*1.3,DH,'#fff0c0',.12);
  B('#1b1b1b',dx-1.2,GB-3,1.2,3);B('#1b1b1b',dx+DW,GB-3,1.2,3);
  if(open){CFG.doorX=dx+DW/2;BG([[0,'#1a1820'],[1,n>.3?'#6b5a3a':'#3a3542']],dx,GB-DH,DW,DH);B('#f2d27a',dx+.6,GB-DH+.4,DW-1.2,.6);
   store.cx.save();store.cx.beginPath();store.cx.rect(hq(dx),hq(GB-DH),hq(DW),hq(DH));store.cx.clip();for(let j=0;j<2;j++){const ph=(tt*(.7+j*.3)+j*3)%6,kk=ph<3?ph/3:2-ph/3;person(dx+2+kk*(DW-4),GB-.5,'sil','n',Math.floor(tt*8+j)%4,ph>=3)}
   for(let r=0;r<2;r++)fbox(dx+DW*.65,GB-2-r*3.2,4,3,'roses',r);store.cx.restore()}
  else for(let yy=GB-DH;yy<GB;yy+=1)B(Math.round(yy*2)%2?'#8a8e99':'#9aa0ab',dx,yy,DW,.6)}
 B(dk(wc,.25),-8,GB-1.4,X1+8,1.4);
 /* flagpole on the corner */
 const fl=Math.floor(tt*3)%2,FP=12*u,fx=X1+2;B('#ddd',fx,GB-FP,.7,FP);B('#f7d117',fx+.7,GB-FP,5.6,1.6);B('#1f4fa3',fx+.7+fl*.4,GB-FP+1.6,5.6,.8);B('#ce1126',fx+.7,GB-FP+2.4,5.6+fl*.4,.8)}
export const CFG={doorX:null};
/* perimeter fence between the service road and the apron */
export function fenceFG(W,H,x0,n){const FY=H-10.6,fh=2.6*upmAt(FY);store.cx.save();store.cx.globalAlpha=.22;store.cx.strokeStyle='#c9ccd3';store.cx.lineWidth=1;store.cx.beginPath();
 for(let x=x0;x<W;x+=1.6){store.cx.moveTo(hq(x),hq(FY));store.cx.lineTo(hq(x+fh*.5),hq(FY-fh));store.cx.moveTo(hq(x+fh*.5),hq(FY));store.cx.lineTo(hq(x),hq(FY-fh))}store.cx.stroke();store.cx.restore();
 for(let x=x0;x<W;x+=10){BG([[0,'#9aa0aa'],[1,'#5d636f']],x,FY-fh-1.4,.7,fh+1.4,false)}B('#8a8e99',x0,FY-fh,W-x0,.4);B('#8a8e99',x0,FY-.4,W-x0,.4);
 store.cx.strokeStyle='rgba(180,184,192,.6)';store.cx.lineWidth=1;store.cx.beginPath();for(let x=x0;x<W;x+=1.2){store.cx.moveTo(hq(x),hq(FY-fh-1.2));store.cx.lineTo(hq(x+.6),hq(FY-fh-.6))}store.cx.stroke();
 for(let k=0;k<3;k++){const sx=x0+20+k*(W-x0)/3;B('#f4f4f4',sx,FY-fh+1,6,4.4);B('#c62828',sx,FY-fh+1,6,1.2);store.cx.strokeStyle='#c62828';store.cx.lineWidth=Math.max(1,store.HU*.4);store.cx.beginPath();store.cx.arc(hq(sx+3),hq(FY-fh+3.6),hq(1.3),0,Math.PI*2);store.cx.moveTo(hq(sx+2),hq(FY-fh+2.6));store.cx.lineTo(hq(sx+4),hq(FY-fh+4.6));store.cx.stroke()}}
/* road traffic: city bus, cars, motorbikes */
export function busHD(x,gy,dir,n){const u=upmAt(gy),L=12*u,Hh=3.2*u,x0=x-L/2;shd(x,gy,L*.55,1.4,.4);BG([[0,'#2f6fd0'],[1,'#1f4fa3']],x0,gy-Hh,L,Hh*.85);B('#e9edf2',x0,gy-Hh,L,Hh*.12);
 for(let k=0;k<6;k++)B(n>.3?'#fff3c4':'#bfe3f5',x0+L*.08+k*L*.14,gy-Hh*.78,L*.1,Hh*.32);B('#1b1b1b',x0+L*.12,gy-Hh*.2,Hh*.3,Hh*.3);B('#1b1b1b',x0+L*.75,gy-Hh*.2,Hh*.3,Hh*.3);
 if(n>.3){glow(dir>0?x0+L:x0,gy-Hh*.35,6,'#fff6c8',.8);glow(dir>0?x0:x0+L,gy-Hh*.35,3,'#ff3b3b',.8)}}
export function motoHD(x,gy,dir,n,c){const u=upmAt(gy);shd(x,gy,2.4*u,.5,.35);B('#1b1b1b',x-1*u,gy-.7*u,.7*u,.7*u);B('#1b1b1b',x+.5*u,gy-.7*u,.7*u,.7*u);B(c,x-.8*u,gy-1.3*u,1.8*u,.6*u);B('#2c3550',x-.3*u,gy-2.2*u,.6*u,1*u);B(c,x-.4*u,gy-2.9*u,.8*u,.8*u);if(n>.3)glow(dir>0?x+1.2*u:x-1.2*u,gy-1*u,4,'#fff6c8',.8)}

/* a second freighter (blue tail) on the next stand, loading through the side cargo door in a loop */
export function stand2(W,H,tt,n){const gy=H-38,s=dsAt(gy),x=W*.7,LN=gy+4,dx=x+110*s,k=(tt%7)/7;
 drawPlane(x,gy,s,'#1f4fa3',1,1,0,0);
 if(Math.floor(tt*1.3)%2===0&&(tt*1.3)%1<.3)glow(x+70*s,gy-25.6*s,n>.3?7:3,'#ff3b3b',.6);
 const ph=k<.25?ease(k/.25):k<.6?1:k<.85?1-ease((k-.6)/.25):0,top=LN-4-ph*8.4*s,lw=18*s;
 shd(dx,LN,lw*.6,1,.35);B('#3a3f4a',dx-lw/2,LN-4,lw,2.4);B('#1b1b1b',dx-lw/2+1,LN-1.8,3*s,1.8);B('#1b1b1b',dx+lw/2-4*s,LN-1.8,3*s,1.8);
 store.cx.strokeStyle='#777';store.cx.lineWidth=Math.max(1,store.HU*.5);store.cx.beginPath();store.cx.moveTo(hq(dx-5*s),hq(LN-4));store.cx.lineTo(hq(dx+5*s),hq(top));store.cx.moveTo(hq(dx+5*s),hq(LN-4));store.cx.lineTo(hq(dx-5*s),hq(top));store.cx.stroke();
 B('#e3a32b',dx-lw/2,top-1.2,lw,1.3);if(k<.6&&k>.1)hdULD(12,dx-(k>.4?(k-.4)/.2*6*s:0),top-1.2,upmAt(LN)*3.2/14*.9);
 if(n>.3)cone(dx,top-2,2,14,8,'#fff6c8',.1);
 const tf=vehF(tugImg(),LN+2);tugHD(dx-26*s,LN+2,1,tt,tf);for(let i=0;i<2;i++){const ddx=dx-26*s-(18+i*17)*tf;drawB(dollyImg(),ddx,LN+2,0);hdULD(12,ddx,LN+2-2.6*tf,upmAt(LN+2)*3.2/14)}
 person(dx+lw/2+2,LN,'a','n',0,true);person(dx-lw/2-3,LN+1,'b','n',Math.floor(tt*6)%4,false)}
/* follow-me car guiding the freighter to the stand, then leaving */
export function followMe(W,H,hp,t,tt,n){let x=null,gy=null;if(t>=13&&t<21){x=hp.x-26*hp.s;gy=hp.gy+1}else if(t>=21&&t<25){const k=ease((t-21)/4);x=hp.sx-26*dsAt(hp.std)-k*(W*.3);gy=hp.std+1}
 if(x===null)return;const u=upmAt(gy),L=4.4*u,h=1.6*u;shd(x,gy,L*.6,.8,.35);B('#f2c84b',x-L/2,gy-h,L,h*.75);B('#1b1b1b',x-L/2+.6*u,gy-h*.3,.6*u,.6*u);B('#1b1b1b',x+L/2-1.2*u,gy-h*.3,.6*u,.6*u);
 for(let k=0;k<6;k++)B(k%2?'#1b1b1b':'#ffffff',x-L/2+k*L/6,gy-h*.55,L/6,.4*u);B('#2b3d52',x-L*.1,gy-h*1.05,L*.4,h*.3);
 B(Math.floor(tt*4)%2?'#ffb020':'#1b1b1b',x-L*.05,gy-h*1.3,L*.3,.4*u);glow(x+L*.1,gy-h*1.2,n>.3?6:3,'#ffb020',Math.floor(tt*4)%2?.8:.2);if(n>.3)glow(x-L/2,gy-h*.5,4,'#fff6c8',.8)}
/* airport security patrol on the apron service lane, and walkers on the crossing */
export function patrol(W,H,tt,n){const p=(tt+20)%40;if(p<10){const gy=H-46,x=-20+(W+40)*p/10,u=upmAt(gy),L=5*u,h=1.8*u;shd(x,gy,L*.6,.8,.3);B('#f4f4f4',x-L/2,gy-h,L,h*.75);B('#1f4fa3',x-L/2,gy-h*.5,L,.4*u);B('#2b3d52',x+L*.05,gy-h*1.05,L*.35,h*.32);
  B('#1b1b1b',x-L/2+.6*u,gy-h*.3,.6*u,.6*u);B('#1b1b1b',x+L/2-1.2*u,gy-h*.3,.6*u,.6*u);const bl=Math.floor(tt*5)%2;B(bl?'#3e7fff':'#ff3b3b',x,gy-h*1.25,L*.3,.4*u);glow(x+L*.15,gy-h*1.2,n>.3?7:3,bl?'#3e7fff':'#ff3b3b',.6);if(n>.3)glow(x+L/2,gy-h*.5,4,'#fff6c8',.8)}
 const q=(tt+7)%18;if(q<6){const k=q/6,gy=H-14-k*8;person(W*.31+1.5,gy,'b','n',Math.floor(tt*6)%4,false)}}

/* Bogota weather: a passing drizzle every few minutes (wet apron reflecting the lights) and morning mist */
export function rainK(tt){const p=tt%420;return p<210?0:p<225?(p-210)/15:p<315?1:p<330?1-(p-315)/15:0}
/* weather state: rain amount (drizzle or downpour, alternating), overcast build-up, and ground wetness that dries after the rain */
/* the chain menu has its own random weather (scene/chainHub.js); everywhere else the fixed cycle */
export function wx(tt){if(store.WXFN)return store.WXFN(tt);const c=Math.floor(tt/420),p=tt%420,heavy=c%2===1,r=rainK(tt)*(heavy?1:.55);
 const cloud=p<190?0:p<225?(p-190)/35:p<330?1:p<360?1-(p-330)/30:0;
 const wet=p>=215&&p<330?1:p>=330&&p<420?Math.max(0,1-(p-330)/85):0;return {r,heavy,cloud,wet,p}}
/* puddles on the apron and the service road: they mirror the sky and the lights, ripple while it rains, shrink as they dry */
export const PUD=[[.33,-16,9],[.47,-22,6],[.52,-13,11],[.63,-19,7],[.78,-24,8],[.9,-14,10],[.22,-5,12],[.6,-4,9],[.86,-3,7],[.41,-40,5],[.7,-44,6]];
export function puddles(W,H,tt,n,C,road){const w=wx(tt);if(w.wet<=0)return;
 PUD.forEach(([fx,dy,sz],i)=>{if(road!==(dy>-10))return;const y=H+dy,u=dsAt(y),rx=sz*u*(.3+.7*w.wet)*.95,ry=rx*.22;if(rx<.5)return;const x=W*fx;
  const shape=(k,pad)=>{store.cx.beginPath();for(let a=0;a<=40;a++){const t=a/40*Math.PI*2,rr=1+.17*Math.sin(2*t+i*1.7)+.1*Math.sin(3*t+i)+.04*Math.sin(6*t+i*3);const px=Math.cos(t)*rr*(rx*k+pad),py=Math.sin(t)*rr*(ry*k+pad*.4);const X2=hq(x+px),Y2=hq(y+py);a?store.cx.lineTo(X2,Y2):store.cx.moveTo(X2,Y2)}store.cx.closePath()};
  /* damp halo */
  store.cx.save();shape(1.35,.6);store.cx.fillStyle='rgba(15,18,26,'+(.22*w.wet)+')';store.cx.fill();store.cx.restore();
  /* water: mirrors the sky (brighter towards the far edge), with dark reflections of what stands above it */
  store.cx.save();shape(1,0);store.cx.clip();
  const top=hq(y-ry*1.4),bot=hq(y+ry*1.4),g=store.cx.createLinearGradient(0,top,0,bot);g.addColorStop(0,lerp(C.b,'#ffffff',.15));g.addColorStop(.55,lerp(C.a,'#5a6478',.35));g.addColorStop(1,lerp(C.a,'#1a1e28',.55));
  store.cx.globalAlpha=.88;store.cx.fillStyle=g;store.cx.fillRect(hq(x-rx*1.4),top,hq(rx*2.8),bot-top);
  store.cx.globalAlpha=.2;for(let k=0;k<2;k++){const bx=x-rx*.6+k*rx*.8+((i*7+k*3)%5)*.3;B('#1a1e28',bx,y-ry*.1,rx*.1,ry*1.4)}
  if(n>.3){store.cx.globalCompositeOperation='lighter';for(let k=0;k<2;k++){const lx2=x-rx*.3+k*rx*.55;store.cx.globalAlpha=.55;store.cx.fillStyle=LG(0,y-ry,0,y+ry,[[0,'#ffe9a8'],[1,'rgba(0,0,0,0)']]);store.cx.fillRect(hq(lx2-.8),hq(y-ry),Math.max(1,hq(1.6)),hq(ry*2))}store.cx.globalCompositeOperation='source-over'}
  store.cx.globalAlpha=.5;B('#ffffff',x-rx*.55,y-ry*.55,rx*.35,Math.max(.3,ry*.12));B('#ffffff',x+rx*.15,y-ry*.3,rx*.15,Math.max(.25,ry*.08));
  if(w.r>0){store.cx.globalAlpha=.65*w.r;store.cx.strokeStyle='#eef4fb';store.cx.lineWidth=1;for(let k=0;k<5;k++){const ph=((tt*1.3+k*.21+i*.13)%1),cxr=x+((k*37+i*11)%10-5)/10*rx*1.4,cyr=y+((k*17+i)%6-3)/6*ry,rr=rx*.35*ph;store.cx.globalAlpha=.65*w.r*(1-ph);store.cx.beginPath();store.cx.ellipse(hq(cxr),hq(cyr),Math.max(1,hq(rr)),Math.max(1,hq(rr*.25)),0,0,Math.PI*2);store.cx.stroke()}}
  store.cx.restore();
  /* thin bright rim on the far edge */
  store.cx.save();shape(1,0);store.cx.strokeStyle='rgba(255,255,255,'+(.18*w.wet)+')';store.cx.lineWidth=1;store.cx.stroke();store.cx.restore()})}
export function weather(W,H,tt,n,C,HZ,AP0){const w=wx(tt),r=w.r;if(!store.RM)setRain(r,w.heavy);
 const fog=store.skyT<.12?Math.min(1,(store.skyT<0?(store.skyT+.2)/.2:1-store.skyT/.12)):0;
 if(fog>0){store.cx.save();store.cx.globalAlpha=.35*fog;BG([[0,'rgba(255,255,255,0)'],[.5,lerp('#e9edf2',C.b,.4)],[1,'rgba(255,255,255,0)']],0,HZ-18,W,AP0-HZ+30);store.cx.restore()}
 /* wet sheen on the ground while it is wet */
 if(w.wet>0){store.cx.save();store.cx.globalAlpha=.14*w.wet;B('#1a2030',0,AP0,W,H-AP0);store.cx.restore();
  if(!store.MOB&&!relightOn())[[W*.3,AP0+8],[W*.555,AP0+8]].forEach(([x,y])=>{store.cx.save();store.cx.globalCompositeOperation='lighter';store.cx.globalAlpha=(.12+.25*n)*w.wet;store.cx.fillStyle=LG(0,y,0,H,[[0,'#fff1c8'],[1,'rgba(0,0,0,0)']]);store.cx.fillRect(hq(x-1.8),hq(y),hq(3.6),hq(H-y));store.cx.restore()})}
 if(r<=0)return;
 store.cx.save();store.cx.globalAlpha=.25*r;BG([[0,'#3a4250'],[1,'rgba(40,46,56,0)']],0,0,W,H*.6);store.cx.restore();
 if(store.NATIVE_FX)return; /* con Phaser, la lluvia, las salpicaduras y los rayos los dibuja Phaser */
 const drops=w.heavy?320:140,len=w.heavy?7:4.5;
 store.cx.save();store.cx.globalAlpha=(w.heavy?.45:.32)*Math.min(1,r*1.6);store.cx.strokeStyle=n>.3?'#9fb3d0':'#d9e2ee';store.cx.lineWidth=Math.max(1,store.HU*.35);store.cx.beginPath();
 for(let i=0;i<drops;i++){const x=((i*73.3+tt*(w.heavy?90:55))%(W+40))-20,y=((i*41.7+tt*(w.heavy?240:160))%(H+20))-10;store.cx.moveTo(hq(x),hq(y));store.cx.lineTo(hq(x-(w.heavy?2.4:1.2)),hq(y+len))}store.cx.stroke();store.cx.restore();
 store.cx.save();store.cx.globalAlpha=.4*r;store.cx.fillStyle='#e6eef8';for(let i=0;i<(w.heavy?40:18);i++){const x=(i*97+Math.floor(tt*8)*31)%W,y=AP0+4+(i*23+Math.floor(tt*8)*7)%(H-AP0-6);store.cx.fillRect(hq(x),hq(y),Math.max(1,hq(.8)),1)}store.cx.restore();
 /* lightning in night downpours */
 if(w.heavy&&n>.3){const lp=(tt*10)%137,flash=lp<1.2?1-lp/1.2:0;if(flash>0){store.cx.save();store.cx.globalAlpha=.35*flash;B('#dfe6ff',0,0,W,H);store.cx.restore();
   const bx=W*(.15+((Math.floor(tt*10/137))*37%70)/100);store.cx.save();store.cx.globalAlpha=flash;store.cx.strokeStyle='#f4f6ff';store.cx.lineWidth=Math.max(1,store.HU*.6);store.cx.beginPath();let px2=bx,py2=4;store.cx.moveTo(hq(px2),hq(py2));for(let k=0;k<6;k++){px2+=((k*13)%7)-3;py2+=(HZ-30)/6;store.cx.lineTo(hq(px2),hq(py2))}store.cx.stroke();store.cx.restore()}}}


/* plates: yellow for private cars, white for public service (taxis, buses, freight) */
export function plate(x,y,u,pub){B(pub?'#f4f4f4':'#f2c400',x-.9*u,y,1.8*u,.55*u);B('#1b1b1b',x-.7*u,y+.18*u,1.4*u,.18*u)}
/* cars on the service road: private cars, yellow taxis, SUVs and pickups */
export function carHD(x,gy,dir,type,col,n,tt){const u=upmAt(gy),L=(type==='suv'?4.6:type==='pick'?5.2:type==='taxi'?3.7:4.4)*u,h=(type==='suv'?1.75:1.45)*u,x0=x-L/2,f=dir>0;
 shd(x,gy,L*.55,.6*u,.4);
 const body=type==='taxi'?'#f2c400':col;
 store.cx.fillStyle=LG(0,gy-h,0,gy,[[0,lt(body,.18)],[.6,body],[1,dk(body,.3)]]);store.cx.beginPath();
 const nose=f?x0+L:x0,tail=f?x0:x0+L,s2=f?1:-1;
 store.cx.moveTo(hq(tail),hq(gy-.45*u));store.cx.lineTo(hq(tail),hq(gy-h*.62));
 if(type==='pick'){store.cx.lineTo(hq(tail+s2*L*.42),hq(gy-h*.62));store.cx.lineTo(hq(tail+s2*L*.46),hq(gy-h));store.cx.lineTo(hq(tail+s2*L*.72),hq(gy-h));}
 else{store.cx.lineTo(hq(tail+s2*L*.16),hq(gy-h*.66));store.cx.lineTo(hq(tail+s2*L*.3),hq(gy-h));store.cx.lineTo(hq(tail+s2*(type==='suv'?.82:.66)*L),hq(gy-h));}
 store.cx.lineTo(hq(nose-s2*L*.12),hq(gy-h*.62));store.cx.lineTo(hq(nose),hq(gy-h*.55));store.cx.lineTo(hq(nose),hq(gy-.45*u));store.cx.closePath();store.cx.fill();
 const wx0=type==='pick'?tail+s2*L*.48:tail+s2*L*.32,wx1=tail+s2*(type==='suv'?.8:type==='pick'?.7:.64)*L;const gl=n>.3?'#2a3550':'#7fa8c8';
 store.cx.fillStyle=gl;store.cx.beginPath();store.cx.moveTo(hq(wx0),hq(gy-h*.66));store.cx.lineTo(hq(wx0+s2*.3*u),hq(gy-h*.93));store.cx.lineTo(hq(wx1-s2*.3*u),hq(gy-h*.93));store.cx.lineTo(hq(wx1+s2*.25*u),hq(gy-h*.66));store.cx.fill();
 B(dk(body,.35),(wx0+wx1)/2-.12*u,gy-h*.95,.24*u,h*.3);B(dk(body,.25),Math.min(x0,x0+L)+L*.05,gy-h*.42,L*.9,.12*u);
 [tail+s2*L*.2,nose-s2*L*.2].forEach(wx2=>{B('#141414',wx2-.55*u,gy-1.1*u,1.1*u,1.1*u);B('#8a8e99',wx2-.25*u,gy-.8*u,.5*u,.5*u)});
 B(f?'#fff6c8':'#ff3b3b',nose-(f?.3*u:0),gy-h*.55,.3*u,.25*u);B(f?'#ff3b3b':'#fff6c8',tail-(f?0:.3*u),gy-h*.55,.3*u,.25*u);
 plate(tail+s2*.1*u,gy-.8*u,u*.5,type==='taxi');
 if(type==='taxi'){B('#f4f4f4',x-.6*u,gy-h-.35*u,1.2*u,.35*u);B('#1b1b1b',x-.45*u,gy-h-.28*u,.9*u,.12*u);for(let k=0;k<5;k++)B(k%2?'#1b1b1b':'#f2c400',x0+L*.1+k*L*.16,gy-h*.42,L*.16,.14*u)}
 if(n>.3){glow(nose,gy-h*.5,5,'#fff6c8',.8);store.cx.save();store.cx.globalCompositeOperation='lighter';store.cx.globalAlpha=.12;store.cx.fillStyle='#fff6c8';store.cx.beginPath();store.cx.moveTo(hq(nose),hq(gy-h*.5));store.cx.lineTo(hq(nose+s2*24),hq(gy-h*.5-2));store.cx.lineTo(hq(nose+s2*24),hq(gy+1));store.cx.fill();store.cx.restore();glow(tail,gy-h*.5,2.5,'#ff3b3b',.8)}}
/* refrigerated flower truck (cooling unit on the front of the box), side view and front view */
export function reeferSide(x,gy,dir,n,tt,doorsOpen){const u=upmAt(gy),L=9*u,bh=3*u,ch=2.5*u,f=dir>0,x0=x-L/2,s2=f?1:-1;
 shd(x,gy,L*.55,.7*u,.45);
 const bx0=f?x0:x0+L*.27,bw=L*.73,cbx=f?x0+L*.74:x0;
 BG([[0,'#ffffff'],[.85,'#e4e8ee'],[1,'#c9ccd3']],bx0,gy-1*u-bh,bw,bh);B('#c9ccd3',bx0,gy-1*u-bh,bw,.2*u);
 B('#2e7d4f',bx0,gy-1*u-bh*.34,bw,.3*u);B('#c62828',bx0,gy-1*u-bh*.26,bw,.12*u);
 const lx=bx0+bw*.06,ly=gy-1*u-bh*.4;[[0,'#d8334a',.95],[.55,'#f2c84b',1.15],[1.1,'#ef7aa0',.9]].forEach(([o,c,hh])=>{B('#3d8b4f',lx+o*u+.22*u,ly-hh*u,.12*u,hh*u);B(c,lx+o*u,ly-hh*u-.45*u,.55*u,.5*u);B(dk(c,.25),lx+o*u+.18*u,ly-hh*u-.45*u,.18*u,.5*u)});B('#3d8b4f',lx+.3*u,ly-.45*u,.8*u,.22*u);
 {const ts=bw*.5/24;ptext('FLORES',bx0+bw*.26,gy-1*u-bh*.85,'#2e7d4f',ts);const t2=bw*.5/(4*13);ptext('CADENA DE FRIO',bx0+bw*.26,gy-1*u-bh*.85+6*ts,'#3e7fb8',t2)}
 const ru=f?bx0+bw-.2*u:bx0-1*u;BG([[0,'#5d636f'],[1,'#2b2f36']],ru,gy-1*u-bh*.95,1.2*u,bh*.55);for(let k=0;k<3;k++)B('#1b1b1b',ru+.15*u,gy-1*u-bh*.9+k*.4*u,.9*u,.15*u);if(Math.floor(tt*6)%2)B('#5fbf75',ru+.4*u,gy-1*u-bh*.42,.3*u,.2*u);
 store.cx.fillStyle=LG(0,gy-1*u-ch,0,gy,[[0,'#ffffff'],[1,'#c9ccd3']]);store.cx.beginPath();const cbw=L*.26,nose=f?cbx+cbw:cbx;store.cx.moveTo(hq(cbx),hq(gy-.9*u));store.cx.lineTo(hq(cbx),hq(gy-1*u-ch));store.cx.lineTo(hq(nose-s2*cbw*.35),hq(gy-1*u-ch));store.cx.lineTo(hq(nose),hq(gy-1*u-ch*.45));store.cx.lineTo(hq(nose),hq(gy-.9*u));store.cx.closePath();store.cx.fill();
 B(n>.3?'#2a3550':'#7fa8c8',f?cbx+cbw*.45:cbx+cbw*.1,gy-1*u-ch*.92,cbw*.42,ch*.38);B('#1b1b1b',f?nose-.25*u:nose,gy-1*u-ch*.4,.25*u,ch*.4);B('#c62828',cbx,gy-1*u-ch*.18,cbw,.15*u);
 B('#3a3a3a',x0,gy-1.05*u,L,.3*u);[f?x0+L*.12:x0+L*.88,f?x0+L*.24:x0+L*.76,f?x0+L*.86:x0+L*.14].forEach(wx2=>{B('#141414',wx2-.6*u,gy-1.2*u,1.2*u,1.2*u);B('#9aa0aa',wx2-.25*u,gy-.85*u,.5*u,.5*u)});
 for(let k=0;k<4;k++)B('#f2b84b',bx0+bw*(.1+k*.27),gy-1.15*u,.25*u,.18*u);
 plate(f?x0+.3*u:x0+L-.3*u,gy-1.6*u,u*.55,true);
 if(doorsOpen){const rx=f?x0:x0+L;B('#2b2f36',rx-(f?0:.3*u),gy-1*u-bh,.3*u,bh)}
 if(n>.3){glow(nose,gy-1.6*u,5,'#fff6c8',.8);glow(f?x0:x0+L,gy-1.6*u,2.5,'#ff3b3b',.8);store.cx.save();store.cx.globalCompositeOperation='lighter';store.cx.globalAlpha=.12;store.cx.fillStyle='#fff6c8';store.cx.beginPath();store.cx.moveTo(hq(nose),hq(gy-1.6*u));store.cx.lineTo(hq(nose+s2*30),hq(gy-3.5*u));store.cx.lineTo(hq(nose+s2*30),hq(gy+1));store.cx.fill();store.cx.restore()}}
export function reeferFront(x,gy,n,tt,lightsOn){const u=upmAt(gy)*1.55,Wd=2.5*u,bh=3.9*u,ch=2.6*u,x0=x-Wd/2;shd(x,gy,Wd*.7,.5*u,.45);
 BG([[0,'#ffffff'],[1,'#d7dbe2']],x0,gy-bh-.9*u,Wd,bh*.45);BG([[0,'#5d636f'],[1,'#2b2f36']],x0+Wd*.2,gy-bh-.7*u,Wd*.6,bh*.3);for(let k=0;k<3;k++)B('#1b1b1b',x0+Wd*.25,gy-bh-.6*u+k*.32*u,Wd*.5,.12*u);if(Math.floor(tt*6)%2)B('#5fbf75',x0+Wd*.7,gy-bh-.62*u,.25*u,.18*u);
 BG([[0,'#ffffff'],[1,'#c9ccd3']],x0+.05*u,gy-ch-.9*u,Wd-.1*u,ch);B(n>.3?'#2a3550':'#6f98b8',x0+.25*u,gy-ch-.7*u,Wd-.5*u,ch*.36);B('rgba(255,255,255,.35)',x0+.3*u,gy-ch-.66*u,Wd*.3,.12*u);B('#1b1b1b',x+-.05*u,gy-ch-.3*u,.1*u,ch*.3);
 B('#1b1b1b',x0+Wd*.22,gy-ch*.45-.9*u,Wd*.56,ch*.22);for(let k=0;k<4;k++)B('#5d636f',x0+Wd*.24,gy-ch*.43-.9*u+k*.14*u,Wd*.52,.06*u);B('#c9ccd3',x-.25*u,gy-ch*.36-.9*u,.5*u,.18*u);
 [x0+.2*u,x0+Wd-.6*u].forEach(lx=>{B(lightsOn?'#fff6c8':'#e9edf2',lx,gy-ch*.3-.9*u,.4*u,.28*u);if(lightsOn)glow(lx+.2*u,gy-ch*.3-.8*u,6,'#fff6c8',.9)});
 B('#3a3a3a',x0-.05*u,gy-1*u,Wd+.1*u,.35*u);plate(x,gy-.95*u,u*.6,true);B('#141414',x0-.1*u,gy-.9*u,.5*u,.9*u);B('#141414',x0+Wd-.4*u,gy-.9*u,.5*u,.9*u);
 B('#f2b84b',x0,gy-ch-.95*u,.2*u,.12*u);B('#f2b84b',x0+Wd-.2*u,gy-ch-.95*u,.2*u,.12*u)}
/* the truck yard: entrance gate with guard booth and barrier, dock bays */
export function truckYard(W,H,C,n,tt,X1,barrier){const y0=H-21,y1=H-10.4;BG([[0,dk(C.ap,.12)],[1,dk(C.ap,.05)]],-8,y0,X1+14,y1-y0);
 const dx=CFG.doorX||X1*.5;for(let k=-2;k<=2;k++){const bx=dx+k*X1*.19;B('#f2c84b',bx-6,y0+.3,.5,y1-y0-.6);B('#f2c84b',bx+6,y0+.3,.5,y1-y0-.6)}
 for(let x=-6;x<X1;x+=4)B('rgba(0,0,0,.06)',x,y0,.4,y1-y0);B('#9aa0aa',-8,y1-.6,dx-5+8,.9);B('#9aa0aa',dx+5,y1-.6,X1+14-dx-5,.9);B('#c9ccd3',-8,y1-.6,dx-5+8,.25);B('#c9ccd3',dx+5,y1-.6,X1+14-dx-5,.25);for(let k=0;k<3;k++)B('rgba(255,255,255,.55)',dx-4+k*3,y1+.6,1.6,1.4);
 B('#3a3f48',dx+.5,y0+1,.4,1.2)}
export function gateBooth(W,H,n,barrier){const dx=CFG.doorX||W*.27*.5,gx=dx+7.5,gy=H-10.4;B('#e9edf2',gx-1,gy-6,5,6);B('#c9ccd3',gx-1.4,gy-6.6,5.8,.8);B(n>.3?'#f2d27a':'#7fa8c8',gx-.2,gy-4.8,3.4,2);if(n>.3)glow(gx+1.5,gy-4,6,'#f2d27a',.5);person(gx+1.4,gy-.5,'sup','n',0,false);
 const ang=barrier*1.35,px=gx-1.4,py=gy-2.6;store.cx.save();store.cx.translate(hq(px),hq(py));store.cx.rotate(ang);for(let k=0;k<6;k++){store.cx.fillStyle=k%2?'#ffffff':'#c62828';store.cx.fillRect(-hq(2+k*2.1),-Math.max(1,hq(.25)),hq(2),Math.max(1,hq(.5)))}store.cx.restore();B('#3a3f48',px-.4,py-.4,1,2.6);
 B('#2b2735',gx+3.6,gy-9.6,10.4,3.4);ptext('PORTERIA 3',gx+4.2,gy-8.9,'#f2c84b',.5)}
export function drawOutdoor(tt){if(store.CINE_SKY!=null)setSky(store.CINE_SKY);else if(store.SKYCYC)setSky(skyCycle(tt));const W=store.SW/store.RS,H=store.SH/store.RS,C=skyCol(),n=C.n;store.OH=H;
 const HZ=H-78,RW0=H-72,RW1=H-58,AP0=H-52,RD=H-10;
 /* sky */
 BG([[0,C.a],[.7,C.b],[1,lt(C.b,.25)]],0,0,W,HZ+1);
 if(n>.3){store.cx.globalAlpha=(n-.3)*1.4;for(let i=0;i<60;i++){const sx=(i*137.5)%W,sy=(i*71.3)%(HZ*.8);if((tt*2+i)%7>.4)R('#fff',sx,sy,1,1)}store.cx.globalAlpha=1}
 /* sun: rises behind the eastern hills (in front of us), climbs and leaves the view by late morning */
 if(store.skyT>=0&&store.skyT<.5){const sk=store.skyT/.45,sunX=W*(.58+.12*sk),sunY=HZ-24-sk*(HZ+12);glow(sunX,sunY,55,'#ffe2a8',.32*(1-sk*.4));glow(sunX,sunY,16,'#fff4cc',.65);store.cx.fillStyle=sk<.2?'#ffd59a':'#fffbea';store.cx.beginPath();store.cx.arc(hq(sunX),hq(sunY),Math.max(2,hq(4.8)),0,Math.PI*2);store.cx.fill()}
 if(store.skyT>.75&&store.skyT<=1&&store.SKYCYC&&store.SKYP>=255)glow(W*.5,HZ-8,W*.55,'#ffb0b8',.14*Math.min(1,(store.skyT-.75)*6)*(1-Math.max(0,(store.skyT-.95)*20)));
 /* moon: rises over the hills at dusk and crosses the sky during the night */
 {const P=store.SKYCYC?(store.SKYP>=255?store.SKYP-255-45:store.SKYP<140?store.SKYP:-99):(store.skyT>=.97?100:-99);if(P>-50){const m=(P+45)/185,mx2=W*(.2+.25*m),my2=HZ-22-m*(HZ-30);glow(mx2,my2,22,'#cfd8ff',.18);store.cx.fillStyle='#eef0f8';store.cx.beginPath();store.cx.arc(hq(mx2),hq(my2),Math.max(2,hq(3.8)),0,Math.PI*2);store.cx.fill();store.cx.fillStyle='rgba(180,186,210,.5)';[[-1,-.8,1],[1.2,.6,.8],[-.2,1.4,.6]].forEach(([a2,b2,r])=>{store.cx.beginPath();store.cx.arc(hq(mx2+a2),hq(my2+b2),Math.max(1,hq(r)),0,Math.PI*2);store.cx.fill()})}}
 for(let i=0;i<5;i++){const cw=[24,34,18,28,40][i],cy=[12,24,8,30,18][i]*(HZ/80),sp=[3,2,4,2.5,1.6][i];const x=((tt*sp+i*W/3.3)%(W+80))-50,a=.92-n*.55;cloud(x,cy,cw,a,n)}
 {const oc=wx(tt).cloud;if(oc>0){store.cx.save();store.cx.globalAlpha=.45*oc;BG([[0,lerp('#5a6270',C.a,n*.5)],[1,'rgba(90,98,112,0)']],0,0,W,HZ*.9);store.cx.restore();for(let i=0;i<8;i++){const x=((tt*1.2+i*W/6.5)%(W+120))-60,y=5+((i*13)%5)*4.5;cloud(x,y,44+(i%3)*14,.85*oc,n,.75);cloud(x+20,y+4,36,.7*oc,n,.9)}}}
 const bt=tt%40;if(bt<14){for(let i=0;i<4;i++){const bx=-10+bt*(W+20)/14+(i%2)*5-i*3,by=HZ*.35+i*3+(i%2)*2;const up=Math.floor(tt*6+i)%2;R('#2b2733',bx,by,1,1);R('#2b2733',bx-1,by-up,1,1);R('#2b2733',bx+1,by-up,1,1)}}
 /* mountains + city */
 const M=mountains(W);
 for(let x=0;x<W;x++){R(C.m1,x,HZ-M.a[x]-6,1,M.a[x]+6);B(lt(C.m1,.12),x,HZ-M.a[x]-6,1,.6)}
 for(let x=0;x<W;x+=1){const a=M.a[x],f=(Math.sin(x*.05)+Math.sin(x*.021+1.3)*.8+Math.sin(x*.13)*.3+2.1)/4.2,fh=a*(.25+.4*f);B(lerp(C.m1,'#33503f',.28-n*.18),x,HZ-6-fh,1,fh);B(lerp(C.m1,'#2a4434',.2-n*.12),x,HZ-6-fh*.45,1,fh*.45)}
 for(let k=0;k<5;k++){const cxp=((k*W*.27+tt*(.6+k*.15))%(W+80))-40,cy=HZ-M.a[Math.max(0,Math.min(M.a.length-1,Math.round(cxp)))]*.55-6;store.cx.save();store.cx.globalAlpha=(.22-n*.12)*(k%2?.8:1);BG([[0,'rgba(255,255,255,0)'],[.5,lerp('#ffffff',C.b,.3)],[1,'rgba(255,255,255,0)']],cxp-30,cy-2,60,4,false);store.cx.restore()}
 const mx=Math.round(W*.68),my=HZ-M.a[mx]-6;B('#e9e6dc',mx-1.6,my-2.6,3.2,2.6);B('#c9c3b2',mx-.3,my-4,.6,1.4);if(n>.3){glow(mx,my-1.5,7,'#fff6e0',.8);B('#fff6e0',mx-1.6,my-2.6,3.2,2.6)}
 store.cx.globalAlpha=.3-n*.2;BG([[0,'rgba(255,255,255,0)'],[1,lt(C.b,.4)]],0,HZ-60,W,60);store.cx.globalAlpha=1;
 drawCity(M,W,HZ,C,n,tt);
 for(let x=0;x<W;x++){const tb=3+M.b[x]*.25;R(C.m2,x,HZ-tb+2,1,tb);if((x*5)%3===0)B(dk(C.m2,.15),x,HZ-tb+1.4,1,1.2)}
 store.cx.globalAlpha=.35-n*.25;BG([[0,'rgba(255,255,255,0)'],[1,lt(C.b,.35)]],0,HZ-40,W,40);store.cx.globalAlpha=1;
 /* far grass, passenger terminal, tower */
 R(C.g,0,HZ,W,6);for(let x=1;x<W;x+=3.3)B(dk(C.g,.12),x,HZ+1+(x*7)%4,1,.6);
 /* passenger terminal (about 25 m), seen from the airside, with its apron, gates and jet bridges */
 const PT0=Math.round(W*.56),PT1=Math.round(W*.985),ptw=PT1-PT0,TH=15,TT2=HZ-TH;
 BG([[0,dk(C.ap,.08)],[1,C.ap]],PT0-8,HZ,ptw+16,5.5);
 B(dk(lerp(C.bl,'#8a929c',.3),.1),PT0+ptw*.08,TT2-5,ptw*.84,6);for(let x=PT0+ptw*.1;x<PT0+ptw*.9;x+=3)B(n>.4?'#f2d27a':'#9fb3c4',x,TT2-3.6,1.4,1.2);
 B('#5a6470',PT0+ptw*.2,TT2-7,ptw*.05,2.4);B('#5a6470',PT0+ptw*.6,TT2-7,ptw*.04,2);
 const gl=n>.4?[[0,'#3a3020'],[.5,'#8a6a30'],[1,'#f2c86a']]:[[0,lt(C.b,.3)],[.45,'#8fc0de'],[1,'#3f7aa6']];BG(gl,PT0,TT2+3,ptw,TH-5);
 store.cx.globalAlpha=.25;for(let k=0;k<9;k++){const rx=PT0+((k*53+tt*1.5)%ptw);BG([[0,'rgba(255,255,255,.6)'],[1,'rgba(255,255,255,0)']],rx,TT2+3,6,TH-5,false)}store.cx.globalAlpha=1;
 B(n>.4?'#c9a24a':'#5d7f9a',PT0,TT2+3+(TH-5)*.48,ptw,.5);
 for(let x=PT0;x<PT1;x+=2.2)B(lerp('#d9dee4',C.bl,.3),x,TT2+3,.35,TH-5);
 for(let k=0;k<14;k++){const px=PT0+((k*37+tt*(k%2?3:-2.4))%ptw+ptw)%ptw;B(n>.4?'#3a2a1a':'#2b3d52',px,HZ-4.4,.7,1.6)}
 BG([[0,'#7a828c'],[1,'#4b525c']],PT0,HZ-2,ptw,2);for(let x=PT0+3;x<PT1;x+=9)B('#3a3f48',x,HZ-2,.8,2);
 const na=7,aw=ptw/na;for(let k=0;k<na;k++){const x0=PT0-1+k*aw,x1=x0+aw+.4;store.cx.fillStyle=LG(0,TT2-1,0,TT2+4,[[0,'#ffffff'],[.6,lt(C.bl,.1)],[1,dk(C.bl,.2)]]);store.cx.beginPath();store.cx.moveTo(hq(x0),hq(TT2+3.4));store.cx.quadraticCurveTo(hq((x0+x1)/2),hq(TT2-2.4),hq(x1),hq(TT2+3.4));store.cx.lineTo(hq(x1),hq(TT2+4.2));store.cx.quadraticCurveTo(hq((x0+x1)/2),hq(TT2-.8),hq(x0),hq(TT2+4.2));store.cx.fill();
  B(dk(C.bl,.3),x1-.3,TT2+3,.6,1.4);if(k%2===0)B('rgba(255,255,255,.7)',x0+aw*.42,TT2-.6,aw*.16,.4)}
 B(dk(C.bl,.25),PT0-1,TT2+4.2,ptw+2,.6);
 const sg2='EL DORADO',sgx=PT0+ptw*.06;ptext(sg2,sgx,TT2-10,n>.4?'#f2b84b':'#24476e',1);if(n>.4)glow(sgx+18,TT2-8,20,'#f2b84b',.25);for(let k=0;k<4;k++)B('#6b6f78',sgx+3+k*10,TT2-5,.4,2.4);
 /* gates: bridges and parked aircraft in different liveries */
 [[.14,'#c8102e'],[.38,'#3e7fb8'],[.62,'#1f7a5a'],[.86,'#e0577a']].forEach(([k,tail],gi)=>{const gx=PT0+ptw*k;
  for(let y=HZ+.4;y<HZ+5.4;y+=1.2)B('#f2b84b',gx-6+(y-HZ)*1.6,y,1.2,.3);
  drawPlane(gx-4,HZ+4.3,.2,tail,1,0,0);
  store.cx.fillStyle=LG(0,HZ-7,0,HZ-4,[[0,'#d7dbe2'],[1,'#9aa0aa']]);store.cx.beginPath();store.cx.moveTo(hq(gx-6),hq(HZ-7.4));store.cx.lineTo(hq(gx+2.6),hq(HZ-3.2));store.cx.lineTo(hq(gx+2.6),hq(HZ-1.6));store.cx.lineTo(hq(gx-6),hq(HZ-5.4));store.cx.fill();
  B('#7a808b',gx-6.6,HZ-7.6,1.6,7.6);B('#6b6f78',gx+.8,HZ-1.6,.6,2.2);B('#1b1b1b',gx+.4,HZ+.4,1.4,.8);B('rgba(255,255,255,.6)',gx-5.6,HZ-7,6,.3);
  if(gi===1){B('#f2b84b',gx+9,HZ+2.6,2.4,1.4);B('#c9ccd3',gx+5,HZ+2.8,3.4,1.2);B('#c9ccd3',gx+1.2,HZ+2.8,3.4,1.2)}
  if(gi===2){B('#e9edf2',gx+12,HZ+1.6,5,2.2);B('#3e7fb8',gx+16.4,HZ+1.6,1.6,2.2);B('#1b1b1b',gx+12.6,HZ+3.6,1,.8);B('#1b1b1b',gx+16,HZ+3.6,1,.8)}});
 for(let k=0;k<3;k++){const lx2=PT0+ptw*(.26+k*.24);B('#8a8e99',lx2,HZ-12,.5,16);B('#dfe2e7',lx2-1.2,HZ-12.6,2.9,.8);if(n>.3)glow(lx2+.2,HZ-12,6,'#ffe9a8',.5)}
 if(n>.4)glow(PT0+ptw/2,HZ-6,ptw*.5,'#f2d27a',.15);
 /* control tower, about 60 m: shaft, cab with tilted glass, antenna */
 const TX=Math.round(W*.52),TT=HZ-40;shd(TX+2,HZ,7,1,.25);BG([[0,'#eef0f3'],[1,'#a9aeb8']],TX,TT+6,3.6,40-6,false);B('#c3c8d0',TX-1,TT+16,5.6,1);B('#c3c8d0',TX-1,TT+26,5.6,1);
 BG([[0,'#dfe2e7'],[1,'#9aa0aa']],TX-3.6,TT+4,10.8,2.4,false);BG([[0,n>.4?'#f2d27a':'#bfe6f7'],[1,n>.4?'#c9a227':'#5f9fc4']],TX-4.2,TT,12,4);for(let k=0;k<5;k++)B('rgba(40,50,60,.5)',TX-3.6+k*2.4,TT,.5,4);
 B('#8a8e99',TX-4.8,TT-1,13.2,1.2);B('#6b6f78',TX+1.4,TT-7,.8,6);if(Math.floor(tt*1.5)%2){B('#ff3b3b',TX+1.3,TT-8,1,1);glow(TX+1.8,TT-7.5,3,'#ff3b3b',.6)}
 const rd=Math.floor(tt*3)%4;B('#9aa0aa',TX+(rd<2?-2.5:3.5),TT-3,2.4,.8);if(n>.4)glow(TX+2,TT+2,10,'#f2d27a',.4);
 /* runway */
 R(C.g,0,RW0-6,Math.round(W*.56)-8,6);R(C.g,Math.round(W*.985)+8,RW0-6,W,6);
 BG([[0,'#55545c'],[1,'#3f3e46']],0,RW0,W,RW1-RW0);B('#6a6972',0,RW0,W,.6);for(let x=6;x<W;x+=31)B('rgba(0,0,0,.18)',x,RW0+2+(x%5),7,.5);
 for(let x=(tt*0)%24;x<W;x+=24)R('#eee',x,RW0+6,10,1);
 for(let x=4;x<W;x+=14){const on=n>.15;R(on?'#ffe08a':'#d9d4c9',x,RW0+1,1,1);R(on?'#ffe08a':'#d9d4c9',x,RW1-2,1,1);if(on){glow(x+.5,RW0+1.5,3,'#ffd060',.5*n);glow(x+.5,RW1-1.5,3,'#ffd060',.5*n)}}
 if(n>.15){const rab=Math.floor(tt*10)%8;R('#fff',W-4-rab*5,RW0+6,2,1)}
 /* windsock */
 const WX=Math.round(W*.47);R('#ddd',WX,RW1-8,1,13);const sw=Math.sin(tt*2)*1.2;for(let i=0;i<6;i++)R(i%2?'#fff':'#f07a2b',WX+1+i,RW1-8+Math.round(sw*i/5),1,2);
 R(C.g,0,RW1,W,AP0-RW1);for(let x=2;x<W;x+=2.7)B(dk(C.g,.14),x,RW1+1+(x*13)%(AP0-RW1-2),1.2,.6);[[W*.12,'B'],[W*.27,'C'],[W*.8,'D']].forEach(([sx2,l])=>{const sy=RW1+2.4;B('#1b1b1b',sx2-.4,sy,.6,2);B('#1b1b1b',sx2-4,sy-3.4,8,3.6);B('#f2c84b',sx2-3.6,sy-3,3.6,2.8);ptext(l,sx2-3.2,sy-2.8,'#1b1b1b',.5);ptext(l,sx2+.5,sy-2.8,'#f2c84b',.5);if(n>.3)glow(sx2,sy-1.6,4,'#f2c84b',.4)});BG([[0,'#4b4a52'],[1,dk(C.ap,.1)]],W*.3,RW1,W*.44,AP0-RW1);for(let x=W*.3;x<W*.74;x+=6)B('#f2c84b',x,(RW1+AP0)/2,3,.4);B('#2b3a2a',W*.3,RW1,.6,AP0-RW1);B('#2b3a2a',W*.74,RW1,.6,AP0-RW1);
 /* hero plane timing */
 const SHIFT=stage.classList.contains('shift'),HT=tt%66,hp=SHIFT?heroShift(tt,W,H):heroState(HT,W,H);store.lastHT=HT;
 const bp=bgPlane(tt%66,W,H);
 if(bp)drawPlane(bp.x,bp.gy,bp.s,'#3e7fb8',bp.gear,0,bp.ang);
 if(hp&&hp.gy<AP0)drawHero(hp,tt);
 /* apron */
 BG([[0,dk(C.ap,.08)],[1,lt(C.ap,.07)]],0,AP0,W,RD-AP0);R(lerp(C.ap,'#000000',.12),0,AP0,W,1);apronDetail(W,H,AP0,RD,C,n,tt);puddles(W,H,tt,n,C,false);
 const CT1=Math.round(W*.27);
 /* supervisor walking with clipboard */
 const sp2=tt%24,sa=W*.32,sb=W*.56;let sx;if(sp2<8)sx=sa+(sb-sa)*sp2/8;else if(sp2<12)sx=sb;else if(sp2<20)sx=sb-(sb-sa)*(sp2-12)/8;else sx=sa;
 const walking=sp2<8||(sp2>=12&&sp2<20);person(sx,AP0+9,'sup',walking?'sup':'sup',walking?Math.floor(tt*6)%4:0,sp2>=12&&sp2<20);
 /* hero near */
 [W*.3,W*.555].forEach(mx=>{const lh=25*upmAt(AP0+8);shd(mx,AP0+8,4,.8,.3);BG([[0,'#c9ccd3'],[1,'#8a8e99']],mx-.4,AP0+8-lh,.9,lh,false);BG([[0,'#5d636f'],[1,'#3a3f48']],mx-3,AP0+8-lh-1.6,6.9,1.8);for(let k=0;k<4;k++)B(n>.2?'#fff3c4':'#dfe2e7',mx-2.6+k*1.6,AP0+8-lh+.2,1.1,.5);if(n>.2)glow(mx+.4,AP0+8-lh,10,'#ffe9a8',.5*n)});
 if(!SHIFT&&hp)standMarks(W,H,hp,HT,tt);
 const S2Y=H-38;if(hp&&hp.gy>=AP0&&hp.gy<S2Y)drawHero(hp,tt);
 if(!SHIFT){stand2(W,H,tt,n);patrol(W,H,tt,n)}
 if(hp&&hp.gy>=AP0&&hp.gy>=S2Y)drawHero(hp,tt);
 if(!SHIFT&&hp)followMe(W,H,hp,HT,tt,n);
 if(hp&&hp.held)ptext('HELD',hp.x+60,hp.gy-48,Math.floor(tt*2)%2?'#ff5a4b':'#ffffff',2);
 if(SHIFT){shiftOps(W,H,tt);if(stage.classList.contains('ops'))drawOpsDesk(W,H,tt);else drawBooth(W,H,tt);return}
 groundOps(HT,W,H,tt,hp);
 /* build-up area beside the warehouse: two workers stacking flower boxes on a pallet */
 {const LY=H-14.5,PILE=CT1+8,PX=CT1+30;drawB(uldImg(6),PILE,LY,0);drawB(uldImg(1+Math.floor(tt/2.2)%12),PX,LY,0);
  for(let j=0;j<2;j++){const ph=(tt+j*3)%6;let x,pose='n',flip=false;
   if(ph<2.5){x=PILE+5+(PX-PILE-10)*ph/2.5;pose='carry'}else if(ph<3){x=PX-5;pose='bend'}else if(ph<5.5){x=PX-5-(PX-PILE-10)*(ph-3)/2.5;flip=true}else{x=PILE+5;pose='bend'}
   person(x,LY+.5,j?'c':'b',pose,Math.floor(tt*8+j*2)%4,flip)}}
 /* truck: arrives on the road, turns in at the gate, reverses up to an open dock door, unloads, pulls out and leaves */
 const tp=tt%40,DX=CFG.doorX||CT1*.5,GATE=CT1+1;let tk=null;
 if(tp<6)tk={v:'s',x:W+40-(W+40-(DX+6))*ease(tp/6),gy:H-3.2,dir:-1};
 else if(tp<7.5)tk={v:tp<6.75?'s':'f',x:DX+6-6*ease((tp-6)/1.5),gy:H-3.2,dir:-1};
 else if(tp<11.5)tk={v:'f',x:DX,gy:H-3.2-(H-3.2-(H-21.6))*ease((tp-7.5)/4)};
 else if(tp<27)tk={v:'f',x:DX,gy:H-21.6,dock:1};
 else if(tp<30.5)tk={v:'f',x:DX,gy:H-21.6+(H-3.2-(H-21.6))*ease((tp-27)/3.5),lt:1};
 else if(tp<31.5)tk={v:tp<31?'f':'s',x:DX,gy:H-3.2,dir:-1};
 else if(tp<37)tk={v:'s',x:DX-(DX+60)*ease((tp-31.5)/5.5),gy:H-3.2,dir:-1};
 const bar=tp>=6.2&&tp<12?Math.min(1,(tp-6.2)/.8):tp>=26.6&&tp<31.5?Math.min(1,(tp-26.6)/.8):tp>=12&&tp<12.8?1-(tp-12)/.8:tp>=31.5&&tp<32.3?1-(tp-31.5)/.8:0;
 truckYard(W,H,C,n,tt,Math.round(W*.27),bar);
 cargoFG(W,H,C,n,tt);
 if(tk&&tk.dock){const u=upmAt(H-21.6);B('#1b1b1b',DX-1.6*u,H-21.6-4.6*u,3.2*u,.5*u);B(Math.floor(tt*2)%2?'#5fbf75':'#3a6a4a',DX+2*u,H-21-7*u,.5*u,.5*u);glow(DX+2.2*u,H-21-6.8*u,3,'#5fbf75',.6)}
 if(tk&&tk.v==='f')reeferFront(tk.x,tk.gy,n,tt,n>.3);
 if(tk&&tk.dock){const k=(tp-11.5)%5;if(k<4){const px=DX+3*upmAt(H-20.5)+Math.min(1,k/1.5)*6;person(px,H-20.5,'c','carry',Math.floor(tt*8)%4,false)}}
 fenceFG(W,H,CT1+8,n);
 gateBooth(W,H,n,bar);
 /* service road: kerb, lanes, traffic */
 BG([[0,'#3a3840'],[1,'#2c2a32']],0,RD,W,H-RD);B('#8a8e99',0,RD,W,.6);/* lane markings are painted on the road: they stay still, only the vehicles move */for(let x=-8;x<W;x+=16)R('#6a6872',x,RD+4.6,8,.6);puddles(W,H,tt,n,C,true);
 B('#5d636f',CT1*.2,RD,CT1*.6,.6);
 {const cars=[[0,11,'sed','#c62828',1],[3,13,'taxi','',-1],[6,9,'suv','#2b2735',1],[2,15,'taxi','',1],[9,12,'pick','#e9edf2',-1],[4,17,'sed','#3e7fb8',-1],[12,19,'hatch','#9aa0aa',1]];
  cars.forEach(([off,per,type,col,dir])=>{const p=(tt+off*3.7)%per,dur=per*.45;if(p<dur){const k=p/dur,gy=dir>0?RD+5.2:RD+8.6;const x=dir>0?-20+(W+40)*k:W+20-(W+40)*k;carHD(x,gy,dir,type==='hatch'?'sed':type,col,n,tt)}})}
 {const bp=(tt+5)%26;if(bp<9)busHD(W+60-(W+120)*bp/9,RD+8.2,-1,n);const mp=(tt+13)%9;if(mp<4)motoHD(-10+(W+20)*mp/4,RD+5.4,1,n,'#c62828');const mp2=(tt+2)%13;if(mp2<5)motoHD(W+10-(W+20)*mp2/5,RD+8,-1,n,'#2b2735')}
 if(tk&&tk.v==='s')reeferSide(tk.x,tk.gy,tk.dir,n,tt,false);
 /* night lights */
 if(n>.2){store.cx.globalAlpha=.12*n;[W*.3,W*.555].forEach(mx=>{store.cx.fillStyle='#ffe9a8';store.cx.beginPath();store.cx.moveTo(mx*store.RS,(AP0+8-25*upmAt(AP0+8))*store.RS);store.cx.lineTo((mx-40)*store.RS,RD*store.RS);store.cx.lineTo((mx+40)*store.RS,RD*store.RS);store.cx.fill()});store.cx.globalAlpha=1}
 /* pigeons on the grass strip */
 if(n<.5)for(let i=0;i<4;i++)bird(pen(),W*(.3+i*.035)+Math.sin(i*7)*4,RW1+4+i%2*1.4,3.2,{t:tt,seed:i,f:i%2?1:-1});
 weather(W,H,tt,n,C,HZ,AP0);
}

/* the tug of the shared library, at the same size the old sprite had */
export function tugHD(x,gy,dir,tt,f){tug(pen(),x,gy,11*f,{f:dir<0?-1:1,carts:0,dist:x,t:tt,seed:3})}
/* HD freighter drawn in the sprite's own 152x42 frame */
export function hdPlane(x,gy,s,tail,gear,door,ang,nose){const pvx=hq(x+85*s),pvy=hq(gy);store.cx.save();store.cx.translate(pvx,pvy);if(ang)store.cx.rotate(ang);
 const NT=store.HDO?skyCol().n*.3:0,D=c=>NT&&typeof c==='string'&&c[0]==='#'?lerp(c,'#20203a',NT):c;tail=D(tail);
 const X=v=>(v-85)*s,Y=v=>(v-39)*s,P=(c,a,b,w,h)=>B(D(c),X(a),Y(b),w*s,h*s),G=(st,a,b,w,h,v)=>BG(st.map(q=>[q[0],D(q[1])]),X(a),Y(b),w*s,h*s,v);
 const poly=(fill,pts)=>{store.cx.fillStyle=D(fill);store.cx.beginPath();pts.forEach(([a,b],i)=>{const px=hq(X(a)),py=hq(Y(b));i?store.cx.lineTo(px,py):store.cx.moveTo(px,py)});store.cx.closePath();store.cx.fill()};
 const lg=(a0,b0,a1,b1,st)=>{const g=store.cx.createLinearGradient(hq(X(a0)),hq(Y(b0)),hq(X(a1)),hq(Y(b1)));st.forEach(t=>g.addColorStop(t[0],D(t[1])));return g};
 /* tail fin and stabilizer */
 poly(lg(0,2,0,19,[[0,lt(tail,.1)],[1,dk(tail,.18)]]),[[132,19],[118,19],[131,2],[142,2],[147,19]]);poly(lt(tail,.3),[[131,2],[133,2],[121,19],[118,19]]);
 P('#ffffff',134,7,3,1.2);P('#ffffff',135,5.8,1.2,3.6);
 poly(lg(0,20,0,24,[[0,'#d7dbe2'],[1,'#9aa0ab']]),[[124,21],[151,20],[151,22.5],[128,24]]);
 /* body */
 const body=lg(0,19,0,31,[[0,'#ffffff'],[.45,'#eef0f3'],[.8,'#d3d7de'],[1,'#a9aeb8']]);
 const NB=24;if(nose>0){poly(body,[[NB,19],[138,19],[150,21],[150,26],[138,31],[NB,31]]);
  P('#14161b',NB-1,19.6,3,11);G([[0,'#2a2e36'],[1,'#45403a']],NB-.6,20.4,2,9.6);P('#f2d27a',NB-.6,20.2,2,.4);fbox(X(NB+.4),Y(25.6),1.6*s,3.4*s,'roses',2)}
 else{poly(body,[[8,19],[138,19],[150,21],[150,26],[138,31],[8,31]]);store.cx.fillStyle=body;store.cx.beginPath();store.cx.ellipse(hq(X(8)),hq(Y(25)),Math.max(1,hq(7*s)),Math.max(1,hq(6*s)),0,0,Math.PI*2);store.cx.fill()}
 if(nose>0){store.cx.save();store.cx.translate(hq(X(NB)),hq(Y(19)));store.cx.rotate(nose*1.32);store.cx.translate(-hq(X(NB)),-hq(Y(19)));
  poly(body,[[8,19],[NB,19],[NB,31],[8,31]]);store.cx.fillStyle=body;store.cx.beginPath();store.cx.ellipse(hq(X(8)),hq(Y(25)),Math.max(1,hq(7*s)),Math.max(1,hq(6*s)),0,0,Math.PI*2);store.cx.fill();P(tail,3,24,NB-3,1.8);P('#ffffff',3,25.8,NB-3,.6);P('#9aa0ab',NB-.6,19,.6,12);store.cx.restore()}
 poly(lg(0,13,0,19,[[0,'#ffffff'],[1,'#eef0f3']]),[[9,19.5],[14,14],[50,14],[60,19.5]]);
 poly('#1f2a40',[[10.5,17.4],[12.4,15.2],[17,15.2],[17,17.4]]);P('#5a7aa8',12.6,15.6,2,.6);
 for(let k=0;k<7;k++)P('#2b3d52',22+k*4,16,1.6,1.3);for(let k=0;k<14;k++)P('#2b3d52',20+k*6.6,21.4,1.4,1.4);
 P(tail,nose>0?NB:3,24,nose>0?147-NB:144,1.8);P('#ffffff',nose>0?NB:3,25.8,nose>0?147-NB:144,.6);P('rgba(0,0,0,.12)',6,29.4,132,1.6);
 /* wing, engines */
 poly(lg(0,27,0,32,[[0,'#9aa0ab'],[1,'#6f747d']]),[[50,27.4],[100,27.4],[103,31],[62,32.4]]);P('rgba(255,255,255,.35)',52,27.4,47,.5);
 [[45,31],[69,32]].forEach(([ex,ey])=>{P('#7d828d',ex+5,ey-1.6,5,1.8);G([[0,'#dfe2e7'],[.5,'#b7bac3'],[1,'#7d828d']],ex,ey,16,5);P('#20242b',ex-.6,ey+.6,1.6,3.8);P('#3a3f4a',ex+15,ey+1,2.4,3);P('rgba(255,255,255,.5)',ex+2,ey+.6,12,.5)});
 /* cargo door */
 if(door){P('#1a1b20',104,19,12,10);G([[0,'#3a3a42'],[1,'#6b5a3a']],105,20,10,8);P('#f2d27a',105,20,10,.5);G([[0,'#ffffff'],[1,'#c9ccd4']],103,9.6,14,8.4);P('#9aa0ab',103,17.6,14,.6);P('#7d828d',109.6,17.8,.8,2)}
 else{P('rgba(0,0,0,.25)',104,19,12,.4);P('rgba(0,0,0,.25)',104,28.6,12,.4);P('rgba(0,0,0,.25)',104,19,.4,10);P('rgba(0,0,0,.25)',115.6,19,.4,10)}
 /* gear */
 if(gear){const wh=(gx,gw)=>{P('#6b6f78',gx,31,1.6,5.6);P('#1b1b1b',gx-2,35.6,gw,3.4);P('#5a5e66',gx-1+gw/2-1.4,36.6,1.6,1.4)};wh(15,5);[72,84,96].forEach(gx=>wh(gx,6.6))}
 store.cx.restore()}
export function drawPlane(x,gy,s,tail,gear,door,ang,nose){const img=planeImg(tail,gear,door);if(store.HDO&&!ang)shd(x+80*s,gy+1,70*s,3.5*s,.32);if(store.HDO){hdPlane(x,gy,s,tail,gear,door,ang,nose||0);return}const k=s*store.RS;store.cx.save();store.cx.translate(Math.round((x+85*s)*store.RS),Math.round(gy*store.RS));if(ang)store.cx.rotate(ang);store.cx.drawImage(img,Math.round(-85*k),Math.round(-39*k),Math.round(152*k),Math.round(42*k));store.cx.restore()}
export function heroState(t,W,H){const rwy=H-62,std=H-30,sx=W*.38,ex=W*.7;let x,gy,gear=1,door=0,ang=0;
 if(t<8){const k=t/8;x=W+30-(W+30-W*.6)*k;gy=rwy-46*(1-k)**1.4;ang=.05*(1-k)}
 else if(t<13){const k=1-(1-(t-8)/5)**2;x=W*.6-(W*.6-W*.34)*k;gy=rwy}
 else if(t<21){const k=ease((t-13)/8);x=W*.34+(sx-W*.34)*k;gy=rwy+(std-rwy)*k}
 else if(t<50){x=sx;gy=std;door=0}
 else if(t<56){const k=ease((t-50)/6);x=sx+(ex-sx)*k;gy=std+(rwy-std)*k}
 else if(t<61){const k=((t-56)/5)**2;x=ex-(ex-W*.32)*k;gy=rwy}
 else{const k=(t-61)/5;x=W*.32-W*.95*k;gy=rwy-14*k-50*k*k;ang=.12*Math.min(1,k*3);gear=k<.45?1:0}
 const s=dsAt(gy),nose=t<24||t>=48?0:t<26.5?ease((t-24)/2.5):t<45.5?1:1-ease((t-45.5)/2.5);return {x,gy,s,gear,door,ang,sx,std,rwy,nose,t}}
export function bgPlane(t,W,H){if(t<27||t>=41)return null;const rwy=H-63;const k=(t-27)/14;let x=W+40-(W+120)*(k<.6?(k/.6)**2*.6:k),gy=rwy,ang=0,gear=1;if(k>=.6){const q=(k-.6)/.4;gy=rwy-40*q*q-8*q;ang=.1*Math.min(1,q*3);gear=q<.4?1:0}return {x,gy,s:.36,ang,gear}}
export function drawHero(hp,tt){if(skyCol().n>.3&&hp.t!==undefined&&hp.t>=13&&hp.t<56){const k=skyCol().n;glow(hp.x+75*hp.s,hp.gy-18*hp.s,75*hp.s,'#fff1cc',.10*k)}drawPlane(hp.x,hp.gy,hp.s,'#e0577a',hp.gear,hp.door,hp.ang,hp.nose);const s=hp.s,n=skyCol().n,run=hp.t===undefined||hp.t<21||hp.t>=48.5;
 if(run&&Math.floor(tt*1.3)%2===0&&(tt*1.3)%1<.3){B('#ff3b3b',hp.x+70*s,hp.gy-25.6*s,1.2,.8);glow(hp.x+70.6*s,hp.gy-25.4*s,n>.3?8:4,'#ff3b3b',.8);B('#ff3b3b',hp.x+70*s,hp.gy-8*s,1.2,.8)}
 if(n>.2){if(Math.floor(tt*1.7)%3===0)glow(hp.x+150*s,hp.gy-25*s,5,'#ffffff',.9);glow(hp.x+60*s,hp.gy-11*s,3,'#ff3b3b',.5);
  if(hp.t!==undefined&&hp.t>=13&&hp.t<56)glow(hp.x+75*hp.s,hp.gy-20*hp.s,60*hp.s,'#fff1cc',.13*skyCol().n);const air=hp.t!==undefined&&(hp.t<13||hp.t>=56);if(air){store.cx.save();store.cx.translate(hq(hp.x+4*s),hq(hp.gy-10*s));store.cx.rotate((hp.ang||0)-.08);store.cx.globalCompositeOperation='lighter';store.cx.globalAlpha=.18;store.cx.fillStyle=LG(0,0,-60,0,[[0,'#fff8d8'],[1,'rgba(0,0,0,0)']]);store.cx.beginPath();store.cx.moveTo(0,0);store.cx.lineTo(-hq(70),-hq(8));store.cx.lineTo(-hq(70),hq(10));store.cx.fill();store.cx.restore();glow(hp.x+4*s,hp.gy-10*s,6,'#ffffff',.9)}}}

/* the aircraft stand: lead-in line, stop bar, stand number, red equipment restraint line, staging area */
export function standMarks(W,H,hp,t,tt){const sx=hp.sx,std=hp.std,rwy=hp.rwy,n=skyCol().n,S=dsAt(std);
 for(let k=0;k<=1;k+=.02){const x=W*.34+(sx-W*.34)*k+15*dsAt(rwy+(std-rwy)*k),y=rwy+(std-rwy)*k;if(Math.round(k*50)%2===0)B('#f2c84b',x,y-.2,1.6,.5)}
 B('#f2c84b',sx+12*S,std-.6,7,.9);ptext('C4',sx-12*S,std-4*S,'#f2c84b',1);
 for(let x=sx-40*S;x<sx+185*S;x+=3)B('#c62828',x,std-13*S,1.8,.5);B('#c62828',sx-40*S,std-13*S,.5,13);
 for(let x=W*.585;x<W*.69;x+=5)B('#f2f2f2',x,std+.4,3,.4);ptext('GSE',W*.66,std-5.4,'rgba(255,255,255,.5)',1);
 if(n>.3)for(let x=W*.3;x<W*.95;x+=9)glow(x,AP0b(H)+.6,2.2,'#4a7aff',.7)}
export const AP0b=H=>H-52;
/* ground handling during the turnaround: nose-door loading with a main-deck loader, dollies, fuel, power, pushback */
export function groundOps(t,W,H,tt,hp){const sx=hp.sx,std=hp.std,S=dsAt(std),LN=std+5,TL=LN+1.6,n=skyCol().n,wf=Math.floor(tt*8)%4;
 const tf=vehF(tugImg(),TL),dl=17*tf,lx=sx-13*S,NX=sx+24*S;
 const bea=(x,y)=>{if(Math.floor(tt*3+x*.3)%2){B('#ffb020',x-.5,y-.8,1.2,.9);glow(x,y-.4,n>.3?6:2.5,'#ffb020',n>.3?.9:.45)}};
 const head=(x,y,dir)=>{if(n>.3){glow(x,y,3,'#fff6c8',.9);store.cx.save();store.cx.globalCompositeOperation='lighter';store.cx.globalAlpha=.12;store.cx.fillStyle='#fff6c8';store.cx.beginPath();store.cx.moveTo(hq(x),hq(y));store.cx.lineTo(hq(x+dir*30),hq(y-3));store.cx.lineTo(hq(x+dir*30),hq(y+4));store.cx.fill();store.cx.restore()}};
 /* pallet on a dolly train or loader */
 const pal=(x,gy,imp)=>{if(imp){shd(x,gy,5,.8,.3);BG([[0,'#c9ccd3'],[1,'#8a8e99']],x-3.2,gy-6,6.4,6);B('#6b6f78',x-3.2,gy-6,6.4,.5);B('#3e7fb8',x-2.4,gy-4,2.2,1.6);B('#e9edf2',x+.4,gy-3.4,1.8,1)}else hdULD(12,x,gy,upmAt(gy)*3.2/14)};
 /* train: tug + dollies; dir 1 = moving right */
 const train=(tx,dir,loads,imp,gy)=>{const f=vehF(SC.tug,gy);tugHD(tx,gy,dir,tt,f);bea(tx,gy-6.4*f);head(tx+dir*7*f,gy-2.2*f,dir);
  for(let i=0;i<loads.length;i++){const dx=tx-dir*(18+i*17)*f;drawB(dollyImg(),dx,gy,0);if(loads[i])pal(dx,gy-2.6*f,imp)}};
 /* timings */
 const at=(a,b)=>t>=a&&t<b,k01=(a,b)=>ease(cl01((t-a)/(b-a)));
 const DOCK0=lx-11; /* where the dolly next to the loader sits */
 /* train A (from the left, tug facing right): two empty dollies; receives the two import pallets, then leaves to the right */
 const posA=i=>DOCK0+(18+i*17)*tf;let A=null;
 if(at(22.5,26))A=-40+(posA(0)+40)*k01(22.5,26);else if(at(26,29.5))A=posA(0);else if(at(29.5,30.1))A=posA(0)+(posA(1)-posA(0))*k01(29.5,30.1);else if(at(30.1,32.5))A=posA(1);else if(at(32.5,35.5))A=posA(1)+(W+90-posA(1))*k01(32.5,35.5);
 const Aload=[t>=29.4?1:0,t>=32.4?1:0];
 /* train B (tug facing left): three flower pallets staged in the GSE lane on the right, moved up to the loader one dolly at a time */
 const STG=W*.635,LB=std-1,posB=i=>DOCK0-(18+i*17)*tf;let B2=null,Bg=TL,Bl=[1,1,1];
 if(t<35||t>=60){B2=STG;Bg=LB}else if(at(35,37.5)){const k=k01(35,37.5);B2=STG+(posB(0)-STG)*k;Bg=LB+(TL-LB)*k}
 else if(at(37.5,46.5)){const i=Math.floor((t-37.5)/3),kk=(t-37.5)-i*3;B2=kk>2.4&&i<2?posB(i)+(posB(i+1)-posB(i))*ease((kk-2.4)/.6):posB(i);Bl=[0,1,2].map(j=>j>i?1:0)}
 else if(at(46.5,50)){B2=posB(2)+(-90-posB(2))*k01(46.5,50);Bl=[0,0,0]}
 else if(at(56,60)){const k=k01(56,60);B2=W+60+(STG-W-60)*k;Bg=LB}
 /* loader: parked in the GSE area, drives to the nose */
 const LP=W*.6;let L=LP;if(at(22,25))L=LP-(LP-lx)*k01(22,25);else if(at(25,46.5))L=lx;else if(at(46.5,49.5))L=lx+(LP-lx)*k01(46.5,49.5);
 /* pallet moving on the loader */
 let ph=0,mv=null;
 const cyc=(t0,out,imp)=>{const k=t-t0;if(k<0||k>=3)return;if(!out){if(k<.8){mv=[DOCK0+(L-3-DOCK0)*ease(k/.8),TL-2.6*tf,imp,0];ph=0}else if(k<1.8){ph=ease((k-.8));mv=[L-3,0,imp,1]}else if(k<2.4){ph=1;mv=[L-3+(NX+6-(L-3))*ease((k-1.8)/.6),0,imp,1]}else ph=1-ease((k-2.4)/.6)}
  else{if(k<.6){ph=ease(k/.6)}else if(k<1.2){ph=1;mv=[NX+6-(NX+6-(L-3))*ease((k-.6)/.6),0,imp,1]}else if(k<2.2){ph=1-ease(k-1.2);mv=[L-3,0,imp,1]}else{ph=0;mv=[L-3+(DOCK0+(k<2.6?0:0)-(L-3))*ease((k-2.2)/.8),TL-2.6*tf,imp,0]}}};
 cyc(26.5,true,true);cyc(29.5,true,true);for(let i=0;i<3;i++)cyc(37.5+i*3,false,false);
 /* fuel dispenser at the wing */
 let F=null;const FW=sx+84*S;if(at(27,30))F=W+40-(W+40-FW)*k01(27,30);else if(at(30,42))F=FW;else if(at(42,45))F=FW+(W+40-FW)*k01(42,45);
 /* draw back to front */
 if(at(22,48.5)){const cn=[[sx+52*S,LN+.6],[sx+98*S,LN+.6],[sx+142*S,LN+.6]];cn.forEach(([x,y])=>{B('#f07a2b',x-.7,y-2,1.4,2);B('#ffffff',x-.5,y-1.3,1,.4);B('#1b1b1b',x-1,y,2,.3)});
  B('#d9dde3',sx+30*S,LN-3.6,5,3.6);B('#3a3f48',sx+30*S,LN-3.6,5,.6);B('#1b1b1b',sx+30.6*S,LN-.2,1.2,.6);B('#1b1b1b',sx+33.4*S,LN-.2,1.2,.6);store.cx.strokeStyle='#1b1b1b';store.cx.lineWidth=Math.max(1,store.HU*.4);store.cx.beginPath();store.cx.moveTo(hq(sx+31*S),hq(LN-3));store.cx.quadraticCurveTo(hq(sx+26*S),hq(LN-6),hq(sx+28*S),hq(std-11*S));store.cx.stroke()}
 if(F!==null){shd(F,LN,12,1,.35);B('#e9edf2',F-7,LN-6,10,4.6);B('#c62828',F-7,LN-4.2,10,.8);B('#2b3d52',F+3,LN-6,4,4.6);B('#7fc6e8',F+4.6,LN-5.4,1.8,1.6);B('#1b1b1b',F-5.6,LN-1.4,2,1.4);B('#1b1b1b',F+3.6,LN-1.4,2,1.4);bea(F+5,LN-6.4);head(F+7,LN-2,-1);
  if(at(30.5,41.5)){store.cx.strokeStyle='#2b2b2b';store.cx.lineWidth=Math.max(1,store.HU*.5);store.cx.beginPath();store.cx.moveTo(hq(F-6),hq(LN-6));store.cx.lineTo(hq(F-10),hq(std-9*S));store.cx.stroke();B('#f2f2f2',F-8,LN-9,1.4,3);
   person(F-10,LN,'c','n',0,true)}}
 /* loader */
 {const top=LN-5-ph*9*S,lw=24;shd(L,LN,14,1.2,.4);BG([[0,'#5d636f'],[1,'#3a3f4a']],L-lw/2,LN-5,lw,3.2);B('#1b1b1b',L-lw/2+2,LN-2,4,2);B('#1b1b1b',L+lw/2-6,LN-2,4,2);
  store.cx.strokeStyle='#777';store.cx.lineWidth=Math.max(1,store.HU*.6);store.cx.beginPath();for(let k=0;k<2;k++){const ax=L-8+k*9;store.cx.moveTo(hq(ax),hq(LN-5));store.cx.lineTo(hq(ax+7),hq(top));store.cx.moveTo(hq(ax+7),hq(LN-5));store.cx.lineTo(hq(ax),hq(top))}store.cx.stroke();
  BG([[0,'#f6c64a'],[1,'#c98d1f']],L-lw/2,top-1.4,lw-3,1.6);for(let k=0;k<10;k++)B('#8a6a1a',L-lw/2+.6+k*2.1,top-1.4,.6,.4);
  BG([[0,'#f6c64a'],[1,'#c98d1f']],L+lw/2-4,LN-11,4,7);B('#7fc6e8',L+lw/2-3.4,LN-10.4,2.6,2);bea(L+lw/2-2,LN-11.4);if(n>.3&&L===lx)cone(L,top-2,2,18,10,'#fff6c8',.12);
  person(L+lw/2-2,LN-4,'a','n',0,true)}
 if(mv){const [mx,my,imp,onL]=mv,gy=onL?LN-6.4-ph*9*S:my,clipR=mx>NX-2;if(clipR){store.cx.save();store.cx.beginPath();store.cx.rect(0,0,hq(NX+1.4),hq(H));store.cx.clip()}pal(mx,gy,imp);if(clipR)store.cx.restore()}
 /* trains (B first: it can be in the farther lane) */
 if(B2!==null)train(B2,-1,Bl,false,Bg);
 if(A!==null)train(A,1,Aload,true,TL);
 /* marshaller, chocks, headset walker during pushback */
 const wav=(t>=12&&t<21.5)||(t>=49&&t<55);person(sx-34*S,LN,'a',wav?(Math.floor(tt*3)%2?'up':'side'):'n',0,false);
 let chx=sx+40*S,chp='n',chf=0,chflip=true;if(at(21,23)){chx=sx+40*S-(sx+40*S-(sx+18*S))*(t-21)/2;chf=wf}else if(at(23,49)){chx=sx+18*S;chp=t<24?'bend':'n'}else if(at(49,51)){chx=sx+18*S+(22)*(t-49)/2;chf=wf;chflip=false}
 if(at(23,49)){B('#f2b84b',sx+13.4*S,std-2.4*S,2.4,2.4);B('#f2b84b',sx+70*S,std-2.4*S,2.4,2.4)}
 person(chx,LN,'c',chp,chf,chflip);
 /* pushback tractor on the nose gear */
 if(at(49.5,56.2)){const px=hp.x+15*hp.s,py=hp.gy+.5;store.cx.strokeStyle='#3a3a3a';store.cx.lineWidth=Math.max(1,store.HU*.6);store.cx.beginPath();store.cx.moveTo(hq(px),hq(py-1.4));store.cx.lineTo(hq(px-9),hq(py-1.4));store.cx.stroke();
  shd(px-16,py,10,1,.4);BG([[0,'#f6c64a'],[1,'#c98d1f']],px-24,py-4,14,3.6);B('#2b3d52',px-22,py-6.4,4,2.4);B('#1b1b1b',px-23,py-1.2,3,1.4);B('#1b1b1b',px-14,py-1.2,3,1.4);bea(px-20,py-6.8);head(px-24,py-2,-1);
  if(t<55)person(px+10,py+2,'b','n',wf,false)}
}

/* ---------- booth mode (during shifts) ---------- */
store.SE=null;
export function sceneEvent(kind,c){emit('scene:event',{kind,c});const pal=c?'k'+(Math.max(0,EXPORTERS.findIndex(e=>e.n===c.ex.n))%4):(store.SE&&store.SE.pal)||'k0';store.SE={kind,t0:performance.now()/1000,pal,wh:false}}
export function heroShift(tt,W,H){if(!store.SE)return null;const t=tt-store.SE.t0,rwy=H-62,std=H-24,sx=W*.45;let x=sx,gy=std,door=1,gear=1,ang=0,held=false;
 if(store.SE.kind==='arrive'){if(t<5){const k=ease(t/5);x=W+30-(W+30-sx)*k;door=0}else door=t<5.6?0:1}
 else if(store.SE.kind==='go'){if(t<5.4)door=1;else if(t<6)door=0;else if(t<10){door=0;const k=ease((t-6)/4);x=sx+(W*.72-sx)*k;gy=std+(rwy-std)*k}
  else{door=0;if(!store.SE.wh){store.SE.wh=true;if(store.view==='shift')A.whoosh()}const k=t-10;if(k<5){x=W*.72-(W*.4)*(k/5)**2;gy=rwy}else{const q=(k-5)/5;if(q>1)return null;x=W*.32-W*.95*q;gy=rwy-14*q-50*q*q;ang=.12*Math.min(1,q*3);gear=q<.45?1:0}}}
 else if(store.SE.kind==='held'){held=true;door=t<1?1:0;if(t>1.5){const k=ease((t-1.5)/7);x=sx+(W+60-sx)*k}if(t>9)return null}
 const s=.45+.55*cl01((gy-rwy)/(std-rwy));return {x,gy,s,gear,door,ang,sx,std,rwy,held}}
export function shiftOps(W,H,tt){if(!store.SE)return;const t=tt-store.SE.t0,sx=W*.45,doorX=sx+110,LN=H-17,wf=Math.floor(tt*8)%4;
 const wav=(store.SE.kind==='arrive'&&t<5.5)||(store.SE.kind==='go'&&t>5.8&&t<9);person(sx-16,LN,'a',wav?(Math.floor(tt*3)%2?'up':'side'):'n',0,false);
 let lx=null;if(store.SE.kind==='arrive'){if(t>3.5)lx=t<6.5?W+30-(W+30-doorX)*ease((t-3.5)/3):doorX}else if(store.SE.kind==='wait')lx=doorX;else if(store.SE.kind==='go'){lx=t<6?doorX:doorX+(W+30-doorX)*ease((t-6)/3)}else if(store.SE.kind==='held'){lx=doorX+(W+30-doorX)*ease(t/3)}
 let ph=0,uld=null;if(store.SE.kind==='go'){if(t>=2.6&&t<3.4){uld=[doorX-40+40*ease((t-2.6)/.8),0]}else if(t>=3.4&&t<4.7){ph=ease((t-3.4)/1.3);uld=[doorX,1]}else if(t>=4.7&&t<5.3){ph=1;uld=t<5?[doorX-(t-4.7)*10,1]:null}else if(t>=5.3&&t<6.2){ph=1-ease((t-5.3)/.9)}}
 if(lx!==null){const top=LN-5-ph*6;R('#3a3f4a',lx-13,LN-5,26,3);R('#1b1b1b',lx-11,LN-2,4,2);R('#1b1b1b',lx+7,LN-2,4,2);store.cx.strokeStyle='#777';store.cx.lineWidth=store.RS;store.cx.beginPath();store.cx.moveTo((lx-8)*store.RS,(LN-5)*store.RS);store.cx.lineTo((lx+8)*store.RS,top*store.RS);store.cx.moveTo((lx+8)*store.RS,(LN-5)*store.RS);store.cx.lineTo((lx-8)*store.RS,top*store.RS);store.cx.stroke();R('#f2b84b',lx-11,top-1,22,2);R('#e3a32b',lx+11,LN-11,5,6);R('#bfe3f5',lx+12,LN-10,3,2);if(uld)drawB(uldImg(12),uld[0],uld[1]?top-1:LN-3,0)}
 if(store.SE.kind==='go'){let tx=null,fl=false;if(t>=.6&&t<2.6)tx=W*.08+(doorX-42-W*.08)*ease((t-.6)/2);else if(t>=2.6&&t<5.5)tx=doorX-42;else if(t>=5.5&&t<9){tx=doorX-42-(doorX-W*.08)*ease((t-5.5)/3.5);fl=true}
  if(tx!==null){drawB(tugImg(),tx,LN,fl);const dx=fl?tx+18:tx-18;drawB(dollyImg(),dx,LN,0);if(t<2.6)drawB(uldImg(12),dx,LN-3,0)}}
 if(store.SE.kind!=='held'||t<2)for(let i=0;i<2;i++){const ph2=(tt*.4+i*1.7)%4,kk=ph2<2?ph2/2:2-ph2/2;person(doorX+20+i*7+kk*6,LN,i?'b':'a','n',(ph2%2)<1.6?wf:0,ph2>=2)}}

WP.pol={h:'#2f4a2a',s:'#b97d5a',v:'#4f6b3e',c:'#4f6b3e',p:'#2f3a28',k:'#1b1b1b',b:'#b98a55'};
