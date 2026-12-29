/* Cadena exportadora — pantallas del modo nuevo (rama interna, en prueba).
   hub: el mapa de la cadena y los modos (Cadena completa, Práctica por etapa, Ver la solución).
   brief: lecciones de la etapa 0 con Juan. desk: la mesa de trabajo de la etapa 0. result: la calificación,
   la retroalimentación por regla y lo que pasará más adelante. review: el repaso del cuaderno de errores.
   Sin días ni familia. El progreso se guarda aparte de las partidas (store.G.chain). */
import {codeHelp,nameBox,wireName} from './kit/codeBox.js';
import {resultCode as kitCode} from './kit/code.js';
import {carryLater,keepHandoff} from './kit/inherit.js';
import {store} from '../core/store.js';
import {app,esc,today} from '../core/util.js';
import {L,ix} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {saveG} from '../core/state.js';
import {go,render} from '../ui/router.js';
import {toast} from '../ui/fx.js';
import {modal} from '../ui/modals.js';
import {sayBtn} from '../voice/speech.js';
import {svgIcon,IC} from '../ui/icons.js';
import {HS_LINES,PRODUCTS0,CARDS0,CARD_ORDER,Q0,SRC0,WHY0,CHAIN_STAGES,COMPANY0,RULE_LABEL0,ISSUES} from './stage0/data.js';
import {genCase0,productOf,fmtDate,fmtDateEs,addDays,daysBetween,rng} from './stage0/cases.js';
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
import {gradeStage0,modelEmail,resultCode,MAX0,digits,RULE_OF,checkEmail,expected as expectedOf} from './stage0/grade.js';
import {vDesk0,emptyAns,newUi,startDemo,ringPhone,demoCase,tourCase} from './desk0.js';
import {startTour,endTour} from './tour0.js';
import {PROCS,addBusiness} from './stage0/procs.js';
import {LESSONS0,TIPS0} from './stage0/lessons.js';
import {mountFarmLive} from './art/farmLive.js';
import {vGuide} from './guide.js';
import {chainData00,start00,vResult00,vBrief00,vReview00,startReview00,vDesk00,BADGES00} from './view00.js';
import {STAGE_KITS} from './stages.js';
import {sp,spr,SP,PAL} from '../scene/sprites.js';
import {menuCss,HAND} from '../ui/views/title.js';
import {GLOSS} from '../data/trade.js';
import {GLOSS0} from './stage0/lessons.js';
for(const [k,v] of Object.entries(GLOSS0))if(!GLOSS[k])GLOSS[k]=v;

/* ---------- saved progress (apart from the story slots) ---------- */
export function chainData(){const G=store.G;if(!G.chain||typeof G.chain!=='object')G.chain={};const C=G.chain;
 C.v=1;C.name=C.name||'';C.idx=C.idx|0;C.runs=Array.isArray(C.runs)?C.runs:[];C.nb=C.nb&&typeof C.nb==='object'?C.nb:{};C.best=C.best|0;C.lessons=!!C.lessons;C.induct=C.induct||'';return C}
export const st=()=>store.ch||(store.ch={screen:'hub'});
export const T=a=>a[ix()];
const RULE_NAME=RULE_LABEL0;
export const ruleName=r=>T(RULE_NAME[r]||[r,r]);

/* ---------- styles ---------- */
export const CSS=`<style>
.cz{max-width:1180px;margin:0 auto;padding:10px 12px 120px}
.cz h1{font:400 clamp(30px,5vw,46px)/1 'Jersey 20','Pixelify Sans',sans-serif;letter-spacing:.5px}
.cz h2{font-size:clamp(19px,2.6vw,24px)}.cz h3{font-size:17px}
.cz .z-lead{color:var(--soft);max-width:64ch}
.czTop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:4px 0 10px}
.czTop .z-sp{flex:1}
.czBack{display:inline-flex;align-items:center;gap:6px;padding:8px 12px}
.czCard{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:16px}
.czMap{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px;margin:12px 0}
.czSt{position:relative;padding:8px 6px;border-radius:10px;border:1px solid var(--line);background:var(--wall2);font-size:12px;line-height:1.25;min-height:88px}
.czSt b{display:block;font:600 13px Inter,sans-serif;margin-top:4px}.czSt .z-n{font:400 22px/1 'Jersey 20','Pixelify Sans';color:var(--gold)}
.czSt.z-on{border-color:var(--gold);box-shadow:0 0 0 2px color-mix(in srgb,var(--gold) 35%,transparent)}
.czSt.z-lock{opacity:.55}.czSt small{display:block;color:var(--soft);margin-top:3px}
.czSt:not(:last-child)::after{content:'';position:absolute;right:-6px;top:50%;width:6px;height:2px;background:var(--line)}
@media(max-width:820px){.czMap{grid-template-columns:repeat(3,minmax(0,1fr))}.czSt:not(:last-child)::after{display:none}}
.czModes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
@media(max-width:820px){.czModes{grid-template-columns:1fr}}
.czMode{display:flex;flex-direction:column;gap:8px;text-align:left;padding:16px;border-radius:var(--radius);border:1px solid var(--line);background:var(--panel);color:var(--ink);box-shadow:var(--shadow);cursor:pointer}
.czMode:hover{border-color:var(--gold)}.czMode .z-ttl{display:flex;align-items:center;gap:8px;font:700 18px 'Pixelify Sans',sans-serif}
.czMode .z-ttl svg{width:22px;height:22px}.czMode p{margin:0;color:var(--soft);font-size:14px}
.czMode .z-tag{align-self:flex-start;font-size:12px;padding:2px 8px;border-radius:99px;background:var(--wall2);border:1px solid var(--line)}
.czStats{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.czStats span{padding:6px 10px;border-radius:99px;background:var(--wall2);border:1px solid var(--line);font-size:14px}
.czStats b{color:var(--gold)}
.czName{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.czName input{padding:8px 10px;border-radius:8px;border:1px solid var(--line);background:var(--wall);color:var(--ink);min-width:220px}
/* the work desk */
.czScene{position:relative;border-radius:12px 12px 0 0;overflow:hidden;border:1px solid var(--line);border-bottom:0;background:#3f4a43}
.czScene canvas{display:block;width:100%;height:190px;image-rendering:pixelated}
@media(max-width:700px){.czScene canvas{height:120px}}
.czBar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 12px;background:var(--panel);border:1px solid var(--line);border-top:0}
.czBar .z-role{font:700 15px 'Pixelify Sans',sans-serif}.czBar .chip{font-size:13px;padding:3px 9px;border-radius:99px;background:var(--wall2);border:1px solid var(--line)}
.czBar .z-sp{flex:1}.czGuide{min-height:34px!important;padding:4px 10px!important;display:inline-flex;align-items:center;gap:5px;font-size:14px}.czGuide svg{width:18px;height:18px}
.czJuan{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;background:color-mix(in srgb,var(--gold) 12%,var(--panel));border:1px solid var(--line);border-top:0}
.czJuan .z-av{flex:none;width:40px;height:40px;border-radius:8px;background:#7fb6d9;display:grid;place-items:center;font:700 18px 'Pixelify Sans';color:#1d1a25}
.czJuan p{margin:0;font-size:15px;flex:1}.czAv{flex:none;width:46px;height:46px;border-radius:8px;background:#7fb6d9;display:grid;place-items:center;overflow:hidden}.czAv svg,.czAv canvas,.czAv img{max-width:40px;max-height:40px;image-rendering:pixelated}.czHelp{flex:none;min-height:36px!important;padding:4px 12px!important}
.cz .z-seg button:disabled,.cz .z-fix input:disabled,.cz .z-opt input:disabled{opacity:1}.cz .z-seg button:disabled:not(.z-on){opacity:.55}
.czSlam{position:fixed;inset:0;z-index:50;display:grid;place-items:center;pointer-events:none;background:rgba(10,8,14,.35)}.czSlam b{font:400 clamp(44px,9vw,96px)/1 'Jersey 20','Pixelify Sans';padding:14px 26px;border:8px solid currentColor;border-radius:12px;transform:rotate(-8deg);background:rgba(243,234,211,.94);animation:czSlam .45s cubic-bezier(.2,1.6,.4,1) both}
@keyframes czSlam{0%{transform:rotate(-8deg) scale(2.4);opacity:0}100%{transform:rotate(-8deg) scale(1);opacity:1}}html.calm .czSlam b{animation:none}.czJuan b{color:var(--gold)}
.czTabs{display:flex;gap:4px;flex-wrap:wrap;padding:8px 8px 0;background:var(--wall);border:1px solid var(--line);border-top:0}
.czTab{display:flex;align-items:center;gap:6px;padding:9px 12px;border-radius:10px 10px 0 0;background:var(--wall2);color:var(--ink);border:1px solid var(--line);border-bottom:0;font-weight:600}
.czTab.z-on{background:var(--panel);box-shadow:inset 0 3px 0 var(--gold)}.czTab .z-dot{width:9px;height:9px;border-radius:50%;background:var(--line)}.czTab .z-dot.z-ok{background:var(--ok)}
.czBody{background:var(--panel);border:1px solid var(--line);border-top:0;border-radius:0 0 12px 12px;padding:14px;min-height:300px}
.z-doc{background:var(--paper);color:#2a241c;border-radius:6px;box-shadow:3px 4px 0 rgba(0,0,0,.28);padding:12px 14px;font-size:14px}
.z-doc h4{margin:0 0 6px;font:700 15px 'Pixelify Sans',sans-serif;display:flex;justify-content:space-between;gap:8px}
.z-doc .z-auth{font:500 11px 'IBM Plex Mono',monospace;color:#6b5e48;text-transform:uppercase;letter-spacing:.5px}
.z-doc dl{display:grid;grid-template-columns:minmax(0,46%) minmax(0,1fr);gap:3px 10px;margin:6px 0 0}.z-doc dt{color:#6b5e48;font-size:12.5px}.z-doc dd{margin:0;font:600 13.5px 'IBM Plex Mono',monospace;word-break:break-word}
.z-doc .z-es{display:block;font:400 11px Inter,sans-serif;color:#8a7c64}
.z-doc .z-none{color:#b8372d}
.z-mail{background:var(--paper);color:#2a241c;border-radius:6px;padding:12px 14px;box-shadow:3px 4px 0 rgba(0,0,0,.28)}
.z-mail .z-hd{font:500 13px 'IBM Plex Mono',monospace;color:#5b4f3c;border-bottom:1px dashed #c9bb9e;padding-bottom:6px;margin-bottom:8px}
.z-mail p{margin:.4em 0}
.z-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}@media(max-width:860px){.z-cols{grid-template-columns:1fr}}
.z-hsT{width:100%;border-collapse:collapse;font-size:13.5px}.z-hsT td{padding:5px 6px;border-bottom:1px solid #d9ccb0}.z-hsT td:first-child{font:600 13px 'IBM Plex Mono',monospace;white-space:nowrap}
.z-hsT tr.z-h td{background:#e8dcc0;font-weight:700}
.z-hsIn{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}
.z-hsIn input{font:600 20px 'IBM Plex Mono',monospace;letter-spacing:1px;padding:8px 10px;border-radius:8px;border:2px solid var(--line);background:var(--wall);color:var(--ink);width:min(100%,250px)}
.z-hsIn .z-cnt{font-size:13px;color:var(--soft)}
.z-ref{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13.5px;padding:8px 10px;border-radius:8px;background:var(--wall2);border:1px solid var(--line);margin-bottom:10px}.z-ref b{font-weight:700}
.z-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.z-judge{margin-top:10px;padding-top:8px;border-top:1px dashed #c9bb9e}
.z-seg{display:flex;flex-wrap:wrap;gap:4px}.z-seg button{min-height:34px;padding:5px 10px;font-size:13px;font-weight:600;border-radius:8px;background:#efe4c8;color:#2a241c;border:1px solid #cdbd99}
.z-seg button.z-on{background:#2a241c;color:#fff;border-color:#2a241c}.z-seg button.z-on.z-ok{background:var(--ok);border-color:var(--ok)}
.z-fix{margin-top:8px;display:grid;gap:4px}.z-fix label{display:flex;gap:6px;align-items:flex-start;font-size:13px;padding:5px 6px;border-radius:6px;cursor:pointer}.z-fix label:hover{background:#efe4c8}
.z-fix input,.z-opt input{margin-top:3px;accent-color:#2f7d6d;width:17px;height:17px;flex:none}
.z-qBox{margin-bottom:12px}.z-qBox p{margin:0 0 6px;font-weight:600}
.z-opt{min-height:40px;font-weight:500;color:var(--ink);display:flex;gap:8px;align-items:flex-start;padding:7px 9px;border-radius:8px;border:1px solid var(--line);background:var(--wall2);margin:4px 0;cursor:pointer;font-size:14px}
.z-opt input{margin-top:3px}
.z-compose label{font-size:13px;color:var(--soft)}
.z-compose textarea{width:100%;min-height:210px;padding:10px;border-radius:8px;border:1px solid var(--line);background:var(--wall);color:var(--ink);font:15px/1.5 Inter,sans-serif;resize:vertical}
.z-compose .z-meta{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:var(--soft);margin-top:4px;flex-wrap:wrap}
.z-check{font-size:13px;color:var(--soft);margin:6px 0 0;padding-left:18px}
.z-tray{position:sticky;bottom:0;z-index:5;display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 12px;margin-top:10px;background:var(--panelA);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);backdrop-filter:blur(6px)}
.z-tray .z-now{flex:1;font-size:14px;min-width:220px}.z-tray .z-now b{color:var(--gold)}
.z-stampB{font:700 15px 'Pixelify Sans',sans-serif;padding:10px 14px;border-radius:10px;color:#fff;border:0}
.z-stampB.z-ok{background:#2f7d47;box-shadow:0 3px 0 #1d5530}.z-stampB.z-no{background:#b8372d;box-shadow:0 3px 0 #7d2019}
.z-stampB:disabled{opacity:.45;cursor:not-allowed}
.z-hl{outline:3px solid var(--gold);outline-offset:3px;border-radius:8px;animation:czPulse 1.6s ease-in-out infinite}
@keyframes czPulse{50%{outline-color:transparent}}
html.calm .z-hl{animation:none}
/* result */
.z-score{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.z-score .z-big{font:400 72px/1 'Jersey 20','Pixelify Sans';color:var(--gold)}
.z-bars{display:grid;gap:6px;margin:10px 0}.z-bars div{display:grid;grid-template-columns:150px 1fr 60px;gap:8px;align-items:center;font-size:14px}
.z-bars i{display:block;height:10px;border-radius:99px;background:var(--wall2);overflow:hidden}.z-bars i span{display:block;height:100%;background:var(--ok)}
.z-items{display:grid;gap:8px}.z-item{border:1px solid var(--line);border-left:5px solid var(--ok);border-radius:8px;padding:9px 12px;background:var(--wall2)}
.z-item.z-no{border-left-color:var(--no)}.z-item h4{margin:0 0 4px;font-size:15px}.z-item p{margin:3px 0;font-size:14px}.z-item .z-src{font-size:12.5px;color:var(--soft)}
.z-later{display:grid;gap:6px}.z-later div{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--no) 10%,var(--wall2));border:1px solid var(--line);font-size:14px}
.z-later .z-stn{flex:none;font:400 20px/1 'Jersey 20','Pixelify Sans';color:var(--no);min-width:44px}
.z-code{font:600 13px 'IBM Plex Mono',monospace;word-break:break-all;padding:8px;border-radius:8px;background:var(--wall);border:1px solid var(--line)}
.z-emailCmp pre{white-space:pre-wrap;font:14px/1.5 Inter,sans-serif;margin:0}
.z-badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.z-badge{display:flex;flex-direction:column;padding:8px 12px;border-radius:10px;background:color-mix(in srgb,var(--gold) 16%,var(--wall2));border:1px solid var(--gold);font-size:14px}.z-badge small{color:var(--soft);font-size:12px}html:not(.calm) .z-badge{animation:czPop .5s ease-out both}@keyframes czPop{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}
.z-ticks{list-style:none;padding:0;margin:6px 0;font-size:14px}.z-ticks li::before{content:'✗ ';color:var(--no);font-weight:700}.z-ticks li.z-y::before{content:'✓ ';color:var(--ok)}
.z-lesson .z-body p{font-size:16px;max-width:68ch}
.z-demoBar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
</style>`;

/* ---------- the stages: 0 and 1 have their own modules; 2 to 9 are built with the common kit (kit/stage.js) ---------- */
export function MOD(n){n=n|0;if(n===0)return {n:0,chainData:chainData00,start:start00,vResult:vResult00,vBrief:vBrief00,vReview:vReview00,startReview:startReview00,vDesk:vDesk00,BADGES:BADGES00};
 if(n>=2&&STAGE_KITS[n])return STAGE_KITS[n];return {n:1,chainData,start:m=>start(m),vResult,vBrief,vReview,startReview,vDesk:vDesk0,BADGES:BADGES0}}
export const startStageN=(n,m)=>MOD(n).start(m);
/* ---------- entry point ---------- */
export function vChain(){const S=st();chainData();document.body.classList.remove('ingame');
 /* stage 0 (S.stg===0) has its own desk, result, lessons and review (view00.js); stage 1 keeps the ones below */
 const M=MOD(S.stg);({hub:vHub,brief:M.vBrief,guide:vGuide,desk:M.vDesk,result:M.vResult,review:M.vReview})[S.screen||'hub']();
 wireKeys()}

/* the browser's Back works like the ‹ button instead of leaving the game */
let guard=false;const arm=()=>{if(guard)return;try{history.pushState({td:1},'');guard=true}catch(_){}};
let keysOn=false;function wireKeys(){arm();if(keysOn)return;keysOn=true;
 window.addEventListener('popstate',()=>{if(!guard)return;guard=false;
  if(store.view==='cinematic'){const b=document.getElementById('cinSkip');if(b)b.click();if(store.view==='chain')arm();return}
  /* already out of the chain: this Back belongs to the page that was there before */
  if(store.view!=='chain'){try{history.back()}catch(_){}return}
  /* the × never decides anything; the second button of some windows does («start a new one») */
  const m=document.querySelector('#layer .modal');if(m){const b=document.getElementById('mX');if(b)b.click()}else backFrom();if(store.view==='chain'||store.view==='cinematic')arm()});
 document.addEventListener('keydown',e=>{if(store.view!=='chain'||e.ctrlKey||e.metaKey||e.altKey)return;const a=document.activeElement,typing=a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName);
  /* Escape inside a field only leaves the field; an Escape that already closed a window does not also open «leave this case?» */
  if(e.key==='Escape'){if(e.defaultPrevented)return;if(typing){e.preventDefault();a.blur();return}if(!document.querySelector('#layer .modal')){e.preventDefault();backFrom()}}
  if(typing||document.querySelector('#layer .modal'))return;
  })}
function backFrom(){const S=st();if(S.stamping)return;if(S.screen==='hub'){go('title');return}
 if(S.screen==='desk'||S.screen==='brief'||S.screen==='review'){const b=document.getElementById('czBk');if(b)b.click();return}
 S.screen='hub';S.demo=null;render()}

/* ---------- hub: the chain map and the modes ---------- */
function stageMap(cur){return `<div class="czMap" role="list" aria-label="${L('The export chain','La cadena exportadora')}">${CHAIN_STAGES.map(s=>`<div role="listitem" class="czSt ${s.ready?'':'z-lock'} ${cur===s.n?'z-on':''}"><span class="z-n">${s.n}</span><b>${T(s.t)}</b><small>${T(s.role)}</small>${s.ready?'':`<small>${L('Coming soon','Próximamente')}</small>`}</div>`).join('')}</div>`}
/* ---------- the hub: the route of the shipment, and a menu like the main one ---------- */
const HUBCSS=`<style>
.chHub{position:fixed;inset:0;overflow:hidden;display:flex;flex-direction:column;padding:calc(10px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom))}
.chHub>.chTopBar,.chHub>.chBoard{flex:none;width:100%}
.chTopBar{display:flex;gap:8px;align-items:center;max-width:1000px;margin:0 auto 8px}
.chTopBar .sp{flex:1}.chTopBar .btn2{min-height:38px;padding:5px 12px;font:500 17px 'Pixelify Sans';border:3px solid #0d0c11;box-shadow:0 3px 0 #0d0c11}
.chTag{font:600 12px Inter;color:#fff;background:rgba(13,12,17,.72);padding:4px 10px;border-radius:99px}
/* the route, as an airport departures board */
.chBoard{max-width:1000px;margin:0 auto;background:#0d0c11;border:4px solid #0d0c11;border-radius:10px;box-shadow:0 6px 0 rgba(13,12,17,.6);padding:8px 12px 10px;position:relative}
.chBoard:before{content:'';position:absolute;inset:3px;border:1px solid #2a2733;border-radius:6px;pointer-events:none}
.chBoardH{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font:500 15px 'Pixelify Sans';color:#f2b84b;letter-spacing:1px;margin-bottom:6px}
.chBoardH small{font:500 12px 'Pixelify Sans';color:#8d86a0;letter-spacing:.5px}
.chPins{display:flex;align-items:flex-start;position:relative;padding:4px 0 0}
.chPins:before{content:'';position:absolute;left:4%;right:4%;top:20px;border-top:3px dashed #4a4558}
.czSt{all:unset;cursor:pointer;flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;position:relative;min-width:0}
.czSt .pinN{display:grid;place-items:center;width:34px;height:34px;border-radius:8px;background:#2a2733;border:3px solid #4a4558;font:500 18px 'Pixelify Sans';color:#8d86a0;position:relative;z-index:1}
.czSt .pinL{font:500 12px 'Pixelify Sans';color:#8d86a0;text-align:center;line-height:1.1;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 2px}
.czSt.z-on .pinN{background:#f2b84b;border-color:#fff3c4;color:#15131b;box-shadow:0 0 14px rgba(242,184,75,.7)}.czSt.z-on .pinL{color:#f2b84b}
html:not(.calm) .czSt.z-on .pinN{animation:pinG 1.6s ease-in-out infinite}@keyframes pinG{50%{box-shadow:0 0 22px rgba(242,184,75,1)}}
.czSt:focus{outline:none}.czSt:focus-visible .pinN{outline:3px solid #fff;outline-offset:2px}.czSt.z-lock .pinN:after{content:'🔒';position:absolute;right:-8px;bottom:-6px;font-size:11px}
@media(max-width:700px){.czSt:not(.z-on) .pinL{display:none}.czSt .pinN{width:26px;height:26px;font-size:14px}.chPins:before{top:16px}.chBoardH small{display:none}}
.chMain{display:flex;justify-content:center;align-items:flex-start;position:relative;z-index:4;flex:1;min-height:0}
/* the whole menu always fits on the screen, without scrolling: on short screens it is drawn smaller (fitHub) */
.chMain .panel{margin-top:104px;width:min(440px,100%);transform-origin:50% 0}
@media(max-height:820px){.chFoot,.chLangD{display:none}.chLang{margin:10px 0 0}}
@media(max-height:720px){.chHub{padding-top:calc(6px + env(safe-area-inset-top))}.chTopBar{margin-bottom:4px}.chTopBar .btn2{min-height:32px;font-size:15px;padding:3px 10px}
 .chBoard{padding:5px 10px 6px}.chBoardH{margin-bottom:2px;font-size:13px}.czSt .pinN{width:28px;height:28px;font-size:15px}.chPins:before{top:17px}
 .chMain .panel{padding-top:16px!important;padding-bottom:12px!important}.chLogo{font-size:32px!important}.chMain .sub{font-size:12.5px;margin:6px 0 10px!important}
 .chMain .menu{gap:7px!important}.chMain .menu .mBig{min-height:46px!important;padding-top:6px!important;padding-bottom:6px!important}}
.chLogo{margin:0;font-size:clamp(30px,6vw,42px)!important;line-height:.95}
/* Juan peeks over the edges of the panel, like on the main menu: top, left side, right side; every few
   seconds he hides behind the panel and comes out somewhere else */
.chMain .panel{position:relative}
.chPeek{position:absolute;width:160px;height:118px;overflow:hidden;z-index:6;pointer-events:none}
.chPeek .in{position:absolute;left:0;bottom:0;width:160px;height:150px;transform:translateY(105%);transition:transform .45s cubic-bezier(.3,1.4,.5,1);pointer-events:auto;cursor:pointer}
.chPeek.on .in{transform:translateY(0)}html.calm .chPeek .in{transition:none}
.chPeek .hd{position:absolute;left:0;bottom:-10px;width:160px}.chPeek .hd svg{display:block}
.chPeek .hn{position:absolute;bottom:4px;z-index:2}.chPeek .hn.l{left:12px}.chPeek .hn.r{right:12px;transform:scaleX(-1)}.chPeek .hn svg{display:block}
html:not(.calm) .chPeek.on .hd{animation:jBob 3.2s ease-in-out infinite}
.chPeek[data-at="top"]{left:calc(50% - 80px);top:-106px}.chPeek[data-at="topL"]{left:24px;top:-106px}.chPeek[data-at="topR"]{right:24px;top:-106px}
.chPeek[data-at="left"]{left:-127px;top:calc(42% - 59px);transform:rotate(-90deg)}.chPeek[data-at="right"]{right:-127px;top:calc(56% - 59px);transform:rotate(90deg)}
.chBub{position:absolute;left:calc(100% - 40px);top:-96px;width:max-content;max-width:200px;background:var(--paper);color:#2a241c;font:600 13px/1.3 Inter;padding:7px 10px;border-radius:8px;border:3px solid #0d0c11;box-shadow:0 3px 0 #0d0c11;opacity:0;transform:translateY(6px);transition:.25s;z-index:7;text-align:left;pointer-events:none}
.chBub.on{opacity:1;transform:none}
/* the bubble is placed next to Juan by script (place) */
.chFoot{font:500 11.5px Inter;color:var(--soft);margin:12px 0 0}
.chMain .menu .mBig{min-height:54px!important}.chMain .menu .mBig b{font:500 19px 'Pixelify Sans'}.chMain .menu #mChain b{font-size:23px}.chMain .mPair{grid-template-columns:1fr 1fr}
.chMain .mBig small.czStats{display:block}
.chLang{display:flex;gap:4px;align-items:center;flex-wrap:wrap;justify-content:center;margin:14px 0 4px}.chLang span{font:600 12px Inter;color:var(--soft);margin-right:4px}
.chLang button{min-height:32px!important;padding:4px 10px!important;font:600 12.5px Inter!important;border-radius:99px!important;background:var(--wall2)!important;color:var(--ink)!important;border:1px solid var(--line)!important;box-shadow:none!important}
.chLang button.on{background:var(--gold)!important;color:#15131b!important;border-color:#0d0c11!important}.chLangD{font:500 12px Inter;color:var(--soft);margin:2px 0 0}
.chProg .czStats{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}.chProg .czStats span{padding:6px 10px;border-radius:99px;background:var(--wall2);border:1px solid var(--line);font-size:14px}.chProg .czStats b{color:var(--gold)}
</style>`;
export const langMode=()=>store.G.lang!=='es'?'en':store.G.chainSim==='en'?'mix':'es';
const mi=(k,b,sm,chev=true)=>`<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[k]}</svg></span><span class="tx"><b>${b}</b>${sm?`<small>${sm}</small>`:''}</span>${chev?'<span class="chev" aria-hidden="true">›</span>':''}`;
const JHUB=[['Peekaboo! Ready for your first day?','¡Te vi! ¿Listo para tu primer día?'],['Papers first, cargo after.','Primero los papeles, después la carga.'],['A box with the wrong code travels… but never arrives.','Una caja mal clasificada viaja… pero no llega.'],['The buyer abroad is waiting for our shipment.','El comprador en el exterior espera nuestro envío.'],['Business days, not calendar days!','¡Días hábiles, no calendario!'],['Stage 0 is open: press Play!','La etapa 0 está abierta: ¡dale a Jugar!']];
function vHub(){const S=st();const z=(S.sel||0)===0,C=MOD(S.sel||0).chainData();const nbN=Object.values(C.nb).reduce((a,b)=>a+b,0),nBad=Object.keys(C.badges||{}).length;
 const s0=CHAIN_STAGES[S.sel||0]||CHAIN_STAGES[0],rd=!!s0.ready,soon=L('Coming soon','Próximamente'),dis=rd?'':' disabled aria-disabled="true"';
 app.innerHTML=menuCss+CSS+HUBCSS+`<div class="chHub">
 <div class="chTopBar"><button class="btn2" id="czExit">‹ ${L('Main menu','Menú principal')}</button><span class="sp"></span><span class="chTag">${L('Internal test','Prueba interna')}</span></div>
 <div class="chBoard"><div class="chBoardH"><span>${L('SHIPMENT ROUTE','RUTA DEL ENVÍO')}</span><small>${L('ORIGIN → DESTINATION · 10 STAGES','ORIGEN → DESTINO · 10 ETAPAS')}</small></div>
  <div class="chPins" role="list" aria-label="${L('The export chain, from origin to destination','La cadena exportadora, del origen al destino')}">${CHAIN_STAGES.map(s=>`<button role="listitem" class="czSt ${s.n===s0.n?'z-on':''} ${s.ready?'':'z-lock'}" data-st="${s.n}" aria-pressed="${s.n===s0.n}" aria-label="${esc(L('Stage','Etapa')+' '+s.n+': '+T(s.t)+' · '+T(s.role)+(s.ready?'':' · '+L('coming soon','próximamente')))}" title="${esc(T(s.t)+' · '+T(s.role))}"><span class="pinN">${s.n}</span><span class="pinL">${esc(T(s.t))}</span></button>`).join('')}</div>
</div>
 <main class="chMain cz ttT"><div class="panel">
  <div class="chPeek" id="chPeek" data-at="top"><div class="in" id="chJuan" role="button" tabindex="0" aria-label="Juan"><span class="hd">${spr(SP.bossWink.slice(0,28),PAL.bossWink,5)}</span><span class="hn l">${spr(HAND,{s:'#a46f50',d:'#deaa84',g:'#a46f50'},5)}</span><span class="hn r">${spr(HAND,{s:'#a46f50',d:'#deaa84',g:'#a46f50'},5)}</span></div></div><div class="chBub" id="chBub" data-at="top" role="status"></div>

  <h1 class="logoT chLogo">${L('EXPORT<br>CHAIN','CADENA<br>EXPORTADORA')}</h1>
  <div class="sub">${L('One export shipment, from the producer to the buyer abroad','Un envío de exportación, del productor al comprador en el exterior')}<br><span style="color:var(--gold)">${L('Stage','Etapa')} ${s0.n} · ${esc(T(s0.t))}</span> · <span style="color:var(--soft)">${esc(T(s0.role))}</span></div>
  <div class="menu mMain">
   <button class="btn mBig" id="mChain"${dis}>${mi('play',L('Play the chain','Jugar la cadena'),!rd?`${L('Stage','Etapa')} ${s0.n} · ${soon}`:s0.n>=2?(C.induct?L(`Stage ${s0.n} · about 12 minutes`,`Etapa ${s0.n} · unos 12 minutos`):L(`Stage ${s0.n} · starts with a guided first day`,`Etapa ${s0.n} · empieza con un primer día guiado`)):z?(C.induct?L('From stage 0 · about 8 minutes a stage','Desde la etapa 0 · unos 8 minutos por etapa'):L('From stage 0 · starts with a guided first day','Desde la etapa 0 · empieza con un primer día guiado')):C.induct?L('Stage 1 · about 6 minutes','Etapa 1 · unos 6 minutos'):L('Stage 1 · starts with a guided first day','Etapa 1 · empieza con un primer día guiado'))}</button>
   <button class="btn2 mBig" id="mPractice"${dis}>${mi('desk',L(`Practice stage ${s0.n}`,`Practicar la etapa ${s0.n}`),!rd?soon:C.idx?L(`New cases each time · ${C.idx} played`,`Casos nuevos cada vez · ${C.idx} jugados`):L('New cases each time · the first is guided','Casos nuevos cada vez · el primero es guiado'))}</button>
   <div class="mPair"><button class="btn2 mBig" id="mTour"${dis}>${mi('help',L('First day','Primer día'),rd?L('Guided induction','Inducción guiada'):soon,false)}</button>
    <button class="btn2 mBig" id="mDemo"${dis}>${mi('film',L('Solution','Solución'),rd?L('For class','Para la clase'):soon,false)}</button></div>
   <div class="mPair"><button class="btn2 mBig" id="czProg">${mi('trophy',L('Progress','Progreso'),`<span class="czStats">${L('Best','Mejor')} ${C.best}/100 · ${nBad} 🏅</span>`,false)}</button>
    <button class="btn2 mBig" id="czLessons">${mi('book',L('Guide','Guía'),esc(T(s0.role)),false)}</button></div>
  </div>
  <div class="chLang" role="group" aria-label="${L('Language','Idioma')}"><span>${L('Language','Idioma')}</span>${[['es','Español','Instrucciones y trabajo en español'],['mix','Español + inglés','Instrucciones en español; documentos en inglés con la traducción debajo'],['en','English','Instructions and job in English']].map(([k,t,d])=>`<button class="${langMode()===k?'on':''}" data-cl="${k}" title="${esc(d)}" aria-pressed="${langMode()===k}">${t}</button>`).join('')}</div>
  <p class="chLangD">${esc({es:L('Everything in Spanish, also the buyer\'s email and your reply.','Todo en español, también el correo del comprador y tu respuesta.'),mix:L('Instructions in Spanish; documents, products and portals in English, with the Spanish under the key words.','Instrucciones en español; documentos, productos y portales en inglés, con el español debajo de las palabras clave.'),en:'Everything in English.'}[langMode()])}</p>
  <p class="chFoot">${L('Fictional companies and people · real rules, each with its source','Empresas y personas ficticias · reglas reales, cada una con su fuente')}</p>
 </div></main></div>`;
 /* Juan: starts on top (as on the main menu), then hops from edge to edge */
 {let ji=Math.floor(Math.random()*JHUB.length),jt,ti,mv,at='top';const pk=document.getElementById('chPeek'),jb=document.getElementById('chBub');
  const spots=()=>innerWidth<900?['topL','topR','top']:['left','topR','right','topL','top'];
  /* the bubble opens right next to Juan's head, measured where he is now (the panel may be drawn smaller) */
  const place=()=>{const pn=pk.parentElement,ins=pk.querySelector('.in');if(!pn||!ins)return;const pr=pn.getBoundingClientRect(),jr=ins.getBoundingClientRect(),k=pr.width/(pn.offsetWidth||1)||1;
   const x=(jr.left-pr.left)/k,y=(jr.top-pr.top)/k,w=jr.width/k,h=jr.height/k,bw=jb.offsetWidth,bh=jb.offsetHeight;let L2,T2;
   if(at==='left'){L2=x-bw-6;T2=y-bh*.4}else if(at==='right'){L2=x+w+6;T2=y-bh*.4}else if(at==='topR'){L2=x-bw-6;T2=y+10}else{L2=x+w*.78;T2=y+6}
   const minL=-pr.left/k+6,maxL=(innerWidth-pr.left)/k-bw-6;L2=Math.max(minL,Math.min(maxL,L2));T2=Math.max(-pr.top/k+70,T2);
   jb.style.left=L2+'px';jb.style.top=T2+'px';jb.style.right='auto'};
  const say=()=>{if(!jb.isConnected)return;const l=JHUB[ji++%JHUB.length];jb.textContent=T(l);place();jb.classList.add('on');clearTimeout(jt);jt=setTimeout(()=>jb.classList.remove('on'),3400)};
  const hop=()=>{if(!pk.isConnected){clearInterval(mv);clearInterval(ti);return}pk.classList.remove('on');jb.classList.remove('on');
   setTimeout(()=>{if(!pk.isConnected)return;const L2=spots().filter(x=>x!==at);at=L2[Math.floor(Math.random()*L2.length)];pk.dataset.at=at;jb.dataset.at=at;requestAnimationFrame(()=>{pk.classList.add('on');try{A.tick()}catch(e){}})},store.RM?0:520)};
  /* Juan stays about a minute on each side before he hides and comes out somewhere else */
  requestAnimationFrame(()=>pk.classList.add('on'));setTimeout(say,700);const STAY=store.RM?3000:60000;
  mv=setInterval(hop,STAY);ti=setInterval(()=>{if(pk.classList.contains('on'))say()},14000);setTimeout(()=>{if(pk.classList.contains('on'))say()},STAY/2+400);
  const jj=document.getElementById('chJuan');jj.onclick=jj.onkeydown=e=>{if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;try{A.select()}catch(_){}say()}}
 fitHub();try{document.fonts.ready.then(()=>{if(document.querySelector('.chHub'))fitHub()})}catch(_){}
 if(!window.__chFit){window.__chFit=1;addEventListener('resize',()=>{if(document.querySelector('.chHub'))fitHub()})}
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('czExit',()=>{A.select();go('title')});
 /* picking a stage on the route keeps the same menu, now for that stage (its practice, first day, solution and its own guide) */
 document.querySelectorAll('.chPins .czSt').forEach(b=>b.onclick=()=>{const n=+b.dataset.st,s=CHAIN_STAGES[n];A.select();if(n===s0.n)return;S.sel=n;render();
  requestAnimationFrame(()=>{const e=document.querySelector(`.chPins .czSt[data-st="${n}"]`);if(e)e.focus()});if(!s.ready)toast(L(`Stage ${s.n} · ${T(s.role)}: coming soon`,`Etapa ${s.n} · ${T(s.role)}: próximamente`))});
 const go2=m=>{A.select();MOD(S.sel||0).start(m)};on('mChain',()=>go2('chain'));on('mPractice',()=>go2('practice'));on('mDemo',()=>go2('demo'));on('mTour',()=>go2('tour'));
 on('czLessons',()=>{A.select();S.stg=S.sel||0;S.screen='guide';S.gq='';render()});
 on('czProg',()=>progressModal(S.sel||0));
 document.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>{const k=b.dataset.cl;store.G.lang=k==='en'?'en':'es';store.G.chainSim=k==='es'?'es':'en';document.documentElement.lang=store.G.lang;saveG();A.select();render()})}
/* scales the menu panel (and Juan above it) so everything fits below the route board */
function fitHub(){const m=document.querySelector('.chHub .chMain'),p=m&&m.querySelector('.panel');if(!p)return;p.style.transform='';p.style.marginTop='';
 const top=104,av=m.clientHeight-6,k=Math.max(.5,Math.min(1,av/(p.offsetHeight+top)));p.style.marginTop=Math.round(top*k)+'px';if(k<1)p.style.transform=`scale(${k.toFixed(3)})`}
function progressModal(sn){const M=MOD(sn),C=M.chainData(),BG=M.BADGES;
 /* the code is made when it is copied, with the name of now */
 const lastCode=()=>{const x=C.last;return x&&x.p?kitCode(x.st,chainData().name,null,{score:x.sc,parts:x.p,miss:x.m||[]},x.d,x.secs,x.pr,x.md):x&&x.code||''};const nbN=Object.values(C.nb).reduce((a,b)=>a+b,0);A.select();
 modal(`<div class="chProg" style="text-align:left"><h2>${L('My progress','Mi progreso')}</h2>
  <div class="czStats"><span>${L('Best score','Mejor puntaje')}: <b>${C.best}</b>/100</span><span>${L('Cases','Casos')}: <b>${C.runs.length}</b></span><span>${L('Errors to review','Errores por repasar')}: <b>${nbN}</b></span></div>
  <div class="z-badges" aria-label="${L('Badges','Insignias')}">${Object.keys(BG).map(k=>{const on=(C.badges||{})[k];return `<span class="z-badge" style="${on?'':'opacity:.45;filter:grayscale(1);animation:none'}">${on?'🏅':'🔒'} <b>${esc(T([BG[k][0],BG[k][1]]))}</b><small>${esc(T([BG[k][2],BG[k][3]]))}</small></span>`}).join('')}</div>
  <p style="margin:8px 0 0;color:var(--soft);font-size:13px">${L(`Stage ${sn} · ${CHAIN_STAGES[sn].t[0]}`,`Etapa ${sn} · ${CHAIN_STAGES[sn].t[1]}`)}</p><div class="czName" style="margin-top:12px"><label for="czN">${L('Your name (for the teacher\'s result code)','Tu nombre (para el código de resultado del profesor)')}</label><input id="czN" maxlength="40" value="${esc(chainData().name)}" autocomplete="name"></div>
  ${lastCode()?`<div style="margin-top:12px"><b>${L('Last result','Último resultado')}: ${C.last.sc|0}/100</b> · ${esc(C.last.ref||'')} · ${esc(C.last.d||'')} <button class="btn2" id="czLast">${L('Copy its code','Copiar su código')}</button><div class="z-code" id="czLastCode" hidden>${esc(lastCode())}</div></div>`:''}
  <button class="btn2" id="czReview" style="margin-top:12px" ${nbN?'':'disabled'}>${L('Review my errors','Repasar mis errores')}${nbN?` (${nbN})`:''}</button></div>`,L('Close','Cerrar'),null,null,{wide:true});
 const n=document.getElementById('czN'),CC=chainData();n.onchange=()=>{CC.name=n.value.trim().slice(0,40);saveG()};
 const lc=document.getElementById('czLast');if(lc)lc.onclick=()=>{const box=document.getElementById('czLastCode');CC.name=n.value.trim().slice(0,40);saveG();box.textContent=lastCode();const no=()=>{box.hidden=false;toast(L('Select the code and copy it.','Selecciona el código y cópialo.'))};try{navigator.clipboard.writeText(lastCode()).then(()=>toast(L('Code copied.','Código copiado.')),no)}catch(e){no()}};
 const r=document.getElementById('czReview');if(r)r.onclick=()=>{CC.name=n.value.trim().slice(0,40);saveG();document.getElementById('layer').innerHTML='';M.startReview()}}

/* ---------- starting a case ---------- */
export const startStage1=m=>start(m);
function start(mode){const C=chainData(),S=st();S.stg=1;
 if((mode==='chain'||mode==='practice')&&!C.induct&&!S.asked){A.select();
  modal(`<h2>${L('Your first day?','¿Es tu primer día?')}</h2><p style="text-align:left">${L('In the <b>induction</b> Juan shows you the job on a real case: what each part of the desk is for, what you compare and where each thing goes. You do every step yourself (about 8 minutes).','En la <b>inducción</b> Juan te muestra el puesto sobre un caso real: para qué sirve cada parte del escritorio, qué se compara y dónde va cada cosa. Tú haces cada paso (unos 8 minutos).')}</p>`,L('Start the induction','Hacer la inducción'),()=>{S.asked=true;start('tour')},L('I know the job','Ya conozco el puesto'));
  const no=document.getElementById('mNo');if(no)no.onclick=()=>{S.asked=true;document.getElementById('layer').innerHTML='';start(mode)};return}
 const base=today();let c;
 if(mode==='chain')c=genCase0(20270101+C.runs.length,Math.min(3,1+C.runs.filter(r=>r.mode==='chain').length),base,{product:'rose'});
 else if(mode==='demo')c=demoCase();
 else if(mode==='tour')c=tourCase();
 else c=genCase0((Date.now()%100000)+7,C.idx,base);
 Object.assign(S,{screen:'desk',mode,c,ans:emptyAns(),ui:newUi(c),g:null,demo:null,keep:null,t0:Date.now()});
 if(mode==='demo')startDemo(S,'hub');
 if(mode==='tour')startTour(S);
 render()}

/* ---------- lessons ---------- */
function vBrief(){const S=st(),i=S.li|0,Lz=LESSONS0[i],k=ix(),picked=S.pick;
 app.innerHTML=CSS+`<main class="cz z-lesson">
 <div class="czTop"><button class="btn2 czBack" id="czBk">‹ ${L('Back','Volver')}</button><span class="z-sp"></span><span class="chip">${L('Lesson','Lección')} ${i+1}/${LESSONS0.length}</span></div>
 <div class="czScene"><canvas class="farmlive" aria-hidden="true"></canvas></div>
 <div class="czCard" style="border-radius:0 0 12px 12px">
  <h2>${T(Lz.t)}</h2><p class="z-lead" style="margin:.3em 0 .8em">${T(Lz.sub)}</p>
  <div class="z-body">${Lz.body[k].map(p=>`<p>${p}</p>`).join('')}</div>
  <p><i>«${esc(Lz.phrase)}»</i> ${sayBtn(Lz.phrase)}</p>
  <div class="czCard" style="background:var(--wall2);box-shadow:none;margin-top:10px">
   <p style="margin:0 0 8px;font-weight:700">${T(Lz.q)}</p>
   ${Lz.opts[k].map((o,j)=>`<button class="z-opt" data-o="${j}" style="width:100%;text-align:left" ${picked!=null?'disabled':''}>${picked!=null?(j===Lz.a?'✓ ':j===picked?'✗ ':''):''}${esc(o)}</button>`).join('')}
   ${picked!=null?`<p style="margin:8px 0 0"><b>${picked===Lz.a?L('Correct.','Correcto.'):L('Not quite.','No exactamente.')}</b> ${T(Lz.why)}</p><p class="z-src" style="font-size:12.5px;color:var(--soft);margin:4px 0 0">${L('Source','Fuente')}: ${esc(T(SRC0[Lz.src]))}</p>`:''}
  </div>
  <details style="margin:10px 0"><summary style="cursor:pointer;font-weight:600">${L('New words','Palabras nuevas')} (${Lz.terms.length})</summary><dl style="margin:6px 0 0">${Lz.terms.map(w=>{const g=GLOSS[w];return g?`<dt style="font-weight:700;margin-top:6px">${esc(w)} ${sayBtn(g[1])}</dt><dd style="margin:0;color:var(--soft)">${esc(ix()?g[2]:g[0])}<br><i>${esc(g[1])}</i></dd>`:''}).join('')}</dl></details>
  <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" id="czNext" ${picked==null?'disabled':''}>${i<LESSONS0.length-1?L('Next lesson','Siguiente lección'):S.after?L('Start the case','Empezar el caso'):L('Done','Listo')}</button></div>
 </div></main>`;
 setTimeout(mountFarmLive,0);
 document.getElementById('czBk').onclick=()=>{A.select();S.screen=S.fromGuide?'guide':'hub';S.fromGuide=false;render()};
 document.querySelectorAll('.z-opt[data-o]').forEach(b=>b.onclick=()=>{S.pick=+b.dataset.o;S.pick===Lz.a?A.good():A.bad();render()});
 document.getElementById('czNext').onclick=()=>{A.select();if(i<LESSONS0.length-1){S.li=i+1;S.pick=null;render();return}
  const C=chainData();C.lessons=true;saveG();const m=S.after;S.after=null;if(m)start(m);else{S.screen=S.fromGuide?'guide':'hub';S.fromGuide=false;render()}}}

/* ---------- the workstation lives in desk0.js; here, closing the file ---------- */
export function seal(){const S=st();if(S.stamping||!S.c)return;S.stamping=true;try{A.stamp()}catch(e){A.good()}
 const g=gradeStage0(S.c,S.ans);S.g=g;S.secs=Math.round((Date.now()-S.t0)/1000);
 const o=document.createElement('div');o.className='czSlam';o.setAttribute('aria-hidden','true');o.innerHTML=`<b style="color:#8a2b23">${L('FILE CLOSED','EXPEDIENTE CERRADO')}</b>`;document.body.appendChild(o);
 const C=chainData();if(S.mode==='practice')C.idx++;for(const r of g.miss)C.nb[r]=(C.nb[r]||0)+1;
 C.best=Math.max(C.best,g.score);C.runs.push({d:today(),mode:S.mode,sc:g.score,pr:S.c.product.id,m:g.miss,secs:S.secs,hints:S.ui.hints|0,eh:S.ans.emailHelp?1:0});if(C.runs.length>200)C.runs=C.runs.slice(-200);
 S.guided=!!S.tour;if(S.tour){C.induct=today();C.idx=Math.max(C.idx,1);endTour(S)}
 S.newBadges=awardBadges(C,S,g);if(S.mode==='chain'){/* the market chosen in stage 0 travels on to the sales desk */
  C.lastHandoff={...g.handoff,market0:(C.s00&&C.s00.lastHandoff&&C.s00.lastHandoff.market)||null};keepHandoff(C,1,C.lastHandoff);delete C.freshFrom;carryLater(C,1,g.later.map(x=>({k:x.id,st:x.st,t:x.t})))}saveG();
 setTimeout(()=>{o.remove();S.stamping=false;S.screen='result';render();window.scrollTo(0,0)},store.RM?350:1100)}
/* badges of the trade (saved apart from the story) */
export const BADGES0={perfect:['Perfect file','Expediente perfecto','100 points in one case','100 puntos en un caso'],eagle:['Eagle eye','Ojo de águila','Found every problem, no false alarms (2 or more problems)','Encontró todos los problemas sin falsas alarmas (2 o más)'],
 planner:['Realistic planner','Planeador realista','Rescheduled to the exact day the company is ready','Reprogramó para el día exacto en que la empresa queda lista'],writer:['Business writer','Redactor de negocios','Full points in the email','Puntaje completo en el correo'],
 clean:['No false alarms','Sin falsas alarmas','A clean file stamped without marking or filing anything','Un expediente limpio cerrado sin marcar ni radicar nada'],solo:['On my own','Por mi cuenta','A case above 90 without calling Juan','Un caso de más de 90 sin llamar a Juan']};
function awardBadges(C,S,g){C.badges=C.badges||{};const got=[],give=k=>{if(!C.badges[k]){C.badges[k]=today();got.push(k)}};const c=S.c;
 if(g.score===100)give('perfect');const ff=g.items.some(i=>i.falseFlag);if(c.defects.length>=2&&!ff&&g.items.filter(i=>i.card&&i.id.startsWith('card:')).every(i=>i.found))give('eagle');
 const d=g.items.find(i=>i.id==='dec');if(d.want==='reschedule'&&d.newShip===d.ready)give('planner');if(g.parts.email===MAX0.email)give('writer');
 if(!c.defects.length&&!Object.keys(S.ans.flags).length&&!S.ans.filed.length)give('clean');if(g.score>90&&!(S.ui.hints|0))give('solo');return got}
export function rulesModal(){A.select();const R=[['hs',L('Tariff subheading: 10 digits (6 HS + 2 NANDINA + 2 national). Fresh, preserved or plant change the line.','Subpartida: 10 dígitos (6 SA + 2 NANDINA + 2 nacionales). Fresca, preservada o planta cambian la línea.')],['rut',L('RUT: responsibility 10 in box 53 and code 22 (Exporter) in box 54.','RUT: responsabilidad 10 en la casilla 53 y código 22 (Exportador) en la casilla 54.')],['sig',L('Digital signature in force on the shipping date (not the DIAN electronic signature).','Firma digital vigente en la fecha de despacho (no es la firma electrónica de la DIAN).')],['vuce',L('VUCE user account for the company.','Usuario de la empresa en la VUCE.')],['ica',L('ICA: production site registered (the real farm) and flower exporter registered, both in force.','ICA: lugar de producción registrado (la finca real) y exportador de flores registrado, ambos vigentes.')],['ponal',L('Anti-narcotics Police: exporter registered and with updated data in the VUCE module.','Policía Antinarcóticos: empresa inscrita y con datos actualizados en el módulo de la VUCE.')],['plan',L('Procedures take business days (Colombian holidays count as non-working). If the company is ready after the shipping date, reschedule.','Los trámites tardan días hábiles (los festivos de Colombia no cuentan). Si la empresa queda lista después del despacho, se reprograma.')],['inspect',L('U.S.: cut flowers wait at the port of first arrival until an inspector releases them.','EE. UU.: las flores cortadas esperan en el puerto de primera llegada hasta que un inspector las libera.')],['origin',L('TPA preference: certification of origin, no official form, by exporter, producer or importer.','Preferencia del TLC: certificación de origen, sin formato oficial, del exportador, el productor o el importador.')],['tariff',L('Tariffs change: check the date of your source and the current official schedule.','Los aranceles cambian: revisa la fecha de la fuente y el arancel oficial vigente.')]];
 modal(`<h2>${L('Rules of this stage','Reglas de esta etapa')}</h2><div style="text-align:left;max-height:60vh;overflow:auto">${R.map(([k,t])=>`<p style="margin:.5em 0"><b>${esc(ruleName(k))}.</b> ${t}<br><small style="color:var(--soft)">${L('Source','Fuente')}: ${esc(T(SRC0[k]))}</small></p>`).join('')}<p style="font-size:13px;color:var(--soft)">${L('Companies, people, registration numbers and orders are fictional. The rules are real (checked December 2026).','Las empresas, personas, números de registro y pedidos son ficticios. Las reglas son reales (revisadas en diciembre de 2026).')}</p></div>`,L('Close','Cerrar'),null,null,{wide:true})}

/* ---------- result ---------- */
function vResult(){const S=st(),c=S.c,g=S.g,P=productOf(c),C=chainData();
 const lab=g.score>=90?L('Excellent work','Excelente trabajo'):g.score>=70?L('Good, with details to fix','Bien, con detalles por corregir'):L('Needs practice','Hay que practicar más');
 const parts=[['hs',L('Classification','Clasificación')],['file',L('Company file','Expediente')],['q',L('Buyer\'s questions','Preguntas del comprador')],['email',S.ans&&S.ans.elang==='es'?L('Email','Correo'):L('Email in English','Correo en inglés')],['dec',L('Shipping date','Fecha de despacho')]];
 const bad=g.items.filter(i=>!i.ok);const E=g.items.find(i=>i.id==='email');
 const mk=()=>resultCode(C.name,c,g,today(),S.secs,S.guided?'tour':undefined),code=mk();setTimeout(()=>wireName(C,mk),0);
 app.innerHTML=CSS+`<main class="cz">
 <div class="czTop"><button class="btn2 czBack" id="czHub">‹ ${L('Export chain','Cadena exportadora')}</button><span class="z-sp"></span><span class="chip">${esc(c.ref)} · ${esc(P.name[0])}</span></div>
 <div class="czJuan" style="border:1px solid var(--line);border-radius:12px;margin-bottom:10px"><span class="czAv" aria-hidden="true">${sp('boss',3)}</span><p><b>Juan:</b> ${T(juanSays(g,c))} ${sayBtn(juanSays(g,c)[0])}</p></div>
 <div class="czCard"><div class="z-score"><span class="z-big">${g.score}</span><div><h2>${lab}</h2><p class="z-lead" style="margin:4px 0 0">${S.secs?L(`Time: ${Math.floor(S.secs/60)}:${String(S.secs%60).padStart(2,'0')} · `,`Tiempo: ${Math.floor(S.secs/60)}:${String(S.secs%60).padStart(2,'0')} · `):''}${(()=>{const d=g.items.find(i=>i.id==='dec'),got=S.ans.dec==='reschedule'?L(`You rescheduled to ${S.ans.newShip?fd(S.ans.newShip):'—'}`,`Reprogramaste para el ${S.ans.newShip?fd(S.ans.newShip):'—'}`):L(`You kept ${fd(c.order.ship)}`,`Mantuviste el ${fd(c.order.ship)}`);
   return got+'. '+(d.want==='ontime'?L(`The company was ready on ${fd(d.ready)}, in time.`,`La empresa quedaba lista el ${fd(d.ready)}, a tiempo.`):L(`The company was ready only on ${fd(d.ready)}.`,`La empresa quedaba lista solo el ${fd(d.ready)}.`))+(S.ui?(()=>{const m=8*60+(S.ui.min|0),h=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');return L(` · File closed at ${h}`,` · Expediente cerrado a las ${h}`)})():'')+(S.ui&&S.ui.hints?L(` · Calls to Juan: ${S.ui.hints}`,` · Llamadas a Juan: ${S.ui.hints}`):'')})()}</p></div></div>
  <div class="z-bars">${parts.map(([k,n])=>`<div><span>${n}</span><i><span style="width:${Math.round(g.parts[k]/MAX0[k]*100)}%"></span></i><span>${g.parts[k]}/${MAX0[k]}</span></div>`).join('')}</div>
  ${(S.newBadges||[]).length?`<div class="z-badges">${S.newBadges.map(k=>`<span class="z-badge" title="${esc(T([BADGES0[k][2],BADGES0[k][3]]))}">🏅 <b>${esc(T([BADGES0[k][0],BADGES0[k][1]]))}</b><small>${esc(T([BADGES0[k][2],BADGES0[k][3]]))}</small></span>`).join('')}</div>`:''}</div>
 ${bad.length?`<h2 style="margin:18px 0 8px">${L('What to fix, and why','Qué corregir y por qué')}</h2><div class="z-items">${bad.map(i=>itemHTML(i,S)).join('')}</div>`:`<p class="z-lead" style="margin:14px 0">${L('Everything is right: classification, file, answers and decision.','Todo está bien: clasificación, expediente, respuestas y decisión.')}</p>`}
 <h2 style="margin:18px 0 8px">${L('Your email and a model','Tu correo y un modelo')}</h2>
 <div class="z-cols z-emailCmp"><div class="czCard"><h3>${L('Yours','El tuyo')}</h3><ul class="z-ticks">${emailTicks(E.check,c)}</ul><pre>${esc(S.ans.email)}</pre>${E.notEnglish?`<p style="color:var(--no)">${L('This does not read as an English email, so it gets no points. Try the «With help» option.','Esto no se lee como un correo en inglés, así que no tiene puntos. Prueba la opción «Con ayuda».')}</p>`:E.short?`<p style="color:var(--no)">${L('Too short: at least 35 words to get full points.','Muy corto: mínimo 35 palabras para el puntaje completo.')}</p>`:''}${S.ans.emailHelp?`<p style="color:var(--soft);font-size:13.5px">${L('Built with help. Next time, try «On my own».','Armado con ayuda. La próxima vez, prueba «Sin ayuda».')}</p>`:''}</div>
  <div class="czCard"><h3>${L('Model email','Correo modelo')}</h3><pre>${esc(modelEmail(c,S.ans.elang||'en').replace('[Your name]',C.name||'[Your name]').replace('[Tu nombre]',C.name||'[Tu nombre]'))}</pre></div></div>
 ${g.later.length?`<h2 style="margin:18px 0 8px">${L('What this would cause later in the chain','Lo que esto causaría más adelante en la cadena')}</h2><div class="z-later">${g.later.map(x=>`<div><span class="z-stn">${L('St.','Et.')} ${x.st}</span><span><b>${esc(T(CHAIN_STAGES[x.st].role))}</b> · ${esc(T(x.t))}</span></div>`).join('')}</div>`:`<p class="z-lead" style="margin:14px 0">${L('Nothing from this stage will cause problems later in the chain.','Nada de esta etapa causará problemas más adelante en la cadena.')}</p>`}
 ${S.mode==='chain'?`<div class="czCard" style="margin-top:14px"><h3>${L('Shipment file: goes on to stage 2','Expediente del envío: pasa a la etapa 2')}</h3><p style="margin:6px 0">${L('Subheading declared','Subpartida declarada')}: <b>${esc(g.handoff.hs||'—')}</b> ${g.handoff.hsOk?'✓':'✗'} · ${L('Pending registrations','Registros pendientes')}: <b>${g.handoff.gaps.length?g.handoff.gaps.map(k=>esc(T(CARDS0[k].t))).join(', '):L('none','ninguno')}</b> · ${L('Certification of origin','Certificación de origen')}: <b>${g.handoff.originCert?L('yes','sí'):L('no','no')}</b></p><p style="margin:0;color:var(--soft)">${CHAIN_STAGES[2].ready?L('Next: stage 2, Negotiation and sale (international sales executive): the buyer asks for the quote.','Sigue: etapa 2, Negociación y venta (ejecutivo de ventas internacionales): el comprador pide la cotización.'):L('Next: stage 2, Negotiation and sale (international sales executive). Coming soon: this file is saved for it.','Sigue: etapa 2, Negociación y venta (ejecutivo de ventas internacionales). Próximamente: este expediente queda guardado para esa etapa.')}</p></div>`:''}
 <div class="czCard" style="margin-top:14px"><h3>${L('Result code for the teacher','Código de resultado para el profesor')}</h3><p style="margin:4px 0 8px;color:var(--soft);font-size:14px">${codeHelp(C)}</p>${nameBox(C)}<div class="z-code" id="rcode">${esc(code)}</div><button class="btn2" id="cpy" style="margin-top:8px">${L('Copy code','Copiar código')}</button></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px"><button class="btn2" id="czSol">${L('See this case solved','Ver este caso resuelto')}</button>${S.mode==='practice'?`<button class="btn" id="czAgain">${L('Next case','Siguiente caso')} ›</button>`:S.mode==='chain'&&CHAIN_STAGES[2].ready?`<button class="btn" id="czNextSt">${L('Go on to stage 2','Seguir a la etapa 2')} ›</button>`:`<button class="btn" id="czHub2">${L('Back to the chain','Volver a la cadena')}</button>`}</div>
 </main>`;
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('czHub',()=>{A.select();S.screen='hub';render()});on('czHub2',()=>{A.select();S.screen='hub';render()});
 on('czAgain',()=>{A.select();start('practice')});on('czNextSt',()=>{A.select();S.sel=2;MOD(2).start('chain')});
 on('czSol',()=>{A.select();S.keep={g,ans:S.ans,ui:S.ui};S.screen='desk';startDemo(S,'result');render()});
 on('cpy',()=>{try{navigator.clipboard.writeText(document.getElementById('rcode').textContent).then(()=>toast(L('Code copied.','Código copiado.')),()=>toast(L('Select the code and copy it.','Selecciona el código y cópialo.')))}catch(e){toast(L('Select the code and copy it.','Selecciona el código y cópialo.'))}});
 A[g.score>=70?'good':'bad']()}

function juanSays(g,c){const m=g.miss,P=(en,es)=>[en,es];
 if(g.score===100)return ((g.items.find(i=>i.id==='email')||{}).check||{}).lang==='es'?P('Perfect. That is exactly how I want every file: classified, checked against the shipping date and well answered.','Perfecto. Así quiero cada expediente: clasificado, revisado contra la fecha de despacho y bien contestado.'):P('Perfect. That is exactly how I want every file: classified, checked against the shipping date and answered in good English.','Perfecto. Así quiero cada expediente: clasificado, revisado contra la fecha de despacho y contestado en buen inglés.');
 if(m.includes('decision')&&g.items.find(i=>i.id==='dec').got==='ready')return P('You said READY with a problem in the file. That box would have stayed at the airport. Check every card against the shipping date.','Dijiste READY con un problema en el expediente. Esa caja se habría quedado en el aeropuerto. Revisa cada tarjeta contra la fecha de despacho.');
 if(m.includes('hs'))return P('Careful with the subheading: read what the product really is before you look for the line. Customs will compare it with the goods.','Ojo con la subpartida: lee qué es de verdad el producto antes de buscar la línea. La aduana la va a comparar con la mercancía.');
 if(m.some(r=>['rut','sig','vuce','ica','ponal'].includes(r)))return P('The company file needs more care: look at the dates and at the data that must match the company. And always choose the real fix.','El expediente necesita más cuidado: mira las fechas y los datos que deben coincidir con la empresa. Y escoge siempre la corrección real.');
 if(m.includes('email'))return P('Good review. Now make the email complete: subheading, what is pending, the two answers, and a polite closing.','Buena revisión. Ahora completa el correo: subpartida, lo pendiente, las dos respuestas y una despedida cortés.');
 return P('Good work. Read the details below and try another case.','Buen trabajo. Lee los detalles de abajo y prueba otro caso.')}
function itemHTML(i,S){const c=S.c,P=productOf(c),iss=k=>T((ISSUES.find(s=>s[0]===k)||[0,['—','—']])[1]);let what='',right='',title='';
 if(i.id==='hs'){title=ruleName('hs');what=L(`You typed ${esc(i.got||'nothing')}.`,`Escribiste ${esc(i.got||'nada')}.`)+(i.part?' '+L('The first 6 digits (HS) are right, but not the national split.','Los 6 primeros dígitos (SA) están bien, pero no el desdoble nacional.'):'');right=L(`Correct: <b>${P.code}</b> (${esc(P.name[0])}).`,`Correcto: <b>${P.code}</b> (${esc(P.name[1])}).`)}
 else if(i.falseFlag){title=esc(T(CARDS0[i.card].t));what=L('You marked a value that was fine. A false alarm also costs: a procedure nobody needed, or a shipment delayed for nothing.','Marcaste un dato que estaba bien. Una falsa alarma también cuesta: un trámite que nadie necesitaba o un envío demorado por nada.')}
 else if(i.extraProc){title=esc(T(PROCS[i.extraProc].t));what=L('You filed a procedure that this company did not need.','Radicaste un trámite que esta empresa no necesitaba.');}
 else if(i.card){title=esc(T(CARDS0[i.card].t));
  what=!i.found?(i.near?L(`You found the value, but it is «${iss(i.want)}», not «${iss(i.got)}».`,`Encontraste el dato, pero es «${iss(i.want)}», no «${iss(i.got)}».`):L(`You did not find this problem: «${iss(i.want)}».`,`No encontraste este problema: «${iss(i.want)}».`)):'';
  if(i.found&&!i.fixed)what=L('You found the problem, but you did not file the procedure that fixes it.','Encontraste el problema, pero no radicaste el trámite que lo corrige.');
  if(!i.fixed)right=L('Procedure to file','Trámite que había que radicar')+': <b>'+esc(T(PROCS[i.wantFix].t))+'</b> ('+(PROCS[i.wantFix].app.toUpperCase())+')'}
 else if(i.id.startsWith('q:')){const q=i.id.slice(2);title=esc(Q0[q].q[0]);right=L('Answer','Respuesta')+': <b>'+esc(T(Q0[q].o[Q0[q].a]))+'</b>'}
 else if(i.id==='email'){title=ruleName('email');what=L(`${i.pts}/${i.max} points.`,`${i.pts}/${i.max} puntos.`);if(i.check.missingKw&&i.check.missingKw.length)right=L('Pending items you did not mention','Pendientes que no mencionaste')+': '+i.check.missingKw.map(k=>esc(T(CARDS0[k].t))).join(', ')}
 else if(i.id==='dec'){title=ruleName('plan');what=i.got==='ontime'?L(`You kept ${fd(c.order.ship)}.`,`Mantuviste el ${fd(c.order.ship)}.`):i.got==='reschedule'?L(`You rescheduled to ${i.newShip?fd(i.newShip):'—'}.`,`Reprogramaste para el ${i.newShip?fd(i.newShip):'—'}.`):'';
  right=i.want==='ontime'?L(`The company is ready on ${fd(i.ready)}, before the shipping date: <b>keep the date</b>.`,`La empresa queda lista el ${fd(i.ready)}, antes del despacho: <b>se mantiene la fecha</b>.`):L(`The company is ready only on <b>${fd(i.ready)}</b>: reschedule to that date or a little later.`,`La empresa queda lista solo el <b>${fd(i.ready)}</b>: se reprograma para esa fecha o un poco después.`)+(i.late?' '+L('Your date is much later than needed.','Tu fecha es mucho más tarde de lo necesario.'):'')}
 return `<div class="z-item z-no"><h4>${title||esc(ruleName(i.rule))}</h4>${what?`<p>${what}</p>`:''}${right?`<p>${right}</p>`:''}<p>${esc(T(WHY0[i.rule]||WHY0.decision))}</p><p class="z-src">${L('Source','Fuente')}: ${esc(T(SRC0[i.rule]||SRC0.decision))}</p></div>`}
function emailTicks(E,c){const g=c.defects.length,X=expectedOf(c);return [[E.greet&&E.close,L('Greeting and closing','Saludo y despedida')],[E.hs,L('The subheading','La subpartida')],[g?E.pending:true,g?L('What is pending before shipping','Lo pendiente antes de despachar'):L('Nothing pending','Nada pendiente')],[E.date,X.resched?L(`A new date on or after ${fd(X.ready)}`,`Una fecha nueva desde el ${fd(X.ready)}`):L('The shipping date confirmed','La fecha de despacho confirmada')],[E.inspect,L('Inspection at the first U.S. port','Inspección en el primer puerto de EE. UU.')],[E.origin,L('Certification of origin','Certificación de origen')]].map(([y,t])=>`<li class="z-${y?'y':'n'}">${t}</li>`).join('')}

/* ---------- review of the error notebook: fresh questions with new products and dates ---------- */
function reviewQs(){const C=chainData(),r=rng(Date.now()%99991+3),pickR=a=>a[Math.floor(r()*a.length)];
 const rules=Object.entries(C.nb).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);const base=today();
 return rules.map(rule=>{const ship=addDays(base,5+Math.floor(r()*6));
  if(rule==='hs'){const P=pickR(PRODUCTS0),wrong=HS_LINES.filter(h=>h.code!==P.code&&h.code!==P.trap);const o=[P.code,P.trap,pickR(wrong).code];
   return {rule,q:L(`${P.spec[0]} Which subheading?`,`${P.spec[1]} ¿Qué subpartida?`),o:o.map(x=>x+' · '+T(HS_LINES.find(h=>h.code===x).d)),a:0}}
  if(rule==='sig'||rule==='ica'){const exp=addDays(ship,-1-Math.floor(r()*5));const what=rule==='sig'?L('The digital signature','La firma digital'):L('The ICA flower exporter registration','El registro ICA de exportador de flores');
   return {rule,q:L(`${what} is valid until ${fd(exp)}. Today is ${fd(base)} and the shipping date is ${fd(ship)}. How do you mark it?`,`${what} está vigente hasta el ${fd(exp)}. Hoy es ${fd(base)} y el despacho es el ${fd(ship)}. ¿Cómo la marcas?`),o:[L('Expired on the shipping date: renew it','Vencido en la fecha de despacho: hay que renovarlo'),L('Nothing: it is valid today','Nada: hoy está vigente'),L('Does not match the company','No coincide con la empresa')],a:0}}
  if(rule==='rut')return {rule,q:L('A RUT shows box 53: 05 · 07 · 10 · 48 and box 54: 22. Can the company export?','Un RUT tiene casilla 53: 05 · 07 · 10 · 48 y casilla 54: 22. ¿Puede exportar la empresa?'),o:[L('Yes: responsibility 10 and code 22 (Exporter) are there','Sí: están la responsabilidad 10 y el código 22 (Exportador)'),L('No: it also needs code 23','No: también necesita el código 23'),L('No: box 54 must be empty','No: la casilla 54 debe estar vacía')],a:0};
  if(rule==='vuce')return {rule,q:L('The company has no VUCE account yet. What does it need first?','La empresa todavía no tiene usuario en la VUCE. ¿Qué necesita primero?'),o:[L('A valid digital signature, then register in the VUCE','Una firma digital vigente, y luego inscribirse en la VUCE'),L('The DIAN electronic signature is enough','Basta la firma electrónica de la DIAN'),L('The buyer must register for us','El comprador debe inscribirnos')],a:0};
  if(rule==='ponal')return {rule,q:L('The police registration shows a legal representative who left the company last year. How do you mark it?','La inscripción ante la policía muestra un representante legal que salió de la empresa el año pasado. ¿Cómo la marcas?'),o:[L('Does not match the company: update it in the VUCE police module','No coincide con la empresa: actualizarla en el módulo de la policía en la VUCE'),L('Nothing: the company is registered','Nada: la empresa está inscrita'),L('Missing: register again from zero','Falta: inscribirse otra vez desde cero')],a:0};
  if(Q0[rule]){const Q=Q0[rule];return {rule,q:T(Q.q),o:Q.o.map(T),a:Q.a}}
  if(rule==='email')return {rule,q:L('Which reply sentence answers the buyer best?','¿Qué frase le contesta mejor al comprador?'),o:['Before we ship, we need to renew our digital signature; we will confirm the new date as soon as this is done.','We cannot ship. Bye.','Everything is fine, do not worry about anything.'],a:0};
  /* business days: a procedure that takes longer than the time left moves the shipment */
  {const n=PROCS.icaExReg.days,sh=addBusiness(base,4+Math.floor(r()*5)),ready=addBusiness(base,n);
   return {rule:'plan',q:L(`Today is ${fd(base)}. The ICA flower exporter registration takes ${n} business days and the shipment leaves on ${fd(sh)}. What do you tell the buyer?`,`Hoy es ${fd(base)}. El registro ICA de exportador de flores tarda ${n} días hábiles y el envío sale el ${fd(sh)}. ¿Qué le dices al comprador?`),
    o:[L(`We will ship on ${fd(ready)} or later`,`Que despachamos el ${fd(ready)} o después`),L(`We keep ${fd(sh)}: the procedure is already filed`,`Que mantenemos el ${fd(sh)}: el trámite ya está radicado`),L(`We will ship on ${fd(addDays(base,n))} (${n} calendar days)`,`Que despachamos el ${fd(addDays(base,n))} (${n} días calendario)`)],a:0}}})
 .map(x=>{const ord=[0,1,2].sort(()=>r()-.5);return {...x,o:ord.map(j=>x.o[j]),a:ord.indexOf(x.a)}})}
function startReview(){const S=st();S.stg=1;S.rv={qs:reviewQs(),i:0,pick:null,ok:0};S.screen='review';render()}
function vReview(){const S=st(),R=S.rv;if(!R||!R.qs.length){S.screen='hub';render();return}const Q=R.qs[R.i],p=R.pick;
 app.innerHTML=CSS+`<main class="cz"><div class="czTop"><button class="btn2 czBack" id="czBk">‹ ${L('Back','Volver')}</button><span class="z-sp"></span><span class="chip">${L('Review','Repaso')} ${R.i+1}/${R.qs.length} · ${esc(ruleName(Q.rule))}</span></div>
 <div class="czCard"><p style="font-weight:700;font-size:17px;margin-top:0">${esc(Q.q)}</p>${Q.o.map((o,j)=>`<button class="z-opt" data-o="${j}" style="width:100%;text-align:left" ${p!=null?'disabled':''}>${p!=null?(j===Q.a?'✓ ':j===p?'✗ ':''):''}${esc(o)}</button>`).join('')}
 ${p!=null?`<p><b>${p===Q.a?L('Correct: one less in your notebook.','Correcto: uno menos en tu cuaderno.'):L('Not yet: it stays in your notebook.','Todavía no: sigue en tu cuaderno.')}</b> ${esc(T(WHY0[Q.rule]||WHY0.decision))}</p><p style="font-size:12.5px;color:var(--soft)">${L('Source','Fuente')}: ${esc(T(SRC0[Q.rule]||SRC0.decision))}</p><div style="text-align:right"><button class="btn" id="rvN">${R.i<R.qs.length-1?L('Next','Siguiente'):L('Finish','Terminar')}</button></div>`:''}</div></main>`;
 document.getElementById('czBk').onclick=()=>{A.select();S.screen='hub';render()};
 document.querySelectorAll('.z-opt[data-o]').forEach(b=>b.onclick=()=>{R.pick=+b.dataset.o;const C=chainData();if(R.pick===Q.a){R.ok++;C.nb[Q.rule]=Math.max(0,(C.nb[Q.rule]||0)-1);if(!C.nb[Q.rule])delete C.nb[Q.rule];saveG();A.good()}else A.bad();render()});
 const n=document.getElementById('rvN');if(n)n.onclick=()=>{A.select();if(R.i<R.qs.length-1){R.i++;R.pick=null;render()}else{toast(L(`Review done: ${R.ok}/${R.qs.length}.`,`Repaso terminado: ${R.ok}/${R.qs.length}.`));S.screen='hub';render()}}}
