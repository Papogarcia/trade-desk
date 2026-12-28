/* Capturas de línea base de las pantallas principales, en escritorio y celular.
   Se guardan en docs/fase0/capturas/<proyecto>/ para comparar a ojo después de cada fase.
   Math.random y el reloj están fijos; la escena animada puede variar un poco entre corridas. */
import {test} from '@playwright/test';import fs from 'node:fs';import path from 'node:path';
import {openGame,gameWith,baseSlot,enterSlot,root} from '../helpers/game.mjs';
test.describe.configure({mode:'serial'});
const L1=baseSlot({day:6,cash:140,xp:220,owned:[],badges:['first'],gloss:['AWB','Incoterm']});
const L2=baseSlot({day:13,cash:260,xp:700,l2:true,l2Start:11,role:'log',lessons2:[0,1,2,3,4],coach2:true,g2done:true});
const shots=[
 ['01-titulo',null,async p=>{}],
 ['02-ranuras',L1,async p=>{await p.locator('#press').click()}],
 ['03-historia',L1,async p=>{await p.evaluate(()=>{window.__td.S=window.__td.G.slots[0];window.__td.go('story')})}],
 ['04-inicio-nivel1',L1,async p=>{await enterSlot(p)}],
 ['05-entrenamiento',L1,async p=>{await enterSlot(p);await p.evaluate(()=>window.__td.go('train'))}],
 ['06-turno-nivel1',L1,async p=>{await enterSlot(p);await p.locator('#startShift').click();await p.waitForTimeout(700);for(let k=0;k<6&&await p.locator('#mOk').count();k++){await p.locator('#mOk').first().click();await p.waitForTimeout(250)}}],
 ['07-resultado-nivel1',L1,async p=>{await enterSlot(p);await p.locator('#startShift').click();await p.waitForTimeout(700);for(let k=0;k<6&&await p.locator('#mOk').count();k++){await p.locator('#mOk').first().click();await p.waitForTimeout(250)}
   await p.evaluate(()=>{const T=window.__td,s=T.S.cur,c=s.cases[s.i];s.flags=c.errors.flatMap(e=>e.f);T.decide(c.errors.length?'reject':'approve')})}],
 ['08-fin-del-dia',L1,async p=>{await enterSlot(p);await p.evaluate(()=>{const T=window.__td;T.newDay();const s=T.S.cur;s.res=s.cases.map(()=>({ok:true,perfect:true,pts:25,pay:17,parts:[]}));s.ledger={ok:36,perfect:15,cit:0,bonus:0,pay:51};T.endDay()})}],
 ['09-guia',L1,async p=>{await enterSlot(p);await p.evaluate(()=>window.__td.go('guide'))}],
 ['10-tienda',L1,async p=>{await enterSlot(p);await p.evaluate(()=>window.__td.go('shop'))}],
 ['11-premios',L1,async p=>{await enterSlot(p);await p.evaluate(()=>window.__td.go('rewards'))}],
 ['12-glosario',L1,async p=>{await enterSlot(p);await p.evaluate(()=>window.__td.go('glossary'))}],
 ['13-codigo-de-partida',L1,async p=>{await enterSlot(p);await p.evaluate(()=>window.__td.go('save'))}],
 ['14-como-se-juega',L1,async p=>{await enterSlot(p);await p.evaluate(()=>window.__td.go('howto'))}],
 ['15-inicio-nivel2',L2,async p=>{await enterSlot(p)}],
 ['16-turno-nivel2',L2,async p=>{await enterSlot(p);await p.locator('#startShift').click();await p.waitForTimeout(700);for(let k=0;k<6&&await p.locator('#mOk').count();k++){await p.locator('#mOk').first().click();await p.waitForTimeout(250)}}],
 ['17-resultado-nivel2',L2,async p=>{await enterSlot(p);await p.locator('#startShift').click();await p.waitForTimeout(700);for(let k=0;k<6&&await p.locator('#mOk').count();k++){await p.locator('#mOk').first().click();await p.waitForTimeout(250)}
   await p.evaluate(()=>{const T=window.__td,s=T.S.cur,B=s.cases[s.i];s.form={ch:String(B.ch),fi:B.best,pk:B.ready};T.confirmBooking()})}],
 ['18-final',L1,async p=>{await enterSlot(p);await p.evaluate(()=>{const T=window.__td;T.S.over=true;T.go('ending')})}],
];
for(const [name,slot,act] of shots)test(name,async({page},ti)=>{
 await openGame(page,{seed:2027,storage:slot?gameWith(slot):null});await act(page);await page.waitForTimeout(900);
 const dir=path.join(root,'docs',process.env.SHOTS||'fase6','capturas',ti.project.name);fs.mkdirSync(dir,{recursive:true});
 await page.screenshot({path:path.join(dir,name+'.png')});
});
