import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(String(e.stack).slice(0,300)));
await p.addInitScript(()=>localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01'}}})));
await p.goto('http://localhost:5181/');await p.waitForFunction(()=>!!window.__td);await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(500);
await p.click('.czSt[data-st="2"]');await p.click('#mPractice');await p.waitForTimeout(3500);await p.screenshot({path:'/tmp/c2a.png'});
for(let i=0;i<2;i++){await p.keyboard.press('Enter');await p.waitForTimeout(300);await p.keyboard.press('Enter');await p.waitForTimeout(2500)}
await p.screenshot({path:'/tmp/c2b.png'});await p.keyboard.press('Escape');await p.waitForTimeout(3500);await p.screenshot({path:'/tmp/c2c.png'});
console.log(errs,await p.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02.cine));await b.close();
