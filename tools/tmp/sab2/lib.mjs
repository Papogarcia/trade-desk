import {chromium,devices} from '@playwright/test';
export const URL='http://localhost:5181/';
export const SHOTS='/home/claude/papogarcia/trade-desk/tools/tmp/sab2/shots/';
export const seedSave=(o={})=>({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'2026-12-01'}},...o});
export async function launch(){return chromium.launch({args:['--no-sandbox']})}
export async function newPage(browser,{vp='desktop',save=seedSave(),raw=null}={}){
 const opts=vp==='desktop'?{viewport:{width:1366,height:900}}:vp==='phone'?{...devices['Pixel 7']}:vp==='land'?{...devices['Pixel 7'],viewport:{width:915,height:412}}:vp;
 const ctx=await browser.newContext(opts);
 const val=raw!=null?raw:JSON.stringify(save);
 await ctx.addInitScript(v=>{if(!sessionStorage.getItem('__seeded')){try{localStorage.setItem('tradeDesk.game',v)}catch(e){}sessionStorage.setItem('__seeded','1')}},val);
 const page=await ctx.newPage();page.setDefaultTimeout(30000);
 const errs=[];page.on('pageerror',e=>errs.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
 page.errs=errs;return {ctx,page,errs}}
export async function toStage(page,mode='#mPractice'){
 await page.goto(URL,{waitUntil:'load',timeout:90000});
 await page.waitForSelector('#press',{timeout:60000});await page.click('#press');
 await page.waitForSelector('#chainBtn',{timeout:30000});await page.click('#chainBtn');
 await page.waitForSelector('.czSt[data-st="2"]',{timeout:30000});await page.click('.czSt[data-st="2"]');
 if(mode){await page.waitForSelector(mode,{timeout:30000});await page.click(mode);}
 for(let i=0;i<6;i++){await page.waitForTimeout(700);const v=await page.evaluate(()=>window.__td.view);if(v!=='cinematic')break;await page.keyboard.press('Escape')}
 await page.waitForFunction(()=>{const S=window.__td&&window.__td.chainState();return S&&S.screen==='desk'&&S.c},null,{timeout:30000}).catch(()=>{});await page.waitForTimeout(800);
 // dismiss arrival
 const arr=await page.$('#dkArr');if(arr){await arr.click({timeout:3000}).catch(()=>{});await page.waitForTimeout(600)}
}
export const st=page=>page.evaluate(()=>{const S=window.__td.chainState();return S&&{screen:S.screen,mode:S.mode,stg:S.stg,ans:S.ans,ui:S.ui,c:S.c,g:S.g&&{score:S.g.score,parts:S.g.parts,miss:S.g.miss,later:S.g.later}}});
export async function app(page,a){await page.click(`.dkApp[data-app=${a}]`);await page.waitForTimeout(250)}
export async function obj(page,o){await page.click(`.dkObj[data-obj=${o}]`);await page.waitForTimeout(250)}
export async function pane(page,p){const b=await page.$(`.dkSwitch [data-pane=${p}]`);if(b&&await b.isVisible())await b.click();await page.waitForTimeout(200)}
/* play a case filling the given answers through the UI */
export async function play(page,A,{sealIt=true}={}){
 await pane(page,'pc');await app(page,'mail');await page.click('.dkMail[data-mail=rfq]');await page.waitForTimeout(200);
 await app(page,'sheet');
 if(A.term!=null)await page.selectOption('#selTerm',A.term);
 if(A.place!=null){const tag=await page.$eval('#selPlace',e=>e.tagName);
  if(tag==='SELECT')await page.selectOption('#selPlace',A.place);
  else{const lab=A.placeTxt||await page.evaluate(p=>{const c=window.__td.chainState().c;return p==='bog'?'Bogotá, El Dorado Airport':p==='dest'?c.destPlace:p==='farm'?'Our plant':p===c.port?c.portName:p==='ctg'?'Cartagena':p==='bun'?'Buenaventura':p},A.place);await page.fill('#selPlace',lab)}}
 for(const k of ['exw','fca','frt','cpt','cip'])if(A[k]!=null&&await page.$('#in_'+k))await page.fill('#in_'+k,String(A[k]));
 await app(page,'credit');if(A.pay)await page.check(`input[name=pay][value=${A.pay}]`);await page.waitForTimeout(300);
 await app(page,'mail');const cm=await page.$('.dkMail[data-mail=counter]');if(cm){await cm.click();await page.waitForTimeout(200)}
 await app(page,'nego');if(A.maxD!=null)await page.fill('#in_maxD',String(A.maxD));
 if(A.dec){await page.check(`input[name=dec][value=${A.dec}]`);await page.waitForTimeout(200)}
 if(A.dec==='partial'&&A.offerD!=null)await page.fill('#in_offerD',String(A.offerD));
 for(const k of ['tMode','tRule','tAsk'])if(A.mail&&A.mail[k]!=null&&await page.$('#in_'+k)){await page.fill('#in_'+k,String(A.mail[k]));await page.waitForTimeout(100)}
 for(const [p,v] of Object.entries(A.mail||{})){if(['greet','tMode','tRule','tAsk','term'].includes(p)&&await page.$('#in_tMode'))continue;if(p==='greet')continue;const b=await page.$(`[data-km="${p}:${v}"]`);if(b){await b.click();await page.waitForTimeout(150)}}
 await app(page,'pi');
 for(const k of ['piQty','piUnit','piTotal'])if(A[k]!=null)await page.fill('#in_'+k,String(A[k]));
 if(A.piPay!=null)await page.selectOption('#selPiPay',A.piPay);
 if(A.piValid==='LAST'){const v=await page.$$eval('#selPiValid option',o=>o[o.length-1].value);await page.selectOption('#selPiValid',v)}else if(A.piValid!=null)await page.selectOption('#selPiValid',A.piValid);
 await page.waitForTimeout(300);
 if(sealIt){const dis=await page.$eval('#seal',b=>b.disabled);if(dis)return {sealed:false};await page.click('#seal');await page.waitForFunction(()=>window.__td.chainState().screen==='result',null,{timeout:20000});return {sealed:true}}
 return {sealed:false}}
export const perfect=page=>page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s02.perfect(S.c,'en')});
