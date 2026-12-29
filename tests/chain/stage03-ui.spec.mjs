/* Cadena exportadora · etapa 3 (empaque y cadena de frío): recorridos reales en computador y en celular.
   Responde con pruebas la sección G de la etapa 3 en docs/RUBRICA-ETAPAS.md (G1, G5, G6 y parte de G2). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=(s03={},sim='en',lang='es',extra={})=>({'tradeDesk.game':JSON.stringify({lang,chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s03:{induct:'2026-12-01',cine:'2026-12-01',...s03},...extra}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).first();if(mob)await el.tap();else await el.click()};
const stepIs=async(page,n)=>expect(page.locator('#dkNarrBox .nCount')).toHaveText(new RegExp('(^| )'+n+'/'),{timeout:6000});
async function openStage3(page,go){await go('#press');await go('#chainBtn');await expect(page.locator('.cz h1')).toBeVisible();await go('.czSt[data-st="3"]');await expect(page.locator('#mPractice')).toContainText(/etapa 3|stage 3/i)}
const X=page=>page.evaluate(()=>{const S=window.__td.chainState();return {c:S.c,p:window.__td.s03.perfect(S.c),X:window.__td.s03.expected(S.c,{offer:window.__td.s03.perfect(S.c).offer})}});
const pane=(page,mob)=>async w=>{if(mob)await page.locator(`.dkSwitch button[data-pane="${w}"]`).tap()};
const fill=async(page,sel,v)=>{await page.locator(sel).fill(String(v))};

test('primer día de la etapa 3: la inducción explica el puesto, el estudiante hace cada paso y termina con 100',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:''})});await openStage3(page,go);
 await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('primer día');await go('#mOk');
 const nx=()=>go('#tNext');
 await stepIs(page,1);await nx();await stepIs(page,2);await nx();
 await stepIs(page,3);await go('[data-app="mail"]');await go('[data-mail="buyer"]');
 await stepIs(page,4);await go('[data-app="mail"]');await go('[data-mail="fwd"]');
 const {c,p}=await X(page);expect(c.product).toBe('physalis');
 /* a non-compliant pallet shows the warning and keeps the step */
 await stepIs(page,5);await go('[data-app="catalog"]');const bad=c.offers.find(o=>o.type==='wood'&&o.fault!=='none');await go(`[data-offer="${bad.id}"]`);await expect(page.locator('.tWarn')).toBeVisible();await go(`[data-offer="${p.offer}"]`);
 await stepIs(page,6);await go('[data-obj="specs"]');
 await stepIs(page,7);await go('[data-app="plan"]');await fill(page,'#in_perLayer',p.perLayer);
 await stepIs(page,8);await fill(page,'#in_layers',p.layers);
 await stepIs(page,9);await fill(page,'#in_perPallet',p.perPallet);await fill(page,'#in_pallets',p.pallets);
 await stepIs(page,10);await fill(page,'#in_full',p.full.replace('.',','));
 await stepIs(page,11);await go('[data-app="label"]');for(const k of ['lMark','lDest','lPO','lN','lGross','lNet','lL','lW','lH'])await fill(page,'#in_'+k,p[k]);await page.locator('#selOrigin').selectOption('poc');
 await stepIs(page,12);for(const k of p.syms)await go(`[data-sym="${k}"]`);
 await stepIs(page,13);await go('[data-app="cold"]');await go('[data-room="fruit"]');await fill(page,'#in_temp','6');await page.locator('#chkLogger').check();
 await stepIs(page,14);await go('[data-app="insp"]');for(const k of ['qLetter','qN','qAc','qRe'])await fill(page,'#in_'+k,p[k]);
 await stepIs(page,15);await fill(page,'#in_qDef',p.qDef);await go('input[name=qdec][value=accept]');
 await stepIs(page,16);await go('[data-app="list"]');for(const k of ['plPallets','plNet','plGross'])await fill(page,'#in_'+k,p[k]);await go('[data-km="res:pass"]');await go('[data-km="act:ship"]');await fill(page,'#in_mDef',p.mail.def);await fill(page,'#in_mAc',p.mail.ac);
 await stepIs(page,17);await go('#tSeal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s03.induct).toBeTruthy();expect(C.s03.runs.length).toBe(1);
 expect(await page.evaluate(()=>window.__guideBad||[])).toEqual([]);expect(e).toEqual([])});

test('práctica de la etapa 3: estiba de madera con marca inválida y origen sin inglés; cada error trae su regla, su fuente y su consecuencia',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:3})});await openStage3(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 const {c,p}=await X(page);await P('pc');await go('[data-app="mail"]');await go('[data-mail="buyer"]');await go('[data-app="mail"]');await go('[data-mail="fwd"]');
 await expect(page.locator('#seal')).toBeDisabled();
 const bad=c.offers.find(o=>o.type==='wood'&&o.fault!=='none');await go('[data-app="catalog"]');await go(`[data-offer="${bad.id}"]`);
 /* the plan is computed with the pallet bought (its height and tare): read what the page expects for that pallet */
 const pw=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s03.expected(S.c,S.ans)});
 await go('[data-app="plan"]');for(const k of ['perLayer','layers','perPallet','pallets','full'])await fill(page,'#in_'+k,pw[k]);
 await go('[data-app="label"]');
 /* this case has the change of height: the notice arrives when the student leaves the plan, and the plan is redone */
 /* practice cases draw the change at random: force it so this run always covers it */
 await page.evaluate(()=>{const S=window.__td.chainState();if(!S.c.event)S.c.event={k:'height',maxH:S.c.maxH-window.__td.s03.expected(S.c,S.ans).lH};S.ans.ev=false;window.__td.render()});c.event=await page.evaluate(()=>window.__td.chainState().c.event);
 await go('[data-app="cold"]');await go('[data-app="mail"]');await go('[data-mail="chg"]');await expect(page.locator('.dkRead')).toContainText(`${c.event.maxH} cm`);
 await go('[data-app="plan"]');await expect(page.locator('#evNote')).toBeVisible();const pn=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s03.expected(S.c,S.ans)});expect(pn.layers).toBe(pw.layers-1);
 for(const k of ['perLayer','layers','perPallet','pallets','full'])await fill(page,'#in_'+k,pn[k]);
 await go('[data-app="label"]');for(const k of ['lMark','lDest','lPO','lN','lGross','lNet','lL','lW','lH'])await fill(page,'#in_'+k,p[k]);await page.locator('#selOrigin').selectOption('city');for(const k of p.syms)await go(`[data-sym="${k}"]`);
 await go('[data-app="cold"]');await go(`[data-room="${p.room}"]`);if(p.temp==='amb')await go('#tAmb');else await fill(page,'#in_temp',p.temp);if(p.logger)await page.locator('#chkLogger').check();
 await go('[data-app="insp"]');for(const k of ['qLetter','qN','qAc','qRe','qDef'])await fill(page,'#in_'+k,p[k]);await go(`input[name=qdec][value=${p.qDec}]`);
 await go('[data-app="list"]');const pl=await page.evaluate(()=>{const S=window.__td.chainState(),X=window.__td.s03.expected(S.c,S.ans);return X});
 await fill(page,'#in_plPallets',pl.pallets);await fill(page,'#in_plNet',pl.totNet);await fill(page,'#in_plGross',pl.totGross);await go(`[data-km="res:${p.mail.res}"]`);await go(`[data-km="act:${p.mail.act}"]`);await fill(page,'#in_mDef',p.mail.def);await fill(page,'#in_mAc',p.mail.ac);
 await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('80',{timeout:6000});
 await expect(page.locator('.z-items')).toContainText(/NIMF 15/);await expect(page.locator('.z-src').first()).toContainText('NIMF 15');
 await expect(page.locator('.z-later')).toContainText(/Et\. 9/);await expect(page.locator('#rcode')).toContainText('TDC1-');
 await go('#czSol');await stepIs(page,1);await go('#dQuit');await expect(page.locator('.z-score .z-big')).toHaveText('80');
 await go('#czHub');await go('#czProg');await expect(page.locator('#czReview')).toBeEnabled();await go('#czReview');await expect(page.locator('.z-opt')).toHaveCount(3);
 expect(e).toEqual([])});

test('la solución de la clase de la etapa 3 avanza con las flechas del teclado y se puede salir',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'teclado');
 const e=await openGame(page,{storage:store()});await openStage3(page,tap(page,false));
 await page.locator('#mDemo').click();await stepIs(page,1);const n=await page.locator('#dkNarrBox .nCount').textContent();const total=+n.split('/')[1];expect(total).toBeGreaterThanOrEqual(10);
 for(let i=2;i<=total;i++){await page.keyboard.press('ArrowRight');await stepIs(page,i)}
 await page.keyboard.press('ArrowLeft');await stepIs(page,total-1);await page.locator('#dQuit').click();await expect(page.locator('#mPractice')).toBeVisible();expect(e).toEqual([])});

test('con todo en español las instrucciones del comprador, el agente y la respuesta están en español',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2},'es','es')});await openStage3(page,go);await go('#mPractice');
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="buyer"]');await expect(page.locator('.dkRead')).toContainText('instrucciones de empaque');
 await go('[data-app="mail"]');await go('[data-mail="fwd"]');await expect(page.locator('.dkRead')).toContainText('Altura máxima');
 await go('[data-app="list"]');await go('[data-km="res:fail"]');await expect(page.locator('#mprev')).toContainText('no pasó');expect(e).toEqual([])});

test('modo cadena: la etapa 3 recibe el envío de la etapa 2 (flor, cajas, comprador y pedido de la etapa 1)',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const h={stage:2,po:'PO-25555',product:'fl_carn',qty:24,mode:'air',term:'FCA',place:'bog',destPlace:'Miami (MIA)',dest:'us',buyer:'b9',ship:'2027-01-20',termOk:true,insOk:true,payOk:true,priceOk:true,piOk:true};
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:h})});await openStage3(page,go);
 await go('#mChain');await expect(page.locator('.dkPlaque .chip')).toContainText(/etapa 3 de 9/);
 const {c}=await X(page);expect(c.product).toBe('fl_carn');expect(c.qty).toBe(24);expect(c.ref).toBe('PO-25555');expect(c.fromChain).toBe(true);expect(e).toEqual([])});

test('la guía del coordinador de empaque y calidad tiene sus pestañas, la tabla de muestreo con fuente y las lecciones',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store()});await openStage3(page,go);await go('#czLessons');
 await expect(page.locator('.gwrap h1')).toContainText(/empaque y calidad/i);await expect(page.locator('.gnav a')).toHaveCount(6);
 await expect(page.locator('#g-data')).toContainText('MIL-STD-105E');await go('[data-les="1"]');await expect(page.locator('.z-lesson h2')).toContainText('NIMF 15');expect(e).toEqual([])});

test('la etapa 3 abre con su cinemática una sola vez (bodega de empaque, Juan en inglés) y se puede saltar',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const st=store();const g=JSON.parse(st['tradeDesk.game']);delete g.chain.s03.cine;st['tradeDesk.game']=JSON.stringify(g);
 const e=await openGame(page,{storage:st});await openStage3(page,go);await go('#mPractice');
 await expect(page.locator('#cin')).toBeVisible();await expect(page.locator('#cinTxt')).toContainText(/venta|sale/i,{timeout:8000});
 await go('#cinSkip');await expect(page.locator('.dkTray').first()).toBeVisible({timeout:8000});
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s03);expect(C.cine).toBeTruthy();
 await page.reload();await page.waitForFunction(()=>!!window.__td);await openStage3(page,go);await go('#mPractice');
 /* a half-done case is offered first: start a new one, and there is no cinematic again */
 if(await page.locator('#mNo').count())await go('#mNo');await expect(page.locator('.dkTray').first()).toBeVisible({timeout:8000});await expect(page.locator('#cinTxt')).toHaveCount(0);expect(e).toEqual([])});

test('en celular la bandeja del informe del inspector y el rótulo caben en la pantalla sin desplazamiento lateral',async({page},ti)=>{test.skip(!ti.project.use.hasTouch,'celular');const go=tap(page,true),P=pane(page,true);
 const e=await openGame(page,{storage:store()});await openStage3(page,go);await go('#mPractice');await P('pc');
 for(const app of ['insp','label','catalog','plan']){await go(`[data-app="${app}"]`);const over=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(over).toBeLessThanOrEqual(1)}
 expect(e).toEqual([])});

test('modo cadena con una proforma mala de la etapa 2: se anuncia arriba, llega el conteo de bodega y sellar avisa el cambio antes de entregar',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const h={stage:2,po:'PO-25555',product:'fl_carn',qty:24,piQty:34,mode:'air',term:'FCA',place:'bog',destPlace:'Miami (MIA)',dest:'us',buyer:'b9',ship:'2027-01-20',termOk:true,insOk:true,payOk:true,priceOk:true,piOk:false};
 const lat=[{from:2,k:'piBox',st:3,t:['x','y']}];
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:h,pendingLater:lat})});await openStage3(page,go);await go('#mChain');
 await expect(page.locator('#kInh')).toContainText('34 cajas');await P('pc');await go('[data-app="mail"]');await go('[data-mail="count"]');await expect(page.locator('.dkRead')).toContainText('24 boxes');expect(e).toEqual([])});

test('evaluación ronda 2: casilla que no se entiende en rojo y nombrada; camas de menos, cifras de la respuesta, títulos cortos y registrador en seco',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2})});await openStage3(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 await page.evaluate(()=>{const S=window.__td.chainState();S.c.event=null;S.ans=window.__td.s03.perfect(S.c);S.ui.seen={buyer:true,fwd:true,count:true};S.ui.app='label';window.__td.render()});await P('pc');
 await fill(page,'#in_lGross','abc');await expect(page.locator('#in_lGross')).toHaveClass(/k-bad/);await expect(page.locator('.dkNow')).toContainText('Peso bruto');await expect(page.locator('#seal')).toBeDisabled();
 const {c,p}=await X(page);await fill(page,'#in_lGross',p.lGross+' kg');await expect(page.locator('#in_lGross')).not.toHaveClass(/k-bad/);await expect(page.locator('#seal')).toBeEnabled();
 await page.evaluate(()=>{const S=window.__td.chainState(),a=S.ans,X=window.__td.s03.expected(S.c,a);const ly=X.layers-2,pp=X.perLayer*ly;a.layers=String(ly);a.perPallet=String(pp);a.pallets=a.plPallets=String(Math.ceil(S.c.qty/pp));a.mail={...a.mail,def:'99',ac:'98'};window.__td.render()});
 await go('#seal');const res=page.locator('.z-items');await expect(res).toContainText('99',{timeout:6000});await expect(res).toContainText('98');await expect(res).toContainText('Cabían más camas');
 await expect(page.locator('.czJuan')).toContainText('Cabían más camas');await expect(page.locator('.czJuan')).not.toContainText('una cama de más');
 await expect(res.locator('h4').first()).toHaveText('Camas bajo la altura máxima');
 await page.evaluate(()=>{const S=window.__td.chainState();S.g.exp.temp=null;S.ans.logger=true;window.__td.render()});await expect(page.locator('#dryLogger')).toContainText('registrador');expect(e).toEqual([])});

test('evaluación ronda 3: Juan habla del error que hubo, plan y lista distintos se avisan y retener un lote bueno no es «excelente»',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({idx:0})});await openStage3(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 await page.evaluate(()=>{const S=window.__td.chainState();S.c.event=null;S.c.defective=S.c.plan.ac;window.__base=JSON.stringify(window.__td.s03.perfect(S.c))});
 const run=async mut=>{await page.evaluate(src=>{const S=window.__td.chainState(),a=JSON.parse(window.__base);new Function('a',src)(a);S.g=null;S.stamping=false;S.screen='desk';S.ans=a;S.ui.seen={buyer:true,fwd:true,count:true};S.ui.app='list';window.__td.render()},mut);await go('#seal');await expect(page.locator('.z-score .z-big')).toBeVisible({timeout:6000})};
 const J=page.locator('.czJuan');
 await run("a.qDec='reject';a.mail.res='fail';a.mail.act='hold'");await expect(J).toContainText('Retuviste un lote que cumplía');await expect(J).not.toContainText('renglones');await expect(page.locator('.z-score h2')).toContainText('error grave');await expect(page.locator('#heldLot')).toBeVisible();
 await run("a.qLetter='A'");await expect(J).toContainText('tabla de muestreo');await expect(J).not.toContainText('renglones');
 await run("a.mail.def='99'");await expect(J).toContainText('registro de inspección');await expect(J).not.toContainText('renglones');
 await run("a.qDef='99'");await expect(J).toContainText('renglones');
 await run("a.pallets=String(+a.pallets+1)");await expect(page.locator('#planList')).toContainText('el de tu lista');await expect(page.locator('.z-item')).toHaveCount(1);
 expect(e).toEqual([])});
