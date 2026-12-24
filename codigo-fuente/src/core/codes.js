/* core/codes.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {shuffle} from './util.js';
import {L} from '../i18n/i18n.js';
import {LESSONS} from '../data/trade.js';
import {save} from './state.js';
import {award} from './progress.js';
import {LESSONS2} from '../data/lessons2.js';
import {REVIEW} from '../ui/views/review.js';
/* ================= SECRET CODES ================= */
export function chash(s){s=String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');let h=5381;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)}
export const CODE_HASH={'hfzepb':'__TUT__','o95pfz':'__RV__','113rzkv':'__L2__','bywrt0':'__IV__','hfpy3p':'__ALL__','78ik7x':'__CASH__','1sv5pwy':'__FAM__','7gyzq2':'__D12__'};
export const CODES={
 '__L2__':()=>{const was=store.S.l2;store.S.l2=true;if(!store.S.cur)store.S.role='log';award('promoted');return was?L('Level 2 was already unlocked.','El Nivel 2 ya estaba desbloqueado.'):L('Level 2 unlocked: Logistics Coordinator.','Nivel 2 desbloqueado: Coordinador de logística.')},
 '__IV__':()=>{store.S.lessons=LESSONS.map((_,i)=>i);store.S.lessons2=LESSONS2.map((_,i)=>i);return L('All reviews marked as done.','Todos los repasos quedaron completos.')},
 '__ALL__':()=>{store.S.l2=true;if(!store.S.cur)store.S.role='log';award('promoted');store.S.lessons=LESSONS.map((_,i)=>i);store.S.lessons2=LESSONS2.map((_,i)=>i);return L('Everything available is unlocked (Levels 3 and 4 are not built yet).','Todo lo disponible quedó desbloqueado (los Niveles 3 y 4 aún no existen).')},
 '__CASH__':()=>{store.S.cash+=500;return L('+$500 added.','Se sumaron $500.')},
 '__FAM__':()=>{Object.values(store.S.family).forEach(f=>{if(!f.left){f.st='ok';f.sd=0}});store.S.mood=2;store.S.rentMiss=0;return L('Family healthy and rent up to date.','Familia sana y arriendo al día.')},
 '__RV__':()=>{if(store.S.cur)return L('Finish the current shift first. The review appears when you clock in.','Primero termina el turno actual. El repaso aparece al marcar entrada.');store.S.notebook=shuffle(Object.keys(REVIEW)).slice(0,3).map(id=>({id,n:1,day:store.S.day-1}));return L('3 topics added to your notebook. Clock in to see the review.','Se agregaron 3 temas a tu cuaderno. Marca entrada para ver el repaso.')},
 '__TUT__':()=>{store.S.tutDone=false;store.S.tutForce=true;return store.S.cur?L('The guided package will appear on your next day.','El paquete guiado aparecerá en tu próximo día.'):L('Guided package ready. Clock in to start it.','Paquete guiado listo. Marca entrada para empezarlo.')},
 '__D12__':()=>{if(store.S.cur)return L('Finish the current shift first.','Primero termina el turno actual.');store.S.day=Math.max(store.S.day,10);return L('Jumped to day 10. Finish it to see the promotion.','Saltaste al día 10. Termínalo para ver el ascenso.')}
};
export function runCode(raw){const h=chash(raw),k=CODE_HASH[h];if(!k)return null;const msg=CODES[k]();store.S.cheat=true;save();return msg}
