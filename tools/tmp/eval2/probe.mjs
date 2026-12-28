import {genCase2,prices} from '../../../src/chain/stage02/cases.js';
import {grade2,perfect2,expected2,agreed} from '../../../src/chain/stage02/grade.js';
import {PRODUCTS2} from '../../../src/chain/stage02/data.js';
const B='2027-01-11',f=n=>n.toFixed(2);
let ins=0,ins100Acc=0,insCAcc=0,seaIns=0,seaCIPwithA_rej=0,seaCIPwithC_acc=0,markupAcc=0,n=0,volCases=0,airFrt=0,minCharge=0,maxDtrap=0,maxDround=0;
const prodCount={},termAsk={};let wantCount={origin:0,freight:0,insured:0};
for(let i=0;i<5000;i++){const c=genCase2(500+i,i%9,B),X=expected2(c),P=prices(c);n++;prodCount[c.product]=(prodCount[c.product]||0)+1;wantCount[c.want]++;
 const k=c.mode+':'+c.askTerm;termAsk[k]=(termAsk[k]||0)+1;
 // markup
 {const a=perfect2(c,'en');a.exw=f(P.cost*1.25);const g=grade2(c,a);if(g.items.find(x=>x.id==='exw').ok)markupAcc++}
 if(c.want!=='origin'&&c.mode==='air'){airFrt++;if(P.ch.vol>P.ch.gross)volCases++;if(P.freight===c.minCharge)minCharge++}
 if(c.want==='insured'){ins++;
  // 100% insured (simple) 
  const a=perfect2(c,'en');a.cip=f(P.cpt*(1+P.insRate/100));if(grade2(c,a).items.find(x=>x.id==='cip').ok)ins100Acc++;
  if(c.mode==='air'){const b=perfect2(c,'en');b.cip=f(P.cpt/(1-1.1*c.insC/100));if(grade2(c,b).items.find(x=>x.id==='cip').ok)insCAcc++}
  if(c.mode==='sea'){seaIns++;
   const d=perfect2(c,'en');d.term='CIP';d.cip=f(P.cpt/(1-1.1*c.insA/100));const gd=grade2(c,d);if(!gd.items.find(x=>x.id==='cip').ok)seaCIPwithA_rej++;
   const e=perfect2(c,'en');e.term='CIP';const ge=grade2(c,e);if(ge.score===100)seaCIPwithC_acc++;}
 }
 // maxD rounding trap: true max vs floored
 const floorPrice=P.cost/0.85,trueMax=(P.exw-floorPrice)/P.quote*100,rounded=Math.round(trueMax*10)/10;
 if(rounded>X.maxD){maxDround++;
  const a=perfect2(c,'en');a.maxD=rounded.toFixed(1);if(c.counter.kind==='above'){a.dec='partial';a.offerD=rounded.toFixed(1);const t=agreed(c,'partial',a.offerD);a.piTotal=f(t);a.piUnit=f(Math.round(t/c.qty*100)/100);a.mail.pos='partial';
   const g=grade2(c,a);if(g.items.find(x=>x.id==='maxD').ok&&g.miss.includes('floor'))maxDtrap++}}
}
console.log({n,prodCount,wantCount,termAsk,markupAcc,ins,ins100Acc,insCAcc,seaIns,seaCIPwithA_rej,seaCIPwithC_acc,airFrt,volCases,minCharge,maxDround,maxDtrap});
// sample sea case
const s=genCase2(77,3,B,{product:'candy',want:'insured'});const Ps=prices(s);console.log('sea sample',s.mode,s.insA,s.insC,Ps.cpt,Ps.cip, 'CIP-A would be',(Ps.cpt/(1-1.1*s.insA/100)).toFixed(2));
// bigOrder: how often quote >= 20000
let big=0;for(let i=0;i<2000;i++){const c=genCase2(900+i,i%9,B);if(prices(c).quote>=20000)big++}console.log('quote>=20000',big,'/2000');
// coffee volume/weight
for(const q of [250,275,300])console.log('coffee bags',q,'kg',q*70.4);
for(const q of [900,1100,1300])console.log('candy cartons',q,'m3',(q*.5*.35*.3).toFixed(1),'kg',q*10.8);
