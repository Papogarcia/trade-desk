/* scene/portraits.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {esc} from '../core/util.js';
import {L,es,ix} from '../i18n/i18n.js';
import {PAL,SP,sp,spr} from './sprites.js';
import {A} from '../audio/audio.js';
import {FAMK,petDefault} from '../data/trade.js';
import {moodLv} from '../core/mood.js';
import './portrait-data.js';
/* ================= JUAN (detailed 32x32) ================= */
(()=>{const lg=document.querySelector('#goHome svg');if(lg)lg.outerHTML=`<span class="lgJ">${spr(SP.bossMad,PAL.bossMad,26/32)}</span>`})();
document.head.insertAdjacentHTML('beforeend','<style>.lgJ{display:inline-grid;place-items:center;width:30px;height:30px;background:#e0573b;border:2px solid #0d0c11;border-radius:6px;overflow:hidden;line-height:0}.lgJ svg{margin-top:2px}</style>');

export function moodKey(){const lv=moodLv();return lv>=2?'bossMad':(lv===0&&(store.S.pstreak||0)>=3?'bossWink':'boss')}
export const GREET={3:[['Don\'t even talk to me. I\'m still steaming about yesterday.','Ni me hable. Todavía estoy echando humo por lo de ayer.'],['You again? Deep breaths... for both of us.','¿Usted otra vez? Respire hondo… y yo también.']],
 2:[['I\'m watching you today, {n}. Closely.','Hoy lo estoy vigilando, {n}. De cerca.'],['Yesterday I almost had a heart attack. Today: zero mistakes.','Ayer casi me da algo. Hoy: cero errores.']],
 1:[['Good morning... sort of. Let\'s see if today goes better.','Buenos días… más o menos. A ver si hoy sí.'],['I want focus today, {n}. FOCUS.','Hoy quiero concentración, {n}. CON-CEN-TRA-CIÓN.']],
 t:[['My best analyst is here! Come in, come in.','¡Llegó mi mejor analista! Siga, siga.'],['I saved you some of the good coffee, {n}. Don\'t tell anyone.','Le guardé del café bueno, {n}. No le cuente a nadie.']]};
export function moodGreet(){const lv=moodLv(),k=lv>0?lv:((store.S.pstreak||0)>=3?'t':null);if(!k)return '';const a=GREET[k];return a[store.S.day%a.length][ix()].replace(/\{n\}/g,store.S.name)+' '}

/* ================= FAMILY PORTRAITS (detailed 32x32) ================= */

/* family moods: hungry / sick */
store.pickKinds={mom:'mom',sis:'sis',gma:'gma',dog:'dog'};
export function famPicker(pre,keys){keys=keys||['mom','sis','gma','dog'];const cur=k=>(pre==='fe_'?(store.S.famKind||{})[k]:null)||k;
 return keys.map(k=>`<div class="fpk"><div class="fpb">${Object.entries(FAMK[k]).map(([kk,lab])=>`<button type="button" class="fkb ${cur(k)===kk?'on':''}" data-fk="${k}" data-v="${kk}" aria-pressed="${cur(k)===kk}"><span class="fkf">${sp(kk,4)}</span><span>${lab[ix()]}</span></button>`).join('')}</div><input id="${pre}${k}" maxlength="14" autocomplete="off" ${pre==='fe_'?`value="${esc((store.S.famNames||{})[k]||'')}"`:''} placeholder="${k==='dog'?petDefault(cur(k)):L('Name (optional)','Nombre (opcional)')}"></div>`).join('')}
export function wireFamPicker(pre){document.querySelectorAll('[data-fk]').forEach(b=>b.onclick=()=>{const k=b.dataset.fk,v=b.dataset.v;store.pickKinds[k]=v;A.select();
 document.querySelectorAll(`[data-fk="${k}"]`).forEach(x=>{const on=x.dataset.v===v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 if(k==='dog'){const i=document.getElementById(pre+'dog');if(i)i.placeholder=petDefault(v)}})}
document.head.insertAdjacentHTML('beforeend',`<style>
.famIn{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))!important;gap:10px!important}
.fpk{background:var(--wall);border-radius:8px;padding:8px;display:grid;gap:6px;text-align:left}
.fpb{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.fkb{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;background:#15131b;border:3px solid #15131b;border-radius:8px;color:var(--soft);font:600 14px Inter;min-height:auto;box-shadow:none;cursor:pointer}
.fkb.on{border-color:#f2b84b;color:#f3ead3;background:#2b2633}
.fkf{background:#4f7fae;border-radius:6px;line-height:0;padding:2px}
.fpk input{font:600 16px Inter;padding:9px;border-radius:6px;border:3px solid #0d0c11;background:var(--paper);color:#2a241c;min-height:44px;width:100%}
</style>`);


export function boardFill(n){const rows=[['AV 9420','BOG›MAD','Pasajeros','Passengers','BOARDING'],['LA 4031','BOG›LIM','Pasajeros','Passengers','ON TIME'],['CM 0211','BOG›PTY','Pasajeros','Passengers','ON TIME'],['AA 0920','BOG›MIA','Pasajeros','Passengers','DELAYED'],['DL 0478','BOG›ATL','Pasajeros','Passengers','ON TIME'],['IB 6584','BOG›MAD','Pasajeros','Passengers','GATE 14']];
 return rows.slice(0,Math.max(0,7-n)).map(r=>`<tr class="other"><td>${r[0]}</td><td>${r[1]}</td><td class="hs">${es()?r[2]:r[3]}</td><td><span class="st ${r[4]==='DELAYED'?'held':r[4]==='BOARDING'?'boarding':'scheduled'}">${r[4]}</span></td></tr>`).join('')}
document.head.insertAdjacentHTML('beforeend','<style>.board tr.other td{color:#6f6a7a}.board tr.other .st{opacity:.75}</style>');
