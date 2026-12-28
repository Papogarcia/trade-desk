import {chromium} from '@playwright/test';
const mob=process.argv[2]==='m',light=process.argv[3]==='light',lang=process.argv[4]||'es';
const b=await chromium.launch();const p=await b.newPage(mob?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2}:{viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(String(e.stack).slice(0,300)));
await p.addInitScript(([light,lang])=>{localStorage.setItem('tradeDesk.game',JSON.stringify({lang,chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s03:{induct:'2026-12-01',cine:'2026-12-01'}}}));if(light)localStorage.setItem('tradeDesk.theme','light')},[light,lang]);
await p.goto('http://localhost:5181/');await p.waitForFunction(()=>!!window.__td);await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(500);
await p.click('.czSt[data-st="3"]');await p.click('#mPractice');await p.waitForTimeout(2500);
const sfx=(mob?'_m':'')+(light?'_l':'');
await p.screenshot({path:`/tmp/s3_desk${sfx}.png`});
await p.evaluate(()=>{const S=window.__td.chainState();Object.assign(S.ans,window.__td.s03.perfect(S.c));S.ui.seen.buyer=S.ui.seen.fwd=true});
await p.evaluate(()=>{const S=window.__td.chainState();S.ui.app='catalog'});await p.locator('.dkApp[data-app="mail"]').first().click({force:true}).catch(()=>{});
for(const app of ['catalog','plan','label','cold','insp','list']){await p.evaluate(a=>{const S=window.__td.chainState();S.ui.app=a;},app);
 if(mob){const sw=p.locator('.dkSwitch button[data-pane="pc"]');if(await sw.count())await sw.tap()}
 await p.locator(`.dkApp[data-app="${app}"]`).first().click({force:true}).catch(()=>{});await p.waitForTimeout(400);await p.screenshot({path:`/tmp/s3_${app}${sfx}.png`,fullPage:false})}
await p.locator('#seal').click({force:true}).catch(()=>{});await p.waitForTimeout(2500);await p.screenshot({path:`/tmp/s3_result${sfx}.png`,fullPage:true});
console.log(JSON.stringify(errs));await b.close();
