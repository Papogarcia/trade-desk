/* Cadena exportadora · Etapa 0 — generador de casos con semilla.
   Función pura: el mismo (semilla, índice, fecha base) da siempre el mismo caso. No toca la pantalla ni el estado. */
import {PRODUCTS0,CARDS0,CARD_ORDER,BUYERS0,COMPANY0} from './data.js';
import {isBusiness} from './procs.js';

export function rng(seed){let a=(seed>>>0)||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pickR=(r,a)=>a[Math.floor(r()*a.length)];
export const addDays=(ymd,n)=>{const [y,m,d]=ymd.split('-').map(Number),t=new Date(Date.UTC(y,m-1,d+n));return t.toISOString().slice(0,10)};
export const daysBetween=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5);
export const fmtDateEs=ymd=>{const [y,m,d]=ymd.split('-').map(Number);return `${d} ${['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][m-1]} ${y}`};
export const fmtDate=ymd=>{const [y,m,d]=ymd.split('-').map(Number);return `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]} ${d}, ${y}`};

const REPS=['Paula Restrepo Gil','Andrés Moreno Rueda','Lucía Castaño Vélez','Felipe Ortiz Barrera'];
const OLDREPS=['Hernán Gómez Prieto','Gloria Pinzón Ariza','Jaime Rincón Mesa'];
const OTHERFARMS=['Finca El Rosal','Finca San Rafael','Finca Los Alpes'];

/* qué defectos puede traer cada tarjeta */
const DEFECTS=CARD_ORDER.flatMap(k=>Object.keys(CARDS0[k].defects).map(d=>[k,d]));

/* idx: número del caso en la sesión (0 = primer caso, guiado). opt.product fuerza un producto (modo cadena). */
export function genCase0(seed,idx,base,opt={}){
 const r=rng(seed*7919+idx*104729+13);
 const product=opt.product?PRODUCTS0.find(p=>p.id===opt.product):idx===0?PRODUCTS0[0]:pickR(r,PRODUCTS0);
 const variety=pickR(r,product.var),buyer=pickR(r,BUYERS0),rep=pickR(r,REPS);
 /* shipments leave on a business day (no Sundays or Colombian holidays) */
 let ship=addDays(base,4+Math.floor(r()*8));while(!isBusiness(ship))ship=addDays(ship,1);
 const boxes=[8,10,12,15,20,24,30,40][Math.floor(r()*8)],perBox=product.box==='QB'?(product.unit==='bunches'?10:8):product.box==='HB'?(product.unit==='bunches'?16:12):20;
 /* defects: the guided case has exactly one (the RUT without code 22); later cases get more, and some have none */
 let defects=[];
 if(idx===0)defects=[['rut','no22']];
 else{const ready=idx>=1&&r()<(idx>=3?.25:.15),n=ready?0:idx===1?1:idx===2?1+Math.floor(r()*2):1+Math.floor(r()*3);
  const pool=DEFECTS.slice();while(defects.length<n&&pool.length){const i=Math.floor(r()*pool.length),[k,d]=pool.splice(i,1)[0];if(!defects.some(x=>x[0]===k))defects.push([k,d])}}
 const D=Object.fromEntries(defects);
 const valid=(k)=>D[k]==='expired'?addDays(ship,-1-Math.floor(r()*9)):addDays(ship,40+Math.floor(r()*330));
 const cards={
  rut:{nit:COMPANY0.nit,name:COMPANY0.name,rep,b53:D.rut==='no10'?['05','07','14','48']:['05','07','10','14','48'],b54:D.rut?[]:['22'],updated:addDays(base,-60-Math.floor(r()*300)),defect:D.rut||null},
  sig:{holder:rep,co:COMPANY0.name,serial:'FD-'+(100000+Math.floor(r()*899999)),provider:'Certificadora Andina de Firmas (ficticia)',validUntil:valid('sig'),defect:D.sig||null},
  vuce:{user:'RUTAANDINA',co:COMPANY0.name,status:D.vuce==='missing'?'none':'active',since:addDays(base,-200-Math.floor(r()*600)),defect:D.vuce||null},
  icaLp:{number:'ICA-LP-'+(1000+Math.floor(r()*8999)),farm:D.icaLp==='wrong'?pickR(r,OTHERFARMS):COMPANY0.farm,town:COMPANY0.town,species:'Rosa, Dianthus, Chrysanthemum, Alstroemeria, Gypsophila, Hydrangea',validUntil:valid('icaLp'),defect:D.icaLp||null},
  icaEx:{number:D.icaEx==='missing'?null:'ICA-EXF-'+(1000+Math.floor(r()*8999)),holder:COMPANY0.name,validUntil:D.icaEx==='missing'?null:valid('icaEx'),defect:D.icaEx||null},
  ponal:{registered:D.ponal!=='missing',rep:D.ponal==='wrong'?pickR(r,OLDREPS):rep,updated:addDays(base,-30-Math.floor(r()*500)),defect:D.ponal||null}
 };
 /* questions: inspection and origin always; the outdated market brief from the third case on, for fresh flowers */
 const qs=['inspect','origin'];if(idx>=2&&product.code.startsWith('0603.1')&&r()<.55)qs.push('brief');
 /* order of answer options, shuffled per case */
 const ord={};for(const q of qs){const o=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}ord[q]=o}
 /* fix options per card: the right one (if any) and two that do not work */
 const fixOpts={};const X=['x_chamber','x_wait','x_airline','x_dianSig','x_buyer'];
 for(const k of CARD_ORDER){const right=Object.values(CARDS0[k].defects).map(v=>v.fix);const good=D[k]?CARDS0[k].defects[D[k]].fix:null;
  const others=right.filter(f=>f!==good),pool=X.slice();const opts=good?[good]:[];
  if(others.length)opts.push(others[0]);while(opts.length<3){const x=pool.splice(Math.floor(r()*pool.length),1)[0];if(!opts.includes(x))opts.push(x)}
  for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]]}fixOpts[k]=opts}
 return {v:1,seed,idx,base,ref:'PO-'+(24000+Math.floor(r()*9000)),product:{id:product.id,variety},buyer,rep,
  order:{boxes,box:product.box,qty:boxes*perBox,unit:product.unit,ship,airport:'MIA'},cards,defects,qs,ord,fixOpts,guided:idx===0};
}

export const productOf=c=>PRODUCTS0.find(p=>p.id===c.product.id);
export const isReady=c=>c.defects.length===0;
