/* Cadena exportadora · Etapa 0 — la inducción («primer día»). Para quien llega sin profesor: Juan presenta cada
   parte del puesto sobre un caso real (rosas, el RUT sin el código 22). Los pasos de «mirar» se cierran con
   «Entendido»; en los pasos de «hacer» el estudiante hace la acción él mismo y el paso avanza solo.
   Cada paso puede abrir conceptos cortos («¿Qué es…?») solo si el estudiante los toca, para no abrumar. */
import {store} from '../core/store.js';
import {modal} from '../ui/modals.js';
import {dismissVoice} from '../voice/voices.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {render} from '../ui/router.js';
import {sp} from '../scene/sprites.js';
import {sayBtn} from '../voice/speech.js';
import {CONCEPTS0} from './stage0/lessons.js';
import {Q0,COMPANY0} from './stage0/data.js';
import {productOf,fmtDate,fmtDateEs} from './stage0/cases.js';
const fd=ymd=>store.G.lang==='es'?fmtDateEs(ymd):fmtDate(ymd);
import {digits,KIT_PARTS} from './stage0/grade.js';
import {T} from './view.js';
import {nsp,nspOne,EL,spotOn,clearSpot,wc,sealReady,narrate,narrBtn,sayEn,wireNarrBtn,tourCase,demoCase,demoSteps,demoLine} from './desk0.js';
import {seal} from './view.js';
const P2=(en,es)=>[en,es];

/* where the spotlight goes may depend on what is open: first the tab or object to open, then the thing itself */
const appOr=(S,app,sel)=>S.ui.app!==app?`.dkApp[data-app="${app}"]`:sel;
const objOr=(S,obj,sel)=>S.ui.doc!==obj?`.dkObj[data-obj="${obj}"]`:sel;

export const TOUR=[
 {pane:'desk',tg:()=>'.dkScene',ck:['export'],ti:P2('Welcome to your first day','Bienvenido a tu primer día'),
  what:P2(`You are the new foreign trade assistant at ${COMPANY0.name}, an export company in Facatativá. Before an order leaves, you check that the company can export legally, and you answer the buyer.`,`Eres el nuevo asistente de comercio exterior de ${COMPANY0.name}, una empresa exportadora de Facatativá. Antes de que un pedido salga, revisas que la empresa pueda exportar legalmente y le respondes al comprador.`)},
 {pane:'desk',tg:()=>'.dkPlaque',ck:['ship'],ti:P2('The bar at the top','La barra de arriba'),
  what:P2('Your role, the office clock and the shipping date. That date rules the day: everything is checked against it.','Tu cargo, el reloj de la oficina y la fecha de despacho. Esa fecha manda: todo se revisa contra ella.')},
 {pane:'desk',tg:()=>'.dkObjs',ti:P2('Your desk','Tu escritorio'),
  what:P2('The company file (the registrations), the tariff book (to classify), the plan board (procedures and dates) and the phone (call Juan when you are stuck).','La carpeta de la empresa (los registros), el libro del Arancel (para clasificar), el tablero de pendientes (trámites y fechas) y el teléfono (llama a Juan si te atascas).')},
 {pane:'pc',tg:()=>'.dkBar',ck:['dian','vuce','ica'],ti:P2('Your computer','Tu computador'),
  what:P2('The mail, the three portals where procedures are filed (DIAN, VUCE, ICA) and the shipment file, where the code and the date of this shipment go.','El correo, los tres portales donde se radican los trámites (DIAN, VUCE, ICA) y el expediente del envío, donde van el código y la fecha de este envío.')},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.mail==='buyer'?'.dkRead':'.dkMail[data-mail="buyer"]'),ti:P2('Read the order','Leer el pedido'),
  what:S=>EL()==='es'?P2('Every day starts in the mail, with the buyer\'s message.','Cada día empieza en el correo, con el mensaje del comprador.'):P2('Every day starts in the mail. The buyer writes in English.','Cada día empieza en el correo. El comprador escribe en inglés.'),todo:P2('Open the Mail and the message from the buyer.','Abre el Correo y el mensaje del comprador.'),done:S=>S.ui.mail==='buyer'},
 {pane:'pc',tg:()=>'.dkRead',ti:P2('What you take from the order','Qué sacas del pedido'),
  what:S=>{const P=productOf(S.c);return P2(`Three facts: the product (${P.name[0].toLowerCase()}), how much (${S.c.order.boxes} boxes) and the shipping date (${fd(S.c.order.ship)}). The questions at the end are answered later.`,`Tres datos: el producto (${P.name[1].toLowerCase()}), cuánto (${S.c.order.boxes} cajas) y la fecha de despacho (${fd(S.c.order.ship)}). Las preguntas del final se contestan después.`)}},
 {pane:'desk',ck:['tariff','hs'],tg:S=>{const b=S.ui.book;return S.ui.doc!=='book'?'.dkObj[data-obj="book"]':!b[0]?'[data-bk="0:II"]':!b[1]?'[data-bk="1:06"]':!b[2]?'[data-bk="2:06.03"]':'.dkLine[data-code]'},ti:P2('Find the product in the tariff','Buscar el producto en el Arancel'),
  what:P2('Fresh flowers are vegetable products (section II), floriculture (chapter 06), cut flowers (heading 06.03).','Las flores frescas son productos vegetales (sección II), floricultura (capítulo 06), flores cortadas (partida 06.03).'),
  todo:P2('Open the tariff book and go: Section II → Chapter 06 → 06.03.','Abre el libro del Arancel y ve: Sección II → Capítulo 06 → 06.03.'),done:S=>S.ui.doc==='book'&&S.ui.book[2]==='06.03'},
 {pane:'pc',ck:['hs'],tg:S=>appOr(S,'ship','#hsI'),ti:P2('Write the subheading','Escribir la subpartida'),
  what:S=>{const P=productOf(S.c);return P2(`In the list, «${P.name[0]}» is ${P.code}. The 10 digits go in the shipment file.`,`En la lista, «${P.name[1]}» es ${P.code}. Los 10 dígitos van en el expediente del envío.`)},
  todo:P2('Open the Shipment file and type the 10 digits.','Abre el Expediente del envío y escribe los 10 dígitos.'),done:S=>digits(S.ans.hs)===digits(productOf(S.c).code),
  warn:S=>digits(S.ans.hs).length===10&&digits(S.ans.hs)!==digits(productOf(S.c).code)?P2('Those digits are another line. Check the tariff book again.','Esos dígitos son otra línea. Mira otra vez el libro del Arancel.'):null},
 {pane:'desk',tg:S=>objOr(S,'folder','.dkObj[data-obj="folder"]'),ti:P2('Open the company file','Abrir la carpeta de la empresa'),
  what:P2('Here are the six registrations the company needs to export.','Aquí están los seis registros que la empresa necesita para exportar.'),todo:P2('Open the company file on your desk.','Abre la carpeta de la empresa en tu escritorio.'),done:S=>S.ui.doc==='folder'},
 {pane:'desk',tg:()=>'.dkTruth',ck:['nit','rep','valid'],ti:P2('The true data','Los datos reales'),
  what:P2('This strip is the truth: company, NIT, farm, legal representative, today and the shipping date. You compare every document with it.','Esta franja es la verdad: empresa, NIT, finca, representante legal, hoy y la fecha de despacho. Cada documento se compara con ella.')},
 {pane:'desk',tg:()=>'.dkCard[data-card="rut"]',ck:['rut','b54'],ti:P2('The RUT','El RUT'),
  what:P2('To export, the RUT needs responsibility 10 in box 53 and code 22 (Exporter) in box 54.','Para exportar, el RUT necesita la responsabilidad 10 en la casilla 53 y el código 22 (Exportador) en la casilla 54.')},
 {pane:'desk',tg:()=>'.zv[data-f="rut.b54"]',ck:['b54'],ti:P2('Mark the problem','Marcar el problema'),
  what:P2('Box 54 is empty: code 22 is missing. You mark it on the value itself, like a reviewer with a red pen.','La casilla 54 está vacía: falta el código 22. Se marca sobre el dato mismo, como un revisor con esfero rojo.'),
  todo:P2('Tap the value of box 54 and choose «Missing».','Toca el dato de la casilla 54 y elige «Falta».'),done:S=>S.ans.flags['rut.b54']==='missing',
  warn:S=>S.ans.flags['rut.b54']&&S.ans.flags['rut.b54']!=='missing'?P2('Almost: the code is not expired or wrong, it is not there. Choose «Missing».','Casi: el código no está vencido ni equivocado, no está. Elige «Falta».'):null},
 {pane:'desk',tg:()=>'.dkCards',ck:['sig','valid'],ti:P2('The other documents','Los demás documentos'),enter:S=>{S.ui.seen.allCards=true},
  what:P2('Each one is checked the same way: is it in force on the shipping date? Does it match the company? Today the rest are fine. Marking a correct value is a false alarm and costs points.','Cada uno se revisa igual: ¿está vigente en la fecha de despacho? ¿coincide con la empresa? Hoy los demás están bien. Marcar un dato correcto es una falsa alarma y resta.')},
 {pane:'pc',ck:['file','dian'],tg:S=>appOr(S,'dian','.dkProc[data-proc="rut22"]'),ti:P2('Fix it: file the procedure','Corregir: radicar el trámite'),
  what:P2('Finding the problem is half the job; the other half is fixing it. The RUT is updated online in the DIAN, the same day.','Encontrar el problema es la mitad del trabajo; la otra mitad es corregirlo. El RUT se actualiza en línea en la DIAN, el mismo día.'),
  todo:P2('Open the DIAN portal and file «Add customs quality: code 22».','Abre el portal de la DIAN y radica «Agregar calidad aduanera: código 22».'),done:S=>S.ans.filed.includes('rut22'),
  warn:S=>S.ans.filed.some(x=>x!=='rut22')?P2('That procedure does not add code 22. Withdraw it and file the right one.','Ese trámite no agrega el código 22. Desiste de él y radica el correcto.'):null},
 {pane:'desk',ck:['bdays'],tg:S=>objOr(S,'plan','.dkVerdict'),ti:P2('Check the plan','Mirar el plan'),
  what:P2('Every procedure takes business days. The plan board adds them up and tells you when the company will be ready.','Cada trámite tarda días hábiles. El tablero de pendientes los suma y te dice cuándo queda lista la empresa.'),
  todo:P2('Open the plan board.','Abre el tablero de pendientes.'),done:S=>S.ui.doc==='plan'},
 {pane:'desk',tg:()=>'.dkVerdict',ck:['resched'],ti:P2('In time or late?','¿A tiempo o tarde?'),
  what:S=>P2(`The RUT is ready today and the shipment leaves on ${fd(S.c.order.ship)}: in time. If it were ready after that date, you would have to reschedule.`,`El RUT queda listo hoy y el envío sale el ${fd(S.c.order.ship)}: a tiempo. Si quedara lista después de esa fecha, habría que reprogramar.`)},
 {pane:'pc',ck:['inspect','origin'],tg:S=>appOr(S,'mail',S.ui.mail==='buyer'&&!S.ui.reply?'.dkQ':S.ui.reply?'#mBack':'.dkMail[data-mail="buyer"]'),ti:P2("The buyer's questions","Las preguntas del comprador"),
  what:P2('Each answer comes from a rule. Open «What is…?» below if you are not sure.','Cada respuesta sale de una regla. Abre «¿Qué es…?» abajo si tienes dudas.'),
  todo:P2('Open the buyer\'s message and choose the right answer to each question.','Abre el mensaje del comprador y escoge la respuesta correcta de cada pregunta.'),done:S=>S.c.qs.every(q=>S.ans.q[q]===Q0[q].a),
  warn:S=>S.c.qs.every(q=>S.ans.q[q]!=null)&&!S.c.qs.every(q=>S.ans.q[q]===Q0[q].a)?P2('One answer is not right yet. Read the options again.','Una respuesta todavía no es la correcta. Lee otra vez las opciones.'):null},
 {pane:'pc',tg:S=>appOr(S,'mail',S.ui.reply?(nextKit(S)?`.kRow[data-row="${nextKit(S)}"]`:'.kPrev'):S.ui.mail==='buyer'?'#mReply':'.dkMail[data-mail="buyer"]'),ti:P2('Reply to the buyer','Responder al comprador'),
  what:P2('A business email has seven parts: greeting, opening, subheading, what is pending, the date, the answers and the closing. Today you build it with options; later you can write it on your own.','Un correo de negocios tiene siete partes: saludo, apertura, subpartida, lo que falta, la fecha, las respuestas y la despedida. Hoy lo armas con opciones; después podrás escribirlo solo.'),
  todo:P2('Press Reply and choose one option in each of the 7 parts.','Pulsa Responder y escoge una opción en cada una de las 7 partes.'),done:S=>!nextKit(S)&&S.ui.reply,
  /* once some parts are chosen, say exactly which are still missing (the light also moves to the next one) */
  warn:S=>{if(!S.ui.reply||!S.ui.kit||!Object.keys(S.ui.kit).length)return null;const k=S.ui.kit,m=KIT_PARTS.map((p,i)=>[p,i]).filter(([p])=>k[p[0]]==null);if(!m.length)return null;
   const ls=l=>m.map(([p,i])=>`${i+1} · ${p[1][l]}`).join(', ');return m.length===1?P2(`Still missing: ${ls(0)}.`,`Todavía falta: ${ls(1)}.`):P2(`Still missing: ${ls(0)}.`,`Todavía faltan: ${ls(1)}.`)}},
 {pane:'pc',ck:['resched'],tg:S=>appOr(S,'ship','.dkDec'),ti:P2('Decide the date','Decidir la fecha'),
  what:P2('The company is ready before the shipment, so the date is kept.','La empresa queda lista antes del envío, así que la fecha se mantiene.'),
  todo:P2('In the Shipment file, choose «Keep» the date.','En el Expediente del envío, escoge «Mantener» la fecha.'),done:S=>S.ans.dec==='ontime',
  warn:S=>S.ans.dec==='reschedule'?P2('No need to move it: the RUT is ready today.','No hace falta moverla: el RUT queda listo hoy.'):null},
 {pane:'desk',tg:()=>'#tSeal',seal:true,ti:P2('Close the file','Cerrar el expediente'),
  what:P2('With every step checked, stamp the file. You will see your score, what was right and why, with its source.','Con todos los pasos listos, sella el expediente. Verás tu puntaje, qué estuvo bien y por qué, con su fuente.'),
  todo:P2('Press the red stamp below.','Pulsa el sello rojo de abajo.'),done:S=>S.screen!=='desk'}
];

const nextKit=S=>{const k=S.ui.kit||{};const n=KIT_PARTS.find(([id])=>k[id]==null);return n?n[0]:null};
/* what the narrator says on each step */
export function tourLine(S,st){const w=val(S,st.what);return [`${st.ti[0]}. ${w[0]}${st.done?' Your turn: '+st.todo[0]:''}`,`${st.ti[1]}. ${w[1]}${st.done?' Tu turno: '+st.todo[1]:''}`]}
const val=(S,x)=>typeof x==='function'?x(S):x;
/* the same engine runs the induction of any stage: cfg can bring its own steps, concepts, seal and labels */
const LIST=S=>S.tour&&S.tour.steps||TOUR;
export function startTour(S,cfg){S.tour={i:0,ck:null,base:TOUR,...(cfg||{})};enter(S)}
function enter(S){const st=LIST(S)[S.tour.i];stop(S);S.tour.ck=null;S.tour.ok=false;S.tour.hold=false;if(st.pane)S.ui.pane=st.pane;if(st.enter)st.enter(S);/* already done when the step opens: more time, to read it */S.tour.pre=!!(st.done&&st.done(S))}
function go(S,d){const n=S.tour.i+d;if(n<0||n>=LIST(S).length)return;/* the tests read this: steps that ended without ever showing where to look */
 if(d>0&&store.TOUR_WAIT){const no=S.tour.lit!==S.tour.i,cv=S.tour.covI===S.tour.i&&S.tour.cov>.5;if(no||cv)(window.__guideBad=window.__guideBad||[]).push((S.stg??1)+':'+(S.tour.i+1)+(no?' sin luz':' tapado'))}dismissVoice();S.tour.i=n;enter(S);A.paper();render()}
export function endTour(S){if(S.tour)stop(S);S.tour=null;clearSpot();dismissVoice()}
/* leave the induction at any moment: back to the chain menu (it can be done again from «First day») */
export function quitTour(S){A.select();if(document.querySelector('#layer .modal'))return;
 modal(`<h2>${L('Leave the induction?','¿Salir de la inducción?')}</h2><p>${L('Nothing is lost: you can do it again any time from «First day».','No se pierde nada: puedes volver a hacerla cuando quieras desde «Primer día».')}</p>`,
  L('Back to the menu','Volver al menú'),()=>{endTour(S);S.demo=null;S.screen='hub';render()},L('Keep going','Seguir en la inducción'))}

/* How long the student has: first it waits until they stop typing (a number half written may already look right),
   then it says «Done» and leaves time to look at the result, with a bar on the button and a way to stay. */
const WAIT=()=>store.TOUR_WAIT||{settle:1500,look:4200};
const typing=()=>{const a=document.activeElement;return !!(a&&a.matches&&a.matches('input:not([type=radio]):not([type=checkbox]),textarea'))};
const stop=S=>{clearTimeout(S.tour.sm);clearTimeout(S.tour.tm)};
export function tourCheck(S){if(!S.tour)return;const st=LIST(S)[S.tour.i];if(!st.done)return updWarn(S);const d=st.done(S);
 if(!d){stop(S);if(S.tour.ok){S.tour.ok=false;return tourShow(S)}
  /* the thing to do next moved (another part of the email, say): the light follows it and brings it into view */
  if(st.tg(S)!==S.tour.tg)return tourShow(S);return updWarn(S)}
 if(S.tour.ok){count(S,st);return}
 stop(S);S.tour.sm=setTimeout(()=>{if(S.tour&&LIST(S)[S.tour.i]===st&&!S.tour.ok&&st.done(S))confirm(S,st)},typing()?WAIT().settle:Math.min(350,WAIT().settle))}
function confirm(S,st){S.tour.ok=true;try{A.good()}catch(e){}const t=document.querySelector('.tTodo');if(t){t.classList.add('ok');t.innerHTML='✓ '+L('Done','Hecho')}
 const nb=document.querySelector('.tNext');if(nb){nb.disabled=false;nb.innerHTML=NEXT()}updWarn(S);count(S,st)}
const NEXT=()=>`<i class="tFill" aria-hidden="true"></i><span>${L('Well done! Next ›','¡Bien hecho! Siguiente ›')}</span>`;
/* the bar fills while there is time left; any change in the step starts it again, and «Stay here» stops it */
function count(S,st){clearTimeout(S.tour.tm);const nb=document.querySelector('.tNext'),stay=document.getElementById('tStay'),f=nb&&nb.querySelector('.tFill');
 if(st.noAuto||S.tour.hold||S.tour.i>=LIST(S).length-1){if(stay)stay.hidden=true;if(f)f.style.animation='none';return}
 const w=val(S,st.what),read=S.tour.pre&&!store.TOUR_WAIT?Math.min(14000,Math.max(6500,(T(w).length+T(st.todo).length)*55)):0,ms=Math.max(WAIT().look,read);
 if(stay)stay.hidden=false;if(f){f.style.animation='none';void f.offsetWidth;f.style.animation=`tFill ${ms}ms linear both`}
 S.tour.tm=setTimeout(()=>{if(S.tour&&S.tour.ok&&!S.tour.hold&&LIST(S)[S.tour.i]===st)go(S,1)},ms)}
function updWarn(S){const st=LIST(S)[S.tour.i],w=st.warn&&st.warn(S),el=document.querySelector('.tWarn');if(!el)return;el.hidden=!w;el.textContent=w?T(w):''}

function panel(S){const st=LIST(S)[S.tour.i],i=S.tour.i,n=LIST(S).length,CK=S.tour.concepts||CONCEPTS0,what=val(S,st.what),doStep=!!st.done,ok=doStep&&!!S.tour.ok;
 const ck=S.tour.ck&&CK[S.tour.ck];
 return `<style>${TCSS}</style><div class="dkNarr tour" role="region" aria-label="${L('Induction','Inducción')}">
 <div class="nTop"><span class="tDay">${L('Induction · day 1','Inducción · día 1')}</span><span class="tBar" aria-hidden="true"><i style="width:${Math.round((i+1)/n*100)}%"></i></span><span class="nCount">${i+1}/${n}</span><button class="nMin" id="nMin" aria-label="${L('Show more or less','Mostrar más o menos')}">▾</button></div>
 <div class="nBody"><span class="nAv" aria-hidden="true">${sp('boss',4)}</span><div class="nTx"><h3>${nspOne(T(st.ti),T(st.ti)+'.')}</h3><p>${nsp(T(what))} ${sayBtn(T(what)+(doStep?' '+T(st.todo):''))}${sayEn(what[0]+(doStep?' Your turn: '+st.todo[0]:''))}</p>
  ${doStep?`<div class="tTodo ${ok?'ok':''}">${ok?'✓ '+L('Done','Hecho'):'▶ '+(store.G.lang==='es'?'<b>Tu turno:</b> '+esc(T(st.todo)):nspOne('Your turn: '+T(st.todo),'Your turn: '+T(st.todo)))}</div><div class="tWarn" role="alert" hidden></div>`:''}
  ${st.ck?`<div class="tCk"><span>${L('What is…?','¿Qué es…?')}</span>${st.ck.map(k=>`<button class="tCkB ${S.tour.ck===k?'on':''}" data-ck="${k}" aria-expanded="${S.tour.ck===k}">${esc(T([CK[k][0],CK[k][1]]))}</button>`).join('')}</div>
  ${ck?`<div class="tDef"><b>${esc(T([ck[0],ck[1]]))}:</b> ${esc(T([ck[2],ck[3]]))} ${sayBtn(T([ck[2],ck[3]]))}${sayEn(ck[0]+'. '+ck[2])}</div>`:''}`:''}</div></div>
 <div class="nBtns"><button class="btn2" id="tPrev" ${i?'':'disabled'} aria-label="${L('Back','Atrás')}">‹<span class="lg"> ${L('Back','Atrás')}</span></button>${narrBtn()}<button class="btn2" id="tQuit">${L('Leave','Salir')}<span class="lg"> ${L('the induction','de la inducción')}</span></button><span style="flex:1"></span>${doStep&&i<n-1?`<button class="btn2" id="tStay" ${ok&&!S.tour.hold?'':'hidden'}>❚❚ ${L('Stay here','Quedarme aquí')}</button>`:''}
  ${st.seal?`<button class="dkSeal" id="tSeal" ${S.ui&&(S.tour.sealReady||sealReady)(S)?'':'disabled'}>${S.tour.sealLabel?T(S.tour.sealLabel):L('STAMP · CLOSE FILE','SELLAR · CERRAR EXPEDIENTE')}</button>`:''}${i<n-1?`<button class="btn tNext" id="tNext" ${doStep&&!ok?'disabled':''}>${doStep?(ok?NEXT():L('Do it to continue','Hazlo para seguir')):L('Got it ›','Entendido ›')}</button>`:''}</div></div>`}
function wirePanel(S){const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};wireNarrBtn();
 if(S.tour.spoken!==S.tour.i){S.tour.spoken=S.tour.i;narrate(tourLine(S,LIST(S)[S.tour.i]))}
 on('tPrev',()=>go(S,-1));on('tStay',()=>{S.tour.hold=true;clearTimeout(S.tour.tm);A.tick();const b=document.getElementById('tStay'),f=document.querySelector('.tNext .tFill');if(b)b.hidden=true;if(f)f.style.animation='none'});on('tNext',()=>{clearTimeout(S.tour.tm);go(S,1)});
 on('tQuit',()=>quitTour(S));on('tSeal',()=>(S.tour.seal||seal)());
 document.querySelectorAll('.tCkB').forEach(b=>b.onclick=()=>{const k=b.dataset.ck;S.tour.ck=S.tour.ck===k?null:k;A.tick();tourShow(S)})}
export function tourShow(S){if(!S.tour)return;const st=LIST(S)[S.tour.i];S.tour.tg=st.tg(S);S.tour.doing=!!st.done&&!S.tour.ok;spotOn(S,S.tour.tg,panel(S),wirePanel);updWarn(S);
 if(st.done&&st.done(S))tourCheck(S)}

/* induction styles (added to the narration styles) */
export const TCSS=`.dkNarr.tour .tDay{font:500 14px 'Pixelify Sans';color:var(--gold)}
.tBar{flex:1;height:8px;border-radius:99px;background:var(--wall2);border:1px solid var(--line);overflow:hidden}.tBar i{display:block;height:100%;background:var(--gold)}
.tTodo{margin:4px 0 6px;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--gold) 18%,var(--wall2));border:2px solid var(--gold);font-size:15px}
.tTodo.ok{background:color-mix(in srgb,var(--ok) 22%,var(--wall2));border-color:var(--ok);font-weight:700}
.tWarn{margin:0 0 6px;padding:6px 10px;border-radius:8px;background:#f6e0db;color:#7d2019;font-size:14px;font-weight:600}
.tCk{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:4px}.tCk span{font:600 12.5px Inter;color:var(--soft)}
.tCkB{min-height:30px!important;padding:3px 10px!important;font:600 13px Inter!important;border-radius:99px!important;background:var(--wall2)!important;color:var(--ink)!important;border:1px dashed var(--soft)!important;box-shadow:none!important}
.tCkB.on{background:var(--paper)!important;color:#2a241c!important;border-style:solid!important}
.tDef{margin-top:6px;padding:8px 10px;border-radius:8px;background:var(--paper);color:#2a241c;border:2px solid #0d0c11;font-size:14px;line-height:1.4}
.tNext:disabled{opacity:.6}.tNext{position:relative;overflow:hidden}.tNext span{position:relative}.tFill{position:absolute;left:0;bottom:0;height:5px;width:100%;background:#fff;opacity:.85;transform-origin:left;transform:scaleX(0)}@keyframes tFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}#tStay[hidden]{display:none}
@media(max-width:700px){.dkNarr{padding:8px 10px 10px!important;bottom:6px!important}.dkNarr .lg{display:none}.dkNarr .nTx h3{font-size:17px;margin-bottom:3px}.dkNarr .nTx p{font-size:13.5px;line-height:1.35}.tTodo{font-size:13.5px;padding:6px 8px}.tWarn{font-size:13px}.dkNarr .nBtns{margin-top:6px}.dkNarr .nBtns button{min-height:38px;padding:4px 10px}.dkNarr .sayB,.dkNarr .say{transform:scale(.85)}}
@media(max-height:500px){.dkNarr.tour{padding:5px 10px 6px!important}.dkNarr.tour:not(.top){bottom:4px!important}.dkNarr.tour .nAv,.dkNarr.tour .tCk,.dkNarr.tour .tDay,.dkNarr.tour .lg,.dkNarr.tour .nKeys,.dkNarr.tour .nHint{display:none}.dkNarr.tour .nTop{margin:0}.dkNarr.tour .nTx h3{font-size:14px;margin:0}.dkNarr.tour .nTx p{font-size:12.5px;line-height:1.3;max-height:2.6em;overflow:auto;margin:0}.dkNarr.tour .tTodo{font-size:13px;padding:3px 8px;margin:2px 0}.dkNarr.tour .nBtns{margin-top:3px}.dkNarr.tour .nBtns button{min-height:32px;padding:2px 10px}}
.dkNarr .dkSeal{font:400 20px/1 'Jersey 20','Pixelify Sans';padding:10px 16px;border-radius:10px;color:#fff;background:#8a2b23;box-shadow:0 4px 0 #561a15;border:0}.dkNarr .dkSeal:disabled{opacity:.45}`;

/* every fixed sentence the tutorials say, for the recordings (voice/catalog.js) */
export function narrationTexts(){const es=[],en=[],keep=store.G.lang;
 /* dates are written in the language being recorded, so build each list in its own language */
 for(const lg of ['en','es']){store.G.lang=lg;const out=lg==='es'?es:en,i=lg==='es'?1:0,c=tourCase(),S={c,ui:{}};
  for(const st of TOUR){out.push(tourLine(S,st)[i]);const w=val(S,st.what);out.push(w[i]+(st.done?' '+(lg==='es'?'':'Your turn: ')+st.todo[i]:''))}
  for(const k of Object.keys(CONCEPTS0)){const x=CONCEPTS0[k];out.push(lg==='es'?x[3]:x[0]+'. '+x[2])}
  for(const st of demoSteps(demoCase())){out.push(demoLine(st)[i]);out.push(st.t[i]);if(lg==='en')out.push(st.keys.map(k=>k[0]).join('. '))}
  out.push(lg==='es'?'Etapa 1. Antes de exportar.':'Stage 1. Before exporting.')}
 store.G.lang=keep;return {es,en}}
