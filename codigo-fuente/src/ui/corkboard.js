/* ui/corkboard.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {esc,m0} from '../core/util.js';
import {GOAL} from '../core/settings.js';
import {L,es,ix} from '../i18n/i18n.js';
import {sp} from '../scene/sprites.js';
import {FAM,TIPS,fk} from '../data/trade.js';
import {moodLv} from '../core/mood.js';
/* ================= OFFICE CORKBOARD + WALL ================= */
export function corkBoard(){if(!store.S)return '';const lv=moodLv(),tip=TIPS[(store.S.day*7)%TIPS.length][ix()];
 const jn=lv>=3?L('NO. MORE. MISTAKES.','NO. MÁS. ERRORES.'):lv===2?L('Read the summary FIRST!','¡Lea el resumen PRIMERO!'):lv===1?L('Focus today, please.','Concentración hoy, por favor.'):(store.S.pstreak||0)>=3?L('Great work. Keep it up!','Gran trabajo. ¡Siga así!'):L('Check every page.','Revise cada página.');
 const mon=new Date().toLocaleDateString(es()?'es-CO':'en-US',{month:'short'}).toUpperCase().replace('.','');
 const fam=FAM.filter(([k])=>!store.S.family[k].dead&&!store.S.family[k].left).map(([k])=>sp(fk(k)+(store.S.family[k].st==='ok'?'':'_'+store.S.family[k].st),3)).join('');
 const gp=Math.min(100,Math.round(store.S.cash/GOAL*100));
 return `<div class="cork" aria-label="${L('Office board','Tablero de la oficina')}">
 <div class="ck-frame">
  <div class="ck-plate">${L('OFFICE BOARD','TABLERO')}</div>
  <div class="ck-note y" style="--r:-3deg"><i class="pin r"></i><b>${L('Tip of the day','Consejo del día')}</b><span>${esc(tip)}</span></div>
  <div class="ck-cal" style="--r:2deg"><i class="pin b"></i><div class="cm">${esc(mon)}</div><div class="cd">${store.S.day}</div><div class="cl">${L('DAY','DÍA')}</div></div>
  <div class="ck-photo" style="--r:4deg"><i class="pin g"></i><div class="ph-in">${fam||'<span class="small">♡</span>'}</div><div class="ph-cap">${L('My family','Mi familia')} ♥</div></div>
  <div class="ck-note p ${lv>=2?'mad':''}" style="--r:-2deg"><i class="pin y"></i><b>${L('From Juan','De Juan')}</b><span>${esc(jn)} <em>—J</em></span></div>
  <div class="ck-ticket" style="--r:1deg"><i class="pin r"></i><b>${L('ENGLISH EXAM','EXAMEN DE INGLÉS')}</b><div class="tk-bar"><i style="width:${store.S.won?100:gp}%"></i></div><span>$${m0(store.S.cash)} / $${GOAL}</span></div>
  <div class="ck-map" style="--r:-4deg"><i class="pin b"></i><svg viewBox="0 0 60 40" width="100%" height="60"><rect width="60" height="40" fill="#bfe3f5"/><path d="M8 6h14l4 8-6 6-8-2-4-6z" fill="#7aa35b"/><path d="M30 22l6-2 4 6-2 10-6-4z" fill="#7aa35b"/><path d="M33 24 Q28 14 20 12" stroke="#e0577a" stroke-width="1.4" fill="none" stroke-dasharray="2 2"/><circle cx="33" cy="24" r="1.8" fill="#e0577a"/><circle cx="20" cy="12" r="1.8" fill="#e0577a"/></svg><span>BOG ✈ MIA</span></div>
 </div></div>`}
document.head.insertAdjacentHTML('beforeend',`<style>
body.ingame{background-color:#1d1a24;background-image:linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(#1d1a24,#17141d);background-size:32px 32px,32px 32px,100% 100%;background-attachment:fixed}
.cork{min-height:100%}
.ck-frame{position:relative;height:100%;min-height:330px;background:#a6763f;background-image:radial-gradient(#8e6232 1px,transparent 1.5px),radial-gradient(#b98850 1px,transparent 1.5px);background-size:9px 9px,13px 13px;background-position:0 0,4px 6px;border:10px solid #5a3a22;border-radius:6px;box-shadow:inset 0 0 0 3px #3e2716,0 8px 0 #0d0c11;padding:40px 14px 14px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-content:space-evenly}
.ck-plate{position:absolute;top:-6px;left:50%;transform:translateX(-50%);background:#2b2735;color:var(--gold);border:3px solid #c9a227;padding:2px 14px;font:700 13px Inter;letter-spacing:2px;white-space:nowrap}
.ck-frame>div:not(.ck-plate){position:relative;transform:rotate(var(--r,0deg));box-shadow:3px 4px 0 #0005}
.pin{position:absolute;top:-6px;left:50%;width:10px;height:10px;border-radius:50%;margin-left:-5px;box-shadow:1px 2px 0 #0006;z-index:2}.pin.r{background:#e0403a}.pin.b{background:#3e7fb8}.pin.g{background:#3e9b57}.pin.y{background:#f2b84b}
.ck-note{padding:12px 10px 10px;color:#2a241c;font:500 13px/1.35 Inter;display:flex;flex-direction:column;gap:4px}.ck-note b{font-size:12px;text-transform:uppercase;letter-spacing:.5px}
.ck-note.y{background:#f7e27a;grid-column:span 2}.ck-note.p{background:#f7b7c8;grid-column:span 2}.ck-note.p.mad{background:#ff8a7a}.ck-note em{font-style:normal;font-weight:700}
.ck-cal{background:#fff;text-align:center;color:#2a241c;padding:0 0 6px;font-family:Inter}.ck-cal .cm{background:#c0392b;color:#fff;font:700 12px Inter;padding:3px 0}.ck-cal .cd{font:800 34px/1 Inter;margin-top:4px}.ck-cal .cl{font:700 10px Inter;color:#7a705f}
.ck-photo{background:#fbf7ee;padding:8px 8px 4px}.ph-in{background:#4f7fae;display:flex;flex-wrap:wrap;justify-content:center;gap:2px;padding:4px;line-height:0;min-height:44px}.ph-cap{font:600 12px Inter;color:#2a241c;text-align:center;margin-top:4px}
.ck-ticket{background:#e9f0f7;color:#2a241c;padding:10px;font:600 12px Inter;display:flex;flex-direction:column;gap:5px;border-left:6px dashed #3e7fb8}.tk-bar{height:8px;background:#c9d6e3}.tk-bar i{display:block;height:100%;background:#f2b84b}
.ck-map{background:#fff;padding:6px;font:700 11px Inter;color:#2a241c;text-align:center;grid-column:span 2}
</style>`);
