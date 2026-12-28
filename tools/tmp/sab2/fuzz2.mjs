import {genCase2,prices} from '../../../src/chain/stage02/cases.js';
import {grade2,perfect2,expected2,agreed} from '../../../src/chain/stage02/grade.js';
import {POLICY2} from '../../../src/chain/stage02/data.js';
let n=0,bad=0,ex=null,nA=0,badMax=0,exMax=null;
for(let s=1;s<3000;s++)for(const idx of [1,2,3]){const c=genCase2(s,idx,'2027-01-11');if(c.counter.kind!=='above')continue;nA++;
 const P=prices(c),cost=P.cost,floor=cost/(1-POLICY2.minM/100),trueMax=(P.exw-floor)/P.quote*100;
 const od=Math.floor(trueMax*100)/100; // the true room, truncated to 2 decimals: still respects the 15% margin
 const a=perfect2(c,'en');a.dec='partial';a.offerD=od.toFixed(2);a.mail.pos='partial';const tot=agreed(c,'partial',a.offerD);a.piTotal=tot.toFixed(2);a.piUnit=(Math.round(tot/c.qty*100)/100).toFixed(2);
 const g=grade2(c,a);const margin=1-cost/(P.exw-P.quote*od/100);
 if(g.score<100){bad++;if(!ex)ex={s,idx,trueMax:trueMax.toFixed(4),expectedMaxD:P.maxD,offered:a.offerD,marginKept:(margin*100).toFixed(3)+'%',score:g.score,miss:g.miss,later:g.later}}
 // student types the room with 2 decimals in the maxD box
 const a2=perfect2(c,'en');a2.maxD=(Math.round(trueMax*100)/100).toFixed(2);const g2=grade2(c,a2);if(g2.score<100){badMax++;if(!exMax)exMax={s,idx,trueMax,typed:a2.maxD,expected:P.maxD}}
}
console.log({aboveCases:nA,offerTrueRoomPenalized:bad,ex,maxDTwoDecimalsPenalized:badMax,exMax});
