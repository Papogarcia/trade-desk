/* core/cases.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {ch5,m0,m1,m2,pick,r1,r2,rnd,shuffle} from './util.js';
import {APT,EXPORTERS,IMPORTERS,PRODUCTS} from '../data/trade.js';
import {EASY_ERR} from '../ui/help.js';
/* ================= case generator ================= */
export function genCase(){
 const p=pick(PRODUCTS),ex=pick(EXPORTERS),im=pick(IMPORTERS);
 const vars=shuffle(p.vars).slice(0,rnd(2,Math.min(4,p.vars.length)));
 const lines=vars.map(v=>{const boxes=rnd(p.bmin,p.bmax),stems=boxes*p.per,price=r2(p.price+(Math.random()*2-1)*p.spread);return{v:v[0],col:v[1],boxes,stems,price,amt:r2(stems*price),net:boxes*p.box.net,gross:boxes*p.box.gross}});
 const boxes=lines.reduce((s,l)=>s+l.boxes,0),stems=lines.reduce((s,l)=>s+l.stems,0);
 const net=boxes*p.box.net,gross=boxes*p.box.gross;
 const volBox=r2(p.box.L*p.box.W*p.box.H/6000),vol=r1(volBox*boxes),charge=ch5(Math.max(gross,vol));
 const rate=pick([1.85,1.95,2.05,2.10,2.20,2.35]),freight=r2(charge*rate);
 const inc=pick(['FCA','CPT','CIP','CIP','CPT']);
 const goods=r2(lines.reduce((s,l)=>s+l.amt,0));
 const ins=inc==='CIP'?r2((goods+freight)*1.10*0.004):0;
 const total=inc==='FCA'?goods:r2(goods+freight+ins);
 const incText=inc==='FCA'?'FCA '+APT[ex.apt]+' airport':inc+' '+APT[im.apt]+' airport';
 const n=rnd(10,99);
 const c={p,ex,im,lines,boxes,stems,net,gross,volBox,vol,charge,rate,freight,inc,incText,goods,ins,total,
  order:'ORD-2027-0'+n,po:'PO-'+rnd(1000,9999),inv:'INV-2027-0'+n,awb:'999-'+rnd(1000,9999)+' '+rnd(1000,9999),flight:'SA'+rnd(100,999)};
 const d={};
 d['inv.exporter']=ex.n;d['inv.consignee']=im.n;d['inv.incoterm']=incText+' (Incoterms 2020)';d['inv.route']='Air - '+ex.apt+' to '+im.apt;
 lines.forEach((l,i)=>{d['inv.l'+i+'.hs']=p.hs;d['inv.l'+i+'.boxes']=m0(l.boxes);d['inv.l'+i+'.stems']=m0(l.stems);d['inv.l'+i+'.price']=l.price.toFixed(2);d['inv.l'+i+'.amt']=m2(l.amt);
  d['pl.l'+i+'.boxes']=m0(l.boxes);d['pl.l'+i+'.stems']=m0(l.stems);d['pl.l'+i+'.net']=m1(l.net);d['pl.l'+i+'.gross']=m1(l.gross)});
 d['inv.boxes']=m0(boxes);d['inv.stems']=m0(stems);d['inv.goods']=m2(goods);
 d['inv.freight']=inc==='FCA'?'Not included (FCA)':m2(freight);d['inv.ins']=inc==='CIP'?m2(ins):'Not included';d['inv.total']=m2(total);
 d['pl.consignee']=im.n;d['pl.boxes']=m0(boxes);d['pl.stems']=m0(stems);d['pl.net']=m1(net);d['pl.gross']=m1(gross);
 d['pl.dims']=p.box.L+' x '+p.box.W+' x '+p.box.H+' cm';d['pl.vol']=m2(volBox)+' kg/box';
 d['awb.shipper']=ex.n;d['awb.consignee']=im.n;d['awb.from']=APT[ex.apt];d['awb.to']=APT[im.apt];d['awb.pp']=inc==='FCA'?'CC (collect)':'PP (prepaid)';
 d['awb.pieces']=m0(boxes);d['awb.gross']=m1(gross)+' K';d['awb.charge']=m1(charge);d['awb.rate']=rate.toFixed(2);d['awb.total']=m2(freight);
 d['awb.hs']='HS '+p.hs;d['awb.dvc']=m2(total);
 d['dex.exporter']=ex.n+', NIT '+ex.nit;d['dex.hs']=p.hs10;d['dex.dest']='United States of America';d['dex.mode']='Air (4)';
 d['dex.boxes']=m0(boxes)+' boxes';d['dex.net']=m1(net)+' kg';d['dex.gross']=m1(gross)+' kg';d['dex.fob']=m2(goods);d['dex.awb']=c.awb;d['dex.inv']=c.inv;
 c.d=d;c.errors=[];return c;
}
/* real 10-digit codes of the Colombian tariff (Decree 1881 of 2021, heading 06.03): a wrong code is always the real code of another flower */
const HS10={'0603.11':'0603.11.00.00','0603.12':'0603.12.90.00','0603.14':'0603.14.10.00','0603.19':'0603.19.90.10'};
export const ERR=[
 {id:'qty',name:['Stem count mismatch','Diferencia en tallos'],term:'mismatch',ok:c=>true,apply(c,d){const i=rnd(0,c.lines.length-1),L0=c.lines[i],bad=L0.stems-Math.round(c.p.per/2);d['pl.l'+i+'.stems']=m0(bad);d['pl.stems']=m0(c.stems-Math.round(c.p.per/2));
  return{f:['pl.l'+i+'.stems','pl.stems','inv.l'+i+'.stems'],x:[`The packing list shows ${m0(bad)} stems of ${L0.v}, but the invoice and the order summary show ${m0(L0.stems)}. U.S. inspectors open boxes and compare them with the packing list, so this can delay the release.`,`La lista de empaque dice ${m0(bad)} tallos de ${L0.v}, pero la factura y el order summary dicen ${m0(L0.stems)}. Los inspectores de EE. UU. abren cajas y comparan con la lista, así que esto puede retrasar la liberación.`],
  memo:`The packing list shows ${m0(bad)} stems of ${L0.v}, but the invoice shows ${m0(L0.stems)}. Could you please correct the packing list before the truck leaves?`}}},
 {id:'gross',name:['Gross weight mismatch','Diferencia en peso bruto'],term:'gross weight',ok:c=>true,apply(c,d){const bad=c.gross+pick([40,60,100,-50]);d['awb.gross']=m1(bad)+' K';
  return{f:['awb.gross','pl.gross'],x:[`The air waybill shows ${m1(bad)} kg gross, but the packing list and the order show ${m1(c.gross)} kg. The airline and customs compare these weights first.`,`La guía aérea dice ${m1(bad)} kg brutos, pero la lista de empaque y el pedido dicen ${m1(c.gross)} kg. La aerolínea y la aduana comparan estos pesos primero.`],
  memo:`The gross weight on the AWB (${m1(bad)} kg) does not match the packing list (${m1(c.gross)} kg). Kindly ask the cargo agent to correct it before check-in.`}}},
 {id:'charge',name:['Freight on the wrong weight','Flete sobre el peso equivocado'],term:'chargeable weight',ok:c=>c.vol>c.gross,apply(c,d){d['awb.charge']=m1(c.gross);d['awb.total']=m2(r2(c.gross*c.rate));
  return{f:['awb.charge','awb.total'],x:[`Chargeable weight must be the higher of gross (${m1(c.gross)} kg) and volumetric (${c.boxes} boxes x ${m2(c.volBox)} kg = ${m1(c.vol)} kg). The AWB used the gross weight, so freight is understated by USD ${m2(r2(c.freight-c.gross*c.rate))}.`,`El peso cobrable es el mayor entre el bruto (${m1(c.gross)} kg) y el volumétrico (${c.boxes} cajas x ${m2(c.volBox)} kg = ${m1(c.vol)} kg). La guía usó el bruto, así que el flete quedó USD ${m2(r2(c.freight-c.gross*c.rate))} por debajo.`],
  memo:`The AWB shows a chargeable weight of ${m1(c.gross)} kg, but it should be ${m1(c.charge)} kg (volumetric ${m1(c.vol)} kg, rounded up to the next 0.5 kg). Freight should be USD ${m2(c.freight)}. Could you please confirm with the airline?`}}},
 {id:'incoterm',name:['Sea Incoterm on an air shipment','Incoterm marítimo en un envío aéreo'],term:'Incoterms',ok:c=>true,apply(c,d){const bad=pick(['FOB '+APT[c.ex.apt],'CIF '+APT[c.im.apt]]);d['inv.incoterm']=bad+' (Incoterms 2020)';const k=bad.split(' ')[0];
  return{f:['inv.incoterm'],x:[`The invoice says ${k}, but FOB and CIF are only for sea and inland waterway transport. This is an air shipment, and the order says ${c.incText}.`,`La factura dice ${k}, pero FOB y CIF son solo para transporte marítimo y fluvial. Este envío es aéreo, y el pedido dice ${c.incText}.`],
  memo:`The invoice shows ${k}, which is a sea-only Incoterm. The agreed term is ${c.incText}. Please update the invoice.`}}},
 {id:'dexfob',name:['DEX value is not FOB','El valor de la DEX no es FOB'],term:'FOB value',ok:c=>c.inc!=='FCA',apply(c,d){d['dex.fob']=m2(c.total);
  return{f:['dex.fob'],x:[`The DEX declares USD ${m2(c.total)}, the full ${c.inc} invoice total. The DEX needs the FOB value: ${m2(c.total)} - freight ${m2(c.freight)}${c.ins?' - insurance '+m2(c.ins):''} = USD ${m2(c.goods)}.`,`La DEX declara USD ${m2(c.total)}, el total de la factura ${c.inc}. La DEX necesita el valor FOB: ${m2(c.total)} - flete ${m2(c.freight)}${c.ins?' - seguro '+m2(c.ins):''} = USD ${m2(c.goods)}.`],
  memo:`The DEX shows USD ${m2(c.total)}, which includes freight${c.ins?' and insurance':''}. The FOB value should be USD ${m2(c.goods)}. Kindly ask the customs agency to correct it before filing.`}}},
 {id:'hs',name:['Wrong HS code','Código HS equivocado'],term:'HS code',ok:c=>true,apply(c,d){const onAwb=Math.random()<.5,sea=false;
  const w6=pick(['0603.11','0603.12','0603.14','0603.19'].filter(x=>x!==c.p.hs));
  if(onAwb)d['awb.hs']='HS '+w6;else d['dex.hs']=HS10[w6];
  return{f:[onAwb?'awb.hs':'dex.hs'],x:[`The ${onAwb?'air waybill':'DEX'} shows HS ${w6}, but this product is ${c.p.hs}. ${sea?'Heading 0306 is crustaceans (seafood), not flowers.':'That is a different flower subheading.'}`,`${onAwb?'La guía aérea':'La DEX'} dice HS ${w6}, pero este producto es ${c.p.hs}. ${sea?'La partida 0306 es de crustáceos (mariscos), no de flores.':'Esa es otra subpartida de flores.'}`],
  memo:`The ${onAwb?'AWB':'DEX'} shows HS code ${w6}. The correct code for ${c.p.name.toLowerCase()} is ${c.p.hs}. Please correct it so all documents match.`}}},
 {id:'math',name:['Invoice line does not add up','Una línea de la factura no da'],term:'unit price',ok:c=>true,apply(c,d){const i=rnd(0,c.lines.length-1),L0=c.lines[i],bad=r2(L0.amt+pick([100,-50,250,-90]));d['inv.l'+i+'.amt']=m2(bad);
  return{f:['inv.l'+i+'.amt'],x:[`${L0.v}: ${m0(L0.stems)} stems x USD ${L0.price.toFixed(2)} = USD ${m2(L0.amt)}, not ${m2(bad)}.`,`${L0.v}: ${m0(L0.stems)} tallos x USD ${L0.price.toFixed(2)} = USD ${m2(L0.amt)}, no ${m2(bad)}.`],
  memo:`On the invoice, the ${L0.v} line should be USD ${m2(L0.amt)} (${m0(L0.stems)} x ${L0.price.toFixed(2)}), not ${m2(bad)}. Please correct the amount.`}}},
 {id:'consignee',name:['Consignee name differs','El nombre del consignatario no coincide'],term:'consignee',ok:c=>true,apply(c,d){d['awb.consignee']=c.im.alt;
  return{f:['awb.consignee'],x:[`The AWB consignee is "${c.im.alt}", but the buyer is "${c.im.n}". The importer's customs broker may not be able to clear goods addressed to another company name.`,`En la guía el consignatario es "${c.im.alt}", pero el comprador es "${c.im.n}". El agente de aduanas del importador podría no liberar mercancía a nombre de otra empresa.`],
  memo:`The consignee on the AWB reads "${c.im.alt}". It should be "${c.im.n}", as on the invoice. Kindly ask the agent to amend it.`}}},
 {id:'pieces',name:['Number of pieces differs','El número de piezas no coincide'],term:'mismatch',ok:c=>true,apply(c,d){const bad=c.boxes+pick([-2,-1,1,2,10]);d['awb.pieces']=m0(bad);
  return{f:['awb.pieces'],x:[`The AWB shows ${bad} pieces, but the packing list has ${c.boxes} boxes. The airline counts pieces at check-in.`,`La guía dice ${bad} piezas, pero la lista de empaque tiene ${c.boxes} cajas. La aerolínea cuenta las piezas al recibir la carga.`],
  memo:`The AWB shows ${bad} pieces, but we are shipping ${c.boxes} boxes. Please correct the number of pieces.`}}},
 {id:'cipins',name:['CIP without insurance','CIP sin seguro'],term:'CIP',excl:'dexfob',ok:c=>c.inc==='CIP',apply(c,d){d['inv.ins']='0.00';d['inv.total']=m2(r2(c.goods+c.freight));
  return{f:['inv.ins','inv.total'],x:[`Under CIP the seller must buy cargo insurance (at least 110% of the value). The invoice shows insurance 0.00 and a total of ${m2(r2(c.goods+c.freight))} instead of ${m2(c.total)}.`,`En CIP el vendedor debe comprar seguro de carga (mínimo 110 % del valor). La factura muestra seguro 0.00 y un total de ${m2(r2(c.goods+c.freight))} en vez de ${m2(c.total)}.`],
  memo:`The invoice is CIP but shows no insurance. Under CIP we must cover at least 110% of the value. Please add the insurance (USD ${m2(c.ins)}) and update the total.`}}},
 {id:'dest',name:['Wrong destination airport','Aeropuerto de destino equivocado'],term:'air waybill (AWB)',ok:c=>true,apply(c,d){const other=pick(IMPORTERS.filter(x=>x.apt!==c.im.apt)).apt;d['awb.to']=APT[other];
  return{f:['awb.to'],x:[`The AWB sends the cargo to ${APT[other]}, but the buyer receives it in ${APT[c.im.apt]}.`,`La guía manda la carga a ${APT[other]}, pero el comprador la recibe en ${APT[c.im.apt]}.`],
  memo:`The destination on the AWB is ${APT[other]}. It should be ${APT[c.im.apt]}. This is urgent: please correct it before booking is confirmed.`}}}
];

/* V5.1: after rejecting, pick the correct value */
export function tweakNum(v,avoid){const m=String(v).match(/\d[\d,]*(?:\.\d+)?/);if(!m)return null;const t=m[0],dec=(t.split('.')[1]||'').length,n=parseFloat(t.replace(/,/g,''));
 for(let k=0;k<12;k++){const n2=n>=20?Math.round(n*pick([.85,.9,1.1,1.15])*Math.pow(10,dec))/Math.pow(10,dec):n+pick([1,2,-1,3]);if(n2<=0)continue;
  const out=String(v).replace(t,n2.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}));if(!avoid.includes(out))return out}return null}
export function mkFix(id,f,good,bad,c){let third=null;const av=[good,bad];
 if(id==='incoterm'){const k=['FCA','DAP','CFR','FAS'].filter(x=>!good.startsWith(x)&&!bad.startsWith(x));third=good.replace(/^\w+/,pick(k))}
 else if(id==='dest'){third=pick(Object.values(APT).filter(x=>!av.includes(x)&&!/BOG|MDE/.test(x)))}
 else if(id==='hs'){const cur=(good.match(/0603\.\d\d/)||[''])[0],codes=['0603.11','0603.12','0603.14','0603.19'].filter(x=>x!==cur&&!bad.includes(x));const k=codes.length?pick(codes):null;third=k?(/^0603\.\d\d\.\d/.test(good)?HS10[k]:good.replace(cur,k)):null}
 else if(id==='consignee'){third=pick(IMPORTERS.map(x=>x.n).filter(x=>!av.includes(x)))}
 else third=tweakNum(good,av);
 const o=shuffle([good,bad].concat(third&&!av.includes(third)?[third]:[]));return{f,good,o,k:o.indexOf(good)}}
export function makeCase(level,audit,easy){
 const c=genCase(),roll=Math.random();
 const n=audit?(roll<.1?0:roll<.55?1:2):(roll<.22?0:(roll<(level>=2?.62:.75)?1:2));
 const pool=shuffle(ERR.filter(e=>e.ok(c)&&(!easy||EASY_ERR.includes(e.id))));const used=new Set(),ids=[];
 for(const e of pool){if(c.errors.length>=n)break;if(e.excl&&ids.includes(e.excl))continue;if(ids.some(i=>ERR.find(x=>x.id===i).excl===e.id))continue;
  const before=Object.assign({},c.d),r=e.apply(c,c.d);if(r.f.some(f=>used.has(f))){Object.assign(c.d,before);continue}r.f.forEach(f=>used.add(f));ids.push(e.id);
  const kf=r.f.find(f=>c.d[f]!==before[f]);if(kf)r.fx=mkFix(e.id,kf,before[kf],c.d[kf],c);
  c.errors.push(Object.assign({id:e.id,name:e.name,term:e.term},r))}
 return c;
}
