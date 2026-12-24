/* core/savecodes.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {SCHEMA_VERSION} from './save/schema.js';
/* ================= SAVE CODES ================= */
export const encodeSave=()=>btoa(unescape(encodeURIComponent(JSON.stringify({v:3,schemaVersion:SCHEMA_VERSION,S:store.S}))));
export function decodeSave(code){const o=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!o||!o.S||typeof o.S.xp!=='number')throw new Error('bad');return o.S}
