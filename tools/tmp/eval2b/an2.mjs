import {genCase2,prices} from '../../../src/chain/stage02/cases.js';
import {grade2,perfect2,expected2,placesOk} from '../../../src/chain/stage02/grade.js';
const B='2027-01-11',f=n=>n.toFixed(2);
// sea freight: student follows the FOB label (adds THC) on the fca line
const c=genCase2(77,3,B,{product:'candy',want:'freight'});const X=expected2(c);const a=perfect2(c,'en');
console.log('sea freight term',X.term,'first',X.first,'fob',X.fob,'thc',c.thc,'cpt',X.cpt);
a.fca=f(X.fob);let g=grade2(c,a);console.log('fca=FOB(with THC) ok?',g.items.find(i=>i.id==='fca').ok,'score',g.score);
// FCA at our plant: price without truck
for(const mode of ['air','sea']){const d=genCase2(91,3,B,{product:mode==='air'?'gulupa':'coffee',want:'origin'});const Y=expected2(d),b=perfect2(d,'en');b.place='farm';
 console.log(mode,'places',placesOk(d,'FCA'));let gg=grade2(d,b);console.log(' FCA plant + price with truck: score',gg.score);
 b.fca=f(Y.exw+d.export);gg=grade2(d,b);console.log(' FCA plant + price WITHOUT truck (correct per ICC): fca ok?',gg.items.find(i=>i.id==='fca').ok,'score',gg.score)}
// payment threshold uses expected quote; newb big orders
let big=0,n=0;for(let i=0;i<3000;i++){const d=genCase2(100+i,i%9+1,B);if(d.profile!=='newb')continue;n++;if(expected2(d).quote>=20000)big++}console.log('newb',n,'>=20000',big);
// sea case with want=origin quote vs place types
