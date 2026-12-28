import {launch,newPage,toStage,st,app,pane,play,perfect,SHOTS} from './lib.mjs';
const b=await launch();
// 1) input fuzz: what enables the seal and what the result shows; XSS attempt
{const {ctx,page,errs}=await newPage(b);let dialog=false;page.on('dialog',d=>{dialog=true;d.dismiss()});await toStage(page);
 const P=await perfect(page);
 const vals=['','-5','0','1e309','99999999999999999999','1,5','abc','😀','<img src=x onerror=alert(1)>','1.2.3','  12  '];
 const res={};
 await play(page,P,{sealIt:false});
 for(const v of vals){await app(page,'sheet');await page.fill('#in_exw',v);await page.waitForTimeout(150);res[JSON.stringify(v)]=await page.$eval('#seal',x=>!x.disabled)}
 console.log('seal enabled with exw =',JSON.stringify(res));
 // negative / zero values everywhere still let you seal?
 await app(page,'sheet');for(const k of ['exw','fca','frt','cpt','cip'])if(await page.$('#in_'+k))await page.fill('#in_'+k,'-1');
 await app(page,'nego');await page.fill('#in_maxD','-1');await app(page,'pi');await page.fill('#in_piQty','-3');await page.fill('#in_piUnit','0');await page.fill('#in_piTotal','-0');
 await page.waitForTimeout(300);console.log('seal enabled with negatives/zero:',await page.$eval('#seal',x=>!x.disabled));
 // XSS in the free-text fields that do reach the result/mail
 await app(page,'sheet');await page.fill('#selPlace','<img src=x onerror=alert(1)>');
 const tm=await page.$('#in_tMode');if(tm){await app(page,'nego');await page.fill('#in_tMode','<img src=x onerror=alert(2)>')}
 await app(page,'pi');await page.waitForTimeout(500);
 const piHtml=await page.$eval('.piDoc',e=>e.innerHTML.includes('<img'));
 console.log('raw <img> injected in PI:',piHtml,'dialog fired:',dialog);
 await page.screenshot({path:SHOTS+'t11_fuzz_pi.png'});console.log('errs',errs.filter(x=>!x.includes('MIME')));await ctx.close()}
// 2) keyboard only: Tab focus visibility on the reply kit buttons and mail list
{const {ctx,page,errs}=await newPage(b);await toStage(page);const P=await perfect(page);await play(page,{...P,mail:{}},{sealIt:false});
 await app(page,'nego');
 const r=await page.evaluate(()=>{const out=[];for(const sel of ['[data-km]','.dkMail','.dkApp','.dkObj','input[name=dec]','#seal']){const e=document.querySelector(sel);if(!e){out.push(sel+': none');continue}e.focus();const cs=getComputedStyle(e);out.push(sel+': focused='+(document.activeElement===e)+' outline='+cs.outlineStyle+' '+cs.outlineWidth+' boxShadow='+(cs.boxShadow||'').slice(0,40))}return out});
 console.log('focus styles:',r);
 // try to complete the reply kit with keyboard only
 await page.focus('[data-km]');await page.keyboard.press('Enter');await page.waitForTimeout(300);
 const m=await page.evaluate(()=>window.__td.chainState().ans.mail);console.log('Enter on first reply option ->',JSON.stringify(m));
 const k=await page.$('[data-km]');await page.screenshot({path:SHOTS+'t11_kbd_focus.png'});
 await ctx.close()}
// 3) offline mid-case, then seal; resize mid-task
{const {ctx,page,errs}=await newPage(b);await toStage(page);const P=await perfect(page);
 await ctx.setOffline(true);const r=await play(page,P);const s=await st(page);console.log('offline seal:',r,s.screen,s.g&&s.g.score);
 await ctx.setOffline(false);console.log('  errs',errs.filter(x=>!x.includes('MIME')).slice(0,5));await ctx.close()}
{const {ctx,page,errs}=await newPage(b);await toStage(page);const P=await perfect(page);await play(page,P,{sealIt:false});
 await page.setViewportSize({width:412,height:915});await page.waitForTimeout(800);
 const ov=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);const s=await st(page);
 await page.screenshot({path:SHOTS+'t11_resize_phone.png'});
 await page.setViewportSize({width:915,height:412});await page.waitForTimeout(800);await page.screenshot({path:SHOTS+'t11_resize_land.png'});
 const sealVis=await page.$eval('#seal',e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom,h:innerHeight}});
 console.log('resize: overflowX',ov,'ans kept',s.ans.exw===P.exw,'seal rect',JSON.stringify(sealVis));console.log('  errs',errs.filter(x=>!x.includes('MIME')));await ctx.close()}
await b.close();
