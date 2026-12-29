/* Cadena exportadora · Etapa 5 — casos: el envío que llega de la etapa 4 (o uno de práctica), las salidas posibles
   (vuelos o motonaves, con trampas visibles en la tabla), la confirmación del transportador con diferencias sembradas
   y los datos del contenedor. Las horas se cuentan desde la medianoche del día del caso (hora de Bogotá). */
import {prod5,temp5,vent5,needsCold5,TARE5,AIRLINES5,LINES5,VESSELS5,TRANSIT_AIR5,TRANSIT_SEA5,DRIVE5,DEPOT5,STUFF5,FREE5,MARGIN5,DESTS2,BUYERS2} from './data.js';
import {genCase4} from '../stage04/cases.js';
import {rng,addDays,fmtDate,fmtDateEs} from '../stage0/cases.js';
const ch5=x=>Math.ceil(x*2-1e-9)/2; /* IATA: rounded up to the next 0.5 kg (same rule as core/util ch5) */
export const FIX5='2027-01-18';
const r2=n=>Math.round(n*100)/100,r1=n=>Math.round(n*10)/10;
export const COMPANY5={name:'Ruta Andina Export S.A.S.',city:'Bogotá, Colombia'};
const DOW=[['Sun','dom'],['Mon','lun'],['Tue','mar'],['Wed','mié'],['Thu','jue'],['Fri','vie'],['Sat','sáb']];
/* "Mon Jan 18 · 14:30" from hours since midnight of the case day */
export function whenOf(base,h,lg){const d=Math.floor(h/24),x=h-d*24,ymd=addDays(base,d),dt=new Date(ymd+'T12:00:00Z'),w=DOW[dt.getUTCDay()][lg==='es'?1:0];
 const hm=String(Math.floor(x+1e-9)).padStart(2,'0')+':'+String(Math.round((x-Math.floor(x+1e-9))*60)).padStart(2,'0');return `${w} ${lg==='es'?fmtDateEs(ymd).replace(/ \d{4}$/,''):fmtDate(ymd).replace(/, \d{4}$/,'')} · ${hm}`}
/* the student's day (0 = today) and "HH:MM" back to hours; NaN when unreadable */
export function hoursOf(day,txt){const m=String(txt||'').trim().match(/^(\d{1,2})[:.h ]?(\d{2})?$/);const d=Number(day);if(!m||!Number.isFinite(d)||day==='')return NaN;const H=Number(m[1]),M=Number(m[2]||0);if(H>23||M>59)return NaN;return d*24+H+M/60}

/* volumetric weight of the pallets: L × W × H cm ÷ 6,000 each */
export const volOf=c=>r2(c.pl.pallets*c.pal[0]*c.pal[1]*c.pal[2]/6000);
export const chargeOf=c=>ch5(Math.max(c.pl.gross,volOf(c)));
export const fault5=(c,o)=>c.mode==='air'?o.fault:o.fault;

function airOptions(r,c,diff){const pick=a=>a[Math.floor(r()*a.length)],ch=chargeOf(c),tr=TRANSIT_AIR5[c.dest]||6,cold=needsCold5(c.product);
 const ready=c.ready,drive=c.drive,deadline=c.deadline,base=pick([1.85,1.95,2.05,2.15,2.3]);
 const cars=AIRLINES5.slice().sort(()=>r()-.5);let ci=0;
 const mk=(dep,o)=>{const a=cars[ci++%cars.length],cutH=o.cutH||pick([4,5,6]);return {id:'',code:a[0]+(100+Math.floor(r()*800)),car:a[1],dep,arr:dep+tr+(o.via?3:0),via:o.via||'',cutH,cut:dep-cutH,cap:Math.round(o.cap),cold:o.cold!==false,rate:r2(o.rate),min:150,fault:o.fault||null}};
 const win=cutH=>[Math.ceil((ready+drive+MARGIN5+cutH+0.5)*2)/2,deadline-tr];
 const inWin=cutH=>{const [lo,hi]=win(cutH);return lo+Math.floor(r()*Math.max(1,(hi-lo)*2+1))/2};
 const L=[];let cutH=pick([4,5,6]);L.push(mk(inWin(cutH),{cutH,cap:ch+150+r()*300,rate:base}));
 cutH=pick([4,6]);L.push(mk(inWin(cutH),{cutH,cap:ch+100+r()*500,rate:base+pick([.2,.3,.45])}));
 const pool=cold?['cap','cold','late','cut']:['cap','late','cut'],n=diff<1?1:diff<3?2:3,dec=pool.sort(()=>r()-.5).slice(0,n);
 const cheaper=()=>r()<.75?base-pick([.15,.2,.3]):base+pick([.05,.1]);
 for(const k of dec){if(k==='cap'){const h=pick([4,6]);L.push(mk(inWin(h),{cutH:h,cap:ch*(.4+r()*.45),rate:cheaper(),fault:'cap'}))}
  if(k==='cold'){const h=4;L.push(mk(inWin(h)-3,{cutH:h,cap:ch+400,rate:cheaper(),cold:false,via:'PTY',fault:'cold'}))}
  if(k==='late'){const h=pick([4,6]);L.push(mk(deadline-tr+pick([1,1.5,2,3]),{cutH:h,cap:ch+300,rate:cheaper(),fault:'late'}))}
  if(k==='cut'){const h=pick([4,5,6]);L.push(mk(Math.floor((ready+drive+h-pick([1,1.5,2]))*2)/2,{cutH:h,cap:ch+300,rate:cheaper(),fault:'cut'}))}}
 /* recheck faults from the numbers (a decoy must fail for its reason only; an "ok" option must pass everything) */
 for(const o of L){const f=[];if(o.cut<ready+drive+MARGIN5)f.push('cut');if(o.arr>deadline)f.push('late');if(cold&&!o.cold)f.push('cold');if(o.cap<ch)f.push('cap');o.fault=f[0]||null;o.faults=f}
 L.sort((a,b)=>a.dep-b.dep);L.forEach((o,i)=>{o.id='f'+(i+1);o.cost=r2(Math.max(o.min,ch*o.rate))});return L}

function seaOptions(r,c,diff){const pick=a=>a[Math.floor(r()*a.length)],tr=TRANSIT_SEA5[c.dest]||12,lines=LINES5.slice().sort(()=>r()-.5),vs=VESSELS5.slice().sort(()=>r()-.5);
 const gateIn=c.ready+STUFF5+c.drive+MARGIN5,docReady=c.docReady,deadline=c.deadline,base=c.reefer?pick([2900,3200,3450]):c.size==='20'?pick([1500,1700,1850]):pick([2200,2450,2700]);
 let vi=0;const mk=(etd,o)=>{const physH=o.physH||pick([24,30,36]);return {id:'',vessel:vs[vi++%vs.length],line:lines[vi%lines.length],voy:String(100+Math.floor(r()*800))+(r()<.5?'N':'E'),etd,eta:etd+tr*24,docCut:etd-(o.docH||72),physCut:etd-physH,equip:o.equip!==false,rate:Math.round(o.rate),fault:null}};
 const etdOk=()=>{const lo=Math.max(gateIn+36,docReady+72);return Math.ceil(lo/24)*24+pick([0,24,48])+18};
 const L=[];L.push(mk(etdOk(),{rate:base}));L.push(mk(etdOk()+24*pick([1,2]),{rate:base+pick([150,250,400])}));
 const pool=['phys','doc','late','equip'],n=diff<1?1:diff<3?2:3,dec=pool.sort(()=>r()-.5).slice(0,n),cheaper=()=>r()<.75?base-pick([120,200,300]):base+pick([50,100]);
 for(const k of dec){if(k==='phys'){const etd=Math.max(Math.ceil((gateIn-6)/24)*24+18,Math.ceil((docReady+72)/24)*24+18);L.push(mk(etd,{rate:cheaper(),physH:Math.max(12,Math.ceil(etd-gateIn+pick([4,8,12])))}))}
  if(k==='doc'){const etd=Math.ceil((docReady+30)/24)*24+18;L.push(mk(etd,{rate:cheaper(),docH:Math.max(24,etd-docReady+pick([6,12])),physH:12}))}
  if(k==='late'){const etd=Math.ceil((deadline-tr*24)/24)*24+18+24*pick([1,2]);L.push(mk(etd,{rate:cheaper()}))}
  if(k==='equip'){L.push(mk(etdOk(),{rate:cheaper(),equip:false}))}}
 for(const o of L){const f=[];if(o.docCut<docReady)f.push('doc');if(o.physCut<gateIn)f.push('phys');if(o.eta>deadline)f.push('late');if(!o.equip)f.push('equip');o.faults=f;o.fault=f[0]||null}
 L.sort((a,b)=>a.etd-b.etd);L.forEach((o,i)=>{o.id='v'+(i+1);o.cost=o.rate});return L}
export const okOpt=o=>!o.fault;
export const bestOpt=c=>c.opts.filter(okOpt).sort((a,b)=>a.cost-b.cost||a.etdOrDep-b.etdOrDep)[0];

/* the confirmation fields the carrier may get wrong (chosen per case; the wrong value is made from the request) */
const CONF_POOL={air:['flight','dest','pieces','chargeable','shc','cutoff'],sea:['vessel','pod','equip','setpoint','docCut','physCut']};
export const WRONG_DEST5={'Miami (MIA)':'Fort Lauderdale (FLL)','London Heathrow (LHR)':'London Gatwick (LGW)','Tokyo Narita (NRT)':'Tokyo Haneda (HND)','Amsterdam Schiphol (AMS)':'Brussels (BRU)','Toronto (YYZ)':'Montreal (YUL)'};
export const WRONG_POD5={'Port Everglades, FL':'Miami, FL','Montreal, QC':'Halifax, NS','Felixstowe':'Southampton','Rotterdam':'Antwerp','Yokohama':'Tokyo'};

const ORDER_AIR=['rose','gulupa','physalis','cosmetic','swim'],ORDER_SEA=['coffee','candy','avocado'];
export function genCase5(seed,idx,base,opt={}){const r=rng(seed*7927+idx*99991+17),pick=a=>a[Math.floor(r()*a.length)];
 const from=opt.from&&opt.from.stage===4&&prod5(opt.from.product)?opt.from:null;let c;
 const wantSea=opt.mode?opt.mode==='sea':(!from&&r()<.45);
 if(opt.product==='avocado'||(!from&&!opt.product&&wantSea&&r()<.4)){
  const qty=opt.qty||pick([1440,1680,1920]),per=96,pallets=Math.ceil(qty/per),B=BUYERS2.find(x=>x.id===(opt.buyer||pick(['b1','b4'])))||BUYERS2[0];
  c={product:'avocado',qty,buyer:B.id,dest:B.dest,po:`PO-2027-${String(520+idx).padStart(3,'0')}`,invNo:`FV-2027-${String(610+idx).padStart(4,'0')}`,
   pl:{pallets,net:r1(qty*4),gross:r1(qty*4.6+pallets*25)},palH:pick([200,210,220]),term:pick(['FCA','CPT','CIP']),fromChain:false};
  /* the invoice of a practice avocado order (price per box: game estimate) */
  const unit=pick([26.5,28,29.5,31]),total=r2(unit*qty);c.doc4={pi:{unitPrice:unit,total,hs:'0804.40.00.00',term:c.term,freight:0,premium:0},inv:null}}
 else{const c4=genCase4(seed+5,idx,base,{product:opt.product||(from?from.product:pick(wantSea?['coffee','candy']:ORDER_AIR)),buyer:opt.buyer,qty:opt.qty,from:opt.from4||null});
  const src=from||{product:c4.product,qty:c4.qty,buyer:c4.buyer,dest:c4.dest,po:c4.po,invNo:c4.invNo,pl:c4.pl,ship:c4.ship};
  c={product:src.product,qty:src.qty,buyer:src.buyer,dest:src.dest,po:src.po||c4.po,invNo:src.invNo||c4.invNo,/* cargo figures come from the packing list (the scale), not from what was copied in the invoice */pl:{pallets:num0(src.pl&&src.pl.pallets,src.inv&&src.inv.pallets,c4.pl.pallets),net:num0(src.pl&&src.pl.net,src.inv&&src.inv.net,c4.pl.net),gross:num0(src.pl&&src.pl.gross,src.inv&&src.inv.gross,c4.pl.gross)},
   palH:pick([140,150,160,170]),term:(from&&(from.pi&&from.pi.term||from.inv&&from.inv.term))||c4.pi.term||'FCA',fromChain:!!from,
   doc4:from?{pi:from.pi||null,inv:from.inv||null,originOk:from.originOk,draftsOk:from.draftsOk}:{pi:c4.pi,inv:null}};
  if(from&&from.palH)c.palH=from.palH}
 /* who books the main carriage: C and D rules, the seller (us); E and F rules, the buyer (its nominated forwarder) */
 c.term=String(c.term||'FCA').toUpperCase();
 /* freight and insurance of the avocado invoice follow the term of the case */
 if(c.product==='avocado'&&c.doc4&&c.doc4.pi){const p=c.doc4.pi;p.term=c.term;p.freight=c.term!=='FCA'?r2(p.total*pick([.07,.09,.11])):0;p.premium=c.term==='CIP'?r2(p.total*0.0045):0;if(c.term!=='FCA')p.total=r2(p.total+p.freight+p.premium)}c.weBook=/^[CD]/.test(c.term);c.buyerFwd=!c.weBook?pick(['Northline Freight','Harbor Gate Logistics','Bluewater Forwarding']):null;
 const P=prod5(c.product);c.mode=P.mode;c.base=base;c.ref=c.po;c.diff=opt.diff!=null?opt.diff:Math.min(3,idx);
 c.destPlace=c.mode==='air'?DESTS2[c.dest].air:DESTS2[c.dest].sea;c.pal=[120,100,c.palH];
 /* the port of the invoice; an older handover without it may still name it in its place */
 const said=from?[from.port,from.pi&&from.pi.place,from.place].map(x=>/^bun$|buenaventura/i.test(x||'')?'bun':/^ctg$|cartagena/i.test(x||'')?'ctg':'').find(Boolean):'';
 c.port=c.mode==='air'?'bog':(opt.port||said||(c.dest==='jp'?'bun':'ctg'));c.portName=c.mode==='air'?'Bogotá, El Dorado (BOG)':c.port==='ctg'?'Cartagena':'Buenaventura';
 c.drive=DRIVE5[c.port];c.reefer=c.mode==='sea'&&needsCold5(c.product);c.temp=temp5(c.product);c.vent=vent5(c.product);
 c.size=c.mode==='sea'?(c.product==='coffee'?'20':'40'):null;c.equip=c.mode==='sea'?c.size+(c.reefer?'RF':'DV'):null;
 if(c.mode==='air'){c.ready=pick([9,10,11,12]);const tr=TRANSIT_AIR5[c.dest]||6;c.deadline=c.ready+c.drive+6+tr+pick([12,16,20,26]);c.opts=airOptions(r,c,c.diff)}
 else{c.ready=24*pick([1,2])+7;c.docReady=8+pick([20,24,30]);const tr=TRANSIT_SEA5[c.dest]||12,gate=c.ready+STUFF5+c.drive;c.deadline=Math.ceil((Math.max(gate+36,c.docReady+72))/24)*24+18+tr*24+24*pick([2,3,4]);c.opts=seaOptions(r,c,c.diff);
  c.dunnage=pick([28,35,42,50]);c.tares=Object.fromEntries(Object.entries(TARE5).map(([k,[lo,hi]])=>[k,Math.round(lo+r()*(hi-lo))]));
  c.ctrNo=`TDXU ${String(100000+Math.floor(r()*899999))}-${Math.floor(r()*10)}`;c.seal=`RA${String(1000000+Math.floor(r()*8999999))}`}
 c.opts.forEach(o=>o.etdOrDep=o.dep!=null?o.dep:o.etd);
 /* make sure an option passes everything (the generator always adds two; guard anyway) */
 if(!c.opts.some(okOpt)){const o=c.opts[0];o.fault=null;o.faults=[]}
 const pool=CONF_POOL[c.mode].filter(k=>c.reefer||k!=='setpoint'),nErr=opt.nErr||(c.diff<1?1:2+(r()<.3?0:0));
 c.confErr=pool.sort(()=>r()-.5).slice(0,nErr);c.bkNo=(c.mode==='air'?'AWB-BKG-':'BKG')+String(400000+Math.floor(r()*500000));
 return c}
function num0(...v){for(const x of v){const n=Number(x);if(Number.isFinite(n)&&x!==''&&x!=null)return n}return null}

export function tourCase5(){const c=genCase5(20270118,0,FIX5,{product:'rose',buyer:'b1',qty:80,diff:1,nErr:1,mode:'air'});c.term='CPT';c.weBook=true;c.buyerFwd=null;return c}
export function demoCase5(){const c=genCase5(20270119,2,FIX5,{product:'avocado',qty:1920,diff:2,nErr:2,mode:'sea'});c.term='CIP';c.weBook=true;c.buyerFwd=null;return c}
