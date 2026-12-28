import {genCase2,prices} from '../../../src/chain/stage02/cases.js';
import {grade2,perfect2,expected2,agreed} from '../../../src/chain/stage02/grade.js';
const r2=n=>Math.round(n*100)/100;let shown=0;
for(let s=1;s<2500&&shown<2;s++)for(const idx of [0,1,2,3]){const c=genCase2(s,idx,'2027-01-11');if(!(c.mode==='sea'&&c.want==='insured'))continue;
 const P=perfect2(c,'en');const a={...P,term:'CIP',place:'dest'};const pr=prices(c,'CIP');const X=expected2(c,'CIP');
 a.cip=pr.cip.toFixed(2);a.maxD=pr.maxD.toFixed(1);a.pay=X.pay;a.piPay=X.pay;if(a.dec==='partial')a.offerD=pr.maxD.toFixed(1);const tot=agreed(c,a.dec,a.offerD,pr.quote);a.piTotal=tot.toFixed(2);a.piUnit=r2(tot/c.qty).toFixed(2);
 const g=grade2(c,a);if(g.score<100){shown++;console.log(s,idx,g.score,JSON.stringify(g.items.filter(i=>!i.ok)),'CIF quote',prices(c).quote,'CIP quote',pr.quote,'pays CIF',expected2(c).pays,'pays CIP',X.pays)}}
