import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const s=JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'2026-12-01'}}});
await p.addInitScript(([s])=>{if(!sessionStorage.getItem('__s')){localStorage.clear();localStorage.setItem('tradeDesk.game',s);sessionStorage.setItem('__s','1')}},[s]);
await p.goto('http://localhost:5181/?test=1');await p.waitForFunction(()=>!!window.__td);
for(const x of ['#press','#chainBtn','.czSt[data-st="2"]','#mPractice'])await p.locator(x).first().click();
await p.waitForTimeout(3200);await p.locator('[data-obj="notes"]').click();
await p.locator('.notes').screenshot({path:'tools/tmp/eval2/13-notes-zoom.png',scale:'device'});
// whiteboard on arrival: zoom scene canvas region
await p.screenshot({path:'tools/tmp/eval2/14-board.png',clip:{x:1040,y:80,width:290,height:70}});
// perfect solution, PI payment row
const pf=await p.evaluate(()=>{const S=window.__td.chainState();return window.__td.s02.perfect(S.c,'en')});
await p.locator('[data-app="pi"]').click();
await p.evaluate(()=>{});
console.log('perfect mail cond',pf.mail.cond,'pay',pf.pay,'piPay',pf.piPay);
await b.close();
