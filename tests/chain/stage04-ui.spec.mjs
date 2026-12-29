/* Cadena exportadora · etapa 4 (documentos): recorridos reales en computador y en celular (sección G de la etapa 4). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
import {genCase2} from '../../src/chain/stage02/cases.js';
import {grade2,perfect2} from '../../src/chain/stage02/grade.js';
import {LATER2} from '../../src/chain/stage02/data.js';
import {genCase3} from '../../src/chain/stage03/cases.js';
import {grade3,perfect3} from '../../src/chain/stage03/grade.js';
import {LATER3} from '../../src/chain/stage03/data.js';
import {carryLater} from '../../src/chain/kit/inherit.js';
import {genCase4} from '../../src/chain/stage04/cases.js';
import {grade4,perfect4} from '../../src/chain/stage04/grade.js';
import {genCase5} from '../../src/chain/stage05/cases.js';
import {grade5,perfect5} from '../../src/chain/stage05/grade.js';
const store=(s04={},sim='en',lang='es',extra={})=>({'tradeDesk.game':JSON.stringify({lang,chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s04:{induct:'2026-12-01',cine:'2026-12-01',...s04},...extra}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).first();if(mob)await el.tap();else await el.click()};
const stepIs=async(page,n)=>expect(page.locator('#dkNarrBox .nCount')).toHaveText(new RegExp('(^| )'+n+'/'),{timeout:6000});
async function open4(page,go){await go('#press');await go('#chainBtn');await expect(page.locator('.cz h1')).toBeVisible();await go('.czSt[data-st="4"]');await expect(page.locator('#mPractice')).toContainText(/etapa 4|stage 4/i)}
const X=page=>page.evaluate(()=>{const S=window.__td.chainState();return {c:S.c,p:window.__td.s04.perfect(S.c),X:window.__td.s04.expected(S.c)}});
const pane=(page,mob)=>async w=>{if(mob)await page.locator(`.dkSwitch button[data-pane="${w}"]`).tap()};
const fill=async(page,sel,v)=>{await page.locator(sel).fill(String(v))};
async function fillInv(page,p){for(const k of ['invNo','port','desc','hs','qty','unit','total','place','pallets','boxes','net','gross'])await fill(page,'#in_'+k,p[k]);
 for(const k of ['freight','ins','goods'])if(await page.locator('#in_'+k).count())await fill(page,'#in_'+k,p[k]);await page.locator('#selTerm4').selectOption(p.term);await page.locator('#selPay4').selectOption(p.pay)}

test('primer día de la etapa 4: la inducción explica el puesto, el estudiante hace cada paso y termina con 100',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:''})});await open4(page,go);await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('primer día');await go('#mOk');
 const nx=()=>go('#tNext');await stepIs(page,1);await nx();
 await stepIs(page,2);await go('[data-obj="pi"]');
 await stepIs(page,3);await go('[data-app="mail"]');await go('[data-mail="fwd"]');await expect.poll(()=>page.evaluate(()=>window.__td.chainState().tour.tg)).toBe('#mBack');await go('#mBack');await go('[data-mail="agency"]');
 const {c,p}=await X(page);expect(c.product).toBe('cosmetic');expect(c.origin).toBe('invDecl');
 await stepIs(page,4);await go('[data-app="inv"]');await fill(page,'#in_invNo',p.invNo);await fill(page,'#in_port',p.port);
 await stepIs(page,5);await fill(page,'#in_desc','Natural soap bars and creams, gift sets');await fill(page,'#in_hs',p.hs);
 await stepIs(page,6);for(const k of ['qty','unit','total','place'])await fill(page,'#in_'+k,p[k]);await page.locator('#selTerm4').selectOption(p.term);await page.locator('#selPay4').selectOption(p.pay);
 await stepIs(page,7);await go('[data-obj="pl"]');
 await stepIs(page,8);await go('[data-app="inv"]');for(const k of ['pallets','boxes','net','gross','freight','ins','goods'])await fill(page,'#in_'+k,p[k]);
 await stepIs(page,9);await go('[data-app="origin"]');await go('input[name=org][value=invDecl]');
 await stepIs(page,10);await go('[data-app="review"]');for(const k of c.errs)await go(`[data-flag="${k}"]`);
 await stepIs(page,11);await go('[data-app="send"]');for(const k of c.errs)await fill(page,`input[data-fix="${k}"]`,p.fix[k]);await fill(page,'#note4',p.note);await go('#sendFix');
 await stepIs(page,12);await go('#tSeal');await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s04.induct).toBeTruthy();expect(Object.keys(C.s04.badges||{})).toEqual([]);expect(await page.evaluate(()=>window.__guideBad||[])).toEqual([]);expect(e).toEqual([])});

test('práctica de la etapa 4: total de la primera cotización y una diferencia sin ver; cada error con regla, fuente y consecuencia',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:3})});await open4(page,go);await go('#mPractice');await expect(page.locator('.dkScene canvas')).toBeVisible();
 const {c,p}=await X(page);await P('pc');await go('[data-app="mail"]');await go('[data-mail="fwd"]');await go('[data-app="mail"]');await go('[data-mail="agency"]');await expect(page.locator('#seal')).toBeDisabled();
 await go('[data-app="inv"]');await fillInv(page,p);await fill(page,'#in_qty','1');
 await go('[data-app="origin"]');await go(`input[name=org][value=${p.origin}]`);
 await go('[data-app="review"]');for(const k of c.errs.slice(1))await go(`[data-flag="${k}"]`);
 await go('[data-app="send"]');for(const k of c.errs.slice(1))await fill(page,`input[data-fix="${k}"]`,p.fix[k]);await fill(page,'#note4',p.note);await go('#sendFix');
 await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).not.toHaveText('100',{timeout:6000});
 await expect(page.locator('.z-later')).toContainText(/Et\. [67]/);await expect(page.locator('.z-src').first()).toBeVisible();await expect(page.locator('#rcode')).toContainText('TDC1-');
 await go('#czSol');await stepIs(page,1);await go('#dQuit');await go('#czHub');expect(e).toEqual([])});

test('la solución de la clase de la etapa 4 avanza con las flechas y se puede salir',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'teclado');
 const e=await openGame(page,{storage:store()});await open4(page,tap(page,false));await page.locator('#mDemo').click();await stepIs(page,1);
 const n=await page.locator('#dkNarrBox .nCount').textContent(),total=+n.split('/')[1];expect(total).toBeGreaterThanOrEqual(6);
 for(let i=2;i<=total;i++){await page.keyboard.press('ArrowRight');await stepIs(page,i)}await page.locator('#dQuit').click();await expect(page.locator('#mPractice')).toBeVisible();expect(e).toEqual([])});

test('con todo en español los correos y la solicitud de corrección están en español',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2},'es','es')});await open4(page,go);await go('#mPractice');await P('pc');
 await go('[data-app="mail"]');await go('[data-mail="agency"]');await expect(page.locator('.dkRead')).toContainText('borrador de la declaración');
 const {c}=await X(page);await go('[data-app="review"]');await go(`[data-flag="${c.errs[0]}"]`);await go('[data-app="send"]');await expect(page.locator('#mprev4')).toContainText('Por favor corrijan');expect(e).toEqual([])});

test('modo cadena: la etapa 4 recibe la proforma y la lista de empaque del mismo envío',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const h={stage:3,po:'PO-25555',ref:'PO-25555',product:'fl_carn',qty:24,mode:'air',dest:'us',destPlace:'Miami (MIA)',buyer:'b9',ship:'2027-01-20',pallets:2,palletType:'wood',totNet:180.6,totGross:310,
  pi:{total:1234.56,unitPrice:51.44,term:'FCA',place:'bog',placeTxt:'Bogotá, El Dorado Airport',pay:'cia',freight:300,premium:0,hs:'0603.12'}};
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:h})});await open4(page,go);await go('#mChain');await expect(page.locator('.dkPlaque .chip')).toContainText(/etapa 4 de 9/);
 const {c}=await X(page);expect(c.product).toBe('fl_carn');expect(c.pi.total).toBe(1234.56);expect(c.pl.gross).toBe(310);expect(c.po).toBe('PO-25555');expect(c.origin).toBe('apc');expect(e).toEqual([])});

test('la guía del analista documental tiene sus pestañas y la tabla de pruebas de origen',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store()});await open4(page,go);await go('#czLessons');await expect(page.locator('.gwrap h1')).toContainText(/analista documental/i);
 await expect(page.locator('.gnav a')).toHaveCount(6);await expect(page.locator('#g-data')).toContainText('BSF459');expect(e).toEqual([])});

test('la etapa 4 abre con su cinemática una sola vez y se puede saltar',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const st=store();const g=JSON.parse(st['tradeDesk.game']);delete g.chain.s04.cine;st['tradeDesk.game']=JSON.stringify(g);
 const e=await openGame(page,{storage:st});await open4(page,go);await go('#mPractice');await expect(page.locator('#cin')).toBeVisible();await go('#cinSkip');
 await expect(page.locator('.dkTray').first()).toBeVisible({timeout:8000});const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s04);expect(C.cine).toBeTruthy();expect(e).toEqual([])});

test('en celular la factura y los borradores caben sin desplazamiento lateral',async({page},ti)=>{test.skip(!ti.project.use.hasTouch,'celular');const go=tap(page,true),P=pane(page,true);
 const e=await openGame(page,{storage:store()});await open4(page,go);await go('#mPractice');await P('pc');
 for(const app of ['inv','origin','review','send']){await go(`[data-app="${app}"]`);const over=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(over).toBeLessThanOrEqual(1)}expect(e).toEqual([])});

test('en la cadena: los errores de antes cambian el caso, la caja reempacada obliga a rehacer y los borradores van en el idioma del documento',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 /* the handoff and what is pending come from the real stages 2 and 3 */
 const c2=genCase2(20270101,1,'2027-01-11',{product:'rose'}),a2=perfect2(c2,'en');a2.piPay=a2.pay==='lc'?'oa':'lc';a2.piValid='';const g2=grade2(c2,a2);
 const c3=genCase3(20270101,1,'2027-01-13',{from:g2.handoff}),a3=perfect3(c3);a3.plGross=String(+a3.plGross+90);const g3=grade3(c3,a3);
 const C={};carryLater(C,2,g2.later.map(k=>({k,st:LATER2[k].st,t:LATER2[k].t})));carryLater(C,3,g3.later.map(k=>({k,st:LATER3[k].st,t:LATER3[k].t})));
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:g3.handoff,pendingLater:C.pendingLater})});await open4(page,go);await go('#mChain');
 await expect(page.locator('#kInh')).toContainText(/orden de compra/);await expect(page.locator('#kInh')).toContainText(/báscula/);
 const {c,p}=await X(page);expect(c.inhKeys).toEqual(expect.arrayContaining(['piDiff','noValid','weight']));expect(c.mid).toBeTruthy();
 await P('pc');for(const id of ['po','scale','rate','fwd','agency']){await go('[data-app="mail"]');await go(`[data-mail="${id}"]`)}
 await go('[data-app="mail"]');await expect(page.locator('[data-mail="wh"]')).toHaveCount(0);
 await go('[data-app="inv"]');await fillInv(page,p);
 await go('[data-app="mail"]');await go('[data-mail="wh"]');await expect(page.locator('.dkRead')).toContainText(String(c.mid.gross));
 await go('[data-app="review"]');await expect(page.locator('.draft').first()).toContainText('Gross weight');await expect(page.locator('.draft').first()).toContainText('Consignee');
 await go('[data-app="origin"]');await go(`input[name=org][value=${p.origin}]`);await go('[data-app="review"]');for(const k of c.errs)await go(`[data-flag="${k}"]`);
 await go('[data-app="send"]');for(const k of c.errs)await fill(page,`input[data-fix="${k}"]`,p.fix[k]);await expect(page.locator('#mprev4')).not.toContainText(/Piezas|Peso/);
 await go('#sendFix');await expect(page.locator('#seal')).toBeDisabled();await fill(page,'#note4',p.note);await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('#inhRes')).toContainText(/purchase order|orden de compra/);expect(e).toEqual([])});

test('ronda 2: solo la casilla que no se entiende lleva aviso, las cifras largas se leen completas y la unidad no estorba',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store()});await open4(page,go);await go('#mPractice');await P('pc');await go('[data-app="inv"]');
 await expect(page.locator('.kBad:visible')).toHaveCount(0);const {p}=await X(page);
 await fill(page,'#in_gross','612 lb');await expect(page.locator('#bad_in_gross')).toBeVisible();await expect(page.locator('.kBad:visible')).toHaveCount(1);
 await fill(page,'#in_gross',p.gross+' kg');await expect(page.locator('.kBad:visible')).toHaveCount(0);
 await fill(page,'#in_hs','0603.11.00.00');await fill(page,'#in_total','45826.00');await fill(page,'#in_unit','11941.60');
 for(const w of mob?[390]:[1280,1366,1920]){if(!mob)await page.setViewportSize({width:w,height:900});
  expect(await page.evaluate(()=>['in_hs','in_total','in_unit','in_qty'].filter(id=>{const i=document.getElementById(id);return i.scrollWidth>i.clientWidth+1})),'ancho '+w).toEqual([])}
 expect(e).toEqual([])});

/* ---------- sabotaje, ronda 1 ---------- */
/* a coffee shipment from the real stages 2 and 3: wrong total, a place nobody knows, CFR, and a packing list that fails the scale */
function badChain(){const c2=genCase2(2,3,'2027-01-11',{product:'coffee'}),a2=perfect2(c2,'en');a2.term='CFR';a2.placeTxt='Airport of destination';a2.piTotal='98423.33';const g2=grade2(c2,a2);
 const c3=genCase3(2,1,'2027-01-13',{from:g2.handoff}),a3=perfect3(c3);a3.plGross=String(+a3.plGross*1.2);const g3=grade3(c3,a3),C={};
 carryLater(C,2,g2.later.map(k=>({k,st:LATER2[k].st,t:LATER2[k].t})));carryLater(C,3,g3.later.map(k=>({k,st:LATER3[k].st,t:LATER3[k].t})));
 return {lastHandoff:g3.handoff,pendingLater:C.pendingLater}}
test('sabotaje 1: CFR se puede escoger, el lugar errado se avisa, los textos mandan a la orden de compra y a la báscula, y el café va en sacos',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({},'en','es',badChain())});await open4(page,go);await go('#mChain');await expect(page.locator('#kInh')).toContainText(/orden de compra/);
 let {c,p}=await X(page);expect(c.pi.term).toBe('CFR');
 await P('desk');await go('[data-obj="pi"]');await expect(page.locator('.dkPaper')).toContainText('98,423.33');await expect(page.locator('.dkPaper')).toContainText('no es el lugar del trato');
 await go('[data-obj="pl"]');await expect(page.locator('.dkPaper')).toContainText('Sacos');await expect(page.locator('.dkPaper')).not.toContainText(/Caja|—/);
 await P('pc');for(const id of ['po','scale','fwd','agency']){await go('[data-app="mail"]');await go(`[data-mail="${id}"]`)}
 await expect(page.locator('.dkTray').first()).toContainText('orden de compra');await expect(page.locator('.dkTray').first()).toContainText('báscula');
 await go('[data-app="inv"]');await fillInv(page,p);await expect(page.locator('#selTerm4')).toHaveValue('CFR');p=(await X(page)).p;
 /* the mistakes the texts used to send to: the wrong pro forma and the packing list */
 await fill(page,'#in_total','98423.33');await fill(page,'#in_gross',String(c.plBad.gross));await fill(page,'#in_place','Airport of destination');
 await go('[data-app="origin"]');await go(`input[name=org][value=${p.origin}]`);await go('[data-app="review"]');for(const k of c.errs)await go(`[data-flag="${k}"]`);
 await go('[data-app="send"]');for(const k of c.errs)await fill(page,`input[data-fix="${k}"]`,p.fix[k]);await fill(page,'#note4',p.note);await go('#sendFix');await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('88',{timeout:6000});const all=(await page.locator('.z-item').allInnerTexts()).join('\n');
 expect(all).toContain('orden de compra');expect(all).toContain('manda el último pesaje');expect(all).toContain('La proforma traía Airport of destination');expect(all).not.toContain('proforma final');
 await go('#czSol');await stepIs(page,1);expect(e).toEqual([])});

test('sabotaje 1: un caso guardado con la prueba de origen vieja se retoma con la tabla de hoy',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 let c;for(let s=1;;s++){c=genCase4(s,1,'2027-01-15');if(c.dest==='jp'&&c.product==='rose')break}c.origin='gsp';
 const e=await openGame(page,{storage:store({idx:3,wip:{mode:'practice',c,ans:{},ui:{}}})});await open4(page,go);await go('#mPractice');await go('#mOk');await expect(page.locator('.dkTray').first()).toBeVisible();
 const {p}=await X(page);expect(p.origin).toBe('none');expect(await page.evaluate(()=>{const S=window.__td.chainState(),g=window.__td.s04.grade(S.c,window.__td.s04.perfect(S.c));return g.score})).toBe(100);expect(e).toEqual([])});

test('sabotaje 1: un número de factura con HTML no entra como etiqueta en la etapa 6',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const c=genCase4(7,1,'2027-01-15',{product:'rose',buyer:'b1'}),g4=grade4(c,{...perfect4(c),invNo:'FV<img src=x onerror="window.__pwn=1">'}),c5=genCase5(7,1,'2027-01-18',{from:g4.handoff}),h=grade5(c5,perfect5(c5,'en')).handoff;expect(h.invNo).toContain('<IMG');
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:h,s05:{induct:'x',cine:'x'},s06:{induct:'x',cine:'x'}})});await go('#press');await go('#chainBtn');await go('.czSt[data-st="6"]');await go('#mChain');await expect(page.locator('.dkTray').first()).toBeVisible();
 let fito=false;for(const o of await page.locator('.dkObj').evaluateAll(x=>x.map(y=>y.dataset.obj)))if(o!=='phone'){const el=page.locator(`.dkObj[data-obj="${o}"]`);await el.click();fito=fito||/fitosanitario/i.test(await page.locator('.dkPaper').innerText())&&/FV<IMG/.test(await page.locator('.dkPaper').innerText());expect(await page.locator('img[src="X" i]').count(),o).toBe(0)}
 expect(fito).toBe(true);expect(await page.evaluate(()=>window.__pwn)).toBeUndefined();expect(e).toEqual([])});

/* ---------- sabotaje, ronda 2 ---------- */
function realChain(mut2,mut3=()=>{},seed=1){const c2=genCase2(seed,1+seed%4,'2027-01-11',{}),a2=perfect2(c2,'en');mut2(a2,c2);const g2=grade2(c2,a2),c3=genCase3(seed,1,'2027-01-13',{from:g2.handoff}),a3=perfect3(c3);mut3(a3);const g3=grade3(c3,a3),C={};
 carryLater(C,2,g2.later.map(k=>({k,st:LATER2[k].st,t:LATER2[k].t})));carryLater(C,3,g3.later.map(k=>({k,st:LATER3[k].st,t:LATER3[k].t})));return {a2,a3,real:g3.handoff.real,extra:{lastHandoff:g3.handoff,pendingLater:C.pendingLater}}}
test('sabotaje 2-1, 2, 3 y 6: cada papel muestra lo que se escribió, y la orden y la báscula lo real',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const {a2,real,extra}=realChain(a=>{a.piQty=String(+a.piQty+10);a.piPay='';a.piLead='3';a.placeTxt='Airport of destination'},a=>{a.plGross=(a.plGross*1.2).toFixed(1);a.plNet=''});
 const e=await openGame(page,{storage:store({},'en','es',extra)});await open4(page,go);await go('#mChain');const {c}=await X(page);
 await P('desk');await go('[data-obj="pi"]');const pi=page.locator('.dkPaper');await expect(pi).toContainText(`${a2.piQty} `);await expect(pi).toContainText('3 días');await expect(pi.locator('tr',{hasText:'Forma de pago'})).toContainText('—');await expect(pi).toContainText('no es el lugar del trato');await expect(pi).not.toContainText('no es un lugar válido');
 await go('[data-obj="pl"]');const pl=page.locator('.dkPaper');await expect(pl.locator('tr',{hasText:'Peso neto'})).toContainText('—');await expect(pl).toContainText('tiquete de báscula');
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="po"]');await expect(page.locator('.dkRead')).toContainText(`Quantity: ${c.qty}`);await expect(page.locator('.dkRead')).toContainText(`Lead time: ${c.pi.lead} days`);
 await go('[data-app="mail"]');if(await page.locator('#mBack').isVisible())await go('#mBack');await go('[data-mail="scale"]');await expect(page.locator('.dkRead')).toContainText(`Gross weight: ${real.gross} kg`);await expect(page.locator('.dkRead')).toContainText(`Net weight: ${real.net} kg`);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(0);expect(e).toEqual([])});
test('sabotaje 2-1: la proforma coherente con un precio propio bajo no trae orden de compra ni aviso de proforma',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const {a2,extra}=realChain(a=>{for(const q of ['exw','fca','cpt','cip'])if(a[q])a[q]=(a[q]*.94).toFixed(2);const u=(a.piUnit*.94).toFixed(2);a.piUnit=u;a.piTotal=(u*a.piQty).toFixed(2)});
 const e=await openGame(page,{storage:store({},'en','es',extra)});await open4(page,go);await go('#mChain');const {c}=await X(page);expect(c.pi.total).toBeCloseTo(+a2.piTotal,2);
 await P('pc');await go('[data-app="mail"]');await expect(page.locator('[data-mail="fwd"]')).toBeVisible();await expect(page.locator('[data-mail="po"]')).toHaveCount(0);expect(e).toEqual([])});
test('sabotaje 2-10: la solución dice que corrige el lugar y la subpartida',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const {extra}=realChain(a=>{a.placeTxt='Airport of destination'});extra.lastHandoff.pi.hs='0101.21';
 const e=await openGame(page,{storage:store({},'en','es',extra)});await open4(page,go);await go('#mChain');await expect(page.locator('.dkTray').first()).toBeVisible();
 await page.evaluate(()=>{const S=window.__td.chainState();Object.assign(S.ans,window.__td.s04.perfect(S.c),{note:'x'});for(const k of ['fwd','agency','app:review','rvDex','rvAwb'])S.ui.seen[k]=true;window.__td.render()});await go('#seal');await go('#czSol');await stepIs(page,1);await go('#dNext');await stepIs(page,2);
 await expect(page.locator('#dkNarrBox')).toContainText('el lugar se corrige');await expect(page.locator('#dkNarrBox')).toContainText('sale de la clasificación');expect(e).toEqual([])});
