import {chromium} from 'playwright';import {open,practice} from './ui.mjs';
const OUT='tools/tmp/eval2b/';const b=await chromium.launch();
const o=await open(b,{});await practice(o,{seed:77,idx:3,product:'candy',want:'freight',profile:'late',askTerm:'CFR'});
const p=o.page;await o.c('[data-app="sheet"]');await p.locator('#selTerm').selectOption('CPT');await p.locator('#selPlace').fill('Rotterdam');await p.waitForTimeout(200);
const lab=await p.locator('[data-line="fca"]').innerText();const lab2=await p.locator('[data-line="cpt"]').innerText();console.log('FCA LINE:',lab.replace(/\n/g,' | '));console.log('CPT LINE:',lab2.replace(/\n/g,' | '));
await p.locator('.ngBox').nth(1).screenshot({path:OUT+'sea-cpt-ladder.png'});
await o.c('[data-obj="notes"]');await p.locator('.notes').screenshot({path:OUT+'sea-notes.png'});
// phone Juan on the term step? step is term (rfq not read). read rfq first
await o.c('[data-app="mail"]');await o.c('[data-mail="rfq"]');console.log('RFQ:',(await p.locator('.dkRead').innerText()).slice(0,600));
await p.locator('#selTerm').count();
await o.c('[data-obj="phone"]');console.log('CALL:',await p.locator('.modal').innerText());
console.log(o.errs);await o.ctx.close();await b.close();
