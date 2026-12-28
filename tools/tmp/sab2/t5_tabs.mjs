import {launch,newPage,toStage,st,play,perfect,SHOTS,URL} from './lib.mjs';
const b=await launch();const {ctx,page,errs}=await newPage(b);
// tab A and tab B both open the stage-2 practice desk
await toStage(page);
const pageB=await ctx.newPage();pageB.setDefaultTimeout(30000);await toStage(pageB);
// A plays perfect and seals
let r=await play(page,await perfect(page));console.log('A sealed',r,(await st(page)).g.score);
let sv=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02);console.log('after A: runs',sv.runs.length,'badges',Object.keys(sv.badges||{}),'best',sv.best);
// B plays everything wrong and seals
const W={term:'FOB',place:'farm',exw:'1',fca:'1',frt:'1',cpt:'1',cip:'1',pay:'oa90',maxD:'50',dec:'accept',mail:{pos:'grant',cond:'none',valid:'none'},piQty:'1',piUnit:'1',piTotal:'1',piPay:'cia',piValid:'LAST'};
r=await play(pageB,W);console.log('B sealed',r,(await st(pageB)).g.score);
sv=await pageB.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02);console.log('after B: runs',sv.runs.length,JSON.stringify(sv.runs.map(x=>[x.mode,x.sc])),'badges',Object.keys(sv.badges||{}),'best',sv.best);
// double click on the seal in a fresh case: how many runs are recorded?
await page.click('#czAgain');await page.waitForTimeout(1500);const arr=await page.$('#dkArr');if(arr){await arr.click();await page.waitForTimeout(600)}
const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02.runs.length);
await play(page,await perfect(page),{sealIt:false});
await page.dblclick('#seal');await page.click('#seal').catch(()=>{});await page.waitForTimeout(2500);
const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02.runs.length);
console.log('double/triple click seal: runs before',before,'after',after);
console.log(errs);await b.close();
