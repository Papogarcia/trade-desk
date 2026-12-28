/* Resumen de una partida para el profesor y puntaje sugerido. Función pura: no usa el DOM ni el juego.
   El puntaje es solo una sugerencia: la nota oficial la pone el profesor en la plataforma de la universidad.
   Fórmula inicial (pesos configurables): 60 % precisión, 20 % lecciones, 20 % turnos completados. */
export const DEFAULT_WEIGHTS={accuracy:60,lessons:20,shifts:20};
export const LESSONS_L1=6,LESSONS_L2=5,DEFAULT_SHIFT_TARGET=10;
export const ERROR_LABELS={qty:['Stem count mismatch','Diferencia en tallos'],gross:['Gross weight mismatch','Diferencia en peso bruto'],charge:['Freight on the wrong weight','Flete sobre el peso equivocado'],incoterm:['Sea Incoterm on an air shipment','Incoterm marítimo en envío aéreo'],dexfob:['DEX value is not FOB','El valor de la DEX no es FOB'],hs:['Wrong HS code','Código HS equivocado'],math:['Invoice line does not add up','Línea de factura que no cuadra'],consignee:['Consignee name differs','Consignatario distinto'],pieces:['Pieces mismatch','Diferencia en piezas'],cipins:['CIP without insurance','CIP sin seguro'],dest:['Wrong destination','Destino equivocado'],cap:['Not enough space on the flight','Sin espacio en el vuelo'],cold:['No cold chain','Sin cadena de frío'],late:['Arrives too late','Llega tarde'],cut:['Misses the cut-off','No llega al corte'],weight:['Wrong chargeable weight','Peso cobrable equivocado']};
const pct=(a,b)=>b>0?Math.max(0,Math.min(1,a/b)):null;
export function summarize(S,{weights=DEFAULT_WEIGHTS,shiftTarget=DEFAULT_SHIFT_TARGET}={}){
 const st=S.stats||null,l2=!!S.l2,lessonsDone=(S.lessons||[]).length+(l2?(S.lessons2||[]).length:0),lessonsTotal=LESSONS_L1+(l2?LESSONS_L2:0);
 const accuracy=st?pct(st.correct,st.decisions):null,lessons=pct(lessonsDone,lessonsTotal),shifts=pct(S.shifts||0,shiftTarget);
 /* without decision data the accuracy weight is spread over the other two parts, and the row says so */
 const parts=[['accuracy',accuracy],['lessons',lessons],['shifts',shifts]].filter(([,v])=>v!=null);
 const wsum=parts.reduce((a,[k])=>a+(weights[k]||0),0),score=wsum?Math.round(100*parts.reduce((a,[k,v])=>a+(weights[k]||0)*v,0)/wsum):0;
 const missed=Object.entries((st&&st.missed)||Object.fromEntries((S.notebook||[]).map(x=>[x.id,x.n]))).sort((a,b)=>b[1]-a[1]);
 return {name:S.name||'Trader',day:S.day||1,level:l2?2:1,decisions:st?st.decisions:null,correct:st?st.correct:null,accuracy,lessons,lessonsDone,lessonsTotal,
  shifts:S.shifts||0,shiftsPct:shifts,minutes:Math.round((S.playMs||0)/60000),score,maxScore:100,partial:accuracy==null,missed,excluded:!!S.cheat,lastActive:S.lastActive||null}}
/* class-level view: averages and the most frequent errors, leaving out excluded saves */
export function classStats(rows){const ok=rows.filter(r=>!r.excluded),avg=k=>{const v=ok.map(r=>r[k]).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
 const err={};ok.forEach(r=>r.missed.forEach(([k,n])=>{err[k]=(err[k]||0)+n}));
 return {students:ok.length,excluded:rows.length-ok.length,score:avg('score'),accuracy:avg('accuracy'),lessons:avg('lessons'),minutes:avg('minutes'),errors:Object.entries(err).sort((a,b)=>b[1]-a[1])}}
/* generic CSV: one row per student, comma separated, UTF-8, ready for any spreadsheet or LMS import */
export function toCSV(rows,{classId='demo',activityId='trade-desk',lang=1}={}){
 const head=['student','class_id','activity_id','score','max_score','accuracy_pct','lessons_done','lessons_total','shifts','minutes','level','top_errors','last_active'];
 const q=v=>{const s=v==null?'':String(v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
 const lines=rows.filter(r=>!r.excluded).map(r=>[r.name,classId,activityId,r.score,r.maxScore,r.accuracy==null?'':Math.round(r.accuracy*100),r.lessonsDone,r.lessonsTotal,r.shifts,r.minutes,r.level,r.missed.slice(0,3).map(([k])=>(ERROR_LABELS[k]||[k,k])[lang]).join('; '),r.lastActive||''].map(q).join(','));
 return [head.join(','),...lines].join('\n')}
/* reads a save code from the game ({v,S} in base64), without loading the game */
export function decodeSaveCode(code){const o=JSON.parse(decodeURIComponent(escape(atob(String(code).trim()))));if(!o||!o.S||typeof o.S.xp!=='number')throw new Error('bad');return o.S}
