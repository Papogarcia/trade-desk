import {launch,newPage,toStage,st,app,pane,play,perfect,SHOTS} from './lib.mjs';
const b=await launch();const {ctx,page,errs}=await newPage(b);await toStage(page);const P=await perfect(page);
await play(page,{...P,mail:{}},{sealIt:false});await app(page,'nego');
await page.click('#in_maxD');const seen=[];
for(let i=0;i<30;i++){await page.keyboard.press('Tab');await page.waitForTimeout(80);
 const r=await page.evaluate(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return {tag:e.tagName,km:e.dataset.km||e.name||e.id||e.className.toString().slice(0,20),outline:cs.outlineStyle+' '+cs.outlineWidth+' '+cs.outlineColor,shadow:cs.boxShadow.slice(0,30),fv:e.matches(':focus-visible')}});
 seen.push(r);if(r.km==='pos:grant'){await page.screenshot({path:SHOTS+'t12_tab_on_reply_option.png'})}}
console.log(seen.map(x=>`${x.tag}[${x.km}] fv=${x.fv} outline=${x.outline} shadow=${x.shadow}`).join('\n'));
// radio group with arrows
await page.focus('input[name=dec][value=grant]');await page.keyboard.press('ArrowDown');await page.waitForTimeout(400);
console.log('ArrowDown on decision radios ->',(await st(page)).ans.dec);
const act=await page.evaluate(()=>document.activeElement&&(document.activeElement.name+':'+document.activeElement.value));console.log('focus after arrow+render:',act);
await b.close();
