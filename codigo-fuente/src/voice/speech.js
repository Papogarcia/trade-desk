/* voice/speech.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {say,englishVoices} from './voices.js';
import {$,esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {saveG} from '../core/state.js';
import {modal} from '../ui/modals.js';
// Listen: reads English text aloud with the device voice (works offline on most phones)
export function sayBtn(t){return 'speechSynthesis' in window?`<button class="say" data-say="${esc(t)}" title="Listen" aria-label="Listen">&#128266;</button>`:''}
// ---- English voice: picks the most natural voice on the device and reads sentence by sentence ----
store.VOICES=[];export function loadVoices(){try{store.VOICES=englishVoices()}catch(_){}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.addEventListener?.('voiceschanged',loadVoices)}
export function vScore(v){let s=0;const n=v.name;
 if(/natural|neural|premium|enhanced|online/i.test(n))s+=100;
 if(/google (us|uk) english/i.test(n))s+=40;
 if(/google us english|google uk english female|samantha|\bava\b|aria|jenny|\bguy\b|\bzoe\b|allison|evan|nathan|serena|michelle|ana\b|emma|brian|andrew|christopher|eric/i.test(n))s+=60;
 if(/en[-_]US/i.test(v.lang))s+=20;else if(/en[-_](GB|AU|CA|IE)/i.test(v.lang))s+=10;
 if(/compact|espeak|novelty|albert|bad news|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|fred|junior|ralph|kathy|superstar|wobble|grandma|grandpa|rocko|shelley|reed|sandy|eddy|flo/i.test(n))s-=80;
 return s}
export function bestVoice(){if(!store.VOICES.length)loadVoices();const off=navigator.onLine===false,ok=v=>!(off&&v.localService===false),pick=store.G.voice&&store.VOICES.find(v=>v.name===store.G.voice&&ok(v));return pick||store.VOICES.filter(ok).sort((a,b)=>vScore(b)-vScore(a))[0]||null}
/* reads English text aloud with the character's own voice (Juan by default); see voice/voices.js */
export function speakText(t,who){say(who||'juan',String(t),{explicit:true})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-say]');if(!b)return;e.stopPropagation();try{speakText(b.dataset.say,b.dataset.who)}catch(_){}},true);
export function voiceModal(){loadVoices();const list=store.VOICES.slice().sort((a,b)=>vScore(b)-vScore(a)).slice(0,14),cur=bestVoice(),dv=!!store.G.deviceVoice;
 const devList=list.length?`<div style="display:grid;gap:6px;max-height:30vh;overflow:auto;text-align:left;margin:8px 0">${list.map(v=>`<label style="display:flex;gap:10px;align-items:center;background:var(--wall);padding:8px 10px;border-radius:6px;cursor:pointer"><input type="radio" name="vv" value="${esc(v.name)}" ${cur&&cur.name===v.name?'checked':''}><span><b>${esc(v.name)}</b><br><span class="small muted">${esc(v.lang)}${v.localService===false?' · '+L('needs internet','necesita internet'):''}</span></span></label>`).join('')}</div>`:`<p class="small">${L('No English voice was found on this device.','No se encontró ninguna voz en inglés en este dispositivo.')}</p>`;
 const html=`<h2>${L('Character voices','Voces de los personajes')}</h2>
 <p class="small" style="text-align:left">${L('Juan and the other characters speak with natural, native English voices recorded with Kokoro, a free open-source voice model. They work offline and do not depend on this device.','Juan y los demás personajes hablan con voces naturales en inglés nativo, grabadas con Kokoro, un modelo de voz libre y gratuito. Funcionan sin conexión y no dependen de este dispositivo.')}</p>
 <div style="display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin:8px 0"><span class="small">${L('Speed','Velocidad')}</span>${[[.9,L('Slow','Lenta')],[1,L('Normal','Normal')],[1.1,L('Fast','Rápida')]].map(([r,n])=>`<button class="btn2 vr ${ (store.G.vrate||1)===r?'on':''}" data-vr="${r}" style="min-height:40px;${(store.G.vrate||1)===r?"background:var(--gold);color:#15131b":""}">${n}</button>`).join('')}</div>
 <button class="btn2" id="vTest" style="width:100%;margin-top:4px">&#128266; ${L('Test voice','Probar voz')}</button>
 <label style="display:flex;gap:10px;align-items:flex-start;text-align:left;background:var(--wall);padding:10px 12px;border-radius:6px;margin-top:12px;cursor:pointer"><input type="checkbox" id="devV" ${dv?'checked':''} style="width:22px;height:22px;flex:none;margin-top:2px;accent-color:#f2b84b"><span><b>${L("Also read case figures with this device's voice",'Leer también las cifras de cada caso con la voz del dispositivo')}</b><br><span class="small muted">${L('Sentences with figures that change in every game have no recording. Off: they are highlighted in silence. On: the device voice reads them (it may sound less natural).','Las frases con cifras que cambian en cada partida no tienen grabación. Apagado: se resaltan en silencio. Encendido: las lee la voz del dispositivo (puede sonar menos natural).')}</span></span></label>
 <div id="devBox" style="display:${dv?'block':'none'}">${devList}</div>`;
 modal(html,L('Save','Guardar'),()=>{saveG()});
 const L2=$('#layer');L2.querySelectorAll('[name=vv]').forEach(r=>r.onchange=()=>{store.G.voice=r.value;store.G.voiceFor=store.G.voiceFor||{};store.G.voiceFor.juan=r.value});
 const dev=L2.querySelector('#devV');dev.onchange=()=>{store.G.deviceVoice=dev.checked;L2.querySelector('#devBox').style.display=dev.checked?'block':'none'};
 L2.querySelectorAll('[data-vr]').forEach(b=>b.onclick=()=>{store.G.vrate=+b.dataset.vr;L2.querySelectorAll('[data-vr]').forEach(x=>{x.style.background=x===b?'var(--gold)':'';x.style.color=x===b?'#15131b':''});speakText('All documents use the same figures.')});
 $('#vTest').onclick=()=>speakText('All documents use the same figures. Which one do you trust?')}
document.head.insertAdjacentHTML('beforeend',`<style>.say{display:inline-grid;place-items:center;width:34px;height:34px;min-height:34px;padding:0;margin-left:6px;border-radius:50%;border:2px solid #2a241c;background:#f2b84b;color:#2a241c;font-size:16px;cursor:pointer;vertical-align:middle;box-shadow:none}</style>`);
