/* ui/views/codes.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,esc} from '../../core/util.js';
import {L} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {confetti} from '../fx.js';
import {hud} from '../header.js';
import {runCode} from '../../core/codes.js';
export function vCodes(){
 app.innerHTML=`<style>.cd{padding:30px 16px 60px;max-width:640px}.cd h1{font-size:clamp(30px,4.5vw,44px)}.cdbox{background:var(--wall);border-radius:6px;padding:18px;margin-top:16px;display:grid;gap:10px}
.cdbox input{font:600 20px 'IBM Plex Mono',monospace;letter-spacing:2px;text-transform:uppercase;padding:12px;border-radius:6px;border:3px solid #0d0c11;background:var(--panel);color:var(--gold);min-height:50px;width:100%}
#cdMsg{min-height:24px;font-weight:600}</style>
<div class="wrap cd"><h1>${L('Codes','Códigos')}</h1><p class="muted">${L('Enter a secret code. Codes change this save only','Escribe un código secreto. Los códigos solo cambian esta partida')} (${esc(store.S.name)}).</p>
<div class="cdbox"><input id="cdIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button class="btn" id="cdGo">${L('Use code','Usar código')}</button><div id="cdMsg"></div></div></div>`;
 const go1=()=>{const v=$('#cdIn').value.trim();if(!v)return;const r=runCode(v),m=$('#cdMsg');if(r){A.good();confetti();m.style.color='#7be08a';m.textContent=r;$('#cdIn').value='';hud()}else{A.bad();m.style.color='#ff8a7a';m.textContent=L('That code does not exist.','Ese código no existe.')}};
 $('#cdGo').onclick=go1;$('#cdIn').onkeydown=e=>{if(e.key==='Enter')go1()};
}
