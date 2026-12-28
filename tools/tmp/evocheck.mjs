import {chromium} from '@playwright/test';
const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:5197/');await p.waitForTimeout(800);await p.screenshot({path:`/tmp/evo-${n}.png`,fullPage:true});
console.log(n,errs,await p.evaluate(()=>document.documentElement.scrollWidth));
if(n==='d'){await p.click('text=Jugar la V4');await p.waitForTimeout(1500);console.log('v4 title',await p.title())}
await p.close()}
await b.close();
