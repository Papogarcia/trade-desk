/* Ver el diseño: en el lobby, en la casa y en el lobby de la cadena, un botón esconde los paneles y deja solo la escena.
   Un toque en cualquier parte, o Escape, los trae de vuelta. */
import {L} from '../i18n/i18n.js';
import {store} from '../core/store.js';
import {on} from '../core/events.js';
let bt=null;
const paint=()=>{const bare=document.documentElement.classList.contains('bare');bt.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span>${bare?L('Back','Volver'):L('See the scene','Ver la escena')}</span>`;bt.setAttribute('aria-pressed',bare)};
export function setBare(v){document.documentElement.classList.toggle('bare',v);if(bt)paint()}
on('stage:mode',({mode})=>{const show=/^(title|home|chainhub)$/.test(mode);
 if(!bt&&show){const st=document.createElement('style');st.textContent=`#seeBg{position:fixed;right:max(12px,env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom));z-index:40;display:flex;align-items:center;gap:7px;min-height:42px;padding:0 13px;border-radius:99px;border:2px solid #0d0c11;background:rgba(31,28,39,.86);color:#f6efe0;font:600 14px Inter,sans-serif;cursor:pointer}
#seeBg:focus-visible{outline:3px solid var(--gold);outline-offset:2px}#seeBg[hidden],body:has(.cin) #seeBg,body:has(#layer .modal) #seeBg{display:none}@media(max-width:700px){#seeBg span{display:none}#seeBg{padding:0 10px}html.bare #seeBg span{display:inline}}
html.bare #app,html.bare header{opacity:0!important;pointer-events:none!important;visibility:hidden}`;document.head.appendChild(st);
  bt=document.createElement('button');bt.id='seeBg';bt.type='button';document.body.appendChild(bt);bt.onclick=e=>{e.stopPropagation();setBare(!document.documentElement.classList.contains('bare'))};
  document.addEventListener('pointerup',e=>{if(document.documentElement.classList.contains('bare')&&!bt.contains(e.target)&&performance.now()-(store.PANNED||-9e9)>250)setBare(false)});
  document.addEventListener('keydown',e=>{if(document.documentElement.classList.contains('bare')&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();setBare(false)}},true)}
 if(bt){bt.hidden=!show;if(!show)setBare(false);else paint()}});
on('cinematic:start',()=>{if(bt)bt.hidden=true;setBare(false)});
