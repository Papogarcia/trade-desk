/* ui/views/story.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app} from '../../core/util.js';
import {L,ix} from '../../i18n/i18n.js';
import {sp} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {FAMK,famN,fk} from '../../data/trade.js';
import {save,saveG} from '../../core/state.js';
import {go} from '../router.js';
import {menuCss} from './title.js';
import {playCinematic} from '../../cinematics/player.js';
/* ================= STORY (lore intro) ================= */
store.storyI=0;store.storyTimer=null;store.storyDone=false;store.storyBack='home';
export const STORY=[
 {art:()=>`<div class="art sky">${sp('plane',7)}<div class="crates">${sp('box',4)}${sp('box',4)}${sp('box',4)}</div></div>`,
  t:['Bogotá, 2027. Every night, cargo planes full of Colombian flowers take off from El Dorado airport. Colombia is one of the biggest flower exporters in the world, and most of its flowers fly to the United States.','Bogotá, 2027. Cada noche despegan del aeropuerto El Dorado aviones de carga llenos de flores colombianas. Colombia es uno de los mayores exportadores de flores del mundo, y la mayoría vuela a Estados Unidos.']},
 {art:()=>`<div class="art home">${['mom','sis','gma','dog'].map(k=>`<span class="fp">${sp(fk(k),7)}</span>`).join('')}</div>`,
  t:['At home your {M}, your {S}, your {G} and {D} are waiting for you. The bills never wait: rent, food, electricity, the bus.','En casa te esperan tu {M}, tu {S}, tu {G} y {D}. Las cuentas nunca esperan: arriendo, comida, luz, el bus.']},
 {art:()=>`<div class="art dream">${sp('globe',9)}<div class="cert">ENGLISH<br>CERTIFICATE<br><b>$400</b></div></div>`,
  t:['You study International Trade. Your dream: work remotely for a company abroad. For that you need an English certification. It costs $400, and you don\'t have it yet.','Estudias Comercio Internacional. Tu sueño: trabajar de forma remota para una empresa del exterior. Para eso necesitas una certificación de inglés. Cuesta $400, y todavía no los tienes.']},
 {art:()=>`<div class="art boss">${sp('boss',10)}<div class="tag2">JUAN<br><span>Export Manager</span></div></div>`,
  t:['Then a chance appears. Juan, export manager at El Dorado Cargo, hires you as a trade operations analyst. The booth is small. The responsibility is not.','Entonces aparece una oportunidad. Juan, gerente de exportaciones en El Dorado Cargo, te contrata como analista de operaciones. La caseta es pequeña. La responsabilidad no.']},
 {art:()=>`<div class="art job"><span class="st2 ap">APPROVED</span>${sp('box',7)}<span class="st2 rj">REJECTED</span></div>`,
  t:['Your job: check every document package before the flight leaves. Invoice, packing list, air waybill, export declaration. One wrong number and the cargo gets stuck at customs, and the fine comes out of your salary.','Tu trabajo: revisar cada paquete de documentos antes de que salga el vuelo. Factura, lista de empaque, guía aérea, declaración de exportación. Un número mal y la carga se queda en aduana, y la multa sale de tu sueldo.']},
 {art:()=>`<div class="art boss">${sp('boss',10)}</div>`,boss:1,
  t:['"Welcome, {name}. Here every paper must tell the same story, or it doesn\'t fly. Feed your family, save for that exam, and don\'t let a single error get past you. Ready?"','"Bienvenido, {name}. Aquí todos los papeles cuentan la misma historia, o no vuelan. Alimenta a tu familia, ahorra para ese examen y no dejes pasar ni un error. ¿Listo?"']}
];
export function vStory(){clearInterval(store.storyTimer);store.storyDone=false;
 const P=STORY[store.storyI],nm=store.S?store.S.name:L('analyst','analista'),full=P.t[ix()].replace('{name}',nm).replace(/\{([MSG])\}/g,(_,c)=>{const k={M:'mom',S:'sis',G:'gma'}[c];return FAMK[k][fk(k)][ix()].toLowerCase()+(famN(k)?' '+famN(k):'')}).replace('{D}',famN('dog'));
 app.innerHTML=menuCss+`<style>
.sty{min-height:100vh;display:grid;place-items:end center;padding:20px 16px 28px}
.sbox{width:min(760px,100%);background:var(--panelA);border:4px solid #0d0c11;border-radius:10px;box-shadow:0 10px 0 #0d0c11;padding:20px;cursor:pointer}
.art{height:190px;display:flex;align-items:center;justify-content:center;gap:16px;border-radius:6px;margin-bottom:14px;overflow:hidden;position:relative}
.art.sky{background:linear-gradient(#2c2b5e,#c76a63)}.art.home{background:linear-gradient(#5a4331,#4a3628)}.art.dream{background:linear-gradient(#1f4fa3,#7fc6e8)}.art.boss{background:linear-gradient(#36313f,#2b2735)}.art.job{background:linear-gradient(#5a4331,#4a3628)}
.art .crates{position:absolute;bottom:10px;right:14px;display:flex;gap:4px}
.fp{background:#4f7fae;border-radius:6px;padding:6px;line-height:0}
.cert{background:var(--paper);color:#2a241c;font-family:'Pixelify Sans';font-size:20px;padding:14px 18px;transform:rotate(3deg);box-shadow:4px 5px 0 #0005;text-align:center}.cert b{color:var(--pink);font-size:28px}
.tag2{font-family:'Pixelify Sans';font-size:30px;color:var(--gold)}.tag2 span{font-size:16px;color:var(--ink)}
.st2{font-family:'Pixelify Sans';font-size:26px;padding:4px 10px;border:4px solid currentColor;transform:rotate(-10deg)}.st2.ap{color:#5fd389}.st2.rj{color:#ff6a5e;transform:rotate(8deg)}
.stxt{font-size:18px;line-height:1.55;min-height:5.5em}
.sfoot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}
.dots2{display:flex;gap:6px}.dots2 i{width:10px;height:10px;background:var(--wall2)}.dots2 i.on{background:var(--gold)}
.skip{position:fixed;top:14px;right:14px;z-index:5}</style>
<button class="btn2 skip" id="skip">${L('Skip','Saltar')} &rsaquo;&rsaquo;</button>
<div class="sty"><div class="sbox" id="sbox">${P.art()}
 ${P.boss?`<div class="boss" style="margin-bottom:6px"><div><b>Juan, Export Manager</b></div></div>`:''}
 <div class="stxt" id="stxt" aria-live="polite"></div>
 <div class="sfoot"><div class="dots2">${STORY.map((x,i)=>`<i class="${i<=store.storyI?'on':''}"></i>`).join('')}</div><button class="btn" id="snext">${store.storyI<STORY.length-1?L('Next','Siguiente')+' &rsaquo;':L('Start working','Empezar a trabajar')}</button></div></div></div>`;
 const el=$('#stxt');let i=0;
 const fin=()=>{clearInterval(store.storyTimer);el.textContent=full;store.storyDone=true};
 if(store.RM)fin();else store.storyTimer=setInterval(()=>{i+=2;el.textContent=full.slice(0,i);if(i%6===0)A.tick();if(i>=full.length)fin()},28);
 const next=()=>{if(!store.storyDone){fin();return}A.paper();if(store.storyI<STORY.length-1){store.storyI++;vStory()}else endStory()};
 $('#sbox').onclick=e=>{if(e.target.id!=='snext')next()};$('#snext').onclick=next;
 $('#skip').onclick=()=>{clearInterval(store.storyTimer);endStory()};
}
export function endStory(){clearInterval(store.storyTimer);store.storyI=0;store.G.storySeen=true;
 if(store.S){store.S.introSeen=true;save();
  /* a brand new game goes straight on: review with Juan (the six topics in a row), then the job interview,
     then the first day with the guided package */
  if(store.storyBack==='home'&&!(store.S.lessons||[]).length&&!store.S.ivSkipped){store.ivLevel=1;store.lessonIdx=0;store.ivLine=0;store.ivPhase='talk';store.ivPick=null;store.S.onboarding=true;save();go('lesson');return}
  go(store.storyBack)}else{saveG();go('title')}}
export function playStory(back){store.storyI=0;store.storyBack=back||'home';playCinematic('intro',{onEnd:()=>endStory()})}
/* the old six static panels stay available as 'story' (vStory), e.g. for comparison */
