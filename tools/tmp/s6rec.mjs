import {chromium} from '@playwright/test';
const mob=process.argv[2]==='m';
const b=await chromium.launch();const p=await b.newPage(mob?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2}:{viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e.stack).slice(0,300)));
await p.addInitScript(()=>{localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s06:{induct:'2026-12-01',cine:'2026-12-01'}}}))});
await p.goto('http://localhost:5181/');await p.waitForFunction(()=>!!window.__td);await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(500);
await p.click('.czSt[data-st="6"]');await p.click('#mPractice');await p.waitForTimeout(2000);
await p.evaluate(async()=>{const m=await import('/src/chain/stage06/cases.js');const S=window.__td.chainState();S.c=m.demoCase6();const P=window.__td.s06.perfect(S.c);Object.assign(S.ans,P);S.ans.recSent=false;S.ans.noticeSent=false;S.ans.sae={...S.ans.sae,fob:String(S.c.doc.total)};S.ui.seen.hand=true});
if(mob){await p.locator('.dkSwitch button[data-pane="pc"]').tap()}
await p.locator('.dkApp[data-app="mail"]').first().click();await p.waitForTimeout(200);await p.locator('.dkApp[data-app="insp"]').first().click();await p.waitForTimeout(400);
const rec=p.locator('.acta:visible,.actaCards:visible').first();await rec.scrollIntoViewIfNeeded();await p.screenshot({path:`/tmp/s6rec${mob?'_m':''}.png`});
await p.locator('.dkApp[data-app="mail"]').first().click();await p.waitForTimeout(300);await p.locator('[data-mail="ticket"]').first().click();await p.waitForTimeout(300);await p.screenshot({path:`/tmp/s6tic${mob?'_m':''}.png`});
console.log(JSON.stringify(errs));await b.close();
