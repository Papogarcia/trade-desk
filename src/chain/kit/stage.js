/* Cadena exportadora · kit común de una etapa (2 a 9): el progreso guardado (store.G.chain.sNN, aparte de las demás
   etapas), empezar un caso (inducción, práctica, cadena o solución), sellar, la pantalla de resultado (puntaje por
   partes, qué corregir con su regla, por qué y fuente, lo que causaría más adelante, el relevo a la etapa siguiente,
   insignias y código para el profesor), las lecciones con Juan y el repaso del cuaderno de errores. */
import {store} from '../../core/store.js';
import {app,esc,today} from '../../core/util.js';
import {L,ix} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {saveG} from '../../core/state.js';
import {render,go} from '../../ui/router.js';
import {toast} from '../../ui/fx.js';
import {modal} from '../../ui/modals.js';
import {sayBtn} from '../../voice/speech.js';
import {sp} from '../../scene/sprites.js';
import {GLOSS} from '../../data/trade.js';
import {CHAIN_STAGES} from '../stage0/data.js';
import {rng} from '../stage0/cases.js';
import {endTour} from '../tour0.js';
import {EL} from '../desk0.js';
import {mountLive} from '../art/live.js';
import {CINE} from '../../cinematics/scenes.js';
import {playCinematic} from '../../cinematics/player.js';
import {st,T,CSS,chainData} from '../view.js';

export {resultCode} from './code.js';
import {resultCode} from './code.js';
import {codeHelp,nameBox,wireName} from './codeBox.js';
import {carryLater,inheritedOf,keepHandoff,adoptOld,findHandoff} from './inherit.js';
import {inheritedHTML} from './desk.js';
import {wipOf,dropWip} from './wip.js';

/* lesson options are shown in a fixed shuffled order (the right one is not always first); data-o keeps the original index */
export function lessonOrder(Lz,k,i){const n=Lz.opts[k].length,h=[...String(Lz.q&&Lz.q[0]||i)].reduce((x,ch)=>(x*31+ch.charCodeAt(0))>>>0,7+i);const ord=[...Array(n).keys()];for(let m=n-1;m>0;m--){const j=(h>>>(m*3))%(m+1);[ord[m],ord[j]]=[ord[j],ord[m]]}if(n>1&&ord[0]===Lz.a&&(h%3)!==0){const t=ord[0];ord[0]=ord[1];ord[1]=t}return ord}
export function makeStage(def){
 const key='s'+String(def.n).padStart(2,'0');
 for(const [k,v] of Object.entries(def.GLOSS||{}))if(!GLOSS[k])GLOSS[k]=v;
 /* the arrival cinematic of the stage: plays once, the first time the student opens a case here */
 if(def.cine)CINE[def.cine.id]=def.cine.scene;
 function data(){const C=chainData();const D=C[key]&&typeof C[key]==='object'&&!Array.isArray(C[key])?C[key]:(C[key]={});
  D.idx=D.idx|0;D.runs=Array.isArray(D.runs)?D.runs.filter(r=>r&&typeof r==='object'):[];D.nb=D.nb&&typeof D.nb==='object'?D.nb:{};D.best=D.best|0;D.induct=D.induct||'';D.lessons=!!D.lessons;D.badges=D.badges&&typeof D.badges==='object'&&!Array.isArray(D.badges)?D.badges:{};return D}

 /* the shipment this stage received: kept per stage, so repeating a stage works on the same one */
 const prevOf=()=>{const C=chainData();adoptOld(C);return findHandoff(C,def.n).h};
 const poOf=h=>h&&(h.po||h.ref)||'';
 /* '' = the case matches what the previous stage handed over; 'new' = another shipment arrived; 'redone' = that stage was closed again */
 const oldWip=w=>{if(w.mode!=='chain')return '';const C=chainData(),p=prevOf(),mine=[w.c.po,w.c.ref].filter(Boolean);if(!p)return w.c.fromAt?'gone':'';if(!poOf(p)||!mine.length)return '';
  if(!mine.includes(poOf(p)))return 'new';const at=(C.handAt||{})[def.n-1];return at&&w.c.fromAt&&at!==w.c.fromAt?'redone':''};
 function start(mode,fresh,skip){const D=data(),S=st(),flag='asked'+key;
  if((mode==='chain'||mode==='practice')&&!D.induct&&!S[flag]){A.select();
   modal(`<h2>${L('Your first day?','¿Es tu primer día?')}</h2><p style="text-align:left">${T(def.inductPitch)}</p>`,L('Start the induction','Hacer la inducción'),()=>{S[flag]=true;start('tour')},L('I know the job','Ya conozco el puesto'));
   const no=document.getElementById('mNo');if(no)no.onclick=()=>{S[flag]=true;document.getElementById('layer').innerHTML='';start(mode)};return}
  if(def.cine&&mode!=='demo'&&!D.cine&&!store.G.noCine){D.cine=today();saveG();playCinematic(def.cine.id,{onEnd:()=>{S.screen='hub';go('chain');start(mode)},back:'chain'});return}
  /* a case left half done: continue it or start a new one (one saved case per mode; closing the window decides nothing) */
  if((mode==='practice'||mode==='chain')&&!fresh){const w=wipOf(D,mode);if(w){A.select();
   modal(`<h2>${L('Continue where you left off?','¿Sigues donde ibas?')}</h2><p>${L('You have a case of this stage half done. Your answers are saved.','Tienes un caso de esta etapa a medio hacer. Tus respuestas están guardadas.')}${w.c.ref?` <b>${esc(w.c.ref)}</b>`:''}</p>${{new:`<p>${L('Careful: a newer shipment has already arrived from the previous stage. If you continue this one, it takes its place in the chain.','Ojo: ya llegó un envío más nuevo de la etapa anterior. Si sigues este, toma su lugar en la cadena.')}</p>`,redone:`<p>${L('Careful: you closed the previous stage again. This case still uses the old version; to work with the corrected one, start a new one.','Ojo: cerraste otra vez la etapa anterior. Este caso usa la versión vieja; para trabajar con la corregida, empieza uno nuevo.')}</p>`,gone:`<p>${L(`Careful: you closed an earlier stage again. This case still uses the old version; the corrected shipment must still go through stage ${def.n-1} before it reaches this one.`,`Ojo: repetiste una etapa anterior. Este caso usa la versión vieja; el envío corregido todavía debe pasar por la etapa ${def.n-1} para llegar aquí.`)}</p>`}[oldWip(w)]||''}`,L('Continue the case','Seguir el caso'),()=>{try{
    Object.assign(S,{stg:def.n,screen:'desk',mode:w.mode,c:w.c,ans:{...def.emptyAns(EL()),...w.ans},ui:{...def.desk.newUi(),...w.ui,seen:{...def.desk.newUi().seen,...((w.ui||{}).seen||{})}},g:null,demo:null,keep:null,t0:Date.now()-Math.max(0,(w.saved||Date.now())-(w.t0||Date.now())),calls:w.calls||0,spent:w.spent||0});render()}
    catch(e){dropWip(D,mode);saveG();S.c=null;S.screen='hub';render();toast(L('That saved case was damaged and could not be opened. Start a new one.','Ese caso guardado estaba dañado y no se pudo abrir. Empieza uno nuevo.'))}},L('Start a new one','Empezar uno nuevo'));
   const no=document.getElementById('mNo');if(no)no.onclick=()=>{document.getElementById('layer').innerHTML='';dropWip(D,mode);saveG();start(mode,true)};return}}
  /* playing the chain without the shipment of the previous stage: say so, and offer the stage that is missing */
  if(mode==='chain'&&!skip){const C=chainData();adoptOld(C);const F=findHandoff(C,def.n);
   if(!F.h&&F.back){const k=F.back,m=k+1,ok=CHAIN_STAGES[m]&&CHAIN_STAGES[m].ready;A.select();
    modal(`<h2>${L('This shipment is not here yet','Este envío todavía no llega aquí')}</h2><p style="text-align:left">${L(`The last stage closed for your shipment is stage ${k}. It must go through stage ${m} before it reaches this one.`,`La última etapa cerrada de tu envío es la ${k}. Falta pasar por la ${m} para que llegue aquí.`)}</p>`,ok?L(`Go to stage ${m}`,`Ir a la etapa ${m}`):L('Play another shipment','Jugar con otro envío'),()=>{if(ok){S.sel=m;import('../view.js').then(v=>v.startStageN(m,'chain'))}else start(mode,true,true)},ok?L('Play another shipment','Jugar con otro envío'):L('Back','Volver'));
    if(ok){const no=document.getElementById('mNo');if(no)no.onclick=()=>{document.getElementById('layer').innerHTML='';start(mode,true,true)}}return}
   if(!F.h&&def.n>1)setTimeout(()=>toast(L('No shipment has arrived from the previous stage: this one is a new example.','No ha llegado ningún envío de la etapa anterior: este es un ejemplo nuevo.')),store.RM?800:3000)}
 const base=today(),prev=prevOf();let c;
  /* what earlier stages of this same shipment left wrong and shows up here (each stage saves it when it closes) */
  let inh=mode==='chain'&&prev?inheritedOf(chainData().pendingLater,def.n,chainData().freshFrom):[];
  if(mode==='chain'){const seed=20270101+D.runs.length,lv=Math.max(1,D.runs.filter(r=>r.mode==='chain').length+1);
   try{c=def.genCase(seed,lv,base,{from:prev,inherit:inh.map(x=>x.k)})}
   catch(e){inh=[];c=def.genCase(seed,lv,base,{});toast(L('The shipment of the previous stage was damaged: here is a new one.','El envío de la etapa anterior estaba dañado: aquí va uno nuevo.'))}
   c.inherit=inh;const at=prev&&(chainData().handAt||{})[def.n-1];if(at)c.fromAt=at;if(!prev)c.fresh=true}
  else if(mode==='demo')c=def.demoCase();
  else if(mode==='tour')c=def.tourCase();
  else c=def.genCase((Date.now()%100000)+7,D.idx,base,{});
  Object.assign(S,{stg:def.n,screen:'desk',mode,c,ans:def.emptyAns(EL()),ui:def.desk.newUi(),g:null,demo:null,keep:null,t0:Date.now()});
  if(mode==='demo')def.desk.startDemo(S,'hub');
  if(mode==='tour')def.startTour(S);
  render()}

 function award(D,S,g){const got=[],give=k=>{if(!D.badges[k]){D.badges[k]=today();got.push(k)}};
  for(const [k,test] of Object.entries(def.badgeTests))if(test(g,S))give(k);
  if(g.score===100)give('perfect');if(g.score>90&&!g.serious&&!(S.ui.hints|0))give('solo');return got}
 const BADGES={...def.BADGES,perfect:[`Flawless ${def.badgeNoun[0]}`,`${def.badgeNoun[1]} impecable`,'100 points in one case','100 puntos en un caso'],solo:['On my own','Por mi cuenta','A case above 90 without calling Juan','Un caso de más de 90 sin llamar a Juan']};

 function seal(){const S=st();if(S.stamping||!S.c||S.stg!==def.n)return;S.stamping=true;if(['practice','chain'].includes(S.mode))dropWip(data(),S.mode);try{A.stamp()}catch(e){A.good()}
  const g=def.grade(S.c,S.ans);S.g=g;S.secs=Math.round((Date.now()-S.t0)/1000);
  const o=document.createElement('div');o.className='czSlam';o.setAttribute('aria-hidden','true');o.innerHTML=`<b style="color:#8a2b23">${esc(T(def.slam))}</b>`;document.body.appendChild(o);
  /* the induction is guided: it does not count for the best score, the notebook or the badges */
  const D=data(),guided=S.mode==='tour';if(S.mode==='practice')D.idx++;if(!guided)for(const r of g.miss)D.nb[r]=(D.nb[r]||0)+1;
  if(!guided)D.best=Math.max(D.best,g.score);D.runs.push({d:today(),mode:S.mode,sc:g.score,m:g.miss,secs:S.secs,hints:S.ui.hints|0});if(D.runs.length>200)D.runs=D.runs.slice(-200);
  if(S.tour){D.induct=today();D.idx=Math.max(D.idx,1);endTour(S)}
  S.newBadges=guided?[]:award(D,S,g);S.guided=guided;if(S.mode==='chain'){const C=chainData();C.lastHandoff=g.handoff;C.lastStage=def.n;/* a shipment that starts here does not carry the mistakes of the one left behind */if(S.c.fresh)C.freshFrom=def.n;else if((C.freshFrom|0)>=def.n)delete C.freshFrom;keepHandoff(C,def.n,g.handoff);carryLater(C,def.n,g.later.map(k=>({k,st:def.LATER[k].st,t:def.LATER[k].t})))}
  D.last={d:today(),mode:S.mode,sc:g.score,ref:S.c.ref||'',st:'d'+def.n,p:g.parts,m:g.miss,secs:S.secs,pr:def.prOf?def.prOf(S.c):'',md:guided?'tour':undefined};
  saveG();setTimeout(()=>{o.remove();S.stamping=false;S.screen='result';render();window.scrollTo(0,0)},store.RM?350:1100)}

 /* ---------- result ---------- */
 function itemHTML(i,S){const ex=def.itemText?def.itemText(i,S):{};const title=ex.title||esc(T(def.RULE[i.rule]));
  return `<div class="z-item z-no"><h4>${title}</h4>${ex.what?`<p>${ex.what}</p>`:''}${ex.right?`<p>${ex.right}</p>`:''}<p>${esc(T(def.WHY[i.why&&def.WHY[i.why]?i.why:i.rule]))}</p><p class="z-src">${L('Source','Fuente')}: ${esc(T(def.SRC[(i.src&&def.SRC[i.src])?i.src:def.RULE_SRC[i.rule]]))}</p></div>`}
 function vResult(){const S=st(),c=S.c,g=S.g,C=chainData(),D=data();
  const lab=g.score>=90&&g.serious?L('Good score, but with a serious error','Buen puntaje, pero con un error grave'):g.score>=70&&g.serious?L('It works, but with a serious error','Pasa, pero con un error grave'):g.score>=90?L('Excellent work','Excelente trabajo'):g.score>=70?L('Good, with details to fix','Bien, con detalles por corregir'):L('Needs practice','Hay que practicar más');
  const bad=g.items.filter(i=>!i.ok),mk=()=>resultCode('d'+def.n,C.name,c,g,today(),S.secs,def.prOf?def.prOf(c):'',S.guided?'tour':undefined),code=mk();const js=def.juanSays(g,S),nx=CHAIN_STAGES[def.n+1];
  app.innerHTML=CSS+(def.css||'')+`<main class="cz">
  <div class="czTop"><button class="btn2 czBack" id="czHub">‹ ${L('Export chain','Cadena exportadora')}</button><span class="z-sp"></span><span class="chip">${esc(c.ref)}</span></div>
  <div class="czJuan" style="border:1px solid var(--line);border-radius:12px;margin-bottom:10px"><span class="czAv" aria-hidden="true">${sp('boss',3)}</span><p><b>Juan:</b> ${T(js)} ${sayBtn(js[0])}</p></div>
  <div class="czCard"><div class="z-score"><span class="z-big">${g.score}</span><div><h2>${lab}</h2><p class="z-lead" style="margin:4px 0 0">${S.secs?L(`Time: ${Math.floor(S.secs/60)}:${String(S.secs%60).padStart(2,'0')}`,`Tiempo: ${Math.floor(S.secs/60)}:${String(S.secs%60).padStart(2,'0')}`):''}${def.summary?' · '+def.summary(S):''}${S.ui&&S.ui.hints?L(` · Calls to Juan: ${S.ui.hints}`,` · Llamadas a Juan: ${S.ui.hints}`):''}</p></div></div>
   <div class="z-bars">${def.PARTS.filter(([k])=>!(g.na||[]).includes(k)).map(([k,n])=>`<div><span>${esc(T(n))}</span><i><span style="width:${Math.round(g.parts[k]/def.MAX[k]*100)}%"></span></i><span>${g.parts[k]}/${def.MAX[k]}</span></div>`).join('')}</div>${(g.na||[]).length&&def.naNote?`<p class="z-lead" style="margin:6px 0 0">${T(def.naNote)}</p>`:''}
   ${(S.newBadges||[]).length?`<div class="z-badges">${S.newBadges.map(k=>`<span class="z-badge" title="${esc(T([BADGES[k][2],BADGES[k][3]]))}">🏅 <b>${esc(T([BADGES[k][0],BADGES[k][1]]))}</b><small>${esc(T([BADGES[k][2],BADGES[k][3]]))}</small></span>`).join('')}</div>`:''}</div>
  ${bad.length?`<h2 style="margin:18px 0 8px">${L('What to fix, and why','Qué corregir y por qué')}</h2><div class="z-items">${bad.map(i=>itemHTML(i,S)).join('')}</div>`:`<p class="z-lead" style="margin:14px 0">${T(def.allRight)}</p>`}
  ${def.extraResult?def.extraResult(S):''}
  ${g.later.length?`<h2 style="margin:18px 0 8px">${L('What this would cause later in the chain','Lo que esto causaría más adelante en la cadena')}</h2><div class="z-later">${g.later.map(k=>{const x=def.LATER[k];return `<div><span class="z-stn">${L('St.','Et.')} ${x.st}</span><span><b>${esc(T(CHAIN_STAGES[x.st].role))}</b> · ${esc(T(x.t))}</span></div>`}).join('')}</div>`:`<p class="z-lead" style="margin:14px 0">${L('Nothing from this stage will cause problems later in the chain.','Nada de esta etapa causará problemas más adelante en la cadena.')}</p>`}
  ${(c.inherit||[]).length?`<h2 style="margin:18px 0 8px">${L('What came from earlier stages','Lo que venía de etapas anteriores')}</h2><div class="z-later" id="inhRes">${inheritedHTML(c.inherit,def.desk.inheritText&&(x=>def.desk.inheritText(x,c)))}</div>`:''}
  ${S.mode==='chain'&&nx?`<div class="czCard" style="margin-top:14px"><h3>${L(`Handover to stage ${nx.n}`,`Relevo a la etapa ${nx.n}`)}</h3>${def.handoffHTML(g.handoff)}<p style="margin:6px 0 0;color:var(--soft)">${L(`Next: stage ${nx.n}, ${nx.t[0]} (${nx.role[0].toLowerCase()}).`,`Sigue: etapa ${nx.n}, ${nx.t[1]} (${nx.role[1].toLowerCase()}).`)}</p></div>`:''}
  <div class="czCard" style="margin-top:14px"><h3>${L('Result code for the teacher','Código de resultado para el profesor')}</h3><p style="margin:4px 0 8px;color:var(--soft);font-size:14px">${codeHelp(C)}</p>${nameBox(C)}<div class="z-code" id="rcode">${esc(code)}</div><button class="btn2" id="cpy" style="margin-top:8px">${L('Copy code','Copiar código')}</button></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px"><button class="btn2" id="czSol">${L('See this case solved','Ver este caso resuelto')}</button>${S.mode==='practice'?`<button class="btn" id="czAgain">${L('Next case','Siguiente caso')} ›</button>`:S.mode==='chain'&&nx&&nx.ready?`<button class="btn" id="czNextSt">${L(`Go on to stage ${nx.n}`,`Seguir a la etapa ${nx.n}`)} ›</button>`:`<button class="btn" id="czHub2">${L('Back to the chain','Volver a la cadena')}</button>`}</div>
  </main>`;
  const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
  wireName(C,mk);on('czHub',()=>{A.select();S.screen='hub';render()});on('czHub2',()=>{A.select();S.screen='hub';render()});
  on('czAgain',()=>{A.select();start('practice')});
  on('czNextSt',()=>{A.select();S.sel=def.n+1;import('../view.js').then(m=>m.startStageN(def.n+1,'chain'))});
  on('czSol',()=>{A.select();S.keep={g,ans:S.ans,ui:S.ui};S.screen='desk';def.desk.startDemo(S,'result');render()});
  on('cpy',()=>{try{navigator.clipboard.writeText(document.getElementById('rcode').textContent).then(()=>toast(L('Code copied.','Código copiado.')),()=>toast(L('Select the code and copy it.','Selecciona el código y cópialo.')))}catch(e){toast(L('Select the code and copy it.','Selecciona el código y cópialo.'))}});
  if(def.wireResult)def.wireResult(S);A[g.score>=70?'good':'bad']()}

 /* ---------- lessons with Juan ---------- */
 function vBrief(){const S=st(),i=S.li|0,LS=def.LESSONS,Lz=LS[i],k=ix(),picked=S.pick;
  app.innerHTML=CSS+`<main class="cz z-lesson">
  <div class="czTop"><button class="btn2 czBack" id="czBk">‹ ${L('Back','Volver')}</button><span class="z-sp"></span><span class="chip">${L('Lesson','Lección')} ${i+1}/${LS.length}</span></div>
  <div class="czScene"><canvas class="stlive" data-scene="${def.desk.scene}" aria-hidden="true"></canvas></div>
  <div class="czCard" style="border-radius:0 0 12px 12px">
   <h2>${T(Lz.t)}</h2><p class="z-lead" style="margin:.3em 0 .8em">${T(Lz.sub)}</p>
   <div class="z-body">${Lz.body[k].map(p=>`<p>${p}</p>`).join('')}</div>
   <p><i>«${esc(Lz.phrase)}»</i> ${sayBtn(Lz.phrase)}</p>
   <div class="czCard" style="background:var(--wall2);box-shadow:none;margin-top:10px">
    <p style="margin:0 0 8px;font-weight:700">${T(Lz.q)}</p>
    ${lessonOrder(Lz,k,i).map(j=>[Lz.opts[k][j],j]).map(([o,j])=>`<button class="z-opt" data-o="${j}" style="width:100%;text-align:left" ${picked!=null?'disabled':''}>${picked!=null?(j===Lz.a?'✓ ':j===picked?'✗ ':''):''}${esc(o)}</button>`).join('')}
    ${picked!=null?`<p style="margin:8px 0 0"><b>${picked===Lz.a?L('Correct.','Correcto.'):L('Not quite.','No exactamente.')}</b> ${T(Lz.why)}</p><p class="z-src" style="font-size:12.5px;color:var(--soft);margin:4px 0 0">${L('Source','Fuente')}: ${esc(T(def.SRC[Lz.src]))}</p>`:''}
   </div>
   <details style="margin:10px 0"><summary style="cursor:pointer;font-weight:600">${L('New words','Palabras nuevas')} (${Lz.terms.length})</summary><dl style="margin:6px 0 0">${Lz.terms.map(w=>{const gl=GLOSS[w];return gl?`<dt style="font-weight:700;margin-top:6px">${esc(w)} ${sayBtn(gl[1])}</dt><dd style="margin:0;color:var(--soft)">${esc(ix()?gl[2]:gl[0])}<br><i>${esc(gl[1])}</i></dd>`:''}).join('')}</dl></details>
   <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" id="czNext" ${picked==null?'disabled':''}>${i<LS.length-1?L('Next lesson','Siguiente lección'):L('Done','Listo')}</button></div>
  </div></main>`;
  setTimeout(mountLive,0);
  document.getElementById('czBk').onclick=()=>{A.select();S.screen=S.fromGuide?'guide':'hub';S.fromGuide=false;render()};
  document.querySelectorAll('.z-opt[data-o]').forEach(b=>b.onclick=()=>{S.pick=+b.dataset.o;S.pick===Lz.a?A.good():A.bad();render()});
  document.getElementById('czNext').onclick=()=>{A.select();if(i<LS.length-1){S.li=i+1;S.pick=null;render();return}
   const D=data();D.lessons=true;saveG();S.screen=S.fromGuide?'guide':'hub';S.fromGuide=false;render()}}

 /* ---------- review of the error notebook: fresh questions with new numbers ---------- */
 function reviewQs(){const D=data(),r=rng(Date.now()%99991+3);
  const rules=Object.entries(D.nb).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
  return rules.map(rule=>def.reviewQ(rule,r)).filter(Boolean).map(x=>{const ord=x.o.map((_,j)=>j).sort(()=>r()-.5);return {...x,o:ord.map(j=>x.o[j]),a:ord.indexOf(x.a)}})}
 function startReview(){const S=st();S.stg=def.n;S.rv={qs:reviewQs(),i:0,pick:null,ok:0};S.screen='review';render()}
 function vReview(){const S=st(),R=S.rv;if(!R||!R.qs.length){S.screen='hub';render();return}const Q=R.qs[R.i],p=R.pick;
  app.innerHTML=CSS+`<main class="cz"><div class="czTop"><button class="btn2 czBack" id="czBk">‹ ${L('Back','Volver')}</button><span class="z-sp"></span><span class="chip">${L('Review','Repaso')} ${R.i+1}/${R.qs.length} · ${esc(T(def.RULE[Q.rule]))}</span></div>
  <div class="czCard"><p style="font-weight:700;font-size:17px;margin-top:0">${esc(Q.q)}</p>${Q.o.map((o,j)=>`<button class="z-opt" data-o="${j}" style="width:100%;text-align:left" ${p!=null?'disabled':''}>${p!=null?(j===Q.a?'✓ ':j===p?'✗ ':''):''}${esc(o)}</button>`).join('')}
  ${p!=null?`<p><b>${p===Q.a?L('Correct: one less in your notebook.','Correcto: uno menos en tu cuaderno.'):L('Not yet: it stays in your notebook.','Todavía no: sigue en tu cuaderno.')}</b> ${esc(T(def.WHY[Q.rule]))}</p><p style="font-size:12.5px;color:var(--soft)">${L('Source','Fuente')}: ${esc(T(def.SRC[def.RULE_SRC[Q.rule]]))}</p><div style="text-align:right"><button class="btn" id="rvN">${R.i<R.qs.length-1?L('Next','Siguiente'):L('Finish','Terminar')}</button></div>`:''}</div></main>`;
  document.getElementById('czBk').onclick=()=>{A.select();S.screen='hub';render()};
  document.querySelectorAll('.z-opt[data-o]').forEach(b=>b.onclick=()=>{R.pick=+b.dataset.o;const D=data();if(R.pick===Q.a){R.ok++;D.nb[Q.rule]=Math.max(0,(D.nb[Q.rule]||0)-1);if(!D.nb[Q.rule])delete D.nb[Q.rule];saveG();A.good()}else A.bad();render()});
  const n=document.getElementById('rvN');if(n)n.onclick=()=>{A.select();if(R.i<R.qs.length-1){R.i++;R.pick=null;render()}else{toast(L(`Review done: ${R.ok}/${R.qs.length}.`,`Repaso terminado: ${R.ok}/${R.qs.length}.`));S.screen='hub';render()}}}

 return {n:def.n,key,chainData:data,start,seal,vResult,vBrief,vReview,startReview,vDesk:def.desk.vDesk,BADGES,def}}
