import {chromium} from 'playwright';
const OUT='tools/tmp/eval2b/';
const SEED={"lang":"es","chainSim":"en","mute":true,"music":false,"storySeen":true,"slots":[null,null],"chain":{"induct":"2026-12-01","s00":{"induct":"2026-12-01"},"s02":{"induct":"2026-12-01","cine":"2026-12-01"}}};
export async function open(browser,{w=1366,h=900,theme='dark',lang='es',sim='en',rm=false,touch=false,seed=SEED}={}){
 const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,reducedMotion:rm?'reduce':'no-preference'});
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(String(e)));page.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
 const s={...seed,lang,chainSim:sim};
 await page.addInitScript(([st,th])=>{if(!sessionStorage.getItem('__s')){localStorage.clear();localStorage.setItem('tradeDesk.game',st);localStorage.setItem('tradeDesk.theme',th);sessionStorage.setItem('__s','1')}},[JSON.stringify(s),theme]);
 await page.goto('http://localhost:5181/?test=1');await page.waitForFunction(()=>!!window.__td,null,{timeout:30000});
 const c=async sel=>{const l=page.locator(sel).first();await l.waitFor({timeout:15000});touch?await l.tap():await l.click()};
 await c('#press');await c('#chainBtn');await c('.czSt[data-st="2"]');
 return {page,ctx,errs,c};
}
export async function practice(o,caseOpt){const {page,c}=o;await c('#mPractice');await page.waitForTimeout(400);
 if(await page.locator('#dkArr').count()){await page.locator('#dkArr').click();await page.waitForTimeout(600)}
 if(caseOpt){await page.evaluate(async(opt)=>{const m=await import('/src/chain/stage02/cases.js');const g=await import('/src/chain/stage02/grade.js');const S=window.__td.chainState();S.c=m.genCase2(opt.seed||77,opt.idx||3,'2027-01-11',opt);S.ans=g.emptyAns2('en');window.__td.render()},caseOpt);await page.waitForTimeout(300)}
}
