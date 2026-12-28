// Re-runnable checks of grading findings against the CURRENT source
import {genCase2,prices} from '../../../src/chain/stage02/cases.js';
import {grade2,perfect2,expected2,agreed} from '../../../src/chain/stage02/grade.js';
import {PRODUCTS2,POLICY2,payOk} from '../../../src/chain/stage02/data.js';
import {num} from '../../../src/chain/kit/num.js';
const R={};const r2=n=>Math.round(n*100)/100;
let N=0,notPerfect=0,piProf=0,piProfEx=null,cipA=0,cipAN=0,trueRoom=0,trueRoomN=0,trueRoomEx=null,advOA=0,fobPrimary=0,seaOrigin=0,candyVol=[],thr=0,thrEx=null,grantNone=null,acceptCond=null;
for(let s=1;s<2500;s++)for(const idx of [0,1,2,3]){const c=genCase2(s,idx,'2027-01-11');N++;const P=perfect2(c,'en'),X=expected2(c),g=grade2(c,P);if(g.score!==100)notPerfect++;
 // professional pro forma: unit price rounded to cents, total = qty x unit
 {const a={...P};const u=num(P.piUnit);a.piTotal=(u*c.qty).toFixed(2);const g2=grade2(c,a);if(g2.score<100){piProf++;if(!piProfEx)piProfEx={s,idx,qty:c.qty,unit:P.piUnit,gameTotal:P.piTotal,qtyXunit:a.piTotal,score:g2.score,miss:g2.miss}}}
 if(c.mode==='sea'&&c.want==='insured'){cipAN++;const a={...P,term:'CIP',place:'dest'};const pr=prices(c,'CIP');a.cip=pr.cip.toFixed(2);const tot=agreed(c,a.dec,a.offerD,pr.quote);a.piTotal=tot.toFixed(2);a.piUnit=r2(tot/c.qty).toFixed(2);a.maxD=pr.maxD.toFixed(1);if(a.dec==='partial')a.offerD=pr.maxD.toFixed(1);if(grade2(c,a).score<100)cipA++}
 if(c.counter.kind==='above'){trueRoomN++;const raw=X.maxDraw;const od=(Math.floor(raw*100)/100).toFixed(2);const a={...P,dec:'partial',offerD:od,mail:{...P.mail,pos:'partial'}};const tot=agreed(c,'partial',od,X.quote);a.piTotal=tot.toFixed(2);a.piUnit=r2(tot/c.qty).toFixed(2);const g3=grade2(c,a);if(g3.score<100){trueRoom++;if(!trueRoomEx)trueRoomEx={s,idx,raw,od,score:g3.score,miss:g3.miss}}}
 if(P.pay!=='cia'&&P.mail.cond==='adv')advOA++;
 if(c.mode==='sea'&&c.want==='origin'){seaOrigin++;if(P.term==='FOB')fobPrimary++}
 if(c.mode==='sea'&&PRODUCTS2[c.product].box){const b=PRODUCTS2[c.product].box;const m3=b[0]*b[1]*b[2]/1e6*c.qty;if(candyVol.length<3)candyVol.push({product:c.product,qty:c.qty,m3:m3.toFixed(1),containers:c.containers,kg:(PRODUCTS2[c.product].kg*c.qty).toFixed(0)})}
 if((X.quote>=POLICY2.bigOrder)!==(X.total>=POLICY2.bigOrder)&&c.profile!=='good'){thr++;if(!thrEx)thrEx={s,idx,profile:c.profile,quote:X.quote,final:X.total,pays:X.pays,paysIfFinal:payOk(c.profile,X.total)}}
 if(!grantNone&&c.counter.kind==='inside'){const a={...P,dec:'grant',mail:{...P.mail,pos:'grant',cond:'none'}};const b2={...P,dec:'accept',mail:{...P.mail,pos:'grant',cond:'adv'}};const ga=grade2(c,a),gb=grade2(c,b2);grantNone={grantNoCondition:ga.parts.counter,acceptWithCondition:gb.parts.counter}}
}
for(const s of ['4.125','10.625','3466.667','1.2.3','2650.670'])R['num('+s+')']=num(s);
console.log(JSON.stringify({N,notPerfect,piProfessionalPenalized:piProf,piProfEx,cipSeaWithClausesA:{penalized:cipA,of:cipAN},offerTrueRoom:{penalized:trueRoom,of:trueRoomN,ex:trueRoomEx},perfectMailAsksAdvanceButPayIsNotAdvance:advOA,seaOriginPerfectIsFOB:`${fobPrimary}/${seaOrigin}`,seaCartonVolumes:candyVol,threshold:{n:thr,ex:thrEx},grantNone,parse:R},null,1));
