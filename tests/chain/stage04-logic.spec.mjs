/* Cadena exportadora · etapa 4 (documentos): lógica pura, sin navegador. Sección G de la etapa 4 que no necesita pantalla. */
import {test,expect} from '@playwright/test';
import {genCase4,tourCase4,demoCase4,truth} from '../../src/chain/stage04/cases.js';
import {grade4,perfect4,emptyAns4,expected4,fixOk,descOk} from '../../src/chain/stage04/grade.js';
import {RULE4,WHY4,SRC4,RULE_SRC4,LATER4,originFor} from '../../src/chain/stage04/data.js';
import {genCase3} from '../../src/chain/stage03/cases.js';
import {grade3,perfect3} from '../../src/chain/stage03/grade.js';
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
 expect(originFor('uk',5999)).toBe('invDecl');expect(originFor('uk',7000)).toBe('eur1');expect(originFor('jp',1000)).toBe('gsp')});

test('2.000 casos: todo bien da 100, todo vacío da 0, siempre hay 2 o 3 diferencias reales sembradas y todas las pruebas de origen salen',()=>{
 const org=new Set();for(let i=0;i<2000;i++){const c=genCase4(300+i,i%9,B);org.add(c.origin);expect(grade4(c,perfect4(c)).score).toBe(100);expect(grade4(c,emptyAns4()).score).toBe(0);
  expect(c.errs.length).toBeGreaterThanOrEqual(2);expect(c.errs.length).toBeLessThanOrEqual(3);const T=truth(c);for(const k of c.errs){const [d,f]=k.split('.');expect(c.wrong[d][f]).not.toBe(T[d][f])}}
 expect([...org].sort()).toEqual(['apc','bsf459','eur1','gsp','invDecl'])});

test('cada error se detecta y deja su consecuencia: proforma vieja, pesos, flete sin separar, origen, diferencia no vista y falsa alarma',()=>{
 const c=tourCase4(),err=(mod,id,lat)=>{const a=perfect4(c);mod(a);const g=grade4(c,a);expect(item(g,id).ok).toBe(false);if(lat)expect(g.later).toContain(lat);expect(g.score).toBeLessThan(100)};
 err(a=>a.total=String(c.pi.listTotal||c.pi.total*1.05),'total','inv');err(a=>a.gross=String(c.pl.gross+50),'weights','pl');err(a=>a.freight='','split','split');
 err(a=>a.origin='eur1','origin','origin');err(a=>a.port='London Gatwick','port','port');err(a=>a.desc='0603.11','desc','desc');err(a=>a.invNo=c.prevInv,'invNo');
 const k=c.errs[0];err(a=>{delete a.flags[k]},'find:'+k,'review');
 err(a=>{const other=['awb.shipper','dex.buyer'].find(x=>!c.errs.includes(x));a.flags[other]=true},'alarms','alarm');
 err(a=>{a.fix[k]='123'},'fix:'+k)});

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
 expect(c4.pi.total).toBeCloseTo(g2.handoff.total,2);expect(c4.pi.term).toBe(g2.handoff.term);expect(c4.pl.pallets).toBe(g3.handoff.pallets);expect(c4.pl.gross).toBeCloseTo(g3.handoff.totGross,2);expect(c4.origin).toBe('apc');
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
