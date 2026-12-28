/* Cadena exportadora · Etapa 5 «Reserva y transporte» — los datos del cargo (coordinador de logística de exportaciones).
   Aéreo: peso cobrable, vuelo que cumple cierre, capacidad, frío y plazo, reserva y camión.
   Marítimo: motonave con cierre documental y físico alcanzables, contenedor seco o refrigerado (consigna y ventilación),
   VGM por el método 2 y camión desde el retiro del vacío. Fuentes y fecha: docs/cadena/ETAPA-5-RESERVA.md. */
import {PRODUCTS2,DESTS2,BUYERS2} from '../stage02/data.js';
import {tempRange} from '../stage03/data.js';
export {PRODUCTS2,DESTS2,BUYERS2};
const P2=(en,es)=>[en,es];

/* a product for sea-reefer practice only (not in the earlier stages): Hass avocado, a real Colombian sea export
   (first 40-foot reefer of Hass from Santa Marta to Miami, 2019; mundomaritimo.cl). Box and weights: game estimates. */
export const AVOCADO5={name:P2('Fresh Hass avocados','Aguacate Hass fresco'),hs:'0804.40',unit:P2('boxes of 4 kg','cajas de 4 kg'),kg:4.6,net:4,box:[40,30,10],mode:'sea'};
export const prod5=id=>id==='avocado'?AVOCADO5:PRODUCTS2[id];
/* carrying temperature (°C) for the reefer booking: Hass 5–7 °C (California recommendation, UC Davis / UC Riverside) */
export const temp5=id=>id==='avocado'?[5,7]:tempRange(id);
/* respiring fresh produce needs fresh-air exchange in a reefer; the exact flow is the carrier's: game estimate */
export const vent5=id=>id==='avocado'||id==='gulupa'||id==='physalis'?'open':'closed';

/* special handling codes the student can put on an air booking (IATA codes as published by airlines) */
export const SHC5={GEN:P2('GEN · general cargo','GEN · carga general'),PER:P2('PER · perishable','PER · perecedero'),PEF:P2('PEF · flowers','PEF · flores'),PEP:P2('PEP · fruits and vegetables','PEP · frutas y verduras'),AVI:P2('AVI · live animals','AVI · animales vivos'),DGR:P2('DGR · dangerous goods','DGR · mercancía peligrosa')};
export const SHC_ORDER5=['GEN','PER','PEF','PEP','AVI','DGR'];
export const shcOk=(id,code)=>{if(id==='rose'||id.startsWith('fl_'))return code==='PEF'||(id==='fl_preserved'&&code==='GEN');if(id==='gulupa'||id==='physalis')return code==='PER'||code==='PEP';return code==='GEN'};
export const needsCold5=id=>!!temp5(id);

/* container types (ISO size-type in words); tare masses are printed on each container: the case gives them */
export const EQUIP5={'20DV':P2("20′ dry",'20′ seco'),'40DV':P2("40′ dry",'40′ seco'),'40HC':P2("40′ high cube",'40′ high cube'),'20RF':P2("20′ reefer",'20′ refrigerado'),'40RF':P2("40′ reefer",'40′ refrigerado')};
export const EQUIP_ORDER5=['20DV','40DV','40HC','20RF','40RF'];
export const TARE5={'20DV':[2180,2300],'40DV':[3700,3850],'40HC':[3850,4000],'20RF':[2900,3100],'40RF':[4300,4600]};
export function equipOk(size,reefer,code){if(!code)return false;const rf=code.endsWith('RF');if(rf!==reefer)return false;return code.startsWith(size)}

/* fictional carriers, vessels, depots and trucking (game estimates) */
export const AIRLINES5=[['AC','Andes Cargo'],['SC','Sabana Air Freight'],['CQ','Cóndor Cargo'],['PX','Pacífico Express']];
export const LINES5=['Mar Andino Lines','Caribe Container Line','Atlántico Shipping'];
export const VESSELS5=['MV Río Magdalena','MV Sierra Nevada','MV Bahía Solar','MV Cabo Tiburón','MV Isla Fuerte','MV Punta Gallinas'];
export const TRANSIT_AIR5={us:4,ca:7,uk:11,nl:11,jp:22};
export const TRANSIT_SEA5={us:4,ca:9,uk:14,nl:13,jp:24};
export const DRIVE5={bog:1.5,ctg:20,bun:12};   /* hours by truck from our plant (Bogotá savanna): game estimates */
export const DEPOT5=2;                            /* hours from the empty-container depot to our plant: game estimate */
export const STUFF5=4;                            /* hours to stuff a container at our plant: game estimate */
export const MARGIN5=1;                          /* company policy: the truck reaches the terminal at least 1 h before the cut-off (game estimate) */
export const FREE5=3;                             /* days of free time from empty pick-up to gate-in: game estimate (carriers publish their own) */

/* the parts of the booking request each mode asks for */
export const REQ_AIR5=['dest','flight','pieces','gross','shc','cold'];
export const REQ_SEA5=['pod','vessel','equip','gross','setpoint','vent'];
/* fields of the carrier's confirmation the student checks against the request */
export const CONF_AIR5=[['flight',P2('Flight','Vuelo')],['dest',P2('Destination airport','Aeropuerto de destino')],['pieces',P2('Pieces (pallets)','Piezas (estibas)')],['chargeable',P2('Chargeable weight (kg)','Peso cobrable (kg)')],['shc',P2('Handling code','Código de manejo')],['cutoff',P2('Cargo cut-off','Cierre de recibo de carga')]];
export const CONF_SEA5=[['vessel',P2('Vessel','Motonave')],['pod',P2('Port of discharge','Puerto de descargue')],['equip',P2('Equipment','Equipo')],['setpoint',P2('Set-point (°C)','Temperatura de consigna (°C)')],['docCut',P2('Documentary cut-off','Cierre documental')],['physCut',P2('Physical cut-off','Cierre físico')]];

export const RULE5={
 weight:P2('Air: chargeable weight = the higher of gross and volumetric (L × W × H in cm ÷ 6,000 per piece), rounded up to the next 0.5 kg. Sea: VGM method 2 = cargo with pallets + dunnage and lashing + tare of the container.','Aéreo: peso cobrable = el mayor entre el bruto y el volumétrico (L × A × H en cm ÷ 6.000 por pieza), redondeado al siguiente 0,5 kg. Marítimo: VGM método 2 = carga con estibas + material de amarre + tara del contenedor.'),
 cut:P2('The truck must reach the terminal before the cut-off: the cargo cut-off of the flight, or the documentary and physical cut-offs of the vessel.','El camión debe llegar a la terminal antes del cierre: el cierre de recibo del vuelo, o los cierres documental y físico de la motonave.'),
 late:P2('The arrival (ETA) must be before the date the buyer needs the goods.','La llegada (ETA) debe ser antes de la fecha en que el comprador necesita la mercancía.'),
 cold:P2('Perishables travel only with a temperature-controlled option: a cold-chain flight or a reefer container.','Los perecederos viajan solo en una opción con temperatura controlada: vuelo con cadena de frío o contenedor refrigerado.'),
 cap:P2('The flight must have capacity for the chargeable weight, and the vessel must have the equipment you need.','El vuelo debe tener capacidad para el peso cobrable, y la motonave el equipo que necesitas.'),
 cheap:P2('Among the options that meet every condition, book the cheapest when we pay the freight (CPT, CIP).','Entre las opciones que cumplen todo, reserva la más barata cuando pagamos el flete (CPT, CIP).'),
 party:P2('Who books depends on the Incoterm: in FCA the buyer\'s nominated forwarder books and pays the freight, we send it the shipment details; in CPT and CIP we book through our forwarder.','Quién reserva depende del Incoterm: en FCA reserva y paga el flete el agente designado del comprador, y nosotros le enviamos los datos del envío; en CPT y CIP reservamos con nuestro agente.'),
 req:P2('The booking request carries what the carrier needs to plan: destination, departure, pieces and weight, handling code or equipment, and the reefer settings.','La solicitud de reserva lleva lo que el transportador necesita para planear: destino, salida, piezas y peso, código de manejo o equipo, y los datos del refrigerado.'),
 reefer:P2('Reefer: the set-point is the carrying temperature of the product (never lower), in °C, with fresh-air ventilation for respiring produce.','Refrigerado: la consigna es la temperatura de transporte del producto (nunca más baja), en °C, con ventilación de aire fresco para frutas que respiran.'),
 review:P2('Check every field of the confirmation against your request and the schedule; ask to amend each difference with the right value.','Revisa cada dato de la confirmación contra tu solicitud y el itinerario; pide corregir cada diferencia con el valor correcto.'),
 alarm:P2('Ask only for real differences: each amendment costs the carrier and the forwarder time.','Pide solo diferencias reales: cada corrección le cuesta tiempo al transportador y al agente.'),
 truck:P2('Plan the truck backwards from the cut-off: pick-up, stuffing and driving must fit before it, inside the free time.','Programa el camión hacia atrás desde el cierre: retiro, llenado y viaje deben caber antes, dentro del tiempo libre.'),
 vgm:P2('Without a VGM the container is not loaded; it goes to the carrier with the booking and container numbers, in kg.','Sin VGM el contenedor no se carga; va al transportador con el número de reserva y de contenedor, en kg.')};
export const WHY5={
 weight:P2('Airlines charge for the space a light, bulky load takes; ships need the true weight to stow the containers safely.','Las aerolíneas cobran el espacio que ocupa una carga liviana y voluminosa; los barcos necesitan el peso real para estibar seguros.'),
 cut:P2('After the cut-off the terminal closes the flight or the vessel: the cargo stays behind.','Después del cierre la terminal cierra el vuelo o la motonave: la carga se queda.'),
 late:P2('A shipment that arrives after the buyer\'s date breaks the sale.','Un envío que llega después de la fecha del comprador rompe la venta.'),
 cold:P2('Without cold, flowers and fruit lose their shelf life on the way.','Sin frío, las flores y la fruta pierden su vida útil en el camino.'),
 cap:P2('Without space or equipment the booking is not confirmed or the cargo is offloaded.','Sin espacio o equipo la reserva no se confirma o la carga se baja.'),
 cheap:P2('The freight is the biggest logistics cost; overpaying eats the margin of the sale.','El flete es el mayor costo logístico; pagar de más se come el margen de la venta.'),
 party:P2('Booking a freight the buyer was going to contract duplicates the cost and confuses who carries the risk.','Reservar un flete que iba a contratar el comprador duplica el costo y confunde quién lleva el riesgo.'),
 req:P2('A booking with a wrong field is confirmed wrong.','Una reserva con un dato errado se confirma errada.'),
 reefer:P2('The carrier programs the unit with the set-point of the booking; a lower set-point does not cool faster and can freeze the cargo.','La naviera programa la unidad con la consigna de la reserva; una consigna más baja no enfría más rápido y puede congelar la carga.'),
 review:P2('The confirmation is what the carrier will do: a difference you do not see travels with the cargo.','La confirmación es lo que hará el transportador: una diferencia que no ves viaja con la carga.'),
 alarm:P2('False alarms delay the real corrections.','Las falsas alarmas retrasan las correcciones reales.'),
 truck:P2('A truck without margin loses the cut-off; an empty picked up too early pays detention.','Un camión sin margen pierde el cierre; un vacío retirado muy pronto paga detención.'),
 vgm:P2('Wrong container weights have collapsed stacks at sea; since 1 July 2016 SOLAS requires a verified weight.','Pesos errados de contenedores han derrumbado pilas en el mar; desde el 1 de julio de 2016 SOLAS exige un peso verificado.')};
export const SRC5={
 iata:P2('Chargeable weight 1:6,000 (IATA volumetric factor), as published in airline and forwarder training material — consulted 28 Dec. 2026','Peso cobrable 1:6.000 (factor volumétrico IATA), publicado en material de aerolíneas y agentes de carga — consultado el 28 dic. 2026'),
 vgm:P2('DIMAR Resolution 0004 of 1 July 2016 (Colombia, VGM of packed containers); IMO MSC.1/Circ.1475 via TT Club «VGM industry FAQs»; Maersk «Verified Gross Mass»; MSC Colombia local information (VGM instruction: booking, container, kg) — consulted 28 Dec. 2026','DIMAR, Resolución 0004 del 1 de julio de 2016 (masa bruta verificada de contenedores llenos); OMI MSC.1/Circ.1475 vía TT Club «VGM industry FAQs»; Maersk «Verified Gross Mass»; MSC Colombia, información local (instrucción VGM: reserva, contenedor, kg) — consultado el 28 dic. 2026'),
 icc:P2('ICC, Incoterms® 2020: in FCA the buyer contracts the main carriage (its nominated forwarder books); in CPT and CIP the seller does — consulted 28 Dec. 2026','ICC, Incoterms® 2020: en FCA el comprador contrata el transporte principal (reserva su agente designado); en CPT y CIP lo contrata el vendedor — consultado el 28 dic. 2026'),
 reefer:P2('Maersk reefer pre-trip form (set-point, ventilation, humidity); Hapag-Lloyd reefer guide (never set below the carrying temperature); DCSA «Active Reefer Settings» — consulted 28 Dec. 2026','Formulario de inspección previa de Maersk (consigna, ventilación, humedad); guía de refrigerados de Hapag-Lloyd (nunca por debajo de la temperatura de transporte); DCSA «Active Reefer Settings» — consultado el 28 dic. 2026'),
 temp:P2('UC Davis Postharvest Center (rose 0–1 °C; passion fruit 7–10 °C; avocado 5–13 °C mature-green) and Faubion et al. (Hass 5–7 °C) — consulted 28 Dec. 2026','UC Davis Postharvest Center (rosa 0–1 °C; gulupa 7–10 °C; aguacate 5–13 °C verde maduro) y Faubion et al. (Hass 5–7 °C) — consultado el 28 dic. 2026'),
 cutoff:P2('Air India Cargo (perishables accepted up to D-4 / D-6 hours) and IAG Cargo «Constant Fresh» (freight and documents cut-off 3–6 h before departure); Maersk Colombia export procedure (documentary cut-off, empty pick-up) — consulted 28 Dec. 2026','Air India Cargo (perecederos hasta D-4 / D-6 horas) e IAG Cargo «Constant Fresh» (cierre de carga y documentos 3–6 h antes de la salida); Maersk Colombia, proceso de exportación (cierre documental, retiro del vacío) — consultado el 28 dic. 2026'),
 shc:P2('Air India Cargo, special cargo codes (perishables PER/PEF…; flowers PEF) — consulted 28 Dec. 2026','Air India Cargo, códigos de carga especial (perecederos PER/PEF…; flores PEF) — consultado el 28 dic. 2026'),
 job:P2('Real job offers in Colombia (Indeed: cut-offs, free time, empty pick-up and return; careers-page: air and sea bookings) — consulted 28 Dec. 2026','Ofertas reales en Colombia (Indeed: cierres, tiempos libres, retiro y devolución de vacíos; careers-page: reservas aéreas y marítimas) — consultado el 28 dic. 2026'),
 game:P2('Ruta Andina Export, its carriers, vessels, schedules, rates, tares, driving and stuffing times and free time: fictional, game estimates','Ruta Andina Export, sus transportadores, motonaves, itinerarios, tarifas, taras, tiempos de viaje y de llenado y tiempo libre: ficticios, estimados del juego')};
export const RULE_SRC5={weight:'iata',cut:'cutoff',late:'game',cold:'temp',cap:'game',cheap:'game',party:'icc',req:'cutoff',reefer:'reefer',review:'job',alarm:'job',truck:'job',vgm:'vgm'};
export const LATER5={
 cut:{st:7,t:P2('The cargo reaches the terminal after the cut-off: it is rolled over to the next departure.','La carga llega a la terminal después del cierre: queda para la siguiente salida («roll over»).')},
 late:{st:9,t:P2('The goods arrive after the buyer\'s date: the buyer claims a discount or refuses part of the order.','La mercancía llega después de la fecha del comprador: el comprador pide descuento o rechaza parte del pedido.')},
 cold:{st:9,t:P2('The perishables travelled without cold: they arrive damaged and the insurer asks why.','Los perecederos viajaron sin frío: llegan dañados y la aseguradora pregunta por qué.')},
 cap:{st:7,t:P2('No space or no equipment: the cargo is offloaded at the terminal.','Sin espacio o sin equipo: la carga se baja en la terminal.')},
 party:{st:8,t:P2('We booked a freight the buyer had to contract: two bookings, one invoice we cannot charge.','Reservamos un flete que debía contratar el comprador: dos reservas y una factura que no podemos cobrar.')},
 cost:{st:8,t:P2('We paid more freight than needed: the margin of the sale shrinks.','Pagamos más flete del necesario: el margen de la venta se encoge.')},
 req:{st:7,t:P2('The booking was confirmed with a wrong field: the cargo is handled as something else.','La reserva se confirmó con un dato errado: la carga se maneja como otra cosa.')},
 reefer:{st:9,t:P2('Wrong equipment or set-point: the cargo arrives frozen or ripe.','Equipo o consigna equivocados: la carga llega congelada o madura.')},
 review:{st:7,t:P2('A difference in the confirmation went unseen: the cargo travels with the wrong booking.','Una diferencia de la confirmación no se vio: la carga viaja con la reserva equivocada.')},
 truck:{st:6,t:P2('The truck has no margin: there is no time for the customs inspection and the cut-off is at risk.','El camión no tiene margen: no queda tiempo para la inspección aduanera y el cierre peligra.')},
 free:{st:7,t:P2('The empty was picked up too early: the carrier charges detention.','El vacío se retiró muy pronto: la naviera cobra detención.')},
 alarm:{st:7,t:P2('False alarms in the amendment: the carrier delays the real corrections.','Falsas alarmas en la corrección: el transportador demora las correcciones reales.')},
 vgm:{st:7,t:P2('Wrong or missing VGM: the container is not loaded and the carrier charges a VGM fee.','VGM errada o sin enviar: el contenedor no se carga y la naviera cobra por error de VGM.')}};
