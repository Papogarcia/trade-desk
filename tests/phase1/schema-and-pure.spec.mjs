/* Fase 1: schemaVersion en las partidas reales y funciones de cálculo sin efectos. */
import {test,expect} from '@playwright/test';import {openGame,gameWith,baseSlot,enterSlot,loadFixtures} from '../helpers/game.mjs';
const FIX=loadFixtures();
test('una partida publicada (V4) se guarda con schemaVersion 1 y conserva su progreso',async({page})=>{
 const fx=FIX.find(f=>f.version==='5ad98b6');const before=JSON.parse(fx.data.day2['tradeDesk.game']).slots[0];
 const e=await openGame(page,{storage:fx.data.day2});await enterSlot(page,0);
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('tradeDesk.game')));
 expect(saved.schemaVersion).toBe(1);expect(saved.slots[0].schemaVersion).toBe(1);
 for(const k of ['name','day','cash','xp','lessons','badges'])expect(saved.slots[0][k]).toEqual(before[k]);
 expect(e).toEqual([]);
});
test('el código de partida nuevo lleva schemaVersion y se puede leer',async({page})=>{
 const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 const o=await page.evaluate(()=>{const c=window.__td.encodeSave();return {raw:JSON.parse(decodeURIComponent(escape(atob(c)))),back:window.__td.decodeSave(c).name}});
 expect(o.raw.v).toBe(3);expect(o.raw.schemaVersion).toBe(1);expect(o.back).toBe('Prueba');expect(e).toEqual([]);
});
test('gradeCase y gradeBooking no cambian la partida y coinciden con decide y confirmBooking',async({page})=>{
 const e=await openGame(page,{seed:5,storage:gameWith(baseSlot())});
 const r=await page.evaluate(()=>{const T=window.__td;T.S=T.fixSlot(Object.assign(T.blank(),{day:4,cash:100,seed:3}));T.newDay();const s=T.S.cur;s.ev='normal';s.qm=1;
  const c=s.cases[0],flags=c.errors.flatMap(x=>x.f),before=JSON.stringify(T.S);
  const g=T.gradeCase(c,flags,c.errors.length?'reject':'approve',{evPay:1,qm:1,mood:T.S.mood,urgentInTime:true});const same=JSON.stringify(T.S)===before;
  s.flags=flags;T.decide(c.errors.length?'reject':'approve');const d=s.res[0];
  T.S=T.fixSlot(Object.assign(T.blank(),{day:13,l2:true,l2Start:11,role:'log',cash:100,seed:3}));T.newDay();const s2=T.S.cur;s2.ev='normal';s2.qm=1;const B=s2.cases[0],F={ch:String(B.ch),fi:B.best,pk:B.ready};
  const b0=JSON.stringify(T.S),gb=T.gradeBooking(B,F,{evPay:1,qm:1,mood:T.S.mood,train:false,urgentInTime:true}),same2=JSON.stringify(T.S)===b0;
  s2.form=F;T.confirmBooking();const d2=s2.res[0];
  return {same,same2,g:[g.ok,g.pay,g.pts],d:[d.ok,d.pay,d.pts],gb:[gb.ok,gb.pay,gb.pts],d2:[d2.ok,d2.pay,d2.pts],empty:T.gradeBooking(B,{ch:'',fi:null,pk:null},{evPay:1})}});
 expect(r.same).toBe(true);expect(r.same2).toBe(true);expect(r.g).toEqual(r.d);expect(r.gb).toEqual(r.d2);expect(r.empty).toBe(null);expect(e).toEqual([]);
});
test('settleNight cierra la noche sin cambiar de pantalla',async({page})=>{
 const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 const r=await page.evaluate(()=>{const T=window.__td,v=T.view,c=T.S.cash,d=T.S.day;const out=T.settleNight({rent:true,food:true,serv:true,trans:true});return {v0:v,v1:T.view,spent:c-T.S.cash,day:T.S.day-d,ending:out.ending}});
 expect(r.v1).toBe(r.v0);expect(r.spent).toBe(45);expect(r.day).toBe(1);expect(r.ending).toBe(null);expect(e).toEqual([]);
});
