/* Pedidos de Juan (28 dic. 2026): los mensajes se minimizan, la escena se puede ver sin paneles y ampliar. */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=()=>({'tradeDesk.game':JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,noCine:true,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'2026-12-01'}}})});
const openDesk=async page=>{await page.locator('#press').click();await page.locator('#chainBtn').click();await page.locator('.czSt[data-st="2"]').click();await page.locator('#mPractice').click();await expect(page.locator('.dkScene canvas')).toBeVisible()};

test('el mensaje de Juan se minimiza, avisa si dice algo nuevo, se vuelve a abrir y el juego lo recuerda',async({page})=>{
 const e=await openGame(page,{storage:store()});await openDesk(page);const p=page.locator('.dkJuan p');await expect(p).toBeVisible();
 await page.locator('.jMin').click();await expect(p).toBeHidden();await expect(page.locator('.dkJsp')).toBeVisible();await expect(page.locator('.jNew')).toHaveCount(0);
 if(await page.locator('.dkSwitch').isVisible())await page.locator('.dkSwitch [data-pane="pc"]').click();await page.locator('.dkMail').first().click();await expect(p).toBeHidden();await expect(page.locator('.jNew')).toBeVisible();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).juanMin)).toBe(true);
 await page.locator('.dkJsp').click();await expect(p).toBeVisible();expect(e).toEqual([])});

test('la escena de la oficina se amplía y se reduce sin desbordar la página',async({page})=>{
 const e=await openGame(page,{storage:store()});await openDesk(page);const h=()=>page.locator('.dkScene canvas').evaluate(c=>c.clientHeight);const a=await h();
 await page.locator('.dkBig').click();expect(await h()).toBeGreaterThan(a*1.4);expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
 await page.locator('.dkBig').click();expect(await h()).toBe(a);expect(e).toEqual([])});

test('en el lobby «Ver la escena» esconde los paneles; Escape o un toque los trae de vuelta',async({page})=>{
 const e=await openGame(page,{storage:store()});await page.locator('#press').click();await expect(page.locator('#chainBtn')).toBeVisible();await page.locator('#seeBg').click();await expect(page.locator('#chainBtn')).toBeHidden();
 await page.keyboard.press('Escape');await expect(page.locator('#chainBtn')).toBeVisible();await page.locator('#seeBg').click();await page.mouse.click(60,200);await expect(page.locator('#chainBtn')).toBeVisible();expect(e).toEqual([])});

test('el texto de la cinemática se minimiza y se recupera',async({page})=>{
 const e=await openGame(page,{storage:store()});await page.evaluate(()=>window.__td.playCinematic('intro',{back:'title'}));await expect(page.locator('#cinTxt')).toBeVisible();
 await page.locator('#cinMin').click();await expect(page.locator('#cinTxt')).toBeHidden();await expect(page.locator('#cinNext')).toBeVisible();await page.locator('#cinMin').click();await expect(page.locator('#cinTxt')).toBeVisible();expect(e).toEqual([])});
