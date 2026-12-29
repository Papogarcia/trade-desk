/* Cadena exportadora · Etapa 6 «Trámite aduanero» — los datos del cargo (auxiliar de agencia de aduanas).
   Soportes y vistos buenos por producto, solicitud de autorización de embarque (SAE), cita de inspección contra el
   cierre, acta de la inspección simultánea y aviso al comprador. Fuentes y fecha: docs/cadena/ETAPA-6-ADUANA.md. */
import {PRODUCTS2,DESTS2,BUYERS2} from '../stage02/data.js';
import {prod5} from '../stage05/data.js';
import {PRODUCTS0} from '../stage0/data.js';
export {PRODUCTS2,DESTS2,BUYERS2,prod5};
const P2=(en,es)=>[en,es];

/* the right subheading of each product: the ten national digits for the flowers of stage 1, else the HS digits of the game */
// Colombian 10-digit subheadings, checked 28 Dec 2026 (search results, not the full tariff text): gulupa, Decreto 2646/2007 and Analdex fruit report 2022; uchuva, Analdex 2024;
// green coffee, Analdex/DIAN Feb-Sep 2026; candies, Analdex/DANE 2024; women's swimwear, Analdex clothing report 2024; soap, Andean NANDINA code as used by SUNAT (Peru): Colombian text still to be read by a person
export const HS10CO={gulupa:'0810.90.10.30',physalis:'0810.90.50.00',coffee:'0901.11.90.00',candy:'1704.90.10.00',swim:'6112.41.00.00',cosmetic:'3401.11.00.00'};
export const hsOf6=id=>{const f=PRODUCTS0.find(p=>p.id===String(id).replace(/^fl_/,''));return f?f.code:HS10CO[id]||(PRODUCTS2[id]||prod5(id)||{}).hs||''};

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
export const OFFICES6={bog:P2('El Dorado customs (Bogotá)','Aduana El Dorado (Bogotá)'),ctg:P2('Cartagena customs','Aduana de Cartagena'),bun:P2('Buenaventura customs','Aduana de Buenaventura')};
export const OFFICE_ORDER6=['bog','ctg','bun'];

/* boxes of the SAE that come from the booking: the type of declaration, the mode and the place of loading */
export const TYPES6={single:P2('Single, definitive data','Único, datos definitivos'),prov:P2('Single, provisional data','Único, datos provisionales'),frac:P2('Split shipments','Fraccionado')};
export const TYPE_ORDER6=['prov','single','frac'];
export const MODES6={air:P2('Air','Aéreo'),sea:P2('Sea','Marítimo'),road:P2('Road','Terrestre')};
export const MODE_ORDER6=['sea','road','air'];
export const PLACES6={bog:P2('El Dorado (Bogotá)','El Dorado (Bogotá)'),mde:P2('J. M. Córdova (Rionegro)','J. M. Córdova (Rionegro)'),ctg:P2('Port of Cartagena','Puerto de Cartagena'),bun:P2('Port of Buenaventura','Puerto de Buenaventura')};
export const PLACE_ORDER6=['bun','mde','bog','ctg'];
/* simultaneous physical inspection: what the agency answers to each entity */
export const ENTS6={ica:P2('ICA','ICA'),invima:P2('INVIMA','INVIMA'),police:P2('Anti-narcotics police','Policía Antinarcóticos')};
export const ENT_ORDER6=['police','ica','invima'];
export const REPLIES6={fito:P2('Show the phytosanitary','Mostrar el fitosanitario'),reg:P2('Show the registration','Mostrar la inscripción'),open:P2('Open the boxes it chooses','Abrir las cajas que escoja'),none:P2('Nothing: no permit from it','Nada: no pide permiso suyo')};
export const REPLY_ORDER6=['none','fito','open','reg'];
/* what the anti-narcotics police asks for changes from case to case */
export const entsFor=(id,ask='open')=>({police:ask,ica:docsFor(id).includes('fito')?'fito':'none',invima:'none'});
/* the departure the notice announces, by the real status */
export const ETD6={booked:P2('The booked departure','La salida reservada'),next:P2('The next departure','La siguiente salida'),tbc:P2('No date until released','Sin fecha hasta liberarla')};
export const ETD_ORDER6=['next','booked','tbc'];

/* what the inspection record can find, row by row, and the right action */
export const ACTIONS6={ok:P2('In order','Conforme'),fix:P2('Correct (supported)','Corregir (soportado)'),hold:P2('Accept the hold','Aceptar retención')};
export const ACT_ORDER6=['ok','fix','hold'];
export const INSP_ROWS6=[['pkgs',P2('Packages (pallets)','Bultos (estibas)')],['gross',P2('Gross weight (kg)','Peso bruto (kg)')],['hs',P2('Subheading','Subpartida')],['fob',P2('FOB value (USD)','Valor FOB (USD)')]];
export const SCALE_TOL6=1;   /* % difference between the scale and the packing list taken as normal weighing variation: game estimate */

export const STATUS6={cleared:P2('Cleared for export','Autorizado para embarque'),inspection:P2('Pending: moves to the next departure','Pendiente: pasa a la siguiente salida'),held:P2('Held by customs','Retenido por la aduana')};
export const STATUS_ORDER6=['cleared','inspection','held'];

export const RULE6={
 docs:P2('Before the SAE, gather its supporting documents: the invoice, the power of attorney to the agency and the permits the product needs (ICA phytosanitary for flowers, fruit and green coffee; the Coffee Federation procedures for coffee). Do not add permits that do not apply.','Antes de la SAE, reúne sus soportes: la factura, el mandato a la agencia y los permisos que pide el producto (fitosanitario del ICA para flores, fruta y café verde; los trámites de la Federación Nacional de Cafeteros para el café). No agregues permisos que no aplican.'),
 extra:P2('Attach only what supports the SAE: a certificate of origin or an INVIMA free-sale certificate the buyer asked for are not SAE supports.','Adjunta solo lo que soporta la SAE: un certificado de origen o un certificado de venta libre del INVIMA que pidió el comprador no son soporte de la SAE.'),
 office:P2('The SAE goes to the customs office where the goods are: the port or airport of the booking.','La SAE se presenta ante la aduana donde está la mercancía: el puerto o aeropuerto de la reserva.'),
 sae:P2('The SAE carries the subheading, quantity, net and gross weights and destination of the invoice and the packing list. If their weights or packages differ, the packing list rules: it comes from the scale. If the subheading of the invoice does not fit the goods, the one in the agency instructions goes.','La SAE lleva la subpartida, la cantidad, los pesos neto y bruto y el destino de la factura y la lista de empaque. Si los pesos o bultos no coinciden, manda la lista de empaque: sale de la báscula. Si la subpartida de la factura no corresponde a la mercancía, va la del instructivo de la agencia.'),
 fob:P2('The SAE declares the FOB value in USD: in CPT and CIP, the invoice total minus freight and insurance, which go in their own boxes.','La SAE declara el valor FOB en USD: en CPT y CIP, el total de la factura menos flete y seguro, que van en sus casillas.'),
 booking:P2('The type of declaration, the mode and the place of loading come from the booking: one departure with final figures is a single shipment with definitive data.','El tipo de declaración, el modo y el lugar de embarque salen de la reserva: una sola salida con cifras finales es un embarque único con datos definitivos.'),
 slot:P2('Book the inspection after the cargo reaches the terminal, so that it ends before the carrier\'s release time; if no slot does, ask for the next departure.','Pide la inspección después de que la carga llega a la terminal, de modo que termine antes de la hora límite del transportador; si ninguna cita lo logra, pide la siguiente salida.'),
 insp:P2('In the inspection record, a difference that your documents support is corrected in the SAE; normal scale variation is in order; goods that no document explains mean a hold.','En el acta, una diferencia que tus documentos soportan se corrige en la SAE; la variación normal de la báscula es conforme; mercancía que ningún documento explica significa retención.'),
 ent:P2('In a simultaneous inspection each entity checks its own subject: the ICA the plant health of plant products, INVIMA the products under its control, the anti-narcotics police the cargo and the exporter\'s registration. If the product needs no permit from an entity, there is nothing to show it.','En la inspección simultánea cada entidad revisa lo suyo: el ICA la sanidad de lo vegetal, el INVIMA los productos bajo su control y la Policía Antinarcóticos la carga y la inscripción del exportador. Si el producto no pide permiso de una entidad, no hay nada que mostrarle.'),
 notice:P2('Tell the buyer the real status of the clearance, with the SAE number and the departure that applies.','Avísale al comprador el estado real del despacho, con el número de la SAE y la salida que corresponde.')};
export const WHY6={
 docs:P2('A missing permit stops the shipment at the terminal; an unneeded one costs time and money.','Un permiso que falta detiene el embarque en la terminal; uno innecesario cuesta tiempo y plata.'),
 extra:P2('Extra papers slow the review and can hide what is missing.','Los papeles de más demoran la revisión y pueden esconder lo que falta.'),
 office:P2('Customs can only authorise the goods that are in its jurisdiction.','La aduana solo puede autorizar la mercancía que está en su jurisdicción.'),
 sae:P2('Customs compares the SAE with the documents and the cargo: a different figure means an inspection finding.','La aduana compara la SAE con los documentos y la carga: un dato distinto es un hallazgo de inspección.'),
 fob:P2('The FOB value is the export statistic and the base for bringing the money in (stage 8).','El valor FOB es la estadística de exportación y la base para reintegrar las divisas (etapa 8).'),
 booking:P2('If a box does not match the booking, the system does not accept the request and you lose time before the cut-off.','Si una casilla no cuadra con la reserva, el sistema no acepta la solicitud y pierdes tiempo antes del cierre.'),
 ent:P2('Showing each entity what it asks for, and nothing else, lets all of them finish in one visit.','Mostrarle a cada entidad lo que pide, y nada más, permite que todas terminen en una sola visita.'),
 slot:P2('An inspection that ends after the release time makes the cargo miss its departure.','Una inspección que termina después de la hora límite hace perder la salida.'),
 insp:P2('Correcting what is supported keeps the shipment moving; hiding unexplained goods is a customs offence.','Corregir lo soportado mantiene el envío en marcha; esconder mercancía sin explicación es una infracción aduanera.'),
 notice:P2('The buyer plans its import with your status.','El comprador planea su importación con tu aviso.')};
export const SRC6={
 dian:P2('DIAN, Concept 1437 of 2024 and Ruling 906768 of 2022, citing art. 347 of Decree 1165 of 2019 (the export starts with the SAE; authorised, loaded and certified, the DEX is filed) and art. 348 (SAE before the customs office where the goods are) — consulted 28 Dec. 2026','DIAN, Concepto 1437 de 2024 y Oficio 906768 de 2022, citando el art. 347 del Decreto 1165 de 2019 (la exportación inicia con la SAE; autorizado, embarcado y certificado, se presenta la DEX) y el art. 348 (SAE ante la aduana donde está la mercancía) — consultado el 28 dic. 2026'),
 permits:P2('ProColombia guide to the ICA phytosanitary certificate; Coffee Federation and ProColombia, «Aspectos de café»; INVIMA, «Acceso a mercados internacionales» (export certificates only on request) — consulted 28 Dec. 2026','Guía de ProColombia del certificado fitosanitario del ICA; Federación Nacional de Cafeteros y ProColombia, «Aspectos de café»; INVIMA, «Acceso a mercados internacionales» (certificados de exportación solo a solicitud) — consultado el 28 dic. 2026'),
 siis:P2('MinCIT, «Sistema Integrado de Inspección Simultánea – SIIS» of the VUCE (DIAN, anti-narcotics police, ICA and INVIMA inspect together from the SAE data); MinCIT, «Cómo exportar bienes» (automatic, documentary or physical inspection) — consulted 28 Dec. 2026','MinCIT, «Sistema Integrado de Inspección Simultánea – SIIS» de la VUCE (DIAN, Policía Antinarcóticos, ICA e INVIMA inspeccionan juntos con los datos de la SAE); MinCIT, «Cómo exportar bienes» (inspección automática, documental o física) — consultado el 28 dic. 2026'),
 tipo:P2('DIAN, Ruling 902155 of 2022 (single or split shipment, with definitive or provisional data: arts. 348 to 365 of Decree 1165 of 2019) and Ruling 13459 of 2025 (arts. 349 and 350: the request carries the data of its supports, or it is not accepted) — consulted 28 Dec. 2026','DIAN, Oficio 902155 de 2022 (embarque único o fraccionado, con datos definitivos o provisionales: arts. 348 a 365 del Decreto 1165 de 2019) y Oficio 13459 de 2025 (arts. 349 y 350: la solicitud lleva los datos de sus soportes o no se acepta) — consultado el 28 dic. 2026'),
 folleto:P2('MinCIT, SIIS brochure 2025 of the VUCE (to ask for a simultaneous inspection: be registered in the VUCE, have the SAE and be registered in the anti-narcotics police module) and Circular 028 of 2020 — consulted 28 Dec. 2026','MinCIT, folleto SIIS 2025 de la VUCE (para pedir la inspección simultánea: estar registrado en la VUCE, tener la SAE y estar inscrito en el módulo de la Policía Antinarcóticos) y Circular 028 de 2020 — consultado el 28 dic. 2026'),
 dex:P2('DIAN, export declaration form 600: FOB value, freight and insurance boxes — consulted 28 Dec. 2026','DIAN, formulario 600 de la declaración de exportación: casillas de valor FOB, fletes y seguros — consultado el 28 dic. 2026'),
 game:P2('The agency, SAE numbers, inspection slots, the release time, the 1% scale tolerance and the inspection time (1 h at the airport, 2 h at the port) are fictional or game estimates','La agencia, los números de SAE, las citas de inspección, la hora límite, la tolerancia de báscula de 1 % y la duración de la inspección (1 h en aeropuerto, 2 h en puerto) son ficticios o estimados del juego')};
export const RULE_SRC6={docs:'permits',extra:'permits',office:'dian',sae:'tipo',booking:'tipo',ent:'siis',fob:'dex',slot:'siis',insp:'siis',notice:'game'};
export const LATER6={
 docs:{st:7,t:P2('A missing permit: the terminal does not load the cargo until it appears.','Falta un permiso: la terminal no carga la mercancía hasta que aparezca.')},
 extra:{st:7,t:P2('Documents that do not support the SAE (or a permit that does not apply) slow down the review and may cost an unneeded procedure.','Documentos que no soportan la SAE (o un permiso que no aplica) demoran la revisión y pueden costar un trámite innecesario.')},
 office:{st:7,t:P2('The SAE is with another customs office: it does not authorise the loading and the cargo misses the booked departure.','La SAE quedó en otra aduana: no autoriza el cargue y la carga pierde la salida reservada.')},
 booking:{st:7,t:P2('The SAE was not accepted the first time: the terminal gets the authorisation late.','La SAE no se aceptó a la primera: la terminal recibe tarde la autorización.')},
 mode:{st:7,t:P2('The SAE names another mode or place of loading: the terminal cannot match it with the cargo.','La SAE dice otro modo o lugar de embarque: la terminal no la puede cruzar con la carga.')},
 type:{st:7,t:P2('The SAE has the wrong type: with provisional data or split shipments, another declaration has to be filed after loading to close the export.','La SAE quedó con otro tipo: con datos provisionales o embarques fraccionados hay que presentar otra declaración después del cargue para cerrar la exportación.')},
 ent:{st:7,t:P2('An entity did not get what it asked for: the inspection stays open and the cargo waits.','Una entidad no recibió lo que pidió: la inspección queda abierta y la carga espera.')},
 sae:{st:9,t:P2('The declared data do not match the goods: the importing customs asks questions.','Los datos declarados no cuadran con la mercancía: la aduana de destino pregunta.')},
 fob:{st:8,t:P2('The declared FOB value is wrong: the foreign-exchange records do not match the payment.','El valor FOB declarado está mal: el registro cambiario no cuadra con el pago.')},
 slot:{st:7,t:P2('The slot did not work: the cargo misses the booked departure and moves to the next one.','La cita no sirvió: la carga pierde la salida reservada y pasa a la siguiente.')},
 insp:{st:7,t:P2('The inspection finding was handled wrong: the cargo is held longer and may be fined.','El hallazgo de la inspección se manejó mal: la carga se retiene más tiempo y puede haber sanción.')},
 notice:{st:9,t:P2('The buyer was told the wrong status: it books its customs broker on the wrong day.','Al comprador se le dio un estado equivocado: programa a su agente de aduanas el día que no es.')}};
