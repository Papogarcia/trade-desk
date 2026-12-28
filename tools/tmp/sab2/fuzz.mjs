import {genCase2,prices,chargeable,tourCase2,demoCase2} from '../../../src/chain/stage02/cases.js';
import {grade2,perfect2,expected2,agreed,lines} from '../../../src/chain/stage02/grade.js';
import {num} from '../../../src/chain/kit/num.js';
const out={notPerfect:0,seaIns:[],unitMismatch:[],maxD0:[],threshold:[],insideNoRoom:[],cipSeaA:[],kinds:{}};
for(let s=1;s<4000;s++){for(const idx of [0,1,2,3]){
 const c=genCase2(s,idx,'2027-01-11');const g=grade2(c,perfect2(c,'en'));
 if(g.score!==100){out.notPerfect++; if(out.notPerfect<3)console.log('NOT100',s,idx,g.score,g.items.filter(i=>!i.ok))}
 const P=prices(c),X=expected2(c);
 out.kinds[c.mode+'/'+c.want]=(out.kinds[c.mode+'/'+c.want]||0)+1;
 const pa=perfect2(c,'en');const u=num(pa.piUnit),t=num(pa.piTotal);const diff=Math.abs(u*c.qty-t);
 if(diff>0.5&&out.unitMismatch.length<5)out.unitMismatch.push({s,idx,qty:c.qty,unit:pa.piUnit,total:pa.piTotal,unitXqty:(u*c.qty).toFixed(2)});
 if(P.maxD<=0.05&&out.maxD0.length<5)out.maxD0.push({s,idx,maxD:P.maxD,d:c.counter});
 if(c.counter.kind==='inside'&&c.counter.d>P.maxD)out.insideNoRoom.push({s,idx});
 // threshold crossing
 const fin=X.total; if((P.quote>=20000)!==(fin>=20000)&&out.threshold.length<5)out.threshold.push({s,idx,profile:c.profile,quote:P.quote,final:fin,pays:X.pays});
 // sea insured: CIP with clauses A instead of C
 if(c.mode==='sea'&&c.want==='insured'&&out.cipSeaA.length<3){const a=perfect2(c,'en');a.term='CIP';a.place='dest';const cipA=+(P.cpt/(1-1.1*c.insA/100)).toFixed(2);a.cip=cipA.toFixed(2);const g2=grade2(c,a);out.cipSeaA.push({s,idx,cipC:P.cip,cipA,score:g2.score,cipItem:g2.items.find(i=>i.id==='cip')})}
}}
console.log(JSON.stringify(out,null,1));
