/* Todo lo que se abre encima de la pantalla (ventanas, cajón de la guía, llamada de Juan, globos de
   significado, panel de audio) se cierra desde aquí: con Esc cierra el de arriba, y al cambiar de
   pantalla se cierran todos, para que ningún menú quede abierto donde no debe. */
import {store} from '../core/store.js';
const q=s=>document.querySelector(s);
/* closes the top overlay; returns true if something was closed */
export function closeTop(){
 const tl=q('#tourLayer');if(tl){import('./tour.js').then(t=>t.closeTour());tl.remove();return true}
 const m=q('#layer .modal');if(m){const no=m.querySelector('#mNo,#mX');if(no){no.click();return true}return false}
 const d=q('#gdrawer');if(d){d.remove();return true}
 const mean=document.querySelectorAll('.mean');if(mean.length){mean.forEach(x=>x.remove());return true}
 const ph=q('#phone');if(ph){const b=ph.querySelector('#phX');b?b.click():ph.remove();return true}
 const vp=q('#vpanel.on');if(vp){const b=vp.querySelector('#vpStop');b&&b.click();return true}
 return false}
/* closes everything that belongs to the screen we are leaving */
export function closeAll(next){
 const L=q('#layer');if(L)L.innerHTML='';
 q('#gdrawer')?.remove();q('#tourLayer')?.remove();document.querySelectorAll('.mean').forEach(x=>x.remove());
 const vp=q('#vpanel.on');if(vp)vp.classList.remove('on');
 if(next!=='shift'){const t=q('#tut');if(t)t.style.display='none'}
 document.querySelectorAll('.bpop').forEach(x=>x.remove());
 store.menuTab=next==='title'?store.menuTab:''}
/* focus stays inside an open window: Tab cycles through its buttons */
export function trapFocus(box){box.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...box.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;
 const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}})}
