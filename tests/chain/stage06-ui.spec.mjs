/* Cadena exportadora · etapa 6 (trámite aduanero): recorridos reales en computador y en celular (sección G de la etapa 6). */
import {test,expect} from '@playwright/test';import {openGame} from '../helpers/game.mjs';
const store=(s06={},sim='en',lang='es',extra={})=>({'tradeDesk.game':JSON.stringify({lang,chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s06:{induct:'2026-12-01',cine:'2026-12-01',...s06},...extra}})});
const tap=(page,mob)=>async sel=>{const el=page.locator(sel).locator('visible=true').first();if(mob)await el.tap();else await el.click()};
const stepIs=async(page,n)=>expect(page.locator('#dkNarrBox .nCount')).toHaveText(new RegExp('(^| )'+n+'/'),{timeout:6000});
async function open6(page,go){await go('#press');await go('#chainBtn');await expect(page.locator('.cz h1')).toBeVisible();await go('.czSt[data-st="6"]');await expect(page.locator('#mPractice')).toContainText(/etapa 6|stage 6/i)}
const X=page=>page.evaluate(()=>{const S=window.__td.chainState();return {c:S.c,p:window.__td.s06.perfect(S.c)}});
const pane=(page,mob)=>async w=>{if(mob)await page.locator(`.dkSwitch button[data-pane="${w}"]`).tap()};
const fill=async(page,sel,v)=>{await page.locator(sel).locator('visible=true').first().fill(String(v))};
async function doDocs(page,go,c,p,extra=[]){for(const k of [...Object.keys(p.docs),...extra])await go(`[data-doc="${k}"]`);await go('#sendDocs')}
async function doSae(page,go,c,p,over={}){const q={...p.sae,...over};for(const k of ['type','office','mode','place'])await page.locator('#sa_'+k).selectOption(q[k]);
 for(const k of ['hs','country','qty','pkgs','net','gross','fob','freight','ins','fito','fnc'])if(q[k]!=null&&q[k]!==''&&await page.locator('#sa_'+k).count())await fill(page,'#sa_'+k,q[k]);await go('#sendSae')}
async function doInsp(page,go,c,p){await go(`input[name=slot][value="${p.slot}"]`);await go('#sendSlot');
 for(const k of ['pkgs','gross','hs','fob']){await page.locator(`[data-act="${k}"]`).selectOption(p.act[k]);if(p.act[k]==='fix')await fill(page,`[data-val="${k}"]`,p.val[k])}await doEnt(page,p);await go('#sendRec')}
async function doEnt(page,p){for(const k of Object.keys(p.ent||{}))await page.locator(`[data-ent="${k}"]`).selectOption(p.ent[k])}
async function doNotice(page,go,p,status){await page.locator('#nt_etd').selectOption(status?{cleared:'booked',inspection:'next',held:'tbc'}[status]:p.notice.etd);await page.locator('#nt_status').selectOption(status||p.notice.status);await fill(page,'#nt_saeNo',p.notice.saeNo);await go('#sendNotice')}

test('primer día de la etapa 6: la inducción explica el puesto, el estudiante hace cada paso y termina con 100',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store({induct:''})});await open6(page,go);await go('#mPractice');await expect(page.locator('.modal h2')).toContainText('primer día');await go('#mOk');
 await stepIs(page,1);await go('#tNext');
 await stepIs(page,2);await go('[data-app="mail"]');await go('[data-mail="hand"]');
 const {c,p}=await X(page);expect(c.product).toBe('rose');expect(c.term).toBe('CIP');expect(c.sel).toBe('phys');
 await stepIs(page,3);await go('[data-obj="file"]');
 await stepIs(page,4);await go('[data-app="docs"]');await doDocs(page,go,c,p);
 await stepIs(page,5);await go('[data-obj="inv"]');
 await stepIs(page,6);await go('[data-app="sae"]');await doSae(page,go,c,p);
 await stepIs(page,7);await go('[data-app="insp"]');await go(`input[name=slot][value="${p.slot}"]`);await go('#sendSlot');
 await stepIs(page,8);for(const k of ['pkgs','gross','hs','fob'])await page.locator(`[data-act="${k}"]`).selectOption(p.act[k]);await doEnt(page,p);await go('#sendRec');
 await stepIs(page,9);await go('[data-app="notice"]');await doNotice(page,go,p);
 await stepIs(page,10);await go('#tSeal');await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});
 const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s06.induct).toBeTruthy();expect(Object.keys(C.s06.badges||{})).toEqual([]);expect(await page.evaluate(()=>window.__guideBad||[])).toEqual([]);expect(e).toEqual([])});

test('práctica de la etapa 6: declarar el total como FOB y adjuntar el certificado de origen restan y se explican con su fuente y su consecuencia',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:2})});await open6(page,go);
 let c,p;for(let i=0;i<8;i++){await go('#mPractice');await expect(page.locator('.dkScene canvas,#layer .modal #mNo').first()).toBeVisible();if(await page.locator('#layer .modal #mNo').isVisible())await go('#mNo');await expect(page.locator('.dkScene canvas')).toBeVisible();({c,p}=await X(page));if(c.term!=='FCA'&&c.sel!=='auto')break;await page.evaluate(()=>{const S=window.__td.chainState();S.c=null});await page.reload();await open6(page,go)}
 test.skip(c.term==='FCA'||c.sel==='auto','sin caso CPT o CIP con inspección en 8 intentos');
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="hand"]');await go('[data-app="docs"]');await doDocs(page,go,c,p,['origin']);
 await go('[data-app="sae"]');await doSae(page,go,c,p,{fob:String(c.doc.total)});
 const q=await X(page);const R=await page.evaluate(()=>{const S=window.__td.chainState(),g=window.__td.s06.expected(S.c,S.ans);return g.rows});
 await go('[data-app="insp"]');await go(`input[name=slot][value="${p.slot}"]`);await go('#sendSlot');
 for(const k of ['pkgs','gross','hs','fob']){await page.locator(`[data-act="${k}"]`).selectOption(R[k].act);if(R[k].act==='fix')await fill(page,`[data-val="${k}"]`,R[k].val)}await doEnt(page,p);await go('#sendRec');
 const st=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s06.expected(S.c,S.ans).status});
 await go('[data-app="notice"]');await doNotice(page,go,p,st);await expect(page.locator('#seal')).toBeEnabled();await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('85',{timeout:6000});await expect(page.locator('.z-later')).toContainText(/Et\. 8/);await expect(page.locator('.z-src').first()).toContainText(/ProColombia|formulario 600|ICA/);expect(e).toEqual([])});

test('modo cadena: la etapa 6 recibe la reserva, el puerto, el camión y la factura del mismo envío',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const h={stage:5,term:'CPT',product:'gulupa',qty:300,dest:'nl',destPlace:'Amsterdam Schiphol (AMS)',buyer:'b5',mode:'air',po:'PO-27777',invNo:'FV-2027-0777',pl:{pallets:3,net:690,gross:842},bkNo:'AWB-BKG-555123',
  opt:{id:'f2',code:'AV123',dep:20,arr:31,cut:15,fault:null},port:'bog',portName:'Bogotá, El Dorado (BOG)',doc4:{pi:{total:4321,term:'CPT',freight:400,premium:0,hs:'0810.90'},inv:{total:4321,term:'CPT',net:690,gross:842,pallets:3,hs:'0810.90'}},arrive:13,onTime:true,base:'2027-01-18'};
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:h})});await open6(page,go);await go('#mChain');await expect(page.locator('.dkPlaque .chip')).toContainText(/etapa 6 de 9/);
 const {c}=await X(page);expect(c.product).toBe('gulupa');expect(c.po).toBe('PO-27777');expect(c.doc.gross).toBe(842);expect(c.fob).toBe(3921);expect(c.bkNo).toBe('AWB-BKG-555123');expect(c.arrive).toBe(13);expect(e).toEqual([])});

test('con todo en español el relevo y el aviso al comprador están en español',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:1},'es','es')});await open6(page,go);await go('#mPractice');await P('pc');
 await go('[data-app="mail"]');await go('[data-mail="hand"]');await expect(page.locator('.dkRead')).toContainText('Les entrego para el despacho');
 const {c,p}=await X(page);await go('[data-app="docs"]');await doDocs(page,go,c,p);await go('[data-app="sae"]');await doSae(page,go,c,p);
 if(c.sel!=='auto'){await go('[data-app="insp"]');await doInsp(page,go,c,p)}await go('[data-app="notice"]');await expect(page.locator('#ntPrev')).toContainText('Estado del despacho');expect(e).toEqual([])});

test('retirar la SAE para corregirla anula la selectividad y la inspección sin perder lo escrito',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:3})});await open6(page,go);await go('#mPractice');await P('pc');const {c,p}=await X(page);
 await go('[data-app="docs"]');await doDocs(page,go,c,p);await go('[data-app="sae"]');await doSae(page,go,c,p);await expect(page.locator('.saeNo')).toContainText('SAE-');
 await go('#editSae');await expect(page.locator('.saeNo')).not.toContainText('SAE-');await expect(page.locator('#sa_gross')).toHaveValue(String(p.sae.gross));
 const a=await page.evaluate(()=>window.__td.chainState().ans);expect(a.saeSent).toBe(false);expect(a.slotSent).toBe(false);expect(e).toEqual([])});

test('la guía del auxiliar de aduanas tiene sus pestañas y la tabla de permisos por producto',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const e=await openGame(page,{storage:store()});await open6(page,go);await go('#czLessons');await expect(page.locator('.gwrap h1')).toContainText(/auxiliar de agencia de aduanas/i);
 await expect(page.locator('.gwrap')).toContainText(/ICA/);expect(e).toEqual([])});

test('la etapa 6 abre con su cinemática una sola vez y se puede saltar',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob);
 const st=store();const g=JSON.parse(st['tradeDesk.game']);delete g.chain.s06.cine;st['tradeDesk.game']=JSON.stringify(g);
 const e=await openGame(page,{storage:st});await open6(page,go);await go('#mPractice');await expect(page.locator('#cin')).toBeVisible();await go('#cinSkip');
 await expect(page.locator('.dkScene canvas')).toBeVisible();const C=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain);expect(C.s06.cine).toBeTruthy();expect(e).toEqual([])});

test('sabotaje: Escape dentro de una casilla solo sale de la casilla y Escape al cerrar una ventana no abre «¿salir del caso?»',async({page},ti)=>{test.skip(!!ti.project.use.hasTouch,'teclado: solo escritorio');const go=tap(page,false);
 const e=await openGame(page,{storage:store({idx:3})});await open6(page,go);await go('#mPractice');const {c,p}=await X(page);await go('[data-app="docs"]');await doDocs(page,go,c,p);await go('[data-app="sae"]');
 await page.locator('#sa_hs').click();await page.keyboard.press('Escape');await expect(page.locator('#layer .modal')).toHaveCount(0);
 await go('#czGuide');await expect(page.locator('#layer .modal')).toHaveCount(1);await page.keyboard.press('Escape');await expect(page.locator('#layer .modal')).toHaveCount(0);expect(e).toEqual([])});

test('modo cadena: los errores que dejaron las etapas 1, 4 y 5 se ven al llegar, cambian el caso y salen en el resultado',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const h={stage:5,term:'CPT',product:'gulupa',qty:300,dest:'nl',destPlace:'Amsterdam Schiphol (AMS)',buyer:'b5',mode:'air',po:'PO-27777',invNo:'FV-2027-0777',pl:{pallets:3,net:690,gross:842},bkNo:'AWB-BKG-555123',
  opt:{id:'f2',code:'AV123',dep:20,arr:31,cut:15,fault:null},port:'bog',portName:'Bogotá, El Dorado (BOG)',doc4:{pi:{total:4321,term:'CPT',freight:400,premium:0,hs:'0810.90'},inv:{total:4321,term:'CPT',net:690,gross:812,pallets:3,hs:'0810.90'}},arrive:13,onTime:true,base:'2027-01-18'};
 const pendingLater=[{from:1,k:'ponal',st:6,t:['The Anti-narcotics inspection cannot be requested.','No se podrá pedir la inspección antinarcóticos.']},{from:4,k:'pl',st:6,t:['Export customs stops the cargo.','La aduana de salida detiene la carga.']},{from:3,k:'ispm',st:9,t:['x','NO DEBE SALIR']}];
 const e=await openGame(page,{storage:store({},'en','es',{lastHandoff:h,pendingLater})});await open6(page,go);await go('#mChain');
 await expect(page.locator('#kInh')).toContainText('2 errores de etapas anteriores');await expect(page.locator('#kInh')).toContainText('no está inscrita ante la Policía Antinarcóticos');await expect(page.locator('#kInh')).not.toContainText('NO DEBE SALIR');
 const {c,p}=await X(page);expect(c.sel).toBe('phys');expect(c.doc.gross).toBe(842);expect(c.invDiff.gross).toBe(812);expect(p.slot).toBe('roll');
 await P('desk');await go('[data-obj="inv"]');await expect(page.locator('.memo')).toContainText('la factura dice 812');
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="hand"]');await expect(page.locator('.dkRead')).toContainText('anti-narcotics police module');await go('#mBack');await go('[data-mail="fwd"]');await expect(page.locator('.dkRead')).toContainText('cleared for export');
 await go('[data-app="docs"]');await doDocs(page,go,c,p);await go('[data-app="sae"]');await doSae(page,go,c,p);await go('[data-app="insp"]');await doInsp(page,go,c,p);await go('[data-app="notice"]');await doNotice(page,go,p);await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('#inhRes')).toContainText('Et. 4');expect(e).toEqual([])});

test('la SAE que no cuadra con la reserva se devuelve una vez diciendo qué casillas, sin dar el dato, y corregirla vale la mitad',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:1})});await open6(page,go);await go('#mPractice');await P('pc');const {c,p}=await X(page);const other=['bog','ctg','bun'].find(k=>k!==c.port);
 await go('[data-app="docs"]');await doDocs(page,go,c,p);await go('[data-app="sae"]');await doSae(page,go,c,p,{office:other});
 await expect(page.locator('#saeBad')).toContainText('aduana de salida');await expect(page.locator('.saeNo')).not.toContainText('SAE-');
 await page.locator('#sa_office').selectOption(c.port);await go('#sendSae');await expect(page.locator('.saeNo')).toContainText('SAE-');
 const it=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s06.grade(S.c,S.ans).items.find(i=>i.id==='office')});expect(it.ok).toBe(false);expect(it.pts).toBe(1);expect(e).toEqual([])});

test('embarque automático: el resultado no muestra «Inspección 0/30» y dice por qué',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:1})});await open6(page,go);let c,p;
 for(let i=0;i<20;i++){await go('#mPractice');await expect(page.locator('.dkScene canvas,#layer .modal #mNo').first()).toBeVisible();if(await page.locator('#layer .modal #mNo').isVisible())await go('#mNo');await expect(page.locator('.dkScene canvas')).toBeVisible();({c,p}=await X(page));if(c.sel==='auto')break;await page.evaluate(()=>{const g=JSON.parse(localStorage.getItem('tradeDesk.game'));delete g.chain.s06.wip;localStorage.setItem('tradeDesk.game',JSON.stringify(g))});await page.reload();await open6(page,go)}
 test.skip(c.sel!=='auto','sin embarque automático en 20 intentos');
 await P('pc');await go('[data-app="mail"]');await go('[data-mail="hand"]');await go('[data-app="docs"]');await doDocs(page,go,c,p);await go('[data-app="sae"]');await doSae(page,go,c,p);await go('[data-app="notice"]');await doNotice(page,go,p);await go('#seal');
 await expect(page.locator('.z-score .z-big')).toHaveText('100',{timeout:6000});await expect(page.locator('.z-bars')).not.toContainText('Inspección');await expect(page.locator('.czCard').first()).toContainText('70 puntos');expect(e).toEqual([])});

test('ronda 2: el aviso de solicitud devuelta queda a la vista, el acta conserva el lugar al escoger y el expediente se bloquea con la cita',async({page},ti)=>{const mob=!!ti.project.use.hasTouch,go=tap(page,mob),P=pane(page,mob);
 const e=await openGame(page,{storage:store({idx:1})});await open6(page,go);await go('#mPractice');await P('pc');
 await page.evaluate(async()=>{const S=window.__td.chainState();});const {c,p}=await X(page);const other=['bog','ctg','bun'].find(k=>k!==c.port);
 await go('[data-app="docs"]');await doDocs(page,go,c,p);await go('[data-app="sae"]');await doSae(page,go,c,p,{office:other});await expect(page.locator('#saeBad')).toBeInViewport();
 await page.locator('#sa_office').selectOption(c.port);await go('#sendSae');test.skip(c.sel==='auto','embarque automático');
 await go('[data-app="insp"]');await go(`input[name=slot][value="${p.slot}"]`);await go('#sendSlot');
 if(!mob){await page.locator('[data-act="fob"]').selectOption('ok');const t=await page.evaluate(()=>{const w=document.querySelector('.dkWin');w.scrollTop=9999;const x=w.scrollTop;const s=document.querySelector('[data-act="hs"]');s.value='ok';s.onchange();return [x,document.querySelector('.dkWin').scrollTop]});expect(t[0]).toBeGreaterThan(0);expect(t[1]).toBe(t[0])}
 await go('[data-app="docs"]');await expect(page.locator('[data-doc="inv"]')).toBeDisabled();expect(e).toEqual([])});
