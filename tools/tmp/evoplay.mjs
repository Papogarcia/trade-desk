import {chromium} from '@playwright/test';
const b=await chromium.launch();
const V=[['v4','http://localhost:5195/v4/'],['v51','http://localhost:5195/v51/'],['now','http://localhost:5196/']];
for(const [id,url] of V){const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});const p=await ctx.newPage();
 await p.addInitScript(()=>{try{localStorage.setItem('tradeDesk.game',JSON.stringify({lang:'es',mute:true,music:false,storySeen:true,slots:[null,null]}))}catch(e){}});
 await p.goto(url);await p.waitForTimeout(1500);await p.locator('#press').click().catch(()=>{});await p.waitForTimeout(800);
 const steps=[/^\s*Jugar/,/Nueva partida|Partida nueva|Ranura 1|Vacía|Empezar/i,/Empezar|Comenzar|Continuar|Saltar|Omitir/i,/Empezar|Comenzar|Entrar|Saltar|Omitir|Listo/i,/Empezar|Comenzar|Entrar|Listo|Entendido/i];
 for(const re of steps){const bt=p.locator('button:visible',{hasText:re}).first();if(await bt.count()){await bt.click().catch(()=>{});await p.waitForTimeout(1500)}}
 await p.waitForTimeout(1500);await p.screenshot({path:`/tmp/evo/shots/${id}-3.png`});
 const txt=(await p.locator('button:visible').allInnerTexts()).slice(0,12).map(s=>s.replace(/\s+/g,' ').slice(0,30));console.log(id,txt);await ctx.close()}
await b.close();
