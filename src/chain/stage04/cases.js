/* Cadena exportadora · Etapa 4 — casos: la proforma y la lista de empaque que llegan (del envío propio o de práctica),
   el talonario de facturas, la tasa del día y los dos borradores de terceros con diferencias sembradas. */
import {PRODUCTS2,DESTS2,BUYERS2,originFor} from './data.js';
import {genCase3,plan,bestOffer} from '../stage03/cases.js';
import {PACK3,PALLETS3,boxOf} from '../stage03/data.js';
import {rng,addDays} from '../stage0/cases.js';
export const FIX4='2027-01-15';
const r2=n=>Math.round(n*100)/100;
export const COMPANY4={name:'Ruta Andina Export S.A.S.',nit:'901.482.337-5',city:'Bogotá, Colombia'};

/* the right values of every field of both drafts, from the invoice and the packing list */
export function truth(c){const p=PRODUCTS2[c.product],b=BUYERS2.find(x=>x.id===c.buyer),D=DESTS2[c.dest];
 return {awb:{shipper:COMPANY4.name,consignee:b.co,from:c.mode==='air'?'Bogotá (BOG)':c.portName,to:c.destPlace,pieces:String(c.pl.pallets),gross:String(c.pl.gross),goods:`${c.qty} ${p.box?'boxes':'bags'} · ${p.name[0]}`},
  dex:{exporter:`${COMPANY4.name} · NIT ${COMPANY4.nit}`,buyer:b.co,country:D.country[0],hs:c.pi.hs,qty:String(c.qty),net:String(c.pl.net),gross:String(c.pl.gross),invNo:c.invNo,value:fobOf(c).toFixed(2),freight:(c.pi.term==='CPT'||c.pi.term==='CIP'?(c.pi.freight||0):0).toFixed(2),ins:(c.pi.term==='CIP'?(c.pi.premium||0):0).toFixed(2)}}}
/* the DEX declares the FOB value in USD; freight and insurance go in their own boxes (form 600, boxes 108, 119, 120) */
export const fobOf=c=>r2(c.pi.total-(c.pi.term==='CPT'||c.pi.term==='CIP'?(c.pi.freight||0):0)-(c.pi.term==='CIP'?(c.pi.premium||0):0));

/* plausible mistakes a forwarder or an agency makes when typing a draft */
function seedErrors(r,c,T){const pick=a=>a[Math.floor(r()*a.length)],other=BUYERS2.filter(b=>b.id!==c.buyer&&!b.chain),swap=s=>{const d=s.replace(/\D/g,'');if(d.length<2)return String(Number(s)+1);const i=Math.floor(r()*(d.length-1));return s.replace(d,d.slice(0,i)+d[i+1]+d[i]+d.slice(i+2))};
 const cands=[
  ['awb','gross',()=>{const v=swap(T.awb.gross);return v===T.awb.gross?String(r2(Number(T.awb.gross)+10)):v}],
  ['awb','pieces',()=>String(Number(T.awb.pieces)+1)],
  ['awb','consignee',()=>pick(other).co],
  ['awb','to',()=>({'Miami (MIA)':'Fort Lauderdale (FLL)','London Heathrow (LHR)':'London Gatwick (LGW)','Tokyo Narita (NRT)':'Tokyo Haneda (HND)','Amsterdam Schiphol (AMS)':'Rotterdam The Hague (RTM)','Toronto (YYZ)':'Toronto City (YTZ)'}[T.awb.to]||T.awb.to+' (other terminal)')],
  ['dex','value',()=>(fobOf(c)<c.pi.total-1?c.pi.total:c.pi.listTotal&&Math.abs(c.pi.listTotal-c.pi.total)>1?c.pi.listTotal:r2(c.pi.total*1.05)).toFixed(2)],
  ['dex','net',()=>T.dex.gross],
  ['dex','hs',()=>c.pi.hs.slice(0,5)+String((Number(c.pi.hs.slice(5,6))+1)%10)+c.pi.hs.slice(6)],
  ['dex','invNo',()=>c.prevInv],
  ['dex','qty',()=>String(c.qty+(c.qty>20?10:1))],
  ['dex','country',()=>pick(Object.values(DESTS2).filter(d=>d.country[0]!==T.dex.country).map(d=>d.country[0]))]];
 const n=c.nErr||(2+Math.floor(r()*2)),out={awb:{},dex:{}};const pool=cands.slice();const errs=[];
 while(errs.length<n&&pool.length){const k=Math.floor(r()*pool.length),[doc,f,mk]=pool.splice(k,1)[0];const v=mk();if(v!==T[doc][f]){out[doc][f]=v;errs.push(doc+'.'+f)}}
 return {wrong:out,errs}}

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
  if(!Number.isFinite(c.pi.unitPrice))c.pi.unitPrice=r2(c.pi.total/c.qty);
  /* a pro forma whose unit price times quantity does not give its total: the total the buyer accepted governs */
  else if(Math.abs(r2(c.pi.unitPrice*c.qty)-c.pi.total)>1){c.pi.unitPrice=r2(c.pi.total/c.qty);c.pi.unitFixed=true}c.patched=gap}
 else{const c3=genCase3(seed,idx,base,{product:opt.product,buyer:opt.buyer,qty:opt.qty}),off=bestOffer(c3),pp=plan({...c3,pallet:off.type}),p=PRODUCTS2[c3.product];
  const term=opt.term||pick(['FCA','FCA','CPT','CIP']),unit0=r2((p.cost[0]+p.cost[1])/2/0.72*(0.95+r()*0.1));
  let unit=unit0;if(term!=='FCA')unit=r2(unit0*1.14);
  /* for the EU and the UK, sometimes put the value just under or over EUR 6,000 so the rule matters */
  c={product:c3.product,qty:c3.qty,buyer:c3.buyer,dest:c3.dest,destPlace:c3.destPlace,mode:c3.mode,ship:c3.ship,po:c3.ref,
   pl:{pallets:pp.pallets,net:pp.totNet,gross:pp.totGross,type:off.type},pi:{unitPrice:unit,total:r2(unit*c3.qty),term,place:term==='FCA'?(c3.mode==='air'?'Bogotá, El Dorado Airport (BOG)':'Cartagena (Colombia)'):c3.destPlace,pay:pick(['cia','lc','dp','oa']),hs:p.hs},fromChain:false};
  if(term!=='FCA'){c.pi.freight=r2(c.pi.total*(0.08+r()*0.08));c.pi.premium=term==='CIP'?r2(c.pi.total*0.0045):0}else{c.pi.freight=0;c.pi.premium=0}
  if(r()<.4)c.pi.listTotal=r2(c.pi.total/(1-pick([.03,.04,.05])))}
 const p=PRODUCTS2[c.product];
 c.portName=c.mode==='air'?'Bogotá (BOG)':'Cartagena (Colombia)';c.base=base;c.ref=c.po;
 c.rate=Math.round((0.89+r()*0.06)*1000)/1000;c.eur=r2(fobOf(c)*c.rate);
 c.prevInv=`FV-2027-${String(400+Math.floor(r()*80)+idx).padStart(4,'0')}`;c.invNo=c.prevInv.replace(/\d+$/,d=>String(Number(d)+1).padStart(4,'0'));
 c.nErr=opt.nErr||null;
 const T=truth(c),S=seedErrors(r,c,T);c.wrong=S.wrong;c.errs=S.errs;c.origin=originFor(c.dest,c.eur);
 return c}

export function tourCase4(){return genCase4(20270115,0,FIX4,{product:'cosmetic',buyer:'b3',qty:40,term:'CIP',nErr:2})}
export function demoCase4(){return genCase4(20270116,1,FIX4,{product:'rose',buyer:'b1',qty:80,term:'FCA',nErr:3})}
