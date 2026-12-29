/* Cadena exportadora · Etapa 4 — calificación: factura comercial (40), prueba de origen (15) y revisión de los
   borradores de terceros con la corrección pedida (45). Cada error nombra su regla, su fuente y su consecuencia. */
import {PRODUCTS2,DESTS2,DESC4,FRESH4,RULE_SRC4} from './data.js';
import {truth,gw,hsRight,hsDex} from './cases.js';
import {placeParse} from '../stage02/place.js';
import {num,near} from '../kit/num.js';
export const MAX4={inv:40,origin:15,review:45};
export const emptyAns4=lg=>({elang:lg==='es'?'es':'en',note:'',goods:'',midOn:false,invNo:'',port:'',desc:'',hs:'',qty:'',unit:'',total:'',term:'',place:'',pay:'',pallets:'',boxes:'',net:'',gross:'',freight:'',ins:'',origin:'',flags:{},fix:{},sent:false});
const r2=n=>Math.round(n*100)/100;
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.]+/g,' ').trim();
export const fieldsOf=c=>[...Object.keys(truth(c).awb).map(f=>'awb.'+f),...Object.keys(truth(c).dex).map(f=>'dex.'+f)];
/* does a typed correction say the right value? numbers by value, words by their content */
/* a typed correction says the right value: subheadings by digits, places by the place, countries in either language,
   numbers by value, words by content; copying the wrong value back is never right */
export function fixOk(want,got,wrong,field){const g0=String(got??'').trim();if(!g0)return false;if(wrong!=null&&norm(g0)===norm(wrong))return false;
 if(field==='hs'||/^\d{4}\.\d{2}/.test(String(want))){const w=String(want).replace(/\D/g,''),g=g0.replace(/\D/g,'');return g.length>=6&&(g===w||(g.startsWith(w)||w.startsWith(g))&&g.slice(0,6)===w.slice(0,6)&&g.length>=w.length)}
 if(field==='to')return placeParse({mode:/\([A-Z]{3}\)/.test(String(want))?'air':'sea',destPlace:String(want)},g0)==='dest';
 if(field==='gross'||field==='net'){const a=num(want),b=num(g0);return Number.isFinite(b)&&Math.abs(a-b)<=.5}
 if(field==='country'){const D=Object.values(DESTS2).find(d=>d.country[0]===want);if(D&&D.country.some(x=>norm(x)===norm(g0)))return true}
 return fixOk0(want,got)}
function fixOk0(want,got){const a=num(want),b=num(got);if(Number.isFinite(a)&&/^[\d.,\s]+$/.test(String(want)))return Number.isFinite(b)&&Math.abs(a-b)<=0.011;
 const w=norm(want),g=norm(got);if(!g)return false;if(g===w)return true;const ws=w.split(' ').filter(x=>x.length>2&&!/^(inc|llc|ltd|the|and|nit)$/.test(x));return ws.length>0&&ws.every(x=>g.includes(x))}
export const descOk=(c,d)=>{const t=String(d||'').toLowerCase(),words=t.trim().split(/\s+/).filter(Boolean);return words.length>=2&&!(c.product==='coffee'&&/\broast/.test(t))&&(DESC4[c.product]||[]).every(re=>re.test(t))&&(!FRESH4(c.product)||/\b(fresh|cut)\b/.test(t))&&!/^[\d.\s]+$/.test(t)};
export const portOk=(c,t)=>placeParse({mode:c.mode,destPlace:c.destPlace},t)==='dest';
export const termPlaceOk=(c,term,place)=>{if(term!==c.pi.term)return false;const want=placeParse({mode:c.mode,destPlace:c.destPlace},c.pi.place),got=placeParse({mode:c.mode,destPlace:c.destPlace},place);return !!got&&got!=='other'&&(got===want||(!c.pi.place&&got!==''))};

/* the line the analyst writes to the forwarder in their own words: the document, the data, the right figure and a
   condition (by when, or what happens before the final one) */
export function noteParts(c,text,lang){const t=String(text||'').toLowerCase().trim(),es=lang==='es',want=gw(c);
 const figs=[...t.matchAll(/\d[\d.,]*/g)].map(m=>({v:num(m[0].replace(/[.,]+$/,'')),at:m.index}));
 const was=[c.pl.gross,c.weighed,Number(((c.wrong||{}).awb||{}).gross)].filter(v=>Number.isFinite(v)&&Math.abs(v-want)>.5);
 const hit=figs.filter(f=>Math.abs(f.v-want)<=.5),old=figs.some(f=>was.some(v=>Math.abs(f.v-v)<=.5));
 const lead=es?/(\ba|debe ser|debe decir|es de|sea de|es|:)\s*$/:/(\bto|\bbe|\bread|\bshow|\bsay|\bis|:)\s*$/,neg=es?/\bno( es| debe ser)?\s*$/:/\bnot( be)?\s*$/;
 return {words:t.split(/\s+/).filter(Boolean).length>=8,
  doc:(es?/gu[ií]a|conocimiento|\bawb\b|\bb\/?l\b/:c.mode==='air'?/air ?way ?bill|\bawb\b/:/bill of lading|\bb\/?l\b/).test(t),
  data:(es?/peso/:/weight|\bgross\b/).test(t),
  figure:hit.length>0&&hit.every(f=>!neg.test(t.slice(0,f.at)))&&(!old||hit.some(f=>lead.test(t.slice(0,f.at)))),
  cond:(es?/antes de|para que|a m[aá]s tardar|apenas|cuando/:/\bbefore\b|\bso (that|we)\b|\bby \d|\bas soon as\b|\bonce\b|\buntil\b|\bprior to\b/).test(t)}}
export const noteOk=(c,text,lang)=>Object.values(noteParts(c,text,lang)).every(Boolean);
/* points of each difference: 7 to find and 4 to correct; with more than three they share the same 33 */
export function share4(n){if(n<=3)return Array.from({length:n},()=>[7,4]);const b=Math.floor(33/n),x=33-b*n;return Array.from({length:n},(_,i)=>{const p=b+(i<x?1:0),f=Math.ceil(p*.64);return [f,p-f]})}

export function expected4(c){const T=truth(c),split=c.pi.term==='CPT'||c.pi.term==='CIP';
 return {T,invNo:c.invNo,hs:hsRight(c),qty:c.qty,unit:c.pi.unitPrice,total:c.pi.total,term:c.pi.term,place:c.pi.place,pay:c.pi.pay,pallets:c.pl.pallets,boxes:c.qty,net:c.pl.net,gross:gw(c),
  split,freight:split?c.pi.freight:0,ins:c.pi.term==='CIP'?c.pi.premium:0,goods:r2(c.pi.total-(split?c.pi.freight:0)-(c.pi.term==='CIP'?c.pi.premium:0)),origin:c.origin,errs:c.errs.slice()}}

export function grade4(c,a){const X=expected4(c),items=[],miss=new Set(),later=new Set(),parts={inv:0,origin:0,review:0};
 const add=(part,id,rule,pts,max,ok,more={})=>{parts[part]+=ok?pts:(more.partial||0);items.push({id,rule,ok,pts:ok?pts:(more.partial||0),max,src:more.src||RULE_SRC4[rule],...more});if(!ok){miss.add(rule);if(more.lat!==null)later.add(more.lat||rule)}};
 /* 1 · commercial invoice */
 add('inv','invNo','inv',2,2,String(a.invNo).trim().toUpperCase()===c.invNo,{got:a.invNo,lat:'invNo'});
 const abroad=c.dest!=='us'?{src:'pi'}:{};
 add('inv','port','port',4,4,portOk(c,a.port),{got:a.port,...abroad});
 add('inv','desc','desc',5,5,descOk(c,a.desc),{got:a.desc,...abroad});
 const hs=String(a.hs).replace(/\D/g,''),hw=String(X.hs).replace(/\D/g,''),h10=String(hsDex(c)).replace(/\D/g,'');add('inv','hs','inv',3,3,hs.length>=6&&hs.length<=10&&hs.startsWith(hw.slice(0,6))&&(hs.length===6||(h10.length>6?h10:hw).startsWith(hs)||(h10.length<=6&&hw.length<=6)),{got:a.hs,lat:'hsInv'});
 const q=num(a.qty),u=num(a.unit),t=num(a.total);
 add('inv','qtyunit','inv',4,4,q===X.qty&&near(u,X.unit,.011),{got:`${a.qty} × ${a.unit}`});
 add('inv','total','inv',4,4,near(t,X.total,1)&&(!Number.isFinite(u)||!Number.isFinite(q)||near(t,r2(q*u),1)),{got:a.total});
 add('inv','term','inv',4,4,termPlaceOk(c,a.term,a.place),{got:`${a.term} ${a.place}`,lat:'term'});
 add('inv','pay','inv',2,2,a.pay===X.pay,{got:a.pay,lat:'pay'});
 add('inv','pkgs','pl',3,3,num(a.pallets)===X.pallets&&num(a.boxes)===X.boxes,{got:`${a.pallets} / ${a.boxes}`});
 add('inv','weights','pl',4,4,near(num(a.net),X.net,.5)&&near(num(a.gross),X.gross,.5),{got:`${a.net} / ${a.gross}`});
 const f=num(a.freight),i=num(a.ins),fz=v=>!Number.isFinite(v)||v===0;
 add('inv','split','split',5,5,X.split?near(f,X.freight,1)&&near(num(a.goods),X.goods,1)&&(c.pi.term==='CIP'?near(i,X.ins,1):fz(i)):Number.isFinite(t)&&fz(f)&&fz(i),{got:[a.freight,a.ins,a.goods].some(v=>String(v??'').trim())?`${a.freight||'—'} / ${a.ins||'—'} / ${a.goods||'—'}`:'—'});
 /* 2 · proof of origin */
 add('origin','origin','origin',15,15,a.origin===X.origin,{got:a.origin});
 /* 3 · review of the third-party drafts: each real difference found (7) and corrected with the right value (4); false alarms cost */
 const flags=Object.keys(a.flags||{}).filter(k=>a.flags[k]),fx=a.fix||{};
 const sh=share4(X.errs.length);
 X.errs.forEach((k,n)=>{const [doc,fl]=k.split('.'),found=flags.includes(k),right=found&&fixOk(X.T[doc][fl],fx[k],(c.wrong[doc]||{})[fl],fl),[pf,px]=sh[n],lk=doc==='dex'?'dex_'+fl:'awb_'+fl;
  add('review','find:'+k,'review',pf,pf,found,{field:k,got:(c.wrong[doc]||{})[fl],want:X.T[doc][fl],src:k==='dex.value'?'dex':undefined,lat:lk});
  add('review','fix:'+k,'review',px,px,right,{field:k,got:fx[k],want:X.T[doc][fl],lat:found?'fixBad':null})});
 add('review','note','note',6,6,noteOk(c,a.note,a.elang),{got:a.note,note:noteParts(c,a.note,a.elang)});
 const fa=flags.filter(k=>!X.errs.includes(k)),room=39-sh.reduce((x,[f,p])=>x+f+p,0),fpts=Math.max(0,room-Math.min(room,fa.length*Math.ceil(room/2)));
 add('review','alarms','alarm',room,room,!!a.sent&&fa.length===0,{partial:a.sent?fpts:0,got:fa});
 const score=Math.round(parts.inv+parts.origin+parts.review);
 const handoff={stage:4,product:c.product,qty:c.qty,dest:c.dest,destPlace:c.destPlace,buyer:c.buyer,mode:c.mode,ship:c.ship,po:c.po,invNo:String(a.invNo||'').trim().toUpperCase()||c.invNo,invNoOk:String(a.invNo).trim().toUpperCase()===c.invNo,place:a.place,boxes:num(a.boxes),
  inv:{total:t,term:a.term,pay:a.pay,net:num(a.net),gross:num(a.gross),pallets:num(a.pallets),hs:a.hs,desc:a.desc},pl:{...c.pl,gross:gw(c)},pi:c.pi,origin:a.origin,originOk:a.origin===X.origin,
  docsOk:!miss.has('inv')&&!miss.has('pl'),draftsOk:X.errs.every(k=>flags.includes(k)),falseAlarms:fa.length};
 return {score,max:100,parts,items,miss:[...miss],later:[...later],exp:X,handoff}}

export function perfect4(c){const X=expected4(c),P=PRODUCTS2[c.product];
 return {midOn:!!c.mid,note:`Please amend the ${c.mode==='air'?'air waybill':'bill of lading'}: the gross weight must be ${X.gross} kg. Send us the new draft before you issue the final one.`,goods:X.split?X.goods.toFixed(2):'',
  invNo:c.invNo,port:c.destPlace,desc:`${FRESH4(c.product)?'Fresh ':''}${P.name[0].replace(/^Fresh /,'')}, ${c.qty} ${P.box?'boxes':'bags'}`,hs:X.hs,qty:String(X.qty),unit:X.unit.toFixed(2),total:X.total.toFixed(2),term:X.term,place:c.pi.place||(c.pi.term==='FCA'?c.portName:c.destPlace),pay:X.pay,
  pallets:String(X.pallets),boxes:String(X.boxes),net:String(X.net),gross:String(X.gross),freight:X.split?X.freight.toFixed(2):'',ins:c.pi.term==='CIP'?X.ins.toFixed(2):'',origin:X.origin,
  flags:Object.fromEntries(X.errs.map(k=>[k,true])),fix:Object.fromEntries(X.errs.map(k=>{const [d,f]=k.split('.');return [k,X.T[d][f]]})),sent:true}}
export const prOf4=c=>c.product;
