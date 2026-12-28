// The credit file and the counter-offer mail show the correct quote total before the student computes it
import {launch,newPage,toStage,st,app,pane,perfect,SHOTS} from './lib.mjs';
const b=await launch();const {page,errs}=await newPage(b);
await toStage(page);
const s=await st(page);const exp=await page.evaluate(()=>{const S=window.__td.chainState();const X=window.__td.s02.expected(S.c);return {quote:X.quote,fca:X.fca,cpt:X.cpt,cip:X.cip,want:S.c.want}});
console.log('expected',exp);
await pane(page,'pc');await app(page,'credit');
const txt=await page.$eval('.dkWin',e=>e.innerText);console.log('CREDIT FILE (sheet still empty):\n',txt.slice(0,600));
await page.screenshot({path:SHOTS+'t2_credit_leak.png'});
// type a WRONG price ladder, choose payment, read the counter mail
await app(page,'sheet');await page.fill('#in_exw','1000');await page.fill('#in_fca','1200');
for(const k of ['frt','cpt','cip'])if(await page.$('#in_'+k))await page.fill('#in_'+k,'1500');
await app(page,'credit');await page.check('input[name=pay][value=cia]');await page.waitForTimeout(300);
await app(page,'mail');await page.click('.dkMail[data-mail=counter]');await page.waitForTimeout(300);
const m=await page.$eval('.dkRead',e=>e.innerText);console.log('COUNTER MAIL after typing a wrong ladder (1200/1500):\n',m);
await page.screenshot({path:SHOTS+'t2_counter_leak.png'});
console.log(errs);await b.close();
