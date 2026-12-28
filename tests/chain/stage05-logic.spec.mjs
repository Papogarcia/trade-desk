/* Cadena exportadora · etapa 5 (reserva y transporte): reglas, casos y calificación sin pantalla (sección G de la etapa 5). */
import {test,expect} from '@playwright/test';
import {genCase5,tourCase5,demoCase5,chargeOf,volOf,bestOpt,okOpt,hoursOf} from '../../src/chain/stage05/cases.js';
import {grade5,perfect5,emptyAns5,expected5,vgmOf,confShown,requestTruth} from '../../src/chain/stage05/grade.js';
import {RULE5,WHY5,SRC5,RULE_SRC5,LATER5,shcOk,equipOk,temp5} from '../../src/chain/stage05/data.js';
import {genCase4} from '../../src/chain/stage04/cases.js';
import {grade4,perfect4} from '../../src/chain/stage04/grade.js';
const B='2027-01-18';
const many=(n,f)=>{for(let i=0;i<n;i++)f(genCase5(3000+i,i%5,B),i)};

test('cada regla tiene su por qué y su fuente fechada; cada consecuencia explota en una etapa posterior',()=>{
 for(const k of Object.keys(RULE5)){expect(WHY5[k]).toBeTruthy();expect(SRC5[RULE_SRC5[k]]).toBeTruthy();expect(SRC5[RULE_SRC5[k]][1]).toMatch(/2026|ficticio|estimado/)}
 for(const x of Object.values(LATER5)){expect(x.st).toBeGreaterThan(5);expect(x.st).toBeLessThanOrEqual(9)}});
test('peso cobrable: el mayor entre bruto y volumétrico de las estibas (÷ 6.000), redondeado al siguiente 0,5 kg',()=>{
 many(300,c=>{if(c.mode!=='air')return;const v=c.pl.pallets*c.pal[0]*c.pal[1]*c.pal[2]/6000,want=Math.ceil(Math.max(v,c.pl.gross)*2-1e-9)/2;expect(chargeOf(c)).toBeCloseTo(want,5);
  const a=perfect5(c);a.ch=String(c.pl.gross);if(Math.abs(c.pl.gross-want)>0.01)expect(grade5(c,a).items.find(i=>i.id==='ch').ok).toBe(false)})});
test('VGM método 2: carga con estibas + amarre + tara; sin tara o sin amarre se rechaza; sin enviar no cuenta',()=>{
 many(300,c=>{if(c.mode!=='sea')return;const a=perfect5(c),v=c.pl.gross+c.dunnage+c.tares[c.equip];expect(vgmOf(c,a)).toBeCloseTo(v,2);
  for(const bad of [c.pl.gross+c.dunnage,c.pl.gross+c.tares[c.equip]]){const b={...a,vgm:String(bad)};expect(grade5(c,b).items.find(i=>i.id==='vgm').ok).toBe(false)}
  expect(grade5(c,{...a,vgmSent:false}).items.find(i=>i.id==='vgm').ok).toBe(false)})});
test('2.000 casos: todo bien da 100, todo vacío da 0, siempre hay una salida que cumple y cada trampa falla por una razón visible',()=>{
 const seen=new Set();many(2000,c=>{expect(c.opts.some(okOpt)).toBe(true);expect(grade5(c,perfect5(c)).score).toBe(100);expect(grade5(c,emptyAns5()).score).toBe(0);
  for(const o of c.opts){if(o.fault)seen.add(o.fault);expect(o.faults.length).toBeLessThanOrEqual(o.fault?2:0)}});
 for(const f of ['cut','late','cold','cap','phys','doc','equip'])expect(seen.has(f)).toBe(true)});
test('quién reserva: en FCA el agente designado del comprador; en CPT y CIP nuestro agente; la más barata solo cuando pagamos',()=>{
 let fca=0,other=0;many(600,c=>{const a=perfect5(c);if(c.term==='FCA'){fca++;expect(a.req.to).toBe('buyer');const b={...a,req:{...a.req,to:'ours'}};expect(grade5(c,b).items.find(i=>i.id==='party').ok).toBe(false);
   const dear=c.opts.filter(okOpt).sort((x,y)=>y.cost-x.cost)[0];expect(grade5(c,{...a,opt:dear.id,req:{...a.req,flight:dear.id,vessel:dear.id}}).items.find(i=>i.id==='cheap').ok).toBe(true)}
  else{other++;const b={...a,req:{...a.req,to:'buyer'}};expect(grade5(c,b).items.find(i=>i.id==='party').ok).toBe(false)}});expect(fca).toBeGreaterThan(20);expect(other).toBeGreaterThan(20)});
test('refrigerado: consigna dentro de la temperatura de transporte (nunca más baja), ventilación abierta para fruta; seco sin consigna',()=>{
 let rf=0;many(800,c=>{if(c.mode!=='sea')return;const a=perfect5(c);if(c.reefer){rf++;for(const [sp,ok] of [[c.temp[0],true],[c.temp[1],true],[c.temp[0]-1,false],[c.temp[1]+2,false]]){const b={...a,req:{...a.req,setpoint:String(sp)}};expect(grade5(c,b).items.find(i=>i.id==='setpoint').ok).toBe(ok)}
   expect(grade5(c,{...a,req:{...a.req,equip:c.equip.replace('RF','DV')}}).items.find(i=>i.id==='equip').ok).toBe(false)}
  else expect(grade5(c,{...a,req:{...a.req,equip:c.equip.replace('DV','RF')}}).items.find(i=>i.id==='equip').ok).toBe(false)});expect(rf).toBeGreaterThan(20);
 expect(temp5('avocado')).toEqual([5,7]);expect(equipOk('40',false,'40DV')).toBe(true);expect(equipOk('20',false,'40DV')).toBe(false)});
test('códigos de manejo aéreo: flores PEF, fruta PER o PEP, carga general GEN',()=>{
 expect(shcOk('rose','PEF')).toBe(true);expect(shcOk('rose','GEN')).toBe(false);expect(shcOk('gulupa','PER')).toBe(true);expect(shcOk('physalis','PEP')).toBe(true);expect(shcOk('cosmetic','GEN')).toBe(true);expect(shcOk('cosmetic','PER')).toBe(false)});
test('confirmación: las diferencias sembradas se ven, se corrigen con el valor correcto (horas incluidas) y una falsa alarma cuesta',()=>{
 many(400,c=>{const a=perfect5(c),T=requestTruth(c,a),S=confShown(c,a);for(const k of c.confErr)expect(String(S[k])).not.toBe(String(T[k]));
  const g=grade5(c,a);for(const k of c.confErr){expect(g.items.find(i=>i.id==='fix:'+k).ok).toBe(true);const b={...a,fix:{...a.fix,[k]:'x'}};expect(grade5(c,b).items.find(i=>i.id==='fix:'+k).ok).toBe(false)}
  const other=Object.keys(T).find(k=>!c.confErr.includes(k));const f={...a,flags:{...a.flags,[other]:true}};if(c.confErr.length<2)expect(grade5(c,f).score).toBeLessThan(100)})});
test('camión: llegar después del cierre, salir antes de la carga lista o pasar el tiempo libre se rechaza',()=>{
 many(300,c=>{const a=perfect5(c),o=c.opts.find(x=>x.id===a.opt),cut=c.mode==='air'?o.cut:o.physCut;const late=cut+1,b={...a,truck:{...a.truck,aDay:String(Math.floor(late/24)),aTime:`${String(Math.floor(late%24)).padStart(2,'0')}:${late%1?'30':'00'}`}};
  expect(grade5(c,b).items.find(i=>i.id==='intime').ok).toBe(false);expect(grade5(c,b).later).toContain('truck');
  if(c.mode==='sea'){const P=Number(a.truck.aDay)*24-FREE-24,e={...a,truck:{...a.truck,pDay:String(Math.max(0,Math.floor(P/24))),pTime:'07:00'}};if(Number(a.truck.aDay)-Number(e.truck.pDay)>3)expect(grade5(c,e).items.find(i=>i.id==='free').ok).toBe(false)}})});
const FREE=72;
test('horas escritas: 24 h, con punto o «h»; las imposibles se rechazan',()=>{
 expect(hoursOf('1','14:30')).toBe(38.5);expect(hoursOf('0','7.05')).toBeCloseTo(7+5/60,5);expect(hoursOf('0','9h30')).toBe(9.5);expect(hoursOf('0','25:00')).toBeNaN();expect(hoursOf('','10:00')).toBeNaN()});
test('se puede terminar jugando al azar sin quedar bloqueado y el puntaje siempre está entre 0 y 100',()=>{
 many(500,c=>{const R=Math.random,a=emptyAns5(),o=c.opts[Math.floor(R()*c.opts.length)];Object.assign(a,{ch:R()<.5?String(chargeOf(c)):'1',opt:o.id,reqSent:R()<.7,sent:R()<.6,vgm:'100',vgmSent:R()<.5,
  req:{to:['ours','buyer','carrier'][Math.floor(R()*3)],dest:'x',flight:o.id,vessel:o.id,pieces:'2',gross:'10',shc:'GEN',cold:'no',equip:'40DV',setpoint:'3',vent:'open'},flags:{[c.confErr[0]]:R()<.5},fix:{[c.confErr[0]]:'?'},truck:{pDay:'0',pTime:'10:00',aDay:'1',aTime:'12:00'}});
  const g=grade5(c,a);expect(g.score).toBeGreaterThanOrEqual(0);expect(g.score).toBeLessThanOrEqual(100);expect(g.handoff.stage).toBe(5)})});
test('un solo envío: la etapa 5 toma producto, cantidad, comprador, destino, pedido, factura, estibas y pesos de la etapa 4',()=>{
 const c4=genCase4(777,1,'2027-01-15',{product:'gulupa'}),h=grade4(c4,perfect4(c4)).handoff,c=genCase5(9,1,B,{from:h});
 expect(c.product).toBe('gulupa');expect(c.qty).toBe(c4.qty);expect(c.buyer).toBe(c4.buyer);expect(c.po).toBe(c4.po);expect(c.invNo).toBe(c4.invNo);expect(c.pl.gross).toBe(c4.pl.gross);expect(c.pl.pallets).toBe(c4.pl.pallets);expect(c.term).toBe(c4.pi.term);
 const g=grade5(c,perfect5(c));expect(g.score).toBe(100);expect(g.handoff.po).toBe(c4.po)});
test('casos fijos: la inducción es aérea CPT con una diferencia; la solución de la clase es marítima refrigerada',()=>{
 const t=tourCase5(),d=demoCase5();expect(t.mode).toBe('air');expect(t.term).toBe('CPT');expect(t.confErr.length).toBe(1);expect(d.mode).toBe('sea');expect(d.reefer).toBe(true);expect(d.equip).toBe('40RF')});
