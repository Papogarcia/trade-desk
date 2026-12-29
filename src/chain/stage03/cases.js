/* Cadena exportadora · Etapa 3 — casos: el pedido que llega de la etapa 2 (o uno de práctica), la instrucción del
   agente de carga, las estibas que ofrece el proveedor (con sus marcas para revisar) y el informe del inspector. */
import {PRODUCTS2,DESTS2,BUYERS2,PACK3,PALLETS3,MAXH3,AQLS3,DEFECTS3,boxOf,planFor} from './data.js';
import {rng,addDays} from '../stage0/cases.js';
import {buyerFits} from '../stage02/data.js';
export const FIX3='2027-01-13';
const r2=n=>Math.round(n*100)/100;

/* the pallet plan for a box on a base, with the maximum height */
export function plan(c){const [L,W,H]=boxOf(c.product),pl=PALLETS3[c.pallet||'wood'],[BL,BW]=pl.base;
 const o1=Math.floor(BL/L)*Math.floor(BW/W),o2=Math.floor(BL/W)*Math.floor(BW/L),perLayer=Math.max(o1,o2);
 const layers=Math.floor((c.maxH-pl.h)/H),perPallet=perLayer*layers,pallets=Math.ceil(c.qty/perPallet);
 const gross=PRODUCTS2[c.product].kg,full=r2(perPallet*gross+pl.tare);
 const totNet=r2(c.qty*PACK3[c.product].net),totGross=r2(c.qty*gross+pallets*pl.tare);
 return {o1,o2,perLayer,layers,perPallet,pallets,full,totNet,totGross,height:pl.h+layers*H,box:[L,W,H]}}

/* the plan with any pallet type: used to grade the plan against the pallet the student chose */
export const planWith=(c,pal)=>plan({...c,pallet:pal});

/* the cheapest pallet that complies, from the offers of the case */
export const okOffer=o=>!PALLETS3[o.type].needsMark||o.fault==='none';
export function bestOffer(c){return c.offers.filter(okOffer).sort((a,b)=>a.price-b.price)[0]}

/* the inspector's log: one line per defect found; some units carry two defects; minor defects do not count */
function inspection(r,c,pl){const fam=DEFECTS3[PACK3[c.product].defects],pick=a=>a[Math.floor(r()*a.length)];
 /* the true number of defective units: an accepted lot has any number from 0 to Ac (copying Ac from the table must not
    pay), «edge» is exactly Ac and a rejected lot has Re or one more */
 const kind=c.lotKind,d=kind==='accept'?Math.floor(r()*(pl.ac+1)):kind==='edge'?pl.ac:pl.re+Math.floor(r()*2);
 const dd=Math.min(d,pl.n),units=new Set();while(units.size<dd)units.add(1+Math.floor(r()*pl.n));
 const minors=new Set();const nMin=Math.min(2+Math.floor(r()*3),pl.n-dd);while(minors.size<nMin){const u=1+Math.floor(r()*pl.n);if(!units.has(u))minors.add(u)}
 const log=[];[...units].forEach((u,i)=>{log.push({u,d:pick(fam.maj),maj:true});if(i%3===1)log.push({u,d:pick(fam.min),maj:false});if(i%4===2)log.push({u,d:pick(fam.maj),maj:true})});
 [...minors].forEach(u=>log.push({u,d:pick(fam.min),maj:false}));log.sort((a,b)=>a.u-b.u);
 return {defective:dd,log}}

/* pallet offers of the supplier: always at least one compliant option; prices vary per case (estimado del juego) */
/* by difficulty: first the faults seen at a glance, later the ones that need reading the mark */
const FAULTS=[['noMark','hand','sticker'],['noTreat','noCountry','hand','sticker','badCode','noMark'],['noTreat','noCountry','badCode','noTreat','hand']];
function offers(r,force,diff){const faults=FAULTS[Math.min(2,diff)],pick=a=>a[Math.floor(r()*a.length)];
 /* fictional suppliers: which one sells the faulty wood changes every case, so only the mark tells */
 const sups=['Estibas La Sabana S.A.S.','Maderas El Rincón','Estibas del Altiplano','Maderas Funza S.A.S.','Embalajes Tibitó'];
 const i1=Math.floor(r()*sups.length);let i2=Math.floor(r()*(sups.length-1));if(i2>=i1)i2++;
 const woodOk={id:'o1',type:'wood',fault:'none',sup:sups[i1],code:'CO-'+(1000+Math.floor(r()*8999))+'-HT',price:11+Math.floor(r()*9)};
 const woodBad={id:'o2',type:'wood',fault:force&&force.fault||pick(faults),sup:sups[i2],code:'CO-'+(1000+Math.floor(r()*8999)),price:0};
 /* the faulty wood is the cheapest offer only about half the time */
 woodBad.price=r()<.5?Math.max(7,woodOk.price-1-Math.floor(r()*4)):woodOk.price+1+Math.floor(r()*5);
 const ply={id:'o3',type:'ply',fault:'none',sup:'Aglomerados Andinos',price:16+Math.floor(r()*8)};
 const plastic={id:'o4',type:'plastic',fault:'none',sup:'Plastiestibas',price:24+Math.floor(r()*10)};
 /* sometimes the valid wood pallet is the cheapest, sometimes the presswood one */
 if(force&&force.cheap==='ply'||!force&&r()<.35)ply.price=Math.max(8,woodOk.price-1-Math.floor(r()*2));
 if(force&&force.cheap==='wood')ply.price=Math.max(ply.price,woodOk.price+2);
 if(force&&force.fault)woodBad.price=Math.max(7,woodOk.price-3);
 const list=[woodOk,woodBad,ply,plastic];for(let i=list.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 list.forEach((o,i)=>o.id='o'+(i+1));return list}

const ORDER=['rose','gulupa','physalis','cosmetic','coffee','candy','swim'];
export function genCase3(seed,idx,base,opt={}){const r=rng(seed*7919+idx*104729+3),pick=a=>a[Math.floor(r()*a.length)];
 const diff=opt.diff!=null?opt.diff:Math.min(3,Math.max(0,idx|0));
 const from=opt.from&&opt.from.stage===2&&PRODUCTS2[opt.from.product]?opt.from:null;
 const product=opt.product||(from?from.product:pick(ORDER)),p=PRODUCTS2[product],k=PACK3[product];
 /* a chain shipment that lost its buyer, destination or quantity (an old or damaged save) gets them from the usual buyer,
    as stage 4 does; what is fine stays as it came */
 const fDest=from&&Object.hasOwn(DESTS2,String(from.dest))?from.dest:null,fQty=from&&Number.isFinite(from.qty)&&Math.round(from.qty)>0?Math.round(from.qty):null;
 const bId=opt.buyer||(from?from.buyer:pick(BUYERS2.filter(b=>buyerFits(b,product))).id),buyer=BUYERS2.find(b=>b.id===bId)||from&&BUYERS2.find(b=>b.dest===fDest&&buyerFits(b,product))||BUYERS2[0],dest=fDest||buyer.dest;
 const mode=p.mode;
 let qty=opt.qty||fQty||(product==='coffee'?pick([250,275,300]):product==='candy'?pick([700,900,1100]):product==='rose'?pick([60,80,100,120]):product==='swim'||product==='cosmetic'?pick([30,40,50]):pick([200,250,300,400]));
 /* the inspection lot must fall in the plan table: the lot is the shipment, in inspection units */
 /* the inspection lot is the shipment in inspection units; the plan table covers 16 to 10,000 (a huge chain order is inspected in boxes) */
 let lot=qty*k.per;if(lot>10000&&!from){qty=Math.floor(10000/k.per);lot=qty*k.per}
 const iuBox=lot>10000;if(iuBox)lot=Math.min(10000,qty);
 const [h0,h1]=MAXH3[mode],maxH=opt.maxH||(h0+Math.round(r()*(h1-h0)/10)*10);
 const aqls=AQLS3.filter(a=>planFor(lot,a)),aql=opt.aql&&planFor(lot,opt.aql)?opt.aql:pick(aqls.includes('2.5')?['2.5','2.5','1.5','4.0'].filter(a=>aqls.includes(a)):aqls);
 const pl=planFor(lot,aql),lotKind=opt.lotKind||pick(diff===0?['accept','reject']:diff===1?['accept','accept','accept','edge','reject','reject']:['accept','accept','accept','edge','reject','reject','reject']);
 const c={diff,iuBox,ref:from&&from.po?from.po:`PO-2027-${String(410+idx*5+Math.floor(r()*4)).padStart(3,'0')}`,base,product,buyer:buyer.id,dest,mode,qty,lot,maxH,aql,lotKind,
  destPlace:fDest&&typeof from.destPlace==='string'&&from.destPlace?from.destPlace:(mode==='air'?DESTS2[dest].air:DESTS2[dest].sea),term:from?from.term:null,ship:from&&/^\d{4}-\d{2}-\d{2}$/.test(from.ship)?from.ship:addDays(base,mode==='air'?5:14),
  mark:buyer.co.split(/\s+/)[0].toUpperCase().replace(/[^A-Z]/g,'').slice(0,8)+'/'+(dest.toUpperCase()),fromChain:!!from};
 if(from&&(!fDest||!fQty||!BUYERS2.some(b=>b.id===from.buyer)))c.patched=true;
 c.offers=offers(r,opt.offers,diff);
 const ins=inspection(r,c,pl);c.defective=ins.defective;c.log=ins.log;c.plan=pl;
 if(from)c.pi={total:from.total,unitPrice:from.unitPrice,term:from.term,place:from.place,placeTxt:from.placeTxt,pay:from.pay,freight:from.freight,premium:from.premium,hs:from.hs,cond:from.cond,...(from.agreed?{agreed:from.agreed}:{}),...(from.piPay?{piPay:from.piPay}:{}),...(from.pf?{pf:from.pf}:{}),...(from.port?{port:from.port}:{})};
 if(from){c.carry={termOk:from.termOk!==false,priceOk:from.priceOk!==false,payOk:from.payOk!==false,insOk:from.insOk!==false,piOk:from.piOk!==false}}
 /* mistake of stage 2 in the full chain: the pro forma declared another number of boxes and the buyer repeats it */
 if(from&&(opt.inherit||[]).includes('piBox')&&Number.isFinite(from.piQty)&&from.piQty>0&&from.piQty!==qty)c.piQty=from.piQty;
 /* halfway through, the forwarder lowers the maximum height by one box (game estimate): the plan has to be redone */
 const u=rng(seed*613+idx*29+11),H=boxOf(product)[2];
 if(opt.event!==false&&diff>=1&&(opt.event||u()<(diff===1?.5:.75))&&Math.floor((maxH-H-15)/H)>=1)c.event={k:'height',maxH:maxH-H};
 return c}

/* the maximum height that rules: the new one once the student has received the change */
export const maxHOf=(c,a)=>a&&a.ev&&c.event?c.event.maxH:c.maxH;

/* the guided case of the first day and the class demo: fixed numbers */
export function tourCase3(){return genCase3(20270113,0,FIX3,{product:'physalis',buyer:'b4',qty:200,maxH:150,aql:'2.5',lotKind:'edge',event:false,offers:{fault:'noTreat',cheap:'wood'}})}
export function demoCase3(){return genCase3(20270114,1,FIX3,{product:'cosmetic',buyer:'b1',qty:40,maxH:160,aql:'2.5',lotKind:'reject',event:false,offers:{fault:'hand',cheap:'ply'}})}
