/* core/settings.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
/* ================= settings & slots ================= */
export const GKEY='tradeDesk.game',OLDKEY='tradeDesk.v1',SHIFT_SECS=480,GOAL=400;
store.G={lang:'es',mute:false,music:true,active:0,zoom:.9,slots:[null,null]};
try{const raw=localStorage.getItem(GKEY);if(raw)store.G=Object.assign(store.G,JSON.parse(raw));
 else{const old=localStorage.getItem(OLDKEY);if(old){store.G.slots[0]=JSON.parse(old);store.G.lang='es'}}}catch(e){}
store.S=null;
