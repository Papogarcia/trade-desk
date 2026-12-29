/* Errores que viajan con el envío en la cadena completa: cada etapa, al cerrarse, guarda lo que dejó mal y en qué
   etapa se nota; esa etapa lo lee al empezar. Sin DOM. x = {from, k, st, t:[en,es]}. */
/* closing stage n replaces what n (or a later stage of an earlier attempt) had left */
export function carryLater(C,n,list){const lat=Array.isArray(C.pendingLater)?C.pendingLater:[];
 C.pendingLater=[...lat.filter(x=>x&&x.from<n),...(list||[]).filter(x=>x&&x.st>n).map(x=>({from:n,k:x.k,st:x.st,t:x.t}))];return C.pendingLater}
export const inheritedOf=(lat,n)=>(Array.isArray(lat)?lat:[]).filter(x=>x&&x.st===n&&x.from<n&&Array.isArray(x.t)&&x.t.length===2);
/* each stage keeps the shipment it handed over; closing stage n again discards what later stages did with the old one */
export function keepHandoff(C,n,h){const H=C.handoffs&&typeof C.handoffs==='object'&&!Array.isArray(C.handoffs)?C.handoffs:{};for(const k of Object.keys(H))if(+k>=n)delete H[k];H[n]=h;C.handoffs=H;return H}
