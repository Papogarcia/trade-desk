/* Cadena exportadora · etapa 0 (diagnóstico exportador): lógica pura. Pruebas en Node, sin navegador. */
import {test,expect} from '@playwright/test';
import {genCase00,tourCase00,demoCase00,validMarkets,freeCap,bestProven} from '../../src/chain/stage00/cases.js';
import {grade00,perfect00,emptyAns00,expected00,kit00,kitText00,checkReport,reportPoints,resultCode00,quadOf,num,MAX00} from '../../src/chain/stage00/grade.js';
import {MARKETS00,INTERNAL00,EXTERNAL00,GOALS00,SRC00,EXCLUSIVE00,dutyNow,dutyTxt,chkOf} from '../../src/chain/stage00/data.js';
import {readResultCode} from '../../src/chain/stage0/grade.js';
import {CHAIN_STAGES} from '../../src/chain/stage0/data.js';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del navegador')});

test('la cadena tiene 10 etapas: el diagnóstico es la 0 y «Antes de exportar» pasa a la 1',()=>{
 expect(CHAIN_STAGES.length).toBe(10);expect(CHAIN_STAGES.map(s=>s.n)).toEqual([0,1,2,3,4,5,6,7,8,9]);
 expect(CHAIN_STAGES[0].t[1]).toBe('Diagnóstico exportador');expect(CHAIN_STAGES[0].role[1]).toBe('Analista de inteligencia de mercados');
 expect(CHAIN_STAGES[1].t[1]).toBe('Antes de exportar');expect(CHAIN_STAGES.filter(s=>s.ready).map(s=>s.n)).toEqual([0,1])});

test('los datos de mercado son los revisados (dic. 2026) y cada uno tiene su fuente',()=>{
 expect(MARKETS00.ca).toMatchObject({mfn:10.5,pref:0});expect(MARKETS00.uk).toMatchObject({mfn:8,pref:0});expect(MARKETS00.nl).toMatchObject({mfn:8.5,mfnHi:12,pref:0});
 expect(MARKETS00.jp).toMatchObject({mfn:0,pref:0});expect(MARKETS00.ae).toMatchObject({mfn:5,pref:5});expect(MARKETS00.us).toMatchObject({pref:0,share:77});
 for(const m of Object.values(MARKETS00))expect(SRC00[m.src]).toBeTruthy();
 for(const f of [...Object.values(INTERNAL00),...Object.values(EXTERNAL00)]){expect(SRC00[f.src]).toBeTruthy();expect('FDOA').toContain(f.q)}
 /* every internal finding is F or D, every external one O or A */
 for(const f of Object.values(INTERNAL00))expect('FD').toContain(f.q);for(const f of Object.values(EXTERNAL00))expect('OA').toContain(f.q)});

test('el mismo caso sale igual con la misma semilla; el primero es guiado; los casos fijos no cambian',()=>{
 expect(genCase00(77,3,'2026-12-24')).toEqual(genCase00(77,3,'2026-12-24'));
 const g=genCase00(5,0,'2026-12-24');expect(g.guided).toBe(true);expect(g.goal).toBe('first');expect(expected00(g).ready).toBe('yes');
 const t=tourCase00();expect(t.valid).toBe('ca');expect(t.cands).toContain('us');expect(expected00(t).ready).toBe('yes');
 const d=demoCase00();expect(d.goal).toBe('diversify');expect(d.valid).toBe('uk');expect(expected00(d).ready).toBe('plan');expect(expected00(d).blocks).toEqual(['nocost'])});

test('1.500 casos: siempre un solo mercado válido, 10 hallazgos sin contradicciones, todas las decisiones posibles',()=>{
 const seen={yes:0,plan:0,notyet:0},goals={},valid={};
 for(let s=1;s<=1500;s++){const c=genCase00(s,s%7,'2026-12-24'),X=expected00(c);seen[X.ready]++;goals[c.goal]=1;valid[c.valid]=1;
  expect(validMarkets(c.goal,c.cands)).toEqual([c.valid]);expect(c.cands.length).toBe(3);expect(new Set(c.cands).size).toBe(3);
  expect(c.internal.length).toBe(6);expect(c.external.length).toBe(4);
  for(const p of EXCLUSIVE00)expect(p.every(x=>c.internal.includes(x))).toBe(false);
  const qs=[...c.internal,...c.external].map(quadOf);for(const q of 'FDOA')expect(qs).toContain(q);
  expect(X.ready).toBe(c.want);expect(X.free).toBe(freeCap(c.P,c.U));
  expect(c.strats.map(x=>x.k).sort()).toEqual(['DA','DO','FA','FO'])}
 expect(Object.values(seen).every(n=>n>150)).toBe(true);expect(Object.keys(goals).sort()).toEqual(['diversify','first','proven']);expect(Object.keys(valid).sort()).toEqual(['ca','nl','uk'])});

test('«todavía no» cuando la capacidad libre no alcanza; «con plan» cuando una debilidad bloquea la venta',()=>{
 const c=genCase00(9,2,'2026-12-24',{ready:'notyet'});expect(freeCap(c.P,c.U)).toBeLessThan(c.M);expect(expected00(c).ready).toBe('notyet');
 const p=genCase00(9,2,'2026-12-24',{ready:'plan',block:'lang'});expect(p.internal).toContain('noeng');expect(expected00(p).ready).toBe('plan');
 expect(freeCap(150000,80)).toBe(30000)});

test('con las respuestas correctas el puntaje es 100 en inglés y en español; en blanco es 0',()=>{
 for(let s=1;s<=400;s++){const c=genCase00(s,s%5,'2026-12-24');for(const lg of ['en','es'])expect(grade00(c,perfect00(c,lg)).score).toBe(100);expect(grade00(c,emptyAns00()).score).toBe(0)}});

test('las partes valen lo que dice la guía y cada error resta lo suyo',()=>{
 expect(Object.values(MAX00).reduce((a,b)=>a+b,0)).toBe(100);
 const c=tourCase00(),a=perfect00(c);const id=c.external[0],wrong=quadOf(id)==='O'?'F':'D';
 let g=grade00(c,{...a,dofa:{...a.dofa,[id]:wrong}});expect(g.parts.dofa).toBe(27);expect(g.miss).toContain('dofa');
 const it=g.items.find(i=>i.f===id);expect(it.inside).toBe(false);expect(it.sideOk).toBe(false);
 g=grade00(c,{...a,cap:String(expected00(c).free+5000)});expect(g.parts.cap).toBe(5);
 g=grade00(c,{...a,cap:'36.000'});expect(g.parts.cap).toBe(15);
 g=grade00(c,{...a,market:c.cands.find(x=>x!==c.valid)});expect(g.parts.dec).toBe(7);expect(g.later).toContain('market');
 g=grade00(c,{...a,strat:{0:'FO',1:'FO',2:'FO',3:'FO'}});expect(g.parts.strat).toBeLessThan(10);
 expect(num('36.000')).toBe(36000);expect(num('36,000')).toBe(36000);expect(num('36000 tallos')).toBe(36000)});

test('el informe: las seis partes con ayuda valen 15; un texto sin contenido no vale nada',()=>{
 for(let s=1;s<=200;s++){const c=genCase00(s,s%5,'2026-12-24');for(const lg of ['en','es']){const k=kit00(c,'Ana',lg);
  for(let i=0;i<3;i++){const t=kitText00(k,{greet:i,diag:(i+1)%3,strength:i,weakness:(i+2)%3,market:i,close:(i+1)%3});expect(reportPoints(checkReport(c,t,lg))).toBe(15)}}}
 const c=tourCase00();expect(reportPoints(checkReport(c,'asd qwe zxc rty fgh vbn uio jkl','en'))).toBe(0);
 expect(reportPoints(checkReport(c,'Dear board, best regards.','en'))).toBeLessThanOrEqual(2)});

test('el código del profesor (TDC1, etapa d0) se lee con el mismo lector de la etapa 1',()=>{
 const c=tourCase00(),g=grade00(c,perfect00(c));const code=resultCode00('Valeria',c,g,'2026-12-24',300);
 expect(code.startsWith('TDC1-')).toBe(true);const o=readResultCode(code);expect(o).toMatchObject({st:'d0',n:'Valeria',sc:100,pr:'first'})});

test('EE. UU. paga hoy 0 % del TLC más 12,5 % adicional: no cumple «0 % hoy» y la pregunta del arancel tiene una sola respuesta (informe de correcciones, 1)',()=>{
 expect(MARKETS00.us).toMatchObject({pref:0,extra:12.5});expect(dutyNow(MARKETS00.us)).toBe(12.5);expect(dutyNow(MARKETS00.ae)).toBe(5);expect(dutyNow(MARKETS00.ca)).toBe(0);expect(dutyTxt(MARKETS00.us)[1]).toContain('12,5 % adicional');expect(chkOf(MARKETS00.us)).toBe('2026-12-28');
 for(const g of ['first','diversify','proven'])expect(validMarkets(g,['us','ca','ae'])).not.toContain('us');
 expect(EXTERNAL00.usfree.t[1]).toMatch(/anunciaron.*Aún no está vigente/);expect(EXTERNAL00.usfree.q).toBe('O');expect(SRC00.us[1]).toContain('aún no está vigente');expect(JSON.stringify([SRC00,EXTERNAL00,MARKETS00])).not.toMatch(/eliminó|removed/);
 let both=0,us=0;for(let s=1;s<=2000;s++){const c=genCase00(s,s%7,'2026-12-24'),pay=c.cands.filter(id=>dutyNow(MARKETS00[id])>0);if(pay.length===2)both++;if(c.q2.kind==='pays'){expect(pay).toEqual([c.q2.a]);if(c.q2.a==='us')us++}else expect(pay.length).not.toBe(1);expect(c.q1.mk).not.toBe('us')}
 expect(both).toBeGreaterThan(20);expect(us).toBeGreaterThan(20);
 const ch=genCase00(20270101,1,'2026-12-24',{goal:'first',also:'us'});expect(ch.cands).toContain('us');expect(['ca','uk']).toContain(ch.valid)});
