/* Tema claro u oscuro. Se guarda en este navegador (lo comparten el juego y el panel del profesor).
   'auto' sigue el ajuste del sistema y cambia solo si el sistema cambia. */
const KEY='tradeDesk.theme';
const mq=typeof matchMedia==='function'?matchMedia('(prefers-color-scheme: dark)'):null;
export function themePref(){try{return localStorage.getItem(KEY)||'dark'}catch(_){return 'dark'}}
export function resolvedTheme(v=themePref()){return v==='auto'?(mq&&!mq.matches?'light':'dark'):(v==='light'?'light':'dark')}
export function applyTheme(){const t=resolvedTheme();document.documentElement.dataset.theme=t;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#ece3d2':'#1f1c27';return t}
export function setTheme(v){try{localStorage.setItem(KEY,v)}catch(_){}return applyTheme()}
mq&&mq.addEventListener&&mq.addEventListener('change',()=>{if(themePref()==='auto')applyTheme()});
applyTheme();
