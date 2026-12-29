/* Cadena exportadora · Etapa 4 «Documentos» — los datos del cargo (analista documental de exportaciones).
   La factura comercial nace de la proforma (etapa 2) y cuadra con la lista de empaque (etapa 3); la prueba de origen
   depende del destino y del acuerdo comercial; los borradores del agente de carga y de la agencia de aduanas se revisan
   contra esos dos documentos. Fuentes y fecha de consulta: docs/cadena/ETAPA-4-DOCUMENTOS.md. */
import {PRODUCTS2,DESTS2,BUYERS2} from '../stage02/data.js';
export {PRODUCTS2,DESTS2,BUYERS2};
const P2=(en,es)=>[en,es];
export const REVIEWED4='2026-12-28';

/* proofs of origin the student can choose */
export const ORIGIN4={
 apc:P2('Certification of origin, Colombia–US Trade Promotion Agreement (self-certified by the exporter, art. 4.15)','Certificación de origen del Acuerdo de Promoción Comercial Colombia–EE. UU. (autocertificación del exportador, art. 4.15)'),
 bsf459:P2('Certificate of Origin BSF459, Canada–Colombia FTA (signed by the exporter)','Certificado de origen BSF459 del TLC Canadá–Colombia (lo firma el exportador)'),
 invDecl:P2('Origin declaration on the invoice (shipments up to EUR 6,000, any exporter)','Declaración de origen en la factura (envíos de hasta 6.000 euros, cualquier exportador)'),
 eur1:P2('EUR.1 movement certificate issued through DIAN (above EUR 6,000, not an approved exporter)','Certificado de circulación EUR.1 expedido por la DIAN (más de 6.000 euros, sin ser exportador autorizado)'),
 gsp:P2('GSP certificate of origin issued by DIAN (Japan\'s Generalized System of Preferences)','Certificado de origen SGP expedido por la DIAN (Sistema Generalizado de Preferencias de Japón)'),
 none:P2('No preferential proof of origin (no agreement or preference that lowers the duty)','Ninguna prueba de origen preferencial (no hay acuerdo ni preferencia que baje el arancel)')};
export const ORIGIN_ORDER4=['apc','bsf459','invDecl','eur1','gsp','none'];
/* the right proof for a destination and a value in euros (Ruta Andina is not an approved exporter: game fact) */
/* Japan has no agreement in force with Colombia: the GSP certificate is worth asking for only if the product has a GSP rate. Checked 28 Dec 2026 (search results):
   passion fruit 0810.90-210 pays 5 % and 2.5 % with GSP (Japan Tariff Association, webTARIFF; also JETRO and UNCTAD); roses, cut flowers, green coffee and toilet soap enter free for every origin; swimwear 6112.41 pays 10.9 % and
   other fruit of 0810.90 is not in the GSP list. Not confirmed for candies and rose plants: both answers are accepted there. */
export const JP4={gulupa:'gsp',physalis:'noGsp',swim:'noGsp',coffee:'free',cosmetic:'free',candy:'open',fl_roseplant:'open'};
export const jpKind=p=>JP4[p]||'free';
export const originOk4=(c,v)=>v===originNow(c)||c.dest==='jp'&&jpKind(c.product)==='open'&&(v==='gsp'||v==='none');
export function originFor(dest,eur,product='gulupa'){if(dest==='us')return 'apc';if(dest==='ca')return 'bsf459';if(dest==='uk'||dest==='nl')return eur<=6000?'invDecl':'eur1';if(dest==='jp')return jpKind(product)==='gsp'?'gsp':'none';return 'none'}
/* always with today's table: a saved case may carry the proof of an older one */
export const originNow=c=>originFor(c.dest,c.eur,c.product);
export const AGREE4={us:P2('Colombia–US Trade Promotion Agreement (in force)','Acuerdo de Promoción Comercial Colombia–EE. UU. (vigente)'),ca:P2('Canada–Colombia FTA (in force)','TLC Canadá–Colombia (vigente)'),
 uk:P2('UK–Colombia, Ecuador and Peru Trade Agreement (in force)','Acuerdo comercial Reino Unido–Colombia, Ecuador y Perú (vigente)'),nl:P2('EU–Colombia, Peru and Ecuador Trade Agreement (in force)','Acuerdo comercial UE–Colombia, Perú y Ecuador (vigente)'),
 jp:P2('No agreement in force (EPA negotiation reactivated in August 2026), but Colombia is a beneficiary of Japan\'s GSP, which covers only some products','Sin acuerdo vigente (negociación del EPA reactivada en agosto de 2026), pero Colombia es beneficiaria del SGP de Japón, que cubre solo algunos productos')};

/* words a clear commercial description must carry, by product (English) */
export const DESC4={rose:[/\broses?\b/],gulupa:[/passion ?fruit|gulupa/],physalis:[/gooseberr|physalis|golden ?berr|uchuva/],cosmetic:[/soap/],coffee:[/coffee|arabica/,/green|raw|arabica|verde/],candy:[/cand(y|ies)|loll[iy]pop|confectionery|\bsweets\b|caramels\b|toffees?\b|bonbons?\b/],swim:[/swim|bathing|bikini/],
 fl_carnMini:[/carnation/],fl_carn:[/carnation/],fl_pompon:[/chrysanthemum|pompon|pom pom|pom pon/],fl_disbud:[/chrysanthemum|disbud/],fl_alstro:[/alstroemeria/],fl_gyp:[/gypsophila|baby'?s ?breath/],fl_hydr:[/hydrangea/],fl_preserved:[/preserved/,/roses?/],fl_roseplant:[/plants?|cuttings?/,/roses?/]};
export const FRESH4=p=>/^(rose|gulupa|physalis)$/.test(p)||(p.startsWith('fl_')&&!['fl_preserved','fl_roseplant'].includes(p));

/* the fields of the third-party drafts */
export const AWB4=[['shipper',P2('Shipper','Exportador')],['consignee',P2('Consignee','Consignatario')],['from',P2('Airport / port of departure','Aeropuerto o puerto de salida')],['to',P2('Airport / port of destination','Aeropuerto o puerto de destino')],
 ['pieces',P2('Pieces (pallets)','Piezas (estibas)')],['gross',P2('Gross weight (kg)','Peso bruto (kg)')],['goods',P2('Nature and quantity of goods','Naturaleza y cantidad de la mercancía')]];
export const DEX4=[['exporter',P2('Exporter and NIT','Exportador y NIT')],['buyer',P2('Buyer','Comprador')],['country',P2('Country of destination','País de destino')],['hs',P2('Subheading','Subpartida')],
 ['qty',P2('Quantity (commercial units)','Cantidad (unidades comerciales)')],['net',P2('Net weight (kg)','Peso neto (kg)')],['gross',P2('Gross weight (kg)','Peso bruto (kg)')],['invNo',P2('Invoice number','Número de factura')],['value',P2('FOB value (USD)','Valor FOB (USD)')],['freight',P2('Freight (USD)','Fletes (USD)')],['ins',P2('Insurance (USD)','Seguros (USD)')]];

export const RULE4={
 inv:P2('The commercial invoice carries the deal of the pro forma: description, quantity, unit price, total, currency, Incoterm® with place and payment terms.','La factura comercial lleva el trato de la proforma: descripción, cantidad, precio unitario, total, moneda, Incoterm® con lugar y forma de pago.'),
 port:P2('For the United States the invoice names the port of entry (19 CFR 141.86(a)(1)); we name the destination airport or port for every buyer.','Para EE. UU. la factura nombra el puerto de entrada (19 CFR 141.86(a)(1)); nombramos el aeropuerto o puerto de destino para todo comprador.'),
 desc:P2('A clear commercial description in English, not only the subheading.','Una descripción comercial clara en inglés, no solo la subpartida.'),
 pl:P2('Packages and weights on the invoice are those of the packing list.','Los bultos y pesos de la factura son los de la lista de empaque.'),
 split:P2('When the price includes freight (CPT) or freight and insurance (CIP), show them apart from the value of the goods.','Cuando el precio incluye flete (CPT) o flete y seguro (CIP), se muestran aparte del valor de la mercancía.'),
 origin:P2('The proof of origin depends on the destination and the agreement: US self-certification, Canada BSF459, EU and UK invoice declaration up to EUR 6,000 (EUR.1 above, if not an approved exporter), and for Japan the GSP certificate issued by DIAN only if the product has a GSP rate. If the product already enters free, or has no GSP rate, the certificate lowers nothing.','La prueba de origen depende del destino y del acuerdo: autocertificación para EE. UU., BSF459 para Canadá, declaración en factura para la UE y el Reino Unido hasta 6.000 euros (EUR.1 por encima, sin ser exportador autorizado) y para Japón el certificado SGP que expide la DIAN, solo si el producto tiene tarifa SGP. Si ya entra libre, o no tiene tarifa SGP, el certificado no baja nada.'),
 review:P2('Check every field of a third-party draft against the invoice and the packing list; ask for each correction with the right value.','Revisa cada dato del borrador de un tercero contra la factura y la lista de empaque; pide cada corrección con el valor correcto.'),
 note:P2('Write one of the corrections in your own words: the document, the data, the right value and a condition (by when, or what happens before the final one).','Escribe una de las correcciones con tus palabras: el documento, el dato, el valor correcto y una condición (para cuándo, o qué debe pasar antes del definitivo).'),
 alarm:P2('Flag only real differences: a false alarm delays the shipment for nothing.','Marca solo diferencias reales: una falsa alarma demora el embarque por nada.')};
export const WHY4={
 invPo:P2('The buyer pays what the purchase order says: when the pro forma went out with a mistake, the order they sent corrects it and the invoice follows it.','El comprador paga lo que dice su orden de compra: si la proforma salió con un error, la orden que envió lo corrige y la factura la sigue.'),
 plNew:P2('Customs compares the papers with the scale: the last certified weighing replaces the earlier figure.','La aduana compara los papeles con la báscula: el último pesaje certificado reemplaza la cifra anterior.'),
 place:P2('Each Incoterm® names one kind of place: if an earlier paper carried one that does not fit, the invoice takes the right one.','Cada Incoterm® nombra un tipo de lugar: si un papel anterior traía uno que no corresponde, la factura lleva el correcto.'),
 hs:P2('The subheading classifies the goods: if an earlier paper carried a wrong one, the invoice takes the one that fits the goods.','La subpartida clasifica la mercancía: si un papel anterior traía una errada, la factura lleva la que corresponde a la mercancía.'),
 inv:P2('The bank, the buyer and both customs compare the invoice with the pro forma: any difference stops the payment or the goods.','El banco, el comprador y las dos aduanas comparan la factura con la proforma: cualquier diferencia frena el pago o la mercancía.'),
 port:P2('Customs at destination uses it to receive the entry.','La aduana de destino lo usa para recibir la declaración.'),
 desc:P2('A vague description makes customs ask questions or hold the goods.','Una descripción vaga hace que la aduana pregunte o retenga la mercancía.'),
 pl:P2('Customs compares the invoice, the packing list and the scale.','La aduana compara la factura, la lista de empaque y la báscula.'),
 split:P2('Customs values the goods; if freight and insurance are mixed in, it may use its own criterion.','La aduana valora la mercancía; si el flete y el seguro van mezclados, puede usar su propio criterio.'),
 originPolicy:P2('Where there is an agreement in force, the company always sends its proof, even when the product already enters free. For goods that already enter free, such as green coffee, the duty does not change, but the buyer receives the complete file.','Donde hay acuerdo vigente, la empresa envía siempre su prueba, aunque el producto ya entre libre. En productos que ya entran libres, como el café verde, el arancel no cambia, pero el comprador recibe el expediente completo.'),
 originIf:P2('Without the right proof the buyer cannot ask for the rate of the agreement: if the product pays a general duty in that market, it is paid in full. The company always sends it.','Sin la prueba correcta, el comprador no puede pedir la tarifa del acuerdo: si el producto paga arancel general en ese destino, lo paga completo. La empresa la envía siempre.'),
 originNone:P2('This product enters free or has no preferential rate in that market: a proof of origin lowers nothing there and only costs time and paperwork.','Este producto entra libre o no tiene tarifa preferencial en ese mercado: allí una prueba de origen no baja nada y solo cuesta tiempo y trámite.'),
 origin:P2('Without the right proof the buyer pays the full duty instead of the preferential one.','Sin la prueba correcta el comprador paga el arancel pleno en vez del preferencial.'),
 review:P2('A draft that does not match travels as a document that does not match: the cargo is held.','Un borrador que no cuadra viaja como un documento que no cuadra: la carga se retiene.'),
 note:P2('The forwarder acts on what you write: without the figure or the condition, the final document comes out wrong or late.','El agente hace lo que escribes: sin la cifra o la condición, el documento definitivo sale mal o tarde.'),
 alarm:P2('Every correction request costs a day with the forwarder or the agency.','Cada solicitud de corrección cuesta un día con el agente o la agencia.')};
export const SRC4={
 cfr:P2('19 CFR 141.86, Contents of invoices and general requirements. ecfr.gov — consulted 28 Dec. 2026','19 CFR 141.86, contenido de las facturas. ecfr.gov — consultado el 28 dic. 2026'),
 pi:P2('U.S. ITA, «Pro Forma Invoice», «Commercial Invoice» and «Packing List». trade.gov — consulted 28 Dec. 2026','U.S. ITA, «Pro Forma Invoice», «Commercial Invoice» y «Packing List». trade.gov — consultado el 28 dic. 2026'),
 fedex:P2('FedEx, «How to fill out a commercial invoice» (freight and insurance shown separately). fedex.com — consulted 28 Dec. 2026','FedEx, «How to fill out a commercial invoice» (flete y seguro por separado). fedex.com — consultado el 28 dic. 2026'),
 origin:P2('DIAN: US–Colombia TPA FAQ (art. 4.15 self-certification) and «exports under EUR 6,000 do not need EUR.1»; CBSA: BSF459; MinCIT: agreements in force and the Japan EPA reactivated on 27 Aug. 2026; Japan Customs, GSP beneficiaries as of 1 April 2026 (Colombia, no. 24) and tariff schedule 2026 (0901.11 free, 6112.41 at 10.9%); JETRO, cut flowers free; Japan Tariff Association, webTARIFF 0810.90-210 (passion fruit: 5%, GSP 2.5%); European Commission, declaration up to EUR 6,000, and UK–Andean agreement, which keeps the EU rules; DIAN: SGP certificates (code 250) — consulted 28 Dec. 2026','DIAN: preguntas del APC con EE. UU. (autocertificación, art. 4.15) y «exportaciones de menos de 6.000 euros no requieren EUR.1»; CBSA: BSF459; MinCIT: acuerdos vigentes y EPA con Japón reactivado el 27 ago. 2026; Aduana de Japón, beneficiarios del SGP al 1 de abril de 2026 (Colombia, n.º 24) y arancel 2026 (0901.11 libre, 6112.41 al 10,9 %); JETRO, flores cortadas libres; Japan Tariff Association, webTARIFF 0810.90-210 (maracuyá y afines: 5 %, SGP 2,5 %); Comisión Europea, declaración hasta 6.000 euros, y acuerdo Reino Unido–países andinos, que conserva las reglas de la UE; DIAN: certificados SGP (código 250) — consultado el 28 dic. 2026'),
 job:P2('Real job offers in Colombia for export analysts (elempleo: «make and review export documents: commercial invoices, packing lists, certificates of origin»; magneto365, 15 Jul. 2026: «make and review export documents… transport documents such as BL») — consulted 28 Dec. 2026. Same task as level 1 of the story mode.','Ofertas reales en Colombia para analistas de exportaciones (elempleo: «elaboración y revisión de documentos de exportación: facturas comerciales, listas de empaque, certificados de origen»; magneto365, 15 jul. 2026: «elaborar y revisar la documentación de exportación… documentos de transporte como BL») — consultado el 28 dic. 2026. La misma tarea del nivel 1 del modo historia.'),
 dex:P2('DIAN, export declaration form 600 (DEX): box 108 «Valor FOB US $», boxes 119–120 freight and insurance, box 122 total — consulted 28 Dec. 2026','DIAN, formulario 600 de la declaración de exportación (DEX): casilla 108 «Valor FOB US $», casillas 119–120 fletes y seguros, casilla 122 total — consultado el 28 dic. 2026'),
 class:P2('Colombian Customs Tariff, Decree 1881 of 2021 (DIAN normograma), as used in the classification of stage 1; the other goods, Analdex export reports with DIAN and DANE data (2022–2026) — consulted 28 Dec. 2026. Soap: pending validation','Arancel de Aduanas de Colombia, Decreto 1881 de 2021 (normograma DIAN), el de la clasificación de la etapa 1; los demás productos, informes de exportación de Analdex con datos de DIAN y DANE (2022–2026) — consultado el 28 dic. 2026. Jabón: pendiente de validación'),
 game:P2('Exchange rate of the day and invoice numbering: game estimate (fictional company)','Tasa de cambio del día y numeración de facturas: estimado del juego (empresa ficticia)')};
export const RULE_SRC4={inv:'pi',port:'cfr',desc:'cfr',pl:'pi',split:'fedex',origin:'origin',review:'job',note:'job',alarm:'job'};
/* one consequence per cause (the generic keys are kept for the stages that already read them) */
const at=(st,en,es)=>({st,t:P2(en,es)});
export const LATER4={
 inv:at(8,'The invoice total or quantity is not the agreed one: the bank or the buyer objects and the payment is delayed.','El total o la cantidad de la factura no son los pactados: el banco o el comprador objeta y el pago se demora.'),
 invNo:at(8,'The invoice number repeats or skips one: the bank and the buyer cannot match the payment to this shipment.','El número de factura se repite o salta uno: el banco y el comprador no pueden cruzar el pago con este envío.'),
 term:at(9,'The invoice names another Incoterm or place: at destination nobody agrees who pays which leg.','La factura nombra otro Incoterm o lugar: en destino no hay acuerdo sobre quién paga cada tramo.'),
 pay:at(8,'The payment terms on the invoice are not the agreed ones: collection is made the wrong way.','La forma de pago de la factura no es la pactada: el cobro se hace por la vía equivocada.'),
 hsInv:at(6,'The subheading on the invoice does not match the goods: the export declaration is questioned.','La subpartida de la factura no corresponde a la mercancía: la declaración de exportación queda en duda.'),
 port:at(9,'Customs at destination asks for the port of entry before receiving the goods.','La aduana de destino pide el puerto de entrada antes de recibir la mercancía.'),
 desc:at(9,'Customs at destination holds the goods to ask what they are.','La aduana de destino retiene la mercancía para preguntar qué es.'),
 pl:at(6,'Export customs stops the cargo: invoice, packing list and scale do not match.','La aduana de salida detiene la carga: factura, lista de empaque y báscula no cuadran.'),
 split:at(9,'Customs at destination may value the goods with freight and insurance inside.','La aduana de destino puede valorar la mercancía con el flete y el seguro adentro.'),
 originPolicy:at(9,'The buyer asks for the proof of the agreement that our company always sends: one more email and a day lost.','El comprador pide la prueba del acuerdo que la empresa siempre envía: un correo más y un día perdido.'),
 originIf:at(9,'Without the proof that applies, the buyer cannot ask for the rate of the agreement and pays the general duty, if there is one.','Sin la prueba que aplica, el comprador no puede pedir la tarifa del acuerdo y paga el arancel general, si lo hay.'),
 originNone:at(9,'Time and paperwork went into a proof of origin that lowers no duty for this product.','Se gastó tiempo y trámite en una prueba de origen que no baja ningún arancel para este producto.'),
 origin:at(9,'Without the proof that applies, the buyer pays the full duty instead of the preferential one.','Sin la prueba que aplica, el comprador paga el arancel pleno en vez del preferencial.'),
 awb_shipper:at(7,'The transport document names the wrong shipper and has to be reissued at the terminal.','El documento de transporte nombra mal al exportador y hay que reemitirlo en la terminal.'),
 awb_consignee:at(7,'The transport document consigns the cargo to another company.','El documento de transporte consigna la carga a otra empresa.'),
 awb_from:at(7,'The transport document shows another point of departure: the terminal does not receive the cargo against it.','El documento de transporte muestra otro punto de salida: la terminal no recibe la carga con él.'),
 awb_to:at(7,'The cargo is routed to another airport or port.','La carga sale dirigida a otro aeropuerto o puerto.'),
 awb_pieces:at(7,'The terminal counts the pallets and they do not match the transport document.','La terminal cuenta las estibas y no coinciden con el documento de transporte.'),
 awb_gross:at(7,'The terminal weighs the cargo and it does not match the transport document.','La terminal pesa la carga y no coincide con el documento de transporte.'),
 awb_goods:at(7,'The transport document declares another quantity of goods.','El documento de transporte declara otra cantidad de mercancía.'),
 dex_exporter:at(6,'The export declaration carries a wrong NIT: it is not in our name.','La declaración de exportación lleva un NIT errado: no queda a nuestro nombre.'),
 dex_buyer:at(6,'The export declaration names another buyer than the invoice.','La declaración de exportación nombra un comprador distinto al de la factura.'),
 dex_country:at(6,'The export declaration sends the goods to another country.','La declaración de exportación envía la mercancía a otro país.'),
 dex_hs:at(6,'The export declaration classifies the goods in another subheading.','La declaración de exportación clasifica la mercancía en otra subpartida.'),
 dex_qty:at(6,'The quantity declared to customs does not match the cargo.','La cantidad declarada a la aduana no coincide con la carga.'),
 dex_net:at(6,'The net weight declared to customs does not match the packing list.','El peso neto declarado a la aduana no coincide con la lista de empaque.'),
 dex_gross:at(6,'The gross weight declared to customs does not match the scale.','El peso bruto declarado a la aduana no coincide con la báscula.'),
 dex_invNo:at(6,'The export declaration cites another invoice.','La declaración de exportación cita otra factura.'),
 dex_value:at(6,'The FOB value declared to customs is wrong: the export figures do not match what is paid.','El valor FOB declarado a la aduana queda mal: las cifras de exportación no cuadran con lo que se cobra.'),
 dex_freight:at(6,'The freight declared to customs is not the one of the shipment.','El flete declarado a la aduana no es el del envío.'),
 dex_ins:at(6,'The insurance declared to customs is not the one of the shipment.','El seguro declarado a la aduana no es el del envío.'),
 review:at(7,'The cargo travels with a document that does not match and is held at the terminal or at destination.','La carga viaja con un documento que no cuadra y se retiene en la terminal o en destino.'),
 fixBad:at(7,'The forwarder or the agency types the value you asked for, and the final document still does not match.','El agente o la agencia escribe el valor que pediste y el documento definitivo sigue sin cuadrar.'),
 fixBlank:at(7,'The forwarder or the agency gets the mark without the right value and writes back to ask: the final document waits.','El agente o la agencia recibe la marca sin el valor correcto y escribe para preguntarlo: el documento definitivo espera.'),
 note:at(5,'The forwarder does not understand what to change and writes back to ask: the booking waits.','El agente no entiende qué cambiar y escribe para preguntar: la reserva espera.'),
 alarm:at(5,'A correction asked for nothing delays the booking one day.','Una corrección pedida por nada demora un día la reserva.')};
