import {chromium} from '@playwright/test';
const light=process.argv[2]==='light';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(String(e.stack).slice(0,300)));
await p.addInitScript(([light])=>{localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s03:{induct:'2026-12-01',cine:'2026-12-01'}}}));if(light)localStorage.setItem('tradeDesk.theme','light')},[light]);
await p.goto('http://localhost:5181/');await p.waitForFunction(()=>!!window.__td);await p.tap('#press');await p.tap('#chainBtn');await p.waitForTimeout(500);
await p.tap('.czSt[data-st="3"]');await p.tap('#mPractice');await p.waitForTimeout(3000);
if(await p.locator('#mNo').count())await p.tap('#mNo');await p.waitForTimeout(1500);
await p.evaluate(()=>{const S=window.__td.chainState();Object.assign(S.ans,window.__td.s03.perfect(S.c));S.ui.seen.buyer=S.ui.seen.fwd=true});
await p.locator('.dkSwitch button[data-pane="pc"]').tap();
const shots=[];for(const app of ['catalog','plan','label','cold','insp','list']){await p.locator(`.dkApp[data-app="${app}"]`).first().tap();await p.waitForTimeout(400);const f=`/tmp/s3m_${app}${light?'_l':''}.png`;await p.screenshot({path:f});shots.push(f)}
console.log(JSON.stringify(errs));await b.close();
