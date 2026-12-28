import {chromium} from '@playwright/test';
const mob=process.argv[2]==='m',light=process.argv[3]==='light',sea=process.argv[4]==='sea';
const b=await chromium.launch();const p=await b.newPage(mob?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2}:{viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(String(e.stack).slice(0,300)));
await p.addInitScript(([light])=>{localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s06:{induct:'2026-12-01',cine:'2026-12-01'}}}));if(light)localStorage.setItem('tradeDesk.theme','light')},[light]);
await p.goto('http://localhost:5181/');await p.waitForFunction(()=>!!window.__td);await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(500);
await p.click('.czSt[data-st="6"]');
if(sea){await p.click('#mDemo');await p.waitForTimeout(800);await p.click('#dQuit')}
await p.click('#mPractice');await p.waitForTimeout(2500);
if(sea){await p.evaluate(async()=>{const m=await import('/src/chain/stage06/cases.js');const S=window.__td.chainState();S.c=m.demoCase6()})}
const sfx=(mob?'_m':'')+(light?'_l':'')+(sea?'_s':'');
await p.evaluate(()=>{const S=window.__td.chainState();const P=window.__td.s06.perfect(S.c);Object.assign(S.ans,P);S.ans.noticeSent=false;S.ui.seen.hand=true});
for(const app of ['docs','sae','insp','notice','mail']){if(mob){const sw=p.locator('.dkSwitch button[data-pane="pc"]');if(await sw.count())await sw.tap()}
 await p.locator(`.dkApp[data-app="${app}"]`).first().click();await p.waitForTimeout(350);await p.screenshot({path:`/tmp/s6b_${app}${sfx}.png`})}
await p.evaluate(()=>{const S=window.__td.chainState();Object.assign(S.ans,window.__td.s06.perfect(S.c))});await p.locator('.dkApp[data-app="mail"]').first().click();await p.waitForTimeout(300);
const seal=p.locator('#seal');if(await seal.isEnabled())await seal.click();await p.waitForTimeout(2500);await p.screenshot({path:`/tmp/s6b_result${sfx}.png`,fullPage:true});
console.log(JSON.stringify(errs));await b.close();
