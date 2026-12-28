/* Cadena exportadora · etapa 0: recorridos reales en computador y en celular (mouse, toque y teclado). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=(chain={},sim='en')=>({'tradeDesk.game':JSON.stringify({lang:'es',chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',emailHelp:false,...chain}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).first();if(mob)await el.tap();else await el.click()};
const EMAIL='Dear Megan,\n\nThank you for your order. The roses are classified under subheading 0603.11.00.00. Before we ship, we need to update our RUT so it shows code 22 (Exporter); it is done today, so we confirm shipment as planned. All imported cut flowers are inspected at the first U.S. port of arrival, Miami. We will send a certification of origin for the TPA.\n\nBest regards,\nAna';
const BAD='ok we ship, the flowers are fine and everything is ready for the flight to miami tomorrow morning thanks a lot my friend bye bye see you';
/* the stage this file tests, «Before exporting», is now stage 1 of the route: pick it after opening the chain */
async function openChain(page,go,stage=1){await go('#press');await go('#chainBtn');await expect(page.locator('.cz h1')).toBeVisible();if(stage!==0){await go(`.czSt[data-st="${stage}"]`);await expect(page.locator('#mPractice')).toContainText(new RegExp('(etapa|stage) '+stage,'i'))}}
/* the phone layout shows the desk or the computer, one at a time */
const pane=(page,mob)=>async w=>{if(mob)await page.locator(`.dkSwitch button[data-pane="${w}"]`).tap()};
async function hangUp(page,go){await expect(page.locator('.dkCall')).toBeVisible({timeout:7000});await go('.modal button')}
async function playGuided(page,go,mob,{right=true}={}){const P=pane(page,mob);
 await hangUp(page,go);
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="buyer"]');
 for(const q of ['inspect','origin'])await go(`input[name="q-${q}"][value="${right?0:1}"]`);
 await P('desk');await go('[data-obj="book"]');await go('[data-bk="0:II"]');await go('[data-bk="1:06"]');await go('[data-bk="2:06.03"]');await expect(page.locator('.dkLine').filter({hasText:'0603.11.00.00'})).toBeVisible();
 await P('pc');await go('[data-app="ship"]');await page.locator('#hsI').fill(right?'0603.11.00.00':'0603.90.00.00');
 await P('desk');await go('[data-obj="folder"]');await page.locator('.dkCard[data-card="ponal"]').scrollIntoViewIfNeeded();
 if(right){await go('.zv[data-f="rut.b54"]');await go('.dkPop [data-is="missing"]');await expect(page.locator('.zv.flag')).toHaveCount(1);
  await P('pc');await go('[data-app="dian"]');await go('[data-file="rut22"]');await expect(page.locator('.dkProc.done')).toHaveCount(1)}
 else{await go('.zv[data-f="sig.validUntil"]');await go('.dkPop [data-is="expired"]')}
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="buyer"]');await go('#mReply');await page.locator('#em').fill(right?EMAIL:BAD);
 await go('[data-app="ship"]');await go('input[name="dec"][value="ontime"]');
 await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toBeVisible({timeout:5000})}

const stepIs=async(page,n)=>expect(page.locator('#dkNarrBox .nCount')).toHaveText(new RegExp('^'+n+'/'),{timeout:6000});
test('primer día: la inducción explica cada parte, el estudiante hace cada paso y termina con 100',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:'',emailHelp:true})});await openChain(page,go);
 await expect(page.locator('.czSt')).toHaveCount(10);
 await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('primer día');await go('#mOk');
 const nx=()=>go('#tNext');
 await stepIs(page,1);await expect(page.locator('#dkHole')).toBeAttached();
 for(let i=1;i<=4;i++){await stepIs(page,i);await nx()}
 await stepIs(page,5);await go('[data-app="mail"]');await go('[data-mail="buyer"]');
 await stepIs(page,6);await nx();
 await stepIs(page,7);await go('[data-obj="book"]');await go('[data-bk="0:II"]');await go('[data-bk="1:06"]');await go('[data-bk="2:06.03"]');
 await stepIs(page,8);await go('[data-app="ship"]');await page.locator('#hsI').fill('0603.11.00.00');
 await stepIs(page,9);await go('[data-obj="folder"]');
 await stepIs(page,10);await nx();await stepIs(page,11);
 await go('.tCkB[data-ck="b54"]');await expect(page.locator('.tDef')).toContainText('Exportador');await nx();
 await stepIs(page,12);await go('.zv[data-f="rut.b54"]');await go('.dkPop [data-is="expired"]');await expect(page.locator('.tWarn')).toBeVisible();
 await go('.zv[data-f="rut.b54"]');await go('.dkPop [data-is="missing"]');
 await stepIs(page,13);await nx();
 await stepIs(page,14);await go('[data-app="dian"]');await go('[data-file="rut22"]');
 await stepIs(page,15);await go('[data-obj="plan"]');await stepIs(page,16);await nx();
 await stepIs(page,17);await go('[data-app="mail"]');await go('[data-mail="buyer"]');for(const q of ['inspect','origin'])await go(`input[name="q-${q}"][value="0"]`);
 await stepIs(page,18);await go('#mReply');await expect(page.locator('.kRow')).toHaveCount(7);
 for(const k of ['greet','open','hs','pending','date','close'])await go(`.kRow[data-row="${k}"] .kOpt >> nth=${k==='hs'?1:0}`);
 /* a part left without choosing: the panel names it and the light is on it, on screen */
 await expect(page.locator('.tWarn')).toContainText('6 · Respuestas');await expect(page.locator('#tNext')).toBeDisabled();
 await expect.poll(()=>page.evaluate(()=>{const h=document.getElementById('dkHole').getBoundingClientRect(),r=document.querySelector('.kRow[data-row="answers"]').getBoundingClientRect();return h.top>=-10&&h.top<innerHeight&&Math.abs(h.top-r.top)<20})).toBe(true);
 await go('.kRow[data-row="answers"] .kOpt >> nth=0');
 await expect(page.locator('#em')).toHaveValue(/0603\.11\.00\.00/);await nx();
 await stepIs(page,19);await go('[data-app="ship"]');await go('input[name="dec"][value="ontime"]');
 await stepIs(page,20);await go('#tSeal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('#dkNarrBox')).toHaveCount(0);
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.induct).toBeTruthy();expect(C.idx).toBe(1);expect(C.runs.length).toBe(1);
 await page.reload();await page.waitForFunction(()=>!!window.__td);await openChain(page,go);await expect(page.locator('.czStats')).toContainText('100');
 expect(await page.evaluate(()=>window.__guideBad||[])).toEqual([]);expect(e).toEqual([])});

test('el manual del cargo: tres lecciones con pregunta, y el caso guiado de práctica',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store()});await openChain(page,go);
 await go('#czLessons');await expect(page.locator('.gwrap h1')).toContainText('Guía');await go('[data-les="0"]');await expect(page.locator('.cz h2')).toContainText('Tu nuevo trabajo');
 for(let i=0;i<3;i++){await go('.z-opt[data-o="0"]');await expect(page.locator('#czNext')).toBeEnabled();await go('#czNext')}
 await go('#gBk');await go('#mPractice');await expect(page.locator('.czJuan')).toContainText('correo',{timeout:7000});
 await playGuided(page,go,mob);
 await expect(page.locator('.z-score .z-big')).toHaveText('100');await expect(page.locator('#rcode')).toContainText('TDC1-');
 expect(e).toEqual([])});

test('con errores: cada error trae su regla y fuente, se ve lo que causará más adelante, y el repaso los trabaja',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({lessons:true,name:'Ana'})});await openChain(page,go);await go('#mPractice');
 await playGuided(page,go,mob,{right:false});
 const s=+(await page.locator('.z-score .z-big').textContent());expect(s).toBeLessThan(40);
 await expect(page.locator('.z-item.z-no').first()).toBeVisible();await expect(page.locator('.z-item .z-src').first()).toContainText('Fuente');
 await expect(page.locator('.z-later')).toBeVisible();
 await go('#czHub');await go('#czProg');await expect(page.locator('#czReview')).toBeEnabled();await go('#czReview');
 await go('.z-opt[data-o]');await expect(page.locator('#rvN')).toBeVisible();
 expect(e).toEqual([])});

test('ver la solución: el caso se llena paso a paso con Juan explicando y se puede volver',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({lessons:true})});await openChain(page,go);await go('#mDemo');
 const n=+(await page.locator('.czTop .chip').textContent()).match(/\/(\d+)/)[1];expect(n).toBeGreaterThanOrEqual(8);
 for(let i=1;i<n;i++)await go('#dNext');
 await expect(page.locator('.dkDec input[value]:checked')).toHaveCount(1);await expect(page.locator('#seal')).toBeDisabled();
 await go('#dNext');await expect(page.locator('#mDemo')).toBeVisible();
 expect(e).toEqual([])});

test('trámites con dependencias: sin firma vigente la VUCE rechaza, y el tablero muestra la fecha lista',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'una vez basta');const go=tap(page,false);
 const e=await openGame(page,{storage:store({lessons:true,idx:5})});await openChain(page,go);await go('#mPractice');await hangUp(page,go);
 await page.evaluate(()=>{const S=window.__td.chainState();S.c.defects=[['sig','expired'],['ponal','missing']]});
 await go('[data-app="vuce"]');await go('[data-file="ponalReg"]');await expect(page.locator('.dkMsg')).toContainText('Rechazado');
 await go('[data-file="sigRenew"]');await go('[data-file="vuceReg"]').catch(()=>{});
 await go('[data-obj="plan"]');await expect(page.locator('.dkRec').first()).toBeVisible();await expect(page.locator('.dkCal .td')).toHaveCount(1);
 expect(e).toEqual([])});

test('teclado: un dato se marca con Enter y el menú se cierra con Esc',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'solo con teclado');const go=tap(page,false);
 const e=await openGame(page,{storage:store({lessons:true})});await openChain(page,go);await go('#mPractice');await hangUp(page,go);await go('[data-obj="folder"]');
 await page.locator('.zv[data-f="rut.b54"]').focus();await page.keyboard.press('Enter');await expect(page.locator('.dkPop')).toBeVisible();
 await page.keyboard.press('Escape');await expect(page.locator('.dkPop')).toHaveCount(0);await expect(page.locator('.zv[data-f="rut.b54"]')).toBeFocused();
 await page.keyboard.press('Enter');await page.keyboard.press('Enter');await expect(page.locator('.zv.flag')).toHaveCount(1);
 await page.keyboard.press('Escape');await expect(page.locator('.modal')).toBeVisible();
 expect(e).toEqual([])});

test('panel del profesor: un código TDC1 agrega la fila del estudiante a la tabla de la cadena',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'una vez basta');
 const e=await openGame(page,{storage:store({lessons:true,name:'Valeria Prueba'})});await openChain(page,tap(page,false));await page.locator('#mPractice').click();
 await playGuided(page,tap(page,false),false);const code=await page.locator('#rcode').textContent();
 await page.goto('profesor.html');await expect(page.locator('#chainSec')).toBeVisible();await expect(page.locator('#chainSec')).toContainText(/ejemplo/);
 page.once('dialog',d=>d.accept(code.trim()));await page.locator('#addC').click();
 await expect(page.locator('#chainSec')).toContainText('Valeria Prueba');expect(e).toEqual([])});

test('la subpartida pone los puntos sola y el correo con ayuda arma un correo completo que vale 20',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'una vez basta');const go=tap(page,false);
 const e=await openGame(page,{storage:store({emailHelp:true,idx:3})});await openChain(page,go);await go('#mPractice');await hangUp(page,go);
 await go('[data-app="ship"]');await page.locator('#hsI').pressSequentially('0603110000');await expect(page.locator('#hsI')).toHaveValue('0603.11.00.00');
 await go('[data-app="mail"]');await go('[data-mail="buyer"]');await go('#mReply');await expect(page.locator('.kSeg button.on')).toHaveText('Con ayuda');
 for(const k of ['greet','open','hs','pending','date','answers','close'])await go(`.kRow[data-row="${k}"] .kOpt >> nth=2`);
 const txt=await page.locator('#em').inputValue();expect(txt).toMatch(/^Good morning/);expect(txt).toMatch(/Sincerely,/);
 const g=await page.evaluate(()=>{const S=window.__td.chainState();return S.ans.emailHelp});expect(g).toBe(true);
 await go('[data-help="0"]');await expect(page.locator('.dkChips')).toBeVisible();
 expect(e).toEqual([])});

test('se puede salir de la inducción con su botón, con ‹ y con Esc, y de la solución con «Salir»',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 await openGame(page,{storage:store()});await openChain(page,go);
 for(const how of ['tQuit','czBk',...(mob?[]:['Escape'])]){await go('#mTour');await expect(page.locator('#dkNarrBox .nCount')).toBeVisible();
  if(how==='Escape')await page.keyboard.press('Escape');else await go('#'+how);
  await go('.modal #mOk');await expect(page.locator('.chHub')).toBeVisible();expect(await page.evaluate(()=>!!window.__td.chainState().tour)).toBe(false)}
 await go('#mDemo');await go('#dQuit');await expect(page.locator('.chHub')).toBeVisible()});

test('el menú de la cadena cabe sin desplazarse y su fondo se dibuja en cualquier ancho',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const warn=[];page.on('console',m=>{if(/chain background|scene draw failed/.test(m.text()))warn.push(m.text())});
 await openGame(page,{storage:store()});await openChain(page,go);
 expect(await page.evaluate(()=>{const s=document.scrollingElement;return s.scrollHeight-s.clientHeight})).toBeLessThanOrEqual(1);
 for(const [w,h] of (mob?[[390,780],[360,640]]:[[1257,608],[1001,577],[1338,609]])){await page.setViewportSize({width:w,height:h});await page.waitForTimeout(150);
  await page.evaluate(()=>{for(let t=0;t<320;t+=1.3)window.__td.drawAt(t)});
  expect(await page.evaluate(()=>{const s=document.scrollingElement;return s.scrollHeight-s.clientHeight})).toBeLessThanOrEqual(1)}
 expect(warn).toEqual([])});

test('en «todo en español» el correo del comprador, las preguntas y la respuesta con ayuda están en español',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 await openGame(page,{storage:store({emailHelp:true},'es')});await openChain(page,go);await go('#mPractice');await hangUp(page,go);
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="buyer"]');
 await expect(page.locator('.dkRead')).toContainText('Queremos hacer el pedido');await expect(page.locator('.dkRead .hd')).toContainText('Asunto');
 await expect(page.locator('.dkQ').first()).not.toContainText(/\b(Will|Can) (our|we)\b/);
 await go('#mReply');for(const k of ['greet','open','hs','pending','date','answers','close'])await go(`.kOpt[data-kit="${k}:0"]`);
 const em=await page.locator('#em').inputValue();expect(em).toMatch(/^Estimada /);expect(em).toContain('subpartida');expect(em).toContain('Cordial saludo')});

test('la ruta cambia la etapa del menú y la guía es la del cargo',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 await openGame(page,{storage:store({},'es')});await openChain(page,go,0);
 await expect(page.locator('#mPractice')).toContainText('Practicar la etapa 0');
 await go('#czLessons');await expect(page.locator('.gwrap h1')).toHaveText('Guía del analista de inteligencia de mercados');await expect(page.locator('.gwrap')).not.toContainText('Guía de la cadena');await go('#gBk');
 await go('.czSt[data-st="1"]');await expect(page.locator('#mPractice')).toContainText('Practicar la etapa 1');await expect(page.locator('#mPractice')).toBeEnabled();
 await go('#czLessons');await expect(page.locator('.gwrap h1')).toHaveText('Guía del asistente de comercio exterior');await go('#gBk');
 /* a stage that is not built yet stays closed (stages 2 to 6 are open in the test build since they were built) */
 await go('.czSt[data-st="7"]');await expect(page.locator('#mPractice')).toContainText('Practicar la etapa 7');await expect(page.locator('#mPractice')).toBeDisabled();await expect(page.locator('#mTour')).toBeDisabled();
 await go('#czLessons');await expect(page.locator('.gwrap h1')).toHaveText('Guía del operador de carga');await go('#gBk');
 await go('.czSt[data-st="0"]');await expect(page.locator('#mPractice')).toContainText('Practicar la etapa 0');await expect(page.locator('#mPractice')).toBeEnabled()});
