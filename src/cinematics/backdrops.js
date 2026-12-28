/* Fondos de las cinemáticas, en el mismo pixel art y paleta del juego.
   'airport' usa la escena viva del aeropuerto (Phaser o el canvas original); los demás se dibujan con HTML. */
import {sp} from '../scene/sprites.js';
const px=(x,y,w,h,bg,extra='')=>`<div style="position:absolute;left:${x}%;top:${y}%;width:${w}%;height:${h}%;background:${bg};${extra}"></div>`;
const win=(x,y,w,h,inner)=>`<div style="position:absolute;left:${x}%;top:${y}%;width:${w}%;height:${h}%;border:6px solid #3a2b20;box-shadow:inset 0 0 0 3px #6a4a33;overflow:hidden">${inner}</div>`;
const cityLights=(n=26)=>Array.from({length:n},(_,i)=>`<i style="position:absolute;left:${(i*37)%96}%;top:${40+((i*53)%50)}%;width:5px;height:6px;background:${i%3?'#f2d27a':'#ffe9b0'};opacity:${.55+(i%4)*.1}"></i>`).join('');
const stars=(n=18)=>Array.from({length:n},(_,i)=>`<i style="position:absolute;left:${(i*29)%98}%;top:${(i*17)%38}%;width:2px;height:2px;background:#fff;opacity:.8"></i>`).join('');
const lampGlow=(x,y,r)=>`<div style="position:absolute;left:${x}%;top:${y}%;width:${r}vmin;height:${r}vmin;transform:translate(-50%,-50%);background:radial-gradient(circle,#ffe2a0aa,#ffe2a000 70%);pointer-events:none"></div>`;
export const paperNote=(title,lines,rot=-3,col='#efe9dc')=>`<div style="background:${col};color:#2a241c;font:600 13px 'IBM Plex Mono',monospace;padding:10px 12px;box-shadow:3px 4px 0 #0006;transform:rotate(${rot}deg);min-width:130px;line-height:1.5"><b style="font-family:'Pixelify Sans';font-size:16px">${title}</b><br>${lines.join('<br>')}</div>`;
export function backdrop(kind){
 switch(kind){
  case 'airport':return {live:true,bg:'transparent',html:''};
  case 'home':return {bg:'linear-gradient(#5a4331,#3e2d22)',html:
   px(0,0,100,62,'linear-gradient(#6b4f3a,#5a4331)')+px(0,62,100,38,'repeating-linear-gradient(90deg,#4a3628 0 9%,#43301f 9% 18%)')+
   win(8,10,26,30,`<div style="position:absolute;inset:0;background:linear-gradient(#1c2240,#3a3058)">${stars(10)}${cityLights(18)}</div>`)+
   px(44,48,40,4,'#7a5236','box-shadow:0 6px 0 #4b321f')+px(47,52,3,22,'#5d3e28')+px(78,52,3,22,'#5d3e28')+
   `<div style="position:absolute;left:86%;top:6%;width:2px;height:20%;background:#2b1d14"></div><div style="position:absolute;left:82%;top:25%;width:8%;height:5%;background:#e8c46a;clip-path:polygon(20% 0,80% 0,100% 100%,0 100%)"></div>`+lampGlow(86,34,60)};
  case 'office':return {bg:'#36313f',html:
   px(0,0,100,64,'linear-gradient(#4a4556,#3a3545)')+px(0,64,100,36,'#2b2735')+
   win(56,8,36,34,`<div style="position:absolute;inset:0;background:linear-gradient(#2c2b5e,#7d76b0 70%,#9a98a0 70%)"><div style="position:absolute;left:8%;top:52%;width:70%;height:4%;background:#e4e0d6"></div></div>`)+
   px(6,14,30,4,'#5a4331')+px(6,28,30,4,'#5a4331')+[0,1,2,3,4,5].map(i=>px(7+i*4.6,6+(i%2)*1,3.6,8,['#c62828','#3e7fb8','#2e7d4f','#f2b84b','#7a5aa0','#e0577a'][i])).join('')+
   [0,1,2,3,4].map(i=>px(8+i*5.4,21,4.4,7,['#3e7fb8','#efe9dc','#c62828','#2e7d4f','#efe9dc'][i])).join('')+
   px(30,58,48,5,'#6b4f3a','box-shadow:0 6px 0 #3e2d22')+`<div style="position:absolute;left:20%;top:44%">${sp('plant',5)}</div><div style="position:absolute;left:82%;top:40%">${sp('flag',5)}</div>`};
  case 'ops':return {bg:'#141826',html:
   px(0,0,100,100,'linear-gradient(#1b2236,#10131d)')+[0,1,2].map(i=>`<div style="position:absolute;left:${8+i*30}%;top:12%;width:24%;height:30%;background:#0b2a2e;border:5px solid #2d3346;box-shadow:0 0 30px #1f8a7a55">${Array.from({length:6},(_,k)=>`<i style="position:absolute;left:8%;top:${10+k*14}%;width:${40+((k*i*13)%45)}%;height:6%;background:${k%2?'#38d0b0':'#f2b84b'};opacity:.75"></i>`).join('')}</div>`).join('')+
   px(0,62,100,38,'#232838')+px(10,58,80,5,'#3a4156','box-shadow:0 5px 0 #1b2030')};
  case 'booth':return {bg:'#3a3542',html:
   px(0,0,100,58,'linear-gradient(#4b4656,#3a3542)')+win(10,8,44,40,`<div style="position:absolute;inset:0;background:linear-gradient(#a8a2a0,#d9d4c9)"><div style="position:absolute;left:10%;bottom:0;width:30%;height:38%;background:#7f7d86"></div><div style="position:absolute;left:50%;bottom:0;width:40%;height:22%;background:#6a6872"></div></div>`)+
   px(0,58,100,42,'#5a4331')+px(0,56,100,4,'#7a5236')+`<div style="position:absolute;left:66%;top:12%;width:22%;height:24%;background:#1b1b1b;border:4px solid #555;color:var(--gold);font:700 13px 'IBM Plex Mono';padding:8px">SALIDAS<br>AV 9420 BOARD<br>LA 4031 ON TIME</div>`};
  case 'dream':return {bg:'linear-gradient(#1f4fa3,#7fc6e8)',html:stars(12)};
  case 'street':return {bg:'linear-gradient(#1c2240,#2b2735)',html:
   stars(14)+px(0,30,100,40,'transparent',`background:linear-gradient(#26203a00,#26203a)`)+[0,1,2,3,4].map(i=>`<div style="position:absolute;left:${i*21}%;top:${22+(i%2)*8}%;width:18%;height:${48-(i%2)*8}%;background:#3a3045">${cityLights(8)}</div>`).join('')+
   px(0,70,100,30,'#2c2a32')+px(0,70,100,1.2,'#8a8e99')+`<div style="position:absolute;left:12%;top:40%;width:1.2%;height:30%;background:#555"></div>`+lampGlow(12.6,42,40)};
  case 'exam':return {bg:'#e9edf2',html:
   px(0,0,100,62,'linear-gradient(#f4f6f8,#dfe4ea)')+px(0,62,100,38,'#c9ccd3')+px(20,10,60,16,'#2b2735')+
   `<div style="position:absolute;left:50%;top:18%;transform:translate(-50%,-50%);color:var(--gold);font:700 clamp(16px,3vw,26px) 'Pixelify Sans'">ENGLISH CERTIFICATION · B2</div>`+
   [0,1,2].map(i=>px(18+i*24,64,16,4,'#8a8e99')).join('')};
  case 'candle':return {bg:'#0d0c11',html:`<div style="position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);width:3vmin;height:12vmin;background:#efe9dc"></div><div style="position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);width:2.4vmin;height:4vmin;background:#ffcf6a;border-radius:50% 50% 40% 40%;box-shadow:0 0 40px 16px #ffb54a55"></div>`};
  default:return {bg:'#0d0c11',html:''};
 }}
