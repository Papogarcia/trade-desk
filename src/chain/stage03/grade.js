/* Cadena exportadora · Etapa 3 — calificación. Cada parte compara lo que hizo el estudiante con lo que sale de las
   reglas y de los datos del caso; cada error trae su regla, su fuente y lo que causa más adelante. */
import {boxOf,PRODUCTS2,DESTS2,PACK3,PALLETS3,SYMS3,RULE3,WHY3,SRC3,RULE_SRC3,LATER3,tempRange,roomOf,tempSrc,planFor} from './data.js';
import {plan,planWith,okOffer,bestOffer,maxHOf} from './cases.js';
import {num,near} from '../kit/num.js';
import {placeParse} from '../stage02/place.js';
export const MAX3={plan:25,pallet:15,label:20,cold:15,quality:20,list:5};
export const ORIGINS3=['poc','mic','city','region','none'];
export const originOk=o=>o==='poc'||o==='mic';
export function emptyAns3(){return {perLayer:'',layers:'',perPallet:'',pallets:'',full:'',offer:'',lMark:'',lDest:'',lPO:'',lN:'',lGross:'',lNet:'',lL:'',lW:'',lH:'',lOrigin:'',lContents:false,syms:[],room:'',temp:'',logger:false,qLetter:'',qN:'',qAc:'',qRe:'',qDef:'',qDec:'',plPallets:'',plNet:'',plGross:'',mail:{},ev:false}}

/* a figure may carry its own unit («8 °C», «9.5 kg», «50 cm»): each box takes only the unit it asks for */
const UNIT3={temp:/(\d)\s*(°\s*c|º\s*c|℃|°|º|c|celsius|(?:grados|degrees?|deg\.?)(?:\s*(?:c|celsius|cent[ií]grados?|centigrade))?)\.?$/i,lGross:/(\d)\s*(kgs?|kilos?|kilogramos?|kilogram(?:me)?s?)\.?$/i,lL:/(\d)\s*(cms?|cent[ií]metros?|centimet(?:er|re)s?)\.?$/i};
for(const k of ['lNet','full','plNet','plGross'])UNIT3[k]=UNIT3.lGross;UNIT3.lW=UNIT3.lH=UNIT3.lL;
/* the weight and size of one box and a temperature never reach the thousands: a single separator is a decimal (8,500 = 8.5) */
const DEC3=new Set(['lGross','lNet','lL','lW','lH','temp']);
export const val=(a,k)=>{const v=String(a[k]??'').trim(),s=UNIT3[k]?v.replace(UNIT3[k],'$1').trim():v;return DEC3.has(k)&&/^-?\d+[.,]\d+$/.test(s)?Number(s.replace(',','.')):num(s)};
/* «ambient» written by hand is the same as the button */
export const isAmb=t=>/^(?:(?:a )?temperatura |at |al )?(?:ambiente|ambient|amb)(?: temperature)?\.?$/i.test(String(t??'').trim());
export const AMB3=[15,25];
/* something was typed that cannot be read as a figure: the box is marked and the hint names it */
export const unread=(a,k)=>String(a[k]??'').trim()!==''&&!(k==='temp'&&isAmb(a.temp))&&!Number.isFinite(val(a,k));
/* the destination on the box: city, airport name or code of this shipment (cargo by air never names a seaport) */
export const destOk=(c,t)=>placeParse({mode:c.mode,destPlace:c.destPlace},t)==='dest';

/* what the answers should be, given the pallet the student bought (the plan depends on its height and tare) */
export function expected3(c,a={}){const off=c.offers.find(o=>o.id===a.offer),pal=off?off.type:bestOffer(c).type,maxH=maxHOf(c,a),P=planWith({...c,maxH},pal),p=PRODUCTS2[c.product],k=PACK3[c.product],[L,W,H]=P.box;
 return {pal,maxH,best:bestOffer(c),...P,lN:c.qty,lGross:p.kg,lNet:k.net,lL:L,lW:W,lH:H,syms:k.sym.slice().sort(),room:roomOf(c.product),temp:tempRange(c.product),logger:!!k.cold,
  qLetter:c.plan.letter,qN:c.plan.n,qAc:c.plan.ac,qRe:c.plan.re,qDef:c.defective,qDec:c.defective<=c.plan.ac?'accept':'reject',lDest:c.destPlace,lPO:c.ref,lMark:c.mark}}

const has=(a,k)=>String(a[k]??'').trim()!=='';
const same=(s,t)=>String(s||'').trim().toUpperCase().replace(/\s+/g,' ')===String(t||'').trim().toUpperCase().replace(/\s+/g,' ');
export function grade3(c,a){const X=expected3(c,a),items=[],miss=new Set(),later=new Set(),parts={};
 const perish=!!X.temp;
 const add=(part,id,pts,ok,rule,label,why=null,src=null,lat=null)=>{items.push({part,id,pts:ok?pts:0,max:pts,ok,rule,label,src:src||RULE_SRC3[rule]||'plan',why:why||rule});if(!ok){miss.add(rule);if(lat)later.add(lat)}};
 /* 1 · pallet plan */
 const pL=num(a.perLayer),ly=num(a.layers),pp=num(a.perPallet),pa=num(a.pallets),fu=val(a,'full');
 /* each later step is right with the correct figure or with the one that follows from the student's own earlier figures,
    so one wrong figure is charged once */
 const off=c.offers.find(o=>o.id===a.offer),own=pp>0?Math.ceil(c.qty/pp):NaN,ownFull=pp>0?pp*PRODUCTS2[c.product].kg+PALLETS3[X.pal].tare:NaN;
 add('plan','perLayer',5,pL===X.perLayer,'layer',['Boxes per layer','Cajas por cama'],null,null,'count');
 const over=Number.isFinite(ly)&&ly>X.layers;
 add('plan','layers',5,ly===X.layers,'layers',['Layers under the maximum height','Camas bajo la altura máxima'],Number.isFinite(ly)&&ly<X.layers?'layersLow':null,null,over?'height':'count');
 /* more than twice the pallets needed is not a carried figure but a wasted booking: no credit for it, and a serious error */
 const waste=n=>Number.isFinite(n)&&n>2*X.pallets,carryOk=!waste(own)&&!waste(pa),wastePal=waste(pa);
 add('plan','perPallet',3,pp===X.perPallet||carryOk&&pp>0&&pp===pL*ly,'pallets',['Boxes per pallet','Cajas por estiba'],null,null,'count');
 add('plan','pallets',6,pa===X.pallets||carryOk&&pa===own,'pallets',['Number of pallets','Número de estibas'],null,null,'count');
 add('plan','full',6,near(fu,X.full,1)||carryOk&&near(fu,ownFull,1),'pallets',['Gross weight of a full pallet','Peso bruto de una estiba llena'],null,null,'weight');
 /* a figure carried from an own mistake earns its points but the booking is still wrong */
 if(Number.isFinite(pa)&&pa!==X.pallets)later.add('count');if(Number.isFinite(fu)&&!near(fu,X.full,1))later.add('weight');
 /* 2 · pallet and ISPM 15 */
 const comp=!!off&&okOffer(off);
 add('pallet','ispm',10,comp,'ispm',['A pallet that complies with ISPM 15','Una estiba que cumple la NIMF 15'],null,null,'ispm');
 add('pallet','cheap',5,comp&&off.price===X.best.price,'cheap',['The cheapest pallet that complies','La estiba más barata que cumple'],null,null,'cost');
 /* 3 · shipping marks */
 add('label','origin',5,originOk(a.lOrigin),c.dest==='us'?'origin':'marks',['Country of origin in English','País de origen en inglés'],c.dest==='us'?null:'originAny',null,c.dest==='us'?'origin':'noOrigin');
 add('label','contents',2,!a.lContents&&has(a,'lMark'),'marks',['No description of the contents on the outer box','Sin describir el contenido en la caja'],'contents',null,a.lContents?'contents':'marks');
 add('label','pkgs',2,num(a.lN)===X.lN,'marks',['Package count "1 of N"','Número de bultos «1 de N»'],'pkgs',null,'marks');
 add('label','weights',4,near(val(a,'lGross'),X.lGross,.5)&&near(val(a,'lNet'),X.lNet,.5)&&val(a,'lGross')>val(a,'lNet'),'marks',['Gross and net weight per box','Pesos bruto y neto por caja'],'boxW',null,'boxWeight');
 const dims=['lL','lW','lH'].map(k=>val(a,k)),dimsOk=dims.every(Number.isFinite)&&dims.slice().sort((x,y)=>x-y).join()===[X.lL,X.lW,X.lH].sort((x,y)=>x-y).join();
 add('label','dims',2,dimsOk,'marks',['Box dimensions in cm','Medidas de la caja en cm'],'dims',null,'boxDims');
 const destBad=!destOk(c,a.lDest);
 add('label','ids',2,same(a.lMark,X.lMark)&&same(a.lPO,X.lPO)&&destOk(c,a.lDest),'marks',['Buyer\'s mark, order number and destination','Marca del comprador, pedido y destino'],destBad?'dest':'ids',null,destBad?'dest':'marks');
 const got=(a.syms||[]).slice().sort().join(),symOk=got===X.syms.join();
 add('label','syms',3,symOk,'syms',['Handling symbols that apply','Pictogramas que aplican'],null,null,'syms');
 /* 4 · cold chain */
 const R=X.temp,t=String(a.temp??'').trim();
 /* passion fruit gives off ethylene; roses and the other fresh cut flowers are sensitive: they never share a room */
 const flower=c.product==='rose'||(c.product.startsWith('fl_')&&c.product!=='fl_preserved'),eth=(c.product==='gulupa'&&a.room==='rose')||(flower&&a.room==='fruit');
 /* the reason that fits: ethylene, a perishable left in the dry warehouse, dry goods in a cold room, or the wrong cold room */
 const coldWhy=eth?'eth':!perish?'dryRoom':a.room==='dry'?'warmRoom':'coldRoom';
 add('cold','room',5,a.room===X.room,eth?'eth':'temp',['Storage room','Cuarto de almacenamiento'],coldWhy,eth?'compat':tempSrc(c.product),eth?'eth':perish?'temp':'dry');
 /* dry goods: «ambient», or an ambient figure (15–25 °C, game estimate) in the dry warehouse */
 const tv=val(a,'temp'),tOk=perish?Number.isFinite(tv)&&tv>=R[0]&&tv<=R[1]:isAmb(t)||a.room==='dry'&&tv>=AMB3[0]&&tv<=AMB3[1];
 add('cold','temp',7,tOk,'temp',['Set-point inside the range of the product','Temperatura dentro del rango del producto'],perish?null:a.room==='dry'?'ambient':'dryRoom',tempSrc(c.product),perish?'temp':'dry');
 add('cold','logger',3,perish?!!a.logger:a.room!=='','logger',['Temperature logger on a perishable load','Registrador de temperatura en carga perecedera'],null,null,'logger');
 /* 5 · quality inspection */
 add('quality','plan',4,same(a.qLetter,X.qLetter)&&num(a.qN)===X.qN,'aql',['Code letter and sample size','Letra código y tamaño de muestra'],'aqlTable',null,'sampling');
 add('quality','acre',4,num(a.qAc)===X.qAc&&num(a.qRe)===X.qRe,'aql',['Acceptance and rejection numbers','Números de aceptación y rechazo'],'aqlTable',null,'sampling');
 add('quality','count',6,num(a.qDef)===X.qDef,'aql',['Defective units counted (not defects)','Unidades defectuosas contadas (no defectos)'],'aqlCount',null,'sampling');
 const decOk=a.qDec===X.qDec;
 add('quality','dec',6,decOk,'aql',['Decision on the lot','Decisión sobre el lote'],null,null,!decOk&&a.qDec?(a.qDec==='accept'?'badLot':'goodLot'):(a.qDec?null:'badLot'));
 /* 6 · packing list handed to documents (built from the student's own pallet count) */
 /* the list may carry the true number of pallets or the one of the student's own plan; its gross weight follows either */
 const tare=off?PALLETS3[off.type].tare:PALLETS3[X.pal].tare,grossOf=n=>Math.round((c.qty*PRODUCTS2[c.product].kg+n*tare)*100)/100,planN=pa>0&&!wastePal?pa:X.pallets;
 const lq=num(a.plPallets),listOk=lq===X.pallets||lq===planN,pq=listOk?lq:X.pallets,nearG=n=>near(val(a,'plGross'),grossOf(n),Math.max(1,grossOf(n)*.005)),grossOk=nearG(pq)||nearG(X.pallets)||!listOk&&nearG(planN);
 X.plPallets=X.pallets;X.plGross=grossOf(pq);X.plN=pq;
 /* plan and list with different numbers: said apart, and a true list is never called wrong */
 const mismatch=Number.isFinite(pa)&&Number.isFinite(lq)&&pa!==lq?{plan:pa,list:lq,right:X.pallets}:null,listTrue=lq===X.pallets&&nearG(X.pallets);
 add('list','plPallets',1,listOk,'pallets',['Pallets on the packing list','Estibas en la lista de empaque'],'listWhy',null,'weight');
 add('list','plNet',1,near(val(a,'plNet'),X.totNet,Math.max(1,X.totNet*.005)),'pallets',['Total net weight','Peso neto total'],'listWhy',null,'weight');
 add('list','plGross',1,grossOk,'pallets',['Total gross weight','Peso bruto total'],'listWhy',null,'weight');
 /* the booking and the documents read the list: with a true list, a wrong number of pallets or weight in the plan stays in
    the plan (a badly stacked pallet still costs) */
 if(listTrue){if(!['perLayer','layers'].some(id=>!items.find(i=>i.id===id).ok))later.delete('count');if(items.find(i=>i.id==='plNet').ok)later.delete('weight')}
 /* a list that differs from the true count or weights is found on the scale, even when it follows the student's own plan */
 const listBad=!(listTrue&&items.find(i=>i.id==='plNet').ok);if(listBad)later.add('weight');
 const m=a.mail||{},want=X.qDec==='accept'?['pass','ship']:['fail','hold'];
 add('list','mail',1,m.res===want[0]&&m.act===want[1],'aql',['Reply to the buyer with the true result','Respuesta al comprador con el resultado real'],'aqlMail',null,'badMail');
 add('list','mailFig',1,num(m.def)===c.defective&&num(m.ac)===X.qAc,'aql',['The figures in the reply (defective units and Ac)','Las cifras de la respuesta (defectuosas y Ac)'],'aqlMail',null,'figures');
 for(const k of Object.keys(MAX3))parts[k]=items.filter(i=>i.part===k).reduce((s,i)=>s+i.pts,0);
 const score=Object.values(parts).reduce((s,v)=>s+v,0);
 const pal=off?PALLETS3[off.type]:null,palletDims=pal&&Number.isFinite(ly)?[...pal.base,pal.h+ly*boxOf(c.product)[2]]:null;
 const typed=v=>Number.isFinite(v)?v:null;
 const handoff={stage:3,/* the true count and weights, worked out by the game, beside the list as it was written (null = blank) */real:{pallets:X.pallets,net:X.totNet,gross:X.totGross},list:{pallets:typed(lq),net:typed(val(a,'plNet')),gross:typed(val(a,'plGross'))},listBad,palletDims,product:c.product,qty:c.qty,dest:c.dest,destPlace:c.destPlace,buyer:c.buyer,mode:c.mode,term:c.term,ship:c.ship,ref:c.ref,
  pallets:Number.isFinite(num(a.plPallets))?num(a.plPallets):Number.isFinite(pa)?pa:null,palletBase:off?PALLETS3[off.type].base:null,palletType:off?off.type:null,totNet:val(a,'plNet'),totGross:val(a,'plGross'),dims:dims,maxH:X.maxH,
  heightOk:!over,ispmOk:comp,originOk:originOk(a.lOrigin),symsOk:symOk,tempOk:tOk&&!eth,released:a.qDec==='accept',/* a held lot is sorted, inspected again and leaves (game estimate) */reinspected:a.qDec==='reject',lotOk:decOk,room:a.room,temp:Number.isFinite(val(a,'temp'))?String(val(a,'temp')):isAmb(a.temp)?'amb':a.temp,logger:!!a.logger,marks:{mark:a.lMark,dest:a.lDest,po:a.lPO,origin:a.lOrigin,syms:(a.syms||[]).slice()},carry:c.carry||null,pi:c.pi||null,mark:c.mark,boxDims:boxOf(c.product),netBox:PACK3[c.product].net,grossBox:PRODUCTS2[c.product].kg,po:c.ref};
 /* errors that no total can hide behind «excellent» */
 const held=!decOk&&a.qDec==='reject',tempBad=perish&&(!tOk||a.room==='dry');
 const serious=!comp||!decOk&&!!a.qDec||eth||!originOk(a.lOrigin)||over||tempBad||wastePal;
 return {score,max:100,parts,items,miss:[...miss],later:[...later],exp:X,handoff,serious,mismatch,held,tempBad,wastePal}}

/* the answers a perfect coordinator gives (for tests and for the solution) */
export function perfect3(c){const X=expected3(c,{offer:bestOffer(c).id,ev:!!c.event});
 return {ev:!!c.event,perLayer:String(X.perLayer),layers:String(X.layers),perPallet:String(X.perPallet),pallets:String(X.pallets),full:String(X.full),offer:X.best.id,
  lMark:X.lMark,lDest:X.lDest,lPO:X.lPO,lN:String(X.lN),lGross:String(X.lGross),lNet:String(X.lNet),lL:String(X.lL),lW:String(X.lW),lH:String(X.lH),lOrigin:'poc',lContents:false,syms:X.syms.slice(),
  room:X.room,temp:X.temp?String(X.temp[0]+(X.temp[1]-X.temp[0])/2):'amb',logger:X.logger,qLetter:X.qLetter,qN:String(X.qN),qAc:String(X.qAc),qRe:String(X.qRe),qDef:String(X.qDef),qDec:X.qDec,
  plPallets:String(X.pallets),plNet:String(X.totNet),plGross:String(X.totGross),mail:X.qDec==='accept'?{res:'pass',act:'ship',def:String(c.defective),ac:String(X.qAc)}:{res:'fail',act:'hold',def:String(c.defective),ac:String(X.qAc)}}}
/* result code product tag */
export const prOf3=c=>c.product;
