/* Cadena exportadora · etapa 4 (documentos): lógica pura, sin navegador. Sección G de la etapa 4 que no necesita pantalla. */
import {test,expect} from '@playwright/test';
import {genCase4,tourCase4,demoCase4,truth,gw,INH4,fobOf,hsRight,hsDex} from '../../src/chain/stage04/cases.js';
import {grade4,perfect4,emptyAns4,expected4,fixOk,descOk,noteOk,share4,noteParts,noteFor,noteKeys} from '../../src/chain/stage04/grade.js';
import {RULE4,WHY4,SRC4,RULE_SRC4,LATER4,originFor} from '../../src/chain/stage04/data.js';
import {genCase3} from '../../src/chain/stage03/cases.js';
import {grade3,perfect3} from '../../src/chain/stage03/grade.js';
import {LATER2} from '../../src/chain/stage02/data.js';
import {LATER3} from '../../src/chain/stage03/data.js';
import {carryLater,inheritedOf} from '../../src/chain/kit/inherit.js';
import {inheritText4,extraMails4} from '../../src/chain/stage04/lessons.js';
import {genCase2} from '../../src/chain/stage02/cases.js';
import {grade2,perfect2} from '../../src/chain/stage02/grade.js';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del navegador')});
const B='2027-01-15',item=(g,id)=>g.items.find(i=>i.id===id);

test('cada regla tiene su por qué y su fuente fechada; cada consecuencia explota en una etapa posterior',()=>{
 for(const k of Object.keys(RULE4)){expect(WHY4[k]).toBeTruthy();expect(SRC4[RULE_SRC4[k]]).toBeTruthy()}
 for(const x of Object.values(LATER4)){expect(x.st).toBeGreaterThan(4);expect(x.st).toBeLessThanOrEqual(9)}
 for(const k of Object.keys(SRC4))expect(SRC4[k][1]).toMatch(/2026|ficticia|estimado/)});

test('la prueba de origen depende del destino y del valor en euros',()=>{
 expect(originFor('us',99999)).toBe('apc');expect(originFor('ca',10)).toBe('bsf459');expect(originFor('nl',6000)).toBe('invDecl');expect(originFor('nl',6000.01)).toBe('eur1');
 expect(originFor('uk',5999)).toBe('invDecl');expect(originFor('uk',7000)).toBe('eur1');expect(originFor('jp',1000,'gulupa')).toBe('gsp');for(const k of ['rose','coffee','cosmetic','swim','physalis'])expect(originFor('jp',1000,k)).toBe('none')});

test('2.000 casos: todo bien da 100, todo vacío da 0, siempre hay 2 o 3 diferencias reales sembradas y todas las pruebas de origen salen',()=>{
 const org=new Set();for(let i=0;i<2000;i++){const c=genCase4(300+i,i%9,B);org.add(c.origin);expect(grade4(c,perfect4(c)).score).toBe(100);expect(grade4(c,emptyAns4()).score).toBe(0);
  expect(c.errs.length).toBeGreaterThanOrEqual(2);expect(c.errs.length).toBeLessThanOrEqual(3);const T=truth(c);for(const k of c.errs){const [d,f]=k.split('.');expect(c.wrong[d][f]).not.toBe(T[d][f])}}
 expect([...org].sort()).toEqual(['apc','bsf459','eur1','gsp','invDecl','none'])});

test('cada error se detecta y deja su consecuencia: proforma vieja, pesos, flete sin separar, origen, diferencia no vista y falsa alarma',()=>{
 const c=tourCase4(),err=(mod,id,lat)=>{const a=perfect4(c);mod(a);const g=grade4(c,a);expect(item(g,id).ok).toBe(false);if(lat)expect(g.later).toContain(lat);expect(g.score).toBeLessThan(100)};
 err(a=>a.total=String(c.pi.listTotal||c.pi.total*1.05),'total','inv');err(a=>a.gross=String(c.pl.gross+50),'weights','pl');err(a=>a.freight='','split','split');
 err(a=>a.origin=c.origin==='eur1'?'gsp':'eur1','origin',c.dest==='jp'?'origin':c.product==='coffee'?'originPolicy':'originIf');err(a=>a.port='London Gatwick','port','port');err(a=>a.desc='0603.11','desc','desc');err(a=>a.invNo=c.prevInv,'invNo','invNo');err(a=>a.note='please fix it','note','note');
 const k=c.errs[0];err(a=>{delete a.flags[k]},'find:'+k,k.replace('.','_'));
 err(a=>{const other=['awb.shipper','dex.buyer'].find(x=>!c.errs.includes(x));a.flags[other]=true},'alarms','alarm');
 err(a=>{a.fix[k]='123'},'fix:'+k,'fixBad')});

test('respuestas equivalentes: descripción con otras palabras, número con coma, corrección escrita distinto',()=>{
 for(let i=0;i<300;i++){const c=genCase4(900+i,i%9,B),a=perfect4(c);a.total=a.total.replace('.',',');a.desc=a.desc.toUpperCase();
  for(const k of c.errs){const [d,f]=k.split('.');const v=expected4(c).T[d][f];a.fix[k]=/^[\d.]+$/.test(v)?v.replace('.',','):v.toLowerCase()}
  expect(grade4(c,a).score).toBe(100)}
 expect(fixOk('370','370.0')).toBe(true);expect(fixOk('Harbor Lane Produce LLC','harbor lane produce')).toBe(true);expect(fixOk('Miami (MIA)','Fort Lauderdale')).toBe(false)});

test('se puede terminar jugando al azar sin quedar bloqueado y el puntaje siempre está entre 0 y 100',()=>{
 for(let i=0;i<400;i++){const c=genCase4(5000+i,i%9,B),R=Math.random,a=emptyAns4();const fl=Object.fromEntries(['awb.gross','dex.net','dex.hs','awb.to','dex.value'].filter(()=>R()<.5).map(k=>[k,true]));
  Object.assign(a,{invNo:R()<.5?c.invNo:'x',port:R()<.5?c.destPlace:'',desc:R()<.5?'fresh goods box':'',hs:'0603',qty:String(c.qty),unit:'1',total:'2',term:'FCA',place:'x',pay:'cia',pallets:'1',boxes:'1',net:'1',gross:'2',origin:['apc','none','eur1'][Math.floor(R()*3)],flags:fl,fix:{},sent:R()<.5});
  const g=grade4(c,a);expect(g.score).toBeGreaterThanOrEqual(0);expect(g.score).toBeLessThanOrEqual(100);expect(g.handoff.stage).toBe(4)}});

test('un solo envío: etapa 2 → 3 → 4 con la misma flor, cajas, comprador, pedido, total y lista de empaque',()=>{
 const c2=genCase2(20270101,1,'2027-01-11',{from:{stage:0,product:'carn',boxes:24,buyerCo:'Petal Point Distributors Inc.',ship:'2027-01-20',ref:'PO-25555'}}),g2=grade2(c2,perfect2(c2,'en'));
 const c3=genCase3(20270101,1,'2027-01-13',{from:g2.handoff}),g3=grade3(c3,perfect3(c3));
 const c4=genCase4(20270101,1,B,{from:g3.handoff});expect(c4.product).toBe('fl_carn');expect(c4.qty).toBe(24);expect(c4.buyer).toBe('b9');expect(c4.po).toBe('PO-25555');
 expect(c4.pi.total).toBeCloseTo(g2.handoff.total,2);expect(c4.pi.term).toBe(g2.handoff.term);expect(c4.pl.pallets).toBe(g3.handoff.pallets);expect(c4.pl.gross).toBeCloseTo(g3.handoff.totGross,2);expect(c4.mid.gross).toBeGreaterThan(c4.pl.gross);expect(c4.origin).toBe('apc');
 const g4=grade4(c4,perfect4(c4));expect(g4.score).toBe(100);expect(descOk(c4,'Fresh standard carnations, 24 boxes')).toBe(true);expect(descOk(c4,'Flowers')).toBe(false)});
test('la declaración de exportación lleva el valor FOB en USD: en CPT y CIP el flete y el seguro van aparte (formulario 600 de la DIAN)',()=>{
 let n=0;for(let i=0;i<300&&n<20;i++){const c=genCase4(9100+i,i%7,'2027-01-15');if(c.pi.term==='FCA')continue;n++;
  const fob=Math.round((c.pi.total-c.pi.freight-(c.pi.term==='CIP'?c.pi.premium:0))*100)/100;expect(Number(truth(c).dex.value)).toBeCloseTo(fob,2);
  if(c.errs.includes('dex.value'))expect(Number(c.wrong.dex.value)).not.toBeCloseTo(fob,1)}
 expect(n).toBeGreaterThan(5)});
test('correcciones: subpartida por dígitos, lugar por el lugar, país en los dos idiomas; copiar el valor errado nunca vale',()=>{
 expect(fixOk('0603.11','0603.12')).toBe(false);expect(fixOk('0603.11','060311')).toBe(true);expect(fixOk('0603.11','0603.11.00.00')).toBe(true);
 expect(fixOk('Toronto (YYZ)','Toronto Pearson (YYZ)',null,'to')).toBe(true);expect(fixOk('Toronto (YYZ)','Toronto City (YTZ)',null,'to')).toBe(false);
 expect(fixOk('United States','Estados Unidos',null,'country')).toBe(true);expect(fixOk('Rotterdam','Rotterdam (other terminal)','Rotterdam (other terminal)','to')).toBe(false)});
test('el café va en sacos en el borrador; el aviso del colega solo sale si la cadena dejó blancos; el relevo lleva la factura del estudiante',()=>{
 for(let i=0;i<200;i++){const c=genCase4(4400+i,i%7,'2027-01-15');if(c.product==='coffee')expect(truth(c).awb.goods).toMatch(/bags/)}
 const c3=genCase3(31,1,'2027-01-13',{product:'gulupa'}),h3=grade3(c3,perfect3(c3)).handoff;h3.pi={total:2916,unitPrice:14.58,term:'FCA',placeTxt:'Bogotá, El Dorado Airport',pay:'cia',freight:0,premium:0,hs:'0810.90'};const c=genCase4(5,1,'2027-01-15',{from:h3});expect(c.patched).toBe(false);
 const hb={...h3,totGross:null},cb=genCase4(5,1,'2027-01-15',{from:hb});expect(cb.patched).toBe(true);
 const a=perfect4(c);expect(grade4(c,a).handoff.invNo).toBe(c.invNo);expect(grade4(c,{...a,invNo:'FV-1'}).handoff.invNo).toBe('FV-1')});

/* what stages 2 and 3 really leave behind when they are played badly (stage 1 keys sig and ica use its own ids) */
function chain(i){const c2=genCase2(20270101+i,1,'2027-01-11',{}),a2=perfect2(c2,'en');a2.piPay=a2.pay==='lc'?'oa':'lc';a2.piValid=i%2?'':'2027-06-30';const g2=grade2(c2,a2);
 const c3=genCase3(20270101+i,1,'2027-01-13',{from:g2.handoff}),a3=perfect3(c3);a3.plGross=String(+a3.plGross+90);const g3=grade3(c3,a3),C={};
 carryLater(C,1,[{k:'sig',st:4,t:['a','b']},{k:'ica',st:4,t:['a','b']}]);carryLater(C,2,g2.later.map(k=>({k,st:LATER2[k].st,t:LATER2[k].t})));carryLater(C,3,g3.later.map(k=>({k,st:LATER3[k].st,t:LATER3[k].t})));
 return {h:g3.handoff,inh:inheritedOf(C.pendingLater,4)}}
test('cada error heredado cambia el caso, se cuenta con sus palabras y se puede jugar a 100',()=>{const seen=new Set();
 for(let i=0;i<60;i++){const {h,inh}=chain(i),keys=inh.map(x=>x.k);
  for(const one of [...keys,null]){const inherit=one?[one]:keys,c=genCase4(77+i,1,B,{from:h,inherit}),plain=genCase4(77+i,1,B,{from:h});
   expect(c.inhKeys.sort()).toEqual(inherit.filter(k=>INH4.includes(k)).sort());
   const sig=x=>JSON.stringify([x.errs,x.wrong,x.pi,x.piBad,x.weighed,x.newList]);expect(sig(c),one).not.toBe(sig(plain));
   for(const x of inh.filter(x=>inherit.includes(x.k))){seen.add(x.k);expect(inheritText4(x,c)).toHaveLength(2)}
   expect(grade4(c,perfect4(c)).score).toBe(100);expect(grade4(c,emptyAns4()).score).toBe(0);
   for(const k of c.errs){const [d,f]=k.split('.');expect(c.wrong[d][f]).not.toBe(truth(c)[d][f]);expect(LATER4[d+'_'+f]).toBeTruthy()}
   const ids=extraMails4(c,'en',true).map(m=>m.id);if(c.piBad)expect(ids).toContain('po');if(c.weighed!=null)expect(ids).toContain('scale')}}
 expect([...seen].sort()).toEqual([...INH4].sort())});
test('dificultad por escalones: primero dos diferencias, luego un cambio a mitad del turno, luego tres; los puntos siguen sumando 100',()=>{
 for(let i=0;i<100;i++){const a=genCase4(10+i,0,B),b=genCase4(10+i,1,B,{mid:true}),d=genCase4(10+i,5,B);expect(a.mid).toBeFalsy();expect(a.errs.length).toBe(2);
  expect(b.mid).toBeTruthy();expect(d.errs.length).toBeGreaterThanOrEqual(3);expect(b.errs).toEqual(expect.arrayContaining(['awb.gross','dex.gross']));
  expect(grade4(b,{...perfect4(b),gross:String(b.pl.gross)}).items.find(x=>x.id==='weights').ok).toBe(Math.abs(b.pl.gross-gw(b))<=.5);
  const g=grade4(d,perfect4(d));expect(g.items.reduce((s,x)=>s+x.max,0)).toBe(100);for(const x of g.items)expect(Number.isInteger(x.pts)).toBe(true)}
 for(let n=1;n<=9;n++)expect(share4(n).reduce((s,[f,p])=>s+f+p,0)).toBeLessThanOrEqual(33)});
test('la frase propia: documento, dato, cifra y condición; se aceptan formas equivalentes',()=>{const c=genCase4(3,1,B,{product:'rose',buyer:'b1'}),g=gw(c),old=c.pl.gross;
 for(const t of [`Please amend the air waybill: the gross weight must be ${g} kg before you issue the final one.`,`Kindly change the gross weight on the AWB from ${old} to ${g} kg before issuing it.`,
  `Could you correct the draft air waybill so that the gross weight reads ${g} kilos? Send it once corrected, before 3 p.m.`])expect(noteOk(c,t,'en'),t).toBe(true);
 for(const t of ['',`Please fix the air waybill before issuing it, thank you very much.`,`Please amend the air waybill: the gross weight must be ${old} kg before issuing it.`,`The gross weight on the air waybill is not ${g} kg, check before issuing.`,
  `Please amend the gross weight to ${g} kg before you issue it.`,`Please amend the air waybill: the gross weight must be ${g} kg, thank you.`])expect(noteOk(c,t,'en'),t).toBe(false);
 expect(noteOk(c,`Por favor corrijan la guía aérea: el peso bruto debe ser ${g} kg antes de emitir la definitiva.`,'es')).toBe(true)});
test('ninguna estrategia fija rinde y los bordes del borrador son reales',()=>{let flagAll=0,near6=0,eu=0;
 for(let i=0;i<1000;i++){const c=genCase4(i+1,i%5,B),T=truth(c),a=emptyAns4();a.flags=Object.fromEntries([...Object.keys(T.awb).map(f=>'awb.'+f),...Object.keys(T.dex).map(f=>'dex.'+f)].map(k=>[k,true]));a.sent=true;a.origin='invDecl';flagAll+=grade4(c,a).score;
  for(const k of c.errs){const [d,f]=k.split('.');expect(fixOk(T[d][f],c.wrong[d][f],null,f),k+' '+c.wrong[d][f]).toBe(false)}
  if(c.dest==='uk'||c.dest==='nl'){eu++;if(c.eur>=5400&&c.eur<=6600)near6++}}
 expect(flagAll/1000).toBeLessThan(45);expect(near6/eu).toBeGreaterThan(.3)});

/* ---------- arreglos de la ronda 2 ---------- */
const full=()=>{const c=genCase4(3,1,B,{product:'rose',buyer:'b1',mid:true});return c};
const perfectWith=(c,mod)=>{const a=perfect4(c);mod(a);return grade4(c,a)};

test('R2-1 correcciones equivalentes: unidad junto al número, nombres sin puntos, US/USA/UK; otra unidad no',()=>{
 for(const [w,g,f] of [['612','612 kg','gross'],['612','612kg','net'],['80','80 boxes','qty'],['80','80 cajas','qty'],['3','3 estibas','pieces'],['United Kingdom','UK','country'],['United States','USA','country'],['United States','US','country'],['United States','EE. UU.','country'],
  ['Sakura Select K.K.','Sakura Select KK','consignee'],['Thistle & Co. Imports Ltd','Thistle & Co Imports Ltd','buyer'],['5000.00','5000','value']])expect(fixOk(w,g,null,f),`${f} ${g}`).toBe(true);
 for(const [w,g,f] of [['612','612 lb','gross'],['80','80 pallets','qty'],['612','abc','gross'],['United Kingdom','US','country']])expect(fixOk(w,g,null,f),`${f} ${g}`).toBe(false);
 const c=full();expect(perfectWith(c,a=>{a.net+=' kg';a.gross+=' kg';a.boxes+=' boxes';a.qty+=' boxes';a.pallets+=' pallets';a.fix['awb.gross']+=' kg'}).score).toBe(100)});

test('R2-2 la línea de mercancía compara todos los números',()=>{const w='24 boxes · Fresh cut roses';
 for(const g of ['24 boxes of fresh roses','24 boxes','24','24 cajas de rosas frescas','24 boxes, not 22 boxes'])expect(fixOk(w,g,null,'goods'),g).toBe(true);
 for(const g of ['99 boxes · Fresh cut roses','124 boxes fresh roses','24 pallets of roses','24 boxes of carnations','4 boxes','boxes'])expect(fixOk(w,g,null,'goods'),g).toBe(false)});

test('R2-3 y 10 la frase propia trata de una diferencia real, con su documento, dato y valor',()=>{const c=full(),g=gw(c),old=c.pl.gross,
 ok=[`Please amend the gross weight on the air waybill to ${g} kg before you issue the final one.`,`The gross weight on the air waybill should be ${g} kg. Please send the corrected draft by Friday.`,
  `The gross weight on the air waybill should be ${g} kg. Please send us the corrected draft today.`,`The gross weight on the air waybill should be ${g} kg. Please correct it no later than 3 p.m.`,
  `The gross weight on the air waybill should be ${g} kg. Do not issue the final document yet.`,`Please change the gross weight on the AWB, ${g} kg instead of ${old} kg, before issuing it.`],
 es=[`El peso bruto de la guía debe quedar en ${g} kg. Lo necesitamos corregido para las 3 p. m.`,`El peso bruto de la guía es ${g} kg, no ${old} kg. Corríjanlo hoy mismo.`],
 bad=[`Please amend the net weight on the air waybill to ${g} kg before you issue the final one.`,`Please amend the gross weight on the air waybill to ${g} lb before you issue it.`,`Do not change the gross weight on the air waybill to ${g} kg before you issue it.`,
  `Please amend the gross weight on the air waybill from ${g} to ${old} kg before you issue it.`,`The gross weight of ${g} kg on the air waybill is wrong, please correct it before issuing.`,`Please amend the gross weight on the export declaration and air waybill to ${g} kg before issuing.`,
  `You idiots, amend the gross weight on the air waybill to ${g} kg before you issue it.`,`Please amend the gross weight on the bill of lading to ${g} kg before you issue it.`];
 for(const t of ok)expect(noteOk(c,t,'en'),t).toBe(true);for(const t of es)expect(noteOk(c,t,'es'),t).toBe(true);for(const t of bad)expect(noteOk(c,t,'en'),t).toBe(false);
 expect(noteOk(c,`Por favor corrijan el peso neto de la guía aérea a ${g} kg antes de emitir la definitiva.`,'es')).toBe(false);
 /* any real difference of any case can be written about, in both languages; a figure that already matches cannot */
 const fields=new Set();for(let i=0;i<1500;i++){const k=genCase4(i+1,i%9,B);for(const e of noteKeys(k)){fields.add(e);for(const lg of ['en','es'])expect(noteOk(k,noteFor(k,lg,e),lg),`${lg} ${noteFor(k,lg,e)} ${JSON.stringify(noteParts(k,noteFor(k,lg,e),lg))}`).toBe(true)}
  if(!k.errs.includes('awb.gross')){const d=k.mode==='air'?'air waybill':'bill of lading';expect(noteOk(k,`Please amend the ${d}: the gross weight must be ${gw(k)} kg before you issue the final one.`,'en')).toBe(false)}}
 expect(fields.size).toBeGreaterThanOrEqual(11);
 for(let i=0;i<60;i++){const {h}=chain(i),k=genCase4(i+1,0,B,{from:h,inherit:['sig','ica']});for(const e of ['dex.exporter','awb.goods'])for(const lg of ['en','es'])expect(noteOk(k,noteFor(k,lg,e),lg),noteFor(k,lg,e)).toBe(true)}});

test('R2-4 el total se califica solo contra la proforma; un unitario recalculado lleva decimales',()=>{
 const c3=genCase3(31,1,'2027-01-13',{product:'gulupa'}),h=grade3(c3,perfect3(c3)).handoff;h.qty=400;h.pi={total:11941.6,unitPrice:14.58,term:'FCA',placeTxt:'Bogotá',pay:'cia',freight:0,premium:0,hs:'0810.90'};
 const c=genCase4(5,1,B,{from:h});expect(c.pi.unitPrice).toBe(29.854);expect(grade4(c,perfect4(c)).score).toBe(100);
 for(const unit of ['29.85','29,854','29.854'])expect(item(perfectWith(c,a=>a.unit=unit),'qtyunit').ok,unit).toBe(true);
 const g=perfectWith(c,a=>a.qty='40');expect(g.items.filter(x=>!x.ok).map(x=>x.id)).toEqual(['qtyunit'])});

test('R2-6 cada caso lleva 2 o 3 diferencias; la bodega cambia en cerca de la mitad desde el segundo',()=>{let mid=0,n=0;
 for(let i=0;i<2000;i++){const idx=1+i%8,c=genCase4(i+1,idx,B);n++;if(c.mid){mid++;expect(c.errs.length).toBe(3);expect(c.errs).toEqual(expect.arrayContaining(['awb.gross','dex.gross']))}
  else expect(c.errs.includes('dex.gross')).toBe(false);expect([2,3]).toContain(c.errs.length)}
 expect(mid/n).toBeGreaterThan(.4);expect(mid/n).toBeLessThan(.6);
 for(let i=0;i<60;i++){const {h}=chain(i);for(const inherit of [INH4,['sig','ica','longValid'],['sig','weight']]){const c=genCase4(i+1,1+i%3,B,{from:h,inherit});expect(c.errs.length).toBeLessThanOrEqual(3);expect(c.errs.length).toBeGreaterThanOrEqual(2);expect(grade4(c,perfect4(c)).score).toBe(100)}}});

test('R2-8 cada producto muestra la subpartida colombiana de diez dígitos y sus seis primeros son los de la proforma',()=>{for(let i=0;i<500;i++){const c=genCase4(i+1,i%5,B),h=hsDex(c).replace(/\D/g,'');expect(h.length).toBe(10);if(!c.piBad)expect(h.slice(0,6)).toBe(String(c.pi.hs).replace(/\D/g,'').slice(0,6))}});

test('R2-9 con total, Incoterm, pago, consignatario sin ver o muchas falsas alarmas no es «excelente»; marcar todo no rinde',()=>{
 let seen=0;for(let i=0;i<600;i++){const c=genCase4(i+1,i%5,B);expect(grade4(c,perfect4(c)).serious).toBe(false);
  for(const mod of [a=>a.total='1',a=>a.term='EXW',a=>a.pay=c.pi.pay==='lc'?'oa':'lc'])expect(perfectWith(c,mod).serious).toBe(true);
  if(c.errs.includes('awb.consignee')){seen++;expect(perfectWith(c,a=>{delete a.flags['awb.consignee']}).serious).toBe(true)}
  const T=truth(c),g=perfectWith(c,a=>{for(const d of ['awb','dex'])for(const f in T[d]){a.flags[d+'.'+f]=true;a.fix[d+'.'+f]=T[d][f]}});
  expect(g.serious).toBe(true);expect(g.score).toBeLessThan(70);expect(g.later).toContain('alarm');
  expect(g.items.reduce((s,x)=>s+x.max,0)).toBe(100)}
 expect(seen).toBeGreaterThan(20)});

test('R2-11 la descripción rechaza otras mercancías y acepta café sin tostar',()=>{
 for(const [p,d] of [['swim','Swimming pools'],['coffee','Coffee mugs'],['coffee','Roasted coffee beans'],['coffee','Coffee beans'],['cosmetic','Soap dispenser'],['cosmetic','Natural cosmetic creams, gift sets'],['rose','Plastic roses, cut'],['rose','Dried cut roses'],['rose','Fresh cut roses not included'],['candy','Candy machines'],['gulupa','Fresh passion fruit pulp, frozen']])expect(descOk({product:p},d),d).toBe(false);
 for(const [p,d] of [['coffee','Coffee beans, not roasted'],['coffee','Green Arabica beans, washed'],['swim','Bikinis for women'],['cosmetic','Natural soap bars, gift sets'],['candy','Sugar confectionery'],['rose','Fresh-cut Colombian roses']])expect(descOk({product:p},d),d).toBe(true)});

test('R2-12 el neto del borrador nunca supera su bruto',()=>{for(let i=0;i<3000;i++){const c=genCase4(i+1,i%9,B),T=truth(c),net=Number(c.wrong.dex.net??T.dex.net),gross=Number(c.wrong.dex.gross??T.dex.gross);expect(net).toBeLessThanOrEqual(gross)}});

test('R2-13 no ver el reempaque es un solo aviso y los puntos siguen sumando 100',()=>{const c=full(),old=String(c.pl.gross),g=perfectWith(c,a=>{a.gross=old;delete a.flags['awb.gross'];delete a.flags['dex.gross']});
 expect(g.items.filter(x=>!x.ok&&x.id!=='note').map(x=>x.id)).toEqual(['mid']);expect(g.items.reduce((s,x)=>s+x.max,0)).toBe(100);expect(g.items.reduce((s,x)=>s+x.pts,0)).toBe(g.score)});

test('R2-14 en la cadena con CIF o DAP el FOB no es el total: flete (y seguro) van aparte',()=>{const c3=genCase3(31,1,'2027-01-13',{product:'rose'}),h=grade3(c3,perfect3(c3)).handoff;
 for(const [term,freight,premium] of [['CIF',300,20],['DAP',300,0],['CIF',0,0],['DAP',0,0],['FOB',0,0]]){h.pi={total:5000,unitPrice:5000/h.qty,term,placeTxt:'Miami (MIA)',pay:'cia',freight,premium,hs:'0603.11'};
  const c=genCase4(5,0,B,{from:h}),f=term==='FOB'?0:freight||500,i=term==='CIF'?premium||22.5:0;
  expect(fobOf(c)).toBeCloseTo(5000-f-i,2);expect(Number(truth(c).dex.freight)).toBeCloseTo(f,2);expect(Number(truth(c).dex.ins)).toBeCloseTo(i,2);expect(grade4(c,perfect4(c)).score).toBe(100)}});

test('R2-16 una corrección en blanco tiene su propia consecuencia',()=>{const c=full(),g=perfectWith(c,a=>a.fix={});expect(g.later).toContain('fixBlank');expect(g.later).not.toContain('fixBad');expect(LATER4.fixBlank.t[1]).toContain('sin el valor')});

test('R2-5 subpartida errada desde antes: se marca como tal y no manda copiar la proforma',()=>{const c3=genCase3(31,1,'2027-01-13',{product:'rose'}),h=grade3(c3,perfect3(c3)).handoff;h.product='fl_carn';h.pi={total:5000,unitPrice:5000/h.qty,term:'FCA',placeTxt:'Bogotá',pay:'cia',freight:0,premium:0,hs:'0603.11'};
 const c=genCase4(5,0,B,{from:h});expect(hsRight(c)).toBe('0603.12.90.00');const g=perfectWith(c,a=>a.hs=c.pi.hs);expect(g.exp.hsBad).toBe(true);expect(item(g,'hs').why).toBe('hs');expect(WHY4.hs[1]).not.toMatch(/copia/i)});

test('ronda 3: el destino como sale en pantalla, los plazos y los verbos corrientes valen en la frase; lo invertido no',()=>{
 const seen=new Set();for(let i=0;i<2500;i++){const c=genCase4(i+1,i%6,B);if(!c.errs.includes('awb.to'))continue;const T=truth(c).awb.to,W=c.wrong.awb.to;if(seen.has(T))continue;seen.add(T);
  const d=c.mode==='air'?['air waybill','la guía aérea']:['bill of lading','el conocimiento de embarque'];
  expect(noteOk(c,`Please change the destination on the ${d[0]} from ${W} to ${T} before you issue the final one.`,'en'),T).toBe(true);
  expect(noteOk(c,`Por favor cambien el destino en ${d[1]} de ${W} a ${T}. Lo necesitamos para el viernes.`,'es'),T).toBe(true);
  expect(noteOk(c,`Please replace ${W} with ${T} as the destination on the ${d[0]} by January 16.`,'en'),T).toBe(true);
  expect(noteOk(c,`Please change the destination on the ${d[0]} from ${T} to ${W} before you issue the final one.`,'en'),T).toBe(false);
  expect(noteOk(c,`Please replace ${T} with ${W} as the destination on the ${d[0]} by January 16.`,'en'),T).toBe(false)}
 expect(seen.size).toBeGreaterThan(7)});
test('ronda 3: Japón pide el SGP solo si el producto lo tiene; dulces y rosal aceptan las dos respuestas',()=>{let gsp=0,none=0,open=0;
 for(let i=0;i<4000;i++){const c=genCase4(i+1,i%6,B);if(c.dest!=='jp')continue;const a=perfect4(c),s=v=>{a.origin=v;return grade4(c,a).score},k=c.product;
  if(k==='gulupa'){gsp++;expect(s('gsp')).toBe(100);expect(s('none')).toBe(85)}else if(k==='candy'||k==='fl_roseplant'){open++;expect(s('gsp')).toBe(100);expect(s('none')).toBe(100)}else{none++;expect(s('none')).toBe(100);expect(s('gsp')).toBe(85)}}
 expect(gsp+none+open).toBeGreaterThan(100)});
test('ronda 3: una cantidad diez veces mayor es un error grave',()=>{for(let i=0;i<50;i++){const c=genCase4(i+1,i%5,B),a=perfect4(c);a.qty=String(c.qty*10);expect(grade4(c,a).serious).toBe(true)}});
test('ronda 4: pedir una prueba que no aplica en Japón no habla de arancel pleno; «debería ser» vale en español',()=>{let n=0;
 for(let i=0;i<1500;i++){const c=genCase4(i+1,i%6,B);if(c.dest==='jp'&&c.origin==='none'&&!['candy','fl_roseplant'].includes(c.product)){n++;const a=perfect4(c);a.origin='gsp';const g=grade4(c,a),it=g.items.find(x=>x.id==='origin');expect(it.why).toBe('originNone');expect(g.later).toContain('originNone');expect(g.later).not.toContain('origin')}
  if(c.dest==='jp'&&c.origin==='gsp'){const a=perfect4(c);a.origin='none';expect(grade4(c,a).later).toContain('origin')}}
 expect(n).toBeGreaterThan(20);
 const c=full(),g=truth(c).awb.gross,w=c.pl.gross,d=c.mode==='air'?'la guía aérea':'el conocimiento de embarque';
 for(const v of ['debería ser','debería decir','debe estar en','tiene que ser','sería'])expect(noteOk(c,`En ${d} el peso bruto dice ${w} kg pero ${v} ${g} kg. Por favor corrijan antes de emitir el definitivo.`,'es'),v).toBe(true);
 expect(noteOk(c,`En ${d} el peso bruto dice ${g} kg pero debería ser ${w} kg. Por favor corrijan antes de emitir el definitivo.`,'es')).toBe(false);
 expect(noteOk(c,`En ${d} el peso bruto no debería ser ${g} kg sino ${w} kg. Por favor corrijan antes de emitir el definitivo.`,'es')).toBe(false)});
test('ronda 5: con acuerdo vigente, el café tiene su texto y los demás uno condicional; ninguno afirma «arancel pleno»; «no debe ser W sino V» vale',()=>{let n=0;
 for(let i=0;i<1500;i++){const c=genCase4(i+1,i%6,B);if(c.dest==='jp')continue;n++;const k=c.product==='coffee'?'originPolicy':'originIf';for(const v of ['none','gsp','']){const a=perfect4(c);a.origin=v;const g=grade4(c,a);expect(g.items.find(x=>x.id==='origin').why).toBe(k);expect(g.later).not.toContain('origin')}}
 expect(n).toBeGreaterThan(100);const c=full(),g=truth(c).awb.gross,w=c.pl.gross,d=c.mode==='air'?'la guía aérea':'el conocimiento de embarque';
 expect(noteOk(c,`En ${d} el peso bruto no debe ser ${w} kg sino ${g} kg. Corrijan antes de emitir el definitivo.`,'es')).toBe(true);
 expect(noteOk(c,`En ${d} el peso bruto no debe ser ${g} kg sino ${w} kg. Corrijan antes de emitir el definitivo.`,'es')).toBe(false)});
