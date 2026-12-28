/* Cadena exportadora · etapa 2 (negociación y venta): recorridos reales en computador y en celular.
   Responde con pruebas la sección G de la etapa 2 en docs/RUBRICA-ETAPAS.md (G1, G5, G6 y parte de G2). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=(s02={},sim='en',lang='es',extra={})=>({'tradeDesk.game':JSON.stringify({lang,chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'2026-12-01',...s02},...extra}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).first();if(mob)await el.tap();else await el.click()};
const stepIs=async(page,n)=>expect(page.locator('#dkNarrBox .nCount')).toHaveText(new RegExp('(^| )'+n+'/'),{timeout:6000});
async function openStage2(page,go){await go('#press');await go('#chainBtn');await expect(page.locator('.cz h1')).toBeVisible();await go('.czSt[data-st="2"]');await expect(page.locator('#mPractice')).toContainText(/etapa 2|stage 2/i)}
const X=page=>page.evaluate(()=>{const S=window.__td.chainState();return {c:S.c,X:window.__td.s02.expected(S.c),p:window.__td.s02.perfect(S.c,'en')}});
const pane=(page,mob)=>async w=>{if(mob)await page.locator(`.dkSwitch button[data-pane="${w}"]`).tap()};
const fill=async(page,sel,v)=>{await page.locator(sel).fill(String(v))};

test('primer día de la etapa 2: la inducción explica el puesto, el estudiante hace cada paso y termina con 100',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:''})});await openStage2(page,go);
 await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('primer día');await go('#mOk');
 const nx=()=>go('#tNext');
 await stepIs(page,1);await nx();await stepIs(page,2);await nx();
 await stepIs(page,3);await go('[data-app="mail"]');await go('[data-mail="rfq"]');
 await stepIs(page,4);await expect(page.locator('.dkRead')).toContainText('FOB');await nx();
 const {c,X:x,p}=await X(page);expect(c.product).toBe('gulupa');expect(x.term).toBe('FCA');
 await stepIs(page,5);await go('[data-obj="book"]');
 /* a wrong rule shows the warning and keeps the step */
 await stepIs(page,6);await go('[data-app="sheet"]');await page.locator('#selTerm').selectOption('FOB');await expect(page.locator('.tWarn')).toBeVisible();await page.locator('#selTerm').selectOption('FCA');
 await stepIs(page,7);await fill(page,'#selPlace','Bogotá, El Dorado Airport');
 await stepIs(page,8);await go('[data-obj="notes"]');
 await stepIs(page,9);await go('[data-app="sheet"]');await fill(page,'#in_exw',p.exw);
 await stepIs(page,10);await fill(page,'#in_fca',p.fca.replace('.',','));
 await stepIs(page,11);await go('[data-app="credit"]');await go('input[name=pay][value=oa]');
 await stepIs(page,12);await go('[data-app="mail"]');await go('[data-mail="counter"]');
 await stepIs(page,13);await go('[data-app="nego"]');await fill(page,'#in_maxD',p.maxD);
 await stepIs(page,14);await go('input[name=dec][value=grant]');
 await stepIs(page,15);await fill(page,'#in_tMode','air');await fill(page,'#in_tRule','FCA');await fill(page,'#in_tAsk','FOB');for(const k of ['pos:grant','cond:adv','valid:30'])await go(`[data-km="${k}"]`);
 await stepIs(page,16);await go('[data-app="pi"]');await fill(page,'#in_piQty',p.piQty);await fill(page,'#in_piUnit',p.piUnit);await fill(page,'#in_piTotal',p.piTotal);
 await page.locator('#selPiPay').selectOption('oa');await page.locator('#selPiValid').selectOption(p.piValid);
 await stepIs(page,17);await go('#tSeal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('#dkNarrBox')).toHaveCount(0);
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s02.induct).toBeTruthy();expect(C.s02.runs.length).toBe(1);
 /* guided: no badges, no best score, and the teacher code says it was the induction */
 expect(Object.keys(C.s02.badges||{})).toEqual([]);expect(C.s02.best|0).toBe(0);
 const code=await page.locator('#rcode').textContent();const o=JSON.parse(Buffer.from(code.trim().slice(5).replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('utf8'));expect(o.md).toBe('tour');
 expect(e).toEqual([])});

test('práctica de la etapa 2: caso completo con errores; cada error trae su regla, su fuente y su consecuencia; solución y repaso',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:3})});await openStage2(page,go);
 await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 const {c,X:x,p}=await X(page);
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="rfq"]');await expect(page.locator('#seal')).toBeDisabled();
 await go('[data-app="sheet"]');
 /* the wrong rule on purpose: a sea rule (or EXW) */
 const wrong=c.mode==='air'?'FOB':'EXW';await page.locator('#selTerm').selectOption(wrong);await fill(page,'#selPlace',x.place==='dest'?c.destPlace:c.portName);
 for(const k of ['exw','fca','frt','cpt','cip'])if(await page.locator('#in_'+k).count())await fill(page,'#in_'+k,p[k]);
 await go('[data-app="credit"]');await go(`input[name=pay][value=${p.pay}]`);
 await go('[data-app="mail"]');await go('[data-mail="counter"]');await go('[data-app="nego"]');await fill(page,'#in_maxD',p.maxD);await go(`input[name=dec][value=${p.dec}]`);
 if(p.dec==='partial')await fill(page,'#in_offerD',p.offerD);
 for(const k of ['tMode','tRule','tAsk'])if(await page.locator('#in_'+k).count())await fill(page,'#in_'+k,p.mail[k]);
 for(const [k,v] of Object.entries(p.mail))if(await page.locator(`[data-km="${k}:${v}"]`).count())await go(`[data-km="${k}:${v}"]`);
 await go('[data-app="pi"]');await fill(page,'#in_piQty',p.piQty);await fill(page,'#in_piUnit',p.piUnit);await fill(page,'#in_piTotal',p.piTotal);await page.locator('#selPiPay').selectOption(p.piPay);await page.locator('#selPiValid').selectOption(p.piValid);
 await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('90',{timeout:6000});
 await expect(page.locator('.z-item').first()).toContainText(/Incoterm/);await expect(page.locator('.z-src').first()).toContainText('ICC');
 await expect(page.locator('.z-later')).toContainText(/Et\. 5/);
 await expect(page.locator('#rcode')).toContainText('TDC1-');
 await go('#czSol');await stepIs(page,1);await go('#dQuit');await expect(page.locator('.z-score .z-big')).toHaveText('90');
 await go('#czHub');await go('#czProg');await expect(page.locator('#czReview')).toBeEnabled();await go('#czReview');await expect(page.locator('.z-opt')).toHaveCount(3);
 expect(e).toEqual([])});

test('la solución de la clase de la etapa 2 avanza con las flechas del teclado y se puede salir con Esc',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'teclado');
 const e=await openGame(page,{storage:store()});await openStage2(page,tap(page,false));
 await page.locator('#mDemo').click();await stepIs(page,1);const n=await page.locator('#dkNarrBox .nCount').textContent();const total=+n.split('/')[1];expect(total).toBeGreaterThanOrEqual(9);
 for(let i=2;i<=total;i++){await page.keyboard.press('ArrowRight');await stepIs(page,i)}
 await page.keyboard.press('ArrowLeft');await stepIs(page,total-1);
 await expect(page.locator('.piDoc, #mprev, .kRadio').first()).toBeVisible();
 await page.locator('#dQuit').click();await expect(page.locator('#mPractice')).toBeVisible();expect(e).toEqual([])});

test('con todo en español los correos del comprador y la respuesta están en español',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2},'es','es')});await openStage2(page,go);await go('#mPractice');
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="rfq"]');await expect(page.locator('.dkRead')).toContainText('Queremos cotizar');
 await go('[data-app="credit"]');await go('input[name=pay][value=cia]');await go('[data-app="nego"]');await go('[data-km="pos:reject"]');
 await expect(page.locator('#mprev')).toContainText('Lo sentimos');expect(e).toEqual([])});

test('modo cadena: al terminar la etapa 1 se sigue a la etapa 2 con el producto y el comprador del envío',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:{stage:0,product:'rose',hs:'0603.11.00.00'}})});await openStage2(page,go);
 await go('#mChain');await expect(page.locator('.dkPlaque .chip')).toContainText(/etapa 2 de 9/);
 const {c}=await X(page);expect(c.product).toBe('rose');expect(c.fromStage1).toBe(true);expect(e).toEqual([])});

test('se sale de la inducción y del caso sin perder la partida; el guardado de otras etapas no cambia',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:''})});await openStage2(page,go);await go('#mPractice');await go('#mOk');await stepIs(page,1);
 await page.keyboard.press('Escape');await expect(page.locator('.modal h2')).toContainText(/inducción/);await go('#mOk');await expect(page.locator('#mPractice')).toBeVisible({timeout:6000});
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s00.induct).toBe('2026-12-01');expect(e).toEqual([])});

test('la guía del cargo de la etapa 2 tiene sus pestañas, la tabla de Incoterms con fuente y las lecciones',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store()});await openStage2(page,go);await go('#czLessons');
 await expect(page.locator('.gwrap h1')).toContainText(/ejecutivo de ventas internacionales/i);await expect(page.locator('.gnav a')).toHaveCount(6);
 await expect(page.locator('#g-data')).toContainText('ICC');await go('[data-les="1"]');await expect(page.locator('.z-lesson h2')).toContainText('Incoterms');expect(e).toEqual([])});

test('la etapa 2 abre con su cinemática una sola vez (oficina de ventas, Juan en inglés, sin personaje del jugador) y se puede saltar',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const st=store();const g=JSON.parse(st['tradeDesk.game']);delete g.chain.s02.cine;st['tradeDesk.game']=JSON.stringify(g);
 const e=await openGame(page,{storage:st});await openStage2(page,go);await go('#mPractice');
 await expect(page.locator('#cin')).toBeVisible();await expect(page.locator('#cinTxt')).toContainText(/empresa|company/i,{timeout:8000});
 await go('#cinNext');await go('#cinNext');await go('#cinNext');await go('#cinNext');
 await expect(page.locator('#cinWho')).toContainText(/Juan/,{timeout:8000});
 await go('#cinSkip');await expect(page.locator('.dkTray').first()).toBeVisible({timeout:8000});
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02);expect(C.cine).toBeTruthy();
 /* the second case goes straight to the desk */
 await page.reload();await page.waitForFunction(()=>!!window.__td);await openStage2(page,go);await go('#mPractice');
 await expect(page.locator('.dkTray').first()).toBeVisible({timeout:8000});await expect(page.locator('#cinTxt')).toHaveCount(0);expect(e).toEqual([])});

test('guardado a mitad del caso: al recargar la página se sigue donde iba, con lo escrito; al sellar el guardado se borra',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store()});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 const {c,p}=await X(page);await P('pc');await go('[data-app="mail"]');await go('[data-mail="rfq"]');await go('[data-app="sheet"]');
 await page.locator('#selTerm').selectOption(p.term);await fill(page,'#in_exw',p.exw);await page.waitForTimeout(700);
 await page.reload();await page.waitForFunction(()=>!!window.__td);await openStage2(page,go);await go('#mPractice');
 await expect(page.locator('#mOk')).toBeVisible();await go('#mOk');
 const S=await page.evaluate(()=>{const S=window.__td.chainState();return {ref:S.c.ref,exw:S.ans.exw,term:S.ans.term,rfq:!!S.ui.seen.rfq}});
 expect(S.ref).toBe(c.ref);expect(S.exw).toBe(p.exw);expect(S.term).toBe(p.term);expect(S.rfq).toBe(true);
 await page.evaluate(()=>{const S=window.__td.chainState();Object.assign(S.ans,window.__td.s02.perfect(S.c,'en'));S.ui.seen.counter=true});
 await P('pc');await go('[data-app="pi"]');await go('#seal');await expect(page.locator('.z-score .z-big')).toBeVisible({timeout:6000});
 const w=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02.wip);expect(w).toBeFalsy();expect(e).toEqual([])});

test('dos pestañas: cuando la otra guarda, esta deja de guardar y pide recargar (no borra el progreso nuevo)',async({page,context},ti)=>{test.skip(!!ti.project.use.hasTouch,'una vez basta');
 const e=await openGame(page,{storage:store()});const b=await context.newPage();await b.goto(page.url());await b.waitForFunction(()=>!!window.__td);
 await b.evaluate(()=>{const g=JSON.parse(localStorage.getItem('tradeDesk.game'));g.chain.s02.best=77;localStorage.setItem('tradeDesk.game',JSON.stringify(g))});
 await expect(page.locator('#staleG')).toBeVisible();
 await page.evaluate(()=>window.__td&&window.__td.saveNow&&window.__td.saveNow());
 const best=await b.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02.best);expect(best).toBe(77);
 await page.locator('#staleReload').click();await page.waitForFunction(()=>!!window.__td);expect(e).toEqual([])});

test('teclado: Escape mientras se escribe solo sale de la casilla y conserva lo escrito; tras escoger, el foco sigue en el control',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'teclado');const go=tap(page,false);
 const e=await openGame(page,{storage:store()});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 await go('[data-app="sheet"]');await page.locator('#in_exw').focus();await page.keyboard.type('12');await page.keyboard.press('Escape');/* FALLAS 59: Escape while typing only leaves the field and keeps what was typed */await expect(page.locator('.modal')).toHaveCount(0);await expect(page.locator('#in_exw')).toHaveValue(/12/);await expect(page.locator('#in_exw')).not.toBeFocused();
 await page.keyboard.press('Enter');await expect(page.locator('.modal')).toHaveCount(0);await expect(page.locator('.dkTray')).toBeVisible();
 await go('[data-app="credit"]');await page.locator('input[name=pay][value=lc]').focus();await page.keyboard.press('Space');
 await expect.poll(()=>page.evaluate(()=>document.activeElement&&document.activeElement.getAttribute('value'))).toBe('lc');expect(e).toEqual([])});
