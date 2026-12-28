import path from 'node:path';import fs from 'node:fs';
export const root=path.resolve(import.meta.dirname,'../..');
export const NOW=Date.UTC(2026,11,23,15,0,0);
/* Opens the game with the test hook, a seeded Math.random and, optionally, saved data in localStorage. */
export async function openGame(page,{seed=4242,storage=null,lang='es',now=NOW,classic=false}={}){
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.addInitScript(([s,n])=>{window.__SEED=s;window.__NOW=n},[seed,now]);
 await page.addInitScript({path:path.join(root,'tests/helpers/seed.js')});
 if(storage)await page.addInitScript(st=>{if(!sessionStorage.getItem('__seeded')){localStorage.clear();for(const [k,v] of Object.entries(st))localStorage.setItem(k,v);sessionStorage.setItem('__seeded','1')}},storage);
 /* classic: without Phaser, whose start-up also draws random numbers and would shift the seeded sequence */
 await page.goto(classic?'index.html?test=1&renderer=classic':'index.html?test=1');await page.waitForFunction(()=>!!window.__td);
 return errors}
/* A save with one slot, written in the current format. */
export function gameWith(slot,extra={}){return {'tradeDesk.game':JSON.stringify({lang:'es',mute:true,music:false,active:0,storySeen:true,slots:[slot,null],...extra})}}
export const baseSlot=(o={})=>({name:'Prueba',day:4,cash:100,xp:120,lessons:[0,1,2,3,4,5],introSeen:true,coach:true,tutDone:true,owned:[],seed:99,...o});
export const loadFixtures=()=>JSON.parse(fs.readFileSync(path.join(root,'tests/fixtures/saves/index.json'),'utf8')).map(x=>({...x,data:JSON.parse(fs.readFileSync(path.join(root,'tests/fixtures/saves',x.file),'utf8'))}));
/* Title screen -> slots -> continue slot 0, closing any notice on the way. */
export async function enterSlot(page,i=0){
 const tap=async s=>{const el=page.locator(s).first();await el.click()};
 await tap('#press');await tap('#play');await tap(`[data-cont="${i}"]`);await page.waitForTimeout(400);
 for(let k=0;k<8&&await page.locator('#mOk').count();k++){await page.locator('#mOk').first().click();await page.waitForTimeout(250)}}
