/* Build de producción servido desde una subcarpeta (/trade-desk/, como GitHub Pages):
   carga sin errores, no trae el gancho de pruebas, se puede instalar y funciona sin internet. */
import {test,expect} from '@playwright/test';
const URL='http://localhost:4174/trade-desk/';
test.use({serviceWorkers:'allow'});
test('build de producción en subcarpeta: carga, sin gancho de pruebas, manifest e íconos',async({page})=>{
 const errors=[],bad=[];page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});
 await page.goto(URL+'index.html');await page.locator('#press').waitFor();
 expect(await page.evaluate(()=>typeof window.__td)).toBe('undefined');
 const man=await page.evaluate(async()=>{const l=document.querySelector('link[rel=manifest]');const r=await fetch(l.href);return {ok:r.ok,j:await r.json()}});
 expect(man.ok).toBe(true);expect(man.j.icons.length).toBeGreaterThan(0);
 expect(await page.evaluate(async()=>(await fetch('icon-512.png')).ok)).toBe(true);
 expect(errors).toEqual([]);expect(bad).toEqual([]);
});
test('funciona sin internet después de la primera visita',async({page,context})=>{
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(URL+'index.html');await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await page.reload();await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const cached=await page.evaluate(async()=>{const ks=await caches.keys();const c=await caches.open(ks[0]);return (await c.keys()).map(r=>new URL(r.url).pathname)});
 expect(cached.some(p=>/\/assets\/main-.*\.js$/.test(p))).toBe(true);expect(cached.some(p=>/\/assets\/game-.*\.js$/.test(p))).toBe(true); /* the game and Phaser */expect(cached).toContain('/trade-desk/fonts/pixelify-sans-latin-500-normal.woff2');
 await context.setOffline(true);await page.reload();await page.locator('#press').click();await page.locator('#play').waitFor();
 expect(await page.locator('#play').isVisible()).toBe(true);expect(errors).toEqual([]);
 await context.setOffline(false);
});
