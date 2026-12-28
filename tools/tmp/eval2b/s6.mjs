import {chromium} from 'playwright';import {open,practice} from './ui.mjs';
const OUT='tools/tmp/eval2b/';const b=await chromium.launch();
const o=await open(b,{rm:true});const p=o.page;console.log('RM',await p.evaluate(()=>window.__td&&(window.__td.A?1:1)));
await o.c('#mPractice');const t0=Date.now();await p.waitForSelector('#dkArr',{state:'detached',timeout:5000}).catch(()=>{});console.log('arrival auto-dismiss ms (RM):',Date.now()-t0);
// keyboard only: tab to Correo app etc
await p.evaluate(()=>{const S=window.__td.chainState();const P=window.__td.s02.perfect(S.c,'en');for(const k of ['term','place','exw','fca','frt','cpt','cip','pay'])S.ans[k]=P[k];S.ui.seen.rfq=true;S.ui.seen.counter=true;S.ui.app='nego';window.__td.render()});
await p.locator('[data-km="pos:grant"]').focus();await p.keyboard.press('Enter');await p.waitForTimeout(200);
const st=await p.evaluate(()=>({pos:window.__td.chainState().ans.mail.pos,active:document.activeElement&&document.activeElement.dataset.km}));console.log('kit by Enter',st);
await p.keyboard.press('Tab');await p.waitForTimeout(100);await p.locator('[data-kit="pos"]').screenshot({path:OUT+'kb-focus-kit.png'});
const sh=await p.evaluate(()=>getComputedStyle(document.activeElement).boxShadow+' | '+getComputedStyle(document.activeElement).outlineStyle);console.log('focus style',sh);
// count tab stops from top to seal
await p.evaluate(()=>{document.activeElement.blur();window.scrollTo(0,0)});let n=0,hit=null;for(;n<120;n++){await p.keyboard.press('Tab');const id=await p.evaluate(()=>document.activeElement&&(document.activeElement.id||document.activeElement.dataset.app||document.activeElement.dataset.obj||document.activeElement.tagName));if(id==='selPiPay'||id==='seal'){hit=id;break}}console.log('tab stops until',hit,n);
console.log(o.errs.filter(e=>!/MIME/.test(e)));await o.ctx.close();await b.close();
