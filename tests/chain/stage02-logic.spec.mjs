/* Cadena exportadora · etapa 2 (negociación y venta): lógica pura. Pruebas en Node, sin navegador.
   Cubre la sección G de docs/RUBRICA-ETAPAS.md que se puede probar sin pantalla (G2, G3, G4, G5). */
import {test,expect} from '@playwright/test';
import {genCase2,tourCase2,demoCase2,prices,chargeable} from '../../src/chain/stage02/cases.js';
import {grade2,perfect2,emptyAns2,expected2,agreed,lines,MAX2} from '../../src/chain/stage02/grade.js';
import {PRODUCTS2,termsOk,payOk,SEA_ONLY,SRC2,RULE_SRC2,LATER2,WHY2,RULE2,POLICY2} from '../../src/chain/stage02/data.js';
import {outcome,pct,condOk,days,fixOk,ownOk,ownSentence} from '../../src/chain/stage02/grade.js';
import {genCase3} from '../../src/chain/stage03/cases.js';
import {grade3,perfect3} from '../../src/chain/stage03/grade.js';
import {genCase4} from '../../src/chain/stage04/cases.js';
import {grade4,perfect4} from '../../src/chain/stage04/grade.js';
import {mailText2,inheritText2} from '../../src/chain/stage02/lessons.js';
import {genCase0} from '../../src/chain/stage0/cases.js';
import {gradeStage0,perfectAnswers,consequences} from '../../src/chain/stage0/grade.js';
import {genCase00} from '../../src/chain/stage00/cases.js';
import {grade00,perfect00,emptyAns00} from '../../src/chain/stage00/grade.js';
import {LATER00} from '../../src/chain/stage00/data.js';
import {carryLater,inheritedOf} from '../../src/chain/kit/inherit.js';
import {num} from '../../src/chain/kit/num.js';
import {placeParse} from '../../src/chain/stage02/place.js';
import {resultCode} from '../../src/chain/kit/code.js';
import {readResultCode} from '../../src/chain/stage0/grade.js';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del navegador')});
const B='2027-01-11',f=n=>n.toFixed(2);

test('cada regla tiene su por qué y su fuente; cada consecuencia explota en una etapa posterior',()=>{
 for(const k of Object.keys(RULE2)){expect(WHY2[k]).toBeTruthy();expect(SRC2[RULE_SRC2[k]]).toBeTruthy()}
 for(const x of Object.values(LATER2)){expect(x.st).toBeGreaterThan(2);expect(x.st).toBeLessThanOrEqual(9)}
 for(const k of Object.keys(SRC2))expect(SRC2[k][1]).toMatch(/2026|ficticia|estimado/)});

test('Incoterms® 2020: FAS, FOB, CFR y CIF nunca son correctos para carga aérea ni para contenedores; las reglas F y C según lo que pide el comprador',()=>{
 for(const w of ['origin','freight','insured'])for(const t of termsOk('air',w))expect(SEA_ONLY).not.toContain(t);
 expect(termsOk('air','origin')).toEqual(['FCA']);expect(termsOk('air','freight')).toEqual(['CPT']);expect(termsOk('air','insured')).toEqual(['CIP']);
 for(const w of ['origin','freight','insured'])for(const t of termsOk('sea',w))expect(SEA_ONLY).not.toContain(t);
 expect(termsOk('sea','origin')).toEqual(['FCA']);expect(termsOk('sea','insured')).toEqual(['CIP'])});

test('peso cobrable: el mayor entre bruto y volumétrico (÷ 6.000), redondeado al siguiente 0,5 kg',()=>{
 const ch=chargeable({box:[100,40,30],kg:18},10);expect(ch.vol).toBe(200);expect(ch.gross).toBe(180);expect(ch.kg).toBe(200);
 expect(chargeable({box:[38,28,12],kg:2.6},250).kg).toBe(650);expect(chargeable({box:[50,40,30],kg:8},30).kg).toBe(300);
 expect(chargeable({box:null,kg:70.4},10).kg).toBe(704)});

test('la escalera de precios: margen sobre el precio, logística al costo y CIP con 110 % asegurado',()=>{
 const c=genCase2(11,2,B,{product:'rose',want:'insured',qty:100,costBox:40});const P=prices(c);
 expect(P.cost).toBe(4000);expect(P.exw).toBeCloseTo(4000/0.75,2);expect(P.fca).toBeCloseTo(P.exw+c.inland+c.export,2);
 expect(P.cpt).toBeCloseTo(P.fca+P.freight,2);expect(P.cip).toBeCloseTo(P.cpt/(1-1.1*c.insA/100),2);
 /* the premium equals rate × 110 % × CIP */
 expect(P.premium).toBeCloseTo(c.insA/100*1.1*P.cip,1);
 /* the maximum discount keeps exactly the minimum margin on the product */
 const d=P.maxD/100,net=P.exw-P.quote*d;expect(1-P.cost/net).toBeGreaterThanOrEqual(POLICY2.minM/100-1e-9);
 expect(1-P.cost/(P.exw-P.quote*(d+.002))).toBeLessThan(POLICY2.minM/100)});

test('1.500 casos: todo bien da 100, todo vacío da 0, siempre hay respuesta correcta y la contraoferta es de los dos tipos',()=>{
 const kinds={inside:0,above:0},modes={air:0,sea:0},wants={origin:0,freight:0,insured:0},prods=new Set();
 for(let i=0;i<1500;i++){const c=genCase2(500+i,i%9,B),X=expected2(c);
  expect(grade2(c,perfect2(c,'en')).score).toBe(100);expect(grade2(c,emptyAns2('en')).score).toBe(0);
  expect(X.terms.length).toBeGreaterThan(0);expect(X.pays.length).toBeGreaterThan(0);expect(X.maxD).toBeGreaterThan(0);
  expect(X.decs.length).toBe(2);kinds[c.counter.kind]++;modes[c.mode]++;wants[c.want]++;prods.add(c.product);
  if(c.counter.kind==='inside')expect(c.counter.d).toBeLessThanOrEqual(X.maxD);else expect(c.counter.d).toBeGreaterThan(X.maxD)}
 expect(kinds.inside).toBeGreaterThan(300);expect(kinds.above).toBeGreaterThan(300);expect(modes.sea).toBeGreaterThan(200);expect(wants.insured).toBeGreaterThan(150);expect(prods.size).toBe(7)});

test('las respuestas equivalentes se aceptan: coma o punto decimal, separador de miles y redondeo de hasta USD 1',()=>{
 const c=genCase2(21,2,B,{product:'cosmetic',want:'freight'}),a=perfect2(c,'es');
 const X=expected2(c);a.exw=X.exw.toLocaleString('es-CO',{minimumFractionDigits:2,maximumFractionDigits:2});a.fca=X.fca.toFixed(2).replace('.',',');a.frt=String(Math.round(X.freight));a.cpt=(X.cpt+0.8).toFixed(2);
 a.maxD=String(X.maxD).replace('.',',');expect(grade2(c,a).score).toBe(100);
 expect(num('1.234,56')).toBe(1234.56);expect(num('1,234.56')).toBe(1234.56);expect(num('USD 1.234')).toBe(1234);expect(num('abc')).toBeNaN();expect(num('<b>5</b>')).toBeNaN()});

test('cada error se detecta, se explica con su regla y deja su consecuencia en la etapa donde explota',()=>{
 const c=genCase2(31,3,B,{product:'rose',want:'insured',profile:'newb',counter:'above'}),X=expected2(c),base=()=>perfect2(c,'en');
 let a=base();a.term='CIF';let g=grade2(c,a);expect(g.miss).toContain('term');expect(g.later).toContain('seaTerm');
 a=base();a.place='';g=grade2(c,a);expect(g.miss).toContain('place');expect(g.later).toContain('noPlace');
 a=base();a.exw=f(X.cost*1.25);g=grade2(c,a);expect(g.miss).toContain('exw');expect(g.later).toContain('lowPrice');
 a=base();a.cip=a.cpt;g=grade2(c,a);expect(g.miss).toContain('ins');expect(g.later).toContain('noIns');
 a=base();a.pay='oa90';g=grade2(c,a);expect(g.miss).toContain('pay');expect(g.later).toContain('riskyPay');
 a=base();a.dec='grant';g=grade2(c,a);expect(g.miss).toEqual(expect.arrayContaining(['counter','floor']));expect(g.later).toContain('floor');
 a=base();a.dec='accept';g=grade2(c,a);expect(g.miss).toContain('counter');
 a=base();a.piTotal=f(X.quote);a.piUnit=f(X.quote/c.qty);g=grade2(c,a);expect(g.miss).toContain('pi');expect(g.later).toContain('piDiff');
 a=base();a.piValid='';g=grade2(c,a);expect(g.miss).toContain('valid');expect(g.later).toContain('noValid');
 a=base();a.piValid='2027-03-30';g=grade2(c,a);expect(g.miss).toContain('valid');
 a=base();a.mail={...a.mail,cond:'none',valid:'90'};g=grade2(c,a);expect(g.miss).toContain('mail')});

test('una concesión dentro del espacio se acepta si pide algo a cambio; ofrecer más del máximo se rechaza',()=>{
 const c=genCase2(41,2,B,{product:'gulupa',counter:'inside'}),X=expected2(c),a=perfect2(c,'en');
 a.dec='partial';a.offerD=String(Math.max(.5,c.counter.d-1));a.mail.pos='partial';a.mail.own=ownSentence(c,a,a.mail);const t=agreed(c,'partial',a.offerD);a.piTotal=f(t);a.piUnit=f(Math.round(t/c.qty*100)/100);
 expect(grade2(c,a).score).toBe(100);
 a.offerD=String(X.maxD+1);expect(grade2(c,a).miss).toEqual(expect.arrayContaining(['counter','floor']))});

test('se puede terminar jugando al azar sin quedar bloqueado y el puntaje siempre está entre 0 y 100',()=>{
 const pick=(r,a)=>a[Math.floor(r*a.length)];
 for(let i=0;i<300;i++){const c=genCase2(900+i,i%5,B),R=k=>((i*9301+k*49297)%233280)/233280;
  const a={term:pick(R(1),['','FOB','FCA','CPT','CIP','CIF','EXW']),place:pick(R(2),['','bog','dest','farm','ctg']),exw:pick(R(3),['','0','-5','1e9','abc','<script>',String(prices(c).exw)]),fca:String(R(4)*9999),frt:'',cpt:'1,5',cip:'😀',
   pay:pick(R(5),['','cia','oa90','lc']),maxD:pick(R(6),['','0','99','5,5']),dec:pick(R(7),['','grant','partial','reject','accept']),offerD:pick(R(8),['','-1','3']),mail:{pos:pick(R(9),[undefined,'grant','reject']),valid:pick(R(10),[undefined,'30','none'])},
   piQty:String(c.qty),piUnit:'',piTotal:'0',piValid:pick(R(11),['','2027-01-20','2028-01-01']),piPay:'cia'};
  const g=grade2(c,a);expect(g.score).toBeGreaterThanOrEqual(0);expect(g.score).toBeLessThanOrEqual(100);expect(Number.isInteger(g.score)).toBe(true)}});

test('el relevo lleva la proforma a las etapas 3, 4 y 8 y el código del profesor se lee',()=>{
 const c=tourCase2(),a=perfect2(c,'en'),g=grade2(c,a);expect(g.handoff).toMatchObject({stage:2,product:'gulupa',qty:c.qty,term:'FCA',pay:'oa',termOk:true,payOk:true,piOk:true});
 const code=resultCode('d2','Ana',c,g,'2027-01-11',600,c.product),r=readResultCode(code);expect(r.st).toBe('d2');expect(r.sc).toBe(100);expect(r.n).toBe('Ana');
 const d=demoCase2(),X=expected2(d);expect(d.want).toBe('insured');expect(d.counter.kind).toBe('above');expect(X.pays).toEqual(['cia'])});

test('modo cadena: el mismo envío de la etapa 1 (producto, cajas, comprador, fecha y pedido), no una rosa cualquiera',()=>{
 const from={stage:0,product:'carn',boxes:24,buyerCo:'Petal Point Distributors Inc.',ship:'2027-01-20',ref:'PO-25555'};
 const c=genCase2(20270101,1,B,{from});expect(c.product).toBe('fl_carn');expect(PRODUCTS2[c.product].name[0]).toMatch(/carnation/i);expect(c.qty).toBe(24);
 expect(c.buyer).toBe('b9');expect(c.ship).toBe('2027-01-20');expect(c.po).toBe('PO-25555');expect(c.fromStage1).toBe(true);
 const g=grade2(c,perfect2(c,'en'));expect(g.score).toBe(100);expect(g.handoff.po).toBe('PO-25555');
 /* the rose stays a rose, and a random practice case never gets a chain-only buyer */
 expect(genCase2(20270101,1,B,{from:{stage:0,product:'rose',boxes:10}}).product).toBe('rose');
 for(let i=0;i<300;i++)expect(['b7','b8','b9']).not.toContain(genCase2(500+i,i%7+1,B).buyer)});

/* fallas encontradas por el evaluador aparte (docs/evaluacion/ETAPA-2-RONDA-1.md), una prueba por falla */
const findCase=(fn,n=4000)=>{for(let i=0;i<n;i++){const c=genCase2(9000+i,i%9+1,B);if(fn(c))return c}throw new Error('no case')};
test('seguro CIP: asegurar el 100 % en vez del 110 % se rechaza siempre',()=>{
 let n=0;for(let i=0;i<1500;i++){const c=genCase2(7000+i,i%9+1,B);if(c.want!=='insured')continue;const a=perfect2(c,'en'),P=prices(c,a.term),wrong=P.cpt/(1-P.insRate/100);
  if(Math.abs(wrong-P.cip)<=1)continue;a.cip=f(wrong);const g=grade2(c,a);expect(g.items.find(x=>x.id==='cip').ok).toBe(false);n++}
 expect(n).toBeGreaterThan(50)});
test('carga en contenedor: FCA, CPT y CIP son las reglas correctas; FOB, CFR y CIF no (notas de la ICC); CIP con Cláusulas A',()=>{
 for(const w of ['origin','freight','insured']){const c=findCase(c=>c.mode==='sea'&&c.want===w),X=expected2(c);expect(X.terms).toEqual([{origin:'FCA',freight:'CPT',insured:'CIP'}[w]]);
  const a=perfect2(c,'en');a.term={origin:'FOB',freight:'CFR',insured:'CIF'}[w];const g=grade2(c,a),it=g.items.find(x=>x.id==='term');expect(it.ok).toBe(false);expect(it.src).toBe('ctr');expect(g.later).toContain('ctrTerm');expect(g.later).not.toContain('seaTerm')}
 const c=findCase(c=>c.mode==='sea'&&c.want==='insured');expect(prices(c,'CIP').insRate).toBe(c.insA);expect(prices(c,'CIF').insRate).toBe(c.insC);
 const a=perfect2(c,'en');expect(grade2(c,a).score).toBe(100);a.cip=f(prices(c,'CIF').cip);expect(grade2(c,a).items.find(x=>x.id==='cip').ok).toBe(false)});
test('por barco: FOB suma el cargue en el terminal (THC) y FCA no; el precio FCA no lleva THC',()=>{
 const c=findCase(c=>c.mode==='sea'&&c.want==='origin');expect(c.thc).toBeGreaterThan(0);
 const fob=prices(c,'FOB'),fca=prices(c,'FCA');expect(fob.first).toBeCloseTo(fca.first+c.thc,2);
 const a=perfect2(c,'en');a.fca=f(fob.first);expect(grade2(c,a).items.find(x=>x.id==='fca').ok).toBe(false);a.fca=f(fca.first);expect(grade2(c,a).items.find(x=>x.id==='fca').ok).toBe(true)});
test('descuento máximo: redondear hacia arriba y luego ofrecerlo no premia el valor y castiga después (trampa de redondeo)',()=>{
 let n=0;for(let i=0;i<4000&&n<40;i++){const c=genCase2(3000+i,i%9+1,B),X=expected2(c),up=Math.round(X.maxDraw*10)/10;if(up<=X.maxDraw)continue;
  const a=perfect2(c,'en');a.maxD=up.toFixed(1);const g=grade2(c,a);expect(g.items.find(x=>x.id==='maxD').ok).toBe(false);n++}
 expect(n).toBeGreaterThan(10)});
test('FCA en nuestra planta es un lugar válido; en una regla C la planta no',()=>{
 const c=findCase(c=>c.want==='origin'&&c.mode==='air'),a=perfect2(c,'en');a.term='FCA';a.place='farm';expect(grade2(c,a).items.find(x=>x.id==='place').ok).toBe(true);
 const s=findCase(c=>c.want==='freight'),b=perfect2(s,'en');b.place='farm';expect(grade2(s,b).items.find(x=>x.id==='place').ok).toBe(false)});
test('FCA en nuestra planta: el precio no lleva el camión al puerto (ICC: entrega en el local del vendedor)',()=>{
 const c=findCase(c=>c.want==='origin'&&c.mode==='air'),a=perfect2(c,'en');a.term='FCA';a.place='farm';const P=prices(c),noTruck=Math.round((P.exw+c.export)*100)/100;
 a.fca=noTruck.toFixed(2);expect(grade2(c,a).items.find(x=>x.id==='fca').ok).toBe(true);
 a.fca=P.fca.toFixed(2);expect(grade2(c,a).items.find(x=>x.id==='fca').ok).toBe(false)});
test('el lugar escrito: códigos y nombres en inglés o español; otro aeropuerto de la misma ciudad no sirve',()=>{
 const lhr={mode:'air',destPlace:'London Heathrow (LHR)'},mia={mode:'air',destPlace:'Miami (MIA)'},rtm={mode:'sea',destPlace:'Rotterdam'},nrt={mode:'air',destPlace:'Tokyo Narita (NRT)'};
 for(const [c,t,w] of [[lhr,'LHR','dest'],[lhr,'Londres Heathrow','dest'],[lhr,'London Gatwick','other'],[lhr,'LGW','other'],[mia,'Miami International (MIA)','dest'],[mia,'Opa-locka, Miami','other'],[{mode:'air',destPlace:'Toronto (YYZ)'},'Toronto Pearson (YYZ)','dest'],[{mode:'air',destPlace:'Toronto (YYZ)'},'Toronto City (YTZ)','other'],
  [rtm,'Róterdam','dest'],[rtm,'Port of Rotterdam','dest'],[nrt,'Narita','dest'],[nrt,'Tokio Haneda','other'],[mia,'Bogotá, Aeropuerto El Dorado','bog'],[mia,'nuestra planta','farm'],[rtm,'Cartagena (Colombia)','ctg'],[mia,'','']])
  expect([t,placeParse(c,t)]).toEqual([t,w])});
test('una concesión sin pedir nada a cambio no es la decisión correcta (política: ninguna concesión sin contrapartida)',()=>{
 const c=findCase(c=>c.counter.kind==='inside'),a=perfect2(c,'en');a.mail={...a.mail,cond:'none'};expect(grade2(c,a).items.find(x=>x.id==='dec').ok).toBe(false)});
test('proforma: total = cantidad × precio unitario (como una factura real) se acepta siempre',()=>{
 let n=0;for(let i=0;i<3000;i++){const c=genCase2(11000+i,i%9+1,B),a=perfect2(c,'en'),un=num(a.piUnit);a.piTotal=f(Math.round(c.qty*un*100)/100);
  const g=grade2(c,a);expect(g.items.find(x=>x.id==='piVals').ok).toBe(true);n++}expect(n).toBe(3000)});
test('una proforma coherente con la cotización propia del estudiante no se castiga dos veces',()=>{
 const c=findCase(c=>c.counter.kind==='inside'),a=perfect2(c,'en'),k=lines(c).slice(-1)[0][0];a[k]=f(num(a[k])+40);
 const tot=agreed(c,a.dec,a.offerD,num(a[k]));a.piTotal=f(tot);a.piUnit=f(Math.round(tot/c.qty*100)/100);const g=grade2(c,a);
 expect(g.items.find(x=>x.id===k).ok).toBe(false);expect(g.items.find(x=>x.id==='piVals').ok).toBe(true)});
test('contenedor: el café va en 20 pies y los caramelos en 40 pies, y no se pide más volumen del que cabe',()=>{
 for(let i=0;i<400;i++){const c=genCase2(1200+i,i%9+1,B);if(c.mode!=='sea')continue;const p=PRODUCTS2[c.product];
  if(c.product==='coffee')expect(c.ctr).toBe('20');else{expect(c.ctr).toBe('40');expect(p.box[0]*p.box[1]*p.box[2]/1e6*c.qty).toBeLessThanOrEqual(62)}}});

test('cadena: conceder por encima del máximo rompe el margen mínimo y el relevo lo lleva (floorOk) con su consecuencia',()=>{
 const c=findCase(c=>c.counter.kind==='above'),a=perfect2(c,'en');a.dec='accept';const g=grade2(c,a);expect(g.handoff.floorOk).toBe(false);expect(g.later).toContain('floor');
 expect(grade2(c,perfect2(c,'en')).handoff.floorOk).toBe(true)});
test('compradores por rubro: el mayorista de flores solo compra flores',()=>{
 for(let i=0;i<400;i++){const c=genCase2(8000+i,i%5,'2027-01-10');if(c.buyer==='b6')expect(c.product==='rose'||c.product.startsWith('fl_')).toBe(true)}});

test('práctica por niveles: 1 aéreo en origen con buen pagador, 2 flete, 3 seguro y volumétrico, 4 barco; el descuento sobre el límite llega después',()=>{
 for(let i=0;i<300;i++){const [a,b,c,d]=[0,1,2,3].map(k=>genCase2(40+i,k,B));
  expect([a.mode,a.want,a.profile,a.counter.kind,a.upd]).toEqual(['air','origin','good','inside',undefined]);
  expect([b.mode,b.want,b.counter.kind]).toEqual(['air','freight','inside']);expect(c.want).toBe('insured');const ch=chargeable(PRODUCTS2[c.product],c.qty);expect(ch.vol).toBeGreaterThan(ch.gross);expect(d.mode).toBe('sea')}});
test('tarifa nueva desde el caso 2 de práctica: cambia el camión (en origen) o el flete, sube y es la que se califica; ni inducción, ni solución, ni cadena',()=>{
 expect(tourCase2().upd).toBeUndefined();expect(demoCase2().upd).toBeUndefined();expect(genCase2(5,3,B,{from:null}).upd).toBeUndefined();
 for(let i=0;i<400;i++){const c=genCase2(60+i,1+i%8,B);expect(c.upd.k).toBe(c.want==='origin'?'inland':'rate');expect(c[c.upd.k]).toBeGreaterThan(c.upd.old);
  const old=perfect2({...c,[c.upd.k]:c.upd.old},'en'),g=grade2(c,old),id=c.want==='origin'?'fca':'frt';
  if(Math.abs(prices(c).fca-prices({...c,[c.upd.k]:c.upd.old}).fca)>1||id==='frt'&&Math.abs(prices(c).freight-prices({...c,rate:c.upd.old}).freight)>1)expect(g.items.find(x=>x.id===id).ok).toBe(false)}});
test('tono, razón, clasificación, contrapartida y plazo se califican; cada uno por separado',()=>{
 const c=findCase(c=>c.counter.kind==='inside'&&c.askTerm!==expected2(c).term),score=f=>{const a=perfect2(c,'en');f(a);return grade2(c,a)};
 for(const f of [a=>{a.mail.tone='blunt'},a=>{a.mail.tone='servile'},a=>{a.mail.reason='price'},a=>{a.mail.reason='other'},a=>{a.mail.lead=String(c.lead-5)},a=>{a.cls='accept'},a=>{a.piLead=String(c.lead+3)}])expect(score(f).score).toBeLessThan(100);
 expect(score(a=>{a.cls='accept'}).miss).toContain('class');expect(score(a=>{a.piLead='1'}).miss).toContain('lead');
 expect(condOk('adv','cia')).toBe(true);expect(condOk('adv','oa')).toBe(false);expect(condOk('vol','oa')).toBe(true);
 for(let i=0;i<500;i++){const k=genCase2(300+i,i%9,B),a=perfect2(k,'en');if(a.pay!=='cia')expect(mailText2(k,a.mail,a,'en')).not.toContain('advance')}
 const t=mailText2(c,perfect2(c,'en').mail,perfect2(c,'en'),'en');expect(t).toContain('subject to final confirmation');expect(t).toContain(`Lead time: ${c.lead} days`)});
test('la consecuencia del trato: pedido completo, reducido o perdido según la regla que se lee antes, y utilidad contra el costo',()=>{
 const c=findCase(c=>c.counter.kind==='above'&&c.counter.d>=10),a=perfect2(c,'en'),full=outcome(c,a);
 const no=outcome(c,{...a,dec:'reject',piTotal:''});expect(no.qty).toBe(0);expect(no.profit).toBe(0);
 const low=outcome(c,{...a,dec:'partial',offerD:'0.5',piTotal:''});expect(low.qty).toBe(Math.round(c.qty*.75));
 const all=outcome(c,{...a,dec:'partial',offerD:String(c.counter.d*.8),piTotal:''});expect(all.qty).toBe(c.qty);expect(all.profit).toBeCloseTo(all.sales-all.cost,1);
 expect(grade2(c,a).handoff).toMatchObject({qty:c.qty,buyerQty:full.qty,profit:full.profit});
 const poor=outcome(c,{...a,piTotal:String(Math.round(full.cost*.8))});expect(poor.profit).toBeLessThan(0)});
test('respuestas parejas: 10.725 es un porcentaje; «sin fecha de validez» se puede escoger y deja su consecuencia; seguro pedido y no cotizado deja noIns',()=>{
 expect(pct('10.725')).toBeCloseTo(10.725);expect(pct('7,5 %')).toBe(7.5);
 const c=findCase(c=>c.want==='insured'),a=perfect2(c,'en');a.piValid='none';let g=grade2(c,a);expect(g.later).toContain('noValid');
 a.term='CPT';g=grade2(c,a);expect(g.later).toContain('noIns')});

/* the relay as the real stages produce it */
const chainCase=C=>{const inh=inheritedOf(C.pendingLater,2);return {inh,c:genCase2(20270101,1,B,{from:C.lastHandoff,inherit:inh.map(x=>x.k)})}};
test('errores heredados de las etapas 0 y 1 (relevos reales): cambian el caso o el texto dice que no cambian cifras',()=>{
 const c1=genCase0(7,1,B),ans=perfectAnswers(c1,'en'),g1=gradeStage0(c1,ans),C={lastHandoff:{...g1.handoff,tariffChecked:false,needlessDelay:true}};
 const d=genCase00(3,1,B),g0=grade00(d,emptyAns00('en'));
 carryLater(C,0,g0.later.map(k=>({k,st:LATER00[k].st,t:LATER00[k].t})));
 carryLater(C,1,consequences(C.lastHandoff).map(x=>({k:x.id,st:x.st,t:x.t})));
 const {inh,c}=chainCase(C),keys=inh.map(x=>x.k);expect(keys).toEqual(expect.arrayContaining(['tariff','resched','cap','mkt']));
 const clean=genCase2(20270101,1,B,{from:C.lastHandoff});
 expect(c.counter.kind).toBe('above');expect(c.lead).toBe(clean.lead+7);
 for(const x of inh){const t=inheritText2(x,c);expect(t.length).toBe(2);expect(t[1].length).toBeGreaterThan(30)}
 expect(grade2(c,perfect2(c,'en')).score).toBe(100)});

/* fallas de la ronda 3 (docs/evaluacion/ETAPA-2-RONDA-3.md), una prueba por «Comprobar» */
const rec=c=>{const X=expected2(c),a=perfect2(c,'en'),exw=Math.round(X.cost*1.25*100)/100,fca=exw+c.inland+c.export;a.exw=f(exw);a.fca=f(fca);
 if(lines(c).some(x=>x[0]==='frt')){const cpt=fca+X.thc+X.freight;a.cpt=f(cpt);if(c.want==='insured')a.cip=f(cpt/(1-1.1*c.insA/100))}return a};
test('un recargo coherente en los escalones solo falla el precio del producto y no inventa que falta seguro',()=>{
 let n=0;for(let i=0;i<600;i++){const c=genCase2(1500+i,i%9+1,B),g=grade2(c,rec(c)),bad=g.items.filter(x=>lines(c).some(l=>l[0]===x.id)&&!x.ok).map(x=>x.id);
  expect(bad).toEqual(['exw']);expect(g.later).not.toContain('noIns');expect(g.serious).toBe(true);n++}expect(n).toBe(600)});
test('correo con 30 días y proforma con otra fecha no da 100 y queda como diferencia',()=>{
 const c=tourCase2(),a=perfect2(c,'en');a.piValid='2027-01-26';const g=grade2(c,a);expect(g.score).toBeLessThan(100);expect(g.later).toContain('piDiff');expect(g.items.find(x=>x.id==='piValid').clash).toBe(true)});
test('respuestas equivalentes: airplane, aeroplane, maritime, marítima, buque, vía marítima y «14 days»',()=>{
 for(const [mode,words] of [['air',['airplane','aeroplane','avión','air']],['sea',['maritime','marítima','buque','vía marítima','barco']]]){const c=findCase(c=>c.mode===mode),m=perfect2(c,'en').mail;
  for(const w of words)expect([w,fixOk(c,{...m,tMode:w},m.tRule)]).toEqual([w,true])}
 for(const t of ['14','14 days','14 días','14 dias'])expect(days(t)).toBe(14);expect(days('14 weeks')).toBeNaN();
 const c=tourCase2(),a=perfect2(c,'en');a.mail.lead=c.lead+' days';a.piLead=c.lead+' días';expect(grade2(c,a).score).toBe(100);expect(mailText2(c,a.mail,a,'en')).not.toContain('days days')});
test('lugar: London City y los puertos no sirven en carga aérea',()=>{
 const l={mode:'air',destPlace:'London Heathrow (LHR)'},m={mode:'air',destPlace:'Miami (MIA)'};
 for(const [c,t] of [[l,'London City Airport'],[l,'LCY'],[m,'PortMiami'],[m,'Puerto de Miami'],[m,'Port of Miami']])expect([t,placeParse(c,t)]).toEqual([t,'other']);
 expect(placeParse(m,'Miami International Airport')).toBe('dest');expect(placeParse(m,'Aeropuerto de Miami')).toBe('dest')});
test('la frase propia se revisa por cifra y condición',()=>{
 const c=tourCase2(),a=perfect2(c,'en'),m=a.mail,d=c.counter.d;expect(ownOk(c,a,m)).toBe(true);expect(ownOk(c,a,{...m,own:`Damos ${d} % si confirman un segundo pedido.`})).toBe(true);
 for(const own of ['',`We give ${d+1}% off if you confirm a second order.`,`We give ${d}% off to you.`,'ok'])expect([own,ownOk(c,a,{...m,own})]).toEqual([own,false])});
test('el tono grosero anula la respuesta, reduce el pedido y es un error grave; FOB aéreo tampoco es «excelente»',()=>{
 const c=tourCase2(),a=perfect2(c,'en');a.mail.tone='blunt';const g=grade2(c,a);expect(g.score).toBe(91);expect(g.serious).toBe(true);expect(outcome(c,a).qty).toBeLessThan(c.qty);
 const b=perfect2(c,'en');b.term='FOB';expect(grade2(c,b).serious).toBe(true);expect(grade2(c,perfect2(c,'en')).serious).toBe(false)});
test('pedir anticipo a un buen comprador que pidió crédito cuesta puntos y pedido',()=>{
 const c=tourCase2(),a=perfect2(c,'en');a.pay=a.piPay='cia';a.mail.cond='adv';a.mail.own=ownSentence(c,a,a.mail);const g=grade2(c,a);
 expect(g.score).toBe(92);expect(g.later).not.toContain('riskyPay');expect(outcome(c,a).qty).toBeLessThan(c.qty);
 let all=0,hit=0;for(let i=0;i<500;i++){const k=genCase2(400+i,i%9+1,B),x=perfect2(k,'en');x.pay=x.piPay='cia';if(k.profile==='good'){all++;if(grade2(k,x).score<100)hit++}}expect(hit).toBe(all);expect(all).toBeGreaterThan(50)});
test('el cargo mínimo ya no se anuncia y los jabones no llevan cremas en la subpartida 3401.11',()=>{
 expect(genCase2(7,2,B,{product:'rose'}).minCharge).toBe(0);expect(PRODUCTS2.cosmetic.name.join(' ')).not.toMatch(/cream|crema/i)});
test('cadena 0 → 1 → 2 con mercado de la etapa 0, 100 cajas en una proforma y total que no cuadra (etapas 3 y 4)',()=>{
 const g00=grade00(genCase00(3,1,B),{...emptyAns00('en'),market:'nl'}),c1=genCase0(7,1,B),h1={...gradeStage0(c1,perfectAnswers(c1,'en')).handoff,market0:g00.handoff.market};
 const c=genCase2(20270101,1,B,{from:h1});expect(c.market0).toBe('nl');expect(c.dest).toBe('us');expect(grade2(c,perfect2(c,'en')).score).toBe(100);
 const a=perfect2(c,'en');a.piQty=String(c.qty+40);a.piTotal='9999';const g=grade2(c,a);expect(g.handoff.piQty).toBe(c.qty+40);expect(g.later).toContain('piBox');
 const c3=genCase3(20270101,2,B,{from:g.handoff,inherit:['piBox']});expect(c3.piQty).toBe(c.qty+40);
 const h3=grade3(c3,perfect3(c3)).handoff,c4=genCase4(20270101,2,B,{from:h3});
 expect(c4.pi.unitFixed).toBe(true);expect(Math.abs(c4.pi.unitPrice*c4.qty-9999)).toBeLessThan(c4.qty*.006);expect(grade4(c4,perfect4(c4)).score).toBe(100)});
