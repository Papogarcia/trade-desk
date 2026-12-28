/* Flujo crítico 5: cerrar el día. Cuenta del día, cuentas de la casa y consecuencias. */
import {test,expect} from '@playwright/test';import {openGame,gameWith,baseSlot} from '../helpers/game.mjs';
const start=`(()=>{const T=window.__td;T.S=T.fixSlot(Object.assign(T.blank(),{name:'Prueba',day:4,cash:100,xp:0,lessons:[0,1,2,3,4,5],introSeen:true,tutDone:true,seed:9}));T.G.slots[0]=T.S;T.G.active=0;
 T.newDay();const s=T.S.cur;s.res=s.cases.map(()=>({ok:true,perfect:false,pts:25,pay:12,parts:[]}));s.ledger={ok:24,perfect:0,cit:0,bonus:0,pay:24};T.endDay();return {view:T.view,day:T.S.day,cash:T.S.cash,last:T.S.last&&T.S.last.okN}})()`;
const bills=p=>`(()=>{const T=window.__td,c0=T.S.cash,d0=T.S.day;T.applyBills(${JSON.stringify(p)});return {spent:c0-T.S.cash,day:T.S.day-d0,view:T.view,late:T.S.late,rentMiss:T.S.rentMiss,over:!!T.S.over,mood:T.S.mood,fam:Object.fromEntries(Object.entries(T.S.family).map(([k,v])=>[k,v.st]))}})()`;
const ALL={rent:true,food:true,serv:true,trans:true};
test('cerrar el día muestra la cuenta y lleva a la noche en casa',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 const r=await page.evaluate(start);expect(r.view).toBe('endday');expect(r.day).toBe(4);await expect(page.locator('#sleep')).toBeVisible();expect(e).toEqual([])});
test('pagar todo cuesta 45 (arriendo 20, comida 12, luz 8, bus 5) y pasa al día siguiente',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await page.evaluate(start);const r=await page.evaluate(bills(ALL));expect(r).toMatchObject({spent:45,day:1,view:'home',late:false,rentMiss:0,over:false});expect(e).toEqual([])});
test('pagar desde la pantalla con el botón Pagar y dormir',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await page.evaluate(start);const c0=await page.evaluate(()=>window.__td.S.cash);await page.locator('#sleep').click();await page.waitForTimeout(300);
 const r=await page.evaluate(()=>({day:window.__td.S.day,cash:window.__td.S.cash,view:window.__td.view}));expect(r.day).toBe(5);expect(c0-r.cash).toBe(45);expect(e).toEqual([])});
test('sin comida: la familia pasa hambre y luego se enferma',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await page.evaluate(start);let r=await page.evaluate(bills({...ALL,food:false}));expect(r.fam.mom).toBe('hungry');
 await page.evaluate(()=>{const T=window.__td;T.S.expDue=true});r=await page.evaluate(bills({...ALL,food:false}));expect(r.fam.mom).toBe('sick');expect(e).toEqual([])});
test('sin pasaje: al día siguiente llega tarde',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await page.evaluate(start);const r=await page.evaluate(bills({...ALL,trans:false}));expect(r.late).toBe(true);expect(r.spent).toBe(40);expect(e).toEqual([])});
/* since phase 3 the eviction plays its cinematic first, then shows the ending screen */
test('tres noches seguidas sin arriendo: desalojo y final',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await page.evaluate(start);let r;for(let k=0;k<3;k++){r=await page.evaluate(bills({...ALL,rent:false}));if(r.view==='cinematic'&&k<2){await page.keyboard.press('Escape');await page.waitForTimeout(200);await page.evaluate(()=>{window.__td.S.expDue=true})}}
 expect(r.rentMiss).toBe(3);expect(r.over).toBe(true);expect(r.view).toBe('cinematic');
 await page.keyboard.press('Escape');await page.waitForTimeout(300);expect(await page.evaluate(()=>window.__td.view)).toBe('ending');expect(e).toEqual([])});
