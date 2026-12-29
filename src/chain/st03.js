/* Cadena exportadora · Etapa 3 «Empaque y cadena de frío» — el puesto del coordinador de empaque y calidad.
   Escritorio: tabla de muestreo, hoja de temperaturas, ficha técnica de la planta (cajas, pesos y taras) y teléfono.
   Computador: correo (instrucciones del comprador y del agente de carga), catálogo de estibas (revisar marcas NIMF 15),
   plan de estiba, rótulo, tablero del cuarto frío, inspección por muestreo y lista de empaque con la respuesta.
   Se juega haciendo el trabajo: calcular, revisar, rotular, fijar, contar y decidir. Todo con el kit común. */
import {store} from '../core/store.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {render} from '../ui/router.js';
import {sayBtn} from '../voice/speech.js';
import {CHAIN_STAGES} from './stage0/data.js';
import {fmtDate,fmtDateEs} from './stage0/cases.js';
import {PRODUCTS2,DESTS2,BUYERS2,PACK3,ROOMS3,SYMS3,SYM_ORDER3,PALLETS3,MARK_FAULTS,PLAN3,AQLS3,RULE3,WHY3,SRC3,RULE_SRC3,LATER3,tempRange,tempSrc,boxOf,SMALL3} from './stage03/data.js';
import {genCase3,tourCase3,demoCase3,plan,okOffer,bestOffer,maxHOf} from './stage03/cases.js';
import {grade3,emptyAns3,expected3,perfect3,MAX3,ORIGINS3,originOk,prOf3,val,unread} from './stage03/grade.js';
import {LESSONS3,CONCEPTS3,GLOSS3,TIPS3,CALL3,buyerMail,forwarderMail,MAILKIT3,mailText3,changeMail,countMail,inheritText3} from './stage03/lessons.js';
import {makeDesk,DX,DXp,DT,LG,elOf,spend,num,money} from './kit/desk.js';
import {makeStage} from './kit/stage.js';
import {startTour,tourLine} from './tour0.js';
import {addRoom} from './art/live.js';
import {drawPackHouse,lookPackHouse} from './art/packHouse.js';
import {chainData,T} from './view.js';
addRoom('pack',drawPackHouse,lookPackHouse,'#5d6670','#7f868c');
const P2=(en,es)=>[en,es];
const COMPANY='Ruta Andina Export S.A.S.';
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
const B=c=>BUYERS2.find(b=>b.id===c.buyer);
const PR=c=>PRODUCTS2[c.product];
const KK=c=>PACK3[c.product];
const dec=(n,lg=LG())=>String(n).replace('.',lg==='es'?',':'.');
const kg=n=>money(n,LG());

/* ---------- the day's checklist ---------- */
const f=(a,k)=>Number.isFinite(val(a,k));
/* the boxes of each step, so a figure that cannot be read is named in the hint */
const BOXES={plan:['perLayer','layers','perPallet','pallets','full'],label:['lN','lGross','lNet','lL','lW','lH'],cold:['temp'],quality:['qN','qAc','qRe','qDef'],list:['plPallets','plNet','plGross']};
const BOXN={perLayer:P2('Boxes per layer','Cajas por cama'),layers:P2('Layers','Camas'),perPallet:P2('Boxes per pallet','Cajas por estiba'),pallets:P2('Number of pallets','Número de estibas'),full:P2('Weight of a full pallet','Peso de una estiba llena'),
 lN:P2('Package 1 of','Bulto 1 de'),lGross:P2('Gross weight','Peso bruto'),lNet:P2('Net weight','Peso neto'),lL:P2('Length','Largo'),lW:P2('Width','Ancho'),lH:P2('Height','Alto'),temp:P2('Set-point','Temperatura'),
 qN:P2('Sample','Muestra'),qAc:P2('Ac','Ac'),qRe:P2('Re','Re'),qDef:P2('Defective units','Unidades defectuosas'),plPallets:P2('Pallets','Estibas'),plNet:P2('Total net weight','Peso neto total'),plGross:P2('Total gross weight','Peso bruto total')};
function steps(S){const a=S.ans,u=S.ui;
 return [['read',P2('Read the mails','Leer los correos'),!!u.seen.buyer&&!!u.seen.fwd&&(!a.ev||!!u.seen.chg)&&(!S.c.piQty||!!u.seen.count)],
  ['pallet',P2('Pallet that complies','Estiba que cumple'),!!a.offer],
  ['plan',P2('Pallet plan','Plan de estiba'),['perLayer','layers','perPallet','pallets','full'].every(k=>f(a,k))],
  ['label',P2('Shipping marks','Rótulo'),!!a.lOrigin&&['lN','lGross','lNet','lL','lW','lH'].every(k=>f(a,k))&&String(a.lMark).trim()!==''&&String(a.lPO).trim()!==''&&String(a.lDest).trim()!==''&&(a.syms||[]).length>0],
  ['cold',P2('Cold room','Cuarto frío'),!!a.room&&String(a.temp).trim()!==''&&!unread(a,'temp')],
  ['quality',P2('Sampling inspection','Inspección por muestreo'),String(a.qLetter).trim()!==''&&['qN','qAc','qRe','qDef'].every(k=>f(a,k))&&!!a.qDec],
  ['list',P2('Packing list and reply','Lista de empaque y respuesta'),['plPallets','plNet','plGross'].every(k=>f(a,k))&&!!(a.mail&&a.mail.res&&a.mail.act&&String(a.mail.def??'').trim()!==''&&String(a.mail.ac??'').trim()!=='')]]}
const NOW={read:P2('Open the <b>mail</b> and read what is unread: the buyer\'s packing instructions, the forwarder\'s maximum height and any new notice.','Abre el <b>correo</b> y lee lo que no has abierto: las instrucciones de empaque del comprador, la altura máxima del agente y cualquier aviso nuevo.'),
 pallet:P2('In the <b>Pallet catalog</b>, check each mark and buy the cheapest pallet that complies.','En el <b>Catálogo de estibas</b>, revisa cada marca y compra la estiba más barata que cumpla.'),
 plan:P2('Fill the <b>Pallet plan</b>. Box and pallet data are on the <b>plant spec sheet</b> on your desk.','Llena el <b>Plan de estiba</b>. Los datos de la caja y de la estiba están en la <b>ficha técnica</b> de tu escritorio.'),
 label:P2('Build the <b>Shipping marks</b>: every field, the origin and the symbols that apply.','Arma el <b>Rótulo</b>: todas las casillas, el origen y los pictogramas que aplican.'),
 cold:P2('In the <b>Cold room</b> panel, choose the room, the set-point and the logger.','En el tablero del <b>Cuarto frío</b>, escoge el cuarto, la temperatura y el registrador.'),
 quality:P2('In <b>Inspection</b>: the plan from the table on your desk, the defective units and your decision.','En <b>Inspección</b>: el plan de la tabla de tu escritorio, las unidades defectuosas y tu decisión.'),
 list:P2('Fill the <b>Packing list</b> and reply to the buyer with the result.','Llena la <b>Lista de empaque</b> y responde al comprador con el resultado.')};

/* the hint of a step, naming first any box whose content is not a figure */
for(const [step,keys] of Object.entries(BOXES)){const txt=NOW[step];Object.defineProperty(NOW,step,{get(){const S=store.ch,bad=S&&S.ans?keys.filter(k=>unread(S.ans,k)):[];
 return bad.length?P2(`I cannot read <b>${bad.map(k=>BOXN[k][0]).join(', ')}</b> (marked in red): write only the figure.`,`No entiendo <b>${bad.map(k=>BOXN[k][1]).join(', ')}</b> (en rojo): escribe solo la cifra.`):txt}})}

/* ---------- styles ---------- */
const CSS3=`<style>
.qsRow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 0;border-bottom:1px dashed #d3dae3}
.qsRow b{font-weight:700}.qsRow small{display:block;color:#5b6676;font-size:12px}
.qsStep{display:inline-grid;place-items:center;min-width:30px;padding:2px 6px;border-radius:6px;background:#2f5d3a;color:#fff;font:700 12px 'IBM Plex Mono',monospace;margin-right:6px}
.memo{background:#fffdf2;border:1px solid #d9cfae;border-radius:3px;padding:12px 14px;box-shadow:2px 3px 0 rgba(0,0,0,.15);font:14px/1.5 Inter;color:#2a241c}
.memo h4{margin:0 0 6px;font:700 13px 'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.5px;color:#6b5e48}
.memo table,.pkT{border-collapse:collapse;width:100%;font-size:13px}.memo td,.memo th,.pkT td,.pkT th{border:1px solid #d9cfae;padding:4px 6px;text-align:left}.memo th,.pkT th{background:#f3ead0}
.pkT tr.hi td{background:#fff3c4;font-weight:700}
.ngBox{background:#fff;border:1px solid #d3dae3;border-radius:8px;padding:10px;margin:8px 0}
.offers{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.offer{all:unset;cursor:pointer;display:block;background:#fff;border:2px solid #d3dae3;border-radius:8px;padding:8px;font-size:13px;color:#1b2430}
.offer.on{border-color:#2f7d47;background:#eef8f0}.offer b{font-size:14px}.offer .pr{float:right;font:700 14px 'IBM Plex Mono',monospace;color:#8a2b23}
.offer svg{display:block;width:100%;height:auto;margin:6px 0;border-radius:4px}
.lbl{background:#f7f1e3;border:2px solid #8a6a3e;border-radius:3px;padding:10px;font:13px 'IBM Plex Mono',monospace;color:#2a241c}
.lbl .r{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);gap:4px 8px;align-items:center;margin:3px 0}
.lbl .kIn{font:13px 'IBM Plex Mono',monospace;width:100%;box-sizing:border-box}
.dimRow{display:flex;gap:4px;align-items:center}.dimRow .kIn{width:64px}
.syms{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.sym{all:unset;cursor:pointer;display:grid;justify-items:center;gap:2px;width:74px;padding:6px 4px;border:2px solid #c3ccd7;border-radius:6px;background:#fff;font:11.5px/1.2 Inter;text-align:center;color:#1b2430}
.sym.on{border-color:#1f6fd1;background:#eaf2fd;font-weight:600}.sym svg{width:34px;height:34px}
.rooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.room{all:unset;cursor:pointer;display:block;padding:8px;border:2px solid #c3ccd7;border-radius:8px;background:#f4f8fb;font-size:13px}
.room.on{border-color:#1f6fd1;background:#e3effb;font-weight:600}.room .tdig{display:inline-block;margin-top:4px;padding:2px 6px;background:#0d1b12;color:#59f08a;font:700 13px 'IBM Plex Mono',monospace;border-radius:3px}
.insLog{max-height:260px;overflow:auto;border:1px solid #d3dae3;border-radius:6px}.insLog table{border-collapse:collapse;width:100%;font-size:13px}.insLog td,.insLog th{padding:4px 6px;border-bottom:1px solid #e3e8ee;text-align:left}
.insLog th{position:sticky;top:0;background:#eef2f6}.insLog .mn{color:#5b6676}
.mailPrev{white-space:pre-wrap;background:#f6f8fb;border:1px solid #d3dae3;border-radius:6px;padding:10px;font:13.5px/1.45 Inter;color:#1b2430;margin-top:8px}
.kitRow{margin:8px 0}.kitRow>b{display:block;font-size:13px;margin-bottom:4px}
.kitRow button{all:unset;cursor:pointer;display:block;margin:3px 0;padding:6px 9px;border-radius:6px;border:1px solid #c3ccd7;background:#fff;font:13.5px/1.35 Inter;color:#1b2430}
.kitRow button.on{border-color:#1f6fd1;background:#eaf2fd;font-weight:600}
.plWarn{color:#8a2b23;font-weight:600;font-size:12.5px}
@media(max-width:560px){.qsRow{grid-template-columns:minmax(0,1fr)}.qsRow .kIn{width:100%}.lbl .r{grid-template-columns:minmax(0,1fr)}.sym{width:64px}}
</style>`;

/* ---------- drawings: desk objects, pallet marks, handling symbols ---------- */
const ICO3={
 table:`<svg viewBox="0 0 29 23"><rect x="4" y="2" width="21" height="19" fill="#f4efe2"/><rect x="4" y="2" width="21" height="4" fill="#2f5d3a"/>${[8,11,14,17].map(y=>`<rect x="6" y="${y}" width="17" height="1" fill="#9a8a70"/>`).join('')}<rect x="12" y="7" width="1" height="12" fill="#9a8a70"/><rect x="18" y="7" width="1" height="12" fill="#9a8a70"/></svg>`,
 temps:`<svg viewBox="0 0 29 23"><rect x="5" y="3" width="19" height="17" fill="#e8f4fb"/><rect x="12" y="5" width="4" height="11" rx="2" fill="#fff" stroke="#4a6b85"/><rect x="13" y="10" width="2" height="6" fill="#2f86c8"/><circle cx="14" cy="17" r="2.5" fill="#2f86c8"/><rect x="18" y="7" width="4" height="1" fill="#4a6b85"/><rect x="18" y="10" width="4" height="1" fill="#4a6b85"/></svg>`,
 specs:`<svg viewBox="0 0 29 23"><rect x="6" y="2" width="17" height="20" fill="#fffdf2"/><rect x="9" y="6" width="11" height="7" fill="#c9a06a"/><rect x="9" y="6" width="11" height="1" fill="#e0bd8a"/><rect x="14" y="6" width="1" height="3" fill="#8a6a3e"/><rect x="8" y="15" width="13" height="1" fill="#9a8a70"/><rect x="8" y="18" width="9" height="1" fill="#9a8a70"/></svg>`,
 phone:`<svg viewBox="0 0 29 23"><rect x="4" y="9" width="21" height="12" fill="#2a2d34"/><rect x="6" y="4" width="17" height="6" rx="2" fill="#3a3d46"/><rect x="5" y="3" width="5" height="4" fill="#2a2d34"/><rect x="19" y="3" width="5" height="4" fill="#2a2d34"/><rect x="9" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="13" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="17" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="9" y="16" width="3" height="2" fill="#9aa3ad"/><rect x="13" y="16" width="3" height="2" fill="#9aa3ad"/><rect x="17" y="16" width="3" height="2" fill="#9aa3ad"/></svg>`};
/* the IPPC symbol is drawn as a simple game stand-in (an ear of grain), not as the official artwork */
const ear=(x,y,col)=>`<g fill="${col}"><rect x="${x+5}" y="${y+2}" width="1.4" height="20"/>${[0,1,2,3].map(i=>`<ellipse cx="${x+3.2}" cy="${y+5+i*4}" rx="2.4" ry="1.4" transform="rotate(-35 ${x+3.2} ${y+5+i*4})"/><ellipse cx="${x+8.2}" cy="${y+5+i*4}" rx="2.4" ry="1.4" transform="rotate(35 ${x+8.2} ${y+5+i*4})"/>`).join('')}</g>`;
function markSVG(o){const wood=o.type==='wood',ply=o.type==='ply',bg=wood?'#c99a5b':ply?'#b9a07a':'#3d6e9e',grain=wood?`${[10,22,34,46,58].map(y=>`<path d="M0 ${y} Q60 ${y+4} 120 ${y}" stroke="#a87b43" stroke-width="1" fill="none"/>`).join('')}`:ply?`${Array.from({length:40},(_,i)=>`<rect x="${(i*37)%118}" y="${(i*23)%66}" width="3" height="1.5" fill="#9c845f"/>`).join('')}`:`${[16,34,52].map(y=>`<rect x="0" y="${y}" width="120" height="2" fill="#335d86"/>`).join('')}`;
 let m='';const ink='#1f1f1f';
 if(wood&&o.fault!=='noMark'){const code=o.fault==='noCountry'?o.code.replace(/^CO-/,''):o.code.replace(/-HT$/,''),treat=o.fault==='noTreat'?'':o.fault==='badCode'?'XT':'HT';
  if(o.fault==='hand')m=`<g transform="rotate(-4 60 34)"><path d="M28 14 L90 12 L92 54 L30 56 Z" fill="none" stroke="#2350a0" stroke-width="1.6"/><text x="44" y="32" font-family="'Comic Sans MS','Pixelify Sans',cursive" font-size="10" fill="#2350a0">${esc(code)}</text><text x="44" y="46" font-family="'Comic Sans MS','Pixelify Sans',cursive" font-size="10" fill="#2350a0">HT</text>${ear(32,22,'#2350a0')}</g>`;
  else{const base=`<rect x="26" y="12" width="68" height="44" fill="none" stroke="${ink}" stroke-width="2"/><rect x="48" y="12" width="2" height="44" fill="${ink}"/>${ear(32,22,ink)}<text x="54" y="30" font-family="'IBM Plex Mono',monospace" font-weight="700" font-size="10" fill="${ink}">${esc(code)}</text><text x="54" y="46" font-family="'IBM Plex Mono',monospace" font-weight="700" font-size="11" fill="${ink}">${treat}</text>`;
   m=o.fault==='sticker'?`<rect x="22" y="9" width="76" height="50" fill="#fbfbf5" stroke="#bbb"/><path d="M84 9 L98 9 L98 22 Z" fill="#e6e6dc"/>${base}`:base}}
 return `<svg viewBox="0 0 120 68" role="img" aria-label="${esc(T(o.fault==='none'||!wood?MARK_FAULTS.none:MARK_FAULTS[o.fault]).split(':')[0])}"><rect width="120" height="68" fill="${bg}"/>${grain}${m}</svg>`}
const SYMSVG={
 fragile:`<svg viewBox="0 0 34 34"><path d="M10 4h14l-2 12a5 5 0 0 1-10 0z" fill="none" stroke="#111" stroke-width="2"/><rect x="16" y="20" width="2" height="8" fill="#111"/><rect x="11" y="28" width="12" height="2" fill="#111"/><path d="M15 6l3 4-2 2 3 3" fill="none" stroke="#111" stroke-width="1.4"/></svg>`,
 up:`<svg viewBox="0 0 34 34"><rect x="6" y="30" width="22" height="2" fill="#111"/>${[10,20].map(x=>`<rect x="${x+1}" y="10" width="3" height="18" fill="#111"/><path d="M${x-3} 12 L${x+2.5} 4 L${x+8} 12 Z" fill="#111"/>`).join('')}</svg>`,
 dry:`<svg viewBox="0 0 34 34"><path d="M4 16 Q17 2 30 16 Z" fill="#111"/><rect x="16" y="15" width="2" height="12" fill="#111"/><path d="M18 27 q0 4 -4 3" fill="none" stroke="#111" stroke-width="2"/>${[8,14,20,26].map(x=>`<rect x="${x}" y="2" width="1.5" height="3" fill="#111"/>`).join('')}</svg>`,
 heat:`<svg viewBox="0 0 34 34"><circle cx="17" cy="14" r="5" fill="#111"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="16.2" y="3" width="1.6" height="4" fill="#111" transform="rotate(${a} 17 14)"/>`).join('')}<rect x="6" y="24" width="22" height="7" fill="none" stroke="#111" stroke-width="2"/></svg>`,
 temp:`<svg viewBox="0 0 34 34"><rect x="14" y="3" width="6" height="20" rx="3" fill="none" stroke="#111" stroke-width="2"/><circle cx="17" cy="26" r="5" fill="#111"/><rect x="16" y="10" width="2" height="14" fill="#111"/><rect x="22" y="6" width="8" height="2" fill="#111"/><rect x="22" y="18" width="8" height="2" fill="#111"/><text x="23" y="5" font-size="5" fill="#111">max</text><text x="23" y="24" font-size="5" fill="#111">min</text></svg>`,
 hooks:`<svg viewBox="0 0 34 34"><path d="M17 4v14a6 6 0 1 1-6-6" fill="none" stroke="#111" stroke-width="2.4"/><path d="M5 5 L29 29 M29 5 L5 29" stroke="#111" stroke-width="2.2"/></svg>`,
 stack:`<svg viewBox="0 0 34 34"><rect x="9" y="18" width="16" height="12" fill="#111"/><rect x="11" y="4" width="12" height="9" fill="none" stroke="#111" stroke-width="2"/><path d="M6 3 L28 15 M28 3 L6 15" stroke="#111" stroke-width="2"/></svg>`};

/* ---------- desk papers ---------- */
function viewTable(S){const c=S.c;
 return `<div class="dkPaper"><h3>${L('Sampling plan · level II, normal, single','Plan de muestreo · nivel II, normal, simple')}<span class="auth">MIL-STD-105E</span></h3>
 <div class="memo"><table class="pkT"><tr><th>${L('Lot (units)','Lote (unidades)')}</th><th>${L('Letter','Letra')}</th><th>${L('Sample','Muestra')}</th>${AQLS3.map(a=>`<th>AQL ${dec(a)}<br><small>Ac / Re</small></th>`).join('')}</tr>
  <tr><td>1–${SMALL3}</td><td><b>T</b></td><td>${L('all','todo')}</td><td colspan="${AQLS3.length}">0 / 1 · ${L('every unit is checked (game estimate)','se revisa cada unidad (estimado del juego)')}</td></tr>
  ${PLAN3.map(r=>`<tr><td>${r[0].toLocaleString(LG()==='es'?'es-CO':'en-US')}–${r[1].toLocaleString(LG()==='es'?'es-CO':'en-US')}</td><td><b>${r[2]}</b></td><td>${r[3]}</td>${AQLS3.map(a=>`<td>${r[4][a]?r[4][a].join(' / '):'—'}</td>`).join('')}</tr>`).join('')}</table>
  <p style="margin:8px 0 0;font-size:13px">${DX('Defective units ≤ Ac: accept the lot. ≥ Re: reject it. Count defective units, not defects. — = the standard sends you to another row (arrow); not used in this game.','Unidades defectuosas ≤ Ac: se acepta el lote. ≥ Re: se rechaza. Se cuentan unidades defectuosas, no defectos. — = la norma manda a otra fila (flecha); no se usa en este juego.')}</p>
  <p style="font-size:12px;color:#6b5e48;margin:6px 0 0">${L('Source','Fuente')}: ${esc(T(SRC3.aql))}</p></div></div>`}
function viewTemps(S){return `<div class="dkPaper"><h3>${L('Cold chain sheet','Hoja de cadena de frío')}<span class="auth">${L('quality area','área de calidad')}</span></h3>
 <div class="memo"><table class="pkT"><tr><th>${L('Product','Producto')}</th><th>${L('Room','Cuarto')}</th><th>${L('Set-point','Temperatura')}</th><th>${L('Note','Nota')}</th></tr>
  <tr><td>${L('Roses','Rosas')}</td><td>${esc(T(ROOMS3.rose.t))}</td><td>0–1 °C</td><td>${L('Dry. Some cultivars ethylene-sensitive.','En seco. Algunos cultivares sensibles al etileno.')}</td></tr>
  <tr><td>${L('Gulupa (partially ripe)','Gulupa (parcialmente madura)')}</td><td>${esc(T(ROOMS3.fruit.t))}</td><td>7–10 °C</td><td>${L('90–95% RH. High ethylene producer.','90–95 % HR. Gran productora de etileno.')}</td></tr>
  <tr><td>${L('Cape gooseberry','Uchuva')}</td><td>${esc(T(ROOMS3.fruit.t))}</td><td>2–10 °C</td><td>${L('Game range based on Colombian studies.','Rango del juego basado en estudios colombianos.')}</td></tr>
  <tr><td>${L('Other fresh cut flowers (carnation, chrysanthemum, alstroemeria, gypsophila, hydrangea)','Otras flores frescas de corte (clavel, crisantemo, alstroemeria, gypsophila, hortensia)')}</td><td>${esc(T(ROOMS3.rose.t))}</td><td>0–1 °C</td><td>${L('Most temperate cut flowers (UC Davis).','La mayoría de las flores templadas (UC Davis).')}</td></tr>
  <tr><td>${L('Young rose plants','Plantas de rosa')}</td><td>${esc(T(ROOMS3.rose.t))}</td><td>2–8 °C</td><td>${L('Game estimate, no source: pending validation.','Estimado del juego, sin fuente: pendiente de validación.')}</td></tr>
  <tr><td>${L('Dry goods (soap, coffee, candy, swimwear, preserved roses)','Secos (jabones, café, caramelos, ropa de baño, rosas preservadas)')}</td><td>${esc(T(ROOMS3.dry.t))}</td><td>${L('Ambient','Ambiente')}</td><td>${L('Protect from moisture or heat as the goods need (game estimate).','Proteger de humedad o calor según la mercancía (estimado del juego).')}</td></tr></table>
  <p style="margin:8px 0 0;font-size:13px">${DX('Perishables travel with a temperature logger. Never store passion fruit with roses.','Los perecederos viajan con registrador de temperatura. Nunca guardes gulupa con rosas.')}</p>
  <p style="font-size:12px;color:#6b5e48;margin:6px 0 0">${L('Sources','Fuentes')}: ${esc(T(SRC3.rose))} · ${esc(T(SRC3.passion))} · ${esc(T(SRC3.physalis))}</p></div></div>`}
function viewSpecs(S){const c=S.c,p=PR(c),k=KK(c),bx=boxOf(c.product);
 return `<div class="dkPaper"><h3>${L('Plant spec sheet','Ficha técnica de la planta')}<span class="auth">${esc(COMPANY)}</span></h3>
 <div class="memo"><h4>${DXp(p.name)}</h4><table class="pkT">
  <tr><td>${L('Box (L × W × H)','Caja (largo × ancho × alto)')}</td><td><b>${bx.join(' × ')} cm</b></td></tr>
  <tr><td>${L('Gross weight per box','Peso bruto por caja')}</td><td><b>${kg(p.kg)} kg</b></td></tr>
  <tr><td>${L('Net weight per box','Peso neto por caja')}</td><td><b>${kg(k.net)} kg</b></td></tr>
  <tr><td>${L('Inspection unit','Unidad de inspección')}</td><td><b>${esc(T(k.iu))}</b> · ${k.per} ${L('per box','por caja')}</td></tr></table>
  <h4 style="margin-top:10px">${L('Pallets (base 120 × 100 cm)','Estibas (base 120 × 100 cm)')}</h4><table class="pkT"><tr><th>${L('Type','Tipo')}</th><th>${L('Height','Alto')}</th><th>${L('Tare','Tara')}</th></tr>
  ${Object.values(PALLETS3).map(x=>`<tr><td>${esc(T(x.t))}</td><td>${x.h} cm</td><td>${x.tare} kg</td></tr>`).join('')}</table>
  <p style="font-size:12px;color:#6b5e48;margin:6px 0 0">${L('Net weights, tares and the coffee bag size are game estimates.','Los pesos netos, las taras y la medida del saco de café son estimados del juego.')}</p></div></div>`}

/* ---------- the computer ---------- */
function mails(S){const lg=elOf(S),es=lg==='es',b=B(S.c);
 const c=S.c;
 return [...(S.ans.ev&&c.event?[{id:'chg',from:'Andrea Gómez · Carga Andina Logística',sub:es?`CAMBIO de altura máxima · ${c.ref}`:`CHANGE of maximum height · ${c.ref}`,time:'10:40',body:changeMail(c,lg)}]:[]),
  ...(c.piQty?[{id:'count',from:es?'Bodega · Ruta Andina':'Warehouse · Ruta Andina',sub:es?`Conteo físico · ${c.ref}`:`Physical count · ${c.ref}`,time:'08:30',body:countMail(c,lg)}]:[]),
  {id:'buyer',from:`${b.name} · ${b.co}`,sub:(es?'Instrucciones de empaque · ':'Packing instructions · ')+S.c.ref,time:'07:40',body:buyerMail(S.c,lg)},
  {id:'fwd',from:'Andrea Gómez · Carga Andina Logística',sub:es?`Altura máxima de estiba · ${S.c.ref}`:`Maximum pallet height · ${S.c.ref}`,time:'08:15',body:forwarderMail(S.c,lg)},
  {id:'news',from:es?'Boletín del gremio':'Trade association newsletter',sub:es?'Feria de empaques 2027':'Packaging fair 2027',time:'06:30',body:es?'Invitación a la feria de empaques de 2027.\n\n(Boletín: nada que hacer en este caso.)':'Invitation to the 2027 packaging fair.\n\n(Newsletter: nothing to do in this case.)'}]}
function appMail(S){const u=S.ui,M=mails(S);
 if(u.mail){const m=M.find(x=>x.id===u.mail)||M[0];return `<div class="dkRead"><div class="hd">${L('From','De')}: ${esc(m.from)}<br>${L('Subject','Asunto')}: ${esc(m.sub)}</div><pre style="white-space:pre-wrap;font:14px/1.5 Inter;margin:0">${esc(m.body)}</pre> ${m.id!=='news'&&elOf(S)==='en'?sayBtn(m.body):''}
  <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button>${m.id==='buyer'?`<button class="btn2" data-app-go="label">${L('Open Shipping marks','Abrir el Rótulo')} ›</button>`:m.id==='fwd'||m.id==='chg'?`<button class="btn2" data-app-go="plan">${L('Open the Pallet plan','Abrir el Plan de estiba')} ›</button>`:''}</div></div>`}
 return `<div class="dkInbox">${M.map(m=>`<button class="dkMail ${u.seen[m.id]?'':'unread'}" data-mail="${m.id}"><span class="u"></span><span><b>${esc(m.from)}</b><br>${esc(m.sub)}</span><span class="dt">${m.time}</span></button>`).join('')}</div>`}
function appCatalog(S){const c=S.c,a=S.ans;
 return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('Pallets offered today for this order. Zoom in on each mark before you buy.','Estibas ofrecidas hoy para este pedido. Mira cada marca antes de comprar.')}</p>
 <div class="offers">${c.offers.map(o=>`<button class="offer ${a.offer===o.id?'on':''}" data-offer="${o.id}" ${S.demo?'tabindex="-1"':''} aria-pressed="${a.offer===o.id}"><span class="pr">USD ${o.price}</span><b>${esc(T(PALLETS3[o.type].t))}</b><br><small>${esc(o.sup)}</small>${markSVG(o)}<small>${o.type==='wood'?L('Mark stencilled on two opposite blocks (photo of one).','Marca estarcida en dos bloques opuestos (foto de uno).'):o.type==='ply'?L('Moulded presswood: processed wood.','Aglomerado moldeado: madera procesada.'):L('Injected plastic.','Plástico inyectado.')}</small></button>`).join('')}</div>
 <p class="kNote">${L('Suppliers and prices are fictional (game estimate). The grain-ear symbol stands in for the IPPC symbol.','Proveedores y precios ficticios (estimado del juego). La espiga representa el símbolo de la CIPF.')}</p></div>`}
function appPlan(S){const c=S.c,a=S.ans,off=c.offers.find(o=>o.id===a.offer),pal=off?PALLETS3[off.type]:null,bx=boxOf(c.product);
 const inp=(k,lab,step,hint)=>`<div class="qsRow" data-line="${k}"><span><span class="qsStep">${step}</span><b>${lab}</b>${hint?`<small>${hint}</small>`:''}</span><input class="kIn" id="in_${k}" data-k="${k}" inputmode="decimal" value="${esc(a[k])}" placeholder="0" aria-label="${esc(String(lab))}" ${S.demo?'readonly':''}></div>`;
 const ly=num(a.layers),H=pal&&Number.isFinite(ly)?pal.h+ly*bx[2]:null,mh=maxHOf(c,a),knows=a.ev?!!S.ui.seen.chg:!!S.ui.seen.fwd,over=knows&&H!=null&&H>mh;
 return `<div class="dkForm" style="padding:10px">
 <div class="kGrid2"><div><b>${DXp(PR(c).name)}</b><br><span class="kNote">${c.qty} ${esc(T(PR(c).unit))} · ${L('box','caja')} ${bx.join(' × ')} cm · ${kg(PR(c).kg)} kg ${L('gross','brutos')}</span></div>
  <div class="kNote">${L('Pallet','Estiba')}: <b>${pal?esc(T(pal.t))+` · ${pal.base.join(' × ')} cm · ${L('height','alto')} ${pal.h} cm · ${L('tare','tara')} ${pal.tare} kg`:L('buy it first in the Pallet catalog','cómprala primero en el Catálogo de estibas')}</b><br>${L('Maximum height (forwarder)','Altura máxima (agente)')}: <b>${knows?mh+' cm':a.ev?L('changed: read the new mail','cambió: lee el correo nuevo'):L('read the forwarder\'s mail','lee el correo del agente')}</b></div></div>
 ${a.ev?`<p class="plWarn" id="evNote">⚠ ${L('The forwarder sent a change (Mail): check the layers, pallets, weight and packing list again.','El agente de carga envió un cambio (Correo): revisa otra vez camas, estibas, peso y lista de empaque.')}</p>`:''}
 <div class="ngBox">
  ${inp('perLayer',L('Boxes per layer','Cajas por cama'),'1',L('try the box both ways on the base; keep the larger count','prueba la caja en los dos sentidos sobre la base; quédate con la que da más'))}
  ${inp('layers',L('Layers','Camas'),'2',L('(maximum height − pallet height) ÷ box height, rounded down','(altura máxima − alto de la estiba) ÷ alto de la caja, hacia abajo'))}
  ${H!=null?`<p class="${over?'plWarn':'kNote'}" id="plH">${L(`Pallet height with ${ly} layers: ${H} cm`,`Alto de la estiba con ${ly} camas: ${H} cm`)}${over?L(` — above the ${mh} cm maximum!`,` — ¡pasa la máxima de ${mh} cm!`):''}</p>`:Number.isFinite(ly)?`<p class="kNote" id="plH">${L('Buy the pallet to see the total height (its own height counts).','Compra la estiba para ver el alto total (su propio alto cuenta).')}</p>`:''}
  ${inp('perPallet',L('Boxes per pallet','Cajas por estiba'),'3',L('boxes per layer × layers','cajas por cama × camas'))}
  ${inp('pallets',L('Pallets for the order','Estibas para el pedido'),'4',L(`${c.qty} boxes ÷ boxes per pallet, rounded up`,`${c.qty} cajas ÷ cajas por estiba, hacia arriba`))}
  ${inp('full',L('Gross weight of a full pallet (kg)','Peso bruto de una estiba llena (kg)'),'5',L('boxes per pallet × gross kg per box + pallet tare','cajas por estiba × kg brutos por caja + tara de la estiba'))}
 </div></div>`}
function appLabel(S){const c=S.c,a=S.ans,i=(k,ph,w)=>`<input class="kIn" id="in_${k}" data-k="${k}" value="${esc(a[k])}" placeholder="${esc(ph)}" ${w?`style="width:${w}"`:''} ${S.demo?'readonly':''} aria-label="${esc(ph)}">`;
 const O={poc:'Product of Colombia',mic:'Made in Colombia',city:'Made in Bogotá D.C.',region:'Product of the Andes',none:L('(no origin)','(sin origen)')};
 return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('The marks printed on every box. Follow the buyer\'s instructions (mail).','El rótulo que va impreso en cada caja. Sigue las instrucciones del comprador (correo).')}</p>
 <div class="lbl">
  <div class="r"><span>${DX("Buyer's mark","Marca del comprador")}</span>${i('lMark','ABCD/US')}</div>
  <div class="r"><span>${DX('Destination','Destino')}</span>${i('lDest',L('airport or port','aeropuerto o puerto'))}</div>
  <div class="r"><span>${DX('Order no.','Pedido n.º')}</span>${i('lPO','PO-2027-000')}</div>
  <div class="r"><span>${DX('Package 1 of','Bulto 1 de')}</span><span class="dimRow">${i('lN','N','90px')}</span></div>
  <div class="r"><span>${DX('Gross weight (kg)','Peso bruto (kg)')}</span>${i('lGross','0.0')}</div>
  <div class="r"><span>${DX('Net weight (kg)','Peso neto (kg)')}</span>${i('lNet','0.0')}</div>
  <div class="r"><span>${DX('Dimensions (cm)','Medidas (cm)')}</span><span class="dimRow">${i('lL','L')}×${i('lW','W')}×${i('lH','H')}</span></div>
  <div class="r"><span>${DX('Origin','Origen')}</span><select class="kSel" id="selOrigin" ${S.demo?'disabled':''}><option value="">—</option>${ORIGINS3.map(k=>`<option value="${k}" ${a.lOrigin===k?'selected':''}>${esc(O[k])}</option>`).join('')}</select></div>
  <label style="display:flex;gap:6px;align-items:center;margin-top:6px;font-family:Inter"><input type="checkbox" id="chkContents" ${a.lContents?'checked':''} ${S.demo?'disabled':''}> ${L(`Also print the description: «${PR(c).name[0]}»`,`Imprimir también la descripción: «${PR(c).name[elOf(S)==='es'?1:0]}»`)}</label>
 </div>
 <div class="ngBox"><b>${L('Handling symbols (ISO 780): only those that apply','Pictogramas de manejo (ISO 780): solo los que aplican')}</b>
  <div class="syms">${SYM_ORDER3.map(k=>`<button class="sym ${(a.syms||[]).includes(k)?'on':''}" data-sym="${k}" aria-pressed="${(a.syms||[]).includes(k)}" ${S.demo?'tabindex="-1"':''}>${SYMSVG[k]}<span>${esc(T(SYMS3[k].t))}</span></button>`).join('')}</div>
  <p class="kNote">${L('Simple drawings of the ISO 780 symbols (not the official artwork).','Dibujos sencillos de los símbolos ISO 780 (no el arte oficial).')}</p></div></div>`}
function appCold(S){const c=S.c,a=S.ans,r=S.ui.roomT||{rose:'0.5',fruit:'8.0',dry:'—'};
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>1 · ${L('Where the boxes wait for the truck','Dónde esperan las cajas el camión')}</b>
  <div class="rooms" style="margin-top:6px">${Object.entries(ROOMS3).map(([k,x])=>`<button class="room ${a.room===k?'on':''}" data-room="${k}" ${S.demo?'tabindex="-1"':''} aria-pressed="${a.room===k}">${esc(T(x.t))}<br><span class="tdig">${k==='dry'?L('ambient','ambiente'):r[k]+' °C'}</span><br><small>${k==='rose'?L('Today: roses','Hoy: rosas'):k==='fruit'?L('Today: gulupa, cape gooseberry','Hoy: gulupa, uchuva'):L('Today: dry goods','Hoy: secos')}</small></button>`).join('')}</div></div>
 <div class="ngBox"><b>2 · ${L('Set-point for this load','Temperatura para esta carga')}</b>
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px"><input class="kIn" id="in_temp" data-k="temp" inputmode="decimal" value="${a.temp==='amb'?'':esc(a.temp)}" placeholder="°C" style="width:90px" ${S.demo?'readonly':''} aria-label="°C"> °C <button class="btn2 ${a.temp==='amb'?'on':''}" id="tAmb" ${S.demo?'tabindex="-1"':''}>${L('Ambient (no cold)','Ambiente (sin frío)')}</button></div>
  <p class="kNote">${L('The cold chain sheet on your desk has the range of each product.','La hoja de cadena de frío de tu escritorio tiene el rango de cada producto.')}</p></div>
 <div class="ngBox"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="chkLogger" ${a.logger?'checked':''} ${S.demo?'disabled':''}> <b>3 · ${L('Place a temperature logger in the load','Poner un registrador de temperatura en la carga')}</b></label></div></div>`}
function appInsp(S){const c=S.c,a=S.ans,k=KK(c),fam=c.log,i=(kk,ph,w)=>`<input class="kIn" id="in_${kk}" data-k="${kk}" value="${esc(a[kk])}" placeholder="${ph}" style="width:${w||'70px'}" ${S.demo?'readonly':''} aria-label="${esc(ph)}">`;
 return `<div class="dkForm" style="padding:10px">
 <div class="ngBox"><b>1 · ${L('The plan for this lot','El plan para este lote')}</b><p style="margin:4px 0">${L(`Lot: ${c.qty} boxes × ${k.per} = <b>${c.lot.toLocaleString('en-US')}</b> ${T(k.iuPl)}. Agreed AQL: <b>${c.aql}</b> (major defects).`,`Lote: ${c.qty} cajas × ${k.per} = <b>${c.lot.toLocaleString('es-CO')}</b> ${T(k.iuPl)}. AQL pactado: <b>${dec(c.aql,'es')}</b> (defectos mayores).`)}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">${L('Letter','Letra')} ${i('qLetter','?','52px')} ${L('Sample','Muestra')} ${i('qN','n')} Ac ${i('qAc','Ac','56px')} Re ${i('qRe','Re','56px')}</div>
  <p class="kNote">${L('Use the sampling table on your desk.','Usa la tabla de muestreo de tu escritorio.')}</p></div>
 <div class="ngBox"><b>2 · ${L("Inspector's log",'Informe del inspector')}</b> <small class="kNote">${L(`Sample of ${c.plan.n} ${T(k.iuPl)}, taken at random.`,`Muestra de ${c.plan.n} ${T(k.iuPl)}, tomada al azar.`)}</small>
  <div class="insLog" id="insLog"><table><tr><th>${L('Unit','Unidad')} #</th><th>${L('Finding','Hallazgo')}</th><th>${L('Class','Clase')}</th></tr>${fam.map(x=>`<tr><td>${x.u}</td><td>${esc(T(x.d))}</td><td class="${x.maj?'':'mn'}">${x.maj?L('major','mayor'):L('minor','menor')}</td></tr>`).join('')}</table></div>
  <div class="qsRow"><span><b>${L('Defective units (major)','Unidades defectuosas (mayores)')}</b><small>${L('a unit with two major findings counts once; minor findings do not count','una unidad con dos hallazgos mayores cuenta una vez; los menores no cuentan')}</small></span>${i('qDef','0')}</div></div>
 <div class="ngBox"><b>3 · ${L('Decision','Decisión')}</b><div class="kRadio" style="flex-direction:column;align-items:stretch;margin-top:6px">${[['accept',P2('Accept the lot: release it for shipping','Aceptar el lote: liberarlo para despacho')],['reject',P2('Reject the lot: hold it to sort and re-inspect','Rechazar el lote: retenerlo para seleccionar y reinspeccionar')]].map(([v,t])=>`<label class="${a.qDec===v?'on':''}"><input type="radio" name="qdec" value="${v}" ${a.qDec===v?'checked':''} ${S.demo?'disabled':''}>${DXp(t)}</label>`).join('')}</div><p class="kNote" id="qRisk">${L('Each mistake costs: holding a lot that passed loses the booking (stage 5); releasing a lot that failed sends defects to the buyer (stage 9).','Cada error cuesta: retener un lote que cumple hace perder la reserva (etapa 5); liberar uno que no cumple manda defectos al comprador (etapa 9).')}</p></div></div>`}
function appList(S){const c=S.c,a=S.ans,b=B(c),D=DESTS2[c.dest],es=elOf(S)==='es',k=es?1:0,m=a.mail||{};
 const i=(kk,ph)=>`<input class="kIn" id="in_${kk}" data-k="${kk}" inputmode="decimal" value="${esc(a[kk])}" placeholder="${ph}" style="width:110px" ${S.demo?'readonly':''} aria-label="${esc(ph)}">`;
 const row=(part,lab,opts)=>`<div class="kitRow" data-kit="${part}"><b>${lab}</b>${opts.map(o=>`<button class="${m[part]===o?'on':''}" data-km="${part}:${o}" ${S.demo?'tabindex="-1"':''}>${esc(MAILKIT3[part][o][k])}</button>`).join('')}</div>`;
 return `<div class="dkForm" style="padding:10px">${a.ev?`<p class="plWarn">⚠ ${L('The maximum height changed: the pallets and weights must follow the new plan.','Cambió la altura máxima: las estibas y los pesos deben seguir el plan nuevo.')}</p>`:''}<div class="kDoc"><h4>${DX('PACKING LIST','LISTA DE EMPAQUE')} · ${esc(c.ref)}</h4><dl>
  <dt>${DX('Shipper','Exportador')}</dt><dd>${esc(COMPANY)} · Bogotá, Colombia</dd><dt>${DX('Consignee','Consignatario')}</dt><dd>${esc(b.co)} · ${esc(D.city)}</dd>
  <dt>${DX('Goods','Mercancía')}</dt><dd>${DXp(PR(c).name)} · HS ${PR(c).hs}</dd><dt>${DX('Boxes','Cajas')}</dt><dd><b>${c.qty}</b></dd>
  <dt>${DX('Pallets','Estibas')}</dt><dd>${i('plPallets','0')}</dd>
  <dt>${DX('Total net weight (kg)','Peso neto total (kg)')}</dt><dd>${i('plNet','0.0')}</dd>
  <dt>${DX('Total gross weight (kg)','Peso bruto total (kg)')}</dt><dd>${i('plGross','0.0')}</dd></dl>
  <p class="kNote">${L('Net: boxes × net kg. Gross: boxes × gross kg + pallets × tare.','Neto: cajas × kg netos. Bruto: cajas × kg brutos + estibas × tara.')}</p></div>
 <div class="ngBox"><b>${es?L('Reply to the buyer (in Spanish)','Respuesta al comprador (en español)'):L('Reply to the buyer in English','Respuesta al comprador en inglés')}</b>
  ${row('res',L('Result','Resultado'),['pass','fail'])}${row('act',L('What happens now','Qué pasa ahora'),['ship','hold'])}
  <div class="fixRow"><span>${L('Defective units found','Unidades defectuosas encontradas')}</span><input class="kIn" id="in_mDef" data-mk="def" inputmode="numeric" value="${esc(m.def??'')}" placeholder="0" ${S.demo?'readonly':''} aria-label="${L('Defective units found','Unidades defectuosas encontradas')}"></div>
  <div class="fixRow"><span>${L('Acceptance number (Ac)','Número de aceptación (Ac)')}</span><input class="kIn" id="in_mAc" data-mk="ac" inputmode="numeric" value="${esc(m.ac??'')}" placeholder="0" ${S.demo?'readonly':''} aria-label="${L('Acceptance number','Número de aceptación')}"></div>
  <div class="mailPrev" id="mprev" lang="${es?'es':'en'}">${esc(mailText3(c,m,a,es?'es':'en').replace(/(Your name|Tu nombre)/,chainData().name||'$&'))||L('Choose the result to see the email.','Escoge el resultado para ver el correo.')}</div> ${m.res&&!es?sayBtn(mailText3(c,m,a,'en')):''}</div></div>`}

/* ---------- the change in the middle of the shift ---------- */
const planDone=a=>['perLayer','layers','perPallet','pallets','full'].every(k=>f(a,k));
const pending=S=>!!(S.c&&S.c.event&&!S.ans.ev&&!S.demo);
function fireEvent(S){S.ans.ev=true;A.select();render()}

/* ---------- events ---------- */
function wire(S,refresh){const a=S.ans,u=S.ui;
 /* it arrives once the plan is written and the student moves on to something else */
 if(pending(S)&&planDone(a)&&u.app&&u.app!=='plan')setTimeout(()=>{if(store.ch===S&&S.screen==='desk'&&pending(S)&&S.ui.app!=='plan')fireEvent(S)},0);
 document.querySelectorAll('[data-app-go]').forEach(b=>b.onclick=()=>{u.app=b.dataset.appGo;u.seen['app:'+u.app]=true;A.tick();render()});
 const mark=(i,k)=>i.classList.toggle('k-bad',unread(a,k));
 document.querySelectorAll('input.kIn[data-k]').forEach(i=>{const k=i.dataset.k;if(Object.values(BOXES).some(x=>x.includes(k)))mark(i,k)});
 document.querySelectorAll('input.kIn[data-k]').forEach(i=>i.oninput=()=>{a[i.dataset.k]=i.value;if(Object.values(BOXES).some(x=>x.includes(i.dataset.k)))mark(i,i.dataset.k);if(i.dataset.k==='layers'){const el=document.getElementById('plH');if(el||i.value!=='')return render()}refresh()});
 document.querySelectorAll('[data-offer]').forEach(b=>b.onclick=()=>{a.offer=b.dataset.offer;spend(S,2);A.tick();render()});
 document.querySelectorAll('[data-sym]').forEach(b=>b.onclick=()=>{const k=b.dataset.sym,s=new Set(a.syms||[]);s.has(k)?s.delete(k):s.add(k);a.syms=[...s];A.tick();render()});
 document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{a.room=b.dataset.room;spend(S,1);A.tick();render()});
 const ta=document.getElementById('tAmb');if(ta)ta.onclick=()=>{a.temp=a.temp==='amb'?'':'amb';A.tick();render()};
 const tt=document.getElementById('in_temp');if(tt){mark(tt,'temp');tt.oninput=()=>{a.temp=tt.value;mark(tt,'temp');refresh()}}
 const so=document.getElementById('selOrigin');if(so)so.onchange=()=>{a.lOrigin=so.value;A.tick();refresh()};
 const cc=document.getElementById('chkContents');if(cc)cc.onchange=()=>{a.lContents=cc.checked;A.tick();refresh()};
 const cl=document.getElementById('chkLogger');if(cl)cl.onchange=()=>{a.logger=cl.checked;A.tick();refresh()};
 document.querySelectorAll('input[name=qdec]').forEach(r=>r.onchange=()=>{a.qDec=r.value;spend(S,2);A.tick();render()});
 document.querySelectorAll('input[data-mk]').forEach(i=>i.oninput=()=>{a.mail={...(a.mail||{}),[i.dataset.mk]:i.value};const mp=document.getElementById('mprev');if(mp)mp.textContent=mailText3(S.c,a.mail,a,elOf(S)).replace(/(Your name|Tu nombre)/,chainData().name||'$&');refresh()});
 document.querySelectorAll('[data-km]').forEach(b=>b.onclick=()=>{const [p,v]=b.dataset.km.split(':');a.mail={...(a.mail||{}),[p]:v};spend(S,1);A.tick();render()})}

/* ---------- the solution, step by step ---------- */
const PHASES=[['read',P2('Mails','Correos')],['pallet',P2('Pallet','Estiba')],['plan',P2('Plan','Plan')],['label',P2('Marks','Rótulo')],['cold',P2('Cold','Frío')],['quality',P2('Quality','Calidad')],['list',P2('Packing list','Lista')]];
const K=(en,es)=>[en,es];
function demoSteps(c){const X=expected3(c,{offer:bestOffer(c).id}),pa=perfect3(c),s=[],k=KK(c),bx=X.box,o=X.best,R=X.temp;
 s.push({ph:'read',ti:P2("The buyer's instructions","Las instrucciones del comprador"),ui:{app:'mail',mail:'buyer',doc:null},seen:'buyer',tg:'.dkRead',src:'marks',keys:[K(`Mark ${c.mark}`,`Marca ${c.mark}`),K(`AQL ${c.aql}`,`AQL ${dec(c.aql,'es')}`),K('No contents on the box','Sin contenido en la caja')],
  t:P2('The buyer says how to mark every box and which AQL the inspection must meet.','El comprador dice cómo rotular cada caja y qué AQL debe cumplir la inspección.')});
 s.push({ph:'read',ti:P2('The maximum height','La altura máxima'),ui:{app:'mail',mail:'fwd'},seen:'fwd',tg:'.dkRead',src:'plan',keys:[K(`${c.maxH} cm with the pallet`,`${c.maxH} cm con la estiba`),K('Base 120 × 100','Base 120 × 100')],t:P2('The forwarder gives the height the aircraft or container accepts.','El agente de carga da la altura que acepta el avión o el contenedor.')});
 s.push({ph:'pallet',ti:P2('Check the marks and buy','Revisar las marcas y comprar'),ui:{app:'catalog'},fill:a=>{a.offer=o.id},tg:'.offers',src:'ispm',keys:[...c.offers.filter(x=>x.type==='wood'&&x.fault!=='none').map(x=>K(T([MARK_FAULTS[x.fault][0].split(':')[0],''])||MARK_FAULTS[x.fault][0],MARK_FAULTS[x.fault][1])),K(`Cheapest that complies: USD ${o.price}`,`La más barata que cumple: USD ${o.price}`)],
  t:P2('A wooden pallet needs the full ISPM 15 mark. Plastic and presswood need none. Then the price decides.','Una estiba de madera necesita la marca NIMF 15 completa. El plástico y el aglomerado no necesitan. Luego decide el precio.')});
 s.push({ph:'plan',ti:P2('Boxes per layer','Cajas por cama'),ui:{app:'plan'},fill:a=>{a.perLayer=pa.perLayer},tg:'[data-line="perLayer"]',src:'plan',keys:[K(`${bx[0]}×${bx[1]} → ${X.o1}`,`${bx[0]}×${bx[1]} → ${X.o1}`),K(`${bx[1]}×${bx[0]} → ${X.o2}`,`${bx[1]}×${bx[0]} → ${X.o2}`),K(`Keep ${X.perLayer}`,`Quédate con ${X.perLayer}`)],t:P2('Both orientations on the 120 × 100 base; the larger count wins.','Las dos orientaciones sobre la base de 120 × 100; gana la que da más.')});
 s.push({ph:'plan',ti:P2('Layers and pallets','Camas y estibas'),ui:{app:'plan'},fill:a=>{a.layers=pa.layers;a.perPallet=pa.perPallet;a.pallets=pa.pallets},tg:'[data-line="layers"]',src:'plan',keys:[K(`(${c.maxH} − ${PALLETS3[X.pal].h}) ÷ ${bx[2]} = ${X.layers}`,`(${c.maxH} − ${PALLETS3[X.pal].h}) ÷ ${bx[2]} = ${X.layers}`),K(`${X.perLayer} × ${X.layers} = ${X.perPallet}`,`${X.perLayer} × ${X.layers} = ${X.perPallet}`),K(`${c.qty} ÷ ${X.perPallet} → ${X.pallets}`,`${c.qty} ÷ ${X.perPallet} → ${X.pallets}`)],t:P2('Layers round down so the pallet stays under the limit; pallets round up so no box is left behind.','Las camas se redondean hacia abajo para no pasar el límite; las estibas hacia arriba para no dejar cajas.')});
 s.push({ph:'plan',ti:P2('Weight of a full pallet','Peso de una estiba llena'),ui:{app:'plan'},fill:a=>{a.full=pa.full},tg:'[data-line="full"]',src:'plan',keys:[K(`${X.perPallet} × ${PR(c).kg} + ${PALLETS3[X.pal].tare} = ${X.full} kg`,`${X.perPallet} × ${dec(PR(c).kg,'es')} + ${PALLETS3[X.pal].tare} = ${dec(X.full,'es')} kg`)],t:P2('Gross weight includes the pallet itself.','El peso bruto incluye la estiba misma.')});
 s.push({ph:'label',ti:P2('The shipping marks','El rótulo'),ui:{app:'label'},fill:a=>{for(const kk of ['lMark','lDest','lPO','lN','lGross','lNet','lL','lW','lH'])a[kk]=pa[kk];a.lOrigin='poc';a.lContents=false},tg:'.lbl',src:c.dest==='us'?'cfr':'marks',keys:[K('Product of Colombia','Product of Colombia'),K(`Package 1 of ${c.qty}`,`Bulto 1 de ${c.qty}`),K(`${PR(c).kg} / ${k.net} kg`,`${dec(PR(c).kg,'es')} / ${dec(k.net,'es')} kg`)],t:P2('Every field the buyer asked for, origin in English, and no description of the contents.','Cada casilla que pidió el comprador, el origen en inglés y sin describir el contenido.')});
 s.push({ph:'label',ti:P2('Handling symbols','Pictogramas'),ui:{app:'label'},fill:a=>{a.syms=pa.syms.slice()},tg:'.syms',src:'iso780',keys:X.syms.map(kk=>K(SYMS3[kk].t[0],SYMS3[kk].t[1])),t:P2('Only the symbols that fit these goods.','Solo los pictogramas que le sirven a esta mercancía.')});
 s.push({ph:'cold',ti:P2('Room, set-point and logger','Cuarto, temperatura y registrador'),ui:{app:'cold'},fill:a=>{a.room=pa.room;a.temp=pa.temp;a.logger=pa.logger},tg:'.rooms',src:tempSrc(c.product),keys:R?[K(ROOMS3[X.room].t[0],ROOMS3[X.room].t[1]),K(`${R[0]}–${R[1]} °C`,`${R[0]}–${R[1]} °C`),K('Logger on','Registrador puesto')]:[K('Dry warehouse','Bodega seca'),K('Ambient','Ambiente')],t:R?P2('A perishable: its own room, its range and a logger.','Un perecedero: su cuarto, su rango y un registrador.'):P2('Dry goods do not need cold: ambient, protected from moisture or heat.','Lo seco no necesita frío: ambiente, protegido de humedad o calor.')});
 s.push({ph:'quality',ti:P2('The plan from the table','El plan de la tabla'),ui:{app:'insp'},fill:a=>{a.qLetter=pa.qLetter;a.qN=pa.qN;a.qAc=pa.qAc;a.qRe=pa.qRe},tg:'#in_qLetter',src:'aql',keys:[K(`Lot ${c.lot} → ${X.qLetter}, n = ${X.qN}`,`Lote ${c.lot} → ${X.qLetter}, n = ${X.qN}`),K(`AQL ${c.aql}: Ac ${X.qAc}, Re ${X.qRe}`,`AQL ${dec(c.aql,'es')}: Ac ${X.qAc}, Re ${X.qRe}`)],t:P2('The lot size gives the row; the AQL gives the column.','El tamaño del lote da la fila; el AQL da la columna.')});
 s.push({ph:'quality',ti:P2('Count and decide','Contar y decidir'),ui:{app:'insp'},fill:a=>{a.qDef=pa.qDef;a.qDec=pa.qDec},tg:'#insLog',src:'aql',keys:[K(`${c.log.length} findings, ${X.qDef} defective units`,`${c.log.length} hallazgos, ${X.qDef} unidades defectuosas`),K(X.qDec==='accept'?`${X.qDef} ≤ Ac ${X.qAc}: accept`:`${X.qDef} ≥ Re ${X.qRe}: reject`,X.qDec==='accept'?`${X.qDef} ≤ Ac ${X.qAc}: se acepta`:`${X.qDef} ≥ Re ${X.qRe}: se rechaza`)],t:P2('Count units with a major finding, each once. Minor findings do not count.','Cuenta las unidades con hallazgo mayor, cada una una vez. Los menores no cuentan.')});
 s.push({ph:'list',ti:P2('Packing list and reply','Lista de empaque y respuesta'),ui:{app:'list'},fill:a=>{a.plPallets=pa.plPallets;a.plNet=pa.plNet;a.plGross=pa.plGross;a.mail=pa.mail},tg:'.kDoc',src:'plan',keys:[K(`${X.pallets} pallets`,`${X.pallets} estibas`),K(`Net ${X.totNet} kg`,`Neto ${dec(X.totNet,'es')} kg`),K(`Gross ${X.totGross} kg`,`Bruto ${dec(X.totGross,'es')} kg`)],t:P2('Documents and the booking will use exactly these numbers.','Los documentos y la reserva usarán exactamente estos números.')});
 return s}

/* ---------- the desk definition ---------- */
let stage=null;
const desk=makeDesk({n:3,scene:'pack',role:P2('Packing and Quality Coordinator','Coordinador de empaque y calidad'),title:CHAIN_STAGES[3].t,company:()=>COMPANY,startMin:7*60,
 dateLine:c=>fd(c.base),counter:S=>[P2('Pallets','Estibas'),S.ans.pallets!==''?String(S.ans.pallets):'—'],
 objs:[['table',P2('Sampling table','Tabla de muestreo'),ICO3.table],['temps',P2('Cold chain sheet','Hoja de frío'),ICO3.temps],['specs',P2('Plant spec sheet','Ficha técnica'),ICO3.specs],['phone',P2('Phone','Teléfono'),ICO3.phone]],
 apps:[['mail',P2('Mail','Correo'),'#1f6fd1',S=>mails(S).filter(m=>!S.ui.seen[m.id]&&m.id!=='news').length],['catalog',P2('Pallet catalog','Catálogo de estibas'),'#8a6a3e'],['plan',P2('Pallet plan','Plan de estiba'),'#2f5d3a'],['label',P2('Shipping marks','Rótulo'),'#6b3d8a'],['cold',P2('Cold room','Cuarto frío'),'#2f86c8'],['insp',P2('Inspection','Inspección'),'#8a2b23'],['list',P2('Packing list','Lista de empaque'),'#1f4e79']],
 views:{table:viewTable,temps:viewTemps,specs:viewSpecs},appViews:{mail:appMail,catalog:appCatalog,plan:appPlan,label:appLabel,cold:appCold,insp:appInsp,list:appList},css:CSS3,
 emptyDesk:P2('The sampling table, the cold chain sheet, the plant spec sheet (boxes, weights, pallets) and the phone. Open the mail on the computer to start.','La tabla de muestreo, la hoja de cadena de frío, la ficha técnica de la planta (cajas, pesos, estibas) y el teléfono. Abre el correo en el computador para empezar.'),
 steps,now:NOW,doneLine:P2('<b>Everything is ready:</b> stamp and hand over the packing list.','<b>Todo listo:</b> sella y entrega la lista de empaque.'),tips:TIPS3,calls:CALL3,wire,seal:()=>{const S=store.ch;if(S&&pending(S))return fireEvent(S);stage.seal()},chainData:()=>stage.chainData(),
 sealLabel:P2('STAMP · HAND OVER PACKING LIST','SELLAR · ENTREGAR LISTA DE EMPAQUE'),demoSteps,inheritText:inheritText3,phases:PHASES,emptyAns:emptyAns3,demoSeen:['buyer','fwd'],
 rules:['layer','layers','pallets','ispm','cheap','origin','marks','syms','temp','eth','logger','aql'],RULE:RULE3,WHY:WHY3,SRC:SRC3,RULE_SRC:RULE_SRC3,
 rulesNote:P2('The company, buyers, suppliers, prices, net weights and tares are fictional. ISPM 15, the US origin rule, the storage temperatures and the sampling plan are real (checked 28 December 2026; sampling values pending validation by a quality expert).','La empresa, los compradores, los proveedores, los precios, los pesos netos y las taras son ficticios. La NIMF 15, la regla de origen de EE. UU., las temperaturas y el plan de muestreo son reales (revisados el 28 de diciembre de 2026; valores de muestreo pendientes de validación por un experto en calidad).'),
 help:P2('<p>The goods are sold. You buy a pallet that complies with <b>ISPM 15</b>, make the <b>pallet plan</b> under the forwarder\'s height, print the <b>shipping marks</b>, keep the <b>cold chain</b>, run the <b>sampling inspection</b> and hand over the <b>packing list</b>.</p><p>Everything you need is on your desk: the sampling table, the cold chain sheet and the plant spec sheet. The phone calls Juan if you get stuck (it counts).</p>','<p>La mercancía está vendida. Compras una estiba que cumple la <b>NIMF 15</b>, haces el <b>plan de estiba</b> bajo la altura del agente, imprimes el <b>rótulo</b>, cuidas la <b>cadena de frío</b>, haces la <b>inspección por muestreo</b> y entregas la <b>lista de empaque</b>.</p><p>Todo lo que necesitas está en tu escritorio: la tabla de muestreo, la hoja de cadena de frío y la ficha técnica. El teléfono llama a Juan si te trabas (cuenta).</p>')});

/* ---------- the induction ---------- */
const appOr=(S,app,sel)=>S.ui.app!==app?`.dkApp[data-app="${app}"]`:sel;
const objOr=(S,obj,sel)=>S.ui.doc!==obj?`.dkObj[data-obj="${obj}"]`:sel;
const XT=S=>expected3(S.c,S.ans);
export const TOUR3=[
 {pane:'desk',tg:()=>'.dkScene',ck:['plan'],ti:P2('Welcome to the packing house','Bienvenido a la bodega de empaque'),what:P2('You are the new packing and quality coordinator. Sales closed the deal; you make sure the goods leave well packed, marked, cold and inspected.','Eres el nuevo coordinador de empaque y calidad. Ventas cerró el negocio; tú te aseguras de que la mercancía salga bien empacada, rotulada, fría e inspeccionada.')},
 {pane:'desk',tg:()=>'.dkObjs',ti:P2('Your desk','Tu escritorio'),what:P2('The sampling table, the cold chain sheet, the plant spec sheet and the phone to call Juan.','La tabla de muestreo, la hoja de cadena de frío, la ficha técnica de la planta y el teléfono para llamar a Juan.')},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.mail==='buyer'?'.dkRead':'.dkMail[data-mail="buyer"]'),ti:P2("The buyer's instructions","Las instrucciones del comprador"),what:P2('Every order comes with how the buyer wants it marked and inspected.','Cada pedido trae cómo quiere el comprador que se rotule y se inspeccione.'),todo:P2('Open the Mail and the buyer\'s instructions.','Abre el Correo y las instrucciones del comprador.'),done:S=>!!S.ui.seen.buyer},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.mail==='fwd'?'.dkRead':'.dkMail[data-mail="fwd"]'),ti:P2("The forwarder's limit","El límite del agente"),what:S=>P2(`The forwarder accepts pallets up to ${S.c.maxH} cm, pallet included.`,`El agente acepta estibas de hasta ${S.c.maxH} cm, estiba incluida.`),todo:P2('Open the forwarder\'s mail.','Abre el correo del agente de carga.'),done:S=>!!S.ui.seen.fwd},
 {pane:'pc',tg:S=>appOr(S,'catalog','.offers'),ck:['ispm'],ti:P2('Check the marks','Revisar las marcas'),what:S=>{const bad=S.c.offers.find(o=>o.type==='wood'&&o.fault!=='none');return P2(`One wooden pallet is cheap but its mark fails: ${MARK_FAULTS[bad.fault][0].toLowerCase()}. The valid wooden one is the cheapest that complies.`,`Una estiba de madera es barata pero su marca falla: ${MARK_FAULTS[bad.fault][1].toLowerCase()}. La de madera válida es la más barata que cumple.`)},todo:P2('Buy the wooden pallet with the complete mark.','Compra la estiba de madera con la marca completa.'),done:S=>S.ans.offer===bestOffer(S.c).id,warn:S=>S.ans.offer&&S.ans.offer!==bestOffer(S.c).id?P2('Not that one: check the mark and the price again.','Esa no: revisa otra vez la marca y el precio.'):null},
 {pane:'desk',tg:S=>objOr(S,'specs','.memo'),ti:P2('The plant spec sheet','La ficha técnica'),what:S=>{const bx=boxOf(S.c.product);return P2(`Box ${bx.join(' × ')} cm, ${PR(S.c).kg} kg gross; the pallet\'s height and tare.`,`Caja de ${bx.join(' × ')} cm, ${dec(PR(S.c).kg,'es')} kg brutos; el alto y la tara de la estiba.`)},todo:P2('Open the plant spec sheet.','Abre la ficha técnica.'),done:S=>S.ui.doc==='specs'},
 {pane:'pc',tg:S=>appOr(S,'plan','[data-line="perLayer"]'),ti:P2('Boxes per layer','Cajas por cama'),what:S=>{const X=XT(S),bx=X.box;return P2(`${bx[0]} along 120 and ${bx[1]} along 100: ${X.o1}. Turned: ${X.o2}. Keep ${X.perLayer}.`,`${bx[0]} a lo largo de 120 y ${bx[1]} a lo largo de 100: ${X.o1}. Girada: ${X.o2}. Quédate con ${X.perLayer}.`)},todo:P2('Type the boxes per layer.','Escribe las cajas por cama.'),done:S=>num(S.ans.perLayer)===XT(S).perLayer},
 {pane:'pc',tg:()=>'[data-line="layers"]',ti:P2('Layers','Camas'),what:S=>{const X=XT(S);return P2(`(${S.c.maxH} − ${PALLETS3[X.pal].h}) ÷ ${X.box[2]} = ${((S.c.maxH-PALLETS3[X.pal].h)/X.box[2]).toFixed(2)}: down to ${X.layers}.`,`(${S.c.maxH} − ${PALLETS3[X.pal].h}) ÷ ${X.box[2]} = ${dec(((S.c.maxH-PALLETS3[X.pal].h)/X.box[2]).toFixed(2),'es')}: hacia abajo, ${X.layers}.`)},todo:P2('Type the layers.','Escribe las camas.'),done:S=>num(S.ans.layers)===XT(S).layers},
 {pane:'pc',tg:()=>'[data-line="pallets"]',ti:P2('Pallets','Estibas'),what:S=>{const X=XT(S);return P2(`${X.perLayer} × ${X.layers} = ${X.perPallet} per pallet; ${S.c.qty} ÷ ${X.perPallet} → ${X.pallets} pallets (always up).`,`${X.perLayer} × ${X.layers} = ${X.perPallet} por estiba; ${S.c.qty} ÷ ${X.perPallet} → ${X.pallets} estibas (siempre hacia arriba).`)},todo:P2('Type boxes per pallet and pallets.','Escribe cajas por estiba y estibas.'),done:S=>num(S.ans.perPallet)===XT(S).perPallet&&num(S.ans.pallets)===XT(S).pallets},
 {pane:'pc',tg:()=>'[data-line="full"]',ti:P2('Weight of a full pallet','Peso de una estiba llena'),what:S=>{const X=XT(S);return P2(`${X.perPallet} × ${PR(S.c).kg} + ${PALLETS3[X.pal].tare} = ${X.full} kg.`,`${X.perPallet} × ${dec(PR(S.c).kg,'es')} + ${PALLETS3[X.pal].tare} = ${dec(X.full,'es')} kg.`)},todo:P2('Type the gross weight of a full pallet.','Escribe el peso bruto de una estiba llena.'),done:S=>Math.abs(val(S.ans,'full')-XT(S).full)<=1},
 {pane:'pc',tg:S=>appOr(S,'label','.lbl'),ck:['marks'],ti:P2('The shipping marks','El rótulo'),what:S=>P2(`Mark ${S.c.mark}, destination, order ${S.c.ref}, package 1 of ${S.c.qty}, weights, dimensions and «Product of Colombia». Nothing about the contents.`,`Marca ${S.c.mark}, destino, pedido ${S.c.ref}, bulto 1 de ${S.c.qty}, pesos, medidas y «Product of Colombia». Nada sobre el contenido.`),todo:P2('Fill every field of the marks and choose the origin.','Llena todas las casillas del rótulo y escoge el origen.'),done:S=>{const g=grade3(S.c,S.ans).items;return ['origin','contents','pkgs','weights','dims','ids'].every(id=>g.find(i=>i.id===id).ok)}},
 {pane:'pc',tg:()=>'.syms',ck:['syms'],ti:P2('Handling symbols','Pictogramas'),what:P2('Cape gooseberry is perishable and travels upright in clamshells: temperature limits and this way up. Nothing else.','La uchuva es perecedera y viaja derecha en bandejas: límites de temperatura y este lado arriba. Nada más.'),todo:P2('Choose only those two symbols.','Escoge solo esos dos pictogramas.'),done:S=>(S.ans.syms||[]).slice().sort().join()===XT(S).syms.join()},
 {pane:'pc',tg:S=>appOr(S,'cold','.rooms'),ck:['cold'],ti:P2('The cold room','El cuarto frío'),what:P2('Cape gooseberry goes to the fruit room, refrigerated (2–10 °C), with a logger.','La uchuva va al cuarto de frutas, refrigerada (2–10 °C), con registrador.'),todo:P2('Choose the fruit room, type a set-point in the range and place the logger.','Escoge el cuarto de frutas, escribe una temperatura del rango y pon el registrador.'),done:S=>{const g=grade3(S.c,S.ans).items;return ['room','temp','logger'].every(id=>g.find(i=>i.id===id).ok)}},
 {pane:'pc',tg:S=>appOr(S,'insp','#in_qLetter'),ck:['aql'],ti:P2('The sampling plan','El plan de muestreo'),what:S=>P2(`Lot of ${S.c.lot} clamshells: letter ${S.c.plan.letter}, sample ${S.c.plan.n}. AQL 2.5: Ac ${S.c.plan.ac}, Re ${S.c.plan.re}.`,`Lote de ${S.c.lot} bandejas: letra ${S.c.plan.letter}, muestra ${S.c.plan.n}. AQL 2,5: Ac ${S.c.plan.ac}, Re ${S.c.plan.re}.`),todo:P2('Type the letter, sample, Ac and Re.','Escribe la letra, la muestra, Ac y Re.'),done:S=>{const g=grade3(S.c,S.ans).items;return ['plan','acre'].every(id=>g.find(i=>i.id===id).ok)}},
 {pane:'pc',tg:()=>'#insLog',ti:P2('Count and decide','Contar y decidir'),what:S=>P2(`Units with a major finding, each counted once: ${S.c.defective}. ${S.c.defective} ≤ Ac ${S.c.plan.ac}: the lot is accepted, just at the limit.`,`Unidades con hallazgo mayor, cada una una vez: ${S.c.defective}. ${S.c.defective} ≤ Ac ${S.c.plan.ac}: el lote se acepta, justo en el límite.`),todo:P2('Type the defective units and accept the lot.','Escribe las unidades defectuosas y acepta el lote.'),done:S=>num(S.ans.qDef)===S.c.defective&&S.ans.qDec==='accept'},
 {pane:'pc',tg:S=>appOr(S,'list','.kDoc'),ck:['list'],ti:P2('Packing list and reply','Lista de empaque y respuesta'),what:S=>{const X=XT(S);return P2(`${X.pallets} pallets · net ${X.totNet} kg · gross ${X.totGross} kg. Tell the buyer it passed and ships, with ${S.c.defective} defective units and Ac ${S.c.plan.ac}.`,`${X.pallets} estibas · neto ${dec(X.totNet,'es')} kg · bruto ${dec(X.totGross,'es')} kg. Dile al comprador que pasó y se despacha, con ${S.c.defective} unidades defectuosas y Ac ${S.c.plan.ac}.`)},todo:P2('Fill the packing list and build the reply.','Llena la lista de empaque y arma la respuesta.'),done:S=>{const g=grade3(S.c,S.ans).items;return ['plPallets','plNet','plGross','mail','mailFig'].every(id=>g.find(i=>i.id===id).ok)}},
 {pane:'desk',tg:()=>'#tSeal',seal:true,ti:P2('Hand it over','Entregarla'),what:P2('Stamp and hand over the packing list. You will see your score and why, with its source.','Sella y entrega la lista de empaque. Verás tu puntaje y por qué, con su fuente.'),todo:P2('Press the red stamp below.','Pulsa el sello rojo de abajo.'),done:S=>S.screen!=='desk'}];
function startTour3(S){startTour(S,{steps:TOUR3,concepts:CONCEPTS3,seal:()=>stage.seal(),sealReady:S=>desk.ready(S),sealLabel:P2('STAMP · HAND OVER PACKING LIST','SELLAR · ENTREGAR LISTA DE EMPAQUE')})}

/* ---------- the guide of the job ---------- */
const GUIDE3={search:P2('Search: ISPM 15, layers, AQL...','Buscar: NIMF 15, camas, AQL...'),concepts:CONCEPTS3,
 play:[{t:P2('Your job','Tu trabajo'),b:P2('The goods are sold. You make sure they leave packed on pallets that comply, under the height limit, marked, at the right temperature and inspected, and you hand over the packing list.','La mercancía está vendida. Te aseguras de que salga empacada en estibas que cumplen, bajo la altura máxima, rotulada, a la temperatura correcta e inspeccionada, y entregas la lista de empaque.')},
  {t:P2('Your desk','Tu escritorio'),b:P2('Sampling table (MIL-STD-105E, level II), cold chain sheet, plant spec sheet (boxes, weights, pallets) and the phone.','Tabla de muestreo (MIL-STD-105E, nivel II), hoja de cadena de frío, ficha técnica de la planta (cajas, pesos, estibas) y el teléfono.')},
  {t:P2('Your computer','Tu computador'),b:P2('Mail (buyer and forwarder), Pallet catalog, Pallet plan, Shipping marks, Cold room, Inspection and Packing list.','Correo (comprador y agente), Catálogo de estibas, Plan de estiba, Rótulo, Cuarto frío, Inspección y Lista de empaque.')}],
 steps:P2(['Read the buyer\'s instructions and the forwarder\'s maximum height.','Check each pallet mark and buy the cheapest that complies.','Pallet plan: boxes per layer, layers, boxes per pallet, pallets, weight of a full pallet.','Shipping marks: every field, origin in English, only the symbols that apply.','Cold room: room, set-point, logger.','Inspection: plan from the table, defective units, decision.','Packing list and reply to the buyer, then stamp.','Watch the mail: a limit can change while you work, and then the plan and the list are redone.'],['Lee las instrucciones del comprador y la altura máxima del agente.','Revisa la marca de cada estiba y compra la más barata que cumpla.','Plan de estiba: cajas por cama, camas, cajas por estiba, estibas, peso de una estiba llena.','Rótulo: todas las casillas, origen en inglés, solo los pictogramas que aplican.','Cuarto frío: cuarto, temperatura, registrador.','Inspección: plan de la tabla, unidades defectuosas, decisión.','Lista de empaque y respuesta al comprador, y sellar.','Atento al correo: un límite puede cambiar mientras trabajas, y entonces se rehacen el plan y la lista.']),
 score:{plan:P2('25: boxes per layer 5, layers 5, boxes per pallet 3, pallets 6, weight of a full pallet 6 (±1 kg).','25: cajas por cama 5, camas 5, cajas por estiba 3, estibas 6, peso de una estiba llena 6 (±1 kg).'),pallet:P2('15: a pallet that complies with ISPM 15 (10) and the cheapest that complies (5).','15: una estiba que cumple la NIMF 15 (10) y la más barata que cumple (5).'),label:P2('20: origin 5, no contents 2, package count 2, weights 4, dimensions 2, mark, order and destination 2, symbols 3.','20: origen 5, sin contenido 2, número de bultos 2, pesos 4, medidas 2, marca, pedido y destino 2, pictogramas 3.'),cold:P2('15: room 5, set-point in range 7, logger 3.','15: cuarto 5, temperatura en rango 7, registrador 3.'),quality:P2('20: letter and sample 4, Ac and Re 4, defective units 6, decision 6.','20: letra y muestra 4, Ac y Re 4, unidades defectuosas 6, decisión 6.'),list:P2('5: pallets 1, net 1, gross 1, reply with the true result 2.','5: estibas 1, neto 1, bruto 1, respuesta con el resultado real 2.')},
 extra:{t:P2('Sampling plan used in the game','Plan de muestreo del juego'),html:()=>viewTable({c:{}}).replace('<div class="dkPaper">','<div>')}};

/* ---------- the arrival cinematic (once, the first time) ---------- */
const capt=t=>`<div style="font-family:'Jersey 20','Pixelify Sans',sans-serif;font-size:clamp(28px,5.2vw,50px);line-height:1;color:#f2b84b;text-shadow:0 4px 0 #0008;text-align:center">${t}</div>`;
export const CINE3={id:'chain3',scene:{title:P2('Stage 3 · Packing and cold chain','Etapa 3 · Empaque y cadena de frío'),shots:[
 {bg:'pack',music:'shift',cam:{from:[.62,0,-46],to:[.72,20,-46],dur:7},props:[{x:50,y:14,html:()=>capt(L('STAGE 3 · PACKING AND COLD CHAIN','ETAPA 3 · EMPAQUE Y CADENA DE FRÍO'))}],
  lines:[{who:'narrator',t:P2('The sale is closed. Now the goods have to leave the plant: on pallets, marked, cold and checked.','La venta está cerrada. Ahora la mercancía tiene que salir de la planta: en estibas, rotulada, fría y revisada.')}]},
 {bg:'pack',music:'shift',cam:{from:[.95,-60,-56],to:[1.1,-50,-60],dur:7},
  lines:[{who:'narrator',t:P2('A pallet too tall stays at the terminal. Wood without its mark comes back. A warm room ruins a whole harvest.','Una estiba muy alta se queda en la terminal. La madera sin su marca se devuelve. Un cuarto caliente daña una cosecha entera.')}]},
 {bg:'pack',music:'shift',cam:{from:[.85,10,-20]},actors:[{id:'juan',char:'juan',x:200,to:{x:40},dur:2.4,pose:'hip',expr:'smile'}],
  lines:[{who:'juan',en:true,expr:'talk',pose:'point',t:P2('Count units, not defects. And check every pallet mark before you pay for it.','Cuenta unidades, no defectos. Y revisa la marca de cada estiba antes de pagarla.')}]}]}};

/* ---------- the stage ---------- */
const OL={poc:'Product of Colombia',mic:'Made in Colombia',city:'Made in Bogotá D.C.',region:'Product of the Andes',none:'—'};
function itemText(i,S){return {title:esc(T(i.label)),...itemBody(i,S)}}
function itemBody(i,S){const c=S.c,X=S.g.exp,a=S.ans,bx=X.box;
 const w=(k,v)=>L(`You wrote: <b>${esc(String(v??'')||'—')}</b>.`,`Escribiste: <b>${esc(String(v??'')||'—')}</b>.`);
 if(i.id==='perLayer')return {what:w(0,a.perLayer),right:L(`${bx[0]}×${bx[1]} gives ${X.o1}; turned gives ${X.o2}: <b>${X.perLayer}</b>.`,`${bx[0]}×${bx[1]} da ${X.o1}; girada da ${X.o2}: <b>${X.perLayer}</b>.`)};
 if(i.id==='layers')return {what:w(0,a.layers),right:L(`(${X.maxH} − ${PALLETS3[X.pal].h}) ÷ ${bx[2]}, down: <b>${X.layers}</b> (height ${X.height} cm)${X.maxH!==c.maxH?', with the new maximum':''}.`,`(${X.maxH} − ${PALLETS3[X.pal].h}) ÷ ${bx[2]}, hacia abajo: <b>${X.layers}</b> (alto ${X.height} cm)${X.maxH!==c.maxH?', con la máxima nueva':''}.`)};
 if(i.id==='perPallet')return {what:w(0,a.perPallet),right:L(`${X.perLayer} × ${X.layers} = <b>${X.perPallet}</b>.`,`${X.perLayer} × ${X.layers} = <b>${X.perPallet}</b>.`)};
 if(i.id==='pallets')return {what:w(0,a.pallets),right:L(`${c.qty} ÷ ${X.perPallet}, up: <b>${X.pallets}</b>.`,`${c.qty} ÷ ${X.perPallet}, hacia arriba: <b>${X.pallets}</b>.`)};
 if(i.id==='full')return {what:w(0,a.full),right:L(`${X.perPallet} × ${PR(c).kg} + ${PALLETS3[X.pal].tare} = <b>${X.full} kg</b>.`,`${X.perPallet} × ${dec(PR(c).kg,'es')} + ${PALLETS3[X.pal].tare} = <b>${dec(X.full,'es')} kg</b>.`)};
 if(i.id==='ispm'){const o=c.offers.find(x=>x.id===a.offer);return {what:o?L(`You bought: <b>${esc(T(PALLETS3[o.type].t))}</b> (USD ${o.price}). ${o.type==='wood'?esc(T(MARK_FAULTS[o.fault])):''}`,`Compraste: <b>${esc(T(PALLETS3[o.type].t))}</b> (USD ${o.price}). ${o.type==='wood'?esc(T(MARK_FAULTS[o.fault])):''}`):L('You bought no pallet.','No compraste estiba.'),right:L(`Cheapest that complies: <b>${esc(T(PALLETS3[X.best.type].t))}</b>, USD ${X.best.price}.`,`La más barata que cumple: <b>${esc(T(PALLETS3[X.best.type].t))}</b>, USD ${X.best.price}.`)}}
 if(i.id==='cheap')return {right:L(`Cheapest that complies: USD ${X.best.price}.`,`La más barata que cumple: USD ${X.best.price}.`)};
 if(i.id==='origin')return {what:L(`You chose: <b>${esc(OL[a.lOrigin]||'—')}</b>.`,`Escogiste: <b>${esc(OL[a.lOrigin]||'—')}</b>.`),right:L('Right: <b>Product of Colombia</b> or <b>Made in Colombia</b>.','Correcto: <b>Product of Colombia</b> o <b>Made in Colombia</b>.')};
 if(i.id==='weights')return {right:L(`Gross <b>${PR(c).kg} kg</b>, net <b>${KK(c).net} kg</b> per box.`,`Bruto <b>${dec(PR(c).kg,'es')} kg</b>, neto <b>${dec(KK(c).net,'es')} kg</b> por caja.`)};
 if(i.id==='dims')return {right:L(`<b>${bx.join(' × ')} cm</b>.`,`<b>${bx.join(' × ')} cm</b>.`)};
 if(i.id==='pkgs')return {right:L(`Package 1 of <b>${c.qty}</b> (boxes).`,`Bulto 1 de <b>${c.qty}</b> (cajas).`)};
 if(i.id==='ids')return {what:L(`You wrote: <b>${esc(a.lMark||'—')}</b> · <b>${esc(a.lPO||'—')}</b> · destination <b>${esc(a.lDest||'—')}</b>.`,`Escribiste: <b>${esc(a.lMark||'—')}</b> · <b>${esc(a.lPO||'—')}</b> · destino <b>${esc(a.lDest||'—')}</b>.`),right:L(`Mark <b>${esc(c.mark)}</b> · order <b>${esc(c.ref)}</b> · destination <b>${esc(c.destPlace)}</b>.`,`Marca <b>${esc(c.mark)}</b> · pedido <b>${esc(c.ref)}</b> · destino <b>${esc(c.destPlace)}</b>.`)};
 if(i.id==='syms')return {what:L(`You chose: ${(a.syms||[]).map(k=>'<b>'+esc(SYMS3[k].t[0])+'</b>').join(', ')||'—'}.`,`Escogiste: ${(a.syms||[]).map(k=>'<b>'+esc(SYMS3[k].t[1])+'</b>').join(', ')||'—'}.`),right:L(`Right: ${X.syms.map(k=>'<b>'+esc(SYMS3[k].t[0])+'</b>').join(', ')}.`,`Correcto: ${X.syms.map(k=>'<b>'+esc(SYMS3[k].t[1])+'</b>').join(', ')}.`)};
 if(i.id==='room')return {what:L(`You chose: <b>${a.room?esc(T(ROOMS3[a.room].t)):'—'}</b>.`,`Escogiste: <b>${a.room?esc(T(ROOMS3[a.room].t)):'—'}</b>.`),right:L(`Right: <b>${esc(T(ROOMS3[X.room].t))}</b>.`,`Correcto: <b>${esc(T(ROOMS3[X.room].t))}</b>.`)};
 const shown=Number.isFinite(val(a,'temp'))?String(val(a,'temp')).replace('.',store.G.lang==='es'?',':'.'):a.temp||'—';
 if(i.id==='temp')return {what:L(`You set: <b>${a.temp==='amb'?'ambient':esc(shown)+' °C'}</b>.`,`Fijaste: <b>${a.temp==='amb'?'ambiente':esc(shown)+' °C'}</b>.`),right:X.temp?L(`Range: <b>${X.temp[0]}–${X.temp[1]} °C</b>.`,`Rango: <b>${X.temp[0]}–${X.temp[1]} °C</b>.`):L('Right: <b>ambient</b>.','Correcto: <b>ambiente</b>.')};
 if(i.id==='plan')return {what:L(`You wrote: <b>${esc(a.qLetter||'—')}</b>, n = <b>${esc(a.qN||'—')}</b>.`,`Escribiste: <b>${esc(a.qLetter||'—')}</b>, n = <b>${esc(a.qN||'—')}</b>.`),right:L(`Lot ${c.lot}: letter <b>${X.qLetter}</b>, sample <b>${X.qN}</b>.`,`Lote ${c.lot}: letra <b>${X.qLetter}</b>, muestra <b>${X.qN}</b>.`)};
 if(i.id==='acre')return {right:L(`AQL ${c.aql}: <b>Ac ${X.qAc}, Re ${X.qRe}</b>.`,`AQL ${dec(c.aql,'es')}: <b>Ac ${X.qAc}, Re ${X.qRe}</b>.`)};
 if(i.id==='count')return {what:w(0,a.qDef),right:L(`${c.log.length} findings, but <b>${X.qDef}</b> units with a major one.`,`${c.log.length} hallazgos, pero <b>${X.qDef}</b> unidades con alguno mayor.`)};
 if(i.id==='dec')return {right:X.qDec==='accept'?L(`${X.qDef} ≤ Ac ${X.qAc}: <b>accept</b>.`,`${X.qDef} ≤ Ac ${X.qAc}: <b>se acepta</b>.`):L(`${X.qDef} ≥ Re ${X.qRe}: <b>reject</b>.`,`${X.qDef} ≥ Re ${X.qRe}: <b>se rechaza</b>.`)};
 if(['plPallets','plNet','plGross'].includes(i.id))return {what:w(0,a[i.id]),right:i.id==='plNet'?L(`${c.qty} boxes × ${KK(c).net} = <b>${X.totNet} kg</b>.`,`${c.qty} cajas × ${dec(KK(c).net,'es')} = <b>${dec(X.totNet,'es')} kg</b>.`):i.id==='plGross'?L(`${c.qty} boxes × ${PR(c).kg} + your ${X.plPallets} pallets × tare = <b>${X.plGross} kg</b>.`,`${c.qty} cajas × ${dec(PR(c).kg,'es')} + tus ${X.plPallets} estibas × tara = <b>${dec(X.plGross,'es')} kg</b>.`):L(`The list carries the pallets of your plan: <b>${X.plPallets}</b>.`,`La lista lleva las estibas de tu plan: <b>${X.plPallets}</b>.`)};
 if(i.id==='mailFig'){const m=a.mail||{};return {what:L(`You wrote: <b>${esc(m.def||'—')}</b> defective units and Ac <b>${esc(m.ac||'—')}</b>.`,`Escribiste: <b>${esc(m.def||'—')}</b> unidades defectuosas y Ac <b>${esc(m.ac||'—')}</b>.`),right:L(`Right: <b>${c.defective}</b> defective units and Ac <b>${X.qAc}</b>.`,`Correcto: <b>${c.defective}</b> unidades defectuosas y Ac <b>${X.qAc}</b>.`)}}
 if(i.id==='mail')return {right:L(`The reply must say the lot ${X.qDec==='accept'?'passed and ships':'failed and is held'}.`,`La respuesta debe decir que el lote ${X.qDec==='accept'?'pasó y se despacha':'no pasó y se retiene'}.`)};
 return {}}
function juanSays(g){const m=g.miss,short=g.items.some(i=>i.id==='layers'&&i.why==='layersLow');
 if(g.score===100)return P2('Perfect. The cargo leaves on time, legal, cold and checked.','Perfecto. La carga sale a tiempo, legal, fría y revisada.');
 if(m.includes('ispm'))return P2('That pallet would come back from destination. Check the whole mark: symbol, CO, producer code and HT, MB, DH or SF.','Esa estiba volvería de destino. Revisa la marca completa: símbolo, CO, código del productor y HT, MB, DH o SF.');
 if(m.includes('layers')&&short)return P2('More layers fit under the maximum height: with fewer you pay pallets and freight you do not need.','Cabían más camas bajo la altura máxima: con menos pagas estibas y flete de más.');
 if(m.includes('layers'))return P2('Layers round down: one more layer and the pallet stays at the terminal.','Las camas se redondean hacia abajo: una cama de más y la estiba se queda en la terminal.');
 if(m.includes('aql'))return P2('Count units, not lines: a unit with two defects counts once, and minor ones do not count.','Cuenta unidades, no renglones: una unidad con dos defectos cuenta una vez, y los menores no cuentan.');
 if(m.includes('temp')||m.includes('eth'))return P2('Look at the cold chain sheet: each product, its room and its range.','Mira la hoja de cadena de frío: cada producto, su cuarto y su rango.');
 if(m.includes('origin'))return P2('The origin goes in English on every box. For the US it costs 10% if it is missing.','El origen va en inglés en cada caja. Para EE. UU. cuesta 10 % si falta.');
 return P2('Good work. Read the details below and try another case.','Buen trabajo. Lee los detalles de abajo y prueba otro caso.')}
function reviewQ(rule,r){const pk=a=>a[Math.floor(r()*a.length)];
 const Q={layer:{q:L('Box 40 × 30 cm on a 120 × 100 pallet. Boxes per layer?','Caja de 40 × 30 cm sobre estiba de 120 × 100. ¿Cajas por cama?'),o:['9','8','10'],a:0},
  layers:{q:L('Max height 150 cm, pallet 15 cm, box 11 cm high. Layers?','Altura máxima 150 cm, estiba 15 cm, caja de 11 cm de alto. ¿Camas?'),o:['12','13','14'],a:0},
  pallets:{q:L('200 boxes, 108 per pallet. Pallets?','200 cajas, 108 por estiba. ¿Estibas?'),o:['2','1','3'],a:0},
  ispm:{q:L('Which pallet needs the ISPM 15 mark?','¿Qué estiba necesita la marca NIMF 15?'),o:[L('Solid wood','Madera maciza'),L('Plastic','Plástico'),L('Presswood','Aglomerado')],a:0},
  cheap:{q:L('Valid wood USD 15, presswood USD 14, plastic USD 28. Which one?','Madera válida USD 15, aglomerado USD 14, plástico USD 28. ¿Cuál?'),o:[L('Presswood, USD 14','Aglomerado, USD 14'),L('Wood, USD 15','Madera, USD 15'),L('Plastic, USD 28','Plástico, USD 28')],a:0},
  origin:{q:L('Goods to Miami. Which origin marking works?','Mercancía a Miami. ¿Qué marca de origen sirve?'),o:['Product of Colombia','Made in Bogotá D.C.',L('No marking','Sin marca')],a:0},
  marks:{q:L('What should NOT go on the outer box?','¿Qué NO debe ir en la caja exterior?'),o:[L('A description of the contents','La descripción del contenido'),L('Gross and net weight','Pesos bruto y neto'),L('Package 1 of N','Bulto 1 de N')],a:0},
  syms:{q:L('Which symbol fits a carton of hard candy?','¿Qué pictograma le sirve a un cartón de caramelos?'),o:[L('Keep away from heat','Proteger del calor'),L('Use no hooks','No usar ganchos'),L('Temperature limits','Límites de temperatura')],a:0},
  temp:{q:L('Set-point for roses?','¿Temperatura para rosas?'),o:['0–1 °C','7–10 °C',L('Ambient','Ambiente')],a:0},
  eth:{q:L('Which two should never share a cold room?','¿Cuáles nunca deben compartir cuarto frío?'),o:[L('Passion fruit and roses','Gulupa y rosas'),L('Roses and soap','Rosas y jabón'),L('Coffee and candy','Café y caramelos')],a:0},
  logger:{q:L('Why put a temperature logger in the load?','¿Para qué poner un registrador de temperatura?'),o:[L('To prove the cold chain in a claim','Para probar la cadena de frío en un reclamo'),L('To lower the freight','Para bajar el flete'),L('Customs asks for it in all goods','La aduana lo pide en toda mercancía')],a:0},
  aql:{q:L('Sample 80, Ac 5, Re 6. Seven findings in five units. Decision?','Muestra 80, Ac 5, Re 6. Siete hallazgos en cinco unidades. ¿Decisión?'),o:[L('Accept: 5 ≤ Ac','Aceptar: 5 ≤ Ac'),L('Reject: 7 ≥ Re','Rechazar: 7 ≥ Re'),L('Inspect everything','Inspeccionar todo')],a:0}}[rule];
 return Q?{rule,...Q}:null}
stage=makeStage({n:3,desk,genCase:genCase3,tourCase:tourCase3,demoCase:demoCase3,emptyAns:emptyAns3,grade:grade3,startTour:startTour3,MAX:MAX3,
 PARTS:[['plan',P2('Pallet plan','Plan de estiba')],['pallet',P2('Pallet and ISPM 15','Estiba y NIMF 15')],['label',P2('Shipping marks','Rótulo')],['cold',P2('Cold chain','Cadena de frío')],['quality',P2('Sampling inspection','Inspección por muestreo')],['list',P2('Packing list and reply','Lista y respuesta')]],
 RULE:RULE3,WHY:WHY3,SRC:SRC3,RULE_SRC:RULE_SRC3,LATER:LATER3,LESSONS:LESSONS3,GLOSS:GLOSS3,itemText,juanSays,reviewQ,prOf:prOf3,
 extraResult:S=>!S.g.exp.temp&&S.ans.logger?`<div class="czCard" id="dryLogger" style="margin-top:14px"><p style="margin:0">${L('You placed a temperature logger on dry goods. It does not change your score, but nothing here needs it: it is one more cost of the shipment (game estimate).','Pusiste registrador de temperatura a mercancía seca. No cambia tu puntaje, pero aquí nada lo necesita: es un costo más del envío (estimado del juego).')}</p></div>`:'',
 slam:P2('PACKING LIST HANDED OVER','LISTA DE EMPAQUE ENTREGADA'),allRight:P2('Everything is right: pallet, plan, marks, cold chain, inspection and packing list.','Todo está bien: estiba, plan, rótulo, cadena de frío, inspección y lista de empaque.'),
 inductPitch:P2('In the <b>induction</b> Juan shows you the job on a real order: the pallet marks, the pallet plan, the shipping marks, the cold room and the sampling inspection. You do every step yourself (about 10 minutes).','En la <b>inducción</b> Juan te muestra el puesto sobre un pedido real: las marcas de las estibas, el plan de estiba, el rótulo, el cuarto frío y la inspección por muestreo. Tú haces cada paso (unos 10 minutos).'),
 summary:S=>L(`Packing: ${S.ans.pallets||'—'} pallets · lot ${S.ans.qDec||'—'}`,`Empaque: ${S.ans.pallets||'—'} estibas · lote ${S.ans.qDec==='accept'?'aceptado':S.ans.qDec==='reject'?'rechazado':'—'}`),
 handoffHTML:h=>`<p style="margin:6px 0">${L('Packing list','Lista de empaque')}: <b>${h.qty} ${L('boxes','cajas')}</b> · <b>${h.pallets??'—'} ${L('pallets','estibas')}</b> · ${L('gross','bruto')} <b>${Number.isFinite(h.totGross)?kg(h.totGross):'—'} kg</b> · ${h.released?L('lot released','lote liberado'):L('lot held','lote retenido')}</p>`,
 BADGES:{stacker:['Pallet master','Maestro de la estiba','The whole pallet plan right','Todo el plan de estiba correcto','plan'],ispm:['Clean wood','Madera limpia','The right pallet, at the right price','La estiba correcta, al precio correcto','pallet'],cold:['Cold chain','Cadena de frío','Room, set-point and logger right','Cuarto, temperatura y registrador correctos','cold'],aql:['Sharp eye','Ojo de inspector','The sampling inspection right','La inspección por muestreo correcta','quality']},
 badgeTests:{stacker:g=>g.parts.plan===MAX3.plan,ispm:g=>g.parts.pallet===MAX3.pallet,cold:g=>g.parts.cold===MAX3.cold,aql:g=>g.parts.quality===MAX3.quality},badgeNoun:P2('packing','Empaque'),css:CSS3,guide:GUIDE3,cine:CINE3});

/* every fixed sentence of this stage's tutorials, for the recordings (voice/catalog.js) */
export function narrationTexts3(){const es=[],en=[],keep=store.G.lang;
 for(const lg of ['en','es']){store.G.lang=lg;const out=lg==='es'?es:en,i=lg==='es'?1:0,c=tourCase3(),S={c,ui:{seen:{}},ans:emptyAns3()};
  for(const x of TOUR3){out.push(tourLine(S,x)[i]);const w=typeof x.what==='function'?x.what(S):x.what;out.push(w[i]+(x.done?' '+(lg==='es'?'':'Your turn: ')+x.todo[i]:''))}
  for(const k of Object.keys(CONCEPTS3)){const x=CONCEPTS3[k];out.push(lg==='es'?x[3]:x[0]+'. '+x[2])}
  for(const x of demoSteps(demoCase3()))out.push(x.t[i])}
 store.G.lang=keep;return {es,en}}
export const STAGE3=stage;
export {LESSONS3,TIPS3,CALL3,buyerMail,forwarderMail,mailText3};
