import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const s=JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'2026-12-01'}}});
await p.addInitScript(([s])=>{if(!sessionStorage.getItem('__s')){localStorage.clear();localStorage.setItem('tradeDesk.game',s);sessionStorage.setItem('__s','1')}},[s]);
await p.goto('http://localhost:5181/?test=1');await p.waitForFunction(()=>!!window.__td);
for(const x of ['#press','#chainBtn','.czSt[data-st="2"]','#mPractice'])await p.locator(x).first().click();
await p.waitForTimeout(3200);await p.locator('[data-app="sheet"]').click();await p.locator('#in_exw').fill('1234.56');await p.waitForTimeout(500);
const ref1=await p.evaluate(()=>window.__td.chainState().c.ref);
await p.reload();await p.waitForFunction(()=>!!window.__td);await p.waitForTimeout(800);
const st=await p.evaluate(()=>{const S=window.__td.chainState();return {screen:S&&S.screen,ref:S&&S.c&&S.c.ref,exw:S&&S.ans&&S.ans.exw}});
console.log('before',ref1,'after reload',JSON.stringify(st));
const ls=await p.evaluate(()=>localStorage.getItem('tradeDesk.game'));console.log('saved has 1234.56?',ls.includes('1234.56'));
// 30 seconds clarity: text visible to a new player at desk
await b.close();
