import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const s=JSON.stringify({lang:'es',chainSim:'en',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'2026-12-01'}}});
await p.addInitScript(([s])=>{if(!sessionStorage.getItem('__s')){localStorage.clear();localStorage.setItem('tradeDesk.game',s);sessionStorage.setItem('__s','1')}},[s]);
await p.goto('http://localhost:5181/?test=1');await p.waitForFunction(()=>!!window.__td);
for(const x of ['#press','#chainBtn','.czSt[data-st="2"]','#mPractice'])await p.locator(x).first().click();
await p.waitForTimeout(3200);await p.locator('[data-app="credit"]').click();await p.locator('input[name=pay][value=cia]').check();await p.locator('[data-app="nego"]').click();
await p.locator('[data-km="pos:grant"]').focus();await p.keyboard.press('Enter');await p.waitForTimeout(300);
const m=await p.evaluate(()=>window.__td.chainState().ans.mail);console.log('mail after Enter',JSON.stringify(m));
// focus a kit button and screenshot outline
await p.locator('[data-km="cond:vol"]').focus();
const st=await p.evaluate(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return {tag:e.tagName,km:e.dataset.km,outline:cs.outlineStyle+' '+cs.outlineWidth,box:cs.boxShadow}});console.log('focused kit button style',JSON.stringify(st));
await p.locator('.kitRow').first().screenshot({path:'tools/tmp/eval2/61-kit-focus.png'});
await b.close();
