/* Kit común de las etapas 2 a 9: guardado, relevo por etapa, botón Atrás, cursor y código del profesor.
   Sale de los sabotajes de las etapas 3 y 4 (docs/sabotaje/ETAPA-3-RONDA-1.md y ETAPA-4-RONDA-1.md). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
import {keepHandoff} from '../../src/chain/kit/inherit.js';import {wipOf,putWip,dropWip} from '../../src/chain/kit/wip.js';
import {readResultCode} from '../../src/chain/stage0/grade.js';import {resultCode} from '../../src/chain/kit/code.js';
const store=(chain={},s06={})=>({'tradeDesk.game':JSON.stringify({lang:'es',chainSim:'es',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s06:{induct:'2026-12-01',cine:'2026-12-01',...s06},...chain}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).locator('visible=true').first();if(mob)await el.tap();else await el.click()};
const open=async(page,go,n=6)=>{await go('#press');await go('#chainBtn');await go(`.czSt[data-st="${n}"]`)};
const S4={s04:{induct:'2026-12-01',cine:'2026-12-01'}};
const desk=page=>expect(page.locator('.dkRoom')).toBeVisible();
const ref=page=>page.evaluate(()=>window.__td.chainState().c.ref);
const saved=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s06);
const leave=async(page,go)=>{await page.waitForTimeout(700);await go('#czBk');await go('#mOk');await expect(page.locator('#mPractice')).toBeVisible()};
const enc=o=>'TDC1-'+Buffer.from(JSON.stringify(o)).toString('base64url');

test('lógica: cada etapa conserva su relevo y volver a cerrar una descarta lo posterior',()=>{const C={};
 keepHandoff(C,1,{a:1});keepHandoff(C,2,{a:2});keepHandoff(C,3,{a:3});expect(C.handoffs).toEqual({1:{a:1},2:{a:2},3:{a:3}});
 keepHandoff(C,2,{a:9});expect(C.handoffs).toEqual({1:{a:1},2:{a:9}});C.handoffs=[1];keepHandoff(C,4,{a:4});expect(C.handoffs).toEqual({4:{a:4}})});
test('lógica: un caso a medias por modo; se lee el formato viejo y lo dañado se ignora',()=>{const c={ref:'x'},D={wip:{mode:'chain',c}};
 expect(wipOf(D,'chain').c.ref).toBe('x');expect(wipOf(D,'practice')).toBe(null);putWip(D,{mode:'practice',c:{ref:'p'}});expect(wipOf(D,'chain').c.ref).toBe('x');expect(wipOf(D,'practice').c.ref).toBe('p');
 putWip(D,{mode:'chain',c:{ref:'n'}});expect(D.wip).toBeUndefined();dropWip(D,'chain');expect(wipOf(D,'chain')).toBe(null);expect(wipOf(D,'practice')).not.toBe(null);
 for(const bad of [{},[],null,'x',{mode:'chain'},{mode:'chain',c:{}},{mode:'chain',c:[]}])expect(wipOf({wip:bad},'chain')).toBe(null)});
test('lógica: el código del profesor solo deja pasar datos válidos',()=>{const ok={k:'tdc',v:2,st:'d4',n:'Ana',sc:84,p:{inv:30},m:['port'],pr:'rose',d:'2026-12-29',s:60};
 expect(readResultCode(enc(ok))).toMatchObject({sc:84,p:{inv:30},m:['port']});
 for(const x of [{p:{inv:'<img src=x>'}},{sc:'<b>'},{sc:9999},{sc:-1},{p:{inv:-5}},{p:[1]},{m:'layer'},{st:'d99'},{st:'<i>'},{p:{'<b>':1}}])expect(readResultCode(enc({...ok,...x})),JSON.stringify(x)).toBe(null);
 expect(readResultCode(resultCode('d6','Ana',{}, {score:100,parts:{docs:10},miss:[]},'2026-12-29',5,'rose')).sc).toBe(100)});

test('cerrar «¿Sigues donde ibas?» no pierde el caso, y práctica y cadena guardan cada una el suyo',async({page},ti)=>{const go=tap(page,!!ti.project.use.hasTouch);
 const e=await openGame(page,{storage:store()});await open(page,go);await go('#mPractice');await desk(page);const r1=await ref(page);await leave(page,go);
 await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('Sigues donde ibas');await page.keyboard.press('Escape');await expect(page.locator('.modal')).toHaveCount(0);
 await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('Sigues donde ibas');await go('#mX');
 await go('#mChain');await desk(page);const r2=await ref(page);await leave(page,go);
 const w=(await saved(page)).wips;expect(w.practice.c.ref).toBe(r1);expect(w.chain.c.ref).toBe(r2);
 await go('#mPractice');await expect(page.locator('.modal')).toContainText(r1);await go('#mOk');await desk(page);expect(await ref(page)).toBe(r1);expect(e).toEqual([])});
test('un caso guardado dañado avisa y deja empezar otro',async({page},ti)=>{const go=tap(page,!!ti.project.use.hasTouch);
 await openGame(page,{storage:store({},{wip:{mode:'practice',c:{ref:'ROTO'},ans:{},ui:{app:'noexiste'}},runs:[null]})});await open(page,go);await go('#mPractice');await go('#mOk');
 await expect(page.locator('.toast')).toContainText('dañado');await go('#mPractice');await desk(page)});
test('Atrás del navegador pregunta en el escritorio y no saca del juego',async({page},ti)=>{const go=tap(page,!!ti.project.use.hasTouch);
 await openGame(page,{storage:store()});await open(page,go);await go('#mPractice');await desk(page);
 await page.evaluate(()=>history.back());await expect(page.locator('.modal h2')).toContainText('Salir de este caso');await page.evaluate(()=>history.back());await expect(page.locator('.modal')).toHaveCount(0);await desk(page);
 await page.evaluate(()=>history.back());await go('#mOk');await expect(page.locator('#mPractice')).toBeVisible()});
test('almacenamiento lleno: avisa una vez y el menú de salir no promete que guardó',async({page},ti)=>{const go=tap(page,!!ti.project.use.hasTouch);
 await openGame(page,{storage:store()});await open(page,go);await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('x','QuotaExceededError')}});
 await go('#mPractice');await desk(page);await expect(page.locator('#noSave')).toContainText('no está guardando');await go('#noSave button');await page.waitForTimeout(500);await go('#czBk');await expect(page.locator('.modal')).toContainText('este caso se pierde')});
test('al redibujar, el cursor sigue donde estaba',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'mismo código en los dos');const go=tap(page,false);
 await openGame(page,{storage:store(S4)});await open(page,go,4);await go('#mPractice');await desk(page);
 for(const a of await page.locator('[data-app]').evaluateAll(x=>x.map(b=>b.dataset.app))){await go(`[data-app="${a}"]`);const f=page.locator('.dkWin input[id]:not([type=checkbox]):not([type=radio]):enabled').first();if(!await f.count())continue;
  await f.click();await page.keyboard.type('1');await page.evaluate(()=>window.__td.render());await page.keyboard.type('2');await expect(f).toHaveValue('12');await page.keyboard.press('Backspace');await expect(f).toHaveValue('1');return}
 throw new Error('sin casillas')});
test('el último resultado y su código quedan en Progreso después de recargar',async({page},ti)=>{const go=tap(page,!!ti.project.use.hasTouch);
 await openGame(page,{storage:store(S4)});await open(page,go,4);await go('#mPractice');await desk(page);
 await page.evaluate(()=>{const S=window.__td.chainState();S.ans=window.__td.s04.perfect(S.c);for(const k of ['buyer','ops','fwd','agency','app:review','rvDex','rvAwb'])S.ui.seen[k]=true;S.ans.sent=true;S.ans.midOn=true;window.__td.render()});await expect(page.locator('#seal')).toBeEnabled();await go('#seal');await expect(page.locator('#rcode')).toBeVisible({timeout:8000});const code=await page.locator('#rcode').textContent();
 await page.reload();await page.waitForFunction(()=>window.__td);await open(page,go,4);await go('#czProg');await expect(page.locator('#czLastCode')).toHaveText(code)});
test('panel del profesor: un código manipulado no entra y uno repetido se rechaza',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'solo escritorio');
 const good=enc({k:'tdc',v:2,st:'d4',n:'<b>Ana</b>',sc:84,p:{inv:30},m:[],pr:'rose',d:'2026-12-29',s:60}),bad=enc({k:'tdc',v:2,st:'d4',n:'x',sc:84,p:{inv:'<img src=x onerror="window.__pwn=1">'},m:[]});
 let next=bad;const msgs=[];page.on('dialog',d=>{if(d.type()==='prompt')d.accept(next);else{msgs.push(d.message());d.accept()}});
 await page.goto('profesor.html');await page.locator('#addC').click();await page.waitForTimeout(300);expect(await page.evaluate(()=>window.__pwn)).toBeUndefined();expect(msgs[0]).toContain('No se pudo leer');
 next=good;await page.locator('#addC').click();await expect(page.locator('#chainSec')).toContainText('<b>Ana</b>');await page.locator('#addC').click();await page.waitForTimeout(200);expect(msgs[1]).toContain('ya está en la lista')});
