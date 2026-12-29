/* Cadena exportadora · Etapa 2 «Negociación y venta» — las lecciones con Juan, los conceptos de la inducción, las
   palabras nuevas, las pistas de cada paso, las llamadas a Juan y los correos del comprador (RFQ y contraoferta). */
import {PRODUCTS2,DESTS2,BUYERS2,PROFILES2,POLICY2,WANTS2,TERM_NAME,termsOk} from './data.js';
import {prices,shuf} from './cases.js';
import {fmtDate,fmtDateEs} from '../stage0/cases.js';
import {ownText} from './own.js';
const we=co=>co.replace(/\.$/,'');
const P2=(en,es)=>[en,es];
const usd=(n,lg)=>'USD '+n.toLocaleString(lg==='es'?'es-CO':'en-US',{minimumFractionDigits:2,maximumFractionDigits:2});

export const LESSONS2=[
 {t:P2('Your new job: selling abroad without losing money','Tu nuevo trabajo: vender afuera sin perder plata'),sub:P2('International sales executive','Ejecutivo de ventas internacionales'),
  body:[['You are the new <b>International Sales Executive</b> at Ruta Andina Export. Buyers write asking for a quote (an <b>RFQ</b>). Your job: a price that wins the sale <b>and</b> keeps the margin the company needs.',
         'A quote is built in steps. First the product price with the margin: <b>price = cost ÷ (1 − margin)</b>. A 25% margin on a cost of 100 is 133.33, not 125: the margin is measured on the price, not on the cost.',
         'Then the logistics costs are added on top, step by step, depending on how far we deliver: inland transport and export clearance (<b>FCA</b>), the main freight (<b>CPT</b>) and the insurance (<b>CIP</b>).'],
        ['Eres el nuevo <b>ejecutivo de ventas internacionales</b> de Ruta Andina Export. Los compradores escriben pidiendo cotización (un <b>RFQ</b>). Tu trabajo: un precio que gane la venta <b>y</b> mantenga el margen que la empresa necesita.',
         'Una cotización se arma por escalones. Primero el precio del producto con el margen: <b>precio = costo ÷ (1 − margen)</b>. Un margen de 25 % sobre un costo de 100 es 133,33, no 125: el margen se mide sobre el precio, no sobre el costo.',
         'Luego se suman encima los costos logísticos, escalón por escalón, según hasta dónde entregamos: transporte interno y despacho de exportación (<b>FCA</b>), el flete principal (<b>CPT</b>) y el seguro (<b>CIP</b>).']],
  phrase:'Please find attached our quotation, valid for 30 days.',
  q:P2('The product costs USD 3,000 and the target margin is 25%. What is the product price?','El producto cuesta USD 3.000 y el margen objetivo es 25 %. ¿Cuál es el precio del producto?'),
  opts:[['USD 4,000.00','USD 3,750.00','USD 3,025.00'],['USD 4.000,00','USD 3.750,00','USD 3.025,00']],a:0,
  why:P2('3,000 ÷ (1 − 0.25) = 4,000. Of those 4,000, 1,000 is margin: exactly 25% of the price. 3,750 would be a 20% margin.','3.000 ÷ (1 − 0,25) = 4.000. De esos 4.000, 1.000 son margen: exactamente el 25 % del precio. 3.750 sería un margen de 20 %.'),
  terms:['RFQ','quotation','margin'],src:'policy'},
 {t:P2('Incoterms® 2020: the right rule and its place','Incoterms® 2020: la regla correcta y su lugar'),sub:P2('Who pays what, and where the risk passes','Quién paga qué y dónde pasa el riesgo'),
  body:[['The ICC publishes 11 rules. Seven work for <b>any mode</b> of transport (EXW, FCA, CPT, CIP, DAP, DPU, DDP). Four are for <b>sea and inland waterway</b> only (FAS, FOB, CFR, CIF).',
         'Many buyers ask for «FOB» out of habit, even when the cargo flies or goes in a container. By air the right rule is <b>FCA</b> (price at origin), <b>CPT</b> (freight paid) or <b>CIP</b> (freight and insurance paid). In a container too: the box is handed over at the terminal before it is on board, so the ICC says FOB, CFR and CIF are not appropriate. A good executive corrects it politely.',
         'Every rule needs its <b>named place</b>: «FCA Bogotá, El Dorado Airport, Incoterms® 2020» or «CPT Miami (MIA), Incoterms® 2020». In CIP the seller insures with clauses (A) for at least 110% of the price; in CIF the minimum is clauses (C).'],
        ['La ICC publica 11 reglas. Siete sirven para <b>cualquier medio</b> de transporte (EXW, FCA, CPT, CIP, DAP, DPU, DDP). Cuatro son solo para transporte <b>marítimo y fluvial</b> (FAS, FOB, CFR, CIF).',
         'Muchos compradores piden «FOB» por costumbre, aunque la carga vuele o vaya en contenedor. Por avión la regla correcta es <b>FCA</b> (precio en origen), <b>CPT</b> (flete pagado) o <b>CIP</b> (flete y seguro pagados). En contenedor también: la caja se entrega en el terminal antes de estar a bordo, y la ICC dice que FOB, CFR y CIF no son apropiadas. Un buen ejecutivo lo corrige con cortesía.',
         'Toda regla necesita su <b>lugar convenido</b>: «FCA Bogotá, Aeropuerto El Dorado, Incoterms® 2020» o «CPT Miami (MIA), Incoterms® 2020». En CIP el vendedor asegura con cláusulas A por al menos el 110 % del precio; en CIF el mínimo son las cláusulas C.']],
  phrase:'As the goods travel by air, we quote FCA Bogotá instead of FOB.',
  q:P2('A buyer asks for «FOB Bogotá» for roses that will fly to Miami, and wants to arrange the flight himself. Which rule do you quote?','Un comprador pide «FOB Bogotá» para rosas que volarán a Miami, y quiere contratar él el vuelo. ¿Qué regla cotizas?'),
  opts:[['FCA Bogotá, El Dorado Airport','FOB Bogotá, as he asked','CIF Miami'],['FCA Bogotá, Aeropuerto El Dorado','FOB Bogotá, como lo pidió','CIF Miami']],a:0,
  why:P2('FOB is for ships. Price at origin with the buyer arranging the main carriage, by air: FCA, with the airport as named place.','FOB es para barcos. Precio en origen con el comprador contratando el transporte principal, por avión: FCA, con el aeropuerto como lugar convenido.'),
  terms:['Incoterms','named place','chargeable weight'],src:'icc'},
 {t:P2('Payment terms and the counter-offer','Formas de pago y la contraoferta'),sub:P2('Close the sale, keep the money','Cerrar la venta y cuidar la plata'),
  body:[['Payment terms go from safest to riskiest for the exporter: <b>cash in advance</b>, <b>letter of credit</b>, <b>documentary collection</b> and <b>open account</b>. The company policy says which ones each buyer profile can get.',
         'When the buyer answers «we accept if you give us 8% off», that is not an acceptance: a reply that changes the terms is a <b>counter-offer</b> (CISG art. 19, in force in Colombia by Law 518 of 1999).',
         'Before answering, calculate the <b>maximum discount</b> that keeps the minimum margin. Never give a discount for nothing: ask for something in return (a bigger advance, a bigger order). If the request breaks the floor, offer the most you can or say no.'],
        ['Las formas de pago van de la más segura a la más riesgosa para el exportador: <b>pago anticipado</b>, <b>carta de crédito</b>, <b>cobranza documentaria</b> y <b>cuenta abierta</b>. La política de la empresa dice cuáles puede recibir cada perfil de comprador.',
         'Cuando el comprador responde «aceptamos si nos dan 8 % de descuento», eso no es una aceptación: una respuesta que cambia las condiciones es una <b>contraoferta</b> (CISG art. 19, vigente en Colombia por la Ley 518 de 1999).',
         'Antes de responder, calcula el <b>descuento máximo</b> que mantiene el margen mínimo. Nunca des un descuento a cambio de nada: pide algo (más anticipo, un pedido mayor). Si lo pedido rompe el piso, ofrece lo máximo que puedes o di que no.']],
  phrase:'We can offer 4% if you increase the advance payment to 50%.',
  q:P2('A new buyer with no history asks for open account at 90 days for a USD 8,000 order. What does the policy allow?','Un comprador nuevo, sin historial, pide cuenta abierta a 90 días para un pedido de USD 8.000. ¿Qué permite la política?'),
  opts:[['Cash in advance: 30% now, 70% before shipment','Open account at 90 days','Open account at 30 days'],['Pago anticipado: 30 % ya, 70 % antes del embarque','Cuenta abierta a 90 días','Cuenta abierta a 30 días']],a:0,
  why:P2('Open account is the riskiest term for the exporter. With a new buyer and a small order, the policy asks for cash in advance.','La cuenta abierta es la forma más riesgosa para el exportador. Con un comprador nuevo y un pedido pequeño, la política pide pago anticipado.'),
  terms:['payment terms','counter-offer','pro forma invoice'],src:'pay'}];

export const CONCEPTS2={
 rfq:['RFQ','RFQ (solicitud de cotización)','Request for quotation: the buyer asks for price and terms for a product, quantity and destination.','Solicitud de cotización: el comprador pide precio y condiciones para un producto, una cantidad y un destino.'],
 ladder:['Price ladder','Escalera de precios','EXW price with margin → + inland and export costs = FCA → + main freight = CPT → + insurance = CIP.','Precio EXW con margen → + transporte interno y gastos de exportación = FCA → + flete principal = CPT → + seguro = CIP.'],
 margin:['Margin on price','Margen sobre el precio','Price = cost ÷ (1 − margin). It is not the same as adding a % to the cost.','Precio = costo ÷ (1 − margen). No es lo mismo que sumarle un % al costo.'],
 incoterm:['Incoterms® 2020','Incoterms® 2020','ICC rules on who pays each cost and where the risk passes. Four are only for sea: FAS, FOB, CFR, CIF.','Reglas de la ICC sobre quién paga cada costo y dónde pasa el riesgo. Cuatro son solo para barco: FAS, FOB, CFR, CIF.'],
 chargeable:['Chargeable weight','Peso cobrable','The higher of gross weight and volumetric weight (L × W × H in cm ÷ 6,000). Air freight is charged on it.','El mayor entre el peso bruto y el volumétrico (largo × ancho × alto en cm ÷ 6.000). El flete aéreo se cobra sobre él.'],
 cipIns:['Insurance in CIP','Seguro en CIP','Clauses (A), at least 110% of the price. Premium = rate × 110% × CIP, so CIP = CPT ÷ (1 − 1.1 × rate).','Cláusulas A, al menos el 110 % del precio. Prima = tasa × 110 % × CIP, así que CIP = CPT ÷ (1 − 1,1 × tasa).'],
 pay:['Payment terms','Formas de pago','From safest to riskiest for the exporter: cash in advance, letter of credit, documentary collection, open account.','De la más segura a la más riesgosa para el exportador: pago anticipado, carta de crédito, cobranza documentaria, cuenta abierta.'],
 counter:['Counter-offer','Contraoferta','A reply that accepts but changes the terms is a rejection plus a new offer (CISG art. 19).','Una respuesta que acepta pero cambia las condiciones es un rechazo más una oferta nueva (CISG art. 19).'],
 pi:['Pro forma invoice','Factura proforma','The quote in invoice form, with validity. Once accepted it becomes the commercial invoice.','La cotización en forma de factura, con validez. Cuando se acepta se vuelve la factura comercial.']};

export const GLOSS2={
 'RFQ':['Request for quotation: a buyer asks for price and terms.','"We received an RFQ for 300 boxes."','RFQ: solicitud de cotización; el comprador pide precio y condiciones.'],
 'quotation':['A formal offer with price, terms and validity.','"Please find attached our quotation."','Cotización: oferta formal con precio, condiciones y validez.'],
 'margin':['The part of the price that is profit: (price − cost) ÷ price.','"Our target margin is 25%."','Margen: la parte del precio que es ganancia: (precio − costo) ÷ precio.'],
 'named place':['The place written after the Incoterm that fixes delivery or the destination of the freight.','"FCA Bogotá, El Dorado Airport, Incoterms 2020."','Lugar convenido: el lugar que va después del Incoterm y fija la entrega o el destino del flete.'],
 'payment terms':['How and when the buyer pays: advance, letter of credit, collection, open account.','"Our payment terms are 30% in advance."','Forma de pago: cómo y cuándo paga el comprador: anticipo, carta de crédito, cobranza, cuenta abierta.'],
 'counter-offer':['A reply that changes the terms of an offer; it is a new offer.','"Thank you for your counter-offer."','Contraoferta: respuesta que cambia las condiciones de una oferta; es una oferta nueva.'],
 'pro forma invoice':['A quotation in invoice form, sent before shipment.','"We will send the pro forma invoice today."','Factura proforma: cotización en forma de factura, enviada antes del embarque.'],
 'lead time':['Time from the order to the shipment.','"Our lead time is 10 days."','Tiempo de entrega: tiempo entre el pedido y el despacho.'],
 'subject to confirmation':['An offer that can still change until confirmed.','"Freight rates are subject to confirmation."','Sujeto a confirmación: una oferta que todavía puede cambiar hasta que se confirme.']};

export const TIPS2={
 read:P2('A buyer wrote asking for a quote. Read the RFQ in the <b>mail</b>: product, quantity, destination, how far we deliver and what they ask to pay.','Un comprador escribió pidiendo cotización. Lee el RFQ en el <b>correo</b>: producto, cantidad, destino, hasta dónde entregamos y cómo pide pagar.'),
 term:P2('Choose the <b>Incoterm and its place</b> in the quote sheet. Check the transport mode first: some rules are only for ships.','Escoge el <b>Incoterm y su lugar</b> en la hoja de cotización. Revisa primero el medio de transporte: algunas reglas son solo para barco.'),
 cost:P2('Fill the <b>cost sheet</b> step by step: the product price with the margin, then the logistics on top. The forwarder\'s rate is on the phone notes.','Llena la <b>hoja de costos</b> escalón por escalón: el precio del producto con el margen y luego la logística encima. La tarifa del agente de carga está en las notas del teléfono.'),
 pay:P2('Open the buyer\'s <b>credit file</b> and the policy memo: which payment terms can this profile get for this amount?','Abre la <b>ficha de crédito</b> del comprador y el memo de política: ¿qué formas de pago puede recibir este perfil por este monto?'),
 counter:P2('The buyer answered with a discount request. Calculate the <b>maximum discount</b> that keeps the minimum margin, and decide.','El comprador respondió pidiendo descuento. Calcula el <b>descuento máximo</b> que mantiene el margen mínimo y decide.'),
 reply:P2('Write the <b>reply</b>: a courteous tone, your position with the figure, what you ask in return, the lead time and the validity.','Escribe la <b>respuesta</b>: un tono cortés, tu posición con la cifra, lo que pides a cambio, el plazo de despacho y la validez.'),
 pi:P2('Last: the <b>pro forma invoice</b> with exactly what was agreed, the validity and the payment term.','Último: la <b>factura proforma</b> con exactamente lo acordado, la validez y la forma de pago.'),
 done:P2('All set: stamp and send the pro forma.','Todo listo: sella y envía la proforma.')};
export const CALL2={
 read:P2('The RFQ is in your mail. Look for four things: product and quantity, destination, how far we deliver, and the payment they ask for.','El RFQ está en tu correo. Busca cuatro cosas: producto y cantidad, destino, hasta dónde entregamos y la forma de pago que piden.'),
 term:P2('First the transport mode. FOB, CFR and CIF are for ships only, and the ICC advises against them for containers. So by air or in a container: price at origin is FCA; freight paid is CPT; freight and insurance paid is CIP.','Primero el medio. FOB, CFR y CIF son solo para barcos, y la ICC desaconseja usarlas con contenedores. Así que por avión o en contenedor: precio en origen es FCA; flete pagado es CPT; flete y seguro pagados es CIP.'),
 cost:P2('Product price = cost ÷ 0.75 for our 25% margin. FCA adds the truck and the export costs. Freight: kilos by the chargeable weight times the rate.','Precio del producto = costo ÷ 0,75 por nuestro margen de 25 %. FCA suma el camión y los gastos de exportación. Flete: los kilos por peso cobrable por la tarifa.'),
 pay:P2('Our memo has the matrix: new buyer, advance; late payer, collection or letter of credit; good payer, open account at 30 days with insurance. Above USD 20,000 it gets stricter.','Nuestro memo tiene la matriz: comprador nuevo, anticipo; mal pagador, cobranza o carta de crédito; buen pagador, cuenta abierta a 30 días con seguro. Por encima de USD 20.000 es más estricta.'),
 counter:P2('The floor is the price that still leaves 15% margin on the product: cost ÷ 0.85. The room you have is the product price minus that floor, as a % of the total quote.','El piso es el precio que todavía deja 15 % de margen en el producto: costo ÷ 0,85. El espacio que tienes es el precio del producto menos ese piso, como % de la cotización total.'),
 reply:P2('Thank them without giving in, give your position with the figure, ask for something that fits the payment term if you give anything, state the lead time from your phone notes and set the validity: 30 days.','Agradece sin rendirte, da tu posición con la cifra, pide algo que cuadre con la forma de pago si cedes algo, di el plazo de despacho de tus notas y fija la validez: 30 días.'),
 pi:P2('The pro forma carries the final price after the negotiation, not the first quote. Unit price times quantity must give the total.','La proforma lleva el precio final después de la negociación, no la primera cotización. El precio unitario por la cantidad debe dar el total.'),
 done:P2('Everything looks right. Stamp it and send it.','Todo se ve bien. Séllala y envíala.')};

/* the buyer's emails: always in English in the mixed mode, in Spanish when the whole game is in Spanish */
const askPayT={oa30:P2('open account at 30 days','cuenta abierta a 30 días'),oa60:P2('open account at 60 days','cuenta abierta a 60 días'),oa90:P2('open account at 90 days','cuenta abierta a 90 días')};
const wantLine=(c,es)=>{const D=DESTS2[c.dest];if(c.want==='origin')return es?`Necesitamos un precio ${c.askTerm} ${c.mode==='air'?'Bogotá':c.portName}; nuestro agente de carga recoge.`:`We need a price ${c.askTerm} ${c.mode==='air'?'Bogota':c.portName}; our forwarder will collect.`;
 if(c.want==='freight')return es?`Por favor coticen ${c.askTerm} ${c.destPlace}, flete pagado; nosotros aseguramos la carga.`:`Please quote ${c.askTerm} ${c.destPlace}, freight paid; we insure the cargo ourselves.`;
 return es?`Por favor coticen ${c.askTerm} ${c.destPlace}, con flete y seguro incluidos.`:`Please quote ${c.askTerm} ${c.destPlace}, freight and insurance included.`};
export function rfqMail(c,lg){const B=BUYERS2.find(b=>b.id===c.buyer),P=PRODUCTS2[c.product],es=lg==='es',u=P.unit[es?1:0];
 const open={brief:es?'Hola:':'Hi,',warm:es?`Hola, espero que estén muy bien en Colombia.`:`Hello, I hope all is well in Colombia.`,formal:es?'Estimados señores:':'Dear Sirs,',direct:es?'Buen día:':'Good morning,',tough:es?'Hola:':'Hi,'}[B.style];
 return es?`${open}\n\nSomos ${we(B.co)}. Queremos cotizar ${c.qty} ${u} de ${P.name[1].toLowerCase()}, despacho alrededor del ${fmtDateEs(c.ship)}, destino ${c.destPlace}.\n\n${wantLine(c,true)}\nPago: preferimos ${askPayT[c.askPay][1]}.\nComparamos varios proveedores y, al recibir su cotización, podemos negociar antes de hacer el pedido.\n\nPor favor indiquen su tiempo de entrega (lead time), la forma de pago y la validez de la oferta.\n\n¿Nos envían su mejor precio, por favor?\n\nSaludos,\n${B.name}\n${B.co}`
  :`${open}\n\nWe are ${we(B.co)}. We would like a quote for ${c.qty} ${u} of ${P.name[0].toLowerCase()}, shipment around ${fmtDate(c.ship)}, destination ${c.destPlace}.\n\n${wantLine(c,false)}\nPayment: we prefer ${askPayT[c.askPay][0]}.\nWe compare several suppliers and may negotiate your quote before we order.\n\nPlease state your lead time, payment terms and the validity of the offer.\n\nCould you send us your best price, please?\n\nBest regards,\n${B.name}\n${B.co}`}
/* the buyer answers the total the student actually quoted (not the right answer) */
export function counterMail(c,lg,q){const B=BUYERS2.find(b=>b.id===c.buyer),es=lg==='es',d=c.counter.d,pz=Number.isFinite(q)&&q>0?q:null;
 const why=(c.why||[]).map(k=>k==='resched'?(es?' Además, ustedes ya nos movieron una fecha de despacho.':' Also, your company has already moved a shipping date on us.'):(es?' Además, revisamos el arancel de importación y es más alto de lo que esperábamos.':' Also, we checked the import duty and it is higher than we expected.')).filter((x,i,a)=>a.indexOf(x)===i).join('');
 return es?`Hola de nuevo:\n\nGracias por la cotización${pz?' de '+usd(pz,'es'):''}. Aceptamos su oferta si nos dan un ${String(d).replace('.',',')} % de descuento sobre el total. Otro proveedor nos ofrece un precio menor.${why}\n\nSi están de acuerdo, por favor envíen la factura proforma con la forma de pago y la validez de la oferta.\n\nQuedo atento.\n${B.name}`
  :`Hello again,\n\nThank you for the quote${pz?' of '+usd(pz,'en'):''}. We accept your offer if you give us ${d}% off the total. Another supplier is offering us a lower price.${why}\n\nIf you agree, please send the pro forma invoice with your payment terms and the validity of the offer.\n\nLooking forward to your reply.\n${B.name}`}

/* the reply kit: one choice per part; the grade checks that they agree with the decision */
export const MAILKIT2={
 term:{fix:P2('As the goods travel by air, we quote under the right Incoterm® 2020 rule for air cargo instead of the sea rule you mentioned.','Como la mercancía viaja por avión, cotizamos con la regla Incoterms® 2020 correcta para carga aérea en vez de la regla marítima que mencionó.'),keep:P2('We confirm the Incoterm® 2020 rule you asked for.','Confirmamos la regla Incoterms® 2020 que nos pidió.')},
 pos:{grant:P2('We can accept the discount you ask for','Podemos aceptar el descuento que nos pide'),partial:P2('We cannot reach that discount, but we can offer a smaller one','No podemos llegar a ese descuento, pero podemos ofrecer uno menor'),reject:P2('We are sorry: our price is already our best offer and we cannot give a discount','Lo sentimos: nuestro precio ya es nuestra mejor oferta y no podemos dar descuento')},
 cond:{adv:P2('provided 50% of the order is paid in advance.','siempre que el 50 % del pedido se pague por anticipado.'),vol:P2('provided you confirm a second order of the same size within 60 days.','siempre que confirmen un segundo pedido del mismo tamaño en 60 días.'),none:P2('with no further conditions.','sin más condiciones.')},
 tone:{polite:P2('Thank you for your reply. We value your business and we would like to close this order with you.','Gracias por su respuesta. Valoramos su negocio y queremos cerrar este pedido con ustedes.'),blunt:P2('We have no time for bargaining. Our price is our price: take it or leave it.','No tenemos tiempo para regateos. Nuestro precio es nuestro precio: lo toma o lo deja.'),servile:P2('Of course, whatever you say! If that is not enough, just tell us and we will lower the price even more.','¡Claro, lo que usted diga! Si no le alcanza, avísenos y le bajamos todavía más.')},
 valid:{'30':P2('This offer is valid for 30 days.','Esta oferta es válida por 30 días.'),'90':P2('This offer is valid for 90 days.','Esta oferta es válida por 90 días.'),none:P2('','')}};
/* why we do not quote the rule they asked for: one reason is right for this case (by air or in a container) */
export function reasons(c){const air=c.mode==='air';return {
 right:air?P2('FOB, CFR and CIF apply only to sea and inland waterway transport, and these goods fly.','FOB, CFR y CIF solo sirven para transporte marítimo y fluvial, y esta mercancía viaja en avión.'):P2('a container is handed over at the terminal before it is on board, so the risk should pass there.','el contenedor se entrega en el terminal antes de estar a bordo, así que el riesgo debe pasar allí.'),
 other:air?P2('a container is handed over at the terminal before it is on board.','el contenedor se entrega en el terminal antes de estar a bordo.'):P2('the rule you mentioned applies only to air transport.','la regla que mencionó solo sirve para transporte aéreo.'),
 price:P2('the rule we quote costs our company less.','la regla que cotizamos le cuesta menos a nuestra empresa.')}}
export const reasonOrder=c=>shuf(c,'reason',['right','other','price']);
export const toneOrder=c=>shuf(c,'tone',['polite','blunt','servile']);
export function mailText2(c,m,a,lg){const B=BUYERS2.find(b=>b.id===c.buyer),es=lg==='es',k=es?1:0,X=prices(c);if(!m.pos)return '';
 const fig=m.pos==='grant'?` (${c.counter.d}%)`:m.pos==='partial'?` (${a.offerD||'…'}%)`:'';
 const parts=[es?`Estimado(a) ${B.name}:`:`Dear ${B.name},`,'',m.tone?MAILKIT2.tone[m.tone][k]:(es?'Gracias por su respuesta.':'Thank you for your reply.')];
 /* nothing to correct when the buyer already asked for a rule that fits */
 if(m.term==='fix'&&m.tMode&&!termsOk(c.mode,c.want).includes(c.askTerm)){const why=m.reason?reasons(c)[m.reason][k]:'…';parts.push(es?`Como la mercancía viaja por ${m.tMode}, cotizamos ${m.tRule} en lugar de ${m.tAsk}: ${why}`:`As the goods travel by ${m.tMode}, we quote ${m.tRule} instead of ${m.tAsk}: ${why}`)}
 parts.push(MAILKIT2.pos[m.pos][k]+fig+(m.pos==='reject'?'.':' '+(m.cond?MAILKIT2.cond[m.cond][k]:'')));
 if(m.lead)parts.push(es?`Plazo de despacho: ${parseInt(m.lead,10)||m.lead} días desde la confirmación del pedido. Esta oferta está sujeta a confirmación final.`:`Lead time: ${parseInt(m.lead,10)||m.lead} days from order confirmation. This offer is subject to final confirmation.`);
 {const o=ownText(m,es);if(o)parts.push(o)}
 if(m.valid&&m.valid!=='none')parts.push(MAILKIT2.valid[m.valid][k]);
 parts.push('',es?'Saludos cordiales,':'Kind regards,','[Your name]'.replace('Your name',es?'Tu nombre':'Your name'),'Ruta Andina Export S.A.S.');return parts.join('\n')}
export {WANTS2,PROFILES2,POLICY2,TERM_NAME};

/* what a mistake of an earlier stage really changes in this case (full chain) */
export function inheritText2(x,c){
 const up=P2('Because of this, the buyer asks in this case for a discount above what the policy allows (game estimate).','Por esto, en este caso el comprador pide un descuento mayor al que permite la política (estimado del juego).');
 const T={tariff:[`The duty was not checked. Our price does not include import duty (the buyer pays it), so your calculation does not change. ${up[0]}`,`No se revisó el arancel. Nuestro precio no incluye el arancel de importación (lo paga el comprador), así que tu cálculo no cambia. ${up[1]}`],
  mkt:[`The market was analysed with the wrong duty. Our price does not include it, so your calculation does not change. ${up[0]}`,`El mercado se analizó con un arancel equivocado. Nuestro precio no lo incluye, así que tu cálculo no cambia. ${up[1]}`],
  resched:[`A shipment that could leave on time was postponed. ${up[0]}`,`Se aplazó un envío que podía salir a tiempo. ${up[1]}`],
  cap:[`Weekly volumes were promised that the farm cannot deliver: this shipment moves one week (lead time ${c.lead} days, game estimate). Quote that lead time.`,`Se prometieron volúmenes semanales que la finca no cumple: este despacho se corre una semana (plazo de ${c.lead} días, estimado del juego). Cotiza ese plazo.`],
  ready:['The company came to negotiate unprepared. No figure of this case changes: there is no prepared price or reply, you build both from the notes.','La empresa llegó a negociar sin prepararse. Ninguna cifra de este caso cambia: no hay precio ni respuesta preparados, los armas tú con las notas.']};
 return T[x.k]||x.t}
