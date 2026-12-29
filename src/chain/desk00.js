/* Cadena exportadora · Etapa 0 «Diagnóstico exportador» — el puesto de trabajo.
   A la izquierda, el escritorio: la carpeta de la empresa (fichas internas), los recortes del entorno (noticias y
   datos reales con su fuente), el tablero DOFA (cuatro cuadros) y el teléfono (Juan). Cada hallazgo se toca y se
   pone en F, D, O o A. A la derecha, el computador: el correo (encargo de la junta e informe), Mercados (tabla real
   de aranceles y participación), la calculadora de capacidad, Estrategias (DOFA cruzada) y Diagnóstico (decisión y
   mercado). Abajo: la lista del día, el reloj y el sello. También la solución paso a paso para la clase. */
import {store} from '../core/store.js';
import {app,esc} from '../core/util.js';
import {L,ix} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {saveG} from '../core/state.js';
import {render} from '../ui/router.js';
import {modal} from '../ui/modals.js';
import {sayBtn} from '../voice/speech.js';
import {dismissVoice} from '../voice/voices.js';
import {svgIcon} from '../ui/icons.js';
import {sp} from '../scene/sprites.js';
import {COMPANY0} from './stage0/data.js';
import {fmtDate,fmtDateEs} from './stage0/cases.js';
import {MARKETS00,INTERNAL00,EXTERNAL00,GOALS00,SRC00,QUADS,QNAME,QINIT,CROSS,DOCS00,WHY00,RULE00,RULE_SRC00,dutyNow,dutyTxt,chkOf} from './stage00/data.js';
import {freeCap,demoCase00,tourCase00} from './stage00/cases.js';
import {emptyAns00,quadOf,num,fmtN,fmtPct,wc00,expected00,KIT00,kit00,kitText00,perfect00} from './stage00/grade.js';
import {TIPS00,CALL00,briefMail} from './stage00/lessons.js';
import {DCSS,SIM,EL,narrate,nsp,nspOne,narrBtn,sayEn,wireNarrBtn,spotOn,clearSpot,juanSay,sceneBtn} from './desk0.js';
import {tourShow,tourCheck,quitTour,endTour} from './tour0.js';
import {mountFarmLive} from './art/farmLive.js';
import {st,T,CSS,chainData} from './view.js';
import {chainData00,seal00} from './view00.js';

const P2=(en,es)=>[en,es];
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
const DT=(en,es)=>SIM()==='es'?es:en;
const DX=(en,es)=>{const m=SIM();return m==='es'?esc(es):m==='en'?esc(en):`${esc(en)}<span class="trS">${esc(es)}</span>`};
const DXp=p=>DX(p[0],p[1]);
const LG=()=>SIM()==='es'?'es':'en';
const elOf=S=>S&&S.ans&&S.ans.elang?S.ans.elang:EL();
const clock=m=>{const t=8*60+m;return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
const spend=(S,m)=>{S.ui.min+=m};
export const newUi00=()=>({pane:'desk',doc:null,app:'mail',mail:null,reply:false,min:0,seen:{},hints:0});
export const FINDINGS=c=>[...c.internal,...c.external];
const fact=id=>INTERNAL00[id]||EXTERNAL00[id];
const qn=q=>T(QNAME)[q];
const mName=id=>T(MARKETS00[id].name);
const pct=n=>fmtPct(n,LG())+(LG()==='es'?' %':'%');

/* ---------- the day's checklist ---------- */
export function steps00(S){const a=S.ans,u=S.ui,c=S.c;
 return [['read',P2('Read the brief','Leer el encargo'),!!u.seen.brief],
  ['dofa',P2('Fill the SWOT board','Llenar el tablero DOFA'),FINDINGS(c).every(id=>a.dofa[id])],
  ['cap',P2('Calculate the capacity','Calcular la capacidad'),Number.isFinite(num(a.cap))&&a.capOk!=null],
  ['mkt',P2('Compare the markets','Comparar los mercados'),a.q1!=null&&a.q2!=null],
  ['strat',P2('Cross the SWOT','Cruzar la DOFA'),c.strats.every((s,i)=>a.strat[i])],
  ['dec',P2('Decide','Decidir'),!!a.ready&&!!a.market],
  ['report',P2('Report to the board','Informe para la junta'),wc00(a.email)>=25]]}
export const sealReady00=S=>steps00(S).every(x=>x[2]);
function nowLine(S){if(S.demo)return L('Use the buttons to go step by step.','Usa los botones para avanzar paso a paso.');const n=steps00(S).find(x=>!x[2]);
 if(!n)return L('<b>Everything is ready:</b> stamp the diagnosis.','<b>Todo listo:</b> sella el diagnóstico.');
 return ({read:L('Open the <b>mail</b> on the computer and read the board\'s brief.','Abre el <b>correo</b> en el computador y lee el encargo de la junta.'),
  dofa:L('Open the <b>company folder</b> and the <b>clippings</b>. Tap each finding and put it in its box of the SWOT.','Abre la <b>carpeta de la empresa</b> y los <b>recortes</b>. Toca cada hallazgo y ponlo en su cuadro de la DOFA.'),
  cap:L('In the <b>capacity calculator</b>, type the free stems per week and say if they reach the program.','En la <b>calculadora de capacidad</b>, escribe los tallos libres por semana y di si alcanzan el programa.'),
  mkt:L('In <b>Markets</b>, answer the two questions with the data table.','En <b>Mercados</b>, responde las dos preguntas con la tabla de datos.'),
  strat:L('In <b>Strategies</b>, say which boxes each strategy combines.','En <b>Estrategias</b>, di qué cuadros combina cada estrategia.'),
  dec:L('In <b>Diagnosis</b>, decide if the company is ready and choose the market.','En <b>Diagnóstico</b>, decide si la empresa está lista y escoge el mercado.'),
  report:L('Reply to Juan\'s brief in the <b>mail</b> with your report.','Responde el encargo de Juan en el <b>correo</b> con tu informe.')})[n[0]]}
function juanTip(S){if(S.demo)return [S.demoText,S.demoText];const n=steps00(S).find(x=>!x[2]),k=n?n[0]:'done',g=S.c.guided&&S.mode==='practice';return TIPS00[(g&&TIPS00['g_'+k]?'g_':'')+k]||TIPS00[k]}

/* ---------- styles of this desk (on top of the shared desk styles) ---------- */
const D0CSS=`<style>
.fxList{display:grid;gap:7px;margin:0;padding:0;list-style:none}
.fx{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:8px;align-items:flex-start;width:100%;padding:8px 10px;border-radius:6px;background:#fffaf0;border:1px dashed #c9bb9e;font:500 14px/1.4 Inter;color:#2a241c}
.fx:hover,.fx:focus-visible{border-color:#8a6a3e;background:#fff3dc}.fx.set{border-style:solid;background:#fbf6e8}
.fxQ{flex:none;min-width:24px;height:24px;border-radius:6px;display:grid;place-items:center;font:700 13px 'Pixelify Sans';color:#fff;background:#b3a58b}
.q-F{background:#2f7d47!important}.q-D{background:#b8372d!important}.q-O{background:#1f6fd1!important}.q-A{background:#b9741c!important}
.fxT{flex:1}.fxT small{display:block;color:#6b5e48;font-size:11.5px;margin-top:2px}
.fxSrc{display:block;font:500 11px Inter;color:#7a6c55;margin-top:3px}
.dkClip{background:#f3efe4;border:1px solid #d6ccb4;border-radius:3px;padding:10px 12px;box-shadow:2px 3px 0 rgba(0,0,0,.18);position:relative}
.dkClip:before{content:'';position:absolute;top:-6px;left:42%;width:46px;height:14px;background:rgba(242,184,75,.55);transform:rotate(-3deg)}
.dkClip h4{margin:0 0 6px;font:700 13px 'IBM Plex Mono',monospace;color:#6b5e48;text-transform:uppercase;letter-spacing:.5px}
.swot{display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;align-items:stretch}
.swot .ax{font:600 11px Inter;color:#6b5e48;writing-mode:vertical-rl;transform:rotate(180deg);text-align:center;padding:4px 0}
.swot .hd{grid-column:span 1;font:600 11.5px Inter;color:#6b5e48;text-align:center}
.swC{min-height:110px;border-radius:8px;padding:8px;border:2px solid #0d0c11;background:#fbf6e8}
.swC h4{margin:0 0 6px;font:500 16px 'Pixelify Sans';display:flex;align-items:center;gap:6px}
.swC.F{background:#e6f3ea}.swC.D{background:#f8e4e0}.swC.O{background:#e3edfb}.swC.A{background:#f8ecd9}
.swChip{all:unset;cursor:pointer;display:block;margin:3px 0;padding:4px 7px;border-radius:5px;background:#fff;border:1px solid #d9ccb0;font:500 12.5px/1.3 Inter;color:#2a241c}
.swChip:hover{border-color:#8a6a3e}
.swLeft{margin-top:8px;font-size:13px;color:#6b5e48}
.mkT{width:100%;border-collapse:collapse;font-size:13.5px;background:#fff}.mkT th,.mkT td{border:1px solid #d3dae3;padding:6px 7px;text-align:left;vertical-align:top}.mkT th{background:#e8edf3;font-size:12px}
.mkT td.n{font:700 14px 'IBM Plex Mono',monospace;white-space:nowrap}.mkT small{display:block;color:#5b6676;font-size:11.5px}
.capBox{display:grid;gap:10px}.capF{font:600 13px 'IBM Plex Mono',monospace;background:#f6f8fb;border:1px dashed #c3ccd7;border-radius:6px;padding:8px 10px;color:#1b2430}
.stC{background:#fff;border:1px solid #d3dae3;border-radius:8px;padding:10px;margin:8px 0}.stC p{margin:0 0 8px;font-size:14px;font-weight:600}
.segQ{display:flex;gap:4px;flex-wrap:wrap}.segQ button{min-height:32px!important;padding:3px 10px!important;font:600 12.5px Inter!important;border-radius:6px!important;background:#eef2f6!important;color:#1b2430!important;border:1px solid #c3ccd7!important;box-shadow:none!important}
.segQ button.on{background:#1f6fd1!important;color:#fff!important;border-color:#1f6fd1!important}
.prodL{display:grid;grid-template-columns:minmax(0,55%) 1fr;gap:3px 8px;margin:0 0 8px;font-size:13px}.prodL dt{color:#6b5e48}.prodL dd{margin:0;font:700 13.5px 'IBM Plex Mono',monospace}
.mkT td:first-child{min-width:150px}.mkT td.n small{white-space:normal;font:500 11.5px/1.3 Inter;display:block;min-width:92px}
@media(max-width:700px){.swot{grid-template-columns:1fr 1fr}.swot .ax,.swot .hd,.swot .ax0{display:none}.mkT{font-size:12.5px}}
</style>`;

const ICO={
 folder:`<svg viewBox="0 0 29 23"><rect x="1" y="5" width="27" height="17" fill="#c9a06a"/><rect x="1" y="3" width="11" height="4" fill="#b88d55"/><rect x="3" y="7" width="23" height="13" fill="#fbf6e8"/><rect x="5" y="9" width="12" height="1" fill="#9a8a70"/><rect x="5" y="12" width="17" height="1" fill="#9a8a70"/><rect x="1" y="11" width="27" height="11" fill="#d9b27a"/><rect x="11" y="14" width="7" height="3" fill="#8a6a3e"/></svg>`,
 clips:`<svg viewBox="0 0 29 23"><rect x="3" y="3" width="18" height="17" fill="#f3efe4" transform="rotate(-6 12 11)"/><rect x="8" y="4" width="18" height="16" fill="#fbf8ef"/><rect x="10" y="6" width="14" height="3" fill="#2a241c"/><rect x="10" y="11" width="6" height="6" fill="#9aa3ad"/><rect x="17" y="11" width="7" height="1" fill="#9a8a70"/><rect x="17" y="14" width="7" height="1" fill="#9a8a70"/><rect x="10" y="18" width="14" height="1" fill="#9a8a70"/><rect x="14" y="2" width="6" height="3" fill="#f2b84b"/></svg>`,
 board:`<svg viewBox="0 0 29 23"><rect x="2" y="2" width="25" height="19" fill="#0d0c11"/><rect x="4" y="4" width="10" height="7" fill="#9fd3a8"/><rect x="15" y="4" width="10" height="7" fill="#f4a6a0"/><rect x="4" y="12" width="10" height="7" fill="#a9c8f3"/><rect x="15" y="12" width="10" height="7" fill="#f2cf8e"/></svg>`,
 phone:`<svg viewBox="0 0 29 23"><rect x="4" y="9" width="21" height="12" fill="#2a2d34"/><rect x="6" y="4" width="17" height="6" rx="2" fill="#3a3d46"/><rect x="5" y="3" width="5" height="4" fill="#2a2d34"/><rect x="19" y="3" width="5" height="4" fill="#2a2d34"/><rect x="9" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="13" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="17" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="9" y="16" width="3" height="2" fill="#9aa3ad"/><rect x="13" y="16" width="3" height="2" fill="#9aa3ad"/><rect x="17" y="16" width="3" height="2" fill="#9aa3ad"/></svg>`};

/* ---------- a finding: tap it to put it in a box ---------- */
function fxBtn(S,id){const q=S.ans.dofa[id],f=fact(id),dm=!!S.demo;
 return `<button class="fx ${q?'set':''}" data-fx="${id}" ${dm?'tabindex="-1"':''} aria-label="${esc(T(f.t))}${q?' · '+esc(qn(q)):''}"><span class="fxQ ${q?'q-'+q:''}">${q?esc(T(QINIT[q])):'?'}</span><span class="fxT">${DXp(f.t)}${q?`<small>${esc(qn(q))}</small>`:''}${INTERNAL00[id]?'':`<span class="fxSrc">${L('Source','Fuente')}: ${esc(T(SRC00[f.src]).split(':')[0])}</span>`}</span></button>`}

function viewFolder(S){const c=S.c,byDoc={};for(const id of c.internal)(byDoc[INTERNAL00[id].doc]=byDoc[INTERNAL00[id].doc]||[]).push(id);
 const prod=`<dl class="prodL"><dt>${DX('Stable production (stems per week)','Producción estable (tallos por semana)')}</dt><dd>${fmtN(c.P,LG())}</dd><dt>${DX('Committed to current clients','Comprometido con clientes actuales')}</dt><dd>${pct(c.U)}</dd><dt>${DX('Greenhouse area','Área en invernadero')}</dt><dd>${Math.round(c.P/12500)} ha</dd></dl>`;
 return `<div class="dkPaper"><h3>${L('Company folder','Carpeta de la empresa')}<span class="auth">${esc(COMPANY0.name)}</span></h3>
  <p class="dkHint">${L('These are the company\'s own facts: <b>internal</b>. Tap each finding and put it in its box. The production figures are for the capacity calculator.','Estos son hechos propios de la empresa: <b>internos</b>. Toca cada hallazgo y ponlo en su cuadro. Las cifras de producción son para la calculadora de capacidad.')}</p>
  <div class="dkCards">${['prod','cert','team'].map(d=>`<article class="dkCard" data-doc="${d}"><h4><span>${DXp(DOCS00[d])}</span><span class="auth" style="font:500 10px 'IBM Plex Mono';color:#6b5e48">${esc(COMPANY0.name.split(' ').slice(0,2).join(' '))}</span></h4>${d==='prod'?prod:''}<ul class="fxList">${(byDoc[d]||[]).map(id=>`<li>${fxBtn(S,id)}</li>`).join('')||`<li class="dkHint">${L('Nothing to note here.','Nada que anotar aquí.')}</li>`}</ul></article>`).join('')}</div></div>`}

function viewClips(S){const c=S.c;
 return `<div class="dkPaper"><h3>${L('Clippings: the outside world','Recortes: el entorno')}<span class="auth">${L('real data, with source','datos reales, con fuente')}</span></h3>
  <p class="dkHint">${L('News and data about markets and the sector: <b>external</b>. Tap each one and put it in its box. Each one carries its source.','Noticias y datos de los mercados y del sector: <b>externos</b>. Toca cada uno y ponlo en su cuadro. Cada uno lleva su fuente.')}</p>
  <div class="dkCards">${c.external.map(id=>`<article class="dkClip" data-clip="${id}"><h4>${esc(T(SRC00[EXTERNAL00[id].src]).split(/[,:]/)[0])}</h4>${fxBtn(S,id)}</article>`).join('')}</div></div>`}

function viewBoard(S){const c=S.c,a=S.ans,all=FINDINGS(c),left=all.filter(id=>!a.dofa[id]);
 const cell=q=>`<div class="swC ${q}" data-q="${q}"><h4><span class="fxQ q-${q}">${esc(T(QINIT[q]))}</span>${esc(qn(q))}</h4>${all.filter(id=>a.dofa[id]===q).map(id=>`<button class="swChip" data-fx="${id}" ${S.demo?'tabindex="-1"':''}>${esc(T(fact(id).short))}</button>`).join('')}</div>`;
 return `<div class="dkPaper"><h3>${L('SWOT board','Tablero DOFA')}<span class="auth">${all.length-left.length}/${all.length}</span></h3>
  <div class="swot"><span class="ax0"></span><span class="hd">${L('Helps','Ayuda')}</span><span class="hd">${L('Hurts','Perjudica')}</span>
   <span class="ax">${L('Internal','Interno')}</span>${cell('F')}${cell('D')}<span class="ax">${L('External','Externo')}</span>${cell('O')}${cell('A')}</div>
  <p class="swLeft">${left.length?L(`Still to place: ${left.length}. They are in the company folder and the clippings.`,`Faltan por ubicar: ${left.length}. Están en la carpeta de la empresa y en los recortes.`):L('Every finding has its box. Tap one to move it.','Cada hallazgo tiene su cuadro. Toca uno para moverlo.')}</p></div>`}

/* ---------- the computer ---------- */
function mails(S){const lg=elOf(S),es=lg==='es';
 return [{id:'brief',from:es?'Juan · Gerente de exportaciones':'Juan · Export Manager',sub:es?`Encargo de la junta · ${GOALS00[S.c.goal].t[1]}`:`The board's brief · ${GOALS00[S.c.goal].t[0]}`,time:'07:48',body:briefMail(S.c,lg)},
  {id:'news',from:es?'Boletín ProColombia':'ProColombia Newsletter',sub:es?'Ruedas de negocios 2027':'Business rounds 2027',time:'06:30',body:es?'Agenda de ruedas de negocios y ferias para exportadores en 2027.\n\n(Boletín: nada que hacer para este encargo.)':'Calendar of business rounds and trade fairs for exporters in 2027.\n\n(Newsletter: nothing to do for this brief.)'}]}
function helpOn(S){if(S.tour)return true;if(S.ui.free)return false;const C=chainData00();return S.ui.help!=null?S.ui.help:C.emailHelp!==false}
function appMail(S){const u=S.ui,M=mails(S),es=elOf(S)==='es',HL=es?{to:'Para',sub:'Asunto',from:'De',re:'RE: Encargo de la junta'}:{to:'To',sub:'Subject',from:'From',re:'RE: The board\'s brief'};
 if(u.reply){const help=helpOn(S),head=`<div class="dkRead" style="padding:8px 12px"><div class="hd" style="border:0;margin:0;padding:0">${HL.to}: Juan · ${es?'Junta directiva':'Board of directors'}<br>${HL.sub}: ${HL.re} · ${esc(S.c.ref)}</div></div>`;
  const seg=S.tour||S.demo?'':`<div class="kSeg" role="group" aria-label="${L('Report help','Ayuda para el informe')}"><button class="${help?'on':''}" data-help="1">${L('With help','Con ayuda')}</button><button class="${help?'':'on'}" data-help="0">${L('On my own','Sin ayuda')}</button></div>`;
  if(help&&!S.demo){const kit=kit00(S.c,chainData().name,es?'es':'en'),pk=u.kit||(u.kit={});
   return `<div class="dkCompose">${head}${seg}<p class="kIntro">${L('Build your report: choose one option in each part. All of them are correct; read them and choose the one you would say.','Arma tu informe: escoge una opción en cada parte. Todas son correctas; léelas y escoge la que dirías tú.')}</p>
    ${KIT00.map(([k,lab,tip],i)=>`<div class="kRow" data-row="${k}"><div class="kL"><b>${i+1} · ${esc(T(lab))}</b><small>${esc(T(tip))}</small></div><div class="kOpts">${kit[k].map((o,j)=>`<button class="kOpt ${pk[k]===j?'on':''}" data-kit="${k}:${j}">${esc(o.split('\n')[0])}</button>`).join('')}</div></div>`).join('')}
    <div class="kPrev"><b>${L('Your report','Tu informe')}</b> ${sayBtn(S.ans.email||' ')}<textarea id="em" readonly lang="${es?'es':'en'}">${esc(S.ans.email)}</textarea><span id="wc">${wc00(S.ans.email)} ${L('words','palabras')}</span></div>
    <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button>${S.tour?'':`<button class="btn2" id="kFree">${L('Edit it by hand','Editarlo a mano')}</button>`}</div></div>`}
  return `<div class="dkCompose">${head}${seg}<textarea id="em" spellcheck="true" lang="${es?'es':'en'}" ${S.demo?'readonly':''} placeholder="${es?'Estimados miembros de la junta:':'Dear members of the board,'} ...">${esc(S.ans.email)}</textarea>
  <div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;color:#5b6676;flex-wrap:wrap"><span id="wc">${wc00(S.ans.email)} ${L('words','palabras')}${wc00(S.ans.email)<35?' · '+L('at least 35','mínimo 35'):''}</span><span>${L('Decision · market and a figure · a strength · a weakness and its action.','Decisión · mercado y un dato · una fortaleza · una debilidad y su acción.')}</span></div>
  <div style="margin-top:8px;display:flex;gap:8px"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button></div></div>`}
 if(!u.mail)return `<div class="dkInbox">${M.map(m=>`<button class="dkMail ${u.seen[m.id]?'':'unread'}" data-mail="${m.id}"><span class="u"></span><span><b>${esc(m.from)}</b><br>${esc(m.sub)}</span><span class="dt">${m.time}</span></button>`).join('')}</div>`;
 const m=M.find(x=>x.id===u.mail);
 return `<div class="dkRead"><div class="hd">${HL.from}: ${esc(m.from)}<br>${HL.sub}: ${esc(m.sub)} · ${m.time}</div>${m.body.split('\n\n').map((p,i)=>`<p data-p="${i}">${esc(p).replace(/\n/g,'<br>')}</p>`).join('')}<p>${sayBtn(m.body.replace(/\n+/g,' '))} <small>${L('Listen','Escuchar')}</small></p></div>
  ${m.id==='brief'?`<button class="btn" id="mReply" style="margin-top:8px">${L('Reply with the report','Responder con el informe')} ›</button>`:''}
  <div style="margin-top:8px"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button></div>`}

function appMkts(S){const c=S.c,a=S.ans,lg=LG(),dm=S.demo?'disabled':'';
 const M1=MARKETS00[c.q1.mk];
 const q1t=P2(`What is the preference margin of Colombian roses in ${M1.name[0]}${c.q1.season?' (January–May)':''}?`,`¿Cuál es el margen de preferencia de la rosa colombiana en ${M1.name[1]}${c.q1.season?' (enero–mayo)':''}?`);
 const q2t={pays:P2('In which of these markets do Colombian roses pay a duty today?','¿En cuál de estos mercados paga arancel hoy la rosa colombiana?'),noAdv:P2('In which of these markets does the 0% duty give Colombia no advantage over other countries?','¿En cuál de estos mercados el 0 % no le da a Colombia ninguna ventaja frente a otros países?'),most:P2('Which of these markets received the largest share of Colombian flowers in 2025?','¿Cuál de estos mercados recibió la mayor parte de las flores colombianas en 2025?')}[c.q2.kind];
 const pts=v=>lg==='es'?`${fmtPct(v,'es')} puntos`:`${fmtPct(v,'en')} points`;
 return `<div class="dkPortalH" style="background:#1d6b5c"><span><b>${DT('Markets','Mercados')}</b> · <small>${DT('fresh cut roses · 0603.11','rosas frescas cortadas · 0603.11')}</small></span><small>${L('Data checked','Datos revisados')} ${fd(c.cands.map(id=>chkOf(MARKETS00[id])).sort().pop())}</small></div>
  <div style="overflow-x:auto"><table class="mkT"><tr><th>${DT('Market','Mercado')}</th><th>${DT('General duty (MFN)','Arancel general (NMF)')}</th><th>${DT('Duty for Colombia today','Arancel para Colombia hoy')}</th><th>${DT('Share of Colombian flower exports, 2025','Participación en exportaciones colombianas de flores, 2025')}</th><th>${DT('Official language','Idioma oficial')}</th></tr>
  ${c.cands.map(id=>{const m=MARKETS00[id];return `<tr data-mk="${id}"><td><b>${m.flag} ${DXp(m.name)}</b><small>${DXp(m.basis)}</small><small>${DT('Checked','Revisado')} ${fd(chkOf(m))}</small></td><td class="n">${pct(m.mfn)}${m.mfnHi?`<small>${pct(m.mfnHi)} ${DT('Jun–Oct','jun.–oct.')}</small>`:''}</td><td class="n">${pct(dutyNow(m))}${m.extra?`<small>${DXp(dutyTxt(m))}</small>`:''}</td><td class="n">${m.share==null?`<small>${DT('in «others» (10% together)','dentro de «otros» (10 % juntos)')}</small>`:pct(m.share)}</td><td>${DXp(m.lang)}</td></tr>`}).join('')}</table></div>
  <p style="font-size:11.5px;color:#5b6676;margin:4px 0 8px">${L('Sources','Fuentes')}: ${c.cands.map(id=>esc(T(SRC00[MARKETS00[id].src]).split(':')[0])).join(' · ')} · ${esc(T(SRC00.share).split(':')[0])}</p>
  <div class="dkQ" role="radiogroup" aria-label="${esc(T(q1t))}"><p>1. ${esc(T(q1t))}</p>${c.q1.opts.map((v,j)=>`<label class="dkOpt"><input type="radio" name="q1" value="${j}" ${a.q1===j?'checked':''} ${dm}><span>${esc(pts(v))}</span></label>`).join('')}</div>
  <div class="dkQ" role="radiogroup" aria-label="${esc(T(q2t))}"><p>2. ${esc(T(q2t))}</p>${c.q2.opts.map((id,j)=>`<label class="dkOpt"><input type="radio" name="q2" value="${j}" ${a.q2===j?'checked':''} ${dm}><span>${MARKETS00[id].flag} ${esc(mName(id))}</span></label>`).join('')}</div>`}

function appCap(S){const a=S.ans,dm=S.demo?'readonly':'',dd=S.demo?'disabled':'';
 return `<div class="dkPortalH" style="background:#2f6b8f"><span><b>${DT('Capacity calculator','Calculadora de capacidad')}</b></span><small>${esc(COMPANY0.name)}</small></div>
  <div class="capBox"><div class="capF">${L('free capacity = stable weekly production × (100% − % committed)','capacidad libre = producción semanal estable × (100 % − % comprometido)')}</div>
  <p class="dkHint" style="margin:0;color:#5b6676">${L('The figures are in the production sheet (company folder) and the program is in Juan\'s brief.','Las cifras están en la ficha de producción (carpeta de la empresa) y el programa en el encargo de Juan.')}</p>
  <div class="dkForm"><div><label for="capI">${DT('Free capacity (stems per week)','Capacidad libre (tallos por semana)')}</label><br><input type="text" id="capI" inputmode="numeric" autocomplete="off" placeholder="0" value="${esc(a.cap)}" ${dm}></div>
  <div><label>${DT('Does it reach the importers\' weekly program?','¿Alcanza el programa semanal de los importadores?')}</label><div class="dkDec" role="radiogroup">
   <label><input type="radio" name="capOk" value="yes" ${a.capOk==='yes'?'checked':''} ${dd}> ${DT('Yes, it reaches','Sí, alcanza')}</label><label><input type="radio" name="capOk" value="no" ${a.capOk==='no'?'checked':''} ${dd}> ${DT('No, it does not','No alcanza')}</label></div></div></div>
  <p style="font-size:11.5px;color:#5b6676;margin:0">${L('Rule','Regla')}: ${esc(T(SRC00.potential))}</p></div>`}

function appStrat(S){const c=S.c,a=S.ans;
 const txt=s=>{const A2=fact(s.a).short,B2=fact(s.b).short;return {FO:P2(`Rely on ${A2[0]} to enter with ${B2[0]}.`,`Apoyarse en ${A2[1]} para entrar aprovechando ${B2[1]}.`),FA:P2(`Rely on ${A2[0]} to protect the company from ${B2[0]}.`,`Apoyarse en ${A2[1]} para protegerse de ${B2[1]}.`),
  DO:P2(`Fix «${A2[0]}» to take advantage of ${B2[0]}.`,`Corregir «${A2[1]}» para aprovechar ${B2[1]}.`),DA:P2(`Reduce «${A2[0]}» so that ${B2[0]} hurts less.`,`Reducir «${A2[1]}» para que ${B2[1]} golpee menos.`)}[s.k]};
 return `<div class="dkPortalH" style="background:#6b3d8a"><span><b>${DT('Strategies','Estrategias')}</b> · <small>${DT('cross SWOT','DOFA cruzada')}</small></span><small>${L('4 strategies','4 estrategias')}</small></div>
  <p class="kIntro">${L('Each strategy combines two findings. Which two boxes does it cross?','Cada estrategia combina dos hallazgos. ¿Qué dos cuadros cruza?')}</p>
  ${c.strats.map((s,i)=>`<div class="stC" data-st="${i}"><p>${i+1}. ${DXp(txt(s))}</p><div class="segQ" role="group">${CROSS.map(([k,n])=>`<button class="${a.strat[i]===k?'on':''}" data-sq="${i}:${k}" ${S.demo?'disabled':''}>${esc(T(n))}</button>`).join('')}</div></div>`).join('')}
  <p style="font-size:11.5px;color:#5b6676">${esc(T(SRC00.cross))}</p>`}
export const stratText=(s,i)=>{const A2=fact(s.a).short,B2=fact(s.b).short;return {FO:P2(`Rely on ${A2[0]} to enter with ${B2[0]}.`,`Apoyarse en ${A2[1]} para entrar aprovechando ${B2[1]}.`),FA:P2(`Rely on ${A2[0]} to protect the company from ${B2[0]}.`,`Apoyarse en ${A2[1]} para protegerse de ${B2[1]}.`),DO:P2(`Fix «${A2[0]}» to take advantage of ${B2[0]}.`,`Corregir «${A2[1]}» para aprovechar ${B2[1]}.`),DA:P2(`Reduce «${A2[0]}» so that ${B2[0]} hurts less.`,`Reducir «${A2[1]}» para que ${B2[1]} golpee menos.`)}[s.k]};

function appDiag(S){const c=S.c,a=S.ans,dd=S.demo?'disabled':'';
 return `<div class="dkPortalH" style="background:#8a2b23"><span><b>${DT('Diagnosis','Diagnóstico')}</b> · <small>${esc(c.ref)}</small></span><small>${esc(DT(...GOALS00[c.goal].t))}</small></div>
  <div class="dkForm"><div><label>${DT('Is the company ready to export?','¿Está lista la empresa para exportar?')}</label><div class="dkDec" role="radiogroup">
   ${[['yes',P2('Yes, ready now','Sí, lista ya')],['plan',P2('Yes, with an improvement plan first','Sí, con un plan de mejora primero')],['notyet',P2('Not yet','Todavía no')]].map(([k,t])=>`<label><input type="radio" name="ready" value="${k}" ${a.ready===k?'checked':''} ${dd}> ${esc(T(t))}</label>`).join('')}</div></div>
  <div><label>${DT('Recommended market','Mercado recomendado')}</label><div class="dkDec" role="radiogroup">
   ${c.cands.map(id=>`<label><input type="radio" name="market" value="${id}" ${a.market===id?'checked':''} ${dd}> ${MARKETS00[id].flag} ${esc(mName(id))}</label>`).join('')}</div>
   <p style="font-size:12.5px;color:#5b6676;margin:4px 0 0">${L('Tip: the board\'s criteria are in Juan\'s brief; the data, in Markets.','Pista: los criterios de la junta están en el encargo de Juan; los datos, en Mercados.')}</p></div></div>`}

/* ---------- the whole workstation ---------- */
export function vDesk00(){const S=st(),c=S.c,u=S.ui,dm=!!S.demo,unread=mails(S).filter(m=>!u.seen[m.id]&&m.id!=='news').length,all=FINDINGS(c),placed=all.filter(id=>S.ans.dofa[id]).length;
 const objs=[['folder',L('Company folder','Carpeta de la empresa'),ICO.folder],['clips',L('Clippings','Recortes'),ICO.clips],['board',L('SWOT board','Tablero DOFA'),ICO.board],['phone',L('Phone','Teléfono'),ICO.phone]];
 const apps=[['mail',L('Mail','Correo'),'#1f6fd1',unread],['mkts',L('Markets','Mercados'),'#1d6b5c'],['cap',L('Capacity','Capacidad'),'#2f6b8f'],['strat',L('Strategies','Estrategias'),'#6b3d8a'],['diag',L('Diagnosis','Diagnóstico'),'#8a2b23']];
 const tip=juanTip(S)||['',''];
 const chip=S.tour?L('Induction · day 1','Inducción · día 1'):S.mode==='chain'?L('Full chain · stage 0 of 9','Cadena completa · etapa 0 de 9'):dm?L('Solution · step','Solución · paso')+` ${S.demo.i+1}/${S.demo.n}`:L('Practice · case','Práctica · caso')+` ${chainData00().idx+1}`;
 const arrive=!dm&&!u.arrived;
 app.innerHTML=CSS+DCSS+D0CSS+`<main class="cz dkRoom ${dm||S.tour?'demo':''}">
 <div class="dkScene ${store.sceneBig?'big':''}"><div class="dkView"><canvas class="farmlive" aria-hidden="true"></canvas></div>${sceneBtn()}
  <div class="dkPlaque czTop"><button class="dkIco" id="czBk" aria-label="${dm?L('Exit the solution','Salir de la solución'):L('Exit (the case is lost)','Salir (se pierde el caso)')}" title="${dm?L('Exit the solution','Salir de la solución'):L('Exit','Salir')}">‹</button>
   <span class="role"><b>${L('Market Intelligence Analyst','Analista de inteligencia de mercados')}</b><small>${esc(COMPANY0.name)} · <span class="chip">${chip}</span></small></span><span class="sp"></span>
   <span class="dkClock" title="${L('Office time','Hora en la oficina')}">${clock(u.min)}</span><span class="dkShip">${L('SWOT','DOFA')}<b style="color:#bfe3c9">${placed}/${all.length}</b></span>
   <button class="dkIco" id="czGuide" title="${L('Rules','Reglas')}" aria-label="${L('Rules','Reglas')}">${svgIcon('guide')}</button><button class="dkIco" id="czHelp" title="${L('How to play','Cómo se juega')}" aria-label="${L('How to play','Cómo se juega')}">?</button></div>
  ${juanSay(tip,dm,dm||S.tour)}
 </div>
 <div class="dkSwitch" role="tablist"><button class="${u.pane==='desk'?'btn':'btn2'}" data-pane="desk">🗂 ${L('Desk','Escritorio')}</button><button class="${u.pane==='pc'?'btn':'btn2'}" data-pane="pc">🖥 ${L('Computer','Computador')}${unread?` (${unread})`:''}</button></div>
 <div class="dkWs" data-pane="${u.pane}">
  <section class="dkDesk" aria-label="${L('Desk','Escritorio')}"><div class="dkObjs">${objs.map(([k,n,ic])=>`<button class="dkObj ${u.doc===k?'on':''}" data-obj="${k}">${ic}<span>${n}</span></button>`).join('')}</div>
   ${u.doc==='folder'?viewFolder(S):u.doc==='clips'?viewClips(S):u.doc==='board'?viewBoard(S):`<div class="dkPaper" style="max-width:540px"><h3>${L('Your desk','Tu escritorio')}</h3><p class="dkHint" style="font-size:14px">${L('The company folder (internal facts), the clippings (the outside world), the SWOT board and the phone. Pick something up to start, or open the mail on the computer.','La carpeta de la empresa (hechos internos), los recortes (el entorno), el tablero DOFA y el teléfono. Toma algo para empezar, o abre el correo en el computador.')}</p></div>`}</section>
  <section class="dkPc" aria-label="${L('Computer','Computador')}"><div class="dkMon"><div class="dkScreen"><div class="dkBar" role="tablist">${apps.map(([k,n,col,b])=>`<button class="dkApp ${u.app===k?'on':''}" style="--ac:${col}" data-app="${k}" role="tab" aria-selected="${u.app===k}"><i></i>${esc(n)}${b?`<span class="bd">${b}</span>`:''}</button>`).join('')}</div>
   <div class="dkWin">${({mail:appMail,mkts:appMkts,cap:appCap,strat:appStrat,diag:appDiag})[u.app](S)}</div></div></div></section>
 </div>
 <div class="dkTray" ${dm?'hidden':''} ${S.tour?'data-tour':''}>
  <div style="flex:1;min-width:240px"><div class="dkSteps">${steps00(S).map(([k,n,y])=>`<span class="${y?'y':''}">${T(n)}</span>`).join('')}</div><div class="dkNow" style="margin-top:4px">${nowLine(S)}</div></div>
  <button class="dkSeal" id="seal" ${sealReady00(S)&&!dm?'':'disabled'}>${L('STAMP · DELIVER DIAGNOSIS','SELLAR · ENTREGAR DIAGNÓSTICO')}</button></div>
 </main>${arrive?`<div class="dkArrive" id="dkArr" role="dialog" aria-label="${L('Stage 0','Etapa 0')}"><div class="dkArrIn"><canvas class="farmlive" aria-hidden="true"></canvas>
  <div class="dkArrCap"><span class="k">${L('STAGE 0','ETAPA 0')}</span><h1>${L('Export diagnosis','Diagnóstico exportador')}</h1><p>${esc(COMPANY0.name)} · ${esc(COMPANY0.farm)}, ${esc(COMPANY0.town)}</p><p class="t">${fd(c.base)} · 08:00</p><small>${L('Tap to start','Toca para empezar')}</small></div></div></div>`:''}`;
 if(arrive)arrival(S);
 setTimeout(mountFarmLive,0);wire(S)}

function arrival(S){const el=document.getElementById('dkArr');if(!el)return;let done=false;
 const go=()=>{if(done)return;done=true;S.ui.arrived=true;el.classList.add('out');setTimeout(()=>{el.remove();ringPhone00()},store.RM?50:380)};
 narrate(['Stage 0. Export diagnosis.','Etapa 0. Diagnóstico exportador.']);el.onclick=go;el.tabIndex=-1;el.focus({preventScroll:true});el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '||e.key==='Escape'){e.preventDefault();e.stopPropagation();go()}};
 setTimeout(go,store.RM?700:2600)}

/* ---------- events ---------- */
function wire(S){const c=S.c,u=S.ui,on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('czBk',()=>{if(S.tour){quitTour(S);return}if(S.demo){exitDemo(S);return}A.select();modal(`<h2>${L('Leave this case?','¿Salir de este caso?')}</h2><p>${L('The case is not saved. You can start a new one any time.','El caso no se guarda. Puedes empezar otro cuando quieras.')}</p>`,L('Leave','Salir'),()=>{endTour(S);S.screen='hub';render()},L('Stay','Quedarme'))});
 document.querySelectorAll('[data-pane]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{u.pane=b.dataset.pane;A.select();render()}});
 document.querySelectorAll('[data-obj]').forEach(b=>b.onclick=()=>{const k=b.dataset.obj;if(k==='phone'){callJuan(S);return}u.doc=u.doc===k?null:k;if(u.doc)u.seen[k]=true;spend(S,1);A.paper();render()});
 document.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>{u.app=b.dataset.app;if(u.app==='mail'){u.mail=null;u.reply=false}u.seen['app:'+u.app]=true;A.tick();render()});
 document.querySelectorAll('[data-mail]').forEach(b=>b.onclick=()=>{u.mail=b.dataset.mail;if(!u.seen[u.mail])spend(S,2);u.seen[u.mail]=true;A.paper();render()});
 on('mBack',()=>{u.mail=null;u.reply=false;render()});on('mReply',()=>{u.reply=true;render();const t=document.getElementById('em');if(t&&!t.readOnly)t.focus()});
 document.querySelectorAll('[data-fx]').forEach(b=>b.onclick=e=>{if(S.demo)return;e.stopPropagation();openPop(S,b)});
 document.querySelectorAll('input[name=q1],input[name=q2]').forEach(r=>r.onchange=()=>{S.ans[r.name]=+r.value;spend(S,1);A.tick();refresh(S)});
 const ci=document.getElementById('capI');if(ci&&!S.demo)ci.oninput=()=>{S.ans.cap=ci.value;refresh(S)};
 document.querySelectorAll('input[name=capOk]').forEach(r=>r.onchange=()=>{S.ans.capOk=r.value;spend(S,2);A.tick();refresh(S)});
 document.querySelectorAll('[data-sq]').forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.sq.split(':');S.ans.strat[+i]=k;spend(S,1);A.tick();b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));refresh(S)});
 document.querySelectorAll('input[name=ready]').forEach(r=>r.onchange=()=>{S.ans.ready=r.value;A.tick();refresh(S)});
 document.querySelectorAll('input[name=market]').forEach(r=>r.onchange=()=>{S.ans.market=r.value;A.tick();refresh(S)});
 const em=document.getElementById('em');if(em&&!S.demo&&!em.readOnly){em.oninput=()=>{S.ans.email=em.value;const n=wc00(em.value);document.getElementById('wc').textContent=`${n} ${L('words','palabras')}${n<35?' · '+L('at least 35','mínimo 35'):''}`;refresh(S)}}
 document.querySelectorAll('[data-kit]').forEach(b=>b.onclick=()=>{const [k,j]=b.dataset.kit.split(':');u.kit=u.kit||{};u.kit[k]=+j;
  S.ans.email=kitText00(kit00(c,chainData().name,elOf(S)),u.kit);S.ans.emailHelp=true;A.tick();
  b.parentElement.querySelectorAll('.kOpt').forEach(x=>x.classList.toggle('on',x===b));const t=document.getElementById('em');if(t)t.value=S.ans.email;const w=document.getElementById('wc');if(w)w.textContent=`${wc00(S.ans.email)} ${L('words','palabras')}`;
  const pv=document.querySelector('.kPrev .say');if(pv)pv.dataset.say=S.ans.email;spend(S,1);refresh(S);
  const nx=b.closest('.kRow').nextElementSibling;if(nx&&nx.classList.contains('kRow')&&!nx.querySelector('.kOpt.on'))nx.scrollIntoView({block:'nearest',behavior:store.RM?'auto':'smooth'})});
 document.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>{const v=b.dataset.help==='1';u.help=v;u.free=false;const C=chainData00();C.emailHelp=v;saveG();A.select();render()});
 on('kFree',()=>{u.free=true;u.help=false;A.select();render();const t=document.getElementById('em');if(t)t.focus()});
 on('seal',()=>seal00());on('czGuide',()=>rulesModal00());on('czHelp',()=>helpModal());
 if(S.demo){spotlight(S);demoAuto(S)}else if(S.tour)tourShow(S);else clearSpot()}
export function refresh00(S){if(S.tour)tourCheck(S);const b=document.getElementById('seal');if(b)b.disabled=!sealReady00(S)||!!S.demo;const s2=document.querySelector('.dkSteps');if(s2)s2.innerHTML=steps00(S).map(([k,n,y])=>`<span class="${y?'y':''}">${T(n)}</span>`).join('');const n=document.querySelector('.dkNow');if(n)n.innerHTML=nowLine(S)}
const refresh=refresh00;

/* the box picker: the four quadrants, with what each one means */
function openPop(S,btn){document.querySelectorAll('.dkPop').forEach(x=>x.remove());const id=btn.dataset.fx,cur=S.ans.dofa[id];
 const r=btn.getBoundingClientRect(),p=document.createElement('div');p.className='dkPop';p.setAttribute('role','menu');
 const hint={F:P2('internal · helps','interno · ayuda'),D:P2('internal · hurts','interno · perjudica'),O:P2('external · helps','externo · ayuda'),A:P2('external · hurts','externo · perjudica')};
 p.innerHTML=`<b>${L('Which box?','¿En qué cuadro va?')}</b>${QUADS.map(q=>`<button role="menuitem" data-q="${q}" class="${cur===q?'btn':'btn2'}"><span class="fxQ q-${q}" style="display:inline-grid;margin-right:6px">${esc(T(QINIT[q]))}</span>${esc(qn(q))} <small style="opacity:.75">· ${esc(T(hint[q]))}</small></button>`).join('')}${cur?`<button role="menuitem" data-q="" class="btn2">${L('Take it out','Quitarlo')}</button>`:''}<button role="menuitem" data-q="x" class="btn2">${L('Cancel','Cancelar')}</button>`;
 document.body.appendChild(p);const w=p.offsetWidth,h=p.offsetHeight;p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+'px';p.style.top=(r.bottom+h+8<innerHeight?r.bottom+6:Math.max(8,r.top-h-6))+'px';
 const close=()=>{p.remove();document.removeEventListener('pointerdown',out,true);document.removeEventListener('keydown',esc2,true)};
 const out=e=>{if(!p.contains(e.target))close()},esc2=e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();close();btn.focus()}};
 document.addEventListener('pointerdown',out,true);document.addEventListener('keydown',esc2,true);
 p.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const v=b.dataset.q;close();if(v==='x')return;if(v)S.ans.dofa[id]=v;else delete S.ans.dofa[id];spend(S,1);A.paper();render();
  const nb=document.querySelector(`[data-fx="${id}"]`);if(nb)nb.focus()});
 const f=p.querySelector('button');if(f)f.focus()}

function callJuan(S){A.phone();spend(S,3);const n=steps00(S).find(x=>!x[2]);if(n)S.ui.hints++;const t=n?CALL00[n[0]]:CALL00.done;
 modal(`<div class="dkCall"><span class="czAv" aria-hidden="true">${sp('boss',4)}</span><div><h2 style="margin:0 0 6px">${L('Call with Juan','Llamada con Juan')}</h2><p style="margin:0">«${esc(T(t))}» ${sayBtn(T(t))}${sayEn(t[0])}</p></div></div>`,L('Hang up','Colgar'))}
export function ringPhone00(){const S=st();if(!S.c||S.demo||S.tour||S.screen!=='desk'||S.stg!==0)return;try{A.phone()}catch(e){}const g=S.c.guided&&S.mode==='practice';
 const t=g?P2('Good morning! I\'m Juan, the export manager. The board wants to export directly, and before we promise anything to anyone, I need to know two things: are we ready, and where do we go. The brief is in your mail. Anything you need, pick up the phone.','¡Buenos días! Soy Juan, el gerente de exportaciones. La junta quiere exportar directamente y, antes de prometerle algo a alguien, necesito saber dos cosas: si estamos listos y a dónde vamos. El encargo está en tu correo. Si necesitas algo, levanta el teléfono.')
  :P2('A new brief from the board is in your mail. Check the company and the markets before you recommend anything.','Hay un encargo nuevo de la junta en tu correo. Revisa la empresa y los mercados antes de recomendar algo.');
 modal(`<div class="dkCall"><span class="czAv" aria-hidden="true">${sp('boss',4)}</span><div><h2 style="margin:0 0 6px">📞 ${L('Juan is calling','Llama Juan')}</h2><p style="margin:0">«${esc(T(t))}» ${sayBtn(T(t))}${sayEn(t[0])}</p></div></div>`,L('Get to work','A trabajar'))}

function helpModal(){A.select();modal(`<h2>${L('How this job works','Cómo funciona este trabajo')}</h2><ol style="text-align:left;line-height:1.5">
 <li>${L('<b>Mail</b>: read the board\'s brief (goal, criteria, importers\' weekly program).','<b>Correo</b>: lee el encargo de la junta (objetivo, criterios, programa semanal de los importadores).')}</li>
 <li>${L('<b>Folder and clippings</b> (desk): tap each finding and put it in S, W, O or T. Internal → S or W; external → O or T.','<b>Carpeta y recortes</b> (escritorio): toca cada hallazgo y ponlo en F, D, O o A. Interno → F o D; externo → O o A.')}</li>
 <li>${L('<b>Capacity</b>: production × free % ; compare with the program.','<b>Capacidad</b>: producción × % libre; compárala con el programa.')}</li>
 <li>${L('<b>Markets</b>: answer with the real data table. <b>Strategies</b>: SO, ST, WO or WT.','<b>Mercados</b>: responde con la tabla de datos reales. <b>Estrategias</b>: FO, FA, DO o DA.')}</li>
 <li>${L('<b>Diagnosis</b>: ready or not, and the market that meets every criterion. Then the <b>report</b> and the <b>stamp</b>.','<b>Diagnóstico</b>: lista o no, y el mercado que cumple todos los criterios. Luego el <b>informe</b> y el <b>sello</b>.')}</li></ol>
 <p style="text-align:left;font-size:14px">${L('Stuck? Pick up the <b>phone</b>: Juan gives you a hint.','¿Atascado? Levanta el <b>teléfono</b>: Juan te da una pista.')}</p>`,L('Got it','Entendido'))}
export function rulesModal00(){A.select();const R=['dofa','cap','mkt','strat','ready','market','report'];
 modal(`<h2>${L('Rules of this stage','Reglas de esta etapa')}</h2><div style="text-align:left;max-height:60vh;overflow:auto">${R.map(k=>`<p style="margin:.5em 0"><b>${esc(T(RULE00)[k])}.</b> ${esc(T(WHY00[k]))}<br><small style="color:var(--soft)">${L('Source','Fuente')}: ${esc(T(SRC00[RULE_SRC00[k]]))}</small></p>`).join('')}<p style="font-size:13px;color:var(--soft)">${L('The company and its internal figures are fictional. Market data and rules are real (checked 24 December 2026).','La empresa y sus cifras internas son ficticias. Los datos de mercado y las reglas son reales (revisados el 24 de diciembre de 2026).')}</p></div>`,L('Close','Cerrar'),null,null,{wide:true})}

/* ---------- the solution, step by step (for class) ---------- */
const PHASES=[['brief',P2('Brief','Encargo')],['dofa',P2('SWOT','DOFA')],['cap',P2('Capacity','Capacidad')],['mkt',P2('Markets','Mercados')],['strat',P2('Strategies','Estrategias')],['dec',P2('Decision','Decisión')],['report',P2('Report','Informe')]];
const K=(en,es)=>P2(en,es);
export function demoSteps00(c){const X=expected00(c),G=GOALS00[c.goal],V=MARKETS00[X.market],pa=perfect00(c,EL()),s=[];
 const n=v=>[fmtN(v,'en'),fmtN(v,'es')];
 s.push({ph:'brief',ti:P2('Read the brief','Leer el encargo'),ui:{app:'mail',mail:'brief',doc:null},seen:'brief',tg:'.dkRead',src:'board',keys:[K(G.t[0],G.t[1]),K(`${G.crit.length} criteria`,`${G.crit.length} criterios`),K(`Program: ${n(c.M)[0]} stems/week`,`Programa: ${n(c.M)[1]} tallos/semana`)],
  t:P2('The brief gives the goal, the criteria and the volume importers ask for. Everything else is checked against it.','El encargo da el objetivo, los criterios y el volumen que piden los importadores. Todo lo demás se revisa contra él.')});
 const inn=c.internal,out=c.external;
 s.push({ph:'dofa',ti:P2('Internal findings: S or W','Hallazgos internos: F o D'),ui:{doc:'folder'},fill:a=>{for(const id of inn)a.dofa[id]=quadOf(id)},tg:'.dkCards',src:'dofa',
  keys:inn.slice(0,3).map(id=>K(`${quadOf(id)==='F'?'S':'W'} · ${INTERNAL00[id].short[0]}`,`${quadOf(id)} · ${INTERNAL00[id].short[1]}`)),t:P2('Production, team, costs and clients are inside the company: they are strengths or weaknesses.','Producción, equipo, costos y clientes están dentro de la empresa: son fortalezas o debilidades.')});
 s.push({ph:'dofa',ti:P2('External findings: O or T','Hallazgos externos: O o A'),ui:{doc:'clips'},fill:a=>{for(const id of out)a.dofa[id]=quadOf(id)},tg:'.dkCards',src:'dofa',
  keys:out.slice(0,3).map(id=>K(`${quadOf(id)==='O'?'O':'T'} · ${EXTERNAL00[id].short[0]}`,`${quadOf(id)} · ${EXTERNAL00[id].short[1]}`)),t:P2('Tariffs, agreements, competitors and the dollar are outside the company: opportunities or threats, even when the news is good.','Aranceles, acuerdos, competidores y el dólar están fuera de la empresa: oportunidades o amenazas, aunque la noticia sea buena.')});
 s.push({ph:'dofa',ti:P2('The SWOT board','El tablero DOFA'),ui:{doc:'board'},tg:'.swot',src:'dofa',keys:[K('Internal: S · W','Interno: F · D'),K('External: O · T','Externo: O · A')],t:P2('Every finding has its box. This board is the base of the decision.','Cada hallazgo tiene su cuadro. Este tablero es la base de la decisión.')});
 s.push({ph:'cap',ti:P2('Free capacity','Capacidad libre'),ui:{app:'cap',doc:'folder'},fill:a=>{a.cap=String(X.free);a.capOk=X.enough?'yes':'no'},tg:'.capBox',src:'potential',
  keys:[K(`${n(c.P)[0]} × ${100-c.U}% = ${n(X.free)[0]}`,`${n(c.P)[1]} × ${100-c.U} % = ${n(X.free)[1]}`),K(`Program ${n(c.M)[0]}`,`Programa ${n(c.M)[1]}`),X.enough?K('It reaches','Alcanza'):K('It does not reach','No alcanza')],
  t:X.enough?P2('There is enough stable volume for the importers\' weekly program.','Hay volumen estable suficiente para el programa semanal de los importadores.'):P2('There is not enough stable volume: promising it would mean failing the client every week.','No hay volumen estable suficiente: prometerlo sería incumplirle al cliente cada semana.')});
 const M1=MARKETS00[c.q1.mk];
 s.push({ph:'mkt',ti:P2('Read the market table','Leer la tabla de mercados'),ui:{app:'mkts'},fill:a=>{a.q1=c.q1.a;a.q2=c.q2.ai},tg:'.mkT',src:M1.src,
  keys:[K(`${M1.name[0]}: ${fmtPct(M1.mfn,'en')}% − ${fmtPct(M1.pref,'en')}% = ${fmtPct(M1.mfn-M1.pref,'en')} points`,`${M1.name[1]}: ${fmtPct(M1.mfn,'es')} % − ${fmtPct(M1.pref,'es')} % = ${fmtPct(M1.mfn-M1.pref,'es')} puntos`),K(`Answer 2: ${MARKETS00[c.q2.a].name[0]}`,`Respuesta 2: ${MARKETS00[c.q2.a].name[1]}`)],
  t:P2('The margin is the general duty minus the duty for Colombia. A signed agreement that is not in force does not count yet.','El margen es el arancel general menos el de Colombia. Un acuerdo firmado que no está vigente todavía no cuenta.')});
 s.push({ph:'strat',ti:P2('Cross the SWOT','Cruzar la DOFA'),ui:{app:'strat'},fill:a=>{c.strats.forEach((x,i)=>a.strat[i]=x.k)},tg:'.stC',src:'cross',keys:c.strats.map(x=>K(x.k.replace('F','S').replace('D','W').replace('A','T'),x.k)),
  t:P2('Look at the boxes of the two findings: that is the name of the strategy.','Mira los cuadros de los dos hallazgos: ese es el nombre de la estrategia.')});
 s.push({ph:'dec',ti:P2('Decide','Decidir'),ui:{app:'diag'},fill:a=>{a.ready=X.ready;a.market=X.market},tg:'.dkForm',src:X.ready==='notyet'?'potential':'board',
  keys:[K({yes:'Ready',plan:'Ready with a plan',notyet:'Not yet'}[X.ready],{yes:'Lista',plan:'Lista con plan',notyet:'Todavía no'}[X.ready]),K(`${V.name[0]}`,`${V.name[1]}`),...(X.blocks.length?[K(`Blocks: ${INTERNAL00[X.blocks[0]].short[0]}`,`Bloquea: ${INTERNAL00[X.blocks[0]].short[1]}`)]:[])],
  t:P2(`Only ${V.name[0]} meets every criterion of the board. ${X.ready==='notyet'?'But first, the volume.':X.ready==='plan'?'First fix the weakness that blocks the sale.':'The company can go.'}`,`Solo ${V.name[1]} cumple todos los criterios de la junta. ${X.ready==='notyet'?'Pero primero, el volumen.':X.ready==='plan'?'Primero hay que corregir la debilidad que bloquea la venta.':'La empresa puede salir.'}`)});
 s.push({ph:'report',ti:EL()==='es'?P2('Write the report','Escribir el informe'):P2('Write the report in English','Escribir el informe en inglés'),ui:{app:'mail',mail:'brief',reply:true},fill:a=>{a.email=pa.email},tg:'#em',src:'job',
  keys:[K('Decision','Decisión'),K('Market + figure','Mercado + dato'),K('Strength','Fortaleza'),K('Weakness + action','Debilidad + acción')],t:P2('A board report is short: the decision, the market with one figure, the key strength and the weakness with its action.','Un informe para la junta es corto: la decisión, el mercado con un dato, la fortaleza clave y la debilidad con su acción.')});
 return s}
export const demoLine00=x=>[`${x.ti[0]}. ${x.t[0]}`,`${x.ti[1]}. ${x.t[1]}`];
export function startDemo00(S,from){S.demo={i:0,n:demoSteps00(S.c).length,auto:false};S.demoFrom=from||'hub';applyDemo(S)}
function applyDemo(S){const s=demoSteps00(S.c),a=emptyAns00(EL()),u=newUi00();for(let j=0;j<=S.demo.i;j++){if(s[j].fill)s[j].fill(a);Object.assign(u,s[j].ui);if(s[j].seen)u.seen[s[j].seen]=true}
 const cur=s[S.demo.i];u.seen.brief=true;u.arrived=true;u.pane=cur.ui.app&&!cur.ui.doc?'pc':cur.ui.doc?'desk':'pc';if(cur.ui.app&&cur.ui.doc&&innerWidth<900)u.pane='pc';
 S.ans=a;S.ui=u;S.demoStep=cur;S.demoText=T(cur.ti)}
function narration(S){const x=S.demoStep,i=S.demo.i,n=S.demo.n,ph=PHASES.findIndex(p=>p[0]===x.ph);
 return `<div class="dkNarr" role="region" aria-label="${L('Solution, step by step','Solución paso a paso')}">
 <div class="nTop"><ol class="nPh">${PHASES.map(([k,t],j)=>`<li class="${j<ph?'done':j===ph?'on':''}">${esc(T(t))}</li>`).join('')}</ol><span class="nCount">${L('Step','Paso')} ${i+1}/${n}</span><button class="nMin" id="nMin" aria-label="${L('Show more or less','Mostrar más o menos')}">▾</button></div>
 <div class="nBody"><span class="nAv" aria-hidden="true">${sp('boss',4)}</span><div class="nTx"><h3>${nspOne(T(x.ti),T(x.ti)+'.')}</h3><div class="nKeys">${x.keys.map(k=>`<span>${esc(T(k))}</span>`).join('')}${sayEn(x.keys.map(k=>k[0]).join('. '))}</div>
  <p>${nsp(T(x.t))} ${sayBtn(T(x.t))}${sayEn(x.t[0])}</p>${x.src&&SRC00[x.src]?`<small class="nSrc">${L('Source','Fuente')}: ${esc(T(SRC00[x.src]))}</small>`:''}</div></div>
 <div class="nBtns"><button class="btn2" id="dQuit" title="Esc">✕<span class="lg"> ${L('Exit','Salir')}</span></button><button class="btn2" id="dPrev" ${i?'':'disabled'} aria-label="${L('Back','Atrás')}">‹<span class="lg"> ${L('Back','Atrás')}</span></button><button class="btn2" id="dAuto" aria-pressed="${S.demo.auto}">${S.demo.auto?'❚❚':'▶'}<span class="lg"> ${S.demo.auto?L('Pause','Pausa'):L('Auto','Automático')}</span></button><span class="z-sp" style="flex:1"></span><span class="nHint">← →</span>${narrBtn()}<button class="btn" id="dNext">${i<n-1?L('Next','Siguiente'):L('Finish','Terminar')} ›</button></div></div>`}
function wireNarr(S){const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};wireNarrBtn();
 if(S.demo&&S.demo.spoken!==S.demo.i){S.demo.spoken=S.demo.i;narrate(demoLine00(S.demoStep))}
 on('nMin',()=>{const n=document.querySelector('.dkNarr');if(n)n.classList.toggle('min')});
 on('dQuit',()=>{const b=document.getElementById('czBk');if(b)b.click()});on('dNext',()=>{S.demo.auto=false;demoGo(S,1)});on('dPrev',()=>{S.demo.auto=false;demoGo(S,-1)});on('dAuto',()=>{S.demo.auto=!S.demo.auto;render()})}
function spotlight(S){spotOn(S,S.demoStep&&S.demoStep.tg,narration(S),wireNarr)}
function demoGo(S,d){clearTimeout(S.demo.tm);dismissVoice();if(d>0&&S.demo.i>=S.demo.n-1){finishDemo(S);return}S.demo.i=Math.max(0,Math.min(S.demo.n-1,S.demo.i+d));applyDemo(S);A.paper();render()}
function demoAuto(S){clearTimeout(S.demo.tm);if(!S.demo.auto)return;S.demo.tm=setTimeout(()=>{if(!S.demo||!S.demo.auto)return;if(S.demo.i>=S.demo.n-1){S.demo.auto=false;render();return}demoGo(S,1)},store.RM?4000:8000)}
function exitDemo(S){clearTimeout(S.demo&&S.demo.tm);dismissVoice();S.demo=null;clearSpot();if(S.keep){S.g=S.keep.g;S.ans=S.keep.ans;S.ui=S.keep.ui;S.keep=null;S.screen='result'}else S.screen=S.demoFrom||'hub';render()}
function finishDemo(S){A.good();exitDemo(S)}
if(typeof document!=='undefined'&&!window.__dk00Keys){window.__dk00Keys=1;document.addEventListener('keydown',e=>{const S=store.ch;if(!S||S.stg!==0||!S.demo||S.screen!=='desk'||document.querySelector('#layer .modal'))return;
 if(/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowRight'){e.preventDefault();S.demo.auto=false;demoGo(S,1)}else if(e.key==='ArrowLeft'){e.preventDefault();S.demo.auto=false;demoGo(S,-1)}},true)}
export {demoCase00,tourCase00};
