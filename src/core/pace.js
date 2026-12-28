/* Fluidez de las escenas: 60 cuadros por segundo si el equipo puede; si no alcanza, 30 parejos (mejor que 60 a tirones).
   Vuelve a probar los 60 cada cierto tiempo. En las pruebas, 25, para no gastar el procesador. */
import {store} from './store.js';
export function pacer(){let last=0,prev=0,cost=0,gap=16,late=0,n=0,slowT=0;
 return {
  due(now){if(prev){const d=now-prev;if(d<200){late=late*.95+(d>23?.05:0)}}prev=now;
   const min=store.NOLUX?40:slowT?31:14;if(last&&now-last<min)return false;last=now;return true},
  done(ms){cost=cost*.94+ms*.06;if(++n<50)return;const now=performance.now();
   if(!slowT&&(cost>12.5||late>.45)){slowT=now;late=0;n=0}else if(slowT&&now-slowT>25000&&cost<9){slowT=0;late=0;n=0}},
  get slow(){return !!slowT}}}
