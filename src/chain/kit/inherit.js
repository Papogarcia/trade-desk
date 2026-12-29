/* Errores que viajan con el envío en la cadena completa: cada etapa, al cerrarse, guarda lo que dejó mal y en qué
   etapa se nota; esa etapa lo lee al empezar. Sin DOM. x = {from, k, st, t:[en,es]}. */
/* closing stage n replaces what n (or a later stage of an earlier attempt) had left */
export function carryLater(C,n,list){const lat=Array.isArray(C.pendingLater)?C.pendingLater:[];
 C.pendingLater=[...lat.filter(x=>x&&x.from<n),...(list||[]).filter(x=>x&&x.st>n).map(x=>({from:n,k:x.k,st:x.st,t:x.t}))];return C.pendingLater}
/* fresh = the stage where another shipment started: later stages ignore what came from before it */
export const inheritedOf=(lat,n,fresh)=>(Array.isArray(lat)?lat:[]).filter(x=>x&&x.st===n&&x.from<n&&!(fresh&&n>fresh&&x.from<fresh)&&Array.isArray(x.t)&&x.t.length===2);
/* each stage keeps the shipment it handed over (C.handoffs[n], closed at C.handAt[n]); closing stage n again discards what later stages did with the old one */
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
export function keepHandoff(C,n,h){const H=obj(C.handoffs),A=obj(C.handAt);for(const k of Object.keys(H))if(+k>=n)delete H[k];for(const k of Object.keys(A))if(+k>=n)delete A[k];H[n]=h;A[n]=Date.now();C.handoffs=H;C.handAt=A;return H}
/* handoff.stage is 0 for stage 1 (its old number); games saved before handoffs existed only have the last one */
const stageOf=h=>h&&Number.isInteger(h.stage)?(h.stage===0?1:h.stage):0;
export function adoptOld(C){if(C.handoffs&&typeof C.handoffs==='object'&&Object.keys(C.handoffs).length)return;const n=stageOf(C.lastHandoff);if(n)C.handoffs={[n]:C.lastHandoff}}
/* the shipment that stage n receives; if it is missing, back = the last stage before it that did close */
export function findHandoff(C,n){const H=obj(C.handoffs);if(H[n-1])return {h:H[n-1],back:0};let back=0;for(const k of Object.keys(H))if(+k<n-1&&+k>=1&&H[k])back=Math.max(back,+k);return {h:null,back}}
