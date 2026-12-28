import {chromium} from '@playwright/test';
const b=await chromium.launch();
const V=[['v4','http://localhost:5195/v4/'],['v5','http://localhost:5195/v5/'],['v51','http://localhost:5195/v51/'],['now','http://localhost:5196/']];
for(const [id,url] of V){const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
 await p.addInitScript(()=>{try{localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',mute:true,music:false,storySeen:true,slots:[null,null]}))}catch(e){}});
 await p.goto(url);await p.waitForTimeout(2500);await p.screenshot({path:`/tmp/evo/shots/${id}-1.png`});
 const pr=p.locator('#press');if(await pr.count()){await pr.click().catch(()=>{});await p.waitForTimeout(1500);await p.screenshot({path:`/tmp/evo/shots/${id}-2.png`})}
 console.log(id,errs);await ctx.close()}
await b.close();
