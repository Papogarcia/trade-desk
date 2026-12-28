/* Ritmo de la inducción y cuadro guía (pedido de Juan, 28 dic. 2026): con las pausas reales, no con las cortas de las demás pruebas. */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=()=>({'tradeDesk.game':JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,noCine:true,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s06:{cine:'2026-12-01'}}})});
const n=page=>page.locator('#dkNarrBox .nCount');
async function toStep(page,i){/* jumps to a step of the stage 6 induction with everything before it done */
 await page.addInitScript(()=>{window.__REALPACE=true});const e=await openGame(page,{storage:store()});await page.locator('#press').click();await page.locator('#chainBtn').click();await page.locator('.czSt[data-st="6"]').click();await page.locator('#mPractice').click();await page.locator('#mOk').click();
 await expect(n(page)).toHaveText(/^1\//,{timeout:8000});
 await page.evaluate(i=>{const S=window.__td.chainState(),p=window.__td.s06.perfect(S.c);S.ans.docs=p.docs;S.ans.docsSent=true;S.ans.sae={...p.sae,gross:''};S.ui.app='sae';S.ui.seen.hand=true;S.tour.i=i;S.ui.pane='pc';window.__td.render()},i);return e}

test('la guía no avanza mientras se escribe un número, avisa «Hecho», deja tiempo y se puede pausar',async({page})=>{test.setTimeout(60_000);
 const e=await toStep(page,3);await expect(n(page)).toHaveText(/^4\//);
 /* step 4 is already done: it must stay long enough to be read */
 await page.waitForTimeout(3500);await expect(n(page)).toHaveText(/^4\//);await expect(page.locator('#tStay')).toBeVisible();
 await page.locator('#tStay').click();await page.waitForTimeout(9000);await expect(n(page)).toHaveText(/^4\//);
 await page.locator('#tNext').click();await expect(n(page)).toHaveText(/^5\//);
 /* a step the student does: open the invoice */
 if(await page.locator('.dkSwitch').isVisible())await page.locator('.dkSwitch [data-pane="desk"]').click();
 await page.locator('[data-obj="inv"]').locator('visible=true').click();await expect(page.locator('.tTodo.ok')).toBeVisible({timeout:3000});await page.waitForTimeout(2500);await expect(n(page)).toHaveText(/^5\//);
 await expect(n(page)).toHaveText(/^6\//,{timeout:5000});expect(e).toEqual([])});

test('la luz va a la casilla que falta, no tapa el resto y el cuadro guía no la cubre; se puede mover y plegar',async({page})=>{test.setTimeout(60_000);
 const e=await toStep(page,5);await expect(n(page)).toHaveText(/^6\//);await page.waitForTimeout(700);
 const box=()=>page.evaluate(()=>{const r=q=>{const x=document.querySelector(q);if(!x)return null;const b=x.getBoundingClientRect();return {t:b.top,b:b.bottom,l:b.left,r:b.right,h:b.height}};return {hole:r('#dkHole'),gross:r('#sa_gross'),fob:r('#sa_fob'),nar:r('.dkNarr'),do:document.querySelector('#dkHole').classList.contains('do')}});
 let b=await box();expect(b.do).toBe(true);expect(b.hole.t).toBeLessThanOrEqual(b.gross.t+1);expect(b.hole.b).toBeGreaterThanOrEqual(b.gross.b-1);expect(b.hole.h).toBeLessThan(140);
 expect(b.gross.b<=b.nar.t||b.gross.t>=b.nar.b).toBe(true);
 /* typing keeps the light on the box being filled, and the step does not move */
 await page.locator('#sa_gross').click();await page.keyboard.type('1');await page.waitForTimeout(400);b=await box();expect(Math.abs((b.hole.t+b.hole.b)/2-(b.gross.t+b.gross.b)/2)).toBeLessThan(30);
 await page.locator('#nDock').click();await expect(page.locator('.dkNarr.top')).toBeVisible();const h0=b.nar.h;await page.locator('#nMin').click();b=await box();expect(b.nar.h).toBeLessThan(h0);expect(e).toEqual([])});

test('las cinemáticas van despacio: un toque seguido no salta la frase y se puede volver a la anterior',async({page})=>{
 await page.addInitScript(()=>{window.__REALPACE=true});const e=await openGame(page,{storage:store()});await page.evaluate(()=>window.__td.playCinematic('chain6',{back:'title'}));
 await expect(page.locator('#cinTxt')).not.toBeEmpty();const full=()=>page.locator('#cinTxt').innerText();
 await page.waitForTimeout(600);await page.locator('#cinNext').click();const a=await full();await page.locator('#cinNext').click();await page.locator('#cinNext').click();await page.waitForTimeout(300);
 await expect(page.locator('#cinDots .on')).toHaveCount(2);await page.locator('#cinBack').click();await page.waitForTimeout(600);await page.locator('#cinNext').click();expect(await full()).toBe(a);
 await expect(page.locator('#cinPace')).toContainText('pausado');expect(e).toEqual([])});
