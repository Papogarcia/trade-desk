/* Fase 3: cinemáticas. Cada escena se reproduce entera, se puede saltar, se avanza con teclado,
   muestra subtítulos y tiene versión con movimiento reducido. Guarda capturas de cada toma. */
import {test,expect} from '@playwright/test';import fs from 'node:fs';import path from 'node:path';
import {openGame,gameWith,baseSlot,enterSlot,root} from '../helpers/game.mjs';
const SCENES=[['intro',{}],['promotion',{}],['fam_sick',{who:'gma'}],['fam_loss',{who:'gma'}],['rent_warning',{}],['outing',{}],['end_good',{}],['end_evicted',{}],['end_alone',{}]];
const advanceAll=async(page,shots)=>{for(let k=0;k<60&&await page.evaluate(()=>window.__td.cinematicPlaying());k++){await page.keyboard.press('Enter');await page.waitForTimeout(120)}};
for(const [id,ctx] of SCENES)test(`cinemática ${id}: se reproduce completa con el teclado`,async({page},ti)=>{
 const e=await openGame(page,{storage:gameWith(baseSlot({famNames:{dog:'Firulais'}}))});await enterSlot(page,0);
 await page.evaluate(([id,ctx])=>window.__td.playCinematic(id,{ctx,onEnd:()=>{window.__cineDone=id;window.__td.go('home')}}),[id,ctx]);
 await expect(page.locator('#cin')).toBeVisible();
 const dir=path.join(root,'docs/fase3/capturas',ti.project.name);fs.mkdirSync(dir,{recursive:true});
 let shot=0,guard=0;
 while(await page.evaluate(()=>window.__td.cinematicPlaying())&&guard++<40){
  await page.waitForTimeout(900);await page.keyboard.press('Enter'); /* completes the typing */
  await page.waitForTimeout(250);if(guard%1===0)await page.screenshot({path:path.join(dir,`${id}-${String(++shot).padStart(2,'0')}.png`)});
  await page.keyboard.press('Enter');await page.waitForTimeout(650)}
 expect(await page.evaluate(()=>window.__cineDone)).toBe(id);expect(e).toEqual([]);
});
test('Esc salta la cinemática y vuelve al juego',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.playCinematic('intro',{onEnd:s=>{window.__skipped=s;window.__td.go('home')}}));await page.waitForTimeout(400);
 await page.keyboard.press('Escape');await page.waitForTimeout(300);expect(await page.evaluate(()=>window.__skipped)).toBe(true);expect(await page.evaluate(()=>window.__td.view)).toBe('home');expect(e).toEqual([]);
});
test('el botón Saltar y el toque también funcionan',async({page},ti)=>{const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.playCinematic('promotion',{onEnd:()=>{window.__done=1;window.__td.go('home')}}));await page.waitForTimeout(400);
 const box=page.locator('#cinBox');if(!!ti.project.use.hasTouch)await box.tap();else await box.click();await page.waitForTimeout(200);
 await page.locator('#cinSkip').click();await page.waitForTimeout(300);expect(await page.evaluate(()=>window.__done)).toBe(1);expect(e).toEqual([]);
});
test('las frases de Juan en inglés llevan subtítulo en español',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.playCinematic('promotion',{}));await page.waitForTimeout(300);await page.keyboard.press('Enter');
 await expect(page.locator('#cinTxt')).toContainText('Twelve days at the booth');await expect(page.locator('#cinSub')).toContainText('Doce días en la caseta');
 await page.keyboard.press('Escape');expect(e).toEqual([]);
});
test('con movimiento reducido: texto completo, sin animación de la ficha y con el dibujo quieto',async({page})=>{
 const e=await openGame(page,{storage:gameWith(baseSlot(),{motion:false})});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.playCinematic('intro',{}));await page.waitForTimeout(200);
 expect(await page.evaluate(()=>document.getElementById('cinTxt').textContent.length)).toBeGreaterThan(50);
 /* two frames of the canvas are identical: nothing moves */
 const a=await page.evaluate(()=>document.getElementById('cinCv').toDataURL());await page.waitForTimeout(400);const b=await page.evaluate(()=>document.getElementById('cinCv').toDataURL());expect(a).toBe(b);
 await page.keyboard.press('Escape');expect(e).toEqual([]);
});
test('las cinemáticas se dibujan a la resolución real de la pantalla (nítidas, sin ampliar)',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.playCinematic('intro',{}));for(let k=0;k<4;k++){await page.keyboard.press('Enter');await page.waitForTimeout(150)}await page.waitForTimeout(900);
 const st=await page.evaluate(()=>{const c=document.getElementById('cinCv'),d=Math.min(2,devicePixelRatio||1);return {w:c.width,h:c.height,want:Math.round(innerWidth*d),wantH:Math.round(innerHeight*d)}});
 expect(st.w).toBe(st.want);expect(st.h).toBe(st.wantH);
 await page.keyboard.press('Escape');expect(e).toEqual([]);
});
test('la presentación de Juan muestra su ficha',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot(),{motion:false})});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.playCinematic('intro',{}));
 const sel=page.viewportSize().width<700?'#cinMini:not([hidden])':'.cin .card';/* phones: the card, in short, inside the text box */
 for(let k=0;k<20&&!(await page.locator(sel).count());k++){await page.keyboard.press('Enter');await page.waitForTimeout(500)}
 await expect(page.locator(sel)).toContainText(/Exigente, pero justo|Exigente pero justo/);await page.keyboard.press('Escape');expect(e).toEqual([]);
});
test('la historia desde la pantalla de título usa la cinemática nueva',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await page.locator('#press').click();await page.locator('[data-tab="learn"]').click();await page.locator('#story').click();await page.waitForTimeout(500);
 expect(await page.evaluate(()=>window.__td.view)).toBe('cinematic');await page.keyboard.press('Escape');await page.waitForTimeout(300);expect(e).toEqual([]);
});

test('el menú está separado por categorías y Esc vuelve al inicio',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 await page.locator('#press').click();
 /* the teacher's panel sits right under Tutorial in the main menu */
 expect(await page.evaluate(()=>{const t=document.querySelector('[data-tab="learn"]');return t&&t.nextElementSibling&&t.nextElementSibling.id})).toBe('teach');
 await expect(page.locator('#teach')).toHaveAttribute('href','./profesor.html');
 for(const [tab,id] of [['learn','#howBtn'],['settings','[data-tab="set:lang"]'],['more','#cred']]){
  await page.locator(`[data-tab="${tab}"]`).click();await expect(page.locator(id)).toBeVisible();await expect(page.locator('#play')).toHaveCount(0);
  await page.keyboard.press('Escape');await expect(page.locator('#play')).toBeVisible()}
 await page.locator('[data-tab="settings"]').click();await page.locator('[data-tab="set:lang"]').click();await page.locator('[data-lang="en"]').click();await expect(page.locator('.mHead h2')).toHaveText('Language');
 await page.keyboard.press('Escape');await expect(page.locator('.mHead h2')).toHaveText('Settings');
 expect(e).toEqual([])});

test('tema claro y oscuro: se cambia en Configuración y se conserva al recargar',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 expect(await page.evaluate(()=>document.documentElement.dataset.theme)).toBe('dark');
 await page.locator('#press').click();await page.locator('[data-tab="settings"]').click();await page.locator('[data-tab="set:theme"]').click();await page.locator('[data-theme-set="light"]').click();
 expect(await page.evaluate(()=>document.documentElement.dataset.theme)).toBe('light');
 expect(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor)).not.toBe('rgb(31, 28, 39)');
 await page.reload();await page.waitForFunction(()=>!!window.__td);expect(await page.evaluate(()=>document.documentElement.dataset.theme)).toBe('light');
 expect(e).toEqual([]);
});
test('las cinemáticas no tienen personaje del jugador',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 const who=await page.evaluate(()=>{const out=new Set();const C=window.__td.CINE||{};for(const [k,v] of Object.entries(C)){const sc=typeof v==='function'?v({who:'gma'}):v;sc.shots.forEach(s=>(s.actors||[]).forEach(a=>out.add(a.char)))}return [...out]});
 expect(who.length).toBeGreaterThan(3);expect(who).not.toContain('you');expect(e).toEqual([]);
});
test('las ventanas se cierran con Esc, con la X y al cambiar de pantalla; los atajos 1–6 cambian de pestaña',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 await page.keyboard.press('?');await expect(page.locator('#layer .modal')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#layer .modal')).toHaveCount(0);
 await page.keyboard.press('3');await expect.poll(()=>page.evaluate(()=>window.__td.view)).toBe('shop');
 await page.keyboard.press('?');await page.locator('#mX').click();await expect(page.locator('#layer .modal')).toHaveCount(0);
 await page.keyboard.press('?');await page.evaluate(()=>window.__td.go('glossary'));await expect(page.locator('#layer .modal')).toHaveCount(0);
 await page.keyboard.press('Escape');await expect.poll(()=>page.evaluate(()=>window.__td.view)).toBe('home');expect(e).toEqual([]);
});
test('una partida nueva sin «Ya he jugado antes» empieza con la cinemática de inicio',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot(),{slots:[null,null]})});
 await page.locator('#press').click();await page.locator('#play').click();await page.locator('[data-new="0"]').click();
 await expect(page.locator('#vetIn')).not.toBeChecked();await page.locator('#nmIn').fill('Sofía');await page.locator('#nf button[type=submit]').click();
 await expect.poll(()=>page.evaluate(()=>window.__td.view)).toBe('cinematic');
 /* then straight to the review with Juan (no stop at the desk) */
 await page.keyboard.press('Escape');await expect.poll(()=>page.evaluate(()=>window.__td.view)).toBe('lesson');expect(e).toEqual([]);
});
test('recorrido de los menús: después del primer día se explica cada pestaña, con ← → y Esc',async({page})=>{await page.addInitScript(()=>{window.__tourTest=true});
 const e=await openGame(page,{storage:gameWith(baseSlot({shifts:1,toured:false}))});await enterSlot(page,0);
 await expect(page.locator('#tourCard')).toBeVisible({timeout:5000});await page.keyboard.press('ArrowRight');await expect(page.locator('#tourCard')).toContainText(/Escritorio|Desk/);
 await page.keyboard.press('ArrowRight');await expect(page.locator('#tourCard')).toContainText(/Guía|Guide/);
 await page.keyboard.press('Escape');await expect(page.locator('#tourLayer')).toHaveCount(0);expect(await page.evaluate(()=>window.__td.S.toured)).toBe(true);
 await page.locator('#helpBtn').click();await expect(page.locator('#layer .modal')).toContainText(/Escritorio|Desk/);expect(e).toEqual([]);
});

/* On a tall phone screen the character card does not cover the picture: its short form goes inside the text
   box, and the live airport is lifted above the box so the city and the apron are seen. */
test('en el celular la ficha de Juan va dentro del cuadro y el aeropuerto queda a la vista',async({page},ti)=>{test.skip(ti.project.name!=='celular','solo en pantallas de celular');
 const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.playCinematic('intro',{}));await page.waitForTimeout(600);
 expect(await page.evaluate(()=>document.getElementById('stage').style.translate)).toMatch(/-\d+px/);
 for(let k=0;k<12&&!(await page.locator('#cinMini:not([hidden])').count());k++){await page.keyboard.press('Enter');await page.waitForTimeout(120);await page.keyboard.press('Enter');await page.waitForTimeout(200)}
 await expect(page.locator('#cinMini')).toContainText('JUAN');await expect(page.locator('.cin .card')).toHaveCount(0);
 expect(await page.evaluate(()=>document.getElementById('stage').style.translate)).toBe('');expect(e).toEqual([]);
});
