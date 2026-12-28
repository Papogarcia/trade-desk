/* scene/hd.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {lerp,ptext} from './scene.js';
import {lamp,relightOn} from '../cinematics/art/relight.js';
/* ===== V5.1 HD scenes: shared helpers (base units: the stage is 150 units tall) ===== */
store.HU=1;export const hq=v=>Math.round(v*store.HU);
export function B(c,x,y,w,h){store.cx.fillStyle=c;const X=hq(x),Y=hq(y);store.cx.fillRect(X,Y,Math.max(1,hq(x+w)-X),Math.max(1,hq(y+h)-Y))}
export function Bp(c,x,y,w,h){store.cx.fillStyle=c;store.cx.fillRect(hq(x),hq(y),w,h)} /* exact pixel size */
export function LG(x0,y0,x1,y1,st){const g=store.cx.createLinearGradient(hq(x0),hq(y0),hq(x1),hq(y1));st.forEach(s=>g.addColorStop(s[0],s[1]));return g}
export function BG(st,x,y,w,h,vert){store.cx.fillStyle=vert===false?LG(x,y,x+w,y,st):LG(x,y,x,y+h,st);store.cx.fillRect(hq(x),hq(y),hq(x+w)-hq(x),hq(y+h)-hq(y))}
export function glow(x,y,r,col,a){store.cx.save();store.cx.globalCompositeOperation='lighter';store.cx.globalAlpha=a;const X=hq(x),Y=hq(y),Rr=Math.max(1,hq(r));lamp(X,Y,Rr,col,a);const g=store.cx.createRadialGradient(X,Y,0,X,Y,Rr);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');store.cx.fillStyle=g;store.cx.fillRect(X-Rr,Y-Rr,2*Rr,2*Rr);store.cx.restore()}
export function shd(x,y,rx,ry,a){/* by day the sun throws a long soft shadow to the other side */
 if(store.HDO&&store.skyT>.02&&rx>.6&&relightOn()){const t=store.skyT,dir=t<.5?1:-1,k=.35+Math.abs(t-.5)*1.7,c=store.cx,X=hq(x),Y=hq(y+ry*.35),R0=Math.max(2,hq(rx)),g=c.createLinearGradient(X,0,X+dir*R0*(1+k*1.4),0);g.addColorStop(0,`rgba(16,20,48,${(a*.62).toFixed(3)})`);g.addColorStop(1,'rgba(16,20,48,0)');
  c.save();c.fillStyle=g;c.beginPath();const h=Math.max(1,hq(ry));c.moveTo(X-dir*R0*.75,Y-h*.6);c.lineTo(X+dir*R0*(1+k*1.4),Y+h*.4);c.lineTo(X+dir*R0*(1+k*1.4),Y+h*2.1);c.lineTo(X-dir*R0*.75,Y+h*.9);c.closePath();c.fill();c.restore()}
 store.cx.save();store.cx.globalAlpha=a;store.cx.translate(hq(x),hq(y));store.cx.scale(1,Math.max(.05,ry/rx));const Rr=Math.max(1,hq(rx));const g=store.cx.createRadialGradient(0,0,0,0,0,Rr);g.addColorStop(0,'#000');g.addColorStop(.6,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');store.cx.fillStyle=g;store.cx.fillRect(-Rr,-Rr,2*Rr,2*Rr);store.cx.restore()}
export function cone(x,y,w0,w1,h,col,a){store.cx.save();store.cx.globalCompositeOperation='lighter';store.cx.globalAlpha=a;store.cx.fillStyle=LG(x,y,x,y+h,[[0,col],[1,'rgba(0,0,0,0)']]);store.cx.beginPath();store.cx.moveTo(hq(x-w0/2),hq(y));store.cx.lineTo(hq(x+w0/2),hq(y));store.cx.lineTo(hq(x+w1/2),hq(y+h));store.cx.lineTo(hq(x-w1/2),hq(y+h));store.cx.fill();store.cx.restore()}
export function T(str,x,y,col){ptext(str,hq(x),hq(y),col,1)}
export const dk=(c,k)=>lerp(c,'#000000',k),lt=(c,k)=>lerp(c,'#ffffff',k);

/* a detailed flower box. prod: roses/carnations/pompons/hydrangeas. Front face w x h, with a top face */
export const FBC={roses:'#d8334a',carnations:'#ef7aa0',pompons:'#f2c230',hydrangeas:'#6f9be0'};
export function fbox(x,y,w,h,prod,seed){const top=Math.max(2,h*.28),cb='#c89a5f',col=FBC[prod]||FBC.roses;seed=seed||0;
 shd(x+w*.55,y+h+.6,w*.7,1.6,.35);
 store.cx.fillStyle=lt(cb,.18);store.cx.beginPath();store.cx.moveTo(hq(x),hq(y));store.cx.lineTo(hq(x+top*.8),hq(y-top));store.cx.lineTo(hq(x+w+top*.8),hq(y-top));store.cx.lineTo(hq(x+w),hq(y));store.cx.fill();
 store.cx.fillStyle=dk(cb,.25);store.cx.beginPath();store.cx.moveTo(hq(x+w),hq(y));store.cx.lineTo(hq(x+w+top*.8),hq(y-top));store.cx.lineTo(hq(x+w+top*.8),hq(y+h-top));store.cx.lineTo(hq(x+w),hq(y+h));store.cx.fill();
 BG([[0,lt(cb,.06)],[1,dk(cb,.08)]],x,y,w,h);
 Bp(dk(cb,.45),x,y,hq(w),1);Bp(dk(cb,.45),x,y+h,hq(w),1);Bp(dk(cb,.45),x,y,1,hq(h));
 if(w>=9){B('#e9d9b0',x+w*.45,y-top*.15,w*.12,top*.3+h*.18);
  B('#f2f2f2',x+w*.12,y,Math.max(.6,w*.04),h);B('#f2f2f2',x+w*.84,y,Math.max(.6,w*.04),h);
  const lx=x+w*.18,ly=y+h*.3,ls=Math.min(w*.18,h*.5);if(w>=30){const c2=lx+ls/2,c3=ly+ls/2,pr=ls*.28;B('#3e8a4a',c2-.5,c3,1.2,ls*.9);B('#3e8a4a',c2-2.4,c3+ls*.45,2,1.2);for(let k=0;k<6;k++){const a2=k/6*Math.PI*2;B(k%2?col:lt(col,.2),c2+Math.cos(a2)*pr-pr*.6,c3+Math.sin(a2)*pr-pr*.6,pr*1.2,pr*1.2)}B('#f7e27a',c2-pr*.45,c3-pr*.45,pr*.9,pr*.9)}else{B(col,lx,ly,ls,ls);B(lt(col,.35),lx+ls*.2,ly+ls*.2,ls*.35,ls*.35);B('#3e8a4a',lx+ls*.4,ly+ls,ls*.2,ls*.6)}
  if(w>=14){B(dk(cb,.4),x+w*.4,y+h*.35,w*.3,Math.max(.5,h*.07));B(dk(cb,.3),x+w*.4,y+h*.55,w*.22,Math.max(.5,h*.06))}
  const bx=x+w*.6,by=y+h*.5,bw=w*.22,bh=h*.42;B('#fbfbf6',bx,by,bw,bh);B('#f07a2b',bx,by,bw,bh*.18);
  if(hq(bw)>=4){for(let k=0;k<hq(bw)-2;k++)if((k*7+seed)%3)Bp('#1b1b1b',bx+1/store.HU+k/store.HU,by+bh*.3,1,Math.max(1,hq(bh*.45)))}
  if(h>=8){B('#3e7fb8',x+w*.06,y+h*.1,Math.max(.6,w*.03),h*.25)}
 if(w>=30){const ax=x+w*.03;for(let k=0;k<2;k++){B('#1b1b1b',ax+2+k*4,y+3,1,5);B('#1b1b1b',ax+1+k*4,y+4,3,.5);B('#1b1b1b',ax+1.5+k*4,y+3.5,2,.5)}
  T('COLOMBIA',x+w*.14,y+h*.78,'#5a3e22');B('#3e7fb8',x+w*.88+.4,y+h*.62,1.6,h*.24);B('#3e7fb8',x+w*.88,y+h*.82,2.4,2.4);B('#ffffff',x+w*.88+.6,y+h*.66,.6,h*.14);
  for(let k=0;k<3;k++){B(dk('#c89a5f',.5),x+w*(.3+k*.06),y+h*.06,1.6,1.6)}}}
}
/* standing worker: gy = feet, h = height in units */
export function wkr(x,gy,h,o){const u=h/40,ph=o.walk||0,sw=Math.sin(ph)*2.2*u,fl=o.flip?-1:1;
 shd(x,gy,7*u,1.6*u,.4);
 const pants=o.pants||'#2c3550',top=o.top||'#3e7fb8',sk=o.skin||'#c98d6a';
 B(dk(pants,.15),x-3.4*u-sw*.5,gy-15*u,3*u,14*u);B(pants,x+.4*u+sw*.5,gy-15*u,3*u,14*u);
 B('#1b1b1b',x-3.8*u-sw*.5,gy-1.8*u,4*u,1.8*u);B('#1b1b1b',x+.2*u+sw*.5,gy-1.8*u,4*u,1.8*u);
 BG([[0,lt(top,.12)],[1,dk(top,.25)]],x-5.5*u,gy-28*u,11*u,14*u,false);
 if(o.vest){B(o.vest,x-5.5*u,gy-27*u,11*u,12*u);B('#d9dde3',x-5.5*u,gy-22*u,11*u,1.2*u);B('#d9dde3',x-5.5*u,gy-18.5*u,11*u,1.2*u);if(o.txt)B('#1b1b1b',x-3*u,gy-25.5*u,6*u,1.4*u)}
 B(dk(pants,.3),x-5.5*u,gy-15.5*u,11*u,1.5*u);
 if(o.arms==='up'){[-1,1].forEach(d=>{B(top,x+d*6.4*u-1.2*u,gy-40*u,2.4*u,13*u);B(sk,x+d*6.4*u-1.2*u,gy-42*u,2.4*u,2*u);B('#ff5a2b',x+d*6.4*u-2.4*u,gy-47*u,4.8*u,5*u);B('#ffd0c0',x+d*6.4*u-1.4*u,gy-46*u,2.8*u,1*u)})}
 else if(o.arms==='side'){[-1,1].forEach(d=>{B(top,d<0?x-15*u:x+5*u,gy-27*u,10*u,2.4*u);B(sk,d<0?x-17*u:x+15*u,gy-27*u,2*u,2.4*u);B('#ff5a2b',d<0?x-22*u:x+17*u,gy-30*u,5*u,5*u)})}
 else{B(dk(top,.2),x-7.6*u,gy-27*u,2.4*u,11*u);B(sk,x-7.6*u,gy-16.4*u,2.4*u,2*u);
 B(top,x+5.2*u,gy-27*u,2.4*u,o.carry?7*u:11*u);B(sk,x+5.2*u,gy-(o.carry?20.4:16.4)*u,2.4*u,2*u)}
 B(dk(sk,.15),x-1.2*u,gy-30*u,2.4*u,2.4*u);
 B(sk,x-3.2*u,gy-37*u,6.4*u,7.2*u);B(lt(sk,.15),x-2.6*u,gy-36*u,2*u,3*u);
 B('#1b1b1b',x+(fl>0?.6:-1.6)*u,gy-34*u,1*u,1*u);B(dk(sk,.3),x+(fl>0?1.8:-2.8)*u,gy-32*u,1*u,.6*u);
 if(o.helmet){B(o.helmet,x-3.8*u,gy-39*u,7.6*u,3*u);B(lt(o.helmet,.35),x-2.6*u,gy-38.6*u,2.4*u,1*u);B(o.helmet,x-4.6*u,gy-36.4*u,9.2*u,.8*u)}
 else if(o.cap){B(o.cap,x-3.4*u,gy-39*u,6.8*u,2.8*u);B(dk(o.cap,.2),x+(fl>0?2:-5.2)*u,gy-36.6*u,3.2*u,.9*u)}
 else{B(o.hair||'#2b1d14',x-3.4*u,gy-38.2*u,6.8*u,2.6*u);B(o.hair||'#2b1d14',x+(fl>0?-3.4:2.2)*u,gy-36*u,1.2*u,3*u)}
 if(o.carry)fbox(x+(fl>0?2:-12)*u,gy-24*u,10*u,6*u,o.carry,3)}
/* a seated operator seen from behind with a headset */
export function opr(x,gy,h,o,tt){const u=h/30,sk=o.skin||'#c98d6a',top=o.top||'#3e7fb8',hair=o.hair||'#2b1d14',ty=Math.sin(tt*9+x)*.35*u;
 shd(x,gy,10*u,1.6*u,.45);
 B(dk(top,.25),x-10*u,gy-24*u,3*u,8*u+ty);B(dk(top,.25),x+7*u,gy-24*u,3*u,8*u-ty);
 BG([[0,lt(top,.12)],[.6,top],[1,dk(top,.3)]],x-8*u,gy-26*u,16*u,12*u,false);B(dk(top,.15),x-.3*u,gy-25*u,.6*u,8*u);
 B(dk(sk,.25),x-1.8*u,gy-28*u,3.6*u,2.6*u);
 B(hair,x-4*u,gy-36*u,8*u,8.4*u);B(lt(hair,.18),x-2.6*u,gy-35.4*u,3.4*u,1.2*u);B(dk(hair,.2),x-4*u,gy-29*u,8*u,1*u);
 B(sk,x-4.8*u,gy-32*u,1*u,2.2*u);B(sk,x+3.8*u,gy-32*u,1*u,2.2*u);
 B('#15171a',x-4.4*u,gy-37*u,8.8*u,1*u);B('#15171a',x-5.2*u,gy-36*u,1.2*u,4*u);B('#15171a',x+4*u,gy-36*u,1.2*u,4*u);
 B('#2b2f36',x-6*u,gy-33*u,2*u,3.2*u);B('#2b2f36',x+4*u,gy-33*u,2*u,3.2*u);B('#e0577a',x+5.3*u,gy-32.4*u,.6*u,.6*u);B('#15171a',x+5.6*u,gy-30.2*u,2.6*u,.6*u);
 BG([[0,'#3a414b'],[1,'#1f242b']],x-8*u,gy-19*u,16*u,12*u);B('#4a525d',x-8*u,gy-19*u,16*u,.8*u);for(let k=0;k<7;k++)Bp('#2a3038',x-7*u+k*2.2*u,gy-18*u,1,hq(10*u));
 B('#2a2f36',x-1*u,gy-7*u,2*u,6*u);B('#1b1f24',x-7*u,gy-1.4*u,14*u,1.4*u);B('#111',x-7*u,gy-.6*u,2*u,.8*u);B('#111',x+5*u,gy-.6*u,2*u,.8*u)}
/* monitor with stand; draw(x,y,w,h) paints the screen content */
export function mon(x,y,w,h,draw,tt){shd(x+w/2,y+h+4.6,w*.45,1.2,.35);B('#1a1d22',x+w/2-1.2,y+h,2.4,3.6);B('#22262d',x+w/2-5,y+h+3.4,10,1.2);
 B('#0d0f12',x-1,y-1,w+2,h+2);B('#2c3138',x-1,y-1,w+2,.6);
 store.cx.save();store.cx.beginPath();store.cx.rect(hq(x),hq(y),hq(x+w)-hq(x),hq(y+h)-hq(y));store.cx.clip();draw(x,y,w,h);
 store.cx.globalAlpha=.06;store.cx.fillStyle='#fff';store.cx.beginPath();store.cx.moveTo(hq(x+w*.55),hq(y));store.cx.lineTo(hq(x+w*.75),hq(y));store.cx.lineTo(hq(x+w*.45),hq(y+h));store.cx.lineTo(hq(x+w*.25),hq(y+h));store.cx.fill();store.cx.restore();
 glow(x+w/2,y+h+2,w*.8,'#4a8ab8',.08)}
export function scrLines(c){return (x,y,w,h)=>{BG([[0,'#0f1d2a'],[1,'#0a131c']],x,y,w,h);B('#1e3a52',x,y,w,h*.14);for(let l=0;l<5;l++){const lw=(w-4)*(.4+((l*37+Math.floor(c.t*.7+l))%6)/10);B(l%3?'#5fbf75':'#7fc6e8',x+2,y+h*.24+l*h*.14,lw,Math.max(.6,h*.05))}
 B(Math.floor(c.t*2)%2?'#f2b84b':'#3a4a3a',x+w-4,y+h*.03,2,h*.08)}}
