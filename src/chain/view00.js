/* Cadena exportadora · Etapa 0 «Diagnóstico exportador» — las pantallas propias de la etapa: empezar un caso,
   sellar, el resultado (puntaje, qué corregir y por qué con su fuente, informe modelo, lo que causaría más adelante,
   código para el profesor), las insignias, las lecciones con Juan y el repaso del cuaderno de errores.
   Su progreso se guarda aparte (store.G.chain.s00), así las partidas de la etapa 1 no cambian. */
import {codeHelp,nameBox,wireName} from './kit/codeBox.js';
import {carryLater} from './kit/inherit.js';
import {store} from '../core/store.js';
import {app,esc,today} from '../core/util.js';
import {L,ix} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {saveG} from '../core/state.js';
import {render} from '../ui/router.js';
import {toast} from '../ui/fx.js';
import {modal} from '../ui/modals.js';
import {sayBtn} from '../voice/speech.js';
import {sp} from '../scene/sprites.js';
import {GLOSS} from '../data/trade.js';
import {CHAIN_STAGES} from './stage0/data.js';
import {rng} from './stage0/cases.js';
import {MARKETS00,INTERNAL00,EXTERNAL00,GOALS00,SRC00,WHY00,RULE00,RULE_SRC00,LATER00,QNAME,CROSS} from './stage00/data.js';
import {genCase00,freeCap} from './stage00/cases.js';
import {grade00,emptyAns00,model00,resultCode00,MAX00,fmtN,fmtPct} from './stage00/grade.js';
import {LESSONS00,GLOSS00} from './stage00/lessons.js';
import {vDesk00,newUi00,startDemo00,ringPhone00,demoCase00,tourCase00,stratText} from './desk00.js';
import {startTour00} from './tour00.js';
import {endTour} from './tour0.js';
import {EL} from './desk0.js';
import {mountFarmLive} from './art/farmLive.js';
import {st,T,CSS,chainData} from './view.js';
for(const [k,v] of Object.entries(GLOSS00))if(!GLOSS[k])GLOSS[k]=v;
const P2=(en,es)=>[en,es];

/* ---------- saved progress of stage 0 ---------- */
export function chainData00(){const C=chainData();const D=C.s00&&typeof C.s00==='object'?C.s00:(C.s00={});
 D.idx=D.idx|0;D.runs=Array.isArray(D.runs)?D.runs:[];D.nb=D.nb&&typeof D.nb==='object'?D.nb:{};D.best=D.best|0;D.induct=D.induct||'';D.lessons=!!D.lessons;D.badges=D.badges&&typeof D.badges==='object'?D.badges:{};return D}

/* ---------- starting a case ---------- */
export function start00(mode){const D=chainData00(),S=st();
 if((mode==='chain'||mode==='practice')&&!D.induct&&!S.asked00){A.select();
  modal(`<h2>${L('Your first day?','¿Es tu primer día?')}</h2><p style="text-align:left">${L('In the <b>induction</b> Juan shows you the job on a real case: the SWOT board, the capacity, the market table and the decision. You do every step yourself (about 8 minutes).','En la <b>inducción</b> Juan te muestra el puesto sobre un caso real: el tablero DOFA, la capacidad, la tabla de mercados y la decisión. Tú haces cada paso (unos 8 minutos).')}</p>`,L('Start the induction','Hacer la inducción'),()=>{S.asked00=true;start00('tour')},L('I know the job','Ya conozco el puesto'));
  const no=document.getElementById('mNo');if(no)no.onclick=()=>{S.asked00=true;document.getElementById('layer').innerHTML='';start00(mode)};return}
 const base=today();let c;
 if(mode==='chain')c=genCase00(20270101+D.runs.length,Math.max(1,D.runs.filter(r=>r.mode==='chain').length+1),base,{goal:'first',also:'us'});
 else if(mode==='demo')c=demoCase00();
 else if(mode==='tour')c=tourCase00();
 else c=genCase00((Date.now()%100000)+7,D.idx,base);
 Object.assign(S,{stg:0,screen:'desk',mode,c,ans:emptyAns00(EL()),ui:newUi00(),g:null,demo:null,keep:null,t0:Date.now()});
 if(mode==='demo')startDemo00(S,'hub');
 if(mode==='tour')startTour00(S);
 render()}

/* ---------- closing the diagnosis ---------- */
export const BADGES00={swot:['SWOT master','Maestro DOFA','The ten findings in the right box','Los diez hallazgos en su cuadro'],calc:['Sharp pencil','Lápiz afilado','Exact free capacity and the right call','Capacidad libre exacta y la decisión correcta'],
 analyst:['Market analyst','Analista de mercados','Both market questions and the right market','Las dos preguntas de mercados y el mercado correcto'],strategist:['Strategist','Estratega','The four strategies with their right name','Las cuatro estrategias con su nombre correcto'],
 perfect:['Flawless diagnosis','Diagnóstico impecable','100 points in one case','100 puntos en un caso'],solo:['On my own','Por mi cuenta','A case above 90 without calling Juan','Un caso de más de 90 sin llamar a Juan']};
function award(D,S,g){const got=[],give=k=>{if(!D.badges[k]){D.badges[k]=today();got.push(k)}};
 if(g.parts.dofa===MAX00.dofa)give('swot');if(g.parts.cap===MAX00.cap)give('calc');if(g.parts.mkt===MAX00.mkt&&g.items.find(i=>i.id==='market').ok)give('analyst');if(g.parts.strat===MAX00.strat)give('strategist');
 if(g.score===100)give('perfect');if(g.score>90&&!(S.ui.hints|0))give('solo');return got}
export function seal00(){const S=st();if(S.stamping||!S.c||S.stg!==0)return;S.stamping=true;try{A.stamp()}catch(e){A.good()}
 const g=grade00(S.c,S.ans);S.g=g;S.secs=Math.round((Date.now()-S.t0)/1000);
 const o=document.createElement('div');o.className='czSlam';o.setAttribute('aria-hidden','true');o.innerHTML=`<b style="color:#8a2b23">${L('DIAGNOSIS DELIVERED','DIAGNÓSTICO ENTREGADO')}</b>`;document.body.appendChild(o);
 const D=chainData00();if(S.mode==='practice')D.idx++;for(const r of g.miss)D.nb[r]=(D.nb[r]||0)+1;
 D.best=Math.max(D.best,g.score);D.runs.push({d:today(),mode:S.mode,sc:g.score,goal:S.c.goal,m:g.miss,secs:S.secs,hints:S.ui.hints|0,eh:S.ans.emailHelp?1:0});if(D.runs.length>200)D.runs=D.runs.slice(-200);
 S.guided=!!S.tour;if(S.tour){D.induct=today();D.idx=Math.max(D.idx,1);endTour(S)}
 S.newBadges=award(D,S,g);if(S.mode==='chain'){D.lastHandoff=g.handoff;{/* the diagnosis is about the company: the mistakes of a shipment already on its way stay */const C=chainData(),rest=(Array.isArray(C.pendingLater)?C.pendingLater:[]).filter(x=>x&&x.from>0);carryLater(C,0,g.later.map(k=>({k,st:LATER00[k].st,t:LATER00[k].t})));C.pendingLater.push(...rest)}}saveG();
 setTimeout(()=>{o.remove();S.stamping=false;S.screen='result';render();window.scrollTo(0,0)},store.RM?350:1100)}

/* ---------- result ---------- */
const mN=id=>id?T(MARKETS00[id].name):'—';
const readyN=k=>k?T({yes:P2('Yes, ready now','Sí, lista ya'),plan:P2('Yes, with an improvement plan','Sí, con plan de mejora'),notyet:P2('Not yet','Todavía no')}[k]):'—';
const qN=q=>q?T(QNAME)[q]:L('no box','sin cuadro');
const fact=id=>INTERNAL00[id]||EXTERNAL00[id];
function juanSays00(g){const m=g.miss;
 if(g.score===100)return P2('Perfect. That is a diagnosis the board can act on: clear, with data and with its sources.','Perfecto. Ese es un diagnóstico con el que la junta puede actuar: claro, con datos y con sus fuentes.');
 if(m.includes('cap')&&g.items.find(i=>i.id==='ready').got==='yes'&&g.exp.ready==='notyet')return P2('You said ready without enough stable volume. We would fail the importer in the first week. Do the math first.','Dijiste lista sin volumen estable suficiente. Le incumpliríamos al importador la primera semana. Primero la cuenta.');
 if(m.includes('dofa'))return P2('Careful with the SWOT: first ask if it is inside or outside the company, then if it helps or hurts.','Ojo con la DOFA: primero pregunta si es de adentro o de afuera de la empresa, luego si ayuda o perjudica.');
 if(m.includes('market'))return P2('Apply every criterion of the board to every candidate. Only one meets all of them.','Aplica cada criterio de la junta a cada candidato. Solo uno los cumple todos.');
 if(m.includes('mkt'))return P2('Read the table with care: the margin is general duty minus the duty for Colombia, and a signed agreement is not one in force.','Lee la tabla con cuidado: el margen es arancel general menos el de Colombia, y un acuerdo firmado no es uno vigente.');
 if(m.includes('report'))return P2('Good analysis. Now make the report complete: decision, market with a figure, a strength, a weakness and what to do.','Buen análisis. Ahora completa el informe: decisión, mercado con un dato, una fortaleza, una debilidad y qué hacer.');
 return P2('Good work. Read the details below and try another case.','Buen trabajo. Lee los detalles de abajo y prueba otro caso.')}
function itemHTML(i,S){const c=S.c,X=S.g.exp;let title=esc(T(RULE00)[i.rule]),what='',right='';
 if(i.rule==='dofa'){title=esc(T(fact(i.f).short));what=L(`You put it in: <b>${esc(qN(i.got))}</b>.`,`Lo pusiste en: <b>${esc(qN(i.got))}</b>.`)+(i.got&&!i.sideOk?' '+L(`It is ${i.inside?'internal':'external'}: ${i.inside?'a strength or a weakness':'an opportunity or a threat'}.`,`Es ${i.inside?'interno':'externo'}: ${i.inside?'fortaleza o debilidad':'oportunidad o amenaza'}.`):'');right=L(`Right box: <b>${esc(qN(i.want))}</b>.`,`Cuadro correcto: <b>${esc(qN(i.want))}</b>.`)}
 else if(i.id==='cap'){what=L(`You typed ${esc(i.got||'nothing')} and said it ${i.enoughGot==='yes'?'reaches':i.enoughGot==='no'?'does not reach':'—'}.`,`Escribiste ${esc(i.got||'nada')} y dijiste que ${i.enoughGot==='yes'?'alcanza':i.enoughGot==='no'?'no alcanza':'—'}.`);
  right=L(`${fmtN(c.P,'en')} × ${100-c.U}% = <b>${fmtN(X.free,'en')}</b> free stems a week, against a program of ${fmtN(c.M,'en')}: <b>${X.enough?'it reaches':'it does not reach'}</b>.`,`${fmtN(c.P,'es')} × ${100-c.U} % = <b>${fmtN(X.free,'es')}</b> tallos libres por semana, frente a un programa de ${fmtN(c.M,'es')}: <b>${X.enough?'alcanza':'no alcanza'}</b>.`)}
 else if(i.id==='q1'){const M=MARKETS00[c.q1.mk];title=L(`Preference margin in ${M.name[0]}`,`Margen de preferencia en ${M.name[1]}`);right=L(`${fmtPct(M.mfn,'en')}% − ${fmtPct(M.pref,'en')}% = <b>${fmtPct(M.mfn-M.pref,'en')} points</b>.`,`${fmtPct(M.mfn,'es')} % − ${fmtPct(M.pref,'es')} % = <b>${fmtPct(M.mfn-M.pref,'es')} puntos</b>.`)}
 else if(i.id==='q2'){right=L(`Answer: <b>${esc(mN(c.q2.a))}</b>.`,`Respuesta: <b>${esc(mN(c.q2.a))}</b>.`)+' '+({pays:c.q2.a==='us'?L('The U.S. charges 0% under the trade agreement, plus an additional 12.5% (Section 301) since 24 July 2026. The deal that would remove it is announced, not in force.','EE. UU. cobra 0 % por el TLC, más 12,5 % adicional (sección 301) desde el 24 de julio de 2026. El acuerdo que lo quitaría está anunciado, no vigente.'):L('The UAE agreement is signed but not in force: 5% of the CIF value today.','El acuerdo con Emiratos está firmado pero no vigente: hoy 5 % del valor CIF.'),noAdv:L('Japan charges 0% to every country, so Colombia has no advantage there.','Japón cobra 0 % a todos los países, así que Colombia no tiene ventaja allá.'),most:L('MinCIT, 2025 shares of Colombian flower exports.','MinCIT, participación 2025 en las exportaciones colombianas de flores.')}[c.q2.kind])}
 else if(i.rule==='strat'){title=esc(T(stratText(i.s)));what=L(`You named it: <b>${i.got||'—'}</b>.`,`La nombraste: <b>${i.got||'—'}</b>.`);right=L(`It crosses ${esc(qN(fact(i.s.a).q))} + ${esc(qN(fact(i.s.b).q))}: <b>${esc(T(CROSS.find(x=>x[0]===i.want)[1]))}</b>.`,`Cruza ${esc(qN(fact(i.s.a).q))} + ${esc(qN(fact(i.s.b).q))}: <b>${esc(T(CROSS.find(x=>x[0]===i.want)[1]))}</b>.`)}
 else if(i.id==='ready'){what=L(`You chose: <b>${esc(readyN(i.got))}</b>.`,`Escogiste: <b>${esc(readyN(i.got))}</b>.`);right=L(`Right: <b>${esc(readyN(i.want))}</b>`,`Correcto: <b>${esc(readyN(i.want))}</b>`)+(i.want==='plan'?' · '+L('blocking weakness','debilidad que bloquea')+': '+esc(T(INTERNAL00[i.blocks[0]].short)):i.want==='notyet'?' · '+L('not enough stable volume','no hay volumen estable suficiente'):'')}
 else if(i.id==='market'){const G=GOALS00[c.goal];what=L(`You chose: <b>${esc(mN(i.got))}</b>.`,`Escogiste: <b>${esc(mN(i.got))}</b>.`);right=L(`Only <b>${esc(mN(i.want))}</b> meets: `,`Solo <b>${esc(mN(i.want))}</b> cumple: `)+G.crit.map(x=>esc(T(x))).join(' · ')}
 else if(i.id==='report'){what=L(`${i.pts}/${i.max} points.`,`${i.pts}/${i.max} puntos.`)}
 return `<div class="z-item z-no"><h4>${title}</h4>${what?`<p>${what}</p>`:''}${right?`<p>${right}</p>`:''}<p>${esc(T(WHY00[i.rule]))}</p><p class="z-src">${L('Source','Fuente')}: ${esc(T(SRC00[i.rule==='dofa'&&fact(i.f)&&fact(i.f).src&&EXTERNAL00[i.f]?fact(i.f).src:RULE_SRC00[i.rule]]))}</p></div>`}
function reportTicks(ch){return [[ch.greet&&ch.close,L('Greeting and closing','Saludo y cierre')],[ch.decision,L('The decision','La decisión')],[ch.market,L('The market','El mercado')],[ch.figure,L('A figure (a % from the table)','Un dato (un % de la tabla)')],[ch.strength,L('A strength of this case','Una fortaleza de este caso')],[ch.weakness,L('A weakness with its action','Una debilidad con su acción')],[ch.words>=35,L('At least 35 words','Al menos 35 palabras')]].map(([y,t])=>`<li class="z-${y?'y':'n'}">${t}</li>`).join('')}
export function vResult00(){const S=st(),c=S.c,g=S.g,D=chainData00(),C=chainData();
 const lab=g.score>=90?L('Excellent work','Excelente trabajo'):g.score>=70?L('Good, with details to fix','Bien, con detalles por corregir'):L('Needs practice','Hay que practicar más');
 const parts=[['dofa',L('SWOT matrix','Matriz DOFA')],['cap',L('Capacity','Capacidad')],['mkt',L('Market data','Datos de mercado')],['strat',L('Cross SWOT','DOFA cruzada')],['dec',L('Decision','Decisión')],['report',S.ans&&S.ans.elang==='es'?L('Report','Informe'):L('Report in English','Informe en inglés')]];
 const bad=g.items.filter(i=>!i.ok),R=g.items.find(i=>i.id==='report'),mk=()=>resultCode00(C.name,c,g,today(),S.secs,S.guided?'tour':undefined),code=mk();setTimeout(()=>wireName(C,mk),0);
 app.innerHTML=CSS+`<main class="cz">
 <div class="czTop"><button class="btn2 czBack" id="czHub">‹ ${L('Export chain','Cadena exportadora')}</button><span class="z-sp"></span><span class="chip">${esc(c.ref)} · ${esc(T(GOALS00[c.goal].t))}</span></div>
 <div class="czJuan" style="border:1px solid var(--line);border-radius:12px;margin-bottom:10px"><span class="czAv" aria-hidden="true">${sp('boss',3)}</span><p><b>Juan:</b> ${T(juanSays00(g))} ${sayBtn(juanSays00(g)[0])}</p></div>
 <div class="czCard"><div class="z-score"><span class="z-big">${g.score}</span><div><h2>${lab}</h2><p class="z-lead" style="margin:4px 0 0">${S.secs?L(`Time: ${Math.floor(S.secs/60)}:${String(S.secs%60).padStart(2,'0')} · `,`Tiempo: ${Math.floor(S.secs/60)}:${String(S.secs%60).padStart(2,'0')} · `):''}${L(`You said: ${readyN(S.ans.ready)}, ${mN(S.ans.market)}. Right: ${readyN(g.exp.ready)}, ${mN(g.exp.market)}.`,`Dijiste: ${readyN(S.ans.ready)}, ${mN(S.ans.market)}. Correcto: ${readyN(g.exp.ready)}, ${mN(g.exp.market)}.`)}${S.ui&&S.ui.hints?L(` · Calls to Juan: ${S.ui.hints}`,` · Llamadas a Juan: ${S.ui.hints}`):''}</p></div></div>
  <div class="z-bars">${parts.map(([k,n])=>`<div><span>${n}</span><i><span style="width:${Math.round(g.parts[k]/MAX00[k]*100)}%"></span></i><span>${g.parts[k]}/${MAX00[k]}</span></div>`).join('')}</div>
  ${(S.newBadges||[]).length?`<div class="z-badges">${S.newBadges.map(k=>`<span class="z-badge" title="${esc(T([BADGES00[k][2],BADGES00[k][3]]))}">🏅 <b>${esc(T([BADGES00[k][0],BADGES00[k][1]]))}</b><small>${esc(T([BADGES00[k][2],BADGES00[k][3]]))}</small></span>`).join('')}</div>`:''}</div>
 ${bad.length?`<h2 style="margin:18px 0 8px">${L('What to fix, and why','Qué corregir y por qué')}</h2><div class="z-items">${bad.map(i=>itemHTML(i,S)).join('')}</div>`:`<p class="z-lead" style="margin:14px 0">${L('Everything is right: SWOT, capacity, markets, strategies and decision.','Todo está bien: DOFA, capacidad, mercados, estrategias y decisión.')}</p>`}
 <h2 style="margin:18px 0 8px">${L('Your report and a model','Tu informe y un modelo')}</h2>
 <div class="z-cols z-emailCmp"><div class="czCard"><h3>${L('Yours','El tuyo')}</h3><ul class="z-ticks">${reportTicks(R.check)}</ul><pre>${esc(S.ans.email)}</pre>${S.ans.emailHelp?`<p style="color:var(--soft);font-size:13.5px">${L('Built with help. Next time, try «On my own».','Armado con ayuda. La próxima vez, prueba «Sin ayuda».')}</p>`:''}</div>
  <div class="czCard"><h3>${L('Model report','Informe modelo')}</h3><pre>${esc(model00(c,S.ans.elang||'en').replace('[Your name]',C.name||'[Your name]').replace('[Tu nombre]',C.name||'[Tu nombre]'))}</pre></div></div>
 ${g.later.length?`<h2 style="margin:18px 0 8px">${L('What this would cause later in the chain','Lo que esto causaría más adelante en la cadena')}</h2><div class="z-later">${g.later.map(k=>{const x=LATER00[k];return `<div><span class="z-stn">${L('St.','Et.')} ${x.st}</span><span><b>${esc(T(CHAIN_STAGES[x.st].role))}</b> · ${esc(T(x.t))}</span></div>`}).join('')}</div>`:`<p class="z-lead" style="margin:14px 0">${L('Nothing from this stage will cause problems later in the chain.','Nada de esta etapa causará problemas más adelante en la cadena.')}</p>`}
 ${S.mode==='chain'?`<div class="czCard" style="margin-top:14px"><h3>${L('Diagnosis: goes on to stage 1','Diagnóstico: pasa a la etapa 1')}</h3><p style="margin:6px 0">${L('Market','Mercado')}: <b>${esc(mN(g.handoff.market))}</b> · ${L('Ready','Lista')}: <b>${esc(readyN(g.handoff.ready))}</b></p><p style="margin:0;color:var(--soft)">${L('Next: stage 1, Before exporting (foreign trade assistant): the first order arrives and the registrations are checked.','Sigue: etapa 1, Antes de exportar (asistente de comercio exterior): llega el primer pedido y se revisan los registros.')}</p></div>`:''}
 <div class="czCard" style="margin-top:14px"><h3>${L('Result code for the teacher','Código de resultado para el profesor')}</h3><p style="margin:4px 0 8px;color:var(--soft);font-size:14px">${codeHelp(C)}</p>${nameBox(C)}<div class="z-code" id="rcode">${esc(code)}</div><button class="btn2" id="cpy" style="margin-top:8px">${L('Copy code','Copiar código')}</button></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px"><button class="btn2" id="czSol">${L('See this case solved','Ver este caso resuelto')}</button>${S.mode==='practice'?`<button class="btn" id="czAgain">${L('Next case','Siguiente caso')} ›</button>`:S.mode==='chain'?`<button class="btn" id="czNextSt">${L('Go on to stage 1','Seguir a la etapa 1')} ›</button>`:`<button class="btn" id="czHub2">${L('Back to the chain','Volver a la cadena')}</button>`}</div>
 </main>`;
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('czHub',()=>{A.select();S.screen='hub';render()});on('czHub2',()=>{A.select();S.screen='hub';render()});
 on('czAgain',()=>{A.select();start00('practice')});
 on('czNextSt',()=>{A.select();S.sel=1;import('./view.js').then(m=>m.startStage1('chain'))});
 on('czSol',()=>{A.select();S.keep={g,ans:S.ans,ui:S.ui};S.screen='desk';startDemo00(S,'result');render()});
 on('cpy',()=>{try{navigator.clipboard.writeText(document.getElementById('rcode').textContent).then(()=>toast(L('Code copied.','Código copiado.')),()=>toast(L('Select the code and copy it.','Selecciona el código y cópialo.')))}catch(e){toast(L('Select the code and copy it.','Selecciona el código y cópialo.'))}});
 A[g.score>=70?'good':'bad']()}

/* ---------- lessons with Juan ---------- */
export function vBrief00(){const S=st(),i=S.li|0,Lz=LESSONS00[i],k=ix(),picked=S.pick;
 app.innerHTML=CSS+`<main class="cz z-lesson">
 <div class="czTop"><button class="btn2 czBack" id="czBk">‹ ${L('Back','Volver')}</button><span class="z-sp"></span><span class="chip">${L('Lesson','Lección')} ${i+1}/${LESSONS00.length}</span></div>
 <div class="czScene"><canvas class="farmlive" aria-hidden="true"></canvas></div>
 <div class="czCard" style="border-radius:0 0 12px 12px">
  <h2>${T(Lz.t)}</h2><p class="z-lead" style="margin:.3em 0 .8em">${T(Lz.sub)}</p>
  <div class="z-body">${Lz.body[k].map(p=>`<p>${p}</p>`).join('')}</div>
  <p><i>«${esc(Lz.phrase)}»</i> ${sayBtn(Lz.phrase)}</p>
  <div class="czCard" style="background:var(--wall2);box-shadow:none;margin-top:10px">
   <p style="margin:0 0 8px;font-weight:700">${T(Lz.q)}</p>
   ${Lz.opts[k].map((o,j)=>`<button class="z-opt" data-o="${j}" style="width:100%;text-align:left" ${picked!=null?'disabled':''}>${picked!=null?(j===Lz.a?'✓ ':j===picked?'✗ ':''):''}${esc(o)}</button>`).join('')}
   ${picked!=null?`<p style="margin:8px 0 0"><b>${picked===Lz.a?L('Correct.','Correcto.'):L('Not quite.','No exactamente.')}</b> ${T(Lz.why)}</p><p class="z-src" style="font-size:12.5px;color:var(--soft);margin:4px 0 0">${L('Source','Fuente')}: ${esc(T(SRC00[Lz.src]))}</p>`:''}
  </div>
  <details style="margin:10px 0"><summary style="cursor:pointer;font-weight:600">${L('New words','Palabras nuevas')} (${Lz.terms.length})</summary><dl style="margin:6px 0 0">${Lz.terms.map(w=>{const gl=GLOSS[w];return gl?`<dt style="font-weight:700;margin-top:6px">${esc(w)} ${sayBtn(gl[1])}</dt><dd style="margin:0;color:var(--soft)">${esc(ix()?gl[2]:gl[0])}<br><i>${esc(gl[1])}</i></dd>`:''}).join('')}</dl></details>
  <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" id="czNext" ${picked==null?'disabled':''}>${i<LESSONS00.length-1?L('Next lesson','Siguiente lección'):L('Done','Listo')}</button></div>
 </div></main>`;
 setTimeout(mountFarmLive,0);
 document.getElementById('czBk').onclick=()=>{A.select();S.screen=S.fromGuide?'guide':'hub';S.fromGuide=false;render()};
 document.querySelectorAll('.z-opt[data-o]').forEach(b=>b.onclick=()=>{S.pick=+b.dataset.o;S.pick===Lz.a?A.good():A.bad();render()});
 document.getElementById('czNext').onclick=()=>{A.select();if(i<LESSONS00.length-1){S.li=i+1;S.pick=null;render();return}
  const D=chainData00();D.lessons=true;saveG();S.screen=S.fromGuide?'guide':'hub';S.fromGuide=false;render()}}

/* ---------- review of the error notebook: fresh questions with new numbers and markets ---------- */
function reviewQs00(){const D=chainData00(),r=rng(Date.now()%99991+3),pickR=a=>a[Math.floor(r()*a.length)];
 const rules=Object.entries(D.nb).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
 return rules.map(rule=>{
  if(rule==='dofa'){const ids=[...Object.keys(INTERNAL00),...Object.keys(EXTERNAL00)],id=pickR(ids),f=fact(id),qs=['F','D','O','A'];return {rule,q:L(`«${f.t[0]}» Which box?`,`«${f.t[1]}» ¿En qué cuadro va?`),o:qs.map(q=>T(QNAME)[q]),a:qs.indexOf(f.q)}}
  if(rule==='cap'){const P=pickR([100000,120000,160000,200000]),U=pickR([70,75,80,85]),f=freeCap(P,U);return {rule,q:L(`Stable production ${fmtN(P,'en')} stems a week, ${U}% committed. How many stems are free each week?`,`Producción estable ${fmtN(P,'es')} tallos por semana, ${U} % comprometido. ¿Cuántos tallos quedan libres por semana?`),o:[fmtN(f,ix()?'es':'en'),fmtN(P*U/100,ix()?'es':'en'),fmtN(P,ix()?'es':'en')],a:0}}
  if(rule==='mkt'){const id=pickR(['ca','uk','nl']),M=MARKETS00[id];return {rule,q:L(`${M.name[0]}: general duty ${fmtPct(M.mfn,'en')}%, Colombia ${fmtPct(M.pref,'en')}%. What is the preference margin?`,`${M.name[1]}: arancel general ${fmtPct(M.mfn,'es')} %, Colombia ${fmtPct(M.pref,'es')} %. ¿Cuál es el margen de preferencia?`),o:[fmtPct(M.mfn-M.pref,ix()?'es':'en'),'0',fmtPct(M.mfn+5,ix()?'es':'en')],a:0}}
  if(rule==='strat')return {rule,q:L('«Use our FSF seal to enter the U.K. at 0%.» Which strategy is it?','«Usar nuestro sello FSF para entrar al Reino Unido con 0 %.» ¿Qué estrategia es?'),o:CROSS.map(x=>T(x[1])),a:0};
  if(rule==='ready')return {rule,q:L('Free capacity reaches the program, but nobody can negotiate in English with a U.K. buyer. What is the diagnosis?','La capacidad libre alcanza el programa, pero nadie puede negociar en inglés con un comprador británico. ¿Cuál es el diagnóstico?'),o:[L('Yes, with an improvement plan','Sí, con plan de mejora'),L('Yes, ready now','Sí, lista ya'),L('Not yet','Todavía no')],a:0};
  if(rule==='market')return {rule,q:L('Criteria: not the U.S., 0% for Colombia today, English official. Candidates: Japan, Canada, UAE. Which one?','Criterios: que no sea EE. UU., 0 % para Colombia hoy, inglés oficial. Candidatos: Japón, Canadá, Emiratos. ¿Cuál?'),o:[T(MARKETS00.ca.name),T(MARKETS00.jp.name),T(MARKETS00.ae.name)],a:0};
  return {rule:'report',q:L('Which sentence belongs in a board report?','¿Qué frase va en un informe para la junta?'),o:[L('I recommend Canada: Colombian roses pay 0% there, while others pay 10.5%.','Recomiendo Canadá: allá la rosa colombiana paga 0 % y los demás pagan 10,5 %.'),L('Canada is nice and people are friendly.','Canadá es bonito y la gente es amable.'),L('We should export somewhere soon.','Deberíamos exportar a alguna parte pronto.')],a:0}})
 .map(x=>{const ord=x.o.map((_,j)=>j).sort(()=>r()-.5);return {...x,o:ord.map(j=>x.o[j]),a:ord.indexOf(x.a)}})}
export function startReview00(){const S=st();S.stg=0;S.rv={qs:reviewQs00(),i:0,pick:null,ok:0};S.screen='review';render()}
export function vReview00(){const S=st(),R=S.rv;if(!R||!R.qs.length){S.screen='hub';render();return}const Q=R.qs[R.i],p=R.pick;
 app.innerHTML=CSS+`<main class="cz"><div class="czTop"><button class="btn2 czBack" id="czBk">‹ ${L('Back','Volver')}</button><span class="z-sp"></span><span class="chip">${L('Review','Repaso')} ${R.i+1}/${R.qs.length} · ${esc(T(RULE00)[Q.rule])}</span></div>
 <div class="czCard"><p style="font-weight:700;font-size:17px;margin-top:0">${esc(Q.q)}</p>${Q.o.map((o,j)=>`<button class="z-opt" data-o="${j}" style="width:100%;text-align:left" ${p!=null?'disabled':''}>${p!=null?(j===Q.a?'✓ ':j===p?'✗ ':''):''}${esc(o)}</button>`).join('')}
 ${p!=null?`<p><b>${p===Q.a?L('Correct: one less in your notebook.','Correcto: uno menos en tu cuaderno.'):L('Not yet: it stays in your notebook.','Todavía no: sigue en tu cuaderno.')}</b> ${esc(T(WHY00[Q.rule]))}</p><p style="font-size:12.5px;color:var(--soft)">${L('Source','Fuente')}: ${esc(T(SRC00[RULE_SRC00[Q.rule]]))}</p><div style="text-align:right"><button class="btn" id="rvN">${R.i<R.qs.length-1?L('Next','Siguiente'):L('Finish','Terminar')}</button></div>`:''}</div></main>`;
 document.getElementById('czBk').onclick=()=>{A.select();S.screen='hub';render()};
 document.querySelectorAll('.z-opt[data-o]').forEach(b=>b.onclick=()=>{R.pick=+b.dataset.o;const D=chainData00();if(R.pick===Q.a){R.ok++;D.nb[Q.rule]=Math.max(0,(D.nb[Q.rule]||0)-1);if(!D.nb[Q.rule])delete D.nb[Q.rule];saveG();A.good()}else A.bad();render()});
 const n=document.getElementById('rvN');if(n)n.onclick=()=>{A.select();if(R.i<R.qs.length-1){R.i++;R.pick=null;render()}else{toast(L(`Review done: ${R.ok}/${R.qs.length}.`,`Repaso terminado: ${R.ok}/${R.qs.length}.`));S.screen='hub';render()}}}
export {vDesk00};
