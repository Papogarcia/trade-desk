/* Cadena exportadora · Etapa 4 «Documentos» — el puesto del analista documental de exportaciones.
   Escritorio: la proforma y la lista de empaque impresas, la tabla de acuerdos comerciales y el teléfono.
   Computador: correo (borradores del agente de carga y de la agencia de aduanas), factura comercial, prueba de origen,
   revisión de borradores (el mecanismo de la caseta del nivel 1: tocar lo que no cuadra) y la solicitud de corrección. */
import {store} from '../core/store.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {render} from '../ui/router.js';
import {toast} from '../ui/fx.js';
import {sayBtn} from '../voice/speech.js';
import {CHAIN_STAGES} from './stage0/data.js';
import {fmtDate,fmtDateEs} from './stage0/cases.js';
import {PAYMENTS2,PAY_ORDER2,TERMS2} from './stage02/data.js';
import {PRODUCTS2,DESTS2,BUYERS2,ORIGIN4,ORIGIN_ORDER4,AGREE4,AWB4,DEX4,RULE4,WHY4,SRC4,RULE_SRC4,LATER4,FRESH4} from './stage04/data.js';
import {genCase4,tourCase4,demoCase4,truth,placeBad,COMPANY4,fobOf,gw,hsDex,hsRight,inF,inI,listOf} from './stage04/cases.js';
import {grade4,emptyAns4,expected4,perfect4,MAX4,prOf4,fixOk,numOf,noteKeys,noteFor} from './stage04/grade.js';
import {inBags,LESSONS4,CONCEPTS4,GLOSS4,TIPS4,CALL4,fwdMail,agencyMail,fixMailText,inheritText4,extraMails4} from './stage04/lessons.js';
import {boxOf} from './stage03/data.js';
import {makeDesk,DX,DXp,LG,elOf,spend,num,money} from './kit/desk.js';
import {makeStage} from './kit/stage.js';
import {startTour,tourLine} from './tour0.js';
import {addRoom} from './art/live.js';
import {drawDocsOffice,lookDocsOffice} from './art/docsOffice.js';
import {chainData,T} from './view.js';
addRoom('docs',drawDocsOffice,lookDocsOffice,'#dfe3e8','#7d6a58');
const P2=(en,es)=>[en,es];
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
const B=c=>BUYERS2.find(b=>b.id===c.buyer);
const PR=c=>PRODUCTS2[c.product];
/* the commercial unit of the product: boxes, or bags for coffee */
const BX=c=>inBags(c)?P2('Bags','Sacos'):P2('Boxes','Cajas'),bx=c=>BX(c).map(x=>x.toLowerCase());
const usd=n=>Number.isFinite(n)?'USD '+money(n,LG()):'—';
/* a unit price may need up to four decimals so that quantity × price gives the total */
const uf=(n,lg)=>Number.isFinite(n)?n.toLocaleString(lg==='es'?'es-CO':'en-US',{minimumFractionDigits:2,maximumFractionDigits:4}):'—';
/* drafts are stored in English; in the all-Spanish mode the country and the goods line are shown in Spanish */
const dv=(f,v)=>{const s0=String(v??'');if(LG()!=='es')return s0;
 if(f==='country')return (Object.values(DESTS2).find(d=>d.country[0]===s0)||{country:[0,s0]}).country[1];
 if(f==='goods'){const P=Object.values(PRODUCTS2).find(x=>s0.endsWith(x.name[0]));return (P?s0.slice(0,-P.name[0].length)+P.name[1]:s0).replace('boxes','cajas').replace('bags','sacos')}
 return s0};
const hs10=c=>String(hsDex(c)).replace(/\D/g,'').length===10;
const kg=n=>Number.isFinite(n)?money(n,LG())+' kg':'—';
/* the labels of a draft are in the document's language */
const LB=(d,f)=>{const x=(d==='awb'?AWB4:DEX4).find(r=>r[0]===f);return x?x[1][LG()==='es'?1:0]:f};
/* a correction names the document too: both drafts have a gross weight */
const LBD=(c,d,f)=>`${LB(d,f)} · ${d==='dex'?(LG()==='es'?'declaración de exportación':'export declaration'):c.mode==='air'?(LG()==='es'?'guía aérea':'air waybill'):(LG()==='es'?'conocimiento de embarque':'bill of lading')}`;
const docName=c=>c.mode==='air'?P2('Draft air waybill','Borrador de guía aérea'):P2('Draft bill of lading','Borrador de conocimiento de embarque');

/* ---------- checklist ---------- */
const fn=(a,k)=>Number.isFinite(numOf(k,a[k]));
function steps(S){const a=S.ans,u=S.ui;
 return [['read',P2('Read the two drafts','Leer los dos borradores'),!!u.seen.fwd&&!!u.seen.agency],
  ['inv',P2('Commercial invoice','Factura comercial'),String(a.invNo).trim()!==''&&String(a.port).trim()!==''&&String(a.desc).trim()!==''&&String(a.hs).trim()!==''&&['qty','unit','total','pallets','boxes','net','gross'].every(k=>fn(a,k))&&!!a.term&&!!a.pay],
  ['origin',P2('Proof of origin','Prueba de origen'),!!a.origin],
  ['review',P2('Review the drafts','Revisar los borradores'),!!u.seen['app:review']&&!!u.seen.rvDex&&!!u.seen.rvAwb],
  ['send',P2('Ask for the corrections','Pedir las correcciones'),!!a.sent&&String(a.note||'').trim()!=='']]}
const NOW={read:P2('Open the <b>mail</b>: the forwarder and the customs agency sent their drafts.','Abre el <b>correo</b>: el agente de carga y la agencia de aduanas enviaron sus borradores.'),
 inv:P2('Fill the <b>Commercial invoice</b> from the pro forma and the packing list on your desk.','Llena la <b>Factura comercial</b> con la proforma y la lista de empaque de tu escritorio.'),
 origin:P2('In <b>Proof of origin</b>, choose the right one with the agreements table.','En <b>Prueba de origen</b>, escoge la correcta con la tabla de acuerdos.'),
 review:P2('In <b>Draft review</b>, check both drafts field by field and tap what does not match.','En <b>Revisión de borradores</b>, revisa los dos borradores dato por dato y toca lo que no cuadre.'),
 send:P2('Write the right value for each difference, your own line about one of them, and <b>send</b>.','Escribe el valor correcto de cada diferencia, tu propia frase sobre una de ellas y <b>envía</b>.')};

/* the papers that rule in this case: the buyer's purchase order when the pro forma went out wrong, and the last weighing
   (scale ticket or repacking) when there is one. Hints, calls and corrections send the student there */
const dealP=c=>c.piBad?P2("the buyer's purchase order",'la orden de compra del comprador'):P2('the pro forma','la proforma');
const weighP=c=>c.mid?P2("the warehouse's repacking mail",'el correo de bodega sobre el reempaque'):P2("the terminal's scale ticket",'el tiquete de báscula de la terminal');
const reweighed=(c,a)=>!!(c&&(c.weighed!=null||c.mid&&(!a||a.midOn)));
const other=()=>{const S=store.ch,c=S&&S.stg===4&&S.c;return c&&c.pl&&(c.piBad||reweighed(c,S.ans))?S:null};
/* a text for the invoice step that changes only when the case has such a paper */
const vary=(o,k,f)=>{const base=o[k];Object.defineProperty(o,k,{enumerable:true,get(){const S=other();return S?f(S.c,S.ans):base}});return o};
const wSrc=(c,a)=>{if(!reweighed(c,a))return P2('packages and weights from the packing list','bultos y pesos de la lista de empaque');const repacked=c.mid&&(!a||a.midOn),w=weighP(repacked?c:{}),t=weighP({}),of=x=>x.replace(/^el /,'del ');
 if(c.plBad&&!repacked)return P2(`packages and weights from ${t[0]}`,`bultos y pesos ${of(t[1])}`);
 return P2(`the gross weight from ${w[0]} and the rest from ${c.plBad?t[0]:'the packing list'}`,`el peso bruto ${of(w[1])} y lo demás ${c.plBad?of(t[1]):'de la lista de empaque'}`)};
vary(NOW,'inv',(c,a)=>P2(`Fill the <b>Commercial invoice</b>: the deal from ${dealP(c)[0]}${c.piBad?' (mail)':''}; ${wSrc(c,a)[0]}.`,`Llena la <b>Factura comercial</b>: el trato, de ${dealP(c)[1]}${c.piBad?' (correo)':''}; ${wSrc(c,a)[1]}.`));
const TIPS=vary({...TIPS4},'inv',(c,a)=>P2(`Fill the <b>commercial invoice</b>: take the deal from ${dealP(c)[0]}; ${wSrc(c,a)[0]}.`,`Llena la <b>factura comercial</b>: toma el trato de ${dealP(c)[1]}; ${wSrc(c,a)[1]}.`));
const CALLS=vary({...CALL4},'inv',(c,a)=>P2(`Take the deal from ${dealP(c)[0]}${c.piBad?': the pro forma went out with a mistake':', not the first quote'}. Then, ${wSrc(c,a)[0]}. When the price includes freight or insurance, they go apart.`,`Toma el trato de ${dealP(c)[1]}${c.piBad?': la proforma salió con un error':', no de la primera cotización'}. Luego, ${wSrc(c,a)[1]}. Cuando el precio incluye flete o seguro, van aparte.`));

/* ---------- styles ---------- */
const CSS4=`<style>
.memo{background:#fffdf2;border:1px solid #d9cfae;border-radius:3px;padding:12px 14px;box-shadow:2px 3px 0 rgba(0,0,0,.15);font:14px/1.5 Inter;color:#2a241c}
.memo h4{margin:0 0 6px;font:700 13px 'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.5px;color:#6b5e48}
.pkT{border-collapse:collapse;width:100%;font-size:13px}.pkT td,.pkT th{border:1px solid #d9cfae;padding:4px 6px;text-align:left}.pkT th{background:#f3ead0}
.ngBox{background:#fff;border:1px solid #d3dae3;border-radius:8px;padding:10px;margin:8px 0}
.invDoc{background:#fff;border:1px solid #c9d2dc;border-radius:4px;padding:12px;font-size:13.5px;color:#1b2430}
.invDoc .hd{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;border-bottom:2px solid #2f5d3a;padding-bottom:6px;margin-bottom:8px}
.invDoc h4{margin:0;font:700 17px 'IBM Plex Mono',monospace;color:#2f5d3a;letter-spacing:1px}
.ivGrid{display:grid;grid-template-columns:minmax(0,36%) minmax(0,1fr);gap:6px 10px;align-items:center}.ivGrid dt{color:#5b6676;font-size:12.5px}.ivGrid dd{margin:0}
.ivGrid .kIn{width:100%;box-sizing:border-box}
.ivTw{margin:8px 0}.ivT{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12px}.ivT th{background:#eef3ee;color:#2f5d3a;text-align:left;padding:4px 3px;border:1px solid #c9d2dc;font-weight:700;overflow-wrap:break-word}.ivT td{border:1px solid #c9d2dc;padding:2px;vertical-align:top}.ivT .kIn{width:100%;box-sizing:border-box;min-width:0;padding:6px 3px;font-size:13px}.ivT td.ivD span{display:block;font-size:11.5px;color:#5b6676;padding:2px}.ivT td.ivD .kIn{text-align:left}
.kBad{display:block;color:#a1271b;font-size:12px;font-weight:600}.kBad[hidden]{display:none}
@media(max-width:560px){.ivT thead{display:none}.ivT,.ivT tbody,.ivT tr,.ivT td{display:block;width:100%;box-sizing:border-box}.ivT td[data-l]::before{content:attr(data-l);display:block;font-size:11.5px;color:#5b6676}.ivT .kIn{font-size:14px;padding:6px 8px}}
.org{display:grid;gap:6px}.org label{display:flex;gap:8px;align-items:flex-start;padding:8px;border:2px solid #c3ccd7;border-radius:8px;background:#fff;cursor:pointer;font-size:13.5px}
.org label.on{border-color:#1f6fd1;background:#eaf2fd;font-weight:600}
.draft{background:#fbfaf6;border:1px solid #c9c2b0;border-radius:4px;padding:10px;margin:6px 0}.draft h5{margin:0 0 6px;font:700 13px 'IBM Plex Mono',monospace;color:#6b5e48;text-transform:uppercase}
.dRow{all:unset;cursor:pointer;display:grid;grid-template-columns:minmax(0,40%) minmax(0,1fr);gap:8px;width:100%;box-sizing:border-box;padding:6px 8px;border-bottom:1px dashed #d8d1bd;font-size:13.5px;color:#1b2430}
.dRow:hover,.dRow:focus-visible{background:#fff6d6}.dRow.flag{background:#fde8e6;box-shadow:inset 3px 0 0 #c0392b}.dRow .v{font:600 13.5px 'IBM Plex Mono',monospace;word-break:break-word}
.dRow.flag .v{color:#a1271b;text-decoration:line-through}
.fixRow{display:grid;grid-template-columns:minmax(0,40%) minmax(0,1fr);gap:8px;align-items:center;margin:4px 0}
.noteIn{width:100%;box-sizing:border-box;min-height:84px;font:14px/1.45 Inter;padding:8px;border:2px solid #c3ccd7;border-radius:8px;background:#fff;color:#1b2430;resize:vertical}
@media(max-width:700px){.dkRoom[data-stage="4"] .dkScene .dkJuan p{font-size:13px}.dkRoom[data-stage="4"] .dkJsp{width:36px;height:44px}}
.mailPrev{white-space:pre-wrap;background:#f6f8fb;border:1px solid #d3dae3;border-radius:6px;padding:10px;font:13.5px/1.45 Inter;color:#1b2430;margin-top:8px}
@media(max-width:560px){.ivGrid,.dRow,.fixRow{grid-template-columns:minmax(0,1fr)}.ivGrid dt{margin-top:6px}}
</style>`;

const ICO4={
 pi:`<svg viewBox="0 0 29 23"><rect x="6" y="2" width="17" height="20" fill="#fff"/><rect x="6" y="2" width="17" height="4" fill="#1f4e79"/>${[9,12,15].map(y=>`<rect x="8" y="${y}" width="13" height="1" fill="#9a8a70"/>`).join('')}<rect x="15" y="17" width="6" height="3" fill="#8a2b23"/></svg>`,
 pl:`<svg viewBox="0 0 29 23"><rect x="6" y="2" width="17" height="20" fill="#fffdf2"/><rect x="6" y="2" width="17" height="4" fill="#2f5d3a"/>${[9,12,15,18].map(y=>`<rect x="8" y="${y}" width="${y%2?13:9}" height="1" fill="#9a8a70"/>`).join('')}</svg>`,
 agree:`<svg viewBox="0 0 29 23"><rect x="4" y="3" width="21" height="17" fill="#e8f0f8"/><rect x="4" y="3" width="21" height="3" fill="#1f6fd1"/><circle cx="10" cy="12" r="3" fill="#2f7d47"/><circle cx="19" cy="12" r="3" fill="#e9c46a"/><rect x="8" y="17" width="13" height="1" fill="#7d8a99"/></svg>`,
 phone:`<svg viewBox="0 0 29 23"><rect x="4" y="9" width="21" height="12" fill="#2a2d34"/><rect x="6" y="4" width="17" height="6" rx="2" fill="#3a3d46"/><rect x="5" y="3" width="5" height="4" fill="#2a2d34"/><rect x="19" y="3" width="5" height="4" fill="#2a2d34"/>${[9,13,17].map(x=>`<rect x="${x}" y="12" width="3" height="2" fill="#9aa3ad"/><rect x="${x}" y="16" width="3" height="2" fill="#9aa3ad"/>`).join('')}</svg>`};

/* ---------- desk papers ---------- */
/* the pro forma as it went out: what was written where it was wrong («—» if blank), the deal where it was right */
const piOut=c=>({qty:c.qty,unit:c.pi.unitPrice,total:c.pi.total,pay:c.pi.pay,lead:c.pi.lead,valid:c.pi.valid,...(c.piBad||{})});
function viewPi(S){const c=S.c,b=B(c),p=PR(c),o=piOut(c);
 return `<div class="dkPaper"><h3>${L('Accepted pro forma invoice','Factura proforma aceptada')}<span class="auth">${L('from stage 2','de la etapa 2')}</span></h3>
 <div class="memo"><table class="pkT"><tr><td>${L('Buyer','Comprador')}</td><td><b>${esc(b.co)}</b> · ${esc(DESTS2[c.dest].city)}</td></tr><tr><td>${L('Goods','Mercancía')}</td><td>${DXp(p.name)} · HS ${esc(c.pi.hs)}</td></tr>
  <tr><td>${hs10(c)?L('Colombian tariff subheading (10 digits)','Subpartida del Arancel de Colombia (10 dígitos)'):L('Harmonized System subheading (6 digits)','Subpartida del Sistema Armonizado (6 dígitos)')}</td><td><b>${esc(hsDex(c))}</b>${c.product==='cosmetic'?` <small>(${L('pending validation','pendiente de validación')})</small>`:''}</td></tr>
  <tr><td>${L('Quantity','Cantidad')}</td><td><b>${o.qty??'—'}</b> ${esc(T(p.unit))}</td></tr><tr><td>${L('Unit price','Precio unitario')}</td><td><b>${Number.isFinite(o.unit)?'USD '+uf(o.unit,LG()):'—'}</b></td></tr><tr><td>Total</td><td><b>${usd(o.total)}</b></td></tr>
  ${c.pi.listTotal?`<tr><td>${L('First quote (before the discount)','Primera cotización (antes del descuento)')}</td><td><s>${usd(c.pi.listTotal)}</s></td></tr>`:''}
  <tr><td>Incoterm® 2020</td><td><b>${esc(c.pi.term)}</b> ${esc(c.pi.place||'—')}</td></tr>
  ${c.pi.noF?`<tr><td>${L('Included in the price','Incluido en el precio')}</td><td>${L('no freight: it was agreed as a price at origin','sin flete: se acordó como precio en origen')}</td></tr>`:''}${inF(c)?`<tr><td>${L('Included in the price','Incluido en el precio')}</td><td>${L('freight','flete')} ${usd(c.pi.oldFreight!=null?c.pi.oldFreight:c.pi.freight)}${inI(c)?` · ${L('insurance','seguro')} ${usd(c.pi.premium)}`:''}</td></tr>`:''}
  <tr><td>${L('Payment terms','Forma de pago')}</td><td>${esc(T(PAYMENTS2[o.pay]||P2('—','—')))}</td></tr>
  ${c.pfKnown?`<tr><td>${L('Lead time','Plazo de entrega')}</td><td>${o.lead!=null?`${o.lead} ${L('days','días')}`:'—'}</td></tr><tr><td>${L('Offer valid until','Oferta válida hasta')}</td><td>${o.valid?esc(LG()==='es'?fmtDateEs(o.valid):fmtDate(o.valid)):'—'}</td></tr>`:''}
  <tr><td>${L('Order','Pedido')}</td><td>${esc(c.po)}</td></tr></table>
  ${expected4(c).hsBad?`<p class="kNote">${L(`The HS code on the pro forma (${c.pi.hs}) is not the one of these goods: for the invoice use the subheading of the classification.`,`El código HS de la proforma (${c.pi.hs}) no es el de esta mercancía: en la factura usa la subpartida de la clasificación.`)}</p>`:''}
  ${placeBad(c)?`<p class="kNote">${String(c.pi.place||'').trim()?L(`The place on the pro forma (${esc(c.pi.place)}) is not the place of the deal: on the invoice write the right one for ${esc(c.pi.term)}.`,`El lugar de la proforma (${esc(c.pi.place)}) no es el lugar del trato: en la factura escribe el correcto para ${esc(c.pi.term)}.`):L(`The pro forma has no named place: on the invoice write the right one for ${esc(c.pi.term)}.`,`La proforma no trae lugar convenido: en la factura escribe el correcto para ${esc(c.pi.term)}.`)}</p>`:''}
  ${c.piBad?`<p class="kNote">${c.piBad.guess?L("The buyer's purchase order (mail) does not match this pro forma, and the invoice follows that order.",'La orden de compra del comprador (correo) no coincide con esta proforma, y la factura sigue esa orden.'):L("This is the pro forma as it went out. The buyer's purchase order (mail) corrects it, and the invoice follows that order.",'Así salió la proforma. La orden de compra del comprador (correo) la corrige, y la factura sigue esa orden.')}</p>`:''}
  ${c.pi.unitFixed&&!c.piBad?`<p class="kNote">${L('The unit price of the pro forma did not give its total. The total the buyer accepted governs: the unit price is total ÷ quantity.','El precio unitario de la proforma no daba el total. Manda el total que aceptó el comprador: el unitario es total ÷ cantidad.')}</p>`:''}
  ${c.patched?`<p class="kNote">${L('Some values were blank in the earlier stages; a colleague completed them.','Algunos valores quedaron en blanco en las etapas anteriores; un colega los completó.')}</p>`:''}</div></div>`}
function viewPl(S){const c=S.c,p=PR(c),l=listOf(c),q=v=>v==null?'—':kg(v);
 return `<div class="dkPaper"><h3>${L('Packing list','Lista de empaque')}<span class="auth">${L('from stage 3','de la etapa 3')}</span></h3>
 <div class="memo"><table class="pkT"><tr><td>${T(BX(c))}</td><td><b>${c.qty}</b></td></tr><tr><td>${L('Pallets','Estibas')}</td><td><b>${l.pallets??'—'}</b></td></tr>
  <tr><td>${L('Net weight','Peso neto')}</td><td><b>${q(l.net)}</b></td></tr><tr><td>${L('Gross weight','Peso bruto')}</td><td><b>${q(c.mid&&S.ans.midOn?c.mid.gross:l.gross)}</b>${c.mid&&S.ans.midOn?` <small>${L('(revised after repacking)','(revisado tras el reempaque)')}</small>`:''}</td></tr>
  <tr><td>${p.box?L('Box','Caja'):L('Bag','Saco')}</td><td>${boxOf(c.product).join(' × ')} cm</td></tr></table>
  ${c.plBad?`<p class="kNote">${L("This is the list as it came from stage 3. The terminal's scale ticket (mail) corrects it, and the invoice follows that ticket.",'Así salió la lista de la etapa 3. El tiquete de báscula de la terminal (correo) la corrige, y la factura sigue ese tiquete.')}</p>`:''}</div></div>`}
function viewAgree(S){const c=S.c;
 return `<div class="dkPaper"><h3>${L('Trade agreements and proofs of origin','Acuerdos comerciales y pruebas de origen')}<span class="auth">DIAN · CBSA · MinCIT</span></h3>
 <div class="memo"><table class="pkT"><tr><th>${L('Destination','Destino')}</th><th>${L('Agreement','Acuerdo')}</th><th>${L('Proof','Prueba')}</th></tr>
  <tr><td>${L('United States','Estados Unidos')}</td><td>${esc(T(AGREE4.us))}</td><td>${L('Certification by the exporter (art. 4.15)','Certificación del exportador (art. 4.15)')}</td></tr>
  <tr><td>${L('Canada','Canadá')}</td><td>${esc(T(AGREE4.ca))}</td><td>BSF459</td></tr>
  <tr><td>${L('EU (Netherlands)','UE (Países Bajos)')}</td><td>${esc(T(AGREE4.nl))}</td><td>${L('≤ EUR 6,000: invoice declaration · above: EUR.1 or approved exporter','≤ 6.000 euros: declaración en factura · más: EUR.1 o exportador autorizado')}</td></tr>
  <tr><td>${L('United Kingdom','Reino Unido')}</td><td>${esc(T(AGREE4.uk))}</td><td>${L('Same as the EU','Igual que la UE')}</td></tr>
  <tr><td>${L('Japan','Japón')}</td><td>${esc(T(AGREE4.jp))}</td><td>${L('GSP certificate from DIAN if the product has a GSP rate: passion fruit (gulupa), 5% down to 2.5%. No proof: cut flowers, green coffee and soap enter free; uchuva and swimwear have no GSP rate. Pending validation: uchuva and soap; also candies and rose plants (the game accepts both answers).','Certificado SGP de la DIAN si el producto tiene tarifa SGP: gulupa, de 5 % a 2,5 %. Sin prueba: flores cortadas, café verde y jabón entran libres; uchuva y vestidos de baño no tienen tarifa SGP. Pendiente de validación: uchuva y jabón; también dulces y plantas de rosal (el juego acepta las dos respuestas).')}</td></tr></table>
  <p style="margin:8px 0 0">${L('Company policy (game): where there is an agreement in force, its proof always goes with the shipment, even if the product, such as green coffee, already enters free.','Política de la empresa (juego): donde hay acuerdo vigente, su prueba va siempre con el envío, aunque el producto, como el café verde, ya entre libre.')}</p>
  <p style="margin:8px 0 0">${DX(`Ruta Andina Export is not an approved exporter. Today's rate: USD 1 = EUR ${c.rate}.`,`Ruta Andina Export no es exportador autorizado. Tasa de hoy: USD 1 = EUR ${String(c.rate).replace('.',',')}.`)}</p>
  <p style="font-size:12px;color:#6b5e48;margin:6px 0 0">${L('Sources','Fuentes')}: ${esc(T(SRC4.origin))} · ${esc(T(SRC4.game))}</p></div></div>`}

/* ---------- the computer ---------- */
const NUM_K=['qty','unit','total','pallets','boxes','net','gross','freight','ins','goods','value','pieces'];
const unread=(k,v)=>NUM_K.includes(k)&&String(v??'').trim()!==''&&!Number.isFinite(numOf(k,v));
const badHTML=(id,on)=>`<small class="kBad" id="bad_${id}" ${on?'':'hidden'}>${L('I can\'t read this number.','No entiendo este número.')}</small>`;
function flagBox(el,k){const on=unread(k,el.value);el.classList.toggle('k-bad',on);el.setAttribute('aria-invalid',on);const m=document.getElementById('bad_'+(el.id||'fix_'+el.dataset.fix));if(m)m.hidden=!on}
function mails(S){const lg=elOf(S),es=lg==='es';
 return [...extraMails4(S.c,lg,!!S.ans.midOn),{id:'fwd',from:'Andrea Gómez · Carga Andina Logística',sub:docName(S.c)[elOf(S)==='es'?1:0]+' · '+S.c.po,time:'09:10',body:fwdMail(S.c,lg)},
  {id:'agency',from:'Mauricio Peña · Agencia de Aduanas Altiplano',sub:(es?'Borrador de declaración de exportación · ':'Draft export declaration · ')+S.c.po,time:'09:40',body:agencyMail(S.c,lg)},
  {id:'news',from:es?'Boletín de la DIAN':'DIAN newsletter',sub:es?'Horarios de fin de año':'Year-end opening hours',time:'07:00',body:es?'Horarios de atención de fin de año.\n\n(Boletín: nada que hacer en este caso.)':'Year-end opening hours.\n\n(Newsletter: nothing to do in this case.)'}]}
function appMail(S){const u=S.ui,M=mails(S);
 if(u.mail){const m=M.find(x=>x.id===u.mail)||M[0];return `<div class="dkRead"><div class="hd">${L('From','De')}: ${esc(m.from)}<br>${L('Subject','Asunto')}: ${esc(m.sub)}</div><pre style="white-space:pre-wrap;font:14px/1.5 Inter;margin:0">${esc(m.body)}</pre> ${m.id!=='news'&&elOf(S)==='en'?sayBtn(m.body):''}
  <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn2" id="mBack">‹ ${L('Inbox','Bandeja')}</button>${m.id==='fwd'||m.id==='agency'?`<button class="btn2" data-app-go="review">${L('Open Draft review','Abrir Revisión de borradores')} ›</button>`:''}</div></div>`}
 return `<div class="dkInbox">${M.map(m=>`<button class="dkMail ${u.seen[m.id]?'':'unread'}" data-mail="${m.id}"><span class="u"></span><span><b>${esc(m.from)}</b><br>${esc(m.sub)}</span><span class="dt">${m.time}</span></button>`).join('')}</div>`}
function appInv(S){const c=S.c,a=S.ans,b=B(c),ro=S.demo?'readonly':'',i=(k,ph,w)=>`<input class="kIn ${unread(k,a[k])?'k-bad':''}" id="in_${k}" data-k="${k}" value="${esc(a[k])}" placeholder="${esc(ph)}" ${w?`style="width:${w}"`:''} ${ro} aria-label="${esc(ph)}" aria-invalid="${unread(k,a[k])}">${NUM_K.includes(k)?badHTML('in_'+k,unread(k,a[k])):''}`;
 const split=inF(c),ins=inI(c);
 return `<div class="dkForm" style="padding:10px"><div class="invDoc"><div class="hd"><div><h4>${DX('COMMERCIAL INVOICE','FACTURA COMERCIAL')}</h4><small>${esc(COMPANY4.name)} · NIT ${COMPANY4.nit} · ${esc(COMPANY4.city)}</small></div><div style="text-align:right"><small>${(LG()==='es'?fmtDateEs(c.base):fmtDate(c.base))}</small></div></div>
 <dl class="ivGrid">
  <dt>${DX('Invoice no.','Factura n.º')}</dt><dd>${i('invNo','FV-2027-0000')}<small class="kNote">${L(`Last invoice issued: ${c.prevInv}`,`Última factura emitida: ${c.prevInv}`)}</small></dd>
  <dt>${DX('Buyer (consignee)','Comprador (consignatario)')}</dt><dd>${esc(b.co)} · ${esc(DESTS2[c.dest].city)}</dd>
  <dt>${DX('Port of entry','Puerto de entrada')}</dt><dd>${i('port',L('airport or port of destination','aeropuerto o puerto de destino'))}</dd>
  <dt>${DX('Marks and numbers','Marcas y números')}</dt><dd>RUTA ANDINA · ${esc(DESTS2[c.dest].city)} · ${esc(c.po)} · 1–${c.qty}</dd>
  </dl>
  <div class="ivTw"><table class="ivT"><thead><tr><th>HS</th><th>${DX('Quantity','Cantidad')}</th><th>${DX('Unit price (USD)','Precio unitario (USD)')}</th><th>${DX('Total (USD)','Total (USD)')}</th></tr></thead>
  <tbody><tr><td class="ivD" colspan="4"><span>${DX('Description of goods (in English)','Descripción de la mercancía (en inglés)')}</span>${i('desc',L('e.g. Fresh cut roses, 80 boxes','p. ej. Fresh cut roses, 80 boxes'))}</td></tr>
  <tr><td data-l="HS">${i('hs','0000.00')}</td><td data-l="${esc(T(P2('Quantity','Cantidad')))}">${i('qty','0')}<small class="kNote">${esc(PR(c).unit[LG()==='es'?1:0])}</small></td><td data-l="${esc(T(P2('Unit price','Precio unitario')))}">${i('unit','0.00')}</td><td data-l="Total">${i('total','0.00')}</td></tr></tbody></table></div>
  <dl class="ivGrid" style="margin-top:8px">
  ${split?`<dt>${DX('of which freight (USD)','del cual flete (USD)')}</dt><dd>${i('freight','0.00','140px')}</dd>${ins?`<dt>${DX('of which insurance (USD)','del cual seguro (USD)')}</dt><dd>${i('ins','0.00','140px')}</dd>`:''}<dt>${DX('of which goods (USD)','del cual mercancía (USD)')}</dt><dd>${i('goods','0.00','140px')} <small class="kNote">${L('total minus what is shown apart','total menos lo que se muestra aparte')}</small></dd>`:''}
  <dt>Incoterm® 2020</dt><dd style="display:flex;gap:6px;flex-wrap:wrap"><select class="kSel" id="selTerm4" ${S.demo?'disabled':''}><option value="">—</option>${TERMS2.map(t=>`<option ${a.term===t?'selected':''}>${t}</option>`).join('')}</select>${i('place',L('named place','lugar convenido'),'min(240px,100%)')}</dd>
  <dt>${DX('Payment terms','Forma de pago')}</dt><dd><select class="kSel" id="selPay4" ${S.demo?'disabled':''}><option value="">—</option>${PAY_ORDER2.map(k=>`<option value="${k}" ${a.pay===k?'selected':''}>${esc(T(PAYMENTS2[k]))}</option>`).join('')}</select></dd>
  <dt>${DX('Packages','Bultos')}</dt><dd>${i('pallets',L('pallets','estibas'),'90px')} ${L('pallets with','estibas con')} ${i('boxes',T(bx(c)),'90px')} ${T(bx(c))}</dd>
  <dt>${DX('Net / gross weight (kg)','Peso neto / bruto (kg)')}</dt><dd>${i('net','0.0','110px')} / ${i('gross','0.0','110px')}</dd>
  <dt>${DX('Country of origin','País de origen')}</dt><dd>Colombia</dd></dl>
 <p class="kNote" style="margin-top:8px">${DX('We certify that this invoice is true and correct.','Certificamos que esta factura es verdadera y correcta.')}</p></div></div>`}
function appOrigin(S){const c=S.c,a=S.ans;
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Which proof of origin goes with this shipment?','¿Qué prueba de origen va con este envío?')}</b>
  <p class="kNote">${L(`Destination: ${DESTS2[c.dest].country[0]}. Invoice total: ${usd(c.pi.total)}${fobOf(c)<c.pi.total-0.5?` (goods without freight and insurance: ${usd(fobOf(c))})`:''}. The agreements table and today's rate are on your desk.`,`Destino: ${DESTS2[c.dest].country[1]}. Total de la factura: ${usd(c.pi.total)}${fobOf(c)<c.pi.total-0.5?` (mercancía sin flete ni seguro: ${usd(fobOf(c))})`:''}. La tabla de acuerdos y la tasa de hoy están en tu escritorio.`)}</p>
  <div class="org">${ORIGIN_ORDER4.map(k=>`<label class="${a.origin===k?'on':''}"><input type="radio" name="org" value="${k}" ${a.origin===k?'checked':''} ${S.demo?'disabled':''}><span>${esc(T(ORIGIN4[k]))}</span></label>`).join('')}</div></div></div>`}
function draftHTML(S,doc){const c=S.c,T0=truth(c),a=S.ans,rows=doc==='awb'?AWB4:DEX4,shown=(f)=>((c.wrong[doc]||{})[f]??T0[doc][f]);
 return `<div class="draft" lang="${LG()}"><h5>${esc(doc==='awb'?docName(c)[LG()==='es'?1:0]:LG()==='es'?'Borrador de declaración de exportación':'Draft export declaration')}</h5>
  ${rows.map(([f,lab])=>{const k=doc+'.'+f,on=!!(a.flags||{})[k];return `<button class="dRow ${on?'flag':''}" data-flag="${k}" aria-pressed="${on}" ${S.demo?'tabindex="-1"':''}><span>${esc(lab[LG()==='es'?1:0])}${f==='hs'&&!hs10(c)?esc(LG()==='es'?' (Sistema Armonizado, 6 dígitos)':' (Harmonized System, 6 digits)'):''}</span><span class="v">${esc(dv(f,shown(f)))}</span></button>`}).join('')}</div>`}
function appReview(S){const a=S.ans,n=Object.values(a.flags||{}).filter(Boolean).length;
 return `<div class="dkForm" style="padding:10px"><p class="dkHint">${L('Tap every value that does not match your invoice or the packing list. Tap again to unmark.','Toca cada valor que no cuadre con tu factura o la lista de empaque. Tócalo otra vez para desmarcarlo.')} <b>${L(`Marked: ${n}`,`Marcados: ${n}`)}</b></p>
  ${draftHTML(S,'awb')}${draftHTML(S,'dex')}
  <p class="kNote">${L('Same eye as in the booth of level 1: field by field, against your own documents.','El mismo ojo de la caseta del nivel 1: dato por dato, contra tus propios documentos.')}</p></div>`}
function appSend(S){const c=S.c,a=S.ans,es=elOf(S)==='es',keys=Object.keys(a.flags||{}).filter(k=>a.flags[k]);
 const txt=fixMailText(c,a,(d,f)=>LBD(c,d,f),es?'es':'en');
 return `<div class="dkForm" style="padding:10px"><div class="ngBox"><b>${L('Right value for each difference you marked','El valor correcto de cada diferencia que marcaste')}</b>
  ${keys.length?keys.map(k=>{const [d,f]=k.split('.');const v=(a.fix||{})[k]||'';return `<div class="fixRow"><span>${esc(LBD(c,d,f))}</span><span><input class="kIn ${unread(f,v)?'k-bad':''}" data-fix="${k}" value="${esc(v)}" placeholder="${L('right value','valor correcto')}" ${S.demo?'readonly':''} aria-label="${esc(LBD(c,d,f))}" aria-invalid="${unread(f,v)}">${badHTML('fix_'+k,unread(f,v))}</span></div>`}).join(''):`<p class="kNote">${L('Nothing marked yet. If both drafts are right, send the confirmation.','Nada marcado todavía. Si los dos borradores están bien, envía la confirmación.')}</p>`}
  <div class="mailPrev" id="mprev4" lang="${es?'es':'en'}">${esc(txt||(es?'Buen día:\n\nConfirmamos los borradores. Pueden emitir los documentos definitivos.\n\nRuta Andina Export S.A.S.':'Good morning,\n\nWe confirm the drafts. You may issue the final documents.\n\nRuta Andina Export S.A.S.'))}</div> ${!es&&txt?sayBtn(txt):''}
  <p style="margin:12px 0 4px"><b>${es?L('Your own line about one correction (in Spanish)','Tu propia frase sobre una corrección (en español)'):L('Your own line about one correction, in English','Tu propia frase sobre una corrección, en inglés')}</b><br><small class="kNote">${L('Pick one of the differences you found (the forwarder\'s draft or the agency\'s): which document, what data, the right value, and by when or before what.','Escoge una de las diferencias que hallaste (del borrador del agente o de la agencia): qué documento, qué dato, el valor correcto y para cuándo o antes de qué.')}</small></p>
  <textarea class="noteIn" id="note4" lang="${es?'es':'en'}" ${S.demo?'readonly':''} aria-label="${L('Your own line about one correction','Tu propia frase sobre una corrección')}">${esc(a.note||'')}</textarea>
  <div style="margin-top:10px"><button class="btn2 ${a.sent?'on':''}" id="sendFix" ${S.demo?'tabindex="-1"':''}>${a.sent?L('✓ Sent (you can still edit)','✓ Enviada (aún puedes editar)'):keys.length?L('Send the correction request','Enviar la solicitud de corrección'):L('Send the confirmation','Enviar la confirmación')}</button></div></div></div>`}

/* ---------- events ---------- */
function wire(S,refresh){const a=S.ans,u=S.ui;
 document.querySelectorAll('[data-app-go]').forEach(b=>b.onclick=()=>{u.app=b.dataset.appGo;u.seen['app:'+u.app]=true;A.tick();render()});
 document.querySelectorAll('input.kIn[data-k]').forEach(i=>i.oninput=()=>{a[i.dataset.k]=i.value;flagBox(i,i.dataset.k);refresh()});
 const st=document.getElementById('selTerm4');if(st)st.onchange=()=>{a.term=st.value;A.tick();refresh()};
 const sp=document.getElementById('selPay4');if(sp)sp.onchange=()=>{a.pay=sp.value;A.tick();refresh()};
 document.querySelectorAll('input[name=org]').forEach(r=>r.onchange=()=>{a.origin=r.value;spend(S,2);A.tick();render()});
 document.querySelectorAll('[data-flag]').forEach(b=>b.onclick=()=>{const k=b.dataset.flag;a.flags={...(a.flags||{}),[k]:!(a.flags||{})[k]};if(!a.flags[k]){const f={...(a.fix||{})};delete f[k];a.fix=f}a.sent=false;spend(S,1);A.tick();render()});
 document.querySelectorAll('input[data-fix]').forEach(i=>i.oninput=()=>{a.fix={...(a.fix||{}),[i.dataset.fix]:i.value};a.sent=false;flagBox(i,i.dataset.fix.split('.')[1]);const mp=document.getElementById('mprev4');if(mp)mp.textContent=fixMailText(S.c,a,(d,f)=>LBD(S.c,d,f),elOf(S));refresh()});
 const sf=document.getElementById('sendFix');if(sf)sf.onclick=()=>{a.sent=true;spend(S,2);A.good&&A.tick();render()};
 const nt=document.getElementById('note4');if(nt)nt.oninput=()=>{a.note=nt.value;refresh()};
 /* the warehouse writes once the invoice is filled: nothing is blocked, the student redoes what the change touches */
 const arrives=()=>{if(S.c.mid&&!a.midOn&&steps(S)[1][2]){a.midOn=true;a.sent=false;A.paper();toast(L('New mail from the warehouse: something changed.','Correo nuevo de bodega: algo cambió.'));render();return true}return false};
 document.querySelectorAll('input.kIn[data-k],#selTerm4,#selPay4').forEach(i=>i.addEventListener('change',arrives));
 if(arrives())return;
 /* opening a draft counts as having looked at it */
 if(u.app==='review'){u.seen.rvAwb=true;u.seen.rvDex=true}}

/* ---------- the solution, step by step ---------- */
const PHASES=[['read',P2('Drafts','Borradores')],['inv',P2('Invoice','Factura')],['origin',P2('Origin','Origen')],['review',P2('Review','Revisión')],['send',P2('Request','Solicitud')]];
const K=(en,es)=>[en,es];
/* the place and the subheading that the solution corrects are said, not only the deal that is copied */
const fixedToo=(c,X,t)=>{const had=String(c.pi.place||'').trim(),a=X.placeBad?[had?P2(`the place is corrected (${had} is not the one of the deal)`,`el lugar se corrige (${had} no es el del trato)`):P2('the named place, blank on the pro forma, is written','se escribe el lugar convenido, que la proforma dejó en blanco')]:[];
 if(X.hsBad)a.push(P2(`the subheading comes from the classification (${c.pi.hs} is not these goods)`,`la subpartida sale de la clasificación (${c.pi.hs} no es esta mercancía)`));
 return a.length?P2(`${t[0]} Besides, ${a.map(x=>x[0]).join(' and ')}.`,`${t[1]} Además, ${a.map(x=>x[1]).join(' y ')}.`):t};
function demoSteps(c){const X=expected4(c),pa=perfect4(c),s=[];
 s.push({ph:'read',ti:P2('The two drafts arrive','Llegan los dos borradores'),ui:{app:'mail',mail:'fwd',doc:null},seen:'fwd',tg:'.dkRead',src:'job',keys:[K('Forwarder: transport draft','Agente: borrador de transporte'),K('Agency: declaration draft','Agencia: borrador de declaración')],t:P2('Before they are final, they must match our invoice and packing list.','Antes de ser definitivos, deben cuadrar con nuestra factura y lista de empaque.')});
 s.push({ph:'inv',ti:c.piBad?P2('The invoice from the purchase order','La factura desde la orden de compra'):P2('The invoice from the pro forma','La factura desde la proforma'),ui:{app:'inv'},seen:'agency',fill:a=>{for(const k of ['invNo','port','desc','hs','qty','unit','total','term','place','pay'])a[k]=pa[k]},tg:'.invDoc',src:'pi',keys:[K(`Next number: ${c.invNo}`,`Número siguiente: ${c.invNo}`),K(`${c.qty} × ${X.unit} = ${X.total}`,`${c.qty} × ${String(X.unit).replace('.',',')} = ${String(X.total).replace('.',',')}`),K(`Port of entry: ${c.destPlace}`,`Puerto de entrada: ${c.destPlace}`),...(X.placeBad?[K(`Place: ${X.term} ${X.place}`,`Lugar: ${X.term} ${X.place}`)]:[]),...(X.hsBad?[K(`HS ${X.hs}`,`Subpartida ${X.hs}`)]:[])],t:fixedToo(c,X,c.piBad?P2("The pro forma went out with a mistake: the deal is copied from the buyer's purchase order.",'La proforma salió con un error: el trato se copia de la orden de compra del comprador.'):P2('The deal is copied from the final pro forma, not from the first quote.','El trato se copia de la proforma final, no de la primera cotización.'))});
 s.push({ph:'inv',ti:P2('Packages, weights and charges','Bultos, pesos y cargos'),ui:{app:'inv'},fill:a=>{for(const k of ['pallets','boxes','net','gross','freight','ins','goods'])a[k]=pa[k];a.midOn=!!c.mid},tg:'#in_net',src:X.split?'fedex':'pi',keys:[K(`${X.pallets} pallets · ${X.boxes} ${bx(c)[0]}`,`${X.pallets} estibas · ${X.boxes} ${bx(c)[1]}`),K(`Net ${X.net} · gross ${X.gross} kg`,`Neto ${X.net} · bruto ${X.gross} kg`),...(X.split?[K(`Freight ${X.freight}${inI(c)?` · insurance ${X.ins}`:''}`,`Flete ${X.freight}${inI(c)?` · seguro ${X.ins}`:''}`)]:[])],t:reweighed(c)?P2(`Take ${wSrc(c)[0]}. Freight or insurance inside the price go apart.`,`Toma ${wSrc(c)[1]}. El flete o el seguro incluidos en el precio van aparte.`):P2('Packages and weights come from the packing list; in CPT or CIP freight and insurance go apart.','Bultos y pesos salen de la lista de empaque; en CPT o CIP el flete y el seguro van aparte.')});
 s.push({ph:'origin',ti:P2('The proof of origin','La prueba de origen'),ui:{app:'origin'},fill:a=>{a.origin=pa.origin},tg:'.org',src:'origin',keys:[K(DESTS2[c.dest].country[0],DESTS2[c.dest].country[1]),K(`EUR ${c.eur}`,`EUR ${String(c.eur).replace('.',',')}`),K(ORIGIN4[X.origin][0].split('(')[0],ORIGIN4[X.origin][1].split('(')[0])],t:P2('Destination first; then the value in euros for Europe and the UK, and the product for Japan.','Primero el destino; luego, para Europa y el Reino Unido, el valor en euros, y para Japón, el producto.')});
 s.push({ph:'review',ti:P2('Field by field','Dato por dato'),ui:{app:'review'},seen:'rvAwb',fill:a=>{a.flags={...pa.flags}},tg:'.draft',src:'job',keys:X.errs.map(k=>{const [d,f]=k.split('.');const x=`${LB(d,f)}: ${dv(f,c.wrong[d][f])} ≠ ${dv(f,X.T[d][f])}`;return K(x,x)}),t:P2('Each marked value differs from our invoice or packing list. Everything else matches.','Cada valor marcado difiere de nuestra factura o lista de empaque. Todo lo demás cuadra.')});
 s.push({ph:'send',ti:P2('Ask for the corrections','Pedir las correcciones'),ui:{app:'send'},seen:'rvDex',fill:a=>{a.fix={...pa.fix};a.sent=true;a.note=a.elang==='es'?noteFor(c,'es'):pa.note},tg:'#mprev4',src:'job',keys:[K(`${X.errs.length} corrections, each with its right value`,`${X.errs.length} correcciones, cada una con su valor correcto`)],t:P2('A clear request names the field and the right value.','Una solicitud clara nombra el dato y el valor correcto.')});
 return s}

/* ---------- the desk ---------- */
let stage=null;
const desk=makeDesk({n:4,scene:'docs',role:P2('Export Documentation Analyst','Analista documental de exportaciones'),title:CHAIN_STAGES[4].t,company:()=>COMPANY4.name,startMin:8*60+30,
 dateLine:c=>fd(c.base),counter:S=>[P2('Order','Pedido'),S.c?S.c.po:'—'],
 objs:[['pi',P2('Pro forma','Proforma'),ICO4.pi],['pl',P2('Packing list','Lista de empaque'),ICO4.pl],['agree',P2('Agreements','Acuerdos'),ICO4.agree],['phone',P2('Phone','Teléfono'),ICO4.phone]],
 apps:[['mail',P2('Mail','Correo'),'#1f6fd1',S=>mails(S).filter(m=>!S.ui.seen[m.id]&&m.id!=='news').length],['inv',P2('Commercial invoice','Factura comercial'),'#2f5d3a'],['origin',P2('Proof of origin','Prueba de origen'),'#6b3d8a'],['review',P2('Draft review','Revisión de borradores'),'#8a2b23'],['send',P2('Corrections','Correcciones'),'#1f4e79']],
 inheritText:inheritText4,views:{pi:viewPi,pl:viewPl,agree:viewAgree},appViews:{mail:appMail,inv:appInv,origin:appOrigin,review:appReview,send:appSend},css:CSS4,
 emptyDesk:P2('The accepted pro forma, the packing list, the trade agreements table and the phone. Open the mail on the computer to start.','La proforma aceptada, la lista de empaque, la tabla de acuerdos comerciales y el teléfono. Abre el correo en el computador para empezar.'),
 steps,now:NOW,doneLine:P2('<b>Everything is ready:</b> stamp and hand over the documents.','<b>Todo listo:</b> sella y entrega los documentos.'),tips:TIPS,calls:CALLS,wire,seal:()=>stage.seal(),chainData:()=>stage.chainData(),
 sealLabel:P2('STAMP · HAND OVER DOCUMENTS','SELLAR · ENTREGAR DOCUMENTOS'),demoSteps,phases:PHASES,emptyAns:emptyAns4,demoSeen:['fwd','agency'],
 rules:['inv','port','desc','pl','split','origin','review','note','alarm'],RULE:RULE4,WHY:WHY4,SRC:SRC4,RULE_SRC:RULE_SRC4,
 rulesNote:P2('The company, buyers, forwarder, agency, invoice numbers and the exchange rate are fictional. The invoice requirements and the proofs of origin come from the sources cited (checked 28 December 2026). Pending validation: the Colombian subheading of soap and the Japanese duty on uchuva, soap, candies and rose plants.','La empresa, los compradores, el agente, la agencia, los números de factura y la tasa de cambio son ficticios. Los requisitos de la factura y las pruebas de origen salen de las fuentes citadas (revisadas el 28 de diciembre de 2026). Pendiente de validación: la subpartida colombiana del jabón y el arancel de Japón para uchuva, jabón, dulces y plantas de rosal.'),
 help:P2('<p>The goods are packed. You make the <b>commercial invoice</b> from the pro forma and the packing list, choose the <b>proof of origin</b>, and <b>review the drafts</b> of the forwarder and the customs agency before they become final.</p><p>Everything you need is on your desk. The phone calls Juan if you get stuck (it counts).</p>','<p>La mercancía está empacada. Haces la <b>factura comercial</b> con la proforma y la lista de empaque, escoges la <b>prueba de origen</b> y <b>revisas los borradores</b> del agente de carga y de la agencia de aduanas antes de que sean definitivos.</p><p>Todo lo que necesitas está en tu escritorio. El teléfono llama a Juan si te trabas (cuenta).</p>')});

/* ---------- induction ---------- */
const appOr=(S,app,sel)=>S.ui.app!==app?`.dkApp[data-app="${app}"]`:sel;
/* the mail of the step; with another one open, the way back to the inbox */
const mailOr=(S,id)=>appOr(S,'mail',S.ui.mail===id?'.dkRead':S.ui.mail?'#mBack':`.dkMail[data-mail="${id}"]`);
const objOr=(S,obj,sel)=>S.ui.doc!==obj?`.dkObj[data-obj="${obj}"]`:sel;
const gi=(S,ids)=>{const g=grade4(S.c,S.ans).items;return ids.every(id=>(g.find(i=>i.id===id)||{}).ok)};
export const TOUR4=[
 {pane:'desk',tg:()=>'.dkScene',ck:['inv'],ti:P2('Welcome to the documents office','Bienvenido a la oficina de documentos'),what:P2('You are the new export documentation analyst. The goods are packed; their papers start here.','Eres el nuevo analista documental de exportaciones. La mercancía está empacada; sus papeles empiezan aquí.')},
 {pane:'desk',tg:S=>objOr(S,'pi','.memo'),ti:P2('The pro forma','La proforma'),what:P2('The deal the buyer accepted. The invoice copies it.','El trato que aceptó el comprador. La factura lo copia.'),todo:P2('Open the pro forma on your desk.','Abre la proforma en tu escritorio.'),done:S=>S.ui.doc==='pi'},
 {pane:'pc',tg:S=>mailOr(S,S.ui.seen.fwd?'agency':'fwd'),ti:P2('The drafts arrived','Llegaron los borradores'),what:P2('The forwarder and the customs agency want you to confirm their drafts.','El agente de carga y la agencia de aduanas quieren que confirmes sus borradores.'),todo:P2('Open both mails.','Abre los dos correos.'),done:S=>!!S.ui.seen.fwd&&!!S.ui.seen.agency},
 {pane:'pc',tg:S=>appOr(S,'inv','#in_invNo'),ti:P2('Invoice number and port','Número de factura y puerto'),what:S=>P2(`The last invoice was ${S.c.prevInv}: this one is ${S.c.invNo}. Port of entry: ${S.c.destPlace}.`,`La última factura fue ${S.c.prevInv}: esta es ${S.c.invNo}. Puerto de entrada: ${S.c.destPlace}.`),todo:P2('Type the invoice number and the port of entry.','Escribe el número de factura y el puerto de entrada.'),done:S=>gi(S,['invNo','port'])},
 {pane:'pc',tg:()=>'#in_desc',ti:P2('Description and HS','Descripción y subpartida'),what:S=>P2(`A clear description in English, like «Natural soap bars and creams, gift sets», and HS ${S.c.pi.hs}.`,`Una descripción clara en inglés, como «Natural soap bars and creams, gift sets», y la subpartida ${S.c.pi.hs}.`),todo:P2('Type the description and the HS.','Escribe la descripción y la subpartida.'),done:S=>gi(S,['desc','hs'])},
 {pane:'pc',tg:()=>'#in_qty',ti:P2('The deal','El trato'),what:S=>P2(`${S.c.qty} × ${S.c.pi.unitPrice} = ${S.c.pi.total}, CIP ${S.c.pi.place}, same payment terms.`,`${S.c.qty} × ${String(S.c.pi.unitPrice).replace('.',',')} = ${String(S.c.pi.total).replace('.',',')}, CIP ${S.c.pi.place}, la misma forma de pago.`),todo:P2('Fill quantity, unit price, total, Incoterm with its place and payment terms.','Llena cantidad, precio unitario, total, Incoterm con su lugar y forma de pago.'),done:S=>gi(S,['qtyunit','total','term','pay'])},
 {pane:'desk',tg:S=>objOr(S,'pl','.memo'),ti:P2('The packing list','La lista de empaque'),what:P2('Packages and weights come from here, as they were weighed.','Los bultos y pesos salen de aquí, como se pesaron.'),todo:P2('Open the packing list.','Abre la lista de empaque.'),done:S=>S.ui.doc==='pl'},
 {pane:'pc',tg:S=>appOr(S,'inv','#in_pallets'),ck:['split'],ti:P2('Packages, weights, freight and insurance','Bultos, pesos, flete y seguro'),what:S=>P2(`${S.c.pl.pallets} pallets, ${S.c.qty} boxes, net ${S.c.pl.net}, gross ${S.c.pl.gross}. CIP: freight ${S.c.pi.freight} and insurance ${S.c.pi.premium} apart.`,`${S.c.pl.pallets} estibas, ${S.c.qty} cajas, neto ${S.c.pl.net}, bruto ${S.c.pl.gross}. CIP: flete ${S.c.pi.freight} y seguro ${S.c.pi.premium} aparte.`),todo:P2('Fill packages, weights, freight, insurance and the value of the goods (total minus both).','Llena bultos, pesos, flete, seguro y el valor de la mercancía (total menos ambos).'),done:S=>gi(S,['pkgs','weights','split'])},
 {pane:'pc',tg:S=>appOr(S,'origin','.org'),ck:['origin'],ti:P2('The proof of origin','La prueba de origen'),what:S=>P2(`London, EUR ${S.c.eur}: up to EUR 6,000 the origin goes as a declaration on the invoice.`,`Londres, ${String(S.c.eur).replace('.',',')} euros: hasta 6.000 euros el origen va como declaración en la factura.`),todo:P2('Choose the invoice declaration.','Escoge la declaración en factura.'),done:S=>S.ans.origin==='invDecl'},
 {pane:'pc',tg:S=>appOr(S,'review','.draft'),ck:['review'],ti:P2('Review the drafts','Revisar los borradores'),what:S=>{const X=expected4(S.c);return P2(`Two values do not match: ${X.errs.map(k=>{const [d,f]=k.split('.');return LB(d,f)}).join(' and ')}. Find them.`,`Dos valores no cuadran: ${X.errs.map(k=>{const [d,f]=k.split('.');return LB(d,f)}).join(' y ')}. Encuéntralos.`)},todo:P2('Tap the two values that do not match.','Toca los dos valores que no cuadran.'),done:S=>expected4(S.c).errs.every(k=>(S.ans.flags||{})[k])&&Object.keys(S.ans.flags||{}).filter(k=>S.ans.flags[k]).length===expected4(S.c).errs.length},
 {pane:'pc',tg:S=>appOr(S,'send','.fixRow'),ti:P2('The right values','Los valores correctos'),what:S=>{const X=expected4(S.c);const x=X.errs.map(k=>{const [d,f]=k.split('.');return `${LB(d,f)}: ${dv(f,X.T[d][f])}`}).join(' · ');return P2(x,x)},todo:P2('Type each right value, then one sentence of your own in English about one of them: the document, the data, the right value, and «before you issue the final one». Send.','Escribe cada valor correcto y una frase tuya sobre una de las diferencias: el documento, el dato, el valor correcto y «antes de emitir el definitivo». Envía.'),done:S=>!!S.ans.sent&&gi(S,[...expected4(S.c).errs.map(k=>'fix:'+k),'note'])},
 {pane:'desk',tg:()=>'#tSeal',seal:true,ti:P2('Hand them over','Entregarlos'),what:P2('Stamp and hand over the documents. You will see your score and why, with its source.','Sella y entrega los documentos. Verás tu puntaje y por qué, con su fuente.'),todo:P2('Press the red stamp below.','Pulsa el sello rojo de abajo.'),done:S=>S.screen!=='desk'}];
function startTour4(S){startTour(S,{steps:TOUR4,concepts:CONCEPTS4,seal:()=>stage.seal(),sealReady:S=>desk.ready(S),sealLabel:P2('STAMP · HAND OVER DOCUMENTS','SELLAR · ENTREGAR DOCUMENTOS')})}

const GUIDE4={search:P2('Search: invoice, origin, EUR.1...','Buscar: factura, origen, EUR.1...'),concepts:CONCEPTS4,
 play:[{t:P2('Your job','Tu trabajo'),b:P2('You turn the pro forma into the commercial invoice, choose the proof of origin and check the drafts of the forwarder and the customs agency before they are final.','Conviertes la proforma en la factura comercial, escoges la prueba de origen y revisas los borradores del agente de carga y de la agencia de aduanas antes de que sean definitivos.')},
  {t:P2('Your desk','Tu escritorio'),b:P2('The accepted pro forma, the packing list, the agreements table (with today\'s rate) and the phone.','La proforma aceptada, la lista de empaque, la tabla de acuerdos (con la tasa de hoy) y el teléfono.')},
  {t:P2('Your computer','Tu computador'),b:P2('Mail, Commercial invoice, Proof of origin, Draft review and Corrections.','Correo, Factura comercial, Prueba de origen, Revisión de borradores y Correcciones.')}],
 steps:P2(['Read the two drafts.','Fill the invoice from the pro forma and the packing list.','Choose the proof of origin.','Check both drafts field by field; tap what does not match.','Write the right values and send the request; stamp.'],['Lee los dos borradores.','Llena la factura con la proforma y la lista de empaque.','Escoge la prueba de origen.','Revisa los dos borradores dato por dato; toca lo que no cuadre.','Escribe los valores correctos y envía la solicitud; sella.']),
 score:{inv:P2('40: number 2, port 4, description 5, HS 3, quantity and unit price 4, total 4, Incoterm with place 4, payment 2, packages 3, weights 4, freight and insurance apart (with the value of the goods) 5.','40: número 2, puerto 4, descripción 5, subpartida 3, cantidad y precio unitario 4, total 4, Incoterm con lugar 4, pago 2, bultos 3, pesos 4, flete y seguro aparte (con el valor de la mercancía) 5.'),origin:P2('15: the right proof for the destination, the value (Europe and UK) and the product (Japan).','15: la prueba correcta para el destino, el valor (Europa y Reino Unido) y el producto (Japón).'),review:P2('45: each real difference found 7 and corrected with the right value 4 (with more than three they share 33); your own line about one difference 6; the rest if there are no false alarms. With 4 or more false alarms the differences found and corrected do not count.','45: cada diferencia real encontrada 7 y corregida con el valor correcto 4 (con más de tres comparten 33); tu propia frase sobre una diferencia 6; el resto si no hay falsas alarmas. Con 4 o más falsas alarmas no cuentan las diferencias halladas ni corregidas.')},
 extra:{t:P2('Proofs of origin by destination','Pruebas de origen por destino'),html:()=>viewAgree({c:{rate:0.92}}).replace('<div class="dkPaper">','<div>')}};

const capt=t=>`<div style="font-family:'Jersey 20','Pixelify Sans',sans-serif;font-size:clamp(28px,5.2vw,50px);line-height:1;color:#f2b84b;text-shadow:0 4px 0 #0008;text-align:center">${t}</div>`;
export const CINE4={id:'chain4',scene:{title:P2('Stage 4 · Documents','Etapa 4 · Documentos'),shots:[
 {bg:'docs',music:'menu',cam:{from:[.62,0,-46],to:[.72,10,-46],dur:7},props:[{x:50,y:14,html:()=>capt(L('STAGE 4 · DOCUMENTS','ETAPA 4 · DOCUMENTOS'))}],
  lines:[{who:'narrator',t:P2('The goods are packed and waiting. Without their papers they do not move a metre.','La mercancía está empacada y esperando. Sin sus papeles no se mueve un metro.')}]},
 {bg:'docs',music:'menu',cam:{from:[.95,-50,-56],to:[1.1,-40,-60],dur:7},lines:[{who:'narrator',t:P2('One wrong digit on a draft and the cargo waits at the terminal, or the bank refuses to pay.','Un dígito equivocado en un borrador y la carga espera en la terminal, o el banco no paga.')}]},
 {bg:'docs',music:'menu',cam:{from:[.85,10,-20]},actors:[{id:'juan',char:'juan',x:200,to:{x:40},dur:2.4,pose:'hip',expr:'smile'}],
  lines:[{who:'juan',en:true,expr:'talk',pose:'point',t:P2('Our invoice and packing list are the truth. Every other paper must match them.','Nuestra factura y nuestra lista de empaque son la verdad. Todo otro papel debe cuadrar con ellas.')}]}]}};

/* the rule of the item, said with the paper that ruled in this case */
const poTitle=()=>L("The commercial invoice carries the deal of the buyer's purchase order: the pro forma went out with a mistake.",'La factura comercial lleva el trato de la orden de compra del comprador: la proforma salió con un error.');
function itemText(i,S){const x=itemText0(i,S);if(!x.title&&S.c.piBad&&['qtyunit','total','pay'].includes(i.id))x.title=poTitle();return x}
/* what the packing list said */
const lw=(c,es)=>{const l=listOf(c);return c.plBad?(es?`neto ${l.net??'—'} kg y bruto ${l.gross??'—'} kg`:`net ${l.net??'—'} kg and gross ${l.gross??'—'} kg`):`${l.gross} kg`};
function itemText0(i,S){const c=S.c,X=S.g.exp,a=S.ans,w=v=>L(`You wrote: <b>${esc(String(v??'')||'—')}</b>.`,`Escribiste: <b>${esc(String(v??'')||'—')}</b>.`);
 if(i.id==='invNo')return {what:w(a.invNo),right:L(`Next after ${c.prevInv}: <b>${c.invNo}</b>.`,`El siguiente de ${c.prevInv}: <b>${c.invNo}</b>.`)};
 if(i.id==='port')return {what:w(a.port),right:L(`<b>${esc(c.destPlace)}</b>.`,`<b>${esc(c.destPlace)}</b>.`)};
 if(i.id==='desc')return {what:w(a.desc),right:L(`A commercial description in English that names the goods${FRESH4(c.product)?' and says they are fresh':''}, e.g. «${esc(perfect4(c).desc)}».`,`Una descripción comercial en inglés que nombre la mercancía${FRESH4(c.product)?' y diga que es fresca':''}, p. ej. «${esc(perfect4(c).desc)}».`)};
 if(i.id==='hs')return X.hsBad?{title:L('Subheading of the goods','Subpartida de la mercancía'),what:w(a.hs),right:L(`The pro forma carried <b>${esc(c.pi.hs)}</b>, which is not these goods. The invoice takes <b>${esc(X.hs)}</b>, from the classification.`,`La proforma traía <b>${esc(c.pi.hs)}</b>, que no es esta mercancía. La factura lleva <b>${esc(X.hs)}</b>, de la clasificación.`)}:{what:w(a.hs),right:`HS <b>${esc(X.hs)}</b>.`};
 if(i.id==='qtyunit'||i.id==='total')return {what:w(i.got),right:L(`<b>${c.qty} × ${uf(X.unit,'en')}</b>, total <b>${money(X.total,'en')}</b> (${c.piBad?'purchase order':'final pro forma'}).`,`<b>${c.qty} × ${uf(X.unit,'es')}</b>, total <b>${money(X.total,'es')}</b> (${c.piBad?'orden de compra':'proforma final'}).`)};
 if(i.id==='term'){const ok=`<b>${esc(X.term)} ${esc(X.place)}</b>`;return X.placeBad?{title:L('Incoterm® with its right place','Incoterm® con su lugar correcto'),what:w(i.got),right:String(c.pi.place||'').trim()?L(`The pro forma carried <b>${esc(c.pi.place)}</b>, which is not the place of the deal. The invoice takes ${ok}, written in any of its forms.`,`La proforma traía <b>${esc(c.pi.place)}</b>, que no es el lugar del trato. La factura lleva ${ok}, escrito en cualquiera de sus formas.`):L(`The pro forma had no named place. The invoice takes ${ok}.`,`La proforma no traía lugar convenido. La factura lleva ${ok}.`)}:{what:w(i.got),right:ok+'.'}}
 if(i.id==='pay')return {right:esc(T(PAYMENTS2[X.pay]||P2('—','—')))};
 if(i.id==='pkgs')return {what:w(i.got),right:L(`${X.pallets} pallets, ${X.boxes} ${bx(c)[0]} (${c.plBad?weighP({})[0]:'packing list'}).`,`${X.pallets} estibas, ${X.boxes} ${bx(c)[1]} (${c.plBad?weighP({})[1]:'lista de empaque'}).`)};
 if(i.id==='weights')return {...(X.reweighed?{title:L('Weights of the invoice: the last weighing rules','Pesos de la factura: manda el último pesaje')}:{}),what:w(i.got),right:X.reweighed?L(`Net ${X.net} kg (${c.plBad?weighP({})[0]:'packing list'}), gross <b>${X.gross} kg</b> (${weighP(c)[0]}; the packing list said ${lw(c,0)}).`,`Neto ${X.net} kg (${c.plBad?weighP({})[1]:'lista de empaque'}), bruto <b>${X.gross} kg</b> (${weighP(c)[1]}; la lista de empaque decía ${lw(c,1)}).`):L(`Net ${X.net} kg, gross ${X.gross} kg (packing list).`,`Neto ${X.net} kg, bruto ${X.gross} kg (lista de empaque).`)};
 if(i.id==='split')return {what:w(i.got),right:X.split?L(`Goods <b>${money(X.goods,'en')}</b>, freight <b>${money(X.freight,'en')}</b>${inI(c)?`, insurance <b>${money(X.ins,'en')}</b>`:''}.`,`Mercancía <b>${money(X.goods,'es')}</b>, flete <b>${money(X.freight,'es')}</b>${inI(c)?`, seguro <b>${money(X.ins,'es')}</b>`:''}.`):L(c.pi.noF?`${c.pi.term}, but the agreed price did not include the freight: nothing to show apart.`:`${c.pi.term}: no freight or insurance to show apart.`,c.pi.noF?`${c.pi.term}, pero el precio acordado no incluía el flete: nada que mostrar aparte.`:`${c.pi.term}: sin flete ni seguro que mostrar aparte.`)};
 if(i.id==='origin')return {what:L(`You chose: <b>${esc(a.origin?T(ORIGIN4[a.origin]):'—')}</b>.`,`Escogiste: <b>${esc(a.origin?T(ORIGIN4[a.origin]):'—')}</b>.`),right:L(`Right: <b>${esc(T(ORIGIN4[X.origin]))}</b> (EUR ${c.eur}).`,`Correcto: <b>${esc(T(ORIGIN4[X.origin]))}</b> (${String(c.eur).replace('.',',')} euros).`)};
 if(i.id==='mid')return {title:inBags(c)?L('The repacked bag: the new gross weight','El saco reempacado: el peso bruto nuevo'):L('The repacked box: the new gross weight','La caja reempacada: el peso bruto nuevo'),what:L(`The warehouse weighed again (<b>${gw(c)} kg</b>) and the drafts still had the earlier weight. This one oversight covers the gross weight of both drafts${i.parts.includes('weights')?' and of your invoice':''}.`,`Bodega volvió a pesar (<b>${gw(c)} kg</b>) y los borradores seguían con el peso anterior. Este solo descuido abarca el peso bruto de los dos borradores${i.parts.includes('weights')?' y el de tu factura':''}.`)};
 if(i.id.startsWith('find:')||i.id.startsWith('fix:')){const [d,f]=i.field.split('.'),find=i.id.startsWith('find:'),want=esc(dv(f,i.want)),blank=!String(i.got??'').trim();
  return {title:esc(LBD(c,d,f)),what:i.noise?L('You had it, but with 4 or more false alarms it does not count: marking nearly everything is not reviewing.','La tenías, pero con 4 o más falsas alarmas no cuenta: marcar casi todo no es revisar.')
   :find?L(`The draft said <b>${esc(dv(f,i.got))}</b> and you did not mark it.`,`El borrador decía <b>${esc(dv(f,i.got))}</b> y no lo marcaste.`):blank?L('You did not write the right value.','No escribiste el valor correcto.'):L(`You wrote: <b>${esc(i.got)}</b>.`,`Escribiste: <b>${esc(i.got)}</b>.`),right:L(`Right value: <b>${want}</b>.`,`Valor correcto: <b>${want}</b>.`)}}
 if(i.id==='note'){const n=i.note||{},miss=[['words',P2('a full sentence (8 words or more)','una frase completa (8 palabras o más)')],['doc',P2('the document where the difference is (only that one)','el documento donde está la diferencia (solo ese)')],['data',P2('the data that is wrong','el dato que está mal')],['figure',P2('the right value, asked for clearly','el valor correcto, pedido con claridad')],['cond',P2('the condition: by when or before what','la condición: para cuándo o antes de qué')],['clear',P2('a polite, affirmative request','una petición afirmativa y respetuosa')]].filter(([k])=>!n[k]).map(x=>T(x[1]));
  const ex=esc(noteFor(c,elOf(S),i.about||noteKeys(c)[0]));
  return {title:L('Your own line about one correction','Tu propia frase sobre una corrección'),what:w(a.note),right:L(`Missing: ${miss.join(', ')}. For example: «${ex}»`,`Faltó: ${miss.join(', ')}. Por ejemplo: «${ex}»`)}}
 if(i.id==='alarms')return {what:a.sent?L(`False alarms: ${(i.got||[]).map(k=>{const [d,f]=k.split('.');return LB(d,f)}).join(', ')||'—'}.`,`Falsas alarmas: ${(i.got||[]).map(k=>{const [d,f]=k.split('.');return LB(d,f)}).join(', ')||'—'}.`):L('The request was not sent.','La solicitud no se envió.')};
 return {}}
function juanSays(g){const m=g.miss,no=id=>g.items.some(i=>i.id===id&&!i.ok),X=g.exp||{},hsBad=X.hsBad;
 if(g.score===100)return P2('Perfect. Every paper matches: the cargo and the money can move.','Perfecto. Todos los papeles cuadran: la carga y la plata pueden moverse.');
 if(g.items.some(i=>i.noise))return P2('Marking almost everything is not reviewing. Mark only what differs.','Marcar casi todo no es revisar. Marca solo lo que difiere.');
 if(hsBad&&no('hs'))return P2('The earlier paper had the wrong subheading. Classify the goods: the invoice takes the right one.','El papel anterior traía la subpartida errada. Clasifica la mercancía: la factura lleva la correcta.');
 if(m.includes('review'))return P2('Go field by field. Our invoice and packing list are the truth.','Ve dato por dato. Nuestra factura y nuestra lista de empaque son la verdad.');
 if(m.includes('origin'))return P2('Look at the destination first; then the value in euros for Europe, or the product for Japan.','Mira primero el destino; luego el valor en euros para Europa, o el producto para Japón.');
 if(m.includes('note'))return P2('Write the document, the data, the right value and by when. Then nobody has to ask you back.','Escribe el documento, el dato, el valor correcto y para cuándo. Así nadie tiene que volver a preguntarte.');
 if(m.includes('alarm'))return P2('Only real differences. A false alarm costs the forwarder a day.','Solo diferencias reales. Una falsa alarma le cuesta un día al agente.');
 if(X.placeBad&&no('term'))return P2('The place on the pro forma does not fit its Incoterm. Write the right one: our side for E and F terms, the destination for C and D.','El lugar de la proforma no corresponde a su Incoterm. Escribe el correcto: de nuestro lado en los términos E y F, el destino en los C y D.');
 if((m.includes('inv')||m.includes('pl'))&&(X.po||X.reweighed)){const d=X.po?P2("Copy the deal from the buyer's purchase order, not from the pro forma that went out wrong",'Copia el trato de la orden de compra del comprador, no de la proforma que salió con el error'):P2('Copy the deal from the final pro forma','Copia el trato de la proforma final'),w=X.reweighed?P2('the gross weight from the last weighing','el peso bruto del último pesaje'):P2('the weights from the packing list','los pesos de la lista de empaque');return P2(`${d[0]}, and ${w[0]}.`,`${d[1]}, y ${w[1]}.`)}
 if(m.includes('inv')||m.includes('pl'))return hsBad?P2('Take the deal from the agreed papers, the weights from the packing list and the subheading from the classification.','Toma el trato de los papeles acordados, los pesos de la lista de empaque y la subpartida de la clasificación.'):P2('Copy the deal from the final pro forma and the weights from the packing list.','Copia el trato de la proforma final y los pesos de la lista de empaque.');
 return P2('Good work. Read the details below and try another case.','Buen trabajo. Lee los detalles de abajo y prueba otro caso.')}
function reviewQ(rule,r){const Q={inv:{q:L('Which total goes on the invoice after a 4% discount on USD 10,000?','¿Qué total va en la factura después de 4 % de descuento sobre USD 10.000?'),o:['9,600.00','10,000.00','10,400.00'],a:0},
  port:{q:L('For a US buyer, the invoice must name…','Para un comprador de EE. UU., la factura debe nombrar…'),o:[L('The port of entry','El puerto de entrada'),L('Our bank','Nuestro banco'),L('The truck plate','La placa del camión')],a:0},
  desc:{q:L('Which description is clear enough?','¿Qué descripción es suficientemente clara?'),o:['Fresh cut roses, 80 boxes','Flowers','0603.11'],a:0},
  pl:{q:L('Where do the invoice weights come from?','¿De dónde salen los pesos de la factura?'),o:[L('The packing list','La lista de empaque'),L('The pro forma','La proforma'),L('An estimate','Un cálculo aproximado')],a:0},
  split:{q:L('A CIP invoice should show…','Una factura CIP debe mostrar…'),o:[L('Freight and insurance apart from the goods','El flete y el seguro aparte de la mercancía'),L('Only the total','Solo el total'),L('No price','Ningún precio')],a:0},
  origin:{q:L('Passion fruit (gulupa) to Tokyo. Proof of origin?','Gulupa a Tokio. ¿Prueba de origen?'),o:[L('GSP certificate (DIAN)','Certificado SGP (DIAN)'),'EUR.1','BSF459'],a:0},
  review:{q:L('Draft says 730 kg; packing list says 370 kg. You…','El borrador dice 730 kg; la lista de empaque, 370 kg. Tú…'),o:[L('Ask to amend it to 370 kg','Pides corregir a 370 kg'),L('Accept it','Lo aceptas'),L('Change the packing list','Cambias la lista de empaque')],a:0},
  note:{q:L('Which request can the forwarder act on?','¿Con cuál solicitud puede actuar el agente?'),o:['Please amend the gross weight on the air waybill to 370 kg before you issue it.','The weight is wrong, please check.','Fix the document.'],a:0},
  alarm:{q:L('Why avoid false alarms?','¿Por qué evitar falsas alarmas?'),o:[L('Each request costs a day','Cada solicitud cuesta un día'),L('They are illegal','Son ilegales'),L('They change the price','Cambian el precio')],a:0}}[rule];return Q?{rule,...Q}:null}
stage=makeStage({n:4,desk,genCase:genCase4,tourCase:tourCase4,demoCase:demoCase4,emptyAns:emptyAns4,grade:grade4,startTour:startTour4,MAX:MAX4,
 PARTS:[['inv',P2('Commercial invoice','Factura comercial')],['origin',P2('Proof of origin','Prueba de origen')],['review',P2('Draft review','Revisión de borradores')]],
 RULE:RULE4,WHY:WHY4,SRC:SRC4,RULE_SRC:RULE_SRC4,LATER:LATER4,LESSONS:LESSONS4,GLOSS:GLOSS4,itemText,juanSays,reviewQ,prOf:prOf4,
 slam:P2('DOCUMENTS HANDED OVER','DOCUMENTOS ENTREGADOS'),allRight:P2('Everything is right: invoice, proof of origin and drafts.','Todo está bien: factura, prueba de origen y borradores.'),
 inductPitch:P2('In the <b>induction</b> Juan shows you the job on a real order: the commercial invoice, the proof of origin and the review of the drafts. You do every step yourself (about 10 minutes).','En la <b>inducción</b> Juan te muestra el puesto sobre un pedido real: la factura comercial, la prueba de origen y la revisión de los borradores. Tú haces cada paso (unos 10 minutos).'),
 summary:S=>L(`Invoice ${S.c.invNo}`,`Factura ${S.c.invNo}`),
 handoffHTML:h=>`<p style="margin:6px 0">${L('Documents','Documentos')}: <b>${esc(h.invNo)}</b> · ${h.originOk?L('right proof of origin','prueba de origen correcta'):L('proof of origin to check','prueba de origen por revisar')} · ${h.draftsOk?L('drafts corrected','borradores corregidos'):L('drafts with differences','borradores con diferencias')}</p>`,
 BADGES:{clerk:['Clean invoice','Factura limpia','The whole invoice right','Toda la factura correcta','inv'],origin:['Origin expert','Experto en origen','The right proof of origin','La prueba de origen correcta','origin'],eagle:['Eagle eye','Ojo de águila','Every difference found and corrected','Toda diferencia encontrada y corregida','review']},
 badgeTests:{clerk:g=>g.parts.inv===MAX4.inv,origin:g=>g.parts.origin===MAX4.origin,eagle:g=>g.parts.review===MAX4.review},badgeNoun:P2('paperwork','Documentación'),css:CSS4,guide:GUIDE4,cine:CINE4});

export function narrationTexts4(){const es=[],en=[],keep=store.G.lang;
 for(const lg of ['en','es']){store.G.lang=lg;const out=lg==='es'?es:en,i=lg==='es'?1:0,c=tourCase4(),S={c,ui:{seen:{}},ans:emptyAns4()};
  for(const x of TOUR4){out.push(tourLine(S,x)[i]);const w=typeof x.what==='function'?x.what(S):x.what;out.push(w[i]+(x.done?' '+(lg==='es'?'':'Your turn: ')+x.todo[i]:''))}
  for(const k of Object.keys(CONCEPTS4)){const x=CONCEPTS4[k];out.push(lg==='es'?x[3]:x[0]+'. '+x[2])}
  for(const x of demoSteps(demoCase4()))out.push(x.t[i])}
 store.G.lang=keep;return {es,en}}
export const STAGE4=stage;
export {LESSONS4,TIPS4,CALL4,fwdMail,agencyMail};
