/* Flujos críticos 3 y 4: decidir y calcular pagos.
   Nivel 1: aprobar o rechazar un paquete. Nivel 2: confirmar una reserva.
   Los montos esperados son las reglas actuales del juego (V5.1). */
import {test,expect} from '@playwright/test';import {openGame,gameWith,baseSlot} from '../helpers/game.mjs';
const ctx=async(page,slot)=>{const errors=await openGame(page,{seed:77,storage:gameWith(baseSlot(slot))});return errors};
/* Starts a level 1 day with one case with errors (index 0) and one clean case (index 1). */
const setupL1=`(()=>{const T=window.__td;T.S=T.fixSlot(Object.assign(T.blank(),{name:'Prueba',day:4,cash:100,xp:0,lessons:[0,1,2,3,4,5],introSeen:true,tutDone:true,seed:9,mood:1}));
 T.newDay();const s=T.S.cur;s.ev='normal';s.qm=1;let bad=null,good=null;for(let k=0;k<200&&(!bad||!good);k++){const c=T.makeCase(1,false,false);if(c.errors.length>=1&&!bad)bad=c;if(!c.errors.length&&!good)good=c}
 s.cases=[bad,good];s.i=0;s.res=[];s.phase='inspect';s.flags=[];return {nErr:bad.errors.length,fields:bad.errors.map(e=>e.f)}})()`;
const decideAt=(i,dec,flags)=>`(()=>{const T=window.__td,s=T.S.cur;s.i=${i};s.phase='inspect';s.flags=${JSON.stringify(flags)};const c0=T.S.cash;T.decide('${dec}');const r=s.res[${i}];return {ok:r.ok,perfect:r.perfect,pay:r.pay,pts:r.pts,cash:T.S.cash-c0,parts:r.parts}})()`;
test.describe('nivel 1: decidir y pagar',()=>{
 test('aprobar un paquete correcto paga 12 + 5 de perfecto',async({page})=>{const e=await ctx(page);await page.evaluate(setupL1);
  const r=await page.evaluate(decideAt(1,'approve',[]));expect(r).toMatchObject({ok:true,perfect:true,pay:17,cash:17,pts:25});expect(e).toEqual([])});
 test('rechazar marcando todos los errores paga 12 + 5 de perfecto',async({page})=>{const e=await ctx(page);const info=await page.evaluate(setupL1);
  const r=await page.evaluate(decideAt(0,'reject',info.fields.flat()));
  expect(r.ok).toBe(true);expect(r.perfect).toBe(true);expect(r.pay).toBe(17);expect(r.pts).toBe(20+15*info.nErr+10);expect(e).toEqual([])});
 test('aprobar un paquete con errores es multa de 5',async({page})=>{const e=await ctx(page);await page.evaluate(setupL1);
  const r=await page.evaluate(decideAt(0,'approve',[]));expect(r).toMatchObject({ok:false,pay:-5,cash:-5,pts:0});expect(e).toEqual([])});
 test('rechazar sin marcar el motivo correcto es multa de 5',async({page})=>{const e=await ctx(page);await page.evaluate(setupL1);
  const r=await page.evaluate(decideAt(0,'reject',[]));expect(r).toMatchObject({ok:false,pay:-5});expect(e).toEqual([])});
 test('cada marca falsa resta 2 dinero y 5 puntos',async({page})=>{const e=await ctx(page);const info=await page.evaluate(setupL1);
  const r=await page.evaluate(decideAt(1,'approve',['sum.order']));expect(r).toMatchObject({ok:true,pay:10,pts:20});expect(e).toEqual([])});
 test('el dinero nunca queda negativo',async({page})=>{const e=await ctx(page);await page.evaluate(setupL1);
  await page.evaluate(()=>{window.__td.S.cash=2});const r=await page.evaluate(decideAt(0,'approve',[]));
  expect(await page.evaluate(()=>window.__td.S.cash)).toBe(0);expect(e).toEqual([])});
});
/* Level 2: one booking, with the form filled in as the player would. */
const setupL2=d=>`(()=>{const T=window.__td;T.S=T.fixSlot(Object.assign(T.blank(),{name:'Prueba',day:${10+d},l2Start:11,l2:true,role:'log',cash:100,lessons:[0,1,2,3,4,5],lessons2:[0,1,2,3,4],introSeen:true,tutDone:true,coach2:true,g2done:true,seed:9,mood:1}));
 T.newDay();const s=T.S.cur;s.ev='normal';s.qm=1;const B=s.cases[0];const wrong=B.flights.findIndex((f,i)=>!B.valid[i]);return {ch:B.ch,best:B.best,ready:B.ready,wrong}})()`;
const book=(ch,fi,pk)=>`(()=>{const T=window.__td,s=T.S.cur;s.i=0;s.phase='inspect';s.form={ch:${JSON.stringify(ch)},fi:${fi},pk:${pk}};const c0=T.S.cash;T.confirmBooking();const r=s.res[0];return {ok:r.ok,perfect:r.perfect,chOK:r.chOK,pay:r.pay,cash:T.S.cash-c0}})()`;
const fmtCO=n=>n.toLocaleString('de-DE',{maximumFractionDigits:1});
test.describe('nivel 2: confirmar reservas',()=>{
 test('reserva perfecta paga 16 + 6 de mejor precio (multiplicado por el cupo del día)',async({page})=>{const e=await ctx(page);const B=await page.evaluate(setupL2(2));
  const r=await page.evaluate(book(String(B.ch),B.best,B.ready));expect(r.ok&&r.perfect&&r.chOK).toBe(true);expect(r.pay).toBe(22);expect(e).toEqual([])});
 test('el peso escrito al estilo colombiano (1.200,5) se acepta',async({page})=>{const e=await ctx(page);const B=await page.evaluate(setupL2(2));
  const r=await page.evaluate(book(fmtCO(B.ch),B.best,B.ready));expect(r.chOK).toBe(true);expect(e).toEqual([])});
 test('vuelo que rompe una regla: la carga no vuela, multa 5 y 3 por peso',async({page})=>{const e=await ctx(page);const B=await page.evaluate(setupL2(3));test.skip(B.wrong<0,'sin vuelo inválido en este caso');
  const r=await page.evaluate(book('1',B.wrong,B.ready));expect(r.ok).toBe(false);expect(r.pay).toBe(-8);expect(e).toEqual([])});
 test('primer día del nivel 2: errores sin multa',async({page})=>{const e=await ctx(page);const B=await page.evaluate(setupL2(1));test.skip(B.wrong<0,'sin vuelo inválido en este caso');
  const r=await page.evaluate(book('1',B.wrong,B.ready));expect(r.ok).toBe(false);expect(r.pay).toBe(0);expect(e).toEqual([])});
});
