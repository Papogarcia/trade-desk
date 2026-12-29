/* Cadena exportadora · Etapa 0 — generador de casos con semilla (función pura: misma semilla, mismo caso).
   Cada caso trae: el objetivo de la junta y tres mercados candidatos (exactamente uno cumple todos los criterios),
   la capacidad de la finca y el programa semanal que piden los importadores, seis hallazgos internos y cuatro del
   entorno (para la matriz DOFA), dos preguntas sobre la tabla de mercados y cuatro estrategias de DOFA cruzada. */
import {rng} from '../stage0/cases.js';
import {MARKETS00,GOALS00,INTERNAL00,EXCLUSIVE00,EXTERNAL00,dutyNow} from './data.js';

const pick=(r,a)=>a[Math.floor(r()*a.length)];
const shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PROD=[90000,120000,150000,180000,240000],USED=[60,65,70,75,80,85,90],PROG=[18000,24000,30000,36000,40000,45000,50000];
export const freeCap=(P,U)=>Math.round(P*(100-U)/100);

/* the market that wins «a proven route»: 0% for Colombia, not the U.S., the largest 2025 share */
export function bestProven(ids){const ok=ids.filter(id=>id!=='us'&&dutyNow(MARKETS00[id])===0&&MARKETS00[id].share!=null);
 ok.sort((a,b)=>MARKETS00[b].share-MARKETS00[a].share);return ok.length&&(ok.length<2||MARKETS00[ok[0]].share>MARKETS00[ok[1]].share)?ok[0]:null}
export function validMarkets(goal,ids){if(goal==='proven'){const b=bestProven(ids);return b?[b]:[]}const G=GOALS00[goal];return ids.filter(id=>G.ok(MARKETS00[id],id))}

/* the three candidates for a goal, with exactly one valid */
function candidates(r,goal,force,also){
 const POOL={first:[['ca','uk'],['us','nl','jp','ae']],diversify:[['ca','uk'],['us','nl','jp','ae']],proven:[['nl'],['us','uk','jp','ca','ae']]}[goal];
 for(let t=0;t<50;t++){const v=force||pick(r,POOL[0]),rest=(also?[also,...shuffle(r,POOL[1].filter(x=>x!==also))]:shuffle(r,POOL[1])).slice(0,2),ids=shuffle(r,[v,...rest]);
  const val=validMarkets(goal,ids);if(val.length===1&&val[0]===v)return {ids,valid:v}}
 throw new Error('no candidate set for '+goal)}

/* readiness the case is built to have, and the numbers that give it */
function capacity(r,want){for(let t=0;t<200;t++){const P=pick(r,PROD),U=pick(r,USED),M=pick(r,PROG),f=freeCap(P,U);
 if(want==='notyet'?f<M&&f>=M*.4:f>=M*1.08)return {P,U,M,free:f}}return {P:150000,U:70,M:30000,free:45000}}

/* idx 0 is the guided case; opt.goal / opt.ready / opt.valid / opt.also (another candidate that must appear) force parts of it (induction, solution, chain mode) */
export function genCase00(seed,idx,base,opt={}){const r=rng(seed*7+idx*131+11);
 const guided=idx===0;
 const goal=opt.goal||(guided?'first':pick(r,['first','diversify','proven']));
 const ready=opt.ready||(guided?'yes':(()=>{const x=r();return x<.4?'yes':x<.75?'plan':'notyet'})());
 const {ids,valid}=candidates(r,goal,opt.valid,opt.also);
 const cap=capacity(r,ready);
 /* internal findings: six, at least two of each kind, the blocking weakness when the case needs one */
 const block=ready==='plan'?(opt.block||pick(r,['lang','price'])):ready==='notyet'&&r()<.3?pick(r,['lang','price']):null;
 const I=new Set();
 if(block==='lang')I.add('noeng');else if(!opt.noEng)I.add('eng');
 if(block==='price')I.add('nocost');else if(r()<.6)I.add('cost');
 const banned=id=>EXCLUSIVE00.some(p=>p.includes(id)&&p.some(x=>x!==id&&I.has(x)));
 const rest=shuffle(r,Object.keys(INTERNAL00).filter(k=>!I.has(k)&&!['eng','noeng','cost','nocost'].includes(k)));
 for(const k of rest){if(I.size>=6)break;const q=INTERNAL00[k].q,nF=[...I].filter(x=>INTERNAL00[x].q==='F').length,nD=I.size-nF;
  if(banned(k))continue;if(q==='F'&&nF>=4)continue;if(q==='D'&&nD>=4)continue;I.add(k)}
 const internal=[...I];
 /* external findings: four, about the candidates first, then general ones; at least one O and one A */
 const E=[];for(const m of shuffle(r,ids)){const opts=Object.keys(EXTERNAL00).filter(k=>EXTERNAL00[k].mk===m&&!E.includes(k));if(opts.length&&E.length<3)E.push(pick(r,opts))}
 const gen=shuffle(r,Object.keys(EXTERNAL00).filter(k=>EXTERNAL00[k].mk==='*'));
 const hasQ=q=>E.some(k=>EXTERNAL00[k].q===q);
 for(const k of gen){if(E.length>=4)break;if(E.length===3){if(!hasQ('O')&&EXTERNAL00[k].q!=='O')continue;if(!hasQ('A')&&EXTERNAL00[k].q!=='A')continue}E.push(k)}
 const external=E.slice(0,4);
 /* market questions */
 const q1mk=pick(r,ids.filter(id=>dutyNow(MARKETS00[id])===0&&MARKETS00[id].mfn>0)),M1=MARKETS00[q1mk],marg=M1.mfn-M1.pref;
 const others=ids.map(id=>MARKETS00[id].mfn).filter(x=>x!==marg&&x>0),d2=others.length?others[0]:(M1.mfnHi||marg+4);
 const q1o=shuffle(r,[marg,0,d2===marg?marg+2:d2]);const q1={mk:q1mk,opts:q1o,a:q1o.indexOf(marg),season:q1mk==='nl'};
 let q2;
 /* «where is a duty paid today?» only when exactly one of the three charges it (the UAE, or the U.S. with its additional 12.5%) */
 const pays=ids.filter(id=>dutyNow(MARKETS00[id])>0);if(pays.length===1)q2={kind:'pays',a:pays[0]};else if(ids.includes('jp'))q2={kind:'noAdv',a:'jp'};else if(ids.includes('us'))q2={kind:'most',a:'us'};
 else q2={kind:'most',a:ids.slice().sort((a,b)=>(MARKETS00[b].share||0)-(MARKETS00[a].share||0))[0]};
 q2.opts=shuffle(r,ids);q2.ai=q2.opts.indexOf(q2.a);
 /* cross SWOT: one strategy per quadrant, built from this case's findings */
 const of=q=>internal.filter(k=>INTERNAL00[k].q===q),ox=q=>external.filter(k=>EXTERNAL00[k].q===q);
 const F=pick(r,of('F')),D=pick(r,of('D')),O=pick(r,ox('O')),A=pick(r,ox('A'));
 const strats=shuffle(r,[{k:'FO',a:F,b:O},{k:'FA',a:F,b:A},{k:'DO',a:D,b:O},{k:'DA',a:D,b:A}]);
 const want=ready;
 return {ref:'DX-'+String(1000+Math.floor(r()*9000)),base,seed,idx,guided,goal,cands:ids,valid,...cap,want,block,
  internal:shuffle(r,internal),external:shuffle(r,external),q1,q2,strats}}

/* the induction and the solution always use the same cases, so their narration can be recorded */
export const FIX00='2026-12-24';
export const tourCase00=()=>genCase00(20261224,0,FIX00,{goal:'first',ready:'yes',valid:'ca',also:'us'});
export const demoCase00=()=>genCase00(4242,3,FIX00,{goal:'diversify',ready:'plan',block:'price',valid:'uk'});
