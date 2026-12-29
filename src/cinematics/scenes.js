/* Escenas de las cinemáticas (versión 2), como datos.
   Toma: bg (escenario), sky (con 'airport'), cam {from:[zoom,x,y], to, dur} (x, y en pixeles lógicos),
   actors [{id, char, x (desde el centro), dy, to:{x}, dur, delay, pose (al llegar), expr, item, seated, state, behind, tag, tagAt}],
   lines [{who, t:[inglés, español], en, expr, pose}], props [{x%, y%, html, delay}], card {name, role, traits},
   plane {from:[fx,fy], to, dur}, music, sfx, transition, hold.
   'char' de la familia (mom, sis, gma, dog) sigue lo que eligió el jugador: papá, hermanito, abuelo o gato. */
import {STORY} from '../ui/views/story.js';
import {paperNote} from './backdrops.js';
import {L} from '../i18n/i18n.js';
import {sentences} from '../voice/pronounce.js';

/* a few sentences of one of the original story texts, in both languages */
const part=(t,a,b)=>t.map(s=>sentences(s).slice(a,b).join(' '));
const caption=t=>`<div style="font-family:'Jersey 20','Pixelify Sans',sans-serif;font-size:clamp(30px,5.6vw,54px);line-height:1;color:var(--gold);text-shadow:0 4px 0 #0008;text-align:center;white-space:nowrap">${t}</div>`;
/* a sheet of paper with a rubber-stamp mark on it: a double border, uneven ink and a little tilt */
const stamp=(t,c,rot)=>`<div class="cdoc" style="--c:${c};--r:${rot}deg"><i></i><i></i><i></i><i class="s"></i><b>${t}</b></div>`;
const FAM=['mom','sis','gma','dog'];

/* On phones the card would cover the picture, so its short form goes inside the text box instead (short). */
export const JUAN_CARD={name:['JUAN','JUAN'],role:['Export Manager · El Dorado Cargo','Gerente de exportaciones · El Dorado Cargo'],traits:[
 ['📦',['Years of cargo out of El Dorado: if it flies, he ships it','Años despachando carga desde El Dorado: si vuela, él lo exporta']],
 ['⚖️',['Demanding, but fair','Exigente, pero justo']],
 ['☕',['Likes: strong black coffee and tidy paperwork','Le gusta: el tinto bien cargado y los papeles en orden']],
 ['🚫',["Can't stand: a wrong chargeable weight",'No soporta: un peso cobrable mal calculado']]],
 short:['Demanding but fair · loves strong coffee and tidy papers · can\'t stand a wrong chargeable weight','Exigente pero justo · ama el tinto cargado y los papeles en orden · no soporta un peso cobrable mal calculado']};

const tall=()=>typeof innerWidth==='number'&&innerWidth<700&&innerHeight>innerWidth;
export const CINE={
 /* ---------- introduction ---------- */
 intro:{title:['Story','Historia'],shots:[
  {bg:'airport',sky:1,music:'night',sfx:'plane',plane:{from:[-.2,.62],to:[1.15,.12],dur:8,s:1},lines:[{who:'narrator',t:STORY[0].t}]},
  /* the family, one by one, in the apartment */
  {bg:'home',music:'home',get cam(){return {from:[2,-120,-14],to:[tall()?.98:1.12,-14,0],dur:6}},
   actors:[{id:'mom',char:'mom',x:-138,pose:'stir',expr:'smile',tag:true,tagAt:2.2},
    {id:'sis',char:'sis',x:-6,dy:-2,seated:true,behind:true,pose:'write',expr:'neutral',tag:true,tagAt:3.2},
    {id:'gma',char:'gma',x:108,seated:true,pose:'knit',expr:'smile',tag:true,tagAt:4.2},
    {id:'dog',char:'dog',x:44,dy:8,tag:true,tagAt:5.2}],
   lines:[{who:'narrator',t:part(STORY[1].t,0,1)}]},
  /* a phone in portrait stays wider, so Mom does not fall outside the picture */
  {bg:'home',music:'home',get cam(){return tall()?{from:[.98,-14,0],to:[1.35,4,4],dur:5}:{from:[1.12,-14,0],to:[2.3,4,6],dur:5}},
   actors:[{id:'mom',char:'mom',x:-138,to:{x:-46},dur:2.2,pose:'idle',expr:'sad'},{id:'sis',char:'sis',x:-6,dy:-2,seated:true,behind:true,pose:'write'},{id:'gma',char:'gma',x:108,seated:true,pose:'knit'},{id:'dog',char:'dog',x:44,dy:8}],
   props:[{x:66,y:30,delay:1.4,html:()=>paperNote(L('BILLS','CUENTAS'),[L('Rent','Arriendo')+' $20',L('Food','Comida')+' $12',L('Power and water','Luz y agua')+' $8',L('Bus','Bus')+' $5'],-4)}],
   lines:[{who:'narrator',t:part(STORY[1].t,1,9)}]},
  /* the dream */
  {bg:'dream',music:'home',cam:{from:[1.25,-30,-10],to:[2.3,-6,-34],dur:8},
   lines:[{who:'narrator',t:STORY[2].t}]},
  /* Juan: first his office, then the man himself, with his card */
  {bg:'office',music:'menu',cam:{from:[2,-90,-30],to:[1.7,40,-6],dur:6.5},lines:[{who:'narrator',t:part(STORY[3].t,0,1)}]},
  {bg:'office',music:'menu',cam:{from:[1.35,10,0]},
   actors:[{id:'juan',char:'juan',x:200,to:{x:30},dur:2.6,pose:'hip',expr:'smile'}],card:JUAN_CARD,
   lines:[{who:'narrator',t:part(STORY[3].t,1,9)}]},
  {bg:'office',music:'menu',cam:{from:[1.6,30,-12],to:[2.1,30,-22],dur:8},actors:[{id:'juan',char:'juan',x:30,pose:'hip',expr:'smile'}],
   lines:[{who:'juan',expr:'talk',pose:'point',en:true,t:STORY[5].t}]},
  /* the booth and the job */
  {bg:'booth',music:'shift',sfx:'stamp',cam:{from:[1.45,0,-14],to:[1.7,0,-22],dur:6},
   actors:[{id:'juan',char:'juan',x:0,pose:'cross',expr:'neutral'}],
   props:[{x:12,y:63,delay:.6,html:stamp('APPROVED','#1f8a4c',-10)},{x:88,y:63,delay:1.2,html:stamp('REJECTED','#c8302a',8)}],
   lines:[{who:'narrator',t:STORY[4].t}]},
  {bg:'booth',music:'shift',props:[{x:50,y:11,html:caption(L('Day 1 · Booth 4','Día 1 · Caseta 4'))}],
   cam:{from:[1.5,10,-14],to:[1.7,10,-20],dur:6},actors:[{id:'juan',char:'juan',x:10,pose:'point',expr:'smile'}],
   lines:[{who:'juan',en:true,t:['Your first package is on the counter. Check it against the order summary.','Tu primer paquete está en el mostrador. Revísalo contra el order summary.']}]}
 ]},

 /* ---------- promotion to level 2 ---------- */
 promotion:{title:['Promotion','Ascenso'],shots:[
  {bg:'office',music:'menu',cam:{from:[1.5,20,-6],to:[1.7,20,-10],dur:6},actors:[{id:'juan',char:'juan',x:30,pose:'hip',expr:'wink'}],
   lines:[{who:'juan',expr:'wink',en:true,t:['Twelve days at the booth, {name}, and the cargo keeps flying.','Doce días en la caseta, {name}, y la carga sigue volando.']},
    {who:'juan',expr:'talk',pose:'point',en:true,t:['I want you upstairs, at the logistics desk.','Te quiero arriba, en la mesa de logística.']}]},
  {bg:'ops',music:'shift',cam:{from:[1.5,0,-14],to:[1.3,0,0],dur:5},actors:[{id:'juan',char:'juan',x:10,pose:'point',expr:'talk'}],
   lines:[{who:'juan',en:true,t:['From today you book flights, trucks and space for our exporters.','Desde hoy reservas vuelos, camiones y espacio para nuestros exportadores.']},
    {who:'narrator',t:['Cold chain, cut-off times and chargeable weight: now every booking is yours.','Cadena de frío, horas de corte y peso cobrable: ahora cada reserva es tuya.']}]},
  {bg:'black',music:'fanfare',sfx:'bell',props:[{x:50,y:44,html:caption(L('Level 2 · Logistics Coordinator','Nivel 2 · Coordinador de logística'))}],lines:[]}
 ]},

 /* ---------- important family events ---------- */
 fam_sick:ctx=>({title:['At home','En casa'],shots:[
  {bg:'home',music:'sad',cam:{from:[1.3,0,0],to:[1.7,10,4],dur:6},
   actors:[{id:ctx.who,char:ctx.who,x:10,dy:ctx.who==='dog'?8:0,seated:ctx.who!=='dog',state:'sick',expr:'sad'},
    ...FAM.filter(k=>k!==ctx.who).map((k,i)=>({id:k,char:k,x:[-60,70,110][i],dy:k==='dog'?8:0,expr:'sad',seated:k==='gma'}))],
   lines:[{who:'narrator',t:['{who} has a fever tonight. Medicine costs $15, and without it the illness gets worse.','{who} tiene fiebre esta noche. La medicina cuesta $15, y sin ella la enfermedad empeora.'],vars:ctx}]}]}),
 fam_loss:ctx=>({title:['At home','En casa'],shots:[
  {bg:'candle',music:'sad',cam:{from:[1.2,0,0],to:[1.5,0,-6],dur:8},lines:[{who:'narrator',t:['The house is quiet tonight. {who} is no longer with the family.','La casa está en silencio esta noche. {who} ya no está con la familia.'],vars:ctx},
   {who:'narrator',t:['Tomorrow the booth opens again. You go on, for the ones still at home.','Mañana la caseta abre otra vez. Sigues adelante, por los que siguen en casa.']}]}]}),
 rent_warning:{title:['Rent','Arriendo'],shots:[
  {bg:'street',music:'sad',cam:{from:[1.3,0,0],to:[1.7,20,-10],dur:6},
   props:[{x:62,y:34,delay:.8,html:()=>paperNote(L('NOTICE','AVISO'),[L('Rent overdue: 2 nights.','Arriendo atrasado: 2 noches.'),L('At 3, you must leave.','A la 3.ª, debe irse.')],4,'#fff6c8')}],
   lines:[{who:'narrator',t:['A note on the door from the landlord. One more unpaid night and the family loses the apartment.','Una nota del casero en la puerta. Una noche más sin pagar y la familia pierde el apartamento.']}]}]},
 outing:{title:['Family outing','Salida en familia'],shots:[
  {bg:'street',music:'home',cam:{from:[1.5,20,-4],to:[1.3,10,0],dur:5},
   actors:[{id:'mom',char:'mom',x:-60,pose:'wave',expr:'smile'},{id:'sis',char:'sis',x:-20,pose:'cheer',expr:'smile'},{id:'gma',char:'gma',x:22,pose:'cane',expr:'smile'},{id:'dog',char:'dog',x:56,dy:4}],
   lines:[{who:'narrator',t:['Ice cream night! For a while nobody thinks about invoices.','¡Noche de helado! Por un rato nadie piensa en facturas.']}]}]},

 /* ---------- endings ---------- */
 end_good:{title:['Ending','Final'],shots:[
  {bg:'exam',music:'good',sfx:'stamp',cam:{from:[1.2,0,-20],to:[2.2,0,-4],dur:6},
   props:[{x:50,y:46,delay:1.2,html:caption('B2 ✓')}],
   lines:[{who:'narrator',t:['You passed the English certification. All those nights at the booth paid off.','Aprobaste la certificación de inglés. Todas esas noches en la caseta valieron la pena.']}]},
  {bg:'home',music:'good',actors:[{id:'mom',char:'mom',x:-70,pose:'wave',expr:'smile'},{id:'sis',char:'sis',x:-24,pose:'cheer',expr:'smile'},{id:'gma',char:'gma',x:30,pose:'cane',expr:'smile'},{id:'dog',char:'dog',x:70,dy:6}],
   lines:[{who:'narrator',t:['At home everyone celebrates. The remote job abroad is no longer a dream.','En casa todos celebran. El trabajo remoto en el exterior ya no es un sueño.']}]},
  {bg:'office',music:'good',cam:{from:[1.6,30,-12],to:[1.8,30,-16],dur:6},actors:[{id:'juan',char:'juan',x:30,pose:'thumb',expr:'wink'}],
   lines:[{who:'juan',en:true,t:['Congratulations, {name}. You earned it. The booth will miss you.','Felicitaciones, {name}. Te lo ganaste. La caseta te va a extrañar.']}]}
 ]},
 end_evicted:{title:['Ending','Final'],shots:[
  {bg:'street',music:'sad',cam:{from:[1.5,0,-4],to:[1.3,0,0],dur:6},
   actors:[{id:'boxes',char:'boxes',x:-70},{id:'mom',char:'mom',x:-30,expr:'sad'},{id:'sis',char:'sis',x:4,expr:'sad'},{id:'dog',char:'dog',x:40,dy:4}],
   lines:[{who:'narrator',t:['Three nights without rent. The family carries its boxes to a relative\'s house.','Tres noches sin arriendo. La familia lleva sus cajas a la casa de un familiar.']},
    {who:'narrator',t:['Lesson learned: the bills come first. Next time, plan every peso.','Lección aprendida: primero las cuentas. La próxima vez, planea cada peso.']}]}]},
 end_alone:{title:['Ending','Final'],shots:[
  {bg:'candle',music:'sad',cam:{from:[1.2,0,0],to:[1.5,0,-6],dur:8},lines:[{who:'narrator',t:['The apartment is empty. Nobody is waiting for you tonight.','El apartamento está vacío. Nadie te espera esta noche.']},
   {who:'narrator',t:['Work matters, but so does the family. You can start again.','El trabajo importa, pero la familia también. Puedes empezar de nuevo.']}]}]}
};
