/* Cadena exportadora · etapa 3 (empaque y cadena de frío): lógica pura, sin navegador.
   Responde con pruebas la sección G de la etapa 3 en docs/RUBRICA-ETAPAS.md que no necesita pantalla (G2–G5). */
import {test,expect} from '@playwright/test';
import {genCase3,tourCase3,demoCase3,plan,planWith,okOffer,bestOffer} from '../../src/chain/stage03/cases.js';
import {grade3,perfect3,emptyAns3,expected3,MAX3} from '../../src/chain/stage03/grade.js';
import {PRODUCTS2,PACK3,PALLETS3,PLAN3,planFor,RULE3,WHY3,SRC3,RULE_SRC3,LATER3,tempRange,roomOf} from '../../src/chain/stage03/data.js';
import {genCase2} from '../../src/chain/stage02/cases.js';
import {grade2,perfect2} from '../../src/chain/stage02/grade.js';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del navegador')});
const B='2027-01-13',f=n=>String(n);
const item=(g,id)=>g.items.find(i=>i.id===id);

test('cada regla tiene su por qué y su fuente fechada; cada consecuencia explota en una etapa posterior',()=>{
 for(const k of Object.keys(RULE3)){expect(WHY3[k]).toBeTruthy();expect(SRC3[RULE_SRC3[k]]).toBeTruthy()}
 for(const x of Object.values(LATER3)){expect(x.st).toBeGreaterThan(3);expect(x.st).toBeLessThanOrEqual(9)}
 for(const k of Object.keys(SRC3))expect(SRC3[k][1]).toMatch(/2026|ficticia|estimado/)});

test('plan de estiba: prueba las dos orientaciones, camas hacia abajo, estibas hacia arriba, peso con la tara',()=>{
 /* cosmetic carton 50 × 40 × 30 on 120 × 100: 2 × 2 = 4 one way, 3 × 2 = 6 turned */
 const c=demoCase3(),P=plan(c);expect(P.o1).toBe(4);expect(P.o2).toBe(6);expect(P.perLayer).toBe(6);
 expect(P.layers).toBe(Math.floor((c.maxH-PALLETS3.wood.h)/30));expect(P.perPallet).toBe(P.perLayer*P.layers);expect(P.pallets).toBe(Math.ceil(c.qty/P.perPallet));
 expect(P.full).toBeCloseTo(P.perPallet*PRODUCTS2.cosmetic.kg+PALLETS3.wood.tare,2);expect(P.height).toBeLessThanOrEqual(c.maxH);
 /* every case: the pallet never passes the maximum height and one more layer would */
 for(let i=0;i<800;i++){const k=genCase3(100+i,i%9,B);for(const pal of Object.keys(PALLETS3)){const Q=planWith(k,pal);expect(Q.height).toBeLessThanOrEqual(k.maxH);expect(Q.height+Q.box[2]).toBeGreaterThan(k.maxH);expect(Q.pallets*Q.perPallet).toBeGreaterThanOrEqual(k.qty);expect((Q.pallets-1)*Q.perPallet).toBeLessThan(k.qty)}}});

test('muestreo: la tabla del juego cumple la estructura de MIL-STD-105E (n × AQL) y nunca pide una celda con flecha',()=>{
 const band={0:[12,13.5],1:[48,52.5],2:[75,84],3:[120,130],5:[187,200],7:[300,320],10:[480,500],14:[800,800]};
 for(const [a,b,L,n,cells] of PLAN3)for(const [aql,v] of Object.entries(cells)){if(!v)continue;expect(v[1]).toBe(v[0]+1);const x=n*Number(aql),[lo,hi]=band[v[0]];expect(x).toBeGreaterThanOrEqual(lo);expect(x).toBeLessThanOrEqual(hi)}
 expect(planFor(2400,'2.5')).toEqual({letter:'K',n:125,ac:7,re:8});expect(planFor(960,'2.5')).toEqual({letter:'J',n:80,ac:5,re:6});expect(planFor(250,'1.0')).toBeNull();
 for(let i=0;i<1500;i++){const c=genCase3(4000+i,i%9,B);expect(planFor(c.lot,c.aql)).toEqual(c.plan)}});

test('2.000 casos: todo bien da 100, todo vacío da 0, siempre hay una estiba que cumple y los tres tipos de lote salen',()=>{
 const kinds=new Set(),prods=new Set();
 for(let i=0;i<2000;i++){const c=genCase3(1000+i,i%9,B);kinds.add(c.lotKind);prods.add(c.product);
  expect(grade3(c,perfect3(c)).score).toBe(100);expect(grade3(c,emptyAns3()).score).toBe(0);expect(c.offers.some(okOffer)).toBe(true);
  expect(c.offers.filter(o=>o.type==='wood'&&o.fault!=='none').length).toBe(1);
  /* the inspection log never says less than the truth and minor findings never sit on a defective unit alone */
  const units=new Set(c.log.filter(x=>x.maj).map(x=>x.u));expect(units.size).toBe(c.defective);expect(c.log.length).toBeGreaterThanOrEqual(c.defective)}
 expect([...kinds].sort()).toEqual(['accept','edge','reject']);expect(prods.size).toBe(7)});

test('las respuestas equivalentes se aceptan: coma o punto, «Made in Colombia», medidas en otro orden, temperatura dentro del rango',()=>{
 for(let i=0;i<300;i++){const c=genCase3(700+i,i%9,B),a=perfect3(c),X=expected3(c,a);
  a.full=String(X.full+.8).replace('.',',');a.lOrigin='mic';[a.lL,a.lW,a.lH]=[a.lH,a.lL,a.lW];a.lMark=a.lMark.toLowerCase();
  if(X.temp)a.temp=String(X.temp[1]);const g=grade3(c,a);expect(g.score).toBe(100)}});

test('cada error se detecta, se explica con su regla y deja su consecuencia en la etapa donde explota',()=>{
 const c=tourCase3(),X=expected3(c,{offer:bestOffer(c).id});const err=(mod,id,lat)=>{const a=perfect3(c);mod(a);const g=grade3(c,a);expect(item(g,id).ok).toBe(false);if(lat)expect(g.later).toContain(lat);expect(g.score).toBeLessThan(100)};
 err(a=>a.layers=String(X.layers+1),'layers','height');err(a=>a.layers=String(X.layers-1),'layers','count');
 err(a=>a.perLayer=String(X.o1===X.perLayer?X.o2:X.o1),'perLayer','count');err(a=>a.pallets=String(c.qty/X.perPallet).split('.')[0],'pallets','count');
 err(a=>a.full=String(X.perPallet*PRODUCTS2[c.product].kg),'full','weight');
 const bad=c.offers.find(o=>o.type==='wood'&&o.fault!=='none');err(a=>a.offer=bad.id,'ispm','ispm');
 const dear=c.offers.filter(okOffer).sort((x,y)=>y.price-x.price)[0];err(a=>a.offer=dear.id,'cheap','cost');
 err(a=>a.lOrigin='city','origin');err(a=>a.lOrigin='none','origin');err(a=>a.lContents=true,'contents','marks');
 err(a=>a.syms=[...a.syms,'fragile'],'syms','syms');err(a=>a.syms=a.syms.slice(1),'syms','syms');
 err(a=>a.temp='0','temp','temp');err(a=>a.temp='amb','temp','temp');err(a=>a.room='dry','room','temp');err(a=>a.logger=false,'logger','logger');
 err(a=>a.qDef=String(c.log.length),'count');err(a=>a.qDec='reject','dec','goodLot');err(a=>a.qAc=String(X.qAc+1),'acre');
 err(a=>a.mail={res:'fail',act:'hold'},'mail');
 /* US origin: the 10 % marking duty; gulupa with roses: ethylene */
 const us=genCase3(1,1,B,{product:'rose',buyer:'b1'}),au=perfect3(us);au.lOrigin='none';expect(grade3(us,au).later).toContain('origin');
 const gu=genCase3(2,1,B,{product:'gulupa'}),ag=perfect3(gu);ag.room='rose';const gg=grade3(gu,ag);expect(gg.miss).toContain('eth');expect(gg.later).toContain('eth');
 const rj=genCase3(3,1,B,{lotKind:'reject'}),ar=perfect3(rj);ar.qDec='accept';ar.mail={res:'pass',act:'ship'};expect(grade3(rj,ar).later).toContain('badLot')});

test('la decisión depende de unidades defectuosas, no de renglones: dos hallazgos en una unidad cuentan una vez',()=>{
 let seen=0;for(let i=0;i<500;i++){const c=genCase3(9000+i,i%9,B);const maj=c.log.filter(x=>x.maj);if(maj.length>c.defective){seen++;const a=perfect3(c);a.qDef=String(maj.length);expect(item(grade3(c,a),'count').ok).toBe(false)}}
 expect(seen).toBeGreaterThan(20)});

test('se puede terminar jugando al azar sin quedar bloqueado y el puntaje siempre está entre 0 y 100',()=>{
 const pick=(r,a)=>a[Math.floor(r*a.length)];
 for(let i=0;i<400;i++){const c=genCase3(5000+i,i%9,B),R=()=>Math.random(),a=emptyAns3();
  Object.assign(a,{perLayer:f(Math.floor(R()*12)),layers:f(Math.floor(R()*15)),perPallet:f(Math.floor(R()*150)),pallets:f(Math.floor(R()*5)),full:f(Math.floor(R()*900)),offer:pick(R(),c.offers).id,
   lMark:pick(R(),['',c.mark,'X']),lDest:'x',lPO:c.ref,lN:f(c.qty),lGross:f(R()*20),lNet:f(R()*20),lL:'1',lW:'2',lH:'3',lOrigin:pick(R(),['poc','city','none','']),syms:['up'],room:pick(R(),['rose','fruit','dry']),temp:pick(R(),['amb','5','-3']),logger:R()<.5,
   qLetter:pick(R(),['G','H','J','K','L']),qN:'80',qAc:'5',qRe:'6',qDef:f(Math.floor(R()*12)),qDec:pick(R(),['accept','reject']),plPallets:'2',plNet:'100',plGross:'120',mail:{res:pick(R(),['pass','fail']),act:pick(R(),['ship','hold'])}});
  const g=grade3(c,a);expect(g.score).toBeGreaterThanOrEqual(0);expect(g.score).toBeLessThanOrEqual(100);expect(g.handoff.stage).toBe(3)}});

test('un solo envío: la etapa 3 toma producto, cajas, comprador, destino, fecha y pedido de la etapa 2, y entrega la lista de empaque',()=>{
 const from2={stage:0,product:'carn',boxes:24,buyerCo:'Petal Point Distributors Inc.',ship:'2027-01-20',ref:'PO-25555'};
 const c2=genCase2(20270101,1,'2027-01-11',{from:from2}),g2=grade2(c2,perfect2(c2,'en'));
 const c3=genCase3(20270101,1,B,{from:g2.handoff});expect(c3.product).toBe('fl_carn');expect(c3.qty).toBe(24);expect(c3.buyer).toBe('b9');expect(c3.dest).toBe('us');
 expect(c3.ship).toBe('2027-01-20');expect(c3.ref).toBe('PO-25555');expect(c3.fromChain).toBe(true);expect(c3.carry.termOk).toBe(true);
 expect(tempRange('fl_carn')).toEqual([0,1]);expect(roomOf('fl_carn')).toBe('rose');
 const g3=grade3(c3,perfect3(c3));expect(g3.score).toBe(100);
 const h=g3.handoff;for(const k of ['product','qty','pallets','palletType','totNet','totGross','dims','released','ispmOk','tempOk','ref'])expect(h[k]).not.toBeUndefined();
 expect(h.pallets).toBe(plan(c3).pallets);expect(h.released).toBe(c3.defective<=c3.plan.ac)});
