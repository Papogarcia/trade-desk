/* Recorridos reales con mouse, táctil y teclado, en escritorio y en celular:
   el paquete guiado del día 1 (marcar errores y sellar) y una reserva del nivel 2. */
import {test,expect} from '@playwright/test';import {openGame,gameWith,baseSlot,enterSlot} from '../helpers/game.mjs';
const tapOrClick=(page,mob)=>async sel=>{const el=page.locator(sel).first();if(mob)await el.tap();else await el.click()};
test('día 1: paquete guiado, marcar los errores y rechazar',async({page},ti)=>{const mob=ti.project.name==='celular';const go=tapOrClick(page,mob);
 const e=await openGame(page,{storage:gameWith({name:'Juan',day:1,cash:40,lessons:[0,1,2,3,4,5],introSeen:true})});
 await enterSlot(page,0);await go('#startShift');await page.waitForTimeout(700);
 /* close the day's notices until the guide appears (slower under parallel load) */
 for(let k=0;k<40&&!(await page.locator('#tut').count());k++){if(await page.locator('#mOk').count())await go('#mOk');else if(await page.locator('#startShift').count())await go('#startShift'); /* a tap can be lost while the page is still settling */await page.waitForTimeout(400)}
 await expect(page.locator('#tut')).toBeVisible({timeout:8000});
 await go('#tutNx');await page.waitForTimeout(500);
 if(mob&&await page.locator('#tabs .tuthl').count()){await go('#tabs .tuthl');await page.waitForTimeout(500)}
 await go('#tutNx');await page.waitForTimeout(600);
 await go('.f.tuthl');await page.waitForTimeout(700);await go('.f.tuthl');await page.waitForTimeout(700);
 if(!mob){await page.keyboard.press('r')}else{await go('.rstamp.rj');await page.waitForTimeout(300);const bb=await page.locator('#docArea .paper, #surf .paper.front').first().boundingBox();await page.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height-60)}
 await page.waitForTimeout(1800);
 await expect(page.locator('.vh')).toContainText(/atrapada|Buena/i);await expect(page.locator('#tut')).toHaveCount(0);
 const r=await page.evaluate(()=>window.__td.S.cur.res[0]);expect(r.ok).toBe(true);expect(e).toEqual([]);
});
test('nivel 2: llenar el formulario de reserva y confirmar',async({page},ti)=>{const mob=ti.project.name==='celular';const go=tapOrClick(page,mob);
 const e=await openGame(page,{storage:gameWith(baseSlot({day:12,l2Start:11,l2:true,role:'log',lessons2:[0,1,2,3,4],coach2:true,g2done:true}))});
 await enterSlot(page,0);await go('#startShift');await page.waitForTimeout(700);
 for(let k=0;k<6&&await page.locator('#mOk').count();k++){await go('#mOk');await page.waitForTimeout(250)}
 const B=await page.evaluate(()=>{const s=window.__td.S.cur,B=s.cases[s.i];return {ch:B.ch,best:B.best,ready:B.ready}});
 await page.locator('#chIn').fill(B.ch.toLocaleString('de-DE'));
 await go(`.mon tr[data-fi="${B.best}"]`);await page.locator('#pkIn').selectOption(String(B.ready));await go('#book');await page.waitForTimeout(1500);
 await expect(page.locator('.vh')).toContainText('Reserva perfecta');expect(e).toEqual([]);
});
