/* Cadena exportadora · kit común del puesto de trabajo (etapas 2 a 9).
   Arma el escritorio de un cargo a partir de su definición: la escena en pixel art, la placa (cargo, empresa, caso,
   reloj y contador), Juan con la pista del paso actual, los objetos del escritorio, las apps del computador, la
   bandeja con la lista del día y el sello, la llegada a la etapa, el teléfono, las reglas con su fuente y la
   solución paso a paso para la clase (teclado ← →). Cada etapa aporta sus vistas, apps y eventos; el resto es igual
   para todas, así el estudiante siempre encuentra el puesto en el mismo orden. */
import {putWip} from './wip.js';
import {store} from '../../core/store.js';
import {app,esc} from '../../core/util.js';
import {L} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {render} from '../../ui/router.js';
import {modal} from '../../ui/modals.js';
import {sayBtn} from '../../voice/speech.js';
import {dismissVoice} from '../../voice/voices.js';
import {svgIcon} from '../../ui/icons.js';
import {sp} from '../../scene/sprites.js';
import {DCSS,SIM,EL,narrate,nsp,nspOne,narrBtn,sayEn,wireNarrBtn,spotOn,clearSpot,juanSay,sceneBtn} from '../desk0.js';
import {tourShow,tourCheck,quitTour,endTour} from '../tour0.js';
import {mountLive} from '../art/live.js';
import {st,T,CSS,chainData} from '../view.js';
import {saveG} from '../../core/state.js';
import {CHAIN_STAGES} from '../stage0/data.js';

const P2=(en,es)=>[en,es];
export const DT=(en,es)=>SIM()==='es'?es:en;
export const DX=(en,es)=>{const m=SIM();return m==='es'?esc(es):m==='en'?esc(en):`${esc(en)}<span class="trS">${esc(es)}</span>`};
export const DXp=p=>DX(p[0],p[1]);
export const LG=()=>SIM()==='es'?'es':'en';
export const elOf=S=>S&&S.ans&&S.ans.elang?S.ans.elang:EL();
const clock=(m,start)=>{const t=(start||8*60)+m;return String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
export const spend=(S,m)=>{S.ui.min+=m};
const strip=s=>String(s||'').replace(/<[^>]+>/g,'');

export {num,near,money,int} from './num.js';

const KCSS=`<style>
@media(max-height:500px){.dkRoom .dkTray{position:static}.dkRoom .dkJuan{display:none}}
.kPill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;background:#eef2f6;border:1px solid #c3ccd7;font:600 12px Inter;color:#1b2430}
.kTbl{width:100%;border-collapse:collapse;font-size:13.5px;background:#fff}.kTbl th,.kTbl td{border:1px solid #d3dae3;padding:6px 7px;text-align:left;vertical-align:middle}.kTbl th{background:#e8edf3;font-size:12px}
.kTbl td.n{font:600 13.5px 'IBM Plex Mono',monospace;white-space:nowrap;text-align:right}.kTbl tr.k-sub td{background:#f6f8fb;font-weight:700}
.kIn{font:600 14px 'IBM Plex Mono',monospace;padding:6px 8px;border-radius:6px;border:2px solid #c3ccd7;background:#fff;color:#1b2430;width:min(100%,150px);text-align:right}
.kIn:focus{outline:3px solid #f2b84b;outline-offset:1px}.kIn.k-ok{border-color:#2f7d47}.kIn.k-bad{border-color:#b8372d}
.kSel{font:600 14px Inter;padding:6px 8px;border-radius:6px;border:2px solid #c3ccd7;background:#fff;color:#1b2430;max-width:100%}
.kNote{font-size:12.5px;color:#5b6676;margin:6px 0}.kWarn{font-size:13px;color:#8a2b23;margin:6px 0}
.kInh{margin:8px 0;padding:8px 12px;border-radius:8px;background:var(--wall2);border:1px solid var(--line)}.kInh summary{cursor:pointer;font-weight:700;min-height:28px}.kInh .z-later{margin-top:6px}
.kGrid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}@media(max-width:700px){.kGrid2{grid-template-columns:minmax(0,1fr)}}
.kDoc{background:#fffdf7;border:1px solid #d6ccb4;border-radius:4px;padding:14px;box-shadow:2px 3px 0 rgba(0,0,0,.15);font-size:13.5px;color:#2a241c}
.kDoc h4{margin:0 0 8px;font:700 15px 'IBM Plex Mono',monospace;letter-spacing:.5px;text-transform:uppercase}
.kDoc dl{display:grid;grid-template-columns:minmax(0,40%) minmax(0,1fr);gap:4px 10px;margin:0}.kDoc dt{color:#6b5e48;font-size:12.5px}.kDoc dd{margin:0}
.kRadio{display:flex;flex-wrap:wrap;gap:6px}.kRadio label{display:flex;gap:6px;align-items:center;padding:6px 10px;border-radius:8px;border:1px solid #c3ccd7;background:#fff;font-size:13.5px;cursor:pointer;min-height:36px}
.kRadio input{width:17px;height:17px;accent-color:#1f6fd1;color-scheme:light}.kRadio label.on{border-color:#1f6fd1;background:#eaf2fd}
</style>`;

/* the mistakes of earlier stages that show up in this one (full chain) */
export const inheritedHTML=(list,say)=>(list||[]).map(x=>`<div><span class="z-stn">${L('St.','Et.')} ${x.from}</span><span><b>${esc(T((CHAIN_STAGES[x.from]||CHAIN_STAGES[0]).role))}</b> · ${esc(T(say&&say(x)||x.t))}</span></div>`).join('');

/* ---------- the desk of one job ---------- */
export function makeDesk(def){
 const newUi=()=>({pane:'desk',doc:null,app:def.apps[0][0],mail:null,reply:false,min:0,seen:{},hints:0});
 const steps=S=>def.steps(S);
 const ready=S=>steps(S).every(x=>x[2]);
 function nowLine(S){if(S.demo)return L('Use the buttons to go step by step.','Usa los botones para avanzar paso a paso.');const n=steps(S).find(x=>!x[2]);
  if(!n)return T(def.doneLine);return T(def.now[n[0]]||def.doneLine)}
 function juanTip(S){if(S.demo)return [S.demoText,S.demoText];const n=steps(S).find(x=>!x[2]),k=n?n[0]:'done';return def.tips[k]||def.tips.done||['','']}
 function chip(S){const dm=!!S.demo,C=def.chainData();
  return S.tour?L('Induction · day 1','Inducción · día 1'):S.mode==='chain'?L(`Full chain · stage ${def.n} of 9`,`Cadena completa · etapa ${def.n} de 9`):dm?L('Solution · step','Solución · paso')+` ${S.demo.i+1}/${S.demo.n}`:L('Practice · case','Práctica · caso')+` ${C.idx+1}`}

 function vDesk(){keepCaret();const S=st(),c=S.c,u=S.ui,dm=!!S.demo,tip=juanTip(S)||['',''];
  const apps=def.apps.map(([k,n,col,bd])=>[k,n,col,bd?bd(S):0]);const unread=apps.reduce((a,x)=>a+(x[0]==='mail'?x[3]:0),0);
  const cnt=def.counter?def.counter(S):null,arrive=!dm&&!u.arrived;
  const view=u.doc&&def.views[u.doc]?def.views[u.doc](S):`<div class="dkPaper" style="max-width:560px"><h3>${L('Your desk','Tu escritorio')}</h3><p class="dkHint" style="font-size:14px">${T(def.emptyDesk)}</p></div>`;
  /* the computer window keeps its place when the same page is drawn again */
  const w0=document.querySelector('.dkRoom[data-stage="'+def.n+'"] .dkWin'),pg=u.app+'|'+(u.mail||''),top=w0&&w0.dataset.pg===pg?w0.scrollTop:0;
  app.innerHTML=CSS+DCSS+KCSS+(def.css||'')+`<main class="cz dkRoom ${dm||S.tour?'demo':''}" data-stage="${def.n}">
  <div class="dkScene ${store.sceneBig?'big':''}"><div class="dkView"><canvas class="stlive" data-scene="${def.scene}" aria-hidden="true"></canvas></div>${sceneBtn()}
   <div class="dkPlaque czTop"><button class="dkIco" id="czBk" aria-label="${dm?L('Exit the solution','Salir de la solución'):L('Exit','Salir')}" title="${dm?L('Exit the solution','Salir de la solución'):L('Exit','Salir')}">‹</button>
    <span class="role"><b>${esc(T(def.role))}</b><small>${esc(def.company(c))} · <span class="chip">${chip(S)}</span></small></span><span class="sp"></span>
    <span class="dkClock" title="${L('Office time','Hora en la oficina')}">${clock(u.min,def.startMin)}</span>${cnt?`<span class="dkShip">${esc(T(cnt[0]))}<b style="color:#bfe3c9">${esc(cnt[1])}</b></span>`:''}
    <button class="dkIco" id="czGuide" title="${L('Rules','Reglas')}" aria-label="${L('Rules','Reglas')}">${svgIcon('guide')}</button><button class="dkIco" id="czHelp" title="${L('How to play','Cómo se juega')}" aria-label="${L('How to play','Cómo se juega')}">?</button></div>
   ${juanSay(tip,dm,dm||S.tour)}
  </div>
  ${!dm&&(c.inherit||[]).length?`<details class="kInh" id="kInh" ${u.inhShut?'':'open'}><summary>⚠ ${c.inherit.length===1?L('This shipment brings 1 mistake from an earlier stage','Este envío trae 1 error de una etapa anterior'):L(`This shipment brings ${c.inherit.length} mistakes from earlier stages`,`Este envío trae ${c.inherit.length} errores de etapas anteriores`)}</summary><div class="z-later">${inheritedHTML(c.inherit,def.inheritText&&(x=>def.inheritText(x,c)))}</div></details>`:''}
  <div class="dkSwitch" role="tablist"><button class="${u.pane==='desk'?'btn':'btn2'}" data-pane="desk">🗂 ${L('Desk','Escritorio')}</button><button class="${u.pane==='pc'?'btn':'btn2'}" data-pane="pc">🖥 ${L('Computer','Computador')}${unread?` (${unread})`:''}</button></div>
  <div class="dkWs" data-pane="${u.pane}">
   <section class="dkDesk" aria-label="${L('Desk','Escritorio')}"><div class="dkObjs">${def.objs.map(([k,n,ic])=>`<button class="dkObj ${u.doc===k?'on':''}" data-obj="${k}">${ic}<span>${esc(T(n))}</span></button>`).join('')}</div>${view}</section>
   <section class="dkPc" aria-label="${L('Computer','Computador')}"><div class="dkMon"><div class="dkScreen"><div class="dkBar" role="tablist">${apps.map(([k,n,col,b])=>`<button class="dkApp ${u.app===k?'on':''}" style="--ac:${col}" data-app="${k}" role="tab" aria-selected="${u.app===k}"><i></i>${esc(T(n))}${b?`<span class="bd">${b}</span>`:''}</button>`).join('')}</div>
    <div class="dkWin" data-pg="${esc(pg)}">${def.appViews[u.app](S)}</div></div></div></section>
  </div>
  <div class="dkTray" ${dm?'hidden':''} ${S.tour?'data-tour':''}>
   <div style="flex:1;min-width:240px"><div class="dkSteps">${steps(S).map(([k,n,y])=>`<span class="${y?'y':''}">${esc(T(n))}</span>`).join('')}</div><div class="dkNow" style="margin-top:4px">${nowLine(S)}</div></div>
   <button class="dkSeal" id="seal" ${ready(S)&&!dm?'':'disabled'}>${esc(T(def.sealLabel))}</button></div>
  </main>${arrive?`<div class="dkArrive" id="dkArr" role="dialog" aria-label="${L('Stage','Etapa')} ${def.n}"><div class="dkArrIn"><canvas class="stlive" data-scene="${def.scene}" aria-hidden="true"></canvas>
   <div class="dkArrCap"><span class="k">${L('STAGE','ETAPA')} ${def.n}</span><h1>${esc(T(def.title))}</h1><p>${esc(def.company(c))} · ${esc(T(def.role))}</p><p class="t">${esc(def.dateLine(c))} · ${clock(0,def.startMin)}</p><small>${L('Tap to start','Toca para empezar')}</small></div></div></div>`:''}`;
  if(top){const w=document.querySelector('.dkWin');if(w)w.scrollTop=top}
  if(arrive)arrival(S);setTimeout(mountLive,0);wire(S);saveWip(S);if(!arrive)restoreFocus(S)}

 function arrival(S){const el=document.getElementById('dkArr');if(!el)return;let done=false;
  const go=()=>{if(done)return;done=true;S.ui.arrived=true;el.classList.add('out');setTimeout(()=>{el.remove();if(def.onArrive)def.onArrive(S)},store.RM?50:380)};
  narrate([`Stage ${def.n}. ${def.title[0]}.`,`Etapa ${def.n}. ${def.title[1]}.`]);el.onclick=go;el.tabIndex=-1;el.focus({preventScroll:true});
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '||e.key==='Escape'){e.preventDefault();e.stopPropagation();go()}};setTimeout(go,store.RM?700:2600)}

 /* the case in progress is saved as the student works, so a reload or a closed tab loses nothing (practice and chain) */
 const wkey='s'+String(def.n).padStart(2,'0');let wipT=0;
 const wipable=S=>S&&S.stg===def.n&&!S.demo&&!S.tour&&S.screen==='desk'&&['practice','chain'].includes(S.mode)&&S.c&&!S.stamping;
 function writeWip(S){if(!wipable(S))return;try{const C=chainData(),D=C[wkey]||(C[wkey]={});const u=S.ui;putWip(D,{mode:S.mode,c:S.c,ans:S.ans,ui:{seen:u.seen,app:u.app,doc:u.doc,pane:u.pane,mail:u.mail,min:u.min,hints:u.hints,inhShut:!!u.inhShut,arrived:true},t0:S.t0,saved:Date.now()});saveG()}catch(e){}}
 function saveWip(S){if(!wipable(S))return;clearTimeout(wipT);wipT=setTimeout(()=>{wipT=0;writeWip(S)},300)}
 /* closing or reloading the page before that pause must not lose the last thing typed */
 if(typeof window!=='undefined')window.addEventListener('pagehide',()=>{const S=st();if(wipT&&wipable(S)){clearTimeout(wipT);wipT=0;writeWip(S)}});
 /* keyboard users keep their place: after each re-render the focus goes back to the control they were on */
 let focusKey=null,caret=null;
 /* where the cursor was in the field being typed: a redraw must not send it back to the first digit */
 const keepCaret=()=>{caret=null;const a=document.activeElement;try{if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.selectionStart!=null)caret={key:keyOf(a),s:a.selectionStart,e:a.selectionEnd}}catch(_){}};
 const ce=v=>(window.CSS&&window.CSS.escape?window.CSS.escape(v):String(v).replace(/["\\]/g,'\\$&'));
 const keyOf=el=>{if(!el||el===document.body)return null;if(el.id)return '#'+ce(el.id);for(const k of ['offer','sym','room','km','app','obj','mail','les','pane','flag','fix','tk','rq'])if(el.dataset&&el.dataset[k]!=null)return `[data-${k}="${ce(el.dataset[k])}"]`;
  if(el.name&&el.value!=null&&el.tagName==='INPUT')return `input[name="${ce(el.name)}"][value="${ce(el.value)}"]`;return null};
 if(typeof document!=='undefined')document.addEventListener('focusin',e=>{const S=st();if(S&&S.stg===def.n&&S.screen==='desk'&&e.target.closest&&e.target.closest('.cz'))focusKey=keyOf(e.target)});
 function restoreFocus(S){if(!focusKey||S.screen!=='desk')return;const a=document.activeElement;if(a&&a!==document.body&&a.isConnected)return;const el=document.querySelector(focusKey);if(el&&!el.disabled)try{el.focus({preventScroll:true});if(caret&&caret.key===focusKey&&el.setSelectionRange)el.setSelectionRange(Math.min(caret.s,el.value.length),Math.min(caret.e,el.value.length))}catch(_){}}
 function refresh(S){saveWip(S);if(S.tour)tourCheck(S);const b=document.getElementById('seal');if(b)b.disabled=!ready(S)||!!S.demo;
  const s2=document.querySelector('.dkSteps');if(s2)s2.innerHTML=steps(S).map(([k,n,y])=>`<span class="${y?'y':''}">${esc(T(n))}</span>`).join('');
  const n=document.querySelector('.dkNow');if(n)n.innerHTML=nowLine(S);if(def.onRefresh)def.onRefresh(S)}

 function wire(S){const u=S.ui,on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
  on('czBk',()=>{if(S.tour){quitTour(S);return}if(S.demo){exitDemo(S);return}A.select();modal(`<h2>${L('Leave this case?','¿Salir de este caso?')}</h2><p>${['practice','chain'].includes(S.mode)?store.noSave?L('This browser is not saving your progress: if you leave, this case is lost.','Este navegador no está guardando tu avance: si sales, este caso se pierde.'):L('Your work is saved: you can continue this case later from the stage menu.','Tu trabajo queda guardado: puedes seguir este caso después desde el menú de la etapa.'):L('The case is not saved. You can start a new one any time.','El caso no se guarda. Puedes empezar otro cuando quieras.')}</p>`,L('Leave','Salir'),()=>{endTour(S);S.screen='hub';render()},L('Stay','Quedarme'),{safe:true})});
  document.querySelectorAll('[data-pane]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{u.pane=b.dataset.pane;A.select();render()}});
  document.querySelectorAll('[data-obj]').forEach(b=>b.onclick=()=>{const k=b.dataset.obj;if(k==='phone'){callJuan(S);return}u.doc=u.doc===k?null:k;if(u.doc)u.seen[k]=true;spend(S,1);A.paper();render()});
  document.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>{u.app=b.dataset.app;if(u.app==='mail'){u.mail=null;u.reply=false}u.seen['app:'+u.app]=true;A.tick();render()});
  document.querySelectorAll('[data-mail]').forEach(b=>b.onclick=()=>{u.mail=b.dataset.mail;if(!u.seen[u.mail])spend(S,2);u.seen[u.mail]=true;A.paper();render();const bk=document.getElementById('mBack');if(bk)bk.focus({preventScroll:true})});
  on('mBack',()=>{const k=u.mail;u.mail=null;u.reply=false;render();const m=document.querySelector(`[data-mail="${ce(k||'')}"]`);if(m)m.focus({preventScroll:true})});on('mReply',()=>{u.reply=true;render();const t=document.querySelector('#em,.dkCompose input,.dkCompose select');if(t&&!t.readOnly)t.focus()});
  {const d=document.getElementById('kInh');if(d)d.ontoggle=()=>{u.inhShut=!d.open;saveWip(S)}}
  on('seal',()=>{if(ready(S)&&!S.demo)def.seal()});on('czGuide',()=>rulesModal());on('czHelp',()=>helpModal());
  if(!S.demo)def.wire(S,()=>refresh(S));
  if(S.demo){spotlight(S);demoAuto(S)}else if(S.tour)tourShow(S);else clearSpot()}

 function callJuan(S){A.phone();spend(S,3);const n=steps(S).find(x=>!x[2]);if(n)S.ui.hints++;const t=n?def.calls[n[0]]:def.calls.done;
  modal(`<h2>📞 Juan</h2><p style="text-align:left">${T(t||def.calls.done)} ${sayBtn(strip(T(t||def.calls.done)))}${sayEn(strip((t||def.calls.done)[0]))}</p>`,L('Thanks','Gracias'))}
 function rulesModal(){A.select();
  modal(`<h2>${L('Rules of this stage','Reglas de esta etapa')}</h2><div style="text-align:left;max-height:60vh;overflow:auto">${def.rules.map(k=>`<p style="margin:.5em 0"><b>${esc(T(def.RULE[k]).replace(/\.$/,''))}.</b> ${esc(T(def.WHY[k]))}<br><small style="color:var(--soft)">${L('Source','Fuente')}: ${esc(T(def.SRC[def.RULE_SRC[k]]))}</small></p>`).join('')}<p style="font-size:13px;color:var(--soft)">${T(def.rulesNote)}</p></div>`,L('Close','Cerrar'),null,null,{wide:true})}
 function helpModal(){A.select();modal(`<h2>${L('How this stage is played','Cómo se juega esta etapa')}</h2><div style="text-align:left">${T(def.help)}</div>`,L('Got it','Entendido'),null,null,{wide:true})}

 /* ---------- the solution, step by step (for class) ---------- */
 function applyDemo(S){const s=def.demoSteps(S.c),a=def.emptyAns(EL()),u=newUi();for(let j=0;j<=S.demo.i;j++){if(s[j].fill)s[j].fill(a);Object.assign(u,s[j].ui);if(s[j].seen)u.seen[s[j].seen]=true}
  const cur=s[S.demo.i];for(const k of def.demoSeen||[])u.seen[k]=true;u.arrived=true;u.pane=cur.ui.app&&!cur.ui.doc?'pc':cur.ui.doc?'desk':'pc';if(cur.ui.app&&cur.ui.doc&&innerWidth<900)u.pane='pc';
  S.ans=a;S.ui=u;S.demoStep=cur;S.demoText=T(cur.ti)}
 function startDemo(S,from){S.demo={i:0,n:def.demoSteps(S.c).length,auto:false};S.demoFrom=from||'hub';applyDemo(S)}
 const line=x=>[`${x.ti[0]}. ${x.t[0]}`,`${x.ti[1]}. ${x.t[1]}`];
 function narration(S){const x=S.demoStep,i=S.demo.i,n=S.demo.n,ph=def.phases.findIndex(p=>p[0]===x.ph);
  return `<div class="dkNarr" role="region" aria-label="${L('Solution, step by step','Solución paso a paso')}">
  <div class="nTop"><ol class="nPh">${def.phases.map(([k,t],j)=>`<li class="${j<ph?'done':j===ph?'on':''}">${esc(T(t))}</li>`).join('')}</ol><span class="nCount">${L('Step','Paso')} ${i+1}/${n}</span><button class="nMin" id="nMin" aria-label="${L('Show more or less','Mostrar más o menos')}">▾</button></div>
  <div class="nBody"><span class="nAv" aria-hidden="true">${sp('boss',4)}</span><div class="nTx"><h3>${nspOne(T(x.ti),T(x.ti)+'.')}</h3><div class="nKeys">${x.keys.map(k=>`<span>${esc(T(k))}</span>`).join('')}${sayEn(x.keys.map(k=>k[0]).join('. '))}</div>
   <p>${nsp(T(x.t))} ${sayBtn(T(x.t))}${sayEn(x.t[0])}</p>${x.src&&def.SRC[x.src]?`<small class="nSrc">${L('Source','Fuente')}: ${esc(T(def.SRC[x.src]))}</small>`:''}</div></div>
  <div class="nBtns"><button class="btn2" id="dQuit" title="Esc">✕<span class="lg"> ${L('Exit','Salir')}</span></button><button class="btn2" id="dPrev" ${i?'':'disabled'} aria-label="${L('Back','Atrás')}">‹<span class="lg"> ${L('Back','Atrás')}</span></button><button class="btn2" id="dAuto" aria-pressed="${S.demo.auto}">${S.demo.auto?'❚❚':'▶'}<span class="lg"> ${S.demo.auto?L('Pause','Pausa'):L('Auto','Automático')}</span></button><span class="z-sp" style="flex:1"></span><span class="nHint">← →</span>${narrBtn()}<button class="btn" id="dNext">${i<n-1?L('Next','Siguiente'):L('Finish','Terminar')} ›</button></div></div>`}
 function wireNarr(S){const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};wireNarrBtn();
  if(S.demo&&S.demo.spoken!==S.demo.i){S.demo.spoken=S.demo.i;narrate(line(S.demoStep))}
  on('nMin',()=>{const n=document.querySelector('.dkNarr');if(n)n.classList.toggle('min')});
  on('dQuit',()=>{const b=document.getElementById('czBk');if(b)b.click()});on('dNext',()=>{S.demo.auto=false;demoGo(S,1)});on('dPrev',()=>{S.demo.auto=false;demoGo(S,-1)});on('dAuto',()=>{S.demo.auto=!S.demo.auto;render()})}
 function spotlight(S){spotOn(S,S.demoStep&&S.demoStep.tg,narration(S),wireNarr)}
 function demoGo(S,d){clearTimeout(S.demo.tm);dismissVoice();if(d>0&&S.demo.i>=S.demo.n-1){A.good();exitDemo(S);return}S.demo.i=Math.max(0,Math.min(S.demo.n-1,S.demo.i+d));applyDemo(S);A.paper();render()}
 function demoAuto(S){clearTimeout(S.demo.tm);if(!S.demo.auto)return;S.demo.tm=setTimeout(()=>{if(!S.demo||!S.demo.auto)return;if(S.demo.i>=S.demo.n-1){S.demo.auto=false;render();return}demoGo(S,1)},store.RM?4000:8000)}
 function exitDemo(S){clearTimeout(S.demo&&S.demo.tm);dismissVoice();S.demo=null;clearSpot();if(S.keep){S.g=S.keep.g;S.ans=S.keep.ans;S.ui=S.keep.ui;S.keep=null;S.screen='result'}else S.screen=S.demoFrom||'hub';render()}
 if(typeof document!=='undefined'){const flag='__dkKitKeys'+def.n;if(!window[flag]){window[flag]=1;document.addEventListener('keydown',e=>{const S=store.ch;if(!S||S.stg!==def.n||!S.demo||S.screen!=='desk'||document.querySelector('#layer .modal'))return;
  if(/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowRight'){e.preventDefault();S.demo.auto=false;demoGo(S,1)}else if(e.key==='ArrowLeft'){e.preventDefault();S.demo.auto=false;demoGo(S,-1)}},true)}}

 return {vDesk,newUi,startDemo,refresh,ready,steps,demoLine:line,rulesModal,scene:def.scene,inheritText:def.inheritText}}
