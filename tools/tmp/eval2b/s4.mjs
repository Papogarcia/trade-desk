import {chromium} from 'playwright';import {open,practice} from './ui.mjs';
const OUT='tools/tmp/eval2b/';const b=await chromium.launch();
// English UI, English docs; air insured case with errors -> result screen
for(const [lang,sim] of [['en','en'],['es','es']]){
const o=await open(b,{lang,sim});await practice(o,{seed:55,idx:3,product:'cosmetic',want:'insured',profile:'late',askTerm:'CIF',counter:'above'});const p=o.page;
await p.evaluate(()=>{const S=window.__td.chainState();const P=window.__td.s02.perfect(S.c,'en');Object.assign(S.ans,P);S.ans.term='CIF';S.ans.cip=S.ans.cpt;S.ans.dec='accept';S.ans.pay='oa';S.ans.piPay='oa';S.ans.piValid='2027-02-25';S.ui.seen.rfq=true;S.ui.seen.counter=true;window.__td.render()});
await o.c('[data-app="nego"]');await p.locator('.dkWin').screenshot({path:OUT+`nego-${lang}.png`});
await o.c('[data-app="mail"]');await o.c('[data-mail="counter"]');console.log(lang,'COUNTER MAIL:',(await p.locator('.dkRead').innerText()).replace(/\n+/g,' / '));
await o.c('#seal');await p.waitForSelector('.z-score',{timeout:8000});await p.waitForTimeout(500);await p.screenshot({path:OUT+`result-${lang}.png`,fullPage:true});
console.log(lang,'score',await p.locator('.z-big').innerText(),'later:',(await p.locator('.z-later').innerText()).replace(/\n+/g,' / '));
console.log(o.errs);await o.ctx.close()}
await b.close();
