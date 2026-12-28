/* Cadena exportadora · Etapa 0 «Antes de exportar» — datos.
   Las reglas son reales y cada una lleva su fuente (ver docs/cadena/ETAPA-1-ANTES-DE-EXPORTAR.md). Las empresas, personas,
   números de registro y pedidos son ficticios. Textos: [inglés, español]. */

/* Arancel de Aduanas de Colombia, Decreto 1881 de 2021: extracto de los capítulos 06.02 y 06.03 */
export const HS_LINES=[
 {code:'0602.40.00.00',d:['Roses, grafted or not (live plants)','Rosales, incluso injertados (plantas vivas)'],h:'06.02'},
 {code:'0603.11.00.00',d:['Fresh cut roses','Rosas frescas cortadas'],h:'06.03'},
 {code:'0603.12.10.00',d:['Fresh carnations: miniature (spray)','Claveles frescos: miniatura'],h:'06.03'},
 {code:'0603.12.90.00',d:['Fresh carnations: other','Claveles frescos: los demás'],h:'06.03'},
 {code:'0603.13.00.00',d:['Fresh orchids','Orquídeas frescas'],h:'06.03'},
 {code:'0603.14.10.00',d:['Fresh chrysanthemums: pompon','Crisantemos frescos: pompones'],h:'06.03'},
 {code:'0603.14.90.00',d:['Fresh chrysanthemums: other','Crisantemos frescos: los demás'],h:'06.03'},
 {code:'0603.15.00.00',d:['Fresh lilies (Lilium spp.)','Lirios frescos (Lilium spp.)'],h:'06.03'},
 {code:'0603.19.10.00',d:['Fresh gypsophila (baby\'s breath)','Gypsophila fresca'],h:'06.03'},
 {code:'0603.19.20.00',d:['Fresh aster','Aster fresco'],h:'06.03'},
 {code:'0603.19.30.00',d:['Fresh alstroemeria','Alstroemeria fresca'],h:'06.03'},
 {code:'0603.19.40.00',d:['Fresh gerbera','Gerbera fresca'],h:'06.03'},
 {code:'0603.19.90.10',d:['Fresh hydrangeas','Hortensias frescas'],h:'06.03'},
 {code:'0603.19.90.90',d:['Other fresh cut flowers','Las demás flores frescas'],h:'06.03'},
 {code:'0603.90.00.00',d:['Cut flowers not fresh: dried, dyed, bleached, preserved','Flores no frescas: secas, teñidas, blanqueadas, preservadas'],h:'06.03'}
];

/* Productos. trap: el código equivocado más tentador (para el repaso y para explicar el error). */
export const PRODUCTS0=[
 {id:'rose',code:'0603.11.00.00',trap:'0603.90.00.00',name:['Fresh cut roses','Rosas frescas cortadas'],latin:'Rosa spp.',var:['Freedom','Explorer','Vendela','Mondial','Pink Floyd'],stems:25,unit:'bunches',box:'QB',
  spec:['Fresh, cut stems 50–60 cm, hydrated in buckets after harvest, sold in bunches of 25. Not dyed, not dried.','Tallos frescos cortados de 50–60 cm, hidratados en baldes después del corte, en ramos de 25. Ni teñidos ni secos.']},
 {id:'carnMini',code:'0603.12.10.00',trap:'0603.12.90.00',name:['Fresh miniature carnations','Clavel miniatura fresco'],latin:'Dianthus caryophyllus (spray type)',var:['Spray Mix','Spray White'],stems:10,unit:'bunches',box:'HB',
  spec:['Spray (miniature) carnations: several small blooms per stem. Fresh, cut, bunches of 10 stems.','Clavel miniatura (spray): varias flores pequeñas por tallo. Fresco, cortado, ramos de 10 tallos.']},
 {id:'carn',code:'0603.12.90.00',trap:'0603.12.10.00',name:['Fresh standard carnations','Clavel estándar fresco'],latin:'Dianthus caryophyllus (standard)',var:['Moonlight','Don Pedro'],stems:20,unit:'bunches',box:'HB',
  spec:['Standard carnations: one large bloom per stem (not spray). Fresh, cut, bunches of 20.','Clavel estándar: una flor grande por tallo (no es spray). Fresco, cortado, ramos de 20.']},
 {id:'pompon',code:'0603.14.10.00',trap:'0603.14.90.00',name:['Fresh pompon chrysanthemums','Crisantemo pompón fresco'],latin:'Chrysanthemum (pompon type)',var:['Daisy Yellow','Button White'],stems:10,unit:'bunches',box:'HB',
  spec:['Pompon chrysanthemums: many small round blooms per stem. Fresh and cut.','Crisantemo pompón: muchas flores redondas pequeñas por tallo. Fresco y cortado.']},
 {id:'disbud',code:'0603.14.90.00',trap:'0603.14.10.00',name:['Fresh disbud chrysanthemums','Crisantemo disbud fresco'],latin:'Chrysanthemum (disbud, one bloom per stem)',var:['Anastasia Green','Ping Pong'],stems:10,unit:'bunches',box:'HB',
  spec:['Disbud chrysanthemums: side buds removed, one large bloom per stem. Not pompon. Fresh and cut.','Crisantemo disbud: se quitan los botones laterales, una flor grande por tallo. No es pompón. Fresco y cortado.']},
 {id:'alstro',code:'0603.19.30.00',trap:'0603.19.90.90',name:['Fresh alstroemeria','Alstroemeria fresca'],latin:'Alstroemeria spp.',var:['Virginia','Whistler'],stems:10,unit:'bunches',box:'QB',
  spec:['Alstroemeria (Peruvian lily). Fresh, cut, bunches of 10. It is not a Lilium.','Alstroemeria (lirio del Perú). Fresca, cortada, ramos de 10. No es un Lilium.']},
 {id:'gyp',code:'0603.19.10.00',trap:'0603.19.90.90',name:['Fresh gypsophila','Gypsophila fresca'],latin:'Gypsophila paniculata',var:['Xlence','Million Star'],stems:10,unit:'bunches',box:'QB',
  spec:['Gypsophila (baby\'s breath). Fresh, cut, not tinted.','Gypsophila (velo de novia). Fresca, cortada, sin teñir.']},
 {id:'hydr',code:'0603.19.90.10',trap:'0603.19.90.90',name:['Fresh hydrangeas','Hortensias frescas'],latin:'Hydrangea macrophylla',var:['Premium White','Antique Blue'],stems:10,unit:'stems',box:'HB',
  spec:['Hydrangeas, fresh cut stems with water tubes. Not dried.','Hortensias, tallos frescos cortados con tubo de agua. No están secas.']},
 {id:'preserved',code:'0603.90.00.00',trap:'0603.11.00.00',name:['Preserved roses','Rosas preservadas'],latin:'Rosa spp. (preserved)',var:['Red Velvet','Blush'],stems:12,unit:'boxes',box:'QB',
  spec:['Roses treated with glycerin and dye so they last for months. They are no longer fresh.','Rosas tratadas con glicerina y tinte para que duren meses. Ya no son frescas.']},
 {id:'roseplant',code:'0602.40.00.00',trap:'0603.11.00.00',name:['Young rose plants','Plantas de rosa (esquejes enraizados)'],latin:'Rosa spp. (grafted, live plants)',var:['Freedom','Explorer'],stems:50,unit:'trays',box:'FB',
  spec:['Grafted rose plants with roots, for a U.S. nursery to plant. They are plants, not cut flowers.','Plantas de rosa injertadas, con raíz, para que un vivero de EE. UU. las siembre. Son plantas, no flores cortadas.']}
];

/* El expediente de la empresa: tarjetas y defectos posibles.
   status: lo que el jugador marca (ok | missing | expired | wrong). fix: la acción correcta para corregirlo. */
export const CARDS0={
 rut:{t:['RUT (tax and customs registration)','RUT (Registro Único Tributario)'],auth:'DIAN · Formulario 001',src:'rut',
  defects:{no22:{status:'missing',fields:['b54'],fix:'rut22'},no10:{status:'missing',fields:['b53','b54'],fix:'rut10'}}},
 sig:{t:['Digital signature certificate','Certificado de firma digital'],auth:'Entidad de certificación digital',src:'sig',
  defects:{expired:{status:'expired',fields:['validUntil'],fix:'sigRenew'}}},
 vuce:{t:['VUCE user account','Usuario en la VUCE'],auth:'MinCIT · VUCE',src:'vuce',
  defects:{missing:{status:'missing',fields:['status'],fix:'vuceReg'}}},
 icaLp:{t:['ICA · Production site registration','ICA · Registro del lugar de producción'],auth:'ICA · SimplifICA',src:'ica',
  defects:{expired:{status:'expired',fields:['validUntil'],fix:'icaLpRenew'},wrong:{status:'mismatch',fields:['farm'],fix:'icaLpUpdate'}}},
 icaEx:{t:['ICA · Flower exporter registration','ICA · Registro de exportador de flores'],auth:'ICA · SimplifICA',src:'ica',
  defects:{missing:{status:'missing',fields:['number'],fix:'icaExReg'},expired:{status:'expired',fields:['validUntil'],fix:'icaExRenew'}}},
 ponal:{t:['Anti-narcotics Police · exporter registration (VUCE)','Policía Antinarcóticos · inscripción del exportador (VUCE)'],auth:'Policía Nacional · DIRAN',src:'ponal',
  defects:{missing:{status:'missing',fields:['status'],fix:'ponalReg'},wrong:{status:'mismatch',fields:['rep'],fix:'ponalUpdate'}}}
};
/* the values of each document that can be tapped to report a problem */
export const FIELDS0={rut:['nit','name','rep','b53','b54','updated'],sig:['holder','serial','validUntil'],vuce:['user','status'],icaLp:['number','farm','validUntil'],icaEx:['number','holder','validUntil'],ponal:['status','rep','updated']};
export const CARD_ORDER=['rut','sig','vuce','icaLp','icaEx','ponal'];
export const ISSUES=[['missing',['Missing','Falta']],['expired',['Expired on the shipping date','Vencido en la fecha de despacho']],['mismatch',['Does not match the company','No coincide con la empresa']]];
export const STATUS=[['ok',['OK','OK']],...ISSUES];

/* acciones para corregir (para cada tarjeta se muestran la correcta y dos que no sirven) */
export const FIXES={
 rut22:['Update the RUT: add code 22 (Exporter) in box 54','Actualizar el RUT: agregar el código 22 (Exportador) en la casilla 54'],
 rut10:['Update the RUT: add responsibility 10 (customs user) in box 53, then code 22 in box 54','Actualizar el RUT: agregar la responsabilidad 10 (usuario aduanero) en la casilla 53 y luego el código 22 en la casilla 54'],
 sigRenew:['Renew the digital signature certificate before signing in the VUCE','Renovar el certificado de firma digital antes de firmar en la VUCE'],
 vuceReg:['Register the company as a VUCE user (needs a valid digital signature)','Inscribir la empresa como usuario de la VUCE (necesita una firma digital vigente)'],
 icaLpRenew:['Renew the production site registration with the ICA in SimplifICA','Renovar el registro del lugar de producción ante el ICA en SimplifICA'],
 icaLpUpdate:['Request a modification of the ICA registration so it matches the real farm','Pedir al ICA la modificación del registro para que coincida con la finca real'],
 icaExReg:['Apply for the flower exporter registration with the ICA in SimplifICA','Solicitar el registro de exportador de flores ante el ICA en SimplifICA'],
 icaExRenew:['Renew the flower exporter registration with the ICA','Renovar el registro de exportador de flores ante el ICA'],
 ponalReg:['Register the exporter with the Anti-narcotics Police through the VUCE module','Inscribir la empresa exportadora ante la Policía Antinarcóticos por el módulo de la VUCE'],
 ponalUpdate:['Update the exporter\'s data with the Anti-narcotics Police in the VUCE module','Actualizar los datos de la empresa ante la Policía Antinarcóticos en el módulo de la VUCE'],
 /* acciones que no sirven (distractores) */
 x_chamber:['Ask the Chamber of Commerce to stamp the invoice','Pedir a la Cámara de Comercio que selle la factura'],
 x_wait:['Ship anyway and fix it after the flight','Despachar de todos modos y arreglarlo después del vuelo'],
 x_airline:['Ask the airline to sign on behalf of the company','Pedir a la aerolínea que firme a nombre de la empresa'],
 x_dianSig:['Use the DIAN electronic signature instead (it is the same)','Usar la firma electrónica de la DIAN (es la misma)'],
 x_buyer:['Ask the buyer in Miami to register for us','Pedirle al comprador de Miami que haga el registro por nosotros']
};
export const DISTRACT=['x_chamber','x_wait','x_airline','x_dianSig','x_buyer'];

/* Preguntas del comprador */
export const Q0={
 inspect:{q:['Will our flowers be inspected when they arrive in the United States?','¿Inspeccionarán nuestras flores cuando lleguen a Estados Unidos?'],src:'inspect',
  o:[['Yes. All imported cut flowers must be available for inspection at the first U.S. port of arrival (Miami) until they are released.','Sí. Toda flor cortada importada debe quedar disponible para inspección en el primer puerto de llegada (Miami) hasta que la liberen.'],
     ['No. They are inspected in Colombia, so the U.S. does not inspect them again.','No. Se inspeccionan en Colombia, así que EE. UU. no las vuelve a inspeccionar.'],
     ['Only if a box arrives damaged.','Solo si una caja llega dañada.']],a:0},
 origin:{q:['Can we claim the U.S.–Colombia TPA preference? What do we need?','¿Podemos pedir la preferencia del TLC Colombia–EE. UU.? ¿Qué necesitamos?'],src:'origin',
  o:[['Yes, with a certification of origin. It has no official form, but it must include the minimum data, and the exporter, the producer or the importer can issue it.','Sí, con una certificación de origen. No tiene formato oficial, pero debe tener el contenido mínimo, y la puede emitir el exportador, el productor o el importador.'],
     ['Yes, automatically. No document is needed.','Sí, automáticamente. No hace falta ningún documento.'],
     ['Only with a certificate stamped by the U.S. Embassy in Bogotá.','Solo con un certificado sellado por la Embajada de EE. UU. en Bogotá.']],a:0},
 brief:{q:['Our 2025 market brief says Colombian roses enter the U.S. duty-free. Can we quote with that?','Nuestra ficha de mercado de 2025 dice que las rosas colombianas entran a EE. UU. sin arancel. ¿Podemos cotizar con eso?'],src:'tariff',
  o:[['No. Tariffs changed: since July 24, 2026 the U.S. charges additional Section 301 duties on products of 60 economies. Check the current official HTS before quoting.','No. Los aranceles cambiaron: desde el 24 de julio de 2026 EE. UU. cobra derechos adicionales de la sección 301 a productos de 60 economías. Hay que revisar el HTS oficial vigente antes de cotizar.'],
     ['Yes. The TPA fixed the duty at zero forever.','Sí. El TLC dejó el arancel en cero para siempre.'],
     ['Yes, a market brief is an official source.','Sí, una ficha de mercado es una fuente oficial.']],a:0}
};

/* Fuente oficial de cada regla [inglés, español] */
export const SRC0={
 hs:['DIAN · Colombian Customs Tariff, Decree 1881 of 2021 (in force since Jan 1, 2022), headings 06.02 and 06.03.','DIAN · Arancel de Aduanas, Decreto 1881 de 2021 (rige desde el 1 de enero de 2022), partidas 06.02 y 06.03.'],
 rut:['DIAN · «Step by step: customs representative in the RUT» (box 53 responsibility 10, box 54 code 22 Exporter); DIAN Ruling 8660 of 2024.','DIAN · «Paso a paso: representante aduanero en el RUT» (casilla 53 responsabilidad 10, casilla 54 código 22 Exportador); DIAN, Oficio 8660 de 2024.'],
 sig:['MinCIT · VUCE «Guide to request a digital signature» (2025, 2026): the VUCE digital signature is different from the DIAN electronic signature.','MinCIT · VUCE, «Guía para solicitud de firma digital» (2025, 2026): la firma digital de la VUCE es distinta de la firma electrónica de la DIAN.'],
 vuce:['MinCIT · VUCE: to submit export procedures the user must be registered in the VUCE, with a digital signature.','MinCIT · VUCE: para hacer trámites de exportación el usuario debe estar inscrito en la VUCE, con firma digital.'],
 ica:['ICA · Resolution 2191 of 2024 (repeals Res. 63625 of 2020): registrations of the production site for export and of the flower exporter, in SimplifICA.','ICA · Resolución 2191 de 2024 (deroga la 63625 de 2020): registros del lugar de producción para exportación y de exportador de flores, en SimplifICA.'],
 ponal:['VUCE · SIIS brochure 2025: to request simultaneous inspection the exporter must be registered and updated in the Anti-narcotics Police module.','VUCE · Folleto SIIS 2025: para pedir la inspección simultánea el exportador debe estar inscrito y actualizado en el módulo de la Policía Antinarcóticos.'],
 inspect:['USDA APHIS · 7 CFR § 319.74-2(a): imported cut flowers must be made available for inspection at the port of first arrival.','USDA APHIS · 7 CFR § 319.74-2(a): las flores cortadas importadas deben quedar disponibles para inspección en el puerto de primera llegada.'],
 origin:['DIAN · FAQ on the Colombia–U.S. TPA (art. 4.15): the certification has no set format and may be issued by the importer, exporter or producer.','DIAN · Preguntas frecuentes del APC Colombia–EE. UU. (art. 4.15): la certificación no tiene formato preestablecido y la puede emitir el importador, el exportador o el productor.'],
 tariff:['USTR · Federal Register 2026-15181 (91 FR 47318) and CBP CSMS #69326983: additional Section 301 duties from July 24, 2026.','USTR · Federal Register 2026-15181 (91 FR 47318) y CBP CSMS #69326983: derechos adicionales de la sección 301 desde el 24 de julio de 2026.'],
 plan:['DIAN self-service channels (RUT online) and ICA registration instructions (8 + 5 business days); other times are game estimates.','Canales de autogestión de la DIAN (RUT en línea) e instructivos de registro del ICA (8 + 5 días hábiles); los demás plazos son estimados del juego.'],
 email:['Business English: a reply to a buyer answers each question and states the next step.','Inglés de negocios: una respuesta a un comprador contesta cada pregunta y dice el siguiente paso.'],
 decision:['Export readiness: the company ships only when every registration is in force on the shipping date.','Preparación para exportar: la empresa despacha solo si todos los registros están vigentes en la fecha de despacho.']
};

/* Por qué cada error importa (sale en la retroalimentación y en el cuaderno de errores) */
export const WHY0={
 hs:['The subheading decides the tariff, the permits and the statistics. Read what the product really is: fresh or not, cut flower or plant, which species and which type.','La subpartida define el arancel, los permisos y las estadísticas. Lee qué es de verdad el producto: fresco o no, flor cortada o planta, qué especie y qué tipo.'],
 rut:['Without responsibility 10 and code 22 (Exporter) in the RUT, a customs agency cannot represent the company in an export.','Sin la responsabilidad 10 y el código 22 (Exportador) en el RUT, una agencia de aduanas no puede representar a la empresa en una exportación.'],
 sig:['An expired digital signature cannot sign anything in the VUCE, so no permit or registration can be submitted.','Con la firma digital vencida no se puede firmar nada en la VUCE, así que no se puede radicar ningún permiso ni registro.'],
 vuce:['Without a VUCE account there is no Anti-narcotics registration, no simultaneous inspection and no online permits.','Sin usuario en la VUCE no hay inscripción ante Antinarcóticos, ni inspección simultánea, ni permisos en línea.'],
 ica:['Fresh cut flowers for export need an exporter registered with the ICA and a registered production site. If one of them is missing or expired, the shipment cannot get its phytosanitary support.','Las flores frescas de exportación necesitan exportador registrado ante el ICA y lugar de producción registrado. Si uno falta o está vencido, el envío no tiene soporte fitosanitario.'],
 ponal:['Flower cargo is inspected by the Anti-narcotics Police at El Dorado. An exporter that is not registered (or has old data) in the VUCE module cannot request the inspection.','La carga de flores la inspecciona la Policía Antinarcóticos en El Dorado. Una empresa no inscrita (o con datos viejos) en el módulo de la VUCE no puede pedir la inspección.'],
 inspect:['In the U.S., cut flowers stay at the port of first arrival until an inspector releases them. Plan the time for it.','En EE. UU. las flores cortadas se quedan en el puerto de primera llegada hasta que un inspector las libera. Hay que contar ese tiempo.'],
 origin:['The TPA preference is not automatic: someone must issue a certification of origin with the minimum data.','La preferencia del TLC no es automática: alguien debe emitir una certificación de origen con el contenido mínimo.'],
 tariff:['Tariffs change. Always check the date of your source and the current official schedule before quoting a price.','Los aranceles cambian. Revisa siempre la fecha de la fuente y el arancel oficial vigente antes de cotizar.'],
 plan:['Each procedure takes business days, and some need another one first (no valid digital signature, nothing can be signed in the VUCE). If the company will not be ready by the shipping date, the shipment is rescheduled and the buyer gets a realistic new date.','Cada trámite tarda días hábiles y algunos necesitan otro antes (sin firma digital vigente no se firma nada en la VUCE). Si la empresa no estará lista para la fecha de despacho, se reprograma el envío y se le da al comprador una fecha nueva realista.'],
 email:['A professional reply greets, answers every question, gives the subheading and the to-do list, and closes politely.','Una respuesta profesional saluda, contesta cada pregunta, da la subpartida y los pendientes, y cierra con cortesía.'],
 decision:['If any registration is missing or expired on the shipping date, the answer is NOT READY, with a to-do list.','Si algún registro falta o está vencido en la fecha de despacho, la respuesta es NOT READY, con lista de pendientes.']
};

/* Consecuencias que aparecerán más adelante en la cadena (vista previa al final de la etapa) */
export const LATER0={
 hs:{st:6,t:['Customs will reject or correct the export declaration because the subheading does not match the goods.','La aduana rechazará o corregirá la declaración de exportación porque la subpartida no coincide con la mercancía.']},
 rut:{st:6,t:['The customs agency cannot file the shipping request (SAE) for a company without code 22.','La agencia de aduanas no podrá presentar la solicitud de embarque (SAE) de una empresa sin código 22.']},
 sig:{st:4,t:['No permit can be signed in the VUCE: the shipment waits at the farm.','No se podrá firmar ningún permiso en la VUCE: el envío se queda esperando en la finca.']},
 vuce:{st:5,t:['Without a VUCE account the inspection cannot be booked and the cargo misses the flight.','Sin usuario en la VUCE no se agenda la inspección y la carga pierde el vuelo.']},
 ica:{st:4,t:['Without valid ICA registrations the cargo has no phytosanitary support.','Sin registros ICA vigentes la carga no tendrá soporte fitosanitario.']},
 ponal:{st:6,t:['The Anti-narcotics inspection cannot be requested: the boxes are held at El Dorado.','No se podrá pedir la inspección antinarcóticos: las cajas quedan retenidas en El Dorado.']},
 origin:{st:9,t:['Without a certification of origin the buyer pays the general duty in Miami and asks for a discount.','Sin certificación de origen el comprador paga el arancel general en Miami y pide un descuento.']},
 inspect:{st:9,t:['The buyer did not plan for the inspection at Miami and the flowers reach the florist late.','El comprador no contó con la inspección en Miami y las flores llegan tarde a la floristería.']},
 tariff:{st:2,t:['The price is quoted with an outdated duty and the margin disappears.','El precio se cotiza con un arancel desactualizado y se pierde el margen.']},
 late:{st:5,t:['The flight was confirmed for a date when the company was not yet ready: the booking is lost and the buyer finds out at the last minute.','Se confirmó el vuelo para una fecha en que la empresa todavía no estaba lista: se pierde la reserva y el comprador se entera a última hora.']},
 resched:{st:2,t:['You postponed a shipment that could leave on time: the buyer loses a sales day and doubts the supplier.','Aplazaste un envío que podía salir a tiempo: el comprador pierde un día de ventas y duda del proveedor.']}
};

/* Etapas de la cadena (para el mapa) */
/* 10 stages: the export diagnosis comes first (stage 0, its own modules in stage00/); this file's stage, «Before
   exporting», is stage 1. Internal names (stage0, LESSONS0…) keep their old spelling so saved games still load. */
export const CHAIN_STAGES=[
 {n:0,role:['Market intelligence analyst','Analista de inteligencia de mercados'],t:['Export diagnosis','Diagnóstico exportador'],ready:true},
 {n:1,role:['Foreign trade assistant','Asistente de comercio exterior'],t:['Before exporting','Antes de exportar'],ready:true},
 {n:2,role:['International sales executive','Ejecutivo de ventas internacionales'],t:['Negotiation and sale','Negociación y venta']},
 {n:3,role:['Packing and quality coordinator','Coordinador de empaque y calidad'],t:['Packing and cold chain','Empaque y cadena de frío']},
 {n:4,role:['Document analyst','Analista documental'],t:['Export documents','Documentos de exportación']},
 {n:5,role:['Logistics coordinator','Coordinador de logística'],t:['Booking and transport','Reserva y transporte']},
 {n:6,role:['Customs agency assistant','Auxiliar de agencia de aduanas'],t:['Customs clearance','Trámite aduanero']},
 {n:7,role:['Cargo operator','Operador de carga'],t:['Loading and transport document','Embarque y documento de transporte']},
 {n:8,role:['International treasury analyst','Analista de tesorería internacional'],t:['Payment and FX','Cobro y divisas']},
 {n:9,role:['Destination agent','Agente en destino'],t:['Arrival and delivery','Llegada y entrega']}
];

export const BUYERS0=[
 {co:'Sunrise Blooms Wholesale LLC',name:'Megan Torres',city:'Miami, FL'},
 {co:'Coral Gables Floral Supply Inc.',name:'David Chen',city:'Miami, FL'},
 {co:'Bayfront Flower Imports LLC',name:'Ashley Brooks',city:'Doral, FL'},
 {co:'Petal Point Distributors Inc.',name:'Carlos Rivera',city:'Medley, FL'}
];
export const COMPANY0={name:'Ruta Andina Export S.A.S.',nit:'901.482.337-5',farm:'Finca La Esperanza',town:'Facatativá, Cundinamarca'};

/* nombres de las reglas (resultados, panel del profesor) */
export const RULE_LABEL0={hs:['Tariff classification','Clasificación arancelaria'],plan:['Procedures and dates','Trámites y fechas'],rut:['RUT','RUT'],sig:['Digital signature','Firma digital'],vuce:['VUCE user','Usuario VUCE'],ica:['ICA registrations','Registros ICA'],ponal:['Anti-narcotics registration','Registro antinarcóticos'],inspect:['Inspection in the U.S.','Inspección en EE. UU.'],origin:['Certification of origin','Certificación de origen'],tariff:['Dated sources','Fecha de la fuente'],email:['Business email','Correo de negocios'],decision:['Final decision','Decisión final']};
