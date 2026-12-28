import {chromium} from 'playwright';import {open,practice} from './ui.mjs';
const OUT='tools/tmp/eval2b/';const b=await chromium.launch();
for(const th of ['dark','light']){const o=await open(b,{theme:th});await practice(o);await o.page.screenshot({path:OUT+`desk-${th}.png`});
 await o.c('[data-app="sheet"]');await o.page.screenshot({path:OUT+`sheet-${th}.png`,fullPage:true});
 await o.c('[data-obj="memo"]');await o.page.screenshot({path:OUT+`memo-${th}.png`,fullPage:true});
 console.log(th,o.errs);await o.ctx.close()}
await b.close();
