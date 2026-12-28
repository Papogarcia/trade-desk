import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:300}});
await p.goto('http://localhost:5181/?test=1');await p.waitForFunction(()=>!!window.__td);
await p.evaluate(()=>{document.body.innerHTML='<div id=t class="notes" style="font:24px/1.5 \'Pixelify Sans\',Inter;background:#fff9c4;padding:10px;color:#000">flete aéreo · fl · f l · flujo · confirm</div>'});
await p.waitForTimeout(800);await p.locator('#t').screenshot({path:'tools/tmp/eval2/15-lig.png'});await b.close();
