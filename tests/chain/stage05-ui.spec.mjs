/* Cadena exportadora · etapa 5 (reserva y transporte): recorridos reales en computador y en celular (sección G de la etapa 5). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=(s05={},sim='en',lang='es',extra={})=>({'tradeDesk.game':JSON.stringify({lang,chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s05:{induct:'2026-12-01',cine:'2026-12-01',...s05},...extra}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).locator('visible=true').first();if(mob)await el.tap();else await el.click()};
const stepIs=async(page,n)=>expect(page.locator('#dkNarrBox .nCount')).toHaveText(new RegExp('(^| )'+n+'/'),{timeout:6000});
async function open5(page,go){await go('#press');await go('#chainBtn');await expect(page.locator('.cz h1')).toBeVisible();await go('.czSt[data-st="5"]');await expect(page.locator('#mPractice')).toContainText(/etapa 5|stage 5/i)}
const X=page=>page.evaluate(()=>{const S=window.__td.chainState();return {c:S.c,p:window.__td.s05.perfect(S.c)}});
const pane=(page,mob)=>async w=>{if(mob)await page.locator(`.dkSwitch button[data-pane="${w}"]`).tap()};
const fill=async(page,sel,v)=>{await page.locator(sel).locator('visible=true').first().fill(String(v))};
async function doReq(page,go,c,p){const q=p.req;await page.locator('#rq_to').selectOption(q.to);
 if(c.mode==='air'){await fill(page,'#rq_dest',q.dest);await page.locator('#rq_flight').selectOption(q.flight);await fill(page,'#rq_pieces',q.pieces);await fill(page,'#rq_gross',q.gross);await page.locator('#rq_shc').selectOption(q.shc);await page.locator('#rq_cold').selectOption(q.cold)}
 else{await fill(page,'#rq_pod',q.pod);await page.locator('#rq_vessel').selectOption(q.vessel);await page.locator('#rq_equip').selectOption(q.equip);await fill(page,'#rq_gross',q.gross);if(q.setpoint)await fill(page,'#rq_setpoint',q.setpoint);if(q.vent)await page.locator('#rq_vent').selectOption(q.vent)}
 await go('#sendReq')}
async function doTruck(page,p){const t=p.truck;await page.locator('#tk_pDay').selectOption(t.pDay);await fill(page,'#tk_pTime',t.pTime);await page.locator('#tk_aDay').selectOption(t.aDay);await fill(page,'#tk_aTime',t.aTime)}

test('primer día de la etapa 5: la inducción explica el puesto, el estudiante hace cada paso y termina con 100',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:''})});await open5(page,go);await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('primer día');await go('#mOk');
 await stepIs(page,1);await go('#tNext');
 await stepIs(page,2);await go('[data-app="mail"]');await go('[data-mail="hand"]');
 await stepIs(page,3);await go('[data-app="mail"]');await go('[data-mail="fwd"]');
 const {c,p}=await X(page);expect(c.mode).toBe('air');expect(c.term).toBe('CPT');
 await stepIs(page,4);await go('[data-obj="pl"]');
 await stepIs(page,5);await go('[data-app="weight"]');await fill(page,'#in_ch',p.ch);
 await stepIs(page,6);await go('[data-obj="sched"]');
 await stepIs(page,7);await go('[data-app="board"]');await go(`input[name=opt][value="${p.opt}"]`);
 await stepIs(page,8);await go('[data-app="req"]');await doReq(page,go,c,p);
 await stepIs(page,9);await go('[data-app="review"]');for(const k of c.confErr)await go(`[data-flag="${k}"]`);for(const k of c.confErr)await fill(page,`input[data-fix="${k}"]`,p.fix[k]);await go('#sendAmend');
 await stepIs(page,10);await go('[data-app="truck"]');await doTruck(page,p);
 await stepIs(page,11);await go('#tSeal');await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s05.induct).toBeTruthy();expect(Object.keys(C.s05.badges||{})).toEqual([]);expect(await page.evaluate(()=>window.__guideBad||[])).toEqual([]);expect(e).toEqual([])});

test('práctica de la etapa 5: un caso marítimo refrigerado completo sin la VGM pierde ese punto y explica la regla con su fuente',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2})});await open5(page,go);await go('#mDemo');await expect(page.locator('#dkNarrBox .nCount')).toBeVisible();await go('#dQuit');
 /* play a practice case until a sea one comes, at most 6 tries */
 let c,p;for(let i=0;i<6;i++){await go('#mPractice');await expect(page.locator('.dkScene canvas,#layer .modal #mNo').first()).toBeVisible();if(await page.locator('#layer .modal #mNo').isVisible())await go('#mNo');await expect(page.locator('.dkScene canvas')).toBeVisible();({c,p}=await X(page));if(c.mode==='sea')break;await page.evaluate(()=>{const S=window.__td.chainState();S.c=null});await page.reload();await open5(page,go)}
 test.skip(c.mode!=='sea','sin caso marítimo en 6 intentos');
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="hand"]');await go('[data-app="mail"]');await go('[data-mail="fwd"]');
 await go('[data-app="board"]');await go(`input[name=opt][value="${p.opt}"]`);await go('[data-app="req"]');await doReq(page,go,c,p);
 await go('[data-app="review"]');for(const k of c.confErr)await go(`[data-flag="${k}"]`);for(const k of c.confErr)await fill(page,`input[data-fix="${k}"]`,p.fix[k]);await go('#sendAmend');
 await go('[data-app="weight"]');await fill(page,'#in_vgm',p.vgm);/* not sent on purpose */
 await go('[data-app="truck"]');await doTruck(page,p);await expect(page.locator('#seal')).toBeDisabled();
 await go('[data-app="weight"]');await go('#sendVgm');await fill(page,'#in_vgm',String(Number(p.vgm)-Number(c.tares[c.equip])));await go('#sendVgm');await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('85',{timeout:6000});await expect(page.locator('.z-later')).toContainText(/Et\. 7/);await expect(page.locator('.z-src').first()).toContainText(/DIMAR|VGM/);expect(e).toEqual([])});

test('modo cadena: la etapa 5 recibe la factura y la lista de empaque del mismo envío',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const h={stage:4,product:'gulupa',qty:300,dest:'nl',destPlace:'Amsterdam Schiphol (AMS)',buyer:'b5',mode:'air',ship:'2027-01-22',po:'PO-27777',invNo:'FV-2027-0777',inv:{total:4321,term:'CIP',pay:'lc',net:690,gross:842,pallets:3},pl:{pallets:3,net:690,gross:842},pi:{term:'CIP'}};
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:h})});await open5(page,go);await go('#mChain');await expect(page.locator('.dkPlaque .chip')).toContainText(/etapa 5 de 9/);
 const {c}=await X(page);expect(c.product).toBe('gulupa');expect(c.po).toBe('PO-27777');expect(c.pl.gross).toBe(842);expect(c.term).toBe('CIP');expect(e).toEqual([])});

test('con todo en español el relevo, las salidas y la corrección están en español',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:1},'es','es')});await open5(page,go);await go('#mPractice');await P('pc');
 await go('[data-app="mail"]');await go('[data-mail="hand"]');await expect(page.locator('.dkRead')).toContainText('Te entrego el pedido');expect(e).toEqual([])});

test('la guía del coordinador de logística tiene sus pestañas y la tabla de quién reserva',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store()});await open5(page,go);await go('#czLessons');await expect(page.locator('.gwrap h1')).toContainText(/coordinador de log/i);
 await expect(page.locator('.gwrap')).toContainText('FCA');expect(e).toEqual([])});

test('la etapa 5 abre con su cinemática una sola vez y se puede saltar',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const st=store();const g=JSON.parse(st['tradeDesk.game']);delete g.chain.s05.cine;st['tradeDesk.game']=JSON.stringify(g);
 const e=await openGame(page,{storage:st});await open5(page,go);await go('#mPractice');await expect(page.locator('#cin')).toBeVisible();await go('#cinSkip');
 await expect(page.locator('.dkTray').first()).toBeVisible({timeout:8000});expect(e).toEqual([])});

test('en celular el tablero, la solicitud, la confirmación y el camión caben sin desplazamiento lateral',async({page},ti)=>{test.skip(!ti.project.use.hasTouch,'celular');const go=tap(page,true),P=pane(page,true);
 const e=await openGame(page,{storage:store()});await open5(page,go);await go('#mPractice');await P('pc');
 for(const app of ['board','weight','req','review','truck']){await go(`[data-app="${app}"]`);const over=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(over).toBeLessThanOrEqual(1)}expect(e).toEqual([])});
