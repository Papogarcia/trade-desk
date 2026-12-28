import {chromium,devices} from '@playwright/test';
const OUT='tools/tmp/eval2/';
const seed=(sim='en',lang='es',extra={})=>JSON.stringify({lang,chainSim:sim,mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'2026-12-01'},...extra}});
async function open(browser,{mobile=false,theme='dark',sim='en',lang='es',rm=false,extra={}}={}){
 const ctx=await browser.newContext(mobile?{...devices['Pixel 7']}:{viewport:{width:1366,height:820}, reducedMotion: rm?'reduce':'no-preference'});
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(String(e)));page.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
 await page.addInitScript(([s,t])=>{if(!sessionStorage.getItem('__s')){localStorage.clear();localStorage.setItem('tradeDesk.game',s);localStorage.setItem('tradeDesk.theme',t);sessionStorage.setItem('__s','1')}},[seed(sim,lang,extra),theme]);
 await page.goto('http://localhost:5181/?test=1');await page.waitForFunction(()=>!!window.__td,null,{timeout:20000});
 const go=async s=>{const el=page.locator(s).first();if(mobile)await el.tap();else await el.click()};
 await go('#press');await go('#chainBtn');await page.waitForTimeout(400);await go('.czSt[data-st="2"]');await page.waitForTimeout(300);
 return {ctx,page,go,errs}}
const b=await chromium.launch();
const mode=process.argv[2]||'desk';
if(mode==='desk'){
 const {page,go,errs,ctx}=await open(b,{theme:'dark'});
 await page.screenshot({path:OUT+'01-menu-dark.png'});
 await go('#mPractice');await page.waitForTimeout(600);await page.screenshot({path:OUT+'02-arrival.png'});
 await page.waitForTimeout(3000);await page.screenshot({path:OUT+'03-desk-dark.png'});
 const c=await page.evaluate(()=>window.__td.chainState().c);console.log('case',JSON.stringify({p:c.product,mode:c.mode,want:c.want,ask:c.askTerm,profile:c.profile,counter:c.counter}));
 await go('[data-app="mail"]');await go('[data-mail="rfq"]');await page.waitForTimeout(200);await page.screenshot({path:OUT+'04-rfq.png'});
 await go('[data-app="sheet"]');await page.screenshot({path:OUT+'05-sheet.png',fullPage:true});
 await go('[data-obj="memo"]');await page.screenshot({path:OUT+'06-memo.png',fullPage:true});
 await go('[data-obj="notes"]');await page.screenshot({path:OUT+'07-notes.png'});
 // fill everything perfect then screenshots of nego and PI
 const p=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s02.perfect(S.c,'en')});
 await page.locator('#selTerm').selectOption(p.term);await page.locator('#selPlace').selectOption(p.place);
 for(const k of ['exw','fca','frt','cpt','cip'])if(await page.locator('#in_'+k).count())await page.locator('#in_'+k).fill(p[k]);
 // check that switching apps keeps values
 await go('[data-app="mail"]');await go('[data-app="sheet"]');const kept=await page.locator('#in_exw').inputValue();console.log('exw kept after switch',kept===p.exw);
 await go('[data-app="credit"]');await page.screenshot({path:OUT+'08-credit.png'});await go(`input[name=pay][value=${p.pay}]`);
 await go('[data-app="mail"]');await go('[data-mail="counter"]');await page.screenshot({path:OUT+'09-counter.png'});
 await go('[data-app="nego"]');await page.locator('#in_maxD').fill(p.maxD);await go(`input[name=dec][value=${p.dec}]`);if(p.dec==='partial')await page.locator('#in_offerD').fill(p.offerD);
 for(const [k,v] of Object.entries(p.mail))if(await page.locator(`[data-km="${k}:${v}"]`).count())await go(`[data-km="${k}:${v}"]`);
 await page.screenshot({path:OUT+'10-nego.png',fullPage:true});
 await go('[data-app="pi"]');await page.locator('#in_piQty').fill(p.piQty);await page.locator('#in_piUnit').fill(p.piUnit);await page.locator('#in_piTotal').fill(p.piTotal);await page.locator('#selPiPay').selectOption(p.piPay);await page.locator('#selPiValid').selectOption(p.piValid);
 await page.screenshot({path:OUT+'11-pi.png',fullPage:true});
 await go('#seal');await page.waitForTimeout(2000);await page.screenshot({path:OUT+'12-result.png',fullPage:true});
 console.log('errs',errs);await ctx.close()}
if(mode==='light'){
 const {page,go,errs,ctx}=await open(b,{theme:'light'});await go('#mPractice');await page.waitForTimeout(3200);
 await page.screenshot({path:OUT+'20-desk-light.png'});await go('[data-app="sheet"]');await page.screenshot({path:OUT+'21-sheet-light.png'});
 await go('#czGuide');await page.waitForTimeout(300);await page.screenshot({path:OUT+'22-rules-light.png'});console.log('errs',errs);await ctx.close()}
if(mode==='mobile'){
 const {page,go,errs,ctx}=await open(b,{mobile:true});await go('#mPractice');await page.waitForTimeout(3200);
 await page.screenshot({path:OUT+'30-m-desk.png'});
 await go('.dkSwitch button[data-pane="pc"]');await go('[data-app="mail"]');await go('[data-mail="rfq"]');await page.screenshot({path:OUT+'31-m-rfq.png'});
 await go('[data-app-go="sheet"]');await page.locator('#in_exw').fill('1234,56');await page.screenshot({path:OUT+'32-m-sheet.png',fullPage:true});
 await go('[data-app="mail"]');await go('[data-mail="rfq"]');await go('.dkSwitch button[data-pane="desk"]');await go('[data-obj="notes"]');await page.screenshot({path:OUT+'33-m-notes.png'});
 await go('.dkSwitch button[data-pane="pc"]');await go('[data-app="sheet"]');console.log('mobile exw kept',await page.locator('#in_exw').inputValue());
 // horizontal overflow
 const ov=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));console.log('overflow',ov);
 await go('[data-app="pi"]');await page.screenshot({path:OUT+'34-m-pi.png',fullPage:true});
 await go('[data-app="credit"]');await page.screenshot({path:OUT+'35-m-credit.png',fullPage:true});
 console.log('errs',errs);await ctx.close()}
if(mode==='es'){
 const {page,go,errs,ctx}=await open(b,{sim:'es',lang:'es'});await go('#mPractice');await page.waitForTimeout(3200);
 await go('[data-app="mail"]');await go('[data-mail="rfq"]');await page.screenshot({path:OUT+'40-es-rfq.png'});
 const p=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s02.perfect(S.c,'es')});
 await go('[data-app="credit"]');await go(`input[name=pay][value=${p.pay}]`);await go('[data-app="mail"]');await go('[data-mail="counter"]');await page.screenshot({path:OUT+'41-es-counter.png'});
 await go('[data-app="nego"]');for(const [k,v] of Object.entries(p.mail))if(await page.locator(`[data-km="${k}:${v}"]`).count())await go(`[data-km="${k}:${v}"]`);
 await page.screenshot({path:OUT+'42-es-nego.png',fullPage:true});await go('[data-app="pi"]');await page.screenshot({path:OUT+'43-es-pi.png',fullPage:true});
 const txt=await page.locator('main').innerText();console.log('english words in PI es mode?',/PRO FORMA INVOICE|Buyer|Goods/.test(txt));
 console.log('errs',errs);await ctx.close()}
if(mode==='en'){
 const {page,go,errs,ctx}=await open(b,{sim:'en',lang:'en'});await go('#mPractice');await page.waitForTimeout(3200);
 await page.screenshot({path:OUT+'50-en-desk.png'});await go('[data-app="nego"]');await page.screenshot({path:OUT+'51-en-nego-empty.png'});
 const txt=await page.locator('body').innerText();console.log('spanish leaks',(txt.match(/\b(el|la|los|que|para|con)\b/g)||[]).length);
 console.log('errs',errs);await ctx.close()}
if(mode==='kbd'){
 const {page,go,errs,ctx}=await open(b,{rm:true});await page.keyboard.press('Tab');
 await page.locator('#mPractice').focus();await page.keyboard.press('Enter');await page.waitForTimeout(1500);
 // try keyboard: dismiss arrival with Enter, tab to computer
 await page.keyboard.press('Enter');await page.waitForTimeout(500);
 const seq=[];for(let i=0;i<40;i++){await page.keyboard.press('Tab');seq.push(await page.evaluate(()=>{const e=document.activeElement;return e?(e.id||e.dataset.app||e.dataset.obj||e.dataset.pane||e.tagName)+'':'none'}))}
 console.log('tab order',seq.join(' > '));
 // open sheet with keyboard
 await page.locator('[data-app="sheet"]').focus();await page.keyboard.press('Enter');await page.waitForTimeout(200);
 await page.locator('#selTerm').focus();await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');
 console.log('term after arrows',await page.evaluate(()=>window.__td.chainState().ans.term));
 await page.locator('[data-app="nego"]').focus();await page.keyboard.press('Enter');
 await page.screenshot({path:OUT+'60-kbd.png'});
 // focus visible on kitRow buttons? they're all:unset
 const anim=await page.evaluate(()=>document.documentElement.classList.contains('calm'));console.log('calm class (reduced motion setting)',anim);
 console.log('errs',errs);await ctx.close()}
await b.close();
