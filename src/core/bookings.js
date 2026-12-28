/* core/bookings.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {emit} from './events.js';
import {recordDecision} from '../platform/tracking.js';
import {$,ch5,esc,pNum,pick,r1,r2,rnd,shuffle} from './util.js';
import {DOCES,L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {APT,BADGES,EVENTS,EXPORTERS,GLOSS,IMPORTERS,PRODUCTS} from '../data/trade.js';
import {save} from './state.js';
import {render} from '../ui/router.js';
import {addXP,unlockTerms} from './progress.js';
import {toast} from '../ui/fx.js';
import {sceneEvent} from '../scene/scene.js';
import {LESSONS2} from '../data/lessons2.js';
import {modal} from '../ui/modals.js';
import {noteMiss} from '../ui/views/review.js';
import {l2Day} from '../ui/help.js';
import {moodAfter} from './mood.js';
/* ================= LEVEL 2: LOGISTICS COORDINATOR ================= */
export const FARM_H={'Andes Bloom Export S.A.S.':1.5,'Sabana Petals S.A.S.':1.5,'Oriente Flowers S.A.S.':1,'Tocancipa Gardens S.A.S.':2};
export const TRANSIT={MIA:4,ATL:5,IAH:5.5,JFK:6,LAX:7.5};
export const CARRIERS=[['SA','Sample Air Cargo'],['AF','Andes Freight'],['CC','Condor Cargo'],['CB','Caribe Air Freight']];
export const hh=h=>{const d=h>=24?L('Tomorrow','Mañana'):L('Today','Hoy');const x=((h%24)+24)%24;return d+' '+String(Math.floor(x)).padStart(2,'0')+':'+(x%1?'30':'00')};
export const hhEn=h=>{const d=h>=24?'Tomorrow':'Today';const x=((h%24)+24)%24;return d+' '+String(Math.floor(x)).padStart(2,'0')+':'+(x%1?'30':'00')};
export function genBooking(){
 const p=pick(PRODUCTS),ex=pick(EXPORTERS),im=pick(IMPORTERS),b=p.box;
 const boxes=rnd(15,60),gross=boxes*b.gross,volBox=r2(b.L*b.W*b.H/6000),vol=r1(volBox*boxes),ch=ch5(Math.max(gross,vol));
 const drive=FARM_H[ex.n]||1.5,ready=rnd(8,13),tr=TRANSIT[im.apt],deadline=24+rnd(6,10),org=ex.apt;
 const win=(cut)=>{const lo=Math.ceil((ready+drive+1+cut)*2)/2,hi=deadline-tr;return [lo,Math.max(lo,hi)]};
 const pickDep=(cut)=>{const [lo,hi]=win(cut);return lo+Math.floor(Math.random()*((hi-lo)*2+1))/2};
 const r=pick([1.85,1.95,2.05,2.10,2.20,2.30]);
 const cars=shuffle(CARRIERS);let ci=0;
 const mk=(o)=>{const c=cars[ci++%4],cut=o.cut||3,dep=o.dep;return {code:c[0]+rnd(100,899),car:c[1],via:o.via||'',dep,arr:dep+o.tr,rate:r2(o.rate),min:150,cap:Math.round(o.cap),cold:o.cold!==false,cut:dep-cut,cutH:cut}};
 const fl=[];
 {const cut=pick([3,4]);fl.push(mk({dep:pickDep(cut),tr,rate:r,cap:ch+rnd(150,450),cut,tag:'ok'}))}
 {const cut=3;fl.push(mk({dep:pickDep(cut),tr,rate:r+pick([.2,.3,.4]),cap:ch+rnd(100,600),cut}))}
 const d2=l2Day(),dpool=d2<=1?['cap','cold']:d2===2?['cap','cold','late']:['cap','cold','late','cut'],decoys=shuffle(dpool).slice(0,d2<=2?1:2),dr=d=>Math.random()<.72?r-d:r+d+.15;
 decoys.forEach(dk=>{const cut=3;
  if(dk==='cap')fl.push(mk({dep:pickDep(cut),tr,rate:dr(.25),cap:ch*(.45+Math.random()*.4),cut}));
  if(dk==='cold')fl.push(mk({dep:pickDep(cut),tr:tr+3,via:'PTY',rate:dr(.2),cap:ch+300,cut,cold:false}));
  if(dk==='late'){const dep=deadline-tr+pick([1,1.5,2,3]);fl.push(mk({dep,tr,rate:dr(.3),cap:ch+300,cut}))}
  if(dk==='cut'){const dep=Math.floor((ready+drive+cut-pick([1,1.5,2]))*2)/2;fl.push(mk({dep,tr,rate:dr(.3),cap:ch+300,cut}))}});
 const B={p,ex,im,boxes,gross,volBox,vol,ch,drive,ready,deadline,org,flights:shuffle(fl),ref:'BK-'+rnd(10000,99999)};
 B.costs=B.flights.map(f=>Math.max(f.min,r2(ch*f.rate)));
 B.valid=B.flights.map(f=>flightIssues(B,f).length===0);
 let best=-1;B.flights.forEach((f,i)=>{if(B.valid[i]&&(best<0||B.costs[i]<B.costs[best]))best=i});B.best=best;
 return B}
export function flightIssues(B,f){const r=[];if(f.cap<B.ch)r.push('cap');if(!f.cold)r.push('cold');if(f.arr>B.deadline)r.push('late');if(f.cut<B.ready+B.drive)r.push('cut');return r}
export const QPOOL2=[
 [{q:['What is your main goal when you book a shipment?','¿Cuál es tu meta principal al reservar un envío?'],o:[['On time, cold and at the lowest valid cost','Always the cheapest flight','Always the first flight that leaves'],['A tiempo, fría y al menor costo válido','Siempre el vuelo más barato','Siempre el primer vuelo que sale']],w:['The cheapest flight is useless if it breaks a rule.','El vuelo más barato no sirve si rompe una regla.']},
  {q:['Who sends you a booking request?','¿Quién te envía una solicitud de reserva?'],o:[['The exporter (shipper)','U.S. customs','The airline pilot'],['El exportador (remitente)','La aduana de EE. UU.','El piloto de la aerolínea']],w:['The exporter tells you what to ship and when.','El exportador te dice qué enviar y cuándo.']},
  {q:['What do you send after booking?','¿Qué envías después de reservar?'],o:[['A confirmation email with flight, cut-off and pickup','The commercial invoice','Nothing, the airline calls them'],['Un correo de confirmación con vuelo, corte y recogida','La factura comercial','Nada, la aerolínea los llama']],w:['The exporter needs the details in writing, in English.','El exportador necesita los detalles por escrito, en inglés.']}],
 [{q:['40 boxes of 100 x 40 x 30 cm, 18 kg gross each. Chargeable weight?','40 cajas de 100 x 40 x 30 cm, 18 kg brutos cada una. ¿Peso cobrable?'],o:[['800 kg','720 kg','1,520 kg'],['800 kg','720 kg','1.520 kg']],w:['Volumetric 20 kg per box x 40 = 800 kg, higher than 720 kg gross.','Volumétrico 20 kg por caja x 40 = 800 kg, mayor que 720 kg brutos.']},
  {q:['Chargeable 1,000 kg, rate USD 2.00/kg, minimum charge USD 150. Cost?','Cobrable 1.000 kg, tarifa USD 2,00/kg, cargo mínimo USD 150. ¿Costo?'],o:[['USD 2,000.00','USD 150.00','USD 2,150.00'],['USD 2.000,00','USD 150,00','USD 2.150,00']],w:['1,000 x 2.00 = 2,000, which is above the minimum.','1.000 x 2,00 = 2.000, que está por encima del mínimo.']},
  {q:['Chargeable 60 kg, rate USD 2.00/kg, minimum charge USD 150. Cost?','Cobrable 60 kg, tarifa USD 2,00/kg, cargo mínimo USD 150. ¿Costo?'],o:[['USD 150.00','USD 120.00','USD 270.00'],['USD 150,00','USD 120,00','USD 270,00']],w:['60 x 2.00 = 120, below the minimum, so you pay 150.','60 x 2,00 = 120, por debajo del mínimo, así que pagas 150.']}],
 [{q:['Departure 22:00, cut-off 3 h before, drive 1.5 h. Latest truck pickup?','Salida 22:00, corte 3 h antes, viaje de 1,5 h. ¿Última hora de recogida?'],o:[['17:30','19:00','20:30'],['17:30','19:00','20:30']],w:['Cut-off 19:00 minus 1.5 h of driving = 17:30.','Corte 19:00 menos 1,5 h de viaje = 17:30.']},
  {q:['Flowers ready 14:00, drive 2 h, cut-off 15:00. What happens?','Flores listas a las 14:00, viaje de 2 h, corte a las 15:00. ¿Qué pasa?'],o:[['It is impossible: earliest arrival is 16:00','Pick up at 13:00','Pick up at 14:00'],['Es imposible: llega como pronto a las 16:00','Recoger a las 13:00','Recoger a las 14:00']],w:['The truck cannot leave before the flowers are ready.','El camión no puede salir antes de que las flores estén listas.']},
  {q:['The cargo reaches the terminal after the cut-off. What happens?','La carga llega a la terminal después del corte. ¿Qué pasa?'],o:[['It misses the flight','The airline waits','It flies for free'],['Pierde el vuelo','La aerolínea espera','Vuela gratis']],w:['After the cut-off the airline closes the flight.','Después del corte la aerolínea cierra el vuelo.']}],
 [{q:['Space left 600 kg, your chargeable weight is 800 kg. What do you do?','Espacio disponible 600 kg, tu peso cobrable es 800 kg. ¿Qué haces?'],o:[['Don\'t book it: the cargo would be offloaded','Book it, most of it fits','Book it twice'],['No reservarlo: la carga quedaría por fuera','Reservarlo, cabe casi todo','Reservarlo dos veces']],w:['If it does not fit, the airline offloads it.','Si no cabe, la aerolínea la deja por fuera.']},
  {q:['Which offer is wrong for roses?','¿Qué oferta está mal para rosas?'],o:[['A cheap connection without cold room','A direct flight with cold room','A more expensive direct flight'],['Una conexión barata sin cuarto frío','Un vuelo directo con cuarto frío','Un vuelo directo más caro']],w:['Without cold room the flowers arrive damaged.','Sin cuarto frío las flores llegan dañadas.']},
  {q:['Why avoid unnecessary connections?','¿Por qué evitar conexiones innecesarias?'],o:[['More time and more risk for perishables','They are always more expensive','Customs forbids them'],['Más tiempo y más riesgo para perecederos','Siempre son más caras','La aduana las prohíbe']],w:['Every connection adds hours and handling.','Cada conexión suma horas y manipulación.']}],
 [{q:['Two offers pass every check: USD 1,800 and USD 2,100. Which one?','Dos ofertas pasan todas las pruebas: USD 1.800 y USD 2.100. ¿Cuál?'],o:[['USD 1,800','USD 2,100','Either, it doesn\'t matter'],['USD 1.800','USD 2.100','Cualquiera, da igual']],w:['Among the valid offers, the cheapest wins.','Entre las ofertas válidas, gana la más barata.']},
  {q:['The cheapest offer arrives after the customer\'s deadline. What do you do?','La oferta más barata llega después del límite del cliente. ¿Qué haces?'],o:[['Pick the cheapest one that arrives on time','Book it anyway','Ask the customer to wait'],['Elegir la más barata que llegue a tiempo','Reservarla igual','Pedirle al cliente que espere']],w:['Arriving on time is a rule, not a preference.','Llegar a tiempo es una regla, no una preferencia.']},
  {q:['An offer is cheap, cold and has space, but its cut-off is before your truck can arrive. Is it valid?','Una oferta es barata, con frío y espacio, pero su corte es antes de que llegue tu camión. ¿Es válida?'],o:[['No: the cargo can\'t make the cut-off','Yes: the cut-off doesn\'t matter','Yes: if the truck drives faster'],['No: la carga no alcanza el corte','Sí: el corte no importa','Sí: si el camión va más rápido']],w:['If the truck cannot make the cut-off, the cargo misses the flight.','Si el camión no alcanza el corte, la carga pierde el vuelo.']}]
];
Object.assign(GLOSS,{
 'freight forwarder':['A company that organizes transport for exporters: books flights, trucks and paperwork.','"Our freight forwarder booked the flight."','Agente de carga: empresa que organiza el transporte para los exportadores: reserva vuelos, camiones y trámites.'],
 'booking':['A reservation of space on a flight or ship.','"Booking confirmed on flight AF210."','Reserva de espacio en un vuelo o barco.'],
 'minimum charge':['The lowest amount an airline bills for a shipment.','"The minimum charge is USD 150."','Cargo mínimo: lo menos que cobra una aerolínea por un envío.'],
 'cut-off':['The latest time cargo must be at the airline terminal.','"Cut-off is four hours before departure."','Hora de corte: la hora límite para que la carga esté en la terminal.'],
 'space / capacity':['How many kilos a flight can still take.','"The flight has 600 kg of space left."','Espacio o capacidad: cuántos kilos puede llevar todavía el vuelo.'],
 'offload':['When the airline leaves cargo behind because it does not fit.','"Part of the cargo was offloaded."','Dejar carga por fuera del vuelo porque no cabe.'],
 'cold chain':['Keeping perishables cold from the farm to the customer.','"We never break the cold chain."','Cadena de frío: mantener fríos los perecederos de la finca al cliente.'],
 'connection':['A stop where cargo changes planes.','"The route has a connection in Panama."','Conexión: escala donde la carga cambia de avión.'],
 'transit time':['How long the cargo takes from departure to arrival.','"Transit time to Miami is four hours."','Tiempo de tránsito: lo que tarda la carga de la salida a la llegada.']});
LESSONS2.forEach((l,i)=>{l.terms=l.terms.filter(t=>GLOSS[t])});
BADGES.push({id:'promoted',n:['Promoted','Ascendido'],d:['Unlock the Logistics Coordinator job.','Desbloquea el cargo de Coordinador de logística.'],xp:100},{id:'planner',n:['Master Planner','Planificador maestro'],d:['Get every booking of a day perfect.','Haz perfectas todas las reservas de un día.'],xp:80});
Object.assign(DOCES,{'Flight':'Vuelo','Route':'Ruta','Departs':'Sale','Arrives':'Llega','Rate USD/kg':'Tarifa USD por kg','Space left':'Espacio disponible','Cold room':'Cuarto frío','Cut-off':'Hora de corte'});
export const EV2={normal:['Five booking requests on the desk today. Check space, cold room, deadline and cut-off before you confirm.','Cinco solicitudes de reserva hoy. Revisa espacio, cuarto frío, límite y corte antes de confirmar.'],
 rush:['Valentine\'s rush: six requests and flights are almost full. Every good booking pays 50% more.','Temporada de San Valentín: seis solicitudes y los vuelos están casi llenos. Cada buena reserva paga 50 % más.'],
 audit:['The airlines changed their rates this morning. Read every offer carefully. Good bookings pay 25% more.','Las aerolíneas cambiaron sus tarifas esta mañana. Lee bien cada oferta. Las buenas reservas pagan 25 % más.'],
 urgent:['One customer needs an answer fast. Booking 3 must be confirmed within 90 seconds for a $10 bonus.','Un cliente necesita respuesta rápida. La reserva 3 debe confirmarse en menos de 90 segundos para ganar $10 extra.']};
export function coach2(){modal(`<h2>${L('How the logistics desk works','Cómo funciona la mesa de logística')}</h2><p>${L('1. Read the exporter\'s <b>email</b>: boxes, box size, weight, ready time, truck time and deadline.<br>2. Calculate the <b>chargeable weight</b> and write it in the form.<br>3. Tap the best <b>flight</b> on the monitor: enough space, cold room, on time, and a cut-off your truck can make. Then the cheapest.<br>4. Choose the <b>truck pickup</b> time and press <b>CONFIRM BOOKING</b>.','1. Lee el <b>correo</b> del exportador: cajas, medidas, peso, hora lista, tiempo del camión y límite.<br>2. Calcula el <b>peso cobrable</b> y escríbelo en el formulario.<br>3. Toca el mejor <b>vuelo</b> en el monitor: con espacio, cuarto frío, a tiempo y un corte que tu camión alcance. Luego, el más barato.<br>4. Elige la hora de <b>recogida del camión</b> y presiona <b>CONFIRMAR RESERVA</b>.')}</p><p class="small muted">${L('Good bookings pay $16, the cheapest valid flight adds $6. A failed booking is a $5 citation, a wrong chargeable weight costs $3.','Una buena reserva paga $16, y el vuelo válido más barato suma $6. Una reserva fallida es una multa de $5 y un peso cobrable equivocado cuesta $3.')}</p>`,L('Got it','Entendido'),()=>{store.S.coach2=true;save()})}
/* Califica una reserva del nivel 2. Función pura: no toca el estado, la pantalla ni el sonido.
   B: la solicitud; F: el formulario {ch,fi,pk}; o: {evPay, qm, mood, train (primer día), urgentInTime}.
   Devuelve null si falta algún dato del formulario. */
export function gradeBooking(B,F,o){const ch=pNum(F.ch);
 if(!isFinite(ch)||F.fi===null||F.fi===undefined||F.pk===null||F.pk===undefined)return null;
 const qm=o.qm||1,f=B.flights[F.fi],iss=flightIssues(B,f);
 const pickOK=F.pk>=B.ready&&F.pk+B.drive<=f.cut,chOK=Math.abs(ch-B.ch)<=1,cheapest=F.fi===B.best,success=!iss.length&&pickOK;
 let pts=(success?25:0)+(success&&cheapest?15:0)+(chOK?10:0);if(o.mood>=2)pts=Math.round(pts*1.1);
 const perfect=success&&cheapest&&chOK;let pay=0;const parts=[],ledger={ok:0,perfect:0,cit:0,bonus:0};
 if(success){const v=Math.round(16*o.evPay*qm);pay+=v;ledger.ok+=v;parts.push('+$'+v);if(cheapest){const b=Math.round(6*o.evPay*qm);pay+=b;ledger.perfect+=b;parts.push('+$'+b+' '+L('best price','mejor precio'))}}
 const train=!!o.train; /* first day at the logistics desk is training: mistakes are explained, not fined */
 if(!success){if(train)parts.push(L('Training day: no fine','Día de entrenamiento: sin multa'));else{pay-=5;ledger.cit+=5;parts.push(L('-$5 failed booking','-$5 reserva fallida'))}}
 if(!chOK&&!train){pay-=3;ledger.cit+=3;parts.push(L('-$3 wrong weight','-$3 peso equivocado'))}
 if(B.urgent&&success&&o.urgentInTime){pay+=10;ledger.bonus+=10;parts.push('+$10 '+L('urgent','urgente'))}
 return {ok:success,perfect,pts,pay,parts,ledger,iss,pickOK,chOK,cheapest,ch}}
/* Aplica la calificación a la partida y actualiza la pantalla. */
export function confirmBooking(){const s=store.S.cur;if(!s||s.phase!=='inspect')return;const F=s.form||{};
 const B=s.cases[s.i],E=EVENTS[s.ev];
 const g=gradeBooking(B,F,{evPay:E.pay,qm:s.qm||1,mood:store.S.mood,train:l2Day()<=1,urgentInTime:s.time-s.urgentStart<=90});
 if(!g){A.bad();toast(L('Fill in the chargeable weight, the flight and the pickup time.','Llena el peso cobrable, el vuelo y la hora de recogida.'));return}
 const {ok:success,perfect,pts,pay,parts,iss,pickOK,chOK,cheapest,ch}=g;
 for(const k of ['ok','perfect','cit','bonus'])s.ledger[k]+=g.ledger[k];
 s.ledger.pay+=pay;store.S.cash=Math.max(0,store.S.cash+pay);store.S.cases++;addXP(pts);recordDecision(2,success,perfect,[...iss,...(chOK?[]:['weight']),...(pickOK?[]:['cut'])]);
 ['booking','cut-off','cold chain'].forEach(t=>unlockTerms([t]));iss.forEach(k=>unlockTerms([{cap:'offload',cold:'cold chain',late:'transit time',cut:'cut-off'}[k]]));
 iss.forEach(noteMiss);if(!chOK)noteMiss('weight');if(!pickOK)noteMiss('cut');
 s.res[s.i]={ok:success,perfect,pts,pay,parts,dec:'book',iss,pickOK,chOK,cheapest,fi:F.fi,pk:F.pk,ch};try{moodAfter(s.res[s.i])}catch(_){}
 emit('case:decided',{ok:success,perfect,level:2});sceneEvent(success?'go':'held',B);A.stamp();
 setTimeout(()=>{const bx=$('#box');if(bx){bx.classList.remove('in');bx.classList.add('out')}},200);
 s.phase='feedback';save();success?(perfect?A.good():A.coin()):A.bad();render();window.scrollTo(0,0)}

/* ---------- logistics guide ---------- */
export function guideHTML2(){
 const sec=(id,title,body)=>`<section class="gs" id="g-${id}"><h2>${title}</h2>${body}</section>`;
 const card=(t,b)=>`<div class="gc"><h3>${t}</h3>${b}</div>`;
 const fx=(f,ex)=>`<div class="fx">${f}</div><div class="ex"><b>${L('Example','Ejemplo')}:</b> ${ex}</div>`;
 const calc=(id,fields)=>`<form class="gcalc" data-calc="${id}">${fields.map(([k,lab,v])=>`<label>${lab}<input name="${k}" inputmode="decimal" value="${v}"></label>`).join('')}<div class="gout" aria-live="polite"></div></form>`;
 return `<div class="gnav">${[['lsteps',L('The process','El proceso')],['lmath',L('Weight and cost','Peso y costo')],['ltime',L('Times','Horarios')],['lrules',L('Space and cold','Espacio y frío')],['lcodes',L('Codes','Códigos')],['lerrs',L('Common mistakes','Errores frecuentes')]].map(([k,n])=>`<a href="#g-${k}" data-jump="g-${k}">${n}</a>`).join('')}</div>
 <input class="gsearch" id="gsearch" type="search" placeholder="${L('Search: cut-off, space, cold room...','Buscar: corte, espacio, cuarto frío...')}" aria-label="${L('Search the guide','Buscar en la guía')}">
 ${sec('lsteps',L('The booking process','El proceso de reserva'),`<ol class="steps">
  <li>${L('Read the exporter\'s request: product, boxes, box size, gross weight, ready time, truck time, destination and deadline.','Lee la solicitud del exportador: producto, cajas, medidas, peso bruto, hora lista, tiempo del camión, destino y límite.')}</li>
  <li>${L('Calculate the <b>chargeable weight</b>.','Calcula el <b>peso cobrable</b>.')}</li>
  <li>${L('Check every offer: <b>space ≥ chargeable</b>, <b>cold room</b>, <b>arrives before the deadline</b>, <b>cut-off reachable</b> by the truck.','Revisa cada oferta: <b>espacio ≥ cobrable</b>, <b>cuarto frío</b>, <b>llega antes del límite</b>, <b>corte alcanzable</b> por el camión.')}</li>
  <li>${L('From the valid offers, pick the <b>cheapest</b>.','De las ofertas válidas, elige la <b>más barata</b>.')}</li>
  <li>${L('Choose a truck pickup: <b>after</b> the ready time and early enough to reach the cut-off.','Elige la recogida: <b>después</b> de la hora lista y a tiempo para el corte.')}</li>
  <li>${L('Confirm the booking and email the exporter in English.','Confirma la reserva y escríbele al exportador en inglés.')}</li></ol>`)}
 ${sec('lmath',L('Weight and cost','Peso y costo'),
  card(L('Chargeable weight','Peso cobrable'),fx(L('Volumetric per box = L x W x H / 6,000<br>Chargeable = higher of (boxes x gross) and (boxes x volumetric)','Volumétrico por caja = L x A x H / 6.000<br>Cobrable = el mayor entre (cajas x bruto) y (cajas x volumétrico)'),L('40 boxes 100 x 40 x 30 cm, 18 kg: volumetric 800 kg, gross 720 kg, chargeable 800 kg.','40 cajas 100 x 40 x 30 cm, 18 kg: volumétrico 800 kg, bruto 720 kg, cobrable 800 kg.'))+calc('vol',[['l',L('Length cm','Largo cm'),100],['w',L('Width cm','Ancho cm'),40],['h',L('Height cm','Alto cm'),30],['g',L('Gross kg per box','Kg brutos por caja'),18],['n',L('Boxes','Cajas'),40],['r',L('Rate USD/kg','Tarifa USD/kg'),2.05]]))+
  card(L('Freight cost and minimum charge','Costo del flete y cargo mínimo'),fx(L('Cost = chargeable x rate<br>If the cost is below the minimum charge, you pay the minimum','Costo = cobrable x tarifa<br>Si el costo es menor que el cargo mínimo, pagas el mínimo'),L('800 kg x 2.05 = USD 1,640.00. 60 kg x 2.00 = 120, below 150, so USD 150.','800 kg x 2,05 = USD 1.640,00. 60 kg x 2,00 = 120, menos de 150, así que USD 150.'))))}
 ${sec('ltime',L('Times','Horarios'),
  card(L('Cut-off and truck','Corte y camión'),fx(L('Cut-off = departure - 3 or 4 h<br>Pickup ≥ ready time<br>Pickup + truck time ≤ cut-off<br>Latest pickup = cut-off - truck time','Corte = salida - 3 o 4 h<br>Recogida ≥ hora lista<br>Recogida + tiempo del camión ≤ corte<br>Última recogida = corte - tiempo del camión'),L('Departure 22:00, cut-off 19:00, truck 1.5 h: latest pickup 17:30.','Salida 22:00, corte 19:00, camión 1,5 h: última recogida 17:30.'))+`<p class="small gnote">${L('All times in the game are Bogotá time, even U.S. arrivals.','Todas las horas del juego son de Bogotá, incluso las llegadas en EE. UU.')}</p>`+calc('truck',[['d',L('Departure (hour, e.g. 22)','Salida (hora, ej. 22)'),22],['c',L('Cut-off hours before','Horas de corte antes'),3],['t',L('Truck time h','Tiempo del camión h'),1.5],['r',L('Ready at (hour)','Lista a las (hora)'),12]]))+
  card(L('Truck times in this game','Tiempos de camión del juego'),`<table class="gt">${Object.entries(FARM_H).map(([k,v])=>`<tr><td>${esc(EXPORTERS.find(e=>e.n===k).city.split(',')[0])}</td><td>${v} h ${L('to','a')} ${EXPORTERS.find(e=>e.n===k).apt}</td></tr>`).join('')}</table>`)+
  card(L('Direct transit times in this game','Tiempos de vuelo directo del juego'),`<table class="gt">${Object.entries(TRANSIT).map(([k,v])=>`<tr><td>${APT[k]}</td><td>${v} h</td></tr>`).join('')}<tr><td>${L('Connection via Panama (PTY)','Conexión vía Panamá (PTY)')}</td><td>+3 h</td></tr></table>`))}
 ${sec('lrules',L('Space and cold chain','Espacio y cadena de frío'),
  card(L('Space left','Espacio disponible'),`<p>${L('If the chargeable weight is bigger than the space left, the airline <b>offloads</b> the cargo. Never book "almost".','Si el peso cobrable es mayor que el espacio disponible, la aerolínea <b>deja la carga por fuera</b>. Nunca reserves «casi».')}</p>`)+
  card(L('Cold room','Cuarto frío'),`<p>${L('Flowers travel at 2-4 °C. A route without a cold room (YES/NO on the monitor) damages them, even if it is cheap.','Las flores viajan a 2-4 °C. Una ruta sin cuarto frío (YES/NO en el monitor) las daña, aunque sea barata.')}</p>`))}
 ${sec('lcodes',L('Codes','Códigos'),card(L('Airports','Aeropuertos'),`<table class="gt">${Object.entries(APT).map(([k,v])=>`<tr><td><b>${k}</b></td><td>${v.replace(/ \(.*\)/,'')}</td></tr>`).join('')}<tr><td><b>PTY</b></td><td>Panama City</td></tr></table>`)+card(L('Airlines in this game (fictional)','Aerolíneas del juego (ficticias)'),`<table class="gt">${CARRIERS.map(c=>`<tr><td><b>${c[0]}</b></td><td>${c[1]}</td></tr>`).join('')}</table>`))}
 ${sec('lerrs',L('Common mistakes','Errores frecuentes'),`<div class="gerr">${[[L('Picking only by price','Elegir solo por precio'),L('Check the four rules first, then the price.','Revisa primero las cuatro reglas y luego el precio.')],[L('Using gross weight','Usar el peso bruto'),L('Compare it with the volumetric weight; the higher one is billed.','Compáralo con el volumétrico; se cobra el mayor.')],[L('Truck before ready time','Camión antes de la hora lista'),L('The farm cannot load flowers that are not packed yet.','La finca no puede cargar flores que todavía no están empacadas.')],[L('Forgetting the cut-off','Olvidar el corte'),L('Departure is not the limit: the cut-off is hours earlier.','La salida no es el límite: el corte es horas antes.')]].map(([t,b])=>`<div class="gc"><h3>${t}</h3><p>${b}</p></div>`).join('')}</div>`)}`}
