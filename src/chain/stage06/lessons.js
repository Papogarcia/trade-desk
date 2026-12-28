/* Cadena exportadora · Etapa 6 «Trámite aduanero» — lecciones con Juan, conceptos, palabras nuevas, pistas,
   llamadas, el relevo de logística, el aviso de selectividad, el acta de inspección y el aviso al comprador. */
import {prod5,DESTS2,BUYERS2,OFFICES6,STATUS6} from './data.js';
import {whenOf} from '../stage05/cases.js';
const P2=(en,es)=>[en,es];

export const LESSONS6=[
 {t:P2('Your new job: the customs clearance','Tu nuevo trabajo: el despacho aduanero'),sub:P2('Customs agency assistant','Auxiliar de agencia de aduanas'),
  body:[['You are the new <b>Customs Agency Assistant</b>. The agency acts for the exporter before DIAN, under a <b>power of attorney</b> (mandato).',
         'An export starts with the <b>shipping authorization request</b> (SAE) in DIAN\'s electronic system, filed before the customs office where the goods are. Authorised, loaded and with the shipment certified by the carrier, the declarant files the <b>export declaration</b> (DEX).',
         'Before the SAE, gather its <b>supporting documents</b>: the commercial invoice, the power of attorney and the permits the product needs.'],
        ['Eres el nuevo <b>auxiliar de agencia de aduanas</b>. La agencia actúa ante la DIAN por el exportador, con un <b>mandato</b>.',
         'Una exportación empieza con la <b>solicitud de autorización de embarque</b> (SAE) en los servicios electrónicos de la DIAN, ante la aduana donde está la mercancía. Autorizado el embarque, embarcada la carga y certificado el embarque por el transportador, el declarante presenta la <b>declaración de exportación</b> (DEX).',
         'Antes de la SAE, reúne sus <b>documentos soporte</b>: la factura comercial, el mandato y los permisos que pide el producto.']],
  phrase:'The shipping authorization request has been filed; the export declaration follows once the carrier certifies the shipment.',
  q:P2('When does the export declaration (DEX) get filed?','¿Cuándo se presenta la declaración de exportación (DEX)?'),opts:[['After the shipment is authorised, loaded and certified by the carrier','Before the SAE','When the buyer pays'],['Después de autorizado, embarcado y certificado por el transportador','Antes de la SAE','Cuando el comprador paga']],a:0,
  why:P2('Art. 347 of Decree 1165 of 2019: the export starts with the SAE; the DEX comes after the carrier certifies the shipment.','Art. 347 del Decreto 1165 de 2019: la exportación empieza con la SAE; la DEX llega después de que el transportador certifica el embarque.'),terms:['customs broker','shipping authorization','export declaration'],src:'dian'},
 {t:P2('Permits: what the product needs','Permisos: lo que pide el producto'),sub:P2('And what it does not','Y lo que no'),
  body:[['Plant products need the <b>phytosanitary certificate</b> of the ICA: flowers, fresh fruit and green coffee. Coffee also goes through the <b>Coffee Federation</b> (export notice, contribution, re-weighing and quality sample).',
         'Soaps, creams, candies and swimwear do not need an export approval from INVIMA as a rule: INVIMA issues certificates only when the exporter asks (for example, a free-sale certificate the buyer wants). Such a certificate is not a support of the SAE.',
         'A certificate of origin is for the buyer\'s import (stage 4); it does not support the SAE either. Do not attach what does not apply: it costs time and money.'],
        ['Los productos vegetales necesitan el <b>certificado fitosanitario</b> del ICA: flores, fruta fresca y café verde. El café además pasa por la <b>Federación Nacional de Cafeteros</b> (anuncio de exportación, contribución, repeso y muestra de calidad).',
         'Jabones, cremas, dulces y vestidos de baño no necesitan por regla general un visto bueno de exportación del INVIMA: el INVIMA expide certificados solo cuando el exportador los pide (por ejemplo, un certificado de venta libre que quiere el comprador). Ese certificado no es soporte de la SAE.',
         'El certificado de origen es para la importación del comprador (etapa 4); tampoco es soporte de la SAE. No adjuntes lo que no aplica: cuesta tiempo y plata.']],
  phrase:'The phytosanitary certificate is attached; no INVIMA approval is required for this product.',
  q:P2('Green coffee to Japan. Which permits go with the SAE?','Café verde a Japón. ¿Qué permisos van con la SAE?'),opts:[['ICA phytosanitary and the Coffee Federation procedures','INVIMA export approval','None'],['Fitosanitario del ICA y los trámites de la Federación Nacional de Cafeteros','Visto bueno de exportación del INVIMA','Ninguno']],a:0,
  why:P2('Green coffee is a plant product (ICA) and Colombian coffee exports go through the Coffee Federation.','El café verde es vegetal (ICA) y las exportaciones de café colombiano pasan por la Federación Nacional de Cafeteros.'),terms:['phytosanitary certificate','supporting documents','power of attorney'],src:'permits'},
 {t:P2('Selectivity and the simultaneous inspection','Selectividad e inspección simultánea'),sub:P2('Correct what is supported, hold what is not','Corregir lo soportado, retener lo que no'),
  body:[['DIAN\'s system decides: <b>automatic</b> shipment, <b>documentary</b> inspection or <b>physical</b> inspection. The physical one is <b>simultaneous</b>: DIAN, the anti-narcotics police, ICA and INVIMA inspect together from the SAE data.',
         'The inspection takes time: book a slot after the cargo reaches the terminal and early enough to finish before the carrier needs the cargo released. If no slot works, ask for the next departure.',
         'In the <b>inspection record</b>, compare each row: normal scale variation is in order; a difference your documents support (a certified weighing ticket, the packing list) is corrected in the SAE; goods that no document explains mean a <b>hold</b>.'],
        ['El sistema de la DIAN decide: embarque <b>automático</b>, inspección <b>documental</b> o inspección <b>física</b>. La física es <b>simultánea</b>: DIAN, Policía Antinarcóticos, ICA e INVIMA inspeccionan a la vez con los datos de la SAE.',
         'La inspección toma tiempo: pide una cita después de que la carga llega a la terminal y con tiempo para terminar antes de que el transportador necesite la carga liberada. Si ninguna cita sirve, pide la siguiente salida.',
         'En el <b>acta de inspección</b>, compara fila por fila: la variación normal de la báscula es conforme; una diferencia que tus documentos soportan (un tiquete de báscula certificado, la lista de empaque) se corrige en la SAE; mercancía que ningún documento explica significa <b>retención</b>.']],
  phrase:'The cargo was selected for a physical inspection; we expect it to be cleared for export this afternoon.',
  q:P2('The inspector counts one unmarked box that is in no document. What do you do?','El inspector cuenta una caja sin rótulo que no está en ningún documento. ¿Qué haces?'),opts:[['Accept the hold and report it','Add it to the SAE and carry on','Mark the row in order'],['Aceptar la retención e informar','Agregarla a la SAE y seguir','Marcar la fila conforme']],a:0,
  why:P2('Goods no document explains cannot be "corrected" into the declaration: customs holds them.','La mercancía que ningún documento explica no se «corrige» en la declaración: la aduana la retiene.'),terms:['customs inspection','held for inspection','cleared for export'],src:'siis'}];

export const CONCEPTS6={
 docs:['Supporting documents','Documentos soporte','Invoice, power of attorney and the permits the product needs; nothing that does not apply.','Factura, mandato y los permisos que pide el producto; nada que no aplique.'],
 office:['Customs office','Aduana de salida','Where the goods are: the airport or the port of the booking.','Donde está la mercancía: el aeropuerto o el puerto de la reserva.'],
 fob:['FOB value','Valor FOB','Invoice total minus freight and insurance (CPT, CIP), each in its own box.','Total de la factura menos flete y seguro (CPT, CIP), cada uno en su casilla.'],
 slot:['Inspection slot','Cita de inspección','After the cargo arrives and finishing before the carrier\'s release time.','Después de que llega la carga y terminando antes de la hora límite del transportador.'],
 insp:['Inspection record','Acta de inspección','In order, correct with a supporting document, or accept the hold.','Conforme, corregir con un documento soporte o aceptar la retención.']};

export const GLOSS6={
 'customs broker':['A licensed agency that handles customs formalities for an importer or exporter.','"Our customs broker will file the SAE today."','Agencia de aduanas: hace los trámites aduaneros por el exportador o el importador.'],
 'shipping authorization':['DIAN\'s approval to load the goods for export, requested with the SAE.','"The shipping authorization was granted at 14:00."','Autorización de embarque: el permiso de la DIAN para cargar la mercancía.'],
 'export declaration':['The declaration filed after the carrier certifies the shipment (DEX).','"The export declaration will follow the certification."','Declaración de exportación (DEX): se presenta después de la certificación del transportador.'],
 'customs inspection':['A documentary or physical check of the goods by customs.','"The cargo was selected for customs inspection."','Inspección aduanera: revisión documental o física de la mercancía.'],
 'held for inspection':['Kept by customs until a difference is explained.','"Two pallets are held for inspection."','Retenido para inspección: la aduana lo guarda hasta aclarar una diferencia.'],
 'cleared for export':['Authorised by customs to be loaded.','"The shipment is cleared for export."','Autorizado para exportar: la aduana permite cargarlo.'],
 'phytosanitary certificate':['An official certificate that plant products meet the importing country\'s plant-health rules.','"Please attach the phytosanitary certificate."','Certificado fitosanitario: certifica que el producto vegetal cumple las normas sanitarias.'],
 'power of attorney':['The document that lets the agency act for the exporter.','"We hold a power of attorney from Ruta Andina."','Mandato: el documento que permite a la agencia actuar por el exportador.'],
 'supporting documents':['The documents customs may ask to back the declared data.','"Keep the supporting documents for five years."','Documentos soporte: los que respaldan los datos declarados.'],
 'anti-narcotics inspection':['The check by the anti-narcotics police, part of the simultaneous inspection.','"The anti-narcotics inspection found no issues."','Inspección antinarcóticos: la revisión de la Policía Antinarcóticos.']};

export const TIPS6={
 read:P2('Read the <b>mail</b>: logistics handed over the shipment.','Lee el <b>correo</b>: logística te entregó el envío.'),
 docs:P2('In <b>File</b>, tick the documents that support the SAE.','En <b>Expediente</b>, marca los documentos que soportan la SAE.'),
 sae:P2('Fill and file the <b>SAE</b> from the invoice and the packing list.','Llena y presenta la <b>SAE</b> con la factura y la lista de empaque.'),
 slot:P2('In <b>Inspection</b>, book a slot that works.','En <b>Inspección</b>, pide una cita que sirva.'),
 rec:P2('Go through the <b>inspection record</b> row by row and sign it.','Revisa el <b>acta de inspección</b> fila por fila y fírmala.'),
 notice:P2('Tell the buyer the real <b>status</b>, with the SAE number.','Avísale al comprador el <b>estado</b> real, con el número de la SAE.'),
 done:P2('All set: stamp and close the clearance.','Todo listo: sella y cierra el despacho.')};
export const CALL6={
 read:P2('Look at the product, the port and the cut-off first.','Mira primero el producto, el puerto y el cierre.'),
 docs:P2('Plant products: ICA. Coffee: the Federation too. Origin and free-sale certificates do not support the SAE.','Vegetales: ICA. Café: también la Federación. Los certificados de origen y de venta libre no soportan la SAE.'),
 sae:P2('The office is where the cargo is. FOB is the total minus freight and insurance.','La aduana es donde está la carga. El FOB es el total menos flete y seguro.'),
 slot:P2('Physical inspection: after the truck arrives. All: finish before the release time.','Inspección física: después de que llega el camión. Todas: terminar antes de la hora límite.'),
 rec:P2('Small scale differences are normal. A document that explains it: correct. Nothing explains it: hold.','Diferencias pequeñas de báscula son normales. Un documento lo explica: corregir. Nada lo explica: retención.'),
 notice:P2('Say what really happened: cleared, under inspection or held.','Di lo que pasó de verdad: autorizado, en inspección o retenido.'),
 done:P2('Everything looks right. Stamp it.','Todo se ve bien. Séllalo.')};

const B=c=>BUYERS2.find(b=>b.id===c.buyer)||BUYERS2[0];
export function handoverMail6(c,lg){const es=lg==='es',P=prod5(c.product),w=h=>whenOf(c.base,h,lg),O=OFFICES6[c.port][es?1:0],via=c.mode==='air'?(c.flight?(es?`vuelo ${c.flight}`:`flight ${c.flight}`):(es?'el vuelo reservado':'the booked flight')):(c.vessel?(es?`motonave ${c.vessel}`:`vessel ${c.vessel}`):(es?'la motonave reservada':'the booked vessel'));
 const arr=c.delay?(es?`El camión se demoró en la vía: llegó a la terminal ${w(c.arrive)}, después del cierre.`:`The truck was held up on the road: it reached the terminal ${w(c.arrive)}, after the cut-off.`):c.arriveGuess?(es?`La hora de llegada del camión no quedó registrada; la terminal la reporta ${w(c.arrive)}.`:`The truck's arrival was not recorded; the terminal reports ${w(c.arrive)}.`):(es?`El camión llega a la terminal ${w(c.arrive)}.`:`The truck reaches the terminal ${w(c.arrive)}.`);
 if(es)return `Hola:\n\nLes entrego para el despacho el pedido ${c.po} (factura ${c.invNo}) de ${B(c).co}:\n\n• ${c.qty} ${P.unit[1]} de ${P.name[1].toLowerCase().replace('hass','Hass')}\n• Destino: ${c.destPlace} (${DESTS2[c.dest].country[1]})\n• Salida: ${via}, reserva ${c.bkNo}, desde ${O}\n• Cierre de recepción: ${w(c.cut)}\n• El transportador necesita la carga liberada a más tardar ${w(c.rel)}\n• ${arr}\n\nLa factura, la lista de empaque y los permisos están en el expediente.\n\nGracias,\nLogística · Ruta Andina Export S.A.S.`;
 return `Hi,\n\nHanding over order ${c.po} (invoice ${c.invNo}) for ${B(c).co} for customs clearance:\n\n• ${c.qty} ${P.unit[0]} of ${P.name[0].toLowerCase().replace('hass','Hass')}\n• Destination: ${c.destPlace} (${DESTS2[c.dest].country[0]})\n• Departure: ${via}, booking ${c.bkNo}, from ${O}\n• Reception cut-off: ${w(c.cut)}\n• The carrier needs the cargo released by ${w(c.rel)}\n• ${arr}\n\nThe invoice, the packing list and the permits are in the file.\n\nThanks,\nLogistics · Ruta Andina Export S.A.S.`}
export function selMail6(c,lg){const es=lg==='es',S={auto:P2('AUTOMATIC SHIPMENT: no inspection. The shipment is authorised.','EMBARQUE AUTOMÁTICO: sin inspección. El embarque queda autorizado.'),doc:P2('DOCUMENTARY INSPECTION: book a slot for the review of the supporting documents.','INSPECCIÓN DOCUMENTAL: pida cita para la revisión de los documentos soporte.'),phys:P2('PHYSICAL INSPECTION (simultaneous: DIAN, anti-narcotics police, ICA, INVIMA): book a slot at the terminal once the cargo is there.','INSPECCIÓN FÍSICA (simultánea: DIAN, Policía Antinarcóticos, ICA, INVIMA): pida cita en la terminal cuando la carga esté allí.')}[c.sel][es?1:0];
 return (es?`Sistema aduanero (simulado)\n\nSolicitud ${c.saeNo} aceptada.\nResultado de la selectividad: ${S}`:`Customs system (simulated)\n\nRequest ${c.saeNo} accepted.\nSelectivity result: ${S}`)}
export function ticketMail6(c,lg,v){const es=lg==='es',coffee=c.product==='coffee';
 return es?`Hola:\n\n${coffee?'Adjuntamos el certificado de repeso de la Federación':'Repesamos la carga en la planta después de cambiar las cajas golpeadas'}: el peso bruto verificado es ${v} kg. ${coffee?'':'Adjuntamos el tiquete de la báscula certificada. '}La lista de empaque quedó con el peso anterior.\n\nPlanta · Ruta Andina Export S.A.S.`
  :`Hi,\n\n${coffee?'Attached is the Coffee Federation re-weighing certificate':'We re-weighed the cargo at the plant after replacing the damaged boxes'}: the verified gross weight is ${v} kg. ${coffee?'':'The certified scale ticket is attached. '}The packing list still shows the old weight.\n\nPlant · Ruta Andina Export S.A.S.`}
export function noticeText6(c,a,lg){const es=lg==='es',n=a.notice||{},st=STATUS6[n.status]?STATUS6[n.status][es?1:0]:'…';
 const extra={cleared:P2('The cargo goes on the booked departure.','La carga sale en la salida reservada.'),inspection:P2('The inspection could not finish in time; the cargo goes on the next departure and we will send the new estimate.','La inspección no alcanzó a terminar a tiempo; la carga sale en la siguiente salida y les enviaremos el nuevo estimado.'),held:P2('Customs is holding the cargo until a difference is explained; we will keep you posted.','La aduana retiene la carga hasta aclarar una diferencia; les mantendremos informados.')}[n.status];
 return es?`Estimados ${B(c).co}:\n\nPedido ${c.po} · factura ${c.invNo}\nSolicitud de autorización de embarque: ${n.saeNo||'…'}\nEstado del despacho: ${st}\n${extra?extra[1]:''}\n\nCordialmente,\nAgencia de Aduanas Altiplano, por Ruta Andina Export S.A.S.`
  :`Dear ${B(c).co},\n\nOrder ${c.po} · invoice ${c.invNo}\nShipping authorization request: ${n.saeNo||'…'}\nCustoms status: ${st}\n${extra?extra[0]:''}\n\nBest regards,\nAltiplano Customs Agency, for Ruta Andina Export S.A.S.`}
