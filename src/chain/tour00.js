/* Cadena exportadora · Etapa 0 — la inducción («primer día»), con el mismo motor de la etapa 1 (tour0.js).
   Juan presenta cada parte del puesto sobre un caso fijo (primer mercado directo; Canadá es el que cumple: EE. UU. cobra 12,5 % adicional).
   En los pasos de «mirar» se pulsa «Entendido»; en los de «hacer» el estudiante hace la acción y el paso avanza solo. */
import {store} from '../core/store.js';
import {MARKETS00,INTERNAL00,EXTERNAL00,GOALS00} from './stage00/data.js';
import {CONCEPTS00} from './stage00/lessons.js';
import {expected00,quadOf,num,KIT00,fmtN} from './stage00/grade.js';
import {tourCase00,demoCase00,demoSteps00,demoLine00,sealReady00} from './desk00.js';
import {startTour,tourLine} from './tour0.js';
import {seal00} from './view00.js';
const P2=(en,es)=>[en,es];
const appOr=(S,app,sel)=>S.ui.app!==app?`.dkApp[data-app="${app}"]`:sel;
const objOr=(S,obj,sel)=>S.ui.doc!==obj?`.dkObj[data-obj="${obj}"]`:sel;
const allOk=(S,ids)=>ids.every(id=>S.ans.dofa[id]===quadOf(id));
const anyWrong=(S,ids)=>ids.some(id=>S.ans.dofa[id]&&S.ans.dofa[id]!==quadOf(id));
const nextKit=S=>{const k=S.ui.kit||{};const n=KIT00.find(([id])=>k[id]==null);return n?n[0]:null};

export const TOUR00=[
 {pane:'desk',tg:()=>'.dkScene',ck:['diag'],ti:P2('Welcome to your first day','Bienvenido a tu primer día'),
  what:P2('You are the new market intelligence analyst at Ruta Andina Export. The farm has always sold through third parties; the board wants to export directly. Your job: say if the company is ready, and to which market.','Eres el nuevo analista de inteligencia de mercados de Ruta Andina Export. La finca siempre ha vendido a través de terceros; la junta quiere exportar directamente. Tu trabajo: decir si la empresa está lista y a qué mercado.')},
 {pane:'desk',tg:()=>'.dkPlaque',ti:P2('The bar at the top','La barra de arriba'),
  what:P2('Your role, the office clock and the SWOT counter: how many findings you have placed.','Tu cargo, el reloj de la oficina y el contador de la DOFA: cuántos hallazgos llevas ubicados.')},
 {pane:'desk',tg:()=>'.dkObjs',ck:['internal'],ti:P2('Your desk','Tu escritorio'),
  what:P2('The company folder holds internal facts. The clippings hold the outside world: real news and data, with their source. The SWOT board puts it all together. The phone calls Juan.','La carpeta de la empresa tiene los hechos internos. Los recortes traen el entorno: noticias y datos reales, con su fuente. El tablero DOFA lo junta todo. El teléfono llama a Juan.')},
 {pane:'pc',tg:()=>'.dkBar',ti:P2('Your computer','Tu computador'),
  what:P2('The mail, the market table with real tariffs, the capacity calculator, the strategies and the diagnosis, where you decide.','El correo, la tabla de mercados con aranceles reales, la calculadora de capacidad, las estrategias y el diagnóstico, donde decides.')},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.mail==='brief'?'.dkRead':'.dkMail[data-mail="brief"]'),ti:P2('Read the brief','Leer el encargo'),
  what:P2('Every case starts with the board\'s brief, sent by Juan.','Cada caso empieza con el encargo de la junta, que manda Juan.'),todo:P2('Open the Mail and Juan\'s message.','Abre el Correo y el mensaje de Juan.'),done:S=>!!S.ui.seen.brief},
 {pane:'pc',tg:()=>'.dkRead',ck:['board'],ti:P2('What you take from the brief','Qué sacas del encargo'),
  what:S=>{const G=GOALS00[S.c.goal];return P2(`Three things: the goal (${G.t[0].toLowerCase()}), the criteria (${G.crit.length}) and the weekly program importers ask for (${fmtN(S.c.M,'en')} stems).`,`Tres cosas: el objetivo (${G.t[1].toLowerCase()}), los criterios (${G.crit.length}) y el programa semanal que piden los importadores (${fmtN(S.c.M,'es')} tallos).`)}},
 {pane:'desk',tg:S=>objOr(S,'folder','.dkCards'),ck:['internal','swot'],ti:P2('Internal findings','Hallazgos internos'),
  what:P2('The folder shows the company\'s own facts. Each one is a strength or a weakness: inside the company, it helps or it hurts.','La carpeta muestra hechos propios de la empresa. Cada uno es una fortaleza o una debilidad: está dentro de la empresa y ayuda o perjudica.'),
  todo:P2('Open the Company folder and put each finding in Strength or Weakness.','Abre la Carpeta de la empresa y pon cada hallazgo en Fortaleza o Debilidad.'),done:S=>allOk(S,S.c.internal),
  warn:S=>anyWrong(S,S.c.internal)?P2('One finding is in the wrong box. Inside the company: does it help or hurt?','Un hallazgo está en el cuadro equivocado. Dentro de la empresa: ¿ayuda o perjudica?'):null},
 {pane:'desk',tg:S=>objOr(S,'clips','.dkCards'),ck:['internal'],ti:P2('The outside world','El entorno'),
  what:P2('The clippings are about markets and the sector. They are outside the company: opportunities or threats, even when the news is good.','Los recortes hablan de mercados y del sector. Están fuera de la empresa: oportunidades o amenazas, aunque la noticia sea buena.'),
  todo:P2('Open the Clippings and put each one in Opportunity or Threat.','Abre los Recortes y pon cada uno en Oportunidad o Amenaza.'),done:S=>allOk(S,S.c.external),
  warn:S=>anyWrong(S,S.c.external)?P2('One clipping is in the wrong box. Outside the company: does it help or hurt?','Un recorte está en el cuadro equivocado. Fuera de la empresa: ¿ayuda o perjudica?'):null},
 {pane:'desk',enter:S=>{S.ui.doc='board'},tg:S=>objOr(S,'board','.swot'),ck:['swot'],ti:P2('The SWOT board','El tablero DOFA'),
  what:P2('Internal on top, external below; what helps on the left, what hurts on the right. Tap any chip to move it.','Lo interno arriba, lo externo abajo; lo que ayuda a la izquierda, lo que perjudica a la derecha. Toca un recuadro para moverlo.')},
 {pane:'pc',tg:S=>appOr(S,'cap','.capBox'),ck:['cap'],ti:P2('Free capacity','Capacidad libre'),
  what:S=>{const X=expected00(S.c);return P2(`The production sheet says ${fmtN(S.c.P,'en')} stems a week, ${S.c.U}% committed. Free: ${fmtN(S.c.P,'en')} × ${100-S.c.U}%.`,`La ficha de producción dice ${fmtN(S.c.P,'es')} tallos por semana, ${S.c.U} % comprometido. Libre: ${fmtN(S.c.P,'es')} × ${100-S.c.U} %.`)},
  todo:P2('Open Capacity, type the free stems per week and say if they reach the program.','Abre Capacidad, escribe los tallos libres por semana y di si alcanzan el programa.'),
  done:S=>{const X=expected00(S.c),v=num(S.ans.cap);return Number.isFinite(v)&&Math.abs(v-X.free)<=Math.max(1,X.free*.01)&&S.ans.capOk===(X.enough?'yes':'no')},
  warn:S=>{const X=expected00(S.c),v=num(S.ans.cap);if(Number.isFinite(v)&&String(S.ans.cap).length>=4&&Math.abs(v-X.free)>Math.max(1,X.free*.01))return P2('Check the multiplication: production × the free percentage.','Revisa la multiplicación: producción × el porcentaje libre.');if(S.ans.capOk&&S.ans.capOk!==(X.enough?'yes':'no'))return P2('Compare the free stems with the program in the brief.','Compara los tallos libres con el programa del encargo.');return null}},
 {pane:'pc',enter:S=>{S.ui.app='mkts'},tg:S=>appOr(S,'mkts','.mkT'),ck:['mfn','margin','force'],ti:P2('The market table','La tabla de mercados'),
  what:P2('Real data: the general duty (MFN), the duty for Colombia today, the 2025 share of Colombian flower exports and the official language. Each row says its basis.','Datos reales: el arancel general (NMF), el arancel para Colombia hoy, la participación de 2025 en las exportaciones colombianas de flores y el idioma oficial. Cada fila dice su base.')},
 {pane:'pc',tg:S=>appOr(S,'mkts','.dkQ'),ti:P2('Answer with the data','Responder con los datos'),
  what:P2('The margin is the general duty minus the duty for Colombia. And a signed agreement is not the same as one in force.','El margen es el arancel general menos el arancel para Colombia. Y un acuerdo firmado no es lo mismo que uno vigente.'),
  todo:P2('Answer the two questions under the table.','Responde las dos preguntas debajo de la tabla.'),done:S=>S.ans.q1===S.c.q1.a&&S.ans.q2===S.c.q2.ai,
  warn:S=>S.ans.q1!=null&&S.ans.q2!=null?P2('One answer is not right yet. Read the table again.','Una respuesta todavía no es la correcta. Lee otra vez la tabla.'):null},
 {pane:'pc',tg:S=>appOr(S,'strat','.stC'),ck:['cross'],ti:P2('Cross the SWOT','Cruzar la DOFA'),
  what:P2('Each strategy joins two findings. Their boxes give its name: SO, ST, WO or WT.','Cada estrategia junta dos hallazgos. Sus cuadros le dan el nombre: FO, FA, DO o DA.'),
  todo:P2('Open Strategies and name each of the four.','Abre Estrategias y nombra cada una de las cuatro.'),done:S=>S.c.strats.every((s,i)=>S.ans.strat[i]===s.k),
  warn:S=>S.c.strats.every((s,i)=>S.ans.strat[i])?P2('One strategy has the wrong name. Look at the boxes of its two findings.','Una estrategia tiene el nombre equivocado. Mira los cuadros de sus dos hallazgos.'):null},
 {pane:'pc',tg:S=>appOr(S,'diag','.dkForm'),ck:['board'],ti:P2('Decide','Decidir'),
  what:S=>{const X=expected00(S.c),M=MARKETS00[X.market];return P2(`The volume reaches and no weakness blocks the sale: the company is ready. Of the candidates, only ${M.name[0]} has 0% for Colombia and English as an official language.`,`El volumen alcanza y ninguna debilidad bloquea la venta: la empresa está lista. De los candidatos, solo ${M.name[1]} tiene 0 % para Colombia y el inglés como idioma oficial.`)},
  todo:P2('In Diagnosis, choose «Yes, ready now» and the market that meets the criteria.','En Diagnóstico, escoge «Sí, lista ya» y el mercado que cumple los criterios.'),done:S=>{const X=expected00(S.c);return S.ans.ready===X.ready&&S.ans.market===X.market},
  warn:S=>{const X=expected00(S.c);if(S.ans.market&&S.ans.market!==X.market)return P2('That market fails one criterion. Check each criterion in the table.','Ese mercado no cumple un criterio. Revisa cada criterio en la tabla.');if(S.ans.ready&&S.ans.ready!==X.ready)return P2('The capacity reaches and nothing blocks the sale.','La capacidad alcanza y nada bloquea la venta.');return null}},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.reply?(nextKit(S)?`.kRow[data-row="${nextKit(S)}"]`:'.kPrev'):S.ui.mail==='brief'?'#mReply':'.dkMail[data-mail="brief"]'),ti:P2('Report to the board','Informe para la junta'),
  what:P2('A board report has six parts: greeting, diagnosis, key strength, weakness with its action, market with a figure, and closing. Today you build it with options.','Un informe para la junta tiene seis partes: saludo, diagnóstico, fortaleza clave, debilidad con su acción, mercado con un dato y cierre. Hoy lo armas con opciones.'),
  todo:P2('Reply to Juan\'s brief and choose one option in each of the 6 parts.','Responde el encargo de Juan y escoge una opción en cada una de las 6 partes.'),done:S=>!nextKit(S)&&S.ui.reply,
  warn:S=>{if(!S.ui.reply||!S.ui.kit||!Object.keys(S.ui.kit).length)return null;const m=KIT00.map((p,i)=>[p,i]).filter(([p])=>S.ui.kit[p[0]]==null);if(!m.length)return null;const ls=l=>m.map(([p,i])=>`${i+1} · ${p[1][l]}`).join(', ');return P2(`Still missing: ${ls(0)}.`,m.length===1?`Todavía falta: ${ls(1)}.`:`Todavía faltan: ${ls(1)}.`)}},
 {pane:'desk',tg:()=>'#tSeal',seal:true,ti:P2('Deliver the diagnosis','Entregar el diagnóstico'),
  what:P2('Stamp the diagnosis. You will see your score, what was right and why, with its source.','Sella el diagnóstico. Verás tu puntaje, qué estuvo bien y por qué, con su fuente.'),
  todo:P2('Press the red stamp below.','Pulsa el sello rojo de abajo.'),done:S=>S.screen!=='desk'}
];

export function startTour00(S){startTour(S,{steps:TOUR00,concepts:CONCEPTS00,seal:seal00,sealReady:sealReady00,sealLabel:P2('STAMP · DELIVER DIAGNOSIS','SELLAR · ENTREGAR DIAGNÓSTICO')})}

/* every fixed sentence the stage 0 tutorials say, for the recordings (voice/catalog.js) */
const val=(S,x)=>typeof x==='function'?x(S):x;
export function narrationTexts00(){const es=[],en=[],keep=store.G.lang;
 for(const lg of ['en','es']){store.G.lang=lg;const out=lg==='es'?es:en,i=lg==='es'?1:0,c=tourCase00(),S={c,ui:{},ans:{dofa:{},strat:{}}};
  for(const x of TOUR00){out.push(tourLine(S,x)[i]);const w=val(S,x.what);out.push(w[i]+(x.done?' '+(lg==='es'?'':'Your turn: ')+x.todo[i]:''))}
  for(const k of Object.keys(CONCEPTS00)){const x=CONCEPTS00[k];out.push(lg==='es'?x[3]:x[0]+'. '+x[2])}
  for(const x of demoSteps00(demoCase00())){out.push(demoLine00(x)[i]);out.push(x.t[i]);if(lg==='en')out.push(x.keys.map(k=>k[0]).join('. '))}
  out.push(lg==='es'?'Etapa 0. Diagnóstico exportador.':'Stage 0. Export diagnosis.')}
 store.G.lang=keep;return {es,en}}
