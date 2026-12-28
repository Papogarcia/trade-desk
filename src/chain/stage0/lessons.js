/* Cadena exportadora · Etapa 0 — lecciones cortas con Juan antes del primer caso.
   Mismo formato que las lecciones de los niveles 1 y 2: texto [inglés, español], frase para escuchar, una
   pregunta con su porqué, los términos del glosario y la fuente oficial de la regla. */
export const LESSONS0=[
 {t:['Your new job: get the company ready','Tu nuevo trabajo: dejar lista la empresa'],sub:['Foreign trade assistant at an export company','Asistente de comercio exterior en una empresa exportadora'],
  body:[['You are the new <b>Foreign Trade Assistant</b> at Ruta Andina Export, an export company in Facatativá. This week the order is fresh flowers. Before anyone sells or ships a box, someone must check that the company is <b>allowed to export</b> on the shipping date. That someone is you.',
         'Three registrations open the door: the <b>RUT</b> must show responsibility 10 (customs user) in box 53 and code <b>22 (Exporter)</b> in box 54; the company needs a <b>digital signature</b>; and a <b>VUCE</b> user, the single window where export permits are signed.',
         'Watch the dates. A certificate that is valid today but expires before the shipping date is a problem <b>today</b>.'],
        ['Eres el nuevo <b>asistente de comercio exterior</b> de Ruta Andina Export, una empresa exportadora de Facatativá. Esta semana el pedido es de flores frescas. Antes de vender o despachar una caja, alguien tiene que revisar que la empresa <b>esté habilitada para exportar</b> en la fecha de despacho. Ese alguien eres tú.',
         'Tres registros abren la puerta: el <b>RUT</b> debe tener la responsabilidad 10 (usuario aduanero) en la casilla 53 y el código <b>22 (Exportador)</b> en la casilla 54; la empresa necesita <b>firma digital</b>; y un usuario en la <b>VUCE</b>, la ventanilla única donde se firman los permisos de exportación.',
         'Fíjate en las fechas. Un certificado vigente hoy que vence antes del despacho es un problema <b>desde hoy</b>.']],
  phrase:'Before we ship, our registrations must be in force on the shipping date.',
  q:['The RUT shows responsibility 10 in box 53 but box 54 is empty. Can a customs agency file the export?','El RUT tiene la responsabilidad 10 en la casilla 53, pero la casilla 54 está vacía. ¿Puede una agencia de aduanas tramitar la exportación?'],
  opts:[['No: code 22 (Exporter) is missing in box 54','Yes: responsibility 10 is enough','Yes, if the buyer agrees'],['No: falta el código 22 (Exportador) en la casilla 54','Sí: basta con la responsabilidad 10','Sí, si el comprador está de acuerdo']],a:0,
  why:['Box 54 says what kind of customs user the company is. For exports it must show code 22.','La casilla 54 dice qué tipo de usuario aduanero es la empresa. Para exportar debe tener el código 22.'],
  terms:['RUT','digital signature','VUCE'],src:'rut'},
 {t:['Classify the product: 10 digits','Clasificar el producto: 10 dígitos'],sub:['The Customs Tariff, Decree 1881 of 2021','El Arancel de Aduanas, Decreto 1881 de 2021'],
  body:[['Every product has a <b>tariff subheading</b>. In Colombia it has 10 digits: the first 6 are the world <b>Harmonized System</b>, digits 7 and 8 are the Andean <b>NANDINA</b>, and the last 2 are national.',
         'Read what the product <b>really is</b>. Fresh cut roses are <b>0603.11.00.00</b>. Preserved or dyed roses are not fresh anymore: <b>0603.90.00.00</b>. Rose <b>plants</b> with roots are not cut flowers: <b>0602.40.00.00</b>.',
         'Some species split by type: carnations are <b>miniature (spray)</b> or other; chrysanthemums are <b>pompon</b> or other. Hydrangeas have their own line: <b>0603.19.90.10</b>.'],
        ['Todo producto tiene una <b>subpartida arancelaria</b>. En Colombia tiene 10 dígitos: los 6 primeros son el <b>Sistema Armonizado</b> mundial, el 7 y el 8 son la <b>NANDINA</b> andina, y los 2 últimos son nacionales.',
         'Lee qué es <b>de verdad</b> el producto. Las rosas frescas cortadas son <b>0603.11.00.00</b>. Las rosas preservadas o teñidas ya no son frescas: <b>0603.90.00.00</b>. Las <b>plantas</b> de rosa con raíz no son flores cortadas: <b>0602.40.00.00</b>.',
         'Algunas especies se dividen por tipo: el clavel es <b>miniatura (spray)</b> o los demás; el crisantemo es <b>pompón</b> o los demás. Las hortensias tienen su propia línea: <b>0603.19.90.10</b>.']],
  phrase:'The goods are classified under subheading 0603.11.00.00.',
  q:['The farm sells roses treated with glycerin and dye that last for months. Which subheading?','La finca vende rosas tratadas con glicerina y tinte que duran meses. ¿Qué subpartida?'],
  opts:[['0603.90.00.00 (not fresh)','0603.11.00.00 (fresh roses)','0602.40.00.00 (rose plants)'],['0603.90.00.00 (no frescas)','0603.11.00.00 (rosas frescas)','0602.40.00.00 (rosales)']],a:0,
  why:['Preserved flowers are no longer fresh, so they leave 0603.11 and go to 0603.90.','Las flores preservadas ya no son frescas, así que salen de la 0603.11 y van a la 0603.90.'],
  terms:['tariff subheading','Harmonized System (HS)','NANDINA'],src:'hs'},
 {t:['Flowers: ICA, police and the buyer','Flores: ICA, policía y el comprador'],sub:['What the farm and the buyer need','Lo que necesitan la finca y el comprador'],
  body:[['Fresh flowers need two <b>ICA</b> registrations (Resolution 2191 of 2024): the <b>production site</b> (the farm) and the <b>flower exporter</b>. Both are done in SimplifICA, and the data must match the real farm.',
         'At El Dorado the <b>Anti-narcotics Police</b> inspects flower cargo. The company must be <b>registered and updated</b> in the police module of the VUCE, or it cannot request the inspection.',
         'In the U.S., all imported cut flowers stay at the <b>port of first arrival</b> until an inspector releases them. And the TPA preference is not automatic: someone sends a <b>certification of origin</b>. Tariffs change, so always check the <b>date</b> of your source.'],
        ['Las flores frescas necesitan dos registros del <b>ICA</b> (Resolución 2191 de 2024): el del <b>lugar de producción</b> (la finca) y el de <b>exportador de flores</b>. Los dos se hacen en SimplifICA, y los datos deben coincidir con la finca real.',
         'En El Dorado la <b>Policía Antinarcóticos</b> inspecciona la carga de flores. La empresa debe estar <b>inscrita y actualizada</b> en el módulo de la policía en la VUCE, o no puede pedir la inspección.',
         'En EE. UU. toda flor cortada importada se queda en el <b>puerto de primera llegada</b> hasta que un inspector la libera. Y la preferencia del TLC no es automática: alguien envía una <b>certificación de origen</b>. Los aranceles cambian, así que revisa siempre la <b>fecha</b> de la fuente.']],
  phrase:'All imported cut flowers must be available for inspection at the first port of arrival.',
  q:['The police registration in the VUCE still shows the former legal representative. What do you do?','La inscripción ante la policía en la VUCE todavía muestra al representante legal anterior. ¿Qué haces?'],
  opts:[['Update the company data in the VUCE police module','Nothing: the name does not matter','Ask the airline to fix it'],['Actualizar los datos de la empresa en el módulo de la policía en la VUCE','Nada: el nombre no importa','Pedirle a la aerolínea que lo corrija']],a:0,
  why:['The registration must be updated. Old data is a "wrong data" problem, and the inspection cannot be requested with it.','La inscripción debe estar actualizada. Los datos viejos son un problema de «dato equivocado» y con ellos no se puede pedir la inspección.'],
  terms:['ICA','phytosanitary','port of first arrival','certification of origin'],src:'ica'}
];

/* palabras nuevas para el glosario del juego: [definición en inglés, ejemplo, definición en español] */
export const GLOSS0={
 'RUT':['Colombia\'s tax and customs registry. Exporters show responsibility 10 in box 53 and code 22 in box 54.','"Our RUT already shows code 22 (Exporter)."','Registro Único Tributario: el registro de la DIAN. El exportador tiene la responsabilidad 10 en la casilla 53 y el código 22 en la casilla 54.'],
 'digital signature':['A certificate that lets a person sign online documents with legal value. The VUCE one is not the DIAN electronic signature.','"Our digital signature expires before the shipping date."','Firma digital: certificado para firmar documentos en línea con validez legal. La de la VUCE no es la firma electrónica de la DIAN.'],
 'VUCE':['Colombia\'s Single Window for Foreign Trade, where permits and registrations are signed online.','"We register with the Anti-narcotics Police through the VUCE."','Ventanilla Única de Comercio Exterior: donde se firman en línea permisos y registros.'],
 'tariff subheading':['The 10-digit code of a product in Colombia\'s Customs Tariff.','"The goods are classified under subheading 0603.11.00.00."','Subpartida arancelaria: el código de 10 dígitos de un producto en el Arancel de Aduanas.'],
 'Harmonized System (HS)':['The world classification of goods. Its first 6 digits are the same in every country.','"The first six digits come from the Harmonized System."','Sistema Armonizado: la clasificación mundial de mercancías. Sus 6 primeros dígitos son iguales en todos los países.'],
 'NANDINA':['The common tariff nomenclature of the Andean Community (8 digits).','"Digits seven and eight come from the NANDINA."','Nomenclatura arancelaria común de la Comunidad Andina (8 dígitos).'],
 'ICA':['Colombian Agricultural Institute: registers farms, production sites and exporters of plant and animal products, and issues phytosanitary certificates.','"Our ICA exporter registration is in force."','Instituto Colombiano Agropecuario: registra fincas, lugares de producción y exportadores de productos vegetales y animales, y expide certificados fitosanitarios.'],
 'phytosanitary':['About plant health: free of pests and diseases.','"The ICA checks the phytosanitary status of the farm."','Fitosanitario: relativo a la sanidad de las plantas, libres de plagas y enfermedades.'],
 'port of first arrival':['The first U.S. port where the goods land, where they are inspected.','"The flowers are inspected at the port of first arrival, Miami."','Puerto de primera llegada: el primer puerto de EE. UU. donde llega la carga y donde la inspeccionan.'],
 'certification of origin':['A written statement that the goods are originating, to claim a trade agreement preference.','"We will send a certification of origin for the TPA."','Certificación de origen: declaración escrita de que la mercancía es originaria, para pedir la preferencia de un acuerdo comercial.']
};

/* lo que dice Juan en cada pestaña (g_ = primer caso, guiado). [inglés, español]; el inglés se escucha */
export const TIPS0={
 order:['A new order is in your mail. Read it first: product, boxes and shipping date.','Hay un pedido nuevo en tu correo. Léelo primero: producto, cajas y fecha de despacho.'],
 product:['Classify the product with the tariff book on your desk, then type the code in the shipment file.','Clasifica el producto con el libro del Arancel de tu escritorio y escribe el código en el expediente del envío.'],
 file:['Now the company file. Read each document against the company data and the <b>shipping date</b>.','Ahora la carpeta de la empresa. Lee cada documento contra los datos de la empresa y la <b>fecha de despacho</b>.'],
 procs:['Each problem you marked needs its procedure in a portal. Mind the order and the business days.','Cada problema que marcaste necesita su trámite en un portal. Ojo con el orden y los días hábiles.'],
 buyer:['Answer the buyer: every question, the subheading, what is pending and a realistic date.','Contesta al comprador: cada pregunta, la subpartida, lo pendiente y una fecha realista.'],
 date:['Check the plan board. Can we keep the shipping date, or do we reschedule?','Mira el tablero de pendientes. ¿Mantenemos la fecha de despacho o la reprogramamos?'],
 done:['Good. Everything is ready: stamp the file to close it.','Bien. Todo está listo: sella el expediente para cerrarlo.'],
 g_order:['Welcome to your desk! First, open the <b>mail</b> on the computer and read the new order.','¡Bienvenido a tu escritorio! Primero abre el <b>correo</b> en el computador y lee el pedido nuevo.'],
 g_product:['Open the <b>tariff book</b>: section II, chapter 06, heading 06.03. Type the 10 digits in the <b>shipment file</b>.','Abre el <b>libro del Arancel</b>: sección II, capítulo 06, partida 06.03. Escribe los 10 dígitos en el <b>expediente del envío</b>.'],
 g_file:['Open the <b>company file</b>. Look at <b>box 54</b> of the RUT: is code 22 there? Tap the value and say what is wrong.','Abre la <b>carpeta de la empresa</b>. Mira la <b>casilla 54</b> del RUT: ¿está el código 22? Toca el dato y di qué tiene.'],
 g_procs:['The RUT is fixed in the <b>DIAN</b> portal: add the customs quality, code 22. It is done the same day.','El RUT se corrige en el portal de la <b>DIAN</b>: agrega la calidad aduanera, código 22. Queda el mismo día.'],
 g_buyer:['Reply in the mail. The phrase buttons help: greeting, subheading, what is pending, the date, both answers, closing.','Responde en el correo. Los botones de frases ayudan: saludo, subpartida, lo pendiente, la fecha, las dos respuestas, la despedida.'],
 g_date:['The RUT is ready today, before the shipping date: <b>keep</b> the date in the shipment file. Then stamp.','El RUT queda listo hoy, antes del despacho: <b>mantén</b> la fecha en el expediente del envío. Después sella.']
};

/* what Juan says when you call him, by the next step of the day */
export const CALL0={read:['Start with the mail: the buyer sent the order and some questions.','Empieza por el correo: el comprador mandó el pedido y unas preguntas.'],hs:['Use the tariff book like a pro: section, chapter, heading, line. Fresh, preserved or a plant are different lines.','Usa el libro del Arancel como un profesional: sección, capítulo, partida, línea. Fresca, preservada o planta son líneas distintas.'],
  file:['Read every document in the folder against the company strip at the top and the shipping date. Dates that end before the shipping date count as expired.','Lee cada documento de la carpeta contra la franja de la empresa y la fecha de despacho. Lo que vence antes del despacho cuenta como vencido.'],
  procs:['Every problem has its procedure in a portal: the RUT in the DIAN, signature and police in the VUCE, the farm and the exporter in the ICA. Mind the order: without a valid signature, the VUCE signs nothing.','Cada problema tiene su trámite en un portal: el RUT en la DIAN, la firma y la policía en la VUCE, la finca y el exportador en el ICA. Ojo con el orden: sin firma vigente, la VUCE no firma nada.'],
  mail:['Answer like a professional: greeting, subheading, what is pending, a realistic date, both answers and a closing. The phrase buttons help.','Contesta como profesional: saludo, subpartida, lo pendiente, una fecha realista, las dos respuestas y una despedida. Los botones de frases ayudan.'],
  date:['Look at the plan board: if the company is ready after the shipping date, reschedule to that date or later.','Mira el tablero: si la empresa queda lista después de la fecha de despacho, reprograma para esa fecha o después.'],
 done:['Everything looks ready. Stamp the file and send it.','Todo se ve listo. Sella el expediente y envíalo.']};

/* Juan's morning email on the computer */
export const JUANMAIL0=`Good morning,\n\nNew order from Miami on your desk. Before we say yes, make sure we can really export on that date: classify the product, check every registration in the company file, file whatever is missing, and give the buyer a realistic date.\n\nThe tariff book is on your desk and the portals are open on your computer.\n\nJuan`;
export const JUANMAIL0_ES=`Buenos días:\n\nTienes un pedido nuevo de Miami en tu escritorio. Antes de decir que sí, asegúrate de que de verdad podemos exportar en esa fecha: clasifica el producto, revisa cada registro del expediente de la empresa, radica lo que falte y dale al comprador una fecha realista.\n\nEl libro del arancel está en tu escritorio y los portales están abiertos en tu computador.\n\nJuan`;

/* Conceptos en una o dos frases, para quien llega sin saberlos. Se abren solo si el estudiante los toca. */
export const CONCEPTS0={
 export:['Export','Exportar','Selling goods to a buyer in another country. Before the boxes leave, the company must be registered with several authorities.','Venderle mercancía a un comprador de otro país. Antes de que salgan las cajas, la empresa debe estar registrada ante varias entidades.'],
 ship:['Shipping date','Fecha de despacho','The day the goods leave the farm for the airport. Every document must be valid on that day, not only today.','El día en que la mercancía sale de la finca hacia el aeropuerto. Cada documento debe estar vigente ese día, no solo hoy.'],
 dian:['DIAN','DIAN','Colombia\'s tax and customs authority. It keeps the RUT and controls every export.','La autoridad de impuestos y aduanas de Colombia. Lleva el RUT y controla cada exportación.'],
 vuce:['VUCE','VUCE','Single Window for Foreign Trade: one website where permits and registrations for exporting are filed and signed.','Ventanilla Única de Comercio Exterior: un sitio web donde se radican y firman los permisos y registros para exportar.'],
 ica:['ICA','ICA','Colombian Agricultural Institute. It registers the farms, production sites and exporters of plant and animal products, so they can be certified as healthy.','Instituto Colombiano Agropecuario. Registra las fincas, los lugares de producción y los exportadores de productos vegetales y animales, para poder certificar que están sanos.'],
 rut:['RUT','RUT','Single Tax Registry: the company\'s ID card before the DIAN. Its boxes say what the company is allowed to do.','Registro Único Tributario: la cédula de la empresa ante la DIAN. Sus casillas dicen qué puede hacer la empresa.'],
 nit:['NIT','NIT','The company\'s tax number. It must be the same on every document.','El número tributario de la empresa. Debe ser el mismo en todos los documentos.'],
 b54:['Box 54, code 22','Casilla 54, código 22','Box 54 of the RUT lists the customs roles. Code 22 means «Exporter»: without it the company cannot export.','La casilla 54 del RUT dice los roles aduaneros. El código 22 es «Exportador»: sin él la empresa no puede exportar.'],
 rep:['Legal representative','Representante legal','The person who signs for the company. If the company changes representative, the registrations must be updated.','La persona que firma por la empresa. Si cambia el representante, hay que actualizar los registros.'],
 sig:['Digital signature','Firma digital','A certificate that lets the company sign online in the VUCE. It expires and must be renewed.','Un certificado que le permite a la empresa firmar en línea en la VUCE. Vence y hay que renovarlo.'],
 valid:['In force','Vigente','Valid on a given date. «Valid until 20 Dec» is a problem if the shipment leaves on 22 Dec.','Válido en una fecha. «Vigente hasta el 20 de dic» es un problema si el envío sale el 22 de dic.'],
 tariff:['Customs tariff','Arancel de Aduanas','The official book that gives every product a number (its subheading). It is ordered in sections, chapters and headings.','El libro oficial que le da un número a cada producto (su subpartida). Está ordenado en secciones, capítulos y partidas.'],
 hs:['Tariff subheading','Subpartida arancelaria','The product\'s 10-digit code. The first 6 are the same in the whole world; the last 4 are from the Andean Community and Colombia.','El código de 10 dígitos del producto. Los 6 primeros son iguales en todo el mundo; los 4 últimos son de la Comunidad Andina y de Colombia.'],
 file:['To file','Radicar','To submit a procedure officially. You get a filing number and a date when it will be ready.','Presentar un trámite oficialmente. Te dan un número de radicado y una fecha en que queda listo.'],
 bdays:['Business days','Días hábiles','Monday to Friday, without Colombian holidays. «5 business days» can be more than a week on the calendar.','De lunes a viernes, sin festivos de Colombia. «5 días hábiles» pueden ser más de una semana en el calendario.'],
 resched:['Reschedule','Reprogramar','Moving the shipment to a new date because the company will not be ready in time. Better than shipping and failing.','Mover el envío a una fecha nueva porque la empresa no estará lista a tiempo. Mejor que despachar y fallar.'],
 inspect:['Port inspection','Inspección en puerto','In the United States, imported cut flowers wait at the first airport until an inspector checks them for pests.','En Estados Unidos, las flores importadas esperan en el primer aeropuerto hasta que un inspector revisa que no traigan plagas.'],
 origin:['Certification of origin','Certificación de origen','A document that proves the flowers are Colombian, so the buyer pays less tariff under the trade agreement (TPA).','Un documento que prueba que las flores son colombianas, para que el comprador pague menos arancel gracias al tratado (TLC).']
};
