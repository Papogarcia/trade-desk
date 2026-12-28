import {chromium} from '@playwright/test';
const b=await chromium.launch();const mob=process.argv[2]==='m';const p=await b.newPage(mob?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.addInitScript(()=>localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01'}}})));
await p.goto('http://localhost:5181/');await p.waitForFunction(()=>!!window.__td);await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(700);
await p.click('.czSt[data-st="2"]');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/s2_hub.png'});
await p.click('#mPractice');await p.waitForTimeout(3300);await p.screenshot({path:'/tmp/s2_desk.png'});
await p.evaluate(()=>{const S=window.__td.chainState();S.ui.pane='pc';S.ui.app='mail';S.ui.mail='rfq';S.ui.seen.rfq=true;window.__td.render()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/s2_rfq.png'});
await p.evaluate(()=>{const S=window.__td.chainState();S.ui.app='sheet';window.__td.render()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/s2_sheet.png'});
console.log(errs.slice(0,5));await b.close();
