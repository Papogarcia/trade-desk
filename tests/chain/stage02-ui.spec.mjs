/* Cadena exportadora · etapa 2 (negociación y venta): recorridos reales en computador y en celular.
   Responde con pruebas la sección G de la etapa 2 en docs/RUBRICA-ETAPAS.md (G1, G5, G6 y parte de G2). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
import {genCase2} from '../../src/chain/stage02/cases.js';
import {perfect2} from '../../src/chain/stage02/grade.js';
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
 await stepIs(page,12);await go('[data-app="mail"]');/* with another mail open, the way back to the inbox is lit */const lit=()=>page.evaluate(()=>[window.__td.chainState().tour.tg,getComputedStyle(document.getElementById('dkHole')).display!=='none']);
 await page.evaluate(()=>{window.__td.chainState().ui.mail='rfq';window.__td.render()});await expect.poll(lit).toEqual(['#mBack',true]);await go('#mBack');await expect.poll(lit).toEqual(['.dkMail[data-mail="counter"]',true]);await go('[data-mail="counter"]');
 await stepIs(page,13);await go('[data-app="nego"]');await go('input[name=cls][value=counter]');
 await stepIs(page,14);await fill(page,'#in_maxD',p.maxD);
 await stepIs(page,15);await go('input[name=dec][value=grant]');
 await stepIs(page,16);await fill(page,'#in_lead',p.mail.lead);await fill(page,'#in_tMode','air');await fill(page,'#in_tRule','FCA');await fill(page,'#in_tAsk','FOB');for(const k of ['oDec','oPct','oCond','oFig'])await fill(page,'#in_'+k,p.mail[k]);for(const k of ['reason:right','tone:polite','pos:grant','cond:vol','valid:30'])await go(`[data-km="${k}"]`);
 await stepIs(page,17);await go('[data-app="pi"]');await fill(page,'#in_piLead',p.piLead);await fill(page,'#in_piQty',p.piQty);await fill(page,'#in_piUnit',p.piUnit);await fill(page,'#in_piTotal',p.piTotal);
 await page.locator('#selPiPay').selectOption('oa');await page.locator('#selPiValid').selectOption(p.piValid);
 await stepIs(page,18);await go('#tSeal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('#dkNarrBox')).toHaveCount(0);
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s02.induct).toBeTruthy();expect(C.s02.runs.length).toBe(1);
 /* guided: no badges, no best score, and the teacher code says it was the induction */
 expect(Object.keys(C.s02.badges||{})).toEqual([]);expect(C.s02.best|0).toBe(0);
 const code=await page.locator('#rcode').textContent();const o=JSON.parse(Buffer.from(code.trim().slice(5).replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('utf8'));expect(o.md).toBe('tour');
 expect(await page.evaluate(()=>window.__guideBad||[])).toEqual([]);expect(e).toEqual([])});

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
 await go('[data-app="mail"]');await go('[data-mail="counter"]');await go('[data-app="nego"]');await go('input[name=cls][value=counter]');await fill(page,'#in_maxD',p.maxD);await go(`input[name=dec][value=${p.dec}]`);
 if(p.dec==='partial')await fill(page,'#in_offerD',p.offerD);
 for(const k of ['tMode','tRule','tAsk','lead','oDec','oPct','oCond','oFig'])if(await page.locator('#in_'+k).count())await fill(page,'#in_'+k,p.mail[k]);
 for(const [k,v] of Object.entries(p.mail))if(await page.locator(`[data-km="${k}:${v}"]`).count())await go(`[data-km="${k}:${v}"]`);
 await go('[data-app="pi"]');await fill(page,'#in_piQty',p.piQty);await fill(page,'#in_piUnit',p.piUnit);await fill(page,'#in_piTotal',p.piTotal);await fill(page,'#in_piLead',p.piLead);await page.locator('#selPiPay').selectOption(p.piPay);await page.locator('#selPiValid').selectOption(p.piValid);
 await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('91',{timeout:6000});
 await expect(page.locator('.z-item').first()).toContainText(/Incoterm/);await expect(page.locator('.z-src').first()).toContainText('ICC');
 await expect(page.locator('.z-later')).toContainText(/Et\. 5/);
 await expect(page.locator('#rcode')).toContainText('TDC1-');
 await go('#czSol');await stepIs(page,1);await go('#dQuit');await expect(page.locator('.z-score .z-big')).toHaveText('91');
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
 /* the case left half done may have been saved: then the game asks whether to go on with it */
 await expect(page.locator('.dkTray,#layer .modal').first()).toBeVisible({timeout:8000});if(await page.locator('#layer .modal #mOk').isVisible())await go('#mOk');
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

test('hoja viva y tarifa nueva: los totales salen de lo escrito, llega el correo del agente de carga, nada se borra y los renglones quedan marcados',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:1})});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 const {c}=await X(page);expect(c.upd.k).toBe('rate');await P('pc');await go('[data-app="sheet"]');
 await fill(page,'#in_exw','1000');await fill(page,'#in_fca','1200');await expect(page.locator('#liveBox')).toContainText('200,00');await expect(page.locator('#updBox')).toHaveCount(0);
 await fill(page,'#in_frt','500');await page.locator('#in_frt').blur();
 await expect(page.locator('#updBox')).toBeVisible();await expect(page.locator('#in_exw')).toHaveValue('1000');await expect(page.locator('#in_frt')).toHaveValue('500');
 await expect(page.locator('.qsRow.dep')).toHaveCount(2);await expect(page.locator('#liveBox')).toContainText((500/c.rate).toFixed(2).replace('.',','));
 await go('[data-app="mail"]');await go('[data-mail="upd"]');await expect(page.locator('.dkRead')).toContainText(c.rate.toFixed(2));expect(e).toEqual([])});

test('escritorio comercial con sus objetos; la calculadora calcula; las formas de pago no van ordenadas por riesgo; nada se sale de la pantalla',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store()});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 for(const k of ['samples','calc','folder','cards']){await go(`[data-obj="${k}"]`);await expect(page.locator('.dkDesk .dkPaper h3')).toBeVisible()}
 await go('[data-obj="calc"]');for(const k of ['8','÷','4','+','1','='])await go(`[data-cal="${k}"]`);await expect(page.locator('#calcIn')).toHaveValue('3');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(e).toEqual([])});

test('modo mixto: la proforma en inglés no trae piezas en español fuera de las traducciones de apoyo, y muestra el plazo',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2},'en','es')});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 await page.evaluate(()=>{const S=window.__td.chainState();Object.assign(S.ans,window.__td.s02.perfect(S.c,'en'))});await P('pc');await go('[data-app="pi"]');
 const t=await page.evaluate(()=>{const d=document.querySelector('.piDoc').cloneNode(true);d.querySelectorAll('.trS').forEach(x=>x.remove());return d.textContent});
 expect(t).not.toMatch(/\b(días|desde|sujeta|cajas|cartones|de la Hoja|de tu respuesta|por avión|Comprador|Plazo)\b/);expect(t).toContain('days from order confirmation');expect(t).toContain('subject to final confirmation');expect(e).toEqual([])});

test('cadena: conceder bajo el margen muestra la utilidad y la etapa 3 arranca con el error a cuestas',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:{stage:0,product:'rose',boxes:40,hs:'0603.11.00.00',tariffChecked:false},pendingLater:[{from:1,k:'tariff',st:2,t:['x','x']}],s03:{induct:'2026-12-01',cine:'2026-12-01'}})});await openStage2(page,go);
 await go('#mChain');await expect(page.locator('#kInh')).toContainText(/arancel/);const {c}=await X(page);expect(c.counter.kind).toBe('above');
 await page.evaluate(()=>{const S=window.__td.chainState();Object.assign(S.ans,window.__td.s02.perfect(S.c,'en'),{dec:'accept'});S.ui.seen.counter=S.ui.seen.rfq=true});await P('pc');await go('[data-app="pi"]');await go('#seal');
 await expect(page.locator('#outProfit')).toBeVisible({timeout:6000});await expect(page.locator('.z-later').first()).toContainText(/Et\. 8/);
 await go('#czNextSt');await expect(page.locator('.dkRoom[data-stage="3"]')).toBeVisible({timeout:8000});expect(e).toEqual([])});

test('notas sin ligaduras, hoja viva por renglón, calculadora con miles y mercado de la etapa 0',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:1})});await openStage2(page,go);await go('#mPractice');
 await go('[data-obj="notes"]');expect(await page.locator('.notes').evaluate(n=>getComputedStyle(n).fontVariantLigatures)).toBe('none');await expect(page.locator('.notes')).not.toContainText(/cargo mínimo|minimum charge/);
 await P('desk');await go('[data-obj="calc"]');await fill(page,'#calcIn','3.320,00÷0,75');await go('[data-cal="="]');await expect(page.locator('#calcIn')).toHaveValue(/^4426\.66/);
 await P('pc');await go('[data-app="sheet"]');await fill(page,'#in_exw','1000');await fill(page,'#in_fca','1500');await fill(page,'#in_frt','500');await fill(page,'#in_cpt','2000');
 const sug=async k=>{const t=await page.locator('#own_'+k+' b').textContent();return +t.replace(/\./g,'').replace(',','.')};
 const c1=await sug('cpt');await fill(page,'#in_frt','900');expect(await sug('cpt')).toBeCloseTo(c1+400,2);await expect(page.locator('#in_cpt')).toHaveValue('2000');
 expect(e).toEqual([])});

test('respuesta grosera y razón equivocada: el resultado cita la frase, da la correcta y no dice «excelente»',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:3})});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 await page.evaluate(()=>{const S=window.__td.chainState(),p=window.__td.s02.perfect(S.c,'en');p.mail.tone='blunt';p.mail.reason='price';S.ans={...S.ans,...p,placeTxt:null,upd:true};S.ui.seen.rfq=S.ui.seen.counter=true});
 await P('pc');await go('[data-app="mail"]');await go('[data-app="pi"]');await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score h2')).toContainText(/error grave/);await expect(page.locator('#outRes')).toContainText(/grosera/);
 const it=page.locator('.z-item',{hasText:'No tenemos'}).or(page.locator('.z-item',{hasText:'We have no time'}));await expect(it.first()).toContainText(/Correcta:/);await expect(it.first()).toContainText(/Thank you for your reply/);
 expect(e).toEqual([])});

test('evaluación ronda 4: FOB en contenedor explica el contenedor, el resultado trae una frase modelo y las notas dicen 0,5 kg en letra clara',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2})});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 const set=(mode,own)=>page.evaluate(([mode,own])=>{const S=window.__td.chainState(),c=S.c;Object.assign(c,mode==='sea'?{mode,port:'ctg',portName:'Cartagena (Colombia)',destPlace:'Port Everglades',ctr:20,thc:200,rate:1800,upd:null}:{mode,port:'bog',portName:'Bogotá, El Dorado Airport (BOG)',destPlace:'Miami (MIA)',rate:2.1,upd:null});
  S.ans=window.__td.s02.perfect(c,'en');if(own){S.ans.term='FOB';S.ans.mail.oDec=own;S.ui.seen.rfq=S.ui.seen.counter=true}window.__td.render()},[mode,own]);
 await set('air');await P('desk');await go('[data-obj="notes"]');await expect(page.locator('.notes b',{hasText:'0,5 kg'})).toBeVisible();
 await set('sea','give the discount, thieves');
 await go('#seal');const res=page.locator('.z-items');await expect(res).toContainText('contenedor',{timeout:6000});await expect(res).not.toContainText('La carga aérea se cotiza');await expect(res).toContainText('Tu frase insulta');
 await expect(page.locator('#modelOwn')).toContainText('%');expect(e).toEqual([])});

const ready=async(page,go,P,idx,mut,sim='en')=>{await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 await page.evaluate(([mut,sim])=>{const S=window.__td.chainState();S.ans={...S.ans,...window.__td.s02.perfect(S.c,sim),placeTxt:null,upd:true,elang:sim};S.ui.seen.rfq=S.ui.seen.counter=S.ui.seen.upd=true;for(const k of mut.clear||[])S.ans.mail[k]='';if(mut.own!=null)S.ans.mail.own=mut.own;S.ui.app='nego';window.__td.render()},[mut,sim]);await P('pc')};
const wide=page=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);

for(const [name,sim] of [['correo en inglés','en'],['correo en español','es']])test('frase con huecos ('+name+'): se escribe, sale en el correo, cabe a 390 px y el resultado dice qué hueco falló',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 if(mob)await page.setViewportSize({width:390,height:844});const S4=['oDec','oPct','oCond','oFig'];
 const e=await openGame(page,{storage:store({idx:0},sim,'es')});await ready(page,go,P,0,{clear:S4},sim);const p=await page.evaluate(s=>window.__td.s02.perfect(window.__td.chainState().c,s),sim);
 await expect(page.locator('.ownIn')).toHaveCount(4);for(const k of S4)await fill(page,'#in_'+k,p.mail[k]);
 await expect(page.locator('#mprev')).toContainText(p.mail.oDec);await expect(page.locator('#mprev')).toContainText(p.mail.oCond);expect(await wide(page)).toBeLessThanOrEqual(0);
 for(const k of S4){const b=await page.locator('#in_'+k).boundingBox();expect(b.x).toBeGreaterThanOrEqual(0);expect(b.x+b.width).toBeLessThanOrEqual(page.viewportSize().width)}
 const bad=sim==='es'?'subimos el precio':'raise the price';await fill(page,'#in_oDec',bad);await fill(page,'#in_oFig',p.mail.oPct+' %');
 await go('#seal');await expect(page.locator('.z-score .z-big')).toHaveText('99',{timeout:6000});await expect(page.locator('.ownFix li')).toHaveCount(2);
 await expect(page.locator('.ownFix [data-slot=oDec]')).toContainText(bad);await expect(page.locator('.ownFix [data-slot=oDec]')).toContainText(p.mail.oDec);await expect(page.locator('.ownFix [data-slot=oFig]')).toContainText('otro hueco');
 await expect(page.locator('#modelOwn')).toContainText(p.mail.oCond);expect(await wide(page)).toBeLessThanOrEqual(0);expect(e).toEqual([])});

test('partida guardada con la frase libre vieja: se ve, se puede sellar y no se rompe',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:0})});await ready(page,go,P,0,{clear:['oDec','oPct','oCond','oFig'],own:'We give it if you order again.'});
 await expect(page.locator('#oldOwn')).toContainText('order again');await expect(page.locator('#mprev')).toContainText('order again');await go('#seal');await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});expect(e).toEqual([])});

test('cascada de precios en pantalla: el flete sube CPT y CIP; el EXW baja los tres; lo escrito no se borra',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 if(mob)await page.setViewportSize({width:390,height:844});
 const e=await openGame(page,{storage:store({idx:2})});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();await page.evaluate(()=>{const S=window.__td.chainState();S.ans.upd=true;S.ui.seen.rfq=true});await P('pc');await go('[data-app="sheet"]');
 for(const [k,v] of [['exw','5000'],['fca','5400'],['frt','500'],['cpt','5900'],['cip','5930']])await fill(page,'#in_'+k,v);
 const sug=async()=>{const o={};for(const k of ['fca','cpt','cip'])o[k]=+(await page.locator('#own_'+k+' b').textContent()).replace(/\./g,'').replace(',','.');return o};
 const x=await sug();await fill(page,'#in_frt','900');const y=await sug();expect(y.fca).toBe(x.fca);expect(y.cpt).toBeCloseTo(x.cpt+400,2);expect(y.cip).toBeGreaterThan(x.cip+399);
 await fill(page,'#in_exw','100');const z=await sug();for(const k of ['fca','cpt','cip'])expect(z[k]).toBeCloseTo(y[k]-4900,-2);for(const k of ['fca','cpt','cip'])expect(z[k]).toBeLessThan(y[k]);
 await expect(page.locator('#in_cip')).toHaveValue('5930');await expect(page.locator('#in_cpt')).toHaveValue('5900');expect(e).toEqual([])});

test('modo cadena: la nota del mercado dice por qué el pedido va a Miami y da el arancel de EE. UU. de los datos',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:{stage:0,product:'rose',boxes:40,hs:'0603.11.00.00',market0:'uk'}})});await openStage2(page,go);await go('#mChain');await P('pc');await go('[data-app="sheet"]');
 const n=page.locator('#mktNote');await expect(n).toContainText('Reino Unido');await expect(n).toContainText('etapa 1');await expect(n).toContainText('expansión de la empresa');await expect(n).toContainText('Estados Unidos');await expect(n).toContainText('sección 301');expect(e).toEqual([])});

test('salir de la etapa 1 antes de la llamada inicial no lanza error ni suena con el caso de otra etapa',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store()});await go('#press');await go('#chainBtn');await go('.czSt[data-st="1"]');await go('#mPractice');await expect(page.locator('#dkArr')).toBeVisible();
 /* the arrival card has just been closed (the call is due in a moment) and the desk already belongs to stage 2 */
 await page.evaluate(()=>{document.getElementById('dkArr').click();const S=window.__td.chainState();S.stg=2;const c={...S.c};delete c.order;delete c.buyer;c.product='swim';S.c=c});
 await expect(page.locator('#dkArr')).toHaveCount(0);await page.waitForTimeout(300);await expect(page.locator('.dkCall')).toHaveCount(0);expect(e).toEqual([])});

/* ---------- sabotaje ronda 2: typed with the keyboard, key by key ---------- */
const setCase=(page,c,ans={},app='sheet')=>page.evaluate(([c,ans,app])=>{const S=window.__td.chainState();S.c=c;S.ans={...S.ans,...ans};S.ui.app=app;S.ui.mail=null;S.ui.seen={rfq:true,counter:true};window.__td.render()},[c,ans,app]);
const begin=async(page,ti,sim,over={})=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob),st=store({idx:3},sim);if(over.name){const g=JSON.parse(st['tradeDesk.game']);g.chain.name=over.name;st['tradeDesk.game']=JSON.stringify(g)}
 const e=await openGame(page,{storage:st});await openStage2(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();await expect(page.locator('#dkArr')).toHaveCount(0,{timeout:9000});await P('pc');return {e,go,P,mob}};

test('sabotaje 2-1: la tarifa nueva llega mientras se teclea el CPT y no toca lo escrito',async({page},ti)=>{const {e,go}=await begin(page,ti,'en');
 const c=genCase2(7,1,'2026-12-29',{want:'freight',product:'rose'}),p=perfect2(c,'en');expect(c.upd.k).toBe('rate');await setCase(page,c,{exw:p.exw,fca:p.fca});
 for(const delay of [60,180]){await page.evaluate(()=>{const S=window.__td.chainState();S.ans={...S.ans,upd:false,frt:'',cpt:''};window.__td.render()});
  await go('#in_frt');await page.keyboard.type('812.5',{delay:40});await page.keyboard.press('Tab');await page.keyboard.type('18882.80',{delay});
  await page.waitForTimeout(450);await expect(page.locator('#in_cpt')).toHaveValue('18882.80');await expect(page.locator('#in_cpt')).toBeFocused();
  expect(await page.evaluate(()=>window.__td.chainState().ans.cpt)).toBe('18882.80');
  /* the notice is there all the same */
  await expect(page.locator('#updBox')).toHaveCount(1);await expect(page.locator('.qsRow.dep .depT')).toHaveCount(2);await expect(page.locator('.dkApp[data-app="mail"] .bd')).toHaveText('1')}
 await go('[data-app="mail"]');await expect(page.locator('[data-mail="upd"]')).toBeVisible();expect(e).toEqual([])});

test('sabotaje 2-2: la solución no corrige un Incoterm que estaba bien y en español dice avión o barco',async({page},ti)=>{const {e,go}=await begin(page,ti,'es');
 for(const askTerm of ['CIP','CIF']){const c=genCase2(7,2,'2026-12-29',{askTerm,want:'insured'}),p=perfect2(c,'es');await setCase(page,c,{...p,elang:'es'},'nego');
  await expect(page.locator('[data-kit="term"]')).toHaveCount(askTerm==='CIP'?0:1);await go('#seal');await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await go('#czSol');
  for(let i=0;i<14&&!(await page.locator('.dkNarr h3').textContent()).includes('Decidir y responder');i++)await go('#dNext');
  const t=await page.locator('#mprev').textContent();if(askTerm==='CIP')expect(t).not.toContain('en lugar de');else expect(t).toMatch(/viaja por avión, cotizamos CIP en lugar de CIF/);expect(t).not.toMatch(/por (air|sea)/);
  await go('#dQuit');await go('#czAgain');await expect(page.locator('.dkRoom')).toBeVisible();await expect(page.locator('#dkArr')).toHaveCount(0,{timeout:9000});if(ti.project.use.hasTouch&&await page.locator('.dkSwitch button[data-pane="pc"]').isVisible())await go('.dkSwitch button[data-pane="pc"]')}
 expect(e).toEqual([])});

test('sabotaje 2-3, 2-4 y 2-5: los huecos vacíos se nombran sin bloquear el sello, la firma no cambia al teclear y una aceptación suelta no cuadra con un descuento menor',async({page},ti)=>{const name='Luis $& Ñ',{e,go}=await begin(page,ti,'en',{name});
 const c=genCase2(11,4,'2026-12-29',{want:'origin',product:'rose',counter:'above',profile:'good',update:false}),p=perfect2(c,'en');expect(p.dec).toBe('partial');
 await setCase(page,c,{...p,elang:'en',mail:{...p.mail,oDec:'',oPct:'',oCond:'',oFig:''}},'nego');
 await expect(page.locator('.dkSteps')).toContainText('huecos vacíos: qué hacemos, cifra del descuento, lo que pedimos a cambio, cifra de la condición');await expect(page.locator('.dkNow')).toContainText('le faltan huecos');await expect(page.locator('#seal')).toBeEnabled();
 await go('#in_oDec');await page.keyboard.type('accept',{delay:30});await expect(page.locator('#in_oDec')).toHaveValue('accept');await expect(page.locator('#mprev')).toContainText(name);await expect(page.locator('#mprev')).not.toContainText('[Your name]');
 await expect(page.locator('.dkSteps')).toContainText('huecos vacíos: cifra del descuento');for(const k of ['oPct','oCond','oFig']){await go('#in_'+k);await page.keyboard.type(p.mail[k],{delay:15})}
 await expect(page.locator('.dkSteps')).not.toContainText('huecos vacíos');await expect(page.locator('.dkNow')).toContainText('Todo listo');await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('99',{timeout:6000});await expect(page.locator('.ownFix li')).toHaveCount(1);await expect(page.locator('.ownFix [data-slot="oDec"]')).toContainText('algo distinto de tu decisión');expect(e).toEqual([])});

test('sabotaje 2-6: al cambiar el idioma a mitad, la respuesta vacía pasa al nuevo; con algo escrito se queda y avisa',async({page},ti)=>{const {e,go}=await begin(page,ti,'es');
 const c=genCase2(11,4,'2026-12-29',{want:'origin',product:'rose',update:false}),p=perfect2(c,'es'),lang=sim=>page.evaluate(s=>{window.__td.G.chainSim=s;window.__td.render()},sim);
 await setCase(page,c,{...p,elang:'es',mail:{}},'nego');await expect(page.locator('.ownS')).toHaveAttribute('lang','es');
 await lang('en');await expect(page.locator('.ownS')).toHaveAttribute('lang','en');await expect(page.locator('#langNote')).toHaveCount(0);
 await go('#in_oDec');await page.keyboard.type('keep our price');await lang('es');
 await expect(page.locator('.ownS')).toHaveAttribute('lang','en');await expect(page.locator('#langNote')).toContainText('siguen en inglés');await expect(page.locator('#in_oDec')).toHaveValue('keep our price');expect(e).toEqual([])});
