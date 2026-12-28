/* Cadena exportadora · Etapa 6 — calificación: expediente de soportes (20), SAE (30), cita y acta de inspección (30)
   y aviso al comprador (20). En embarque automático no hay inspección: el puntaje se lleva a 100 sobre 70.
   Cada error nombra su regla, su fuente y su consecuencia en la etapa 7, 8 o 9. */
import {DOC_ORDER6,RULE_SRC6,DESTS2,ENT_ORDER6,entsFor,hsOf6} from './data.js';
import {slotOk6,anyOk6,hsSame,INSP6,freightIn6,insIn6} from './cases.js';
import {num,near} from '../kit/num.js';
export const MAX6={docs:20,sae:30,insp:30,notice:20};
export const ROWS6=['pkgs','gross','hs','fob'];
export const emptyAns6=()=>({docs:{},docsSent:false,sae:{},saeSent:false,slot:'',slotSent:false,act:{},val:{},ent:{},recSent:false,notice:{},noticeSent:false});
/* a figure with its unit in words is fine: 620 kilos, 60 tallos, 3373.85 dólares */
const numU=v=>num(String(v??'').trim().replace(/^[a-záéíóúñ]+\.?\s*/i,'').replace(/\s*[a-záéíóúñ]+\.?(\s+[a-záéíóúñ]+\.?)*$/i,''));
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const noThe=s=>s.replace(/^(the|los|las) /,'');
const code=s=>String(s??'').toUpperCase().replace(/[^A-Z0-9]/g,'');
/* the SAE asks the number of the ICA and Coffee Federation supports ticked in the file (an INVIMA approval has no number in this file) */
export const permitKeys6=a=>['fito','fnc'].filter(k=>(a.docs||{})[k]);
/* the country of destination, in English or Spanish, or its ISO code */
const ISO={us:['us','usa','u s a','u s','eeuu','ee uu','estados unidos de america','united states of america','america'],ca:['ca','can'],uk:['uk','u k','gb','gbr','gran bretana','great britain','britain','inglaterra','england'],nl:['nl','nld','holanda','holland','the netherlands','paises bajos'],jp:['jp','jpn','nippon']};
export function countryOk6(c,t){const g=noThe(norm(t));if(!g)return false;const D=DESTS2[c.dest];if(D.country.some(x=>noThe(norm(x))===g))return true;return (ISO[c.dest]||[]).includes(g)}
/* the customs office: code or city (El Dorado / Bogotá, Cartagena, Buenaventura) */
export function officeOk6(c,v){return String(v||'')===c.port}
export const NUM6=['qty','pkgs','net','gross','fob','freight','ins'];
export const saeComplete6=(c,a)=>{const q=a.sae||{},f=v=>String(v??'').trim()!=='';
 /* a box for a figure needs a figure (freight and insurance may say "does not apply") */if(NUM6.some(k=>f(q[k])&&!Number.isFinite(numU(q[k]))&&!((k==='freight'||k==='ins')&&zero(q[k]))))return false;
 return ['type','office','mode','place','hs','qty','pkgs','net','gross','country','fob'].every(k=>f(q[k]))&&(!freightIn6(c.term)||f(q.freight))&&(!insIn6(c.term)||f(q.ins))&&permitKeys6(a).every(k=>f(q[k]))};

/* the boxes the simulated system checks against the booking before accepting the request */
export const bookingBad6=(c,a)=>{const q=a.sae||{};return [['office',c.port],['mode',c.mode],['place',c.port]].filter(([k,w])=>q[k]!==w).map(x=>x[0])};
/* empty, zero or "does not apply" in words */
const zero=v=>{const s=norm(v);return s===''||['na','n a','no aplica','none','no','sin flete','sin seguro','not applicable'].includes(s)||numU(v)===0};

/* the right subheading: the one of the goods when the invoice is wrong; else the invoice's, or the same one with its national digits */
export const hsOk6=(c,v)=>c.hsReal?hsSame(v,c.hsReal):hsSame(v,c.doc.hs)||hsSame(v,hsOf6(c.product));

/* each row of the inspection record: what was declared, what the documents (or the cargo) say, and the right action */
export function rowsOf6(c,a){const q=a.sae||{},d=c.doc,S=c.seeds||{},phys=c.sel==='phys';
 const decl={pkgs:numU(q.pkgs),gross:numU(q.gross),hs:String(q.hs||''),fob:numU(q.fob)},doc={pkgs:d.pallets,gross:d.gross,hs:c.hsReal||d.hs,fob:c.fob};
 const same={pkgs:decl.pkgs===doc.pkgs,gross:near(decl.gross,doc.gross,.5),hs:hsOk6(c,decl.hs),fob:near(decl.fob,doc.fob,1)};
 const out={};for(const k of ROWS6){const s=phys||(S[k]&&S[k].k==='ticket')?S[k]||null:null;let found=doc[k],act='ok',val=null;
  if(s&&s.k==='extra'){found=null;act='hold'}
  else if(s&&s.k==='ticket'){found=s.v;if(near(decl.gross,s.v,.5))act='ok';else{act='fix';val=s.v}}
  else{if(s&&s.k==='var')found=s.v;if(!same[k]){act='fix';val=doc[k]}}
  out[k]={decl:decl[k],doc:doc[k],found,seed:s?s.k:k==='hs'&&c.hsReal?'class':null,act,val}}
 return out}
export function valOk6(k,want,got){if(String(got??'').trim()==='')return false;if(k==='hs')return hsSame(got,want);const g=numU(got);return k==='pkgs'?g===want:near(g,want,k==='fob'?1:.5)}
export const slotOf6=(c,a)=>c.slots.find(s=>s.id===a.slot)||null;
export const hasInsp6=c=>c.sel!=='auto';
/* the real status after what the agency did: held when the record finds goods no document explains (or the agency
   accepts a hold), still under inspection when the slot misses the carrier's release time, else cleared */
export const missed6=c=>!(c.arrive<=c.cut+1e-9);
/* what keeps the shipment without authorisation besides the slot: the SAE with another customs office, or an inspection
   that finds a permit missing in the file */
export function blocked6(c,a){if(!a.saeSent)return null;if((a.sae||{}).office!==c.port)return 'office';
 const miss=hasInsp6(c)&&c.need.find(k=>(k==='fito'||k==='fnc')&&!(a.docs||{})[k]);return miss||null}
export function realStatus6(c,a){if(!a.saeSent)return null;if(!hasInsp6(c))return missed6(c)||blocked6(c,a)?'inspection':'cleared';if(!a.slotSent)return null;
 const R=rowsOf6(c,a),s=slotOf6(c,a);if(a.recSent&&(R.pkgs.seed==='extra'||ROWS6.some(k=>a.act[k]==='hold')))return 'held';
 if(!s||s.roll||!slotOk6(c,s)||blocked6(c,a))return 'inspection';return a.recSent?'cleared':'inspection'}

/* the departure that goes with each status */
export const etdOf6=s=>({cleared:'booked',inspection:'next',held:'tbc'})[s]||null;

export function expected6(c,a){a=a||emptyAns6();return {need:c.need,office:c.port,doc:c.doc,fob:c.fob,sel:c.sel,anyOk:anyOk6(c),okSlots:c.slots.filter(s=>slotOk6(c,s)).map(s=>s.id),rows:rowsOf6(c,a),ents:entsFor(c.product,c.polAsk),status:realStatus6(c,a),etd:etdOf6(realStatus6(c,a)),saeNo:c.saeNo,permits:c.permits}}

export function grade6(c,a){const X=expected6(c,a),items=[],miss=new Set(),later=new Set(),parts={docs:0,sae:0,insp:0,notice:0},q=a.sae||{},D=a.docs||{};
 const add=(part,id,rule,pts,ok,more={})=>{const got=ok?pts:(more.partial||0);parts[part]+=got;items.push({id,rule,ok,pts:got,max:pts,src:more.src||RULE_SRC6[rule],...more});if(!ok){miss.add(rule);if(more.lat!==null)later.add(more.lat||rule)}};
 /* 1 · the supporting documents */
 const ds=!!a.docsSent,need=c.need,extra=DOC_ORDER6.filter(k=>D[k]&&!need.includes(k)),base=Math.floor(10/need.length);
 need.forEach((k,i)=>add('docs','doc:'+k,'docs',base+(i<10-base*need.length?1:0),ds&&!!D[k],{field:k,lat:'docs'}));
 add('docs','clean','docs',10,ds&&need.every(k=>D[k])&&extra.length===0,{got:extra,lat:extra.length?'extra':'docs'});
 /* 2 · the SAE */
 const rs=!!a.saeSent&&saeComplete6(c,a);
 /* a box the system sent back keeps part of its points once corrected */const rej=a.saeRej||[],bk=(id,rule,pts,want)=>{const right=rs&&q[id]===want,back=rej.includes(id);add('sae',id,rule,pts,right&&!back,{got:q[id],want,back:right&&back,lat:right&&back?'booking':id==='office'?'office':'mode',partial:right&&back?Math.floor(pts/2):0})};
 add('sae','type','booking',2,rs&&q.type==='single',{got:q.type,want:'single',lat:'type'});
 bk('office','office',3,c.port);bk('mode','booking',1,c.mode);bk('place','booking',2,c.port);
 add('sae','hs','sae',3,rs&&hsOk6(c,q.hs),{got:q.hs,want:c.hsReal||c.doc.hs});
 add('sae','qty','sae',2,rs&&numU(q.qty)===c.doc.qty,{got:q.qty,want:c.doc.qty});
 add('sae','pkgs','sae',2,rs&&numU(q.pkgs)===c.doc.pallets,{got:q.pkgs,want:c.doc.pallets});
 add('sae','net','sae',2,rs&&near(numU(q.net),c.doc.net,.5),{got:q.net,want:c.doc.net});
 add('sae','gross','sae',2,rs&&near(numU(q.gross),c.doc.gross,.5),{got:q.gross,want:c.doc.gross});
 add('sae','country','sae',2,rs&&countryOk6(c,q.country),{got:q.country,want:DESTS2[c.dest].country});
 add('sae','fob','fob',5,rs&&near(numU(q.fob),c.fob,1),{got:q.fob,want:c.fob,lat:'fob'});
 const z=zero,fr=(freightIn6(c.term)?near(numU(q.freight),c.doc.freight,1):z(q.freight))&&(insIn6(c.term)?near(numU(q.ins),c.doc.ins,1):z(q.ins));
 add('sae','freight','fob',2,rs&&fr,{got:[q.freight,q.ins],want:[c.doc.freight,c.doc.ins],lat:'fob'});
 const pk=need.filter(k=>k==='fito'||k==='fnc');
 add('sae','permits','docs',2,rs&&pk.every(k=>code(q[k])!==''&&code(q[k])===code(c.permits[k])),{got:pk.map(k=>q[k]),want:pk.map(k=>c.permits[k]),lat:'docs'});
 /* 3 · inspection: a slot that works (or the next departure when none does) and the record, row by row */
 if(hasInsp6(c)){const s=slotOf6(c,a),ss=rs&&!!a.slotSent&&!!s;
  const ph=c.sel==='phys',A=ph?4:5,F=ph?2:3;
  add('insp','slot','slot',ph?8:10,ss&&(X.anyOk?slotOk6(c,s):!!s.roll),{got:a.slot,want:X.anyOk?X.okSlots:['roll'],lat:'slot'});
  const rec=ss&&!!a.recSent;for(const k of ROWS6){const R=X.rows[k],act=a.act[k]||'';
   if(R.act==='fix'){add('insp','act:'+k,'insp',F,rec&&act==='fix',{field:k,got:act,want:'fix',lat:'insp'});add('insp','val:'+k,'insp',2,rec&&act==='fix'&&(k==='hs'?hsOk6(c,(a.val||{}).hs):valOk6(k,R.val,(a.val||{})[k])),{field:k,got:(a.val||{})[k],want:R.val,lat:'insp'})}
   else add('insp','act:'+k,'insp',A,rec&&act===R.act,{field:k,got:act,want:R.act,lat:'insp'})}
  /* the simultaneous inspection: what each entity gets */
  if(ph)for(const k of ENT_ORDER6)add('insp','ent:'+k,'ent',2,rec&&(a.ent||{})[k]===X.ents[k]&&!(X.ents[k]==='fito'&&!D.fito),{field:k,got:(a.ent||{})[k],want:X.ents[k],lat:'ent',noDoc:X.ents[k]==='fito'&&!D.fito})}
 /* 4 · the notice to the buyer */
 const ns=!!a.noticeSent&&!!X.status,n=a.notice||{};
 add('notice','status','notice',8,ns&&n.status===X.status,{got:n.status,want:X.status});
 add('notice','saeNo','notice',8,ns&&code(n.saeNo)===code(c.saeNo),{got:n.saeNo,want:c.saeNo});
 add('notice','etd','notice',4,ns&&n.status===X.status&&n.etd===X.etd,{got:n.etd,want:X.etd});
 const avail=hasInsp6(c)?100:70,raw=Object.values(parts).reduce((s,v)=>s+v,0),score=Math.round(raw*100/avail);
 const st=X.status||'inspection',s=slotOf6(c,a);
 const handoff={stage:6,product:c.product,qty:c.qty,dest:c.dest,destPlace:c.destPlace,buyer:c.buyer,mode:c.mode,po:c.po,invNo:c.invNo,term:c.term,bkNo:c.bkNo,base:c.base,port:c.port,portName:c.h&&c.h.portName,
  pl:{pallets:c.doc.pallets,net:c.doc.net,gross:fixedOr(c,a,'gross',c.doc.gross)},opt:c.h&&c.h.opt||null,doc4:doc4Out(c),shc:c.h&&c.h.shc,buyerFwd:c.h&&c.h.buyerFwd,equip:c.h&&c.h.equip,ctrNo:c.h&&c.h.ctrNo,seal:c.h&&c.h.seal,phys:c.sel==='phys',hs:hsFinal(c,a),saeNo:c.saeNo,sel:c.sel,status:st,cleared:st==='cleared',held:st==='held',
  rolled:missed6(c)||!!blocked6(c,a)||(hasInsp6(c)&&(!s||s.roll||!slotOk6(c,s))),arrive:c.arrive,vgm:c.h&&c.h.vgm,
  /* the record's supported corrections go on with the shipment */
  grossFinal:fixedOr(c,a,'gross',c.doc.gross),fobDecl:fixedOr(c,a,'fob',numU(q.fob)),fob:c.fob,fobOk:near(fixedOr(c,a,'fob',numU(q.fob)),c.fob,1),docsOk:need.every(k=>D[k])&&extra.length===0,saeOk:!miss.has('sae')&&!miss.has('office')};
 return {score,max:100,parts,avail,na:hasInsp6(c)?[]:['insp'],items,miss:[...miss],later:[...later],exp:X,handoff}}

/* the answers a perfect customs assistant gives (tests and the class solution) */
const fixedOr=(c,a,k,v)=>{if(!a.recSent||a.act[k]!=='fix')return v;const x=numU((a.val||{})[k]);return Number.isFinite(x)?x:v};
/* the subheading that goes on: the one corrected in the record, else the one declared */
const hsFinal=(c,a)=>{const v=a.recSent&&a.act.hs==='fix'?(a.val||{}).hs:(a.sae||{}).hs;return c.hsReal&&hsSame(v,c.hsReal)?c.hsReal:String(v||'').trim()||c.doc.hs};
/* an invoice that was reissued goes on with its right total */
const doc4Out=c=>{const d=c.h&&c.h.doc4;if(!d)return null;return c.doc.fixTotal!=null&&d.inv?{...d,inv:{...d.inv,total:c.doc.total}}:d};
export function perfect6(c){const a=emptyAns6();a.docs=Object.fromEntries(c.need.map(k=>[k,true]));a.docsSent=true;
 const d=c.doc;a.sae={type:'single',office:c.port,mode:c.mode,place:c.port,hs:c.hsReal||d.hs,qty:String(d.qty),pkgs:String(d.pallets),net:String(d.net),gross:String(d.gross),country:DESTS2[c.dest].country[0],fob:c.fob.toFixed(2),
  freight:freightIn6(c.term)?d.freight.toFixed(2):'',ins:insIn6(c.term)?d.ins.toFixed(2):''};for(const k of ['fito','fnc'])if(c.need.includes(k))a.sae[k]=c.permits[k];a.saeSent=true;
 if(hasInsp6(c)){const ok=c.slots.find(s=>slotOk6(c,s));a.slot=ok?ok.id:'roll';a.slotSent=true;const R=rowsOf6(c,a);
  for(const k of ROWS6){a.act[k]=R[k].act;if(R[k].act==='fix')a.val[k]=String(R[k].val)}if(c.sel==='phys')a.ent={...entsFor(c.product,c.polAsk)};a.recSent=true}
 a.notice={status:realStatus6(c,a),saeNo:c.saeNo,etd:etdOf6(realStatus6(c,a))};a.noticeSent=true;return a}
export const prOf6=c=>c.product;
export {INSP6};
