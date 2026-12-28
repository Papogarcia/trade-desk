import {launch,newPage,toStage,st,play,perfect,seedSave,SHOTS} from './lib.mjs';
const b=await launch();
const base=seedSave();
const cases={
 garbage:'{"lang":"es",chain:',
 oldNoS02:JSON.stringify({...base,chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'}}}),
 s02string:JSON.stringify({...base,chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:'x'}}),
 s02weird:JSON.stringify({...base,chain:{induct:'2026-12-01',s00:{induct:'2026-12-01'},s02:{induct:'2026-12-01',cine:'x',runs:'abc',nb:null,badges:[],best:'NaN',idx:'7'}}}),
 chainNull:JSON.stringify({...base,chain:null}),
 chainArray:JSON.stringify({...base,chain:[]}),
 lastHandoffBad:JSON.stringify({...base,chain:{...base.chain,lastHandoff:{stage:0,product:'zzz'},pendingLater:'x'}}),
};
for(const [name,raw] of Object.entries(cases)){
 const {ctx,page,errs}=await newPage(b,{raw});
 let out={};
 try{await toStage(page);
  // first-day modal or cinematic may appear
  const modal=await page.$('#layer .modal');out.modal=modal?(await modal.innerText()).slice(0,80).replace(/\n/g,' '):null;
  out.view=await page.evaluate(()=>window.__td.view);
  if(modal){await page.waitForTimeout(800);await page.locator('#mNo').click();await page.waitForTimeout(1500)}
  for(let i=0;i<4;i++){if(await page.evaluate(()=>window.__td.view)==='cinematic'){await page.keyboard.press('Escape');await page.waitForTimeout(1500)}}
  const a=await page.$('#dkArr');if(a){await a.click().catch(()=>{});await page.waitForTimeout(600)}
  const s=await st(page);out.screen=s&&s.screen;
  if(s&&s.screen==='desk'){const r=await play(page,await perfect(page));out.sealed=r.sealed;out.score=(await st(page)).g?.score}
  out.saved=await page.evaluate(()=>{try{return JSON.stringify(JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02).slice(0,200)}catch(e){return 'ERR '+e.message}});
 }catch(e){out.fail=e.message.slice(0,200);await page.screenshot({path:SHOTS+`t6_${name}.png`})}
 out.errs=errs.filter(x=>!x.includes('MIME'));console.log(name,JSON.stringify(out));await ctx.close()}
// quota full
{const {ctx,page,errs}=await newPage(b);await toStage(page);
 const filled=await page.evaluate(()=>{let k=0;try{for(;k<100000;k++)localStorage.setItem('__f3_'+k,'y')}catch(e){};let i=0;const chunk='x'.repeat(100000);try{for(;i<200;i++)localStorage.setItem('__fill'+i,chunk)}catch(e){}let j=0;try{for(;j<2000;j++)localStorage.setItem('__f2_'+j,'x'.repeat(1000))}catch(e){}try{for(;k<200000;k++)localStorage.setItem('__f3_'+k,'y')}catch(e){};return i+':'+j+':'+k});
 const r=await play(page,await perfect(page));const s=await st(page);
 const saved=await page.evaluate(()=>{const g=JSON.parse(localStorage.getItem('tradeDesk.game'));return JSON.stringify(g.chain.s02).slice(0,120)});
 // reload: is the run there?
 await page.screenshot({path:SHOTS+'t6_quota_result.png'});
 console.log('quota',filled,JSON.stringify({r,screen:s.screen,score:s.g&&s.g.score,saved,errs:errs.filter(x=>!x.includes('MIME'))}));
 const toast=await page.evaluate(()=>document.body.innerText.match(/guard|espacio|storage|save/i)?.[0]);console.log('any save warning text:',toast);
 await ctx.close()}
await b.close();
