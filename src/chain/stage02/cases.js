/* Cadena exportadora · Etapa 2 — el generador de casos (con semilla): un comprador ficticio pide cotización de un
   producto variado, por avión o por barco, con un precio en origen, flete pagado o flete y seguro pagados; trae un
   perfil de crédito, pide una forma de pago y luego responde con una contraoferta de descuento.
   Tarifas, gastos y primas son estimados del juego, de orden realista. En modo cadena toma el envío de la etapa 1. */
import {rng,addDays} from '../stage0/cases.js';
import {PRODUCTS2,PROD_ORDER2,BUYERS2,DESTS2,ORIGIN_PLACES,POLICY2} from './data.js';

const r2=n=>Math.round(n*100)/100;
export const chargeable=(p,n)=>{const vol=p.box?p.box[0]*p.box[1]*p.box[2]/6000:0,g=p.kg*n,v=vol*n;return {gross:r2(g),vol:r2(v),kg:Math.ceil(Math.max(g,v)*2)/2}};

/* everything the right answer needs, computed from the case */
export function prices(c){const p=PRODUCTS2[c.product],m=POLICY2.targetM/100,cost=r2(c.costBox*c.qty);
 const exw=r2(cost/(1-m)),fca=r2(exw+c.inland+c.export);
 const ch=p.mode==='air'?chargeable(p,c.qty):null,freight=p.mode==='air'?r2(Math.max(c.minCharge,ch.kg*c.rate)):r2(c.containers*c.rate);
 const cpt=r2(fca+freight),insRate=c.mode==='sea'?c.insC:c.insA,cip=r2(cpt/(1-1.1*insRate/100)),premium=r2(cip-cpt);
 const quote=c.want==='origin'?fca:c.want==='freight'?cpt:cip;
 /* the biggest discount on the quoted total that keeps the minimum margin on the product */
 const floorPrice=cost/(1-POLICY2.minM/100),maxD=Math.max(0,(exw-floorPrice)/quote*100);
 return {cost,exw,fca,freight,ch,cpt,cip,premium,insRate,quote,maxD:Math.floor(maxD*10)/10,floorPrice:r2(floorPrice)}}

export function genCase2(seed,idx,base,opt={}){const r=rng(seed*7919+idx*31+17),pick=a=>a[Math.floor(r()*a.length)],between=(a,b)=>a+r()*(b-a);
 /* stage 1 («Antes de exportar») keeps its old internal code 0 in its handoff */
 const from=opt.from&&opt.from.stage===0&&opt.from.product?opt.from:null;
 let product=opt.product||(from?(PRODUCTS2[from.product]?from.product:'rose'):pick(PROD_ORDER2));const p=PRODUCTS2[product];
 let buyer=opt.buyer?BUYERS2.find(b=>b.id===opt.buyer):pick(BUYERS2);if(from)buyer=BUYERS2.find(b=>b.id==='b6');
 const dest=buyer.dest,mode=p.mode;
 const want=opt.want||(idx<1?'origin':pick(['origin','origin','freight','insured']));
 const profile=opt.profile||(idx<1?'good':pick(['newb','good','late','good']));
 const qty=opt.qty||(mode==='sea'?(product==='coffee'?pick([250,275,300]):pick([900,1100,1300])):pick(product==='rose'?[60,80,100,120]:product==='swim'||product==='cosmetic'?[30,40,50]:[200,250,300,400]));
 const costBox=opt.costBox||Math.round(between(p.cost[0],p.cost[1])*100)/100;
 const inland=Math.round(mode==='air'?between(120,260):between(650,900));
 const exp=Math.round(mode==='air'?between(180,320):between(420,620));
 const rate=mode==='air'?Math.round(between(dest==='us'?1.55:dest==='jp'?4.2:2.6,dest==='us'?2.1:dest==='jp'?5.1:3.4)*100)/100:Math.round(between(1800,3400)/10)*10;
 const askTerm=opt.askTerm||(mode==='air'&&want==='origin'&&r()<.75?'FOB':want==='origin'?(mode==='air'?'FCA':'FOB'):want==='freight'?(mode==='air'?'CFR':'CFR'):(mode==='air'?'CIF':'CIF'));
 const askPay=pick(['oa60','oa90','oa30']);
 const seaPort=pick(ORIGIN_PLACES.sea);
 const c={ref:`RFQ-2027-${String(301+idx*7+Math.floor(r()*6)).padStart(3,'0')}`,base,product,buyer:buyer.id,dest,mode,want,profile,qty,costBox,inland,export:exp,rate,minCharge:mode==='air'?pick([85,95,110]):0,containers:mode==='sea'?1:0,
  insA:Math.round(between(.32,.48)*100)/100,insC:Math.round(between(.16,.24)*100)/100,askTerm,askPay,port:mode==='sea'?seaPort.id:'bog',portName:mode==='sea'?seaPort.name:ORIGIN_PLACES.air.name,
  destPlace:mode==='air'?DESTS2[dest].air:DESTS2[dest].sea,ship:addDays(base,mode==='air'?pick([10,12,14]):pick([21,25,28])),fromStage1:!!from};
 const P=prices(c);
 /* the counter-offer: one of three kinds of discount request, sized against the maximum the policy allows */
 const kind=opt.counter||(idx<1?'inside':pick(['inside','above','inside','above']));
 let d=kind==='inside'?Math.max(1,Math.floor(P.maxD*between(.35,.8))):Math.ceil(P.maxD+between(1.5,4));if(d<1)d=1;
 if(kind==='inside'&&d>P.maxD)d=Math.max(.5,Math.floor(P.maxD));
 c.counter={kind:d<=P.maxD?'inside':'above',d};
 c.valid=addDays(base,POLICY2.validity);
 return c}

/* fixed cases for the induction and for the class solution */
export const FIX2='2027-01-11';
export function tourCase2(){return genCase2(20270111,0,FIX2,{product:'gulupa',buyer:'b2',want:'origin',profile:'good',qty:250,costBox:10.4,counter:'inside',askTerm:'FOB'})}
export function demoCase2(){return genCase2(20270112,3,FIX2,{product:'rose',buyer:'b3',want:'insured',profile:'newb',qty:80,costBox:41.5,counter:'above'})}
