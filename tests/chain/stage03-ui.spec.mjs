/* Cadena exportadora · etapa 3 (empaque y cadena de frío): recorridos reales en computador y en celular.
   Responde con pruebas la sección G de la etapa 3 en docs/RUBRICA-ETAPAS.md (G1, G5, G6 y parte de G2). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
import {genCase3} from '../../src/chain/stage03/cases.js';
import {perfect3,expected3} from '../../src/chain/stage03/grade.js';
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
 /* with the buyer's mail still open, the way back to the inbox is lit */const lit=()=>page.evaluate(()=>[window.__td.chainState().tour.tg,getComputedStyle(document.getElementById('dkHole')).display!=='none']);
 await stepIs(page,4);await expect.poll(lit).toEqual(['#mBack',true]);await go('#mBack');await expect.poll(lit).toEqual(['.dkMail[data-mail="fwd"]',true]);await go('[data-mail="fwd"]');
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

/* ---------- sabotaje ronda 1: typed with the keyboard, key by key ---------- */
const setCase=(page,c,ans={},app='plan')=>page.evaluate(([c,ans,app])=>{const S=window.__td.chainState();S.c=c;S.ans={...S.ans,...ans};S.ui.app=app;S.ui.mail=null;S.ui.seen={buyer:true,fwd:true,...(ans.ev?{chg:true}:{})};window.__td.render()},[c,ans,app]);
const begin=async(page,ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob),e=await openGame(page,{storage:store({idx:2})});await openStage3(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();await expect(page.locator('#dkArr')).toHaveCount(0,{timeout:9000});await P('pc');return {e,go,P}};

test('sabotaje 3-1 y 3-19: las camas se teclean y se borran como cualquier casilla; los decimales se marcan',async({page},ti)=>{const {e,go}=await begin(page,ti);
 const c=genCase3(3,0,'2026-12-29',{product:'physalis',buyer:'b4',qty:200,maxH:150,event:false}),p=perfect3(c);await setCase(page,c,{offer:p.offer});const box=page.locator('#in_layers');
 await go('#in_layers');await page.keyboard.type('12',{delay:90});await expect(box).toHaveValue('12');await expect(page.locator('#plH')).toContainText('con 12 camas');await page.keyboard.press('Backspace');await expect(box).toHaveValue('1');await page.keyboard.press('Backspace');await expect(box).toHaveValue('');await expect(page.locator('#plH')).toBeHidden();
 await page.keyboard.type('99',{delay:60});await expect(page.locator('#plH')).toContainText('pasa la máxima de 150 cm');await page.keyboard.press('Backspace');await page.keyboard.press('Backspace');
 await page.keyboard.type('5,3',{delay:60});await expect(box).toHaveValue('5,3');await expect(box).toHaveClass(/k-bad/);await expect(page.locator('#plH')).toContainText('Las camas son enteras');expect(e).toEqual([])});

test('sabotaje 3-1: en la inducción se teclea 12 en Camas y el paso avanza',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),e=await openGame(page,{storage:store({induct:''})});await openStage3(page,go);await go('#mPractice');await go('#mOk');
 await stepIs(page,1);await go('#tNext');await stepIs(page,2);await go('#tNext');await stepIs(page,3);await go('[data-app="mail"]');await go('[data-mail="buyer"]');await stepIs(page,4);await go('[data-app="mail"]');await go('[data-mail="fwd"]');const {p}=await X(page);
 await stepIs(page,5);await go('[data-app="catalog"]');await go(`[data-offer="${p.offer}"]`);await stepIs(page,6);await go('[data-obj="specs"]');await stepIs(page,7);await go('[data-app="plan"]');await page.locator('#in_perLayer').focus();await page.keyboard.type(p.perLayer,{delay:80});
 await stepIs(page,8);await page.locator('#in_layers').focus();await page.keyboard.type('12',{delay:120});await expect(page.locator('#in_layers')).toHaveValue('12');await stepIs(page,9);expect(e).toEqual([])});

test('sabotaje 3-2: con cambio de altura (y sin él) cada paso de la solución explica la cifra que escribe en la casilla',async({page},ti)=>{const {e,go}=await begin(page,ti);
 for(const event of [true,false]){const c=genCase3(3,2,'2026-12-29',{product:'cosmetic',buyer:'b1',qty:40,maxH:160,event}),p=perfect3(c),X=expected3(c,p);await setCase(page,c,p,'list');await go('#seal');await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});
  await go('#czSol');const n=+(await page.locator('#dkNarrBox .nCount').textContent()).split('/')[1],K=[],V={};let chg=0;
  for(let i=1;i<=n;i++){await stepIs(page,i);const s=await page.evaluate(()=>({k:[...document.querySelectorAll('.nKeys>span')].map(x=>x.innerText).join(' ; '),v:Object.fromEntries([...document.querySelectorAll('.dkWin input.kIn')].map(x=>[x.id.slice(3),x.value])),m:(document.querySelector('.dkRead')||{}).innerText||''}));
   K.push(s.k);if(Object.values(s.v).some(Boolean))Object.assign(V,s.v);if(s.m.includes(String(event?c.event.maxH:'—')))chg++;
   if(s.v.perPallet&&!s.v.full)expect(s.k).toMatch(new RegExp(`→ ${s.v.layers} ;.*= ${s.v.perPallet} ;.*→ ${s.v.pallets}$`));if(s.v.full)expect(s.k).toContain(`= ${s.v.full.replace('.',',')} kg`);if(s.v.plGross){expect(s.k).toContain(`${s.v.plPallets} estibas`);expect(s.k).toContain(s.v.plGross.replace('.',','))}
   if(i<n)await go('#dNext')}
  expect(V.layers).toBe(String(X.layers));expect(chg).toBe(event?1:0);if(event)expect(K.join()).toContain(`Antes 160 cm, ahora ${c.event.maxH} cm`);await go('#dQuit');await go('#czAgain');await expect(page.locator('.dkRoom')).toBeVisible();await expect(page.locator('#dkArr')).toHaveCount(0,{timeout:9000});if(ti.project.use.hasTouch&&await page.locator('.dkSwitch button[data-pane="pc"]').isVisible())await go('.dkSwitch button[data-pane="pc"]')}
 expect(e).toEqual([])});

test('sabotaje 3-4, 3-5, 3-8 y 3-14: lote retenido, «ambiente» tecleado, plan de una caja por estiba y producto en el código',async({page},ti)=>{const {e,go}=await begin(page,ti);
 const d=genCase3(3,0,'2026-12-29',{product:'rose',lotKind:'accept',event:false}),q=perfect3(d);
 await setCase(page,d,{...q,perLayer:'1',layers:'1',perPallet:'1',pallets:String(d.qty),plPallets:String(d.qty)},'list');await go('#seal');await expect(page.locator('#wastePal')).toContainText('error grave',{timeout:6000});await expect(page.locator('.czJuan')).toContainText('más del doble');
 await go('#czAgain');await expect(page.locator('.dkRoom')).toBeVisible();await expect(page.locator('#dkArr')).toHaveCount(0,{timeout:9000});if(ti.project.use.hasTouch&&await page.locator('.dkSwitch button[data-pane="pc"]').isVisible())await go('.dkSwitch button[data-pane="pc"]');
 const c=genCase3(3,2,'2026-12-29',{product:'coffee',lotKind:'reject',event:false}),p=perfect3(c);await setCase(page,c,{...p,temp:''},'cold');await page.evaluate(()=>{window.__td.chainState().mode='chain'});
 await go('#in_temp');await page.keyboard.type('frio',{delay:30});await expect(page.locator('.dkNow')).toContainText('usa el botón Ambiente (sin frío)');for(let i=0;i<4;i++)await page.keyboard.press('Backspace');await page.keyboard.type('ambiente',{delay:30});await expect(page.locator('#in_temp')).toHaveValue('ambiente');await expect(page.locator('#in_temp')).not.toHaveClass(/k-bad/);
 await go('#seal');await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('.czJuan')).toContainText('Bien retenido');await expect(page.locator('main.cz')).toContainText('reinspeccionado y despachado (estimado del juego)');
 const code=(await page.locator('#rcode').textContent()).trim().slice(5).replace(/-/g,'+').replace(/_/g,'/');expect(JSON.parse(Buffer.from(code,'base64').toString('utf8')).pr).toBe('coffee'); expect(e).toEqual([])});

test('sabotaje 3-15, 3-16 y 3-20: la foto se describe sin dar la respuesta, la marca cabe en su marco y el repaso cambia de cifras',async({page},ti)=>{const {e,go}=await begin(page,ti);
 for(const fault of ['noTreat','noCountry','hand','sticker','badCode','noMark']){await setCase(page,genCase3(3,2,'2026-12-29',{product:'rose',event:false,offers:{fault}}),{},'catalog');
  const r=await page.evaluate(()=>[...document.querySelectorAll('.offer svg')].map(s=>({a:s.getAttribute('aria-label'),x:Math.max(0,...[...s.querySelectorAll('text')].filter(t=>!/Comic/.test(t.getAttribute('font-family'))).map(t=>{const b=t.getBBox();return b.x+b.width}))})));
  expect(r.length).toBe(4);for(const x of r){expect(x.a).toMatch(/^Foto: /);expect(x.a).not.toMatch(/falta|válid|complet|código ISO|no es/i);expect(x.x).toBeLessThan(93)}}
 await go('#czBk');await go('#mOk');const rules=['layers','pallets','cheap','aql'];
 for(const rule of rules){const seen=new Set();for(let i=0;i<4;i++){await page.evaluate(k=>{window.__td.G.chain.s03.nb={[k]:9}},rule);await go('#czProg');await go('#czReview');
   const o=await page.locator('.z-opt').allTextContents();expect(o.length).toBe(3);expect(new Set(o).size).toBe(3);seen.add(await page.locator('.czCard p').first().textContent()+o.slice().sort().join());await go('#czBk')}
  expect([rule,seen.size>1]).toEqual([rule,true])}
 expect(e).toEqual([])});
