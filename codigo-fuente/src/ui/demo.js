/* Modo de demostración (unos 5 minutos) para presentar el juego en la universidad.
   Usa una partida temporal que no se guarda ni reemplaza las partidas del jugador.
   Pasos: 1 introducción · 2 la caseta (nivel 1, paquete guiado) · 3 la mesa de logística (nivel 2, reserva guiada)
          · 4 la noche en casa (cuentas y familia) · 5 el panel del profesor. */
import {store} from '../core/store.js';
import {L} from '../i18n/i18n.js';
import {blank,fixSlot} from '../core/state.js';
import {newDay} from '../core/day.js';
import {endDay} from '../core/economy.js';
import {go} from './router.js';
import {playCinematic} from '../cinematics/player.js';
const STEPS=[
 ['Introduction','Introducción','The story in one minute: El Dorado, the family and Juan.','La historia en un minuto: El Dorado, la familia y Juan.'],
 ['The booth (level 1)','La caseta (nivel 1)','Check the guided package: find the error, mark it and stamp REJECTED.','Revisa el paquete guiado: encuentra el error, márcalo y sella RECHAZADO.'],
 ['Logistics desk (level 2)','Mesa de logística (nivel 2)','Book a flight: chargeable weight, cold chain, cut-off and the best price.','Reserva un vuelo: peso cobrable, cadena de frío, hora de corte y mejor precio.'],
 ['Night at home','La noche en casa','Pay rent, food and bills. Every choice affects the family.','Paga arriendo, comida y cuentas. Cada decisión afecta a la familia.'],
 ["Teacher's panel",'Panel del profesor','Progress, frequent errors, suggested score and CSV, with sample data.','Progreso, errores frecuentes, puntaje sugerido y CSV, con datos de ejemplo.']];
let D=null;
export function startDemo(){const keep={active:store.G.active,S:store.S};D={i:0,t0:Date.now(),keep};
 const S=fixSlot(Object.assign(blank(),{name:L('Visitor','Visitante'),demo:true,introSeen:true,coach:true,lessons:[0,1,2,3,4,5],day:1,cash:60}));store.S=S;bar();step(0)}
export const demoOn=()=>!!D;
function step(i){D.i=i;bar();const S=store.S;
 if(i===0){store.G.cineAuto=true;playCinematic('intro',{onEnd:()=>step(1)});return}
 if(i===1){S.tutDone=false;S.tutForce=true;newDay();go('shift');return}
 if(i===2){Object.assign(S,{l2:true,role:'log',l2Start:S.day,lessons2:[0,1,2,3,4],coach2:true,g2done:false});newDay();go('shift');return}
 if(i===3){if(!S.cur)newDay();endDay();return}
 if(i===4){location.href='./profesor.html?demo=1'}}
export function exitDemo(){if(!D)return;const k=D.keep;D=null;document.getElementById('demoBar')?.remove();store.S=k.S;store.G.active=k.active;go('title')}
function bar(){let b=document.getElementById('demoBar');if(!D){b&&b.remove();return}
 if(!b){b=document.createElement('div');b.id='demoBar';document.body.appendChild(b)}
 const s=STEPS[D.i],es=store.G.lang==='es';
 b.innerHTML=`<style>#demoBar{position:fixed;left:12px;top:calc(10px + env(safe-area-inset-top));z-index:1000;width:min(380px,calc(100% - 24px));background:#f2b84b;color:#15131b;border:3px solid #0d0c11;border-radius:8px;box-shadow:0 5px 0 #0d0c11;padding:8px 10px;font:14px/1.4 Inter,sans-serif}
#demoBar b{font-family:'Pixelify Sans';font-size:16px}#demoBar .r{display:flex;gap:6px;margin-top:6px;align-items:center}#demoBar button{min-height:34px;padding:2px 10px;border:2px solid #0d0c11;border-radius:5px;background:var(--panel);color:#efe9dc;font:600 13px Inter,sans-serif;cursor:pointer}#demoBar .t{margin-left:auto;font-variant-numeric:tabular-nums}
@media(max-width:699px){#demoBar{left:auto;right:8px;top:auto;bottom:calc(8px + env(safe-area-inset-bottom));width:auto;max-width:calc(100% - 16px);padding:6px 8px}#demoBar .d{display:none}}</style>
 <b>DEMO ${D.i+1}/5 · ${es?s[1]:s[0]}</b><div class="d">${es?s[3]:s[2]}</div>
 <div class="r"><button id="dmNext">${D.i<4?L('Next step','Siguiente paso')+' ›':L('Open the panel','Abrir el panel')}</button><button id="dmExit">${L('Exit demo','Salir de la demo')}</button><span class="t" id="dmT"></span></div>`;
 b.querySelector('#dmNext').onclick=()=>{if(D.i===0&&store.view==='cinematic'){document.getElementById('cinSkip')?.click();return}step(Math.min(4,D.i+1))};
 b.querySelector('#dmExit').onclick=exitDemo;tick()}
function tick(){if(!D)return;const el=document.getElementById('dmT');if(el){const s=Math.floor((Date.now()-D.t0)/1000);el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} / 5:00`}setTimeout(tick,1000)}
