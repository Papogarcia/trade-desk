/* Builds save fixtures from real older versions of the game, so the tests prove that
   those saves keep loading. For each version it opens that version's own index.html,
   plays through its own code and keeps what it wrote to localStorage:
   fresh (new game), midshift (a shift in progress), day2 (after paying the bills)
   and, where the version had it, a save code.
   Versions: every published commit that changed index.html, plus two pre-GitHub
   builds (v01 used the old key tradeDesk.v1). Run: npm run fixtures:saves */
import {chromium} from '@playwright/test';import {execSync,spawn} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../..'),tmp=path.join(root,'tests/.tmp'),out=path.join(root,'tests/fixtures/saves');
fs.mkdirSync(tmp,{recursive:true});fs.mkdirSync(out,{recursive:true});
const published=['590afb2','5b7fc0e','a205836','25f9132','4a888b4','9577157','5ad98b6'];
const versions=published.map(c=>({id:c,label:'publicada '+c,html:execSync(`git -C "${root}" show ${c}:index.html`,{maxBuffer:64e6}).toString()}));
const snap=process.env.SNAPSHOTS||'/home/claude/evo/site/v';
for(const [id,f,label] of [['v01','v01.html','V1 (antes de GitHub, clave tradeDesk.v1)'],['v02','v02.html','V2 (antes de GitHub)'],['v5','v5.html','V5 (preparada, sin publicar)']]){
 const p=path.join(snap,f);if(fs.existsSync(p))versions.unshift({id,label,html:fs.readFileSync(p,'utf8')
  .replace(/tradeDesk\.v1\.v0[12]/g,'tradeDesk.v1').replace(/tradeDesk\.game\.v5/g,'tradeDesk.game').replace(/tradeDesk\.v1\.v5/g,'tradeDesk.v1')})}
for(const v of versions)fs.writeFileSync(path.join(tmp,v.id+'.html'),v.html);
for(const f of ['fonts.css','manifest.webmanifest','favicon.png','icon-192.png'])fs.copyFileSync(path.join(root,'public',f),path.join(tmp,f));
fs.cpSync(path.join(root,'public/fonts'),path.join(tmp,'fonts'),{recursive:true});
const srv=spawn('node',[path.join(root,'tests/serve.mjs')],{env:{...process.env,PORT:'4199'},stdio:'ignore'});await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch();const index=[];
for(const v of versions){const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
 await pg.addInitScript({path:path.join(root,'tests/helpers/seed.js')});await pg.addInitScript('window.__SEED=777');
 await pg.goto(`http://localhost:4199/tests/.tmp/${v.id}.html?test=1`);await pg.waitForTimeout(600);
 const r=await pg.evaluate(()=>{const T=window.__td,out={},dump=()=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('tradeDesk')).map(k=>[k,localStorage.getItem(k)]));
  const step=(n,f)=>{try{f();out[n]=dump()}catch(e){out[n+'_error']=String(e)}};
  if(!T){return {error:'no hook'}}
  step('fresh',()=>{const s=T.blank();s.name='Prueba';s.introSeen=true;s.storySeen=true;T.S=s;if(T.G&&T.G.slots){T.G.active=0;T.G.slots[0]=s;T.G.storySeen=true}T.save()});
  step('midshift',()=>{(T.newDay||T.newShift)();const s=T.S.cur,c=s.cases[s.i];s.flags=c.errors.length?c.errors[0].f.slice():[];T.decide(c.errors.length?'reject':'approve');T.save()});
  step('day2',()=>{const s=T.S.cur;while(s.res.length<s.cases.length){s.i=s.res.length;s.phase='inspect';const c=s.cases[s.i];s.flags=c.errors.flatMap(e=>e.f);T.decide(c.errors.length?'reject':'approve')}
   (T.endDay||T.endShift)();if(T.applyBills)T.applyBills({rent:true,food:true,serv:true,trans:true});T.save()});
  if(T.encodeSave)try{out.code=T.encodeSave()}catch(e){out.code_error=String(e)}
  return out});
 const file=`${v.id}.json`;fs.writeFileSync(path.join(out,file),JSON.stringify({version:v.id,label:v.label,made:new Date().toISOString().slice(0,10),pageErrors:errs.slice(0,5),...r},null,1));
 index.push({file,version:v.id,label:v.label,steps:Object.keys(r).filter(k=>!k.endsWith('_error')),errors:Object.keys(r).filter(k=>k.endsWith('_error')).map(k=>k+': '+r[k]),pageErrors:errs.length});
 await pg.close()}
fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(index,null,1));await b.close();srv.kill();
console.table(index.map(x=>({version:x.version,steps:x.steps.join(','),errors:x.errors.join(' | ').slice(0,90),pageErrors:x.pageErrors})));
