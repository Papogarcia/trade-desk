/* chain/guide.js — la Guía de la cadena exportadora: todo lo que hace falta saber, para quien llega sin
   conocimientos o quiere repasar una parte. Cuatro secciones: cómo se juega, los conceptos, las reglas de la
   etapa 0 (con sus fuentes) y las etapas de la cadena. Un buscador filtra todo a la vez. La cadena es de
   exportaciones en general: el producto cambia con cada pedido; en la etapa 0 el pedido es de flores. */
import {store} from '../core/store.js';
import {app,esc} from '../core/util.js';
import {L,ix} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {render} from '../ui/router.js';
import {CHAIN_STAGES,SRC0} from './stage0/data.js';
import {LESSONS0,CONCEPTS0} from './stage0/lessons.js';
import {MAX0} from './stage0/grade.js';
import {sayEn} from './desk0.js';
import {guideCss,wireGuide} from '../ui/views/guide.js';
import {guide00} from './guide00.js';
import {kitGuide} from './kit/guide.js';
import {STAGE_KITS} from './stages.js';
const T=p=>p[ix()?1:0],P2=(en,es)=>[en,es];

/* how to play: one card per topic */
const PLAY=[
 {id:'goal',t:P2('What you do','Qué haces'),b:P2(
  'You are the foreign trade assistant of an export company. An order arrives from a buyer abroad. Before the company says yes, you check that it can really export on the shipping date: you classify the goods, check every registration in the company file, file the procedures that are missing, answer the buyer and decide the shipping date. At the end you stamp the file. Each stage of the chain is a different job on the same shipment.',
  'Eres el asistente de comercio exterior de una empresa exportadora. Llega un pedido de un comprador en el exterior. Antes de que la empresa diga que sí, revisas que de verdad pueda exportar en la fecha de despacho: clasificas la mercancía, revisas cada registro del expediente de la empresa, radicas los trámites que falten, contestas al comprador y decides la fecha de despacho. Al final sellas el expediente. Cada etapa de la cadena es un trabajo distinto sobre el mismo envío.')},
 {id:'desk',t:P2('Your desk','Tu escritorio'),b:P2(
  '<b>Company file</b>: the registrations (RUT, digital signature, VUCE user, ICA, Anti-narcotics Police). Tap a piece of data to mark what is wrong with it. <b>Tariff book</b>: find the subheading by section, chapter and heading. <b>Plan board</b>: each procedure you file, how many business days it takes and the day the company is ready. <b>Phone</b>: Juan gives you a hint.',
  '<b>Carpeta de la empresa</b>: los registros (RUT, firma digital, usuario VUCE, ICA, Policía Antinarcóticos). Toca un dato para marcar qué tiene de malo. <b>Libro del arancel</b>: busca la subpartida por sección, capítulo y partida. <b>Tablero de pendientes</b>: cada trámite radicado, cuántos días hábiles tarda y el día en que la empresa queda lista. <b>Teléfono</b>: Juan te da una pista.')},
 {id:'pc',t:P2('Your computer','Tu computador'),b:P2(
  '<b>Mail</b>: the buyer\'s order and questions, and your reply. <b>DIAN, VUCE and ICA</b>: the portals where each procedure is filed; every procedure takes business days. <b>Shipment file</b>: the 10-digit subheading and the decision about the shipping date.',
  '<b>Correo</b>: el pedido y las preguntas del comprador, y tu respuesta. <b>DIAN, VUCE e ICA</b>: los portales donde se radica cada trámite; cada trámite tarda días hábiles. <b>Expediente del envío</b>: la subpartida de 10 dígitos y la decisión sobre la fecha de despacho.')},
 {id:'steps',t:P2('A case, step by step','Un caso, paso a paso'),b:P2(
  '1. Read the order in the Mail. 2. Classify the goods in the tariff book and type the subheading in the Shipment file. 3. Open the company file and compare every document with the strip at the top (company, NIT, representative, today, shipping date). 4. Mark each problem and file its procedure in the right portal. 5. Answer the buyer\'s questions and write the reply. 6. Decide: ship on the date asked, or propose a new date if the company will not be ready. 7. Stamp the file.',
  '1. Lee el pedido en el Correo. 2. Clasifica la mercancía en el libro del arancel y escribe la subpartida en el Expediente del envío. 3. Abre la carpeta de la empresa y compara cada documento con la franja de arriba (empresa, NIT, representante, hoy, fecha de despacho). 4. Marca cada problema y radica su trámite en el portal que corresponde. 5. Contesta las preguntas del comprador y escribe la respuesta. 6. Decide: despachar en la fecha pedida, o proponer una fecha nueva si la empresa no va a estar lista. 7. Sella el expediente.')},
 {id:'score',t:P2('How it is scored','Cómo se califica'),b:P2(
  `Classification ${MAX0.hs} · company file ${MAX0.file} · buyer's questions ${MAX0.q} · email ${MAX0.email} · shipping date ${MAX0.dec} = 100. Marking data that is fine, or filing a procedure that was not needed, takes points off. The email needs a greeting and a closing, the subheading, what is pending, a realistic date and the answers, with at least 35 words.`,
  `Clasificación ${MAX0.hs} · expediente ${MAX0.file} · preguntas del comprador ${MAX0.q} · correo ${MAX0.email} · fecha de despacho ${MAX0.dec} = 100. Marcar un dato que está bien, o radicar un trámite que no hacía falta, resta puntos. El correo necesita saludo y despedida, la subpartida, lo pendiente, una fecha realista y las respuestas, con al menos 35 palabras.`)},
 {id:'modes',t:P2('Modes','Modos'),b:P2(
  '<b>Play the chain</b>: the shipment goes from stage to stage. <b>Practice</b>: new cases each time. <b>First day</b>: a guided induction that explains every part while you do it. <b>Solution</b>: a case solved step by step, to show in class (with an automatic mode).',
  '<b>Jugar la cadena</b>: el envío pasa de etapa en etapa. <b>Practicar</b>: casos nuevos cada vez. <b>Primer día</b>: una inducción guiada que explica cada parte mientras la haces. <b>Solución</b>: un caso resuelto paso a paso, para mostrar en clase (con modo automático).')},
 {id:'lang',t:P2('Language and voices','Idioma y voces'),b:P2(
  '<b>Español</b>: everything in Spanish, also the emails. <b>Español + inglés</b>: instructions in Spanish; documents, portals and emails in English, with the Spanish under the key words. <b>English</b>: everything in English. Only English is read aloud: the speaker and EN buttons, and the narration of the tutorials when the game is in English.',
  '<b>Español</b>: todo en español, también los correos. <b>Español + inglés</b>: instrucciones en español; documentos, portales y correos en inglés, con el español debajo de las palabras clave. <b>English</b>: todo en inglés. Solo se escucha el inglés: los botones de parlante y EN, y la narración de los tutoriales cuando el juego está en inglés.')},
 {id:'help',t:P2('Help and shortcuts','Ayudas y atajos'),b:P2(
  '<b>With help</b> in the email: three correct options for each part. <b>?</b> at the top: the rules of the stage. In the solution, <b>← →</b> move between steps. <b>Esc</b> or <b>‹</b> leave the induction or the solution at any moment.',
  '<b>Con ayuda</b> en el correo: tres opciones correctas para cada parte. <b>?</b> arriba: las reglas de la etapa. En la solución, <b>← →</b> pasan de paso. <b>Esc</b> o <b>‹</b> salen de la inducción o de la solución en cualquier momento.')},
 {id:'after',t:P2('After each case','Después de cada caso'),b:P2(
  'You see what to fix and why, with the official source of each rule; what your mistakes would cause later in the chain; a model email; badges; and a code (TDC1-…) that the teacher pastes in the teacher panel. Your mistakes go to a notebook that you can review with new questions.',
  'Ves qué corregir y por qué, con la fuente oficial de cada regla; lo que tus errores causarían más adelante en la cadena; un correo modelo; insignias; y un código (TDC1-…) que el profesor pega en el panel del profesor. Tus errores van a un cuaderno que puedes repasar con preguntas nuevas.')}];

const plain=s=>String(s).replace(/<[^>]+>/g,'');
/* same look as the Analyst's guide of levels 1 and 2 (ui/views/guide.js): title, a line, the button to review
   with Juan, the tabs, the search box and paper sections with cards */
export function vGuide(){const S=store.ch,sg=CHAIN_STAGES[S.sel||0]||CHAIN_STAGES[0];if(!sg.ready)return soonGuide(S,sg);if(sg.n===0)return guide00(S,sg);if(sg.n>=2&&STAGE_KITS[sg.n])return kitGuide(S,sg,STAGE_KITS[sg.n]);
 const sec=(id,title,body)=>`<section class="gs" id="g-${id}"><h2>${title}</h2>${body}</section>`,card=(t,b)=>`<div class="gc"><h3>${t}</h3>${b}</div>`;
 const tabs=[['play',L('How to play','Cómo se juega')],['steps',L('Step by step','Paso a paso')],['score',L('Scoring','Calificación')],['concepts',L('Concepts','Conceptos')],['rules',L('Rules of the job','Reglas del cargo')]];
 const byId=id=>PLAY.find(p=>p.id===id);
 app.innerHTML=guideCss+`<div class="wrap gwrap"><button class="btn2" id="gBk" style="margin-bottom:10px">‹ ${L('Back','Volver')}</button>
  <h1>${esc(L('Guide: ','Guía del ')+T(sg.role).toLowerCase().replace(/^./,c=>store.G.lang==='es'?c:c.toUpperCase()))}</h1>
  <p class="muted">${L(`Stage ${sg.n} · ${T(sg.t)}. Everything you need for this job: how to play, the concepts and the rules with their sources. Nothing here is graded.`,`Etapa ${sg.n} · ${T(sg.t)}. Todo lo que necesitas en este cargo: cómo se juega, los conceptos y las reglas con sus fuentes. Nada de aquí se califica.`)}</p>
  <button class="btn2" id="gIv" style="margin:4px 0 14px">&#127891; ${L('Review the topics with Juan','Repasar los temas con Juan')}</button>
  <div class="gnav">${tabs.map(([k,n])=>`<a href="#g-${k}" data-jump="g-${k}">${n}</a>`).join('')}</div>
  <input class="gsearch" id="gsearch" type="search" placeholder="${L('Search: RUT, subheading, business days...','Buscar: RUT, subpartida, días hábiles...')}" aria-label="${L('Search the guide','Buscar en la guía')}">
  ${sec('play',L('How to play','Cómo se juega'),['goal','desk','pc','modes','lang','help'].map(id=>{const p=byId(id);return card(esc(T(p.t)),`<p>${T(p.b)}</p>`)}).join(''))}
  ${sec('steps',L('A case, step by step','Un caso, paso a paso'),`<ol class="steps">${T(byId('steps').b).split(/\s(?=\d\.\s)/).map(x=>`<li>${x.replace(/^\d\.\s/,'')}</li>`).join('')}</ol>`+card(esc(T(byId('after').t)),`<p>${T(byId('after').b)}</p>`))}
  ${sec('score',L('How it is scored','Cómo se califica'),`<div class="scroll"><table class="gt"><tr><th>${L('Part','Parte')}</th><th>${L('Points','Puntos')}</th><th>${L('What counts','Qué cuenta')}</th></tr>
   <tr><td>${L('Classification','Clasificación')}</td><td>${MAX0.hs}</td><td>${L('The 10-digit subheading; the first 6 right give part of the points.','La subpartida de 10 dígitos; si los primeros 6 están bien, recibes una parte.')}</td></tr>
   <tr><td>${L('Company file','Expediente')}</td><td>${MAX0.file}</td><td>${L('Finding each problem and filing its procedure. Marking data that is fine, or a procedure that was not needed, takes points off.','Encontrar cada problema y radicar su trámite. Marcar un dato que está bien, o un trámite que no hacía falta, resta.')}</td></tr>
   <tr><td>${L('Buyer\'s questions','Preguntas del comprador')}</td><td>${MAX0.q}</td><td>${L('The right answer to each question.','La respuesta correcta a cada pregunta.')}</td></tr>
   <tr><td>${L('Email','Correo')}</td><td>${MAX0.email}</td><td>${L('Greeting and closing, subheading, what is pending, a realistic date and the answers; at least 35 words.','Saludo y despedida, subpartida, lo pendiente, una fecha realista y las respuestas; al menos 35 palabras.')}</td></tr>
   <tr><td>${L('Shipping date','Fecha de despacho')}</td><td>${MAX0.dec}</td><td>${L('Ship on the date asked if the company is ready in time; otherwise propose the first date it will be ready.','Despachar en la fecha pedida si la empresa está lista a tiempo; si no, proponer la primera fecha en que lo estará.')}</td></tr></table></div>`)}
  ${sec('concepts',L('Concepts','Conceptos'),Object.values(CONCEPTS0).map(c=>card(`${esc(ix()?c[1]:c[0])}${ix()&&c[0]!==c[1]?` <span class="gnote">(${esc(c[0])})</span>`:''} ${sayEn(c[0]+'. '+c[2])}`,`<p>${esc(ix()?c[3]:c[2])}</p>`)).join(''))}
  ${sec('rules',L('Rules of the job','Reglas del cargo'),LESSONS0.map((l,i)=>card(esc(T(l.t)),`<p class="gnote">${esc(T(l.sub))}</p>${l.body[ix()?1:0].map(p=>`<p>${p}</p>`).join('')}${SRC0[l.src]?`<p class="gnote">${L('Source','Fuente')}: ${esc(T(SRC0[l.src]))}</p>`:''}<button class="btn2" data-les="${i}" style="margin-top:6px">${L('Do this lesson with its question','Hacer esta lección con su pregunta')} ›</button>`)).join(''))}
 </div>`;
 window.scrollTo(0,0);wireGuide(app);
 document.getElementById('gBk').onclick=()=>{A.select();S.screen='hub';render()};
 document.getElementById('gIv').onclick=()=>{A.select();S.stg=1;S.screen='brief';S.li=0;S.pick=null;S.after=null;S.fromGuide=true;render()};
 document.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>{A.select();S.stg=1;S.screen='brief';S.li=+b.dataset.les;S.pick=null;S.after=null;S.fromGuide=true;render()})}

/* a stage that is not built yet: its guide has the job's name and nothing invented */
function soonGuide(S,sg){
 app.innerHTML=guideCss+`<div class="wrap gwrap"><button class="btn2" id="gBk" style="margin-bottom:10px">‹ ${L('Back','Volver')}</button>
  <h1>${esc(L('Guide: ','Guía del ')+T(sg.role).toLowerCase().replace(/^./,c=>store.G.lang==='es'?c:c.toUpperCase()))}</h1>
  <p class="muted">${L('Stage','Etapa')} ${sg.n} · ${esc(T(sg.t))}</p>
  <section class="gs"><h2>${L('Coming soon','Próximamente')}</h2><div class="gc"><p>${L('This stage is still being built. When it is ready, its guide (how to play, the concepts and the rules with their sources) will be here.','Esta etapa todavía se está construyendo. Cuando esté lista, aquí estará su guía: cómo se juega, los conceptos y las reglas con sus fuentes.')}</p></div></section></div>`;
 window.scrollTo(0,0);document.getElementById('gBk').onclick=()=>{A.select();S.screen='hub';render()}}
