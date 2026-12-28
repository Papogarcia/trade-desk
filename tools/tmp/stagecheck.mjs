import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[],bad=[],vr=[];p.on('pageerror',e=>errs.push(String(e)));p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url());if(/voice\//.test(r.url()))vr.push(r.url().split('/').slice(-2).join('/'))});
await p.addInitScript(()=>localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',chainSim:'en',mute:false,music:false,storySeen:true,slots:[null,null]})));
await p.goto('http://localhost:5190/');await p.click('#press');await p.click('#chainBtn');await p.waitForTimeout(800);
const t=await p.locator('#mPractice').innerText();await p.click('#mPractice');await p.waitForTimeout(3500);
await p.click('#mOk');await p.waitForTimeout(4000);await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tradeDesk.game'));s.mute=false;localStorage.setItem('tradeDesk.game',JSON.stringify(s))});const say=p.locator('#dkNarrBox button', {hasText:'EN'}).first();if(await say.count()){await say.click().catch(()=>{});await p.waitForTimeout(3000)}await p.screenshot({path:'/tmp/st1.png'});const okay=await p.locator('.dkSwitch, .dkPC, #dkNarrBox').count();
const voice=await p.evaluate(async()=>{const m=await (await fetch('voice/manifest.json')).json();const L=(m.lines||m.items||Object.values(m).flat()).filter(x=>x&&x.file&&/chain00-/.test(x.file));return {n:L.length,sample:L[0]&&L[0].file}});
console.log(JSON.stringify({t,okay,voice,errs,bad:bad.slice(0,5),vr}));await b.close();
