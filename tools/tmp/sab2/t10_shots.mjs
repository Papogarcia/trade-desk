import {launch,newPage,toStage,st,app,pane,obj,play,perfect,seedSave,SHOTS} from './lib.mjs';
const b=await launch();const report=[];
const modes={mix:{lang:'es',chainSim:'en'},es:{lang:'es',chainSim:'es'},en:{lang:'en',chainSim:'en'}};
const vps=process.argv[2]?process.argv[2].split(','):['desktop','phone','land'];
for(const vp of vps)for(const [mn,mo] of Object.entries(modes)){
 const {ctx,page,errs}=await newPage(b,{vp,save:seedSave(mo)});
 try{await toStage(page);
 // force the same case everywhere: sea, freight+insurance, new buyer, counter above (rich case) 
 await page.evaluate(async()=>{const m=await import('/src/chain/stage02/cases.js');const S=window.__td.chainState();S.c=m.genCase2(11,3,'2026-12-28',{product:'cosmetic',want:'insured',profile:'newb',counter:'above',askTerm:'CIF'});window.__td.render()});
 const P=await perfect(page);await play(page,P,{sealIt:false});
 const shots=[];
 const check=async tag=>{const f=`${SHOTS}t10_${vp}_${mn}_${tag}.png`;await page.screenshot({path:f});shots.push(f);
  const o=await page.evaluate(()=>{const W=innerWidth,out=[];if(document.documentElement.scrollWidth>W+1)out.push('page scrollWidth '+document.documentElement.scrollWidth+'>'+W);
   for(const e of document.querySelectorAll('main *')){const r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).visibility==='hidden')continue;
    if(r.right>W+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('.dkScene'))out.push('off-right: '+e.tagName+'.'+(e.className||'')+' '+(e.innerText||e.value||'').slice(0,40));
    const cs=getComputedStyle(e);if((cs.overflow==='hidden'||cs.textOverflow==='ellipsis'||cs.whiteSpace==='nowrap')&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&(e.innerText||'').trim())out.push('clipped: '+e.tagName+'.'+(e.className||'').toString().slice(0,30)+' "'+(e.innerText||'').slice(0,50)+'"');}
   return [...new Set(out)].slice(0,12)});
  if(o.length)report.push({vp,mn,tag,o})};
 for(const a of ['mail','sheet','credit','nego','pi']){await pane(page,'pc');await app(page,a);if(a==='mail'){const c=await page.$('.dkMail[data-mail=counter]');if(c){await c.click();await page.waitForTimeout(200)}}await check('app_'+a)}
 for(const o of ['memo','book','notes']){await pane(page,'desk');await page.click(`.dkObj[data-obj=${o}]`);await page.waitForTimeout(300);await check('obj_'+o);await page.click(`.dkObj[data-obj=${o}]`)}
 // untranslated heuristics on the whole desk text
 const txt=await page.evaluate(()=>document.querySelector('main').innerText);
 await page.click('#seal').catch(()=>{});await page.waitForFunction(()=>window.__td.chainState().screen==='result',null,{timeout:20000}).catch(()=>{});
 await page.waitForTimeout(800);await page.screenshot({path:`${SHOTS}t10_${vp}_${mn}_result.png`,fullPage:true});
 const rtxt=await page.evaluate(()=>document.querySelector('main').innerText);
 report.push({vp,mn,errs:errs.filter(x=>!x.includes('MIME'))});
 if(vp==='desktop'){const fs=require=>0;await import('fs').then(fs=>{fs.writeFileSync(`${SHOTS}t10_${mn}_desk.txt`,txt);fs.writeFileSync(`${SHOTS}t10_${mn}_result.txt`,rtxt)})}
 }catch(e){report.push({vp,mn,fail:e.message.slice(0,200)});await page.screenshot({path:`${SHOTS}t10_${vp}_${mn}_FAIL.png`})}
 await ctx.close()}
console.log(JSON.stringify(report,null,1));await b.close();
