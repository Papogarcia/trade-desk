/* Registro para el informe del profesor: decisiones, aciertos y tiempo de juego.
   Se guarda dentro de la partida (S.stats y S.playMs), así funciona sin cuenta y sin internet.
   Las partidas anteriores no tienen estos datos: el informe las muestra como "sin datos" en esas columnas. */
import {store} from '../core/store.js';
export function recordDecision(level,ok,perfect,missed){const S=store.S;if(!S)return;
 const st=S.stats=S.stats||{decisions:0,correct:0,perfect:0,byLevel:{1:{d:0,c:0},2:{d:0,c:0}},missed:{},days:{}};
 st.decisions++;if(ok)st.correct++;if(perfect)st.perfect++;const b=st.byLevel[level]=st.byLevel[level]||{d:0,c:0};b.d++;if(ok)b.c++;
 (missed||[]).forEach(id=>{st.missed[id]=(st.missed[id]||0)+1});const d=st.days[S.day]=st.days[S.day]||{d:0,c:0};d.d++;if(ok)d.c++;
 S.lastActive=new Date().toISOString()}
/* play time: counts only while the page is visible and a save is open */
const TICK=15000;
setInterval(()=>{const S=store.S;if(!S||document.hidden||['title','slots','newgame','credits'].includes(store.view))return;S.playMs=(S.playMs||0)+TICK},TICK);
