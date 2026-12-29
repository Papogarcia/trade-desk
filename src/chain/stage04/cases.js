/* Cadena exportadora · Etapa 4 — casos: la proforma y la lista de empaque que llegan (del envío propio o de práctica),
   el talonario de facturas, la tasa del día y los dos borradores de terceros con diferencias sembradas. */
import {PRODUCTS2,DESTS2,BUYERS2,originFor} from './data.js';
import {genCase3,plan,bestOffer} from '../stage03/cases.js';
import {PACK3,PALLETS3,boxOf} from '../stage03/data.js';
import {rng,addDays} from '../stage0/cases.js';
import {hsOf6} from '../stage06/data.js';
export const FIX4='2027-01-15';
const r2=n=>Math.round(n*100)/100,r4=n=>Math.round(n*1e4)/1e4;
export const COMPANY4={name:'Ruta Andina Export S.A.S.',nit:'901.482.337-5',city:'Bogotá, Colombia'};

/* the right values of every field of both drafts, from the invoice and the packing list */
/* the gross weight that rules: the one of a later reweighing (mid-shift repacking, or the terminal ticket that showed a
   wrong packing list) over the packing list of stage 3 */
export const gw=c=>c.mid?c.mid.gross:c.weighed!=null?c.weighed:c.pl.gross;
/* Incoterms whose price carries the main freight (and, for CIP and CIF, the insurance): a chain shipment may bring any */
export const hasF=t=>/^(CPT|CIP|CIF|CFR|DAP|DPU|DDP)$/.test(t),hasI=t=>/^(CIP|CIF)$/.test(t);
const d6=s=>String(s??'').replace(/\D/g,'').slice(0,6);
/* the subheading of the product (the pro forma may carry a wrong one from earlier stages) and the Colombian 10-digit
   one the export declaration takes, when the classification of stage 0 gives it */
export const hsRight=c=>{const h=hsOf6(c.product);return h&&d6(h)!==d6(c.pi.hs)?h:c.pi.hs};
export const hsDex=c=>{const h=String(hsOf6(c.product)||'');return h.replace(/\D/g,'').length===10?h:hsRight(c)};
export function truth(c){const p=PRODUCTS2[c.product],b=BUYERS2.find(x=>x.id===c.buyer),D=DESTS2[c.dest];
 return {awb:{shipper:COMPANY4.name,consignee:b.co,from:c.mode==='air'?'Bogotá (BOG)':c.portName,to:c.destPlace,pieces:String(c.pl.pallets),gross:String(gw(c)),goods:`${c.qty} ${p.box?'boxes':'bags'} · ${p.name[0]}`},
  dex:{exporter:`${COMPANY4.name} · NIT ${COMPANY4.nit}`,buyer:b.co,country:D.country[0],hs:hsDex(c),qty:String(c.qty),net:String(c.pl.net),gross:String(gw(c)),invNo:c.invNo,value:fobOf(c).toFixed(2),freight:(hasF(c.pi.term)?(c.pi.freight||0):0).toFixed(2),ins:(hasI(c.pi.term)?(c.pi.premium||0):0).toFixed(2)}}}
/* the DEX declares the FOB value in USD; freight and insurance go in their own boxes (form 600, boxes 108, 119, 120) */
export const fobOf=c=>r2(c.pi.total-(hasF(c.pi.term)?(c.pi.freight||0):0)-(hasI(c.pi.term)?(c.pi.premium||0):0));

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
function applyInherit(c,inh){const forced=[];c.inhKeys=inh.filter(k=>INH4.includes(k));const has=k=>c.inhKeys.includes(k),split=hasF(c.pi.term);
 /* the freight went up while an offer stayed open: a price that includes it keeps the total and shows the new freight */
 if(has('longValid')||has('noValid')){if(split){c.pi.oldFreight=c.pi.freight;c.pi.freight=r2((c.pi.freight||c.pi.total*.08)*1.2);forced.push(['dex','freight',(c.pi.oldFreight||0).toFixed(2)])}
  else{c.newList=r2(c.pi.total*1.06);forced.push(['dex','value',c.newList.toFixed(2)])}}
 /* the pro forma that went out had a wrong figure: the buyer's purchase order says what was agreed */
 if(has('piDiff')){const pay=c.pi.pay==='lc'?'oa':'lc';c.piBad={total:r2(c.pi.total*1.04),unit:r2(c.pi.unitPrice*1.04),pay}}
 /* the packing list did not match the scale: the terminal weighed again */
 if(has('weight')){c.weighed=r2(c.pl.gross+Math.max(6,Math.round(c.pl.gross*.03)));forced.push(['awb','gross',String(c.pl.gross)])}
 return forced}
/* the mistakes that need the truth of the drafts */
function lateForced(c,T){const out=[],has=k=>(c.inhKeys||[]).includes(k);
 if(has('sig'))out.push(['dex','exporter',T.dex.exporter.replace('901.482.337-5','901.482.373-5')]);
 if(has('ica'))out.push(['awb','goods',T.awb.goods.replace(/^\d+/,String(c.qty-Math.max(1,Math.round(c.qty*.1))))]);
 return out}

const ORDER=['rose','gulupa','physalis','cosmetic','coffee','candy','swim'];
export function genCase4(seed,idx,base,opt={}){const r=rng(seed*7907+idx*65537+11),pick=a=>a[Math.floor(r()*a.length)];
 const from=opt.from&&opt.from.stage===3&&PRODUCTS2[opt.from.product]?opt.from:null;let c;
 if(from){const P=from.pi||{};
  /* a chain shipment that lost its buyer, destination or quantity gets them from the product's usual buyer (noted as a gap) */
  const fb=BUYERS2.find(b=>b.id===from.buyer)||BUYERS2.find(b=>b.dest===from.dest&&!b.chain)||BUYERS2[0];
  c={product:from.product,qty:Number.isFinite(from.qty)&&from.qty>0?from.qty:null,buyer:fb.id,dest:from.dest||fb.dest,destPlace:from.destPlace||(PRODUCTS2[from.product].mode==='air'?DESTS2[from.dest||fb.dest].air:DESTS2[from.dest||fb.dest].sea),mode:from.mode,ship:from.ship,po:from.po||from.ref,
   pl:{pallets:Number.isFinite(from.pallets)?from.pallets:null,net:Number.isFinite(from.totNet)?from.totNet:null,gross:Number.isFinite(from.totGross)?from.totGross:null,type:from.palletType},
   pi:{total:P.total,unitPrice:P.unitPrice,term:P.term||'FCA',place:P.placeTxt||'',pay:P.pay||'cia',freight:P.freight||0,premium:P.premium||0,hs:P.hs||PRODUCTS2[from.product].hs},fromChain:true};
  /* a chain shipment whose earlier stages left blanks gets the values a careful colleague would have written (noted on the desk) */
  const c3=genCase3(seed,idx,base,{product:c.product,qty:c.qty,buyer:c.buyer}),pp=plan({...c3,pallet:c.pl.type||bestOffer(c3).type});let gap=!from.buyer||!from.dest||c.qty==null;if(c.qty==null)c.qty=c3.qty;
  if(c.pl.pallets==null){c.pl.pallets=pp.pallets;gap=true}if(c.pl.net==null){c.pl.net=pp.totNet;gap=true}if(c.pl.gross==null){c.pl.gross=pp.totGross;gap=true}
  if(!Number.isFinite(c.pi.total)){gap=true;const u=r2((PRODUCTS2[c.product].cost[0]+PRODUCTS2[c.product].cost[1])/2/0.72);c.pi.unitPrice=u;c.pi.total=r2(u*c.qty)}
  /* a price that includes freight or insurance without its figure: game estimate (10 % freight, 0.45 % insurance) */
  if(hasF(c.pi.term)&&!(c.pi.freight>0)){c.pi.freight=r2(c.pi.total*.1);gap=true}if(hasI(c.pi.term)&&!(c.pi.premium>0)){c.pi.premium=r2(c.pi.total*.0045);gap=true}
  if(!Number.isFinite(c.pi.unitPrice))c.pi.unitPrice=r4(c.pi.total/c.qty);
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
 c.portName=c.mode==='air'?'Bogotá (BOG)':/buenaventura/i.test(c.pi.place||'')?'Buenaventura (Colombia)':'Cartagena (Colombia)';c.base=base;c.ref=c.po;
 if(c.rate==null)c.rate=Math.round((0.89+r()*0.06)*1000)/1000;
 /* difficulty grows with the case number: two clean differences first; then a change mid-shift; then three differences */
 c.diff=opt.diff!=null?opt.diff:Math.max(0,Math.min(3,idx|0));
 c.nErr=opt.nErr||(c.diff<1?2:c.diff>=3?3:null);
const inherited=applyInherit(c,Array.isArray(opt.inherit)?opt.inherit:[]);
 /* a case never carries more than three differences: with four inherited ones the price or freight one is left out of the
    drafts (the change itself and its mail stay) */
 const late=['sig','ica'].filter(k=>c.inhKeys.includes(k)).length,price=inherited.findIndex(x=>x[1]==='value'||x[1]==='freight');
 if(inherited.length+late>3&&price>-1)inherited.splice(price,1);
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
