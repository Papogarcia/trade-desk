/* Cadena exportadora · etapa 5 (reserva y transporte): reglas, casos y calificación sin pantalla (sección G de la etapa 5). */
import {test,expect} from '@playwright/test';
import {genCase5,tourCase5,demoCase5,chargeOf,volOf,bestOpt,okOpt,hoursOf} from '../../src/chain/stage05/cases.js';
import {grade5,perfect5,emptyAns5,expected5,vgmOf,confShown,requestTruth,effErrs,reqComplete,fixOk5} from '../../src/chain/stage05/grade.js';
import {RULE5,WHY5,SRC5,RULE_SRC5,LATER5,shcOk,equipOk,temp5,BUYERS2} from '../../src/chain/stage05/data.js';
import {genCase4,gw} from '../../src/chain/stage04/cases.js';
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
 let fca=0,other=0;many(600,c=>{const a=perfect5(c);if(!c.weBook){fca++;expect(a.req.to).toBe('buyer');const b={...a,req:{...a.req,to:'ours'}};expect(grade5(c,b).items.find(i=>i.id==='party').ok).toBe(false);
   const dear=c.opts.filter(okOpt).sort((x,y)=>y.cost-x.cost)[0];expect(grade5(c,{...a,opt:dear.id,req:{...a.req,flight:dear.id,vessel:dear.id}}).items.find(i=>i.id==='cheap').ok).toBe(true)}
  else{other++;expect(c.weBook).toBe(true);const b={...a,req:{...a.req,to:'buyer'}};expect(grade5(c,b).items.find(i=>i.id==='party').ok).toBe(false)}});expect(fca).toBeGreaterThan(20);expect(other).toBeGreaterThan(20)});
test('refrigerado: consigna dentro de la temperatura de transporte (nunca más baja), ventilación abierta para fruta; seco sin consigna',()=>{
 let rf=0;many(800,c=>{if(c.mode!=='sea')return;const a=perfect5(c);if(c.reefer){rf++;for(const [sp,ok] of [[c.temp[0],true],[c.temp[1],true],[c.temp[0]-1,false],[c.temp[1]+2,false]]){const b={...a,req:{...a.req,setpoint:String(sp)}};expect(grade5(c,b).items.find(i=>i.id==='setpoint').ok).toBe(ok)}
   expect(grade5(c,{...a,req:{...a.req,equip:c.equip.replace('RF','DV')}}).items.find(i=>i.id==='equip').ok).toBe(false)}
  else expect(grade5(c,{...a,req:{...a.req,equip:c.equip.replace('DV','RF')}}).items.find(i=>i.id==='equip').ok).toBe(false)});expect(rf).toBeGreaterThan(20);
 expect(temp5('avocado')).toEqual([5,7]);expect(equipOk('40',false,'40DV')).toBe(true);expect(equipOk('20',false,'40DV')).toBe(false)});
test('códigos de manejo aéreo: flores PEF, fruta PER o PEP, carga general GEN',()=>{
 expect(shcOk('rose','PEF')).toBe(true);expect(shcOk('rose','GEN')).toBe(false);expect(shcOk('gulupa','PER')).toBe(true);expect(shcOk('physalis','PEP')).toBe(true);expect(shcOk('cosmetic','GEN')).toBe(true);expect(shcOk('cosmetic','PER')).toBe(false)});
test('confirmación: las diferencias sembradas se ven, se corrigen con el valor correcto (horas incluidas) y una falsa alarma cuesta',()=>{
 many(400,c=>{const a=perfect5(c),T=requestTruth(c,a),S=confShown(c,a),E=effErrs(c,a);for(const k of E)expect(String(S[k])).not.toBe(String(T[k]));
  const g=grade5(c,a);for(const k of E){expect(g.items.find(i=>i.id==='fix:'+k).ok).toBe(true);const b={...a,fix:{...a.fix,[k]:'x'}};expect(grade5(c,b).items.find(i=>i.id==='fix:'+k).ok).toBe(false)}
  const other=Object.keys(T).find(k=>!c.confErr.includes(k));const f={...a,flags:{...a.flags,[other]:true}};expect(grade5(c,f).score).toBeLessThan(100)})});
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
 expect(c.product).toBe('gulupa');expect(c.qty).toBe(c4.qty);expect(c.buyer).toBe(c4.buyer);expect(c.po).toBe(c4.po);expect(c.invNo).toBe(c4.invNo);expect(c.pl.gross).toBe(gw(c4))/* the last reweighing rules */;expect(c.pl.pallets).toBe(c4.pl.pallets);expect(c.term).toBe(c4.pi.term);
 const g=grade5(c,perfect5(c));expect(g.score).toBe(100);expect(g.handoff.po).toBe(c4.po)});
test('casos fijos: la inducción es aérea CPT con una diferencia; la solución de la clase es marítima refrigerada',()=>{
 const t=tourCase5(),d=demoCase5();expect(t.mode).toBe('air');expect(t.term).toBe('CPT');expect(t.confErr.length).toBe(1);expect(d.mode).toBe('sea');expect(d.reefer).toBe(true);expect(d.equip).toBe('40RF')});

test('sabotaje 1: una solicitud incompleta no se envía ni revela nada; los puntos de la solicitud piden la solicitud completa',()=>{
 many(300,c=>{const a=perfect5(c);expect(reqComplete(c,a)).toBe(true);const b={...a,req:{...a.req}};delete b.req.gross;expect(reqComplete(c,b)).toBe(false);expect(grade5(c,b).items.find(i=>i.id==='party').ok).toBe(false)})});
test('sabotaje 2: marcar todas las filas de la confirmación cuesta; marcar tu propio error y corregirlo no es falsa alarma',()=>{
 many(300,c=>{const a=perfect5(c),all=Object.fromEntries(Object.keys(confShown(c,a)).map(k=>[k,true]));const g=grade5(c,{...a,flags:all});expect(g.parts.review).toBeLessThanOrEqual(14)});
 const c=genCase5(77,1,B,{mode:'air',product:'rose'}),a=perfect5(c),b={...a,req:{...a.req,pieces:String(c.pl.pallets+1)},flags:{...a.flags,pieces:true},fix:{...a.fix,pieces:String(c.pl.pallets)}};
 expect(grade5(c,b).items.find(i=>i.id==='falseAlarms')).toBeUndefined()});
test('sabotaje 3: corregir un cierre pide el día y la hora; copiar el cierre errado no vale',()=>{
 many(300,c=>{const a=perfect5(c),S=confShown(c,a);for(const k of effErrs(c,a).filter(k=>/Cut|cutoff/.test(k))){expect(grade5(c,a).items.find(i=>i.id==='fix:'+k).ok).toBe(true);
  const d=new Date(Date.parse(c.base+'T12:00:00Z')+Math.floor(S[k]/24)*864e5).toISOString().slice(8,10);const hhs=String(Math.floor(S[k]%24)).padStart(2,'0')+':'+String(Math.round((S[k]%1)*60)).padStart(2,'0');
  expect(grade5(c,{...a,fix:{...a.fix,[k]:`${d} ${hhs}`}}).items.find(i=>i.id==='fix:'+k).ok).toBe(false)}})});
test('sabotaje 4: quién reserva sale del Incoterm de la proforma; las reglas C y D las reservamos nosotros, las E y F el comprador',()=>{
 const c4=genCase4(778,1,'2027-01-15',{product:'rose'}),h=grade4(c4,perfect4(c4)).handoff;h.pi={...h.pi,term:'CPT'};h.inv={...h.inv,term:'FCA'};const c=genCase5(9,1,B,{from:h});expect(c.term).toBe('CPT');expect(c.weBook).toBe(true);
 for(const [t,w] of [['CIF',true],['DAP',true],['EXW',false],['FOB',false]]){const hh={...h,pi:{...h.pi,term:t}};const d=genCase5(9,1,B,{from:hh});expect([t,d.weBook]).toEqual([t,w])}});
test('sabotaje 5: un camión imposible no suma; llegar justo al cierre sin el margen de la empresa no vale',()=>{
 many(300,c=>{const a=perfect5(c),imp={...a,truck:{pDay:a.truck.aDay,pTime:a.truck.aTime,aDay:a.truck.pDay,aTime:a.truck.pTime}};const g=grade5(c,imp);expect(g.parts.truck).toBeLessThanOrEqual(c.mode==='air'?5:0);
  const o=c.opts.find(x=>x.id===a.opt),cut=c.mode==='air'?o.cut:o.physCut,dd=String(Math.floor(cut/24)),tt=String(Math.floor(cut%24)).padStart(2,'0')+':'+(cut%1?'30':'00');
  const late={...a,truck:{...a.truck,aDay:dd,aTime:tt}};const P=Number(a.truck.pDay)*24;if(cut-P<72)expect(grade5(c,late).items.find(i=>i.id==='intime').ok).toBe(false)})});
test('correcciones con unidad o escritas de otra forma se aceptan: MIA, «London Heathrow», «40 RF», «412.5 kg», «5 °C»',()=>{
 const air={mode:'air',destPlace:'Miami (MIA)'},lhr={mode:'air',destPlace:'London Heathrow (LHR)'};
 expect(fixOk5('Miami (MIA)','MIA',false,air,'dest')).toBe(true);expect(fixOk5('London Heathrow (LHR)','London Heathrow',false,lhr,'dest')).toBe(true);expect(fixOk5('London Heathrow (LHR)','London Gatwick',false,lhr,'dest')).toBe(false);
 expect(fixOk5('40RF','40 RF',false,null,'equip')).toBe(true);expect(fixOk5('412.5','412.5 kg',false,null,'chargeable')).toBe(true);expect(fixOk5('5','5 °C',false,null,'setpoint')).toBe(true)});
test('aguacate: el comprador y el destino coinciden, y a Japón por barco se sale por Buenaventura',()=>{
 for(let i=0;i<300;i++){const c=genCase5(6000+i,i%5,B,{product:'avocado'});const b=BUYERS2.find(x=>x.id===c.buyer);expect(b.dest).toBe(c.dest)}
 const d=demoCase5();expect(BUYERS2.find(x=>x.id===d.buyer).dest).toBe(d.dest)});
test('evaluación ronda 1: unidades y signos se aceptan; confirmar sin mirar no premia a quien pidió mal; la motonave sin viaje vale',()=>{
 many(300,c=>{const a=perfect5(c);
  if(c.mode==='air'){expect(grade5(c,{...a,ch:a.ch+' kg'}).items.find(i=>i.id==='ch').ok).toBe(true)}
  else{expect(grade5(c,{...a,vgm:a.vgm+' kg',vgmSent:true}).items.find(i=>i.id==='vgm').ok).toBe(true);if(c.reefer)expect(grade5(c,{...a,req:{...a.req,setpoint:'+'+a.req.setpoint+' °C'}}).items.find(i=>i.id==='setpoint').ok).toBe(true)}
  /* ask everything wrong, then confirm without looking: still differences to find */
  const bad={...a,req:{...a.req,pieces:'99',gross:'1',shc:'AVI',equip:c.mode==='sea'?(c.reefer?'20DV':'20RF'):a.req.equip},ch:c.mode==='air'?'1':a.ch,flags:{},fix:{}};
  expect(effErrs(c,bad).length).toBeGreaterThan(0);expect(grade5(c,bad).parts.review).toBeLessThan(10)});
 const c=genCase5(55,2,B,{mode:'sea',product:'coffee'}),a=perfect5(c),T=requestTruth(c,a),nm=T.vessel.split(' · ')[0];expect(fixOk5(T.vessel,nm,false,c,'vessel')).toBe(true);expect(fixOk5(T.vessel,'MV Otra',false,c,'vessel')).toBe(false)});

/* the port of departure is one from stage 2 to stage 5 */
test('sabotaje 4-7: el puerto de salida de la cotización y la factura es el de la reserva; un relevo sin puerto conserva el de antes',async()=>{
 const imp=async(n,f)=>import(`../../src/chain/stage0${n}/${f}.js`),[c2,g2,c3,g3,c4,g4]=[await imp(2,'cases'),await imp(2,'grade'),await imp(3,'cases'),await imp(3,'grade'),await imp(4,'cases'),await imp(4,'grade')];const seen={};
 for(let s=1;s<=200;s++){const a=c2.genCase2(s,1+s%4,'2027-01-11',{});if(a.mode!=='sea')continue;const b=c3.genCase3(s,1,'2027-01-13',{from:g2.grade2(a,g2.perfect2(a,'en')).handoff}),d=c4.genCase4(s,1,'2027-01-15',{from:g3.grade3(b,g3.perfect3(b)).handoff}),h=g4.grade4(d,g4.perfect4(d)).handoff,e=genCase5(s,1,'2027-01-18',{from:h});
  expect(h.port).toBe(a.port);expect(d.portName).toContain(e.portName);expect(e.port).toBe(a.port);expect(grade5(e,perfect5(e,'en')).score).toBe(100);seen[a.port+(a.dest==='jp'?' jp':'')]=1;
  const old={...h,port:undefined,place:'',pi:{...h.pi,place:''}};expect(genCase5(s,1,'2027-01-18',{from:old}).port).toBe(a.dest==='jp'?'bun':'ctg')}
 expect(Object.keys(seen)).toEqual(expect.arrayContaining(['ctg','bun','ctg jp','bun jp']))});
test('sabotaje 4: 5.000 casos perfectos dan 100',()=>{for(let i=0;i<5000;i++){const c=genCase5(30000+i,i%9,'2027-01-18');if(grade5(c,perfect5(c,'en')).score!==100)throw new Error('caso '+i)}});
