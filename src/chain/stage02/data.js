/* Cadena exportadora · Etapa 2 «Negociación y venta» — los datos del cargo (ejecutivo de ventas internacionales).
   Productos variados de Ruta Andina Export (empresa ficticia), compradores ficticios, la política comercial de la
   empresa (ficticia: márgenes, contrapartidas, matriz de pago), las reglas reales con su fuente y lo que cada error
   causa más adelante en la cadena. Fuentes y fecha de consulta: docs/cadena/ETAPA-2-NEGOCIACION.md. */
const P2=(en,es)=>[en,es];
export const REVIEWED2='2026-12-28';

/* products: HS at 6 digits (international level; the 10-digit Colombian line is set in stage 1), box in cm, gross kg per box, units per box, production + packing cost per box (USD, estimado del juego) */
export const PRODUCTS2={
 rose:{name:P2('Fresh cut roses','Rosas frescas cortadas'),hs:'0603.11',unit:P2('boxes (QB, 10 bunches of 25)','cajas (QB, 10 ramos de 25)'),box:[105,26,13],kg:9.5,cost:[38,46],mode:'air',origin:P2('Facatativá, Cundinamarca','Facatativá, Cundinamarca')},
 gulupa:{name:P2('Fresh purple passion fruit (gulupa)','Gulupa fresca'),hs:'0810.90',unit:P2('boxes of 2.3 kg','cajas de 2,3 kg'),box:[38,28,12],kg:2.6,cost:[9,12],mode:'air',origin:P2('Tibacuy, Cundinamarca','Tibacuy, Cundinamarca')},
 physalis:{name:P2('Fresh cape gooseberry (uchuva) with husk','Uchuva fresca con capuchón'),hs:'0810.90',unit:P2('boxes of 12 clamshells','cajas de 12 bandejas'),box:[40,30,11],kg:3.4,cost:[11,15],mode:'air',origin:P2('Ventaquemada, Boyacá','Ventaquemada, Boyacá')},
 cosmetic:{name:P2('Natural soap bars (gift sets)','Jabones naturales (sets de regalo)'),hs:'3401.11',unit:P2('cartons of 24 sets','cartones de 24 sets'),box:[50,40,30],kg:8.0,cost:[86,104],mode:'air',origin:P2('Medellín, Antioquia','Medellín, Antioquia')},
 coffee:{name:P2('Specialty green coffee, washed Arabica','Café verde especial, arábica lavado'),hs:'0901.11',unit:P2('bags of 70 kg','sacos de 70 kg'),box:null,kg:70.4,cost:[290,340],mode:'sea',origin:P2('Pitalito, Huila','Pitalito, Huila')},
 candy:{name:P2('Hard candies and lollipops','Caramelos duros y chupetines'),hs:'1704.90',unit:P2('cartons of 10 kg','cartones de 10 kg'),box:[50,35,30],kg:10.8,cost:[24,29],mode:'sea',origin:P2('Cali, Valle del Cauca','Cali, Valle del Cauca')},
 swim:{name:P2('Women\'s swimwear of synthetic fibres','Vestidos de baño de fibras sintéticas para mujer'),hs:'6112.41',unit:P2('cartons of 40 pieces','cartones de 40 piezas'),box:[60,40,35],kg:7.5,cost:[300,360],mode:'air',origin:P2('Medellín, Antioquia','Medellín, Antioquia')}};
export const PROD_ORDER2=['rose','gulupa','physalis','cosmetic','coffee','candy','swim'];
/* the other flowers of stage 1, so a chain shipment keeps its product. Box sizes, weights and costs per box are game
   estimates (QB, HB and FB are the usual flower box names). */
const FLBOX={QB:{box:[105,26,13],kg:9.5,cost:[30,46]},HB:{box:[105,52,26],kg:16,cost:[55,80]},FB:{box:[105,52,52],kg:22,cost:[60,90]}};
const FLOWERS=[['carnMini','0603.12','Fresh miniature carnations','Clavel miniatura fresco','bunches','ramos','QB'],['carn','0603.12','Fresh standard carnations','Clavel estándar fresco','bunches','ramos','QB'],
 ['pompon','0603.14','Fresh pompon chrysanthemums','Crisantemo pompón fresco','bunches','ramos','QB'],['disbud','0603.14','Fresh disbud chrysanthemums','Crisantemo disbud fresco','bunches','ramos','QB'],
 ['alstro','0603.19','Fresh alstroemeria','Alstroemeria fresca','bunches','ramos','QB'],['gyp','0603.19','Fresh gypsophila','Gypsophila fresca','bunches','ramos','QB'],
 ['hydr','0603.19','Fresh hydrangeas','Hortensias frescas','stems','tallos','HB'],['preserved','0603.90','Preserved roses','Rosas preservadas','boxes','cajas','QB'],['roseplant','0602.40','Young rose plants','Plantas de rosa (esquejes enraizados)','trays','bandejas','FB']];
for(const [id,hs,en,es,uE,uS,bx] of FLOWERS){const b=FLBOX[bx],per=bx==='QB'?(uE==='bunches'?10:8):bx==='HB'?(uE==='bunches'?16:12):20;
 PRODUCTS2['fl_'+id]={name:P2(en,es),hs,unit:P2(`boxes (${bx}, ${per} ${uE})`,`cajas (${bx}, ${per} ${uS})`),box:b.box,kg:b.kg,cost:b.cost,mode:'air',origin:P2('Sabana de Bogotá, Cundinamarca','Sabana de Bogotá, Cundinamarca'),flower:id,per,box0:bx}}

/* ports and airports */
export const ORIGIN_PLACES={air:{id:'bog',name:'Bogotá, El Dorado Airport (BOG)'},sea:[{id:'ctg',name:'Cartagena (Colombia)'},{id:'bun',name:'Buenaventura (Colombia)'}]};
export const DESTS2={
 us:{city:'Miami, FL',air:'Miami (MIA)',sea:'Port Everglades, FL',flag:'🇺🇸',country:P2('United States','Estados Unidos')},
 ca:{city:'Toronto, ON',air:'Toronto (YYZ)',sea:'Montreal, QC',flag:'🇨🇦',country:P2('Canada','Canadá')},
 uk:{city:'London',air:'London Heathrow (LHR)',sea:'Felixstowe',flag:'🇬🇧',country:P2('United Kingdom','Reino Unido')},
 nl:{city:'Aalsmeer',air:'Amsterdam Schiphol (AMS)',sea:'Rotterdam',flag:'🇳🇱',country:P2('Netherlands','Países Bajos')},
 jp:{city:'Tokyo',air:'Tokyo Narita (NRT)',sea:'Yokohama',flag:'🇯🇵',country:P2('Japan','Japón')}};

/* fictional buyers with fictional credit files */
/* buyers by line of business: general importers buy anything; a flower wholesaler buys only flowers */
export const buyerFits=(b,product)=>!b.chain&&(!b.flowers||product==='rose'||String(product).startsWith('fl_'));
export const BUYERS2=[
 {id:'b1',co:'Harbor Lane Imports LLC',name:'Laura Bennett',dest:'us',style:'brief'},
 {id:'b2',co:'Maple Market Trading Inc.',name:'Olivia Martin',dest:'ca',style:'warm'},
 {id:'b3',co:'Thistle & Co. Imports Ltd',name:'James Whitaker',dest:'uk',style:'formal'},
 {id:'b4',co:'Tulip Gate Trading B.V.',name:'Sanne de Vries',dest:'nl',style:'direct'},
 {id:'b5',co:'Sakura Select K.K.',name:'Kenji Watanabe',dest:'jp',style:'formal'},
 {id:'b6',co:'Sunrise Blooms Wholesale LLC',name:'Megan Torres',dest:'us',style:'tough',flowers:true},
 /* the other Miami buyers of stage 1, so the chain keeps the same buyer */
 {id:'b7',co:'Coral Gables Floral Supply Inc.',name:'David Chen',dest:'us',style:'warm',chain:true},
 {id:'b8',co:'Bayfront Flower Imports LLC',name:'Ashley Brooks',dest:'us',style:'brief',chain:true},
 {id:'b9',co:'Petal Point Distributors Inc.',name:'Carlos Rivera',dest:'us',style:'direct',chain:true}];
/* credit profiles: how the buyer has paid us; the company policy decides the payment term from this (estimado del juego) */
export const PROFILES2={
 newb:{t:P2('New buyer, no history with us','Comprador nuevo, sin historial con nosotros'),years:0,late:0},
 good:{t:P2('Buys from us for 3 years, always pays on time','Nos compra hace 3 años, siempre paga a tiempo'),years:3,late:0},
 late:{t:P2('Buys from us for 2 years, paid 3 invoices 25–40 days late','Nos compra hace 2 años, pagó 3 facturas con 25–40 días de retraso'),years:2,late:3}};

/* how much of the asked discount each profile needs to keep the whole order (game estimate, shown before deciding) */
export const KEEP2={good:.5,late:.6,newb:.75};
/* asked discount from which a buyer who gets nothing walks away (game estimate) */
export const LEAVE2=10;
/* company commercial policy (fictional: written in the manager's memo on the desk) */
export const POLICY2={minM:15,targetM:25,validity:30,bigOrder:20000};
export const PAYMENTS2={
 cia:P2('30% advance by wire, 70% before shipment (cash in advance)','30 % de anticipo por transferencia y 70 % antes del embarque (pago anticipado)'),
 lc:P2('Irrevocable letter of credit, confirmed by a Colombian bank (UCP 600)','Carta de crédito irrevocable, confirmada por un banco colombiano (UCP 600)'),
 dp:P2('Documentary collection, documents against payment (D/P, URC 522)','Cobranza documentaria, documentos contra pago (D/P, URC 522)'),
 oa:P2('Open account, 30 days from invoice, with export credit insurance','Cuenta abierta a 30 días de la factura, con seguro de crédito a la exportación'),
 oa90:P2('Open account, 90 days, no guarantee','Cuenta abierta a 90 días, sin garantía')};
export const PAY_ORDER2=['cia','lc','dp','oa','oa90'];
/* the policy matrix: which terms are acceptable for each profile and order size */
export function payOk(profile,total){
 if(profile==='newb')return total>=POLICY2.bigOrder?['cia','lc']:['cia'];
 if(profile==='late')return total>=POLICY2.bigOrder?['lc','cia']:['dp','lc','cia'];
 return ['oa','dp','lc']}

/* Incoterms® 2020 groups (ICC) */
export const TERMS2=['EXW','FCA','CPT','CIP','DAP','FAS','FOB','CFR','CIF'];
export const SEA_ONLY=['FAS','FOB','CFR','CIF'];
export const TERM_NAME={EXW:'Ex Works',FCA:'Free Carrier',CPT:'Carriage Paid To',CIP:'Carriage and Insurance Paid To',DAP:'Delivered at Place',FAS:'Free Alongside Ship',FOB:'Free On Board',CFR:'Cost and Freight',CIF:'Cost, Insurance and Freight'};
/* what the buyer wants: price at origin, freight paid to destination, or freight and insurance paid */
export const WANTS2={origin:P2('a price at origin; our forwarder picks up','un precio en origen; nuestro agente de carga recoge'),freight:P2('freight paid to the buyer\'s airport or port; the buyer insures the cargo','el flete pagado hasta el aeropuerto o puerto del comprador; el comprador asegura la carga'),insured:P2('freight and insurance paid to the buyer\'s airport or port','el flete y el seguro pagados hasta el aeropuerto o puerto del comprador')};
/* the right terms for each case. Air: the sea-only rules never fit. Sea in a container (all sea cargo of this game):
   the goods are handed over at the container terminal before they are on board, and the ICC guidance says FOB, CFR
   and CIF are not appropriate there; FCA, CPT and CIP are the rules to use. */
export function termsOk(mode,want){
 if(want==='origin')return ['FCA'];
 if(want==='freight')return ['CPT'];
 return ['CIP']}

/* rules, why, sources */
export const RULE2={term:P2('Incoterm® 2020 for the transport mode','Incoterm® 2020 según el medio de transporte'),place:P2('Named place of the Incoterm','Lugar convenido del Incoterm'),exw:P2('Price with the target margin','Precio con el margen objetivo'),
 fca:P2('Costs up to the carrier','Costos hasta el transportista'),freight:P2('Main freight on chargeable weight','Flete principal sobre el peso cobrable'),ins:P2('Insurance in CIP and CIF','Seguro en CIP y CIF'),
 pay:P2('Payment term by buyer risk','Forma de pago según el riesgo del comprador'),counter:P2('Answer to the counter-offer','Respuesta a la contraoferta'),floor:P2('Minimum margin','Margen mínimo'),
 mail:P2('Negotiation email','Correo de negociación'),class:P2('Acceptance or counter-offer','Aceptación o contraoferta'),lead:P2('Lead time','Plazo de despacho'),pi:P2('Pro forma invoice','Factura proforma'),valid:P2('Validity of the offer','Validez de la oferta')};
export const WHY2={
 term:P2('FAS, FOB, CFR and CIF are rules for sea and inland waterway transport only. Air cargo is quoted in FCA, CPT or CIP, which work for any mode.','FAS, FOB, CFR y CIF son reglas solo para transporte marítimo y fluvial. La carga aérea se cotiza en FCA, CPT o CIP, que sirven para cualquier medio.'),
 place:P2('Every Incoterm needs a named place: in F rules it is the place of delivery in Colombia; in C rules it is the destination the freight is paid to. Without it, nobody knows who pays which leg.','Todo Incoterm necesita un lugar convenido: en las reglas F es el lugar de entrega en Colombia; en las reglas C es el destino hasta donde se paga el flete. Sin él, nadie sabe quién paga cada tramo.'),
 exw:P2('A margin on the price is not a markup on the cost: price = cost ÷ (1 − margin). A 25% margin on a 100 cost is 133.33, not 125.','Un margen sobre el precio no es un recargo sobre el costo: precio = costo ÷ (1 − margen). Un margen de 25 % sobre un costo de 100 es 133,33, no 125.'),
 fca:P2('In FCA the seller pays the inland transport and the export clearance up to the carrier: those costs go on top of the product price.','En FCA el vendedor paga el transporte interno y el despacho de exportación hasta el transportista: esos costos se suman al precio del producto.'),
 freight:P2('Airlines charge the higher of the gross weight and the volumetric weight (L × W × H in cm ÷ 6,000). A light, large box can cost more than its real weight.','Las aerolíneas cobran el mayor entre el peso bruto y el peso volumétrico (largo × ancho × alto en cm ÷ 6.000). Una caja liviana y grande puede costar más que su peso real.'),
 ins:P2('Under Incoterms® 2020, CIP requires cover of the Institute Cargo Clauses (A) and CIF of clauses (C), in both cases for at least 110% of the contract price. The premium is charged on that insured value.','Con los Incoterms® 2020, CIP exige cobertura de las Cláusulas A del Instituto y CIF de las Cláusulas C, en ambos casos por al menos el 110 % del precio del contrato. La prima se cobra sobre ese valor asegurado.'),
 pay:P2('Cash in advance protects the exporter most and open account least. The company policy assigns each buyer profile the terms that keep the risk acceptable.','El pago anticipado protege más al exportador y la cuenta abierta menos. La política de la empresa asigna a cada perfil de comprador las formas que mantienen el riesgo aceptable.'),
 counter:P2('A reply that “accepts” but changes the price or the terms is a rejection and a counter-offer (CISG art. 19). Our policy: no concession without something in return.','Una respuesta que «acepta» pero cambia el precio o las condiciones es un rechazo y una contraoferta (CISG art. 19). Nuestra política: ninguna concesión sin algo a cambio.'),
 decHold:P2('There was room to give something without breaking the minimum margin. If you keep the price, the buyer orders less or leaves: a smaller discount with a condition protects both the margin and the order.','Había espacio para dar algo sin romper el margen mínimo. Si sostienes el precio, el comprador pide menos o se va: un descuento con condición protege el margen y el pedido.'),
 decOver:P2('To give less than they asked, the figure must be lower than theirs. To give all of it, the decision is «give it with a condition».','Para dar menos de lo que piden, la cifra debe ser menor que la de ellos. Para darlo completo, la decisión es «darlo con condición».'),
 floor:P2('The minimum margin is the line the executive cannot cross: below it the sale no longer leaves what the company needs to cover surprises.','El margen mínimo es la línea que el ejecutivo no puede cruzar: por debajo, la venta ya no deja lo que la empresa necesita para cubrir imprevistos.'),
 termSea:P2('This cargo goes by sea in a container, which is handed over at the terminal before it is on board. The ICC notes say FOB, CFR and CIF are not appropriate then: use FCA, CPT or CIP.','Esta carga va por mar en contenedor, que se entrega en el terminal antes de estar a bordo. Las notas de la ICC dicen que FOB, CFR y CIF no son apropiadas en ese caso: se usa FCA, CPT o CIP.'),
 class:P2('An acceptance takes the offer as it is. A reply that says “we accept if…” and changes the price or the terms rejects the offer and makes a new one (CISG art. 19): there is no contract until we accept it.','Una aceptación toma la oferta tal como está. Una respuesta que dice «aceptamos si…» y cambia el precio o las condiciones rechaza la oferta y hace una nueva (CISG art. 19): no hay contrato hasta que la aceptemos.'),
 lead:P2('The buyer plans the sale around the lead time: the days from order confirmation until the order ships. Quote the one operations gave you, in the reply and in the pro forma.','El comprador planea su venta con el plazo de despacho: los días entre la confirmación del pedido y el despacho. Cotiza el que te dio operaciones, en la respuesta y en la proforma.'),
 mail:P2('A negotiation email is short and polite: it thanks, states the position with figures, asks for something in return and sets a validity date.','Un correo de negociación es corto y cortés: agradece, da la posición con cifras, pide algo a cambio y fija una fecha de validez.'),
 pi:P2('The pro forma invoice is the quotation in invoice form; once accepted it becomes the commercial invoice, so it must carry exactly what was agreed.','La factura proforma es la cotización en forma de factura; cuando se acepta se convierte en la factura comercial, así que debe llevar exactamente lo acordado.'),
 valid:P2('An offer with a validity date protects the exporter when freight or exchange rates move. Company policy: 30 days at most.','Una oferta con fecha de validez protege al exportador cuando se mueven los fletes o la tasa de cambio. Política de la empresa: máximo 30 días.')};
export const SRC2={
 icc:P2('ICC, Incoterms® 2020 (publication 723E): rules for any mode and rules for sea and inland waterway transport. iccwbo.org — consulted 28 Dec. 2026','ICC, Incoterms® 2020 (publicación 723E): reglas para cualquier modo y reglas para transporte marítimo y fluvial. iccwbo.org — consultado el 28 dic. 2026'),
 ins:P2('Incoterms® 2020, A5 of CIP and CIF: Institute Cargo Clauses (A) for CIP, (C) for CIF, minimum 110% of the price (summary by DHL Global Forwarding) — consulted 28 Dec. 2026','Incoterms® 2020, A5 de CIP y CIF: Cláusulas A del Instituto para CIP, C para CIF, mínimo 110 % del precio (resumen de DHL Global Forwarding) — consultado el 28 dic. 2026'),
 ctr:P2('ICC, Incoterms® 2020, explanatory notes for FOB, CFR and CIF: not appropriate when the goods are handed to the carrier before they are on board, as with containers delivered at a terminal; FCA, CPT or CIP should be used. iccwbo.org — consulted 28 Dec. 2026','ICC, Incoterms® 2020, notas explicativas de FOB, CFR y CIF: no son apropiadas cuando la mercancía se entrega al transportista antes de estar a bordo, como los contenedores entregados en un terminal; se debe usar FCA, CPT o CIP. iccwbo.org — consultado el 28 dic. 2026'),
 iata:P2('IATA rules taught in the ASEAN air freight training (C5, Calculation of Air Freight): volume weight = L × W × H (cm) ÷ 6,000; fractions below 0.5 kg go up to the next 0.5 kg, above it to the next full kg. asean.org — consulted 28 Dec. 2026','Reglas IATA del curso de carga aérea de la ASEAN (C5, Calculation of Air Freight): peso volumétrico = largo × ancho × alto (cm) ÷ 6.000; fracciones menores a 0,5 kg suben al siguiente 0,5 kg y las mayores al kilo siguiente. asean.org — consultado el 28 dic. 2026'),
 pay:P2('U.S. International Trade Administration, Trade Finance Guide, «Methods of Payment». trade.gov/methods-payment — consulted 28 Dec. 2026','Administración de Comercio Internacional de EE. UU., Trade Finance Guide, «Methods of Payment». trade.gov/methods-payment — consultado el 28 dic. 2026'),
 cisg:P2('CISG art. 19 (counter-offer), in force in Colombia by Law 518 of 1999 since 1 Aug. 2002 — consulted 28 Dec. 2026','CISG art. 19 (contraoferta), vigente en Colombia por la Ley 518 de 1999 desde el 1 de agosto de 2002 — consultado el 28 dic. 2026'),
 pi:P2('U.S. International Trade Administration, «Pro Forma Invoice» and «Common Export Documents». trade.gov — consulted 28 Dec. 2026','Administración de Comercio Internacional de EE. UU., «Pro Forma Invoice» y «Common Export Documents». trade.gov — consultado el 28 dic. 2026'),
 cost:P2('ProColombia, «How to calculate export costs — international physical distribution» (presentation) — consulted 28 Dec. 2026','ProColombia, «Cómo calcular los costos de exportación — distribución física internacional» (presentación) — consultado el 28 dic. 2026'),
 policy:P2('Ruta Andina Export commercial policy (fictional company: margins, concessions, payment matrix and validity are game estimates)','Política comercial de Ruta Andina Export (empresa ficticia: márgenes, concesiones, matriz de pago y validez son estimados del juego)'),
 job:P2('Job offers for international sales executives on elempleo.com and magneto365.com (Nov.–Dec. 2026)','Ofertas de empleo de ejecutivo de ventas internacionales en elempleo.com y magneto365.com (nov.–dic. 2026)')};
export const RULE_SRC2={term:'icc',place:'icc',exw:'policy',fca:'cost',freight:'iata',ins:'ins',pay:'pay',counter:'cisg',floor:'policy',mail:'job',class:'cisg',lead:'job',pi:'pi',valid:'policy'};

/* what each error causes later in the chain (st = stage where it shows up) */
export const LATER2={
 piBox:{st:3,t:P2('The pro forma declares another number of boxes: the buyer repeats it in the packing instructions and the packing coordinator has to catch it.','La proforma declara otro número de cajas: el comprador lo repite en las instrucciones de empaque y el coordinador de empaque tiene que detectarlo.')},
 ctrTerm:{st:7,t:P2('FOB, CFR or CIF on a container: the risk passes only when the goods are on board, but the container was handed over days before at the terminal; any damage in between is nobody\'s and the claim stalls.','FOB, CFR o CIF con un contenedor: el riesgo pasa cuando la mercancía está a bordo, pero el contenedor se entregó días antes en el terminal; un daño en medio no es de nadie y el reclamo se traba.')},
 longValid:{st:4,t:P2('Validity longer than the 30-day policy: if freight or the exchange rate moves, we must honour the old price.','Validez mayor a la política de 30 días: si se mueve el flete o la tasa, debemos respetar el precio viejo.')},
 seaTerm:{st:5,t:P2('A sea-only Incoterm on air cargo: the logistics coordinator does not know who books the flight or where the risk passes, and the boxes wait in the cold room.','Un Incoterm marítimo en carga aérea: el coordinador de logística no sabe quién reserva el vuelo ni dónde pasa el riesgo, y las cajas esperan en el cuarto frío.')},
 wrongTerm:{st:5,t:P2('The Incoterm does not match what the buyer asked for: either we pay a freight we did not charge, or the buyer refuses to pay one he thought was included.','El Incoterm no es el que pidió el comprador: o pagamos un flete que no cobramos, o el comprador se niega a pagar uno que creía incluido.')},
 noPlace:{st:5,t:P2('Wrong or missing named place: discussion over who pays the truck to the airport or port.','Lugar equivocado o sin lugar convenido: discusión sobre quién paga el camión hasta el aeropuerto o el puerto.')},
 lowPrice:{st:8,t:P2('The price does not cover the costs with the margin: the treasury analyst collects every dollar and the sale still falls short of the margin.','El precio no cubre los costos con el margen: el analista de tesorería cobra cada dólar y aun así la venta no deja el margen.')},
 noIns:{st:9,t:P2('CIP or CIF without the required insurance: damaged cargo arrives and the claim has no policy to cover it.','CIP o CIF sin el seguro exigido: llega carga dañada y el reclamo no tiene póliza que lo cubra.')},
 riskyPay:{st:8,t:P2('A payment term too risky for this buyer: the invoice is not paid on time and there is no guarantee to call.','Una forma de pago demasiado riesgosa para este comprador: la factura no se paga a tiempo y no hay garantía que cobrar.')},
 floor:{st:8,t:P2('The concession broke the minimum margin: the treasury analyst records a sale below the minimum margin.','La concesión rompió el margen mínimo: el analista de tesorería registra una venta por debajo del margen mínimo.')},
 piDiff:{st:4,t:P2('The pro forma does not match the deal: the document analyst copies it into the commercial invoice and the buyer\'s bank rejects the documents.','La proforma no coincide con lo acordado: el analista documental la copia en la factura comercial y el banco del comprador rechaza los documentos.')},
 noValid:{st:4,t:P2('Offer without validity: the buyer accepts weeks later at an old price, after freight went up.','Oferta sin validez: el comprador acepta semanas después a un precio viejo, cuando el flete ya subió.')}};
