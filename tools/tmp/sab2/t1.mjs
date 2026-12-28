import {launch,newPage,toStage,st,play,perfect,SHOTS} from './lib.mjs';
const b=await launch();const {page,errs}=await newPage(b);
await toStage(page);console.log(JSON.stringify((await st(page)).c));
await page.screenshot({path:SHOTS+'t1_desk.png'});
const P=await perfect(page);console.log(JSON.stringify(P));
const r=await play(page,P);console.log(r,JSON.stringify((await st(page)).g));
await page.screenshot({path:SHOTS+'t1_result.png',fullPage:true});
console.log(errs);await b.close();
