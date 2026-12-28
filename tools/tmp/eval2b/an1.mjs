import {genCase2,prices,chargeable} from '../../../src/chain/stage02/cases.js';
import {grade2,perfect2,expected2,lines} from '../../../src/chain/stage02/grade.js';
import {PRODUCTS2,payOk} from '../../../src/chain/stage02/data.js';
const B='2027-01-11',f=n=>n.toFixed(2);
let ins=0,acc100=0,accSimple=0,accC=0,vol=0,volMatters=0,grossAccepted=0,freightNeeded=0,minCh=0;
const byProd={},wants={},modes={},profiles={},kinds={},asks={};let sea=0,seaInsured=0,payN={};
let markupOk=0, cifSeaFOB=0;
for(let i=0;i<5000;i++){const c=genCase2(500+i,i%9+1,B),X=expected2(c),p=PRODUCTS2[c.product];
 byProd[c.product]=(byProd[c.product]||0)+1;wants[c.want]=(wants[c.want]||0)+1;modes[c.mode]=(modes[c.mode]||0)+1;profiles[c.profile]=(profiles[c.profile]||0)+1;kinds[c.counter.kind]=(kinds[c.counter.kind]||0)+1;asks[c.askTerm]=(asks[c.askTerm]||0)+1;
 const pk=X.pays.join('+');payN[pk]=(payN[pk]=0)+1;
 if(c.want==='insured'){ins++;const a=perfect2(c,'en');
  // 100% insured value (circular)
  const w100=X.cpt/(1-X.insRate/100);a.cip=f(w100);if(grade2(c,a).items.find(x=>x.id==='cip').ok)acc100++;
  // simple premium on CPT*1.1 (non circular)
  const ws=X.cpt*(1+1.1*X.insRate/100);a.cip=f(ws);if(grade2(c,a).items.find(x=>x.id==='cip').ok)accSimple++;
  const wc=X.cpt/(1-1.1*c.insC/100);a.cip=f(wc);if(grade2(c,a).items.find(x=>x.id==='cip').ok)accC++;
 }
 if(c.mode==='air'&&c.want!=='origin'){freightNeeded++;const ch=chargeable(p,c.qty);if(ch.vol>ch.gross){volMatters++;
   const a=perfect2(c,'en');const gf=Math.max(c.minCharge,Math.ceil(ch.gross*2)/2*c.rate);a.frt=f(gf);if(grade2(c,a).items.find(x=>x.id==='frt').ok)grossAccepted++}
   if(c.minCharge>=ch.kg*c.rate)minCh++}
 {const a=perfect2(c,'en');a.exw=f(X.cost*1.25);if(grade2(c,a).items.find(x=>x.id==='exw').ok)markupOk++}
}
console.log({ins,acc100,accSimple,accC,freightNeeded,volMatters,grossAccepted,minCh,markupOk});
console.log(byProd,wants,modes,profiles,kinds,asks,payN);
