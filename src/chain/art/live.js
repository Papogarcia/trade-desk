/* Escenas en vivo de los puestos de trabajo de la cadena: cada <canvas class="stlive" data-scene="..."> se dibuja con
   la función registrada para esa escena, en el mismo pixel art de las cinemáticas (Pen, alto lógico 90), y se ilumina
   con lux.js cuando la escena trae su luz (look) y el equipo tiene WebGL.
   Con movimiento reducido queda quieta y solo avanza el reloj, una vez por segundo. */
import {store} from '../../core/store.js';
import {pacer} from '../../core/pace.js';
import {Pen} from '../../cinematics/art/pen.js';
import {addSet,ROOMS} from '../../cinematics/art/sets.js';
import {drawFarmOffice,lookFarmOffice} from './farmOffice.js';
import {luxOn,luxFrame,litSet} from './lux.js';
const SCENES={farm:{draw:drawFarmOffice,look:lookFarmOffice}};
/* look: where the light of the room comes from (see lux.js); without it the scene is drawn as it is */
export const addScene=(k,draw,look)=>{SCENES[k]={draw,look}};
/* the same office as a set for the cinematics */
export function addRoom(k,draw,look,top,bottom){addScene(k,draw,look);ROOMS.add(k);
 addSet(k,(p,o)=>{const z=o.fl/90,phone=typeof innerWidth==='number'&&innerWidth<700&&innerHeight>innerWidth,W=phone?152:Math.ceil(o.W/z),X=phone?(o.W-W*z)/2:0;p.r(0,o.fl,o.W,o.H-o.fl,bottom);
  const lit=look&&litSet(phone?k+'M':k,draw,look,{W,t:store.RM?40:o.t,now:new Date()});
  if(lit){const c=p.c;c.save();c.imageSmoothingEnabled=false;c.drawImage(lit,X,0,W*z,o.fl);c.restore();return}
  p.c.save();p.c.translate(X,0);p.c.scale(z,z);draw(p,{W,H:90,t:o.t,now:new Date()});p.c.restore()},top,bottom)}
const T0=performance.now(),H=90;
function run(cv){const ctx=cv.getContext('2d'),sc=SCENES[cv.dataset.scene]||SCENES.farm;let last=0,seen=true;const pc=pacer();
 if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting}).observe(cv);
 const frame=now=>{if(!cv.isConnected)return;
  const still=!!store.RM,dpr=Math.min(2,window.devicePixelRatio||1),r=cv.getBoundingClientRect(),Wp=Math.round(r.width*dpr),Hp=Math.round(r.height*dpr);
  if(Wp&&Hp&&!document.hidden&&(seen||!last)&&(pc.due(now)||!last)){last=now;const c0=performance.now();if(cv.width!==Wp||cv.height!==Hp){cv.width=Wp;cv.height=Hp}
   const t=still?40:(now-T0)/1000;
   try{let f=null;if(sc.look&&luxOn())f=luxFrame(sc.draw,sc.look,{Wp,Hp,H,t,now:new Date(),still});
    ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
    if(f)ctx.drawImage(f,0,0,Wp,Hp);
    else{const z=Hp/H;ctx.clearRect(0,0,Wp,Hp);ctx.setTransform(z,0,0,z,0,0);sc.draw(new Pen(ctx,.5),{W:Wp/z,H,t,now:new Date()})}}catch(e){console.warn(e);return}pc.done(performance.now()-c0)}
  if(still)setTimeout(()=>requestAnimationFrame(frame),1000);else requestAnimationFrame(frame)};
 requestAnimationFrame(frame)}
export function mountScene(cv){cv.dataset.on='1';run(cv)}
export function mountLive(){document.querySelectorAll('canvas.stlive:not([data-on])').forEach(mountScene)}
