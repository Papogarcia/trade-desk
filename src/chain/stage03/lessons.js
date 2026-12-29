/* Cadena exportadora · Etapa 3 «Empaque y cadena de frío» — lecciones con Juan, conceptos de la inducción, palabras
   nuevas, pistas, llamadas a Juan, los correos del comprador y del agente de carga, y la respuesta al comprador. */
import {PRODUCTS2,DESTS2,BUYERS2,PACK3} from './data.js';
import {fmtDate,fmtDateEs} from '../stage0/cases.js';
const P2=(en,es)=>[en,es];

export const LESSONS3=[
 {t:P2('Your new job: the cargo leaves well packed','Tu nuevo trabajo: la carga sale bien empacada'),sub:P2('Packing and quality coordinator','Coordinador de empaque y calidad'),
  body:[['You are the new <b>Packing and Quality Coordinator</b> at Ruta Andina Export. Sales closed the deal; now the goods must leave the plant packed, marked, at the right temperature and inspected.',
         'First the <b>pallet plan</b>. Boxes per layer: try the box both ways on the pallet base and keep the larger count. Layers: the forwarder\'s maximum height minus the pallet, divided by the box height, rounded <b>down</b>.',
         'Boxes per pallet = boxes per layer × layers. Pallets = boxes ÷ boxes per pallet, rounded <b>up</b>. The gross weight of a full pallet is boxes × gross kg plus the pallet tare.'],
        ['Eres el nuevo <b>coordinador de empaque y calidad</b> de Ruta Andina Export. Ventas cerró el negocio; ahora la mercancía debe salir de la planta empacada, rotulada, a la temperatura correcta e inspeccionada.',
         'Primero el <b>plan de estiba</b>. Cajas por cama: prueba la caja en los dos sentidos sobre la base y quédate con el que da más. Camas: la altura máxima del agente menos la estiba, dividida por el alto de la caja, redondeado <b>hacia abajo</b>.',
         'Cajas por estiba = cajas por cama × camas. Estibas = cajas ÷ cajas por estiba, redondeado <b>hacia arriba</b>. El peso bruto de una estiba llena es cajas × kg brutos más la tara de la estiba.']],
  phrase:'Maximum pallet height is 150 cm, pallet included.',
  q:P2('Box 50 × 40 cm on a 120 × 100 cm pallet. How many boxes per layer?','Caja de 50 × 40 cm sobre una estiba de 120 × 100 cm. ¿Cuántas cajas por cama?'),
  opts:[['6','4','5'],['6','4','5']],a:0,
  why:P2('50 along 120 and 40 along 100 gives 2 × 2 = 4. Turned, 40 along 120 and 50 along 100 gives 3 × 2 = 6. Keep 6.','50 a lo largo de 120 y 40 a lo largo de 100 da 2 × 2 = 4. Girada, 40 a lo largo de 120 y 50 a lo largo de 100 da 3 × 2 = 6. Te quedas con 6.'),
  terms:['pallet','layer','gross weight'],src:'plan'},
 {t:P2('ISPM 15 and the shipping marks','La NIMF 15 y el rótulo'),sub:P2('What the wood and the box must say','Lo que deben decir la madera y la caja'),
  body:[['Wood packaging can carry pests from one country to another. That is why <b>ISPM 15</b> asks for treated wood with a mark: the IPPC symbol, the two-letter country code (CO), the producer code and the treatment code (<b>HT</b> heat, <b>MB</b> methyl bromide, <b>DH</b> or <b>SF</b>). Not hand-drawn, not a sticker.',
         'Plastic pallets and pallets of <b>processed wood</b> (presswood, plywood) are outside ISPM 15. Among the pallets that comply, our policy buys the cheapest.',
         'The <b>shipping marks</b> on every box: buyer\'s mark, destination, order number, «package 1 of N», gross and net kg, dimensions in cm and <b>country of origin in English</b> (the US charges 10% extra duty without it). Only the handling symbols that apply. And never write what is inside: it invites theft.'],
        ['El embalaje de madera puede llevar plagas de un país a otro. Por eso la <b>NIMF 15</b> pide madera tratada con marca: el símbolo de la CIPF, el código del país de dos letras (CO), el código del productor y el código del tratamiento (<b>HT</b> calor, <b>MB</b> bromuro de metilo, <b>DH</b> o <b>SF</b>). No hecha a mano, no en etiqueta.',
         'Las estibas de plástico y las de <b>madera procesada</b> (aglomerado, contrachapado) quedan fuera de la NIMF 15. Entre las que cumplen, nuestra política compra la más barata.',
         'El <b>rótulo</b> de cada caja: marca del comprador, destino, número de pedido, «bulto 1 de N», kg brutos y netos, medidas en cm y <b>país de origen en inglés</b> (EE. UU. cobra 10 % adicional sin él). Solo los pictogramas que aplican. Y nunca escribas qué hay adentro: invita al robo.']],
  phrase:'All wood packaging is ISPM 15 treated and marked.',
  q:P2('Which wooden pallet can travel?','¿Qué estiba de madera puede viajar?'),
  opts:[['IPPC symbol · CO-4821 · HT, stencilled','IPPC symbol · CO-4821, no treatment code','HT written by hand with a marker'],['Símbolo CIPF · CO-4821 · HT, estarcido','Símbolo CIPF · CO-4821, sin código de tratamiento','HT escrito a mano con marcador']],a:0,
  why:P2('The mark needs the treatment code and cannot be hand-drawn.','La marca necesita el código del tratamiento y no puede hacerse a mano.'),
  terms:['ISPM 15','shipping marks','country of origin'],src:'ispm'},
 {t:P2('Cold chain and the sampling inspection','Cadena de frío e inspección por muestreo'),sub:P2('Keep it cold, prove it is good','Mantenerla fría y probar que está bien'),
  body:[['Each perishable has its temperature: roses dry at <b>0–1 °C</b>, partially ripe passion fruit at <b>7–10 °C</b>, cape gooseberry refrigerated. Passion fruit gives off a lot of <b>ethylene</b> and some roses are sensitive to it: they never share a room. A <b>temperature logger</b> travels with the load.',
         'Quality is checked on a <b>sample</b>, not box by box. The plan (level II, normal): the lot size gives a code letter and a sample size; the <b>AQL</b> agreed with the buyer gives the acceptance number <b>Ac</b> and the rejection number <b>Re</b>.',
         'Count <b>defective units</b>, not defects: a unit with two major defects is one defective unit, and minor defects do not count against a major-defect AQL. Defectives ≤ Ac: release. ≥ Re: hold the lot.'],
        ['Cada perecedero tiene su temperatura: rosa en seco a <b>0–1 °C</b>, gulupa parcialmente madura a <b>7–10 °C</b>, uchuva refrigerada. La gulupa suelta mucho <b>etileno</b> y algunas rosas son sensibles: nunca comparten cuarto. Con la carga viaja un <b>registrador de temperatura</b>.',
         'La calidad se revisa en una <b>muestra</b>, no caja por caja. El plan (nivel II, normal): el tamaño del lote da una letra código y un tamaño de muestra; el <b>AQL</b> pactado con el comprador da el número de aceptación <b>Ac</b> y el de rechazo <b>Re</b>.',
         'Se cuentan <b>unidades defectuosas</b>, no defectos: una unidad con dos defectos mayores es una unidad defectuosa, y los defectos menores no cuentan contra un AQL de defectos mayores. Defectuosas ≤ Ac: se despacha. ≥ Re: se retiene el lote.']],
  phrase:'The lot passed the inspection at AQL 2.5.',
  q:P2('Lot of 2,400 units, AQL 2.5: sample 125, Ac 7, Re 8. The inspector found 9 defects in 7 units. What do you do?','Lote de 2.400 unidades, AQL 2,5: muestra 125, Ac 7, Re 8. El inspector encontró 9 defectos en 7 unidades. ¿Qué haces?'),
  opts:[['Release the lot: 7 defective units ≤ Ac 7','Hold the lot: 9 ≥ Re 8','Inspect all 2,400 units'],['Despachar el lote: 7 unidades defectuosas ≤ Ac 7','Retener el lote: 9 ≥ Re 8','Inspeccionar las 2.400 unidades']],a:0,
  why:P2('What counts is defective units (7), not defects (9). 7 ≤ Ac 7: the lot is accepted.','Lo que cuenta son unidades defectuosas (7), no defectos (9). 7 ≤ Ac 7: el lote se acepta.'),
  terms:['AQL','cold chain','ethylene'],src:'aql'}];

export const CONCEPTS3={
 plan:['Pallet plan','Plan de estiba','Boxes per layer (best orientation) × layers (under the maximum height) = boxes per pallet; pallets = boxes ÷ that, rounded up.','Cajas por cama (mejor orientación) × camas (bajo la altura máxima) = cajas por estiba; estibas = cajas ÷ eso, redondeado hacia arriba.'],
 ispm:['ISPM 15 mark','Marca NIMF 15','IPPC symbol + ISO country code + producer code + treatment code (HT, MB, DH, SF). Not hand-drawn, not a label. Plastic and processed wood are exempt.','Símbolo CIPF + código ISO del país + código del productor + código del tratamiento (HT, MB, DH, SF). No hecha a mano ni en etiqueta. El plástico y la madera procesada están exentos.'],
 marks:['Shipping marks','Rótulo','Buyer\'s mark, destination, order, package 1 of N, gross and net kg, dimensions in cm, origin in English. No description of the contents.','Marca del comprador, destino, pedido, bulto 1 de N, kg brutos y netos, medidas en cm, origen en inglés. Sin describir el contenido.'],
 syms:['Handling symbols','Pictogramas de manejo','ISO 780 symbols such as fragile, this way up, keep dry, keep away from heat, temperature limits. Only those that apply.','Símbolos ISO 780 como frágil, este lado arriba, mantener seco, proteger del calor, límites de temperatura. Solo los que aplican.'],
 cold:['Cold chain','Cadena de frío','Each perishable at its range, in its own room, with a temperature logger.','Cada perecedero en su rango, en su cuarto, con registrador de temperatura.'],
 aql:['Sampling by attributes','Muestreo por atributos','Lot size → code letter → sample; AQL → Ac and Re. Defective units ≤ Ac accept, ≥ Re reject.','Tamaño del lote → letra → muestra; AQL → Ac y Re. Unidades defectuosas ≤ Ac se acepta, ≥ Re se rechaza.'],
 list:['Packing list','Lista de empaque','Pallets, boxes, net and gross weight that documents and the booking will use.','Estibas, cajas, peso neto y bruto que usarán los documentos y la reserva.']};

export const GLOSS3={
 'pallet':['A flat base to stack boxes and move them with a forklift.','"Two pallets of 108 boxes each."','Estiba (pallet): base plana para apilar cajas y moverlas con montacargas.'],
 'layer':['One level of boxes on a pallet.','"Nine boxes per layer, twelve layers."','Cama: un nivel de cajas sobre la estiba.'],
 'gross weight':['Weight of the goods with their packing.','"Gross weight 392 kg per pallet."','Peso bruto: peso de la mercancía con su empaque.'],
 'net weight':['Weight of the goods alone.','"Net weight 3.0 kg per box."','Peso neto: peso de la mercancía sola.'],
 'shipping marks':['The marks on each package to identify and handle it.','"Please follow our shipping marks."','Rótulo (marcas de embarque): lo que va escrito en cada bulto para identificarlo y manejarlo.'],
 'ISPM 15':['The international standard for treating and marking wood packaging.','"The pallets are ISPM 15 compliant."','NIMF 15: norma internacional para tratar y marcar el embalaje de madera.'],
 'country of origin':['The country where the goods were produced.','"Product of Colombia."','País de origen: el país donde se produjo la mercancía.'],
 'AQL':['Acceptance quality limit: the worst average quality still accepted in sampling.','"AQL 2.5 for major defects."','AQL: límite de calidad aceptable en el muestreo.'],
 'cold chain':['Keeping perishables at their temperature from the farm to the buyer.','"The cold chain was never broken."','Cadena de frío: mantener los perecederos a su temperatura desde la finca hasta el comprador.'],
 'temperature logger':['A small device that records the temperature during the trip.','"A temperature logger is placed in each pallet."','Registrador de temperatura: aparato que guarda la temperatura durante el viaje.']};

export const TIPS3={
 read:P2('Read the <b>mails</b>: the buyer\'s packing instructions, the forwarder\'s maximum height and any new notice.','Lee los <b>correos</b>: las instrucciones de empaque del comprador, la altura máxima del agente de carga y cualquier aviso nuevo.'),
 pallet:P2('Open the <b>pallet catalog</b>: check each mark and buy the cheapest pallet that complies.','Abre el <b>catálogo de estibas</b>: revisa cada marca y compra la estiba más barata que cumpla.'),
 plan:P2('Fill the <b>pallet plan</b>: boxes per layer, layers, boxes per pallet, pallets and gross weight of a full pallet.','Llena el <b>plan de estiba</b>: cajas por cama, camas, cajas por estiba, estibas y peso bruto de una estiba llena.'),
 label:P2('Build the <b>shipping marks</b>: every field, origin in English and only the symbols that apply.','Arma el <b>rótulo</b>: todas las casillas, el origen en inglés y solo los pictogramas que aplican.'),
 cold:P2('In the <b>cold room panel</b>, choose the room, the set-point and the logger.','En el <b>tablero del cuarto frío</b>, escoge el cuarto, la temperatura y el registrador.'),
 quality:P2('In the <b>inspection</b>, find the plan in the table, count the defective units and decide.','En la <b>inspección</b>, busca el plan en la tabla, cuenta las unidades defectuosas y decide.'),
 list:P2('Last: the <b>packing list</b> and your reply to the buyer.','Último: la <b>lista de empaque</b> y tu respuesta al comprador.'),
 done:P2('All set: stamp and hand over the packing list.','Todo listo: sella y entrega la lista de empaque.')};
export const CALL3={
 read:P2('Two mails matter: the buyer says how to mark and what AQL; the forwarder says the maximum height.','Dos correos importan: el comprador dice cómo rotular y qué AQL; el agente de carga dice la altura máxima.'),
 pallet:P2('Wood needs the full ISPM 15 mark: IPPC symbol, CO, producer code, HT, MB, DH or SF. Plastic and presswood do not. Then the cheapest.','La madera necesita la marca NIMF 15 completa: símbolo CIPF, CO, código del productor, HT, MB, DH o SF. El plástico y el aglomerado no. Luego la más barata.'),
 plan:P2('Try the box both ways on 120 × 100. Layers: maximum height minus the pallet, divided by the box height, down. Pallets: always up.','Prueba la caja en los dos sentidos sobre 120 × 100. Camas: altura máxima menos la estiba, entre el alto de la caja, hacia abajo. Estibas: siempre hacia arriba.'),
 label:P2('Origin in English: «Product of Colombia» or «Made in Colombia». No description of what is inside. Symbols: only those that fit the goods.','Origen en inglés: «Product of Colombia» o «Made in Colombia». Sin describir el contenido. Pictogramas: solo los que le sirven a la mercancía.'),
 cold:P2('Roses 0 to 1 degree in the flower room; passion fruit 7 to 10 in the fruit room; cape gooseberry refrigerated in the fruit room. Dry goods: ambient. Logger on anything perishable.','Rosa de 0 a 1 grado en el cuarto de flores; gulupa de 7 a 10 en el de frutas; uchuva refrigerada en el de frutas. Lo seco: ambiente. Registrador en todo lo perecedero.'),
 quality:P2('Lot size gives the letter and the sample; the AQL column gives Ac and Re. Count units, not lines: a unit with two defects counts once. Minor defects do not count.','El tamaño del lote da la letra y la muestra; la columna del AQL da Ac y Re. Cuenta unidades, no renglones: una unidad con dos defectos cuenta una vez. Los defectos menores no cuentan.'),
 list:P2('The packing list carries your pallets and the total weights: net is boxes × net kg; gross adds the boxes\' gross kg and the pallets\' tare.','La lista de empaque lleva tus estibas y los pesos totales: neto es cajas × kg netos; bruto suma los kg brutos de las cajas y la tara de las estibas.'),
 done:P2('Everything looks right. Stamp it and hand it over.','Todo se ve bien. Séllala y entrégala.')};

const we=co=>co.replace(/\.$/,'');
/* the buyer's packing instructions (English in the mixed mode, Spanish when the whole game is in Spanish) */
export function buyerMail(c,lg){const B=BUYERS2.find(b=>b.id===c.buyer),P=PRODUCTS2[c.product],k=PACK3[c.product],es=lg==='es',aq=es?c.aql.replace('.',','):c.aql;
 const cold=k.cold?(es?'\nMantener refrigerado y poner un registrador de temperatura en la carga.':'\nKeep refrigerated and place a temperature logger in the load.'):'';
 return es?`Hola:\n\nPara el pedido ${c.ref} (${c.piQty?c.piQty+' '+P.unit[1]+' de '+P.name[1].toLowerCase()+', según su proforma':c.qty+' '+P.unit[1]+' de '+P.name[1].toLowerCase()}), estas son nuestras instrucciones de empaque.\n\nRótulo (shipping marks) en cada caja:\n• Marca del comprador: ${c.mark}\n• Destino: ${c.destPlace}\n• Número de pedido en cada caja, y «bulto 1 de N»\n• Pesos bruto y neto en kg y medidas en cm\n• País de origen\n• No escriban qué contiene la caja\n• Estibas: NIMF 15 si son de madera${cold}\n\nCalidad: inspección por muestreo, nivel II, AQL ${aq} para defectos mayores. Por favor envíennos el resultado antes de despachar.\n\nGracias,\n${B.name}\n${we(B.co)}`
  :`Hi,\n\nFor order ${c.ref} (${c.piQty?c.piQty+' '+P.unit[0]+' of '+P.name[0].toLowerCase()+', as in your pro forma':c.qty+' '+P.unit[0]+' of '+P.name[0].toLowerCase()}), these are our packing instructions.\n\nShipping marks on every carton:\n• Buyer's mark: ${c.mark}\n• Destination: ${c.destPlace}\n• Order number on every carton, and "package 1 of N"\n• Gross and net weight in kg, dimensions in cm\n• Country of origin\n• Do not write the contents on the carton\n• Pallets: ISPM 15 if wooden${cold}\n\nQuality: sampling inspection, level II, AQL ${aq} for major defects. Please send us the result before shipping.\n\nThanks,\n${B.name}\n${we(B.co)}`}
export function forwarderMail(c,lg){const es=lg==='es';
 return es?`Buen día:\n\nPara el despacho del ${fmtDateEs(c.ship)} ${c.mode==='air'?'por avión':'por barco'} a ${c.destPlace}:\n\n• Altura máxima de cada estiba: ${c.maxH} cm, estiba incluida.\n• Base de estiba: 120 × 100 cm.\n• Estibas de madera solo con marca NIMF 15; si no, la terminal no las recibe.\n\nPor favor envíen la lista de empaque con estibas y pesos para la reserva.\n\nSaludos,\nAndrea Gómez\nCarga Andina Logística (agente de carga)`
  :`Good morning,\n\nFor the shipment of ${fmtDate(c.ship)} ${c.mode==='air'?'by air':'by sea'} to ${c.destPlace}:\n\n• Maximum pallet height: ${c.maxH} cm, pallet included.\n• Pallet base: 120 × 100 cm.\n• Wooden pallets only with the ISPM 15 mark; otherwise the terminal will not accept them.\n\nPlease send the packing list with pallets and weights for the booking.\n\nRegards,\nAndrea Gómez\nCarga Andina Logística (freight forwarder)`}

/* the two mails that can arrive besides: the new height limit and, after a wrong pro forma, the warehouse count */
export function changeMail(c,lg){return lg==='es'?`Buen día:\n\nCambió ${c.mode==='air'?'la aeronave asignada':'el contenedor asignado'} para el pedido ${c.ref}. La nueva altura máxima de cada estiba es ${c.event.maxH} cm, estiba incluida (antes ${c.maxH} cm).\n\nPor favor rehagan el plan de estiba y la lista de empaque antes de enviarlos.\n\nAndrea Gómez\nCarga Andina Logística`
 :`Good morning,\n\nThe ${c.mode==='air'?'aircraft':'container'} assigned to order ${c.ref} has changed. The new maximum pallet height is ${c.event.maxH} cm, pallet included (it was ${c.maxH} cm).\n\nPlease rebuild the pallet plan and the packing list before you send them.\n\nAndrea Gómez\nCarga Andina Logística`}
export function countMail(c,lg){const P=PRODUCTS2[c.product];return lg==='es'?`Conteo de bodega, pedido ${c.ref}:\n\n${c.qty} ${P.unit[1]} de ${P.name[1].toLowerCase()} empacadas y contadas. Eso es lo vendido y lo que sale.\n\nLa proforma dice ${c.piQty}: está mal. El rótulo, el plan y la lista de empaque van con el conteo real.\n\nBodega · Ruta Andina Export`
 :`Warehouse count, order ${c.ref}:\n\n${c.qty} ${P.unit[0]} of ${P.name[0].toLowerCase()} packed and counted. That is what was sold and what leaves.\n\nThe pro forma says ${c.piQty}: it is wrong. Marks, pallet plan and packing list follow the real count.\n\nWarehouse · Ruta Andina Export`}
export function inheritText3(x,c){return x.k==='piBox'?(c.piQty?P2(`The pro forma declared ${c.piQty} boxes and ${c.qty} were sold: the buyer's instructions repeat the wrong figure.`,`La proforma declaró ${c.piQty} cajas y se vendieron ${c.qty}: las instrucciones del comprador repiten la cifra equivocada.`):P2('The pro forma had a wrong box count: confirm it against the warehouse before packing.','La proforma tenía mal el número de cajas: confírmalo con la bodega antes de empacar.')):null}

/* the reply to the buyer with the inspection result: one choice per part */
export const MAILKIT3={
 res:{pass:P2('The lot passed the sampling inspection','El lote pasó la inspección por muestreo'),fail:P2('The lot did not pass the sampling inspection','El lote no pasó la inspección por muestreo')},
 act:{ship:P2('We will ship it as planned.','Lo despacharemos según lo planeado.'),hold:P2('We are holding it to sort and re-inspect before shipping.','Lo retenemos para seleccionar y reinspeccionar antes de despachar.')}};
export function mailText3(c,m,a,lg){const B=BUYERS2.find(b=>b.id===c.buyer),es=lg==='es',k=es?1:0;if(!m.res)return '';
 const d=String(m.def??'').trim(),ac=String(m.ac??'').trim(),n=c.plan?c.plan.n:a.qN,aq=es?c.aql.replace('.',','):c.aql;
 const fig=d!==''&&ac!==''?(es?` (${d} unidades defectuosas en una muestra de ${n}; número de aceptación Ac = ${ac}; AQL ${aq}).`:` (${d} defective units in a sample of ${n}; acceptance number Ac = ${ac}; AQL ${aq}).`):'.';
 return [es?`Estimado(a) ${B.name}:`:`Dear ${B.name},`,'',es?`Pedido ${c.ref}.`:`Order ${c.ref}.`,MAILKIT3.res[m.res][k]+fig,m.act?MAILKIT3.act[m.act][k]:'','',es?'Saludos cordiales,':'Kind regards,',es?'Tu nombre':'Your name','Ruta Andina Export S.A.S.'].filter((x,i)=>x!==''||i===1||i===5).join('\n')}
