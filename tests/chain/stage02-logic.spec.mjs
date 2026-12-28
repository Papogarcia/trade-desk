/* Cadena exportadora · etapa 2 (negociación y venta): lógica pura. Pruebas en Node, sin navegador.
   Cubre la sección G de docs/RUBRICA-ETAPAS.md que se puede probar sin pantalla (G2, G3, G4, G5). */
import {test,expect} from '@playwright/test';
import {genCase2,tourCase2,demoCase2,prices,chargeable} from '../../src/chain/stage02/cases.js';
import {grade2,perfect2,emptyAns2,expected2,agreed,lines,MAX2} from '../../src/chain/stage02/grade.js';
import {PRODUCTS2,termsOk,payOk,SEA_ONLY,SRC2,RULE_SRC2,LATER2,WHY2,RULE2,POLICY2} from '../../src/chain/stage02/data.js';
import {num} from '../../src/chain/kit/num.js';
import {resultCode} from '../../src/chain/kit/code.js';
import {readResultCode} from '../../src/chain/stage0/grade.js';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del navegador')});
const B='2027-01-11',f=n=>n.toFixed(2);

test('cada regla tiene su por qué y su fuente; cada consecuencia explota en una etapa posterior',()=>{
 for(const k of Object.keys(RULE2)){expect(WHY2[k]).toBeTruthy();expect(SRC2[RULE_SRC2[k]]).toBeTruthy()}
 for(const x of Object.values(LATER2)){expect(x.st).toBeGreaterThan(2);expect(x.st).toBeLessThanOrEqual(9)}
 for(const k of Object.keys(SRC2))expect(SRC2[k][1]).toMatch(/2026|ficticia|estimado/)});

test('Incoterms® 2020: FAS, FOB, CFR y CIF nunca son correctos para carga aérea; las reglas F y C según lo que pide el comprador',()=>{
 for(const w of ['origin','freight','insured'])for(const t of termsOk('air',w))expect(SEA_ONLY).not.toContain(t);
 expect(termsOk('air','origin')).toEqual(['FCA']);expect(termsOk('air','freight')).toEqual(['CPT']);expect(termsOk('air','insured')).toEqual(['CIP']);
 expect(termsOk('sea','origin')).toEqual(['FOB','FCA']);expect(termsOk('sea','insured')).toEqual(['CIF','CIP'])});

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
 a.dec='partial';a.offerD=String(Math.max(.5,c.counter.d-1));a.mail.pos='partial';const t=agreed(c,'partial',a.offerD);a.piTotal=f(t);a.piUnit=f(Math.round(t/c.qty*100)/100);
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

test('modo cadena: toma el producto y el comprador del envío de la etapa 1',()=>{
 const c=genCase2(20270101,1,B,{from:{stage:0,product:'carn'}});expect(c.product).toBe('rose');expect(c.buyer).toBe('b6');expect(c.fromStage1).toBe(true)});
