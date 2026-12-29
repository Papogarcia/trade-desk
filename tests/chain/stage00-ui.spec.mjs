/* Cadena exportadora · etapa 0 (diagnóstico exportador): recorridos reales en computador y en celular. */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=(s00={},sim='en',lang='es')=>({'tradeDesk.game':JSON.stringify({lang,chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',emailHelp:true,s00:{induct:'2026-12-01',emailHelp:true,...s00}}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).first();if(mob)await el.tap();else await el.click()};
const stepIs=async(page,n)=>expect(page.locator('#dkNarrBox .nCount')).toHaveText(new RegExp('^'+n+'/'),{timeout:6000});
async function openChain(page,go){await go('#press');await go('#chainBtn');await expect(page.locator('.cz h1')).toBeVisible();await expect(page.locator('#mPractice')).toContainText(/etapa 0|stage 0/i)}
const caseInfo=page=>page.evaluate(()=>{const S=window.__td.chainState(),c=S.c;return {c,X:window.__td.s00.expected(c),q:Object.fromEntries([...c.internal,...c.external].map(id=>[id,window.__td.s00.quadOf(id)]))}});
const pane=(page,mob)=>async w=>{if(mob)await page.locator(`.dkSwitch button[data-pane="${w}"]`).tap()};
async function hangUp(page,go){await expect(page.locator('.dkCall')).toBeVisible({timeout:7000});await go('.modal button')}
async function place(page,go,ids,q){for(const id of ids){await go(`[data-fx="${id}"]`);await go(`.dkPop [data-q="${q[id]}"]`)}}

test('primer día de la etapa 0: la inducción explica cada parte, el estudiante hace cada paso y termina con 100',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:''})});await openChain(page,go);
 await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('primer día');await go('#mOk');
 const nx=()=>go('#tNext');
 for(let i=1;i<=4;i++){await stepIs(page,i);await nx()}
 await stepIs(page,5);await go('[data-app="mail"]');await go('[data-mail="brief"]');
 await stepIs(page,6);await expect(page.locator('.dkRead')).toContainText('18,000');await nx();
 const {c,X,q}=await caseInfo(page);expect(X.ready).toBe('yes');expect(c.valid).toBe('ca');
 await stepIs(page,7);await go('[data-obj="folder"]');
 /* a wrong box shows the warning and keeps the step */
 const f0=c.internal[0];await go(`[data-fx="${f0}"]`);await go(`.dkPop [data-q="${q[f0]==='F'?'D':'F'}"]`);await expect(page.locator('.tWarn')).toBeVisible();
 await place(page,go,c.internal,q);
 await stepIs(page,8);await go('[data-obj="clips"]');await place(page,go,c.external,q);
 await stepIs(page,9);await expect(page.locator('.swC.F .swChip').first()).toBeVisible();await nx();
 await stepIs(page,10);await go('[data-app="cap"]');await page.locator('#capI').fill(String(X.free));await go('input[name=capOk][value=yes]');
 await stepIs(page,11);await expect(page.locator('.mkT tr[data-mk]')).toHaveCount(3);await nx();
 await stepIs(page,12);await go(`input[name=q1][value="${c.q1.a}"]`);await go(`input[name=q2][value="${c.q2.ai}"]`);
 await stepIs(page,13);await go('[data-app="strat"]');for(const [i,s] of c.strats.entries())await go(`[data-sq="${i}:${s.k}"]`);
 await stepIs(page,14);await go('[data-app="diag"]');await go('input[name=ready][value=yes]');await go(`input[name=market][value=${c.valid}]`);
 await stepIs(page,15);await go('[data-app="mail"]');await go('[data-mail="brief"]');await go('#mReply');await expect(page.locator('.kRow')).toHaveCount(6);
 for(const k of ['greet','diag','strength','weakness','market','close'])await go(`.kRow[data-row="${k}"] .kOpt >> nth=0`);
 await stepIs(page,16);await go('#tSeal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('#dkNarrBox')).toHaveCount(0);
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s00.induct).toBeTruthy();expect(C.s00.runs.length).toBe(1);expect(C.runs.length).toBe(0);
 expect(await page.evaluate(()=>window.__guideBad||[])).toEqual([]);expect(e).toEqual([])});

test('práctica de la etapa 0: caso completo con errores, cada error trae su regla y su fuente, la solución y el repaso',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2})});await openChain(page,go);
 await go('#mPractice');await hangUp(page,go);
 const {c,X,q}=await caseInfo(page);
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="brief"]');
 await P('desk');await go('[data-obj="folder"]');await place(page,go,c.internal,q);
 /* one external finding on purpose in the wrong box: a good thing outside the company is not a strength */
 await go('[data-obj="clips"]');const bad=c.external[0];await place(page,go,c.external.slice(1),q);await go(`[data-fx="${bad}"]`);await go(`.dkPop [data-q="${q[bad]==='O'?'F':'D'}"]`);
 await P('pc');await go('[data-app="cap"]');await page.locator('#capI').fill(String(X.free));await go(`input[name=capOk][value=${X.enough?'yes':'no'}]`);
 await go('[data-app="mkts"]');await go(`input[name=q1][value="${c.q1.a}"]`);await go(`input[name=q2][value="${c.q2.ai}"]`);
 await go('[data-app="strat"]');for(const [i,s] of c.strats.entries())await go(`[data-sq="${i}:${s.k}"]`);
 await go('[data-app="diag"]');await go(`input[name=ready][value=${X.ready}]`);await go(`input[name=market][value=${c.valid}]`);
 await go('[data-app="mail"]');await go('[data-mail="brief"]');await go('#mReply');for(const k of ['greet','diag','strength','weakness','market','close'])await go(`.kRow[data-row="${k}"] .kOpt >> nth=1`);
 await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('97',{timeout:6000});
 await expect(page.locator('.z-item')).toHaveCount(1);await expect(page.locator('.z-item')).toContainText(/Fuente|Source/);await expect(page.locator('.z-item')).toContainText(/externo|external/i);
 await expect(page.locator('#rcode')).toContainText('TDC1-');
 /* the solution of this same case, then back to the result */
 await go('#czSol');await expect(page.locator('.dkNarr')).toBeVisible();await go('#dNext');await expect(page.locator('.dkNarr .nCount')).toContainText(/2\//);
 await go('#dQuit');await expect(page.locator('.z-score .z-big')).toHaveText('97');
 /* the notebook: the SWOT mistake comes back as a review question */
 await go('#czHub');await go('#czProg');await go('#czReview');await expect(page.locator('.czTop .chip')).toContainText(/DOFA|SWOT/);
 await go('.z-opt[data-o="0"]');await expect(page.locator('#rvN')).toBeVisible();
 expect(e).toEqual([])});

test('la solución de la etapa 0 recorre los 9 pasos, se maneja con teclado y vuelve al menú',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'una vez basta');
 const e=await openGame(page,{storage:store()});await openChain(page,tap(page,false));
 await page.locator('#mDemo').click();await expect(page.locator('.dkNarr')).toBeVisible();await expect(page.locator('.dkNarr .nCount')).toContainText('1/9');
 for(let i=2;i<=9;i++){await page.keyboard.press('ArrowRight');await expect(page.locator('.dkNarr .nCount')).toContainText(i+'/9')}
 await page.keyboard.press('ArrowLeft');await expect(page.locator('.dkNarr .nCount')).toContainText('8/9');
 await page.locator('#dNext').click();await page.locator('#dNext').click();await expect(page.locator('.chHub')).toBeVisible();
 expect(e).toEqual([])});

test('en «todo en español» el encargo, los documentos y el informe están en español',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'una vez basta');
 const e=await openGame(page,{storage:store({idx:3},'es')});await openChain(page,tap(page,false));
 await page.locator('#mPractice').click();await page.locator('.modal button').first().click();
 await page.locator('[data-app="mail"]').click();await page.locator('[data-mail="brief"]').click();await expect(page.locator('.dkRead')).toContainText('Criterios de la junta');
 await page.locator('#mReply').click();await expect(page.locator('.kRow[data-row="greet"]')).toContainText('Estimad');
 await page.locator('[data-obj="folder"]').click();await expect(page.locator('.dkPaper')).toContainText('Ficha de producción');
 await page.locator('[data-app="mkts"]').click();await expect(page.locator('.mkT')).toContainText('Arancel para Colombia hoy');
 expect(e).toEqual([])});

test('la etapa 0 sigue a la etapa 1 en «Jugar la cadena»',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'una vez basta');
 const e=await openGame(page,{storage:store()});await openChain(page,tap(page,false));
 await page.locator('#mChain').click();await page.locator('.modal button').first().click();
 const ans=await page.evaluate(()=>{const S=window.__td.chainState();S.ans=window.__td.s00.perfect(S.c,'en');S.ui.seen.brief=true;return window.__td.s00.expected(S.c)});
 expect(['ca','uk']).toContain(ans.market);await page.evaluate(()=>window.__td.render());await page.locator('#seal').click();
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('body')).toContainText(/pasa a la etapa 1|goes on to stage 1/);
 await page.locator('#czNextSt').click();await expect(page.locator('.dkPlaque .role b')).toContainText(/comercio exterior|Foreign Trade/i,{timeout:6000});
 expect(e).toEqual([])});

test('una partida guardada antes del cambio conserva su avance en la etapa 1 y la etapa 0 empieza de cero',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 // shape of a chain save written before stage 0 existed: no s00, progress of «Antes de exportar» at the top level
 const old={'tradeDesk.game':JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{v:1,name:'Ana',idx:3,induct:'2026-12-01',best:88,lessons:true,runs:[{sc:88},{sc:70},{sc:60}],nb:{rut:2},badges:{}}})};
 const errors=await openGame(page,{storage:old});await openChain(page,go);
 await go('#czProg');await expect(page.locator('.chProg')).toContainText('Etapa 0');await expect(page.locator('.chProg .czStats')).toContainText('Mejor puntaje: 0/100');await go('.modal .btn');
 await go('.czSt[data-st="1"]');await expect(page.locator('#mPractice')).toContainText(/etapa 1/i);
 await go('#czProg');await expect(page.locator('.chProg')).toContainText('Etapa 1');await expect(page.locator('.chProg .czStats')).toContainText('Mejor puntaje: 88/100');await expect(page.locator('.chProg .czStats')).toContainText('Casos: 3');await expect(page.locator('#czReview')).toContainText('(2)');
 await expect(page.locator('#czN')).toHaveValue('Ana');expect(errors).toEqual([])});
