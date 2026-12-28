import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
await p.addInitScript(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});window.__lt=[];const t0=performance.now();
 new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([Math.round(e.startTime/100)/10,Math.round(e.duration)])}).observe({type:'longtask',buffered:true});
 localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',mute:true,music:false,storySeen:true,slots:[null,null],chain:{induct:'2026-12-01'}}))});
const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:6});const log=[];p.on('console',m=>log.push(m.text().slice(0,150)));p.on('request',r=>{if(/voice|kokoro/.test(r.url()))log.push(`${(Date.now()-T)/1000}s req ${r.url().split('/').slice(-2).join('/')}`)});
const T=Date.now();await p.goto('http://localhost:5190/');await p.click('#press');await p.click('#chainBtn');
for(let i=0;i<16;i++){await p.waitForTimeout(10000);const lt=await p.evaluate(()=>window.__lt.splice(0));console.log(`${(Date.now()-T)/1000}s longtasks>200ms:`,JSON.stringify(lt.filter(x=>x[1]>250)),'total',lt.length)}
console.log(log.filter(x=>/kokoro|parts|model|engine|v-a|v-b/.test(x)).join('\n'));await b.close();
