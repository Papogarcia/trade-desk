/* Cadena exportadora · Etapa 5 «Reserva y transporte» — lecciones con Juan, conceptos, palabras nuevas, pistas,
   llamadas, el correo de relevo, el del agente designado del comprador (FCA), la confirmación del transportador
   y la solicitud de corrección. */
import {prod5,EQUIP5,SHC5,DESTS2,BUYERS2,FREE5,DEPOT5,STUFF5} from './data.js';
import {whenOf} from './cases.js';
const P2=(en,es)=>[en,es];

export const LESSONS5=[
 {t:P2('Your new job: space on a plane or a ship','Tu nuevo trabajo: espacio en un avión o en un barco'),sub:P2('Export logistics coordinator','Coordinador de logística de exportaciones'),
  body:[['You are the new <b>Export Logistics Coordinator</b>. The documents are ready; now the cargo needs space on a flight or a vessel, and a truck that gets it there in time.',
         'First, <b>who books</b>: in <b>FCA</b> the buyer\'s nominated forwarder books and pays the freight, and you send it the shipment details. In <b>CPT</b> and <b>CIP</b> we book through our forwarder.',
         'Then the departure: it must meet the <b>cut-off</b> (the last moment the terminal receives the cargo), have <b>capacity</b> and the right <b>equipment</b> (cold chain, reefer), and arrive before the <b>buyer\'s date</b>. Among those, when we pay, the cheapest.'],
        ['Eres el nuevo <b>coordinador de logística de exportaciones</b>. Los documentos están listos; ahora la carga necesita espacio en un vuelo o en una motonave, y un camión que la lleve a tiempo.',
         'Primero, <b>quién reserva</b>: en <b>FCA</b> reserva y paga el flete el agente designado del comprador, y tú le envías los datos del envío. En <b>CPT</b> y <b>CIP</b> reservamos con nuestro agente.',
         'Luego la salida: debe cumplir el <b>cierre</b> (el último momento en que la terminal recibe la carga), tener <b>capacidad</b> y el <b>equipo</b> correcto (frío, contenedor refrigerado) y llegar antes de la <b>fecha del comprador</b>. Entre esas, cuando pagamos, la más barata.']],
  phrase:'Please book space on the first flight that meets the cut-off.',
  q:P2('Sale under FCA Bogotá airport. Who books the flight?','Venta FCA aeropuerto de Bogotá. ¿Quién reserva el vuelo?'),opts:[["The buyer's nominated forwarder",'We do, through our forwarder','The airline decides'],['El agente designado del comprador','Nosotros, con nuestro agente','La aerolínea decide']],a:0,
  why:P2('In FCA the buyer contracts the main carriage; we deliver the cargo to its carrier.','En FCA el comprador contrata el transporte principal; nosotros entregamos la carga a su transportista.'),terms:['cut-off','booking','nominated forwarder'],src:'icc'},
 {t:P2('Weights for the carrier','Pesos para el transportador'),sub:P2('Chargeable weight in the air, VGM at sea','Peso cobrable en el aire, VGM en el mar'),
  body:[['Airlines charge the higher of the gross weight and the <b>volumetric weight</b>: length × width × height in cm ÷ 6,000 for each piece (here, each pallet), rounded up to the next 0.5 kg.',
         'A ship needs the <b>verified gross mass (VGM)</b> of every packed container before loading (SOLAS, in Colombia DIMAR Resolution 0004 of 2016). With <b>method 2</b> you add the cargo with its pallets, the dunnage and lashing, and the <b>tare</b> printed on the container.',
         'Without a VGM, the container is not loaded.'],
        ['Las aerolíneas cobran el mayor entre el peso bruto y el <b>peso volumétrico</b>: largo × ancho × alto en cm ÷ 6.000 por cada pieza (aquí, cada estiba), redondeado al siguiente 0,5 kg.',
         'Un barco necesita la <b>masa bruta verificada (VGM)</b> de cada contenedor lleno antes de cargarlo (SOLAS; en Colombia, Resolución 0004 de 2016 de la DIMAR). Con el <b>método 2</b> sumas la carga con sus estibas, el material de amarre y la <b>tara</b> que trae impresa el contenedor.',
         'Sin VGM, el contenedor no se carga.']],
  phrase:'Please find the VGM for container TDXU 482915-3, booking 512340.',
  q:P2('Cargo with pallets 18,640 kg, dunnage 40 kg, tare 2,230 kg. VGM?','Carga con estibas 18.640 kg, amarre 40 kg, tara 2.230 kg. ¿VGM?'),opts:[['20,910 kg','18,680 kg','18,640 kg'],['20.910 kg','18.680 kg','18.640 kg']],a:0,
  why:P2('Method 2: cargo with pallets + dunnage and lashing + tare of the container.','Método 2: carga con estibas + amarre + tara del contenedor.'),terms:['VGM','tare','chargeable weight'],src:'vgm'},
 {t:P2('Reefer, confirmation and truck','Refrigerado, confirmación y camión'),sub:P2('The details that save the cargo','Los detalles que salvan la carga'),
  body:[['For a <b>reefer</b>, the booking carries the <b>set-point</b> in °C (the carrying temperature of the product, never lower) and the <b>ventilation</b>: fresh air for fruit that breathes.',
         'The carrier answers with a <b>booking confirmation</b>. Check it field by field against your request and the schedule: equipment, port, vessel or flight, set-point, cut-offs.',
         'Plan the truck <b>backwards</b> from the cut-off: empty pick-up at the depot, stuffing at the plant, the road to the port. Do not pick up the empty too early: the free time runs from the pick-up.'],
        ['Para un <b>refrigerado</b>, la reserva lleva la <b>temperatura de consigna</b> en °C (la de transporte del producto, nunca más baja) y la <b>ventilación</b>: aire fresco para la fruta que respira.',
         'El transportador responde con una <b>confirmación de reserva</b>. Revísala dato por dato contra tu solicitud y el itinerario: equipo, puerto, motonave o vuelo, consigna, cierres.',
         'Programa el camión <b>hacia atrás</b> desde el cierre: retiro del vacío en el patio, llenado en planta, la carretera al puerto. No retires el vacío muy pronto: el tiempo libre corre desde el retiro.']],
  phrase:'Please amend the set-point to 5 °C; everything else is correct.',
  q:P2('Hass avocados, carrying temperature 5–7 °C. Which set-point?','Aguacate Hass, transporte a 5–7 °C. ¿Qué consigna?'),opts:[['5 °C','0 °C to cool it faster','12 °C to save energy'],['5 °C','0 °C para enfriarlo más rápido','12 °C para ahorrar energía']],a:0,
  why:P2('A reefer keeps the temperature; a lower set-point does not cool faster and can injure the fruit.','Un refrigerado mantiene la temperatura; una consigna más baja no enfría más rápido y puede dañar la fruta.'),terms:['set-point','booking confirmation','free time'],src:'reefer'}];

export const CONCEPTS5={
 party:['Who books','Quién reserva','FCA: the buyer\'s nominated forwarder. CPT and CIP: we, through our forwarder.','FCA: el agente designado del comprador. CPT y CIP: nosotros, con nuestro agente.'],
 cut:['Cut-off','Cierre','The last moment the terminal receives the cargo (air) or the documents and the container (sea).','El último momento en que la terminal recibe la carga (aéreo) o los documentos y el contenedor (marítimo).'],
 weight:['Chargeable weight and VGM','Peso cobrable y VGM','Air: max(gross, L×W×H ÷ 6,000), up 0.5 kg. Sea: cargo + dunnage + tare.','Aéreo: máx(bruto, L×A×H ÷ 6.000), al siguiente 0,5 kg. Marítimo: carga + amarre + tara.'],
 reefer:['Reefer settings','Datos del refrigerado','Set-point in °C at the carrying temperature, ventilation open for fresh fruit.','Consigna en °C a la temperatura de transporte, ventilación abierta para fruta fresca.'],
 truck:['Truck plan','Plan del camión','Backwards from the cut-off, inside the free time.','Hacia atrás desde el cierre, dentro del tiempo libre.']};

export const GLOSS5={
 'cut-off':['The deadline to deliver cargo or documents to the terminal.','"The cargo cut-off is 4 hours before departure."','Cierre: plazo para entregar la carga o los documentos a la terminal.'],
 'booking':['A reservation of space with a carrier.','"Please confirm the booking for two pallets."','Reserva: espacio apartado con un transportador.'],
 'nominated forwarder':['The forwarder chosen by the buyer to carry the goods.','"Our nominated forwarder will collect in Bogotá."','Agente designado: el agente de carga que escoge el comprador.'],
 'VGM':['Verified gross mass of a packed container.','"VGM: 20,910 kg, method 2."','Masa bruta verificada de un contenedor lleno.'],
 'tare':['The weight of the empty container, printed on its door.','"Tare 2,230 kg."','Tara: el peso del contenedor vacío, impreso en su puerta.'],
 'chargeable weight':['The weight the airline charges: the higher of gross and volumetric.','"Chargeable weight 412.5 kg."','Peso cobrable: el que cobra la aerolínea, el mayor entre bruto y volumétrico.'],
 'set-point':['The temperature a reefer unit is programmed to keep.','"Set-point 5 °C, vents open."','Consigna: la temperatura que se programa en el refrigerado.'],
 'booking confirmation':['The carrier\'s answer with what it will do.','"Please check the booking confirmation."','Confirmación de reserva: la respuesta del transportador con lo que hará.'],
 'free time':['Days the container can be used before detention is charged.','"Three days of free time from pick-up."','Tiempo libre: días de uso del contenedor antes de que cobren detención.'],
 'roll over':['When cargo misses its departure and goes on the next one.','"The container was rolled over to next week."','Cuando la carga pierde su salida y va en la siguiente.']};

export const TIPS5={
 read:P2('Read the <b>mail</b>: sales handed over the shipment.','Lee el <b>correo</b>: ventas te entregó el envío.'),
 weight:P2('Work out the <b>weight</b> the carrier needs.','Calcula el <b>peso</b> que necesita el transportador.'),
 board:P2('On the <b>Departures</b> board, choose the option that meets every condition.','En el tablero de <b>Salidas</b>, escoge la opción que cumple todo.'),
 req:P2('Fill and send the <b>booking request</b> to the right party.','Llena y envía la <b>solicitud de reserva</b> a quien corresponde.'),
 review:P2('Check the <b>confirmation</b> field by field and ask for the corrections.','Revisa la <b>confirmación</b> dato por dato y pide las correcciones.'),
 vgm:P2('Send the <b>VGM</b> with the container data.','Envía la <b>VGM</b> con los datos del contenedor.'),
 truck:P2('Plan the <b>truck</b> backwards from the cut-off.','Programa el <b>camión</b> hacia atrás desde el cierre.'),
 done:P2('All set: stamp and hand over the booking.','Todo listo: sella y entrega la reserva.')};
export const CALL5={
 read:P2('Read who books first: FCA, the buyer\'s forwarder; CPT or CIP, us.','Mira primero quién reserva: FCA, el agente del comprador; CPT o CIP, nosotros.'),
 weight:P2('Air: compare the gross with the pallets\' volume ÷ 6,000. Sea: cargo with pallets, plus dunnage, plus the tare.','Aéreo: compara el bruto con el volumen de las estibas ÷ 6.000. Marítimo: carga con estibas, más amarre, más tara.'),
 board:P2('Discard first: cut-off you cannot make, arrives late, no cold, no space or no equipment. Then the price.','Descarta primero: cierre que no alcanzas, llega tarde, sin frío, sin espacio o sin equipo. Luego el precio.'),
 req:P2('Pieces and weights from the packing list. Code or equipment by the product.','Piezas y pesos de la lista de empaque. Código o equipo según el producto.'),
 review:P2('Your request and the schedule are the truth. Look at the cut-offs too.','Tu solicitud y el itinerario son la verdad. Mira también los cierres.'),
 vgm:P2('The tare is in the container data that came with the confirmation.','La tara está en los datos del contenedor que llegaron con la confirmación.'),
 truck:P2('Arrive before the cut-off, but do not pick up the empty more than the free time before.','Llega antes del cierre, pero no retires el vacío más del tiempo libre antes.'),
 done:P2('Everything looks right. Stamp it.','Todo se ve bien. Séllalo.')};

const B=c=>BUYERS2.find(b=>b.id===c.buyer)||BUYERS2[0];
export function handoverMail(c,lg){const es=lg==='es',P=prod5(c.product),w=h=>whenOf(c.base,h,lg);
 const dl=w(c.deadline),ready=w(c.ready);
 if(es)return `Hola:\n\nTe entrego el pedido ${c.po} (factura ${c.invNo}) de ${B(c).co}:\n\n• ${c.qty} ${P.unit[1]} de ${P.name[1].toLowerCase().replace('hass','Hass')}\n• ${c.pl.pallets} estibas, bruto ${c.pl.gross} kg\n• Destino: ${c.destPlace}\n• Incoterm® ${c.term}${!c.weBook?` (el comprador nombró a su agente de carga: ${c.buyerFwd})`:' (el flete lo contratamos nosotros)'}\n• Carga lista en planta: ${ready}\n• El comprador la necesita en destino a más tardar: ${dl}\n\nGracias,\nVentas`;
 return `Hi,\n\nHanding over order ${c.po} (invoice ${c.invNo}) for ${B(c).co}:\n\n• ${c.qty} ${P.unit[0]} of ${P.name[0].toLowerCase().replace('hass','Hass')}\n• ${c.pl.pallets} pallets, gross ${c.pl.gross} kg\n• Destination: ${c.destPlace}\n• Incoterm® ${c.term}${!c.weBook?` (the buyer nominated its forwarder: ${c.buyerFwd})`:' (we contract the freight)'}\n• Cargo ready at the plant: ${ready}\n• The buyer needs it at destination by: ${dl}\n\nThanks,\nSales`}
export function fwdOptionsMail(c,lg){const es=lg==='es';
 return es?`Buen día:\n\nPara el pedido ${c.po}, estas son las salidas que tenemos (están en su tablero de Salidas). Indíquenos cuál alcanza su carga y envíenos los datos del envío para reservar.\n\nCordialmente,\n${!c.weBook?c.buyerFwd:'Carga Andina Logística'}`
  :`Good morning,\n\nFor order ${c.po}, these are the departures we have (they are on your Departures board). Tell us which one your cargo can make and send us the shipment details to book.\n\nBest regards,\n${!c.weBook?c.buyerFwd:'Carga Andina Logística'}`}
export function confMail(c,lg,S,lb,isTime){const es=lg==='es',w=h=>whenOf(c.base,h,lg),rows=Object.keys(S).map(k=>`• ${lb(k)}: ${isTime(k)?w(S[k]):S[k]}`).join('\n');
 const ctr=c.mode==='sea'?(es?`\n\nOrden de retiro del contenedor (patio de Funza): ${c.ctrNo} · tara impresa: TARE_KG kg · precinto ${c.seal}. Tiempo libre: ${FREE5} días desde el retiro. Envíen la VGM antes del cierre documental.`:`\n\nEquipment release (Funza depot): ${c.ctrNo} · tare printed: TARE_KG kg · seal ${c.seal}. Free time: ${FREE5} days from pick-up. Please send the VGM before the documentary cut-off.`):'';
 return (es?`Buen día:\n\nConfirmamos la reserva ${c.bkNo}:\n\n`:`Good morning,\n\nWe confirm booking ${c.bkNo}:\n\n`)+rows+ctr+(es?'\n\nPor favor revisen y avisen cualquier corrección.':'\n\nPlease check and let us know any amendment.')}
export function amendText(c,a,lb,lg){const es=lg==='es',keys=Object.keys(a.flags||{}).filter(k=>a.flags[k]);
 if(!keys.length)return es?`Buen día:\n\nConfirmamos la reserva ${c.bkNo}: todo está correcto.\n\nRuta Andina Export S.A.S.`:`Good morning,\n\nWe confirm booking ${c.bkNo}: everything is correct.\n\nRuta Andina Export S.A.S.`;
 return (es?`Buen día:\n\nPor favor corrijan en la reserva ${c.bkNo}:\n\n`:`Good morning,\n\nPlease amend the following in booking ${c.bkNo}:\n\n`)+keys.map(k=>`• ${lb(k)}: ${String((a.fix||{})[k]||'…')}`).join('\n')+(es?'\n\nEl resto está correcto. Gracias.\n\nRuta Andina Export S.A.S.':'\n\nEverything else is correct. Thank you.\n\nRuta Andina Export S.A.S.')}

/* what earlier stages left wrong, told with what this stage really receives */
export function inheritText5(x){return x.k==='count'?P2('The pallets or kilos were wrong in stage 3. The terminal already corrected them: use the figures of this shipment as they are.','Las estibas o los kilos quedaron mal en la etapa 3. La terminal ya los corrigió: usa las cifras de este envío tal como están.'):null}
