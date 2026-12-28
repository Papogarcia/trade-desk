import {launch,newPage,toStage,st,seedSave,SHOTS} from './lib.mjs';
const b=await launch();
const save=seedSave();delete save.chain.s02.induct;
const {page,errs}=await newPage(b,{save});
await toStage(page,'#mTour');
const P=await page.evaluate(()=>{const S=window.__td.chainState();return window.__td.s02.perfect(S.c,'en')});
const sw=async p=>{const x=await page.$(`.dkSwitch [data-pane=${p}]`);if(x&&await x.isVisible())await x.click()};
const acts={3:async()=>{await sw('pc');await page.click('.dkApp[data-app=mail]');await page.click('.dkMail[data-mail=rfq]')},
 5:async()=>{await sw('desk');await page.click('.dkObj[data-obj=book]')},
 6:async()=>{await sw('pc');await page.click('.dkApp[data-app=sheet]');await page.selectOption('#selTerm','FCA')},
 7:async()=>{await page.fill('#selPlace','Bogotá, El Dorado Airport')},
 8:async()=>{await sw('desk');await page.click('.dkObj[data-obj=notes]')},
 9:async()=>{await sw('pc');await page.click('.dkApp[data-app=sheet]');await page.fill('#in_exw',P.exw)},
 10:async()=>{await page.fill('#in_fca',P.fca)},
 11:async()=>{await page.click('.dkApp[data-app=credit]');await page.check('input[name=pay][value=oa]')},
 12:async()=>{await page.click('.dkApp[data-app=mail]');await page.click('.dkMail[data-mail=counter]')},
 13:async()=>{await page.click('.dkApp[data-app=nego]');await page.fill('#in_maxD',P.maxD)},
 14:async()=>{await page.check('input[name=dec][value=grant]')},
 15:async()=>{if(await page.$('#in_tMode')){await page.fill('#in_tMode','air');await page.fill('#in_tRule','FCA');await page.fill('#in_tAsk',P.mail.tAsk||'FOB')}for(const k of ['term:fix','pos:grant','cond:adv','valid:30']){{const e=await page.$(`[data-km="${k}"]`);if(e)await e.click()}await page.waitForTimeout(300)}},
 16:async()=>{await page.click('.dkApp[data-app=pi]');await page.fill('#in_piQty',P.piQty);await page.fill('#in_piUnit',P.piUnit);await page.fill('#in_piTotal',P.piTotal);await page.selectOption('#selPiPay',P.piPay);await page.selectOption('#selPiValid',P.piValid)},
 17:async()=>{await page.click('#tSeal')}};
const done=new Set();const texts={};
for(let i=0;i<120;i++){const s=await st(page);if(s.screen==='result')break;
 const t=await page.evaluate(()=>{const n=document.querySelector('#dkNarrBox');return n?n.innerText:''});
 const m=t.match(/(\d+)\/17/);const n=m?+m[1]:0;texts[n]=t;
 const nx=await page.$('#dkNarrBox button.btn:not([disabled])');const label=nx?await nx.innerText():'';
 if(nx&&/Entendido|Got it/i.test(label)){await nx.click().catch(e=>console.log('next fail',e.message.slice(0,80)));await page.waitForTimeout(600);continue}
 if(acts[n]&&!done.has(n)){done.add(n);try{await acts[n]()}catch(e){console.log('act',n,'failed',e.message.slice(0,300));await page.screenshot({path:SHOTS+`t4_fail_${n}.png`});break}await page.waitForTimeout(700);continue}
 await page.waitForTimeout(700)}
const s=await st(page);console.log('screen',s.screen,JSON.stringify(s.g));
const res=await page.evaluate(()=>{const c=document.querySelector('#rcode');const bd=[...document.querySelectorAll('.z-badge b')].map(x=>x.innerText);return {code:c&&c.innerText,bd,save:JSON.parse(localStorage.getItem('tradeDesk.game')).chain.s02}});
console.log(JSON.stringify(res,null,1));
if(res.code){const j=JSON.parse(Buffer.from(res.code.slice(5).replace(/-/g,'+').replace(/_/g,'/'),'base64').toString());console.log('decoded code',j)}
await page.screenshot({path:SHOTS+'t4_tour_result.png',fullPage:true});
for(const k of [9,10,13,16])console.log('TOUR STEP',k,':',(texts[k]||'').replace(/\n+/g,' | ').slice(0,400));
console.log(errs);await b.close();
