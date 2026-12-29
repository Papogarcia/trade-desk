/* Cadena exportadora · Etapa 0 — el puesto de trabajo (versión 2).
   A la izquierda, el escritorio: la carpeta con los documentos de la empresa (se toca el dato que está mal), el libro
   del Arancel (se navega por sección, capítulo y partida), el tablero de pendientes (radicados y calendario) y el
   teléfono (Juan). A la derecha, el computador: el correo (bandeja, lectura y respuesta con banco de frases), los
   portales DIAN, VUCE e ICA (donde se radica cada trámite, con su plazo y sus dependencias) y el expediente digital
   del envío (subpartida y fecha de despacho). Abajo: la lista del día, el reloj y el sello para cerrar el expediente. */
import {store} from '../core/store.js';
import {app,esc,today} from '../core/util.js';
import {L,ix} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {saveG} from '../core/state.js';
import {render} from '../ui/router.js';
import {toast} from '../ui/fx.js';
import {modal} from '../ui/modals.js';
import {sayBtn} from '../voice/speech.js';
import {say,stopVoice,dismissVoice} from '../voice/voices.js';
import {sentences} from '../voice/pronounce.js';
import {svgIcon} from '../ui/icons.js';
import {sp} from '../scene/sprites.js';
import {HS_LINES,CARDS0,CARD_ORDER,FIELDS0,ISSUES,Q0,SRC0,WHY0,COMPANY0} from './stage0/data.js';
import {genCase0,productOf,fmtDate,fmtDateEs} from './stage0/cases.js';
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
import {gradeStage0,perfectAnswers,expected,defectFixes,digits,RULE_OF,emailKit,kitEmail,KIT_PARTS,fmtDateLongEs} from './stage0/grade.js';
import {PORTALS,PROCS,PROC_ORDER,PROC_SRC,plan,blockedBy,isBusiness,addBusiness} from './stage0/procs.js';
import {TIPS0,CALL0,JUANMAIL0,JUANMAIL0_ES} from './stage0/lessons.js';
import {tourShow,tourCheck,quitTour,endTour} from './tour0.js';
import {mountFarmLive} from './art/farmLive.js';
import {st,T,CSS,chainData,ruleName,seal,rulesModal} from './view.js';

const P2=(en,es)=>[en,es];
export const emptyAns=()=>({hs:'',flags:{},filed:[],q:{},email:'',elang:EL(),dec:null,newShip:''});
export const newUi=c=>({pane:'desk',doc:null,app:'mail',mail:null,reply:false,book:[],pop:null,min:0,seen:{},hints:0,rec:{}});
/* the induction and the solution use fixed example cases, so every sentence of their narration is recorded */
export const FIX_DAY='2026-12-24';
export function demoCase(){const c=genCase0(4242,3,FIX_DAY,{product:'rose'});return c.defects.length<2?genCase0(4243,4,FIX_DAY,{product:'rose'}):c}
export function tourCase(){return genCase0(20261224,0,FIX_DAY,{product:'rose'})}
/* narration of tutorials, in the language of the instructions; it respects mute and can be turned off */
/* the tutorials are narrated only in English (when the game is in English); in Spanish they stay silent */
export function narrate(pair){if(store.G.mute||store.G.narrate===false||!pair||store.G.lang==='es')return;try{say('narrator',pair[0],{explicit:true})}catch(e){}}
/* the text of the tutorial panels, sentence by sentence: the sentence being read lights up, and tapping
   one reads it again (only in English; Spanish text is plain) */
export const nsp=(t,say2)=>{t=String(t||'');if(store.G.lang==='es'||!t)return esc(t);return sentences(t).map(s=>`<span class="nS" data-say="${esc(s)}" data-who="narrator">${esc(s)}</span>`).join(' ')};
export const nspOne=(show,said)=>store.G.lang==='es'?esc(show):`<span class="nS" data-say="${esc(said)}" data-who="narrator">${esc(show)}</span>`;
export const narrBtn=()=>store.G.lang==='es'?'':`<button class="nNar ${store.G.narrate===false?'':'on'}" id="nNar" aria-pressed="${store.G.narrate!==false}" title="${L('Narration','Narración')}">${store.G.narrate===false?'🔇':'🔊'}<span class="lg"> ${L('Narration','Narración')}</span></button>`;
export const sayEn=t=>store.G.lang==='es'?`<button class="say sayEn" data-say="${esc(t)}" data-who="narrator" title="Escuchar en inglés" aria-label="Escuchar en inglés">EN</button>`:'';
export function wireNarrBtn(){const b=document.getElementById('nNar');if(b)b.onclick=()=>{store.G.narrate=store.G.narrate===false;saveG();if(store.G.narrate===false)stopVoice();b.classList.toggle('on',store.G.narrate!==false);b.innerHTML=(store.G.narrate===false?'🔇':'🔊')+`<span class="lg"> ${L('Narration','Narración')}</span>`;b.setAttribute('aria-pressed',store.G.narrate!==false)}}
/* language of the job (documents, portals, products): 'es' all Spanish, 'mix' English with the Spanish under it, 'en' all English */
export const SIM=()=>store.G.lang!=='es'?'en':store.G.chainSim==='en'?'mix':'es';
/* language of the emails: in «all in Spanish» the buyer writes, and the student answers, in Spanish */
export const EL=()=>SIM()==='es'?'es':'en';
const elOf=S=>S&&S.ans&&S.ans.elang?S.ans.elang:EL();
const DT=(en,es)=>SIM()==='es'?es:en;
const DX=(en,es)=>{const m=SIM();return m==='es'?esc(es):m==='en'?esc(en):`${esc(en)}<span class="trS">${esc(es)}</span>`};
/* 0603110000 → 0603.11.00.00, as the student types */
export const fmtHs=d=>d.slice(0,4)+(d.length>4?'.'+d.slice(4,6):'')+(d.length>6?'.'+d.slice(6,8):'')+(d.length>8?'.'+d.slice(8,10):'');
export const wc=t=>(String(t||'').match(/[A-Za-zÀ-ÿ']+/g)||[]).length;
const clock=m=>{const t=8*60+m;return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
const spend=(S,m)=>{S.ui.min+=m};

/* ---------- the day's checklist ---------- */
export function steps(S){const a=S.ans,u=S.ui,c=S.c;
 return [['read',P2('Read the order','Leer el pedido'),!!u.seen.buyer],
  ['hs',P2('Classify the product','Clasificar el producto'),digits(a.hs).length===10],
  ['file',P2('Review the company file','Revisar el expediente'),!!u.seen.folder&&!!u.seen.allCards],
  ['procs',P2('File the procedures','Radicar los trámites'),!!u.seen.folder&&!!u.seen.allCards&&a.filed.length>=new Set(Object.keys(a.flags).map(k=>k.split('.')[0])).size],
  ['mail',P2('Answer the buyer','Contestar al comprador'),c.qs.every(q=>a.q[q]!=null)&&wc(a.email)>=25],
  ['date',P2('Decide the shipping date','Decidir la fecha de despacho'),a.dec==='ontime'||(a.dec==='reschedule'&&!!a.newShip)]]}
/* the seal needs everything but filing: a student who files nothing still may close (and learns why from the result) */
export const sealReady=S=>allDone(S);
const allDone=S=>steps(S).every(x=>x[2]||x[0]==='procs');
function nowLine(S){if(S.demo)return L('Use the buttons to go step by step.','Usa los botones para avanzar paso a paso.');const n=steps(S).find(x=>!x[2]);
 if(!n||(n[0]==='procs'&&allDone(S)&&false))return L('<b>Everything is ready:</b> stamp the file to close it.','<b>Todo listo:</b> sella el expediente para cerrarlo.');
 return ({read:L('Open the <b>mail</b> on the computer and read the new order.','Abre el <b>correo</b> en el computador y lee el pedido nuevo.'),
  hs:L('Find the line in the <b>tariff book</b> and type the 10 digits in the <b>shipment file</b>.','Busca la línea en el <b>libro del Arancel</b> y escribe los 10 dígitos en el <b>expediente del envío</b>.'),
  file:L('Open the <b>company file</b> on the desk and read every document. Tap any value that is wrong.','Abre la <b>carpeta de la empresa</b> en el escritorio y lee cada documento. Toca el dato que esté mal.'),
  procs:L('For each problem, file the procedure in its <b>portal</b> (DIAN, VUCE or ICA).','Por cada problema, radica el trámite en su <b>portal</b> (DIAN, VUCE o ICA).'),
  mail:L('Answer the buyer\'s questions and write the reply in the <b>mail</b>.','Contesta las preguntas del comprador y escribe la respuesta en el <b>correo</b>.'),
  date:L('Check the <b>plan board</b> and decide the shipping date in the <b>shipment file</b>.','Mira el <b>tablero de pendientes</b> y decide la fecha de despacho en el <b>expediente del envío</b>.')})[n[0]]}
function juanTip(S){if(S.demo)return [S.demoText,S.demoText];const n=steps(S).find(x=>!x[2]),g=S.c.guided&&S.mode==='practice';
 const k=n?n[0]:'done';const M={read:'order',hs:'product',file:'file',procs:'procs',mail:'buyer',date:'date',done:'done'}[k];return TIPS0[(g&&TIPS0['g_'+M]?'g_':'')+M]||TIPS0[M]}

/* ---------- styles of the workstation ---------- */
export const DCSS=`<style>
.dkRoom{max-width:1320px;padding-top:calc(8px + env(safe-area-inset-top))}
.dkScene{position:relative;border:4px solid #0d0c11;border-bottom:0;border-radius:12px 12px 0 0;overflow:hidden;background:#3f4a43}
.dkScene{padding-top:52px;background:#16141c}.dkScene canvas{display:block;width:100%;height:272px;image-rendering:pixelated}
.dkPlaque{position:absolute;left:8px;right:8px;top:8px;display:flex;gap:8px;align-items:center;margin:0;padding:6px 8px;border-radius:10px;background:rgba(13,12,17,.82);color:#fff;backdrop-filter:blur(3px)}
.dkPlaque .sp{flex:1}.dkPlaque .role{display:flex;flex-direction:column;line-height:1.15}.dkPlaque .role b{font:500 17px 'Pixelify Sans'}.dkPlaque .role small{font:500 12px Inter;opacity:.85}
.dkPlaque .chip{background:none;border:0;padding:0;font-size:12px;color:var(--gold)}
.dkShip{display:flex;flex-direction:column;font:500 11px Inter;opacity:.9;line-height:1.1}.dkShip b{font:500 15px 'Pixelify Sans';color:#ffb3a8}
.dkIco{all:unset;cursor:pointer;display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:#2a2733;border:2px solid #0d0c11;color:#fff;font:500 20px 'Pixelify Sans';flex:none}.dkIco svg{width:19px;height:19px}.dkIco:hover{background:#3a3748}.dkIco:focus-visible{outline:3px solid var(--gold)}
.dkJuan.czJuan{position:absolute;left:10px;bottom:10px;max-width:min(640px,calc(100% - 20px));display:flex;align-items:flex-end;gap:6px;padding:0;background:none;border:0}
.dkJsp{flex:none;width:58px;height:72px;display:grid;place-items:end center;overflow:hidden;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35))}.dkJsp svg{width:58px;height:auto;image-rendering:pixelated}
.dkJuan p{position:relative;margin:0 0 18px;background:var(--paper);color:#2a241c;border:3px solid #0d0c11;box-shadow:0 3px 0 #0d0c11;border-radius:10px;padding:8px 12px;font:500 14.5px/1.4 Inter}
.dkJuan p b:first-of-type{font:500 15px 'Pixelify Sans';color:#8f2c45;margin-right:4px}
.dkJuan p:before{content:'';position:absolute;left:-11px;bottom:10px;border:6px solid transparent;border-right-color:#0d0c11}
.dkArrive{position:fixed;inset:0;z-index:70;display:grid;place-items:center;background:#0d0c11;cursor:pointer;transition:opacity .38s}
.dkArrive.out{opacity:0}.dkArrIn{position:relative;width:min(1100px,100%);}
.dkArrIn canvas{display:block;width:100%;height:min(62vh,520px);image-rendering:pixelated}
.dkArrCap{position:absolute;left:50%;bottom:-12px;transform:translate(-50%,40%);text-align:center;background:var(--panelA);border:4px solid #0d0c11;box-shadow:0 8px 0 #0d0c11;border-radius:10px;padding:14px 26px;min-width:min(440px,92vw)}
.dkArrCap .k{font:500 15px 'Pixelify Sans';color:var(--soft);letter-spacing:2px}.dkArrCap h1{margin:2px 0 6px;font:500 clamp(30px,5vw,44px)/1 'Pixelify Sans';color:var(--gold);text-shadow:3px 3px 0 #8f2c45,5px 5px 0 #0d0c11}
.dkArrCap p{margin:2px 0;font:500 14px Inter}.dkArrCap .t{font:400 22px 'Jersey 20','Pixelify Sans';color:var(--gold)}.dkArrCap small{display:block;margin-top:6px;font:500 12px Inter;color:var(--soft)}
html:not(.calm) .dkArrCap{animation:arrUp .6s ease-out both}@keyframes arrUp{from{opacity:0;transform:translate(-50%,70%)}}
@media(max-width:700px){.dkScene{padding-top:48px}.dkScene canvas{height:230px}.dkPlaque .role small,.dkShip{display:none}.dkPlaque .role b{font-size:14px}.dkJuan.czJuan{position:static;max-width:none;padding:8px;background:#1f1c27}.dkJuan p{margin:0}.dkJsp{width:44px;height:54px}.dkJsp svg{width:44px}.dkArrIn canvas{height:42vh}
 .dkPlaque{flex-wrap:nowrap;gap:6px;padding:4px 6px}.dkPlaque .role{min-width:0;flex:1 1 auto}.dkPlaque .role b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}.dkPlaque .sp{display:none}.dkPlaque .dkIco{width:30px;height:30px;font-size:16px}.dkPlaque .dkIco svg{width:16px;height:16px}.dkPlaque .dkClock{font-size:16px;padding:2px 6px;flex:none}}
.dkWs{background:repeating-linear-gradient(90deg,#6b4a30 0 3px,#71503a 3px 9px,#674630 9px 12px),#6b4a30!important}
.dkPc{background:transparent!important;padding:12px 14px 34px!important;position:relative}
.dkPc:after{content:'';position:absolute;left:50%;bottom:6px;transform:translateX(-50%);width:120px;height:26px;background:linear-gradient(#2b2d34,#1b1c21);clip-path:polygon(38% 0,62% 0,70% 70%,100% 72%,100% 100%,0 100%,0 72%,30% 70%);pointer-events:none}
.dkWs{border:4px solid #0d0c11!important;border-top:0!important}
.dkHud{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 12px;background:var(--panel);border:1px solid var(--line);border-top:0}
.dkHud .role{font:700 15px 'Pixelify Sans',sans-serif}.dkHud .sp{flex:1}.dkHud .chip{font-size:13px;padding:3px 9px;border-radius:99px;background:var(--wall2);border:1px solid var(--line)}
.dkClock{font:400 22px/1 'Jersey 20','Pixelify Sans';color:var(--gold);padding:2px 8px;border-radius:6px;background:#15131b;border:1px solid var(--line)}
.dkBtn{min-height:34px!important;padding:4px 10px!important;display:inline-flex;align-items:center;gap:5px;font-size:14px}.dkBtn svg{width:18px;height:18px}
.dkWs{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:0;border:1px solid var(--line);border-top:0;border-radius:0 0 12px 12px;overflow:hidden}
.dkSwitch{display:none}
@media(max-width:900px){.dkWs{grid-template-columns:1fr}.dkSwitch{display:flex;gap:6px;position:sticky;top:0;z-index:6;padding:8px;background:var(--wall);border:1px solid var(--line);border-top:0}.dkSwitch button{flex:1}.dkWs[data-pane=desk] .dkPc,.dkWs[data-pane=pc] .dkDesk{display:none}}
.dkDesk{background:repeating-linear-gradient(90deg,#6b4a30 0 3px,#71503a 3px 9px,#674630 9px 12px),#6b4a30;padding:12px;min-height:520px;position:relative}
.dkObjs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.dkObj{display:flex;flex-direction:column;align-items:center;gap:4px;width:96px;min-height:96px!important;padding:8px 4px!important;border-radius:10px;background:rgba(0,0,0,.18);border:2px solid transparent;color:#fff8e8;font:600 12.5px Inter,sans-serif;text-align:center;box-shadow:none}
.dkObj:hover{background:rgba(0,0,0,.28)}.dkObj.on{border-color:var(--gold);background:rgba(0,0,0,.32)}.dkObj svg{width:58px;height:46px;image-rendering:pixelated}
.dkObj .bd{position:absolute;margin:-6px 0 0 44px;min-width:18px;height:18px;border-radius:9px;background:#d0453b;color:#fff;font:700 11px/18px Inter;padding:0 5px}
.dkPaper{background:var(--paper);color:#2a241c;border-radius:6px;box-shadow:4px 6px 0 rgba(0,0,0,.3);padding:12px 14px}
.dkPaper h3{font:700 17px 'Pixelify Sans',sans-serif;margin:0 0 6px;display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.dkPaper .auth{font:500 11px 'IBM Plex Mono',monospace;color:#6b5e48;text-transform:uppercase;letter-spacing:.5px}
.dkHint{font-size:13px;color:#6b5e48;margin:4px 0 8px}
.dkCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.dkCard{background:#fbf6e8;border:1px solid #d9ccb0;border-radius:4px;padding:10px 12px;box-shadow:2px 3px 0 rgba(0,0,0,.18);position:relative}
.dkCard:nth-child(odd){transform:rotate(-.4deg)}.dkCard:nth-child(even){transform:rotate(.35deg)}html.calm .dkCard{transform:none}
.dkCard h4{margin:0 0 6px;font:700 14px 'Pixelify Sans',sans-serif;display:flex;justify-content:space-between;gap:6px}
.dkCard dl{display:grid;grid-template-columns:minmax(0,44%) minmax(0,1fr);gap:3px 8px;margin:0}.dkCard dt{font-size:12px;color:#6b5e48}.dkCard dt .es{display:block;font-size:10.5px;color:#9a8a6e}
.dkCard dd{margin:0}
.zv{all:unset;cursor:pointer;font:600 13px 'IBM Plex Mono',monospace;border-radius:4px;padding:1px 3px;word-break:break-word;display:inline-block;border:1px dashed transparent}
.zv:hover,.zv:focus-visible{border-color:#b8372d;background:#fbe6df}.zv.empty{color:#b8372d}
.zv.flag{background:#fbd9d1;border:2px solid #b8372d;border-radius:50px;padding:0 6px}
.flagTag{display:block;font:700 10.5px Inter;color:#b8372d;margin-top:2px}
.dkStamp{position:absolute;right:8px;bottom:6px;font:400 15px 'Jersey 20','Pixelify Sans';color:#2f7d47;border:2px solid #2f7d47;border-radius:4px;padding:0 5px;transform:rotate(-6deg);opacity:.7}
.dkPop{position:fixed;z-index:60;background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:10px;box-shadow:var(--shadow);padding:8px;display:grid;gap:4px;min-width:230px}
.dkPop b{font-size:13px;color:var(--soft);padding:2px 4px}.dkPop button{min-height:36px;padding:6px 10px;font-size:14px;text-align:left}
.dkBook{display:grid;gap:6px}.dkCrumb{font:600 12.5px 'IBM Plex Mono',monospace;color:#6b5e48;display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.dkCrumb button{all:unset;cursor:pointer;text-decoration:underline}
.dkRow{display:flex;gap:10px;align-items:baseline;width:100%;text-align:left;padding:7px 9px;border-radius:6px;background:#efe4c8;color:#2a241c;border:1px solid #d9ccb0;min-height:38px!important;font-weight:500;font-size:14px}
.dkRow:hover{background:#e8d9b5}
.trS{display:block;font:500 11.5px Inter;color:#7a6c55;margin-top:1px}.dkProc .trS,.v .trS{color:#5b6676}.dkRow code{flex:none;min-width:54px;font:700 13px 'IBM Plex Mono',monospace;white-space:nowrap}
.dkLine{display:flex;gap:10px;padding:5px 8px;border-bottom:1px solid #d9ccb0;font-size:14px}.dkLine code{font:700 13px 'IBM Plex Mono',monospace;white-space:nowrap;min-width:118px}
.dkLine.h{background:#e8dcc0;font-weight:700}
.dkCal{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:8px}.dkCal div{font:600 12px Inter;text-align:center;padding:5px 0;border-radius:4px;background:#fbf6e8;border:1px solid #e0d4ba;position:relative}
.dkCal .wk{color:#b3a58b;background:#efe7d4}.dkCal .ho{color:#b8372d;background:#f6e2db}.dkCal .hd{background:transparent;border:0;color:#6b5e48;font-size:11px}
.dkCal .sh{outline:3px solid #b8372d;outline-offset:-3px}.dkCal .rd{box-shadow:inset 0 -5px 0 #2f7d47}.dkCal .td{background:#2a241c;color:#fff}
.dkRec{display:flex;gap:8px;align-items:flex-start;padding:7px 9px;border:1px dashed #c9bb9e;border-radius:6px;margin:6px 0;font-size:13.5px;background:#fffaf0}
.dkRec code{font:700 12px 'IBM Plex Mono',monospace}
.dkVerdict{margin-top:8px;padding:8px 10px;border-radius:6px;font-weight:700;font-size:14px}
.dkVerdict.ok{background:#e1f0e4;color:#1d5530}.dkVerdict.no{background:#f6e0db;color:#7d2019}
/* the computer */
.dkPc{background:#2b2d34;padding:12px;display:flex;flex-direction:column}
.dkMon{flex:1;display:flex;flex-direction:column;background:#111317;border-radius:12px;padding:10px;box-shadow:inset 0 0 0 2px #3a3d46}
.dkScreen{flex:1;background:#eef2f6;color:#1b2430;border-radius:6px;overflow:hidden;display:flex;flex-direction:column;min-height:460px}
.dkBar{display:flex;gap:4px;padding:6px;background:#d8dee6;border-bottom:1px solid #b9c3cf;flex-wrap:wrap}
.dkApp{display:flex;align-items:center;gap:6px;min-height:34px!important;padding:4px 10px!important;border-radius:6px;background:#eef2f6;color:#1b2430;font:600 13px Inter;border:1px solid #c3ccd7;position:relative}
.dkApp.on{background:#fff;box-shadow:inset 0 -3px 0 var(--ac,#1f4f8f)}.dkApp i{width:10px;height:10px;border-radius:3px;background:var(--ac,#1f4f8f)}
.dkApp .bd{min-width:16px;height:16px;border-radius:8px;background:#d0453b;color:#fff;font:700 10px/16px Inter;padding:0 4px}
.dkWin{flex:1;overflow:auto;padding:12px;max-height:620px}
.dkPortalH{margin:-12px -12px 10px;padding:10px 12px;color:#fff;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}
.dkPortalH b{font:700 16px Inter}.dkPortalH small{opacity:.85;font-size:12px}
.dkProc{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:9px 10px;border:1px solid #c9d2dd;border-radius:8px;background:#fff;margin:6px 0;font-size:14px;flex-wrap:wrap}
.dkProc .tx{flex:1;min-width:180px}.dkProc small{display:block;color:#5b6676;font-size:12px}
.dkProc button{min-height:34px;padding:5px 12px;font-size:13px}
.dkProc.done{background:#eaf5ec;border-color:#9cc9a7}.dkProc .rad{font:600 12px 'IBM Plex Mono',monospace;color:#1d5530}
.dkMsg{padding:8px 10px;border-radius:6px;background:#fdecea;color:#7d2019;font-size:13.5px;margin:6px 0}
.dkInbox{display:grid;gap:4px}.dkMail{display:grid;grid-template-columns:10px 1fr auto;gap:8px;align-items:center;text-align:left;padding:9px 10px;border-radius:6px;background:#fff;border:1px solid #d3dae3;color:#1b2430;min-height:44px!important;font-weight:400;font-size:14px}
.dkMail.unread b{font-weight:800}.dkMail .dt{font-size:12px;color:#5b6676}.dkMail .u{width:8px;height:8px;border-radius:50%;background:#1f6fd1}.dkMail:not(.unread) .u{background:transparent}
.dkRead{background:#fff;border:1px solid #d3dae3;border-radius:6px;padding:12px}.dkRead .hd{font:500 12.5px 'IBM Plex Mono',monospace;color:#4a5566;border-bottom:1px dashed #c3ccd7;padding-bottom:6px;margin-bottom:8px}
.dkRead p{margin:.45em 0}
.dkQ{margin:10px 0;padding:10px;border-radius:6px;background:#f6f8fb;border:1px solid #d3dae3}.dkQ p{margin:0 0 6px;font-weight:700;font-size:14px}
.dkOpt{display:flex;gap:8px;align-items:flex-start;padding:6px 8px;border-radius:6px;margin:3px 0;cursor:pointer;font-size:13.5px;background:#fff;border:1px solid #e1e6ec}
.dkOpt input{margin-top:3px;width:16px;height:16px;accent-color:#1f6fd1;color-scheme:light;flex:none}.dkOpt small{display:block;color:#5b6676}
.kSeg{display:flex;gap:4px;margin:8px 0;background:#dfe5ec;padding:3px;border-radius:8px;width:max-content}.kSeg button{min-height:32px;padding:4px 12px;font:600 13px Inter;border-radius:6px;background:transparent;color:#1b2430;box-shadow:none;border:0}.kSeg button.on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.15)}
.kIntro{font-size:13.5px;color:#4a5566;margin:4px 0 8px}
.kRow{display:grid;grid-template-columns:150px 1fr;gap:8px;padding:8px 0;border-top:1px solid #d3dae3}.kL b{display:block;font:700 13.5px Inter;color:#1b2430}.kL small{font-size:12px;color:#5b6676}
.kOpts{display:grid;gap:4px}.kOpt{text-align:left;min-height:34px!important;padding:6px 10px!important;font:500 13.5px/1.35 Inter!important;border-radius:6px!important;background:#fff!important;color:#1b2430!important;border:1px solid #c3ccd7!important;box-shadow:none!important}
.kOpt:hover{border-color:#1f6fd1!important}.kOpt.on{background:#e6f0fd!important;border:2px solid #1f6fd1!important;font-weight:600!important}.kOpt.on:before{content:'✓ ';color:#1f6fd1}
.kPrev{margin-top:10px}.kPrev b{font:700 13.5px Inter}.kPrev textarea{min-height:170px!important;background:#f8fafc!important}.kPrev #wc{font-size:12.5px;color:#5b6676}
@media(max-width:700px){.kRow{grid-template-columns:1fr}}
.dkCompose textarea{width:100%;min-height:200px;padding:10px;border-radius:6px;border:1px solid #c3ccd7;background:#fff;color:#1b2430;font:15px/1.5 Inter,sans-serif;resize:vertical}
.dkChips{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}.dkChips button{min-height:30px;padding:3px 9px;font-size:12.5px;border-radius:99px;background:#e6edf5;color:#1b2430;border:1px solid #c3ccd7;font-weight:600}
.dkForm{display:grid;gap:10px}.dkForm label{font-size:13px;color:#4a5566;font-weight:600}.dkForm .v{font:600 14px 'IBM Plex Mono',monospace}
.dkForm input[type=text],.dkForm input[type=date]{font:600 18px 'IBM Plex Mono',monospace;padding:8px 10px;border-radius:6px;border:2px solid #c3ccd7;background:#fff;color:#1b2430;width:min(100%,270px)}
.dkDec{display:grid;gap:6px}.dkDec label{display:flex;gap:8px;align-items:center;padding:8px 10px;border:1px solid #c3ccd7;border-radius:6px;background:#fff;cursor:pointer;color:#1b2430;font-size:14px;font-weight:500}
.dkDec input[type=radio]{width:17px;height:17px;accent-color:#1f6fd1;color-scheme:light}
/* the tray */
.dkTray{position:sticky;bottom:0;z-index:5;display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 12px;margin-top:10px;background:var(--panelA);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);backdrop-filter:blur(6px)}
.dkSteps{display:flex;gap:4px;flex-wrap:wrap}.dkSteps span{font-size:12px;padding:3px 8px;border-radius:99px;background:var(--wall2);border:1px solid var(--line);color:var(--soft)}.dkSteps span.y{background:color-mix(in srgb,var(--ok) 20%,var(--wall2));color:var(--ink)}.dkSteps span.y::before{content:'✓ ';color:var(--ok);font-weight:700}
.dkNow{flex:1;font-size:14px;min-width:220px}.dkNow b{color:var(--gold)}
.dkSeal{font:400 22px/1 'Jersey 20','Pixelify Sans';letter-spacing:.5px;padding:10px 16px;border-radius:10px;color:#fff;background:#8a2b23;box-shadow:0 4px 0 #561a15;border:0}
.dkSeal:disabled{opacity:.45;cursor:not-allowed}
@media(max-width:900px){.dkObjs{gap:6px;flex-wrap:nowrap}.dkObj{flex:1;width:auto;min-height:76px!important;font-size:11px;padding:6px 2px!important}.dkObj svg{width:42px;height:33px}.dkSteps{display:none}.dkSeal{font-size:17px;padding:8px 10px}.dkNow{min-width:0;font-size:13px}.dkDesk{padding:8px;min-height:0}.dkPc{padding:6px}.dkMon{padding:5px}.dkWin{max-height:none}}
.dkJuan p b:not(:first-of-type){color:#8f2c45}.dkView{overflow:hidden}.dkBig{position:absolute;right:8px;top:60px;padding:0!important;min-height:0!important;z-index:2;width:36px;height:36px;display:grid;place-items:center;border-radius:9px;border:2px solid #0d0c11;background:rgba(31,28,39,.82);color:#fff;cursor:pointer}.dkBig:hover{background:#3a3542}.dkScene.big canvas{height:min(66vh,620px)}@media(max-width:700px){.dkScene.big canvas{height:56vh;width:max(100%,56vh)}.dkScene.big .dkView{overflow-x:auto;-webkit-overflow-scrolling:touch}}.dkJuan .jMin{float:right;width:26px;height:26px;margin:-3px -6px 0 8px;border:2px solid #0d0c11;border-radius:7px;background:#e8dcc2;color:#2a241c;font:700 17px/1 Inter;cursor:pointer}.dkJuan button.dkJsp{background:none;border:0;padding:0;cursor:pointer;position:relative}.dkJuan .jNew{position:absolute;right:0;top:14px;width:20px;height:20px;border-radius:50%;background:#f2b84b;border:2px solid #0d0c11;color:#1d1a25;font:700 13px/16px Inter;text-align:center}.dkJuan.min{width:max-content}.dkJuan p[hidden]{display:none}@media(max-width:700px){.dkJuan.czJuan.min{position:absolute;left:6px;bottom:4px;background:none;padding:0}.dkJuan .jMin{width:32px;height:32px}}
.dkTray[hidden],.dkJuan[hidden],.dkTray[data-tour]{display:none!important}
.dkHl{outline:3px solid var(--gold);outline-offset:3px;animation:czPulse 1.6s ease-in-out infinite}html.calm .dkHl{animation:none}
.dkCall{display:flex;gap:14px;align-items:center;text-align:left}.dkCall .czAv{width:64px;height:64px}
</style>`;

/* ---------- small pixel icons of the desk objects (svg) ---------- */
const ICO={
 folder:`<svg viewBox="0 0 29 23"><rect x="1" y="5" width="27" height="17" fill="#c9a06a"/><rect x="1" y="3" width="11" height="4" fill="#b88d55"/><rect x="3" y="7" width="23" height="13" fill="#fbf6e8"/><rect x="5" y="9" width="12" height="1" fill="#9a8a70"/><rect x="5" y="12" width="17" height="1" fill="#9a8a70"/><rect x="5" y="15" width="9" height="1" fill="#9a8a70"/><rect x="1" y="11" width="27" height="11" fill="#d9b27a"/><rect x="11" y="14" width="7" height="3" fill="#8a6a3e"/></svg>`,
 book:`<svg viewBox="0 0 29 23"><rect x="4" y="2" width="21" height="19" fill="#1f4f8f"/><rect x="4" y="2" width="3" height="19" fill="#163a6b"/><rect x="9" y="5" width="13" height="2" fill="#f2b84b"/><rect x="9" y="9" width="10" height="1" fill="#cfe0f4"/><rect x="9" y="11" width="12" height="1" fill="#cfe0f4"/><rect x="7" y="21" width="18" height="1" fill="#fbf6e8"/><rect x="23" y="4" width="2" height="16" fill="#fbf6e8"/></svg>`,
 plan:`<svg viewBox="0 0 29 23"><rect x="2" y="2" width="25" height="19" fill="#f4f2ea"/><rect x="2" y="2" width="25" height="4" fill="#2f7d6d"/><rect x="5" y="9" width="5" height="4" fill="#f2d46b"/><rect x="12" y="9" width="5" height="4" fill="#9fd3a8"/><rect x="19" y="9" width="5" height="4" fill="#f4a6a0"/><rect x="5" y="15" width="19" height="1" fill="#9a8a70"/><rect x="5" y="18" width="12" height="1" fill="#9a8a70"/></svg>`,
 phone:`<svg viewBox="0 0 29 23"><rect x="4" y="9" width="21" height="12" fill="#2a2d34"/><rect x="6" y="4" width="17" height="6" rx="2" fill="#3a3d46"/><rect x="5" y="3" width="5" height="4" fill="#2a2d34"/><rect x="19" y="3" width="5" height="4" fill="#2a2d34"/><rect x="9" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="13" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="17" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="9" y="16" width="3" height="2" fill="#9aa3ad"/><rect x="13" y="16" width="3" height="2" fill="#9aa3ad"/><rect x="17" y="16" width="3" height="2" fill="#9aa3ad"/></svg>`
};

/* ---------- the documents of the company file, with tappable values ---------- */
function docCard(S,k){const c=S.c,x=c.cards[k],fl=S.ans.flags,dm=!!S.demo;
 const H=(en,es)=>`<dt>${SIM()==='es'?es:en}${SIM()==='mix'?`<span class="es">${es}</span>`:''}</dt>`;
 const V=(f,val,empty)=>{const key=k+'.'+f,on=fl[key],lab=on?T(ISSUES.find(i=>i[0]===on)[1]):'';
  return `<dd><button class="zv ${on?'flag':''} ${empty?'empty':''}" data-f="${key}" ${dm?'tabindex="-1"':''} aria-label="${esc(f)}">${val}</button>${on?`<span class="flagTag">⚑ ${esc(lab)}</span>`:''}</dd>`};
 const none=(t)=>`<span>${t}</span>`;
 const B={
  rut:()=>`${H('NIT','NIT')}${V('nit',x.nit)}${H('Company','Razón social')}${V('name',esc(x.name))}${H('Legal representative','Representante legal')}${V('rep',esc(x.rep))}
   ${H('53 · Responsibilities, qualities and attributes','53 · Responsabilidades, calidades y atributos')}${V('b53',x.b53.join(' · '))}${H('54 · Customs user types','54 · Usuarios aduaneros')}${V('b54',x.b54.length?x.b54.join(' · '):'— —',!x.b54.length)}${H('Last updated','Última actualización')}${V('updated',fd(x.updated))}`,
  sig:()=>`${H('Holder','Titular')}${V('holder',esc(x.holder))}${H('Serial','Serial')}${V('serial',x.serial)}${H('Valid until','Vigente hasta')}${V('validUntil',fd(x.validUntil))}`,
  vuce:()=>`${H('User','Usuario')}${V('user',x.status==='active'?x.user:'—',x.status!=='active')}${H('Status','Estado')}${V('status',x.status==='active'?DT('Active since ','Activo desde ')+fd(x.since):DT('No account for this NIT','No hay usuario para este NIT'),x.status!=='active')}`,
  icaLp:()=>`${H('Registration no.','No. de registro')}${V('number',x.number)}${H('Production site (farm)','Lugar de producción (finca)')}${V('farm',esc(x.farm))}${H('Valid until','Vigente hasta')}${V('validUntil',fd(x.validUntil))}`,
  icaEx:()=>`${H('Registration no.','No. de registro')}${V('number',x.number||DT('Not found for this NIT','No hay registro para este NIT'),!x.number)}${H('Holder','Titular')}${V('holder',esc(x.holder))}${H('Valid until','Vigente hasta')}${V('validUntil',x.validUntil?fd(x.validUntil):'—',!x.validUntil)}`,
  ponal:()=>`${H('Status','Estado')}${V('status',x.registered?DT('Registered','Inscrita'):DT('Not registered','No inscrita'),!x.registered)}${x.registered?`${H('Legal representative on file','Representante legal registrado')}${V('rep',esc(x.rep))}${H('Last update','Última actualización')}${V('updated',fd(x.updated))}`:''}`
 }[k]();
 return `<article class="dkCard" data-card="${k}"><h4><span>${DX(...CARDS0[k].t)}</span><span class="auth" style="font:500 10px 'IBM Plex Mono';color:#6b5e48">${esc(CARDS0[k].auth)}</span></h4><dl>${B}</dl></article>`}

function viewFolder(S){const c=S.c,g=c.guided&&S.mode==='practice';
 return `<div class="dkPaper"><h3>${L('Company file','Expediente de la empresa')}<span class="auth">${esc(COMPANY0.name)}</span></h3>
  <p class="dkHint">${L('Compare every document with the company data and the shipping date. <b>Tap a value that is wrong</b> and say what is wrong with it. Documents without problems need nothing.','Compara cada documento con los datos de la empresa y la fecha de despacho. <b>Toca el dato que esté mal</b> y di qué tiene. Los documentos sin problemas no necesitan nada.')}</p>
  <div class="dkCard dkTruth" style="transform:none;background:#fff8e1;margin-bottom:10px"><dl>
   <dt>${DX('Company','Empresa')}</dt><dd><b>${esc(COMPANY0.name)}</b> · NIT ${COMPANY0.nit}</dd><dt>${DX('Farm','Finca')}</dt><dd><b>${esc(COMPANY0.farm)}</b>, ${esc(COMPANY0.town)}</dd>
   <dt>${DX('Legal representative','Representante legal')}</dt><dd><b>${esc(c.rep)}</b></dd><dt>${DX('Today · Shipping date','Hoy · Despacho')}</dt><dd><b>${fd(c.base)}</b> · <b style="color:#b8372d">${fd(c.order.ship)}</b></dd></dl></div>
  <div class="dkCards ${g&&!Object.keys(S.ans.flags).length?'':''}">${CARD_ORDER.map(k=>docCard(S,k)).join('')}</div></div>`}

/* ---------- the tariff book ---------- */
const SECTIONS=[['I',P2('Live animals; animal products','Animales vivos y productos del reino animal'),null],['II',P2('Vegetable products','Productos del reino vegetal'),'II'],['III',P2('Animal, vegetable or microbial fats and oils','Grasas y aceites animales, vegetales o de origen microbiano'),null],['IV',P2('Prepared foodstuffs; beverages; tobacco','Productos de las industrias alimentarias; bebidas; tabaco'),null]];
const CHAPS=[['06',P2('Live trees and other plants; bulbs, roots and the like; cut flowers and ornamental foliage','Plantas vivas y productos de la floricultura')],['07',P2('Edible vegetables and certain roots and tubers','Hortalizas, plantas, raíces y tubérculos alimenticios')],['08',P2('Edible fruit and nuts; peel of citrus fruit or melons','Frutas y frutos comestibles; cortezas de agrios, melones o sandías')],['09',P2('Coffee, tea, maté and spices','Café, té, yerba mate y especias')],['10',P2('Cereals','Cereales')],['12',P2('Oil seeds and oleaginous fruits; industrial or medicinal plants','Semillas y frutos oleaginosos; plantas industriales o medicinales')]];
const HEADS=[['06.01',P2('Bulbs, tubers, tuberous roots, corms, crowns and rhizomes…','Bulbos, cebollas, tubérculos, raíces y bulbos tuberosos…')],['06.02',P2('Other live plants (including their roots), cuttings and slips; mushroom spawn','Las demás plantas vivas (incluidas sus raíces), esquejes e injertos; micelios')],['06.03',P2('Cut flowers and flower buds for bouquets or ornamental purposes, fresh, dried, dyed, bleached, impregnated or otherwise prepared','Flores y capullos, cortados para ramos o adornos, frescos, secos, blanqueados, teñidos, impregnados o preparados de otra forma')],['06.04',P2('Foliage, branches and other parts of plants, without flowers…, for bouquets or ornamental purposes','Follaje, hojas, ramas y demás partes de plantas, sin flores ni capullos…, para ramos o adornos')]];
function viewBook(S){const p=S.ui.book,crumb=[[L('Tariff','Arancel'),0]];if(p[0])crumb.push([L('Section ','Sección ')+p[0],1]);if(p[1])crumb.push([L('Chapter ','Capítulo ')+p[1],2]);if(p[2])crumb.push([p[2],3]);
 let body='';
 if(!p[0])body=SECTIONS.map(([n,t,ok])=>`<button class="dkRow" data-bk="0:${n}"><code>${DT('Section','Sección')} ${n}</code><span>${DX(...t)}</span></button>`).join('')+`<p class="dkHint">${L('… up to section XXI. 97 chapters in all.','… hasta la sección XXI. 97 capítulos en total.')}</p>`;
 else if(p[0]!=='II')body=`<p class="dkHint">${L('Fresh flowers and live plants are not in this section. Go back and look again.','Las flores frescas y las plantas vivas no están en esta sección. Vuelve atrás y busca otra vez.')}</p>`;
 else if(!p[1])body=CHAPS.map(([n,t])=>`<button class="dkRow" data-bk="1:${n}"><code>${DT('Ch.','Cap.')} ${n}</code><span>${DX(...t)}</span></button>`).join('');
 else if(p[1]!=='06')body=`<p class="dkHint">${L('This chapter is about other vegetable products. Flowers and live plants are in chapter 06.','Este capítulo trata de otros productos vegetales. Las flores y las plantas vivas están en el capítulo 06.')}</p>`;
 else if(!p[2])body=HEADS.map(([n,t])=>`<button class="dkRow" data-bk="2:${n}"><code>${n}</code><span>${DX(...t)}</span></button>`).join('');
 else if(p[2]==='06.02'||p[2]==='06.03')body=`<div class="dkLine h"><code>${p[2]}</code><span>${DX(...HEADS.find(h=>h[0]===p[2])[1])}</span></div>`+HS_LINES.filter(h=>h.h===p[2]).map(h=>`<div class="dkLine" data-code="${h.code}"><code>${h.code}</code><span>${DX(...h.d)}</span></div>`).join('')+`<p class="dkHint">${L('Copy the 10 digits into the shipment file on the computer.','Copia los 10 dígitos en el expediente del envío, en el computador.')}</p>`;
 else body=`<p class="dkHint">${L('Nothing for this product in this heading. Go back one level.','Nada para este producto en esta partida. Vuelve un nivel.')}</p>`;
 return `<div class="dkPaper dkBook"><h3>${DT('Customs Tariff','Arancel de Aduanas')}<span class="auth">Decreto 1881 de 2021 · DIAN</span></h3>
  <div class="dkCrumb">${crumb.map(([t,lv],i)=>i<crumb.length-1?`<button data-bkup="${lv}">${esc(t)}</button> ›`:`<b>${esc(t)}</b>`).join(' ')}</div>
  <p class="dkHint" style="margin:0">${L('Rule 1: the classification is decided by the texts of the headings and the section and chapter notes. Go from the section to the line.','Regla 1: la clasificación la determinan los textos de las partidas y las notas de sección o de capítulo. Ve de la sección a la línea.')}</p>${body}</div>`}

/* ---------- the plan board ---------- */
function viewPlan(S){const c=S.c,P=plan(c.base,S.ans.filed),late=P.ready>c.order.ship;
 const rec=S.ans.filed.map(id=>`<div class="dkRec"><span>📄</span><span><b>${esc(T(PROCS[id].t))}</b><br><code>${S.ui.rec[id]||''}</code> · ${L('ready','listo')} <b>${fd(P.done[id])}</b> · <small>${PROCS[id].days} ${L('business days','días hábiles')}${PROCS[id].src==='est'?L(' (estimate)',' (estimado)'):''}</small></span></div>`).join('')||`<p class="dkHint">${L('No procedure filed yet. Each one you file in a portal appears here, with its date.','Todavía no has radicado trámites. Cada uno que radiques en un portal aparece aquí, con su fecha.')}</p>`;
 /* a calendar from today to some days after the later date */
 const end=[P.ready,c.order.ship].sort().pop(),start=new Date(c.base+'T00:00:00Z');start.setUTCDate(start.getUTCDate()-((start.getUTCDay()+6)%7));
 const cells=[];const last=new Date(end+'T00:00:00Z');last.setUTCDate(last.getUTCDate()+(7-((last.getUTCDay()+6)%7))%7+0);
 for(let d=new Date(start);d<=last;d.setUTCDate(d.getUTCDate()+1)){const y=d.toISOString().slice(0,10),w=d.getUTCDay(),biz=isBusiness(y);
  cells.push(`<div class="${w===0||w===6?'wk':!biz?'ho':''} ${y===c.order.ship?'sh':''} ${y===P.ready&&S.ans.filed.length?'rd':''} ${y===c.base?'td':''}" title="${y}">${d.getUTCDate()}</div>`)}
 return `<div class="dkPaper"><h3>${L('Plan board','Tablero de pendientes')}<span class="auth">${L('Business days, Colombian holidays','Días hábiles, festivos de Colombia')}</span></h3>${rec}
  <div class="dkCal">${(ix()?['L','M','M','J','V','S','D']:['M','T','W','T','F','S','S']).map(d=>`<div class="hd">${d}</div>`).join('')}${cells.join('')}</div>
  <p class="dkHint" style="margin-top:6px">⬛ ${L('today','hoy')} · <span style="color:#b8372d">▢</span> ${L('shipping date','fecha de despacho')} · <span style="color:#2f7d47">▁</span> ${L('company ready','empresa lista')} · <span style="color:#b8372d">${L('red: holiday','rojo: festivo')}</span></p>
  ${S.ans.filed.length?`<div class="dkVerdict ${late?'no':'ok'}">${late?L(`With these procedures the company is ready on ${fd(P.ready)}: AFTER the shipping date (${fd(c.order.ship)}).`,`Con estos trámites la empresa queda lista el ${fd(P.ready)}: DESPUÉS de la fecha de despacho (${fd(c.order.ship)}).`):L(`With these procedures the company is ready on ${fd(P.ready)}: before the shipping date (${fd(c.order.ship)}).`,`Con estos trámites la empresa queda lista el ${fd(P.ready)}: antes de la fecha de despacho (${fd(c.order.ship)}).`)}</div>`:''}
  <p class="dkHint" style="font-size:12px">${L('Times','Plazos')}: ${esc(T(PROC_SRC.dian))} ${esc(T(PROC_SRC.ica))} ${esc(T(PROC_SRC.est))}</p></div>`}

/* ---------- the computer: mail ---------- */
function mails(S){return mailsFor(S.c,elOf(S))}
export function mailsFor(c,lang){const P=productOf(c),B=c.buyer;
 if(lang==='es'){const n=c.qs.length===2?'dos':'tres';return [
  {id:'buyer',from:`${B.name} · ${B.co}`,sub:`Nuevo pedido ${c.ref} · ${P.name[1]}`,time:'07:42',body:`Hola:\n\nQueremos hacer el pedido ${c.ref}: ${c.order.boxes} cajas ${c.order.box} de ${P.name[1].toLowerCase()} (${c.product.variety}), ${c.order.qty.toLocaleString('es-CO')} ${c.order.unit==='bunches'?'ramos':'tallos'} en total. Por favor despáchenlo el ${fmtDateLongEs(c.order.ship)} a Miami (MIA).\n\nAntes de confirmar tenemos ${n} preguntas:\n${c.qs.map((q,i)=>`${i+1}) ${Q0[q].q[1]}`).join('\n')}\n\nCordial saludo,\n${B.name}\n${B.co}`},
  {id:'juan',from:'Juan · Gerente de exportaciones',sub:'Tu escritorio de hoy',time:'07:55',body:JUANMAIL0_ES},
  {id:'news',from:'Boletín de Exportadores',sub:'Ferias 2027 · consejos de logística',time:'06:30',body:`Esta semana: tres ferias para exportadores en 2027 y cinco consejos para que la carga llegue a tiempo y en buen estado, de la planta al puerto o al aeropuerto.\n\n(Boletín: nada que hacer para este pedido.)`}]}
 return [{id:'buyer',from:`${B.name} · ${B.co}`,sub:`New order ${c.ref} · ${P.name[0]}`,time:'07:42',body:`Hello,\n\nWe would like to place order ${c.ref}: ${c.order.boxes} ${c.order.box} boxes of ${P.name[0].toLowerCase()} (${c.product.variety}), ${c.order.qty.toLocaleString('en-US')} ${c.order.unit} in total. Please ship on ${fmtDate(c.order.ship)} to Miami (MIA).\n\nBefore we confirm, we have ${c.qs.length===2?'two':'three'} questions:\n${c.qs.map((q,i)=>`${i+1}) ${Q0[q].q[0]}`).join('\n')}\n\nBest regards,\n${B.name}\n${B.co}`},
  {id:'juan',from:'Juan · Export Manager',sub:'Your desk today',time:'07:55',body:JUANMAIL0},
  {id:'news',from:'Exporters Newsletter',sub:'Trade fairs 2027 · logistics tips',time:'06:30',body:`This week: three trade fairs for exporters in 2027, and five tips to get the cargo there on time and in good condition, from the plant to the port or the airport.\n\n(Newsletter: nothing to do for this order.)`}]}
/* every fixed sentence of the induction's and the solution's emails (their case never changes), so they
   can be recorded: English for Juan's voice, Spanish for the Spanish narrator (voice/catalog.js) */
export function mailVoiceTexts(){const out={en:[],es:[]};
 for(const c of [tourCase(),demoCase()])for(const lg of ['en','es']){const L2=out[lg];
  mailsFor(c,lg).forEach(m=>L2.push(m.body.replace(/\n+/g,' ')));c.qs.forEach(q=>L2.push(Q0[q].q[lg==='es'?1:0]));
  const k=emailKit(c,'',lg);for(const part of Object.keys(k))k[part].forEach(o=>L2.push(String(o).split('\n')[0]));L2.push(lg==='es'?'Cordial saludo,':'Best regards,')}
 return out}
const CHIPS=['Thank you for your order','The goods are classified under subheading ','Before we ship, we need to ','These procedures will be completed by ','so we propose to ship on ','so we confirm shipment on ','All imported cut flowers must be available for inspection at the first U.S. port of arrival (Miami).','To claim the TPA preference, we will send a certification of origin.','We apologize for the change.','Best regards,'];
const CHIPS_ES=['Gracias por su pedido','La mercancía se clasifica en la subpartida ','Antes de despachar debemos ','Estos trámites estarán listos el ','así que proponemos despachar el ','así que confirmamos el despacho el ','Todas las flores cortadas importadas deben quedar disponibles para inspección en el primer puerto de llegada de EE. UU. (Miami).','Para pedir la preferencia del TPA les enviaremos una certificación de origen.','Pedimos disculpas por el cambio.','Cordial saludo,'];
function helpOn(S){if(S.tour)return true;if(S.ui.free)return false;const C=chainData();return S.ui.help!=null?S.ui.help:C.emailHelp!==false}
function appMail(S){const c=S.c,u=S.ui,M=mails(S),es=elOf(S)==='es',HL=es?{to:'Para',sub:'Asunto',from:'De',re:'RE: Nuevo pedido'}:{to:'To',sub:'Subject',from:'From',re:'RE: New order'},EL2=es?'es':'en';
 if(u.reply){const help=helpOn(S),head=`<div class="dkRead" style="padding:8px 12px"><div class="hd" style="border:0;margin:0;padding:0">${HL.to}: ${esc(c.buyer.name)} · ${esc(c.buyer.co)}<br>${HL.sub}: ${HL.re} ${esc(c.ref)}</div></div>`;
  const seg=S.tour||S.demo?'':`<div class="kSeg" role="group" aria-label="${L('Email help','Ayuda para el correo')}"><button class="${help?'on':''}" data-help="1">${L('With help','Con ayuda')}</button><button class="${help?'':'on'}" data-help="0">${L('On my own','Sin ayuda')}</button></div>`;
  if(help&&!S.demo){const kit=emailKit(c,chainData().name,EL2),pk=u.kit||(u.kit={});
   return `<div class="dkCompose">${head}${seg}<p class="kIntro">${L('Build your reply: choose one option in each part. All of them are correct; read them and choose the one you would say.','Arma tu respuesta: escoge una opción en cada parte. Todas son correctas; léelas y escoge la que dirías tú.')}</p>
    ${KIT_PARTS.map(([k,lab,tip],i)=>`<div class="kRow" data-row="${k}"><div class="kL"><b>${i+1} · ${esc(T(lab))}</b><small>${esc(T(tip))}</small></div><div class="kOpts">${kit[k].map((o,j)=>`<button class="kOpt ${pk[k]===j?'on':''}" data-kit="${k}:${j}">${esc(o.split('\n')[0])}</button>`).join('')}</div></div>`).join('')}
    <div class="kPrev"><b>${L('Your email','Tu correo')}</b> ${sayBtn(S.ans.email||kitEmail(kit,pk)||' ')}<textarea id="em" readonly lang="${EL2}">${esc(S.ans.email)}</textarea><span id="wc">${wc(S.ans.email)} ${L('words','palabras')}</span></div>
    <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button>${S.tour?'':`<button class="btn2" id="kFree">${L('Edit it by hand','Editarlo a mano')}</button>`}</div></div>`}
  return `<div class="dkCompose">${head}${seg}<div class="dkChips" aria-label="${L('Useful phrases','Frases útiles')}">${(es?CHIPS_ES:CHIPS).map((t,i)=>`<button data-chip="${i}" ${S.demo?'disabled':''}>${esc(t.trim().replace(/ $/,'…'))}</button>`).join('')}</div>
  <textarea id="em" spellcheck="true" lang="${EL2}" ${S.demo?'readonly':''} placeholder="${es?'Estimada':'Dear'} ${esc(c.buyer.name.split(' ')[0])}${es?':':','} ...">${esc(S.ans.email)}</textarea>
  <div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;color:#5b6676;flex-wrap:wrap"><span id="wc">${wc(S.ans.email)} ${L('words','palabras')}${wc(S.ans.email)<25?' · '+L('at least 25','mínimo 25'):''}</span><span>${L('Tap a phrase to add it; then complete it with the case data.','Toca una frase para agregarla y complétala con los datos del caso.')}</span></div>
  <div style="margin-top:8px;display:flex;gap:8px"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button></div></div>`;}
 if(!u.mail)return `<div class="dkInbox">${M.map(m=>`<button class="dkMail ${u.seen[m.id]?'':'unread'}" data-mail="${m.id}"><span class="u"></span><span><b>${esc(m.from)}</b><br>${esc(m.sub)}</span><span class="dt">${m.time}</span></button>`).join('')}</div>`;
 const m=M.find(x=>x.id===u.mail);
 return `<div class="dkRead"><div class="hd">${HL.from}: ${esc(m.from)}<br>${HL.sub}: ${esc(m.sub)} · ${m.time}</div>${m.body.split('\n\n').map((p,i)=>`<p data-p="${i}">${esc(p).replace(/\n/g,'<br>')}</p>`).join('')}<p>${sayBtn(m.body.replace(/\n+/g,' '))} <small>${L('Listen','Escuchar')}</small></p></div>
  ${m.id==='buyer'?c.qs.map((q,i)=>{const qq=Q0[q].q[es?1:0];return `<div class="dkQ" role="radiogroup" aria-label="${esc(qq)}"><p>${i+1}. ${esc(qq)} ${sayBtn(qq)}</p>${c.ord[q].map(j=>`<label class="dkOpt"><input type="radio" name="q-${q}" value="${j}" ${S.ans.q[q]===j?'checked':''} ${S.demo?'disabled':''}><span>${esc(Q0[q].o[j][es?1:0])}${ix()&&!es?`<small>${esc(Q0[q].o[j][1])}</small>`:''}</span></label>`).join('')}</div>`}).join('')+`<button class="btn" id="mReply" style="margin-top:6px">${L('Reply','Responder')} ›</button>`:''}
  <div style="margin-top:8px"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button></div>`}

/* ---------- the computer: the portals ---------- */
function appPortal(S,pid){const c=S.c,Pt=PORTALS[pid],need=defectFixes(c),filed=S.ans.filed,P=plan(c.base,filed);
 const user=pid==='dian'?`NIT ${COMPANY0.nit} · ${esc(c.rep)}`:pid==='vuce'?(c.cards.vuce.status==='active'?`RUTAANDINA · ${esc(c.rep)}`:L('Company account: none (registration open)','Cuenta de la empresa: ninguna (registro abierto)')):`NIT ${COMPANY0.nit}`;
 return `<div class="dkPortalH" style="background:${Pt.color}"><span><b>${esc(DT(...Pt.t))}</b> · <small>${esc(DT(...Pt.sub))}</small></span><small>${user}</small></div>
  ${S.ui.msg&&S.ui.msg.app===pid?`<div class="dkMsg" role="alert">${S.ui.msg.t}</div>`:''}
  ${PROC_ORDER[pid].map(id=>{const pr=PROCS[id],on=filed.includes(id);return `<div class="dkProc ${on?'done':''}" data-proc="${id}"><span class="tx"><b>${DX(...pr.t)}</b><small>${L('Time','Plazo')}: ${pr.days?pr.days+' '+L('business days','días hábiles'):L('same day','el mismo día')}${pr.src==='est'?L(' (estimate)',' (estimado)'):''}</small>${on?`<span class="rad">${L('Filed','Radicado')} ${S.ui.rec[id]||''} · ${L('ready','listo')} ${fd(P.done[id])}</span>`:''}</span>
   ${on?`<button class="btn2" data-unfile="${id}" ${S.demo?'disabled':''}>${L('Withdraw','Desistir')}</button>`:`<button class="btn" data-file="${id}" ${S.demo?'disabled':''}>${L('File','Radicar')}</button>`}</div>`}).join('')}
  <p style="font-size:12px;color:#5b6676">${esc(T(PROC_SRC[pid==='vuce'?'est':pid]))}</p>`}

/* ---------- the computer: the shipment file ---------- */
function appShip(S){const c=S.c,P=productOf(c),a=S.ans,g=c.guided&&S.mode==='practice';
 return `<div class="dkPortalH" style="background:#5a3d8a"><span><b>${DT('Shipment file','Expediente del envío')}</b> · <small>${esc(c.ref)}</small></span><small>${esc(COMPANY0.name)}</small></div>
 <div class="dkForm"><div><label>${DT('Buyer','Comprador')}</label><div class="v">${esc(c.buyer.co)}, ${esc(c.buyer.city)}</div></div>
  <div><label>${DT('Product','Producto')}</label><div class="v">${SIM()==='mix'?`${esc(P.name[0])} <small style="font:500 12px Inter;color:#5b6676">(${esc(P.name[1])})</small>`:esc(DT(...P.name))} · ${esc(c.product.variety)} · ${c.order.boxes} × ${c.order.box}</div></div>
  <div><label for="hsI">${DT('Tariff subheading (10 digits)','Subpartida arancelaria (10 dígitos)')}</label><br><input type="text" id="hsI" inputmode="numeric" autocomplete="off" placeholder="____.__.__.__" maxlength="13" value="${esc(a.hs)}" ${S.demo?'readonly':''} class="${g&&!digits(a.hs).length&&S.ui.seen.buyer?'dkHl':''}"> <span id="hsC" style="font-size:13px;color:#5b6676">${digits(a.hs).length}/10</span></div>
  <div class="dkPaper" style="background:#fff;box-shadow:none;border:1px solid #d3dae3;color:#1b2430;padding:10px"><b style="font:700 14px 'Pixelify Sans'">${DT('Spec sheet','Ficha técnica')}</b><p style="margin:4px 0 0;font-size:13.5px"><i>${esc(P.latin)}</i> · ${esc(DT(...P.spec))}</p>${SIM()==='mix'?`<p style="margin:2px 0 0;font-size:12px;color:#5b6676">${esc(P.spec[1])}</p>`:''}</div>
  <div><label>${DT('Shipping date','Fecha de despacho')}</label><div class="dkDec" role="radiogroup">
   <label><input type="radio" name="dec" value="ontime" ${a.dec==='ontime'?'checked':''} ${S.demo?'disabled':''}> ${L(`Keep ${fd(c.order.ship)}`,`Mantener el ${fd(c.order.ship)}`)}</label>
   <label><input type="radio" name="dec" value="reschedule" ${a.dec==='reschedule'?'checked':''} ${S.demo?'disabled':''}> ${L('Reschedule to','Reprogramar para el')} <input type="date" id="nsI" min="${c.order.ship}" value="${esc(a.newShip)}" ${S.demo?'readonly':''} style="font-size:15px;padding:4px 6px;width:auto"></label></div>
   <p style="font-size:12.5px;color:#5b6676;margin:4px 0 0">${L('Tip: the plan board shows when the company will be ready.','Pista: el tablero de pendientes muestra cuándo queda lista la empresa.')}</p></div></div>`}

/* ---------- the whole workstation ---------- */
export function vDesk0(){const S=st(),c=S.c,u=S.ui,dm=!!S.demo,unread=mails(S).filter(m=>!u.seen[m.id]&&m.id!=='news').length;
 const objs=[['folder',L('Company file','Carpeta de la empresa'),ICO.folder],['book',L('Tariff book','Libro del Arancel'),ICO.book],['plan',L('Plan board','Tablero de pendientes'),ICO.plan],['phone',L('Phone','Teléfono'),ICO.phone]];
 const apps=[['mail',L('Mail','Correo'),'#1f6fd1',unread],['dian','DIAN',PORTALS.dian.color],['vuce','VUCE',PORTALS.vuce.color],['ica','ICA',PORTALS.ica.color],['ship',L('Shipment file','Expediente del envío'),'#5a3d8a']];
 const tip=juanTip(S)||['',''];
 const chip=S.tour?L('Induction · day 1','Inducción · día 1'):S.mode==='chain'?L('Full chain · stage 1 of 9','Cadena completa · etapa 1 de 9'):dm?L('Solution · step','Solución · paso')+` ${S.demo.i+1}/${S.demo.n}`:L('Practice · case','Práctica · caso')+` ${chainData().idx+1}`;
 const arrive=!dm&&!u.arrived;
 app.innerHTML=CSS+DCSS+`<main class="cz dkRoom ${dm||S.tour?'demo':''}">
 <div class="dkScene ${store.sceneBig?'big':''}"><div class="dkView"><canvas class="farmlive" aria-hidden="true"></canvas></div>${sceneBtn()}
  <div class="dkPlaque czTop"><button class="dkIco" id="czBk" aria-label="${dm?L('Exit the solution','Salir de la solución'):L('Exit (the case is lost)','Salir (se pierde el caso)')}" title="${dm?L('Exit the solution','Salir de la solución'):L('Exit','Salir')}">‹</button>
   <span class="role"><b>${L('Foreign Trade Assistant','Asistente de comercio exterior')}</b><small>${esc(COMPANY0.name)} · <span class="chip">${chip}</span></small></span><span class="sp"></span>
   <span class="dkClock" title="${L('Office time','Hora en la oficina')}">${clock(u.min)}</span><span class="dkShip">${L('Ships','Despacho')}<b>${fd(c.order.ship)}</b></span>
   <button class="dkIco" id="czGuide" title="${L('Rules','Reglas')}" aria-label="${L('Rules','Reglas')}">${svgIcon('guide')}</button><button class="dkIco" id="czHelp" title="${L('How to play','Cómo se juega')}" aria-label="${L('How to play','Cómo se juega')}">?</button></div>
  ${juanSay(tip,dm,dm||S.tour)}
 </div>
 <div class="dkSwitch" role="tablist"><button class="${u.pane==='desk'?'btn':'btn2'}" data-pane="desk">🗂 ${L('Desk','Escritorio')}</button><button class="${u.pane==='pc'?'btn':'btn2'}" data-pane="pc">🖥 ${L('Computer','Computador')}${unread?` (${unread})`:''}</button></div>
 <div class="dkWs" data-pane="${u.pane}">
  <section class="dkDesk" aria-label="${L('Desk','Escritorio')}"><div class="dkObjs">${objs.map(([k,n,ic])=>`<button class="dkObj ${u.doc===k?'on':''}" data-obj="${k}">${ic}<span>${n}</span></button>`).join('')}</div>
   ${u.doc==='folder'?viewFolder(S):u.doc==='book'?viewBook(S):u.doc==='plan'?viewPlan(S):`<div class="dkPaper" style="max-width:520px"><h3>${L('Your desk','Tu escritorio')}</h3><p class="dkHint" style="font-size:14px">${L('Everything you need is here: the company file, the tariff book, the plan board and the phone. Pick something up to start, or open the mail on the computer.','Aquí tienes todo: la carpeta de la empresa, el libro del Arancel, el tablero de pendientes y el teléfono. Toma algo para empezar, o abre el correo en el computador.')}</p></div>`}</section>
  <section class="dkPc" aria-label="${L('Computer','Computador')}"><div class="dkMon"><div class="dkScreen"><div class="dkBar" role="tablist">${apps.map(([k,n,col,b])=>`<button class="dkApp ${u.app===k?'on':''}" style="--ac:${col}" data-app="${k}" role="tab" aria-selected="${u.app===k}"><i></i>${esc(n)}${b?`<span class="bd">${b}</span>`:''}</button>`).join('')}</div>
   <div class="dkWin">${u.app==='mail'?appMail(S):u.app==='ship'?appShip(S):appPortal(S,u.app)}</div></div></div></section>
 </div>
 <div class="dkTray" ${dm?'hidden':''} ${S.tour?'data-tour':''}>
  <div style="flex:1;min-width:240px"><div class="dkSteps">${steps(S).map(([k,n,y])=>`<span class="${y?'y':''}">${T(n)}</span>`).join('')}</div><div class="dkNow" style="margin-top:4px">${nowLine(S)}</div></div>
  <button class="dkSeal" id="seal" ${allDone(S)&&!dm?'':'disabled'}>${L('STAMP · CLOSE FILE','SELLAR · CERRAR EXPEDIENTE')}</button></div>
 </main>${arrive?`<div class="dkArrive" id="dkArr" role="dialog" aria-label="${L('Stage 1','Etapa 1')}"><div class="dkArrIn"><canvas class="farmlive" aria-hidden="true"></canvas>
  <div class="dkArrCap"><span class="k">${L('STAGE 1','ETAPA 1')}</span><h1>${L('Before exporting','Antes de exportar')}</h1><p>${esc(COMPANY0.name)} · ${esc(COMPANY0.farm)}, ${esc(COMPANY0.town)}</p><p class="t">${fmtDay(c.base)} · 08:00</p><small>${L('Tap to start','Toca para empezar')}</small></div></div></div>`:''}`;
 if(arrive)arrival(S);
 setTimeout(mountFarmLive,0);wire(S)}

/* the arrival card: the office, the role and the day; then Juan calls */
const DAYS=[['Sunday','domingo'],['Monday','lunes'],['Tuesday','martes'],['Wednesday','miércoles'],['Thursday','jueves'],['Friday','viernes'],['Saturday','sábado']];
function fmtDay(ymd){const d=new Date(ymd+'T00:00:00Z');return T(DAYS[d.getUTCDay()])+' '+fd(ymd)}
function arrival(S){const el=document.getElementById('dkArr');if(!el)return;let done=false;
 const go=()=>{if(done)return;done=true;S.ui.arrived=true;el.classList.add('out');setTimeout(()=>{el.remove();ringPhone()},store.RM?50:380)};
 narrate(['Stage 1. Before exporting.','Etapa 1. Antes de exportar.']);el.onclick=go;el.tabIndex=-1;el.focus({preventScroll:true});el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '||e.key==='Escape'){e.preventDefault();e.stopPropagation();go()}};
 setTimeout(go,store.RM?700:2600)}

/* ---------- events ---------- */
function wire(S){const c=S.c,u=S.ui,on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('czBk',()=>{if(S.tour){quitTour(S);return}if(S.demo){S.demo=null;S.screen=S.demoFrom||'hub';if(S.keep){S.g=S.keep.g;S.ans=S.keep.ans;S.ui=S.keep.ui}render();return}A.select();modal(`<h2>${L('Leave this case?','¿Salir de este caso?')}</h2><p>${L('The case is not saved. You can start a new one any time.','El caso no se guarda. Puedes empezar otro cuando quieras.')}</p>`,L('Leave','Salir'),()=>{endTour(S);S.screen='hub';render()},L('Stay','Quedarme'))});
 document.querySelectorAll('[data-pane]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{u.pane=b.dataset.pane;A.select();render()}});
 document.querySelectorAll('[data-obj]').forEach(b=>b.onclick=()=>{const k=b.dataset.obj;if(k==='phone'){callJuan(S);return}u.doc=u.doc===k?null:k;if(k==='folder'){u.seen.folder=true;spend(S,2)}A.paper();render();if(u.doc==='folder')watchCards()});
 document.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>{u.app=b.dataset.app;u.msg=null;if(u.app==='mail'){u.mail=null;u.reply=false}A.tick();render()});
 document.querySelectorAll('[data-mail]').forEach(b=>b.onclick=()=>{u.mail=b.dataset.mail;if(!u.seen[u.mail])spend(S,2);u.seen[u.mail]=true;A.paper();render()});
 on('mBack',()=>{u.mail=null;u.reply=false;render()});on('mReply',()=>{u.reply=true;render();const t=document.getElementById('em');if(t)t.focus()});
 document.querySelectorAll('.dkQ input').forEach(r=>r.onchange=()=>{S.ans.q[r.name.slice(2)]=+r.value;A.tick();refresh(S)});
 const em=document.getElementById('em');if(em&&!S.demo){let lastT=0;em.oninput=()=>{S.ans.email=em.value;const n=wc(em.value);document.getElementById('wc').textContent=`${n} ${L('words','palabras')}${n<25?' · '+L('at least 25','mínimo 25'):''}`;const t=performance.now();if(t-lastT>90){lastT=t;try{A.tick()}catch(e){}}refresh(S)}}
 document.querySelectorAll('[data-kit]').forEach(b=>b.onclick=()=>{const [k,j]=b.dataset.kit.split(':');S.ui.kit=S.ui.kit||{};S.ui.kit[k]=+j;
  S.ans.email=kitEmail(emailKit(S.c,chainData().name,elOf(S)),S.ui.kit);S.ans.emailHelp=true;A.tick();
  b.parentElement.querySelectorAll('.kOpt').forEach(x=>x.classList.toggle('on',x===b));const t=document.getElementById('em');if(t)t.value=S.ans.email;const w=document.getElementById('wc');if(w)w.textContent=`${wc(S.ans.email)} ${L('words','palabras')}`;
  const pv=document.querySelector('.kPrev .say');if(pv)pv.dataset.say=S.ans.email;spend(S,1);refresh(S);
  const nx=b.closest('.kRow').nextElementSibling;if(nx&&nx.classList.contains('kRow')&&!nx.querySelector('.kOpt.on'))nx.scrollIntoView({block:'nearest',behavior:store.RM?'auto':'smooth'})});
 document.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>{const on=b.dataset.help==='1';S.ui.help=on;S.ui.free=false;const C=chainData();C.emailHelp=on;saveG();A.select();render()});
 on('kFree',()=>{S.ui.free=true;S.ui.help=false;A.select();render();const t=document.getElementById('em');if(t)t.focus()});
 document.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{const t=document.getElementById('em');if(!t)return;const ins=(elOf(S)==='es'?CHIPS_ES:CHIPS)[+b.dataset.chip],s=t.selectionStart??t.value.length,e=t.selectionEnd??s,pre=t.value.slice(0,s),sep=pre&&!/[\s\n]$/.test(pre)?' ':'';t.value=pre+sep+ins+t.value.slice(e);const p=(pre+sep+ins).length;t.focus();t.setSelectionRange(p,p);t.dispatchEvent(new Event('input'))});
 document.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>{const [lv,v]=b.dataset.bk.split(':');u.book=u.book.slice(0,+lv);u.book[+lv]=v;spend(S,1);A.paper();render()});
 document.querySelectorAll('[data-bkup]').forEach(b=>b.onclick=()=>{u.book=u.book.slice(0,+b.dataset.bkup);render()});
 const hs=document.getElementById('hsI');if(hs&&!S.demo)hs.oninput=()=>{const d=digits(hs.value).slice(0,10);hs.value=fmtHs(d);try{hs.setSelectionRange(hs.value.length,hs.value.length)}catch(e){}S.ans.hs=hs.value;document.getElementById('hsC').textContent=`${digits(S.ans.hs).length}/10`;refresh(S)};
 document.querySelectorAll('input[name=dec]').forEach(r=>r.onchange=()=>{S.ans.dec=r.value;if(r.value==='ontime')S.ans.newShip='';A.tick();render()});
 const ns=document.getElementById('nsI');if(ns&&!S.demo)ns.onchange=()=>{S.ans.newShip=ns.value;S.ans.dec='reschedule';A.tick();render()};
 document.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>fileProc(S,b.dataset.file));
 document.querySelectorAll('[data-unfile]').forEach(b=>b.onclick=()=>{const id=b.dataset.unfile;S.ans.filed=S.ans.filed.filter(x=>x!==id);u.msg=null;A.select();render()});
 document.querySelectorAll('.zv[data-f]').forEach(b=>b.onclick=e=>{if(S.demo)return;e.stopPropagation();openPop(S,b)});
 on('seal',()=>seal());
 on('czGuide',()=>rulesModal());on('czHelp',()=>helpModal());
 if(S.demo){spotlight(S);demoAuto(S)}else if(S.tour)tourShow(S);else clearSpot()
 if(u.doc==='folder')watchCards()}
/* "all cards seen": the folder was open long enough to scroll through the documents, or they all fit */
function watchCards(){const S=st();if(S.ui.seen.allCards)return;const last=document.querySelector('.dkCard[data-card="ponal"]');if(!last)return;
 const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){S.ui.seen.allCards=true;io.disconnect();refresh(S)}},{threshold:.3});io.observe(last)}
function refresh(S){if(S.tour)tourCheck(S);const all=allDone(S),b=document.getElementById('seal');if(b)b.disabled=!all||!!S.demo;const st2=document.querySelector('.dkSteps');if(st2)st2.innerHTML=steps(S).map(([k,n,y])=>`<span class="${y?'y':''}">${T(n)}</span>`).join('');const n=document.querySelector('.dkNow');if(n)n.innerHTML=nowLine(S)}

function openPop(S,btn){document.querySelectorAll('.dkPop').forEach(x=>x.remove());const key=btn.dataset.f,cur=S.ans.flags[key];
 const r=btn.getBoundingClientRect(),p=document.createElement('div');p.className='dkPop';p.setAttribute('role','menu');
 p.innerHTML=`<b>${L('What is wrong with this value?','¿Qué tiene este dato?')}</b>${ISSUES.map(([k,n])=>`<button role="menuitem" data-is="${k}" class="${cur===k?'btn':'btn2'}">${esc(T(n))}</button>`).join('')}${cur?`<button role="menuitem" data-is="" class="btn2">${L('Remove the mark','Quitar la marca')}</button>`:''}<button role="menuitem" data-is="x" class="btn2">${L('Cancel','Cancelar')}</button>`;
 document.body.appendChild(p);const w=p.offsetWidth,h=p.offsetHeight;p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+'px';p.style.top=(r.bottom+h+8<innerHeight?r.bottom+6:Math.max(8,r.top-h-6))+'px';
 const close=()=>{p.remove();document.removeEventListener('pointerdown',out,true);document.removeEventListener('keydown',esc2,true)};
 const out=e=>{if(!p.contains(e.target))close()},esc2=e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();close();btn.focus()}};
 document.addEventListener('pointerdown',out,true);document.addEventListener('keydown',esc2,true);
 p.querySelectorAll('[data-is]').forEach(b=>b.onclick=()=>{const v=b.dataset.is;close();if(v==='x')return;if(v)S.ans.flags[key]=v;else delete S.ans.flags[key];spend(S,1);v?A.bad():A.tick();render();
  const nb=document.querySelector(`.zv[data-f="${key}"]`);if(nb)nb.focus()});
 const f=p.querySelector('button');if(f)f.focus()}

function fileProc(S,id){const c=S.c,u=S.ui,blk=blockedBy(id,defectFixes(c),S.ans.filed);
 if(blk){u.msg={app:PROCS[id].app,t:blk==='sigRenew'?L('<b>Rejected:</b> the digital signature certificate is expired, so nothing can be signed in the VUCE. Renew the certificate first.','<b>Rechazado:</b> el certificado de firma digital está vencido, así que no se puede firmar nada en la VUCE. Renueva primero el certificado.'):L('<b>Rejected:</b> the company has no VUCE user account yet. Register the company in the VUCE first.','<b>Rechazado:</b> la empresa todavía no tiene usuario en la VUCE. Registra primero la empresa en la VUCE.')};A.bad();spend(S,3);render();return}
 if(S.ans.filed.includes(id))return;S.ans.filed.push(id);u.msg=null;u.rec[id]=u.rec[id]||((PROCS[id].app==='dian'?'1180':PROCS[id].app==='ica'?'ICA':'VUCE')+'-'+(2026000+Math.floor(Math.random()*9000)));
 spend(S,12);try{A.stamp()}catch(e){A.good()}toast(L('Filed. The receipt is on your plan board.','Radicado. El comprobante quedó en tu tablero de pendientes.'));render()}

function callJuan(S){const u=S.ui;A.phone();spend(S,3);const n=steps(S).find(x=>!x[2]);if(n)u.hints++;
 const H=CALL0;
 const t=n?H[n[0]]:H.done;
 modal(`<div class="dkCall"><span class="czAv" aria-hidden="true">${sp('boss',4)}</span><div><h2 style="margin:0 0 6px">${L('Call with Juan','Llamada con Juan')}</h2><p style="margin:0">«${esc(T(t))}» ${sayBtn(T(t))}${sayEn(t[0])}</p></div></div>`,L('Hang up','Colgar'))}

/* the call that opens the day */
/* only on this desk: leaving before the call must not ring with the case of another stage */
export function ringPhone(){const S=st();if(!S.c||S.demo||S.tour||S.screen!=='desk'||S.stg!==1||!S.c.order)return;const c=S.c,P=productOf(c),g=c.guided&&S.mode==='practice';try{A.phone()}catch(e){}
 const t=g?P2(`Good morning! I'm Juan, the export manager. Miami wants ${P.name[0].toLowerCase()} for ${fd(c.order.ship)}. Your job today: make sure we can really ship it. Start with the mail on your computer. Anything you need, pick up the phone.`,`¡Buenos días! Soy Juan, el gerente de exportaciones. Miami quiere ${P.name[1].toLowerCase()} para el ${fd(c.order.ship)}. Tu trabajo hoy: asegurarte de que de verdad podemos despacharlo. Empieza por el correo del computador. Si necesitas algo, levanta el teléfono.`)
  :P2(`New order from ${c.buyer.city}: ${P.name[0].toLowerCase()}, shipping ${fd(c.order.ship)}. Check everything before we say yes.`,`Pedido nuevo de ${c.buyer.city}: ${P.name[1].toLowerCase()}, despacho el ${fd(c.order.ship)}. Revisa todo antes de decir que sí.`);
 modal(`<div class="dkCall"><span class="czAv" aria-hidden="true">${sp('boss',4)}</span><div><h2 style="margin:0 0 6px">📞 ${L('Juan is calling','Llama Juan')}</h2><p style="margin:0">«${esc(T(t))}» ${sayBtn(T(t))}${sayEn(t[0])}</p></div></div>`,L('Get to work','A trabajar'))}

function helpModal(){A.select();modal(`<h2>${L('How this job works','Cómo funciona este trabajo')}</h2><ol style="text-align:left;line-height:1.5">
 <li>${L('<b>Mail</b> (computer): read the order and Juan\'s note.','<b>Correo</b> (computador): lee el pedido y la nota de Juan.')}</li>
 <li>${L('<b>Tariff book</b> (desk): find the line; type the 10 digits in the <b>shipment file</b>.','<b>Libro del Arancel</b> (escritorio): busca la línea y escribe los 10 dígitos en el <b>expediente del envío</b>.')}</li>
 <li>${L('<b>Company file</b> (desk): tap any wrong value and say what is wrong.','<b>Carpeta</b> (escritorio): toca el dato que esté mal y di qué tiene.')}</li>
 <li>${L('<b>Portals</b> (computer): file the procedure for each problem. The <b>plan board</b> shows when the company will be ready.','<b>Portales</b> (computador): radica el trámite de cada problema. El <b>tablero</b> muestra cuándo queda lista la empresa.')}</li>
 <li>${EL()==='es'?L('<b>Mail</b>: answer the buyer. Then decide the shipping date and <b>stamp</b> the file.','<b>Correo</b>: contesta al comprador. Luego decide la fecha de despacho y <b>sella</b> el expediente.'):L('<b>Mail</b>: answer the buyer in English. Then decide the shipping date and <b>stamp</b> the file.','<b>Correo</b>: contesta al comprador en inglés. Luego decide la fecha de despacho y <b>sella</b> el expediente.')}</li></ol>
 <p style="text-align:left;font-size:14px">${L('Stuck? Pick up the <b>phone</b>: Juan gives you a hint.','¿Atascado? Levanta el <b>teléfono</b>: Juan te da una pista.')}</p>`,L('Got it','Entendido'))}

/* ---------- "See the solution": the same workstation, filled step by step ---------- */
export const NCSS0=1;const NCSS=`<style>.nS{cursor:pointer;border-radius:3px;padding:0 1px;transition:background .15s}.nS:hover{text-decoration:underline dotted}.nS.cur{background:#f2b84b;color:#15131b}#dkHole{position:fixed;z-index:55;pointer-events:none;border:3px solid var(--gold);border-radius:10px;box-shadow:0 0 0 200vmax rgba(10,8,14,.62);transition:left .25s,top .25s,width .25s,height .25s}
#dkHole.do{box-shadow:0 0 0 4px rgba(10,8,14,.45),0 0 0 200vmax rgba(10,8,14,.16);border-width:4px}.dkNarr.top{bottom:auto!important;top:calc(8px + env(safe-area-inset-top))}.dkNarr.min .tDay,.dkNarr.min .nKeys{display:none}.nDock{font-weight:700}.dkNarr.min .nDock{transform:none}
html.calm #dkHole{transition:none}
html:not(.calm) #dkHole{animation:holeP 1.8s ease-in-out infinite}@keyframes holeP{50%{border-color:#fff3c4}}
.dkRoom.demo{padding-bottom:260px}
.dkNarr{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:58;width:min(980px,calc(100% - 16px));background:var(--panel);color:var(--ink);border:4px solid #0d0c11;box-shadow:0 8px 0 #0d0c11;border-radius:12px;padding:10px 14px 12px}
.nTop{display:flex;align-items:center;gap:10px;margin-bottom:6px}.nPh{display:flex;gap:4px;flex-wrap:wrap;list-style:none;margin:0;padding:0;flex:1}
.nPh li{font:500 12.5px 'Pixelify Sans';padding:2px 9px;border-radius:99px;background:var(--wall2);color:var(--soft);border:1px solid var(--line)}
.nPh li.done{color:var(--ink)}.nPh li.done:before{content:'✓ ';color:var(--ok)}.nPh li.on{background:var(--gold);color:#15131b;border-color:#0d0c11}
.nCount{font:500 15px 'Pixelify Sans';color:var(--soft)}
.sayEn{font:700 11px Inter!important;width:auto!important;min-width:30px;padding:0 6px!important;border-radius:99px!important;margin-left:4px}
.nNar{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:0 10px;border-radius:8px;background:var(--wall2);color:var(--soft);font:600 13px Inter;border:1px solid var(--line)}.nNar.on{color:var(--ink)}
.nMin{all:unset;cursor:pointer;width:30px;height:28px;display:grid;place-items:center;border-radius:6px;background:var(--wall2);color:var(--ink);font-size:15px}.dkNarr.min .nMin{transform:rotate(180deg)}
.dkNarr.min .nAv,.dkNarr.min .nTx p,.dkNarr.min .nSrc,.dkNarr.min .tDef,.dkNarr.min .tCk{display:none}.dkNarr.min .nTx h3{font-size:17px;margin-bottom:4px}
.nBody{display:flex;gap:12px;align-items:flex-start}.nAv{flex:none;width:54px;height:66px;display:grid;place-items:end center;overflow:hidden}.nAv svg{width:54px;height:auto;image-rendering:pixelated}
.nTx{flex:1;min-width:0}.nTx h3{margin:0 0 6px;font:500 22px 'Pixelify Sans';color:var(--gold)}
.nKeys{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}.nKeys span{font:700 13.5px Inter;padding:4px 10px;border-radius:6px;background:var(--paper);color:#2a241c;border:2px solid #0d0c11}
.nTx p{margin:0 0 4px;font-size:15px;line-height:1.45}.nSrc{display:block;font-size:12px;color:var(--soft)}
.nBtns{display:flex;gap:8px;align-items:center;margin-top:8px}.dkNarr .lg{display:inline}.nBtns button{min-height:40px}.nHint{font:600 12px 'IBM Plex Mono';color:var(--soft)}
@media(max-width:700px){.dkNarr .lg{display:none}.nAv,.nHint{display:none}.nPh li:not(.on){display:none}.nTx h3{font-size:18px}.nTx p{font-size:14px}.dkRoom.demo{padding-bottom:300px}}
</style>`;
const PHASES=[['order',P2('Order','Pedido')],['hs',P2('Tariff','Arancel')],['file',P2('Company file','Expediente')],['plan',P2('Plan','Plan')],['mail',P2('Email','Correo')],['date',P2('Date','Fecha')]];
const K=(en,es)=>P2(en,es);
function demoSteps(c){const P=productOf(c),E=expected(c),pa=perfectAnswers(c,EL()),D=c.defects;const s=[];const iss=k=>(ISSUES.find(i=>i[0]===k)||[0,P2('','')])[1];
 const hd=P.code.slice(0,2)+'.'+P.code.slice(2,4),ship=fd(c.order.ship);
 s.push({ph:'order',ti:P2('Read the order','Leer el pedido'),ui:{app:'mail',mail:'buyer',doc:null},seen:'buyer',tg:'.dkRead [data-p="1"]',src:null,
  keys:[K(`Buyer: ${c.buyer.co}`,`Comprador: ${c.buyer.co}`),K(`${P.name[0]} · ${c.order.boxes} boxes`,`${P.name[1]} · ${c.order.boxes} cajas`),K(`Ships ${ship}`,`Despacho ${ship}`)],
  t:P2(`Everything today is checked against the shipping date: ${ship}.`,`Todo lo de hoy se revisa contra la fecha de despacho: ${ship}.`)});
 s.push({ph:'hs',ti:P2('Find the line in the tariff','Buscar la línea en el Arancel'),ui:{doc:'book',book:['II','06',hd]},tg:`.dkLine[data-code="${P.code}"]`,src:'hs',
  keys:[K('Section II · vegetable products','Sección II · reino vegetal'),K('Chapter 06 · floriculture','Capítulo 06 · floricultura'),K(`Heading ${hd}`,`Partida ${hd}`)],
  t:P2(P.spec[0],P.spec[1])});
 s.push({ph:'hs',ti:P2('Type the subheading','Escribir la subpartida'),ui:{app:'ship'},fill:a=>{a.hs=P.code},tg:'#hsI',src:'hs',
  keys:[K(P.code,P.code),K('6 HS + 2 NANDINA + 2 national','6 SA + 2 NANDINA + 2 nacionales')],
  t:P2('The 10 digits go in the shipment file; every later document repeats them.','Los 10 dígitos van al expediente del envío; todos los documentos siguientes los repiten.')});
 if(!D.length)s.push({ph:'file',ti:P2('Review the company file','Revisar el expediente'),ui:{doc:'folder'},tg:'.dkCards',src:'decision',
  keys:[K('In force on the shipping date','Vigente en la fecha de despacho'),K('Same company, farm and representative','Misma empresa, finca y representante'),K('Nothing to file','Nada que radicar')],
  t:P2('Every document is in force on the shipping date and matches the company. Marking a correct value would be a false alarm.','Todos los documentos están vigentes en la fecha de despacho y coinciden con la empresa. Marcar un dato correcto sería una falsa alarma.')});
 for(const [k,d] of D){const df=CARDS0[k].defects[d],f=df.fields[0],pr=PROCS[df.fix],rule=RULE_OF[k],dep=pr.needs?T(PROCS[pr.needs].t):'';
  s.push({ph:'file',ti:P2(`Spot the problem: ${CARDS0[k].t[0]}`,`Encontrar el problema: ${CARDS0[k].t[1]}`),ui:{doc:'folder'},fill:a=>{a.flags[k+'.'+f]=df.status},tg:`.zv[data-f="${k}.${f}"]`,src:rule,
   keys:[K(CARDS0[k].t[0],CARDS0[k].t[1]),K(`⚑ ${iss(df.status)[0]}`,`⚑ ${iss(df.status)[1]}`),...(df.status==='expired'?[K(`Before ${ship}`,`Antes del ${ship}`)]:[])],
   t:WHY0[rule]});
  s.push({ph:'file',ti:P2(`File the fix in the ${pr.app.toUpperCase()}`,`Radicar la corrección en ${pr.app==='dian'?'la DIAN':pr.app==='ica'?'el ICA':'la VUCE'}`),ui:{app:pr.app},fill:a=>{a.filed.push(df.fix)},tg:`.dkProc[data-proc="${df.fix}"]`,src:'plan',
   keys:[K(pr.t[0],pr.t[1]),K(pr.days?`${pr.days} business days`:'Same day',pr.days?`${pr.days} días hábiles`:'El mismo día'),...(dep?[K(`Needs first: ${dep}`,`Necesita antes: ${dep}`)]:[])],
   t:P2('Each problem has its own procedure, in its own portal. Distractors look similar but fix nothing.','Cada problema tiene su trámite, en su portal. Los distractores se parecen pero no corrigen nada.')})}
 if(D.length)s.push({ph:'plan',ti:P2('Check the plan','Mirar el plan'),ui:{doc:'plan'},tg:'.dkVerdict',src:'plan',
  keys:[K(`Ready ${fd(E.ready)}`,`Lista ${fd(E.ready)}`),K(`Ships ${ship}`,`Despacho ${ship}`),E.resched?K('Late → reschedule','Tarde → reprogramar'):K('In time → keep the date','A tiempo → mantener la fecha')],
  t:P2('Business days only: weekends and Colombian holidays do not count.','Solo días hábiles: los fines de semana y los festivos de Colombia no cuentan.')});
 s.push({ph:'mail',ti:P2("Answer the buyer's questions","Contestar las preguntas del comprador"),ui:{app:'mail',mail:'buyer'},fill:a=>{for(const q of c.qs)a.q[q]=Q0[q].a},tg:'.dkQ',src:c.qs[0],
  keys:c.qs.map(q=>({inspect:K('Inspection at the first U.S. port','Inspección en el primer puerto de EE. UU.'),origin:K('Certification of origin, no official form','Certificación de origen, sin formato oficial'),brief:K('Check the tariff date and source','Revisar la fecha y la fuente del arancel')})[q]||K(q,q)),
  t:P2('Each answer comes from a rule with its source, not from an opinion.','Cada respuesta sale de una regla con su fuente, no de una opinión.')});
 s.push({ph:'mail',ti:EL()==='es'?P2('Write the reply','Escribir la respuesta'):P2('Write the reply in English','Escribir la respuesta en inglés'),ui:{app:'mail',reply:true},fill:a=>{a.email=pa.email},tg:'#em',src:'email',
  keys:[K('Greeting','Saludo'),K('Subheading','Subpartida'),K('Pending + realistic date','Pendientes + fecha realista'),K('Answers','Respuestas'),K('Closing','Despedida')],
  t:P2('A professional reply says what is pending and when it will be ready, so the buyer can plan.','Una respuesta profesional dice qué falta y cuándo queda listo, para que el comprador pueda planear.')});
 s.push({ph:'date',ti:P2('Decide the shipping date','Decidir la fecha de despacho'),ui:{app:'ship'},fill:a=>{a.dec=pa.dec;a.newShip=pa.newShip||''},tg:'.dkDec',src:'decision',
  keys:E.resched?[K(`Reschedule → ${fd(E.ready)}`,`Reprogramar → ${fd(E.ready)}`),K('Not before the company is ready','No antes de que la empresa esté lista')]:[K(`Keep ${ship}`,`Mantener el ${ship}`),K('Everything ready in time','Todo listo a tiempo')],
  t:E.resched?P2('Shipping before the company is ready means a lost booking and a buyer who finds out at the last minute.','Despachar antes de estar listos es perder la reserva y que el comprador se entere a última hora.'):P2('No reason to move the date: the company is ready before the shipment.','No hay razón para mover la fecha: la empresa queda lista antes del despacho.')});
 return s}
export const demoLine=st=>[`${st.ti[0]}. ${st.t[0]}`,`${st.ti[1]}. ${st.t[1]}`];
export {demoSteps};
export function startDemo(S,from){S.demo={i:0,n:demoSteps(S.c).length,auto:false};S.demoFrom=from||'hub';applyDemo(S)}
function applyDemo(S){const s=demoSteps(S.c),a=emptyAns(),u=newUi(S.c);for(let j=0;j<=S.demo.i;j++){if(s[j].fill)s[j].fill(a);Object.assign(u,s[j].ui);if(s[j].seen)u.seen[s[j].seen]=true}
 const cur=s[S.demo.i];u.seen.folder=true;u.seen.allCards=true;u.seen.buyer=true;u.arrived=true;u.pane=cur.ui.app?'pc':'desk';for(const id of a.filed)u.rec[id]=(PROCS[id].app.toUpperCase())+'-2026'+(1000+a.filed.indexOf(id));
 S.ans=a;S.ui=u;S.demoStep=cur;S.demoText=T(cur.ti)}
/* the narration panel of the solution: phase, step, keywords, one sentence and its source */
function narration(S){const st=S.demoStep,i=S.demo.i,n=S.demo.n,ph=PHASES.findIndex(x=>x[0]===st.ph);
 return `<div class="dkNarr" role="region" aria-label="${L('Solution, step by step','Solución paso a paso')}">
 <div class="nTop"><ol class="nPh">${PHASES.map(([k,t],j)=>`<li class="${j<ph?'done':j===ph?'on':''}">${esc(T(t))}</li>`).join('')}</ol><span class="nCount">${L('Step','Paso')} ${i+1}/${n}</span><button class="nMin" id="nMin" aria-label="${L('Show more or less','Mostrar más o menos')}">▾</button></div>
 <div class="nBody"><span class="nAv" aria-hidden="true">${sp('boss',4)}</span><div class="nTx"><h3>${nspOne(T(st.ti),T(st.ti)+'.')}</h3><div class="nKeys">${st.keys.map(k=>`<span>${esc(T(k))}</span>`).join('')}${sayEn(st.keys.map(k=>k[0]).join('. '))}</div>
  <p>${nsp(T(st.t))} ${sayBtn(T(st.t))}${sayEn(st.t[0])}</p>${st.src&&SRC0[st.src]?`<small class="nSrc">${L('Source','Fuente')}: ${esc(T(SRC0[st.src]))}</small>`:''}</div></div>
 <div class="nBtns"><button class="btn2" id="dQuit" title="Esc">✕<span class="lg"> ${L('Exit','Salir')}</span></button><button class="btn2" id="dPrev" ${i?'':'disabled'} aria-label="${L('Back','Atrás')}">‹<span class="lg"> ${L('Back','Atrás')}</span></button><button class="btn2" id="dAuto" aria-pressed="${S.demo.auto}">${S.demo.auto?'❚❚':'▶'}<span class="lg"> ${S.demo.auto?L('Pause','Pausa'):L('Auto','Automático')}</span></button><span class="z-sp" style="flex:1"></span><span class="nHint">← →</span>${narrBtn()}<button class="btn" id="dNext">${i<n-1?L('Next','Siguiente'):L('Finish','Terminar')} ›</button></div></div>`}
/* the spotlight: everything darkens except what is being explained */
let spotTok=0;
function wireNarr(S){const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};wireNarrBtn();
 if(S.demo&&S.demo.spoken!==S.demo.i){S.demo.spoken=S.demo.i;narrate(demoLine(S.demoStep))}
 on('nMin',()=>{const n=document.querySelector('.dkNarr');if(n)n.classList.toggle('min')});
 on('dQuit',()=>{const b=document.getElementById('czBk');if(b)b.click()});on('dNext',()=>{S.demo.auto=false;demoGo(S,1)});on('dPrev',()=>{S.demo.auto=false;demoGo(S,-1)});on('dAuto',()=>{S.demo.auto=!S.demo.auto;render()})}
/* the spotlight: everything darkens except what is being explained; the panel lives at page level */
/* the guide panel: the student can fold it or move it to the top, and it stays that way */
const GUIDE={min:null,top:null};let brought='';
const FIELD='input:not([type=hidden]):not([type=radio]):not([type=checkbox]),select,textarea';
const shown=e=>{if(!e||!e.isConnected)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1};
/* the part of an element that can really be seen: cut by every box that scrolls or clips around it */
function seenRect(e){const r=e.getBoundingClientRect();let x0=r.left,y0=r.top,x1=r.right,y1=r.bottom;
 for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p);if(/(auto|scroll|hidden|clip)/.test(o.overflowY+o.overflowX)){const q=p.getBoundingClientRect();x0=Math.max(x0,q.left);y0=Math.max(y0,q.top);x1=Math.min(x1,q.right);y1=Math.min(y1,q.bottom)}}
 return {left:x0,top:y0,right:x1,bottom:y1,ok:x1-x0>2&&y1-y0>2}}
/* in a long form the light goes to the box being filled, then to the next empty one, then to the button that sends it */
function pointAt(S,box){if(!S.tour||!box)return box;const free=innerHeight*.45;if(box.matches(FIELD)||box.getBoundingClientRect().height<free&&box.querySelectorAll(FIELD).length<3)return box;
 const act=document.activeElement,wrap=f=>f.closest('.box,.fixRow,.aCard,.kRow,label,td')||f;
 if(act&&act!==box&&box.contains(act)&&act.matches(FIELD)&&!act.disabled&&!act.readOnly)return wrap(act);
 const next=[...box.querySelectorAll(FIELD)].find(f=>!f.disabled&&!f.readOnly&&!String(f.value||'').trim()&&!f.dataset.opt&&!/vac[ií]o|empty|opcional|optional/i.test(f.placeholder||'')&&shown(f));if(next)return wrap(next);
 const btn=[...box.querySelectorAll('button[id^=send]')].find(b=>!b.disabled&&!b.classList.contains('on')&&shown(b));return btn||box}
/* the scene can be made big: on a phone it becomes wider than the screen and is travelled with the finger */
export const sceneBtn=()=>`<button type="button" class="dkBig" data-big="1" aria-pressed="${!!store.sceneBig}" aria-label="${L('Enlarge or shrink the scene','Ampliar o reducir la escena')}" title="${L('Enlarge or shrink the scene','Ampliar o reducir la escena')}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`;
if(typeof document!=='undefined'&&!window.__big){window.__big=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-big]');if(!b)return;e.stopPropagation();store.sceneBig=!store.sceneBig;const s=b.closest('.dkScene');s.classList.toggle('big',store.sceneBig);b.setAttribute('aria-pressed',store.sceneBig);const v=s.querySelector('.dkView');if(v)v.scrollLeft=store.sceneBig?(v.scrollWidth-v.clientWidth)*.4:0})}
/* Juan's message over the scene. It can be folded, and stays that way: only his face is left, with a mark when he says something new */
export function juanSay(tip,dm,hide){const G=store.G,txt=String(T(tip)).replace(/<[^>]+>/g,''),min=!!G.juanMin&&!dm,fresh=min&&store.juanRead!==txt;if(!min)store.juanRead=txt;
 return `<div class="dkJuan czJuan ${min?'min':''}" ${hide?'hidden':''}><button type="button" class="dkJsp" data-juan="1" aria-expanded="${!min}" aria-label="${min?L('Show what Juan says','Mostrar lo que dice Juan'):L('Hide what Juan says','Minimizar lo que dice Juan')}">${sp('boss',4)}${fresh?'<i class="jNew" aria-hidden="true">!</i>':''}</button><p role="status" aria-live="polite" ${min?'hidden':''}><button type="button" class="jMin" data-juan="1" title="${L('Minimise','Minimizar')}" aria-label="${L('Hide what Juan says','Minimizar lo que dice Juan')}">–</button><b>Juan</b> ${T(tip)} ${dm?'':sayBtn(txt)}${dm?'':sayEn(String(tip[0]).replace(/<[^>]+>/g,''))}</p></div>`}
if(typeof document!=='undefined'&&!window.__juanMin){window.__juanMin=1;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-juan]');if(!b)return;e.stopPropagation();const box=b.closest('.dkJuan'),min=!box.classList.contains('min');store.G.juanMin=min;saveG();
 box.classList.toggle('min',min);const p=box.querySelector('p'),f=box.querySelector('.dkJsp'),n=box.querySelector('.jNew');if(n)n.remove();p.hidden=min;f.setAttribute('aria-expanded',!min);f.setAttribute('aria-label',min?L('Show what Juan says','Mostrar lo que dice Juan'):L('Hide what Juan says','Minimizar lo que dice Juan'));
 if(min)f.focus({preventScroll:true})})}
/* the thing to look at is not on screen (another tab, another panel): the light shows the way back to it */
function wayTo(S){const st=(S.tour.steps||S.tour.base||[])[S.tour.i],at=S.tour.at||{},w=at[S.tour.i]||at[S.tour.i-1]||null,one=q=>[...document.querySelectorAll(q)].filter(shown).slice(0,1);
 if(st&&st.pane&&S.ui.pane!==st.pane){const b=one(`.dkSwitch [data-pane="${st.pane}"]`);if(b.length)return b}if(!w)return [];
 if(w.app&&S.ui.app!==w.app){const b=one(`.dkApp[data-app="${w.app}"]`);if(b.length)return b}if(w.mail&&S.ui.mail!==w.mail){const b=one(`.dkMail[data-mail="${w.mail}"],#mBack`);if(b.length)return b}
 if(w.doc&&S.ui.doc!==w.doc){const b=one(`.dkObj[data-obj="${w.doc}"]`);if(b.length)return b}return []}
export function spotOn(S,sel,html,wireFn){const tok=++spotTok;let hole=document.getElementById('dkHole');if(!hole){hole=document.createElement('div');hole.id='dkHole';hole.setAttribute('aria-hidden','true')}
 if(!hole.isConnected)document.body.appendChild(hole);let nb=document.getElementById('dkNarrBox');if(!nb){nb=document.createElement('div');nb.id='dkNarrBox';document.body.appendChild(nb)}nb.innerHTML=NCSS+html;if(wireFn)wireFn(S);
 const nar=nb.querySelector('.dkNarr'),find=()=>sel?[...document.querySelectorAll(sel)].filter(shown):[],step=S.tour?'t'+S.tour.i:'d'+(S.demo?S.demo.i:0),key=step+'|'+sel;
 if(nar){const t=nar.querySelector('.nTop'),mv=document.createElement('button');mv.className='nMin nDock';mv.id='nDock';mv.type='button';mv.title=L('Move the guide up or down','Mover la guía arriba o abajo');mv.setAttribute('aria-label',mv.title);mv.textContent='⇅';if(t)t.appendChild(mv);
  const paint=()=>{nar.classList.toggle('min',!!GUIDE.min);nar.classList.toggle('top',!!GUIDE.top);const r=document.querySelector('.dkRoom');if(r)r.style.paddingBottom=GUIDE.top?'40px':(nar.offsetHeight+40)+'px'};
  mv.onclick=()=>{GUIDE.top=!GUIDE.top;GUIDE.hand=true;paint()};const mn=document.getElementById('nMin');if(mn)mn.onclick=()=>{GUIDE.min=!GUIDE.min;paint()};
  if(brought.split('|')[0]!==step&&!GUIDE.hand)GUIDE.top=false;paint()}
 let els=find();if(!els.length)hole.style.display='none';
 const doing=!!(S.tour&&S.tour.doing);hole.classList.toggle('do',doing);
 /* the page is moved only when the step or the thing to do changes, never while the student types or scrolls */
 const free=()=>{const r=nar&&nar.getBoundingClientRect();return GUIDE.top?[r?r.bottom+8:70,innerHeight-10]:[70,r?r.top-10:innerHeight]};
 const bring=e=>{const act=document.activeElement;if(act&&act.matches&&act.matches(FIELD)&&act.value&&document.querySelector('.dkRoom')?.contains(act)&&S.tour&&key===brought)return;
  e.scrollIntoView({block:'nearest',inline:'nearest'});const r=e.getBoundingClientRect(),[y0,y1]=free();if(r.top<y0||r.bottom>y1)window.scrollBy({top:r.height>y1-y0?r.top-y0:(r.top+r.bottom)/2-(y0+y1)/2,behavior:'auto'});
  /* still covered: the guide goes to the other side by itself */
  if(nar&&!GUIDE.hand){const q=e.getBoundingClientRect(),n=nar.getBoundingClientRect(),over=Math.min(q.bottom,n.bottom)-Math.max(q.top,n.top);if(over>Math.min(q.height,120)*.4&&q.height<innerHeight*.6){GUIDE.top=!GUIDE.top;nar.classList.toggle('top',GUIDE.top)}}};
 if(els.length&&key!==brought){brought=key;if(!els[0].closest('#dkNarrBox'))bring(pointAt(S,els[0]))}
 let look=0,cur=null;
 const place=now=>{if(tok!==spotTok)return;if(!((S.demo||S.tour)&&S.screen==='desk')){clearSpot();return}
  if(now-look>120||!els.length||!els[0].isConnected){look=now;els=find();if(S.tour){if(els.length)S.tour.at={...(S.tour.at||{}),[S.tour.i]:{app:S.ui.app,doc:S.ui.doc,mail:S.ui.mail}};else els=wayTo(S)}}
  const one=els.length?pointAt(S,els[0]):null,list=one&&one!==els[0]?[one]:els,rs=list.map(seenRect).filter(r=>r.ok);
  if(one&&one!==cur){const first=cur===null;cur=one;if(!first&&document.activeElement!==one&&!one.contains(document.activeElement)&&!seenRect(one).ok)one.scrollIntoView({block:'nearest'})}
  if(!rs.length||document.querySelector('#layer .modal')){hole.style.display='none';requestAnimationFrame(place);return}
  const x0=Math.max(4,Math.min(...rs.map(r=>r.left))-7),y0=Math.max(4,Math.min(...rs.map(r=>r.top))-7),x1=Math.min(innerWidth-4,Math.max(...rs.map(r=>r.right))+7),y1=Math.min(innerHeight-4,Math.max(...rs.map(r=>r.bottom))+7);
  if(x1-x0<6||y1-y0<6)hole.style.display='none';else{if(S.tour){S.tour.lit=S.tour.i;if(store.TOUR_WAIT&&nar&&!els[0].closest('#dkNarrBox')){/* tests: least part of the light the guide has covered in this step */const n=nar.getBoundingClientRect(),c=Math.max(0,Math.min(y1,n.bottom)-Math.max(y0,n.top))/(y1-y0);S.tour.cov=S.tour.covI===S.tour.i?Math.min(S.tour.cov,c):c;S.tour.covI=S.tour.i}}Object.assign(hole.style,{display:'block',left:x0+'px',top:y0+'px',width:(x1-x0)+'px',height:(y1-y0)+'px'})}requestAnimationFrame(place)};
 requestAnimationFrame(place)}
if(typeof document!=='undefined'&&!window.__dkLock){window.__dkLock=1;
 /* the box being filled is never left under the guide */
 document.addEventListener('focusin',e=>{const S=store.ch;if(!S||!S.tour||S.screen!=='desk'||!e.target.matches||!e.target.matches(FIELD))return;const f=e.target;
  setTimeout(()=>{const n=document.querySelector('#dkNarrBox .dkNarr');if(!n||!f.isConnected||document.activeElement!==f)return;const r=f.getBoundingClientRect(),q=n.getBoundingClientRect();
   if(r.bottom>q.top-6&&r.top<q.bottom+6)window.scrollBy({top:GUIDE.top?r.top-q.bottom-20:r.bottom-q.top+20,behavior:'auto'})},60)})}
export function clearSpot(){spotTok++;brought='';{const r=document.querySelector('.dkRoom');if(r)r.style.paddingBottom=''}const h=document.getElementById('dkHole');if(h)h.remove();const nb=document.getElementById('dkNarrBox');if(nb)nb.remove()}
function spotlight(S){spotOn(S,S.demoStep&&S.demoStep.tg,narration(S),wireNarr)}
function demoGo(S,d){clearTimeout(S.demo.tm);dismissVoice();if(d>0&&S.demo.i>=S.demo.n-1){finishDemo(S);return}S.demo.i=Math.max(0,Math.min(S.demo.n-1,S.demo.i+d));applyDemo(S);A.paper();render()}
function demoAuto(S){clearTimeout(S.demo.tm);if(!S.demo.auto)return;S.demo.tm=setTimeout(()=>{if(!S.demo||!S.demo.auto)return;if(S.demo.i>=S.demo.n-1){S.demo.auto=false;render();return}demoGo(S,1)},store.RM?4000:8000)}
if(typeof document!=='undefined'&&!window.__dkDemoKeys){window.__dkDemoKeys=1;document.addEventListener('keydown',e=>{const S=store.ch;if(!S||S.screen!=='desk'||document.querySelector('#layer .modal'))return;
 if(e.key==='Escape'&&(S.tour||S.demo)&&![...document.querySelectorAll('.dkPop,.dkArrive')].some(x=>x.offsetParent)){e.preventDefault();e.stopImmediatePropagation();const b=document.getElementById('czBk');if(b)b.click();return}
 if(!S.demo||S.stg!==1)return;/* stage 0 (desk00.js) and stages 2–9 (kit/desk.js) have their own solution keys */
 if(/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowRight'){e.preventDefault();S.demo.auto=false;demoGo(S,1)}else if(e.key==='ArrowLeft'){e.preventDefault();S.demo.auto=false;demoGo(S,-1)}},true)}
function finishDemo(S){A.good();clearTimeout(S.demo&&S.demo.tm);clearSpot();S.demo=null;if(S.keep){S.g=S.keep.g;S.ans=S.keep.ans;S.ui=S.keep.ui;S.keep=null;S.screen='result'}else S.screen=S.demoFrom||'hub';render()}
