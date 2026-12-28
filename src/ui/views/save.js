/* ui/views/save.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,esc,m0} from '../../core/util.js';
import {L} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {fixSlot,save} from '../../core/state.js';
import {go} from '../router.js';
import {toast} from '../fx.js';
import {modal} from '../modals.js';
import {decodeSave,encodeSave} from '../../core/savecodes.js';
export function vSave(){
 app.innerHTML=`<style>.sv{padding:30px 16px 60px;max-width:760px}.sv h1{font-size:clamp(30px,4.5vw,44px)}
.box2{background:var(--wall);border-radius:6px;padding:18px;margin-top:16px}.box2 h3{font-size:22px;margin-bottom:6px}
textarea{width:100%;min-height:110px;font:14px 'IBM Plex Mono',monospace;background:var(--panel);color:var(--ink);border:2px solid #0d0c11;border-radius:4px;padding:10px;resize:vertical}
.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}#svMsg{min-height:22px;margin-top:8px;color:#ff8a7a}</style>
<div class="wrap sv"><h1>${L('Save code','Código de partida')}</h1><p class="muted">${L('This save is stored in this browser automatically. Use a code to move it to another phone or computer.','Esta partida se guarda sola en este navegador. Usa un código para pasarla a otro celular o computador.')}</p>
 <div class="box2"><h3>${L('Copy the code for','Copiar el código de')} ${esc(store.S.name)}</h3><p class="small muted">${L('Day','Día')} ${store.S.day}, $${m0(store.S.cash)}, ${m0(store.S.xp)} XP.</p><textarea id="outCode" readonly>${encodeSave()}</textarea><div class="row"><button class="btn" id="cp">${L('Copy code','Copiar código')}</button></div></div>
 <div class="box2"><h3>${L('Load a code into this slot','Cargar un código en esta ranura')}</h3><textarea id="inCode" placeholder="${L('Paste your code here','Pega aquí tu código')}"></textarea><div class="row"><button class="btn2" id="ld">${L('Load code','Cargar código')}</button></div><div id="svMsg" class="small"></div></div></div>`;
 $('#cp').onclick=async()=>{const t=$('#outCode');try{await navigator.clipboard.writeText(t.value);toast(L('Code copied.','Código copiado.'))}catch(e){t.focus();t.select();toast(L('Select the code and copy it.','Selecciona el código y cópialo.'))}};
 $('#ld').onclick=()=>{try{const ns=decodeSave($('#inCode').value);modal(`<h2>${L('Load this save?','¿Cargar esta partida?')}</h2><p>${esc(ns.name||'Trader')}: ${L('Day','Día')} ${ns.day||1}, $${m0(ns.cash||0)}, ${m0(ns.xp)} XP. ${L('It replaces the save in this slot.','Reemplaza la partida de esta ranura.')}</p>`,L('Yes, load it','Sí, cargarla'),()=>{store.S=fixSlot(ns);save();toast(L('Save loaded.','Partida cargada.'));go('home')},L('Cancel','Cancelar'))}catch(e){$('#svMsg').textContent=L('That code does not look right. Copy the whole code and try again.','Ese código no se ve bien. Copia el código completo e inténtalo otra vez.');A.bad()}};
}
