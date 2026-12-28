/* ui/tutorial.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {$,esc,m0} from '../core/util.js';
import {L,ix} from '../i18n/i18n.js';
import {sp} from '../scene/sprites.js';
import {A} from '../audio/audio.js';
import {save} from '../core/state.js';
import {ERR,genCase,makeCase} from '../core/cases.js';
import {front} from './views/shift.js';
import {coach,phone} from './modals.js';
import {sayBtn} from '../voice/speech.js';
/* ================= GUIDED FIRST PACKAGE ================= */
export function makeTutCase(){for(let k=0;k<20;k++){const c=genCase(),E0=ERR.find(e=>e.id==='qty');const r=E0.apply(c,c.d);c.errors=[Object.assign({id:'qty',name:E0.name,term:E0.term},r)];
 const lf=r.f.find(f=>/^pl\.l\d+\.stems$/.test(f));if(lf){c.tut={line:+lf.split('.')[1].slice(1),lf,tf:r.f.find(f=>f==='pl.stems')};return c}}return makeCase(0)}
store.TUT=null;
export function tutStart(){if(store.TUT)return;store.TUT={st:0,iv:setInterval(tutTick,350)};tutTick()}
export function tutEnd(done){if(!store.TUT)return;clearInterval(store.TUT.iv);store.TUT=null;document.querySelectorAll('.tuthl').forEach(e=>e.classList.remove('tuthl'));const t=$('#tut');if(t)t.remove();if(done){store.S.tutDone=true;store.S.coach=true;save()}}
export function tutTarget(sel,pid){if(pid){if($('#surf')){const s=store.S.cur;if(s.zs[s.zs.length-1]!==pid)front(pid)}else if(store.S.cur.tab!==pid){return $(`#tabs [data-t="${pid}"]`)}}return typeof sel==='function'?sel():$(sel)}
export function tutTick(){const s=store.S.cur;if(!store.TUT)return;
 if(store.view!=='shift'||!s||!s.cases[s.i]||!s.cases[s.i].tut){if(store.view==='shift'&&s&&s.phase!=='inspect')return;tutEnd(false);return}
 const c=s.cases[s.i],T=c.tut,ln=c.lines[T.line];
 if(s.phase!=='inspect'){tutEnd(true);setTimeout(()=>phone(L('That\'s how it\'s done! From tomorrow you check on your own. Golden rule: compare every document against the order summary.','¡Así se hace! Desde mañana revisas tú solo. Regla de oro: compara cada documento contra el order summary.')),700);return}
 if($('#layer').children.length){const t=$('#tut');if(t)t.style.display='none';return}
 // step logic
 if(store.TUT.st===2&&s.flags.includes(T.lf))store.TUT.st=T.tf?3:4;
 if(store.TUT.st===3&&s.flags.includes(T.tf))store.TUT.st=4;
 const sumRow=()=>{const p=document.querySelector('.paper[data-p="sum"]');if(!p)return null;return [...p.querySelectorAll('tr')].find(r=>/Varieties/.test(r.textContent))||p};
 const steps=[
  {pid:'sum',sel:sumRow,en:`This is the ORDER SUMMARY. It is the truth: it is always right. Look at the ${ln.v} line: ${m0(ln.stems)} stems.`,t:L(`This is the ORDER SUMMARY. It is the truth: it is always right. Look at the ${ln.v} line: ${m0(ln.stems)} stems.`,`Este es el ORDER SUMMARY. Es la verdad: siempre está bien. Mira la línea de ${ln.v}: ${m0(ln.stems)} tallos (stems).`),next:1},
  {pid:'pl',sel:'.paper[data-p="pl"]',en:`Now the PACKING LIST. Find the same variety, ${ln.v}, and look at its stems. Does it say ${m0(ln.stems)}?`,t:L(`Now the PACKING LIST. Find the same variety, ${ln.v}, and look at its stems. Does it say ${m0(ln.stems)}?`,`Ahora la PACKING LIST (lista de empaque). Busca la misma variedad, ${ln.v}, y mira sus tallos. ¿Dice ${m0(ln.stems)}?`),next:1},
  {pid:'pl',sel:`.f[data-f="${T.lf}"]`,en:`There's the error! It says ${c.d[T.lf]}, but the summary says ${m0(ln.stems)}. Tap that value to flag it in red.`,t:L(`There's the error! It says ${c.d[T.lf]}, but the summary says ${m0(ln.stems)}. Tap that value to flag it in red.`,`¡Ahí está el error! Dice ${c.d[T.lf]}, pero el resumen dice ${m0(ln.stems)}. Toca ese valor para marcarlo en rojo.`)},
  {pid:'pl',sel:`.f[data-f="${T.tf}"]`,en:`Good! Because of that, the total also changed: ${c.d[T.tf]} instead of ${m0(c.stems)}. Flag the total too.`,t:L(`Good! Because of that, the total also changed: ${c.d[T.tf]} instead of ${m0(c.stems)}. Flag the total too.`,`¡Bien! Por eso el total también cambió: ${c.d[T.tf]} en vez de ${m0(c.stems)}. Marca el total también.`)},
  {sel:'.rstamp.rj',en:'You found the problems. Now drag the red REJECTED stamp onto any paper (or tap it, then tap a paper). With errors, never approve.',t:L('You found the problems. Now drag the red REJECTED stamp onto any paper (or tap it, then tap a paper). With errors, never approve.','Encontraste los problemas. Ahora arrastra el sello rojo REJECTED hasta cualquier papel (o tócalo y luego toca un papel). Con errores, nunca se aprueba.')}
 ];
 const S0=steps[store.TUT.st],tg=tutTarget(S0.sel,S0.pid);
 document.querySelectorAll('.tuthl').forEach(e=>{if(e!==tg)e.classList.remove('tuthl')});
 if(tg){tg.classList.add('tuthl');if(!store.TUT.scr||store.TUT.scr!==store.TUT.st+':'+(tg.dataset.f||tg.dataset.p||tg.className)){store.TUT.scr=store.TUT.st+':'+(tg.dataset.f||tg.dataset.p||tg.className);try{tg.scrollIntoView({block:'center',inline:'nearest',behavior:'smooth'})}catch(_){}}}
 let box=$('#tut');if(!box){box=document.createElement('div');box.id='tut';document.body.appendChild(box)}
 box.style.display='';const key=store.TUT.st+'|'+ix();if(box.dataset.k!==key){box.dataset.k=key;
  box.innerHTML=`<div class="boss"><div class="face">${sp('boss',3)}</div><div><b>Juan</b> <span class="small muted">${L('Guided package','Paquete guiado')} · ${Math.min(store.TUT.st+1,5)}/5</span><br>${esc(S0.t)} ${sayBtn(S0.en||S0.t)}
  <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">${S0.next?`<button class="btn" id="tutNx" style="min-height:42px">${L('Next','Siguiente')} &rarr;</button>`:''}<button class="btn2" id="tutSk" style="min-height:42px">${L('Skip guide','Saltar guía')}</button></div></div></div>`;
  const nx=$('#tutNx');if(nx)nx.onclick=()=>{A.select();store.TUT.st++;tutTick()};$('#tutSk').onclick=()=>{tutEnd(true);if(!store.S.coach)coach()}}
}
document.head.insertAdjacentHTML('beforeend',`<style>
.tuthl{outline:4px solid #f2b84b!important;outline-offset:3px;border-radius:4px;animation:tutp 1s ease-in-out infinite;position:relative;z-index:5}
.paper.tuthl{z-index:60!important}.rstamp.tuthl{z-index:80}
@keyframes tutp{0%,100%{outline-color:#f2b84b;box-shadow:0 0 0 0 rgba(242,184,75,.7)}50%{outline-color:#fff3c4;box-shadow:0 0 0 10px rgba(242,184,75,0)}}
#tut{position:fixed;left:12px;bottom:96px;z-index:90;max-width:min(440px,calc(100vw - 24px));background:#26222f;color:#f3ead3;border:3px solid #f2b84b;border-radius:8px;padding:12px;box-shadow:0 8px 0 #0d0c11}
#tut .face{flex:0 0 auto}#tut .boss{align-items:flex-start}
@media(max-width:700px){#tut{bottom:auto;top:calc(64px + env(safe-area-inset-top));left:8px;right:8px;max-width:none;font-size:14px;padding:10px}}
</style>`);
