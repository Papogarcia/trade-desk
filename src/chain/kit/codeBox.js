/* El cuadro «Código de resultado»: si aún no hay nombre, se escribe aquí mismo y el código se rehace con él. */
import {esc} from '../../core/util.js';import {L} from '../../i18n/i18n.js';import {saveG} from '../../core/state.js';
export const codeHelp=C=>C.name?L('Copy it and send it to your teacher. It only has your name, the score and the rules you missed.','Cópialo y envíaselo a tu profesor. Solo tiene tu nombre, el puntaje y las reglas que fallaste.')
 :L('Write your name so the code carries it, then copy it and send it to your teacher.','Escribe tu nombre para que el código lo lleve; luego cópialo y envíaselo a tu profesor.');
export const nameBox=C=>C.name?'':`<div class="czName" style="margin:0 0 8px"><label for="rcN">${L('Your name','Tu nombre')}</label><input id="rcN" maxlength="40" value="${esc(C.name||'')}" autocomplete="name"></div>`;
export function wireName(C,make){const n=document.getElementById('rcN');if(!n)return;const put=()=>{C.name=n.value.trim().slice(0,40);const r=document.getElementById('rcode');if(r)r.textContent=make()};n.oninput=put;n.onchange=()=>{put();saveG()}}
