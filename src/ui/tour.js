/* Explicación de los menús del juego.
   - Recorrido: resalta cada pestaña de la barra superior y explica para qué sirve (se abre solo después
     del primer día, y cuando quieras desde el botón de ayuda o el menú Tutorial).
   - Ayuda de cada pantalla: el botón «?» de la barra explica la pantalla en la que estás.
   Con el teclado: ← → para moverse, Enter para seguir, Esc para salir. */
import {store} from '../core/store.js';
import {L} from '../i18n/i18n.js';
import {save} from '../core/state.js';
import {svgIcon} from './icons.js';

export const MENUS=()=>({
 home:{ic:'desk',t:L('Desk','Escritorio'),d:L('Your base. Clock in to start the shift, see how your family is doing, follow the savings for the English exam and read Juan\'s tips on the board.','Tu base. Desde aquí marcas entrada para empezar el turno, ves cómo está tu familia, sigues el ahorro para el examen de inglés y lees los consejos de Juan en el tablero.'),
  li:[L('Clock in: starts the day at the booth.','Marcar entrada: empieza el día en la caseta.'),L('Review topics: the six lessons with Juan, whenever you want.','Repasar temas: las seis lecciones con Juan, cuando quieras.'),L('Your family: if the money is short, someone may get sick.','Tu familia: si falta dinero, alguien puede enfermarse.')]},
 guide:{ic:'guide',t:L('Guide','Guía'),d:L('The rules of the job, with their official sources: the documents, Incoterms 2020, chargeable weight, HS codes, the DEX and insurance. Use it whenever you are unsure.','Las reglas del trabajo, con sus fuentes oficiales: los documentos, los Incoterms 2020, el peso cobrable, los códigos HS, la DEX y el seguro. Úsala siempre que tengas dudas.'),
  li:[L('At the booth it opens on the side with the G key, without leaving the package.','En la caseta se abre a un lado con la tecla G, sin dejar el paquete.'),L('Each rule shows where it comes from (IATA, DIAN, ICC).','Cada regla dice de dónde sale (IATA, DIAN, ICC).')]},
 shop:{ic:'shop',t:L('Shop','Tienda'),d:L('Spend part of your pay on tools that help at the booth and on decorations for your desk. Remember that the family needs money every night.','Gasta parte de tu sueldo en herramientas que ayudan en la caseta y en decoraciones para tu escritorio. Recuerda que la familia necesita dinero cada noche.'),
  li:[L('Tools: the radio (more music) and the error scanner (how many problems a package has).','Herramientas: el radio (más música) y el escáner de errores (cuántos problemas trae un paquete).'),L('Decorations are only for looks: buy them when the bills are covered.','Las decoraciones son solo para verse bien: cómpralas cuando las cuentas estén cubiertas.')]},
 rewards:{ic:'trophy',t:L('Rewards','Premios'),d:L('Your achievements: badges you earn by working well, and your rank, from intern to analyst.','Tus logros: insignias que ganas por trabajar bien y tu cargo, de practicante a analista.'),
  li:[L('Each badge says how to earn it.','Cada insignia dice cómo se gana.'),L('XP comes from shifts and lessons; with enough XP you are promoted.','La experiencia (XP) sale de los turnos y las lecciones; con suficiente XP te ascienden.')]},
 glossary:{ic:'words',t:L('Words','Palabras'),d:L('Your business English glossary. Words unlock as you train and find errors. Each one has its meaning, an example and its pronunciation.','Tu glosario de inglés de negocios. Las palabras se desbloquean al entrenar y al encontrar errores. Cada una trae su significado, un ejemplo y su pronunciación.'),
  li:[L('Press 🔊 to hear how it is said, with a native English voice.','Oprime 🔊 para oír cómo se dice, con voz nativa en inglés.')]},
 save:{ic:'save',t:L('Save','Guardar'),d:L('Your game saves by itself in this browser. Here you get your save code: a text to continue on another device or to hand in to your teacher.','Tu partida se guarda sola en este navegador. Aquí obtienes tu código de partida: un texto para seguir en otro dispositivo o para entregarle a tu profesor.'),
  li:[L('Copy the code and paste it on the other device, in Save › Load.','Copia el código y pégalo en el otro dispositivo, en Guardar › Cargar.'),L('The teacher can add it in the Teacher\'s panel to see your results.','El profesor puede agregarlo en el Panel del profesor para ver tus resultados.')]}
});
const ORDER=['home','guide','shop','rewards','glossary','save'];
let T=null;
export function tourOpen(){return !!document.getElementById('tourLayer')}
export function closeTour(done=true){const l=document.getElementById('tourLayer');if(l)l.remove();document.removeEventListener('keydown',onKey,true);removeEventListener('resize',place);if(done&&store.S){store.S.toured=true;save()}T=null}
function onKey(e){if(!T)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeTour()}else if(e.key==='ArrowRight'||e.key==='Enter'){e.preventDefault();e.stopPropagation();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();step(-1)}}
function step(d){if(!T)return;const n=T.i+d;if(n<0)return;if(n>=T.steps.length){closeTour();return}T.i=n;draw()}
function place(){if(!T)return;const s=T.steps[T.i],el=s.sel&&document.querySelector(s.sel),ring=document.getElementById('tourRing'),card=document.getElementById('tourCard');if(!ring||!card)return;
 if(el){const r=el.getBoundingClientRect();ring.style.cssText=`left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px;opacity:1`;
  const cw=Math.min(380,innerWidth-24),x=Math.max(12,Math.min(innerWidth-cw-12,r.left+r.width/2-cw/2));card.style.cssText=`left:${x}px;top:${r.bottom+14}px;width:${cw}px`}
 else{ring.style.cssText='left:50%;top:40%;width:0;height:0;opacity:0';const cw=Math.min(420,innerWidth-24);card.style.cssText=`left:${(innerWidth-cw)/2}px;top:18vh;width:${cw}px`}}
function draw(){const s=T.steps[T.i],card=document.getElementById('tourCard');
 card.innerHTML=`<div class="tHd">${s.ic?svgIcon(s.ic):''}<b>${s.t}</b><span>${T.i+1}/${T.steps.length}</span></div><p>${s.d}</p>${s.li&&s.li.length?`<ul>${s.li.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
 <div class="tBt"><button class="btn2" id="tSkip">${L('Skip','Saltar')}</button><span></span>${T.i?`<button class="btn2" id="tPrev">&larr;</button>`:''}<button class="btn" id="tNext">${T.i===T.steps.length-1?L('Done','Listo'):L('Next','Siguiente')} &rarr;</button></div>`;
 card.querySelector('#tSkip').onclick=()=>closeTour();card.querySelector('#tNext').onclick=()=>step(1);const pv=card.querySelector('#tPrev');if(pv)pv.onclick=()=>step(-1);
 place();card.querySelector('#tNext').focus({preventScroll:true})}
/* the full tour over the top bar */
export function startTour(){if(!document.querySelector('#nav button'))return false;closeTour(false);const M=MENUS();
 T={i:0,steps:[{t:L('Your menus','Tus menús'),d:L('A quick tour of the top bar: what each menu is for. It takes a minute.','Un recorrido rápido por la barra de arriba: para qué sirve cada menú. Toma un minuto.'),ic:'help'},
  ...ORDER.filter(k=>document.querySelector(`#nav [data-go="${k}"]`)).map((k,i)=>({...M[k],sel:`#nav [data-go="${k}"]`,li:[...M[k].li,L(`Shortcut: key ${i+1}.`,`Atajo: tecla ${i+1}.`)]})),
  {t:L('Help is always here','La ayuda siempre está aquí'),ic:'help',sel:'#helpBtn',d:L('This button explains the screen you are on, and can repeat this tour. Press ? to see the keyboard shortcuts.','Este botón explica la pantalla en la que estás y puede repetir este recorrido. Oprime ? para ver los atajos de teclado.'),li:[]}]};
 const l=document.createElement('div');l.id='tourLayer';l.setAttribute('role','dialog');l.setAttribute('aria-modal','true');l.setAttribute('aria-label',L('Tour of the menus','Recorrido de los menús'));
 l.innerHTML=`<div id="tourRing"></div><div id="tourCard" class="mcard"></div>`;document.body.appendChild(l);
 l.addEventListener('mousedown',e=>{if(e.target===l)e.preventDefault()});document.addEventListener('keydown',onKey,true);addEventListener('resize',place);draw();return true}
/* help for the screen you are on */
export function helpFor(view){const M=MENUS();const k=view==='shift'||view==='endday'?null:(M[view]?view:null);return k?M[k]:null}
export function helpModal(){const view=store.view,h=helpFor(view);import('./modals.js').then(({modal})=>{
 const body=h?`<h2>${h.t}</h2><p>${h.d}</p><ul class="hlist">${h.li.map(x=>`<li>${x}</li>`).join('')}</ul>`:view==='shift'?`<h2>${L('The booth','La caseta')}</h2><p>${L('Compare every document with the order summary, which is always right. Tap the values that do not match, then stamp: REJECTED if you found errors, APPROVED if everything matches.','Compara cada documento con el order summary, que siempre está bien. Toca los valores que no coinciden y luego sella: REJECTED si encontraste errores, APPROVED si todo coincide.')}</p><ul class="hlist"><li>${L('A approve · R reject · G guide · + − zoom.','A aprobar · R rechazar · G guía · + − zoom.')}</li></ul>`:`<h2>${L('Help','Ayuda')}</h2><p>${L('Use the top bar to move between the menus.','Usa la barra de arriba para moverte entre los menús.')}</p>`;
 modal(body+`<button class="btn2" id="tourGo" style="width:100%;margin-top:6px">${L('Tour of all the menus','Recorrido por todos los menús')}</button>`,L('Got it','Entendido'));
 const b=document.getElementById('tourGo');if(b)b.onclick=()=>{document.getElementById('layer').innerHTML='';startTour()}})}
/* every menu explained on one page (from the main menu, where the top bar is not shown) */
export function menusModal(){import('./modals.js').then(({modal})=>{const M=MENUS();
 modal(`<h2>${L('The game menus','Los menús del juego')}</h2><div class="mguide">${ORDER.map((k,i)=>`<section><div class="tHd">${svgIcon(M[k].ic)}<b>${M[k].t}</b><kbd>${i+1}</kbd></div><p>${M[k].d}</p><ul>${M[k].li.map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`,L('Got it','Entendido'),null,null,{wide:true})})}
