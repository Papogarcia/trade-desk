/* Cadena exportadora · Etapa 2 — calificación: Incoterm y lugar (15), hoja de costos (30), forma de pago (15),
   contraoferta (20: descuento máximo, decisión y correo) y proforma (20). Cada ítem nombra su regla; los errores
   dejan consecuencias en las etapas donde explotan. La proforma aceptada es el relevo a las etapas 3, 4 y 8. */
import {PRODUCTS2,DESTS2,BUYERS2,POLICY2,KEEP2,LEAVE2,PAYMENTS2,termsOk,payOk,SEA_ONLY} from './data.js';
import {prices} from './cases.js';
import {num,near} from '../kit/num.js';
import {pct} from './pct.js';
import {ownOk as ownOk0,ownCheck,ownSlots,ownText,rudeOwn} from './own.js';
import {addDays,daysBetween} from '../stage0/cases.js';

export const MAX2={term:14,price:28,pay:13,counter:27,pi:18};
export {pct};
/* a condition only fits its payment term: there is an advance to raise only in cash in advance */
export const condOk=(cond,pay)=>cond==='vol'||(cond==='adv'&&pay==='cia');
export const emptyAns2=elang=>({term:'',place:'',exw:'',fca:'',frt:'',cpt:'',cip:'',pay:'',maxD:'',dec:'',offerD:'',mail:{},cls:'',piQty:'',piUnit:'',piTotal:'',piValid:'',piPay:'',piLead:'',elang});
const r2=n=>Math.round(n*100)/100;
/* the named place: F rules hand over in Colombia (FOB and FAS at the port; FCA at the airport or port, or at our plant
   where the buyer's carrier collects), EXW at our plant, C rules at destination. Returns the list of valid places. */
export const placesOk=(c,term)=>term==='EXW'?['farm']:term==='FCA'?[c.port,'farm']:/^F/.test(term)?[c.port]:/^[CD]/.test(term)?['dest']:[c.port];
export const placeOk=(c,term)=>placesOk(c,term)[0];
/* the typed Incoterm correction: the mode word, the rule quoted (valid and the one on the quote) and the rule asked */
export const fixOk=(c,m,term)=>{if(!m||m.term!=='fix')return false;const w=String(m.tMode||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),air=/\b(air|airplanes?|aeroplanes?|planes?|aircraft|airfreight|flights?|avion|aviones|aereo|aerea|aire|vuelos?)\b/.test(w),sea=/\b(sea|ships?|ocean|vessels?|barcos?|buques?|mar|maritime|maritimo|maritima)\b/.test(w);
 const ok=c.mode==='air'?air&&!sea:sea&&!air,rule=v=>String(v||'').toUpperCase().replace(/[^A-Z]/g,''),r=rule(m.tRule),q=rule(m.tAsk);const T=termsOk(c.mode,c.want);return ok&&T.includes(r)&&(r===String(term||'').toUpperCase()||!T.includes(term))&&q===c.askTerm};
/* a lead time may carry its unit: «14», «14 days», «14 días» */
export const days=v=>{const m=/^\s*(\d+)\s*(days?|d[ií]as?|d)?\.?\s*$/i.exec(String(v==null?'':v));return m?Number(m[1]):NaN};
export const ownOk=(c,a,m)=>ownOk0(c,a,m,condOk);
/* the model of the four blanks and the sentence they make */
/* why the decision fails, by what the student did */
export const decWhy=(a,c)=>a.dec==='reject'?'decHold':a.dec==='partial'&&c.counter.kind==='inside'&&pct(a.offerD)>=c.counter.d?'decOver':'';
export const slotsFor=(c,a,m,es)=>ownSlots(c,a,m,es,condOk);
export const ownSentence=(c,a,m,es)=>ownText(slotsFor(c,a,m,es),es);
/* the student's own quoted total (the last price line the case needs) */
export const ownQuote=(c,a)=>{const k=lines(c).slice(-1)[0][0];return num(a[k])};
/* the agreed total after the negotiation */
export function agreed(c,dec,offerD,q0){const q=q0||prices(c).quote;
 if(dec==='grant'||dec==='accept')return r2(q*(1-c.counter.d/100));if(dec==='partial')return r2(q*(1-(pct(offerD)||0)/100));return q}
export function expected2(c,term){const P=prices(c,term&&termsOk(c.mode,c.want).includes(term)?term:undefined),T=termsOk(c.mode,c.want),pays=payOk(c.profile,P.quote),decs=c.counter.kind==='inside'?['grant','partial']:['partial','reject'];
 const dec=decs[0],total=agreed(c,dec,c.counter.kind==='inside'?'':String(P.maxD),P.quote);
 return {...P,terms:T,term:T[0],place:placeOk(c,T[0]),pays,pay:pays[0],decs,dec,total,unit:r2(total/c.qty)}}

/* what each step of the ladder gives over the student's own earlier figures; with «chain», each suggestion starts from
   the suggestion before it, so a new rate or product price moves every step below */
export function ownSteps(c,a,chain){const out={},n=k=>{const v=num(a[k]);return Number.isFinite(v)&&v>0?v:NaN},t=a.term||'',P=prices(c,termsOk(c.mode,c.want).includes(t)?t:undefined);
 const exw=n('exw'),frt=n('frt'),plant=t==='FCA'&&a.place==='farm'&&c.want==='origin',prev=k=>chain&&out[k]?out[k]:n(k);
 if(exw)out.fca=r2(exw+(plant?0:c.inland)+c.export+(c.mode==='sea'&&t==='FOB'?P.thc:0));
 const fca=prev('fca');if(fca&&frt)out.cpt=r2(fca+P.thc+frt);
 const cpt=prev('cpt');if(cpt)out.cip=r2(cpt/(1-1.1*(t==='CIF'?c.insC:c.insA)/100));
 return out}

/* price lines the case needs */
export function lines(c){return c.want==='origin'?[['exw',14],['fca',14]]:c.want==='freight'?[['exw',8],['fca',8],['frt',6],['cpt',6]]:[['exw',7],['fca',6],['frt',5],['cpt',4],['cip',6]]}

export function grade2(c,a){const X=expected2(c,a.term),items=[],miss=new Set(),later=new Set(),parts={term:0,price:0,pay:0,counter:0,pi:0};
 const add=(part,id,rule,pts,max,ok,more={})=>{parts[part]+=pts;items.push({id,rule,ok,pts,max,...more});if(!ok)miss.add(rule)};
 /* 1 · Incoterm and place */
 const tOk=X.terms.includes(a.term);add('term','term','term',tOk?9:0,9,tOk,{got:a.term,want:X.terms,src:c.mode==='sea'?'ctr':undefined,why:c.mode==='sea'?'termSea':undefined});
 if(!tOk){if(SEA_ONLY.includes(a.term))later.add(c.mode==='sea'?'ctrTerm':'seaTerm');else later.add('wrongTerm')}
 const pList=placesOk(c,tOk?a.term:X.term),pWant=pList[0],pOk=!!a.place&&pList.includes(a.place);add('term','place','place',pOk?5:0,5,pOk,{got:a.place,want:pWant});if(!pOk)later.add('noPlace');
 /* 2 · cost sheet */
 /* FCA at our plant: the buyer's carrier collects there, so the price has no truck to the port */
 const atPlant=a.term==='FCA'&&a.place==='farm'&&c.want==='origin',fcaWant=atPlant?r2(X.exw+c.export):X.first;
 /* at our plant the quote at origin is smaller too: the discount room and the totals follow it */
 if(atPlant){X.quote=fcaWant;X.maxDraw=Math.max(0,(X.exw-X.floorPrice)/fcaWant*100);X.maxD=Math.floor(X.maxDraw*10)/10}
 const want={exw:X.exw,fca:fcaWant,frt:X.freight,cpt:X.cpt,cip:X.cip};let carried=false,cipLow=false;
 /* a step that is right over the student's own earlier figures is not charged twice */
 const steps=ownSteps(c,a),chain=ownSteps(c,a,true);
 for(const [k,pts] of lines(c)){const g=num(a[k]),direct=near(g,want[k],1),ok=direct||near(g,steps[k],1)||near(g,chain[k],1);if(ok&&!direct)carried=true;add('price',k,k==='exw'?'exw':k==='fca'?'fca':k==='frt'||k==='cpt'?'freight':'ins',ok?pts:0,pts,ok,{got:a[k],want:want[k]});
  /* the cargo is under-insured only when the CIP is below both the right one and what its own CPT needs */
  if(!ok&&k==='cip'&&!(g>=Math.min(want.cip,Number.isFinite(steps.cip)?steps.cip:want.cip)-1)){cipLow=true;later.add('noIns')}}
 /* what costs money is the price that was quoted, not a step copied wrong on the way to a right quote: short by more
    than 0.5 %; the same for the product price, which carries the margin */
 const oq=ownQuote(c,a),oe=num(a.exw),short=(g,w)=>g<w-Math.max(1,w*.005),low=short(oq,X.quote)||short(oe,X.exw);
 if(low)later.add('lowPrice');
 if(c.want==='insured'&&!/^CI[PF]$/.test(a.term||''))later.add('noIns');
 /* 3 · payment */
 const payOK=X.pays.includes(a.pay),hard=c.profile==='good'&&a.pay==='cia';add('pay','pay','pay',payOK?13:hard?5:0,13,payOK,{got:a.pay,want:X.pays,hard});if(!payOK&&!hard)later.add('riskyPay');
 /* 4 · counter-offer */
 /* the maximum discount: rounded down (offering it must never break the floor); computed on the right quote or,
    without a second penalty, on the student's own quote and product price */
 add('counter','cls','class',a.cls==='counter'?3:0,3,a.cls==='counter',{got:a.cls});
 const md=pct(a.maxD),rawOwn=Number.isFinite(oq)&&oq>0&&Number.isFinite(oe)?Math.max(0,(oe-X.floorPrice)/oq*100):NaN;
 const mdOk=Number.isFinite(md)&&((md>=X.maxD-.15&&md<=X.maxDraw+1e-6)||(Number.isFinite(rawOwn)&&md>=Math.floor(rawOwn*10)/10-.15&&md<=rawOwn+1e-6));add('counter','maxD','floor',mdOk?8:0,8,mdOk,{got:a.maxD,want:X.maxD});
 const m0=a.mail||{};let decOk=X.decs.includes(a.dec)&&(a.dec==='reject'||!!m0.cond&&m0.cond!=='none');const od=pct(a.offerD);
 if(a.dec==='partial')decOk=decOk&&Number.isFinite(od)&&od>0&&od<=X.maxDraw+1e-6&&(c.counter.kind==='above'||od<c.counter.d);
 add('counter','dec','counter',decOk?7:0,7,decOk,{...(!decOk&&decWhy(a,c)?{why:decWhy(a,c)}:{}),got:a.dec,want:X.decs,od:a.offerD,over:a.dec==='partial'&&c.counter.kind==='inside'&&od>=c.counter.d});
 const floorBroken=(a.dec==='grant'||a.dec==='accept')&&c.counter.kind==='above'||(a.dec==='partial'&&Number.isFinite(od)&&od>X.maxDraw+1e-6);if(floorBroken){miss.add('floor');later.add('floor')}
 /* the reply: position 2, a condition that fits the payment term 1, validity 1, tone 2, lead time 1, Incoterm explained 2 */
 const m=a.mail||{},need=!X.terms.includes(c.askTerm),bits=!m.pos?{}:{pos:m.pos===(a.dec==='accept'?'grant':a.dec),cond:a.dec==='reject'?!m.cond||m.cond==='none':condOk(m.cond,a.pay),valid:m.valid==='30',
  tone:m.tone==='polite',lead:days(m.lead)===c.lead,fix:!need||fixOk(c,m,a.term),reason:!need||m.reason==='right',own:ownOk(c,a,m)};
 /* a rude reply is worth nothing, whatever else it says (an insult in the own sentence is rude too) */
 const W={pos:1,own:1,cond:1,valid:1,tone:2,lead:1,fix:1,reason:1},rude=m.tone==='blunt'||rudeOwn(m),mailPts=rude?0:Object.entries(bits).reduce((x,[k,ok])=>x+(ok?W[k]:0),0);
 add('counter','mail','mail',mailPts,9,mailPts===9,{need,m,bits,rude,slots:ownCheck(c,{...a,dec:a.dec||X.dec,offerD:a.dec?a.offerD:X.maxD},m,condOk)});
 /* 5 · pro forma */
 const total=agreed(c,a.dec,a.offerD,X.quote),tot=num(a.piTotal),own=Number.isFinite(oq)&&oq>0?near(oq,X.quote,1)?total:agreed(c,a.dec,a.offerD,oq):NaN;
 /* the pro forma is right with the right quote, or consistent with the student's own quote (no second penalty) */
 const un=num(a.piUnit),apart=(c.want==='origin'?0:X.freight)+(c.want==='insured'?X.premium:0),ownFin=Number.isFinite(own),sameT=w=>near(tot,w,1)||near(tot,c.qty*r2(w/c.qty),.011),sameU=w=>near(un,r2(w/c.qty),.011);
 /* a pro forma that fits neither is compared with what the student quoted: that is the price the buyer accepted (unless it
    does not even cover the freight it includes) */
 const base=sameT(total)?total:ownFin&&sameT(own)?own:sameU(total)?total:ownFin&&(sameU(own)||own>apart)?own:total,qOk=num(a.piQty)===c.qty,unOk=near(un,r2(base/c.qty),.011);
 /* a real pro forma: total = quantity × unit price (rounded to cents), or the agreed total within USD 1 */
 const toOk=near(tot,base,1)||(unOk&&near(tot,r2(c.qty*un),.011));
 /* a unit price or a total more than 10 % away from the deal: the buyer would pay that figure */
 const far=(g,w)=>Number.isFinite(g)&&Math.abs(g-w)>w*.1,piFar=far(tot,base)||far(un,base/c.qty);
 const pvOk=qOk&&toOk&&unOk;add('pi','piVals','pi',(qOk?3:0)+(toOk?4:0)+(unOk?3:0),10,pvOk,{qOk,toOk,unOk,total:base,far:piFar}); if(!pvOk)later.add('piDiff');if(!qOk&&num(a.piQty)>0)later.add('piBox');
 const nd=a.piValid?daysBetween(c.base,a.piValid):NaN,inPol=Number.isFinite(nd)&&nd>0&&nd<=POLICY2.validity,clash=inPol&&(a.mail||{}).valid==='30'&&a.piValid!==c.valid,vOk=inPol&&!clash;add('pi','piValid','valid',vOk?3:0,3,vOk,{days:nd,clash});if(!vOk)later.add(clash?'piDiff':Number.isFinite(nd)&&nd>POLICY2.validity?'longValid':'noValid');
 const ppOk=!!a.piPay&&a.piPay===a.pay;add('pi','piPay','pi',ppOk?3:0,3,ppOk);if(!ppOk)later.add('piDiff');
 const ldOk=days(a.piLead)===c.lead;add('pi','piLead','lead',ldOk?2:0,2,ldOk,{got:a.piLead,want:c.lead});if(!ldOk)later.add('piDiff');
 const score=Math.round(Object.values(parts).reduce((x,y)=>x+y,0));
 const res=outcome(c,a);
 /* errors that no total can hide behind «excellent» */
 const serious=!tOk||floorBroken||rude||low||piFar;
 /* the real deal: the price the student quoted and the buyer accepted (the right one when the pro forma carries it, or when
    the quote does not cover its own freight). The buyer's purchase order of stage 4 is written with it, and only when the pro
    forma differs (pf.bad). Freight and insurance only when the price carries them. */
 const viable=base>apart,dealT=viable?base:total;if(!viable)later.add('piDiff');
 const dealPlace=pOk?a.place:pWant,deal={term:tOk?a.term:X.term,total:dealT,unitPrice:r2(dealT/c.qty),qty:c.qty,lead:c.lead,valid:clash?c.valid:a.piValid||null,pay:a.pay||(X.pays.includes(a.piPay)?a.piPay:X.pay),freight:c.want==='origin'?0:X.freight,premium:c.want==='insured'?X.premium:0,
  place:dealPlace==='dest'?c.destPlace:dealPlace==='farm'?`Our plant, ${PRODUCTS2[c.product].origin[0]}`:c.portName};
 /* the pro forma exactly as it was written (null = left blank) and which of its data do not match the deal */
 const typed=v=>Number.isFinite(v)?v:null,pf={qty:typed(num(a.piQty)),unit:typed(un),total:typed(tot),valid:a.piValid||null,pay:a.piPay||null,lead:typed(days(a.piLead)),
  bad:[['qty',!qOk],['unit',!unOk||!viable],['total',!toOk||!viable],['valid',clash],['pay',!ppOk],['lead',!ldOk]].filter(x=>x[1]).map(x=>x[0])};
 const handoff={stage:2,agreed:deal,pf,port:c.port,piPay:a.piPay||null,piQty:num(a.piQty)>0?num(a.piQty):null,profit:res.profit,buyerQty:res.qty,lead:c.lead,piLead:days(a.piLead)>0?days(a.piLead):null,floorOk:!floorBroken,po:c.po||null,unitPrice:Number.isFinite(un)?un:null,freight:X.freight,premium:/CIP|CIF/.test(a.term||'')?X.premium:0,placeTxt:a.placeTxt||'',cond:(a.mail||{}).cond||null,hs:c.hs||PRODUCTS2[c.product].hs,currency:'USD',origin:'Colombia',market:c.dest,product:c.product,qty:c.qty,unit:PRODUCTS2[c.product].unit,mode:c.mode,term:a.term,place:a.place,destPlace:c.destPlace,dest:c.dest,buyer:c.buyer,total:Number.isFinite(tot)?tot:dealT,pay:a.pay,ship:c.ship,valid:a.piValid,termOk:tOk,insOk:c.want!=='insured'||items.find(i=>i.id==='cip').ok||!cipLow,payOk:payOK,priceOk:!low,piOk:pvOk&&ppOk};
 return {score,max:100,parts,items,miss:[...miss],later:[...later],exp:X,handoff,serious,carried}}

/* what the buyer does with the final offer and what the sale earns (game estimate, the rule is shown before deciding):
   the whole order if the discount given reaches the share this profile needs; three quarters if it is less; with no
   discount, half, or nothing when they asked for LEAVE2 % or more */
export function outcome(c,a){const asked=c.counter.d,need=r2(asked*KEEP2[c.profile]),off=a.dec==='grant'||a.dec==='accept'?asked:a.dec==='partial'?Math.max(0,pct(a.offerD)||0):0;
 let share=off>=need-1e-9?1:off>0?.75:asked>=LEAVE2?0:.5;const rude=(a.mail||{}).tone==='blunt'||rudeOwn(a.mail),hard=c.profile==='good'&&a.pay==='cia';
 if(hard)share=Math.min(share,.75);if(rude)share=share>=1?.5:0;const qty=Math.round(c.qty*share),X=prices(c,a.term);
 const atPlant=a.term==='FCA'&&a.place==='farm'&&c.want==='origin',own=ownQuote(c,a),q=Number.isFinite(own)&&own>0?own:atPlant?r2(X.exw+c.export):X.quote;
 const typed=num(a.piTotal),total=Number.isFinite(typed)&&typed>0?typed:agreed(c,a.dec,a.offerD,q),sales=r2(total/c.qty*qty);
 let cost=0;if(qty){const P=prices({...c,qty},a.term),ins=c.want==='insured'?r2(sales*1.1*X.insRate/100):0;
  cost=r2(P.cost+(atPlant?0:c.inland)+c.export+(c.want==='origin'?0:P.thc+P.freight)+ins)}
 return {rude,hard,asked,off,need,share,qty,sales,cost,profit:r2(sales-cost)}}

export const modeWord=(c,es)=>c.mode==='air'?(es?'avión':'air'):es?'barco':'sea';
/* everything right, for tests and the class solution */
export function perfect2(c,elang){const X=expected2(c),a=emptyAns2(elang),f=n=>n.toFixed(2);
 Object.assign(a,{term:X.term,place:X.place,exw:f(X.exw),fca:f(X.first),frt:f(X.freight),cpt:f(X.cpt),cip:f(X.cip),pay:X.pay,maxD:X.maxD.toFixed(1),dec:X.dec,offerD:X.dec==='partial'?X.maxD.toFixed(1):''});
 a.cls='counter';
 /* the Incoterm is only corrected when the buyer asked for one that does not fit */
 a.mail={greet:0,...(X.terms.includes(c.askTerm)?{}:{term:'fix',reason:'right',tMode:modeWord(c,elang==='es'),tRule:X.term,tAsk:c.askTerm}),tone:'polite',lead:String(c.lead),pos:X.dec,cond:X.dec==='reject'?'none':X.pay==='cia'?'adv':'vol',valid:'30'};
 Object.assign(a.mail,slotsFor(c,a,a.mail,elang==='es'));
 const tot=agreed(c,a.dec,a.offerD,X.quote),unit=r2(tot/c.qty);Object.assign(a,{piQty:String(c.qty),piTotal:f(r2(unit*c.qty)),piUnit:f(unit),piValid:c.valid,piPay:X.pay,piLead:String(c.lead)});return a}

/* result code product tag */
export const prOf2=c=>c.product;
export {daysBetween,addDays};
