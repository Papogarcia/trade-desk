/* Flujo crítico 2: generar casos. Con Math.random fijo, los casos deben salir idénticos a la
   línea base guardada (tests/fixtures/cases-golden.json). Si un cambio altera los casos a
   propósito, se regenera con UPDATE_GOLDEN=1 y se revisa la diferencia. */
import {test,expect} from '@playwright/test';import fs from 'node:fs';import path from 'node:path';
import {openGame,gameWith,baseSlot,root} from '../helpers/game.mjs';
const GOLD=path.join(root,'tests/fixtures/cases-golden.json');
test.describe.configure({mode:'serial'});
test('los casos generados con la misma semilla son los de la línea base',async({page},ti)=>{
 test.skip(ti.project.name!=='escritorio','la generación no depende del tamaño de pantalla');
 const errors=await openGame(page,{seed:2027,storage:gameWith(baseSlot()),classic:true});
 const out=await page.evaluate(()=>{const T=window.__td,J=x=>JSON.parse(JSON.stringify(x));const r={level1:[],level2:[]};
  T.S=T.fixSlot(Object.assign(T.blank(),{name:'Prueba',day:4,xp:0,seed:99}));
  for(const [lvl,audit,easy] of [[0,false,true],[0,false,false],[1,false,false],[2,true,false],[3,false,false],[4,true,false]])for(let k=0;k<4;k++)r.level1.push(J(T.makeCase(lvl,audit,easy)));
  for(const d of [1,2,3,5])for(let k=0;k<3;k++){T.S=T.fixSlot(Object.assign(T.blank(),{name:'Prueba',day:10+d,l2:true,l2Start:11,role:'log',seed:99}));r.level2.push(J(T.genBooking()))}
  return r});
 if(process.env.UPDATE_GOLDEN||!fs.existsSync(GOLD))fs.writeFileSync(GOLD,JSON.stringify(out,null,1));
 const gold=JSON.parse(fs.readFileSync(GOLD,'utf8'));
 expect(out.level1.length).toBe(24);expect(out.level2.length).toBe(12);
 expect(out).toEqual(gold);expect(errors).toEqual([]);
});
test('reglas de los casos del nivel 1 y de las reservas del nivel 2',async({page},ti)=>{
 test.skip(ti.project.name!=='escritorio','no depende del tamaño de pantalla');
 const errors=await openGame(page,{seed:31,storage:gameWith(baseSlot()),classic:true});
 const bad=await page.evaluate(()=>{const T=window.__td,bad=[];
  for(let n=0;n<120;n++){T.S=T.fixSlot(Object.assign(T.blank(),{day:4,seed:5}));const c=T.makeCase(n%5,n%3===0,n%7===0);
   if(!c||!c.d)bad.push('caso sin documentos');
   for(const e of c.errors){if(!e.f||!e.f.length)bad.push('error sin campos: '+e.id);if(e.fx&&!(e.fx.k>=0))bad.push('corrección sin opción: '+e.id)}}
  for(let n=0;n<60;n++){T.S=T.fixSlot(Object.assign(T.blank(),{day:11+(n%5),l2:true,l2Start:11,role:'log',seed:5}));const B=T.genBooking();
   if(B.best<0)bad.push('reserva sin vuelo válido');
   B.flights.forEach((f,i)=>{const ok=T.flightIssues(B,f).length===0;if(ok!==B.valid[i])bad.push('valid no coincide');if(ok&&B.costs[i]<B.costs[B.best])bad.push('best no es el más barato')});
   if(!(B.ch>=B.gross&&B.ch>=B.vol))bad.push('peso cobrable menor que bruto o volumétrico');
   if(Math.abs(B.ch*2-Math.round(B.ch*2))>1e-9)bad.push('peso cobrable no redondeado a 0,5')}
  return bad});
 expect(bad).toEqual([]);expect(errors).toEqual([]);
});
