/* data/trade.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {L} from '../i18n/i18n.js';
/* ================= trade data ================= */
export const PRODUCTS=[
 {key:'roses',name:'Fresh cut roses',bot:'Rosa spp.',hs:'0603.11',hs10:'0603.11.00.00',len:'50 cm',vars:[['Freedom','red'],['Explorer','red'],['Vendela','white'],['Mondial','white'],['Quicksand','cream']],per:250,price:.46,spread:.05,bmin:8,bmax:30,box:{L:100,W:40,H:30,net:15,gross:18}},
 {key:'carnations',name:'Fresh cut carnations',bot:'Dianthus caryophyllus',hs:'0603.12',hs10:'0603.12.90.00',len:'standard grade',vars:[['Moonlight','white'],['Don Pedro','red'],['Zeus','pink'],['Hypnosis','purple']],per:500,price:.19,spread:.03,bmin:10,bmax:35,box:{L:105,W:50,H:22,net:17,gross:21}},
 {key:'pompons',name:'Fresh cut chrysanthemums (pompons)',bot:'Chrysanthemum spp.',hs:'0603.14',hs10:'0603.14.10.00',len:'70 cm',vars:[['Baltica','white'],['Zembla','yellow'],['Calimero','green'],['Anastasia','pink']],per:400,price:.21,spread:.03,bmin:10,bmax:30,box:{L:105,W:42,H:28,net:16,gross:19}},
 {key:'hydrangeas',name:'Fresh cut hydrangeas',bot:'Hydrangea macrophylla',hs:'0603.19',hs10:'0603.19.90.10',len:'select grade',vars:[['Select White','white'],['Premium Blue','blue'],['Classic Green','green']],per:40,price:1.05,spread:.15,bmin:10,bmax:40,box:{L:100,W:50,H:30,net:14,gross:17}}
];
export const EXPORTERS=[
 {n:'Andes Bloom Export S.A.S.',city:'Funza, Cundinamarca',nit:'900.123.456-7',apt:'BOG'},
 {n:'Sabana Petals S.A.S.',city:'Madrid, Cundinamarca',nit:'901.234.567-1',apt:'BOG'},
 {n:'Oriente Flowers S.A.S.',city:'Rionegro, Antioquia',nit:'900.765.432-5',apt:'MDE'},
 {n:'Tocancipa Gardens S.A.S.',city:'Tocancipa, Cundinamarca',nit:'901.555.010-3',apt:'BOG'}
];
export const IMPORTERS=[
 {n:'Sunrise Fresh Flowers LLC',alt:'Sunrise Fresh Flower Inc.',city:'Doral, Florida',apt:'MIA'},
 {n:'Big Apple Blooms Inc.',alt:'Big Apple Bloom LLC',city:'Queens, New York',apt:'JFK'},
 {n:'Pacific Stems LLC',alt:'Pacific Stem Co.',city:'Los Angeles, California',apt:'LAX'},
 {n:'Peach State Florals Inc.',alt:'Peach State Floral LLC',city:'Atlanta, Georgia',apt:'ATL'},
 {n:'Lone Star Petals LLC',alt:'Lone Star Petal Inc.',city:'Houston, Texas',apt:'IAH'}
];
export const APT={BOG:'Bogota (BOG)',MDE:'Rionegro / Medellin (MDE)',MIA:'Miami (MIA)',JFK:'New York (JFK)',LAX:'Los Angeles (LAX)',ATL:'Atlanta (ATL)',IAH:'Houston (IAH)'};
export const RANKS=[[0,'Trade Ops Intern'],[300,'Junior Trade Analyst'],[800,'Trade Ops Analyst'],[1600,'Senior Trade Analyst'],[3000,'Export Manager']];

/* glossary: [en def, example, es def] */
export const GLOSS={
 'order summary':['The one-page sheet with every key figure of an order. All documents copy from it.','"I copied the weights from the order summary."','Hoja con todas las cifras clave de un pedido. Todos los documentos se copian de ella.'],
 'purchase order (PO)':['The document a buyer sends to confirm what they want to buy.','"Please send your purchase order so we can book the flight."','Orden de compra: el documento con que el comprador confirma lo que quiere comprar.'],
 'shipment':['The goods sent together in one transport.','"The shipment leaves Bogota tonight."','Envío: la mercancía que viaja junta en un mismo transporte.'],
 'commercial invoice':['The sales document. Customs uses it to value the goods.','"Please find attached the commercial invoice."','Factura comercial: el documento de venta. La aduana la usa para valorar la mercancía.'],
 'unit price':['The price of one unit (one stem, one kilo).','"The unit price is USD 0.48 per stem."','Precio unitario: el precio de una unidad (un tallo, un kilo).'],
 'consignee':['The person or company that receives the goods.','"The consignee is Sunrise Fresh Flowers LLC."','Consignatario: la persona o empresa que recibe la mercancía.'],
 'shipper':['The company that sends the goods (often the exporter).','"The shipper must sign the declaration."','Remitente: la empresa que envía la mercancía (casi siempre el exportador).'],
 'packing list':['Box-by-box detail of what is inside the shipment.','"The packing list does not match the invoice."','Lista de empaque: detalle caja por caja de lo que va en el envío.'],
 'net weight':['Weight of the product only, without packaging.','"Net weight is 1,500 kg."','Peso neto: solo el producto, sin empaque.'],
 'gross weight':['Weight of the product plus its packaging.','"Gross weight is 1,800 kg."','Peso bruto: producto más empaque.'],
 'mismatch':['When two documents show different figures for the same thing.','"I found a mismatch in the stem count."','Discrepancia: cuando dos documentos muestran cifras distintas para lo mismo.'],
 'air waybill (AWB)':['The air transport contract and receipt. Not a document of title.','"The AWB number is 999-12345675."','Guía aérea: contrato de transporte aéreo y recibo. No es título de propiedad.'],
 'chargeable weight':['The weight the airline bills: the higher of gross and volumetric weight.','"Freight is billed on chargeable weight."','Peso cobrable: el que factura la aerolínea, el mayor entre bruto y volumétrico.'],
 'volumetric weight':['Length x width x height in cm, divided by 6,000 (for air).','"The volumetric weight is 20 kg per box."','Peso volumétrico: largo x ancho x alto en cm, dividido entre 6.000 (carga aérea).'],
 'freight prepaid / collect':['Prepaid: the shipper pays the freight. Collect: the consignee pays.','"Freight is prepaid under CPT."','Flete prepagado (lo paga quien envía) o al cobro (lo paga quien recibe).'],
 'Incoterms':['ICC rules (latest: 2020) that say who pays each cost and where risk passes.','"We quote CIP Miami, Incoterms 2020."','Reglas de la CCI (versión 2020) que dicen quién paga cada costo y dónde pasa el riesgo.'],
 'FCA':['Free Carrier: seller delivers to the buyer\'s carrier at the named place. Buyer pays main freight.','"Our price is FCA Bogota airport."','Franco transportista: el vendedor entrega al transportista del comprador; el comprador paga el flete principal.'],
 'CPT':['Carriage Paid To: seller pays freight to destination, but risk passes at origin.','"We can offer CPT Miami."','Transporte pagado hasta: el vendedor paga el flete, pero el riesgo pasa en origen.'],
 'CIP':['Carriage and Insurance Paid To: like CPT, plus seller buys insurance (min. 110% of value).','"Under CIP we buy the cargo insurance."','Transporte y seguro pagados hasta: como CPT, y además el vendedor compra seguro (mínimo 110 %).'],
 'risk transfer':['The moment the buyer starts carrying the risk of loss or damage.','"Risk passes to the buyer when the airline receives the goods."','Transferencia del riesgo: el momento en que el comprador asume pérdidas o daños.'],
 'DEX':['Colombian export declaration. Before the flight the customs agency files the shipping authorization request (SAE) with DIAN; the DEX is filed after the airline certifies the shipment.','"The agency filed the DEX after the airline certified the shipment."','Declaración de exportación colombiana. Antes del vuelo, la agencia de aduanas presenta ante la DIAN la solicitud de autorización de embarque (SAE); la DEX se presenta después, cuando la aerolínea certifica el embarque.'],
 'FOB value':['Value of the goods without international freight and insurance.','"The declared FOB value is USD 7,523.38."','Valor FOB: valor de la mercancía sin flete ni seguro internacional.'],
 'HS code':['Harmonized System code. The first 6 digits are the same in every country.','"The HS code for fresh roses is 0603.11."','Código del Sistema Armonizado: los primeros 6 dígitos son iguales en todos los países.'],
 'customs broker':['A licensed company that files customs paperwork for importers or exporters.','"Please forward the documents to your customs broker."','Agente de aduanas: empresa autorizada que hace los trámites aduaneros.'],
 'please find attached':['Polite way to say a file is attached to an email.','"Please find attached the packing list."','Forma cortés de decir «adjunto encontrará» en un correo.'],
 'kindly':['Polite word for "please" in business emails.','"Kindly confirm receipt."','Palabra cortés para «por favor» en correos de negocios.'],
 'before check-in':['Before the cargo is delivered to the airline.','"Please correct it before check-in."','Antes de entregar la carga a la aerolínea.'],
 'citation':['A formal warning for a mistake, often with a fine.','"I got a citation for approving a wrong AWB."','Multa o amonestación formal por un error.'],
 'rush':['A busy period with more orders than usual.','"Valentine\'s rush starts next week."','Temporada alta: un periodo con más pedidos de lo normal.'],
 'audit':['An official check of records and documents.','"DIAN is running an audit today."','Auditoría: revisión oficial de registros y documentos.']
};

export const LESSONS=[
 {t:['Welcome to the trade desk','Bienvenido al escritorio de comercio'],sub:['Your job and the order summary','Tu trabajo y el order summary'],
  body:[['You are the new <b>Trade Operations Analyst</b> at a Colombian flower exporter. Before every flight, a document package goes to your boss, Juan, for approval.','Your job is simple to say and hard to do well: <b>every document must tell the same story</b>. Same boxes, same stems, same weights, same values, same codes.','The <b>order summary</b> is the source of truth. Professionals never type a quantity or a weight from memory: they copy it from the summary.'],
   ['Eres el nuevo <b>analista de operaciones de comercio</b> en una exportadora colombiana de flores. Antes de cada vuelo, un paquete de documentos llega a tu jefe, Juan, para aprobarlo.','Tu trabajo es fácil de decir y difícil de hacer bien: <b>todos los documentos deben contar la misma historia</b>. Mismas cajas, mismos tallos, mismos pesos, mismos valores, mismos códigos.','El <b>order summary</b> (resumen del pedido) es la fuente de la verdad. Un profesional nunca escribe una cantidad o un peso de memoria: lo copia del resumen.']],
  phrase:'All documents use the same figures.',
  q:['The invoice shows a quantity that is different from the order summary. Which one do you trust?','La factura muestra una cantidad distinta al order summary. ¿Cuál es la correcta?'],opts:[['The order summary','The invoice','The bigger number'],['El order summary','La factura','El número más grande']],a:0,
  why:['The order summary is the reference. The invoice must be corrected to match it.','El order summary es la referencia. La factura se corrige para que coincida con él.'],
  terms:['order summary','purchase order (PO)','shipment']},
 {t:['The commercial invoice','La factura comercial'],sub:['The sales document','El documento de venta'],
  body:[['The <b>commercial invoice</b> is the sales document. Customs in both countries use it to know what is being sold and for how much.','Each line works like this: <b>quantity x unit price = amount</b>. The lines must add up to the total. The invoice also states the <b>Incoterm</b>, the currency and who the <b>consignee</b> is.','Inspectors love simple arithmetic. A line that does not add up is the easiest error to catch, so always check it.'],
   ['La <b>commercial invoice</b> (factura comercial) es el documento de venta. La aduana de ambos países la usa para saber qué se vende y por cuánto.','Cada línea funciona así: <b>cantidad x precio unitario = valor</b>. Las líneas deben sumar el total. La factura también dice el <b>Incoterm</b>, la moneda y quién es el <b>consignee</b> (quien recibe).','A los inspectores les encanta la aritmética. Una línea que no da es el error más fácil de pillar, así que revísala siempre.']],
  phrase:'Please find attached the commercial invoice.',
  q:['2,500 stems at USD 0.44 per stem. What is the amount?','2.500 tallos a USD 0,44 cada uno. ¿Cuál es el valor?'],opts:[['USD 1,100.00','USD 1,010.00','USD 11,000.00'],['USD 1,100.00','USD 1,010.00','USD 11,000.00']],a:0,
  why:['2,500 x 0.44 = 1,100.00. Always do the multiplication yourself.','2.500 x 0,44 = 1.100,00. Haz siempre la multiplicación tú mismo.'],
  terms:['commercial invoice','unit price','consignee','shipper']},
 {t:['The packing list','La lista de empaque'],sub:['What is physically inside the boxes','Lo que va dentro de las cajas'],
  body:[['The <b>packing list</b> shows box by box what is inside: variety, stems, number of boxes, net and gross weight.','<b>Net weight</b> is the product only. <b>Gross weight</b> is product plus packaging.','How to calculate them: take the weight of <b>one box</b> from the order summary and multiply by the <b>number of boxes</b>. Example: 100 boxes, 15 kg net and 18 kg gross per box. Net = 100 x 15 = <b>1,500 kg</b>. Gross = 100 x 18 = <b>1,800 kg</b>. Do the same for each variety line; the lines must add up to the total.','At the destination, U.S. agricultural inspectors open boxes and compare them with this list. Stems, boxes and weights must match the invoice and the air waybill <b>exactly</b>.'],
   ['La <b>packing list</b> (lista de empaque) muestra caja por caja lo que va adentro: variedad, tallos, número de cajas, peso neto y bruto.','<b>Net weight</b> (peso neto) es solo el producto. <b>Gross weight</b> (peso bruto) es producto más empaque.','Cómo se calculan: toma el peso de <b>una caja</b> del order summary y multiplícalo por el <b>número de cajas</b>. Ejemplo: 100 cajas, 15 kg neto y 18 kg bruto por caja. Neto = 100 x 15 = <b>1.500 kg</b>. Bruto = 100 x 18 = <b>1.800 kg</b>. Haz lo mismo con cada variedad; las líneas deben sumar el total.','En destino, los inspectores agrícolas de EE. UU. abren cajas y las comparan con esta lista. Tallos, cajas y pesos deben coincidir <b>exactamente</b> con la factura y la guía aérea.']],
  phrase:'The packing list does not match the invoice.',
  q:['The invoice says 100 boxes and the packing list says 98. What do you do?','La factura dice 100 cajas y la lista de empaque dice 98. ¿Qué haces?'],opts:[['Stop and get it corrected before the shipment leaves','Approve it, the difference is small','Ignore it, the airline will fix it'],['Parar y hacerlo corregir antes de que salga el envío','Aprobarlo, la diferencia es pequeña','Ignorarlo, la aerolínea lo arregla']],a:0,
  why:['Any mismatch can delay release or trigger an inspection. Fix it before the cargo leaves.','Cualquier diferencia puede retrasar la liberación o causar una inspección. Se corrige antes de que salga la carga.'],
  terms:['packing list','net weight','gross weight','mismatch']},
 {t:['The air waybill','La guía aérea'],sub:['Chargeable weight: flowers are light but bulky','Peso cobrable: las flores son livianas pero voluminosas'],
  body:[['The <b>air waybill (AWB)</b> is the transport contract with the airline and a receipt for the goods. Unlike a sea bill of lading, it is <b>not</b> a document of title.','Airlines charge the <b>higher</b> of two weights: the real gross weight and the <b>volumetric weight</b>. For air cargo: <b>volumetric kg = length x width x height (cm) / 6,000</b>.','Flower boxes are big and light, so you often pay for volume. That higher number is the <b>chargeable weight</b>, and freight = chargeable weight x rate.'],
   ['La <b>air waybill (AWB)</b> o guía aérea es el contrato de transporte con la aerolínea y un recibo de la mercancía. A diferencia del conocimiento de embarque marítimo, <b>no</b> es título de propiedad.','La aerolínea cobra el <b>mayor</b> de dos pesos: el peso bruto real y el <b>peso volumétrico</b>. En carga aérea: <b>kg volumétricos = largo x ancho x alto (cm) / 6.000</b>.','Las cajas de flores son grandes y livianas, así que muchas veces pagas por volumen. Ese número mayor es el <b>chargeable weight</b> (peso cobrable), y flete = peso cobrable x tarifa.']],
  phrase:'Freight is billed on chargeable weight.',
  q:['100 boxes of 100 x 40 x 30 cm, 18 kg gross each. What is the chargeable weight?','100 cajas de 100 x 40 x 30 cm, 18 kg brutos cada una. ¿Cuál es el peso cobrable?'],opts:[['2,000 kg','1,800 kg','1,900 kg'],['2.000 kg','1.800 kg','1.900 kg']],a:0,
  why:['Volumetric per box = 100 x 40 x 30 / 6,000 = 20 kg. 20 > 18, so chargeable = 20 x 100 = 2,000 kg.','Volumétrico por caja = 100 x 40 x 30 / 6.000 = 20 kg. Como 20 > 18, el cobrable = 20 x 100 = 2.000 kg.'],
  terms:['air waybill (AWB)','chargeable weight','volumetric weight','freight prepaid / collect']},
 {t:['Incoterms for air freight','Incoterms para carga aérea'],sub:['Who pays what, and where risk passes','Quién paga qué y dónde pasa el riesgo'],
  body:[['<b>Incoterms 2020</b> are rules from the International Chamber of Commerce (ICC). They say who pays each cost and where the risk passes from seller to buyer.','For air freight use <b>FCA, CPT, CIP or DAP</b>. <b>FOB and CIF are only for sea and inland waterway</b>. Seeing FOB on an air shipment is a classic red flag.','The trap: under <b>CPT</b> and <b>CIP</b> the seller pays freight to the destination, but the <b>risk passes at origin</b>, when the goods are handed to the first carrier. Under <b>CIP</b> the seller must also buy insurance, at least <b>110% of the value</b>.'],
   ['Los <b>Incoterms 2020</b> son reglas de la Cámara de Comercio Internacional (CCI). Dicen quién paga cada costo y dónde pasa el riesgo del vendedor al comprador.','Para carga aérea se usan <b>FCA, CPT, CIP o DAP</b>. <b>FOB y CIF son solo para transporte marítimo y fluvial</b>. Ver FOB en un envío aéreo es una alerta clásica.','La trampa: en <b>CPT</b> y <b>CIP</b> el vendedor paga el flete hasta destino, pero el <b>riesgo pasa en origen</b>, cuando entrega la mercancía al primer transportista. En <b>CIP</b> el vendedor además debe comprar seguro, mínimo del <b>110 % del valor</b>.']],
  phrase:'We quote CIP Miami, Incoterms 2020.',
  q:['Roses flying from Bogota to Miami. Which Incoterm on the invoice is a red flag?','Rosas que vuelan de Bogotá a Miami. ¿Qué Incoterm en la factura es una alerta?'],opts:[['FOB Bogota','CPT Miami','FCA Bogota'],['FOB Bogotá','CPT Miami','FCA Bogotá']],a:0,
  why:['FOB is a sea-only term. For air use FCA, CPT, CIP or DAP.','FOB es solo marítimo. Para aéreo se usa FCA, CPT, CIP o DAP.'],
  terms:['Incoterms','FCA','CPT','CIP','risk transfer']},
 {t:['From the SAE to the DEX','De la SAE a la DEX'],sub:['FOB value and the HS code','Valor FOB y código arancelario'],
  body:[['Before the flight, the customs agency files the <b>shipping authorization request (SAE)</b> with <b>DIAN</b>. When the plane leaves and the airline certifies the shipment, that data goes into the <b>export declaration (DEX)</b>. Here you check the data before it is filed.','The value declared is <b>FOB</b>: the goods <b>without</b> international freight and insurance. If you sold CPT or CIP, subtract freight and insurance from the invoice total. Declaring the full invoice total is one of the most common beginner mistakes.','FOB also <b>includes the local costs</b> up to the loading point: the truck to the airport and export handling. In this game those costs are already in the flower price, so FOB = invoice total minus international freight and insurance. On DIAN Form 600 it goes in the box «Valor FOB US$».','The <b>HS code</b> must be the same on every document. The first 6 digits are international (0603.11 is fresh roses everywhere). A different code on one document is a red flag.'],
   ['Antes del vuelo, la agencia de aduanas presenta ante la <b>DIAN</b> la <b>solicitud de autorización de embarque (SAE)</b>. Cuando el avión sale y la aerolínea certifica el embarque, esos datos pasan a la <b>declaración de exportación (DEX)</b>. Aquí revisas los datos antes de presentarlos.','El valor que se declara es <b>FOB</b>: la mercancía <b>sin</b> flete ni seguro internacional. Si vendiste CPT o CIP, réstale al total de la factura el flete y el seguro. Declarar el total de la factura es uno de los errores de principiante más comunes.','El FOB también <b>incluye los costos locales</b> hasta el punto de embarque: el camión al aeropuerto y el manejo de exportación. En este juego esos costos ya van en el precio de las flores, así que FOB = total de la factura menos flete y seguro internacional. En el Formulario 600 de la DIAN va en la casilla «Valor FOB US$».','El <b>HS code</b> (código arancelario) debe ser igual en todos los documentos. Los primeros 6 dígitos son internacionales (0603.11 son rosas frescas en todo el mundo). Un código distinto en un documento es una alerta.']],
  phrase:'The declared FOB value is USD 7,523.38.',
  q:['CIP invoice total USD 11,774.96. Freight USD 4,200.00. Insurance USD 51.58. What is the FOB value for the DEX?','Factura CIP por USD 11.774,96. Flete USD 4.200,00. Seguro USD 51,58. ¿Cuál es el valor FOB para la DEX?'],opts:[['USD 7,523.38','USD 11,774.96','USD 7,574.96'],['USD 7.523,38','USD 11.774,96','USD 7.574,96']],a:0,
  why:['11,774.96 - 4,200.00 - 51.58 = 7,523.38.','11.774,96 - 4.200,00 - 51,58 = 7.523,38.'],
  terms:['DEX','FOB value','HS code','customs broker']}
];

export const BADGES=[
 {id:'onboard',n:['Onboarded','Bienvenido a bordo'],d:['Finish all six training lessons.','Termina las seis lecciones.'],xp:40},
 {id:'first',n:['First Shift','Primer turno'],d:['Complete your first day at the booth.','Completa tu primer día en la caseta.'],xp:30},
 {id:'eagle',n:['Eagle Eye','Ojo de águila'],d:['Find 25 errors in total.','Encuentra 25 errores en total.'],xp:60},
 {id:'incoterm',n:['Incoterm Guardian','Guardián del Incoterm'],d:['Catch 3 wrong Incoterms.','Atrapa 3 Incoterms equivocados.'],xp:40},
 {id:'weight',n:['Weight Watcher','Vigilante del peso'],d:['Catch 3 chargeable-weight errors.','Atrapa 3 errores de peso cobrable.'],xp:40},
 {id:'fob',n:['FOB Hero','Héroe del FOB'],d:['Catch 3 wrong FOB values on the DEX.','Atrapa 3 valores FOB equivocados en la DEX.'],xp:40},
 {id:'hs',n:['HS Detective','Detective arancelario'],d:['Catch 3 wrong HS codes.','Atrapa 3 códigos HS equivocados.'],xp:40},
 {id:'perfect',n:['Perfect Shift','Turno perfecto'],d:['Get every package of a day perfect.','Haz perfectos todos los paquetes de un día.'],xp:80},
 {id:'streak3',n:['3-Day Streak','Racha de 3 días'],d:['Work a shift 3 days in a row.','Trabaja 3 días seguidos.'],xp:50},
 {id:'streak7',n:['7-Day Streak','Racha de 7 días'],d:['Work a shift 7 days in a row.','Trabaja 7 días seguidos.'],xp:120}
];
export const CARDS=[
 {c:'Bogota',code:'BOG',f:['El Dorado is one of the busiest cargo airports in Latin America.','El Dorado es uno de los aeropuertos de carga más movidos de América Latina.'],g:['#d6345a','#f6a04d']},
 {c:'Miami',code:'MIA',f:['The main U.S. entry point for imported fresh-cut flowers.','La principal puerta de entrada de flores frescas importadas a EE. UU.'],g:['#0f9bb3','#f7c76a']},
 {c:'Rionegro',code:'MDE',f:['José María Córdova airport serves Medellin and the Antioquia flower farms.','El aeropuerto José María Córdova sirve a Medellín y a los cultivos de flores de Antioquia.'],g:['#2b7a4b','#c8e06a']},
 {c:'New York',code:'JFK',f:['JFK is New York\'s main international gateway.','JFK es la principal puerta internacional de Nueva York.'],g:['#2c3e7a','#e86b8a']},
 {c:'Los Angeles',code:'LAX',f:['The busiest airport on the U.S. West Coast.','El aeropuerto más movido de la costa oeste de EE. UU.'],g:['#f08a4b','#6a4bd6']},
 {c:'Amsterdam',code:'AMS',f:['Near Aalsmeer, home of one of the world\'s largest flower auctions.','Cerca de Aalsmeer, sede de una de las subastas de flores más grandes del mundo.'],g:['#e2572b','#2b62e2']},
 {c:'Cartagena',code:'CTG',f:['A major Colombian Caribbean port. Sea freight comes in a later level.','Un gran puerto colombiano del Caribe. La carga marítima llega en un nivel futuro.'],g:['#e2b12b','#1e8fa8']},
 {c:'Buenaventura',code:'BUN',f:['Colombia\'s main Pacific port.','El principal puerto colombiano del Pacífico.'],g:['#1e6fa8','#3bbf8a']}
];
/* desk items: pos = [left%, top%] on the desk surface */
export const SHOP=[
 {id:'mug',n:['Coffee mug','Taza de café'],p:10,d:['A pink mug for your desk.','Una taza rosada para tu escritorio.'],sp:'d_mug',pos:[2,86]},
 {id:'flag',n:['Colombian flag','Bandera de Colombia'],p:8,d:['A little flag to show where the flowers come from.','Una banderita para que se sepa de dónde vienen las flores.'],sp:'d_flag',pos:[2,4]},
 {id:'photo',n:['Family photo','Foto familiar'],p:12,d:['Your family, smiling at you from the desk.','Tu familia, sonriéndote desde el escritorio.'],sp:'d_photo',pos:[2,23]},
 {id:'plant',n:['Desk plant','Planta'],p:15,d:['Something green in the booth.','Algo verde en la caseta.'],sp:'d_plant',pos:[93,4]},
 {id:'cat',n:['Lucky cat','Gato de la suerte'],p:20,d:['Waves at you all day. Maybe it brings luck.','Te saluda todo el día. Quizá trae suerte.'],sp:'d_cat',pos:[2,43]},
 {id:'lamp',n:['Desk lamp','Lámpara de escritorio'],p:25,d:['Warm light for the late hours.','Luz cálida para las horas de la tarde.'],sp:'d_lamp',pos:[90,24]},
 {id:'globe',n:['World globe','Globo terráqueo'],p:30,d:['Every destination at your fingertips.','Todos los destinos a la mano.'],sp:'d_globe',pos:[91,48]},
 {id:'trophy',n:['Golden trophy','Trofeo dorado'],p:35,d:['For the best analyst in the terminal. That is you.','Para el mejor analista de la terminal. O sea, tú.'],sp:'d_trophy',pos:[2,64]},
 {id:'radio',n:['Old radio','Radio viejo'],p:40,d:['Unlocks Cumbia FM and Lo-fi Terminal. Tap it on your desk to switch.','Desbloquea Cumbia FM y Lo-fi Terminal. Tócalo en tu escritorio para cambiar.'],sp:'d_radio',fn:1},
 {id:'scan',n:['Error scanner','Escáner de errores'],p:60,d:['Once per day, tells you how many problems a package has.','Una vez al día, te dice cuántos problemas tiene un paquete.'],sp:'d_scan',fn:1}
];
export const EVENTS={
 normal:{n:['Regular day','Día normal'],pay:1,cases:5,msg:['Five flights on the board today. Check every package against the order summary before you stamp it.','Cinco vuelos hoy. Revisa cada paquete contra el order summary antes de sellar.']},
 rush:{n:['Valentine\'s rush','Temporada de San Valentín'],pay:1.5,cases:6,msg:['It\'s Valentine\'s rush! Six flights today, and every correct package pays 50% more. Stay calm and check the weights.','¡Llegó San Valentín! Seis vuelos hoy, y cada paquete bien revisado paga 50 % más. Calma y revisa los pesos.']},
 audit:{n:['DIAN audit','Auditoría DIAN'],pay:1.25,cases:5,audit:true,msg:['DIAN auditors are in the building. Expect more errors in the paperwork today, and better pay for catching them.','Hay auditores de la DIAN en el edificio. Hoy vienen más errores en los papeles, y se paga mejor encontrarlos.']},
 urgent:{n:['Urgent flight','Vuelo urgente'],pay:1,cases:5,urgent:2,msg:['One flight leaves early today. Package 3 must be stamped within 90 seconds for a $10 bonus.','Hoy un vuelo sale temprano. El paquete 3 debe sellarse en menos de 90 segundos para ganar $10 extra.']}
};
export const TIPS=[
 ['Start with the order summary, then check boxes and stems on every document.','Empieza por el order summary y luego revisa cajas y tallos en cada documento.'],
 ['If a box is big and light, the airline bills by volume. Check the chargeable weight.','Si la caja es grande y liviana, la aerolínea cobra por volumen. Revisa el peso cobrable.'],
 ['Reminder: FOB and CIF are for ships. We fly flowers.','Recuerda: FOB y CIF son para barcos. Nosotros volamos flores.'],
 ['Under CIP we buy the insurance. Under CPT we don\'t.','En CIP compramos el seguro. En CPT no.'],
 ['The DEX always gets the FOB value. Freight and insurance stay out.','La DEX siempre lleva el valor FOB. El flete y el seguro quedan por fuera.'],
 ['One wrong digit in the HS code and our roses become lobsters. Check it.','Un dígito mal en el código HS y nuestras rosas se vuelven langostas. Revísalo.'],
 ['Miami called. They love our roses. Let\'s not give their broker a reason to call back.','Llamaron de Miami: aman nuestras rosas. No le demos a su agente de aduanas motivos para volver a llamar.'],
 ['The coffee machine is broken again. The documents are not. Let\'s keep it that way.','La cafetera se dañó otra vez. Los documentos no. Que siga así.'],
 ['Good job so far. A clean package deserves a fast APPROVED stamp.','Vas bien. Un paquete limpio merece un sello de APPROVED rápido.']
];
export const FAMK={mom:{mom:['Mom','Mamá'],dad:['Dad','Papá']},sis:{sis:['Little sister','Hermanita'],bro:['Little brother','Hermanito']},gma:{gma:['Grandma','Abuela'],gpa:['Grandpa','Abuelo']},dog:{dog:['Dog','Perro'],cat:['Cat','Gato']}};
export const fk=k=>(typeof store.S!=='undefined'&&store.S&&store.S.famKind&&store.S.famKind[k])||k;
export const FAM=['mom','sis','gma','dog'].map(k=>{const a=[k,null];Object.defineProperty(a,1,{get:()=>FAMK[k][fk(k)]});return a});
export const petDefault=kind=>kind==='cat'?'Michi':'Firulais';
export const famN=k=>{const n=store.S&&store.S.famNames&&store.S.famNames[k];return n||(k==='dog'?petDefault(fk('dog')):'')};
export const famLabel=(k,lang)=>{const n=famN(k),r=FAM.find(f=>f[0]===k)[1][lang];return n?(k==='dog'?n:n):r};
export const famT=s=>s.replace(/\{(sis|gma|dog|mom)\}/g,(m,k)=>famN(k)||({sis:fk('sis')==='bro'?L('your little brother','tu hermanito'):L('your little sister','tu hermanita'),gma:fk('gma')==='gpa'?L('Grandpa','el abuelo'):L('Grandma','la abuela'),mom:fk('mom')==='dad'?L('Dad','papá'):L('Mom','mamá')}[k]));
export const EXTRAS=[
 {id:'cast',need:true,who:'sis',p:12,n:['{sis} fell playing soccer and needs a cast','{sis} se cayó jugando fútbol y necesita un yeso'],br:['Doctor $5 + cast $7','Consulta $5 + yeso $7'],yes:['The cast is on. {sis} will heal fine.','Ya tiene el yeso. {sis} se va a recuperar bien.'],no:['Without the cast it hurts more: {sis} got sick.','Sin el yeso le duele más: {sis} se enfermó.']},
 {id:'vet',need:true,who:'dog',p:7,n:['Vaccine for {dog}','Vacuna para {dog}'],br:['Vaccine $5 + visit $2','Vacuna $5 + consulta $2'],yes:['{dog} is protected.','{dog} quedó protegido.'],no:['{dog} caught a bug and is sick.','{dog} se enfermó.']},
 {id:'glasses',need:true,who:'gma',cons:'mood',p:9,n:['{gma} needs new reading glasses','{gma} necesita gafas nuevas para leer'],br:['Lenses $6 + frame $3','Lentes $6 + montura $3'],yes:['{gma} can read the newspaper again.','{gma} ya puede leer el periódico otra vez.'],no:['{gma} can\'t read well. Mood goes down.','{gma} no puede leer bien. Baja el ánimo.']},
 {id:'bag',who:'mom',p:14,n:['{mom} wants a bag imported from the U.S.','{mom} quiere un bolso importado de EE. UU.'],br:['Bag $8 + shipping $2 + import duty and VAT $4','Bolso $8 + envío $2 + arancel e IVA $4'],yes:['{mom} loves the new bag! Mood goes up.','¡A {mom} le encantó el bolso! Sube el ánimo.'],no:['{mom} understands: maybe next month.','{mom} entiende: será el otro mes.']},
 {id:'cake',who:'gma',p:6,n:['Birthday cake for {gma}','Torta de cumpleaños para {gma}'],br:['Cake $5 + candles $1','Torta $5 + velas $1'],yes:['Candles blown out, everyone sings! Mood goes up.','¡Sopló las velas y todos cantaron! Sube el ánimo.'],no:['A hug and a song instead of cake. Next year!','Un abrazo y una canción en vez de torta. ¡El otro año!']},
 {id:'school',who:'sis',p:8,n:['New school supplies for {sis}','Útiles nuevos para {sis}'],br:['Notebooks $5 + colors $3','Cuadernos $5 + colores $3'],yes:['So happy with the new supplies! Mood goes up.','¡Feliz con los útiles nuevos! Sube el ánimo.'],no:['The old notebooks still have pages. All good.','A los cuadernos viejos todavía les quedan hojas. Todo bien.']},
 {id:'shoes',who:'sis',p:9,n:['Imported sneakers for {sis}','Tenis importados para {sis}'],br:['Sneakers $6 + shipping $1 + duty and VAT $2','Tenis $6 + envío $1 + arancel e IVA $2'],yes:['New sneakers! Mood goes up.','¡Tenis nuevos! Sube el ánimo.'],no:['The old ones still work fine.','Los viejos todavía sirven.']}
];
export const BILL={rent:20,food:12,serv:8,trans:5,med:15,fun:10};
