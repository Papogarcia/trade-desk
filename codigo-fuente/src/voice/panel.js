/* Panel de escucha: aparece mientras un personaje habla. Muestra el texto frase por frase,
   resalta la frase que suena, permite repetir todo o una frase (tocándola), bajar la velocidad y detener. */
import {store} from '../core/store.js';
import {on} from '../core/events.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {PROFILES,repeat,stop,isSlow,setSlow} from './voices.js';
import {saveG} from '../core/state.js';
let el=null,hideT=null;
function ensure(){if(el&&document.body.contains(el))return el;el=document.createElement('div');el.id='vpanel';el.setAttribute('role','region');el.setAttribute('aria-label','English audio');
 el.innerHTML=`<style>#vpanel{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;width:min(420px,calc(100% - 24px));background:var(--panelA);border:3px solid #0d0c11;border-radius:8px;box-shadow:0 6px 0 #0d0c11;padding:10px 12px;color:var(--ink);font-size:15px;display:none}
#vpanel.on{display:block}#vpanel .vh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;font-size:13px;color:var(--soft)}
#vpanel .vs span{cursor:pointer;border-radius:3px;padding:0 2px}#vpanel .vs span.cur{background:#f2b84b;color:#15131b}
#vpanel .vb{display:flex;gap:6px;margin-top:8px}#vpanel .vl{display:none;margin:6px 0 2px;font-size:13px;color:var(--soft)}#vpanel .vl.on{display:block}#vpanel .vl i{display:block;height:6px;border-radius:3px;background:var(--wall2);margin-top:4px;overflow:hidden}#vpanel .vl i b{display:block;height:100%;width:0;background:#f2b84b;transition:width .2s}#vpanel button{min-height:36px;padding:4px 10px;font-size:14px}</style>
 <div class="vh"><b id="vpWho"></b><span>${L('Tap a sentence to repeat it','Toca una frase para repetirla')}</span></div><div class="vs" id="vpTxt" aria-live="polite"></div><div class="vl" id="vpLoad" role="status"><span></span><i><b></b></i></div>
 <div class="vb"><button class="btn2" id="vpRep">↺ ${L('Repeat','Repetir')}</button><button class="btn2" id="vpSlow" aria-pressed="false"></button><button class="btn2" id="vpStop">✕ ${L('Stop','Detener')}</button></div>`;
 document.body.appendChild(el);
 el.querySelector('#vpRep').onclick=()=>repeat();el.querySelector('#vpStop').onclick=()=>{stop();hide()};
 el.querySelector('#vpSlow').onclick=()=>{setSlow(!isSlow());saveG();slowLabel();repeat()};
 el.querySelector('#vpTxt').onclick=e=>{const s=e.target.closest('[data-i]');if(s)repeat(+s.dataset.i)};
 return el}
function slowLabel(){const b=el&&el.querySelector('#vpSlow');if(b){b.textContent=isSlow()?L('Speed: slow','Velocidad: lenta'):L('Speed: normal','Velocidad: normal');b.setAttribute('aria-pressed',isSlow())}}
function hide(){if(el)el.classList.remove('on')}
on('voice:start',({who,parts})=>{if(store.view==='cinematic')return;clearTimeout(hideT);const p=ensure();p.classList.add('on');slowLabel();
 p.querySelector('#vpWho').textContent=(PROFILES[who]||PROFILES.juan).name[store.G.lang==='es'?1:0];
 p.querySelector('#vpTxt').innerHTML=(parts||[]).map((s,i)=>`<span data-i="${i}">${esc(s)}</span>`).join(' ')});
on('voice:sentence',({i})=>{if(!el)return;el.querySelectorAll('#vpTxt span').forEach(s=>s.classList.toggle('cur',+s.dataset.i===i))});
on('voice:end',()=>{if(!el)return;el.querySelectorAll('#vpTxt span').forEach(s=>s.classList.remove('cur'));clearTimeout(hideT);hideT=setTimeout(hide,6000)});
/* the first time a sentence with this case's figures is played, the voice model is downloaded */
on('voice:loading',({p,mb})=>{const e=ensure();e.classList.add('on');const l=e.querySelector('#vpLoad');l.classList.add('on');
 l.querySelector('span').textContent=L(`Preparing Juan's voice for this case's figures (first time only, ${mb} MB): ${Math.round(p*100)}%`,`Preparando la voz de Juan para las cifras de este caso (solo la primera vez, ${mb} MB): ${Math.round(p*100)} %`);l.querySelector('b').style.width=Math.round(p*100)+'%'});
on('voice:loaded',({failed})=>{if(!el)return;const l=el.querySelector('#vpLoad');if(failed){l.querySelector('span').textContent=L('Could not load the voice: the device voice reads it this time.','No se pudo cargar la voz: esta vez lee la voz del dispositivo.');setTimeout(()=>l.classList.remove('on'),5000)}else l.classList.remove('on')});
on('cinematic:start',hide);
