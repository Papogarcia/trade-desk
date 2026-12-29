/* Cadena exportadora · Etapa 4 — casos: la proforma y la lista de empaque que llegan (del envío propio o de práctica),
   el talonario de facturas, la tasa del día y los dos borradores de terceros con diferencias sembradas. */
import {PRODUCTS2,DESTS2,BUYERS2,originFor} from './data.js';
import {PAYMENTS2} from '../stage02/data.js';
import {genCase3,plan,bestOffer} from '../stage03/cases.js';
import {PACK3,PALLETS3,boxOf} from '../stage03/data.js';
import {rng,addDays} from '../stage0/cases.js';
import {hsOf6} from '../stage06/data.js';
import {placeParse} from '../stage02/place.js';
export const FIX4='2027-01-15';
const r2=n=>Math.round(n*100)/100,r4=n=>Math.round(n*1e4)/1e4;
export const COMPANY4={name:'Ruta Andina Export S.A.S.',nit:'901.482.337-5',city:'Bogotá, Colombia'};

/* the right values of every field of both drafts, from the invoice and the packing list */
/* the gross weight that rules: the one of a later reweighing (mid-shift repacking, or the terminal ticket that showed a
   wrong packing list) over the packing list of stage 3 */
export const gw=c=>c.mid?c.mid.gross:c.weighed!=null?c.weighed:c.pl.gross;
/* Incoterms whose price carries the main freight (and, for CIP and CIF, the insurance): a chain shipment may bring any */
export const hasF=t=>/^(CPT|CIP|CIF|CFR|DAP|DPU|DDP)$/.test(t),hasI=t=>/^(CIP|CIF)$/.test(t);
/* does the agreed price of this case carry freight or insurance? A chain shipment may name a C or D rule over a price that was
   quoted without them (noF, noI): there is nothing to take off that price */
export const inF=c=>hasF(c.pi.term)&&!c.pi.noF,inI=c=>hasI(c.pi.term)&&!c.pi.noI;
/* the papers of earlier stages exactly as the student left them (null = blank) */
export const listOf=c=>c.plBad||c.pl;
const d6=s=>String(s??'').replace(/\D/g,'').slice(0,6);
/* the subheading of the product (the pro forma may carry a wrong one from earlier stages) and the Colombian 10-digit
   one the export declaration takes, when the classification of stage 0 gives it */
export const hsRight=c=>{const h=hsOf6(c.product);return h&&d6(h)!==d6(c.pi.hs)?h:c.pi.hs};
export const hsDex=c=>{const h=String(hsOf6(c.product)||'');return h.replace(/\D/g,'').length===10?h:hsRight(c)};
/* the named place of the pro forma may be one that no Incoterm of this shipment takes: then, like a wrong subheading, it is
   told and the invoice carries the right place of the term (in any of its forms) */
export const placeWant=c=>{const port=c.mode==='air'?'bog':/buenaventura/i.test(c.portName||'')?'bun':'ctg',t=c.pi.term;return t==='EXW'?['farm']:t==='FCA'?[port,'farm']:/^F/.test(t)?[port]:['dest']};
const flat=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘´`]/g,"'");
const SITE4=/\b(?:the|el|la|las|los)?\s*(?:(?:own|cold|main|central|distribution|principal|centro de|cuarto)\s+)*(?:warehouses?|premises|facilit(?:y|ies)|bodegas?|instalaciones|store|cent(?:er|re)|distribucion|planta|plant|cold room|frio|office|oficinas?|sede|address|domicilio|direccion|door|puerta)\b/g,
 THEIRS4=/\b(?:buyer|customer|client|consignee|importer|comprador|cliente|consignatario|importador)(?:'?s'?)?\b/,LINK4=/\b(?:del|de|of|at|en|in|the|el|la)\b/g;
/* a delivered term (DAP, DPU, DDP) may name the buyer's own site or city, and EXW or FCA the town of our plant */
export const placeIs=(c,t,term=c.pi&&c.pi.term)=>{const x=flat(t),town=c.product&&PRODUCTS2[c.product]?flat(PRODUCTS2[c.product].origin[0]).split(',')[0].trim():'';
 const plain=!/\b(?:not|no|or|o|menos|except|excepto|salvo|never|nunca)\b/.test(x),hub=/\b(?:air)?port\b|\baero|puerto|terminal|\bbog\b|dorado/.test(x);
 if(/^(EXW|FCA)$/.test(term)&&town&&plain&&!hub&&new RegExp(`\\b${town}\\b`).test(x)&&!THEIRS4.test(x))return 'farm';
 const r=placeParse({mode:c.mode,destPlace:c.destPlace},t);if(r!=='other'||!/^D/.test(term||'')||!plain)return r;
 const rest=x.replace(SITE4,' ').replace(THEIRS4,' ').replace(LINK4,' ').replace(/\s+/g,' ').trim(),D=DESTS2[c.dest];return rest&&[c.destPlace,D&&D.city].some(p=>p&&placeParse({mode:c.mode,destPlace:p},rest)==='dest')?'dest':'other'};
/* with the real port of the deal known, the other Colombian port is not the place of the deal either */
export const placeBad=c=>{const g=placeIs(c,c.pi.place);return ['','other'].includes(g)||!!c.portReal&&/^(ctg|bun)$/.test(g)&&/^F/.test(c.pi.term)&&!placeWant(c).includes(g)};
export const rightPlace=c=>{if(!placeBad(c))return c.pi.place;const w=placeWant(c)[0];
 if(String(c.dealPlace||'').length>4&&placeWant(c).includes(placeIs(c,c.dealPlace)))return c.dealPlace;
 return w==='farm'?`Our plant, ${PRODUCTS2[c.product].origin[0]}`:w==='dest'?c.destPlace:c.portName};
export function truth(c){const p=PRODUCTS2[c.product],b=BUYERS2.find(x=>x.id===c.buyer),D=DESTS2[c.dest];
 return {awb:{shipper:COMPANY4.name,consignee:b.co,from:c.mode==='air'?'Bogotá (BOG)':c.portName,to:c.destPlace,pieces:String(c.pl.pallets),gross:String(gw(c)),goods:`${c.qty} ${p.box?'boxes':'bags'} · ${p.name[0]}`},
  dex:{exporter:`${COMPANY4.name} · NIT ${COMPANY4.nit}`,buyer:b.co,country:D.country[0],hs:hsDex(c),qty:String(c.qty),net:String(c.pl.net),gross:String(gw(c)),invNo:c.invNo,value:fobOf(c).toFixed(2),freight:(inF(c)?(c.pi.freight||0):0).toFixed(2),ins:(inI(c)?(c.pi.premium||0):0).toFixed(2)}}}
/* the DEX declares the FOB value in USD; freight and insurance go in their own boxes (form 600, boxes 108, 119, 120) */
export const fobOf=c=>r2(c.pi.total-(inF(c)?(c.pi.freight||0):0)-(inI(c)?(c.pi.premium||0):0));

/* another real terminal or port that a typist picks by mistake */
const OTHER_TO={'Miami (MIA)':'Fort Lauderdale (FLL)','London Heathrow (LHR)':'London Gatwick (LGW)','Tokyo Narita (NRT)':'Tokyo Haneda (HND)','Amsterdam Schiphol (AMS)':'Rotterdam The Hague (RTM)','Toronto (YYZ)':'Toronto City (YTZ)',
 'Port Everglades, FL':'Jacksonville, FL','Montreal, QC':'Halifax, NS','Felixstowe':'Southampton','Rotterdam':'Antwerp','Yokohama':'Kobe'};
const swapDigits=(r,s)=>{const d=s.replace(/\D/g,'');if(d.length<2)return String(Number(s)+1);const i=Math.floor(r()*(d.length-1));return s.replace(d,d.slice(0,i)+d[i+1]+d[i]+d.slice(i+2))};

/* plausible mistakes a forwarder or an agency makes when typing a draft. `forced` are the ones that follow from earlier
   stages; `stale` fields keep the figure from before a mid-shift change */
function seedErrors(r,c,T,forced){const pick=a=>a[Math.floor(r()*a.length)],other=BUYERS2.filter(b=>b.id!==c.buyer&&!b.chain);
 const was=String(c.weighed!=null?c.weighed:c.pl.gross),cands=[
  ['awb','gross',()=>{const v=swapDigits(r,T.awb.gross);return Math.abs(Number(v)-Number(T.awb.gross))>.5?v:String(r2(Number(T.awb.gross)+10))}],
  ['awb','pieces',()=>String(Number(T.awb.pieces)+1)],
  ['awb','consignee',()=>pick(other).co],
  ['awb','to',()=>OTHER_TO[T.awb.to]||T.awb.to],
  ['dex','value',()=>(fobOf(c)<c.pi.total-1?c.pi.total:c.pi.listTotal&&Math.abs(c.pi.listTotal-c.pi.total)>1?c.pi.listTotal:r2(c.pi.total*1.05)).toFixed(2)],
  /* before a repacking the draft copies the gross weight it had then, never a later one */
  ['dex','net',()=>c.mid?was:T.dex.gross],
  /* ten digits: sometimes the six are right and the national ones are not */
  ['dex','hs',()=>{const h=T.dex.hs;if(h.replace(/\D/g,'').length===10&&r()<.5)return h.slice(0,8)+(h.slice(8,10)==='10'?'90':'10')+h.slice(10);return h.slice(0,5)+String((Number(h.slice(5,6))+1)%10)+h.slice(6)}],
  ['dex','invNo',()=>c.prevInv],
  ['dex','qty',()=>String(c.qty+(c.qty>20?10:1))],
  ['dex','country',()=>pick(Object.values(DESTS2).filter(d=>d.country[0]!==T.dex.country).map(d=>d.country[0]))]];
 const n=c.mid?3:c.nErr||(2+Math.floor(r()*2)),out={awb:{},dex:{}},errs=[];
 const put=(doc,f,v)=>{if(v!==T[doc][f]&&!errs.includes(doc+'.'+f)){out[doc][f]=v;errs.push(doc+'.'+f)}};
 /* the drafts were typed before the change that arrives mid-shift: both gross weights are stale, plus one typing error */
 if(c.mid){put('awb','gross',was);put('dex','gross',was)}
 for(const [doc,f,v] of forced)if(!(c.mid&&f==='gross'))put(doc,f,v);
 const pool=cands.filter(([d,f])=>!errs.includes(d+'.'+f)&&!(c.mid&&f==='gross'));
 while(errs.length<n&&pool.length){const k=Math.floor(r()*pool.length),[doc,f,mk]=pool.splice(k,1)[0];put(doc,f,mk())}
 return {wrong:out,errs}}

/* what the mistakes of earlier stages change in this case (each one is told on the desk with its own words) */
export const INH4=['sig','ica','piDiff','longValid','noValid','weight'];
function applyInherit(c,inh,deal){const forced=[];c.inhKeys=inh.filter(k=>INH4.includes(k));const has=k=>c.inhKeys.includes(k),split=inF(c);
 /* the freight went up while an offer stayed open: a price that includes it keeps the total and shows the new freight */
 if(has('longValid')||has('noValid')){if(split){c.pi.oldFreight=c.pi.freight;{const f=c.pi.freight||c.pi.total*.08;c.pi.freight=r2(Math.min(f*1.2,f+fobOf(c)*.5))}forced.push(['dex','freight',(c.pi.oldFreight||0).toFixed(2)])}
  else{c.newList=r2(c.pi.total*1.06);forced.push(['dex','value',c.newList.toFixed(2)])}}
 /* a relay of before, without the pro forma as it was written. With the deal known, only a different payment can be shown;
    without it the case keeps the figures it always had, and no text calls them «what was agreed» (guess) */
 if(has('piDiff')&&!c.piBad&&!c.pfKnown){const pay=c.pi.pay==='lc'?'oa':'lc';
  if(!deal)c.piBad={total:r2(c.pi.total*1.04),unit:r2(c.pi.unitPrice*1.04),pay,guess:true};
  else if(!deal.piOk&&deal.piPay!==c.pi.pay)c.piBad={total:c.pi.total,unit:c.pi.unitPrice,pay:PAYMENTS2[deal.piPay]?deal.piPay:null}}
 /* the packing list did not match the scale: the terminal weighed and counted again. The ticket carries the real figures, and
    the drafts the ones the student's list gave them; a relay of before has no real figures and keeps its estimate */
 if(c.plBad){for(const [doc,f,k,to] of [['awb','gross','gross',.5],['dex','net','net',.5],['awb','pieces','pallets',0]]){const v=c.plBad[k];if(v>0&&Math.abs(v-c.pl[k])>to)forced.push([doc,f,String(v)])}}
 else if(has('weight')&&!c.plKnown){c.weighed=r2(c.pl.gross+Math.max(6,Math.round(c.pl.gross*.03)));forced.push(['awb','gross',String(c.pl.gross)])}
 return forced}
/* the mistakes that need the truth of the drafts */
function lateForced(c,T){const out=[],has=k=>(c.inhKeys||[]).includes(k);
 if(has('sig'))out.push(['dex','exporter',T.dex.exporter.replace('901.482.337-5','901.482.373-5')]);
 if(has('ica'))out.push(['awb','goods',T.awb.goods.replace(/^\d+/,String(c.qty-Math.max(1,Math.round(c.qty*.1))))]);
 return out}

/* what the relay of today says for sure: the deal beside the pro forma as it was written (pi.agreed and pi.pf, stage 2) and the
   true count and weights beside the list as it was written (real and list, stage 3). The case is played with the real ones and
   the papers on the desk show the written ones, only when they differ */
function readReal(c,from,P,n){const A=P.agreed&&typeof P.agreed==='object'?P.agreed:null,W=P.pf&&typeof P.pf==='object'&&Array.isArray(P.pf.bad)?P.pf:null;
 if(A&&n(A.total)){if(hasF(c.pi.term)&&A.freight===0)c.pi.noF=true;if(hasI(c.pi.term)&&A.premium===0)c.pi.noI=true}
 if(A&&W&&n(A.total)&&A.total>(inF(c)?n(A.freight)||0:0)+(inI(c)?n(A.premium)||0:0)){c.pfKnown=true;c.pi.freight=n(A.freight)||0;c.pi.premium=n(A.premium)||0;
  if(PAYMENTS2[A.pay])c.pi.pay=A.pay;c.pi.lead=n(A.lead);c.pi.valid=A.valid||null;
  /* the order is written as quantity × unit price in cents, like a right pro forma */
  if(c.pi.total==null||c.pi.unitPrice==null||W.bad.some(k=>k==='total'||k==='unit')){const u=r2(n(A.unitPrice)||A.total/c.qty),t=r2(u*c.qty);if(Math.abs(t-A.total)<=c.qty*.005+.01){c.pi.unitPrice=u;c.pi.total=t}else{c.pi.total=r2(A.total);c.pi.unitPrice=r4(c.pi.total/c.qty)}}
  if(W.bad.length)c.piBad={qty:W.qty,unit:W.unit,total:W.total,pay:W.pay,lead:W.lead,valid:W.valid}}
 const R=from.real,L=from.list;if(R&&typeof R==='object'&&Number.isInteger(n(R.pallets))&&n(R.net)&&n(R.gross)>n(R.net)){c.plKnown=true;c.pl={pallets:R.pallets,net:R.net,gross:R.gross,type:from.palletType};
  if(from.listBad&&L&&typeof L==='object'){c.plBad={pallets:L.pallets??null,net:L.net??null,gross:L.gross??null};c.weighed=R.gross}}}

const ORDER=['rose','gulupa','physalis','cosmetic','coffee','candy','swim'];
export function genCase4(seed,idx,base,opt={}){const r=rng(seed*7907+idx*65537+11),pick=a=>a[Math.floor(r()*a.length)];
 const from=opt.from&&opt.from.stage===3&&PRODUCTS2[opt.from.product]?opt.from:null;let c,deal=null;
 if(from){const P=from.pi||{},n=v=>typeof v==='number'&&Number.isFinite(v)&&v>0?v:null,whole=v=>Number.isInteger(n(v))?v:null;
  /* an impossible figure (zero, negative, half a pallet, more pallets than boxes) counts as a blank */
  /* a chain shipment that lost its buyer, destination or quantity gets them from the product's usual buyer (noted as a gap) */
  const fb=BUYERS2.find(b=>b.id===from.buyer)||BUYERS2.find(b=>b.dest===from.dest&&!b.chain)||BUYERS2[0];
  c={product:from.product,qty:whole(from.qty),buyer:fb.id,dest:from.dest||fb.dest,destPlace:from.destPlace||(PRODUCTS2[from.product].mode==='air'?DESTS2[from.dest||fb.dest].air:DESTS2[from.dest||fb.dest].sea),mode:/^(air|sea)$/.test(from.mode)?from.mode:PRODUCTS2[from.product].mode,ship:from.ship,po:from.po||from.ref,
   pl:{pallets:whole(from.pallets),net:n(from.totNet),gross:n(from.totGross),type:from.palletType},
   pi:{total:n(P.total)&&r2(P.total),unitPrice:n(P.unitPrice),term:P.term||'FCA',place:P.placeTxt||'',pay:P.pay||'cia',freight:n(P.freight)||0,premium:n(P.premium)||0,hs:P.hs||PRODUCTS2[from.product].hs},fromChain:true};
  /* a chain shipment whose earlier stages left blanks gets the values a careful colleague would have written (noted on the desk) */
  const c3=genCase3(seed,idx,base,{product:c.product,qty:c.qty,buyer:c.buyer}),pp=plan({...c3,pallet:c.pl.type||bestOffer(c3).type});let gap=!from.buyer||!from.dest||c.qty==null;if(c.qty==null)c.qty=c3.qty;
  readReal(c,from,P,n);
  if(!c.plKnown){if(c.pl.pallets==null||c.pl.pallets>c.qty){c.pl.pallets=pp.pallets;gap=true}if(c.pl.net==null){c.pl.net=pp.totNet;gap=true}
  /* the gross weight is always above the net one */
  if(c.pl.gross==null||c.pl.gross<=c.pl.net){c.pl.gross=pp.totGross;gap=true}if(c.pl.gross<=c.pl.net)c.pl.net=pp.totNet}
  /* the real deal of stage 2 (the relay carries it since Dec 2026): the buyer's purchase order says it and it is the one that
     goes on; the pro forma shows what the student wrote. Within the rounding of the unit price both are the same deal */
  const A=P.agreed&&typeof P.agreed==='object'?P.agreed:{},apart=(f,p)=>(inF(c)?f:0)+(inI(c)?p:0),af=n(A.freight)||c.pi.freight,ap=n(A.premium)||c.pi.premium;c.dealPlace=typeof A.place==='string'?A.place:'';
  if(c.pfKnown);else if(n(A.total)&&A.total>apart(af,ap)){deal={piPay:P.piPay,piOk:!!(from.carry&&from.carry.piOk)};c.pi.freight=af;c.pi.premium=ap;const w={total:c.pi.total,unit:c.pi.unitPrice};
   if(!(w.total!=null&&Math.abs(w.total-A.total)<=Math.max(1,c.qty*.005+.01)&&w.unit!=null&&Math.abs(w.unit-A.total/c.qty)<=.011)){c.piBad={...w,pay:PAYMENTS2[P.piPay]?P.piPay:c.pi.pay};/* the order is written as quantity × unit price in cents, like a right pro forma */const u=r2(n(A.unitPrice)||A.total/c.qty),t=r2(u*c.qty);if(Math.abs(t-A.total)<=c.qty*.005+.01){c.pi.unitPrice=u;c.pi.total=t}else{c.pi.total=r2(A.total);c.pi.unitPrice=r4(c.pi.total/c.qty)}}}
  /* a total that does not even pay its own freight and insurance is a blank too */
  if(c.pi.total==null||c.pi.total/c.qty<.01||c.pi.total<=apart(c.pi.freight,c.pi.premium)){gap=true;const u=r2((PRODUCTS2[c.product].cost[0]+PRODUCTS2[c.product].cost[1])/2/0.72);c.pi.total=r2(u*c.qty+apart(c.pi.freight,c.pi.premium));c.pi.unitPrice=r4(c.pi.total/c.qty)}
  /* a price that includes freight or insurance without its figure: game estimate (10 % freight, 0.45 % insurance) */
  if(inF(c)&&!(c.pi.freight>0)){c.pi.freight=r2(c.pi.total*.1);gap=true}if(inI(c)&&!(c.pi.premium>0)){c.pi.premium=r2(c.pi.total*.0045);gap=true}
  if(c.pi.unitPrice==null)c.pi.unitPrice=r4(c.pi.total/c.qty);
  /* a pro forma whose unit price times quantity does not give its total: the total the buyer accepted governs */
  else if(Math.abs(r2(c.pi.unitPrice*c.qty)-c.pi.total)>1){c.pi.unitPrice=r4(c.pi.total/c.qty);c.pi.unitFixed=true}c.patched=gap}
 else{const c3=genCase3(seed,idx,base,{product:opt.product,buyer:opt.buyer,qty:opt.qty}),off=bestOffer(c3),pp=plan({...c3,pallet:off.type}),p=PRODUCTS2[c3.product];
  const term=opt.term||pick(['FCA','FCA','CPT','CIP']),unit0=r2((p.cost[0]+p.cost[1])/2/0.72*(0.95+r()*0.1));
  let unit=unit0;if(term!=='FCA')unit=r2(unit0*1.14);
  const pct=term==='FCA'?0:0.08+r()*0.08,rate=Math.round((0.89+r()*0.06)*1000)/1000;let qty=c3.qty,pl=pp;
  /* for the EU and the UK, most of the time the value lands just under or over EUR 6,000 so the rule matters */
  if((c3.dest==='uk'||c3.dest==='nl')&&opt.qty==null&&r()<.6){const goal=6000*(1+(r()*.14-.07));qty=Math.max(2,Math.round(goal/rate/(unit*(1-pct-(term==='CIP'?0.0045:0)))));pl=plan({...c3,qty,pallet:off.type})}
  c={rate,product:c3.product,qty,buyer:c3.buyer,dest:c3.dest,destPlace:c3.destPlace,mode:c3.mode,ship:c3.ship,po:c3.ref,
   pl:{pallets:pl.pallets,net:pl.totNet,gross:pl.totGross,type:off.type},pi:{unitPrice:unit,total:r2(unit*qty),term,place:term==='FCA'?(c3.mode==='air'?'Bogotá, El Dorado Airport (BOG)':'Cartagena (Colombia)'):c3.destPlace,pay:pick(['cia','lc','dp','oa']),hs:p.hs},fromChain:false};
  if(term!=='FCA'){c.pi.freight=r2(c.pi.total*pct);c.pi.premium=term==='CIP'?r2(c.pi.total*0.0045):0}else{c.pi.freight=0;c.pi.premium=0}
  if(r()<.4)c.pi.listTotal=r2(c.pi.total/(1-pick([.03,.04,.05])))}
 /* the port of departure of a sea shipment is the one of the pro forma */
 const port=from&&/^(ctg|bun)$/.test((from.pi||{}).port)?from.pi.port:'';if(port&&c.mode==='sea')c.portReal=true;
 c.portName=c.mode==='air'?'Bogotá (BOG)':port?(port==='bun'?'Buenaventura (Colombia)':'Cartagena (Colombia)'):/buenaventura/i.test(c.pi.place||'')||/buenaventura|^bun$/i.test(c.dealPlace||'')||from&&(from.pi||{}).place==='bun'?'Buenaventura (Colombia)':'Cartagena (Colombia)';c.base=base;c.ref=c.po;
 /* a relay with the kind of place but without its text */
 if(from&&!String(c.pi.place).trim()&&placeWant(c).includes((from.pi||{}).place))c.pi.place=rightPlace(c);
 if(c.rate==null)c.rate=Math.round((0.89+r()*0.06)*1000)/1000;
 /* difficulty grows with the case number: two clean differences first; then a change mid-shift; then three differences */
 c.diff=opt.diff!=null?opt.diff:Math.max(0,Math.min(3,idx|0));
 c.nErr=opt.nErr||(c.diff<1?2:c.diff>=3?3:null);
 const inherited=applyInherit(c,Array.isArray(opt.inherit)?opt.inherit:[],deal);
 /* a case never carries more than three differences: with four inherited ones the price or freight one is left out of the
    drafts (the change itself and its mail stay) */
 const late=['sig','ica'].filter(k=>c.inhKeys.includes(k)).length,price=inherited.findIndex(x=>x[1]==='value'||x[1]==='freight');
 if(inherited.length+late>3&&price>-1)inherited.splice(price,1);
 for(const f of ['pieces','net'])if(inherited.length+late>3){const k=inherited.findIndex(x=>x[1]===f);if(k>-1)inherited.splice(k,1)}
 const other=inherited.filter(x=>x[1]!=='gross').length+late;
 /* in about half of the cases from the second on, one box had to be repacked after the packing list was signed (never in
    the induction nor in the class solution, nor when two earlier mistakes already fill the drafts) */
 const coin=opt.mid!=null?opt.mid:rng(seed*104729+idx*7919+5)()<.5;
 if(c.diff>=1&&!opt.noMid&&coin&&other<=1){const was=c.weighed!=null?c.weighed:c.pl.gross;c.mid={gross:r2(was+Math.max(4,Math.round(was*.02)))}}
 c.eur=r2(fobOf(c)*c.rate);
 c.prevInv=`FV-2027-${String(400+Math.floor(r()*80)+idx).padStart(4,'0')}`;c.invNo=c.prevInv.replace(/\d+$/,d=>String(Number(d)+1).padStart(4,'0'));
 const T=truth(c),S=seedErrors(r,c,T,[...inherited,...lateForced(c,T)]);c.wrong=S.wrong;c.errs=S.errs;c.origin=originFor(c.dest,c.eur,c.product);
 return c}

export function tourCase4(){return genCase4(20270115,0,FIX4,{product:'cosmetic',buyer:'b3',qty:40,term:'CIP',nErr:2,noMid:true})}
export function demoCase4(){return genCase4(20270116,1,FIX4,{product:'rose',buyer:'b1',qty:80,term:'FCA',nErr:3,noMid:true})}
