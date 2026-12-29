/* Informe «Trade Desk: informe de correcciones y referencias» (28 dic. 2026): correcciones 2 a 6 y 8 del nivel 1 y 2. */
import {test,expect} from '@playwright/test';import fs from 'node:fs';import path from 'node:path';
import {openGame,gameWith,baseSlot,enterSlot,root} from '../helpers/game.mjs';
const src=f=>fs.readFileSync(path.join(root,f),'utf8');
const REAL=['0603.11.00.00','0603.12.90.00','0603.14.10.00','0603.19.90.10'];
test('todo código de 10 dígitos de los casos del nivel 1 existe en el Arancel, también el equivocado y las opciones de corrección',async({page},ti)=>{
 test.skip(ti.project.name!=='escritorio','no depende del tamaño de pantalla');
 const e=await openGame(page,{seed:77,storage:gameWith(baseSlot()),classic:true});
 const r=await page.evaluate(()=>{const T=window.__td,codes={},wrong={};for(let n=0;n<900;n++){T.S=T.fixSlot(Object.assign(T.blank(),{day:4,seed:5}));const c=T.makeCase(4,n%3===0,false);for(const m of JSON.stringify(c).match(/\d{4}\.\d\d\.\d\d\.\d\d/g)||[])codes[m]=1;if(c.d['dex.hs']!==c.p.hs10){wrong[c.d['dex.hs']]=1}}return {codes:Object.keys(codes).sort(),wrong:Object.keys(wrong)}});
 expect(r.codes).toEqual(REAL);expect(r.wrong.length).toBeGreaterThan(1);expect(e).toEqual([])});
test('la guía explica SAE → DEX, el documento de la mesa es un borrador para la DIAN y el seguro CIP lleva su nota',async({page})=>{
 const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page);await page.evaluate(()=>window.__td.go('guide'));
 const t=page.locator('.gwrap');await expect(t).toContainText('la agencia de aduanas presenta ante la DIAN la solicitud de autorización de embarque (SAE)');await expect(t).toContainText('Borrador para la DIAN (SAE → DEX)');await expect(t).not.toContainText('antes de que la mercancía salga de Colombia');
 await expect(t).toContainText('el 110 % se aplica al precio del contrato');await expect(t).toContainText('11.774,96');expect(e).toEqual([])});
test('una sola cifra para el ejemplo del seguro CIP y fuentes vigentes',()=>{
 const all=['src/data/trade.js','src/ui/views/interview.js','src/ui/views/guide.js','src/ui/views/review.js'].map(src).join('\n');
 expect(all).not.toMatch(/51[.,]62|11[.,]775/);expect(all).not.toMatch(/chapter 12|capítulo 12/);expect(all).not.toMatch(/lista de empaque son documentos soporte/);expect(all).toContain('art. 349');
 expect(Math.round((7523.38+4200)*1.1*.004*100)/100).toBe(51.58);expect(Math.round((7523.38+4200+51.58)*100)/100).toBe(11774.96)});
