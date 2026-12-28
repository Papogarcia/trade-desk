/* Cadena exportadora · Etapa 2 — calificación: Incoterm y lugar (15), hoja de costos (30), forma de pago (15),
   contraoferta (20: descuento máximo, decisión y correo) y proforma (20). Cada ítem nombra su regla; los errores
   dejan consecuencias en las etapas donde explotan. La proforma aceptada es el relevo a las etapas 3, 4 y 8. */
import {PRODUCTS2,DESTS2,BUYERS2,POLICY2,PAYMENTS2,termsOk,payOk,SEA_ONLY} from './data.js';
import {prices} from './cases.js';
import {num,near} from '../kit/num.js';
import {addDays,daysBetween} from '../stage0/cases.js';

export const MAX2={term:15,price:30,pay:15,counter:20,pi:20};
export const emptyAns2=elang=>({term:'',place:'',exw:'',fca:'',frt:'',cpt:'',cip:'',pay:'',maxD:'',dec:'',offerD:'',mail:{},piQty:'',piUnit:'',piTotal:'',piValid:'',piPay:'',elang});
const r2=n=>Math.round(n*100)/100;
export const placeOk=(c,term)=>/^[FE]/.test(term)?c.port:'dest';
/* the agreed total after the negotiation */
export function agreed(c,dec,offerD){const q=prices(c).quote;
 if(dec==='grant'||dec==='accept')return r2(q*(1-c.counter.d/100));if(dec==='partial')return r2(q*(1-(num(offerD)||0)/100));return q}
export function expected2(c){const P=prices(c),T=termsOk(c.mode,c.want),pays=payOk(c.profile,P.quote),decs=c.counter.kind==='inside'?['grant','partial']:['partial','reject'];
 const dec=decs[0],total=agreed(c,dec,c.counter.kind==='inside'?'':String(P.maxD));
 return {...P,terms:T,term:T[0],place:placeOk(c,T[0]),pays,pay:pays[0],decs,dec,total,unit:r2(total/c.qty)}}

/* price lines the case needs */
export function lines(c){return c.want==='origin'?[['exw',15],['fca',15]]:c.want==='freight'?[['exw',10],['fca',10],['frt',5],['cpt',5]]:[['exw',8],['fca',7],['frt',5],['cpt',4],['cip',6]]}

export function grade2(c,a){const X=expected2(c),items=[],miss=new Set(),later=new Set(),parts={term:0,price:0,pay:0,counter:0,pi:0};
 const add=(part,id,rule,pts,max,ok,more={})=>{parts[part]+=pts;items.push({id,rule,ok,pts,max,...more});if(!ok)miss.add(rule)};
 /* 1 · Incoterm and place */
 const tOk=X.terms.includes(a.term);add('term','term','term',tOk?10:0,10,tOk,{got:a.term,want:X.terms});
 if(!tOk){if(c.mode==='air'&&SEA_ONLY.includes(a.term))later.add('seaTerm');else later.add('wrongTerm')}
 const pWant=placeOk(c,a.term||X.term),pOk=!!a.place&&a.place===pWant;add('term','place','place',pOk?5:0,5,pOk,{got:a.place,want:pWant});if(!pOk)later.add('noPlace');
 /* 2 · cost sheet */
 const want={exw:X.exw,fca:X.fca,frt:X.freight,cpt:X.cpt,cip:X.cip};let low=false;
 for(const [k,pts] of lines(c)){const g=num(a[k]),ok=near(g,want[k],1);add('price',k,k==='exw'?'exw':k==='fca'?'fca':k==='frt'||k==='cpt'?'freight':'ins',ok?pts:0,pts,ok,{got:a[k],want:want[k]});
  if(!ok&&Number.isFinite(g)&&g<want[k]-1)low=true;if(!ok&&k==='cip')later.add('noIns')}
 if(low)later.add('lowPrice');
 /* 3 · payment */
 const payOK=X.pays.includes(a.pay);add('pay','pay','pay',payOK?15:0,15,payOK,{got:a.pay,want:X.pays});if(!payOK)later.add('riskyPay');
 /* 4 · counter-offer */
 const md=num(a.maxD),mdOk=Number.isFinite(md)&&Math.abs(md-X.maxD)<=.15;add('counter','maxD','floor',mdOk?8:0,8,mdOk,{got:a.maxD,want:X.maxD});
 let decOk=X.decs.includes(a.dec);const od=num(a.offerD);
 if(a.dec==='partial')decOk=decOk&&Number.isFinite(od)&&od>0&&od<=X.maxD+.05&&(c.counter.kind==='above'||od<c.counter.d);
 add('counter','dec','counter',decOk?7:0,7,decOk,{got:a.dec,want:X.decs,od:a.offerD});
 const floorBroken=(a.dec==='grant'||a.dec==='accept')&&c.counter.kind==='above'||(a.dec==='partial'&&Number.isFinite(od)&&od>X.maxD+.05);if(floorBroken){miss.add('floor');later.add('floor')}
 const m=a.mail||{},need=!X.terms.includes(c.askTerm),mailPts=!m.pos?0:(m.pos&&m.pos===(a.dec==='accept'?'grant':a.dec)?2:0)+((a.dec==='reject'||m.cond&&m.cond!=='none')?1:0)+(m.valid==='30'?1:0)+(!need||m.term==='fix'?1:0);
 add('counter','mail','mail',mailPts,5,mailPts===5,{need,m});
 /* 5 · pro forma */
 const total=agreed(c,a.dec,a.offerD),qOk=num(a.piQty)===c.qty,tot=num(a.piTotal),toOk=near(tot,total,1),un=num(a.piUnit),unOk=near(un,r2(total/c.qty),.011);
 const pvOk=qOk&&toOk&&unOk;add('pi','piVals','pi',(qOk?3:0)+(toOk?6:0)+(unOk?3:0),12,pvOk,{qOk,toOk,unOk,total});if(!pvOk)later.add('piDiff');
 const days=a.piValid?daysBetween(c.base,a.piValid):NaN,vOk=Number.isFinite(days)&&days>0&&days<=POLICY2.validity;add('pi','piValid','valid',vOk?4:0,4,vOk,{days});if(!vOk)later.add('noValid');
 const ppOk=!!a.piPay&&a.piPay===a.pay;add('pi','piPay','pi',ppOk?4:0,4,ppOk);if(!ppOk)later.add('piDiff');
 const score=Math.round(Object.values(parts).reduce((x,y)=>x+y,0));
 const handoff={stage:2,product:c.product,qty:c.qty,unit:PRODUCTS2[c.product].unit,mode:c.mode,term:a.term,place:a.place,destPlace:c.destPlace,dest:c.dest,buyer:c.buyer,total:Number.isFinite(tot)?tot:total,pay:a.pay,ship:c.ship,valid:a.piValid,termOk:tOk,insOk:c.want!=='insured'||items.find(i=>i.id==='cip').ok,payOk:payOK,priceOk:!low,piOk:pvOk&&ppOk};
 return {score,max:100,parts,items,miss:[...miss],later:[...later],exp:X,handoff}}

/* everything right, for tests and the class solution */
export function perfect2(c,elang){const X=expected2(c),a=emptyAns2(elang),f=n=>n.toFixed(2);
 Object.assign(a,{term:X.term,place:X.place,exw:f(X.exw),fca:f(X.fca),frt:f(X.freight),cpt:f(X.cpt),cip:f(X.cip),pay:X.pay,maxD:X.maxD.toFixed(1),dec:X.dec,offerD:X.dec==='partial'?X.maxD.toFixed(1):''});
 a.mail={greet:0,term:'fix',pos:X.dec,cond:X.dec==='reject'?'none':'adv',valid:'30'};
 const tot=agreed(c,a.dec,a.offerD);Object.assign(a,{piQty:String(c.qty),piTotal:f(tot),piUnit:f(r2(tot/c.qty)),piValid:c.valid,piPay:X.pay});return a}

/* result code product tag */
export const prOf2=c=>c.product;
export {daysBetween,addDays};
