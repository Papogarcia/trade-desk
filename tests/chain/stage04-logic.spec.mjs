/* Cadena exportadora · etapa 4 (documentos): lógica pura, sin navegador. Sección G de la etapa 4 que no necesita pantalla. */
import {test,expect} from '@playwright/test';
import {genCase4,tourCase4,demoCase4,truth,gw,INH4,fobOf,hsRight,hsDex} from '../../src/chain/stage04/cases.js';
import {grade4,perfect4,emptyAns4,expected4,fixOk,descOk,portOk,noteOk,share4,noteParts,noteFor,noteKeys} from '../../src/chain/stage04/grade.js';
import {RULE4,WHY4,SRC4,RULE_SRC4,LATER4,originFor} from '../../src/chain/stage04/data.js';
import {genCase3} from '../../src/chain/stage03/cases.js';
import {grade3,perfect3} from '../../src/chain/stage03/grade.js';
import {LATER2} from '../../src/chain/stage02/data.js';
import {LATER3} from '../../src/chain/stage03/data.js';
import {carryLater,inheritedOf} from '../../src/chain/kit/inherit.js';
import {inheritText4,extraMails4} from '../../src/chain/stage04/lessons.js';
import {genCase2} from '../../src/chain/stage02/cases.js';
import {grade2,perfect2,agreed,ownQuote} from '../../src/chain/stage02/grade.js';
import {readFileSync} from 'node:fs';
import {TERMS2} from '../../src/chain/stage02/data.js';
import {genCase5} from '../../src/chain/stage05/cases.js';
import {grade5,perfect5} from '../../src/chain/stage05/grade.js';
import {genCase6} from '../../src/chain/stage06/cases.js';
import {grade6,perfect6} from '../../src/chain/stage06/grade.js';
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
 const hb={...h3,totGross:null,real:undefined},cb=genCase4(5,1,'2027-01-15',{from:hb});expect(cb.patched).toBe(true);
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
   const sig=x=>JSON.stringify([x.errs,x.wrong,x.pi,x.piBad,x.weighed,x.newList]);if(one==='piDiff')expect(c.piBad).toBeTruthy();else if(one==='weight')expect(c.plBad).toBeTruthy();else expect(sig(c),one).not.toBe(sig(plain));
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

/* ---------- sabotaje, ronda 1 ---------- */
/* a real 2 → 3 → 4 shipment; the real deal travels in pi.agreed, and `old` drops it as in a saved game of before */
function run(seed,mut2=()=>{},mut3=()=>{},old=false){const c2=genCase2(seed,1+seed%4,'2027-01-11',{}),a2=perfect2(c2,'en');mut2(a2,c2);const g2=grade2(c2,a2),right=grade2(c2,perfect2(c2,'en')).handoff;
 const c3=genCase3(seed,1,'2027-01-13',{from:g2.handoff}),a3=perfect3(c3);mut3(a3,c3);const g3=grade3(c3,a3),h=g3.handoff,C={};
 if(old)delete h.pi.agreed;else if(!h.pi.agreed)h.pi.agreed={total:right.total,unitPrice:right.unitPrice,freight:h.pi.freight,premium:h.pi.premium,place:''};
 carryLater(C,2,g2.later.map(k=>({k,st:LATER2[k].st,t:LATER2[k].t})));carryLater(C,3,g3.later.map(k=>({k,st:LATER3[k].st,t:LATER3[k].t})));
 return {c2,a2,h,right,c:genCase4(seed,1,B,{from:h,inherit:inheritedOf(C.pendingLater,4).map(x=>x.k)})}}
/* the rest of the chain with what this stage leaves */
const after=(seed,g)=>{const c5=genCase5(seed,1,'2027-01-18',{from:g.handoff}),g5=grade5(c5,perfect5(c5,'en')),c6=genCase6(seed,1,'2027-01-20',{from:g5.handoff});return [g5.score,grade6(c6,perfect6(c6,'en')).score,c6]};

test('S1-3 los nueve Incoterms de la etapa 2 llegan hasta la 6 con 100 y el selector los ofrece',()=>{
 const src=readFileSync(new URL('../../src/chain/st04.js',import.meta.url),'utf8');expect(src).toMatch(/id="selTerm4"[^\n]*TERMS2\.map/);expect(TERMS2).toHaveLength(9);
 for(const t of TERMS2)for(let s=1;s<=25;s++){const {c}=run(s,a=>{a.term=t}),p=perfect4(c),g=grade4(c,p),frt=genCase2(s,1+s%4,'2027-01-11',{}).want!=='origin';expect(c.pi.term).toBe(t);expect(TERMS2).toContain(p.term);expect(g.score,`${t} ${s}`).toBe(100);
  expect(expected4(c).split).toBe(frt&&/^(CPT|CIP|CFR|CIF|DAP)$/.test(t));if(!expected4(c).split)expect(fobOf(c)).toBe(c.pi.total);expect(after(s,g).slice(0,2),`${t} ${s}`).toEqual([100,100])}});

test('S1-4 un lugar que no se reconoce: se avisa y vale el correcto del término en cualquiera de sus formas',()=>{let n=0;
 for(const place of ['Airport of destination','Rionegro','London Gatwick','xx',''])for(const t of ['FCA','CIP','CFR','FOB','EXW'])for(let s=1;s<=8;s++){const {c}=run(s,a=>{a.term=t;a.placeTxt=place}),X=expected4(c);if(!X.placeBad)continue;n++;
  expect(grade4(c,perfect4(c)).score,`${t} «${place}» → ${X.place}`).toBe(100);
  if(place){const g=perfectWith(c,a=>a.place=place);expect(item(g,'term').ok).toBe(false);expect(item(g,'term').why).toBe('place');expect(X.place).not.toBe(place)}
  const alt=t==='EXW'?["seller's premises"]:/^F/.test(t)?(c.mode==='air'?['El Dorado','BOG','Aeropuerto de Bogotá']:[c.portName.split(' ')[0]]):[c.destPlace.split(/[,(]/)[0]];for(const v of alt)expect(item(perfectWith(c,a=>a.place=v),'term').ok,`${t} ${v}`).toBe(true)}
 expect(n).toBeGreaterThan(100)});

test('S1-5 la orden de compra muestra el trato real y la proforma lo que escribió el estudiante; sin el dato, lo de antes',()=>{let bad=0;
 for(let s=1;s<=60;s++){const ok=run(s);expect(ok.c.piBad,'bien jugado '+s).toBeUndefined();const wrote=Math.round(ok.right.total*.9*100)/100,{c,right}=run(s,a=>{a.piTotal=String(wrote)});
  expect(c.piBad.total).toBe(wrote);expect(Math.abs(c.pi.total-right.total)).toBeLessThanOrEqual(Math.max(1,c.qty*.005+.01));bad++;
  const po=extraMails4(c,'en',true).find(m=>m.id==='po').body;expect(po).toContain(c.pi.total.toLocaleString('en-US',{minimumFractionDigits:2}));expect(po).not.toContain(wrote.toLocaleString('en-US',{minimumFractionDigits:2}));
  const g=grade4(c,perfect4(c));expect(g.score).toBe(100);expect(item(perfectWith(c,a=>a.total=String(wrote)),'total').ok).toBe(false);const [s5,s6,c6]=after(s,g);expect([s5,s6]).toEqual([100,100]);expect(c6.doc.total).toBeCloseTo(c.pi.total,2);
  /* a mistake in another data: no figure is made up */
  const pay=run(s,a=>{a.piPay=a.pay==='lc'?'oa':'lc'}).c;expect(pay.piBad.total).toBe(pay.pi.total);expect(pay.piBad.pay).not.toBe(pay.pi.pay);
  const lead=run(s,a=>{a.piLead='99'}).c;expect(lead.piBad.total).toBe(lead.pi.total);expect(lead.piBad.pay).toBe(lead.pi.pay);
  const was=run(s,a=>{a.piTotal=String(wrote)},undefined,true).c;expect(was.pi.total).toBe(wrote);expect(was.piBad.total).toBeCloseTo(wrote*1.04,1);expect(grade4(was,perfect4(was)).score).toBe(100)}
 expect(bad).toBe(60)});

test('S1-8 un valor imposible de antes cuenta como blanco y lo completa el colega',()=>{
 for(let s=1;s<=30;s++)for(const old of [false,true])for(const [m2,m3] of [[a=>{a.piTotal='-5'}],[a=>{a.piTotal='2'}],[a=>{a.term='CIP';a.piTotal='1'}],[a=>{a.piUnit='-3'}],...['0','-3','2.5','999999'].map(v=>[undefined,a=>{a.plPallets=v}]),...['0','-3','1'].map(v=>[undefined,a=>{a.plGross=v}]),[undefined,a=>{a.plNet='-3'}],[undefined,a=>{a.plNet='99999999'}]]){
  const {c}=run(s,m2,m3,old),g=grade4(c,perfect4(c));expect(fobOf(c)).toBeGreaterThan(0);expect(c.pi.total).toBeGreaterThan(0);expect(c.pi.unitPrice).toBeGreaterThan(0);expect(Number.isInteger(c.pl.pallets)&&c.pl.pallets>0&&c.pl.pallets<=c.qty).toBe(true);expect(c.pl.gross).toBeGreaterThan(c.pl.net);expect(c.pl.net).toBeGreaterThan(0);
  expect(g.score).toBe(100);expect(after(s,g).slice(0,2)).toEqual([100,100])}});

test('S1-12 con orden de compra o báscula, cada error lleva la explicación de ese papel',()=>{const {c}=run(2,a=>{a.piTotal='98423.33'}),g=perfectWith(c,a=>{a.total=String(c.piBad.total)});
 expect(item(g,'total').why).toBe('invPo');expect(WHY4.invPo[1]).toMatch(/orden de compra/);expect(g.exp.po).toBe(true);
 const w=run(2,undefined,a=>{a.plGross=String(+a.plGross*1.2)}).c,gw4=perfectWith(w,a=>{a.gross=String(w.plBad.gross)});expect(w.plBad.gross).toBeGreaterThan(w.pl.gross);expect(gw4.exp.reweighed).toBe(true);expect(gw4.items.some(i=>i.why==='plNew'||i.id==='mid')).toBe(true)});

test('S1-13 descripción o puerto «universal» no vale; las descripciones honestas sí',()=>{
 const all='fresh cut roses soap green coffee candy swimwear gooseberry passion fruit',ports='Miami, London Heathrow, Tokyo Narita, Amsterdam Schiphol, Toronto YYZ, Montreal, Felixstowe, Rotterdam, Yokohama';
 for(let i=0;i<600;i++){const c=genCase4(i+1,i%6,B),d=c.destPlace,city=d.split(/[,(]/)[0].trim();expect(descOk(c,all)).toBe(false);expect(descOk(c,all+' scented')).toBe(false);expect(descOk(c,perfect4(c).desc)).toBe(true);
  for(const t of [ports,'not '+d,d+' or New York (JFK)','New York or '+d,d+' / New York',d+' or Chicago',d+' or another airport'])expect(portOk(c,t),t).toBe(false);
  for(const t of [d,city,`${d}, ${truth(c).dex.country}`,(c.mode==='air'?'Aeropuerto de ':'Puerto de ')+d])expect(portOk(c,t),t).toBe(true)}
 const us={mode:'sea',destPlace:'Port Everglades, FL'};expect(portOk(us,'Port Everglades, Fort Lauderdale')).toBe(true);expect(portOk({mode:'sea',destPlace:'Yokohama'},'Yokohama / Kobe')).toBe(false);
 for(const [p,d] of [['cosmetic','Natural rose soap bars, gift sets'],['cosmetic','Natural soap bars, coffee scent'],['cosmetic','Bathing soap bars, gift sets'],['candy','Passion fruit candies'],['candy','Hard candies and lollipops, coffee flavour'],['coffee','Green coffee beans with passion fruit notes'],['swim',"Women's swimwear, rose colour"],['physalis','Fresh physalis (cape gooseberry)'],['gulupa','Fresh purple passion fruit (gulupa)'],['fl_pompon','Fresh pompon chrysanthemums'],['fl_disbud','Fresh disbud chrysanthemums'],['fl_roseplant','Young rose plants'],['fl_preserved','Preserved roses'],['fl_gyp',"Fresh baby's breath (gypsophila)"],['rose','Fresh cut roses, pink']])expect(descOk({product:p},d),d).toBe(true);
 for(const [p,d] of [['rose','Fresh cut roses and carnations'],['rose','Fresh rose plants'],['gulupa','Fresh passion fruit and gooseberries'],['swim','Swimwear and soap']])expect(descOk({product:p},d),d).toBe(false)});

test('S1-14 un caso guardado con la prueba de una tabla vieja se califica con la de hoy',()=>{let n=0;
 for(let i=0;i<800;i++){const c=genCase4(i+1,i%6,B);if(c.dest!=='jp'||c.origin!=='none')continue;n++;const w=JSON.parse(JSON.stringify(c));w.origin='gsp';expect(expected4(w).origin).toBe('none');expect(perfectWith(w,a=>a.origin='none').score).toBe(100)}
 expect(n).toBeGreaterThan(20)});

test('S1-15 y 16 el número de factura vale por sus cifras; «284.000» se lee como decimal solo si es el valor correcto',()=>{
 for(let i=0;i<300;i++){const c=genCase4(i+1,i%6,B),d=c.invNo.slice(3);
  for(const v of [c.invNo.replace(/-/g,' '),c.invNo.replace(/-/g,''),d,c.invNo.replace(/-/g,'–'),c.invNo.toLowerCase()]){const g=perfectWith(c,a=>a.invNo=v);expect(g.score,v).toBe(100);expect(g.handoff.invNo).toBe(c.invNo)}
  for(const v of [c.prevInv,'XX-'+d,d.slice(5),c.invNo+' '+c.prevInv])expect(item(perfectWith(c,a=>a.invNo=v),'invNo').ok,v).toBe(false);
  const g=perfectWith(c,a=>{for(const k of ['total','unit','net','gross','freight','ins','goods'])if(a[k])a[k]=Number(a[k]).toFixed(3);for(const k in a.fix)if(/value|freight|\.ins|net|gross/.test(k))a.fix[k]=Number(a.fix[k]).toFixed(3)});expect(g.score).toBe(100);expect(g.handoff.inv.total).toBeCloseTo(c.pi.total,2);expect(g.handoff.inv.gross).toBeCloseTo(gw(c),1);
  for(const [k,id] of [['total','total'],['gross','weights'],['net','weights']])expect(item(perfectWith(c,a=>a[k]=String(Math.round(Number(a[k])*1000))),id).ok).toBe(false)}
 expect(fixOk('284','284000',null,'gross')).toBe(false);expect(fixOk('284','284.000',null,'gross')).toBe(true);expect(fixOk('5834.00','5834,000',null,'value')).toBe(true);expect(fixOk('5.83','5834',null,'value')).toBe(false)});

test('S1-17 una corrección con cola, con «o» o negada no vale; con palabras de más honestas, sí',()=>{const co='Harbor Lane Imports LLC';
 for(const [w,g,f] of [['0810.90.50.00','0810.90.50.00 99 or 0603.99','hs'],['0810.90.50.00','0810.90.50.00 or 0603.11','hs'],['0810.90.50.00','anything but 0810.90.50.00','hs'],[co,co+' or Maple Market Trading Inc.','consignee'],[co,co+' / Maple Market Trading Inc.','consignee'],[co,'anything but '+co,'consignee'],[co,'cualquiera menos '+co,'buyer'],['Miami (MIA)','Miami (MIA) or New York (JFK)','to'],['Yokohama','Yokohama / Kobe','to']])expect(fixOk(w,g,null,f),g).toBe(false);
 for(const [w,g,f] of [['0810.90.50.00','HS 0810.90.50.00','hs'],['0810.90.50.00','0810905000','hs'],['0810.90.50.00','subpartida 0810.90.50.00, not 0810.90.10.00','hs'],[co,co+', Miami, FL','consignee'],[co,`${co}, not Maple Market Trading Inc.`,'consignee'],['Miami (MIA)','Miami (MIA), not Fort Lauderdale','to']])expect(fixOk(w,g,null,f),g).toBe(true)});

test('S1-18 la frase propia no acepta palabras en serie, amenazas ni insultos',()=>{for(let i=0;i<150;i++){const c=genCase4(i+1,i%6,B),t=noteFor(c,'en'),e=noteFor(c,'es');expect(noteOk(c,t,'en')).toBe(true);
 for(const x of [' banana banana banana banana',' or I will kill you',' You are thieves.'])expect(noteOk(c,t+x,'en'),x).toBe(false);for(const x of [' banana banana banana',' o los mato',' Ladrones.'])expect(noteOk(c,e+x,'es'),x).toBe(false)}});

test('S1-19 el total solo admite centavos de redondeo',()=>{for(let i=0;i<200;i++){const c=genCase4(i+1,i%6,B);for(const [d,ok] of [[0,true],[.01,true],[-.01,true],[.05,false],[-1,false],[1,false]])expect(item(perfectWith(c,a=>a.total=(c.pi.total+d).toFixed(2)),'total').ok,String(d)).toBe(ok)}});

test('S1-7 la nota del fitosanitario escapa el número de factura',()=>{const src=readFileSync(new URL('../../src/chain/st06.js',import.meta.url),'utf8');expect(src).toContain('para la factura ${esc(c.doc.invNo)}');expect(src).not.toMatch(/(for invoice|para la factura) \$\{c\.doc\.invNo\}/)});

test('S1 5.000 casos perfectos dan 100',()=>{for(let i=0;i<5000;i++){const c=genCase4(20000+i,i%9,B);if(grade4(c,perfect4(c)).score!==100)throw new Error('caso '+i)}});

/* ---------- sabotaje, ronda 2 ---------- */
const quoteLow=(k=.94)=>(a,c)=>{for(const q of ['exw','fca','cpt','cip'])if(a[q])a[q]=(a[q]*k).toFixed(2);const t=agreed(c,a.dec,a.offerD,ownQuote(c,a)),u=(t/c.qty).toFixed(2);a.piUnit=u;a.piTotal=(u*c.qty).toFixed(2)};
const poOf=(c,lg='en')=>extraMails4(c,lg,true).find(m=>m.id==='po');

test('S2-1 la proforma coherente con la cotización propia es el trato: sin orden de compra y con la misma cifra hasta la 6',()=>{
 for(const k of [.8,.94,1.1])for(let s=1;s<=60;s++){const {c,a2,h}=run(s,quoteLow(k));expect(h.pi.pf.bad,`${k} ${s}`).toEqual([]);expect(c.piBad).toBeUndefined();expect(poOf(c)).toBeUndefined();expect(c.pi.total).toBeCloseTo(+a2.piTotal,2);
  const g=grade4(c,perfect4(c));expect(g.score).toBe(100);const [s5,s6,c6]=after(s,g);expect([s5,s6]).toEqual([100,100]);expect(c6.doc.total).toBeCloseTo(+a2.piTotal,2)}
 /* the thin margin keeps its own consequence, and a pro forma that leaves the own quote is corrected with the own quote */
 for(let s=1;s<=60;s++){const c2=genCase2(s,1+s%4,'2027-01-11',{}),a=perfect2(c2,'en');quoteLow()(a,c2);expect(grade2(c2,a).later).toContain('lowPrice');
  const deal=+a.piTotal,{c}=run(s,(b,k)=>{quoteLow()(b,k);b.piTotal=(b.piTotal*1.3).toFixed(2);b.piUnit=(b.piUnit*1.3).toFixed(2)});expect(c.piBad.total).toBeCloseTo(deal*1.3,1);expect(Math.abs(c.pi.total-deal)).toBeLessThanOrEqual(c.qty*.011);expect(poOf(c)).toBeTruthy()}});

test('S2-2 la báscula dice siempre el conteo y el peso reales; la lista, lo que se escribió',()=>{
 const V={x12:a=>{a.plGross=(a.plGross*1.2).toFixed(1)},x10:a=>{a.plGross=String(a.plGross*10)},sinBruto:a=>{a.plGross=''},neto:a=>{a.plNet=(a.plNet*1.1).toFixed(1)},cambiados:a=>{[a.plNet,a.plGross]=[a.plGross,a.plNet]},mas:a=>{a.plPallets=String(+a.plPallets+1)},vacia:a=>{a.plPallets=a.plNet=a.plGross=''}};
 for(const [n,m] of Object.entries(V))for(let s=1;s<=40;s++){const ok=run(s).c,{c,h}=run(s,undefined,m);expect(ok.plBad).toBeUndefined();expect(ok.weighed).toBeUndefined();
  expect({p:c.pl.pallets,n:c.pl.net,g:c.weighed},`${n} ${s}`).toEqual({p:ok.pl.pallets,n:ok.pl.net,g:ok.pl.gross});expect(c.plBad).toEqual(h.list);expect(c.patched).toBe(false);
  const t=extraMails4(c,'es',true).find(x=>x.id==='scale').body;expect(t).toContain(`Peso bruto: ${ok.pl.gross} kg`);expect(t).toContain(`Peso neto: ${ok.pl.net} kg`);expect(t).toContain(`Estibas: ${ok.pl.pallets}`);
  const g=grade4(c,perfect4(c));expect(g.score).toBe(100);expect(c.errs.length).toBeLessThanOrEqual(3);expect(g.handoff.pl).toMatchObject({pallets:ok.pl.pallets,net:ok.pl.net,gross:gw(c)});expect(after(s,g).slice(0,2)).toEqual([100,100])}});

test('S2-3 la proforma se ve como se escribió, la orden trae cada dato correcto y sin diferencia no hay orden',()=>{
 const V=[[a=>{a.piQty=String(+a.piQty+10)},'qty'],[a=>{a.piLead='3'},'lead'],[a=>{a.piLead=''},'lead'],[a=>{a.piValid='2027-01-20'},'valid'],[a=>{a.piTotal=''},'total'],[a=>{a.piUnit=''},'unit'],[a=>{a.piPay=''},'pay'],[a=>{a.piPay=a.pay==='lc'?'oa':'lc'},'pay']];
 for(let s=1;s<=40;s++){expect(poOf(run(s).c)).toBeUndefined();
  for(const [m,k] of V){const {c,a2}=run(s,m),right={qty:c.qty,unit:c.pi.unitPrice,total:c.pi.total,pay:c.pi.pay,lead:c.pi.lead,valid:c.pi.valid},typed={qty:+a2.piQty,unit:+a2.piUnit,total:+a2.piTotal,pay:a2.piPay,lead:+a2.piLead,valid:a2.piValid}[k];
   expect(c.piBad[k],`${k} ${s}`).toBe(typed||null);for(const o of Object.keys(right))if(o!==k)expect(c.piBad[o]).toBe(right[o]);expect(right[k]).not.toBe(c.piBad[k]);
   for(const x of [`Quantity: ${c.qty}`,`Lead time: ${c.pi.lead} days`,'Offer valid until','Payment:','Total: USD'])expect(poOf(c).body).toContain(x);expect(grade4(c,perfect4(c)).score).toBe(100)}
  /* a long or missing validity has its own consequence and no purchase order */
  for(const v of ['','2027-06-30'])expect(run(s,a=>{a.piValid=v}).c.piBad).toBeUndefined()}});

test('S2-9 un relevo viejo conserva lo de antes sin llamarlo «lo acordado»',()=>{let n=0;
 for(let s=1;s<=40;s++){const {h}=run(s,a=>{a.piTotal='9999'}),old=structuredClone(h);for(const k of ['agreed','pf','piPay','port'])delete old.pi[k];for(const k of ['real','list','listBad'])delete old[k];
  const c=genCase4(s,1,B,{from:old,inherit:['piDiff','weight']});expect(c.piBad.total).toBeCloseTo(9999*1.04,1);expect(c.weighed).toBeGreaterThan(c.pl.gross);expect(poOf(c,'es').body).not.toMatch(/acordado/);expect(poOf(c).body).not.toMatch(/agreed/);expect(grade4(c,perfect4(c)).score).toBe(100);
  /* a relay with the deal but without the written pro forma: nothing visible differs, so no order */
  const mid=structuredClone(run(s,a=>{a.piLead='3'}).h);delete mid.pi.pf;const m=genCase4(s,1,B,{from:mid,inherit:['piDiff']});expect(m.piBad).toBeUndefined();expect(inheritText4({k:'piDiff'},m)[1]).not.toMatch(/orden de compra/);n++}
 expect(n).toBe(40)});

test('S2-FOB un término con flete sobre un precio en origen no resta un flete que el precio no incluía',()=>{let n=0;
 for(const t of ['CPT','CIP','CFR','CIF','DAP'])for(let s=1;s<=60;s++){const {c,c2}=run(s,a=>{a.term=t});if(c2.want==='origin'){n++;expect(fobOf(c)).toBe(c.pi.total);expect(expected4(c).split).toBe(false);expect(c.patched).toBe(false)}else expect(fobOf(c)).toBeLessThan(c.pi.total);
  const g=grade4(c,perfect4(c));expect(g.score).toBe(100);const [s5,s6,c6]=after(s,g);expect([s5,s6]).toEqual([100,100]);expect(c6.fob).toBeCloseTo(fobOf(c),1)}
 expect(n).toBeGreaterThan(40)});

test('S2-6 en DAP vale la bodega o la ciudad del comprador y en EXW o FCA la ciudad de la planta',()=>{const D={us:['Miami','b1'],ca:['Toronto','b2'],uk:['London','b3'],jp:['Tokyo','b5']};
 for(const [d,[city,buyer]] of Object.entries(D))for(const product of ['cosmetic','coffee']){const c=genCase4(3,1,B,{product,buyer,noMid:true});expect(c.dest).toBe(d);c.pi.term='DAP';c.pi.noF=true;
  for(const t of [`Buyer's warehouse, ${city}`,`${city}, buyer's warehouse`,`Bodega del comprador en ${city}`,`Customer's distribution center, ${city}`,`Buyer’s premises in ${city}`,`Consignee's cold room, ${city}`,`${city}, instalaciones del cliente`]){c.pi.place=t;expect(expected4(c).placeBad,`${product} ${t}`).toBe(false);expect(grade4(c,perfect4(c)).score).toBe(100)}
  for(const t of ["Buyer's warehouse, New York","Buyer's warehouse",`Buyer's warehouse, not ${city}`,'Rionegro']){c.pi.place=t;expect(expected4(c).placeBad,t).toBe(true)}}
 for(const [product,town] of [['cosmetic','Medellín'],['coffee','Pitalito'],['candy','Cali'],['rose','Facatativá'],['physalis','Ventaquemada']]){const c=genCase4(3,1,B,{product,noMid:true,term:'FCA'});
  for(const term of ['EXW','FCA'])for(const t of [town,`${town}, Colombia`,`Our plant, ${town}`,`${town} (seller's plant)`]){c.pi.term=term;c.pi.place=t;expect(expected4(c).placeBad,`${term} ${t}`).toBe(false)}
  for(const t of [`Airport of ${town}x`,'Rionegro',`Buyer's warehouse, ${town}`]){c.pi.term='EXW';c.pi.place=t;expect(expected4(c).placeBad,t).toBe(true)}}
 for(const f of ['st04.js','stage04/lessons.js'])expect(readFileSync(new URL('../../src/chain/'+f,import.meta.url),'utf8')).not.toMatch(/no es un lugar válido|not a valid place/)});

/* honest and dishonest ways to write the port of entry, by destination */
const PORTS={us_air:['b1','Miami','Miami Airport','MIA','Miami International Airport (MIA)','Miami, FL','Miami, Florida, USA','Miami, U.S.A.','Miami, U.S.','Miami, U. S. A.','Miami, E.U.','Miami, EE. UU.','Miami, Estados Unidos','Aeropuerto Internacional de Miami','Aeropuerto de Miami (MIA)','Port of entry: Miami','Puerto de entrada Miami','Puerto de entrada: Miami (MIA)','Miami/MIA'],
 us_sea:['b1','Port Everglades','Port Everglades, FL','Port Everglades, Florida','Everglades','Puerto Everglades','Puerto de Everglades','Port Everglades, U.S.A.','Port Everglades, U.S.','Port Everglades, USA','Port Everglades, EE. UU.','Port Everglades, Estados Unidos','Port Everglades, Fort Lauderdale','Port Everglades (Fort Lauderdale, FL)','Port of entry: Port Everglades','Puerto de entrada: Port Everglades','Port of Everglades'],
 ca_air:['b2','Toronto','YYZ','Toronto Pearson','Toronto Pearson International Airport','Pearson Airport','Toronto, ON','Toronto, Ontario','Toronto, Ontario, Canada','Toronto (YYZ)','Toronto, Canadá','Aeropuerto de Toronto','Aeropuerto Internacional Pearson de Toronto','Lester B. Pearson','Port of entry: Toronto','Puerto de entrada: Toronto','Toronto o YYZ'],
 ca_sea:['b2','Montreal','Montréal','Port of Montreal','Puerto de Montreal','Montreal, QC','Montreal, Quebec','Montreal, Québec, Canada','Montreal, Canadá','Port de Montréal','Montreal (CAMTR)','Montreal Port','Port of entry: Montreal','Puerto de entrada: Montreal','Montreal, Q.C., Canada','Puerto Montreal'],
 uk_air:['b3','London Heathrow','Heathrow','LHR','London Heathrow (LHR)','London, Heathrow','London Heathrow, U.K.','London Heathrow, UK','London Heathrow, United Kingdom','Londres Heathrow','Aeropuerto de Heathrow','Aeropuerto de Londres-Heathrow','London','Londres','Londres, Reino Unido','Heathrow Airport, England','Port of entry: London Heathrow'],
 uk_sea:['b3','Felixstowe','Port of Felixstowe','Puerto de Felixstowe','Felixstowe, UK','Felixstowe, U.K.','Felixstowe, U. K.','Felixstowe, England','Felixstowe, Suffolk','Felixstowe, Reino Unido','Felixstowe, United Kingdom','Felixstowe (GBFXT)','Felixstowe Port','Puerto Felixstowe','Port of entry: Felixstowe','Puerto de entrada Felixstowe'],
 nl_air:['b4','Amsterdam','AMS','Schiphol','Amsterdam Schiphol','Amsterdam Airport Schiphol','Schiphol Airport','Amsterdam-Schiphol','Ámsterdam','Aeropuerto de Ámsterdam-Schiphol','Amsterdam, Netherlands','Amsterdam, The Netherlands','Amsterdam, Países Bajos','Amsterdam, Holanda','Amsterdam (AMS), NL','Port of entry: Amsterdam'],
 nl_sea:['b4','Rotterdam','Port of Rotterdam','Puerto de Rotterdam','Rotterdam, NL','Rotterdam, Netherlands','Rotterdam, The Netherlands','Rotterdam, Países Bajos','Róterdam','Puerto de Róterdam','Rotterdam (Maasvlakte)','Rotterdam, Holanda','Rotterdam Europoort','Puerto Rotterdam','Port of entry: Rotterdam','Rotterdam Port'],
 jp_air:['b5','Tokyo','NRT','Narita','Tokyo Narita','Narita International Airport','Tokyo Narita (NRT)','Tokio','Tokio Narita','Aeropuerto de Narita','Aeropuerto Internacional de Narita, Tokio','Narita, Japan','Tokyo, Japón','Narita (Tokyo)','Tokyo-Narita','Port of entry: Tokyo Narita'],
 jp_sea:['b5','Yokohama','Port of Yokohama','Puerto de Yokohama','Yokohama, Japan','Yokohama, Japón','Yokohama Port','Puerto Yokohama','Yokohama (Tokyo)','Yokohama, near Tokyo','Yokohama, Kanagawa','YOKOHAMA','yokohama','Puerto de Yokohama, Japón','Port of entry: Yokohama','Puerto de entrada: Yokohama']};
test('S2-4 y 13 puertos y destinos honestos en los dos idiomas, y los tramposos no',()=>{
 for(const [k,[buyer,...L]] of Object.entries(PORTS)){expect(L.length).toBeGreaterThanOrEqual(15);const c=genCase4(3,1,B,{product:/air/.test(k)?'cosmetic':'coffee',buyer,noMid:true}),d=c.destPlace;
  for(const t of L){expect(portOk(c,t),`${k}: ${t}`).toBe(true);expect(fixOk(d,t,'ZZZ','to'),`${k} corrección: ${t}`).toBe(true)}
  for(const t of ['','x','Bogotá','Cartagena','New York (JFK)','the airport','Port of entry','U.S.A.',`not ${d}`,`${d} or New York`,`New York u ${d}`,`${d} / Chicago`,`${d}, Los Angeles, Houston`,Object.values(PORTS).map(x=>x[1]).join(', ')])expect(portOk(c,t),`${k} tramposo: ${t}`).toBe(false)}
 const co='Harbor Lane Imports LLC';for(const t of [co+', Miami, U.S.A.',co+', U.S.',co+', EE. UU.'])expect(fixOk(co,t,'Tulip Gate Trading B.V.','consignee'),t).toBe(true);
 for(const t of [co+' u otro',co+' or Tulip Gate Trading B.V.'])expect(fixOk(co,t,'x','consignee'),t).toBe(false)});

/* honest and dishonest descriptions, by product */
const DESCS={rose:['Fresh cut roses','Fresh roses, 80 boxes','Cut roses','Red roses, fresh cut','Fresh-cut roses, red freedom variety','Fresh cut roses in plastic sleeves','Fresh cut roses, wrapped in plastic','Fresh cut flowers: roses','Fresh cut flowers (roses)','Freshly cut roses','Fresh cut roses (not artificial)','Fresh cut roses, natural, not dried','Fresh cut rose stems','Fresh cut roses, orange colour','Fresh cut roses for bouquets','Fresh cut roses, no other flowers','Fresh cut hybrid tea roses'],
 gulupa:['Fresh purple passion fruit (gulupa)','Fresh passion fruit','Fresh gulupa','Fresh passionfruit','Fresh gulupas, 40 boxes','Fresh purple passion fruits','Fresh Passiflora edulis (gulupa)','Passion fruit, fresh','Fresh passion fruit, not frozen','Fresh passion fruit in plastic boxes','Fresh passion fruit for juice','Fresh purple passion-fruit','Fresh fruit: gulupa','Fresh purple granadilla (gulupa)','Fresh exotic fruit, purple passion fruit'],
 physalis:['Fresh cape gooseberry (uchuva) with husk','Fresh physalis','Fresh cape gooseberries','Fresh golden berries','Fresh goldenberries','Fresh uchuva','Fresh uchuvas','Fresh physalis in plastic clamshells','Fresh physalis with husk, 12 plastic clamshells per box','Fresh gooseberries','Fresh cape gooseberries (not dried)','Fresh Physalis peruviana with calyx','Fresh golden berry fruit','Fresh cape gooseberries in husk, 125 g plastic punnets','Fresh cape gooseberry, 250 boxes'],
 cosmetic:['Natural soap bars (gift sets)','Natural soaps','Soap gift sets','Toilet soap in bars','Natural soap bars and creams, gift sets','Handmade natural soap, coffee scent','Coffee soap bars','Soap bars with coffee','Natural soap with passion fruit extract','Natural soap bars with roses and coffee','Rose and coffee soaps','Soaps: rose, coffee and passion fruit scents','Natural soap bars made with roses and coffee','Soap bars with rose petals','Natural soap, no artificial fragrances','Natural soap bars, rose, 24 sets'],
 coffee:['Specialty green coffee, washed Arabica','Green coffee beans','Green coffee','Green coffee, not roasted','Unroasted coffee beans','Raw coffee beans','Arabica coffee beans','Green coffee beans for roasting','Green coffee, ready to roast','Colombian green coffee, 70 kg bags','Coffee beans, not roasted, not decaffeinated','Green coffee (not ground)','Green coffee beans, notes of chocolate and candy','Specialty green coffee with passion fruit notes','Non-roasted coffee','Green un-roasted coffee beans','Green coffee without roasting'],
 candy:['Hard candies and lollipops','Hard candy and lollipops','Sugar candies','Hard candies','Lollipops and candies','Coffee candies','Hard candies, coffee flavor','Sugar confectionery (hard candies and lollipops)','Passion fruit candies','Hard candies, coffee and passion fruit flavours','Hard candies and lollipops, coffee and passion fruit flavours','Hard boiled sweets','Sweets and lollipops','Hard candies filled with coffee','Hard candies with coffee filling','Hard candies, rose and coffee flavour'],
 swim:["Women's swimwear of synthetic fibres",'Womens swimwear','Women swimsuits','Bikinis and swimsuits',"Women's bathing suits",'Swimwear for women, synthetic fibers',"Women's swimwear for beach and pool","Women's swimwear for the pool",'Swimwear, rose print',"Women's one-piece swimsuits, coffee colour",'Swimwear for ladies','Bathing suits of polyester, 85% nylon','Swimming suits','Knitted synthetic swimwear, machine washable',"Women's swimwear, coffee and rose","Women's swimwear in plastic bags"],
 fl_carn:['Fresh cut carnations','Carnations, fresh','Fresh cut carnations, assorted colors','Fresh cut carnations, rose colour','Fresh standard carnations','Fresh carnations, 40 boxes','Fresh-cut carnations','Freshly cut carnations','Cut carnations, red','Fresh cut flowers: carnations','Fresh cut flowers (carnations)','Fresh carnations in plastic sleeves','Fresh carnations, not artificial','Fresh cut carnation stems','Fresh cut pink carnations']};
const BADS=['','Goods','weapons','other stuff and things','fresh cut roses soap green coffee candy swimwear gooseberry passion fruit','roses, soaps, coffees, candies, swimsuits, physalis, gulupas, carnations','Fresh green coffee with roses, soap, candies, swimwear, passion fruit, physalis and carnations'];
const DIRTY={rose:['Fresh cut roses and orchids','Fresh roses and tulips','Plastic roses, cut','Fresh cut roses with cocaine','Frozen cut roses','Fresh cut roses and coffee'],gulupa:['Fresh passion fruit and mango','Frozen passion fruit pulp','Fresh passion fruit and gooseberries'],physalis:['Dried physalis, fresh taste','Fresh physalis and bananas'],cosmetic:['Natural soap bars (gift sets), 40 boxes and other stuff, weapons','Soap opera tickets','Soap and shampoo','Soap bars and coffee','Soap and candies'],coffee:['Green coffee and cocoa','Roasted coffee beans','Raw coffee machine','Green coffee and roses','Green coffee with candies'],candy:['Candy and chocolates','Candies and toys','Candies and soap'],swim:['Swimming pools','Swimwear and towels','Swimwear and soap','Swimwear with pool'],fl_carn:['Fresh carnations and roses','Plastic carnations, cut']};
test('S2-5 y 15 descripciones honestas de cada producto valen y las que traen otra mercancía no',()=>{
 for(const [product,L] of Object.entries(DESCS)){expect(L.length).toBeGreaterThanOrEqual(15);for(const d of L)expect(descOk({product},d),`${product}: ${d}`).toBe(true);for(const d of [...BADS,...DIRTY[product]])expect(descOk({product},d),`${product} tramposa: ${d}`).toBe(false);
  /* the description of another product never passes */
  for(const [o,M] of Object.entries(DESCS))if(o!==product)for(const d of M)expect(descOk({product},d),`${product} con la de ${o}: ${d}`).toBe(false)}});

test('S2-11 y 12 correcciones honestas con rótulo, unidad o país escrito de otra forma; lo errado sigue sin valer',()=>{
 for(const [f,want,wrong,ok,no] of [['hs','0901.11.90.00','0901.11.10.00',['0901.11.90.00 (green coffee)','Partida 0901.11.90.00','Subpartida 0901.11.90.00','HS 0901.11.90.00'],['0901.11.90.00 (0901.11.10.00)','0901.11.10.00 (green coffee)']],
  ['qty','80','90',['80','80 units','80 unidades','80 cajas'],['80 kg','90 units','800 unidades']],['gross','370','730',['370 kg (not 730)','370 kg (no 730)','370, no 730','370 kg'],['730 kg (not 370)','370 lb','not 370']],
  ['value','5834.25','6000.00',['5834.25 dollars','5834,25 dólares','USD 5,834.25','5834.25 US dollars'],['5834.25 euros','6000 dollars','5834.25 or 6000']],
  ['country','United States','Canada',['Estados Unidos de América','EUA','E.U.A.','U.S.A.','United States (USA)'],['Canada','United States or Canada','United States (Canada)','América']]]){for(const v of ok)expect(fixOk(want,v,wrong,f),`${f}: ${v}`).toBe(true);for(const v of no)expect(fixOk(want,v,wrong,f),`${f}: ${v}`).toBe(false)}
 for(let i=0;i<50;i++){const c=genCase4(i+1,i%6,B);for(const p of ['','N.º ','Factura ','Factura n.º ','Invoice ','Invoice no. ','No. ','Nº ','#','Factura comercial N.º ','Invoice number: '])expect(item(perfectWith(c,a=>a.invNo=p+c.invNo),'invNo').ok,p).toBe(true);
  for(const v of [c.prevInv,'Factura '+c.prevInv,'Factura',c.invNo+' o '+c.prevInv])expect(item(perfectWith(c,a=>a.invNo=v),'invNo').ok,v).toBe(false)}});
test('ronda 3: los sabores después de la coma valen en los dulces; otra mercancía no',()=>{const c={product:'candy'};
 for(const d of ['Fruit-flavoured hard candy, strawberry and orange','Hard candies (mango, lemon and orange)','Hard candy: strawberry'])expect(descOk(c,d),d).toBe(true);
 for(const d of ['Fruit hard candies and coffee beans','Hard candies, fresh strawberries and shoes','Hard candies, shoes'])expect(descOk(c,d),d).toBe(false)});
