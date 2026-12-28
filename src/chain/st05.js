/* Cadena exportadora · Etapa 5 «Reserva y transporte» — el puesto del coordinador de logística de exportaciones.
   Escritorio: la lista de empaque, las notas de tiempos (camión, patio, llenado, tiempo libre) y el teléfono.
   Computador: correo (relevo de ventas, salidas del agente, confirmación), tablero de salidas, peso (cobrable o VGM),
   solicitud de reserva, revisión de la confirmación y plan del camión. Se juega haciendo cada paso. */
import {store} from '../core/store.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {render} from '../ui/router.js';
import {sayBtn} from '../voice/speech.js';
import {CHAIN_STAGES} from './stage0/data.js';
import {fmtDate,fmtDateEs,addDays} from './stage0/cases.js';
import {prod5,EQUIP5,EQUIP_ORDER5,SHC5,SHC_ORDER5,CONF_AIR5,CONF_SEA5,RULE5,WHY5,SRC5,RULE_SRC5,LATER5,DESTS2,BUYERS2,DEPOT5,STUFF5,FREE5,MARGIN5} from './stage05/data.js';
import {genCase5,tourCase5,demoCase5,whenOf,volOf,chargeOf,bestOpt,okOpt,COMPANY5} from './stage05/cases.js';
import {grade5,emptyAns5,expected5,perfect5,MAX5,prOf5,optOf,confShown,requestTruth,timeKeys5,tareOf,hh,reqComplete,effErrs} from './stage05/grade.js';
import {LESSONS5,CONCEPTS5,GLOSS5,TIPS5,CALL5,handoverMail,fwdOptionsMail,confMail,amendText} from './stage05/lessons.js';
import {makeDesk,DX,DXp,LG,elOf,spend,num,money} from './kit/desk.js';
import {makeStage} from './kit/stage.js';
import {startTour,tourLine} from './tour0.js';
import {addScene} from './art/live.js';
import {drawLogisticsOffice} from './art/logisticsOffice.js';
import {addSet} from '../cinematics/art/sets.js';
import {chainData,T} from './view.js';
addScene('logistics',drawLogisticsOffice);
const cineLog=(p,o)=>{const k=o.fl/90,W=Math.ceil(o.W/k);p.r(0,o.fl,o.W,o.H-o.fl,'#6d6158');p.c.save();p.c.scale(k,k);drawLogisticsOffice(p,{W,H:90,t:o.t});p.c.restore()};
addSet('logistics',cineLog,'#e1e6ea','#6d6158');
const P2=(en,es)=>[en,es];
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
const B=c=>BUYERS2.find(b=>b.id===c.buyer)||BUYERS2[0];
const PR=c=>prod5(c.product);
const usd=n=>Number.isFinite(n)?'USD '+money(n,LG()):'—';
const kg=n=>Number.isFinite(n)?money(n,LG())+' kg':'—';
const W=(c,h)=>whenOf(c.base,h,LG());
/* short form for the board: weekday, day and time (the month is the same or the next) */
const Ws=(c,h)=>W(c,h).replace(/ ?\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\b ?/,' ').replace(/\s+/g,' ');
const CONF=c=>c.mode==='air'?CONF_AIR5:CONF_SEA5;
/* the fields of a carrier's confirmation are in the document's language */
const LB=(c,k)=>{const x=CONF(c).find(r=>r[0]===k);return x?x[1][LG()==='es'?1:0]:k};
const isT=k=>timeKeys5.includes(k);
const FAULT5={cut:['the cut-off cannot be met','no alcanza el cierre'],late:['arrives after the buyer\'s date','llega después de la fecha del comprador'],cold:['no cold chain','sin cadena de frío'],cap:['not enough space','sin espacio suficiente'],phys:['the physical cut-off cannot be met','no alcanza el cierre físico'],doc:['the documentary cut-off is too soon','el cierre documental es muy pronto'],equip:['no equipment','sin equipo']};
const TO5={ours:P2('our forwarder','nuestro agente'),buyer:P2("the buyer's forwarder",'el agente del comprador'),carrier:P2('the carrier directly','el transportador directamente')};
const shownVal=(c,k,v)=>isT(k)?W(c,v):String(v);

/* ---------- checklist ---------- */
const filled=v=>String(v??'').trim()!=='';
function steps(S){const a=S.ans,u=S.ui,c=S.c,t=a.truck||{};
 const L0=[['read',P2('Read the handover','Leer el relevo'),!!u.seen.hand&&!!u.seen.fwd]];
 if(c.mode==='air')L0.push(['weight',P2('Chargeable weight','Peso cobrable'),filled(a.ch)]);
 L0.push(['board',P2('Choose the departure','Escoger la salida'),!!a.opt],['req',P2('Send the booking request','Enviar la solicitud de reserva'),!!a.reqSent],['review',P2('Check the confirmation','Revisar la confirmación'),!!a.sent]);
 if(c.mode==='sea')L0.push(['vgm',P2('Send the VGM','Enviar la VGM'),!!a.vgmSent]);
 L0.push(['truck',P2('Plan the truck','Programar el camión'),['pDay','pTime','aDay','aTime'].every(k=>filled(t[k]))]);return L0}
const NOW={read:P2('Open the <b>mail</b>: sales handed over the shipment and the forwarder sent the departures.','Abre el <b>correo</b>: ventas te entregó el envío y el agente mandó las salidas.'),
 weight:P2('In <b>Weight</b>, compare the gross with the volumetric weight of the pallets.','En <b>Peso</b>, compara el bruto con el peso volumétrico de las estibas.'),
 board:P2('On <b>Departures</b>, choose the option that meets every condition.','En <b>Salidas</b>, escoge la opción que cumple todo.'),
 req:P2('Fill the <b>Booking request</b> and send it to the right party.','Llena la <b>Solicitud de reserva</b> y envíala a quien corresponde.'),
 review:P2('Open the confirmation in <b>Confirmation</b>: tap what does not match and write the right value.','Abre la confirmación en <b>Confirmación</b>: toca lo que no cuadre y escribe el valor correcto.'),
 vgm:P2('In <b>Weight</b>, work out the VGM with the container tare and send it.','En <b>Peso</b>, calcula la VGM con la tara del contenedor y envíala.'),
 truck:P2('In <b>Truck</b>, plan pick-up and arrival backwards from the cut-off.','En <b>Camión</b>, programa el retiro y la llegada hacia atrás desde el cierre.')};

/* ---------- styles ---------- */
const CSS5=`<style>
.memo{background:#fffdf2;border:1px solid #d9cfae;border-radius:3px;padding:12px 14px;box-shadow:2px 3px 0 rgba(0,0,0,.15);font:14px/1.5 Inter;color:#2a241c}
.pkT{border-collapse:collapse;width:100%;font-size:13px}.pkT td,.pkT th{border:1px solid #d9cfae;padding:4px 6px;text-align:left}.pkT th{background:#f3ead0}
.ngBox{background:#fff;border:1px solid #d3dae3;border-radius:8px;padding:10px;margin:8px 0}
.brd{width:100%;border-collapse:collapse;font:11.5px 'IBM Plex Mono',monospace;background:#1d2127;color:#e9eef2;border-radius:6px;overflow:hidden}
.brd th{background:#2a2f37;color:#f2b84b;text-align:left;padding:5px 4px;font-weight:700}.brd td{padding:5px 4px;border-top:1px solid #2f353e;vertical-align:top}
.brd tr.on td{background:#20406b}.brd label{display:flex;gap:6px;align-items:center;cursor:pointer;color:#fff;font-weight:700}.brd td:nth-child(n+2):nth-child(-n+5){white-space:nowrap}.brd small{display:block;color:#aab4bf}.brd .no{color:#ff9a8a}.brd .ok{color:#8fe3a8}
.brdWrap{overflow-x:auto}
.cardOpt{display:none}
.ivGrid{display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:6px 10px;align-items:center}.ivGrid dt{color:#5b6676;font-size:12.5px}.ivGrid dd{margin:0}.ivGrid .kIn,.ivGrid .kSel{width:100%;box-sizing:border-box}
.dRow{all:unset;cursor:pointer;display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);gap:8px;width:100%;box-sizing:border-box;padding:6px 8px;border-bottom:1px dashed #d8d1bd;font-size:13.5px;color:#1b2430}
.dRow:hover,.dRow:focus-visible{background:#fff6d6}.dRow.flag{background:#fde8e6;box-shadow:inset 3px 0 0 #c0392b}.dRow .v{font:600 13.5px 'IBM Plex Mono',monospace;word-break:break-word}.dRow.flag .v{color:#a1271b;text-decoration:line-through}
.draft{background:#fbfaf6;border:1px solid #c9c2b0;border-radius:4px;padding:10px;margin:6px 0}.draft h5{margin:0 0 6px;font:700 13px 'IBM Plex Mono',monospace;color:#6b5e48;text-transform:uppercase}
.fixRow{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);gap:8px;align-items:center;margin:4px 0}
.mailPrev{white-space:pre-wrap;background:#f6f8fb;border:1px solid #d3dae3;border-radius:6px;padding:10px;font:13.5px/1.45 Inter;color:#1b2430;margin-top:8px}
.tkRow{display:grid;grid-template-columns:minmax(0,34%) minmax(0,1fr) 110px;gap:8px;align-items:center;margin:6px 0}
.tkLine{position:relative;height:30px;background:#eef2f6;border-radius:6px;margin:10px 0;overflow:hidden}.tkLine i{position:absolute;top:0;bottom:0;width:2px}.tkLine b{position:absolute;top:2px;font:600 11px Inter;white-space:nowrap}
@media(max-width:560px){.ivGrid,.dRow,.fixRow{grid-template-columns:minmax(0,1fr)}.tkRow{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.tkRow>span:first-child{grid-column:1/-1}.brd{display:none}.cardOpt{display:block}}
.optCard{display:block;border:2px solid #c3ccd7;border-radius:8px;padding:8px;margin:6px 0;background:#fff;font-size:13px;cursor:pointer}.optCard.on{border-color:#1f6fd1;background:#eaf2fd}
</style>`;

const ICO5={
 pl:`<svg viewBox="0 0 29 23"><rect x="6" y="2" width="17" height="20" fill="#fffdf2"/><rect x="6" y="2" width="17" height="4" fill="#2f5d3a"/>${[9,12,15,18].map(y=>`<rect x="8" y="${y}" width="${y%2?13:9}" height="1" fill="#9a8a70"/>`).join('')}</svg>`,
 sched:`<svg viewBox="0 0 29 23"><rect x="4" y="3" width="21" height="17" fill="#e8f0f8"/><rect x="4" y="3" width="21" height="3" fill="#b8372d"/>${[9,13,17].map(y=>`<rect x="7" y="${y}" width="6" height="2" fill="#2f7d47"/><rect x="15" y="${y}" width="7" height="2" fill="#7d8a99"/>`).join('')}</svg>`,
 phone:`<svg viewBox="0 0 29 23"><rect x="4" y="9" width="21" height="12" fill="#2a2d34"/><rect x="6" y="4" width="17" height="6" rx="2" fill="#3a3d46"/><rect x="5" y="3" width="5" height="4" fill="#2a2d34"/><rect x="19" y="3" width="5" height="4" fill="#2a2d34"/></svg>`};

/* ---------- desk papers ---------- */
function viewPl(S){const c=S.c,p=PR(c);
 return `<div class="dkPaper"><h3>${L('Packing list and invoice','Lista de empaque y factura')}<span class="auth">${L('from stages 3 and 4','de las etapas 3 y 4')}</span></h3>
 <div class="memo"><table class="pkT"><tr><td>${L('Order · invoice','Pedido · factura')}</td><td><b>${esc(c.po)}</b> · ${esc(c.invNo)}</td></tr><tr><td>${L('Buyer','Comprador')}</td><td>${esc(B(c).co)} · ${esc(DESTS2[c.dest].city)}</td></tr>
  <tr><td>${L('Goods','Mercancía')}</td><td>${DXp(p.name)} · ${c.qty} ${esc(T(p.unit))}</td></tr><tr><td>${L('Pallets','Estibas')}</td><td><b>${c.pl.pallets}</b> × ${c.pal.join(' × ')} cm (${L('length × width × height','largo × ancho × alto')})</td></tr>
  <tr><td>${L('Net / gross weight','Peso neto / bruto')}</td><td>${kg(c.pl.net)} / <b>${kg(c.pl.gross)}</b> ${L('(gross includes the pallets)','(el bruto incluye las estibas)')}</td></tr>
  <tr><td>Incoterm® 2020</td><td><b>${esc(c.term)}</b></td></tr>
  ${c.mode==='sea'?`<tr><td>${L('Agreed with the buyer','Pactado con el comprador')}</td><td>${L(`1 × ${c.size}′ container`,`1 contenedor de ${c.size}′`)}</td></tr>`:''}
  ${c.temp?`<tr><td>${L('Carrying temperature','Temperatura de transporte')}</td><td><b>${c.temp[0]}–${c.temp[1]} °C</b> ${L('(stage 3)','(etapa 3)')}</td></tr>`:`<tr><td>${L('Temperature','Temperatura')}</td><td>${L('ambient','ambiente')}</td></tr>`}</table></div></div>`}
function viewSched(S){const c=S.c;
 return `<div class="dkPaper"><h3>${L('Times and rules of the yard','Tiempos y reglas del patio')}<span class="auth">${L('game estimates','estimados del juego')}</span></h3>
 <div class="memo"><table class="pkT">
  <tr><td>${L('Truck, our plant → terminal','Camión, nuestra planta → terminal')}</td><td><b>${String(c.drive).replace('.',LG()==='es'?',':'.')} h</b> (${esc(c.portName)})</td></tr>
  ${c.mode==='sea'?`<tr><td>${L('Empty depot → our plant','Patio de vacíos → nuestra planta')}</td><td><b>${DEPOT5} h</b></td></tr><tr><td>${L('Stuffing at our plant','Llenado en nuestra planta')}</td><td><b>${STUFF5} h</b></td></tr><tr><td>${L('Free time of the container','Tiempo libre del contenedor')}</td><td><b>${FREE5} ${L('days from pick-up','días desde el retiro')}</b></td></tr><tr><td>${L('Documents ready for the agency','Documentos listos para la agencia')}</td><td>${W(c,c.docReady)}</td></tr>`:''}
  <tr><td>${L('Company policy','Política de la empresa')}</td><td>${L(`arrive at the terminal at least ${MARGIN5} h before the cut-off`,`llegar a la terminal al menos ${MARGIN5} h antes del cierre`)}</td></tr>${c.mode==='sea'?`<tr><td>${L('Dunnage and lashing we use','Material de amarre que usamos')}</td><td><b>${c.dunnage} kg</b> ${L('per container','por contenedor')}</td></tr>`:''}
  <tr><td>${L('Cargo ready at the plant','Carga lista en planta')}</td><td><b>${W(c,c.ready)}</b></td></tr>
  <tr><td>${L('Buyer needs it by','El comprador la necesita a más tardar')}</td><td><b>${W(c,c.deadline)}</b></td></tr></table>
  <p style="font-size:12px;color:#6b5e48;margin:6px 0 0">${L('All times in Bogotá time.','Todas las horas en hora de Bogotá.')} ${esc(T(SRC5.game))}</p></div></div>`}

/* ---------- the computer ---------- */
function mails(S){const lg=elOf(S),es=lg==='es',c=S.c,out=[{id:'hand',from:es?'Ventas · Ruta Andina Export':'Sales · Ruta Andina Export',sub:(es?'Relevo del envío · ':'Shipment handover · ')+c.po,time:'08:05',body:handoverMail(c,lg)},
  {id:'fwd',from:!c.weBook?c.buyerFwd+(es?' (agente del comprador)':' (buyer\'s forwarder)'):'Andrea Gómez · Carga Andina Logística',sub:(es?'Salidas disponibles · ':'Available departures · ')+c.po,time:'08:40',body:fwdOptionsMail(c,lg)}];
 if(S.ans.reqSent){const sh=confShown(c,S.ans);out.unshift({id:'conf',from:!c.weBook?c.buyerFwd+(es?' (agente del comprador)':' (buyer\'s forwarder)'):c.mode==='air'?(optOf(c,S.ans)||{car:'Airline'}).car:(optOf(c,S.ans)||{line:'Line'}).line,sub:(es?'Confirmación de reserva ':'Booking confirmation ')+c.bkNo,time:'10:15',body:confMail(c,lg,sh,k=>LB(c,k),isT).replace('TARE_KG',String(tareOf(c,S.ans)??''))})}
 out.push({id:'news',from:es?'Boletín del puerto':'Port newsletter',sub:es?'Horarios de fin de año':'Year-end gate hours',time:'07:00',body:es?'Horarios de las puertas de fin de año.\n\n(Boletín: nada que hacer en este caso.)':'Year-end gate hours.\n\n(Newsletter: nothing to do in this case.)'});return out}
function appMail(S){const u=S.ui,M=mails(S);
 if(u.mail){const m=M.find(x=>x.id===u.mail)||M[0];return `<div class="dkRead"><div class="hd">${L('From','De')}: ${esc(m.from)}<br>${L('Subject','Asunto')}: ${esc(m.sub)}</div><pre style="white-space:pre-wrap;font:14px/1.5 Inter;margin:0">${esc(m.body)}</pre> ${m.id!=='news'&&elOf(S)==='en'?sayBtn(m.body):''}
  <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button>${m.id==='fwd'?`<button class="btn2" data-app-go="board">${L('Open Departures','Abrir Salidas')} ›</button>`:m.id==='conf'?`<button class="btn2" data-app-go="review">${L('Open Confirmation','Abrir Confirmación')} ›</button>`:''}</div></div>`}
 return `<div class="dkInbox">${M.map(m=>`<button class="dkMail ${u.seen[m.id]?'':'unread'}" data-mail="${m.id}"><span class="u"></span><span><b>${esc(m.from)}</b><br>${esc(m.sub)}</span><span class="dt">${m.time}</span></button>`).join('')}</div>`}
const inp=(S,k,ph,w,val,attr='')=>`<input class="kIn" id="in_${k}" data-k="${k}" value="${esc(val??'')}" placeholder="${esc(ph)}" ${w?`style="width:${w}"`:''} ${S.demo?'readonly':''} aria-label="${esc(ph)}" ${attr}>`;
function appWeight(S){const c=S.c,a=S.ans;
 if(c.mode==='air')return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Chargeable weight','Peso cobrable')}</b>
  <p class="kNote">${L(`Gross: ${kg(c.pl.gross)}. Pallets: ${c.pl.pallets} × ${c.pal.join(' × ')} cm. Volumetric = L × W × H ÷ 6,000 per pallet. Take the higher and round up to the next 0.5 kg.`,`Bruto: ${kg(c.pl.gross)}. Estibas: ${c.pl.pallets} × ${c.pal.join(' × ')} cm. Volumétrico = L × A × H ÷ 6.000 por estiba. Toma el mayor y redondea al siguiente 0,5 kg.`)}</p>
  <div class="fixRow"><span>${L('Chargeable weight (kg)','Peso cobrable (kg)')}</span>${inp(S,'ch','0.0','160px',a.ch,'inputmode="decimal"')}</div></div></div>`;
 const tare=tareOf(c,a);
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Verified gross mass (VGM) · method 2','Masa bruta verificada (VGM) · método 2')}</b>
  ${a.reqSent?`<p class="kNote">${L('Add the cargo with its pallets (packing list), the dunnage and lashing, and the tare printed on the container (container data in the confirmation mail).','Suma la carga con sus estibas (lista de empaque), el material de amarre y la tara impresa en el contenedor (datos del contenedor en el correo de confirmación).')}</p>
  <div class="fixRow"><span>VGM (kg)</span>${inp(S,'vgm','0','160px',a.vgm,'inputmode="decimal"')}</div>
  <div class="mailPrev" id="vgmPrev">${esc(elOf(S)==='es'?`Instrucción VGM\nReserva: ${c.bkNo}\nContenedor: ${c.ctrNo}\nVGM: ${a.vgm||'…'} kg · método 2\nFirma: ${chainData().name||'Coordinador de logística'}, Ruta Andina Export S.A.S.`:`VGM instruction\nBooking: ${c.bkNo}\nContainer: ${c.ctrNo}\nVGM: ${a.vgm||'…'} kg · method 2\nSigned: ${chainData().name||'Logistics coordinator'}, Ruta Andina Export S.A.S.`)}</div>
  <div style="margin-top:8px"><button class="btn2 ${a.vgmSent?'on':''}" id="sendVgm" ${S.demo?'tabindex="-1"':''}>${a.vgmSent?L('✓ VGM sent (you can still edit)','✓ VGM enviada (aún puedes editar)'):L('Send the VGM to the line','Enviar la VGM a la naviera')}</button></div>`
  :`<p class="kNote">${L('The container number and its tare come with the booking confirmation: send the booking request first.','El número del contenedor y su tara llegan con la confirmación de reserva: envía primero la solicitud.')}</p>`}</div></div>`}
function appBoard(S){const c=S.c,a=S.ans,ro=S.demo?'disabled':'',air=c.mode==='air';
 const rows=c.opts.map(o=>air?`<tr class="${a.opt===o.id?'on':''}"><td><label><input type="radio" name="opt" value="${o.id}" ${a.opt===o.id?'checked':''} ${ro}>${esc(o.code)}</label><small>${esc(o.car)}</small></td><td>${Ws(c,o.cut)}</td><td>${Ws(c,o.dep)}</td><td>${Ws(c,o.arr)}${o.via?` · via ${o.via}`:''}</td><td class="${o.cold?'ok':'no'}">${o.cold?L('✓ cold chain','✓ cadena de frío'):L('✗ no cold','✗ sin frío')}</td><td>${money(o.cap,LG())} kg</td><td>USD ${money(o.rate,LG())}/kg</td></tr>`
  :`<tr class="${a.opt===o.id?'on':''}"><td><label><input type="radio" name="opt" value="${o.id}" ${a.opt===o.id?'checked':''} ${ro}>${esc(o.vessel)}</label><small>${esc(o.voy)} · ${esc(o.line)}</small></td><td>${Ws(c,o.docCut)}</td><td>${Ws(c,o.physCut)}</td><td>${Ws(c,o.etd)}</td><td>${Ws(c,o.eta)}</td><td class="${o.equip?'ok':'no'}">${o.equip?L(`✓ ${c.size}′ ${c.reefer?'reefer':'dry'} available`,`✓ hay ${c.size}′ ${c.reefer?'refrigerado':'seco'}`):L(`✗ no ${c.size}′ ${c.reefer?'reefer plugs':'equipment'}`,`✗ sin ${c.size}′ ${c.reefer?'conexiones refrigeradas':'equipo'}`)}</td><td>USD ${money(o.rate,LG())}</td></tr>`).join('');
 const cards=c.opts.map(o=>`<label class="optCard ${a.opt===o.id?'on':''}"><input type="radio" name="opt" value="${o.id}" ${a.opt===o.id?'checked':''} ${ro}> <b>${esc(air?o.code+' · '+o.car:o.vessel+' · '+o.voy)}</b><br>${air?`${L('Cut-off','Cierre')}: ${W(c,o.cut)}<br>${L('Departs','Sale')}: ${W(c,o.dep)} · ${L('arrives','llega')}: ${W(c,o.arr)}${o.via?` · via ${o.via}`:''}<br>${o.cold?L('✓ cold chain','✓ cadena de frío'):L('✗ no cold','✗ sin frío')} · ${money(o.cap,LG())} kg · USD ${money(o.rate,LG())}/kg`:`${L('Doc. cut-off','Cierre doc.')}: ${W(c,o.docCut)}<br>${L('Phys. cut-off','Cierre físico')}: ${W(c,o.physCut)}<br>ETD ${W(c,o.etd)} · ETA ${W(c,o.eta)}<br>${o.equip?L('✓ equipment','✓ equipo'):L('✗ no equipment','✗ sin equipo')} · USD ${money(o.rate,LG())}`}</label>`).join('');
 const head=air?[L('Flight','Vuelo'),L('Cargo cut-off','Cierre de carga'),L('Departure','Salida'),L('Arrival','Llegada'),L('Cold chain','Frío'),L('Capacity','Capacidad'),L('Rate','Tarifa')]:[L('Vessel','Motonave'),L('Doc. cut-off','Cierre documental'),L('Phys. cut-off','Cierre físico'),'ETD','ETA',L('Equipment','Equipo'),L('Rate / container','Tarifa / contenedor')];
 return `<div class="dkForm" style="padding:10px"><p class="dkHint">${!c.weBook?L(`The buyer's forwarder (${c.buyerFwd}) offers these departures; it pays the freight. Choose one your cargo can make.`,`El agente del comprador (${c.buyerFwd}) ofrece estas salidas; él paga el flete. Escoge una que tu carga alcance.`):L('Our forwarder offers these departures; we pay the freight.','Nuestro agente ofrece estas salidas; pagamos el flete.')} ${air?L(`Our chargeable weight is what you worked out in Weight.`,`Nuestro peso cobrable es el que calculaste en Peso.`):''}</p>
  <div class="brdWrap"><table class="brd"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows}</table></div><div class="cardOpt">${cards}</div>
  <p class="kNote">${L('Airlines, lines, vessels, schedules and rates are fictional (game estimates).','Aerolíneas, navieras, motonaves, itinerarios y tarifas son ficticios (estimados del juego).')}</p></div>`}
function appReq(S){const c=S.c,a=S.ans,q=a.req||{},ro=S.demo?'disabled':'',opt=(id,v,lab)=>`<option value="${v}" ${q[id]===v?'selected':''}>${esc(lab)}</option>`,sel=(id,list)=>`<select class="kSel" id="rq_${id}" data-rq="${id}" ${ro} aria-label="${id}"><option value="">—</option>${list.map(([v,l])=>opt(id,v,l)).join('')}</select>`,ri=(id,ph,w)=>`<input class="kIn" id="rq_${id}" data-rq="${id}" value="${esc(q[id]??'')}" placeholder="${esc(ph)}" ${w?`style="width:${w}"`:''} ${S.demo?'readonly':''} aria-label="${esc(ph)}">`;
 const optList=c.opts.map(o=>[o.id,c.mode==='air'?`${o.code} · ${W(c,o.dep)}`:`${o.vessel} ${o.voy} · ETD ${W(c,o.etd)}`]);
 const to=sel('to',[['ours',L('Our forwarder (Carga Andina Logística)','Nuestro agente (Carga Andina Logística)')],['buyer',c.buyerFwd?L(`The buyer's nominated forwarder (${c.buyerFwd})`,`El agente designado del comprador (${c.buyerFwd})`):L("The buyer's nominated forwarder",'El agente designado del comprador')],['carrier',L('The carrier directly','El transportador directamente')]]);
 const body=c.mode==='air'?`<dt>${DX('Destination airport','Aeropuerto de destino')}</dt><dd>${ri('dest',L('code or name, e.g. MIA','código o nombre, p. ej. MIA'))}</dd>
  <dt>${DX('Flight','Vuelo')}</dt><dd>${sel('flight',optList)}</dd><dt>${DX('Pieces (pallets)','Piezas (estibas)')}</dt><dd>${ri('pieces','0','100px')}</dd><dt>${DX('Gross weight (kg)','Peso bruto (kg)')}</dt><dd>${ri('gross','0.0','140px')}</dd>
  <dt>${DX('Special handling code','Código de manejo especial')}</dt><dd>${sel('shc',SHC_ORDER5.map(k=>[k,T(SHC5[k])]))}</dd><dt>${DX('Temperature control','Control de temperatura')}</dt><dd>${sel('cold',[['yes',L('Yes, keep cold','Sí, mantener en frío')],['no',L('No','No')]])}</dd>`
  :`<dt>${DX('Port of discharge','Puerto de descargue')}</dt><dd>${ri('pod',L('port of destination','puerto de destino'))}</dd><dt>${DX('Vessel','Motonave')}</dt><dd>${sel('vessel',optList)}</dd>
  <dt>${DX('Equipment','Equipo')}</dt><dd>${sel('equip',EQUIP_ORDER5.map(k=>[k,k+' · '+T(EQUIP5[k])]))}</dd><dt>${DX('Cargo gross weight (kg)','Peso bruto de la carga (kg)')}</dt><dd>${ri('gross','0.0','140px')}</dd>
  <dt>${DX('Set-point (°C)','Consigna (°C)')}</dt><dd>${ri('setpoint',L('only for reefers','solo para refrigerados'),'140px')}</dd><dt>${DX('Fresh-air ventilation','Ventilación de aire fresco')}</dt><dd>${sel('vent',[['open',L('Open','Abierta')],['closed',L('Closed','Cerrada')],['na',L('Not a reefer','No es refrigerado')]])}</dd>`;
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Booking request','Solicitud de reserva')} · ${esc(c.po)}</b>
  <dl class="ivGrid" style="margin-top:8px"><dt>${DX('Send to','Enviar a')}</dt><dd>${to}</dd><dt>${DX('Origin','Origen')}</dt><dd>${esc(c.portName)}</dd>${body}</dl>
  <div style="margin-top:10px"><button class="btn2 ${a.reqSent?'on':''}" id="sendReq" ${S.demo?'tabindex="-1"':''} ${reqComplete(c,a)?'':'disabled'} title="${reqComplete(c,a)?'':L('Fill every field first','Llena primero todos los campos')}">${a.reqSent?L('✓ Sent: the confirmation is in the mail','✓ Enviada: la confirmación está en el correo'):L('Send the booking request','Enviar la solicitud de reserva')}</button>
  ${a.reqSent?`<small class="kNote"> ${L('Changing a field means sending it again.','Cambiar un dato obliga a enviarla otra vez.')}</small>`:''}</div></div></div>`}
function appReview(S){const c=S.c,a=S.ans;
 if(!a.reqSent)return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('Send the booking request first: the confirmation answers it.','Envía primero la solicitud de reserva: la confirmación le responde.')}</p></div>`;
 const sh=confShown(c,a),n=Object.values(a.flags||{}).filter(Boolean).length,keys=Object.keys(a.flags||{}).filter(k=>a.flags[k]),es=elOf(S)==='es';
 return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('Tap every value that does not match your request or the schedule on the board. Tap again to unmark.','Toca cada valor que no cuadre con tu solicitud o con el itinerario del tablero. Tócalo otra vez para desmarcar.')} <b>${L('Marked','Marcados')}: ${n}</b></p>
  <div class="draft"><h5>${L('Booking confirmation','Confirmación de reserva')} ${esc(c.bkNo)}</h5>${CONF(c).map(([k,lab])=>{const on=!!(a.flags||{})[k];return `<button class="dRow ${on?'flag':''}" data-flag="${k}" aria-pressed="${on}" ${S.demo?'tabindex="-1"':''}><span>${esc(T(lab))}</span><span class="v">${esc(shownVal(c,k,sh[k]))}</span></button>`}).join('')}</div>
  <div class="ngBox"><b>${L('Right value for each difference','El valor correcto de cada diferencia')}</b>${keys.length?keys.map(k=>`<div class="fixRow"><span>${esc(LB(c,k))}</span><input class="kIn" data-fix="${k}" value="${esc((a.fix||{})[k]||'')}" placeholder="${isT(k)?L('day and time, e.g. 30 14:00','día y hora, p. ej. 30 14:00'):L('right value','valor correcto')}" ${S.demo?'readonly':''} aria-label="${esc(LB(c,k))}"></div>`).join(''):`<p class="kNote">${L('Nothing marked: the reply confirms the booking.','Nada marcado: la respuesta confirma la reserva.')}</p>`}
  <div class="mailPrev" id="mprev5" lang="${es?'es':'en'}">${esc(amendText(c,a,k=>LB(c,k),es?'es':'en'))}</div> ${!es?sayBtn(amendText(c,a,k=>LB(c,k),'en')):''}
  <div style="margin-top:10px"><button class="btn2 ${a.sent?'on':''}" id="sendAmend" ${S.demo?'tabindex="-1"':''}>${a.sent?L('✓ Sent (you can still edit)','✓ Enviada (aún puedes editar)'):keys.length?L('Send the amendment request','Enviar la solicitud de corrección'):L('Confirm the booking','Confirmar la reserva')}</button></div></div></div>`}
function dayOpts(S,cur,id){const c=S.c,n=c.mode==='air'?3:10;return `<select class="kSel" id="tk_${id}" data-tk="${id}" ${S.demo?'disabled':''} aria-label="${id}"><option value="">—</option>${Array.from({length:n},(_,d)=>`<option value="${d}" ${String(cur)===String(d)?'selected':''}>${esc(W(c,d*24).split(' · ')[0])}</option>`).join('')}</select>`}
function appTruck(S){const c=S.c,a=S.ans,t=a.truck||{},o=optOf(c,a),air=c.mode==='air',ti=(id,ph)=>`<input class="kIn" id="tk_${id}" data-tk="${id}" value="${esc(t[id]||'')}" placeholder="${ph}" inputmode="numeric" ${S.demo?'readonly':''} aria-label="${id}" style="width:100%">`;
 const cut=o?(air?o.cut:o.physCut):null;
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Truck plan','Plan del camión')}</b>
  <p class="kNote">${o?(air?L(`Flight ${o.code}: cargo cut-off ${W(c,o.cut)}.`,`Vuelo ${o.code}: cierre de carga ${W(c,o.cut)}.`):L(`${o.vessel}: physical cut-off ${W(c,o.physCut)} · documentary ${W(c,o.docCut)}.`,`${o.vessel}: cierre físico ${W(c,o.physCut)} · documental ${W(c,o.docCut)}.`)):L('Choose a departure on the board first.','Escoge primero una salida en el tablero.')} ${L('Times and rules of the yard: on your desk.','Tiempos y reglas del patio: en tu escritorio.')}</p>
  <div class="tkRow"><span>${air?L('Truck leaves our plant','El camión sale de nuestra planta'):L('Empty container picked up at the depot','Retiro del contenedor vacío en el patio')}</span>${dayOpts(S,t.pDay,'pDay')}${ti('pTime','HH:MM')}</div>
  <div class="tkRow"><span>${L('Truck arrives at the terminal','El camión llega a la terminal')}</span>${dayOpts(S,t.aDay,'aDay')}${ti('aTime','HH:MM')}</div>
  <p class="kNote">${air?L(`Drive: ${c.drive} h. Do not leave before the cargo is ready.`,`Viaje: ${String(c.drive).replace('.',',')} h. No salgas antes de que la carga esté lista.`):L(`Depot → plant ${DEPOT5} h, stuffing ${STUFF5} h (not before the cargo is ready), plant → port ${c.drive} h. Free time: ${FREE5} days from pick-up.`,`Patio → planta ${DEPOT5} h, llenado ${STUFF5} h (no antes de que la carga esté lista), planta → puerto ${c.drive} h. Tiempo libre: ${FREE5} días desde el retiro.`)}</p></div></div>`}

/* ---------- events ---------- */
function wire(S,refresh){const a=S.ans,u=S.ui;
 document.querySelectorAll('[data-app-go]').forEach(b=>b.onclick=()=>{u.app=b.dataset.appGo;u.seen['app:'+u.app]=true;A.tick();render()});
 document.querySelectorAll('input.kIn[data-k]').forEach(i=>i.oninput=()=>{a[i.dataset.k]=i.value;if(i.dataset.k==='ch'&&a.reqSent){a.reqSent=false;a.sent=false}if(i.dataset.k==='vgm'){a.vgmSent=false;const sv=document.getElementById('sendVgm');if(sv){sv.classList.remove('on');sv.textContent=L('Send the VGM to the line','Enviar la VGM a la naviera')}const p=document.getElementById('vgmPrev');if(p)p.textContent=p.textContent.replace(/VGM: .* kg/,`VGM: ${i.value||'…'} kg`)}refresh()});
 document.querySelectorAll('input[name=opt]').forEach(r=>r.onchange=()=>{a.opt=r.value;if(a.reqSent)a.reqSent=false;spend(S,2);A.tick();render()});
 const unsend=()=>{const b=document.getElementById('sendReq');if(b){b.classList.remove('on');b.textContent=L('Send the booking request','Enviar la solicitud de reserva');b.disabled=!reqComplete(S.c,a)}};
 document.querySelectorAll('[data-rq]').forEach(el=>{const h=()=>{a.req={...(a.req||{}),[el.dataset.rq]:el.value};a.reqSent=false;a.sent=false;unsend();refresh()};if(el.tagName==='SELECT')el.onchange=()=>{h();A.tick();render()};else el.oninput=h});
 const sr=document.getElementById('sendReq');if(sr)sr.onclick=()=>{a.reqSent=true;a.flags={};a.fix={};a.sent=false;u.seen.conf=false;spend(S,3);A.tick();render()};
 document.querySelectorAll('[data-flag]').forEach(b=>b.onclick=()=>{const k=b.dataset.flag;a.flags={...(a.flags||{}),[k]:!(a.flags||{})[k]};if(!a.flags[k]){const f={...(a.fix||{})};delete f[k];a.fix=f}a.sent=false;spend(S,1);A.tick();render()});
 document.querySelectorAll('input[data-fix]').forEach(i=>i.oninput=()=>{a.fix={...(a.fix||{}),[i.dataset.fix]:i.value};a.sent=false;const sb=document.getElementById('sendAmend');if(sb){sb.classList.remove('on');sb.textContent=L('Send the amendment request','Enviar la solicitud de corrección')}const mp=document.getElementById('mprev5');if(mp)mp.textContent=amendText(S.c,a,k=>LB(S.c,k),elOf(S));refresh()});
 const sa=document.getElementById('sendAmend');if(sa)sa.onclick=()=>{a.sent=true;spend(S,2);A.tick();render()};
 const sv=document.getElementById('sendVgm');if(sv)sv.onclick=()=>{a.vgmSent=true;spend(S,2);A.tick();render()};
 document.querySelectorAll('[data-tk]').forEach(el=>{const h=()=>{a.truck={...(a.truck||{}),[el.dataset.tk]:el.value};refresh()};if(el.tagName==='SELECT')el.onchange=()=>{h();A.tick()};else el.oninput=h});
 if(u.app==='review'&&a.reqSent)u.seen.conf=true}

/* ---------- the solution, step by step ---------- */
const PHASES=[['read',P2('Handover','Relevo')],['weight',P2('Weight','Peso')],['board',P2('Departure','Salida')],['req',P2('Request','Solicitud')],['review',P2('Confirmation','Confirmación')],['truck',P2('Truck','Camión')]];
const K=(en,es)=>[en,es];
function demoSteps(c){const X=expected5(c,{}),pa=perfect5(c),b=X.best,s=[];
 s.push({ph:'read',ti:P2('The handover','El relevo'),ui:{app:'mail',mail:'hand',doc:null},seen:'hand',tg:'.dkRead',src:'job',keys:[K(`Incoterm ${c.term}: ${!c.weBook?"the buyer's forwarder books":'we book'}`,`Incoterm ${c.term}: ${!c.weBook?'reserva el agente del comprador':'reservamos nosotros'}`),K(`Needed by ${whenOf(c.base,c.deadline,'en')}`,`Se necesita a más tardar ${whenOf(c.base,c.deadline,'es')}`)],t:P2('Sales hands over the shipment. First check who books: it depends on the Incoterm.','Ventas entrega el envío. Primero mira quién reserva: depende del Incoterm.')});
 if(c.mode==='air')s.push({ph:'weight',ti:P2('Chargeable weight','Peso cobrable'),ui:{app:'weight'},seen:'fwd',fill:a=>{a.ch=pa.ch},tg:'#in_ch',src:'iata',keys:[K(`Gross ${c.pl.gross} · volumetric ${volOf(c)}`,`Bruto ${c.pl.gross} · volumétrico ${volOf(c)}`),K(`Chargeable ${chargeOf(c)} kg`,`Cobrable ${chargeOf(c)} kg`)],t:P2('The higher of the gross and the volumetric weight of the pallets, rounded up to 0.5 kg.','El mayor entre el bruto y el volumétrico de las estibas, redondeado al siguiente 0,5 kg.')});
 s.push({ph:'board',ti:P2('The departure','La salida'),ui:{app:'board'},seen:'fwd',fill:a=>{a.opt=pa.opt},tg:'.brdWrap',src:'cutoff',keys:c.opts.map(o=>K(`${o.code||o.vessel}: ${o.fault?{cut:'cut-off missed',late:'arrives late',cold:'no cold',cap:'no space',phys:'physical cut-off missed',doc:'documentary cut-off too soon',equip:'no equipment'}[o.fault]:o.id===b.id?'OK, cheapest':'OK, dearer'}`,`${o.code||o.vessel}: ${o.fault?{cut:'no alcanza el cierre',late:'llega tarde',cold:'sin frío',cap:'sin espacio',phys:'no alcanza el cierre físico',doc:'cierre documental muy pronto',equip:'sin equipo'}[o.fault]:o.id===b.id?'cumple, la más barata':'cumple, más cara'}`)),t:P2('Discard every option that fails a condition; among the rest, the cheapest when we pay.','Descarta cada opción que falla una condición; entre las demás, la más barata cuando pagamos.')});
 s.push({ph:'req',ti:P2('The booking request','La solicitud de reserva'),ui:{app:'req'},fill:a=>{a.req={...pa.req};a.reqSent=true},tg:'.ivGrid',src:c.mode==='air'?'shc':'reefer',keys:c.mode==='air'?[K(`${pa.req.pieces} pieces, ${pa.req.gross} kg, ${pa.req.shc}`,`${pa.req.pieces} piezas, ${pa.req.gross} kg, ${pa.req.shc}`)]:[K(`${c.equip}${c.reefer?`, ${pa.req.setpoint} °C, vents ${c.vent}`:''}`,`${c.equip}${c.reefer?`, ${pa.req.setpoint} °C, ventilación ${c.vent==='open'?'abierta':'cerrada'}`:''}`)],t:P2('Send it to the right party with the packing list figures.','Envíala a quien corresponde con las cifras de la lista de empaque.')});
 s.push({ph:'review',ti:P2('The confirmation','La confirmación'),ui:{app:'review'},seen:'conf',fill:a=>{a.flags={...pa.flags};a.fix={...pa.fix};a.sent=true},tg:'.draft',src:'job',keys:c.confErr.map(k=>K(`${LB(c,k)}: ${pa.fix[k]}`,`${LB(c,k)}: ${pa.fix[k]}`)),t:P2('Field by field against the request and the board; ask to amend each difference.','Dato por dato contra la solicitud y el tablero; pide corregir cada diferencia.')});
 if(c.mode==='sea')s.push({ph:'truck',ti:P2('The VGM','La VGM'),ui:{app:'weight'},fill:a=>{a.vgm=pa.vgm;a.vgmSent=true},tg:'#in_vgm',src:'vgm',keys:[K(`${c.pl.gross} + ${c.dunnage} + ${tareOf(c,pa)} = ${pa.vgm} kg`,`${c.pl.gross} + ${c.dunnage} + ${tareOf(c,pa)} = ${pa.vgm} kg`)],t:P2('Cargo with pallets, plus dunnage, plus the tare of the container.','Carga con estibas, más amarre, más la tara del contenedor.')});
 s.push({ph:'truck',ti:P2('The truck','El camión'),ui:{app:'truck'},fill:a=>{a.truck={...pa.truck}},tg:'.tkRow',src:'job',keys:[K(`${pa.truck.pTime} → ${pa.truck.aTime}`,`${pa.truck.pTime} → ${pa.truck.aTime}`)],t:P2('Backwards from the cut-off, with the road time and, at sea, inside the free time.','Hacia atrás desde el cierre, con el tiempo de viaje y, en marítimo, dentro del tiempo libre.')});
 return s}

/* ---------- the desk ---------- */
let stage=null;
const desk=makeDesk({n:5,scene:'logistics',role:P2('Export Logistics Coordinator','Coordinador de logística de exportaciones'),title:CHAIN_STAGES[5].t,company:()=>COMPANY5.name,startMin:8*60,
 dateLine:c=>fd(c.base),counter:S=>[P2('Order','Pedido'),S.c?S.c.po:'—'],
 objs:[['pl',P2('Packing list','Lista de empaque'),ICO5.pl],['sched',P2('Times','Tiempos'),ICO5.sched],['phone',P2('Phone','Teléfono'),ICO5.phone]],
 apps:[['mail',P2('Mail','Correo'),'#1f6fd1',S=>mails(S).filter(m=>!S.ui.seen[m.id]&&m.id!=='news').length],['board',P2('Departures','Salidas'),'#2b3138'],['weight',P2('Weight','Peso'),'#2f5d3a'],['req',P2('Booking request','Solicitud de reserva'),'#6b3d8a'],['review',P2('Confirmation','Confirmación'),'#b8372d'],['truck',P2('Truck','Camión'),'#d9a441']],
 views:{pl:viewPl,sched:viewSched},appViews:{mail:appMail,board:appBoard,weight:appWeight,req:appReq,review:appReview,truck:appTruck},css:CSS5,
 emptyDesk:P2('The packing list, the times of the yard and the phone. Open the mail on the computer to start.','La lista de empaque, los tiempos del patio y el teléfono. Abre el correo en el computador para empezar.'),
 steps,now:NOW,doneLine:P2('<b>Everything is ready:</b> stamp and hand over the booking.','<b>Todo listo:</b> sella y entrega la reserva.'),tips:TIPS5,calls:CALL5,wire,seal:()=>stage.seal(),chainData:()=>stage.chainData(),
 sealLabel:P2('STAMP · HAND OVER BOOKING','SELLAR · ENTREGAR RESERVA'),demoSteps,phases:PHASES,emptyAns:emptyAns5,demoSeen:['hand','fwd'],
 rules:['party','weight','cut','late','cold','cap','cheap','req','reefer','review','alarm','vgm','truck'],RULE:RULE5,WHY:WHY5,SRC:SRC5,RULE_SRC:RULE_SRC5,
 rulesNote:P2('The company, carriers, vessels, schedules, rates, tares and yard times are fictional. The chargeable weight, the VGM, the reefer settings and the cut-offs follow real rules (checked 28 December 2026).','La empresa, los transportadores, las motonaves, los itinerarios, las tarifas, las taras y los tiempos del patio son ficticios. El peso cobrable, la VGM, los datos del refrigerado y los cierres siguen reglas reales (revisadas el 28 de diciembre de 2026).'),
 help:P2('<p>The documents are ready. You find out <b>who books</b>, work out the <b>weight</b> the carrier needs, choose the <b>departure</b>, send the <b>booking request</b>, check the <b>confirmation</b> and plan the <b>truck</b>.</p><p>Everything is on the desk and the computer.</p>','<p>Los documentos están listos. Averiguas <b>quién reserva</b>, calculas el <b>peso</b> que necesita el transportador, escoges la <b>salida</b>, envías la <b>solicitud de reserva</b>, revisas la <b>confirmación</b> y programas el <b>camión</b>.</p><p>Todo está en el escritorio y el computador.</p>')});

/* ---------- induction ---------- */
const appOr=(S,app,sel)=>S.ui.app!==app?`.dkApp[data-app="${app}"]`:sel;
const objOr=(S,obj,sel)=>S.ui.doc!==obj?`.dkObj[data-obj="${obj}"]`:sel;
const gi=(S,ids)=>{const g=grade5(S.c,S.ans).items;return ids.every(id=>(g.find(i=>i.id===id)||{}).ok)};
export const TOUR5=[
 {pane:'desk',tg:()=>'.dkScene',ti:P2('Welcome to the logistics office','Bienvenido a la oficina de logística'),what:P2('You are the new export logistics coordinator. The papers are ready; now the cargo needs space and a truck.','Eres el nuevo coordinador de logística de exportaciones. Los papeles están listos; ahora la carga necesita espacio y un camión.'),todo:P2('Press Next.','Presiona Siguiente.')},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.mail==='hand'?'.dkRead':'.dkMail[data-mail="hand"]'),ti:P2('The handover','El relevo'),what:S=>P2(`CPT: we contract the freight, through our forwarder. The buyer needs it by ${whenOf(S.c.base,S.c.deadline,'en')}.`,`CPT: contratamos el flete nosotros, con nuestro agente. El comprador lo necesita a más tardar ${whenOf(S.c.base,S.c.deadline,'es')}.`),todo:P2('Open the handover mail from sales.','Abre el correo de relevo de ventas.'),done:S=>!!S.ui.seen.hand},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.mail==='fwd'?'.dkRead':'.dkMail[data-mail="fwd"]'),ti:P2('The departures','Las salidas'),what:P2('Our forwarder sent the flights it can offer.','Nuestro agente mandó los vuelos que puede ofrecer.'),todo:P2('Open the forwarder\'s mail.','Abre el correo del agente.'),done:S=>!!S.ui.seen.fwd},
 {pane:'desk',tg:S=>objOr(S,'pl','.memo'),ti:P2('Pallets and weights','Estibas y pesos'),what:S=>P2(`${S.c.pl.pallets} pallets of ${S.c.pal.join(' × ')} cm, gross ${S.c.pl.gross} kg.`,`${S.c.pl.pallets} estibas de ${S.c.pal.join(' × ')} cm, bruto ${S.c.pl.gross} kg.`),todo:P2('Open the packing list.','Abre la lista de empaque.'),done:S=>S.ui.doc==='pl'},
 {pane:'pc',tg:S=>appOr(S,'weight','#in_ch'),ck:['weight'],ti:P2('Chargeable weight','Peso cobrable'),what:S=>P2(`Volumetric: ${S.c.pl.pallets} × ${S.c.pal.join(' × ')} ÷ 6,000 = ${volOf(S.c)} kg. The higher, rounded up to 0.5: ${chargeOf(S.c)} kg.`,`Volumétrico: ${S.c.pl.pallets} × ${S.c.pal.join(' × ')} ÷ 6.000 = ${String(volOf(S.c)).replace('.',',')} kg. El mayor, redondeado a 0,5: ${String(chargeOf(S.c)).replace('.',',')} kg.`),todo:P2('Write the chargeable weight.','Escribe el peso cobrable.'),done:S=>gi(S,['ch'])},
 {pane:'desk',tg:S=>objOr(S,'sched','.memo'),ti:P2('The times','Los tiempos'),what:S=>P2(`Cargo ready ${whenOf(S.c.base,S.c.ready,'en')}; the truck takes ${S.c.drive} h to the airport.`,`Carga lista ${whenOf(S.c.base,S.c.ready,'es')}; el camión tarda ${String(S.c.drive).replace('.',',')} h al aeropuerto.`),todo:P2('Open the times sheet.','Abre la hoja de tiempos.'),done:S=>S.ui.doc==='sched'},
 {pane:'pc',tg:S=>appOr(S,'board','.brdWrap,.cardOpt'),ck:['cut'],ti:P2('Choose the departure','Escoger la salida'),what:S=>{const b=bestOpt(S.c),bad=S.c.opts.filter(o=>o.fault);return P2(`${bad.map(o=>`${o.code}: ${{cut:'cut-off before the truck arrives',late:'arrives too late',cold:'no cold chain',cap:'not enough space'}[o.fault]}`).join('; ')}. The cheapest of the rest: ${b.code}.`,`${bad.map(o=>`${o.code}: ${{cut:'cierre antes de que llegue el camión',late:'llega muy tarde',cold:'sin cadena de frío',cap:'sin espacio suficiente'}[o.fault]}`).join('; ')}. La más barata de las demás: ${b.code}.`)},todo:P2('Choose that flight.','Escoge ese vuelo.'),done:S=>gi(S,['valid','cheap'])},
 {pane:'pc',tg:S=>appOr(S,'req','.ivGrid'),ck:['party'],ti:P2('The booking request','La solicitud de reserva'),what:S=>P2(`To our forwarder: MIA, that flight, ${S.c.pl.pallets} pieces, ${S.c.pl.gross} kg, PEF for flowers, keep cold.`,`A nuestro agente: MIA, ese vuelo, ${S.c.pl.pallets} piezas, ${String(S.c.pl.gross).replace('.',',')} kg, PEF por ser flores, mantener en frío.`),todo:P2('Fill it and send it.','Llénala y envíala.'),done:S=>gi(S,['party','dest','flight','pieces','gross','shc','cold'])},
 {pane:'pc',tg:S=>appOr(S,'review','.draft'),ck:['reefer'],ti:P2('The confirmation','La confirmación'),what:S=>{const k=S.c.confErr[0],T0=requestTruth(S.c,S.ans);return P2(`One field does not match: ${LB(S.c,k)}. It should say ${isT(k)?whenOf(S.c.base,T0[k],'en'):T0[k]}.`,`Un dato no cuadra: ${LB(S.c,k)}. Debe decir ${isT(k)?whenOf(S.c.base,T0[k],'es'):T0[k]}.`)},todo:P2('Mark it, write the right value and send the amendment.','Márcalo, escribe el valor correcto y envía la corrección.'),done:S=>gi(S,S.c.confErr.flatMap(k=>['find:'+k,'fix:'+k]))&&!!S.ans.sent},
 {pane:'pc',tg:S=>appOr(S,'truck','.tkRow'),ck:['truck'],ti:P2('The truck','El camión'),what:S=>{const o=optOf(S.c,S.ans)||bestOpt(S.c);return P2(`Leave after ${whenOf(S.c.base,S.c.ready,'en')}, arrive ${S.c.drive} h later and before the cut-off ${whenOf(S.c.base,o.cut,'en')}.`,`Sal después de ${whenOf(S.c.base,S.c.ready,'es')}, llega ${String(S.c.drive).replace('.',',')} h después y antes del cierre ${whenOf(S.c.base,o.cut,'es')}.`)},todo:P2('Write the departure and the arrival.','Escribe la salida y la llegada.'),done:S=>gi(S,['depart','drive','intime'])},
 {pane:'desk',tg:()=>'#tSeal',seal:true,ti:P2('Hand it over','Entregarla'),what:P2('Stamp and hand over the booking. You will see your score and why, with its source.','Sella y entrega la reserva. Verás tu puntaje y por qué, con su fuente.'),todo:P2('Stamp.','Sella.')}];
function startTour5(S){startTour(S,{steps:TOUR5,concepts:CONCEPTS5,seal:()=>stage.seal(),sealReady:S=>desk.ready(S),sealLabel:P2('STAMP · HAND OVER BOOKING','SELLAR · ENTREGAR RESERVA')})}

const GUIDE5={search:P2('Search: cut-off, VGM, reefer...','Buscar: cierre, VGM, refrigerado...'),concepts:CONCEPTS5,
 play:[{t:P2('Your job','Tu trabajo'),b:P2('You find out who books, work out the weight for the carrier, choose the departure, send the booking request, check the confirmation and plan the truck.','Averiguas quién reserva, calculas el peso para el transportador, escoges la salida, envías la solicitud de reserva, revisas la confirmación y programas el camión.')},
  {t:P2('Your desk','Tu escritorio'),b:P2('The packing list (pallets, dimensions, weights, temperature), the times of the yard and the phone.','La lista de empaque (estibas, medidas, pesos, temperatura), los tiempos del patio y el teléfono.')},
  {t:P2('Your computer','Tu computador'),b:P2('Mail, Departures, Weight, Booking request, Confirmation and Truck.','Correo, Salidas, Peso, Solicitud de reserva, Confirmación y Camión.')}],
 steps:P2(['Read the handover: who books (Incoterm) and the buyer\'s date.','Air: work out the chargeable weight.','Choose the departure that meets every condition.','Fill and send the booking request to the right party.','Check the confirmation field by field and send the amendment.','Sea: send the VGM with the container tare.','Plan the truck backwards from the cut-off; stamp.'],['Lee el relevo: quién reserva (Incoterm) y la fecha del comprador.','Aéreo: calcula el peso cobrable.','Escoge la salida que cumple todo.','Llena y envía la solicitud de reserva a quien corresponde.','Revisa la confirmación dato por dato y envía la corrección.','Marítimo: envía la VGM con la tara del contenedor.','Programa el camión hacia atrás desde el cierre; sella.']),
 score:{weight:P2('15: chargeable weight (air) or VGM sent (sea).','15: peso cobrable (aéreo) o VGM enviada (marítimo).'),opt:P2('25: an option that meets every condition 15, who books 5, cheapest when we pay 5.','25: una opción que cumple todo 15, quién reserva 5, la más barata cuando pagamos 5.'),req:P2('20: destination or port, departure, pieces or equipment, weight, handling code or reefer settings.','20: destino o puerto, salida, piezas o equipo, peso, código de manejo o datos del refrigerado.'),review:P2('20: each difference found 6 and corrected 3; no false alarms.','20: cada diferencia encontrada 6 y corregida 3; sin falsas alarmas.'),truck:P2('20: departure after the cargo is ready, road time, arrival before the cut-off and, at sea, inside the free time.','20: salida después de que la carga está lista, tiempo de viaje, llegada antes del cierre y, en marítimo, dentro del tiempo libre.')},
 extra:{t:P2('Who books, by Incoterm','Quién reserva, según el Incoterm'),html:()=>`<table class="pkT"><tr><th>Incoterm</th><th>${L('Books the main carriage','Reserva el transporte principal')}</th></tr><tr><td>FCA</td><td>${L("The buyer's nominated forwarder",'El agente designado del comprador')}</td></tr><tr><td>CPT · CIP</td><td>${L('We, through our forwarder','Nosotros, con nuestro agente')}</td></tr></table>`}};

const capt=t=>`<div style="font-family:'Jersey 20','Pixelify Sans',sans-serif;font-size:clamp(28px,5.2vw,50px);line-height:1;color:#f2b84b;text-shadow:0 4px 0 #0008;text-align:center">${t}</div>`;
export const CINE5={id:'chain5',scene:{title:P2('Stage 5 · Booking','Etapa 5 · Reserva'),shots:[
 {bg:'logistics',music:'menu',cam:{from:[.62,0,-46],to:[.72,10,-46],dur:7},props:[{x:50,y:14,html:()=>capt(L('STAGE 5 · BOOKING','ETAPA 5 · RESERVA'))}],
  lines:[{who:'narrator',t:P2('The cargo has its papers. Now it needs a place on a plane or a ship, and a truck that gets there in time.','La carga tiene sus papeles. Ahora necesita un lugar en un avión o en un barco, y un camión que llegue a tiempo.')}]},
 {bg:'logistics',music:'menu',cam:{from:[.95,-50,-56],to:[1.1,-40,-60],dur:7},lines:[{who:'narrator',t:P2('Miss the cut-off by ten minutes and the cargo waits a day, or a week.','Pierde el cierre por diez minutos y la carga espera un día, o una semana.')}]},
 {bg:'logistics',music:'menu',cam:{from:[.85,10,-20]},actors:[{id:'juan',char:'juan',x:200,to:{x:40},dur:2.4,pose:'hip',expr:'smile'}],
  lines:[{who:'juan',en:true,expr:'talk',pose:'point',t:P2('Always plan backwards from the cut-off. The clock does not wait for anybody.','Siempre se programa hacia atrás desde el cierre. El reloj no espera a nadie.')}]}]}};

function itemText(i,S){const c=S.c,X=S.g.exp,a=S.ans,q=a.req||{},w=v=>L(`You wrote: <b>${esc(String(v??'')||'—')}</b>.`,`Escribiste: <b>${esc(String(v??'')||'—')}</b>.`),o=optOf(c,a);
 if(i.id==='ch')return {what:w(a.ch),right:L(`Gross ${c.pl.gross} kg vs volumetric ${volOf(c)} kg: <b>${X.ch} kg</b>.`,`Bruto ${c.pl.gross} kg frente a volumétrico ${volOf(c)} kg: <b>${X.ch} kg</b>.`)};
 if(i.id==='vgm')return {what:a.vgmSent?w(a.vgm):L('The VGM was not sent.','La VGM no se envió.'),right:L(`${c.pl.gross} + ${c.dunnage} + ${X.tare} = <b>${X.vgm} kg</b>.`,`${c.pl.gross} + ${c.dunnage} + ${X.tare} = <b>${X.vgm} kg</b>.`)};
 if(i.id==='valid')return {what:o?L(`You chose ${esc(o.code||o.vessel)}${o.fault?`: ${FAULT5[o.fault][0]}`:''}.`,`Escogiste ${esc(o.code||o.vessel)}${o.fault?`: ${FAULT5[o.fault][1]}`:''}.`):L('No departure chosen.','No escogiste salida.'),right:L(`<b>${esc(X.best.code||X.best.vessel)}</b> meets every condition.`,`<b>${esc(X.best.code||X.best.vessel)}</b> cumple todo.`)};
 if(i.id==='cheap')return {right:L(`Cheapest valid: <b>${esc(X.best.code||X.best.vessel)}</b>, ${usd(X.best.cost)}.`,`La más barata que cumple: <b>${esc(X.best.code||X.best.vessel)}</b>, ${usd(X.best.cost)}.`)};
 if(i.id==='party')return {what:w(q.to?T(TO5[q.to]||[q.to,q.to]):''),right:!c.weBook?L(`${c.term}: the buyer's nominated forwarder (<b>${esc(c.buyerFwd)}</b>).`,`${c.term}: el agente designado del comprador (<b>${esc(c.buyerFwd)}</b>).`):L(`${c.term}: <b>our forwarder</b>.`,`${c.term}: <b>nuestro agente</b>.`)};
 if(['dest','pod'].includes(i.id))return {what:w(q[i.id]),right:`<b>${esc(c.destPlace)}</b>.`};
 if(i.id==='pieces')return {what:w(q.pieces),right:`<b>${c.pl.pallets}</b>.`};
 if(i.id==='gross')return {what:w(q.gross),right:`<b>${c.pl.gross} kg</b>.`};
 if(i.id==='shc')return {what:w(q.shc),right:`<b>${esc(X.shc)}</b>.`};
 if(i.id==='cold')return {what:w(q.cold==='yes'?L('yes','sí'):q.cold==='no'?'no':''),right:c.temp?L('<b>Yes</b>: perishable.','<b>Sí</b>: perecedero.'):L('<b>No</b>.','<b>No</b>.')};
 if(i.id==='equip')return {what:w(q.equip),right:`<b>${esc(c.equip)}</b>${c.size==='40'&&!c.reefer?' (40HC)':''}.`};
 if(i.id==='setpoint')return {what:w(q.setpoint),right:c.reefer?L(`Between <b>${c.temp[0]} and ${c.temp[1]} °C</b>, never lower.`,`Entre <b>${c.temp[0]} y ${c.temp[1]} °C</b>, nunca más baja.`):L('Empty: not a reefer.','Vacía: no es refrigerado.')};
 if(i.id==='vent'){const V={open:P2('open','abierta'),closed:P2('closed','cerrada'),na:P2('not a reefer','no es refrigerado')};return {what:w(V[q.vent]?T(V[q.vent]):''),right:c.reefer?`<b>${T(V[c.vent])}</b>.`:L('Not a reefer.','No es refrigerado.')}}
 if(i.id.startsWith('find:')||i.id.startsWith('fix:')){const k=i.field;return {title:esc(LB(c,k)),what:i.id.startsWith('find:')?L(`The confirmation said <b>${esc(shownVal(c,k,i.got))}</b> and you did not mark it.`,`La confirmación decía <b>${esc(shownVal(c,k,i.got))}</b> y no lo marcaste.`):w(i.got),right:`<b>${esc(shownVal(c,k,i.want))}</b>.`}}
 if(i.id==='alarms')return {what:a.sent?L(`False alarms: ${(i.got||[]).map(k=>LB(c,k)).join(', ')||'—'}.`,`Falsas alarmas: ${(i.got||[]).map(k=>LB(c,k)).join(', ')||'—'}.`):L('The reply was not sent.','La respuesta no se envió.')};
 if(['depart','drive','intime','chain','free'].includes(i.id))return {right:L(`Cut-off ${o?W(c,c.mode==='air'?o.cut:o.physCut):'—'}; e.g. ${perfect5(c).truck.pTime} → ${perfect5(c).truck.aTime} for the best option.`,`Cierre ${o?W(c,c.mode==='air'?o.cut:o.physCut):'—'}; p. ej. ${perfect5(c).truck.pTime} → ${perfect5(c).truck.aTime} con la mejor opción.`)};
 return {}}
function juanSays(g){const m=g.miss;
 if(g.score===100)return P2('Perfect. Space booked, papers right, truck on time.','Perfecto. Espacio reservado, papeles bien, camión a tiempo.');
 if(m.includes('cut'))return P2('Plan backwards from the cut-off. The terminal closes on time.','Programa hacia atrás desde el cierre. La terminal cierra puntual.');
 if(m.includes('party'))return P2('Look at the Incoterm first: in FCA the buyer\'s forwarder books.','Mira primero el Incoterm: en FCA reserva el agente del comprador.');
 if(m.includes('review'))return P2('Go field by field. Your request and the board are the truth.','Ve dato por dato. Tu solicitud y el tablero son la verdad.');
 if(m.includes('weight')||m.includes('vgm'))return P2('Air: the higher weight. Sea: cargo, dunnage and tare.','Aéreo: el peso mayor. Marítimo: carga, amarre y tara.');
 return P2('Good work. Read the details below and try another case.','Buen trabajo. Lee los detalles de abajo y prueba otro caso.')}
function reviewQ(rule){const Q={party:{q:L('CPT Miami. Who books?','CPT Miami. ¿Quién reserva?'),o:[L('We, through our forwarder','Nosotros, con nuestro agente'),L("The buyer's forwarder",'El agente del comprador'),L('Nobody','Nadie')],a:0},
  weight:{q:L('Gross 300 kg; volumetric 412.3 kg. Chargeable?','Bruto 300 kg; volumétrico 412,3 kg. ¿Cobrable?'),o:['412.5 kg','300 kg','412 kg'],a:0},
  vgm:{q:L('Which goes into a VGM by method 2?','¿Qué entra en la VGM por el método 2?'),o:[L('Cargo, pallets, dunnage and tare','Carga, estibas, amarre y tara'),L('Only the cargo','Solo la carga'),L('Only the tare','Solo la tara')],a:0},
  cut:{q:L('Cut-off 14:00; truck arrives 14:20. Result?','Cierre 14:00; el camión llega 14:20. ¿Resultado?'),o:[L('Rolled over','Queda para la siguiente salida'),L('Loaded anyway','Se carga igual'),L('Cheaper freight','Flete más barato')],a:0},
  reefer:{q:L('Carrying temperature 5–7 °C. Set-point?','Temperatura de transporte 5–7 °C. ¿Consigna?'),o:['5 °C','0 °C','15 °C'],a:0},
  truck:{q:L('Free time 3 days from pick-up; cut-off Friday 18:00. Earliest sensible pick-up?','Tiempo libre 3 días desde el retiro; cierre viernes 18:00. ¿Retiro más temprano sensato?'),o:[L('Tuesday after 18:00','Martes después de las 18:00'),L('The Friday before','El viernes anterior'),L('Any day','Cualquier día')],a:0}}[rule];return Q?{rule,...Q}:null}
stage=makeStage({n:5,desk,genCase:genCase5,tourCase:tourCase5,demoCase:demoCase5,emptyAns:emptyAns5,grade:grade5,startTour:startTour5,MAX:MAX5,
 PARTS:[['weight',P2('Weight for the carrier','Peso para el transportador')],['opt',P2('Departure','Salida')],['req',P2('Booking request','Solicitud de reserva')],['review',P2('Confirmation','Confirmación')],['truck',P2('Truck','Camión')]],
 RULE:RULE5,WHY:WHY5,SRC:SRC5,RULE_SRC:RULE_SRC5,LATER:LATER5,LESSONS:LESSONS5,GLOSS:GLOSS5,itemText,juanSays,reviewQ,prOf:prOf5,
 slam:P2('BOOKING HANDED OVER','RESERVA ENTREGADA'),allRight:P2('Everything is right: weight, departure, request, confirmation and truck.','Todo está bien: peso, salida, solicitud, confirmación y camión.'),
 inductPitch:P2('In the <b>induction</b> Juan shows you the job on a real order: the weight, the departure, the booking, the confirmation and the truck. You do every step yourself (about 10 minutes).','En la <b>inducción</b> Juan te muestra el puesto sobre un pedido real: el peso, la salida, la reserva, la confirmación y el camión. Tú haces cada paso (unos 10 minutos).'),
 summary:S=>L(`Booking ${S.c.bkNo}`,`Reserva ${S.c.bkNo}`),
 handoffHTML:h=>`<p style="margin:6px 0">${L('Booking','Reserva')}: <b>${esc(h.bkNo)}</b> · ${h.opt?esc(h.opt.code||h.opt.vessel):'—'} · ${h.onTime?L('truck on time','camión a tiempo'):L('truck at risk','camión en riesgo')} · ${h.reviewOk?L('confirmation corrected','confirmación corregida'):L('confirmation to check','confirmación por revisar')}</p>`,
 BADGES:{dispatcher:['On time','A tiempo','Truck before the cut-off','Camión antes del cierre','truck'],planner:['Sharp booker','Reserva fina','The right departure at the right price','La salida correcta al precio correcto','opt'],scale:['True weight','Peso exacto','Chargeable weight or VGM right','Peso cobrable o VGM correctos','weight']},
 badgeTests:{dispatcher:g=>g.parts.truck===MAX5.truck,planner:g=>g.parts.opt===MAX5.opt,scale:g=>g.parts.weight===MAX5.weight},badgeNoun:P2('logistics','Logística'),css:CSS5,guide:GUIDE5,cine:CINE5});

export function narrationTexts5(){const es=[],en=[],keep=store.G.lang;
 for(const lg of ['en','es']){store.G.lang=lg;const out=lg==='es'?es:en,i=lg==='es'?1:0,c=tourCase5(),S={c,ui:{seen:{}},ans:emptyAns5()};
  for(const x of TOUR5){out.push(tourLine(S,x)[i]);const w=typeof x.what==='function'?x.what(S):x.what;out.push(w[i]+(x.done?' '+(lg==='es'?'':'Your turn: ')+x.todo[i]:''))}
  for(const k of Object.keys(CONCEPTS5)){const x=CONCEPTS5[k];out.push(lg==='es'?x[3]:x[0]+'. '+x[2])}
  for(const x of demoSteps(demoCase5()))out.push(x.t[i])}
 store.G.lang=keep;return {es,en}}
export const STAGE5=stage;
