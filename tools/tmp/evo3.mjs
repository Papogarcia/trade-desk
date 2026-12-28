import {chromium} from '@playwright/test';
const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:5198/');await p.waitForTimeout(1000);
console.log(n,errs,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelectorAll('.stage').length,document.querySelector('#stats').innerText.replace(/\s+/g,' ')]));
if(n==='d'){await p.locator('#diagnostico').scrollIntoViewIfNeeded();await p.waitForTimeout(500);await p.screenshot({path:'/tmp/e3a.png'});
 await p.locator('#diagnostico .play').click();await p.waitForTimeout(5000);const f=p.frameLocator('#mbody iframe');await p.screenshot({path:'/tmp/e3b.png'});
 const fr=p.frames().find(x=>/hoy/.test(x.url()));const ferrs=[];
 await fr.locator('#press').click().catch(e=>ferrs.push('press '+e.message.slice(0,60)));await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/e3c.png'});console.log('frame',fr.url(),ferrs);
 await p.click('#mclose');await p.locator('#v5 .play').click();await p.waitForTimeout(3000);await p.screenshot({path:'/tmp/e3d.png'});await p.click('#mclose');
 await p.locator('#v51 .play').click();await p.waitForTimeout(3000);await p.screenshot({path:'/tmp/e3e.png'});}
await p.screenshot({path:`/tmp/e3-${n}.png`,fullPage:n==='m'});await p.close()}
await b.close();
