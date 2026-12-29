/* Cadena exportadora · Etapa 4 «Documentos» — lecciones con Juan, conceptos, palabras nuevas, pistas, llamadas,
   los correos del agente de carga y de la agencia de aduanas, y la solicitud de corrección. */
import {PRODUCTS2,DESTS2,BUYERS2} from './data.js';
import {PAYMENTS2 as PAY4} from '../stage02/data.js';
import {fmtDate,fmtDateEs} from '../stage0/cases.js';
import {hasF} from './cases.js';
/* coffee travels in bags: the papers never call them boxes */
export const inBags=c=>!PRODUCTS2[c.product].box;
const P2=(en,es)=>[en,es];

export const LESSONS4=[
 {t:P2('Your new job: the papers travel with the goods','Tu nuevo trabajo: los papeles viajan con la mercancía'),sub:P2('Export documentation analyst','Analista documental de exportaciones'),
  body:[['You are the new <b>Export Documentation Analyst</b> at Ruta Andina Export. The goods are sold and packed; now they need their papers. The first one is the <b>commercial invoice</b>.',
         'The invoice is born from the <b>pro forma</b>: same buyer, description, quantity, unit price, total, currency, Incoterm® with its place and payment terms. You add the invoice number, the port of entry, the marks, and the packages and weights of the <b>packing list</b>.',
         'When the price includes freight (CPT) or freight and insurance (CIP), show them <b>apart</b> from the value of the goods: customs at destination values the goods, not the trip.'],
        ['Eres el nuevo <b>analista documental de exportaciones</b> de Ruta Andina Export. La mercancía está vendida y empacada; ahora necesita sus papeles. El primero es la <b>factura comercial</b>.',
         'La factura nace de la <b>proforma</b>: el mismo comprador, descripción, cantidad, precio unitario, total, moneda, Incoterm® con su lugar y forma de pago. Tú agregas el número de factura, el puerto de llegada, las marcas, y los bultos y pesos de la <b>lista de empaque</b>.',
         'Cuando el precio incluye flete (CPT) o flete y seguro (CIP), se muestran <b>aparte</b> del valor de la mercancía: la aduana de destino valora la mercancía, no el viaje.']],
  phrase:'Please find attached the commercial invoice and the packing list.',
  q:P2('Where do the weights on the invoice come from?','¿De dónde salen los pesos de la factura?'),opts:[['From the packing list','From the pro forma','From the airline'],['De la lista de empaque','De la proforma','De la aerolínea']],a:0,
  why:P2('The packing list is the record of what was packed and weighed; the invoice repeats it.','La lista de empaque es el registro de lo que se empacó y pesó; la factura lo repite.'),terms:['commercial invoice','packing list','port of entry'],src:'pi'},
 {t:P2('The proof of origin','La prueba de origen'),sub:P2('Same goods, different paper by destination','La misma mercancía, distinto papel según el destino'),
  body:[['A trade agreement lowers the duty only if the buyer proves the origin. Each agreement has its own proof.',
         'To the <b>United States</b> (Trade Promotion Agreement): a certification made by the exporter, without DIAN. To <b>Canada</b>: the BSF459 certificate, signed by the exporter. To the <b>EU</b> and the <b>UK</b>: an origin declaration on the invoice up to EUR 6,000; above that, an EUR.1 through DIAN unless you are an approved exporter.',
         'To <b>Japan</b> there is no agreement in force (the negotiation was reactivated in August 2026), but Colombia is a beneficiary of Japan\'s <b>GSP</b>: the proof is the GSP certificate issued by DIAN, only for products with a GSP rate, such as passion fruit. Roses and green coffee already enter Japan free: there the certificate adds nothing.'],
        ['Un acuerdo comercial baja el arancel solo si el comprador prueba el origen. Cada acuerdo tiene su prueba.',
         'A <b>Estados Unidos</b> (Acuerdo de Promoción Comercial): una certificación hecha por el exportador, sin la DIAN. A <b>Canadá</b>: el certificado BSF459, firmado por el exportador. A la <b>UE</b> y al <b>Reino Unido</b>: una declaración de origen en la factura hasta 6.000 euros; por encima, un EUR.1 a través de la DIAN, salvo que seas exportador autorizado.',
         'A <b>Japón</b> no hay acuerdo vigente (la negociación se reactivó en agosto de 2026), pero Colombia es beneficiaria del <b>SGP</b> de Japón: la prueba es el certificado SGP que expide la DIAN, solo para productos con tarifa SGP, como la gulupa. Las rosas y el café verde ya entran libres a Japón: ahí el certificado no aporta nada.']],
  phrase:'The goods qualify as originating under the agreement.',
  q:P2('An order to Amsterdam for EUR 5,400. We are not an approved exporter. Which proof?','Un pedido a Ámsterdam por 5.400 euros. No somos exportador autorizado. ¿Qué prueba?'),opts:[['Origin declaration on the invoice','EUR.1 certificate','None'],['Declaración de origen en la factura','Certificado EUR.1','Ninguna']],a:0,
  why:P2('Up to EUR 6,000 any exporter can make the declaration on the invoice.','Hasta 6.000 euros cualquier exportador puede hacer la declaración en la factura.'),terms:['proof of origin','trade agreement','approved exporter'],src:'origin'},
 {t:P2('Checking other people\'s papers','Revisar los papeles de otros'),sub:P2('The same eye as in the booth','El mismo ojo de la caseta'),
  body:[['The forwarder sends the <b>draft air waybill</b> (or bill of lading) and the customs agency the <b>draft export declaration</b>. Before they are final, you check them <b>field by field</b> against your invoice and packing list.',
         'Typical mistakes: a weight with two digits swapped, one pallet more, the wrong consignee, another airport of the same city, the net weight copied from the gross, the value of the first quote instead of the final one.',
         'Flag only real differences and, for each one, write the correct value. A false alarm costs a day; a missed difference can hold the cargo.'],
        ['El agente de carga envía el <b>borrador de la guía aérea</b> (o del conocimiento de embarque) y la agencia de aduanas el <b>borrador de la declaración de exportación</b>. Antes de que sean finales, los revisas <b>dato por dato</b> contra tu factura y tu lista de empaque.',
         'Errores típicos: un peso con dos dígitos cambiados, una estiba de más, el consignatario equivocado, otro aeropuerto de la misma ciudad, el peso neto copiado del bruto, el valor de la primera cotización en vez del final.',
         'Marca solo las diferencias reales y, en cada una, escribe el valor correcto. Una falsa alarma cuesta un día; una diferencia que se escapa puede retener la carga.']],
  phrase:'Please amend the gross weight to 370 kg before issuing the final air waybill.',
  q:P2('The draft says gross 730 kg; the packing list says 370 kg. What do you do?','El borrador dice bruto 730 kg; la lista de empaque dice 370 kg. ¿Qué haces?'),opts:[['Flag it and ask for 370 kg','Accept it: the airline weighs anyway','Change the packing list to 730'],['Marcarlo y pedir 370 kg','Aceptarlo: la aerolínea pesa igual','Cambiar la lista de empaque a 730']],a:0,
  why:P2('The packing list is ours and was weighed; the draft must match it.','La lista de empaque es nuestra y se pesó; el borrador debe cuadrar con ella.'),terms:['air waybill','consignee','amend'],src:'job'}];

export const CONCEPTS4={
 inv:['Commercial invoice','Factura comercial','The pro forma made final: number, date, port of entry, marks, packages and weights added.','La proforma hecha definitiva: con número, fecha, puerto de llegada, marcas, bultos y pesos.'],
 split:['Freight and insurance apart','Flete y seguro aparte','In CPT and CIP the invoice shows freight and insurance separately from the goods.','En CPT y CIP la factura muestra el flete y el seguro aparte de la mercancía.'],
 origin:['Proof of origin','Prueba de origen','US self-certification, Canada BSF459, EU and UK invoice declaration up to EUR 6,000, GSP certificate (DIAN) for Japan if the product has a GSP rate.','EE. UU. autocertificación, Canadá BSF459, UE y Reino Unido declaración en factura hasta 6.000 euros, Japón certificado SGP (DIAN) si el producto tiene tarifa SGP.'],
 review:['Draft review','Revisión de borradores','Field by field against the invoice and the packing list; flag the real differences and give the right value.','Dato por dato contra la factura y la lista de empaque; marca las diferencias reales y da el valor correcto.']};

export const GLOSS4={
 'commercial invoice':['The seller\'s bill for the goods, used by customs and banks.','"Please find attached the commercial invoice."','Factura comercial: la cuenta del vendedor por la mercancía; la usan las aduanas y los bancos.'],
 'port of entry':['Where the goods enter the buyer\'s country.','"Port of entry: Miami (MIA)."','Puerto de entrada: por donde la mercancía entra al país del comprador.'],
 'proof of origin':['A document that shows where the goods come from, to get the agreement\'s duty.','"The proof of origin is on the invoice."','Prueba de origen: documento que muestra de dónde es la mercancía, para obtener el arancel del acuerdo.'],
 'air waybill':['The air transport document issued by the carrier or forwarder.','"Please send the draft air waybill."','Guía aérea: documento de transporte aéreo que emite el transportista o el agente.'],
 'consignee':['The party the goods are sent to.','"Consignee: Harbor Lane Produce LLC."','Consignatario: a quien se envía la mercancía.'],
 'amend':['To correct a document.','"Please amend the consignee."','Corregir (un documento).'],
 'approved exporter':['An exporter authorised by customs to declare origin on invoices of any value.','"We are not an approved exporter."','Exportador autorizado: exportador al que la aduana autoriza a declarar el origen en facturas de cualquier valor.']};

export const TIPS4={
 read:P2('Read the <b>mails</b>: the forwarder\'s and the customs agency\'s drafts are waiting.','Lee los <b>correos</b>: te esperan los borradores del agente de carga y de la agencia de aduanas.'),
 inv:P2('Fill the <b>commercial invoice</b> from the pro forma and the packing list on your desk.','Llena la <b>factura comercial</b> con la proforma y la lista de empaque de tu escritorio.'),
 origin:P2('Choose the <b>proof of origin</b> with the agreements table and the value in euros.','Escoge la <b>prueba de origen</b> con la tabla de acuerdos y el valor en euros.'),
 review:P2('In <b>Draft review</b>, tap every value that does not match and write the right one.','En <b>Revisión de borradores</b>, toca cada valor que no cuadre y escribe el correcto.'),
 send:P2('Write your own line about one difference (document, data, right value, by when) and send the request.','Escribe tu propia frase sobre una diferencia (documento, dato, valor correcto, para cuándo) y envía la solicitud.'),
 done:P2('All set: stamp and hand over the documents.','Todo listo: sella y entrega los documentos.')};
export const CALL4={
 read:P2('Two drafts arrived: the forwarder\'s and the customs agency\'s. Do the invoice first; then check them against it.','Llegaron dos borradores: el del agente y el de la agencia. Haz primero la factura; luego revísalos contra ella.'),
 inv:P2('Copy the deal from the pro forma, not the first quote. Packages and weights come from the packing list. In CPT or CIP, freight and insurance go apart.','Copia el trato de la proforma, no la primera cotización. Bultos y pesos salen de la lista de empaque. En CPT o CIP, el flete y el seguro van aparte.'),
 origin:P2('United States: our own certification. Canada: BSF459. Europe or the UK: up to 6,000 euros on the invoice, above that EUR.1. Japan: the GSP certificate from DIAN, only if the product has a GSP rate; if it enters free, none.','Estados Unidos: nuestra propia certificación. Canadá: BSF459. Europa o Reino Unido: hasta 6.000 euros en la factura, por encima EUR.1. Japón: el certificado SGP de la DIAN, solo si el producto tiene tarifa SGP; si entra libre, ninguna.'),
 review:P2('Go field by field. Weights with swapped digits, an extra pallet, another airport, the net copied from the gross: those are the usual ones.','Ve dato por dato. Pesos con dígitos cambiados, una estiba de más, otro aeropuerto, el neto copiado del bruto: esos son los de siempre.'),
 send:P2('For each difference, the right value. Then one sentence of your own about one of them: which document, what data, the right value, and before what. Then send.','Para cada diferencia, el valor correcto. Luego una frase tuya sobre una de ellas: qué documento, qué dato, el valor correcto y antes de qué. Luego envía.'),
 done:P2('Everything looks right. Stamp it.','Todo se ve bien. Séllalo.')};

/* what each earlier mistake changes in this case, told as it happens here */
export function inheritText4(x,c){const split=hasF(c.pi.term);
 const rate=split?P2('The offer stayed open and the freight went up meanwhile: the total is kept, and the invoice and the declaration show the new freight (see the forwarder\'s mail).','La oferta quedó abierta y el flete subió entretanto: el total se respeta, y la factura y la declaración muestran el flete nuevo (mira el correo del agente).')
  :P2('The offer stayed open and there is a newer price list: this order is still invoiced at '+(c.piBad?'the purchase order':'the pro forma')+' (see the sales mail).','La oferta quedó abierta y ya hay una lista de precios nueva: este pedido se factura igual con '+(c.piBad?'la orden de compra':'la proforma')+' (mira el correo de ventas).');
 return {longValid:rate,noValid:rate,
  sig:P2('With the digital signature not in order, the agency typed our data by hand: check the exporter and NIT of the declaration.','Sin la firma digital en regla, la agencia digitó nuestros datos a mano: revisa el exportador y el NIT de la declaración.'),
  ica:P2('Without the ICA registrations in order, the forwarder pre-booked from an early count of '+(inBags(c)?'bags':'boxes')+': check the goods line of the transport draft.','Sin los registros ICA en regla, el agente reservó con un conteo preliminar de '+(inBags(c)?'sacos':'cajas')+': revisa la línea de mercancía del borrador de transporte.'),
  piDiff:P2('The pro forma that went out has a wrong figure: invoice what the buyer\'s purchase order says (see the mail).','La proforma que salió tiene un dato errado: factura lo que dice la orden de compra del comprador (mira el correo).'),
  weight:P2('The packing list did not match the scale: the terminal weighed again and that ticket rules (see the mail).','La lista de empaque no cuadró con la báscula: la terminal volvió a pesar y manda ese tiquete (mira el correo).')}[x.k]}

/* the mails that only some cases have: the change mid-shift and what earlier mistakes bring */
export function extraMails4(c,lg,midOn){const es=lg==='es',o=[],m=(id,from,sub,time,body)=>o.push({id,from,sub,time,body}),n=v=>money4(v,lg),up=v=>Number(v).toLocaleString(lg==='es'?'es-CO':'en-US',{minimumFractionDigits:2,maximumFractionDigits:4}),bag=inBags(c),k=c.inhKeys||[],split=hasF(c.pi.term);
 if(c.piBad)m('po',BUYERS2.find(b=>b.id===c.buyer).co,(es?'Orden de compra · ':'Purchase order · ')+c.po,'08:40',es?`Esta es nuestra orden de compra ${c.po}, con lo acordado. La proforma que recibimos traía datos errados.\n\nCantidad: ${c.qty}\nPrecio unitario: USD ${up(c.pi.unitPrice)}\nTotal: USD ${n(c.pi.total)}\nPago: ${PAY4[c.pi.pay][1]}`:`Here is our purchase order ${c.po} with what we agreed. The pro forma we received had wrong figures.\n\nQuantity: ${c.qty}\nUnit price: USD ${up(c.pi.unitPrice)}\nTotal: USD ${n(c.pi.total)}\nPayment: ${PAY4[c.pi.pay][0]}`);
 if(k.includes('longValid')||k.includes('noValid')){if(split)m('rate','Andrea Gómez · Carga Andina Logística',(es?'Flete actualizado · ':'Updated freight · ')+c.po,'08:50',es?`Desde que se envió la oferta el flete subió. El flete contratado para este pedido es USD ${n(c.pi.freight)} (no USD ${n(c.pi.oldFreight)}).`:`Freight has gone up since the offer was sent. The freight booked for this order is USD ${n(c.pi.freight)} (not USD ${n(c.pi.oldFreight)}).`);
  else m('rate',es?'Ventas · Ruta Andina':'Sales · Ruta Andina',es?'Nueva lista de precios':'New price list','08:50',es?`La lista nueva daría USD ${n(c.newList)} por este pedido. Rige solo para ofertas nuevas: ${c.po} ya fue aceptado y se factura con su ${c.piBad?'orden de compra':'proforma'}.`:`The new list would give USD ${n(c.newList)} for this order. It applies to new offers only: ${c.po} is already accepted and is invoiced at its ${c.piBad?'purchase order':'pro forma'}.`)}
 if(c.weighed!=null)m('scale',es?'Terminal de carga':'Cargo terminal',(es?'Tiquete de báscula certificado · ':'Certified scale ticket · ')+c.po,'08:55',es?`Pesamos de nuevo la carga del pedido ${c.po}. Peso bruto: ${c.weighed} kg. La lista de empaque (${c.pl.gross} kg) no corresponde.`:`We weighed the cargo of order ${c.po} again. Gross weight: ${c.weighed} kg. The packing list (${c.pl.gross} kg) does not correspond.`);
 if(c.mid&&midOn)m('wh',es?'Bodega y empaque':'Warehouse and packing',(es?`¡Cambio! ${bag?'Un saco reempacado':'Una caja reempacada'} · `:`Change! One ${bag?'bag':'box'} repacked · `)+c.po,'10:20',es?`${bag?`Un saco del pedido ${c.po} llegó húmedo y lo reempacamos. Las estibas y los sacos`:`Una caja del pedido ${c.po} llegó húmeda y la reempacamos. Las estibas y las cajas`} no cambian, pero el peso bruto total ahora es ${c.mid.gross} kg (volvimos a pesar). Los borradores se hicieron antes de este cambio.`:`One ${bag?'bag':'box'} of order ${c.po} got damp and we repacked it. Pallets and ${bag?'bags':'boxes'} do not change, but the total gross weight is now ${c.mid.gross} kg (weighed again). The drafts were typed before this change.`);
 return o}
const money4=(v,lg)=>Number(v).toLocaleString(lg==='es'?'es-CO':'en-US',{minimumFractionDigits:2,maximumFractionDigits:2});

export function fwdMail(c,lg){const es=lg==='es';return es?`Buen día:\n\nAdjunto el borrador ${c.mode==='air'?'de la guía aérea':'del conocimiento de embarque'} del pedido ${c.po}. Por favor revísenlo y confírmenlo antes de las 3 p. m. para emitir el definitivo.\n\nSaludos,\nAndrea Gómez\nCarga Andina Logística`
 :`Good morning,\n\nAttached is the draft ${c.mode==='air'?'air waybill':'bill of lading'} for order ${c.po}. Please check it and confirm before 3 p.m. so we can issue the final one.\n\nRegards,\nAndrea Gómez\nCarga Andina Logística`}
export function agencyMail(c,lg){const es=lg==='es';return es?`Buenos días:\n\nLes enviamos el borrador de la declaración de exportación del pedido ${c.po} con los datos que tenemos. Por favor confirmen o corrijan.\n\nCordialmente,\nMauricio Peña\nAgencia de Aduanas Altiplano`
 :`Good morning,\n\nPlease find the draft export declaration for order ${c.po} with the data we have. Please confirm or correct it.\n\nBest regards,\nMauricio Peña\nAltiplano Customs Agency`}
export function fixMailText(c,a,lb,lg){const es=lg==='es',keys=Object.keys(a.flags||{}).filter(k=>a.flags[k]);if(!keys.length)return '';
 const lines=keys.map(k=>{const [d,f]=k.split('.');return `• ${lb(d,f)}: ${String((a.fix||{})[k]||'…')}`});
 return (es?`Buen día:\n\nPor favor corrijan en los borradores del pedido ${c.po}:\n\n`:`Good morning,\n\nPlease amend the following in the drafts for order ${c.po}:\n\n`)+lines.join('\n')+(es?'\n\nEl resto está correcto. Gracias.\n\nRuta Andina Export S.A.S.':'\n\nEverything else is correct. Thank you.\n\nRuta Andina Export S.A.S.')}
