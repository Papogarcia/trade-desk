import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1338,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.addInitScript(()=>localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',mute:false,music:false,storySeen:true,slots:[null,null]})));
await p.goto('http://localhost:5190/');await p.click('#press');await p.waitForTimeout(500);
await p.click('[data-tab="settings"]');await p.click('[data-tab="set:audio"]');await p.click('#tVol');await p.waitForSelector('#vAllB:not([disabled])',{timeout:30000});
await p.waitForSelector('#vAllB',{timeout:10000});await p.click('#vAllB');
for(let t=0;t<80;t++){await p.waitForTimeout(1500);const s=await p.evaluate(()=>[document.getElementById('vAllB').textContent,document.getElementById('vAllS').textContent]);if(t%5===0)console.log(t,s);if(/✓/.test(s[0])||/Reintentar/.test(s[0])){console.log('end',s);break}}
const c=await p.evaluate(async()=>{const k=await caches.keys();const o={};for(const n of k){o[n]=(await (await caches.open(n)).keys()).length}return o});console.log(c,errs);await b.close();
