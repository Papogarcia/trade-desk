import {launch,newPage,toStage,st,play,SHOTS} from './lib.mjs';
const b=await launch();
async function run(name,mut){const {ctx,page,errs}=await newPage(b);await toStage(page);
 await page.evaluate(async()=>{const m=await import('/src/chain/stage02/cases.js');const S=window.__td.chainState();S.c=m.genCase2(2,1,'2026-12-28');window.__td.render()});
 const info=await page.evaluate(()=>{const S=window.__td.chainState(),X=window.__td.s02.expected(S.c);return {counter:S.c.counter,maxD:X.maxD,exw:X.exw,floor:X.floorPrice,quote:X.quote,cost:X.cost}});
 const P=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s02.perfect(S.c,'en')});
 const A=mut(P,info);await play(page,A);const s=await st(page);
 await page.screenshot({path:SHOTS+`t9_${name}.png`,fullPage:true});
 const items=await page.evaluate(()=>[...document.querySelectorAll('.z-item')].map(x=>x.innerText.replace(/\n/g,' | ')).join(' ### ')+' @@ '+([...document.querySelectorAll('.z-later')].map(x=>x.innerText.replace(/\n/g,' ')).join('')));
 console.log(name,JSON.stringify(info),'\n  ->',JSON.stringify(s.g),'\n  ',items.slice(0,900));await ctx.close()}
await run('offer_true_room',(P,i)=>{const t=(i.exw-i.cost/0.85)/i.quote*100;const od=(Math.floor(t*100)/100).toFixed(2);const tot=Math.round(i.quote*(1-od/100)*100)/100;return {...P,dec:'partial',offerD:od,mail:{...P.mail,pos:'partial'},piTotal:tot.toFixed(2),piUnit:(Math.round(tot/100*100)/100).toFixed(2)}});

await b.close();
