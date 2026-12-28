/* Fase 6: panel del profesor con datos de ejemplo, puntaje sugerido, CSV, exclusión de S.cheat,
   registro de decisiones en el juego, modo demostración e interfaces para el futuro. */
import {test,expect} from '@playwright/test';import fs from 'node:fs';
import {openGame,gameWith,baseSlot,enterSlot,loadFixtures} from '../helpers/game.mjs';
import {summarize,classStats,toCSV,ERROR_LABELS,LESSONS_L1,LESSONS_L2} from '../../src/platform/summary.js';
import {buildResult} from '../../src/platform/results.js';
import {toAgsScore} from '../../src/platform/lti.js';
const desktopOnly=ti=>test.skip(ti.project.name!=='escritorio','no depende del dispositivo');
test('fórmula 60/20/20, pesos configurables y partidas sin datos de decisiones',({},ti)=>{desktopOnly(ti);
 const S={name:'A',lessons:[0,1,2],shifts:5,stats:{decisions:10,correct:8,missed:{hs:2}}};
 expect(summarize(S).score).toBe(Math.round(100*(60*.8+20*.5+20*.5)/100));
 expect(summarize(S,{weights:{accuracy:100,lessons:0,shifts:0}}).score).toBe(80);
 const old=summarize({name:'B',lessons:[0,1,2,3,4,5],shifts:10});expect(old.partial).toBe(true);expect(old.score).toBe(100);
});
test('las partidas con S.cheat no cuentan en la clase ni en el CSV',({},ti)=>{desktopOnly(ti);
 const rows=[summarize({name:'Ana',lessons:[0],shifts:1,stats:{decisions:2,correct:2,missed:{}}}),summarize({name:'Tramposo',cheat:true,lessons:[0,1,2,3,4,5],shifts:9,stats:{decisions:9,correct:9,missed:{}}})];
 const c=classStats(rows);expect(c.students).toBe(1);expect(c.excluded).toBe(1);const csv=toCSV(rows);expect(csv).toContain('Ana');expect(csv).not.toContain('Tramposo');
 expect(csv.split('\n')[0]).toBe('student,class_id,activity_id,score,max_score,accuracy_pct,lessons_done,lessons_total,shifts,minutes,level,top_errors,last_active');
});
test('resultado y nota LTI preparados con los campos acordados',({},ti)=>{desktopOnly(ti);
 const r=buildResult(summarize({name:'A',lessons:[0],shifts:2,stats:{decisions:4,correct:3,missed:{}}}),{userId:'u1',classId:'c1',activityId:'trade-desk'});
 expect(Object.keys(r).slice(0,6)).toEqual(['user_id','class_id','activity_id','score','max_score','completed_at']);
 const a=toAgsScore(r,{ltiUserId:'lti-9'});expect(a).toMatchObject({userId:'lti-9',scoreMaximum:100,gradingProgress:'PendingManual'});
});
test('los textos y totales del panel coinciden con los del juego',async({page},ti)=>{desktopOnly(ti);const e=await openGame(page);
 const g=await page.evaluate(()=>({review:Object.keys(window.__td.REVIEW).sort(),counts:window.__td.lessonCounts()}));
 expect(Object.keys(ERROR_LABELS).sort()).toEqual(g.review);expect([LESSONS_L1,LESSONS_L2]).toEqual(g.counts);expect(e).toEqual([]);
});
test('el juego registra cada decisión para el informe',async({page},ti)=>{desktopOnly(ti);const e=await openGame(page,{seed:3,storage:gameWith(baseSlot())});await enterSlot(page,0);
 const st=await page.evaluate(()=>{const T=window.__td;T.newDay();const s=T.S.cur;s.ev='normal';const c=s.cases[0];s.flags=[];T.decide(c.errors.length?'approve':'reject');return T.S.stats});
 expect(st.decisions).toBe(1);expect(st.correct).toBe(0);expect(Object.values(st.days)[0].d).toBe(1);expect(e).toEqual([]);
});
test('panel del profesor: datos de ejemplo, excluidos, pesos, orden, detalle, idioma y CSV',async({page},ti)=>{const errors=[];page.on('pageerror',x=>errors.push(String(x)));
 await page.goto('profesor.html');await expect(page.locator('.demo')).toContainText('DATOS DE EJEMPLO');
 await expect(page.locator('tbody tr[data-n]')).toHaveCount(17);await expect(page.locator('tr.ex')).toHaveCount(1);
 const first=await page.locator('tbody tr[data-n] .sc').first().textContent();
 await page.locator('[data-w="accuracy"]').fill('0');await page.waitForTimeout(100);
 expect(await page.locator('[data-w="accuracy"]').inputValue()).toBe('0');
 await page.locator('[data-sort="name"]').click();await expect(page.locator('tbody tr[data-n]').first()).toContainText('Ana María');
 await page.locator('tbody tr[data-n]').first().click();await expect(page.locator('.det h3')).toContainText('Ana María');
 if(ti.project.name==='escritorio'){const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('#csv').click()]);const txt=fs.readFileSync(await dl.path(),'utf8');
  expect(txt.split('\n').length).toBe(18);expect(txt).not.toContain('Jhon F.');expect(dl.suggestedFilename()).toContain('datos-de-ejemplo')}
 await page.locator('#lang').click();await expect(page.locator('.demo')).toContainText('SAMPLE DATA');expect(errors).toEqual([]);
});
test('agregar una partida real por código la muestra marcada en el panel',async({page},ti)=>{desktopOnly(ti);const errors=[];page.on('pageerror',x=>errors.push(String(x)));
 const code=loadFixtures().find(f=>f.version==='5ad98b6').data.code;page.on('dialog',d=>d.accept(code));
 await page.goto('profesor.html');await page.locator('#add').click();await expect(page.locator('tbody tr[data-n="Prueba"]')).toContainText('partida real');
 await expect(page.locator('tbody tr[data-n="Prueba"]')).toContainText('*');expect(errors).toEqual([]);
});
test('modo demostración: cinco pasos con una partida temporal que no se guarda',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});
 const before=await page.evaluate(()=>localStorage.getItem('tradeDesk.game'));
 await page.locator('#press').click();await page.locator('[data-tab="learn"]').click();await page.locator('#demo').click();await expect(page.locator('#demoBar')).toContainText('DEMO 1/5');
 expect(await page.evaluate(()=>window.__td.view)).toBe('cinematic');
 await page.locator('#dmNext').click();await page.waitForTimeout(900); /* during the introduction, Next skips it */
 await expect(page.locator('#demoBar')).toContainText('DEMO 2/5');expect(await page.evaluate(()=>window.__td.view)).toBe('shift');
 for(let k=0;k<8&&await page.locator('#mOk').count();k++){await page.locator('#mOk').first().click();await page.waitForTimeout(200)}
 await page.locator('#dmNext').click();await page.waitForTimeout(600);await expect(page.locator('#demoBar')).toContainText('DEMO 3/5');
 expect(await page.evaluate(()=>window.__td.S.cur.kind)).toBe('log');
 for(let k=0;k<8&&await page.locator('#mOk').count();k++){await page.locator('#mOk').first().click();await page.waitForTimeout(200)}
 await page.locator('#dmNext').click();await page.waitForTimeout(600);await expect(page.locator('#demoBar')).toContainText('DEMO 4/5');expect(await page.evaluate(()=>window.__td.view)).toBe('endday');
 const slots=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).slots.map(s=>s&&s.name));expect(slots).toEqual(JSON.parse(before).slots.map(s=>s&&s.name));
 await page.locator('#dmExit').click();await page.waitForTimeout(300);expect(await page.evaluate(()=>window.__td.view)).toBe('title');expect(e).toEqual([]);
});
