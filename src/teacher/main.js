/* Panel del profesor (demo para la universidad). Página separada: no carga el juego.
   Muestra estudiantes FICTICIOS, marcados como "datos de ejemplo". Se puede agregar una partida real
   pegando su código de partida: se calcula en el navegador y no se envía a ningún lado. */
import {summarize,classStats,toCSV,decodeSaveCode,DEFAULT_WEIGHTS,DEFAULT_SHIFT_TARGET,ERROR_LABELS} from '../platform/summary.js';
import {demoStudents,demoChain} from './demo-data.js';
import {readResultCode} from '../chain/stage0/grade.js';
import {RULE00,GOALS00} from '../chain/stage00/data.js';
import {TEACH} from '../chain/kit/teach.js';
import {RULE_LABEL0,PRODUCTS0} from '../chain/stage0/data.js';

/* light or dark: the same setting as the game (if never chosen, the panel starts light) */
const TK='tradeDesk.theme';let theme=(()=>{try{const v=localStorage.getItem(TK);return v==='dark'?'dark':v==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):'light'}catch(_){return 'light'}})();
document.documentElement.dataset.theme=theme;
let lang=(()=>{try{return (JSON.parse(localStorage.getItem('tradeDesk.game')||'{}').lang)||'es'}catch(_){return 'es'}})();
const L=(en,es)=>lang==='es'?es:en,ix=()=>lang==='es'?1:0;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st={weights:{...DEFAULT_WEIGHTS},target:DEFAULT_SHIFT_TARGET,sort:'score',dir:-1,sel:null,extra:[],chain:[]};
const pc=v=>v==null?'—':Math.round(v*100)+'%';
const errLabel=k=>(ERROR_LABELS[k]||[k,k])[ix()];

function rows(){return [...demoStudents(),...st.extra].map(S=>({S,...summarize(S,{weights:st.weights,shiftTarget:st.target})}))}

function render(){const R=rows(),C=classStats(R),act=R.filter(r=>!r.excluded),ex=R.filter(r=>r.excluded);
 const key=st.sort,sorted=act.slice().sort((a,b)=>{const x=a[key],y=b[key];return (x==null)-(y==null)||(typeof x==='string'?x.localeCompare(y):(x-y))*st.dir});
 const wsum=st.weights.accuracy+st.weights.lessons+st.weights.shifts;
 const maxE=C.errors.length?C.errors[0][1]:1;
 document.documentElement.lang=lang;
 document.getElementById('app').innerHTML=`
<header class="top"><div class="logo">Trade Desk <span>${L("Teacher's panel",'Panel del profesor')}</span></div>
 <div class="tb"><button id="theme" class="b2" aria-label="${L('Switch theme','Cambiar tema')}">${theme==='dark'?L('☀ Light','☀ Claro'):L('☾ Dark','☾ Oscuro')}</button><button id="lang" class="b2">${lang==='es'?'English':'Español'}</button><a class="b2" href="./index.html">${L('Open the game','Abrir el juego')}</a></div></header>
<div class="demo" role="note"><b>${L('SAMPLE DATA','DATOS DE EJEMPLO')}</b> · ${L('These students are fictional. This panel shows what a teacher would see once students play with accounts.','Estos estudiantes son ficticios. Este panel muestra lo que vería un profesor cuando los estudiantes jueguen con cuentas.')}</div>
<main>
 <section class="kpis">
  <div class="k"><b>${C.students}</b><span>${L('students','estudiantes')}</span></div>
  <div class="k"><b>${C.score==null?'—':Math.round(C.score)}</b><span>${L('average suggested score (of 100)','puntaje sugerido promedio (de 100)')}</span></div>
  <div class="k"><b>${pc(C.accuracy)}</b><span>${L('average accuracy','precisión promedio')}</span></div>
  <div class="k"><b>${C.minutes==null?'—':Math.round(C.minutes)}</b><span>${L('average minutes played','minutos jugados en promedio')}</span></div>
 </section>
 <section class="grid">
  <div class="card"><h2>${L('Suggested score','Puntaje sugerido')}</h2>
   <p class="muted">${L('The official grade is set by the teacher on the university platform. Adjust the weights:','La nota oficial la pone el profesor en la plataforma de la universidad. Ajusta los pesos:')}</p>
   ${[['accuracy',L('Accuracy (right decisions)','Precisión (decisiones correctas)')],['lessons',L('Lessons completed','Lecciones completadas')],['shifts',L('Shifts completed','Turnos completados')]].map(([k,t])=>`<label class="w"><span>${t}</span><input type="range" min="0" max="100" step="5" value="${st.weights[k]}" data-w="${k}" aria-label="${esc(t)}"><b>${wsum?Math.round(100*st.weights[k]/wsum):0}%</b></label>`).join('')}
   <label class="w"><span>${L('Shifts expected','Turnos esperados')}</span><input type="number" min="1" max="60" value="${st.target}" id="target" style="width:70px"><b></b></label>
   <div class="row"><button id="reset" class="b2">${L('Back to 60 / 20 / 20','Volver a 60 / 20 / 20')}</button><button id="csv" class="b1">${L('Export CSV','Exportar CSV')}</button></div></div>
  <div class="card"><h2>${L('Most frequent errors in the class','Errores más frecuentes de la clase')}</h2>
   ${C.errors.slice(0,8).map(([k,n])=>`<div class="bar"><span>${esc(errLabel(k))}</span><i style="width:${Math.max(4,100*n/maxE)}%"></i><b>${n}</b></div>`).join('')||`<p class="muted">${L('No data yet.','Aún no hay datos.')}</p>`}
   <p class="muted small">${L('Use them to plan the next class or a review session.','Sirven para planear la próxima clase o un repaso.')}</p></div>
 </section>
 <section class="card"><div class="row" style="justify-content:space-between"><h2>${L('Students','Estudiantes')}</h2><button id="add" class="b2">${L('Add a real save (code)','Agregar una partida real (código)')}</button></div>
  <div class="tw"><table><thead><tr>${[['name',L('Student','Estudiante')],['level',L('Level','Nivel')],['day',L('Day','Día')],['accuracy',L('Accuracy','Precisión')],['lessons',L('Lessons','Lecciones')],['shifts',L('Shifts','Turnos')],['minutes',L('Minutes','Minutos')],['score',L('Suggested score','Puntaje sugerido')]].map(([k,t])=>`<th><button data-sort="${k}" aria-sort="${st.sort===k?(st.dir>0?'ascending':'descending'):'none'}">${t}${st.sort===k?(st.dir>0?' ▲':' ▼'):''}</button></th>`).join('')}<th>${L('Frequent errors','Errores frecuentes')}</th></tr></thead>
  <tbody>${sorted.map(r=>`<tr data-n="${esc(r.name)}" class="${st.sel===r.name?'sel':''}" tabindex="0"><td>${esc(r.name)}${r.S.demoRow?'':` <span class="tag">${L('real save','partida real')}</span>`}</td><td>${r.level}</td><td>${r.day}</td><td>${pc(r.accuracy)}</td><td>${r.lessonsDone}/${r.lessonsTotal}</td><td>${r.shifts}</td><td>${r.minutes}</td><td><b class="sc ${r.score>=80?'hi':r.score>=60?'mid':'lo'}">${r.score}</b>${r.partial?` <span class="tag" title="${esc(L('This save has no decision data: the accuracy weight was spread over the other parts.','Esta partida no tiene datos de decisiones: el peso de la precisión se repartió entre las otras partes.'))}">*</span>`:''}</td><td class="small">${r.missed.slice(0,2).map(([k,n])=>esc(errLabel(k))+' ('+n+')').join(', ')||'—'}</td></tr>`).join('')}
  ${ex.map(r=>`<tr class="ex"><td>${esc(r.name)}</td><td colspan="8">${L('Excluded from scores and the CSV: this save used test codes.','Excluida del puntaje y del CSV: esta partida usó códigos de prueba.')}</td></tr>`).join('')}</tbody></table></div>
  <div id="detail">${detail(R.find(r=>r.name===st.sel))}</div></section>

 <section class="card" id="chainSec"><div class="row" style="justify-content:space-between"><h2>${L('Export chain · result codes (internal test)','Cadena exportadora · códigos de resultado (prueba interna)')}</h2><button id="addC" class="b2">${L('Add a result code (TDC1)','Agregar un código de resultado (TDC1)')}</button></div>
  <p class="muted small">${L('Each student copies the code shown at the end of a case. Rows marked «sample» are fictional. The code is not signed: it helps to follow the class, it is not proof for a grade.','Cada estudiante copia el código que aparece al final de un caso. Las filas marcadas «ejemplo» son ficticias. El código no va firmado: sirve para seguir a la clase, no como prueba para una nota.')}</p>
  ${chainTable00()}${Object.keys(TEACH).map(kitTable).join('')}${chainTable()}</section>
 <p class="foot muted small">${L('Prepared for: accounts (Supabase), results per class and activity, and sending scores with LTI 1.3. Not connected yet: today everything stays in each browser.','Preparado para: cuentas (Supabase), resultados por clase y actividad, y envío de notas con LTI 1.3. Todavía no está conectado: hoy todo queda en cada navegador.')}</p>
</main>`;
 wire()}

/* codes of the stages made with the kit (st:'d2'…'d9'): parts and rules from kit/teach.js */
/* guided induction codes (md:'tour') are listed but left out of the average: Juan dictated every step */
function kitTable(k){const D=TEACH[k],R=st.chain.filter(r=>r.st===k);if(!R.length)return '';const own=R.filter(r=>r.md!=='tour'),avg=own.length?Math.round(own.reduce((a,r)=>a+r.sc,0)/own.length):0,lab=x=>(D.rule[x]||[x,x])[ix()];
 return `<h3 style="margin:12px 0 4px">${esc(D.t[ix()])}</h3><p><b>${L('Average','Promedio')}: ${avg}/100</b></p><div class="tw"><table><thead><tr><th>${L('Student','Estudiante')}</th><th>${L('Score','Puntaje')}</th>${D.parts.map(([,n])=>`<th>${esc(n[ix()])}</th>`).join('')}<th>${L('Time','Tiempo')}</th><th>${L('Rules missed','Reglas falladas')}</th></tr></thead><tbody>${R.map(r=>`<tr><td>${esc(r.n||L('(no name)','(sin nombre)'))}${r.md==='tour'?` <small>(${L('guided induction, not averaged','inducción guiada, no promedia')})</small>`:''}</td><td><b class="sc ${r.sc>=80?'hi':r.sc>=60?'mid':'lo'}">${r.sc}</b></td>${D.parts.map(([p])=>`<td>${(r.p||{})[p]??'—'}/${D.max[p]}</td>`).join('')}<td>${r.s?Math.round(r.s/60)+' min':'—'}</td><td>${(r.m||[]).map(x=>esc(lab(x))).join(', ')||'—'}</td></tr>`).join('')}</tbody></table></div>`}
/* stage 0 codes (st:'d0', export diagnosis) have their own parts */
function chainTable00(){const R=st.chain.filter(r=>r.st==='d0');if(!R.length)return '';const lab=k=>(RULE00[ix()]||{})[k]||k,go=g=>GOALS00[g]?GOALS00[g].t[ix()]:g;
 const own=R.filter(r=>r.md!=='tour'),avg=own.length?Math.round(own.reduce((a,r)=>a+r.sc,0)/own.length):0;
 return `<h3 style="margin:12px 0 4px">${L('Stage 0 · Export diagnosis','Etapa 0 · Diagnóstico exportador')}</h3><p><b>${L('Average','Promedio')}: ${avg}/100</b></p><div class="tw"><table><thead><tr><th>${L('Student','Estudiante')}</th><th>${L('Score','Puntaje')}</th><th>${L('SWOT','DOFA')}</th><th>${L('Capacity','Capacidad')}</th><th>${L('Markets','Mercados')}</th><th>${L('Strategies','Estrategias')}</th><th>${L('Decision','Decisión')}</th><th>${L('Report','Informe')}</th><th>${L('Goal','Objetivo')}</th><th>${L('Time','Tiempo')}</th><th>${L('Rules missed','Reglas falladas')}</th></tr></thead><tbody>${R.map(r=>`<tr><td>${esc(r.n||L('(no name)','(sin nombre)'))}${r.md==='tour'?` <small>(${L('guided induction, not averaged','inducción guiada, no promedia')})</small>`:''}</td><td><b class="sc ${r.sc>=80?'hi':r.sc>=60?'mid':'lo'}">${r.sc}</b></td><td>${r.p.dofa??'—'}/30</td><td>${r.p.cap??'—'}/15</td><td>${r.p.mkt??'—'}/15</td><td>${r.p.strat??'—'}/10</td><td>${r.p.dec??'—'}/15</td><td>${r.p.report??'—'}/15</td><td>${esc(go(r.pr))}</td><td>${r.s?Math.floor(r.s/60)+':'+String(r.s%60).padStart(2,'0'):'—'}</td><td class="small">${(r.m||[]).map(k=>esc(lab(k))).join(', ')||'—'}</td></tr>`).join('')}</tbody></table></div><h3 style="margin:14px 0 4px">${L('Stage 1 · Before exporting','Etapa 1 · Antes de exportar')}</h3>`}
function chainTable(){const R=[...demoChain(),...st.chain.filter(r=>!/^d\d$/.test(String(r.st)))];if(!R.length)return '';const lab=k=>(RULE_LABEL0[k]||[k,k])[ix()],pr=id=>{const p=PRODUCTS0.find(x=>x.id===id);return p?p.name[ix()]:id};
 const own=R.filter(r=>r.md!=='tour'),avg=own.length?Math.round(own.reduce((a,r)=>a+r.sc,0)/own.length):0,cnt={};R.forEach(r=>(r.m||[]).forEach(k=>cnt[k]=(cnt[k]||0)+1));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,4);
 return `<p><b>${L('Average','Promedio')}: ${avg}/100</b> · ${L('Most missed','Lo más fallado')}: ${top.map(([k,n])=>`${esc(lab(k))} (${n})`).join(', ')||'—'}</p><div class="tw"><table><thead><tr><th>${L('Student','Estudiante')}</th><th>${L('Score','Puntaje')}</th><th>${L('Classification','Clasificación')}</th><th>${L('Company file','Expediente')}</th><th>${L('Email','Correo')}</th><th>${L('Decision','Decisión')}</th><th>${L('Product','Producto')}</th><th>${L('Time','Tiempo')}</th><th>${L('Rules missed','Reglas falladas')}</th></tr></thead><tbody>${R.map(r=>`<tr><td>${esc(r.n||L('(no name)','(sin nombre)'))}${r.md==='tour'?` <small>(${L('guided induction, not averaged','inducción guiada, no promedia')})</small>`:''}${r.sample?` <span class="tag">${L('sample','ejemplo')}</span>`:''}</td><td><b class="sc ${r.sc>=80?'hi':r.sc>=60?'mid':'lo'}">${r.sc}</b></td><td>${r.p.hs??'—'}/25</td><td>${r.p.file??'—'}/35</td><td>${r.p.email??'—'}/20</td><td>${r.p.dec??'—'}/10</td><td>${esc(pr(r.pr))}</td><td>${r.s?Math.floor(r.s/60)+':'+String(r.s%60).padStart(2,'0'):'—'}</td><td class="small">${(r.m||[]).map(k=>esc(lab(k))).join(', ')||'—'}</td></tr>`).join('')}</tbody></table></div>`}
function detail(r){if(!r)return `<p class="muted small">${L('Select a student to see the details.','Selecciona un estudiante para ver el detalle.')}</p>`;
 const days=Object.entries((r.S.stats&&r.S.stats.days)||{}).map(([d,v])=>[+d,v.d?v.c/v.d:0]).sort((a,b)=>a[0]-b[0]);
 const W=320,H=70,pts=days.map(([d,v],i)=>`${days.length>1?i*(W/(days.length-1)):W/2},${H-6-v*(H-12)}`).join(' ');
 return `<div class="det"><h3>${esc(r.name)}</h3><div class="row">
  <div><b>${L('Accuracy per day','Precisión por día')}</b><br>${days.length?`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(L('Accuracy per day','Precisión por día'))}"><polyline points="${pts}" fill="none" stroke="#3a5bd0" stroke-width="3"/><line x1="0" y1="${H-6}" x2="${W}" y2="${H-6}" style="stroke:var(--line)"/></svg>`:`<span class="muted">${L('No data','Sin datos')}</span>`}</div>
  <div><b>${L('Errors to review','Errores para repasar')}</b><ul>${r.missed.slice(0,5).map(([k,n])=>`<li>${esc(errLabel(k))}: ${n}</li>`).join('')||'<li>—</li>'}</ul></div>
  <div><b>${L('Suggested score','Puntaje sugerido')}</b><br><span class="big">${r.score}</span>/100<br><span class="small muted">${L('Accuracy','Precisión')} ${pc(r.accuracy)} · ${L('Lessons','Lecciones')} ${pc(r.lessons)} · ${L('Shifts','Turnos')} ${pc(r.shiftsPct)}</span></div></div></div>`}

function wire(){const $=s=>document.querySelector(s);
 $('#lang').onclick=()=>{lang=lang==='es'?'en':'es';render()};
 $('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem(TK,theme)}catch(_){}render()};
 document.querySelectorAll('[data-w]').forEach(i=>i.oninput=()=>{st.weights[i.dataset.w]=+i.value;render();document.querySelector(`[data-w="${i.dataset.w}"]`).focus()});
 $('#target').onchange=e=>{st.target=Math.max(1,+e.target.value||DEFAULT_SHIFT_TARGET);render()};
 $('#reset').onclick=()=>{st.weights={...DEFAULT_WEIGHTS};st.target=DEFAULT_SHIFT_TARGET;render()};
 $('#csv').onclick=()=>{const csv='\ufeff'+toCSV(rows(),{classId:'demo-ejemplo',activityId:'trade-desk',lang:ix()});const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='trade-desk-datos-de-ejemplo.csv';document.body.appendChild(a);a.click();a.remove()};
 document.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{const k=b.dataset.sort;if(st.sort===k)st.dir*=-1;else{st.sort=k;st.dir=k==='name'?1:-1}render()});
 document.querySelectorAll('tbody tr[data-n]').forEach(tr=>{const pick=()=>{st.sel=tr.dataset.n;render()};tr.onclick=pick;tr.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}}});
 $('#addC').onclick=()=>{const code=prompt(L('Paste the result code (it starts with TDC1-):','Pega el código de resultado (empieza por TDC1-):'));if(!code)return;const o=readResultCode(code);if(!o){alert(L('That code could not be read.','No se pudo leer ese código.'));return}
  if(/^d[1-9]$/.test(String(o.st))&&!TEACH[o.st]){alert(L('That code is from a stage this panel does not show yet.','Ese código es de una etapa que este panel todavía no muestra.'));return}
  if(st.chain.some(x=>x.code===JSON.stringify(o))){alert(L('That code is already in the list.','Ese código ya está en la lista.'));return}st.chain.push({...o,code:JSON.stringify(o)});render();document.getElementById('chainSec').scrollIntoView()};
 $('#add').onclick=()=>{const code=prompt(L('Paste the save code (game menu, "Save code"):','Pega el código de partida (en el juego: Guardar → Código de partida):'));if(!code)return;
  try{const S=decodeSaveCode(code);S.demoRow=false;st.extra.push(S);st.sel=S.name;render()}catch(_){alert(L('That code could not be read.','No se pudo leer ese código.'))}}}

if(/[?&]lang=en\b/.test(location.search))lang='en';
render();
window.__teacher={rows,toCSV:()=>toCSV(rows(),{lang:ix()}),setWeights:w=>{st.weights={...st.weights,...w};render()}};
