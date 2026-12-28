/* Flujo crítico 1: las partidas y los códigos de partida de versiones anteriores siguen cargando.
   Las partidas salen de tests/fixtures/saves, generadas con el código real de cada versión. */
import {test,expect} from '@playwright/test';import {openGame,enterSlot,loadFixtures} from '../helpers/game.mjs';
const FIX=loadFixtures();
for(const fx of FIX){for(const step of ['fresh','midshift','day2']){const st=fx.data[step];if(!st)continue;
 test(`partida ${fx.version} (${step}) carga y se puede seguir jugando`,async({page})=>{
  const errors=await openGame(page,{storage:st});
  const info=await page.evaluate(()=>{const T=window.__td,s=T.G.slots[0];return s?{name:s.name,day:s.day,cash:s.cash,xp:s.xp,cur:!!s.cur,family:!!(s.family&&s.family.mom)}:null});
  expect(info,'la ranura 1 debe tener la partida').not.toBeNull();
  expect(info.name).toBe('Prueba');
  expect(typeof info.cash).toBe('number');expect(info.family).toBe(true);
  if(step==='day2')expect(info.day).toBeGreaterThanOrEqual(2);
  await enterSlot(page,0);
  const view=await page.evaluate(()=>window.__td.view);
  expect(['home','shift','endday','story']).toContain(view);
  if(view==='home'&&await page.locator('#startShift').count()){await page.locator('#startShift').click();await page.waitForTimeout(500)}
  expect(errors,'sin errores de JavaScript').toEqual([]);
 })}
 if(fx.data.code)test(`código de partida de ${fx.version} se carga`,async({page})=>{
  const errors=await openGame(page);
  const r=await page.evaluate(code=>{const T=window.__td,o=T.fixSlot(T.decodeSave(code));return {name:o.name,day:o.day,xp:o.xp,cash:o.cash}},fx.data.code);
  expect(r.name).toBe('Prueba');expect(r.day).toBeGreaterThanOrEqual(2);expect(typeof r.xp).toBe('number');
  expect(errors).toEqual([]);
 })}
test('el código de partida de esta versión se carga desde la pantalla Código de partida',async({page})=>{
 const fx=FIX.find(f=>f.version==='5ad98b6');const errors=await openGame(page,{storage:fx.data.day2});
 await enterSlot(page,0);
 const code=await page.evaluate(()=>window.__td.encodeSave());
 await page.evaluate(()=>window.__td.go('save'));await page.locator('#inCode').fill(code);await page.locator('#ld').click();
 await page.locator('#mOk').click();await page.waitForTimeout(300);
 const day=await page.evaluate(()=>window.__td.S.day);expect(day).toBeGreaterThanOrEqual(2);
 expect(errors).toEqual([]);
});
test('una partida con la clave antigua tradeDesk.v1 pasa a la ranura 1',async({page})=>{
 const fx=FIX.find(f=>f.version==='v01');const old=fx.data.fresh['tradeDesk.v1'];
 const errors=await openGame(page,{storage:{'tradeDesk.v1':old}});
 const s=await page.evaluate(()=>{const x=window.__td.G.slots[0];return x&&{name:x.name,day:x.day,cash:x.cash}});
 expect(s).not.toBeNull();expect(s.day).toBe(1);expect(errors).toEqual([]);
});
