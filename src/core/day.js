/* core/day.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {$} from './util.js';
import {SHIFT_SECS} from './settings.js';
import {syncAudio} from '../ui/header.js';
import {L} from '../i18n/i18n.js';
import {sp} from '../scene/sprites.js';
import {A} from '../audio/audio.js';
import {EVENTS} from '../data/trade.js';
import {save} from './state.js';
import {rankOf} from './progress.js';
import {makeCase} from './cases.js';
import {setSky} from '../scene/scene.js';
import {clockText} from '../ui/header.js';
import {nextEvent} from '../ui/views/home.js';
import {endDay} from './economy.js';
import {genBooking} from './bookings.js';
import {modal} from '../ui/modals.js';
import {makeTutCase} from '../ui/tutorial.js';
import {hintTick,nextStep2} from '../ui/help.js';
/* ================= DAY LOOP ================= */
export const PAPERS=['sum','inv','pl','awb','dex'];
// Packages per day grow with experience: days 1-2 → 1, 3-4 → 2, 5-6 → 3, 7-8 → 4, 9-10 → 5, then the full day.
export function coolDown(){store.S.anger=Math.max(0,(store.S.anger||0)-30)}
export function quotaFor(d){return d<=2?1:d<=4?2:d<=6?3:d<=8?4:d<=10?5:99}
export function newDay(){
 const ev=nextEvent(),E=EVENTS[ev],lvl=rankOf(store.S.xp);
 const LOG=store.S.role==='log'&&store.S.l2,ck=LOG?'carry2':'carry';const carry=(store.S[ck]||[]).slice(0,E.cases);carry.forEach(c=>{delete c.urgent});store.S[ck]=[];
 coolDown();if(LOG&&store.S.l2Start==null)store.S.l2Start=store.S.day;
 const nDay=LOG?store.S.day-store.S.l2Start+1:store.S.day,n=Math.min(E.cases,quotaFor(nDay)),qm=Math.max(1,5/n);carry.splice(n);
 const cases=carry.concat(Array.from({length:Math.max(0,n-carry.length)},()=>LOG?genBooking():makeCase(lvl,E.audit,store.S.day<=2)));
 if(!LOG&&!store.S.tutDone&&(store.S.day<=3||store.S.tutForce)&&!carry.length){cases[0]=makeTutCase();store.S.tutForce=false}
 store.S.cur={ev,cases,qm,i:0,tab:'sum',flags:[],res:[],phase:'inspect',time:store.S.late?40:0,wasLate:store.S.late,urgentStart:null,carried:carry.length,ledger:{ok:0,perfect:0,cit:0,bonus:0,pay:0},arrive:true,intro:true,posn:null,zs:PAPERS.slice(),kind:LOG?'log':'docs',form:{ch:'',fi:null,pk:null}};
 store.S.late=false;save();
}
export const wide=()=>matchMedia('(min-width:900px)').matches;
export function startTimer(){stopTimer();store.timer=setInterval(()=>{const s=store.S&&store.S.cur;if(!s||store.view!=='shift'||s.phase!=='inspect'||$('#layer').children.length)return;if(s.time===SHIFT_SECS-60)syncAudio();
 s.time++;setSky(s.time/SHIFT_SECS);try{hintTick(s);if(s.kind==='log')nextStep2()}catch(_){}const el=$('#clock');if(el)el.textContent=clockText(s.time);const left=SHIFT_SECS-s.time;
 const ch=$('#clockChip');if(ch)ch.classList.toggle('late',left<=60);if(left<=30&&left>0)A.tick();
 const c=s.cases[s.i];if(c&&c.urgent&&s.urgentStart!==null){const u=$('#urg');const rem=90-(s.time-s.urgentStart);if(u)u.textContent=rem>0?rem+L('s left for the bonus',' s para el bono'):L('Bonus time is over','Se acabó el tiempo del bono')}
 if(s.time%5===0)save();if(left<=0)timeUp()},1000)}
export function stopTimer(){clearInterval(store.timer);store.timer=null}
export function timeUp(){const s=store.S.cur;stopTimer();A.bell();const rest=s.cases.slice(s.i);store.S[s.kind==='log'?'carry2':'carry']=rest;s.phase='done';save();
 modal(`<div class="boss"><div class="face">${sp('boss',4)}</div><div><b>Juan</b><br>${rest.length?L(`It's 18:00, the terminal is closing. ${rest.length} package(s) will wait for you tomorrow. No fine, but keep the pace.`,`Son las 18:00, la terminal cierra. ${rest.length} paquete(s) te esperan mañana. Sin multa, pero mantén el ritmo.`):L('18:00. Good timing.','18:00. Buen tiempo.')}</div></div>`,L('See today\'s pay','Ver la paga de hoy'),()=>endDay())}
