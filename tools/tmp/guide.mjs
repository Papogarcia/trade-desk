import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01'}})));
await p.goto('http://localhost:5190/');await p.waitForSelector('#press');await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(500);
await p.click('#czLessons');await p.waitForTimeout(500);await p.screenshot({path:'/tmp/g0.png'});console.log(await p.locator('.gwrap h1').textContent(),await p.locator('.gnav').textContent());
await p.click('#gBk');await p.click('.czSt[data-st="1"]');await p.waitForTimeout(600);await p.screenshot({path:'/tmp/hub1.png'});
await p.click('#czLessons');await p.waitForTimeout(400);console.log(await p.locator('.gwrap h1').textContent());await p.screenshot({path:'/tmp/g1.png'});console.log(errs);await b.close();
