/* Cadena exportadora · etapa 3 (empaque y cadena de frío): lógica pura, sin navegador.
   Responde con pruebas la sección G de la etapa 3 en docs/RUBRICA-ETAPAS.md que no necesita pantalla (G2–G5). */
import {test,expect} from '@playwright/test';
import {genCase3,tourCase3,demoCase3,plan,planWith,okOffer,bestOffer} from '../../src/chain/stage03/cases.js';
import {val,unread,destOk,isAmb,prOf3} from '../../src/chain/stage03/grade.js';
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
 err(a=>a.perLayer=String(X.o1===X.perLayer?X.o2:X.o1),'perLayer','count');err(a=>{a.pallets=a.plPallets=String(c.qty/X.perPallet).split('.')[0]},'pallets','count');
 err(a=>{a.full=String(X.perPallet*PRODUCTS2[c.product].kg);a.plGross='1'},'full','weight');
 const bad=c.offers.find(o=>o.type==='wood'&&o.fault!=='none');err(a=>a.offer=bad.id,'ispm','ispm');
 const dear=c.offers.filter(okOffer).sort((x,y)=>y.price-x.price)[0];err(a=>a.offer=dear.id,'cheap','cost');
 err(a=>a.lOrigin='city','origin');err(a=>a.lOrigin='none','origin');err(a=>a.lContents=true,'contents','contents');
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

import {TIPS3,changeMail,countMail,buyerMail,inheritText3} from '../../src/chain/stage03/lessons.js';
import {inheritedOf,carryLater} from '../../src/chain/kit/inherit.js';
import {tempSrc} from '../../src/chain/stage03/data.js';
import {genCase4} from '../../src/chain/stage04/cases.js';
import {LATER2} from '../../src/chain/stage02/data.js';

test('el catálogo de estibas no se resuelve con una regla fija',()=>{let first=0,second=0;const N=1500,good=new Set(),bad=new Set();
 for(let i=0;i<N;i++){const c=genCase3(100+i,i%9,B),s=[...c.offers].sort((a,b)=>a.price-b.price),best=bestOffer(c).price;if(s[0].price===best)first++;if(s[1].price===best)second++;for(const o of c.offers)if(o.type==='wood')(o.fault==='none'?good:bad).add(o.sup)}
 expect(first/N).toBeGreaterThan(.2);expect(first/N).toBeLessThan(.65);expect(second/N).toBeLessThan(.6);expect([...good].sort()).toEqual([...bad].sort())});

test('dificultad por escalones: primero lotes claros y sin cambios; después lotes en el límite y el cambio de altura',()=>{
 let edge=0,ev=0,hardEdge=0;const subtle=new Set(['noTreat','noCountry','badCode','hand']);
 for(let i=0;i<400;i++){const a=genCase3(i,0,B),b=genCase3(i,3,B);expect(a.lotKind).not.toBe('edge');expect(a.event).toBeUndefined();expect(['noMark','hand','sticker']).toContain(a.offers.find(o=>o.type==='wood'&&o.fault!=='none').fault);
  expect(subtle.has(b.offers.find(o=>o.type==='wood'&&o.fault!=='none').fault)).toBe(true);if(b.lotKind==='edge')hardEdge++;if(b.event)ev++}
 /* the exact limit still comes out, but no longer in most cases (copying Ac paid) */expect(hardEdge).toBeGreaterThan(40);expect(ev).toBeGreaterThan(200)});

test('el cambio de altura a mitad del turno obliga a rehacer camas, estibas, peso y lista',()=>{let n=0;
 for(let i=0;i<600;i++){const c=genCase3(i,3,B);if(!c.event)continue;n++;const old=perfect3({...c,event:undefined}),g=grade3(c,perfect3(c));expect(g.score).toBe(100);
  const stale=grade3(c,{...old,ev:true});expect(item(stale,'layers').ok).toBe(false);expect(stale.later).toContain('height');expect(g.handoff.maxH).toBe(c.event.maxH);
  expect(changeMail(c,'en')).toContain(`${c.event.maxH} cm`)}
 expect(n).toBeGreaterThan(300)});

test('lotes de menos de 16 unidades: no se rompe, se inspecciona todo y se puede sacar 100',()=>{
 for(const product of ['rose','gulupa','physalis','cosmetic','coffee','candy','swim','fl_carn','fl_rosepres'].filter(p=>PRODUCTS2[p]))for(let q=1;q<=15;q++){const c=genCase3(q,q%4,B,{product,qty:q});expect(grade3(c,perfect3(c)).score).toBe(100);if(c.lot<16){expect(c.plan.letter).toBe('T');expect(c.plan.n).toBe(c.lot)}}});

test('secos y flores sin fuente citan el estimado del juego; la planta de rosa con fruta es error de etileno',()=>{
 for(const p of Object.keys(PRODUCTS2)){expect(tempSrc(p)).not.toBe('plan');const c=genCase3(5,1,B,{product:p}),a=perfect3(c);a.room=a.room==='dry'?'fruit':'dry';a.temp=a.temp==='amb'?'4':'amb';for(const i of grade3(c,a).items.filter(i=>['room','temp'].includes(i.id)&&!i.ok))expect(i.src).not.toBe('plan')}
 const c=genCase3(5,1,B,{product:'fl_roseplant'}),a=perfect3(c);a.room='fruit';expect(grade3(c,a).miss).toContain('eth')});

test('error heredado: una proforma de la etapa 2 con otro número de cajas cambia el correo del comprador',()=>{
 let done=0;for(let i=0;i<40&&done<8;i++){const c2=genCase2(20270101+i,1,'2027-01-11'),a2=perfect2(c2,'en');a2.piQty=String(c2.qty+10);const g2=grade2(c2,a2);expect(g2.later).toContain('piBox');
  const C={};carryLater(C,2,g2.later.map(k=>({k,st:LATER2[k].st,t:LATER2[k].t})));const inh=inheritedOf(C.pendingLater,3);expect(inh.map(x=>x.k)).toEqual(['piBox']);
  const c=genCase3(20270101,1,B,{from:g2.handoff,inherit:inh.map(x=>x.k)});done++;expect(c.piQty).toBe(c2.qty+10);expect(c.qty).toBe(c2.qty);
  expect(buyerMail(c,'en')).toContain(String(c.piQty));expect(countMail(c,'es')).toContain(`${c.qty} `);expect(inheritText3(inh[0],c)[1]).toContain(String(c.piQty));
  expect(grade3(c,perfect3(c)).score).toBe(100);const fooled=perfect3(c);fooled.lN=String(c.piQty);expect(item(grade3(c,fooled),'pkgs').ok).toBe(false)}
 expect(done).toBe(8);
 /* without the mistake nothing changes */
 const c2=genCase2(20270101,1,'2027-01-11'),g2=grade2(c2,perfect2(c2,'en'));expect(genCase3(1,1,B,{from:g2.handoff,inherit:[]}).piQty).toBeUndefined()});

test('relevo a la etapa 4: estibas, pesos y medidas escritos por el estudiante, no los de la solución',()=>{
 const c=tourCase3(),a=perfect3(c);a.plPallets='7';a.plNet='111';a.plGross='222';const h=grade3(c,a).handoff;expect(h.pallets).toBe(7);expect(h.palletDims[0]).toBe(120);expect(h.palletDims[2]).toBeLessThanOrEqual(c.maxH);
 const c4=genCase4(1,1,'2027-01-15',{from:h});const X=expected3(c,a);expect(c4.plBad).toEqual({pallets:7,net:111,gross:222});expect(c4.pl).toMatchObject({pallets:X.pallets,net:X.totNet,gross:X.totGross});expect(h.real).toEqual({pallets:X.pallets,net:X.totNet,gross:X.totGross});
 /* a relay of before carries only the list */const {real,list,listBad,...old}=h;expect(genCase4(1,1,'2027-01-15',{from:old}).pl).toMatchObject({pallets:7,net:111,gross:222})});

test('ningún texto de la etapa 3 enseña que solo valen HT o MB',async()=>{const fs=await import('node:fs');for(const f of ['cases','data','grade','lessons'].map(x=>`src/chain/stage03/${x}.js`).concat('src/chain/st03.js'))expect(fs.readFileSync(f,'utf8')).not.toMatch(/HT o MB|HT or MB|HT<\/b> (heat|calor) (or|o) <b>MB/)});

/* round 2 of the evaluation */
test('destino del rótulo: se compara con el del envío (ciudad, aeropuerto o código); otra ciudad o un puerto fallan',()=>{
 let c;for(let i=0;i<400;i++){c=genCase3(100+i,i%6,'2027-01-11');if(c.destPlace.includes('LHR'))break}
 expect(c.destPlace).toContain('LHR');const a=perfect3(c);
 for(const t of ['Heathrow','LHR','London Heathrow (LHR)','Londres']){a.lDest=t;expect([t,grade3(c,a).score]).toEqual([t,100])}
 for(const t of ['Paris','Port of London','Gatwick','MIA','']){a.lDest=t;expect([t,item(grade3(c,a),'ids').ok]).toEqual([t,false])}
 for(let i=0;i<2000;i++){const d=genCase3(7000+i,i%8,'2027-01-11');expect([d.destPlace,destOk(d,d.destPlace)]).toEqual([d.destPlace,true])}});

test('unidades junto a la cifra: «8 °C», «9.5 kg» y «50 cm» valen; lo que no es cifra queda señalado',()=>{
 const c=tourCase3(),a=perfect3(c),X=expected3(c,a);
 a.temp=a.temp+' °C';for(const k of ['lGross','lNet','full','plNet','plGross'])a[k]=a[k]+' kg';for(const k of ['lL','lW','lH'])a[k]=a[k]+' cm';
 const g=grade3(c,a);expect(g.score).toBe(100);expect(g.handoff.temp).not.toContain('°');expect(g.handoff.totGross).toBeCloseTo(X.totGross,1);
 expect(val({temp:'8 °C'},'temp')).toBe(8);expect(val({lGross:'9,5 kg'},'lGross')).toBe(9.5);
 for(const [k,v] of [['temp','abc'],['lGross','8 cm'],['lL','50 kg'],['qN','n']])expect([k,v,unread({[k]:v},k)]).toEqual([k,v,true]);
 expect(unread({temp:'amb'},'temp')).toBe(false);expect(unread({temp:''},'temp')).toBe(false)});

test('un error de camas con lo demás coherente falla solo en camas; la explicación dice que cabían más y nunca repite lo escrito',()=>{
 const c=tourCase3(),a=perfect3(c),X=expected3(c,a),ly=X.layers-2,pp=X.perLayer*ly,pa=Math.ceil(c.qty/pp);
 Object.assign(a,{layers:String(ly),perPallet:String(pp),pallets:String(pa),full:String(pp*PRODUCTS2[c.product].kg+PALLETS3[X.pal].tare),plPallets:String(pa)});
 a.plGross=String(c.qty*PRODUCTS2[c.product].kg+pa*PALLETS3[X.pal].tare);
 const g=grade3(c,a);expect(g.items.filter(i=>!i.ok).map(i=>i.id)).toEqual(['layers']);expect(g.score).toBe(95);expect(item(g,'layers').why).toBe('layersLow');expect(WHY3.layersLow).toBeTruthy();
 if(pa!==X.pallets)expect(g.later).toContain('count');
 /* a figure that is neither right nor coherent still fails, and the right one differs from it */
 a.perPallet=String(pp+1);const h=grade3(c,a);expect(item(h,'perPallet').ok).toBe(false);expect(h.exp.perPallet).not.toBe(pp+1)});

test('errores graves: estiba sin marca, lote malo liberado, origen inválido o estiba sobre la altura no son «excelente»',()=>{
 const c=tourCase3(),X=expected3(c,perfect3(c));expect(grade3(c,perfect3(c)).serious).toBe(false);
 const bad=c.offers.find(o=>!okOffer(o));
 for(const f of [a=>{a.offer=bad.id},a=>{a.lOrigin='city'},a=>{a.layers=String(X.layers+1)},a=>{a.room='rose'}]){const a=perfect3(c);f(a);if(c.product!=='gulupa'&&a.room==='rose')continue;expect(grade3(c,a).serious).toBe(true)}
 let n=0;for(let i=0;i<400&&n<5;i++){const d=genCase3(300+i,i%6,'2027-01-11'),a=perfect3(d);if(a.qDec!=='reject')continue;n++;a.qDec='accept';expect(grade3(d,a).serious).toBe(true)}expect(n).toBe(5)});

test('la pista en español menciona los avisos nuevos',()=>{expect(TIPS3.read[1]).toContain('aviso nuevo')});

/* round 3 of the evaluation */
const planPlus=(c,a)=>{const X=expected3(c,a);a.pallets=String(X.pallets+1);return X};
test('lista verdadera con una estiba de más en el plan: falla solo el plan, se avisa la incoherencia y la reserva no se culpa',()=>{
 let n=0;for(let i=0;i<300;i++){const c=genCase3(1200+i,i%9,B),a=perfect3(c),X=planPlus(c,a),g=grade3(c,a);n++;
  expect(g.items.filter(x=>!x.ok).map(x=>x.id)).toEqual(['pallets']);expect(g.mismatch).toEqual({plan:X.pallets+1,list:X.pallets,right:X.pallets});expect(g.exp.plPallets).toBe(X.pallets);expect(g.later).toEqual([]);expect(g.handoff.pallets).toBe(X.pallets);
  /* the list that follows the own plan is not charged again; a third number is wrong and the right one is the true one */
  a.plPallets=a.pallets;a.plGross=String(c.qty*PRODUCTS2[c.product].kg+(X.pallets+1)*PALLETS3[X.pal].tare);const h=grade3(c,a);expect(item(h,'plPallets').ok&&item(h,'plGross').ok).toBe(true);expect(h.mismatch).toBe(null);expect(h.later).toContain('count');
  a.plPallets=String(X.pallets+5);const k=grade3(c,a);expect(item(k,'plPallets').ok).toBe(false);expect(k.exp.plPallets).toBe(X.pallets)}
 expect(n).toBe(300);const c=tourCase3();expect(grade3(c,perfect3(c)).mismatch).toBe(null)});
test('graves de temperatura y de lote: perecedero fuera de rango o en bodega seca, y retener un lote bueno',()=>{
 const c=tourCase3();for(const f of [a=>{a.temp='25'},a=>{a.room='dry'}]){const a=perfect3(c);f(a);const g=grade3(c,a);expect(g.serious).toBe(true);expect(g.tempBad).toBe(true)}
 const a=perfect3(c);a.qDec='reject';a.mail={...a.mail,res:'fail',act:'hold'};const g=grade3(c,a);expect(g.held).toBe(true);expect(g.serious).toBe(true);
 const d=genCase3(9,1,B,{product:'coffee'}),b=perfect3(d);b.temp='18';expect(grade3(d,b).tempBad).toBe(false)});
test('cada error del rótulo, del cuarto, de la inspección y de la lista trae su propio porqué y una consecuencia que le corresponde',()=>{
 const dry=genCase3(9,1,B,{product:'cosmetic'}),fr=tourCase3();const why=(c,f)=>{const a=perfect3(c);f(a);const g=grade3(c,a),i=g.items.find(x=>!x.ok);expect(WHY3[i.why]).toBeTruthy();for(const k of g.later)expect(LATER3[k]).toBeTruthy();return [i.why,g.later]};
 expect(why(dry,a=>{a.room='fruit'})).toEqual(['dryRoom',['dry']]);expect(WHY3.dryRoom.join()).not.toMatch(/fruta|fruit/);
 expect(why(fr,a=>{a.room='dry'})[0]).toBe('warmRoom');
 expect(why(fr,a=>{a.lDest='Paris'})).toEqual(['dest',['dest']]);expect(why(fr,a=>{a.lPO='X'})).toEqual(['ids',['marks']]);
 expect(why(fr,a=>{a.lContents=true})).toEqual(['contents',['contents']]);expect(why(fr,a=>{a.lGross='99'})).toEqual(['boxW',['boxWeight']]);expect(why(fr,a=>{a.lL='99'})).toEqual(['dims',['boxDims']]);expect(why(fr,a=>{a.lN='1'})[0]).toBe('pkgs');
 for(const k of ['boxW','dims','dest','ids','pkgs','originAny'])expect(WHY3[k][1]).not.toMatch(/robo/);
 const nus=fr.dest==='us'?genCase3(4,1,B,{buyer:'b3'}):fr;expect(why(nus,a=>{a.lOrigin='city'})).toEqual(['originAny',['noOrigin']]);
 expect(why(fr,a=>{a.qAc='99'})[0]).toBe('aqlTable');expect(why(fr,a=>{a.mail={...a.mail,def:'99'}})[0]).toBe('aqlMail')});
test('unidades en inglés: kilograms, centimeters, degrees',()=>{
 for(const [k,v,w] of [['lGross','9.5 kilograms',9.5],['lNet','9 kilogrammes',9],['lL','50 centimeters',50],['lW','40 centimetres',40],['temp','8 degrees',8],['temp','8 degrees Celsius',8],['temp','8 deg C',8],['temp','8 grados centígrados',8]])expect([v,val({[k]:v},k)]).toEqual([v,w]);
 expect(unread({temp:'46 degrees F'},'temp')).toBe(true)});
test('destino del rótulo: Pearson International vale; London (Ontario) y un aeropuerto en carga marítima no',()=>{
 expect(destOk({mode:'air',destPlace:'Toronto (YYZ)'},'Pearson International Airport')).toBe(true);expect(destOk({mode:'air',destPlace:'London Heathrow (LHR)'},'London, Ontario')).toBe(false);expect(destOk({mode:'sea',destPlace:'Montreal, QC'},'Montreal Airport')).toBe(false)});

/* ---------- sabotaje ronda 1 ---------- */
test('sabotaje 3-4: el relevo de un lote retenido dice que se reinspeccionó; el aceptado no',()=>{let h=0;
 for(let i=0;i<200;i++){const c=genCase3(40+i,i%4,B),g=grade3(c,perfect3(c));expect(g.handoff.reinspected).toBe(!g.handoff.released);if(g.handoff.reinspected)h++}expect(h).toBeGreaterThan(40)});
test('sabotaje 3-5: «ambiente», «ambient» y «amb» valen como el botón; en la bodega seca también 15–25 °C',()=>{const c=genCase3(5,0,B,{product:'coffee',event:false}),p=perfect3(c),sc=(t,room='dry')=>grade3(c,{...p,temp:t,room}).parts.cold;
 for(const t of ['amb','ambiente','Ambient','AMB.','temperatura ambiente','15','18','25 °C','20,5']){expect([t,sc(t)]).toEqual([t,15]);expect(unread({temp:t},'temp')).toBe(false)}
 for(const t of ['14','26','5','','frío'])expect([t,sc(t)]).toEqual([t,8]);expect(unread({temp:'frío'},'temp')).toBe(true);
 expect(sc('18','fruit')).toBe(3);expect(grade3(c,{...p,temp:'5'}).items.find(i=>i.id==='temp').why).toBe('ambient');expect(grade3(c,{...p,temp:'Ambiente'}).handoff.temp).toBe('amb');
 const r=genCase3(5,0,B,{product:'rose',event:false});expect(grade3(r,{...perfect3(r),temp:'ambiente'}).parts.cold).toBe(8);expect(isAmb('ambientes fríos')).toBe(false)});
test('sabotaje 3-6: un relevo dañado se repara y se puede jugar a 100; uno sano no cambia',()=>{const ok={stage:2,po:'PO-1',product:'rose',qty:100,mode:'air',term:'FCA',place:'bog',destPlace:'Miami (MIA)',dest:'us',buyer:'b6',ship:'2027-01-20'};
 const g=genCase3(9,1,B,{from:ok});expect([g.qty,g.dest,g.destPlace,g.buyer,g.ship,g.patched]).toEqual([100,'us','Miami (MIA)','b6','2027-01-20',undefined]);
 for(const bad of [{qty:0},{qty:-5},{qty:null},{qty:undefined},{qty:NaN},{qty:'x'},{qty:.2},{dest:undefined},{dest:'zz'},{dest:null,destPlace:null},{dest:'constructor'},{buyer:undefined},{buyer:'zz'},{buyer:null,dest:null,qty:null,ship:null},{ship:'x'},{destPlace:7}]){
  const c=genCase3(9,1,B,{from:{...ok,...bad}});expect(c.product).toBe('rose');expect(c.ref).toBe('PO-1');expect(Number.isInteger(c.qty)&&c.qty>0).toBe(true);expect(c.destPlace).toMatch(/\(\w{3}\)/);expect(c.ship).toMatch(/^\d{4}-/);expect([JSON.stringify(bad),grade3(c,perfect3(c)).score]).toEqual([JSON.stringify(bad),100])}});
test('sabotaje 3-8: más del doble de las estibas necesarias es error grave y pierde el crédito por arrastre',()=>{let n=0;
 for(let i=0;i<400;i++){const c=genCase3(3+i,i%5,B),p=perfect3(c),X=expected3(c,p),kg=PRODUCTS2[c.product].kg,ta=PALLETS3[X.pal].tare,w=c.qty*(kg+ta);if(c.qty<=2*X.pallets)continue;n++;
  const g=grade3(c,{...p,perLayer:'1',layers:'1',perPallet:'1',pallets:String(c.qty),full:String(kg+ta),plPallets:String(c.qty),plGross:String(w)});expect(g.parts.plan).toBe(0);expect(g.wastePal).toBe(true);expect(g.serious).toBe(true);expect(g.score).toBeLessThan(75)}
 expect(n).toBeGreaterThan(300);
 /* one wrong figure whose plan stays under the double keeps its carried credit */
 const c=genCase3(8,0,B,{product:'cosmetic',qty:40,maxH:160,event:false,offers:{cheap:'wood',fault:'hand'}}),p=perfect3(c),X=expected3(c,p),pp=X.perLayer*(X.layers-1),k=Math.ceil(c.qty/pp),g=grade3(c,{...p,layers:String(X.layers-1),perPallet:String(pp),pallets:String(k),full:String(pp*PRODUCTS2.cosmetic.kg+PALLETS3[X.pal].tare)});
 expect(k).toBeLessThanOrEqual(2*X.pallets);expect(g.wastePal).toBe(false);expect(g.parts.plan).toBe(20)});
test('sabotaje 3-10: copiar Ac de la tabla y aceptar acierta como mucho en el 30 % de los casos, y el límite sigue saliendo',()=>{
 for(const i of [0,1,2,3]){let ac=0,rej=0,zero=0;const N=2000;for(let s=1;s<=N;s++){const c=genCase3(s,i,B);if(c.defective===c.plan.ac)ac++;if(c.defective>c.plan.ac)rej++;if(!c.defective)zero++}
  expect(ac/N).toBeLessThan(.3);expect(rej/N).toBeGreaterThan(.25);expect(rej/N).toBeLessThan(.6);if(i)expect(ac/N).toBeGreaterThan(.15)}});
test('sabotaje 3-11: en peso por caja, medidas y temperatura un solo separador es decimal',()=>{
 for(const [k,v,n] of [['lGross','8,500',8.5],['lGross','8.500 kg',8.5],['lNet','7,100',7.1],['lL','50,000',50],['lH','30.000 cm',30],['temp','0,500',.5],['temp','5.250 °C',5.25]])expect([k,v,val({[k]:v},k)]).toEqual([k,v,n]);
 expect(val({plGross:'1.250'},'plGross')).toBe(1250)});
test('sabotaje 3-14: el código del profesor lleva el producto',()=>{const c=genCase3(4,1,B);expect(prOf3(c)).toBe(c.product)});
test('sabotaje: 5.000 casos perfectos de la etapa 3 dan 100 sin consecuencias',()=>{for(let i=0;i<5000;i++){const c=genCase3(3+i*7,i%9,B),g=grade3(c,perfect3(c));if(g.score!==100||g.later.length||g.serious)throw new Error(`caso ${i}: ${g.score} ${g.miss} ${g.later}`)}});
test('sabotaje 4: 5.000 casos perfectos de la etapa 3 dan 100 y su lista es la real',()=>{for(let i=0;i<5000;i++){const c=genCase3(50000+i,i%9,'2027-01-13'),g=grade3(c,perfect3(c));if(g.score!==100||g.handoff.listBad)throw new Error('caso '+i)}});
