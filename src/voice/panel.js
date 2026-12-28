/* Panel de escucha: aparece mientras un personaje habla. Muestra el texto frase por frase,
   resalta la frase que suena, permite repetir todo o una frase (tocándola), bajar la velocidad y detener. */
import {store} from '../core/store.js';
import {on} from '../core/events.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {PROFILES,repeat,stop,isSlow,setSlow} from './voices.js';
import {sentences} from './pronounce.js';
import {saveG} from '../core/state.js';
let el=null,hideT=null;
function ensure(){if(el&&document.body.contains(el))return el;el=document.createElement('div');el.id='vpanel';el.setAttribute('role','region');el.setAttribute('aria-label','English audio');
 el.innerHTML=`<style>#vpanel{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;width:min(420px,calc(100% - 24px));background:var(--panelA);border:3px solid #0d0c11;border-radius:8px;box-shadow:0 6px 0 #0d0c11;padding:10px 12px;color:var(--ink);font-size:15px;display:none}
#vpanel.on{display:block}#vpanel .vsrc{margin-top:6px;font-size:11.5px;color:var(--soft)}#vpanel .vsrc.warn{color:#f2b84b}#vpanel.up{bottom:auto;top:calc(84px + env(safe-area-inset-top))}#vpanel .vh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;font-size:13px;color:var(--soft)}
#vpanel .vs span{cursor:pointer;border-radius:3px;padding:0 2px}#vpanel .vs span.cur{background:#f2b84b;color:#15131b}
#vpanel .vb{display:flex;gap:6px;margin-top:8px}#vpanel .vl{display:none;margin:6px 0 2px;font-size:13px;color:var(--soft)}#vpanel .vl.on{display:block}#vpanel .vl i{display:block;height:6px;border-radius:3px;background:var(--wall2);margin-top:4px;overflow:hidden}#vpanel .vl i b{display:block;height:100%;width:0;background:#f2b84b;transition:width .2s}#vpanel button{min-height:36px;padding:4px 10px;font-size:14px}</style>
 <div class="vh"><b id="vpWho"></b><span id="vpTip"></span></div><div class="vs" id="vpTxt" aria-live="polite"></div><div class="vl" id="vpLoad" role="status"><span></span><i><b></b></i></div>
 <div class="vb"><button class="btn2" id="vpRep"></button><button class="btn2" id="vpSlow" aria-pressed="false"></button><button class="btn2" id="vpStop"></button></div><div class="vsrc" id="vpSrc"></div>`;
 document.body.appendChild(el);
 el.querySelector('#vpRep').onclick=()=>repeat();el.querySelector('#vpStop').onclick=()=>{stop();hide()};
 el.querySelector('#vpSlow').onclick=()=>{setSlow(!isSlow());saveG();slowLabel();repeat()};
 el.querySelector('#vpTxt').onclick=e=>{const s=e.target.closest('[data-i]');if(s)repeat(+s.dataset.i)};
 return el}
/* the labels follow the language of the game at the moment it speaks */
function labels(){if(!el)return;el.querySelector('#vpTip').textContent=L('Tap a sentence to repeat it','Toca una frase para repetirla');el.querySelector('#vpRep').textContent='↺ '+L('Repeat','Repetir');el.querySelector('#vpStop').textContent='✕ '+L('Stop','Detener');el.setAttribute('aria-label',L('Voice','Voz'))}
function slowLabel(){const b=el&&el.querySelector('#vpSlow');if(b){b.textContent=isSlow()?L('Speed: slow','Velocidad: lenta'):L('Speed: normal','Velocidad: normal');b.setAttribute('aria-pressed',isSlow())}}
function hide(){if(el)el.classList.remove('on')}
/* When the sentences being read are already on the screen (a tutorial panel, an email, Juan's note, a
   definition), they light up right there and can be tapped to hear them again, and the floating box does not
   open. It only opens when the words heard are not written anywhere on the screen. */
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const vis=e=>!!(e&&e.offsetParent);
function inlineSpans(parts){const want=new Set(parts.map(norm)),found=[...document.querySelectorAll('.nS')].filter(e=>vis(e)&&want.has(norm(e.dataset.say)));if(found.length)return true;
 /* wrap the sentences inside the block next to the Listen button that was pressed */
 const f=store.SAY_FROM;if(!f||Date.now()-f.at>1500||!f.el.isConnected)return false;
 const box=f.el.closest('.dkRead,.dkQ,.dkJuan,.tDef,.dkCall,.kPrev,.nTx,.mcard,p,li')||f.el.parentElement;if(!box)return false;
 let hit=0;const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('button,textarea,.nS')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
 for(const n of nodes){const txt=n.nodeValue;if(!txt.trim())continue;const ss=sentences(txt);if(!ss.some(s=>want.has(norm(s))))continue;
  const frag=document.createDocumentFragment();let rest=txt;for(const s of ss){const at=rest.indexOf(s);if(at<0)continue;if(at>0)frag.appendChild(document.createTextNode(rest.slice(0,at)));
   if(want.has(norm(s))){const sp=document.createElement('span');sp.className='nS';sp.dataset.say=s;sp.textContent=s;frag.appendChild(sp);hit++}else frag.appendChild(document.createTextNode(s));rest=rest.slice(at+s.length)}
  if(rest)frag.appendChild(document.createTextNode(rest));n.parentNode.replaceChild(frag,n)}
 return hit>0}
function mark(text){const k=text==null?null:norm(text);document.querySelectorAll('.nS').forEach(e=>e.classList.toggle('cur',k!=null&&norm(e.dataset.say)===k))}
if(typeof document!=='undefined'&&!document.getElementById('nsCss')){const st=document.createElement('style');st.id='nsCss';st.textContent='.nS{cursor:pointer;border-radius:3px;padding:0 1px;transition:background .15s}.nS:hover{text-decoration:underline dotted}.nS.cur{background:#f2b84b;color:#15131b}';document.head.appendChild(st)}
let INLINE=false;
on('voice:start',({who,parts})=>{if(store.view==='cinematic')return;clearTimeout(hideT);INLINE=inlineSpans(parts||[]);if(INLINE){hide();return}
 const p=ensure();p.classList.add('on');labels();slowLabel();const sr=p.querySelector('#vpSrc');sr.textContent='';sr.className='vsrc';
 p.querySelector('#vpWho').textContent=(PROFILES[who]||PROFILES.juan).name[store.G.lang==='es'?1:0];
 p.querySelector('#vpTxt').innerHTML=(parts||[]).map((s,i)=>`<span data-i="${i}">${esc(s)}</span>`).join(' ')});
/* which voice is speaking: the recording, the voice made on this device, or the device's own voice */
on('voice:src',({kind,name,es})=>{if(!el)return;const sr=el.querySelector('#vpSrc');if(!sr)return;sr.className='vsrc';
 sr.textContent=kind==='rec'?L('Recorded voice','Voz grabada'):kind==='neural'?L('Game voice, made on this device','Voz del juego, generada en este equipo'):kind==='device'?L('Device voice: ','Voz del equipo: ')+name
  :kind==='recfail'?L('The recording could not be loaded; using the device voice.','No se pudo cargar la grabación; suena la voz del equipo.'):es?'':L('This device has no English voice, so it may sound with an accent.','Este equipo no tiene voz en inglés; por eso puede sonar con acento.');
 if(kind==='recfail'||kind==='none')sr.classList.add('warn')});
on('voice:dismiss',()=>{mark(null);clearTimeout(hideT);hide()});
on('voice:sentence',({i,text})=>{mark(text);if(!el||INLINE)return;el.querySelectorAll('#vpTxt span').forEach(s=>s.classList.toggle('cur',+s.dataset.i===i))});
on('voice:end',()=>{mark(null);if(!el||INLINE)return;el.querySelectorAll('#vpTxt span').forEach(s=>s.classList.remove('cur'));clearTimeout(hideT);hideT=setTimeout(hide,6000)});
/* the first time a sentence with this case's figures is played, the voice model is downloaded */
on('voice:loading',({p,mb})=>{const e=ensure();e.classList.add('on');const l=e.querySelector('#vpLoad');l.classList.add('on');
 l.querySelector('span').textContent=L(`Preparing Juan's voice for this case's figures (first time only, ${mb} MB): ${Math.round(p*100)}%`,`Preparando la voz de Juan para las cifras de este caso (solo la primera vez, ${mb} MB): ${Math.round(p*100)} %`);l.querySelector('b').style.width=Math.round(p*100)+'%'});
on('voice:loaded',({failed})=>{if(!el)return;const l=el.querySelector('#vpLoad');if(failed){l.querySelector('span').textContent=L('Could not load the voice: the device voice reads it this time.','No se pudo cargar la voz: esta vez lee la voz del dispositivo.');setTimeout(()=>l.classList.remove('on'),5000)}else l.classList.remove('on')});
on('cinematic:start',hide);
