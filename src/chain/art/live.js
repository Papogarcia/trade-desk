/* Escenas en vivo de los puestos de trabajo de la cadena: cada <canvas class="stlive" data-scene="..."> se dibuja con
   la función registrada para esa escena, en el mismo pixel art de las cinemáticas (Pen, alto lógico 90).
   Con movimiento reducido queda quieta y solo avanza el reloj, una vez por segundo. */
import {store} from '../../core/store.js';
import {Pen} from '../../cinematics/art/pen.js';
import {drawFarmOffice} from './farmOffice.js';
const SCENES={farm:drawFarmOffice};
export const addScene=(k,f)=>{SCENES[k]=f};
const T0=performance.now(),H=90;
function run(cv){const ctx=cv.getContext('2d'),draw=SCENES[cv.dataset.scene]||drawFarmOffice;let last=0;
 const frame=now=>{if(!cv.isConnected)return;
  const still=!!store.RM,dpr=Math.min(2,window.devicePixelRatio||1),r=cv.getBoundingClientRect(),Wp=Math.round(r.width*dpr),Hp=Math.round(r.height*dpr);
  if(Wp&&Hp&&!document.hidden&&(now-last>=40||!last)){last=now;if(cv.width!==Wp||cv.height!==Hp){cv.width=Wp;cv.height=Hp}
   const z=Hp/H;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,Wp,Hp);ctx.setTransform(z,0,0,z,0,0);ctx.imageSmoothingEnabled=false;
   try{draw(new Pen(ctx,.5),{W:Wp/z,H,t:still?40:(now-T0)/1000,now:new Date()})}catch(e){console.warn(e);return}}
  if(still)setTimeout(()=>requestAnimationFrame(frame),1000);else requestAnimationFrame(frame)};
 requestAnimationFrame(frame)}
export function mountLive(){document.querySelectorAll('canvas.stlive:not([data-on])').forEach(cv=>{cv.dataset.on='1';run(cv)})}
