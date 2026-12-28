/* Cadena exportadora · Etapa 2 — el generador de casos (con semilla): un comprador ficticio pide cotización de un
   producto variado, por avión o por barco, con un precio en origen, flete pagado o flete y seguro pagados; trae un
   perfil de crédito, pide una forma de pago y luego responde con una contraoferta de descuento.
   Tarifas, gastos y primas son estimados del juego, de orden realista. En modo cadena toma el envío de la etapa 1. */
import {rng,addDays,daysBetween} from '../stage0/cases.js';
import {PRODUCTS2,PROD_ORDER2,BUYERS2,DESTS2,ORIGIN_PLACES,POLICY2,buyerFits} from './data.js';

const r2=n=>Math.round(n*100)/100;
export const chargeable=(p,n)=>{const vol=p.box?p.box[0]*p.box[1]*p.box[2]/6000:0,g=p.kg*n,v=vol*n;return {gross:r2(g),vol:r2(v),kg:Math.ceil(Math.max(g,v)*2)/2}};

/* a fixed shuffled order per case, so no list of choices has a telling order */
export function shuf(c,salt,arr){const r=rng([...String(c.ref)+salt+c.qty+c.costBox].reduce((x,ch)=>(x*31+ch.charCodeAt(0))>>>0,7)%2147483000),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
/* practice goes up step by step: 1 air at origin with a good payer; 2 freight; 3 insurance with volumetric weight;
   4 by sea; from then on anything, including a discount request above the limit */
const LEVEL={0:['rose','gulupa','physalis'],1:['rose','gulupa','physalis','cosmetic'],2:['cosmetic','swim'],3:['coffee','candy']};

/* everything the right answer needs, computed from the case. The rule chosen matters by sea: FOB adds the loading
   at the origin terminal (THC) that FCA leaves to the buyer, and CIP insures with clauses (A) while CIF needs (C). */
export const SHIP_TERMS=['FOB','CFR','CIF','FAS'];
export function prices(c,term){const p=PRODUCTS2[c.product],m=POLICY2.targetM/100,cost=r2(c.costBox*c.qty);
 const exw=r2(cost/(1-m)),fca=r2(exw+c.inland+c.export),thc=c.mode==='sea'?(c.thc||0):0,fob=r2(fca+thc);
 const ch=p.mode==='air'?chargeable(p,c.qty):null,freight=p.mode==='air'?r2(Math.max(c.minCharge,ch.kg*c.rate)):r2(c.containers*c.rate);
 /* by sea the carrier's freight is paid from the ship's rail: CPT and CFR both carry the terminal loading */
 const cpt=r2((c.mode==='sea'?fob:fca)+freight);
 const t=term||(c.want==='insured'?'CIP':c.want==='freight'?'CPT':'FCA');
 const insRate=t==='CIF'?c.insC:c.insA,cip=r2(cpt/(1-1.1*insRate/100)),premium=r2(cip-cpt);
 const first=c.mode==='sea'&&t==='FOB'?fob:fca;
 const quote=c.want==='origin'?first:c.want==='freight'?cpt:cip;
 /* the biggest discount on the quoted total that keeps the minimum margin on the product (raw, and rounded down) */
 const floorPrice=cost/(1-POLICY2.minM/100),rawD=Math.max(0,(exw-floorPrice)/quote*100);
 return {cost,exw,fca,fob,thc,first,freight,ch,cpt,cip,premium,insRate,term:t,quote,maxDraw:rawD,maxD:Math.floor(rawD*10)/10,floorPrice:r2(floorPrice)}}

export function genCase2(seed,idx,base,opt={}){const r=rng(seed*7919+idx*31+17),pick=a=>a[Math.floor(r()*a.length)],between=(a,b)=>a+r()*(b-a);
 /* stage 1 («Antes de exportar») keeps its old internal code 0 in its handoff */
 const from=opt.from&&opt.from.stage===0&&opt.from.product?opt.from:null;
 const inh=Array.isArray(opt.inherit)?opt.inherit:[];
 let product=opt.product||(from?(PRODUCTS2[from.product]?from.product:PRODUCTS2['fl_'+from.product]?'fl_'+from.product:'rose'):pick(LEVEL[idx]||PROD_ORDER2));const p=PRODUCTS2[product];
 let buyer=opt.buyer?BUYERS2.find(b=>b.id===opt.buyer):pick(BUYERS2.filter(b=>buyerFits(b,product)));
 /* the same buyer, boxes, date and order as stage 1 (all its buyers are in Miami) */
 if(from)buyer=BUYERS2.find(b=>b.co===from.buyerCo)||BUYERS2.find(b=>b.id==='b6');
 const dest=buyer.dest,mode=p.mode;
 const want=opt.want||(idx<1?'origin':idx===1?'freight':idx===2?'insured':pick(['origin','origin','freight','insured']));
 const profile=opt.profile||(idx<1?'good':pick(['newb','good','late','good']));
 const qty=opt.qty||(from&&from.boxes?from.boxes:null)||(mode==='sea'?(product==='coffee'?pick([250,275]):pick([700,900,1100])):pick(product==='rose'?[60,80,100,120]:product==='swim'||product==='cosmetic'?[30,40,50]:[200,250,300,400]));
 const costBox=opt.costBox||Math.round(between(p.cost[0],p.cost[1])*100)/100;
 const inland=Math.round(mode==='air'?between(120,260):between(650,900));
 const exp=Math.round(mode==='air'?between(180,320):between(420,620));
 const rate=mode==='air'?Math.round(between(dest==='us'?1.55:dest==='jp'?4.2:2.6,dest==='us'?2.1:dest==='jp'?5.1:3.4)*100)/100:Math.round(between(product==='coffee'?1800:2900,product==='coffee'?3400:5200)/10)*10;
 /* container: coffee in a 20' (bags), candy cartons need a 40' (about 37–58 m³) — game estimate */
 const ctr=mode==='sea'?(product==='coffee'?'20':'40'):null,thc=mode==='sea'?Math.round(between(ctr==='20'?160:220,ctr==='20'?240:330)):0;
 /* buyers often ask for the sea rules out of habit, by air and in containers; sometimes they already ask the right one */
 const askTerm=opt.askTerm||(r()<.75?(want==='origin'?'FOB':want==='freight'?'CFR':'CIF'):(want==='origin'?'FCA':want==='freight'?'CPT':'CIP'));
 const askPay=pick(['oa60','oa90','oa30']);
 const seaPort=pick(ORIGIN_PLACES.sea);
 const c={ref:`RFQ-2027-${String(301+idx*7+Math.floor(r()*6)).padStart(3,'0')}`,base,product,buyer:buyer.id,dest,mode,want,profile,qty,costBox,inland,export:exp,rate,/* the minimum charge never applied to any order of this game: drawn (to keep the cases) and set to zero */
  minCharge:mode==='air'?(pick([85,95,110]),0):0,containers:mode==='sea'?1:0,ctr,thc,
  insA:Math.round(between(.32,.48)*100)/100,insC:Math.round(between(.16,.24)*100)/100,askTerm,askPay,port:mode==='sea'?seaPort.id:'bog',portName:mode==='sea'?seaPort.name:ORIGIN_PLACES.air.name,
  destPlace:mode==='air'?DESTS2[dest].air:DESTS2[dest].sea,market0:from&&from.market0?from.market0:null,ship:from&&from.ship?from.ship:addDays(base,mode==='air'?pick([10,12,14]):pick([21,25,28])),fromStage1:!!from,po:from&&from.ref?from.ref:null,hs:from&&String(from.hs||'').replace(/\D/g,'').length>=6?String(from.hs).trim():PRODUCTS2[product].hs};
 /* a shortfall in weekly capacity (stage 0) moves the shipment a week (game estimate) */
 if(inh.includes('cap'))c.ship=addDays(c.ship,7);
 c.lead=daysBetween(c.base,c.ship);
 /* from the second practice case on, a new rate arrives halfway through the work (game estimate): the forwarder
    changes the truck (price at origin) or the main freight (the rest). The case is graded with the rate in force. */
 if(idx>=1&&!('from' in opt)&&opt.update!==false){const u=rng(seed*613+idx*29+5),k=want==='origin'?'inland':'rate',old=c[k],v=old*(1.08+u()*.1);
  c[k]=k==='rate'&&mode==='air'?Math.round(v*100)/100:Math.round(v);c.upd={k,old}}
 const P=prices(c);
 /* the counter-offer: one of three kinds of discount request, sized against the maximum the policy allows */
 /* errors of earlier stages that move the buyer: they ask for more than the policy allows (game estimate) */
 c.why=inh.filter(k=>['tariff','mkt','resched'].includes(k));
 const kind=opt.counter||(c.why.length?'above':idx<3?'inside':pick(['inside','above','inside','above']));
 let d=kind==='inside'?Math.max(1,Math.floor(P.maxD*between(.35,.8))):Math.ceil(P.maxD+between(1.5,4));if(d<1)d=1;
 if(kind==='inside'&&d>P.maxD)d=Math.max(.5,Math.floor(P.maxD));
 c.counter={kind:d<=P.maxD?'inside':'above',d};
 c.valid=addDays(base,POLICY2.validity);
 return c}

/* fixed cases for the induction and for the class solution */
export const FIX2='2027-01-11';
export function tourCase2(){return genCase2(20270111,0,FIX2,{product:'gulupa',buyer:'b2',want:'origin',profile:'good',qty:250,costBox:10.4,counter:'inside',askTerm:'FOB',update:false})}
export function demoCase2(){return genCase2(20270112,3,FIX2,{product:'rose',buyer:'b3',want:'insured',profile:'newb',qty:80,costBox:41.5,counter:'above',update:false})}
