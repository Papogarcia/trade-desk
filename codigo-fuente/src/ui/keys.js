/* Atajos de teclado de todo el juego. No actúan mientras se escribe en un campo.
   Esc: cierra lo que esté abierto encima (o vuelve al escritorio desde Guía, Tienda, etc.).
   1–6: Escritorio, Guía, Tienda, Premios, Palabras, Guardar.  M: música.  V: volumen.  ?: esta ayuda.
   En la caseta siguen los de siempre: A aprobar, R rechazar, G guía, + y − zoom. */
import {store} from '../core/store.js';
import {L} from '../i18n/i18n.js';
import {closeTop} from './overlays.js';
const typing=()=>{const a=document.activeElement;return a&&(/INPUT|TEXTAREA|SELECT/.test(a.tagName)||a.isContentEditable)};
const TABS=['home','guide','shop','rewards','glossary','save'];
export const SHORTCUTS=()=>[
 ['Esc',L('Close the open window, or go back to the desk','Cerrar la ventana abierta, o volver al escritorio')],
 ['1–6',L('Desk, Guide, Shop, Rewards, Words, Save','Escritorio, Guía, Tienda, Premios, Palabras, Guardar')],
 ['M',L('Music on or off','Música sí o no')],['V',L('Volume and voices','Volumen y voces')],
 ['A / R',L('At the booth: approve or reject','En la caseta: aprobar o rechazar')],['G',L('At the booth: open the guide','En la caseta: abrir la guía')],
 ['+ / −',L('At the booth: zoom the papers','En la caseta: acercar o alejar los papeles')],
 ['↑ ↓  Enter',L('Menus: move and choose','Menús: moverse y elegir')],['?',L('Show these shortcuts','Ver estos atajos')]];
export function shortcutsModal(){import('./modals.js').then(({modal})=>modal(`<h2>${L('Keyboard shortcuts','Atajos de teclado')}</h2><table class="keys">${SHORTCUTS().map(([k,t])=>`<tr><td><kbd>${k}</kbd></td><td>${t}</td></tr>`).join('')}</table>`,L('Got it','Entendido')))}
document.addEventListener('keydown',async e=>{
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||store.view==='cinematic')return;
 if(e.key==='Escape'){if(closeTop()){e.preventDefault();return}
  if(store.view==='title'&&store.menuTab){const b=document.getElementById('menuBack');if(b){e.preventDefault();b.click()}return}
  if(['slots','newgame','credits','howto'].includes(store.view)&&!store.S){const b=document.getElementById('back');if(b){e.preventDefault();b.click()}return}
  if(document.body.classList.contains('ingame')&&!['home','shift','endday','lesson','jobiv','review'].includes(store.view)){e.preventDefault();(await import('./router.js')).go('home')}return}
 if(typing())return;
 const modalOpen=!!document.querySelector('#layer .modal');
 if(e.key==='?'){e.preventDefault();if(!modalOpen)shortcutsModal();return}
 if(modalOpen||!document.body.classList.contains('ingame'))return;
 const k=e.key.toLowerCase();
 if(/^[1-6]$/.test(k)&&store.view!=='shift'){e.preventDefault();const {go}=await import('./router.js');go(TABS[+k-1]);return}
 if(k==='m'){const b=document.getElementById('mus');if(b){e.preventDefault();b.click()}return}
 if(k==='v'){const b=document.getElementById('snd');if(b){e.preventDefault();b.click()}}
});
