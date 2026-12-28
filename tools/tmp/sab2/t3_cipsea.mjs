import {launch,newPage,toStage,st,app,pane,play,SHOTS} from './lib.mjs';
const b=await launch();const {page,errs}=await newPage(b);
await toStage(page);
// put the desk on a sea case with "freight and insurance paid" (same generator, seed 4, index 1)
await page.evaluate(async()=>{const m=await import('/src/chain/stage02/cases.js');const S=window.__td.chainState();S.c=m.genCase2(4,1,'2026-12-28');window.__td.render()});
const c=(await st(page)).c;console.log(JSON.stringify(c));
const P=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s02.perfect(S.c,'en')});
const X=await page.evaluate(()=>{const S=window.__td.chainState();const X=window.__td.s02.expected(S.c);return {terms:X.terms,cpt:X.cpt,cip:X.cip,insRate:X.insRate}});
console.log(X);
await pane(page,'desk');await page.click('.dkObj[data-obj=notes]');await page.waitForTimeout(300);
await page.screenshot({path:SHOTS+'t3_notes_sea.png'});
const cipA=(X.cpt/(1-1.1*c.insA/100)).toFixed(2);
const A={...P,term:'CIP',place:'dest',cip:cipA};
await play(page,A);const s=await st(page);console.log('CIP + clauses A ->',JSON.stringify(s.g));
await page.screenshot({path:SHOTS+'t3_cipsea_result.png',fullPage:true});
console.log(errs);await b.close();
