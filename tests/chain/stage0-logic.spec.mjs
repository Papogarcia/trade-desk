/* Cadena exportadora · etapa 0: lógica pura (casos con semilla, calificación, consecuencias, código de resultado).
   Pruebas en Node, sin navegador. */
import {test,expect} from '@playwright/test';
import {genCase0,productOf,addDays} from '../../src/chain/stage0/cases.js';
import {gradeStage0,modelEmail,checkEmail,resultCode,readResultCode,consequences,MAX0,perfectAnswers,expected,emailKit,kitEmail,englishShare} from '../../src/chain/stage0/grade.js';
import {plan,blockedBy,holidays,addBusiness,PROCS} from '../../src/chain/stage0/procs.js';
import {CARDS0,CARD_ORDER,Q0,HS_LINES,PRODUCTS0,SRC0,WHY0,FIXES,LATER0,RULE_LABEL0} from '../../src/chain/stage0/data.js';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del navegador')});

const perfect=c=>perfectAnswers(c);

test('el mismo caso sale igual con la misma semilla, y el primer caso es el guiado (RUT sin código 22)',()=>{
 expect(genCase0(77,3,'2026-12-23')).toEqual(genCase0(77,3,'2026-12-23'));
 const g=genCase0(5,0,'2026-12-23');expect(g.guided).toBe(true);expect(g.product.id).toBe('rose');expect(g.defects).toEqual([['rut','no22']]);expect(g.cards.rut.b54).toEqual([])});

test('con las respuestas correctas cualquier caso da 100 y no deja nada pendiente para la cadena',()=>{
 for(let s=1;s<=40;s++)for(let i=0;i<6;i++){const c=genCase0(s,i,'2026-12-23');const g=gradeStage0(c,perfect(c));
  expect(g.score,`semilla ${s} caso ${i}`).toBe(100);expect(g.later).toEqual([])}});

test('días hábiles: festivos de Colombia (Ley 51 de 1983) y fines de semana no cuentan; los envíos salen en día hábil',()=>{
 const h=[...holidays(2027)];for(const d of ['2027-01-01','2027-01-11','2027-03-22','2027-03-25','2027-03-26','2027-12-08','2027-12-25'])expect(h,d).toContain(d);
 expect(addBusiness('2026-12-24',1)).toBe('2026-12-28');expect(addBusiness('2026-12-31',1)).toBe('2027-01-04');
 for(let s=1;s<=60;s++){const c=genCase0(s,4,'2026-12-23'),w=new Date(c.order.ship+'T00:00:00Z').getUTCDay();expect(w).not.toBe(0);expect([...holidays(2027),...holidays(2026)]).not.toContain(c.order.ship)}});

test('trámites encadenados: sin firma vigente no hay VUCE, y sin VUCE no hay Policía; el plan suma los plazos en orden',()=>{
 expect(blockedBy('ponalReg',['sigRenew','ponalReg'],[])).toBe('sigRenew');
 expect(blockedBy('ponalReg',['vuceReg','ponalReg'],[])).toBe('vuceReg');expect(blockedBy('ponalReg',['vuceReg','ponalReg'],['vuceReg'])).toBe(null);
 const P=plan('2026-12-24',['sigRenew','vuceReg','ponalReg','rut22']);expect(P.done.rut22).toBe('2026-12-24');expect(P.ready).toBe('2027-01-06');
 expect(P.done.vuceReg>P.done.sigRenew).toBe(true);expect(P.done.ponalReg>P.done.vuceReg).toBe(true)});

test('la fecha: si la empresa queda lista después del despacho hay que reprogramar, y antes de lista no vale',()=>{
 let c;for(let s=1;s<300&&!c;s++){const x=genCase0(s,4,'2026-12-23');if(expected(x).resched)c=x}
 const a=perfect(c),E=expected(c);expect(a.dec).toBe('reschedule');
 expect(gradeStage0(c,{...a,dec:'ontime',newShip:''}).parts.dec).toBe(0);
 const early=gradeStage0(c,{...a,newShip:c.order.ship});expect(early.parts.dec).toBeLessThan(MAX0.dec);
 expect(gradeStage0(c,{...a,newShip:E.ready}).parts.dec).toBe(MAX0.dec)});

test('un vencido siempre vence antes de la fecha de despacho; lo vigente pasa de la fecha de despacho',()=>{
 for(let s=1;s<=60;s++){const c=genCase0(s,4,'2026-12-23');for(const k of ['sig','icaLp','icaEx']){const x=c.cards[k];if(!x.validUntil)continue;
  if(x.defect==='expired')expect(x.validUntil<c.order.ship).toBe(true);else expect(x.validUntil>c.order.ship).toBe(true)}
  expect(c.order.ship>c.base).toBe(true)}});

test('hay casos listos para exportar y casos con 1 a 3 problemas (la decisión no es siempre la misma)',()=>{
 const n={};for(let s=1;s<=80;s++){const c=genCase0(s,4,'2026-12-23');n[c.defects.length]=(n[c.defects.length]||0)+1}
 expect(n[0]).toBeGreaterThan(5);expect(n[1]+n[2]+n[3]).toBeGreaterThan(40)});

test('la subpartida: completa vale todo, solo los 6 dígitos del SA vale una parte, y otra vale cero',()=>{
 const c=genCase0(3,0,'2026-12-23'),a=perfect(c);
 expect(gradeStage0(c,{...a,hs:'0603110000'}).parts.hs).toBe(MAX0.hs);
 expect(gradeStage0(c,{...a,hs:'0603.11'}).parts.hs).toBe(10);
 const w=gradeStage0(c,{...a,hs:'0603.90.00.00'});expect(w.parts.hs).toBe(0);expect(w.miss).toContain('hs');expect(w.later.map(x=>x.id)).toContain('hs')});

test('marcar un dato que está bien resta, igual que radicar de más; y no radicar deja el hueco para la cadena',()=>{
 const c=genCase0(3,0,'2026-12-23'),a=perfect(c);
 const f=gradeStage0(c,{...a,flags:{...a.flags,'sig.validUntil':'expired'}});expect(f.parts.file).toBeLessThan(MAX0.file);expect(f.items.find(i=>i.falseFlag).card).toBe('sig');
 const x=gradeStage0(c,{...a,filed:[...a.filed,'x_dianAddr']});expect(x.parts.file).toBeLessThan(MAX0.file);expect(x.items.some(i=>i.extraProc==='x_dianAddr')).toBe(true);
 const n=gradeStage0(c,{...a,filed:[]});expect(n.items.find(i=>i.card==='rut').fixed).toBe(false);expect(n.handoff.gaps).toEqual(['rut']);expect(n.later.map(x=>x.id)).toContain('rut');
 const w=gradeStage0(c,{...a,flags:{'rut.b54':'expired'}});const it=w.items.find(i=>i.card==='rut');expect(it.near).toBe(true);expect(it.found).toBe(false)});

test('el correo escrito: se revisan saludo, despedida, subpartida, pendientes, inspección y origen',()=>{
 const c=genCase0(3,0,'2026-12-23');
 const E=checkEmail(c,'Dear Megan, the roses are under 0603.11.00.00. Before we ship we must update our RUT, today, so we ship as planned. They will be inspected at the port of arrival in Miami. We will send a certification of origin. Best regards, Ana');
 expect(E).toMatchObject({greet:true,close:true,hs:true,status:true,inspect:true,origin:true});
 const bad=checkEmail(c,'ok we ship tomorrow');expect(bad).toMatchObject({greet:false,hs:false,status:false,inspect:false,origin:false});expect(bad.missingKw).toEqual(['rut']);
 /* a short email gets half the points */
 const g=gradeStage0(c,{...perfect(c),email:'Dear Megan, 0603.11.00.00. Update RUT pending. Inspected at port. Certification of origin. Regards,'});expect(g.items.find(i=>i.id==='email').short).toBe(true)});

test('las consecuencias aparecen en la etapa que toca y en orden',()=>{
 const L=consequences({hsOk:false,gaps:['sig','icaEx','icaLp','rut'],originCert:false,inspectPlanned:true,tariffChecked:false});
 expect(L.map(x=>x.id)).toEqual(['tariff','sig','ica','hs','rut','origin']);expect(L.map(x=>x.st)).toEqual([2,4,4,6,6,9])/* stage numbers of the 10-stage chain */});

test('el código de resultado para el profesor se lee igual que se escribió (con tildes)',()=>{
 const c=genCase0(9,2,'2026-12-23'),g=gradeStage0(c,perfect(c));const code=resultCode('José Ñáñez',c,g,'2026-12-23',312);
 expect(code.startsWith('TDC1-')).toBe(true);const o=readResultCode(code);expect(o).toMatchObject({n:'José Ñáñez',sc:100,st:0,s:312,pr:c.product.id,v:2});
 expect(readResultCode('basura')).toBe(null);expect(readResultCode('TDC1-%%%')).toBe(null)});

test('los datos están completos: cada producto existe en el arancel, cada regla tiene fuente, porqué y nombre',()=>{
 for(const p of PRODUCTS0){expect(HS_LINES.some(h=>h.code===p.code),p.id).toBe(true);expect(HS_LINES.some(h=>h.code===p.trap),p.id).toBe(true);expect(p.code).not.toBe(p.trap)}
 for(const r of ['hs','rut','sig','vuce','ica','ponal','inspect','origin','tariff','email','decision','plan']){expect(SRC0[r],r).toBeTruthy();expect(WHY0[r],r).toBeTruthy();expect(RULE_LABEL0[r],r).toBeTruthy()}
 for(const k of CARD_ORDER)for(const d of Object.values(CARDS0[k].defects)){expect(PROCS[d.fix],d.fix).toBeTruthy();expect(d.fields.length).toBeGreaterThan(0)}
 for(const v of Object.values(LATER0))expect(v.st).toBeGreaterThanOrEqual(1);
 /* every code has 10 digits in the format 0000.00.00.00 */
 for(const h of HS_LINES)expect(h.code).toMatch(/^\d{4}\.\d{2}\.\d{2}\.\d{2}$/)});

test('el correo con ayuda: cualquier combinación de opciones da los 20 puntos; un texto sin sentido no vale nada',()=>{
 for(let s=1;s<=20;s++)for(let i=0;i<6;i++){const c=genCase0(s,i,'2026-12-23'),k=emailKit(c,'Ana');for(let a=0;a<3;a++){const pick={greet:a,open:(a+1)%3,hs:(a+2)%3,pending:a,date:(a+1)%3,answers:(a+2)%3,close:a};
  expect(gradeStage0(c,{...perfectAnswers(c),email:kitEmail(k,pick)}).parts.email,`semilla ${s} caso ${i}`).toBe(MAX0.email)}}
 const c=genCase0(3,0,'2026-12-23'),gib='asdfksdahjkfgsajdklgjksad askjg ksadlkgj ksad lkdsjagkl jsdaklj gsadj lkdjsklg jslad jglsdj gklasjgklsa djlkj sdalkgl dsjag kljdslka jglkasd lkjsdkl jglsdaj gklsdaj lkgaslk dgjsdlk gjsdalk';
 const g=gradeStage0(c,{...perfectAnswers(c),email:gib});expect(g.parts.email).toBe(0);expect(g.items.find(x=>x.id==='email').notEnglish).toBe(true);expect(englishShare(c,modelEmail(c))).toBeGreaterThan(.7)});

test('correo en español: el modelo y todas las mezclas del kit valen 20, y uno sin sentido no pasa',async()=>{
 const G=await import('../../src/chain/stage0/grade.js'),{genCase0}=await import('../../src/chain/stage0/cases.js');
 for(let s=1;s<=12;s++)for(let i=0;i<4;i++){const c=genCase0(s,i,'2026-12-23'),P=G.perfectAnswers(c,'es');expect(G.gradeStage0(c,P).parts.email).toBe(20);
  const kit=G.emailKitEs(c,'Ana'),ks=Object.keys(kit);for(let m=0;m<2187;m+=97){const pick={};let v=m;for(const k of ks){pick[k]=v%3;v=Math.floor(v/3)}expect(G.gradeStage0(c,{...P,email:G.kitEmail(kit,pick)}).parts.email).toBe(20)}
  expect(G.gradeStage0(c,{...P,email:'hola '.repeat(40)}).parts.email).toBeLessThanOrEqual(4)}});
