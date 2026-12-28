import {launch,newPage,toStage,st,app,pane,play,perfect,seedSave,SHOTS} from './lib.mjs';
const b=await launch();
{const {ctx,page}=await newPage(b);await toStage(page);await pane(page,'pc');await app(page,'credit');console.log('CREDIT:',(await page.$eval('.dkWin',e=>e.innerText)).slice(0,400).replace(/\n/g,' | '));await page.screenshot({path:SHOTS+'V1_credit_now.png'});await ctx.close()}
{const {ctx,page}=await newPage(b);await toStage(page);await pane(page,'pc');await app(page,'sheet');await page.click('#in_exw');await page.keyboard.type('123');
 await page.keyboard.press('Escape');await page.waitForTimeout(700);const foc=await page.evaluate(()=>document.activeElement&&document.activeElement.innerText);await page.screenshot({path:SHOTS+'V5_esc_modal.png'});
 await page.keyboard.press('Enter');await page.waitForTimeout(1200);console.log('V5 focused:',JSON.stringify(foc),'screen after Enter:',(await st(page)).screen);await ctx.close()}
{const {ctx,page}=await newPage(b);await toStage(page);
 await page.evaluate(async()=>{const m=await import('/src/chain/stage02/cases.js');const S=window.__td.chainState();S.c=m.genCase2(3,1,'2026-12-28');window.__td.render()});
 const P=await perfect(page);const c=(await st(page)).c;const A={...P,piTotal:(Number(P.piUnit)*c.qty).toFixed(2)};await play(page,A);const s=await st(page);
 await page.screenshot({path:SHOTS+'V12_pi_qty_x_unit.png',fullPage:true});
 const it=await page.evaluate(()=>[...document.querySelectorAll('.z-item')].map(x=>x.innerText.replace(/\n+/g,' | ')).join(' ### '));
 console.log('V12',JSON.stringify({product:c.product,qty:c.qty,unit:P.piUnit,gameTotal:P.piTotal,typed:A.piTotal,score:s.g.score,miss:s.g.miss}),'\n',it.slice(0,500));await ctx.close()}
await b.close();
