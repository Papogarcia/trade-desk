/* core/economy.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {playCinematic} from '../cinematics/player.js';
import {pick,rnd,today,yesterday} from './util.js';
import {L,ix} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {BILL,CARDS,EXTRAS,FAM,famLabel,famT} from '../data/trade.js';
import {save} from './state.js';
import {go,render} from '../ui/router.js';
import {award,checkBadges} from './progress.js';
import {stopTimer} from './day.js';
/* ================= END OF DAY & ECONOMY ================= */
export function endDay(){const s=store.S.cur;if(!s){if(store.S.expDue)go('endday');else go('home');return}stopTimer();
 store.S.shifts++;const t=today();if(store.S.lastDay!==t){store.S.streak=store.S.lastDay===yesterday()?store.S.streak+1:1;store.S.lastDay=t}
 if(s.res.length&&s.res.length===s.cases.length&&s.res.every(r=>r.perfect))award(s.kind==='log'?'planner':'perfect');
 const card=CARDS.find(x=>!store.S.cards.includes(x.code));if(card){store.S.cards.push(card.code)}
 store.S.last={ledger:s.ledger,ev:s.ev,okN:s.res.filter(r=>r.ok).length,n:s.res.length,total:s.cases.length,xp:s.res.reduce((a,r)=>a+r.pts,0),card:card?card.code:null,late:s.wasLate};
 store.S.extra=null;if(store.S.day>=(store.S.nextEv||3)){const pool=EXTRAS.filter(x=>x.id!==store.S.lastEv&&(!x.who||(store.S.family[x.who]&&!store.S.family[x.who].dead&&!store.S.family[x.who].left)));if(pool.length){const e=pick(pool);store.S.extra=e.id;store.S.lastEv=e.id;store.S.nextEv=store.S.day+rnd(2,3)}}
 store.S.cur=null;store.S.expDue=true;checkBadges();save();store.view='endday';render();A.coin();
}
/* Cierra la noche: cobra las cuentas marcadas y aplica sus consecuencias a la familia.
   Cambia la partida, pero no la pantalla, el sonido ni el guardado.
   Devuelve {news, ending, events}: ending es "evicted", "alone" o null; events son los momentos
   importantes de la familia ({code, who}) que se muestran como cinemática. */
export function settleNight(paid){
 const fam=store.S.family,news=[],events=[];let total=0;
 Object.entries(paid).forEach(([k,v])=>{if(v){total+=k==='extra'?EXTRAS.find(x=>x.id===store.S.extra).p:BILL[k]}});
 store.S.cash-=total;
 if(paid.rent)store.S.rentMiss=0;else{store.S.rentMiss++;if(store.S.rentMiss===2)events.push({code:'rent_warning'});news.push(L('The landlord knocked. Rent is overdue.','El casero tocó la puerta. Debes el arriendo.'))}
 FAM.forEach(([k,n])=>{const m=fam[k];if(m.left||m.dead)return;
  if(paid.med&&m.st==='sick'){m.st='ok';m.sd=0}
  if(m.st==='sick'){m.sd++;if(m.sd>=(k==='gma'?2:3)){m.dead=true;events.push({code:'fam_loss',who:k});store.S.mood=Math.max(0,store.S.mood-2);news.push(L(`${famLabel(k,0)} did not survive the illness. The family is in mourning.`,`${famLabel(k,1)} no sobrevivió a la enfermedad. La familia está de luto.`))}}
  else if(paid.food){m.st='ok'}else{m.st=m.st==='hungry'?'sick':'hungry';if(m.st==='sick')events.push({code:'fam_sick',who:k})}});
 if(!paid.food)news.push(L('The family went to bed hungry.','La familia se acostó con hambre.'));
 if(!paid.serv){store.S.mood--;news.push(L('The power was cut. Cold dinner by candlelight.','Cortaron la luz. Cena fría con velas.'))}
 store.S.late=!paid.trans;if(store.S.late)news.push(L('No bus fare: you will walk and arrive late.','Sin pasaje: caminarás y llegarás tarde.'));
 if(paid.fun){if(!store.S.seenOuting){store.S.seenOuting=true;events.push({code:'outing'})}store.S.mood++;store.S.noFun=0;news.push(L('Ice cream night! Everyone is smiling.','¡Noche de helado! Todos sonríen.'))}else{store.S.noFun++;if(store.S.noFun>=2){store.S.mood--;store.S.noFun=0}}
 if(store.S.extra){const ex=EXTRAS.find(x=>x.id===store.S.extra);if(ex){if(paid.extra){if(!ex.need)store.S.mood++;news.push(famT(ex.yes[ix()]))}else{if(ex.need){const m=fam[ex.who];if(ex.cons==='mood')store.S.mood--;else if(m&&!m.left&&!m.dead)m.st='sick'}news.push(famT(ex.no[ix()]))}}}
 store.S.mood=Math.max(0,Math.min(3,store.S.mood));store.S.extra=null;store.S.expDue=false;store.S.day++;
 let ending=null;if(store.S.rentMiss>=3){store.S.over=true;ending='evicted'}
 else if(FAM.every(([k])=>fam[k].dead||fam[k].left)){store.S.over=true;store.S.alone=true;ending='alone'}
 return {news,ending,events}}
/* Pagar y dormir: aplica la noche y muestra el final o la mañana siguiente. */
export function applyBills(paid){const {news,ending,events}=settleNight(paid);
 if(ending){save();playCinematic(ending==='evicted'?'end_evicted':'end_alone',{onEnd:()=>go('ending')});return}
 store.S.morning=news.length?news.join(' '):L(`Good morning, ${store.S.name}. Everyone at home is fine. Ready for day ${store.S.day}?`,`Buenos días, ${store.S.name}. En casa todos están bien. ¿Listo para el día ${store.S.day}?`);
 if(news.length)store.S.morning=L('Good morning. ','Buenos días. ')+store.S.morning;
 save();A.good();const PRI=['fam_loss','fam_sick','rent_warning','outing'],ev=events.slice().sort((a,b)=>PRI.indexOf(a.code)-PRI.indexOf(b.code))[0];
 if(ev&&!store.G.noFamCine){playCinematic(ev.code,{ctx:ev,onEnd:()=>go('home')});return}
 go('home')}
