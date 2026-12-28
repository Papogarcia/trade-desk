import {launch,newPage,toStage,st,app,pane,play,perfect,seedSave,SHOTS,URL} from './lib.mjs';
const b=await launch();
// C) Escape while typing in an input, then Enter (focus on default button?)
{const {ctx,page,errs}=await newPage(b);await toStage(page);
 await play(page,{term:'FCA',place:'bog'},{sealIt:false});await app(page,'sheet');await page.click('#in_exw');await page.keyboard.type('123');
 await page.keyboard.press('Escape');await page.waitForTimeout(600);const m=await page.$('#layer .modal');
 const foc=await page.evaluate(()=>document.activeElement&&(document.activeElement.id||document.activeElement.innerText));
 console.log('C Escape in input -> modal:',!!m,'focused:',foc);
 await page.keyboard.press('Enter');await page.waitForTimeout(1000);console.log('   Enter -> screen',(await st(page)).screen);
 await ctx.close()}
// D) reload at result screen and mid-case
{const {ctx,page,errs}=await newPage(b);await toStage(page);await play(page,{term:'FCA',place:'bog',exw:'100'},{sealIt:false});
 await page.reload();await page.waitForTimeout(3000);console.log('D reload mid-case: view',await page.evaluate(()=>window.__td.view),'chain screen',await page.evaluate(()=>window.__td.chainState()&&window.__td.chainState().screen));
 await page.screenshot({path:SHOTS+'t7_reload.png'});console.log('   errs',errs.filter(x=>!x.includes('MIME')));await ctx.close()}
await b.close();
