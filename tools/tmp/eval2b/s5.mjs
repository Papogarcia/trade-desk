import {chromium} from 'playwright';import {open,practice} from './ui.mjs';
const OUT='tools/tmp/eval2b/';const b=await chromium.launch();
for(const [lang,sim] of [['es','es'],['en','en'],['es','mix']]){
const o=await open(b,{lang,sim});await practice(o);const p=o.page;
await p.evaluate(()=>{const S=window.__td.chainState();const P=window.__td.s02.perfect(S.c,S.ans.elang);for(const k of ['term','place','exw','fca','frt','cpt','cip'])S.ans[k]=P[k];S.ui.seen.rfq=true;window.__td.render()});
await o.c('[data-app="credit"]');await o.c('input[name=pay][value=cia]');
await o.c('[data-app="mail"]');await o.c('[data-mail="counter"]');const cm=(await p.locator('.dkRead').innerText()).replace(/\n+/g,' / ');
await o.c('[data-app="nego"]');await o.c('[data-km="pos:partial"]');await o.c('[data-km="cond:adv"]');await o.c('[data-km="valid:30"]');
const mp=await p.locator('#mprev').innerText();await p.locator('.dkWin').screenshot({path:OUT+`nego2-${lang}-${sim}.png`});
await o.c('[data-app="pi"]');const pi=(await p.locator('.piDoc').innerText()).replace(/\n+/g,' / ');
await o.c('[data-obj="memo"]');const memo=(await p.locator('.memo').innerText()).replace(/\n+/g,' / ');
console.log(`== ${lang}/${sim} elang=`,await p.evaluate(()=>window.__td.chainState().ans.elang));console.log('COUNTER:',cm.slice(0,260));console.log('REPLY:',mp.replace(/\n+/g,' / '));console.log('PI:',pi.slice(0,500));console.log('MEMO:',memo.slice(0,300));
console.log(o.errs.filter(e=>!/MIME/.test(e)));await o.ctx.close()}
await b.close();
