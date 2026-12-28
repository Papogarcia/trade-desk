import {launch,newPage,toStage,st,SHOTS} from './lib.mjs';
const b=await launch();const {page,errs}=await newPage(b);
await toStage(page);
console.log(await page.evaluate(()=>{const S=window.__td.chainState();return JSON.stringify({keys:Object.keys(S),screen:S.screen,stg:S.stg,hasC:!!S.c,view:window.__td.view})}));
await page.screenshot({path:SHOTS+'dbg.png'});console.log(errs);await b.close();
