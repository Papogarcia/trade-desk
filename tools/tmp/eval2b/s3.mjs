import {chromium} from 'playwright';import {open,practice} from './ui.mjs';
const OUT='tools/tmp/eval2b/';const b=await chromium.launch();
const o=await open(b,{w:390,h:844,touch:true});await practice(o,{seed:55,idx:3,product:'swim',want:'insured',profile:'newb',askTerm:'CIF'});const p=o.page,c=o.c;
await p.screenshot({path:OUT+'m-desk.png'});
await c('.dkSwitch button[data-pane="pc"]');await c('[data-app="mail"]');await c('[data-mail="rfq"]');await p.screenshot({path:OUT+'m-rfq.png'});
// Juan call at term step
await c('.dkSwitch button[data-pane="desk"]');await c('[data-obj="phone"]');console.log('CALL term:',(await p.locator('.modal').innerText()).replace(/\n/g,' '));await c('#mOk');
await c('.dkSwitch button[data-pane="pc"]');await c('[data-app="sheet"]');await p.locator('#in_exw').fill('1234.50');await p.locator('#selTerm').selectOption('CIP');await p.locator('#selPlace').fill('Miami (MIA)');
await p.screenshot({path:OUT+'m-sheet.png'});
await c('.dkSwitch button[data-pane="desk"]');await c('[data-obj="notes"]');await p.screenshot({path:OUT+'m-notes.png'});
await c('.dkSwitch button[data-pane="pc"]');await c('[data-app="mail"]');await c('[data-mail="rfq"]');await c('[data-app-go="sheet"]');
console.log('after round trip exw=',await p.locator('#in_exw').inputValue(),'place=',await p.locator('#selPlace').inputValue(),'term=',await p.locator('#selTerm').inputValue());
const ov=await p.evaluate(()=>{const out=[];for(const e of document.querySelectorAll('.cz *')){const r=e.getBoundingClientRect();if(r.width>0&&r.right>innerWidth+1)out.push(e.className||e.tagName)}return [document.documentElement.scrollWidth,innerWidth,out.slice(0,8)]});console.log('overflow',JSON.stringify(ov));
await p.locator('[data-line="frt"]').scrollIntoViewIfNeeded();await p.screenshot({path:OUT+'m-sheet2.png'});
// fill rest via perfect to reach nego + pi
await p.evaluate(()=>{const S=window.__td.chainState();const P=window.__td.s02.perfect(S.c,'en');for(const k of ['exw','fca','frt','cpt','cip','pay'])S.ans[k]=P[k];S.ui.seen.counter=true;window.__td.render()});
await c('[data-app="nego"]');await p.screenshot({path:OUT+'m-nego.png',fullPage:true});
await c('[data-app="pi"]');await p.screenshot({path:OUT+'m-pi.png',fullPage:true});
console.log(o.errs);await o.ctx.close();await b.close();
