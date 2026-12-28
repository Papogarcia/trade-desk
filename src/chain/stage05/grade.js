/* Cadena exportadora · Etapa 5 — calificación: peso para el transportador (15), salida (25), solicitud de reserva (20),
   revisión de la confirmación (20) y plan del camión (20). Cada error nombra su regla, su fuente y su consecuencia. */
import {prod5,shcOk,equipOk,EQUIP5,RULE_SRC5,DEPOT5,STUFF5,FREE5,MARGIN5} from './data.js';
import {chargeOf,volOf,okOpt,bestOpt,hoursOf,WRONG_DEST5,WRONG_POD5} from './cases.js';
import {placeParse} from '../stage02/place.js';
import {num,near} from '../kit/num.js';
/* numbers with their unit or sign written ("412.5 kg", "+5 °C", "-0,5") */
export const numU=v=>num(String(v??'').replace(/(kgs?|°\s*c|ºc|\bc\b|grados)/gi,'').replace(/^\s*\+/,'').trim());
export const MAX5={weight:15,opt:25,req:20,review:20,truck:20};
export const emptyAns5=()=>({ch:'',vgm:'',vgmSent:false,opt:'',req:{},reqSent:false,flags:{},fix:{},sent:false,truck:{pDay:'',pTime:'',aDay:'',aTime:''}});
const r2=n=>Math.round(n*100)/100;
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.]+/g,' ').trim();
export const optOf=(c,a)=>c.opts.find(o=>o.id===a.opt)||null;
export const vgmOf=(c,a)=>{if(c.mode!=='sea')return null;const e=(a.req&&EQUIP5[a.req.equip])?a.req.equip:c.equip;return r2(c.pl.gross+c.dunnage+c.tares[e])};
export const tareOf=(c,a)=>{if(c.mode!=='sea')return null;const e=(a.req&&EQUIP5[a.req.equip])?a.req.equip:c.equip;return c.tares[e]};
const destOk=(c,t)=>{const v=String(t||'').trim();if(!v)return false;if(c.mode==='air'){const code=(c.destPlace.match(/\(([A-Z]{3})\)/)||[])[1];if(v.toUpperCase()===code)return true}return placeParse({mode:c.mode,destPlace:c.destPlace},v)==='dest'};

const rightShc=c=>c.product==='rose'||(c.product.startsWith('fl_')&&c.product!=='fl_preserved')?'PEF':/gulupa|physalis/.test(c.product)?'PER':'GEN';
/* the right value of every confirmation field (the departure is the student's own choice, graded apart) */
export function rightConf(c,a){const q=a.req||{},o=optOf(c,a)||bestOpt(c);
 if(c.mode==='air')return {flight:o.code,dest:c.destPlace,pieces:String(c.pl.pallets),chargeable:String(chargeOf(c)),shc:shcOk(c.product,q.shc)?q.shc:rightShc(c),cutoff:o.cut};
 const sp=numU(q.setpoint);return {vessel:`${o.vessel} · ${o.voy}`,pod:c.destPlace,equip:equipOk(c.size,c.reefer,q.equip==='40HC'&&!c.reefer?'40DV':q.equip)?q.equip:c.equip,setpoint:c.reefer?String(Number.isFinite(sp)&&sp>=c.temp[0]&&sp<=c.temp[1]?sp:c.temp[0]):'—',docCut:o.docCut,physCut:o.physCut}}
/* what the student asked for (the carrier echoes it) */
export function echoConf(c,a){const q=a.req||{},R=rightConf(c,a);
 if(c.mode==='air')return {...R,dest:destOk(c,q.dest)?c.destPlace:String(q.dest||'—'),pieces:String(q.pieces||'—'),chargeable:String(a.ch||'—'),shc:String(q.shc||'—')};
 return {...R,pod:destOk(c,q.pod)?c.destPlace:String(q.pod||'—'),equip:String(q.equip||'—'),setpoint:c.reefer?String(q.setpoint||'—'):'—'}}
const same=(k,x,y)=>timeKeys5.includes(k)?Number(x)===Number(y):norm(x)===norm(y)||(Number.isFinite(num(x))&&num(x)===num(y));
/* the carrier's mistakes are seeded only where the student asked right, so a seeded value is never the right one */
export const effErrs=(c,a)=>{const R=rightConf(c,a),E=echoConf(c,a),ok=k=>same(k,R[k],E[k])&&(k!=='setpoint'||c.reefer);const out=c.confErr.filter(ok);
 for(const k of Object.keys(R)){if(out.length>=c.confErr.length)break;if(!out.includes(k)&&ok(k))out.push(k)}return out};
export const ownErrs=(c,a)=>{const R=rightConf(c,a),E=echoConf(c,a);return Object.keys(R).filter(k=>!same(k,R[k],E[k]))};
export const requestTruth=rightConf;
export function confShown(c,a){const R=rightConf(c,a),S=echoConf(c,a),T=R,other=c.opts.find(o=>o.id!==(optOf(c,a)||bestOpt(c)).id)||c.opts[0];
 for(const k of effErrs(c,a)){
  if(k==='flight')S.flight=other.code===T.flight?other.code.replace(/\d$/,d=>String((+d+1)%10)):other.code;
  if(k==='dest')S.dest=WRONG_DEST5[T.dest]||T.dest+' (cargo terminal 2)';
  if(k==='pieces')S.pieces=String(Number(T.pieces)+1);
  if(k==='chargeable')S.chargeable=String(r2(Number(T.chargeable)+(Number(T.chargeable)>100?50:10)));
  if(k==='shc')S.shc=T.shc==='GEN'?'PER':'GEN';
  if(k==='cutoff')S.cutoff=T.cutoff+1;
  if(k==='vessel')S.vessel=`${other.vessel} · ${other.voy}`===T.vessel?T.vessel+'A':`${other.vessel} · ${other.voy}`;
  if(k==='pod')S.pod=WRONG_POD5[T.pod]||T.pod+' (other terminal)';
  if(k==='equip')S.equip=T.equip.endsWith('RF')?T.equip.replace('RF','DV'):T.equip.startsWith('20')?'40DV':'20DV';
  if(k==='setpoint')S.setpoint=String(Number(T.setpoint)-3);
  if(k==='docCut')S.docCut=T.docCut+24;
  if(k==='physCut')S.physCut=T.physCut+12}
 return S}
/* the request is complete (the button sends it only then) */
export function reqComplete(c,a){const q=a.req||{},f=v=>String(v??'').trim()!=='';
 return f(q.to)&&(c.mode==='air'?f(a.ch)&&['dest','flight','pieces','gross','shc','cold'].every(k=>f(q[k])):['pod','vessel','equip','gross','vent'].every(k=>f(q[k]))&&(!String(q.equip||'').endsWith('RF')||f(q.setpoint)))}
/* numbers with their unit written ("412.5 kg", "5 °C", "-0,5") */

const DAYRX=/\b([0-3]?\d)\b/g;
/* a typed correction says the right value: times by day and hour, places by the place, equipment by its code,
   numbers by value (units allowed), words by content; copying the carrier's wrong value is never right */
export function fixOk5(want,got,isTime,c,k,wrong){const g0=String(got??'').trim();if(!g0)return false;
 if(isTime){const m=g0.match(/(\d{1,2})[:.h](\d{2})/);if(!m||String(m[1]).padStart(2,'0')+':'+m[2]!==hh(Number(want)))return false;
  const rest=g0.replace(m[0],' '),days=[...rest.matchAll(DAYRX)].map(x=>Number(x[1])).filter(d=>d>=1&&d<=31);
  const wd=c?Number(String(addDaysIso(c.base,Math.floor(Number(want)/24))).slice(8,10)):null;return wd==null||days.includes(wd)}
 if(wrong!=null&&norm(g0)===norm(String(wrong)))return false;
 if(c&&(k==='dest'||k==='pod'))return destOk(c,g0);
 if(k==='vessel'){const nm=norm(String(want).split(' · ')[0]).replace(/^mv /,''),g=norm(g0).replace(/^mv /,'');return g.includes(nm)&&(!/·/.test(String(want))||!String(want).split(' · ')[1]||g===nm||g.includes(norm(String(want).split(' · ')[1]))||!/\d/.test(g))}
 if(k==='equip')return g0.toUpperCase().replace(/[\s′'’]|FT|PIES/g,'').replace(/^(20|40)(DRY|SECO)$/,'$1DV').replace(/^(20|40)(REEFER|REFRIGERADO|RF)$/,'$1RF')===String(want).toUpperCase();
 const a=num(want),b=numU(g0);if(Number.isFinite(a)&&/^-?[\d.,\s]+$/.test(String(want)))return Number.isFinite(b)&&Math.abs(a-b)<=0.011;
 const w=norm(want),g=norm(g0);if(g===w)return true;const ws=w.split(' ').filter(x=>x.length>1&&!/^(fl|the|mv)$/.test(x));return ws.length>0&&ws.every(x=>g.includes(x))}
const addDaysIso=(ymd,d)=>{const t=Date.parse(ymd+'T12:00:00Z')+d*864e5;return new Date(t).toISOString().slice(0,10)};
export const timeKeys5=['cutoff','docCut','physCut'];

export function expected5(c,a){const best=bestOpt(c),o=optOf(c,a)||best;
 return {best,ch:chargeOf(c),vol:volOf(c),vgm:vgmOf(c,a),tare:tareOf(c,a),equip:c.equip,temp:c.temp,vent:c.vent,shc:rightShc(c),errs:effErrs(c,a),
  cut:c.mode==='air'?o.cut:o.physCut,ready:c.ready,drive:c.drive}}

export function grade5(c,a){const X=expected5(c,a),items=[],miss=new Set(),later=new Set(),parts={weight:0,opt:0,req:0,review:0,truck:0},q=a.req||{},o=optOf(c,a);
 const add=(part,id,rule,pts,ok,more={})=>{const got=ok?pts:(more.partial||0);parts[part]+=got;items.push({id,rule,ok,pts:got,max:pts,src:more.src||RULE_SRC5[rule],...more});if(!ok){miss.add(rule);if(more.lat!==null)later.add(more.lat||rule)}};
 const rs=!!a.reqSent&&reqComplete(c,a);
 /* 1 · weight for the carrier */
 if(c.mode==='air')add('weight','ch','weight',15,near(numU(a.ch),X.ch,.01),{got:a.ch,want:X.ch,lat:Number.isFinite(numU(a.ch))&&numU(a.ch)>X.ch?'cost':'req'});
 else add('weight','vgm','vgm',15,!!a.vgmSent&&near(numU(a.vgm),X.vgm,1),{got:a.vgm,want:X.vgm,lat:'vgm'});
 /* 2 · the departure */
 add('opt','valid',o&&o.fault?o.fault==='equip'?'cap':o.fault==='phys'||o.fault==='doc'?'cut':o.fault:'cut',15,!!o&&okOpt(o),{got:o?o.id:'',lat:o&&o.fault?({equip:'cap',phys:'cut',doc:'cut'}[o.fault]||o.fault):'cut'});
 /* who books: in FCA the buyer's nominated forwarder (price is the buyer's); in CPT and CIP we book the cheapest valid */
 const fca=!c.weBook,to=q.to||'';
 add('opt','party','party',5,rs&&(fca?to==='buyer':to==='ours'||to==='carrier'),{got:to,want:fca?'buyer':'ours'});
 add('opt','cheap','cheap',5,!!o&&okOpt(o)&&(fca||o.cost===X.best.cost),{got:o?o.cost:'',want:X.best.cost,lat:'cost'});
 /* 3 · booking request */
 if(c.mode==='air'){
  add('req','dest','req',4,rs&&destOk(c,q.dest),{got:q.dest});
  add('req','flight','req',2,rs&&!!o&&q.flight===o.id,{got:q.flight});
  add('req','pieces','req',3,rs&&numU(q.pieces)===c.pl.pallets,{got:q.pieces});
  add('req','gross','req',3,rs&&near(numU(q.gross),c.pl.gross,.5),{got:q.gross});
  add('req','shc','req',4,rs&&shcOk(c.product,q.shc),{got:q.shc,src:'shc'});
  add('req','cold','cold',4,rs&&(q.cold==='yes'||q.cold==='no')&&(q.cold==='yes')===!!c.temp,{got:q.cold,src:'temp'})}
 else{
  add('req','pod','req',3,rs&&destOk(c,q.pod),{got:q.pod});
  add('req','vessel','req',2,rs&&!!o&&q.vessel===o.id,{got:q.vessel});
  add('req','equip','reefer',5,rs&&equipOk(c.size,c.reefer,q.equip==='40HC'&&!c.reefer?'40DV':q.equip),{got:q.equip,src:c.reefer?'reefer':'game'});
  add('req','gross','req',3,rs&&near(numU(q.gross),c.pl.gross,.5),{got:q.gross});
  const sp=numU(q.setpoint);add('req','setpoint','reefer',4,rs&&(c.reefer?Number.isFinite(sp)&&sp>=c.temp[0]-1e-9&&sp<=c.temp[1]+1e-9:String(q.setpoint||'').trim()===''||/^(n\/?a|—|-)$/i.test(String(q.setpoint).trim())),{got:q.setpoint,src:c.reefer?'reefer':'game'});
  add('req','vent','reefer',3,rs&&(c.reefer?q.vent===c.vent:!q.vent||q.vent==='na'),{got:q.vent,src:'reefer'})}
 /* 4 · review of the confirmation: the carrier's mistakes (found 6, corrected 3); flagging your own mistake and
    giving the right value is fine; each false alarm costs 3 */
 const flags=Object.keys(a.flags||{}).filter(k=>a.flags[k]),fx=a.fix||{},R=rightConf(c,a),S=confShown(c,a),EE=effErrs(c,a),OWN=ownErrs(c,a);
 for(const k of EE){const found=flags.includes(k),right=found&&fixOk5(R[k],fx[k],timeKeys5.includes(k),c,k,S[k]);
  add('review','find:'+k,'review',6,found&&rs,{field:k,got:S[k],want:R[k]});
  add('review','fix:'+k,'review',3,right&&rs,{field:k,got:fx[k],want:R[k],lat:found?'review':null})}
 const fa=flags.filter(k=>!EE.includes(k)&&!OWN.includes(k)),room=20-9*EE.length;
 const allFound=EE.every(k=>flags.includes(k));if(room>0)add('review','alarms','alarm',room,!!a.sent&&rs&&allFound&&fa.length===0,{partial:a.sent&&rs&&allFound?Math.max(0,room-fa.length*Math.ceil(room/2)):0,got:fa,lat:null});
 if(fa.length&&parts.review>0){const cut=Math.min(parts.review,3*fa.length);parts.review-=cut;items.push({id:'falseAlarms',rule:'alarm',ok:false,pts:-cut,max:0,src:RULE_SRC5.alarm,got:fa});miss.add('alarm');later.add('alarm')}
 /* 5 · the truck: a plan that can happen, with the company's margin before the cut-off */
 const t=a.truck||{},P=hoursOf(t.pDay,t.pTime),Rr=hoursOf(t.aDay,t.aTime),cut=o?(c.mode==='air'?o.cut:o.physCut):X.cut;
 if(c.mode==='air'){const feas=Number.isFinite(P)&&Number.isFinite(Rr)&&P>=c.ready-1e-9&&Rr-P>=c.drive-0.26;
  add('truck','depart','truck',5,Number.isFinite(P)&&P>=c.ready-1e-9,{got:P});
  add('truck','drive','truck',5,feas,{got:[P,Rr]});
  add('truck','intime','cut',10,feas&&Rr<=cut-MARGIN5+1e-9,{got:Rr,want:cut,lat:'truck'})}
 else{const start=Math.max(P+DEPOT5,c.ready),feas=Number.isFinite(P)&&Number.isFinite(Rr)&&Rr>=start+STUFF5+c.drive-0.26;
  add('truck','chain','truck',6,feas,{got:[P,Rr]});
  add('truck','intime','cut',8,feas&&Rr<=cut-MARGIN5+1e-9,{got:Rr,want:cut,lat:'truck'});
  add('truck','free','truck',6,feas&&Rr-P<=FREE5*24+1e-9,{got:[P,Rr],lat:feas?'free':'truck'})}
 const score=Math.round(Object.values(parts).reduce((s,v)=>s+v,0));
 const handoff={stage:5,term:c.term,booker:q.to||null,product:c.product,qty:c.qty,dest:c.dest,destPlace:c.destPlace,buyer:c.buyer,mode:c.mode,po:c.po,invNo:c.invNo,pl:c.pl,bkNo:c.bkNo,
  opt:o?{id:o.id,code:o.code||null,vessel:o.vessel||null,voy:o.voy||null,dep:o.dep??o.etd,arr:o.arr??o.eta,cut:o.cut??o.physCut,docCut:o.docCut??null,fault:o.fault}:null,
  equip:q.equip||null,setpoint:q.setpoint||null,ctrNo:c.ctrNo||null,seal:c.seal||null,vgm:num(a.vgm),vgmOk:c.mode==='sea'?items.find(i=>i.id==='vgm').ok:null,
  port:c.port,portName:c.portName,shc:q.shc||null,buyerFwd:c.buyerFwd||null,doc4:c.doc4||null,arrive:Rr,onTime:Number.isFinite(Rr)&&Rr<=cut-MARGIN5,reviewOk:EE.every(k=>flags.includes(k)),falseAlarms:fa.length,base:c.base};
 return {score,max:100,parts,items,miss:[...miss],later:[...later],exp:X,handoff}}

/* the answers a perfect coordinator gives (tests and the class solution) */
export function perfect5(c){const b=bestOpt(c),T0=requestTruth(c,{opt:b.id,req:{}}),to=c.weBook?'ours':'buyer';
 const a=emptyAns5();a.opt=b.id;a.reqSent=true;a.sent=true;
 if(c.mode==='air'){a.ch=String(chargeOf(c));a.req={to,dest:c.destPlace,flight:b.id,pieces:String(c.pl.pallets),gross:String(c.pl.gross),shc:T0.shc,cold:c.temp?'yes':'no'};
  const dep=Math.ceil((c.ready)*2)/2;a.truck={pDay:String(Math.floor(dep/24)),pTime:hh(dep),aDay:String(Math.floor((dep+c.drive)/24)),aTime:hh(dep+c.drive)}}
 else{a.req={to,pod:c.destPlace,vessel:b.id,equip:c.equip,gross:String(c.pl.gross),setpoint:c.reefer?String(c.temp[0]):'',vent:c.reefer?c.vent:'na'};a.vgm=String(vgmOf(c,a));a.vgmSent=true;
  const R=Math.floor((b.physCut-MARGIN5-1)*2)/2,P=Math.max(Math.ceil((c.ready-DEPOT5)*2)/2,Math.ceil((R-STUFF5-c.drive-DEPOT5-6)*2)/2);const R2=Math.max(R,Math.max(P+DEPOT5,c.ready)+STUFF5+c.drive);
  a.truck={pDay:String(Math.floor(P/24)),pTime:hh(P),aDay:String(Math.floor(R2/24)),aTime:hh(R2)}}
 const T=rightConf(c,a),E=effErrs(c,a);a.flags=Object.fromEntries(E.map(k=>[k,true]));a.fix=Object.fromEntries(E.map(k=>[k,timeKeys5.includes(k)?`${addDaysIso(c.base,Math.floor(T[k]/24)).slice(8,10)} ${hh(T[k])}`:String(T[k])]));
 return a}
export const hh=h=>{const x=((h%24)+24)%24;return String(Math.floor(x+1e-9)).padStart(2,'0')+':'+String(Math.round((x-Math.floor(x+1e-9))*60)).padStart(2,'0')};
export const prOf5=c=>c.product;
