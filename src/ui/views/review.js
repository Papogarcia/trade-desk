/* ui/views/review.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,ch5,esc,m0,m1,m2,pick,r2,rnd,shuffle} from '../../core/util.js';
import {L,ix} from '../../i18n/i18n.js';
import {sp} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {APT,PRODUCTS} from '../../data/trade.js';
import {save} from '../../core/state.js';
import {go} from '../router.js';
import {addXP} from '../../core/progress.js';
import {toast} from '../fx.js';
import {newDay} from '../../core/day.js';
import {sayBtn} from '../../voice/speech.js';
/* ================= STAGE 1: NOTEBOOK, REVIEW, EMAIL REPLIES, LISTEN ================= */
// Each review question: q (English), o options (first = correct, shuffled at display), x explanation [en,es]
export const REVIEW={
 qty:{n:['Stem count mismatch','Diferencia en tallos'],q:'The invoice shows 4,000 stems of Freedom, but the packing list shows 3,875. What do you do?',o:['Flag the packing list and ask the exporter to correct it','Approve: small differences are normal','Change the invoice yourself to 3,875'],x:['The packing list and the invoice must agree line by line. Inspectors count boxes against the packing list.','La lista de empaque y la factura deben coincidir línea por línea. Los inspectores cuentan contra la lista de empaque.']},
 gross:{n:['Gross weight mismatch','Diferencia en peso bruto'],q:'The AWB says 640 kg gross. The packing list says 580 kg. Which document must match the packing list?',o:['The air waybill (AWB)','Only the DEX','None: the AWB weight is always estimated'],x:['The airline weighs the cargo and compares it with the AWB and the packing list. They must match.','La aerolínea pesa la carga y la compara con la guía aérea y la lista de empaque. Deben coincidir.']},
 charge:{n:['Freight on the wrong weight','Flete sobre el peso equivocado'],q:'Gross weight is 500 kg and volumetric weight is 620 kg. What is the chargeable weight?',o:['620 kg, the higher of the two','500 kg, the real weight','560 kg, the average'],x:['Airlines charge the higher of gross and volumetric weight (L x W x H / 6,000 per box).','Las aerolíneas cobran el mayor entre el peso bruto y el volumétrico (L x A x H / 6.000 por caja).']},
 incoterm:{n:['Sea Incoterm on an air shipment','Incoterm marítimo en un envío aéreo'],q:'Which Incoterm can you use for an air shipment?',o:['CPT','FOB','CIF'],x:['FAS, FOB, CFR and CIF are for sea and inland waterway only. For air use FCA, CPT, CIP, DAP, DPU or DDP.','FAS, FOB, CFR y CIF son solo para transporte marítimo y fluvial. Para aéreo se usan FCA, CPT, CIP, DAP, DPU o DDP.']},
 dexfob:{n:['DEX value is not FOB','El valor de la DEX no es FOB'],q:'A CPT invoice totals USD 12,000, with USD 1,500 of freight. What value goes on the DEX?',o:['USD 10,500 (FOB value)','USD 12,000 (invoice total)','USD 13,500 (total plus freight)'],x:['The DEX declares the FOB value: invoice total minus international freight and insurance.','La DEX declara el valor FOB: total de la factura menos flete internacional y seguro.']},
 hs:{n:['Wrong HS code','Código HS equivocado'],q:'Fresh cut roses are classified under which HS code?',o:['0603.11','0306.17','0803.90'],x:['Chapter 06 is live plants and cut flowers; 0603.11 is roses. 0306 is crustaceans and 0803 is bananas.','El capítulo 06 es plantas vivas y flores; 0603.11 son rosas. 0306 son crustáceos y 0803 bananos.']},
 math:{n:['Invoice line does not add up','Una línea de la factura no da'],q:'An invoice line says 2,500 stems x USD 0.32 = USD 850.00. Is it correct?',o:['No, it should be USD 800.00','Yes, it is correct','No, it should be USD 750.00'],x:['Always recompute quantity x unit price. 2,500 x 0.32 = 800.00.','Siempre recalcula cantidad x precio unitario. 2.500 x 0,32 = 800,00.']},
 consignee:{n:['Consignee name differs','El nombre del consignatario no coincide'],q:'Who is the consignee on an export air waybill?',o:['The buyer who receives the goods','The exporter who sends the goods','The airline that carries the goods'],x:['The consignee is the receiver (the buyer). Its name must be identical on every document.','El consignatario es quien recibe (el comprador). Su nombre debe ser idéntico en todos los documentos.']},
 pieces:{n:['Number of pieces differs','El número de piezas no coincide'],q:'The packing list shows 42 boxes. How many pieces should the AWB show?',o:['42','1, because it is one shipment','It depends on the weight'],x:['In flower exports each box is one piece. The AWB pieces must equal the number of boxes.','En exportación de flores cada caja es una pieza. Las piezas de la guía deben ser iguales al número de cajas.']},
 cipins:{n:['CIP without insurance','CIP sin seguro'],q:'Under CIP (Incoterms 2020), what must the seller provide?',o:['Insurance for at least 110% of the value, ICC (A) cover','No insurance at all','Insurance only if the buyer asks'],x:['CIP obliges the seller to insure at least 110% of the value with ICC (A) cover.','CIP obliga al vendedor a asegurar mínimo el 110 % del valor con cobertura ICC (A).']},
 dest:{n:['Wrong destination airport','Aeropuerto de destino equivocado'],q:'The buyer is in Miami and the AWB destination says JFK. What is the problem?',o:['The cargo would fly to New York instead of Miami','None: both airports are in the U.S.','Only the freight rate changes'],x:['The AWB destination must be the buyer\'s airport. A wrong code sends the cargo to the wrong city.','El destino de la guía debe ser el aeropuerto del comprador. Un código equivocado manda la carga a otra ciudad.']},
 cap:{n:['Not enough space on the flight','El vuelo no tiene espacio'],q:'Your chargeable weight is 900 kg and the flight has 700 kg of space left. What happens?',o:['Part of the cargo is offloaded: choose another flight','Nothing, airlines always find space','The airline flies it free'],x:['If the space left is below your chargeable weight, cargo is offloaded and roses wait in the heat.','Si el espacio libre es menor que tu peso cobrable, la carga se queda en tierra y las rosas esperan al calor.']},
 cold:{n:['No cold room','Sin cuarto frío'],q:'Fresh roses must stay at 2-4 °C. Which flight option is acceptable?',o:['A flight with a cold room (YES)','The cheapest flight, whatever the cold room','A flight without a cold room if it is short'],x:['Perishables need the cold chain all the way. No cold room means the flowers arrive damaged.','Los perecederos necesitan cadena de frío todo el tiempo. Sin cuarto frío las flores llegan dañadas.']},
 late:{n:['Arrives after the deadline','Llega después del límite'],q:'The buyer needs the cargo before Tomorrow 08:00. A flight arrives Tomorrow 09:30. Can you book it?',o:['No, it arrives after the deadline','Yes, 90 minutes late is fine','Yes, if it is cheaper'],x:['The arrival time must be before the buyer\'s deadline. Flowers for a market cannot be late.','La hora de llegada debe ser antes del límite del comprador. Las flores para el mercado no pueden llegar tarde.']},
 cut:{n:['Missed the cut-off','No llega al corte'],q:'Cargo is ready at 13:00, the truck takes 2 h and the cut-off is 14:30. Can you make it?',o:['No: 13:00 + 2 h = 15:00, after the cut-off','Yes, the cut-off is only a suggestion','Yes, the flight departs later'],x:['Pickup time + truck time must be at or before the cut-off, not the departure time.','Hora de recogida + tiempo de camión debe ser antes o igual al corte, no a la salida del vuelo.']},
 weight:{n:['Wrong chargeable weight','Peso cobrable equivocado'],q:'30 boxes of 100 x 40 x 30 cm, 18 kg each. What is the chargeable weight?',o:['600 kg','540 kg','3,600 kg'],x:['Volumetric per box = 100 x 40 x 30 / 6,000 = 20 kg. 30 x 20 = 600 kg, higher than gross 540 kg.','Volumétrico por caja = 100 x 40 x 30 / 6.000 = 20 kg. 30 x 20 = 600 kg, mayor que el bruto de 540 kg.']}
};


/* V5.1: review questions with changing figures */
export const e0=n=>m0(n).replace(/,/g,'.'),e1=n=>m1(n).replace(/[.,]/g,c=>c===','?'.':','),e2=n=>m2(n).replace(/[.,]/g,c=>c===','?'.':',');
export const tm=t=>String(Math.floor(t)).padStart(2,'0')+':'+(t%1?'30':'00');
export const REVGEN={
 qty(){const v=pick(PRODUCTS[0].vars)[0],a=rnd(8,30)*250,b=a-pick([125,250,500]);return{q:`The invoice shows ${m0(a)} stems of ${v}, but the packing list shows ${m0(b)}. What do you do?`}},
 gross(){const g=rnd(30,80)*10,b=g+pick([40,60,-50,80]);return{q:`The AWB says ${m0(b)} kg gross. The packing list says ${m0(g)} kg. Which document must match the packing list?`}},
 charge(){const a=rnd(30,90)*10,b=a+rnd(5,20)*10,volHi=Math.random()<.6,g=volHi?a:b,v=volHi?b:a,hi=Math.max(g,v),lo=Math.min(g,v);
  return{q:`Gross weight is ${m0(g)} kg and volumetric weight is ${m0(v)} kg. What is the chargeable weight?`,o:[`${m0(hi)} kg, the higher of the two`,`${m0(lo)} kg, the lower of the two`,`${m0(Math.round((g+v)/2))} kg, the average`]}},
 incoterm(){return pick([{},{q:'Which of these Incoterms is for sea and inland waterway ONLY?',o:['FOB','CPT','FCA']},{q:'Roses fly from Bogota to Miami. Which Incoterm fits this air shipment?',o:['FCA','FAS','CFR']}])},
 dexfob(){const T=rnd(60,160)*100,F=rnd(8,25)*100;return{q:`A CPT invoice totals USD ${m0(T)}, with USD ${m0(F)} of freight. What value goes on the DEX?`,o:[`USD ${m0(T-F)} (FOB value)`,`USD ${m0(T)} (invoice total)`,`USD ${m0(T+F)} (total plus freight)`],
  x:[`FOB = invoice total minus international freight and insurance: ${m0(T)} - ${m0(F)} = ${m0(T-F)}.`,`FOB = total de la factura menos flete internacional y seguro: ${e0(T)} - ${e0(F)} = ${e0(T-F)}.`]}},
 hs(){const p=pick(PRODUCTS),o2=pick(PRODUCTS.filter(x=>x!==p));return{q:`${p.name} are classified under which HS subheading?`,o:[p.hs,o2.hs,pick(['0306.17','0803.90','0604.20'])],
  x:['Heading 06.03 is cut flowers: 0603.11 roses, 0603.12 carnations, 0603.14 chrysanthemums, 0603.19 others (such as hydrangeas).','La partida 06.03 son flores cortadas: 0603.11 rosas, 0603.12 claveles, 0603.14 crisantemos, 0603.19 las demás (como hortensias).']}},
 math(){const n=rnd(4,20)*250,pr=pick([.19,.21,.28,.32,.46]),ok=r2(n*pr),good=Math.random()<.34,shown=good?ok:r2(ok+pick([50,-50,100,-25]));
  const alt=r2(ok+pick([20,-20,75]));return{q:`An invoice line says ${m0(n)} stems x USD ${pr.toFixed(2)} = USD ${m2(shown)}. Is it correct?`,
  o:good?['Yes, it is correct',`No, it should be USD ${m2(alt)}`,`No, it should be USD ${m2(r2(ok*1.1))}`]:[`No, it should be USD ${m2(ok)}`,'Yes, it is correct',`No, it should be USD ${m2(alt)}`],
  x:[`Always recompute quantity x unit price. ${m0(n)} x ${pr.toFixed(2)} = ${m2(ok)}.`,`Siempre recalcula cantidad x precio unitario. ${e0(n)} x ${e2(pr)} = ${e2(ok)}.`]}},
 consignee(){return pick([{},{q:'Who is the shipper on an export air waybill?',o:['The exporter who sends the goods','The buyer who receives the goods','The airline that carries the goods'],x:['The shipper is the exporter. The consignee is the buyer. Both names must be identical on every document.','El embarcador es el exportador. El consignatario es el comprador. Ambos nombres deben ser idénticos en todos los documentos.']}])},
 pieces(){const b=rnd(12,60);return{q:`The packing list shows ${b} boxes. How many pieces should the AWB show?`,o:[String(b),'1, because it is one shipment','It depends on the weight']}},
 cipins(){return pick([{},{q:'Under CIF (Incoterms 2020), what insurance must the seller buy?',o:['Minimum cover, ICC (C), for at least 110% of the value','All-risk cover, ICC (A), for 150% of the value','No insurance at all'],x:['CIF keeps minimum cover, ICC (C), for at least 110%. CIP asks for more: ICC (A).','CIF mantiene la cobertura mínima, ICC (C), por al menos el 110 %. CIP pide más: ICC (A).']}])},
 dest(){const [c,a,w]=pick([['Miami','MIA','JFK'],['New York','JFK','MIA'],['Los Angeles','LAX','ATL'],['Atlanta','ATL','IAH'],['Houston','IAH','LAX']]);const wc=APT[w].replace(/ \(.*\)/,'');
  return{q:`The buyer is in ${c} and the AWB destination says ${w}. What is the problem?`,o:[`The cargo would fly to ${wc} instead of ${c}`,'None: both airports are in the U.S.','Only the freight rate changes']}},
 cap(){const ch=rnd(50,120)*10,sp=ch-rnd(5,30)*10;return{q:`Your chargeable weight is ${m0(ch)} kg and the flight has ${m0(sp)} kg of space left. What happens?`}},
 cold(){return pick([{},{q:'At what temperature should fresh roses travel?',o:['2-4 °C, in a cold room','10-15 °C, like a normal room','Any temperature if the flight is short']}])},
 late(){const d=pick([6,7,8,9,10]),a=d+pick([.5,1,1.5,2]);return{q:`The buyer needs the cargo before Tomorrow ${tm(d)}. A flight arrives Tomorrow ${tm(a)}. Can you book it?`,o:['No, it arrives after the deadline',`Yes, ${Math.round((a-d)*60)} minutes late is fine`,'Yes, if it is the cheapest']}},
 cut(){const r=rnd(9,14),dv=pick([1,1.5,2,2.5]),ok=Math.random()<.4,c=ok?r+dv+.5:r+dv-pick([.5,1]);
  return{q:`Cargo is ready at ${tm(r)}, the truck takes ${dv} h and the cut-off is ${tm(c)}. Can you make it?`,
  o:ok?[`Yes: ${tm(r)} + ${dv} h = ${tm(r+dv)}, before the cut-off`,'No, you always need 3 extra hours','No, the truck must arrive before the departure only']:[`No: ${tm(r)} + ${dv} h = ${tm(r+dv)}, after the cut-off`,'Yes, the cut-off is only a suggestion','Yes, the flight departs later'],
  x:[`Ready time + truck time must be at or before the cut-off: ${tm(r)} + ${dv} h = ${tm(r+dv)}; cut-off ${tm(c)}.`,`Hora de listo + tiempo de camión debe ser antes o igual al corte: ${tm(r)} + ${String(dv).replace('.',',')} h = ${tm(r+dv)}; corte ${tm(c)}.`]}},
 weight(){const p=pick(PRODUCTS),b=rnd(15,45),B=p.box,vb=B.L*B.W*B.H/6000,V=b*vb,G=b*B.gross,C=ch5(Math.max(V,G));
  return{q:`${b} boxes of ${B.L} x ${B.W} x ${B.H} cm, ${B.gross} kg each. What is the chargeable weight?`,o:[`${m1(C)} kg`,`${m1(ch5(Math.min(V,G)))} kg`,`${m0(b*B.L*B.W*B.H/1000)} kg`],
  x:[`Volumetric per box = ${B.L} x ${B.W} x ${B.H} / 6,000 = ${m2(vb)} kg. Volumetric ${m2(V)} kg, gross ${m1(G)} kg. Take the higher and round up to the next 0.5 kg: ${m1(C)} kg.`,
     `Volumétrico por caja = ${B.L} x ${B.W} x ${B.H} / 6.000 = ${e2(vb)} kg. Volumétrico ${e2(V)} kg, bruto ${e1(G)} kg. Toma el mayor y redondea al siguiente 0,5 kg: ${e1(C)} kg.`]}}
};
/* official source for each rule (V5.1) */
export const SRC={
 qty:['Trade practice: the invoice and the packing list describe the same cargo. Decree 1165 of 2019 (art. 349) requires keeping the document that proves the transaction.','Control del oficio: la factura y la lista de empaque describen la misma carga. El Decreto 1165 de 2019 (art. 349) exige conservar el documento que acredita la operación.'],
 gross:['IATA Resolution 600a (Air Waybill): weight must match the cargo tendered.','IATA, Resolución 600a (guía aérea): el peso debe coincidir con la carga entregada.'],
 pieces:['IATA Resolution 600a (Air Waybill): number of pieces as tendered.','IATA, Resolución 600a (guía aérea): número de piezas tal como se entregan.'],
 charge:['IATA TACT Rules: volume divisor 6,000 cm³/kg; charge on the higher weight.','IATA, reglas TACT: divisor volumétrico 6.000 cm³/kg; se cobra el peso mayor.'],
 weight:['IATA TACT Rules: volume divisor 6,000 cm³/kg; round up to the next 0.5 kg.','IATA, reglas TACT: divisor 6.000 cm³/kg; se redondea al siguiente 0,5 kg.'],
 incoterm:['ICC, Incoterms® 2020 (Publication 723E): FAS, FOB, CFR and CIF are sea-only.','CCI, Incoterms® 2020 (Publicación 723E): FAS, FOB, CFR y CIF son solo marítimos.'],
 cipins:['ICC, Incoterms® 2020: CIP requires Institute Cargo Clauses (A), at least 110%.','CCI, Incoterms® 2020: CIP exige cobertura Institute Cargo Clauses (A), mínimo 110 %.'],
 dexfob:['DIAN, Form 600 (Export Declaration), box «Valor FOB US$»; Decree 1165 of 2019.','DIAN, Formulario 600 (Declaración de Exportación), casilla «Valor FOB US$»; Decreto 1165 de 2019.'],
 hs:['Colombian Customs Tariff, Decree 1881 of 2021 (WCO Harmonized System), heading 06.03.','Arancel de Aduanas, Decreto 1881 de 2021 (Sistema Armonizado de la OMA), partida 06.03.'],
 math:['Decree 1165 of 2019, art. 349: the document that proves the export transaction is kept; here, the commercial invoice.','Decreto 1165 de 2019, art. 349: se conserva el documento que acredita la operación de exportación; aquí, la factura comercial.'],
 consignee:['IATA Resolution 600a (Air Waybill): consignee as named by the shipper.','IATA, Resolución 600a (guía aérea): consignatario indicado por el embarcador.'],
 dest:['IATA Resolution 600a (Air Waybill): airport of destination.','IATA, Resolución 600a (guía aérea): aeropuerto de destino.'],
 cold:['IATA, Perishable Cargo Regulations (PCR), current edition: perishable cargo, cut flowers.','IATA, Perishable Cargo Regulations (PCR), edición vigente: carga perecedera, flores cortadas.'],
 cap:['Airline booking conditions: only confirmed space flies (airlines in the game are fictional).','Condiciones de reserva de la aerolínea: solo vuela el espacio confirmado (aerolíneas ficticias).'],
 late:['Sales contract: delivery time agreed with the buyer.','Contrato de compraventa: hora de entrega acordada con el comprador.'],
 cut:['Airline booking conditions: cargo must be delivered before the cut-off.','Condiciones de reserva de la aerolínea: la carga se entrega antes del corte.']
};
export function srcLine(id){const x=SRC[id];return x?`<p class="src">${L('Source','Fuente')}: ${esc(x[ix()])}</p>`:''}
export function noteMiss(id){if(!REVIEW[id])return;store.S.notebook=store.S.notebook||[];const e=store.S.notebook.find(x=>x.id===id);if(e){e.n++;e.day=store.S.day}else store.S.notebook.push({id,n:1,day:store.S.day})}
export function dueReview(){return (store.S.notebook||[]).filter(x=>x.day<store.S.day).sort((a,b)=>b.n-a.n).slice(0,3)}
store.rv=null;
export function startReview(){const due=dueReview();if(!due.length)return false;store.rv={items:due.map(d=>{const R=REVIEW[d.id],g=REVGEN[d.id]?REVGEN[d.id]():{};return{id:d.id,q:g.q||R.q,x:g.x||(g.q?R.x:R.x),o:shuffle((g.o||R.o).map((t,i)=>({t,ok:i===0})))}}),i:0,pick:null,right:0};go('review');return true}
export function vReview(){const it=store.rv.items[store.rv.i],R=REVIEW[it.id],done=store.rv.pick!==null;
 app.innerHTML=`<style>.rvw{padding:28px 16px 60px;max-width:760px}.rvw .qc{background:var(--paper);color:#2a241c;padding:22px;box-shadow:0 6px 0 #0d0c11;margin-top:14px}
.rvw .qc h2{font-size:22px;margin:4px 0 14px;line-height:1.35}.rvw .op{display:block;width:100%;text-align:left;margin:8px 0;padding:12px 14px;font:600 16px Inter;border:3px solid #2a241c;border-radius:6px;background:#efe4c8;color:#2a241c;min-height:48px;cursor:pointer}
.rvw .op:disabled,.rop:disabled{opacity:1;cursor:default}.rvw .op.ok{background:#cfe9d3;border-color:var(--ok)}.rvw .op.no{background:#f3cfc8;border-color:var(--no)}.rvw .ex{background:#e9dfc4;padding:10px 12px;margin-top:10px}</style>
<div class="wrap rvw"><div class="boss"><div class="face">${sp('boss',5)}</div><div><b>Juan</b><br>${esc(L('Before you open the booth: let\'s review what went wrong recently. Answer in English.','Antes de abrir: repasemos lo que te falló hace poco. Las preguntas van en inglés.'))}</div></div>
<div class="qc"><div class="small" style="color:#7a705f">${L('Notebook review','Repaso del cuaderno')} ${store.rv.i+1}/${store.rv.items.length} · ${esc(R.n[ix()])} ${sayBtn(it.q)}</div><h2>${esc(it.q)}</h2>
${it.o.map((o,k)=>`<button class="op ${done?(o.ok?'ok':k===store.rv.pick?'no':''):''}" data-k="${k}" ${done?'disabled':''}>${esc(o.t)}</button>`).join('')}
${done?`<div class="ex"><b>${it.o[store.rv.pick].ok?L('Correct. Removed from your notebook.','Correcto. Sale de tu cuaderno.'):L('Not yet. It stays in your notebook.','Todavía no. Se queda en tu cuaderno.')}</b><br>${esc(it.x[ix()])}${srcLine(it.id)}</div>
<div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" id="rvNx">${store.rv.i<store.rv.items.length-1?L('Next question','Siguiente pregunta'):L('Open the booth','Abrir la caseta')} &rarr;</button></div>`:''}
</div></div>`;
 app.querySelectorAll('.op').forEach(b=>b.onclick=()=>{if(store.rv.pick!==null)return;store.rv.pick=+b.dataset.k;const ok=it.o[store.rv.pick].ok;
  if(ok){store.rv.right++;store.S.notebook=(store.S.notebook||[]).filter(x=>x.id!==it.id);addXP(10);A.good()}else{const e=(store.S.notebook||[]).find(x=>x.id===it.id);if(e)e.day=store.S.day;A.bad()}save();vReview()});
 $('#rvNx')&&($('#rvNx').onclick=()=>{A.paper();if(store.rv.i<store.rv.items.length-1){store.rv.i++;store.rv.pick=null;vReview()}else{const n=store.rv.right;store.rv=null;if(n)toast(L(`Review done: ${n} right, +${n*10} XP`,`Repaso listo: ${n} bien, +${n*10} XP`));newDay();go('shift')}});
}
// Email replies: pick the professional, correct email to the exporter
export const WRONGMEMO={qty:'The stem count on the packing list does not match the invoice. Could you please correct it?',gross:'The gross weight on the AWB does not match the packing list. Kindly ask the agent to fix it.',charge:'The AWB uses the gross weight instead of the volumetric weight. Please confirm the freight with the airline.',incoterm:'The invoice shows a sea-only Incoterm. Please update it to the agreed term.',dexfob:'The DEX declares the invoice total instead of the FOB value. Please correct the declared value.',hs:'The HS code on the invoice is not the code for this product. Please correct it.',math:'One invoice line does not add up. Please check quantity x unit price.',consignee:'The consignee name differs between documents. Please use the exact name from the order.',pieces:'The number of pieces on the AWB does not match the boxes. Please correct it.',cipins:'This is a CIP sale but no insurance is shown. Please add the insurance cover.',dest:'The AWB destination airport is not the buyer\'s airport. Please correct it before check-in.'};
export const RUDE=['You made a mistake AGAIN. Fix your documents now or we will cancel the order.','Your documents are wrong. This is not my problem, figure it out.','Documents bad. Send new ones fast.'];
export function replyOpts(e,seed){const others=Object.keys(WRONGMEMO).filter(k=>k!==e.id),w=others[seed%others.length];const a=[{t:e.memo,ok:1},{t:WRONGMEMO[w],ok:0,why:'other'},{t:RUDE[seed%RUDE.length],ok:0,why:'rude'}],r=seed%3;return a.slice(r).concat(a.slice(0,r))}
/* a Listen button for the English text of a box, without its header (lab) and without notes in the player's
   language (.noSay) */
export function addSay(box,lab){if(!box)return;const s=lab?box.querySelector(lab):null,cl=box.cloneNode(true);cl.querySelectorAll('.noSay'+(lab?','+lab:'')).forEach(e=>e.remove());
 const t=(box.innerText!==undefined?textOf(cl):cl.textContent).replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();(s||box).insertAdjacentHTML('beforeend',sayBtn(t))}
/* innerText of a detached copy (innerText needs the element to be laid out) */
function textOf(el){const tmp=document.createElement('div');tmp.style.cssText='position:absolute;left:-9999px;top:0;white-space:normal';tmp.appendChild(el);document.body.appendChild(tmp);const t=el.innerText;tmp.remove();return t}
