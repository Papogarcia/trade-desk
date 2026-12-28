/* Fase 2: Phaser toma la escena, se pausa cuando no se ve y el renderizador original queda de respaldo. */
import {test,expect} from '@playwright/test';import {openGame,gameWith,baseSlot,enterSlot} from '../helpers/game.mjs';
/* Phaser needs WebGL. Where the test machine has none (Firefox on GitHub's servers has no graphics card),
   the game keeps the classic renderer, which is the designed fallback: then these tests are skipped. */
const phaserOn=async page=>{const ok=await page.waitForFunction(()=>window.__td&&window.__td.renderer==='phaser',null,{timeout:20000}).then(()=>true).catch(()=>false);
 test.skip(!ok,'Phaser no arrancó en esta máquina de pruebas (sin WebGL o WebGL por software): el juego usa el dibujo de respaldo, como está previsto')};
test('Phaser se carga después del primer dibujo y toma la escena',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await expect(page.locator('#scv')).toBeAttached();await phaserOn(page);
 await expect(page.locator('#phv')).toBeVisible();expect(await page.locator('#scv').evaluate(c=>getComputedStyle(c).visibility)).toBe('hidden');
 const st=await page.evaluate(()=>window.__td.phaserState());expect(st.sleeping).toBe(false);expect(st.w).toBeGreaterThan(100);expect(e).toEqual([]);
});
test('la escena se pausa en pantallas sin escena y vuelve al regresar',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await phaserOn(page);await enterSlot(page,0);
 await page.evaluate(()=>window.__td.go('guide'));await page.waitForTimeout(300);expect((await page.evaluate(()=>window.__td.phaserState())).sleeping).toBe(true);
 await page.evaluate(()=>window.__td.go('home'));await page.waitForTimeout(300);expect((await page.evaluate(()=>window.__td.phaserState())).sleeping).toBe(false);expect(e).toEqual([]);
});
test('los turnos se juegan igual con Phaser (nivel 1 y nivel 2)',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot({day:12,l2Start:11,l2:true,role:'log',lessons2:[0,1,2,3,4],coach2:true,g2done:true}))});
 await phaserOn(page);await enterSlot(page,0);await page.locator('#startShift').click();await page.waitForTimeout(800);
 for(let k=0;k<6&&await page.locator('#mOk').count();k++){await page.locator('#mOk').first().click();await page.waitForTimeout(250)}
 const B=await page.evaluate(()=>{const s=window.__td.S.cur,B=s.cases[s.i];return {ch:B.ch,best:B.best,ready:B.ready}});
 await page.locator('#chIn').fill(String(B.ch));await page.locator(`.mon tr[data-fi="${B.best}"]`).first().click();await page.locator('#pkIn').selectOption(String(B.ready));await page.locator('#book').first().click();
 await expect(page.locator('.vh')).toContainText(/perfect/i);expect(e).toEqual([]);
});
test('con ?renderer=classic se usa el renderizador original',async({page})=>{const errors=[];page.on('pageerror',x=>errors.push(String(x)));
 await page.goto('index.html?test=1&renderer=classic');await page.waitForFunction(()=>!!window.__td);await page.waitForTimeout(1500);
 expect(await page.evaluate(()=>window.__td.renderer)).toBe('classic');await expect(page.locator('#phv')).toHaveCount(0);await expect(page.locator('#scv')).toBeVisible();expect(errors).toEqual([]);
});
test('sin WebGL el juego sigue con el renderizador original',async({page})=>{const errors=[];page.on('pageerror',x=>errors.push(String(x)));
 await page.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}});
 await page.goto('index.html?test=1');await page.waitForFunction(()=>!!window.__td);await page.waitForTimeout(1500);
 expect(await page.evaluate(()=>window.__td.renderer)).toBe('classic');await expect(page.locator('#scv')).toBeVisible();expect(errors).toEqual([]);
});

test('al volver a una escena con lluvia no cae de golpe la lluvia acumulada mientras estaba en pausa',async({page})=>{
 const e=await openGame(page,{storage:{'tradeDesk.game':JSON.stringify({lang:'es',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01'}})}});
 await phaserOn(page);await page.locator('#press').click();await page.locator('#chainBtn').click();
 await page.evaluate(()=>window.__td.forceWx({r:1,heavy:true,cloud:1,wet:1}));await page.waitForTimeout(2500);
 const steady=(await page.evaluate(()=>window.__td.phaserState())).rain;expect(steady).toBeGreaterThan(50);
 await page.locator('#czLessons').click();await page.waitForTimeout(400);expect((await page.evaluate(()=>window.__td.phaserState())).sleeping).toBe(true);
 await page.waitForTimeout(6000);await page.locator('#gBk').click();
 let peak=0;for(let i=0;i<10;i++){peak=Math.max(peak,(await page.evaluate(()=>window.__td.phaserState())).rain);await page.waitForTimeout(80)}
 expect(peak).toBeLessThan(steady*1.6);await page.evaluate(()=>window.__td.forceWx(null));expect(e).toEqual([]);
});
