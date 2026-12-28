/* Estudiantes FICTICIOS para la demostración del panel del profesor. No son personas reales.
   Se generan siempre igual (semilla fija) para que la demo se vea igual en cada presentación. */
const NAMES=['Ana María P.','Brayan R.','Camila T.','Daniel O.','Estefanía G.','Felipe C.','Gabriela S.','Héctor M.','Isabela V.','Jhon F.','Karen L.','Luis Á.','Mariana Q.','Nicolás B.','Paula D.','Santiago H.','Valentina Z.','Yesid N.'];
const ERR=['qty','gross','charge','incoterm','dexfob','hs','math','consignee','pieces','cipins','dest','cap','cold','late','cut','weight'];
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function demoStudents(){const r=rng(20270201);return NAMES.map((name,i)=>{
 const skill=.45+r()*.5,day=3+Math.floor(r()*16),l2=day>11,shifts=Math.max(1,day-1-Math.floor(r()*2)),decisions=Math.round(shifts*(3+r()*2));
 const correct=Math.round(decisions*Math.min(.98,skill+r()*.1)),missed={};const weak=[ERR[Math.floor(r()*6)],ERR[Math.floor(r()*ERR.length)]];
 for(let k=0;k<decisions-correct;k++){const e=r()<.6?weak[Math.floor(r()*2)]:ERR[Math.floor(r()*(l2?16:11))];missed[e]=(missed[e]||0)+1}
 const days={};for(let d=1;d<=shifts;d++){const n=3+Math.floor(r()*2),c=Math.min(n,Math.round(n*Math.min(1,skill-.15+d*.02+r()*.15)));days[d]={d:n,c}}
 const lessons=[0,1,2,3,4,5].filter(()=>r()<.55+skill*.45),lessons2=l2?[0,1,2,3,4].filter(()=>r()<.4+skill*.5):[];
 return {name,day,l2,role:l2?'log':'docs',lessons,lessons2,shifts,xp:Math.round(decisions*20*skill),cheat:i===9,
  stats:{decisions,correct,perfect:Math.round(correct*.6),byLevel:{1:{d:decisions,c:correct}},missed,days},
  playMs:Math.round((shifts*(9+r()*7))*60000),lastActive:new Date(Date.UTC(2026,11,10+Math.floor(r()*13),13+Math.floor(r()*9),Math.floor(r()*60))).toISOString(),demoRow:true}})}

/* resultados FICTICIOS de la etapa 0 de la cadena exportadora (prueba interna), marcados como ejemplo */
export function demoChain(){return [
 {n:'Ana María P.',sc:94,p:{hs:25,file:35,q:10,email:14,dec:10},m:['email'],pr:'rose',s:372,sample:true},
 {n:'Brayan R.',sc:61,p:{hs:10,file:23,q:10,email:8,dec:10},m:['hs','ica','email'],pr:'preserved',s:455,sample:true},
 {n:'Camila T.',sc:78,p:{hs:25,file:29,q:5,email:12,dec:10},m:['sig','origin','email'],pr:'carnMini',s:410,sample:true},
 {n:'Daniel O.',sc:47,p:{hs:0,file:17,q:10,email:10,dec:0},m:['hs','rut','ponal','email','decision'],pr:'pompon',s:298,sample:true}]}
