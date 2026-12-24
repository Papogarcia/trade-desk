/* core/rules.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {emit} from './events.js';
import {recordDecision} from '../platform/tracking.js';
import {m0,m1,m2} from './util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {APT,EVENTS} from '../data/trade.js';
import {save} from './state.js';
import {render} from '../ui/router.js';
import {addXP,unlockTerms} from './progress.js';
import {noteMiss} from '../ui/views/review.js';
import {moodAfter} from './mood.js';
/* Califica un paquete del nivel 1. Función pura: no toca el estado, la pantalla ni el sonido.
   c: el caso; flags: campos marcados; dec: 'approve' o 'reject';
   o: {evPay (multiplicador del evento del día), qm (multiplicador del cupo), mood, urgentInTime}. */
export function gradeCase(c,flags,dec,o){const fl=flags||[],qm=o.qm||1;
 const errF=new Set(c.errors.flatMap(e=>e.f));
 const found=c.errors.filter(e=>e.f.some(f=>fl.includes(f)));
 const falseF=fl.filter(f=>!errF.has(f));
 const hasErr=c.errors.length>0,wrongReason=dec==='reject'&&hasErr&&!found.length;
 let pts,ok;
 if(!hasErr){ok=dec==='approve';pts=ok?25:0}
 else if(dec==='approve'){ok=false;pts=0}
 else if(wrongReason){ok=false;pts=0}
 else{ok=true;pts=20+found.length*15}
 pts-=falseF.length*5;
 const perfect=ok&&found.length===c.errors.length&&!falseF.length;
 if(perfect&&hasErr)pts+=10;pts=Math.max(0,pts);if(o.mood>=2)pts=Math.round(pts*1.1);
 let pay=0;const parts=[],ledger={ok:0,perfect:0,cit:0,bonus:0};
 if(ok){const share=hasErr?found.length/c.errors.length:1,v=Math.round(12*o.evPay*qm*share);pay+=v;ledger.ok+=v;parts.push('+$'+v+(share<1?' ('+found.length+'/'+c.errors.length+')':''))}
 else{pay-=5;ledger.cit+=5;parts.push(wrongReason?L('-$5 citation: wrong reason','-$5 multa: motivo equivocado'):L('-$5 citation','-$5 multa'))}
 if(falseF.length){const v=2*falseF.length;pay-=v;ledger.cit+=v;parts.push(L(`-$${v} false flags`,`-$${v} marcas falsas`))}
 if(perfect){const v=Math.round(5*o.evPay*qm);pay+=v;ledger.perfect+=v;parts.push('+$'+v+' '+L('perfect','perfecto'))}
 if(c.urgent&&ok&&o.urgentInTime){pay+=10;ledger.bonus+=10;parts.push('+$10 '+L('urgent','urgente'))}
 return {ok,perfect,pts,pay,parts,ledger,found,falseF,wrongReason}}
/* Aplica la calificación a la partida y actualiza la pantalla. */
export function decide(dec){
 const s=store.S.cur,c=s.cases[s.i],E=EVENTS[s.ev];
 const g=gradeCase(c,s.flags,dec,{evPay:E.pay,qm:s.qm||1,mood:store.S.mood,urgentInTime:s.time-s.urgentStart<=90});
 const {ok,perfect,pts,pay,parts,found,falseF,wrongReason}=g;
 for(const k of ['ok','perfect','cit','bonus'])s.ledger[k]+=g.ledger[k];
 s.ledger.pay+=pay;store.S.cash=Math.max(0,store.S.cash+pay);
 c.errors.filter(e=>!found.includes(e)).forEach(e=>noteMiss(e.id));
 if(ok&&dec==='reject')found.forEach(e=>{store.S.byType[e.id]=(store.S.byType[e.id]||0)+1;store.S.found++});
 c.errors.forEach(e=>unlockTerms([e.term]));if(!ok)unlockTerms(['citation']);
 store.S.cases++;addXP(pts);if(!c.tut)recordDecision(1,ok,perfect,c.errors.filter(e=>!found.includes(e)).map(e=>e.id));
 s.res[s.i]={ok,perfect,pts,pay,parts,dec,found:found.map(e=>e.id),falseF,wrongReason};if(!c.tut)try{moodAfter(s.res[s.i])}catch(_){}
 emit('case:decided',{ok,perfect,level:1});
 s.phase='feedback';save();ok?(perfect?A.good():A.coin()):A.bad();
 render();window.scrollTo(0,0);
}


export function whyOk(c,id){
 const m=id.match(/\.l(\d+)\./),Lr=m?c.lines[+m[1]]:null,k=id.replace(/\.l\d+\./,'.l.');
 const sumB=c.lines.map(l=>m0(l.boxes)).join(' + '),sumS=c.lines.map(l=>m0(l.stems)).join(' + '),sumA=c.lines.map(l=>m2(l.amt)).join(' + ');
 const b=c.p.box,ins=c.ins?' + insurance '+m2(c.ins):'',insE=c.ins?' + seguro '+m2(c.ins):'';
 const W={
 'inv.exporter':()=>L(`The exporter in the order summary is ${c.ex.n}. Same name.`,`El exportador del order summary es ${c.ex.n}. Mismo nombre.`),
 'inv.consignee':()=>L(`The customer in the order summary is ${c.im.n}. Same name.`,`El cliente del order summary es ${c.im.n}. Mismo nombre.`),
 'inv.incoterm':()=>L(`The order says ${c.incText}. ${c.inc} is valid for air freight.`,`El pedido dice ${c.incText}. ${c.inc} sirve para carga aérea.`),
 'inv.route':()=>L(`Air shipment from ${c.ex.apt} to ${c.im.apt}, as in the order.`,`Envío aéreo de ${c.ex.apt} a ${c.im.apt}, como en el pedido.`),
 'inv.l.hs':()=>L(`${c.p.hs} is the HS code for this product.`,`${c.p.hs} es el código HS de este producto.`),
 'inv.l.boxes':()=>L(`${Lr.v}: ${Lr.boxes} boxes, as in the order.`,`${Lr.v}: ${Lr.boxes} cajas, como en el pedido.`),
 'inv.l.stems':()=>L(`${Lr.boxes} boxes x ${c.p.per} stems = ${m0(Lr.stems)}.`,`${Lr.boxes} cajas x ${c.p.per} tallos = ${m0(Lr.stems)}.`),
 'inv.l.price':()=>L(`The order lists ${Lr.v} at USD ${Lr.price.toFixed(2)}.`,`El pedido pone ${Lr.v} a USD ${Lr.price.toFixed(2)}.`),
 'inv.l.amt':()=>`${m0(Lr.stems)} x ${Lr.price.toFixed(2)} = ${m2(Lr.amt)}.`,
 'inv.boxes':()=>`${sumB} = ${m0(c.boxes)}.`,'inv.stems':()=>`${sumS} = ${m0(c.stems)}.`,'inv.goods':()=>`${sumA} = ${m2(c.goods)}.`,
 'inv.freight':()=>c.inc==='FCA'?L('Under FCA the buyer pays the main freight, so it is not on the invoice.','En FCA el comprador paga el flete principal, por eso no va en la factura.'):`${m1(c.charge)} kg x ${c.rate.toFixed(2)} = ${m2(c.freight)}.`,
 'inv.ins':()=>c.inc==='CIP'?L(`Under CIP the seller insures at least 110% of the value: 0.4% of 110% of goods plus freight = ${m2(c.ins)}.`,`En CIP el vendedor asegura mínimo el 110 %: 0,4 % del 110 % de mercancía más flete = ${m2(c.ins)}.`):L(`Only CIP obliges the seller to buy insurance. This sale is ${c.inc}.`,`Solo CIP obliga al vendedor a comprar seguro. Esta venta es ${c.inc}.`),
 'inv.total':()=>c.inc==='FCA'?L(`Under FCA the total is the goods only: ${m2(c.goods)}.`,`En FCA el total es solo la mercancía: ${m2(c.goods)}.`):L(`Goods ${m2(c.goods)} + freight ${m2(c.freight)}${ins} = ${m2(c.total)}.`,`Mercancía ${m2(c.goods)} + flete ${m2(c.freight)}${insE} = ${m2(c.total)}.`),
 'pl.consignee':()=>L(`Same customer as the order: ${c.im.n}.`,`Mismo cliente del pedido: ${c.im.n}.`),
 'pl.dims':()=>L(`Same box as the order: ${b.L} x ${b.W} x ${b.H} cm.`,`Misma caja del pedido: ${b.L} x ${b.W} x ${b.H} cm.`),
 'pl.vol':()=>`${b.L} x ${b.W} x ${b.H} / 6,000 = ${m2(c.volBox)} kg.`,
 'pl.l.boxes':()=>L(`${Lr.v}: ${Lr.boxes} boxes, as in the order.`,`${Lr.v}: ${Lr.boxes} cajas, como en el pedido.`),
 'pl.l.stems':()=>L(`${Lr.boxes} boxes x ${c.p.per} stems = ${m0(Lr.stems)}.`,`${Lr.boxes} cajas x ${c.p.per} tallos = ${m0(Lr.stems)}.`),
 'pl.l.net':()=>`${Lr.boxes} x ${b.net} kg = ${m1(Lr.net)} kg.`,'pl.l.gross':()=>`${Lr.boxes} x ${b.gross} kg = ${m1(Lr.gross)} kg.`,
 'pl.boxes':()=>`${sumB} = ${m0(c.boxes)}.`,'pl.stems':()=>`${sumS} = ${m0(c.stems)}.`,
 'pl.net':()=>`${c.boxes} x ${b.net} kg = ${m1(c.net)} kg.`,'pl.gross':()=>`${c.boxes} x ${b.gross} kg = ${m1(c.gross)} kg.`,
 'awb.shipper':()=>L(`The shipper is the exporter, ${c.ex.n}.`,`El remitente es el exportador, ${c.ex.n}.`),
 'awb.consignee':()=>L(`The consignee is the buyer, ${c.im.n}.`,`El consignatario es el comprador, ${c.im.n}.`),
 'awb.from':()=>L(`The exporter ships from ${APT[c.ex.apt]}.`,`El exportador despacha desde ${APT[c.ex.apt]}.`),
 'awb.to':()=>L(`The buyer receives in ${APT[c.im.apt]}.`,`El comprador recibe en ${APT[c.im.apt]}.`),
 'awb.pp':()=>c.inc==='FCA'?L('Under FCA the buyer pays the freight: collect (CC).','En FCA el comprador paga el flete: al cobro (CC).'):L(`Under ${c.inc} the seller pays the freight: prepaid (PP).`,`En ${c.inc} el vendedor paga el flete: prepagado (PP).`),
 'awb.pieces':()=>L(`One piece per box: ${m0(c.boxes)} boxes.`,`Una pieza por caja: ${m0(c.boxes)} cajas.`),
 'awb.gross':()=>`${c.boxes} x ${b.gross} kg = ${m1(c.gross)} kg.`,
 'awb.charge':()=>L(`Higher of gross ${m1(c.gross)} and volumetric ${m1(c.vol)} kg rounded up to the next 0.5 kg = ${m1(c.charge)} kg.`,`El mayor entre bruto ${m1(c.gross)} y volumétrico ${m1(c.vol)} kg, redondeado al siguiente 0,5 kg = ${m1(c.charge)} kg.`),
 'awb.rate':()=>L(`The order rate is USD ${c.rate.toFixed(2)}/kg.`,`La tarifa del pedido es USD ${c.rate.toFixed(2)}/kg.`),
 'awb.total':()=>`${m1(c.charge)} kg x ${c.rate.toFixed(2)} = ${m2(c.freight)}.`,
 'awb.hs':()=>L(`${c.p.hs} is the code for this product.`,`${c.p.hs} es el código de este producto.`),
 'awb.dvc':()=>L(`It equals the invoice total, ${m2(c.total)}.`,`Es igual al total de la factura, ${m2(c.total)}.`),
 'dex.exporter':()=>L(`The exporter from the order, NIT ${c.ex.nit}.`,`El exportador del pedido, NIT ${c.ex.nit}.`),
 'dex.hs':()=>L(`Colombian 10-digit code ${c.p.hs10}; its first 6 digits are ${c.p.hs}.`,`Código colombiano de 10 dígitos ${c.p.hs10}; los primeros 6 son ${c.p.hs}.`),
 'dex.dest':()=>L('The buyer is in the United States.','El comprador está en Estados Unidos.'),
 'dex.mode':()=>L('Air shipment; 4 is the code for air.','Envío aéreo; 4 es el código de aéreo.'),
 'dex.boxes':()=>L(`${m0(c.boxes)} boxes, as on the packing list.`,`${m0(c.boxes)} cajas, como en la lista de empaque.`),
 'dex.net':()=>`${c.boxes} x ${b.net} kg = ${m1(c.net)} kg.`,'dex.gross':()=>`${c.boxes} x ${b.gross} kg = ${m1(c.gross)} kg.`,
 'dex.fob':()=>c.inc==='FCA'?L(`Under FCA there is no freight or insurance on the invoice, so FOB = goods: ${m2(c.goods)}.`,`En FCA no hay flete ni seguro en la factura, así que FOB = mercancía: ${m2(c.goods)}.`):L(`${m2(c.total)} - freight ${m2(c.freight)}${c.ins?' - insurance '+m2(c.ins):''} = ${m2(c.goods)}.`,`${m2(c.total)} - flete ${m2(c.freight)}${c.ins?' - seguro '+m2(c.ins):''} = ${m2(c.goods)}.`),
 'dex.awb':()=>L(`Matches AWB ${c.awb}.`,`Coincide con la guía ${c.awb}.`),'dex.inv':()=>L(`Matches invoice ${c.inv}.`,`Coincide con la factura ${c.inv}.`)
 };
 try{return W[k]?W[k]():L('It matches the order summary.','Coincide con el order summary.')}catch(e){return L('It matches the order summary.','Coincide con el order summary.')}
}
