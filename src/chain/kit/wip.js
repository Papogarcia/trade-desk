/* El caso a medio hacer de cada etapa, uno por modo (práctica y cadena). Sin DOM.
   D.wip es el formato anterior (uno solo por etapa): se sigue leyendo para no perder partidas. */
const good=w=>!!(w&&typeof w==='object'&&w.c&&typeof w.c==='object'&&!Array.isArray(w.c)&&Object.keys(w.c).length);
export function wipOf(D,mode){const W=D.wips&&typeof D.wips==='object'?D.wips:{};if(good(W[mode]))return W[mode];return good(D.wip)&&D.wip.mode===mode?D.wip:null}
export function putWip(D,w){if(!D.wips||typeof D.wips!=='object'||Array.isArray(D.wips))D.wips={};D.wips[w.mode]=w;if(D.wip&&(D.wip.mode===w.mode||!good(D.wip)))delete D.wip}
export function dropWip(D,mode){if(D.wips&&typeof D.wips==='object')delete D.wips[mode];if(D.wip&&(D.wip.mode===mode||!good(D.wip)))delete D.wip}
