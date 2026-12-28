/* Cadena exportadora · Etapa 6 «Trámite aduanero» — el puesto del auxiliar de agencia de aduanas.
   Escritorio: la factura con la lista de empaque, el expediente (mandato, permisos y certificados) y el instructivo de la agencia.
   Computador: correo (relevo de logística, selectividad, repeso), expediente de soportes, SAE, inspección (cita y acta)
   y aviso al comprador. Se juega haciendo cada paso. Sistema, agencia, números y funcionarios ficticios. */
import {store} from '../core/store.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {render} from '../ui/router.js';
import {sayBtn} from '../voice/speech.js';
import {CHAIN_STAGES} from './stage0/data.js';
import {fmtDate,fmtDateEs} from './stage0/cases.js';
import {prod5,DOCS6,DOC_ORDER6,OFFICES6,OFFICE_ORDER6,ACTIONS6,ACT_ORDER6,INSP_ROWS6,STATUS6,STATUS_ORDER6,SCALE_TOL6,RULE6,WHY6,SRC6,RULE_SRC6,LATER6,DESTS2,BUYERS2} from './stage06/data.js';
import {genCase6,tourCase6,demoCase6,slotOk6,slotFault6,anyOk6,INSP6,COMPANY6,freightIn6,insIn6} from './stage06/cases.js';
import {whenOf} from './stage05/cases.js';
import {grade6,emptyAns6,expected6,perfect6,MAX6,prOf6,rowsOf6,slotOf6,hasInsp6,realStatus6,saeComplete6,permitKeys6,ROWS6} from './stage06/grade.js';
import {LESSONS6,CONCEPTS6,GLOSS6,TIPS6,CALL6,handoverMail6,selMail6,ticketMail6,noticeText6} from './stage06/lessons.js';
import {makeDesk,DX,DXp,LG,elOf,spend,money} from './kit/desk.js';
import {makeStage} from './kit/stage.js';
import {startTour,tourLine} from './tour0.js';
import {addScene} from './art/live.js';
import {drawCustomsAgency} from './art/customsAgency.js';
import {addSet} from '../cinematics/art/sets.js';
import {chainData,T} from './view.js';
addScene('customs',drawCustomsAgency);
const cineCus=(p,o)=>{const k=o.fl/90,W=Math.ceil(o.W/k);p.r(0,o.fl,o.W,o.H-o.fl,'#5e5246');p.c.save();p.c.scale(k,k);drawCustomsAgency(p,{W,H:90,t:o.t});p.c.restore()};
addSet('customs',cineCus,'#e8e2d6','#5e5246');
const P2=(en,es)=>[en,es];
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
const B=c=>BUYERS2.find(b=>b.id===c.buyer)||BUYERS2[0];
const PR=c=>prod5(c.product);
const usd=n=>Number.isFinite(n)?'USD '+money(n,LG()):'—';
const kg=n=>Number.isFinite(n)?money(n,LG())+' kg':'—';
const W=(c,h)=>whenOf(c.base,h,LG());
const filled=v=>String(v??'').trim()!=='';
const FAULT6={past:P2('that time has already passed','esa hora ya pasó'),missed:P2('the cargo missed the reception cut-off','la carga no alcanzó el cierre de recepción'),early:P2('the cargo is not at the terminal yet','la carga aún no está en la terminal'),late:P2('it ends after the carrier\'s release time','termina después de la hora límite del transportador')};

/* ---------- checklist ---------- */
function steps(S){const a=S.ans,u=S.ui,c=S.c;
 const L0=[['read',P2('Read the handover','Leer el relevo'),!!u.seen.hand],['docs',P2('Close the file of supports','Cerrar el expediente de soportes'),!!a.docsSent],['sae',P2('File the SAE','Presentar la SAE'),!!a.saeSent]];
 if(a.saeSent&&hasInsp6(c))L0.push(['slot',P2('Book the inspection','Pedir la cita de inspección'),!!a.slotSent],['rec',P2('Sign the inspection record','Firmar el acta de inspección'),!!a.recSent]);
 L0.push(['notice',P2('Send the status to the buyer','Enviar el estado al comprador'),!!a.noticeSent]);return L0}
const NOW={read:P2('Open the <b>mail</b>: logistics handed over the shipment.','Abre el <b>correo</b>: logística te entregó el envío.'),
 docs:P2('In <b>File</b>, tick the documents that support the SAE and close the file.','En <b>Expediente</b>, marca los documentos que soportan la SAE y cierra el expediente.'),
 sae:P2('Fill the <b>SAE</b> from the invoice and the packing list, and file it.','Llena la <b>SAE</b> con la factura y la lista de empaque, y preséntala.'),
 slot:P2('Read the selectivity in the mail and book a slot in <b>Inspection</b>.','Lee la selectividad en el correo y pide la cita en <b>Inspección</b>.'),
 rec:P2('Go through the <b>inspection record</b> row by row and sign it.','Revisa el <b>acta de inspección</b> fila por fila y fírmala.'),
 notice:P2('In <b>Buyer notice</b>, tell the buyer the real status with the SAE number.','En <b>Aviso al comprador</b>, dile el estado real con el número de la SAE.')};

/* ---------- styles ---------- */
const CSS6=`<style>
.memo{background:#fffdf2;border:1px solid #d9cfae;border-radius:3px;padding:12px 14px;box-shadow:2px 3px 0 rgba(0,0,0,.15);font:14px/1.5 Inter;color:#2a241c}
.pkT{border-collapse:collapse;width:100%;font-size:13px}.pkT td,.pkT th{border:1px solid #d9cfae;padding:4px 6px;text-align:left;vertical-align:top}.pkT th{background:#f3ead0}
.ngBox{background:#fff;border:1px solid #d3dae3;border-radius:8px;padding:10px;margin:8px 0}
.saeF{background:#f7f9f7;border:2px solid #2f5d3a;border-radius:4px;padding:10px}.saeF h5{margin:0 0 8px;font:700 13px 'IBM Plex Mono',monospace;color:#2f5d3a;text-transform:uppercase;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.saeG{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px}.box{border:1px solid #b9c7bb;background:#fff;border-radius:3px;padding:4px 6px}.box label{display:block;font:600 11px 'IBM Plex Mono',monospace;color:#56705a}.box label b{color:#2f5d3a}.box .kIn,.box .kSel{width:100%;box-sizing:border-box;border:0;background:transparent;padding:2px 0;font:600 14px 'IBM Plex Mono',monospace}
.box.wide{grid-column:1/-1}.saeNo{font:700 13px 'IBM Plex Mono',monospace;background:#2f5d3a;color:#fff;padding:2px 8px;border-radius:3px}
.chk{display:flex;gap:8px;align-items:flex-start;padding:7px 8px;border-bottom:1px dashed #d8d1bd;cursor:pointer;font-size:13.5px}.chk:hover{background:#fff6d6}.chk input{margin-top:3px}
.slot{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;align-items:center;border:2px solid #c3ccd7;border-radius:8px;padding:8px;margin:6px 0;background:#fff;font-size:13.5px;cursor:pointer}.slot.on{border-color:#1f6fd1;background:#eaf2fd}
.selBadge{display:inline-block;font:700 12px 'IBM Plex Mono',monospace;padding:3px 8px;border-radius:3px;color:#fff}
.actaCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}.aCard{border:1px solid #c9c2b0;border-radius:6px;background:#fbfaf6;padding:8px;font-size:13px}.aCard .aL{font:600 11px 'IBM Plex Mono',monospace;color:#6b5e48;text-transform:uppercase;margin-top:6px}.aCard .v{font:600 13.5px 'IBM Plex Mono',monospace}.aCard .kSel,.aCard .kIn{width:100%;box-sizing:border-box;margin-top:4px}
.mailPrev{white-space:pre-wrap;background:#f6f8fb;border:1px solid #d3dae3;border-radius:6px;padding:10px;font:13.5px/1.45 Inter;color:#1b2430;margin-top:8px}
.fixRow{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);gap:8px;align-items:center;margin:4px 0}
.stamp{display:inline-block;border:2px solid #b8372d;color:#b8372d;font:700 12px 'IBM Plex Mono',monospace;padding:2px 6px;transform:rotate(-4deg);border-radius:3px}
@media(max-width:560px){.saeG,.fixRow{grid-template-columns:minmax(0,1fr)}}
</style>`;

const ICO6={
 inv:`<svg viewBox="0 0 29 23"><rect x="6" y="2" width="17" height="20" fill="#fffdf2"/><rect x="6" y="2" width="17" height="4" fill="#1f6fd1"/>${[9,12,15,18].map(y=>`<rect x="8" y="${y}" width="${y%2?13:9}" height="1" fill="#9a8a70"/>`).join('')}</svg>`,
 file:`<svg viewBox="0 0 29 23"><rect x="3" y="5" width="23" height="16" fill="#d9a441"/><rect x="3" y="3" width="10" height="4" fill="#c99234"/><rect x="6" y="8" width="17" height="11" fill="#fffdf2"/><rect x="8" y="10" width="9" height="1" fill="#2f5d3a"/><rect x="8" y="13" width="12" height="1" fill="#9a8a70"/><circle cx="19" cy="16" r="2.5" fill="none" stroke="#b8372d"/></svg>`,
 rules:`<svg viewBox="0 0 29 23"><rect x="5" y="2" width="19" height="20" fill="#eef3f8"/><rect x="5" y="2" width="19" height="3" fill="#2f5d3a"/>${[8,11,14,17].map(y=>`<rect x="8" y="${y}" width="2" height="2" fill="#2f7d47"/><rect x="12" y="${y}" width="9" height="1.5" fill="#7d8a99"/>`).join('')}</svg>`};

/* ---------- desk papers ---------- */
function viewInv(S){const c=S.c,d=c.doc,p=PR(c),cpt=freightIn6(c.term);
 return `<div class="dkPaper"><h3>${L('Invoice and packing list','Factura y lista de empaque')}<span class="auth">${L('from stage 4','de la etapa 4')}</span></h3>
 <div class="memo"><table class="pkT"><tr><td>${L('Invoice · order','Factura · pedido')}</td><td><b>${esc(d.invNo)}</b> · ${esc(c.po)}</td></tr>
  <tr><td>${L('Exporter','Exportador')}</td><td>${esc(COMPANY6.name)} · NIT ${esc(COMPANY6.nit)}</td></tr>
  <tr><td>${L('Buyer','Comprador')}</td><td>${esc(B(c).co)} · ${esc(DESTS2[c.dest].city)} (${esc(T(DESTS2[c.dest].country))})</td></tr>
  <tr><td>${L('Goods','Mercancía')}</td><td>${DXp(p.name)}</td></tr><tr><td>${L('Subheading (HS)','Subpartida')}</td><td><b>${esc(d.hs)}</b></td></tr>
  <tr><td>${L('Quantity','Cantidad')}</td><td><b>${d.qty}</b> ${esc(T(p.unit))}</td></tr>
  <tr><td>${L('Pallets','Estibas')}</td><td><b>${d.pallets}</b></td></tr>
  <tr><td>${L('Net / gross weight','Peso neto / bruto')}</td><td>${kg(d.net)} / <b>${kg(d.gross)}</b></td></tr>
  <tr><td>Incoterm® 2020</td><td><b>${esc(c.term)}</b> ${esc(c.term==='FCA'?(c.mode==='air'?'Bogotá (BOG)':T(OFFICES6[c.port]).split(' ')[0]):c.destPlace)}</td></tr>
  <tr><td>${L('Invoice total','Total de la factura')}</td><td><b>${usd(d.total)}</b></td></tr>
  ${cpt?`<tr><td>${L('of which international freight','del cual flete internacional')}</td><td>${usd(d.freight)}</td></tr>`:''}${insIn6(c.term)?`<tr><td>${L('of which insurance','del cual seguro')}</td><td>${usd(d.ins)}</td></tr>`:''}</table></div></div>`}
function viewFile(S){const c=S.c,ex=(id,t,no,note)=>`<tr><td>${t}</td><td>${no?`<b>${esc(no)}</b>`:'—'}</td><td>${note}</td></tr>`;
 return `<div class="dkPaper"><h3>${L('The file','El expediente')}<span class="auth">${esc(COMPANY6.agency.replace(/ S\.A\.S\..*/,''))}</span></h3>
 <div class="memo"><p style="margin:0 0 6px;font-size:12.5px;color:#6b5e48">${L('What the exporter sent us for this shipment. Not everything here supports the SAE.','Lo que el exportador nos mandó para este envío. No todo lo que hay aquí soporta la SAE.')}</p>
 <table class="pkT"><tr><th>${L('Document','Documento')}</th><th>${L('Number','Número')}</th><th>${L('Note','Nota')}</th></tr>
  ${ex('inv',L('Commercial invoice','Factura comercial'),c.doc.invNo,L('issued in stage 4','expedida en la etapa 4'))}
  ${ex('mandate',L('Power of attorney (mandato) to the agency','Mandato a la agencia de aduanas'),'MAN-0412',L('in force','vigente'))}
  ${c.permits.fito?ex('fito',L('ICA phytosanitary certificate for export','Certificado fitosanitario de exportación del ICA'),c.permits.fito,L(`for invoice ${c.doc.invNo}`,`para la factura ${c.doc.invNo}`)):''}
  ${c.permits.fnc?ex('fnc',L('Coffee Federation: export notice, contribution, re-weighing and quality sample','Federación Nacional de Cafeteros: anuncio de exportación, contribución, repeso y muestra de calidad'),c.permits.fnc,L('procedures done','trámites hechos')):''}
  ${c.extraDocs.includes('origin')?ex('origin',L('Certificate of origin','Certificado de origen'),c.originNo,L("for the buyer's import",'para la importación del comprador')):''}
  ${c.extraDocs.includes('cvl')?ex('cvl',L('INVIMA free-sale certificate','Certificado de venta libre del INVIMA'),c.cvlNo,L('requested by the buyer','pedido por el comprador')):''}</table>
 <p style="font-size:12px;color:#6b5e48;margin:6px 0 0">${L('Numbers and the agency are fictional.','Los números y la agencia son ficticios.')}</p></div></div>`}
function viewRules(S){const c=S.c;
 return `<div class="dkPaper"><h3>${L('Agency instructions','Instructivo de la agencia')}<span class="auth">${L('game estimates','estimados del juego')}</span></h3>
 <div class="memo"><table class="pkT">
  <tr><td>${L('Customs office','Aduana de salida')}</td><td>${L('where the goods are: the airport or port of the booking (art. 348, Decree 1165 of 2019)','donde está la mercancía: el aeropuerto o puerto de la reserva (art. 348, Decreto 1165 de 2019)')}</td></tr>
  <tr><td>${L('An inspection takes','Una inspección toma')}</td><td><b>${INSP6[c.mode]} h</b> ${c.mode==='air'?L('at the airport','en el aeropuerto'):L('at the port','en el puerto')}</td></tr>
  <tr><td>${L('Physical inspection','Inspección física')}</td><td>${L('only once the cargo is in the terminal (received before the cut-off)','solo cuando la carga está en la terminal (recibida antes del cierre)')}</td></tr>
  <tr><td>${L('Carrier release time','Hora límite del transportador')}</td><td>${L('the inspection must end before it; otherwise the cargo goes on the next departure','la inspección debe terminar antes; si no, la carga sale en la siguiente salida')}</td></tr>
  <tr><td>${L('Scale variation','Variación de báscula')}</td><td>${L(`up to ${SCALE_TOL6}% against the packing list is normal`,`hasta ${SCALE_TOL6} % frente a la lista de empaque es normal`)}</td></tr>
  <tr><td>FOB</td><td>${L('invoice total minus freight and insurance (CPT, CIP); each one in its own box','total de la factura menos flete y seguro (CPT, CIP); cada uno en su casilla')}</td></tr></table>
  <p style="font-size:12px;color:#6b5e48;margin:6px 0 0">${L('All times in Bogotá time.','Todas las horas en hora de Bogotá.')} ${esc(T(SRC6.game))}</p></div></div>`}

/* ---------- the computer ---------- */
const ticketOf=c=>c.seeds&&c.seeds.gross&&c.seeds.gross.k==='ticket'?c.seeds.gross.v:null;
function mails(S){const lg=elOf(S),es=lg==='es',c=S.c,a=S.ans,out=[{id:'hand',from:es?'Logística · Ruta Andina Export':'Logistics · Ruta Andina Export',sub:(es?'Despacho del pedido ':'Clearance of order ')+c.po,time:'07:40',body:handoverMail6(c,lg)}];
 if(a.saeSent)out.unshift({id:'sel',from:es?'Sistema aduanero (simulado)':'Customs system (simulated)',sub:(es?'Selectividad · ':'Selectivity · ')+c.saeNo,time:'09:10',body:selMail6(c,lg)});
 if(a.slotSent&&ticketOf(c)!=null)out.unshift({id:'ticket',from:c.product==='coffee'?(es?'Federación (repeso) vía planta':'Federation (re-weighing) via plant'):(es?'Planta · Ruta Andina Export':'Plant · Ruta Andina Export'),sub:es?'Peso verificado':'Verified weight',time:'09:55',body:ticketMail6(c,lg,ticketOf(c))});
 out.push({id:'news',from:es?'Boletín de la agencia':'Agency newsletter',sub:es?'Horario de fin de año':'Year-end hours',time:'07:00',body:es?'Horario de atención de fin de año.\n\n(Boletín: nada que hacer en este caso.)':'Year-end office hours.\n\n(Newsletter: nothing to do in this case.)'});return out}
function appMail(S){const u=S.ui,M=mails(S);
 if(u.mail){const m=M.find(x=>x.id===u.mail)||M[0];return `<div class="dkRead"><div class="hd">${L('From','De')}: ${esc(m.from)}<br>${L('Subject','Asunto')}: ${esc(m.sub)}</div><pre style="white-space:pre-wrap;font:14px/1.5 Inter;margin:0">${esc(m.body)}</pre> ${m.id!=='news'&&m.id!=='sel'&&elOf(S)==='en'?sayBtn(m.body):''}
  <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button>${m.id==='hand'?`<button class="btn2" data-app-go="docs">${L('Open File','Abrir Expediente')} ›</button>`:m.id==='sel'?`<button class="btn2" data-app-go="${hasInsp6(S.c)?'insp':'notice'}">${hasInsp6(S.c)?L('Open Inspection','Abrir Inspección'):L('Open Buyer notice','Abrir Aviso al comprador')} ›</button>`:''}</div></div>`}
 return `<div class="dkInbox">${M.map(m=>`<button class="dkMail ${u.seen[m.id]?'':'unread'}" data-mail="${m.id}"><span class="u"></span><span><b>${esc(m.from)}</b><br>${esc(m.sub)}</span><span class="dt">${m.time}</span></button>`).join('')}</div>`}
function appDocs(S){const a=S.ans,D=a.docs||{},ro=S.demo?'disabled':'';
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Supporting documents of the SAE','Documentos soporte de la SAE')}</b>
  <p class="kNote">${L('Tick only what supports this SAE: what the product needs. The file on your desk shows what the exporter sent.','Marca solo lo que soporta esta SAE: lo que pide el producto. El expediente de tu escritorio muestra lo que mandó el exportador.')}</p>
  ${DOC_ORDER6.map(k=>`<label class="chk"><input type="checkbox" data-doc="${k}" ${D[k]?'checked':''} ${ro}><span>${DXp(DOCS6[k])}</span></label>`).join('')}
  <div style="margin-top:10px"><button class="btn2 ${a.docsSent?'on':''}" id="sendDocs" ${S.demo?'tabindex="-1"':''}>${a.docsSent?L('✓ File closed (changing a tick reopens it)','✓ Expediente cerrado (cambiar una marca lo reabre)'):L('Close the file','Cerrar el expediente')}</button></div></div></div>`}
const box=(S,id,n,lab,ph,attr='')=>{const q=S.ans.sae||{},ro=S.demo||S.ans.saeSent?'readonly':'';return `<div class="box"><label for="sa_${id}"><b>${n}</b> ${lab}</label><input class="kIn" id="sa_${id}" data-sa="${id}" value="${esc(q[id]??'')}" placeholder="${esc(ph)}" ${ro} ${attr}></div>`};
function appSae(S){const c=S.c,a=S.ans,q=a.sae||{},ro=S.demo?'disabled':'',done=a.saeSent;
 if(!a.docsSent)return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('Close the file of supporting documents first: the SAE lists its permits.','Cierra primero el expediente de soportes: la SAE lista sus permisos.')}</p></div>`;
 const pk=permitKeys6(a),PN={fito:P2('ICA phytosanitary no.','N.º fitosanitario ICA'),fnc:P2('Coffee Federation no.','N.º Federación de Cafeteros'),invima:P2('INVIMA approval no.','N.º visto bueno INVIMA')};
 const office=`<div class="box wide"><label for="sa_office"><b>3</b> ${DX('Customs office of departure','Aduana de salida')}</label><select class="kSel" id="sa_office" data-sa="office" ${ro} ${done?'disabled':''}><option value="">—</option>${OFFICE_ORDER6.map(k=>`<option value="${k}" ${q.office===k?'selected':''}>${esc(T(OFFICES6[k]))}</option>`).join('')}</select></div>`;
 return `<div class="dkForm" style="padding:10px"><div class="saeF"><h5><span>${L('Shipping authorization request (SAE)','Solicitud de autorización de embarque (SAE)')}</span><span class="saeNo">${done?esc(c.saeNo):L('not filed','sin presentar')}</span></h5>
  <div class="saeG"><div class="box wide"><label><b>1</b> ${DX('Declarant','Declarante')}</label><span style="font:600 13px 'IBM Plex Mono',monospace">${esc(COMPANY6.agency)}</span></div>
  <div class="box wide"><label><b>2</b> ${DX('Exporter','Exportador')}</label><span style="font:600 13px 'IBM Plex Mono',monospace">${esc(COMPANY6.name)} · NIT ${esc(COMPANY6.nit)}</span></div>
  ${office}${box(S,'hs',4,DX('Subheading','Subpartida'),'0000.00')}${box(S,'country',5,DX('Country of destination','País de destino'),L('country','país'))}
  ${box(S,'qty',6,DX('Quantity (commercial units)','Cantidad (unidades comerciales)'),'0','inputmode="numeric"')}${box(S,'pkgs',7,DX('Packages (pallets)','Bultos (estibas)'),'0','inputmode="numeric"')}
  ${box(S,'net',8,DX('Net weight (kg)','Peso neto (kg)'),'0.0','inputmode="decimal"')}${box(S,'gross',9,DX('Gross weight (kg)','Peso bruto (kg)'),'0.0','inputmode="decimal"')}
  ${box(S,'fob',10,DX('FOB value (USD)','Valor FOB (USD)'),'0.00','inputmode="decimal"')}${box(S,'freight',11,DX('Freight (USD)','Fletes (USD)'),L('empty if none','vacío si no hay'),'inputmode="decimal"')}
  ${box(S,'ins',12,DX('Insurance (USD)','Seguro (USD)'),L('empty if none','vacío si no hay'),'inputmode="decimal"')}
  ${pk.map((k,i)=>box(S,k,13+i,DXp(PN[k]),L('number in the file','número del expediente'))).join('')}</div>
  <p class="kNote">${L('Simulated form inspired by the real SAE; not an official form.','Formulario simulado inspirado en la SAE real; no es un formulario oficial.')}</p>
  <div style="margin-top:8px"><button class="btn2 ${done?'on':''}" id="sendSae" ${S.demo?'tabindex="-1"':''} ${done||saeComplete6(c,a)?'':'disabled'} title="${saeComplete6(c,a)?'':L('Fill every box first','Llena primero todas las casillas')}">${done?L('✓ Filed: the selectivity is in the mail','✓ Presentada: la selectividad está en el correo'):L('File the SAE','Presentar la SAE')}</button>
  ${done&&!a.slotSent?`<button class="btn2" id="editSae" ${S.demo?'tabindex="-1"':''}>${L('Withdraw and correct','Retirar y corregir')}</button><small class="kNote"> ${L('Withdrawing cancels the selectivity and the inspection.','Retirarla anula la selectividad y la inspección.')}</small>`:''}</div></div></div>`}
const SELC={auto:['#2f7d47',P2('AUTOMATIC','AUTOMÁTICO')],doc:['#d9a441',P2('DOCUMENTARY','DOCUMENTAL')],phys:['#b8372d',P2('PHYSICAL · SIMULTANEOUS','FÍSICA · SIMULTÁNEA')]};
function rowFound(S,k,R){const c=S.c,cmp=L('Compare with the invoice and the packing list on your desk.','Compáralo con la factura y la lista de empaque de tu escritorio.');if(c.sel!=='phys'||k==='hs'||k==='fob')return R.seed==='extra'?'':cmp;
 if(R.seed==='extra')return L(`${R.doc} pallets <b>+ 1 unmarked box</b> in no document`,`${R.doc} estibas <b>+ 1 caja sin rótulo</b> que no está en ningún documento`);
 if(k==='gross')return L(`Scale: <b>${kg(R.found)}</b>`,`Báscula: <b>${kg(R.found)}</b>`);
 return (k==='hs'?L('Goods match ','La mercancía corresponde a '):'')+(k==='hs'?esc(R.doc):k==='fob'?usd(R.doc)+' '+L('(invoice)','(factura)'):String(R.doc))}
const declOf=(k,v)=>k==='hs'?esc(v||'—'):k==='fob'?usd(v):k==='gross'?kg(v):Number.isFinite(v)?String(v):'—';
function appInsp(S){const c=S.c,a=S.ans,ro=S.demo?'disabled':'';
 if(!a.saeSent)return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('File the SAE first: the system decides the inspection.','Presenta primero la SAE: el sistema decide la inspección.')}</p></div>`;
 const [col,lab]=SELC[c.sel],head=`<p><span class="selBadge" style="background:${col}">${esc(T(lab))}</span> · ${esc(c.saeNo)}</p>`;
 if(!hasInsp6(c))return `<div class="dkForm" style="padding:10px"><div class="ngBox">${head}<p>${L('No inspection: the shipment is authorised. Tell the buyer in <b>Buyer notice</b>.','Sin inspección: el embarque queda autorizado. Avísale al comprador en <b>Aviso al comprador</b>.')}</p></div></div>`;
 const info=`<p class="kNote"><b>${L(`SAE filed: ${W(c,c.now)}.`,`SAE presentada: ${W(c,c.now)}.`)}</b> ${L(`Truck at the terminal: ${W(c,c.arrive)} · reception cut-off: ${W(c,c.cut)} · carrier release time: ${W(c,c.rel)} · an inspection takes ${INSP6[c.mode]} h.`,`Camión en la terminal: ${W(c,c.arrive)} · cierre de recepción: ${W(c,c.cut)} · hora límite del transportador: ${W(c,c.rel)} · una inspección toma ${INSP6[c.mode]} h.`)}</p>`;
 const place=c.sel==='phys'?L('inspection bay at the terminal','muelle de inspección de la terminal'):L('documentary review (online)','revisión documental (en línea)');
 const slots=c.slots.map(s=>`<label class="slot ${a.slot===s.id?'on':''}"><input type="radio" name="slot" value="${s.id}" ${a.slot===s.id?'checked':''} ${ro} ${a.slotSent?'disabled':''}> <span>${s.roll?`<b>${L('No slot works: ask for the next departure','Ninguna cita sirve: pedir la siguiente salida')}</b>`:`<b>${esc(W(c,s.t))}</b> · ${esc(place)}`}</span></label>`).join('');
 let rec='';if(a.slotSent){const R=rowsOf6(c,a),sel=k=>`<select class="kSel" data-act="${k}" ${ro} ${a.recSent?'disabled':''} aria-label="${k}"><option value="">—</option>${ACT_ORDER6.map(v=>`<option value="${v}" ${a.act[k]===v?'selected':''}>${esc(T(ACTIONS6[v]))}</option>`).join('')}</select>`,
   val=k=>a.act[k]==='fix'?`<input class="kIn" data-val="${k}" value="${esc((a.val||{})[k]||'')}" placeholder="${esc(L('supported value','dato soportado'))}" ${S.demo||a.recSent?'readonly':''} aria-label="${k}">`:'',labOf=k=>T(INSP_ROWS6.find(x=>x[0]===k)[1]);
  const colH=c.sel==='phys'?L('Inspection finding','Hallazgo de la inspección'):L('Documentary review','Revisión documental');
  rec=`<div class="ngBox"><b>${L('Inspection record','Acta de inspección')} · ${esc(c.saeNo)}</b> <span class="stamp">${c.sel==='phys'?L('DIAN · ANTI-NARCOTICS POLICE · ICA · INVIMA','DIAN · POLICÍA ANTINARCÓTICOS · ICA · INVIMA'):'DIAN'}</span>
   <p class="kNote">${L('For each row: in order (no change), correct the SAE with the figure a document supports, or accept the hold and report it. When you correct, write the supported value.','En cada fila: conforme (sin cambio), corregir la SAE con el dato que soporta un documento, o aceptar la retención e informar. Si corriges, escribe el dato soportado.')}</p>
   <div class="actaCards">${ROWS6.map(k=>`<div class="aCard"><b>${esc(labOf(k))}</b><div class="aL">${L('Declared in the SAE','Declarado en la SAE')}</div><div class="v">${declOf(k,R[k].decl)}</div><div class="aL">${esc(colH)}</div><div>${rowFound(S,k,R[k])}</div>${sel(k)}${val(k)}</div>`).join('')}</div>
   <div style="margin-top:8px"><button class="btn2 ${a.recSent?'on':''}" id="sendRec" ${S.demo?'tabindex="-1"':''} ${ROWS6.every(k=>a.act[k])?'':'disabled'}>${a.recSent?L('✓ Record signed','✓ Acta firmada'):L('Sign the record','Firmar el acta')}</button></div></div>`}
 return `<div class="dkForm" style="padding:10px"><div class="ngBox">${head}${info}${slots}
  <div style="margin-top:6px"><button class="btn2 ${a.slotSent?'on':''}" id="sendSlot" ${S.demo?'tabindex="-1"':''} ${a.slot?'':'disabled'}>${a.slotSent?L('✓ Slot booked','✓ Cita pedida'):L('Book this slot','Pedir esta cita')}</button></div></div>${rec}</div>`}
function appNotice(S){const c=S.c,a=S.ans,n=a.notice||{},ro=S.demo?'disabled':'',es=elOf(S)==='es',ready=a.saeSent&&(!hasInsp6(c)||a.recSent);
 if(!ready)return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('The status is known once the SAE is filed and, if there is an inspection, the record is signed.','El estado se conoce cuando la SAE está presentada y, si hay inspección, el acta está firmada.')}</p></div>`;
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Notice to the buyer','Aviso al comprador')} · ${esc(B(c).co)}</b>
  <div class="fixRow"><span>${DX('Customs status','Estado del despacho')}</span><select class="kSel" id="nt_status" data-nt="status" ${ro}><option value="">—</option>${STATUS_ORDER6.map(k=>`<option value="${k}" ${n.status===k?'selected':''}>${esc(T(STATUS6[k]))}</option>`).join('')}</select></div>
  <div class="fixRow"><span>${DX('SAE number','Número de la SAE')}</span><input class="kIn" id="nt_saeNo" data-nt="saeNo" value="${esc(n.saeNo||'')}" placeholder="SAE-…" ${S.demo?'readonly':''}></div>
  <div class="mailPrev" id="ntPrev" lang="${es?'es':'en'}">${esc(noticeText6(c,a,es?'es':'en'))}</div> ${!es?sayBtn(noticeText6(c,a,'en')):''}
  <div style="margin-top:8px"><button class="btn2 ${a.noticeSent?'on':''}" id="sendNotice" ${S.demo?'tabindex="-1"':''} ${n.status&&filled(n.saeNo)?'':'disabled'}>${a.noticeSent?L('✓ Sent (you can still edit)','✓ Enviado (aún puedes editar)'):L('Send to the buyer','Enviar al comprador')}</button></div></div></div>`}

/* ---------- events ---------- */
function resetFromSae(a){a.saeSent=false;a.slot='';a.slotSent=false;a.act={};a.val={};a.recSent=false;a.noticeSent=false}
function wire(S,refresh){const a=S.ans,u=S.ui;
 document.querySelectorAll('[data-app-go]').forEach(b=>b.onclick=()=>{u.app=b.dataset.appGo;u.seen['app:'+u.app]=true;A.tick();render()});
 document.querySelectorAll('[data-doc]').forEach(el=>el.onchange=()=>{a.docs={...(a.docs||{}),[el.dataset.doc]:el.checked};a.docsSent=false;if(a.saeSent)resetFromSae(a);A.tick();render()});
 const sd=document.getElementById('sendDocs');if(sd)sd.onclick=()=>{a.docsSent=true;spend(S,3);A.tick();render()};
 document.querySelectorAll('[data-sa]').forEach(el=>{const h=()=>{a.sae={...(a.sae||{}),[el.dataset.sa]:el.value};const b=document.getElementById('sendSae');if(b)b.disabled=!saeComplete6(S.c,a);refresh()};if(el.tagName==='SELECT')el.onchange=()=>{h();A.tick();render()};else el.oninput=h});
 const ss=document.getElementById('sendSae');if(ss)ss.onclick=()=>{if(a.saeSent)return;a.saeSent=true;a.slot='';a.slotSent=false;a.act={};a.val={};a.recSent=false;a.noticeSent=false;u.seen.sel=false;spend(S,4);A.tick();render()};
 const es=document.getElementById('editSae');if(es)es.onclick=()=>{resetFromSae(a);spend(S,1);A.tick();render()};
 document.querySelectorAll('input[name=slot]').forEach(r=>r.onchange=()=>{a.slot=r.value;A.tick();render()});
 const sl=document.getElementById('sendSlot');if(sl)sl.onclick=()=>{if(!a.slot||a.slotSent)return;a.slotSent=true;a.act={};a.val={};a.recSent=false;a.noticeSent=false;spend(S,2);A.tick();render()};
 const actH=k=>v=>{a.act={...(a.act||{}),[k]:v};if(v!=='fix'){const x={...(a.val||{})};delete x[k];a.val=x}a.noticeSent=false;A.tick();render()};
 document.querySelectorAll('[data-act]').forEach(el=>el.onchange=()=>actH(el.dataset.act)(el.value));
  const valH=(k,v)=>{a.val={...(a.val||{}),[k]:v};refresh()};
 document.querySelectorAll('[data-val]').forEach(el=>el.oninput=()=>valH(el.dataset.val,el.value));
  const sr=document.getElementById('sendRec');if(sr)sr.onclick=()=>{if(!ROWS6.every(k=>a.act[k]))return;a.recSent=true;a.noticeSent=false;spend(S,2);A.tick();render()};
 document.querySelectorAll('[data-nt]').forEach(el=>{const h=()=>{a.notice={...(a.notice||{}),[el.dataset.nt]:el.value};a.noticeSent=false;const p=document.getElementById('ntPrev');if(p)p.textContent=noticeText6(S.c,a,elOf(S));const b=document.getElementById('sendNotice');if(b){b.classList.remove('on');b.disabled=!(a.notice.status&&filled(a.notice.saeNo));b.textContent=L('Send to the buyer','Enviar al comprador')}refresh()};if(el.tagName==='SELECT')el.onchange=()=>{h();A.tick();render()};else el.oninput=h});
 const sn=document.getElementById('sendNotice');if(sn)sn.onclick=()=>{a.noticeSent=true;spend(S,2);A.tick();render()};
 if(u.app==='insp'&&a.saeSent)u.seen.sel=true}

/* ---------- the solution, step by step ---------- */
const PHASES=[['read',P2('Handover','Relevo')],['docs',P2('File','Expediente')],['sae',P2('SAE','SAE')],['slot',P2('Inspection','Inspección')],['rec',P2('Record','Acta')],['notice',P2('Notice','Aviso')]];
const K=(en,es)=>[en,es];
function demoSteps(c){const pa=perfect6(c),s=[],X=expected6(c,pa),d=c.doc;
 s.push({ph:'read',ti:P2('The handover','El relevo'),ui:{app:'mail',mail:'hand',doc:null},seen:'hand',tg:'.dkRead',src:'dian',keys:[K(`${T(OFFICES6[c.port])}`,`${T(OFFICES6[c.port])}`),K(`Release by ${whenOf(c.base,c.rel,'en')}`,`Liberada a más tardar ${whenOf(c.base,c.rel,'es')}`)],t:P2('Logistics hands over the shipment: the product, the port and the times.','Logística entrega el envío: el producto, el puerto y las horas.')});
 s.push({ph:'docs',ti:P2('The supporting documents','Los documentos soporte'),ui:{app:'docs'},fill:a=>{a.docs={...pa.docs};a.docsSent=true},tg:'.ngBox',src:'permits',keys:c.need.map(k=>K(DOCS6[k][0],DOCS6[k][1])),t:P2('The invoice, the power of attorney and the permits of the product; nothing else.','La factura, el mandato y los permisos del producto; nada más.')});
 s.push({ph:'sae',ti:P2('The SAE','La SAE'),ui:{app:'sae'},fill:a=>{a.sae={...pa.sae};a.saeSent=true},tg:'.saeF',src:'dex',keys:[K(`FOB ${d.total} − ${d.freight} − ${d.ins} = ${c.fob}`,`FOB ${d.total} − ${d.freight} − ${d.ins} = ${c.fob}`),K(`${d.pallets} pallets · ${d.gross} kg`,`${d.pallets} estibas · ${d.gross} kg`)],t:P2('Every box from the invoice and the packing list; the office is where the cargo is.','Cada casilla de la factura y la lista de empaque; la aduana es donde está la carga.')});
 if(hasInsp6(c)){const ok=c.slots.find(x=>x.id===pa.slot);
  s.push({ph:'slot',ti:P2('The inspection slot','La cita de inspección'),ui:{app:'insp'},seen:'sel',fill:a=>{a.slot=pa.slot;a.slotSent=true},tg:'.slot',src:'siis',keys:[ok&&!ok.roll?K(whenOf(c.base,ok.t,'en'),whenOf(c.base,ok.t,'es')):K('Next departure','Siguiente salida')],t:P2('After the cargo arrives and ending before the release time.','Después de que llega la carga y terminando antes de la hora límite.')});
  s.push({ph:'rec',ti:P2('The record','El acta'),ui:{app:'insp'},fill:a=>{a.act={...pa.act};a.val={...pa.val};a.recSent=true},tg:'.actaCards',src:'siis',keys:ROWS6.map(k=>K(`${INSP_ROWS6.find(x=>x[0]===k)[1][0]}: ${ACTIONS6[X.rows[k].act][0]}${X.rows[k].val!=null?' → '+X.rows[k].val:''}`,`${INSP_ROWS6.find(x=>x[0]===k)[1][1]}: ${ACTIONS6[X.rows[k].act][1]}${X.rows[k].val!=null?' → '+X.rows[k].val:''}`)),t:P2('Normal variation in order; supported difference corrected; unexplained goods held.','Variación normal conforme; diferencia soportada corregida; mercancía sin explicación retenida.')})}
 s.push({ph:'notice',ti:P2('The notice','El aviso'),ui:{app:'notice'},fill:a=>{a.notice={...pa.notice};a.noticeSent=true},tg:'.mailPrev',src:'game',keys:[K(STATUS6[pa.notice.status][0],STATUS6[pa.notice.status][1])],t:P2('Tell the buyer what really happened, with the SAE number.','Dile al comprador lo que pasó de verdad, con el número de la SAE.')});
 return s}

/* ---------- the desk ---------- */
let stage=null;
const desk=makeDesk({n:6,scene:'customs',role:P2('Customs Agency Assistant','Auxiliar de agencia de aduanas'),title:CHAIN_STAGES[6].t,company:()=>COMPANY6.agency.replace(/ S\.A\.S\..*/,''),startMin:7*60+30,
 dateLine:c=>fd(c.base),counter:S=>[P2('Order','Pedido'),S.c?S.c.po:'—'],
 objs:[['inv',P2('Invoice','Factura'),ICO6.inv],['file',P2('File','Expediente'),ICO6.file],['rules',P2('Instructions','Instructivo'),ICO6.rules]],
 apps:[['mail',P2('Mail','Correo'),'#1f6fd1',S=>mails(S).filter(m=>!S.ui.seen[m.id]&&m.id!=='news').length],['docs',P2('File','Expediente'),'#d9a441'],['sae',P2('SAE','SAE'),'#2f5d3a'],['insp',P2('Inspection','Inspección'),'#b8372d'],['notice',P2('Buyer notice','Aviso al comprador'),'#6b3d8a']],
 views:{inv:viewInv,file:viewFile,rules:viewRules},appViews:{mail:appMail,docs:appDocs,sae:appSae,insp:appInsp,notice:appNotice},css:CSS6,
 emptyDesk:P2('The invoice, the file and the agency instructions. Open the mail on the computer to start.','La factura, el expediente y el instructivo de la agencia. Abre el correo en el computador para empezar.'),
 steps,now:NOW,doneLine:P2('<b>Everything is ready:</b> stamp and close the clearance.','<b>Todo listo:</b> sella y cierra el despacho.'),tips:TIPS6,calls:CALL6,wire,seal:()=>stage.seal(),chainData:()=>stage.chainData(),
 sealLabel:P2('STAMP · CLOSE CLEARANCE','SELLAR · CERRAR DESPACHO'),demoSteps,phases:PHASES,emptyAns:emptyAns6,demoSeen:['hand'],
 rules:['docs','extra','office','sae','fob','slot','insp','notice'],RULE:RULE6,WHY:WHY6,SRC:SRC6,RULE_SRC:RULE_SRC6,
 rulesNote:P2('The agency, the customs system, SAE numbers, permit numbers, slots and officials are fictional. The start with the SAE, the permits by product, the simultaneous inspection and the FOB value follow real rules (checked 28 December 2026). Pending validation by experts.','La agencia, el sistema aduanero, los números de SAE y de permisos, las citas y los funcionarios son ficticios. El inicio con la SAE, los permisos por producto, la inspección simultánea y el valor FOB siguen reglas reales (revisadas el 28 de diciembre de 2026). Pendiente de validación por expertos.'),
 help:P2('<p>The cargo is booked. You gather the <b>supporting documents</b>, file the <b>SAE</b>, book the <b>inspection</b> if the system selects one, sign the <b>record</b> and tell the <b>buyer</b>.</p><p>Everything is on the desk and the computer.</p>','<p>La carga está reservada. Reúnes los <b>documentos soporte</b>, presentas la <b>SAE</b>, pides la <b>inspección</b> si el sistema la selecciona, firmas el <b>acta</b> y le avisas al <b>comprador</b>.</p><p>Todo está en el escritorio y el computador.</p>')});

/* ---------- induction ---------- */
const appOr=(S,app,sel)=>S.ui.app!==app?`.dkApp[data-app="${app}"]`:sel;
const objOr=(S,obj,sel)=>S.ui.doc!==obj?`.dkObj[data-obj="${obj}"]`:sel;
const gi=(S,ids)=>{const g=grade6(S.c,S.ans).items;return ids.every(id=>(g.find(i=>i.id===id)||{}).ok)};
export const TOUR6=[
 {pane:'desk',tg:()=>'.dkScene',ti:P2('Welcome to the customs agency','Bienvenido a la agencia de aduanas'),what:P2('You are the new customs agency assistant. The cargo has space on a flight; now DIAN must authorise it.','Eres el nuevo auxiliar de la agencia de aduanas. La carga tiene espacio en un vuelo; ahora la DIAN debe autorizarla.'),todo:P2('Press Next.','Presiona Siguiente.')},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.mail==='hand'?'.dkRead':'.dkMail[data-mail="hand"]'),ti:P2('The handover','El relevo'),what:S=>P2(`Roses from El Dorado. The airline needs the cargo released by ${whenOf(S.c.base,S.c.rel,'en')}.`,`Rosas desde El Dorado. La aerolínea necesita la carga liberada a más tardar ${whenOf(S.c.base,S.c.rel,'es')}.`),todo:P2('Open the handover mail from logistics.','Abre el correo de relevo de logística.'),done:S=>!!S.ui.seen.hand},
 {pane:'desk',tg:S=>objOr(S,'file','.memo'),ti:P2('The file','El expediente'),what:P2('The exporter sent the invoice, the power of attorney, the ICA phytosanitary certificate and a certificate of origin.','El exportador mandó la factura, el mandato, el fitosanitario del ICA y un certificado de origen.'),todo:P2('Open the file.','Abre el expediente.'),done:S=>S.ui.doc==='file'},
 {pane:'pc',tg:S=>appOr(S,'docs','.ngBox'),ck:['docs'],ti:P2('The supports of the SAE','Los soportes de la SAE'),what:P2('Roses are a plant product: invoice, power of attorney and the ICA phytosanitary certificate. The certificate of origin is for the buyer, not for the SAE.','Las rosas son un producto vegetal: factura, mandato y fitosanitario del ICA. El certificado de origen es para el comprador, no para la SAE.'),todo:P2('Tick those three and close the file.','Marca esos tres y cierra el expediente.'),done:S=>gi(S,['clean'])},
 {pane:'desk',tg:S=>objOr(S,'inv','.memo'),ti:P2('Invoice and packing list','Factura y lista de empaque'),what:S=>P2(`CIP: total ${S.c.doc.total}, freight ${S.c.doc.freight}, insurance ${S.c.doc.ins}.`,`CIP: total ${S.c.doc.total}, flete ${S.c.doc.freight}, seguro ${S.c.doc.ins}.`),todo:P2('Open the invoice.','Abre la factura.'),done:S=>S.ui.doc==='inv'},
 {pane:'pc',tg:S=>appOr(S,'sae','.saeF'),ck:['office','fob'],ti:P2('The SAE','La SAE'),what:S=>P2(`Office: El Dorado. FOB = ${S.c.doc.total} − ${S.c.doc.freight} − ${S.c.doc.ins} = ${S.c.fob}. Freight and insurance in their boxes, and the phytosanitary number.`,`Aduana: El Dorado. FOB = ${S.c.doc.total} − ${S.c.doc.freight} − ${S.c.doc.ins} = ${S.c.fob}. Flete y seguro en sus casillas, y el número del fitosanitario.`),todo:P2('Fill every box and file it.','Llena cada casilla y preséntala.'),done:S=>gi(S,['office','hs','qty','pkgs','net','gross','country','fob','freight','permits'])},
 {pane:'pc',tg:S=>appOr(S,'insp','.slot'),ck:['slot'],ti:P2('Physical inspection','Inspección física'),what:S=>{const ok=S.c.slots.find(x=>slotOk6(S.c,x));return P2(`The system chose a physical inspection. The truck arrives ${whenOf(S.c.base,S.c.arrive,'en')}: the first slot after that which ends before the release time is ${ok?whenOf(S.c.base,ok.t,'en'):'none'}.`,`El sistema escogió inspección física. El camión llega ${whenOf(S.c.base,S.c.arrive,'es')}: la primera cita después de eso que termina antes de la hora límite es ${ok?whenOf(S.c.base,ok.t,'es'):'ninguna'}.`)},todo:P2('Book that slot.','Pide esa cita.'),done:S=>gi(S,['slot'])},
 {pane:'pc',tg:S=>appOr(S,'insp','.actaCards'),ck:['insp'],ti:P2('The record','El acta'),what:P2('The scale differs by less than 1%: normal. The rest matches. Every row is in order.','La báscula difiere en menos de 1 %: normal. El resto coincide. Todas las filas están conformes.'),todo:P2('Mark each row and sign.','Marca cada fila y firma.'),done:S=>gi(S,ROWS6.map(k=>'act:'+k))},
 {pane:'pc',tg:S=>appOr(S,'notice','.mailPrev'),ck:['insp'],ti:P2('Tell the buyer','Avisarle al comprador'),what:S=>P2(`Cleared for export, with the number ${S.c.saeNo}.`,`Autorizado para embarque, con el número ${S.c.saeNo}.`),todo:P2('Choose the status, write the SAE number and send.','Escoge el estado, escribe el número de la SAE y envía.'),done:S=>gi(S,['status','saeNo'])},
 {pane:'desk',tg:()=>'#tSeal',seal:true,ti:P2('Close it','Cerrarlo'),what:P2('Stamp and close the clearance. You will see your score and why, with its source.','Sella y cierra el despacho. Verás tu puntaje y por qué, con su fuente.'),todo:P2('Stamp.','Sella.')}];
function startTour6(S){startTour(S,{steps:TOUR6,concepts:CONCEPTS6,seal:()=>stage.seal(),sealReady:S=>desk.ready(S),sealLabel:P2('STAMP · CLOSE CLEARANCE','SELLAR · CERRAR DESPACHO')})}

const GUIDE6={search:P2('Search: SAE, phytosanitary, inspection...','Buscar: SAE, fitosanitario, inspección...'),concepts:CONCEPTS6,
 play:[{t:P2('Your job','Tu trabajo'),b:P2('You gather the supporting documents, file the SAE, book and attend the inspection if the system selects one, and tell the buyer the status.','Reúnes los documentos soporte, presentas la SAE, pides y atiendes la inspección si el sistema la selecciona, y le avisas al comprador el estado.')},
  {t:P2('Your desk','Tu escritorio'),b:P2('The invoice with the packing list, the file the exporter sent and the agency instructions.','La factura con la lista de empaque, el expediente que mandó el exportador y el instructivo de la agencia.')},
  {t:P2('Your computer','Tu computador'),b:P2('Mail, File, SAE, Inspection and Buyer notice.','Correo, Expediente, SAE, Inspección y Aviso al comprador.')}],
 steps:P2(['Read the handover: product, port, cut-off and release time.','Tick the supporting documents of the SAE and close the file.','Fill the SAE from the invoice and the packing list; file it.','Read the selectivity: automatic, documentary or physical.','If there is an inspection: book a slot that works, or the next departure.','Go through the record: in order, correct with a document, or hold.','Tell the buyer the real status with the SAE number; stamp.'],['Lee el relevo: producto, puerto, cierre y hora límite.','Marca los documentos soporte de la SAE y cierra el expediente.','Llena la SAE con la factura y la lista de empaque; preséntala.','Lee la selectividad: automático, documental o física.','Si hay inspección: pide una cita que sirva, o la siguiente salida.','Revisa el acta: conforme, corregir con un documento o retener.','Avísale al comprador el estado real con el número de la SAE; sella.']),
 score:{docs:P2('20: each needed document, and no document that does not apply.','20: cada documento necesario, y ningún documento que no aplique.'),sae:P2('30: office, subheading, quantities, weights, country, FOB, freight and insurance, permit numbers.','30: aduana, subpartida, cantidades, pesos, país, FOB, flete y seguro, números de permisos.'),insp:P2('30: a slot that works 10; each row of the record 5. With an automatic shipment there is no inspection and the score is out of 70, scaled to 100.','30: una cita que sirva 10; cada fila del acta 5. En embarque automático no hay inspección y el puntaje es sobre 70, llevado a 100.'),notice:P2('20: the real status 12 and the SAE number 8.','20: el estado real 12 y el número de la SAE 8.')},
 extra:{t:P2('Permits by product (in this game)','Permisos por producto (en este juego)'),html:()=>`<table class="pkT"><tr><th>${L('Product','Producto')}</th><th>${L('With the SAE','Con la SAE')}</th></tr><tr><td>${L('Flowers, fresh fruit, avocado','Flores, fruta fresca, aguacate')}</td><td>${L('ICA phytosanitary','Fitosanitario del ICA')}</td></tr><tr><td>${L('Green coffee','Café verde')}</td><td>${L('ICA phytosanitary + Coffee Federation','Fitosanitario del ICA + Federación de Cafeteros')}</td></tr><tr><td>${L('Soaps and creams, candies, swimwear','Jabones y cremas, dulces, vestidos de baño')}</td><td>${L('No permit (INVIMA certificates only on request, not SAE supports)','Ningún permiso (certificados del INVIMA solo a solicitud, no son soporte de la SAE)')}</td></tr></table>`}};

const capt=t=>`<div style="font-family:'Jersey 20','Pixelify Sans',sans-serif;font-size:clamp(28px,5.2vw,50px);line-height:1;color:#f2b84b;text-shadow:0 4px 0 #0008;text-align:center">${t}</div>`;
export const CINE6={id:'chain6',scene:{title:P2('Stage 6 · Customs','Etapa 6 · Aduana'),shots:[
 {bg:'customs',music:'menu',cam:{from:[.62,0,-46],to:[.72,10,-46],dur:7},props:[{x:50,y:14,html:()=>capt(L('STAGE 6 · CUSTOMS','ETAPA 6 · ADUANA'))}],
  lines:[{who:'narrator',t:P2('The cargo has space on board. Before it goes, customs must authorise it.','La carga tiene espacio a bordo. Antes de salir, la aduana debe autorizarla.')}]},
 {bg:'customs',music:'menu',cam:{from:[.95,-50,-56],to:[1.1,-40,-60],dur:7},lines:[{who:'narrator',t:P2('One wrong figure in the request and the cargo waits on the inspection bay while the plane leaves.','Un dato equivocado en la solicitud y la carga espera en el muelle de inspección mientras el avión se va.')}]},
 {bg:'customs',music:'menu',cam:{from:[.85,10,-20]},actors:[{id:'juan',char:'juan',x:200,to:{x:40},dur:2.4,pose:'hip',expr:'smile'}],
  lines:[{who:'juan',en:true,expr:'talk',pose:'point',t:P2('Declare what the documents say. If something does not match, the documents decide.','Declara lo que dicen los documentos. Si algo no cuadra, deciden los documentos.')}]}]}};

function itemText(i,S){const c=S.c,X=S.g.exp,a=S.ans,q=a.sae||{},w=v=>L(`You wrote: <b>${esc(String(v??'')||'—')}</b>.`,`Escribiste: <b>${esc(String(v??'')||'—')}</b>.`);
 if(i.id.startsWith('doc:'))return {title:esc(T(DOCS6[i.field])),what:a.docs&&a.docs[i.field]?'':L('Not ticked.','No lo marcaste.'),right:L('It supports this SAE.','Soporta esta SAE.')};
 if(i.id==='clean')return {what:(i.got||[]).length?L(`Also ticked: ${(i.got||[]).map(k=>T(DOCS6[k])).join(', ')}.`,`También marcaste: ${(i.got||[]).map(k=>T(DOCS6[k])).join(', ')}.`):'',right:L(`Exactly: ${c.need.map(k=>T(DOCS6[k])).join(', ')}.`,`Exactamente: ${c.need.map(k=>T(DOCS6[k])).join(', ')}.`)};
 if(i.id==='office')return {what:w(q.office?T(OFFICES6[q.office]):''),right:`<b>${esc(T(OFFICES6[c.port]))}</b>.`};
 if(['hs','qty','pkgs','net','gross','country'].includes(i.id))return {what:w(q[i.id]),right:`<b>${esc(i.id==='country'?T(DESTS2[c.dest].country):String(i.want))}</b>.`};
 if(i.id==='fob')return {what:w(q.fob),right:L(`${usd(c.doc.total)} − freight ${usd(freightIn6(c.term)?c.doc.freight:0)} − insurance ${usd(insIn6(c.term)?c.doc.ins:0)} = <b>${usd(c.fob)}</b>.`,`${usd(c.doc.total)} − flete ${usd(freightIn6(c.term)?c.doc.freight:0)} − seguro ${usd(insIn6(c.term)?c.doc.ins:0)} = <b>${usd(c.fob)}</b>.`)};
 if(i.id==='freight')return {what:w(`${q.freight||'—'} / ${q.ins||'—'}`),right:!freightIn6(c.term)?L(`Empty: under ${c.term} the invoice has no international freight.`,`Vacías: en ${c.term} la factura no lleva flete internacional.`):L(`Freight <b>${usd(c.doc.freight)}</b>${insIn6(c.term)?`, insurance <b>${usd(c.doc.ins)}</b>`:', no insurance'}.`,`Flete <b>${usd(c.doc.freight)}</b>${insIn6(c.term)?`, seguro <b>${usd(c.doc.ins)}</b>`:', sin seguro'}.`)};
 if(i.id==='permits')return {what:w((i.got||[]).join(' · ')),right:(i.want||[]).length?`<b>${esc((i.want||[]).join(' · '))}</b>.`:L('No permit for this product.','Ningún permiso para este producto.')};
 if(i.id==='slot'){const s=slotOf6(c,a),f=s?slotFault6(c,s):null;return {what:s?(s.roll?L('You asked for the next departure.','Pediste la siguiente salida.'):L(`You booked ${W(c,s.t)}${f?`: ${FAULT6[f][0]}`:''}.`,`Pediste ${W(c,s.t)}${f?`: ${FAULT6[f][1]}`:''}.`)):L('No slot booked.','No pediste cita.'),right:X.anyOk?L(`A slot that works: <b>${X.okSlots.map(id=>W(c,c.slots.find(s=>s.id===id).t)).join(' or ')}</b>.`,`Una cita que sirve: <b>${X.okSlots.map(id=>W(c,c.slots.find(s=>s.id===id).t)).join(' o ')}</b>.`):L('<b>No slot works</b>: ask for the next departure.','<b>Ninguna cita sirve</b>: pide la siguiente salida.')}}
 if(i.id.startsWith('act:')||i.id.startsWith('val:')){const k=i.field,R=X.rows[k],lab=T(INSP_ROWS6.find(x=>x[0]===k)[1]);
  const why=R.seed==='extra'?L('goods that no document explains','mercancía que ningún documento explica'):R.seed==='ticket'?L('the re-weighing supports the scale','el repeso soporta la báscula'):R.seed==='var'&&R.act==='ok'?L(`scale within ${SCALE_TOL6}%`,`báscula dentro de ${SCALE_TOL6} %`):R.act==='fix'?L('the SAE differs from the documents','la SAE difiere de los documentos'):L('it matches','coincide');
  return {title:esc(lab),what:i.id.startsWith('act:')?w(a.act[k]?T(ACTIONS6[a.act[k]]):''):w((a.val||{})[k]),right:`<b>${esc(T(ACTIONS6[R.act]))}</b>${R.val!=null?` → <b>${esc(String(R.val))}</b>`:''} (${why}).`}}
 if(i.id==='status')return {what:w(a.notice&&a.notice.status?T(STATUS6[a.notice.status]):''),right:X.status?`<b>${esc(T(STATUS6[X.status]))}</b>.`:'—'};
 if(i.id==='saeNo')return {what:w(a.notice&&a.notice.saeNo),right:`<b>${esc(c.saeNo)}</b>.`};
 return {}}
function juanSays(g){const m=g.miss;
 if(g.score===100)return g.handoff&&g.handoff.held?P2('Perfect handling: the cargo is held, and you reported it straight.','Manejo perfecto: la carga quedó retenida y lo informaste tal cual.'):g.handoff&&g.handoff.rolled?P2('Perfect handling: it goes on the next departure, and the buyer knows.','Manejo perfecto: sale en la siguiente salida y el comprador lo sabe.'):P2('Perfect. Clean file, right declaration, cargo cleared.','Perfecto. Expediente limpio, declaración correcta, carga despachada.');
 if(m.includes('docs')||m.includes('extra'))return P2('The product decides the permits. Nothing missing, nothing extra.','El producto decide los permisos. Nada falta, nada sobra.');
 if(m.includes('fob'))return P2('FOB is the total minus freight and insurance. Each in its box.','El FOB es el total menos flete y seguro. Cada uno en su casilla.');
 if(m.includes('slot'))return P2('Count the hours: the inspection must end before the release time.','Cuenta las horas: la inspección debe terminar antes de la hora límite.');
 if(m.includes('insp'))return P2('Supported: correct it. Normal variation: in order. Unexplained: hold.','Soportado: se corrige. Variación normal: conforme. Sin explicación: retención.');
 return P2('Good work. Read the details below and try another case.','Buen trabajo. Lee los detalles de abajo y prueba otro caso.')}
function reviewQ(rule){const Q={docs:{q:L('Fresh gulupa to the Netherlands. Which permit goes with the SAE?','Gulupa fresca a Países Bajos. ¿Qué permiso va con la SAE?'),o:[L('ICA phytosanitary','Fitosanitario del ICA'),L('INVIMA approval','Visto bueno del INVIMA'),L('None','Ninguno')],a:0},
  extra:{q:L('Soap gift sets with an INVIMA free-sale certificate the buyer asked for. Does it support the SAE?','Sets de jabones con un certificado de venta libre del INVIMA que pidió el comprador. ¿Soporta la SAE?'),o:[L('No','No'),L('Yes, always','Sí, siempre'),L('Only by sea','Solo por mar')],a:0},
  office:{q:L('Coffee booked from Buenaventura. Customs office?','Café reservado desde Buenaventura. ¿Aduana?'),o:['Buenaventura','Bogotá','Cartagena'],a:0},
  sae:{q:L('Packing list: 12 pallets, 3,240.5 kg gross. What goes in the SAE?','Lista de empaque: 12 estibas, 3.240,5 kg brutos. ¿Qué va en la SAE?'),o:[L('12 and 3,240.5','12 y 3.240,5'),L('13 and 3,240.5','13 y 3.240,5'),L('12 and 3,000','12 y 3.000')],a:0},
  fob:{q:L('CPT invoice USD 10,000 with USD 900 freight. FOB?','Factura CPT de USD 10.000 con USD 900 de flete. ¿FOB?'),o:['USD 9,100','USD 10,000','USD 10,900'],a:0},
  slot:{q:L('Truck arrives 14:00, inspection 2 h, release time 17:00. Which slot?','El camión llega a las 14:00, inspección 2 h, hora límite 17:00. ¿Qué cita?'),o:['14:30','13:00','15:30'],a:0},
  insp:{q:L('Scale 0.4% above the packing list. Action?','Báscula 0,4 % por encima de la lista de empaque. ¿Acción?'),o:[L('In order','Conforme'),L('Hold','Retención'),L('Correct to the scale','Corregir a la báscula')],a:0},
  notice:{q:L('The inspection found an unexplained box. What do you tell the buyer?','La inspección encontró una caja sin explicación. ¿Qué le dices al comprador?'),o:[L('Held by customs','Retenido por la aduana'),L('Cleared for export','Autorizado para embarque'),L('Nothing yet','Nada todavía')],a:0}}[rule];return Q?{rule,...Q}:null}
stage=makeStage({n:6,desk,genCase:genCase6,tourCase:tourCase6,demoCase:demoCase6,emptyAns:emptyAns6,grade:grade6,startTour:startTour6,MAX:MAX6,
 PARTS:[['docs',P2('Supporting documents','Documentos soporte')],['sae',P2('SAE','SAE')],['insp',P2('Inspection','Inspección')],['notice',P2('Buyer notice','Aviso al comprador')]],
 RULE:RULE6,WHY:WHY6,SRC:SRC6,RULE_SRC:RULE_SRC6,LATER:LATER6,LESSONS:LESSONS6,GLOSS:GLOSS6,itemText,juanSays,reviewQ,prOf:prOf6,
 slam:P2('CLEARANCE CLOSED','DESPACHO CERRADO'),allRight:P2('Everything is right: supports, SAE, inspection and notice.','Todo está bien: soportes, SAE, inspección y aviso.'),
 inductPitch:P2('In the <b>induction</b> Juan shows you the job on a real shipment: the supports, the SAE, the inspection and the notice to the buyer. You do every step yourself (about 10 minutes).','En la <b>inducción</b> Juan te muestra el puesto sobre un envío real: los soportes, la SAE, la inspección y el aviso al comprador. Tú haces cada paso (unos 10 minutos).'),
 summary:S=>S.c.saeNo,
 handoffHTML:h=>`<p style="margin:6px 0">SAE <b>${esc(h.saeNo)}</b> · ${esc(T(STATUS6[h.status]||STATUS6.inspection))} · FOB ${usd(h.fobDecl)} ${h.fobOk?'':L('(to check)','(por revisar)')}</p>`,
 BADGES:{clean:['Clean file','Expediente limpio','The right supports, nothing extra','Los soportes correctos, nada de más','docs'],declarant:['Sharp declarant','Declarante fino','Every box of the SAE right','Cada casilla de la SAE correcta','sae'],cool:['Cool head','Cabeza fría','The inspection handled well','La inspección bien manejada','insp']},
 badgeTests:{clean:g=>g.parts.docs===MAX6.docs,declarant:g=>g.parts.sae===MAX6.sae,cool:g=>g.avail===100&&g.parts.insp===MAX6.insp},badgeNoun:P2('customs','Aduana'),css:CSS6,guide:GUIDE6,cine:CINE6});

export function narrationTexts6(){const es=[],en=[],keep=store.G.lang;
 for(const lg of ['en','es']){store.G.lang=lg;const out=lg==='es'?es:en,i=lg==='es'?1:0,c=tourCase6(),S={c,ui:{seen:{}},ans:emptyAns6()};
  for(const x of TOUR6){out.push(tourLine(S,x)[i]);const w=typeof x.what==='function'?x.what(S):x.what;out.push(w[i]+(x.done?' '+(lg==='es'?'':'Your turn: ')+x.todo[i]:''))}
  for(const k of Object.keys(CONCEPTS6)){const x=CONCEPTS6[k];out.push(lg==='es'?x[3]:x[0]+'. '+x[2])}
  for(const x of demoSteps(demoCase6()))out.push(x.t[i])}
 store.G.lang=keep;return {es,en}}
export const STAGE6=stage;
