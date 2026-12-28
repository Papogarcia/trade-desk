/* Cadena exportadora · Etapa 6 «Trámite aduanero» — los datos del cargo (auxiliar de agencia de aduanas).
   Soportes y vistos buenos por producto, solicitud de autorización de embarque (SAE), cita de inspección contra el
   cierre, acta de la inspección simultánea y aviso al comprador. Fuentes y fecha: docs/cadena/ETAPA-6-ADUANA.md. */
import {PRODUCTS2,DESTS2,BUYERS2} from '../stage02/data.js';
import {prod5} from '../stage05/data.js';
export {PRODUCTS2,DESTS2,BUYERS2,prod5};
const P2=(en,es)=>[en,es];

/* the supporting documents of the file; which ones a product needs (vegetal: ICA phytosanitary; coffee: also FNC) */
export const DOCS6={
 inv:P2('Commercial invoice','Factura comercial'),
 mandate:P2('Power of attorney to the customs agency (mandato)','Mandato a la agencia de aduanas'),
 fito:P2('ICA phytosanitary certificate for export','Certificado fitosanitario de exportación del ICA'),
 fnc:P2('Coffee Federation export procedures (export notice, repeso, quality sample)','Trámites de la Federación Nacional de Cafeteros (anuncio de exportación, repeso, muestra de calidad)'),
 invima:P2('INVIMA export approval (visto bueno)','Visto bueno de exportación del INVIMA'),
 origin:P2('Certificate of origin','Certificado de origen'),
 implic:P2('Import licence','Licencia de importación')};
export const DOC_ORDER6=['inv','mandate','fito','fnc','invima','origin','implic'];
const VEG=id=>id==='rose'||id==='gulupa'||id==='physalis'||id==='avocado'||id==='coffee'||String(id).startsWith('fl_');
/* the documents the SAE needs for this product; the others in the list never go */
export function docsFor(id){const d=['inv','mandate'];if(VEG(id))d.push('fito');if(id==='coffee')d.push('fnc');return d}

/* customs offices of departure by the port of the booking (stage 5) */
export const OFFICES6={bog:P2('Bogotá · El Dorado Airport customs','Bogotá · Aduana del Aeropuerto El Dorado'),ctg:P2('Cartagena customs','Aduana de Cartagena'),bun:P2('Buenaventura customs','Aduana de Buenaventura')};
export const OFFICE_ORDER6=['bog','ctg','bun'];

/* what the inspection record can find, row by row, and the right action */
export const ACTIONS6={ok:P2('In order','Conforme'),fix:P2('Correct (supported)','Corregir (soportado)'),hold:P2('Accept the hold','Aceptar retención')};
export const ACT_ORDER6=['ok','fix','hold'];
export const INSP_ROWS6=[['pkgs',P2('Packages (pallets)','Bultos (estibas)')],['gross',P2('Gross weight (kg)','Peso bruto (kg)')],['hs',P2('Subheading','Subpartida')],['fob',P2('FOB value (USD)','Valor FOB (USD)')]];
export const SCALE_TOL6=1;   /* % difference between the scale and the packing list taken as normal weighing variation: game estimate */
export const INSP_H6=2;      /* hours an inspection takes before the cargo can go to the cut-off: game estimate */

export const STATUS6={cleared:P2('Cleared for export','Autorizado para embarque'),inspection:P2('Under inspection','En inspección'),held:P2('Held by customs','Retenido por la aduana')};
export const STATUS_ORDER6=['cleared','inspection','held'];

export const RULE6={
 docs:P2('Before the SAE, gather its supporting documents: the invoice, the power of attorney to the agency and the permits the product needs (ICA phytosanitary for flowers, fruit and green coffee; the Coffee Federation procedures for coffee). Do not add permits that do not apply.','Antes de la SAE, reúne sus soportes: la factura, el mandato a la agencia y los permisos que pide el producto (fitosanitario del ICA para flores, fruta y café verde; los trámites de la Federación Nacional de Cafeteros para el café). No agregues permisos que no aplican.'),
 extra:P2('Attach only what supports the SAE: a certificate of origin or an INVIMA free-sale certificate the buyer asked for are not SAE supports.','Adjunta solo lo que soporta la SAE: un certificado de origen o un certificado de venta libre del INVIMA que pidió el comprador no son soporte de la SAE.'),
 office:P2('The SAE goes to the customs office where the goods are: the port or airport of the booking.','La SAE se presenta ante la aduana donde está la mercancía: el puerto o aeropuerto de la reserva.'),
 sae:P2('The SAE carries the subheading, quantity, net and gross weights and destination of the invoice and the packing list.','La SAE lleva la subpartida, la cantidad, los pesos neto y bruto y el destino de la factura y la lista de empaque.'),
 fob:P2('The SAE declares the FOB value in USD: in CPT and CIP, the invoice total minus freight and insurance, which go in their own boxes.','La SAE declara el valor FOB en USD: en CPT y CIP, el total de la factura menos flete y seguro, que van en sus casillas.'),
 slot:P2('Book the inspection after the cargo reaches the terminal (physical) or after filing (documentary), so that it ends before the carrier\'s release time; if no slot does, ask for the next departure.','Pide la inspección después de que la carga llega a la terminal (física) o después de presentar la SAE (documental), de modo que termine antes de la hora límite del transportador; si ninguna cita lo logra, pide la siguiente salida.'),
 insp:P2('In the inspection record, a difference that your documents support is corrected in the SAE; normal scale variation is in order; goods that no document explains mean a hold.','En el acta, una diferencia que tus documentos soportan se corrige en la SAE; la variación normal de la báscula es conforme; mercancía que ningún documento explica significa retención.'),
 notice:P2('Tell the buyer the real status of the clearance, with the SAE number.','Avísale al comprador el estado real del despacho, con el número de la SAE.')};
export const WHY6={
 docs:P2('A missing permit stops the shipment at the terminal; an unneeded one costs time and money.','Un permiso que falta detiene el embarque en la terminal; uno innecesario cuesta tiempo y plata.'),
 extra:P2('Extra papers slow the review and can hide what is missing.','Los papeles de más demoran la revisión y pueden esconder lo que falta.'),
 office:P2('Customs can only authorise the goods that are in its jurisdiction.','La aduana solo puede autorizar la mercancía que está en su jurisdicción.'),
 sae:P2('Customs compares the SAE with the documents and the cargo: a different figure means an inspection finding.','La aduana compara la SAE con los documentos y la carga: un dato distinto es un hallazgo de inspección.'),
 fob:P2('The FOB value is the export statistic and the base for bringing the money in (stage 8).','El valor FOB es la estadística de exportación y la base para reintegrar las divisas (etapa 8).'),
 slot:P2('An inspection that ends after the release time makes the cargo miss its departure.','Una inspección que termina después de la hora límite hace perder la salida.'),
 insp:P2('Correcting what is supported keeps the shipment moving; hiding unexplained goods is a customs offence.','Corregir lo soportado mantiene el envío en marcha; esconder mercancía sin explicación es una infracción aduanera.'),
 notice:P2('The buyer plans its import with your status.','El comprador planea su importación con tu aviso.')};
export const SRC6={
 dian:P2('DIAN, Concept 1437 of 2024 and Ruling 906768 of 2022, citing art. 347 of Decree 1165 of 2019 (the export starts with the SAE; authorised, loaded and certified, the DEX is filed) and art. 348 (SAE before the customs office where the goods are) — consulted 28 Dec. 2026','DIAN, Concepto 1437 de 2024 y Oficio 906768 de 2022, citando el art. 347 del Decreto 1165 de 2019 (la exportación inicia con la SAE; autorizado, embarcado y certificado, se presenta la DEX) y el art. 348 (SAE ante la aduana donde está la mercancía) — consultado el 28 dic. 2026'),
 permits:P2('ProColombia guide to the ICA phytosanitary certificate; Coffee Federation and ProColombia, «Aspectos de café»; INVIMA, «Acceso a mercados internacionales» (export certificates only on request) — consulted 28 Dec. 2026','Guía de ProColombia del certificado fitosanitario del ICA; Federación Nacional de Cafeteros y ProColombia, «Aspectos de café»; INVIMA, «Acceso a mercados internacionales» (certificados de exportación solo a solicitud) — consultado el 28 dic. 2026'),
 siis:P2('MinCIT, «Sistema Integrado de Inspección Simultánea – SIIS» of the VUCE (DIAN, anti-narcotics police, ICA and INVIMA inspect together from the SAE data); MinCIT, «Cómo exportar bienes» (automatic, documentary or physical inspection) — consulted 28 Dec. 2026','MinCIT, «Sistema Integrado de Inspección Simultánea – SIIS» de la VUCE (DIAN, Policía Antinarcóticos, ICA e INVIMA inspeccionan juntos con los datos de la SAE); MinCIT, «Cómo exportar bienes» (inspección automática, documental o física) — consultado el 28 dic. 2026'),
 dex:P2('DIAN, export declaration form 600: FOB value, freight and insurance boxes — consulted 28 Dec. 2026','DIAN, formulario 600 de la declaración de exportación: casillas de valor FOB, fletes y seguros — consultado el 28 dic. 2026'),
 game:P2('The agency, SAE numbers, inspection slots, the release time, the 1% scale tolerance and the inspection time (1 h at the airport, 2 h at the port) are fictional or game estimates','La agencia, los números de SAE, las citas de inspección, la hora límite, la tolerancia de báscula de 1 % y la duración de la inspección (1 h en aeropuerto, 2 h en puerto) son ficticios o estimados del juego')};
export const RULE_SRC6={docs:'permits',extra:'permits',office:'dian',sae:'dian',fob:'dex',slot:'siis',insp:'siis',notice:'game'};
export const LATER6={
 docs:{st:7,t:P2('A missing permit: the terminal does not load the cargo until it appears.','Falta un permiso: la terminal no carga la mercancía hasta que aparezca.')},
 extra:{st:7,t:P2('Documents that do not support the SAE (or a permit that does not apply) slow down the review and may cost an unneeded procedure.','Documentos que no soportan la SAE (o un permiso que no aplica) demoran la revisión y pueden costar un trámite innecesario.')},
 office:{st:7,t:P2('The SAE went to another customs office: it is rejected and the cut-off is lost.','La SAE fue a otra aduana: la rechazan y se pierde el cierre.')},
 sae:{st:9,t:P2('The declared data do not match the goods: the importing customs asks questions.','Los datos declarados no cuadran con la mercancía: la aduana de destino pregunta.')},
 fob:{st:8,t:P2('The declared FOB value is wrong: the foreign-exchange records do not match the payment.','El valor FOB declarado está mal: el registro cambiario no cuadra con el pago.')},
 slot:{st:7,t:P2('The inspection ended after the cut-off: the cargo is rolled over.','La inspección terminó después del cierre: la carga queda para la siguiente salida.')},
 insp:{st:7,t:P2('The inspection finding was handled wrong: the cargo is held longer and may be fined.','El hallazgo de la inspección se manejó mal: la carga se retiene más tiempo y puede haber sanción.')},
 notice:{st:9,t:P2('The buyer was told the wrong status: it books its customs broker on the wrong day.','Al comprador se le dio un estado equivocado: programa a su agente de aduanas el día que no es.')}};
