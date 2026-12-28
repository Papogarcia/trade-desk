/* Cadena exportadora · etapa 6 (trámite aduanero): reglas, casos y calificación sin pantalla (sección G de la etapa 6). */
import {test,expect} from '@playwright/test';
import {genCase6,tourCase6,demoCase6,slotOk6,anyOk6,hsSame,fobOf6,FIX6} from '../../src/chain/stage06/cases.js';
import {grade6,perfect6,emptyAns6,expected6,rowsOf6,realStatus6,saeComplete6,countryOk6,valOk6,ROWS6} from '../../src/chain/stage06/grade.js';
import {RULE6,WHY6,SRC6,RULE_SRC6,LATER6,docsFor,DOC_ORDER6} from '../../src/chain/stage06/data.js';
import {genCase5} from '../../src/chain/stage05/cases.js';
import {grade5,perfect5} from '../../src/chain/stage05/grade.js';
const many=(n,f,o={})=>{for(let i=0;i<n;i++)f(genCase6(5000+i,i%5,FIX6,o),i)};
const item=(g,id)=>g.items.find(i=>i.id===id);

test('cada regla tiene su por qué y su fuente fechada; cada consecuencia explota en una etapa posterior',()=>{
 for(const k of Object.keys(RULE6)){expect(WHY6[k]).toBeTruthy();expect(SRC6[RULE_SRC6[k]]).toBeTruthy();expect(SRC6[RULE_SRC6[k]][1]).toMatch(/2026|ficticio|estimado/)}
 for(const x of Object.values(LATER6)){expect(x.st).toBeGreaterThan(6);expect(x.st).toBeLessThanOrEqual(9)}
 expect(SRC6.dian[1]).toMatch(/art\. 347 del Decreto 1165 de 2019/)});

test('2.000 casos: todo bien da 100, todo vacío da 0, con las tres selectividades, todos los productos y los dos modos',()=>{
 const sel=new Set(),prod=new Set(),mode=new Set(),st=new Set();many(2000,c=>{sel.add(c.sel);prod.add(c.product);mode.add(c.mode);const p=perfect6(c);st.add(p.notice.status);
  expect(grade6(c,p).score).toBe(100);expect(grade6(c,emptyAns6()).score).toBe(0)});
 expect([...sel].sort()).toEqual(['auto','doc','phys']);for(const k of ['rose','gulupa','physalis','cosmetic','coffee','candy','swim','avocado'])expect(prod.has(k)).toBe(true);
 expect(mode.size).toBe(2);expect([...st].sort()).toEqual(['cleared','held','inspection'])});

test('permisos por producto: fitosanitario para lo vegetal, además la Federación para el café, nada para jabones, dulces y vestidos de baño',()=>{
 expect(docsFor('rose')).toEqual(['inv','mandate','fito']);expect(docsFor('coffee')).toEqual(['inv','mandate','fito','fnc']);expect(docsFor('avocado')).toContain('fito');
 for(const k of ['cosmetic','candy','swim'])expect(docsFor(k)).toEqual(['inv','mandate']);
 many(200,c=>{const a=perfect6(c);/* a missing permit and an extra one are both caught */
  if(c.need.includes('fito')){const b={...a,docs:{...a.docs,fito:false}},g=grade6(c,b);expect(item(g,'doc:fito').ok).toBe(false);expect(g.later).toContain('docs')}
  const b={...a,docs:{...a.docs,invima:true}},g=grade6(c,b);expect(item(g,'clean').ok).toBe(false);expect(g.later).toContain('extra');
  const o={...a,docs:{...a.docs,origin:true}};expect(item(grade6(c,o),'clean').ok).toBe(false)})});

test('el expediente sin cerrar no cuenta; la SAE incompleta no se puede presentar',()=>{
 many(100,c=>{const a=perfect6(c);expect(grade6(c,{...a,docsSent:false}).parts.docs).toBe(0);
  expect(saeComplete6(c,a)).toBe(true);const b={...a,sae:{...a.sae,gross:''}};expect(saeComplete6(c,b)).toBe(false);expect(grade6(c,b).parts.sae).toBe(0)})});

test('la aduana es la del puerto de la reserva; la subpartida se acepta con o sin puntos; el país en los dos idiomas',()=>{
 many(200,c=>{const a=perfect6(c);const other=['bog','ctg','bun'].find(k=>k!==c.port);expect(item(grade6(c,{...a,sae:{...a.sae,office:other}}),'office').ok).toBe(false);
  expect(item(grade6(c,{...a,sae:{...a.sae,hs:c.doc.hs.replace(/\./g,'')}}),'hs').ok).toBe(true);
  const wrong=c.doc.hs.replace(/\d(?=\D*$)/,d=>String((+d+1)%10));expect(item(grade6(c,{...a,sae:{...a.sae,hs:wrong}}),'hs').ok).toBe(false);
  expect(countryOk6(c,{us:'Estados Unidos',ca:'Canadá',uk:'reino unido',nl:'Países Bajos',jp:'JAPÓN'}[c.dest])).toBe(true);expect(countryOk6(c,'Colombia')).toBe(false)});
 expect(hsSame('0901.11','090111')).toBe(true);expect(hsSame('0804.40.00.00','0804.40')).toBe(true);expect(hsSame('0901.11','0901.12')).toBe(false)});

test('valor FOB: en CPT y CIP el total menos flete y seguro; declarar el total como FOB se rechaza y pasa a la etapa 8',()=>{
 let seen=0;many(400,c=>{expect(c.fob).toBeCloseTo(fobOf6(c.doc),2);const a=perfect6(c);if(c.term==='FCA'){expect(c.fob).toBeCloseTo(c.doc.total,2);return}seen++;
  const b={...a,sae:{...a.sae,fob:String(c.doc.total)}},g=grade6(c,b);expect(item(g,'fob').ok).toBe(false);expect(g.later).toContain('fob');expect(g.handoff.fobOk).toBe(false);expect(g.handoff.fobDecl).toBeCloseTo(c.doc.total,2);
  const f={...a,sae:{...a.sae,freight:''}};expect(saeComplete6(c,f)).toBe(false)});expect(seen).toBeGreaterThan(100)});

test('cita de inspección: la física no antes de que llegue el camión, ninguna termina después de la hora límite, y si ninguna sirve se pide la siguiente salida',()=>{
 let none=0,early=0,late=0;many(1500,c=>{if(c.sel==='auto')return;const a=perfect6(c);
  for(const s of c.slots){if(s.roll)continue;if(c.sel==='phys'&&s.t<c.arrive){early++;expect(slotOk6(c,s)).toBe(false)}if(s.t+(c.mode==='air'?1:2)>c.rel){late++;expect(slotOk6(c,s)).toBe(false)}}
  if(!anyOk6(c)){none++;expect(a.slot).toBe('roll');const g=grade6(c,a);expect(g.handoff.rolled).toBe(true);expect(a.notice.status).toBe(c.seeds.pkgs&&c.seeds.pkgs.k==='extra'?'held':'inspection')}
  else{const bad=c.slots.find(s=>!s.roll&&!slotOk6(c,s));if(bad){const g=grade6(c,{...a,slot:bad.id});expect(item(g,'slot').ok).toBe(false);expect(g.later).toContain('slot')}
   expect(item(grade6(c,{...a,slot:'roll'}),'slot').ok).toBe(false)}});
 expect(none).toBeGreaterThan(10);expect(early).toBeGreaterThan(50);expect(late).toBeGreaterThan(50)});

test('acta: variación de báscula conforme, repeso soportado se corrige con su valor, mercancía sin explicación se retiene',()=>{
 const kinds=new Set();many(1500,c=>{if(c.sel!=='phys')return;const a=perfect6(c),R=rowsOf6(c,a);
  for(const k of ROWS6){const r=R[k];if(r.seed)kinds.add(r.seed);
   if(r.seed==='var'){expect(r.act).toBe('ok');expect(Math.abs(r.found-c.doc.gross)/c.doc.gross).toBeLessThanOrEqual(0.01)}
   if(r.seed==='ticket'){expect(r.act).toBe('fix');expect(r.val).toBe(r.found);const g=grade6(c,{...a,val:{...a.val,[k]:String(c.doc.gross)}});expect(item(g,'val:'+k).ok).toBe(false)}
   if(r.seed==='extra'){expect(r.act).toBe('hold');expect(realStatus6(c,a)).toBe('held');const g=grade6(c,{...a,act:{...a.act,[k]:'ok'}});expect(item(g,'act:'+k).ok).toBe(false);expect(g.later).toContain('insp')}}});
 expect([...kinds].sort()).toEqual(['extra','ticket','var'])});

test('un error propio en la SAE aparece en el acta como diferencia que se corrige con el dato de los documentos',()=>{
 many(800,c=>{if(c.sel==='auto')return;const a=perfect6(c);if(c.seeds.pkgs)return;const b={...a,sae:{...a.sae,pkgs:String(c.doc.pallets+2)}};const R=rowsOf6(c,b);
  expect(R.pkgs.act).toBe('fix');expect(R.pkgs.val).toBe(c.doc.pallets);expect(valOk6('pkgs',R.pkgs.val,String(c.doc.pallets))).toBe(true);expect(valOk6('pkgs',R.pkgs.val,String(c.doc.pallets+2))).toBe(false)})});

test('aviso al comprador: el estado real con el número de la SAE (sin importar mayúsculas ni guiones); el estado equivocado pasa a la etapa 9',()=>{
 many(300,c=>{const a=perfect6(c),g=grade6(c,{...a,notice:{...a.notice,saeNo:a.notice.saeNo.toLowerCase().replace(/-/g,' ')}});expect(item(g,'saeNo').ok).toBe(true);
  const other=['cleared','inspection','held'].find(s=>s!==a.notice.status),h=grade6(c,{...a,notice:{...a.notice,status:other}});expect(item(h,'status').ok).toBe(false);expect(h.later).toContain('notice')})});

test('embarque automático: sin inspección y el puntaje se lleva a 100 sobre 70',()=>{
 many(400,c=>{if(c.sel!=='auto')return;const a=perfect6(c),g=grade6(c,a);expect(g.avail).toBe(70);expect(g.parts.insp).toBe(0);expect(g.score).toBe(100);expect(realStatus6(c,a)).toBe('cleared');
  const b={...a,notice:{...a.notice,saeNo:''}},h=grade6(c,b);expect(h.score).toBe(Math.round((70-8)*100/70))})});

test('modo cadena: recibe de la etapa 5 la reserva, el puerto, la llegada del camión y la factura de la etapa 4; un camión tarde obliga a la siguiente salida',()=>{
 for(let i=0;i<60;i++){const c5=genCase5(9000+i,i%4,'2027-01-18'),a5=perfect5(c5),h=grade5(c5,a5).handoff;const c=genCase6(1,0,FIX6,{from:h});
  expect(c.fromChain).toBe(true);expect(c.product).toBe(h.product);expect(c.port).toBe(h.port);expect(c.bkNo).toBe(h.bkNo);expect(c.cut).toBe(h.opt.cut);expect(c.arrive).toBe(h.arrive);expect(c.doc.gross).toBe(h.pl.gross);
  const late={...h,arrive:h.opt.cut+2},d=genCase6(1,0,FIX6,{from:late,sel:'phys'});expect(anyOk6(d)).toBe(false);expect(perfect6(d).slot).toBe('roll');
  const g=grade6(c,perfect6(c));expect(g.handoff.stage).toBe(6);expect(g.handoff.saeNo).toBe(c.saeNo);expect(g.handoff.fobDecl).toBeCloseTo(c.fob,2)}});

test('práctica guiada: la inducción es rosas por avión con inspección física y la solución es café con repeso y una caja sin explicación',()=>{
 const t=tourCase6();expect(t.product).toBe('rose');expect(t.mode).toBe('air');expect(t.sel).toBe('phys');expect(anyOk6(t)).toBe(true);expect(grade6(t,perfect6(t)).score).toBe(100);
 const d=demoCase6();expect(d.product).toBe('coffee');expect(d.sel).toBe('phys');expect(d.seeds.gross.k).toBe('ticket');expect(d.seeds.pkgs.k).toBe('extra');expect(perfect6(d).notice.status).toBe('held');
 for(const k of DOC_ORDER6)expect(typeof k).toBe('string')});

test('jugar al azar nunca rompe la calificación ni la cadena',()=>{
 const r=(()=>{let s=7;return ()=>(s=(s*16807)%2147483647)/2147483647})(),pick=a=>a[Math.floor(r()*a.length)];
 many(600,c=>{const a=emptyAns6();for(const k of DOC_ORDER6)a.docs[k]=r()<.5;a.docsSent=r()<.8;
  a.sae={office:pick(['bog','ctg','bun','']),hs:pick([c.doc.hs,'1234.56','']),qty:String(pick([c.doc.qty,1,''])),pkgs:String(pick([c.doc.pallets,0])),net:pick(['x',String(c.doc.net)]),gross:String(c.doc.gross),country:pick(['Japan','Colombia','']),fob:pick([String(c.fob),String(c.doc.total),'abc']),freight:pick(['','12']),ins:pick(['','3']),fito:pick(['',c.permits.fito||'X'])};
  a.saeSent=r()<.8;a.slot=pick(c.slots).id;a.slotSent=r()<.8;for(const k of ROWS6){a.act[k]=pick(['ok','fix','hold','']);a.val[k]=pick(['','1','abc'])}a.recSent=r()<.8;a.notice={status:pick(['cleared','held','inspection','']),saeNo:pick([c.saeNo,'',' x'])};a.noticeSent=r()<.8;
  const g=grade6(c,a);expect(g.score).toBeGreaterThanOrEqual(0);expect(g.score).toBeLessThanOrEqual(100);expect(Number.isFinite(g.score)).toBe(true);expect(g.handoff.stage).toBe(6);expect(expected6(c,a)).toBeTruthy()})});

/* sabotaje y evaluación ronda 1 (FALLAS 54–63) */
test('sabotaje 1: cada regla que muestra el botón de reglas existe con su por qué y su fuente',()=>{
 for(const k of ['docs','extra','office','sae','fob','slot','insp','notice']){expect(RULE6[k]).toBeTruthy();expect(WHY6[k]).toBeTruthy();expect(SRC6[RULE_SRC6[k]]).toBeTruthy()}
 expect(RULE6.slot[1]).toMatch(/hora límite/)});
test('sabotaje 2 y evaluación 4: ninguna cita es anterior a la hora en que se presentó la SAE, y la correcta no está siempre en el mismo lugar',()=>{
 const pos=new Set();many(3000,c=>{if(c.sel==='auto')return;for(const s of c.slots)if(!s.roll)expect(s.t).toBeGreaterThanOrEqual(c.now);const i=c.slots.findIndex(s=>slotOk6(c,s));if(i>=0)pos.add(i)});
 expect(pos.size).toBeGreaterThanOrEqual(3)});
test('sabotaje 4: con EXW, FOB, CFR, CIF o DAP de la etapa 2 jugar todo bien da 100 y el FOB descuenta flete y seguro cuando la factura los trae',()=>{
 for(let i=0;i<80;i++){const c5=genCase5(7000+i,i%4,'2027-01-18'),h={...grade5(c5,perfect5(c5)).handoff};const term=['EXW','FOB','CFR','CIF','DAP'][i%5];
  h.term=term;h.doc4={...(h.doc4||{}),pi:{...((h.doc4||{}).pi||{}),term,total:10000,freight:900,premium:45},inv:null};const c=genCase6(1,0,FIX6,{from:h});
  expect(grade6(c,perfect6(c)).score).toBe(100);expect(c.fob).toBeCloseTo(term==='CIF'?9055:term==='CFR'||term==='DAP'?9100:10000,2)}});
test('sabotaje 5: un camión que no alcanzó el cierre deja la carga para la siguiente salida aunque el embarque sea automático',()=>{
 for(let i=0;i<40;i++){const c5=genCase5(7100+i,i%4,'2027-01-18'),h=grade5(c5,perfect5(c5)).handoff;const c=genCase6(1,0,FIX6,{from:{...h,arrive:h.opt.cut+3},sel:'auto'});
  const p=perfect6(c),g=grade6(c,p);expect(p.notice.status).toBe('inspection');expect(g.handoff.rolled).toBe(true);expect(g.handoff.cleared).toBe(false);expect(g.score).toBe(100)}});
test('sabotaje 6–9: el relevo lleva el peso corregido por el repeso, los puntos son enteros y los países se aceptan en sus formas comunes',()=>{
 many(800,c=>{const p=perfect6(c),g=grade6(c,p);for(const it of g.items)expect(Number.isInteger(it.pts)).toBe(true);
  if(c.sel==='phys'&&c.seeds.gross&&c.seeds.gross.k==='ticket')expect(g.handoff.pl.gross).toBe(c.seeds.gross.v);
  if(c.product==='swim')expect(c.extraDocs).not.toContain('cvl')});
 const c=genCase6(1,0,FIX6,{});const C=d=>({...c,dest:d});
 for(const t of ['U.S.A.','Estados Unidos de América','United States of America'])expect(countryOk6(C('us'),t)).toBe(true);
 for(const t of ['Gran Bretaña','Great Britain'])expect(countryOk6(C('uk'),t)).toBe(true);expect(countryOk6(C('us'),'Canada')).toBe(false)});
test('evaluación 2: las flores preservadas también piden el fitosanitario; marcar visto bueno INVIMA no obliga a inventar un número',()=>{
 expect(docsFor('fl_preserved')).toContain('fito');many(200,c=>{const a=perfect6(c);a.docs={...a.docs,invima:true};expect(saeComplete6(c,a)).toBe(true)})});

/* FALLAS 63: errores heredados, casillas de la reserva, entidades, salida del aviso */
import {carryLater,inheritedOf} from '../../src/chain/kit/inherit.js';
import {fwdMail6,handoverMail6,noticeText6} from '../../src/chain/stage06/lessons.js';
import {bookingBad6} from '../../src/chain/stage06/grade.js';
const T2=['en','es'];
test('FALLAS 63: cada etapa guarda lo que dejó mal y la siguiente solo lee lo suyo; repetir una etapa borra lo viejo',()=>{
 const C={};carryLater(C,1,[{k:'ponal',st:6,t:T2},{k:'origin',st:9,t:T2}]);carryLater(C,4,[{k:'pl',st:6,t:T2}]);carryLater(C,5,[{k:'truck',st:6,t:T2}]);
 expect(inheritedOf(C.pendingLater,6).map(x=>x.k)).toEqual(['ponal','pl','truck']);expect(inheritedOf(C.pendingLater,9).map(x=>x.k)).toEqual(['origin']);
 carryLater(C,4,[]);expect(inheritedOf(C.pendingLater,6).map(x=>x.k)).toEqual(['ponal']);carryLater(C,0,[]);expect(C.pendingLater).toEqual([]);
 expect(inheritedOf(undefined,6)).toEqual([]);expect(inheritedOf([{from:4,k:'x',st:6}],6)).toEqual([])});
test('FALLAS 63: lo heredado cambia el caso y siempre hay un camino a 100',()=>{
 for(let i=0;i<400;i++){const c5=genCase5(9500+i,i%4,'2027-01-18'),h=grade5(c5,perfect5(c5)).handoff,mk=(inh,x={})=>genCase6(i,1,FIX6,{from:{...h,...x},inherit:inh});
  const a=mk(['ponal']);expect(a.sel).toBe('phys');expect(anyOk6(a)).toBe(false);expect(perfect6(a).slot).toBe('roll');expect(handoverMail6(a,'es')).toContain('Antinarcóticos');
  const b=mk(['rut']);expect(b.now).toBeGreaterThan(Math.min(b.arrive,b.cut));expect(handoverMail6(b,'es')).toContain('código 22');
  const t=mk(['truck'],{arrive:h.opt.cut-.5});expect(t.tight).toBe(true);expect(t.recv).toBeGreaterThan(t.arrive);for(const s of t.slots)if(slotOk6(t,s))expect(s.t).toBeGreaterThanOrEqual(t.recv);expect(mk(['truck'],{arrive:h.opt.cut-8}).tight).toBe(false);
  const d=mk(['pl'],{doc4:{...(h.doc4||{}),inv:{...((h.doc4||{}).inv||{}),gross:h.pl.gross+30}}});expect(d.doc.gross).toBe(h.pl.gross);expect(d.invDiff.gross).toBe(h.pl.gross+30);
  const w=perfect6(d);expect(item(grade6(d,{...w,sae:{...w.sae,gross:String(h.pl.gross+30)}}),'gross').ok).toBe(false);
  const s=mk(['hs'],{doc4:{...(h.doc4||{}),pi:{...((h.doc4||{}).pi||{}),hs:'9999.99'},inv:null}});expect(s.hsReal).toBeTruthy();{const p=perfect6(s),b={...p,sae:{...p.sae,hs:s.doc.hs}},g=grade6(s,b);expect(item(g,'hs').ok).toBe(false);expect(g.later).toContain('sae');if(s.sel!=='auto')expect(rowsOf6(s,b).hs.act).toBe('fix');expect(grade6(s,p).handoff.hs).toBe(s.hsReal)}
  for(const c of [a,b,t,d,s]){expect(grade6(c,perfect6(c)).score).toBe(100);expect(grade6(c,emptyAns6()).score).toBe(0)}}});
test('FALLAS 63: tipo de declaración, modo y lugar de embarque se califican contra la reserva; la casilla devuelta vale la mitad',()=>{
 many(200,c=>{const a=perfect6(c),w=o=>grade6(c,{...a,sae:{...a.sae,...o}});expect(bookingBad6(c,a)).toEqual([]);
  expect(item(w({type:'prov'}),'type').ok).toBe(false);expect(item(w({mode:'road'}),'mode').ok).toBe(false);const g=w({place:'mde'});expect(item(g,'place').ok).toBe(false);expect(g.later).toContain('mode');
  expect(bookingBad6(c,{...a,sae:{...a.sae,mode:'road',place:'mde'}})).toEqual(['mode','place']);const r=grade6(c,{...a,saeRej:['office','place']});expect(item(r,'office').pts).toBe(1);expect(item(r,'place').pts).toBe(1);expect(r.later).toEqual(['booking'])});
 many(300,c=>{const g=grade6(c,perfect6(c));expect(g.items.reduce((s,i)=>s+i.max,0)).toBe(c.sel==='auto'?70:100);expect(g.na).toEqual(c.sel==='auto'?['insp']:[])})});
test('FALLAS 63: cada entidad recibe lo suyo y el aviso lleva la salida que corresponde al estado',()=>{const seen=new Set(),asks=new Set();
 many(800,c=>{const a=perfect6(c);if(c.sel==='phys'){expect(a.ent.ica).toBe(c.need.includes('fito')?'fito':'none');asks.add(a.ent.police);expect(a.ent.police).toBe(c.polAsk);expect(item(grade6(c,{...a,ent:{...a.ent,police:'none'}}),'ent:police').ok).toBe(false)}
  seen.add(a.notice.status+a.notice.etd);const o=['booked','next','tbc'].find(x=>x!==a.notice.etd);expect(item(grade6(c,{...a,notice:{...a.notice,etd:o}}),'etd').ok).toBe(false);
  if(a.notice.etd==='next')expect(noticeText6(c,a,'en')).toMatch(/New estimated departure: \w{3} /)});
 expect(asks.size).toBe(2);expect([...seen].sort()).toEqual(['clearedbooked','heldtbc','inspectionnext'])});
test('evaluación 1: marcar todo el expediente da como mucho la mitad, la inspección documental trae diferencias y los correos usan los ocho términos del oficio',()=>{let diff=0,docs=0;
 many(1500,c=>{const a=perfect6(c);expect(grade6(c,{...a,docs:Object.fromEntries(DOC_ORDER6.map(k=>[k,true]))}).parts.docs).toBeLessThanOrEqual(10);if(c.sel==='doc'){docs++;if(c.seeds.gross||Object.keys(c.invDiff).length)diff++}
  const t=fwdMail6(c,'en')+handoverMail6(c,'en');for(const w of ['customs broker','export declaration','shipping authorization','customs inspection','held for inspection','anti-narcotics inspection','cleared for export'])expect(t).toContain(w);if(c.need.includes('fito'))expect(t).toContain('phytosanitary certificate')});
 expect(diff/docs).toBeGreaterThan(.4)});
test('evaluación 4: escoger siempre la misma posición de cita no rinde más de la mitad',()=>{const hit={};let n=0;
 many(3000,c=>{if(c.sel==='auto'||!anyOk6(c))return;n++;c.slots.forEach((s,i)=>{if(slotOk6(c,s))hit[i]=(hit[i]||0)+1})});for(const k in hit)expect(hit[k]/n).toBeLessThan(.5)});
test('sabotaje 18 y 19: la subpartida pide los seis dígitos completos y «no aplica» cuenta como sin flete',()=>{
 expect(hsSame('0804.4','0804.40')).toBe(false);expect(hsSame('0603110000000000000','0603.11')).toBe(false);expect(hsSame('0603.11.00.00','0603.11')).toBe(true);
 many(200,c=>{if(c.term!=='FCA')return;const a=perfect6(c);for(const v of ['N/A','no aplica','—','0'])expect(item(grade6(c,{...a,sae:{...a.sae,freight:v,ins:v}}),'freight').ok).toBe(true)})});

/* evaluación ronda 2 (FALLAS 65–67): con el relevo que producen las etapas 4 y 5 de verdad */
import {genCase4} from '../../src/chain/stage04/cases.js';
import {grade4,perfect4} from '../../src/chain/stage04/grade.js';
import {inheritText6,selMail6} from '../../src/chain/stage06/lessons.js';
import {blocked6} from '../../src/chain/stage06/grade.js';
const real=(i,f)=>{const c4=genCase4(3000+i,i%4,'2027-01-15',{}),a4=perfect4(c4);f(a4,c4);const h4=grade4(c4,a4).handoff,c5=genCase5(3000+i,1,'2027-01-18',{from:h4}),h5=grade5(c5,perfect5(c5)).handoff;return {c4,h4,c5,h5,g5:grade5(c5,perfect5(c5)),c:genCase6(i,1,FIX6,{from:h5,inherit:['pl']})}};
test('ronda 2: el peso o las estibas mal escritos en la etapa 4 llegan como diferencia y manda la lista de empaque',()=>{
 for(let i=0;i<60;i++){const {c4,c,g5}=real(i,(a,c)=>{a.gross=String(c.pl.gross+50);a.pallets=String(c.pl.pallets+6)});expect(g5.score).toBe(100);
  expect(c.doc.gross).toBe(c4.pl.gross);expect(c.doc.pallets).toBe(c4.pl.pallets);expect(c.invDiff.gross).toBe(c4.pl.gross+50);expect(c.invDiff.pallets).toBe(c4.pl.pallets+6);
  const a=perfect6(c);expect(grade6(c,a).score).toBe(100);expect(item(grade6(c,{...a,sae:{...a.sae,gross:String(c4.pl.gross+50)}}),'gross').ok).toBe(false);expect(inheritText6({k:'pl'},c)[1]).toContain('no traen')}});
test('ronda 2: un total mal escrito en la etapa 4 no produce un FOB sin sentido y el relevo lo explica',()=>{
 for(let i=0;i<60;i++){const {c4,c}=real(i,a=>{a.total=String(Number(String(a.total).replace(/,/g,''))/10)});expect(c.fob).toBeGreaterThan(0);expect(c.doc.total).toBeCloseTo(c4.pi.total,2);expect(handoverMail6(c,'es')).toContain('se reexpidió')}});
test('ronda 2: otra aduana o un permiso que falta no dejan la carga autorizada, y el sistema y el aviso lo dicen',()=>{let fito=0;
 many(600,c=>{const a=perfect6(c),other=['bog','ctg','bun'].find(k=>k!==c.port),b={...a,sae:{...a.sae,office:other}};expect(blocked6(c,a)).toBe(null);
  expect(['inspection','held']).toContain(realStatus6(c,b));expect(grade6(c,b).handoff.cleared).toBe(false);expect(selMail6(c,'es',true)).toContain('aduana distinta');
  if(c.need.includes('fito')&&c.sel==='phys'){fito++;const d={...a,docs:{...a.docs,fito:false}};expect(realStatus6(c,d)).not.toBe('cleared');expect(item(grade6(c,d),'ent:ica').ok).toBe(false)}});expect(fito).toBeGreaterThan(20)});
test('ronda 2: unidades en palabras se aceptan, el texto en casillas de cifras no deja presentar y cada error tiene su propia consecuencia',()=>{
 many(100,c=>{const a=perfect6(c),w=o=>({...a,sae:{...a.sae,...o}});expect(grade6(c,w({gross:c.doc.gross+' kilos',fob:c.fob.toFixed(2)+' dólares',qty:c.doc.qty+' tallos'})).score).toBe(100);expect(saeComplete6(c,w({net:'abc'}))).toBe(false);
  expect(grade6(c,w({type:'prov'})).later).toEqual(['type']);expect(grade6(c,w({mode:'road'})).later).toEqual(['mode'])});
 expect(countryOk6({...tourCase6(),dest:'us'},'the United States')).toBe(true)});

/* evaluación ronda 3 (FALLAS 68) */
import {hsOf6} from '../../src/chain/stage06/data.js';import {PRODUCTS0} from '../../src/chain/stage0/data.js';
test('ronda 3: la subpartida equivocada de la etapa 1 se detecta aunque comparta los seis dígitos, también en embarque automático',()=>{
 for(const P of PRODUCTS0)for(const sel of ['auto','doc','phys']){const id=P.id==='rose'?'rose':'fl_'+P.id,c5=genCase5(8800,1,'2027-01-18'),h={...grade5(c5,perfect5(c5)).handoff,product:id,mode:'air',port:'bog'};
  const mk=hs=>genCase6(5,1,FIX6,{sel,inherit:['hs'],from:{...h,doc4:{...(h.doc4||{}),pi:{...((h.doc4||{}).pi||{}),hs},inv:null}}});
  expect(hsOf6(id)).toBe(P.code);const ok=mk(P.code);expect(ok.hsReal).toBe(null);expect(inheritText6({k:'hs'},ok)[1]).toContain('ya trae la correcta');expect(mk(P.code.slice(0,7)).hsReal).toBe(null);
  const c=mk(P.trap);expect(c.hsReal).toBe(P.code);const p=perfect6(c),g=grade6(c,{...p,sae:{...p.sae,hs:P.trap}});expect(grade6(c,p).score).toBe(100);expect(item(g,'hs').ok).toBe(false);expect(g.later).toContain('sae')}});
test('ronda 3: sin inscripción no se pide mostrarla, el embarque automático en otra aduana no dice «autorizado» y la siguiente salida trae su motivo',()=>{
 for(let i=0;i<200;i++)expect(genCase6(i,2,FIX6,{inherit:['ponal']}).polAsk).toBe('open');
 many(600,c=>{if(c.sel==='auto')expect(selMail6(c,'es',true)).toMatch(/NO queda autorizado/);else if(anyOk6(c)&&!c.noPolice&&!c.delay){const a={...perfect6(c),slot:'roll'};a.notice={...a.notice,status:'inspection',etd:'next'};expect(noticeText6(c,a,'es')).toContain('se dejó para antes')}});
 const c=genCase6(3,1,FIX6,{}),a=perfect6(c);expect(item(grade6(c,{...a,sae:{...a.sae,gross:'6x20'}}),'gross').ok).toBe(false)});

test('ronda 4: con factura de seis dígitos se acepta esa subpartida o la nacional del instructivo, en la SAE y en el acta',()=>{
 for(const P of PRODUCTS0){const id=P.id==='rose'?'rose':'fl_'+P.id,c5=genCase5(8800,1,'2027-01-18'),h={...grade5(c5,perfect5(c5)).handoff,product:id,mode:'air',port:'bog'};
  const c=genCase6(5,1,FIX6,{sel:'phys',from:{...h,doc4:{...(h.doc4||{}),pi:{...((h.doc4||{}).pi||{}),hs:P.code.slice(0,7)},inv:null}}}),p=perfect6(c);
  for(const v of [P.code.slice(0,7),P.code]){const b={...p,sae:{...p.sae,hs:v}};expect(rowsOf6(c,b).hs.act).toBe('ok');expect(grade6(c,b).score).toBe(100)}
  expect(item(grade6(c,{...p,sae:{...p.sae,hs:P.trap}}),'hs').ok).toBe(false)}
 expect(RULE6.sae[1]).toContain('instructivo')});
