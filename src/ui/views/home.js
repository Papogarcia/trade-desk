/* ui/views/home.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {playCinematic} from '../../cinematics/player.js';
import {$,app,esc,m0,today} from '../../core/util.js';
import {GOAL} from '../../core/settings.js';
import {L,ix} from '../../i18n/i18n.js';
import {sp} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {EVENTS,FAM,LESSONS,RANKS,famN,fk} from '../../data/trade.js';
import {save} from '../../core/state.js';
import {go,render} from '../router.js';
import {award,rankOf} from '../../core/progress.js';
import {toast} from '../fx.js';
import {skipIvModal} from './interview.js';
import {newDay,quotaFor} from '../../core/day.js';
import {editFamily} from '../calculator.js';
import {EV2} from '../../core/bookings.js';
import {LESSONS2} from '../../data/lessons2.js';
import {modal} from '../modals.js';
import {CODES} from '../../core/codes.js';
import {startReview} from './review.js';
import {moodLv} from '../../core/mood.js';
import {boardFill,moodGreet,moodKey} from '../../scene/portraits.js';
import {homeLife,radioTicker} from '../desk.js';
import {corkBoard} from '../corkboard.js';
/* ================= HOME ================= */
export function familyRow(big){return `<div class="fam">${FAM.filter(([k])=>!store.S.family[k].dead).map(([k,n])=>{const m=store.S.family[k];const st=m.left?L('Moved to the aunt\'s','Se fue donde la tía'):m.st==='ok'?L('Fine','Bien'):m.st==='hungry'?L('Hungry','Con hambre'):L('Sick',['mom','sis','gma'].includes(fk(k))?'Enferma':'Enfermo');
 const nm=famN(k);return `<div class="fm ${m.left?'gone':m.st}"><span class="fface">${sp(fk(k)+(m.left||m.st==='ok'?'':'_'+m.st),big?5:4)}</span><span><b>${esc(nm||n[ix()])}</b><br><span class="small">${nm?esc(n[ix()])+' · ':''}${st}</span></span></div>`}).join('')}</div>`}
export const famCss=`.fam{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px}.fm{display:flex;gap:8px;align-items:center;background:var(--wall);border-radius:6px;padding:8px;border-left:5px solid var(--ok)}
.fm .fface{background:#4f7fae;border-radius:4px;padding:3px;line-height:0}.fm.hungry{border-color:var(--gold)}.fm.sick{border-color:var(--no)}.fm.sick .fface{background:#5d8a4c}.fm.hungry .fface{background:#c4892a}.fm.gone{opacity:.45;border-color:#666}`;
export function moodTxt(){return [L('Gloomy','Desanimada'),L('So-so','Regular'),L('Good','Bien'),L('Happy','Feliz')][store.S.mood]}
export function vHome(){
 if(store.S.expDue)return go('endday');
 if(!store.S.l2&&store.S.day>10){store.S.l2=true;award('promoted');save();setTimeout(()=>playCinematic('promotion',{onEnd:()=>{go('home');setTimeout(()=>modal(`<h2>${L('Promotion!','¡Ascenso!')}</h2><div class="boss"><div class="face">${sp('boss',5)}</div><div><b>Juan</b><br>${esc(L(`${store.S.name}, twelve days at the booth and the cargo keeps flying. I want you at the logistics desk: booking flights, trucks and space for our exporters. Come to the operations room for a short interview.`,`${store.S.name}, doce días en la caseta y la carga sigue volando. Te quiero en la mesa de logística: reservando vuelos, camiones y espacio para nuestros exportadores. Ven a la sala de operaciones para una entrevista corta.`))}</div></div><p class="small muted">${L('New job unlocked: Logistics Coordinator (Level 2). Each morning you can choose which job to work.','Nuevo cargo desbloqueado: Coordinador de logística (Nivel 2). Cada mañana puedes elegir en qué cargo trabajar.')}</p>`,L('Let\'s go','Vamos'),()=>{store.S.role='log';save();render()}),300)}}),400)}
 if(!store.S.l2)store.S.role='docs';
 const LOG=store.S.role==='log';
 const r=rankOf(store.S.xp),next=RANKS[r+1],pct=next?Math.round((store.S.xp-RANKS[r][0])/(next[0]-RANKS[r][0])*100):100;
 const trained=LOG?(store.S.lessons2||[]).length>=LESSONS2.length:store.S.lessons.length>=LESSONS.length,cur=store.S.cur;
 const unclaimed=store.S.badges.filter(b=>!store.S.claimed.includes(b)).length+store.S.cards.filter(c=>!store.S.cardsClaimed.includes(c)).length;
 const E=EVENTS[nextEvent()];
 const msg=cur?L(`${store.S.name}, you left a shift open. The flights are still waiting.`,`${store.S.name}, dejaste un turno abierto. Los vuelos siguen esperando.`)
  :store.S.morning?store.S.morning:trained?(LOG?EV2[nextEvent()][ix()]:E.msg[ix()]):LOG?L(`${store.S.name}, meet me in the operations room. Before you book a single kilo, we talk logistics.`,`${store.S.name}, te espero en la sala de operaciones. Antes de que reserves un solo kilo, hablamos de logística.`):L(`${store.S.name}, come to my office. Before I let you near a stamp, we have a job interview.`,`${store.S.name}, ven a mi despacho. Antes de dejarte usar un sello, tenemos una entrevista de trabajo.`);
 const gp=Math.min(100,Math.round(store.S.cash/GOAL*100));
 app.innerHTML=`
<style>.hm{position:relative;margin-top:18px;padding-bottom:40px}
.toprow{display:grid;grid-template-columns:minmax(0,680px) minmax(0,1fr);gap:20px;align-items:stretch}@media(max-width:980px){.toprow{grid-template-columns:minmax(0,1fr)}.cork{display:none!important}}
.card1{background:var(--panelA);border:3px solid #0d0c11;border-radius:8px;padding:22px;box-shadow:0 8px 0 #0d0c11;max-width:680px}
.card1 h1{font-family:'Jersey 20','Pixelify Sans',system-ui,sans-serif;font-weight:400;letter-spacing:.01em;font-size:clamp(32px,5.6vw,52px);line-height:1;margin:12px 0 8px}
.bar{height:12px;background:#0d0c11;border-radius:3px;overflow:hidden;margin:6px 0 2px}.bar i{display:block;height:100%;background:var(--pink)}.bar.g i{background:var(--gold)}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.roles{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:16px;border-top:2px dashed #2b2735;padding-top:12px}
.rl{font-family:'Pixelify Sans';font-size:15px;font-weight:500;background:var(--wall2);color:var(--ink);border-radius:6px;padding:6px 10px;min-height:40px;box-shadow:0 3px 0 #0d0c11}
.rl.on{background:var(--gold);color:#15131b}.rl.lock{opacity:.5;box-shadow:none;line-height:1.1}.rl small{font-family:Inter;font-size:11px}
.g2h{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px;margin-top:22px}
@media(max-width:860px){.g2h{grid-template-columns:minmax(0,1fr)}}
.blk{background:var(--wall);border-radius:8px;padding:16px}.blk h3{font-size:22px;margin-bottom:10px}
${famCss}
.board{background:#0b0a0f;border:3px solid #0d0c11;border-radius:8px;padding:16px}
.board h3{color:var(--gold);font-size:18px;margin-bottom:8px;display:flex;justify-content:space-between}
.board table{width:100%;border-collapse:collapse;font-family:'IBM Plex Mono',monospace;font-size:14px}.board td{padding:7px 4px;border-top:1px solid #23202b}
.st{padding:2px 7px;border-radius:3px;font-size:12px}.st.scheduled{background:#23202b;color:#bbb}.st.boarding{background:var(--gold);color:#111}.st.cleared{background:var(--ok);color:#fff}.st.held{background:var(--no);color:#fff}
@media(max-width:520px){.hs{display:none}}</style>
<div class="wrap hm"><div class="toprow"><div class="card1">
 <div class="boss"><div class="face ${moodLv()>=2?'mad':''}" id="hFace">${sp(moodKey(),4)}</div><div><b>Juan, Export Manager</b><br><span id="hMsg" data-full="${esc((cur?'':moodGreet())+msg)}">${esc((cur?'':moodGreet())+msg)}</span></div></div>
 <h1>${cur?L('Day '+store.S.day+' in progress','Día '+store.S.day+' en curso'):trained?(LOG?L('Day '+store.S.day+' at the logistics desk','Día '+store.S.day+' en la mesa de logística'):L('Day '+store.S.day+' at the booth','Día '+store.S.day+' en la caseta')):(LOG?L('Logistics review first','Primero, el repaso de logística'):L('Your first day starts with a review and an interview','Tu primer día empieza con un repaso y una entrevista'))}</h1>
 <div class="small muted">${esc(RANKS[r][1])} &middot; ${m0(store.S.xp)} XP ${next?'&middot; '+m0(next[0]-store.S.xp)+L(' XP to ',' XP para ')+esc(next[1]):''}</div>
 <div class="bar"><i style="width:${pct}%"></i></div>
 <div class="cta">
  ${trained?`<button class="btn" id="startShift">${cur?L('Resume shift','Seguir el turno'):L('Clock in','Marcar entrada')}</button><button class="btn2" id="howH">${L('How to play','Cómo se juega')}</button>`:`<button class="btn" id="toIv">${LOG?L('Logistics review','Repaso de logística'):L('Review with Juan','Repaso con Juan')} (${(LOG?store.S.lessons2:store.S.lessons).length}/${(LOG?LESSONS2:LESSONS).length})</button>${(LOG?store.S.lessons2:store.S.lessons).length<(LOG?LESSONS2:LESSONS).length?`<button class="btn2" id="toSkip">${L('Skip review and interview','Saltar repaso y entrevista')}</button>`:''}`}
  ${trained?`<button class="btn2" id="toTrain">${L('Review topics','Repasar temas')}</button>`:''}
  ${store.G.eval&&!store.S.l2&&!cur?`<button class="btn2" id="evL2" style="border:2px dashed var(--gold)">${L('Evaluator: open level 2','Evaluador: abrir nivel 2')}</button>`:''}
  ${unclaimed?`<button class="btn2" id="toRew">${unclaimed} ${L('rewards to claim','premios por reclamar')}</button>`:''}
  ${store.S.cash>=GOAL&&!store.S.won?`<button class="btn" id="exam" style="background:var(--gold);color:#15131b;box-shadow:0 4px 0 #9b6f1c">${L('Take the English exam ($400)','Presentar el examen de inglés ($400)')}</button>`:''}
 </div>
 <div class="roles"><span class="small muted">${L('Your job today','Tu cargo hoy')}:</span>
  ${[['docs',L('Lv 1 · Document analyst','Nv 1 · Analista documental'),true,''],['log',L('Lv 2 · Logistics coordinator','Nv 2 · Coordinador de logística'),store.S.l2,store.S.l2?'':L(`Day ${Math.min(10,store.S.day-1)}/10`,`Día ${Math.min(10,store.S.day-1)}/10`)],['sales',L('Lv 3 · Export sales','Nv 3 · Ventas de exportación'),false,L('Coming soon','Próximamente')],['cust',L('Lv 4 · Customs compliance','Nv 4 · Aduanas y cumplimiento'),false,L('Coming soon','Próximamente')]].map(([k,n,open,note])=>open?`<button class="rl ${store.S.role===k?'on':''}" data-role="${k}">${n}</button>`:`<span class="rl lock" title="${note}">${n}<br><small>${note}</small></span>`).join('')}</div>
 </div>
${corkBoard()}</div>
${radioTicker()}
 <div class="g2h">
  <div class="blk"><h3 style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><span>${L('Your family','Tu familia')} <span class="small muted">&middot; ${L('Mood','Ánimo')}: ${moodTxt()}</span></span><button class="btn2" id="famEd" style="min-height:36px;padding:4px 10px;font-size:14px">${L('Edit names','Editar nombres')}</button></h3>${familyRow()}
   <h3 style="margin-top:16px">${store.S.won?L('Certified! Keep saving for your family.','¡Certificado! Sigue ahorrando para tu familia.'):L('Goal: English certification exam','Meta: examen de certificación de inglés')}</h3>
   <div class="small muted">$${m0(store.S.cash)} / $${GOAL} &middot; ${L('Pass it and companies abroad can hire you.','Apruébalo y te pueden contratar empresas del exterior.')}</div><div class="bar g"><i style="width:${store.S.won?100:gp}%"></i></div></div>
  <div class="board"><h3><span>${L('DEPARTURES','SALIDAS')}</span><span><b id="bClock" class="bclk"></b> ${today()}</span></h3><table>${(cur?cur.cases:Array.from({length:Math.min(5,quotaFor(store.S.role==='log'&&store.S.l2?store.S.day-(store.S.l2Start??store.S.day)+1:store.S.day))},()=>null)).map((c,i)=>{const st=cur?(i<cur.i?(cur.res[i]&&cur.res[i].ok?'CLEARED':'HELD'):i===cur.i?'BOARDING':'SCHEDULED'):'SCHEDULED';
   return `<tr><td>${c?esc(c.flight):'SA'+(812+i*7)}</td><td>${c?c.ex.apt+'&rsaquo;'+c.im.apt:'BOG&rsaquo;???'}</td><td class="hs">${c?esc(c.p.name.replace('Fresh cut ','')):'Flowers'}</td><td><span class="st ${st.toLowerCase()}">${st}</span></td></tr>`}).join('')}${boardFill(cur?cur.cases.length:Math.min(5,quotaFor(store.S.role==='log'&&store.S.l2?store.S.day-(store.S.l2Start??store.S.day)+1:store.S.day)))}</table></div>
 </div></div>`;
 $('#famEd').onclick=editFamily;
 $('#toTrain')&&($('#toTrain').onclick=()=>go('train'));
 document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{if(store.S.cur){toast(L('Finish today\'s shift first.','Termina primero el turno de hoy.'));return}store.S.role=b.dataset.role;A.select();save();render()});
 $('#howH')&&($('#howH').onclick=()=>{A.select();go('howto')});
 homeLife();
 $('#toSkip')&&($('#toSkip').onclick=()=>{store.ivLevel=LOG?2:1;skipIvModal()});
 $('#toIv')&&($('#toIv').onclick=()=>{store.ivLevel=LOG?2:1;const LS=LOG?LESSONS2:LESSONS,DN=LOG?store.S.lessons2:store.S.lessons;store.lessonIdx=LS.findIndex((x,i)=>!DN.includes(i));if(store.lessonIdx<0)store.lessonIdx=0;store.ivLine=0;store.ivPhase='talk';store.ivPick=null;A.select();go('lesson')});
 $('#toRew')&&($('#toRew').onclick=()=>go('rewards'));$('#evL2')&&($('#evL2').onclick=()=>{A.select();toast(CODES.__L2__());save();render()});
 $('#exam')&&($('#exam').onclick=()=>modal(`<h2>${L('Take the exam?','¿Presentar el examen?')}</h2><p>${L('It costs $400 of your savings. Your family will still need food and rent tomorrow.','Cuesta $400 de tus ahorros. Mañana tu familia igual necesitará comida y arriendo.')}</p>`,L('Pay and take it','Pagar y presentarlo'),()=>{store.S.cash-=GOAL;store.S.won=true;save();A.good();playCinematic('end_good',{onEnd:()=>go('ending')})},L('Not yet','Todavía no')));
 /* after the first day, a short tour of the menus (once) */
 if(store.S.shifts>=1&&!store.S.toured&&!store.S.cur&&(!/[?&]test=1/.test(location.search)||window.__tourTest))setTimeout(()=>{if(store.view==='home'&&!document.querySelector('#layer .modal'))import('../tour.js').then(m=>m.startTour())},900);
 $('#startShift')&&($('#startShift').onclick=()=>{A.select();store.S.morning=null;if(!store.S.cur){if(startReview())return;newDay()}else store.S.cur.arrive=true;go('shift')});
}
export function nextEvent(){if(store.S.day<=1)return 'normal';const k=(store.S.day*7919)%100;return k<50?'normal':k<65?'rush':k<85?'audit':'urgent'}
