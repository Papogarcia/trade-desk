import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:860}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'}}})));
await p.goto('http://localhost:5181/');await p.waitForFunction(()=>!!window.__td);await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(800);
await p.click('.czSt[data-st="1"]');await p.waitForTimeout(400);await p.click('#mPractice');await p.waitForTimeout(3500);
const ok=p.locator('#layer .modal button').first();if(await ok.count())await ok.click();await p.waitForTimeout(800);
await p.screenshot({path:'/tmp/evo_st1.png'});
await p.evaluate(()=>{const S=window.__td.chainState();if(S.ui){S.ui.pane='pc';window.__td.render()}});await p.waitForTimeout(500);await p.screenshot({path:'/tmp/evo_st1b.png'});
console.log(errs);await b.close();
