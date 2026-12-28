/* Cadena exportadora · guía del cargo para las etapas hechas con el kit (2 a 9): cómo se juega, paso a paso,
   calificación, conceptos, reglas con su fuente y una tabla de datos propia de la etapa. Mismo formato que la guía
   de la etapa 0, así todas las guías se leen igual. Cada etapa aporta def.guide = {play, steps, score, extra}. */
import {store} from '../../core/store.js';
import {app,esc} from '../../core/util.js';
import {L,ix} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {render} from '../../ui/router.js';
import {guideCss,wireGuide} from '../../ui/views/guide.js';
import {sayEn} from '../desk0.js';
import {T} from '../view.js';
export function kitGuide(S,sg,K){const d=K.def,G=d.guide,sec=(id,title,body)=>`<section class="gs" id="g-${id}"><h2>${title}</h2>${body}</section>`,card=(t,b)=>`<div class="gc"><h3>${t}</h3>${b}</div>`;
 const tabs=[['play',L('How to play','Cómo se juega')],['steps',L('Step by step','Paso a paso')],['score',L('Scoring','Calificación')],['concepts',L('Concepts','Conceptos')],['rules',L('Rules of the job','Reglas del cargo')],...(G.extra?[['data',T(G.extra.t)]]:[])];
 app.innerHTML=guideCss+`<div class="wrap gwrap"><button class="btn2" id="gBk" style="margin-bottom:10px">‹ ${L('Back','Volver')}</button>
  <h1>${esc(L('Guide: ','Guía del ')+T(sg.role).toLowerCase().replace(/^./,c=>store.G.lang==='es'?c:c.toUpperCase()))}</h1>
  <p class="muted">${L(`Stage ${sg.n} · ${T(sg.t)}. Everything you need for this job: how to play, the concepts and the rules with their sources. Nothing here is graded.`,`Etapa ${sg.n} · ${T(sg.t)}. Todo lo que necesitas en este cargo: cómo se juega, los conceptos y las reglas con sus fuentes. Nada de aquí se califica.`)}</p>
  <button class="btn2" id="gIv" style="margin:4px 0 14px">&#127891; ${L('Review the topics with Juan','Repasar los temas con Juan')}</button>
  <div class="gnav">${tabs.map(([k,n])=>`<a href="#g-${k}" data-jump="g-${k}">${esc(n)}</a>`).join('')}</div>
  <input class="gsearch" id="gsearch" type="search" placeholder="${esc(T(G.search))}" aria-label="${L('Search the guide','Buscar en la guía')}">
  ${sec('play',L('How to play','Cómo se juega'),G.play.map(p=>card(esc(T(p.t)),`<p>${T(p.b)}</p>`)).join(''))}
  ${sec('steps',L('A case, step by step','Un caso, paso a paso'),`<ol class="steps">${T(G.steps).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`+card(L('After each case','Después de cada caso'),`<p>${L('You see what to fix and why, with its source; what your mistakes would cause later in the chain; badges; and a code (TDC1-…) for the teacher. Mistakes go to a notebook you can review.','Ves qué corregir y por qué, con su fuente; lo que tus errores causarían más adelante en la cadena; insignias; y un código (TDC1-…) para el profesor. Los errores van a un cuaderno que puedes repasar.')}</p>`))}
  ${sec('score',L('How it is scored','Cómo se califica'),`<div class="scroll"><table class="gt"><tr><th>${L('Part','Parte')}</th><th>${L('Points','Puntos')}</th><th>${L('What counts','Qué cuenta')}</th></tr>${d.PARTS.map(([k,n])=>`<tr><td>${esc(T(n))}</td><td>${d.MAX[k]}</td><td>${esc(T(G.score[k]))}</td></tr>`).join('')}</table></div>`)}
  ${sec('concepts',L('Concepts','Conceptos'),Object.values(G.concepts).map(c=>card(`${esc(ix()?c[1]:c[0])}${ix()&&c[0]!==c[1]?` <span class="gnote">(${esc(c[0])})</span>`:''} ${sayEn(c[0]+'. '+c[2])}`,`<p>${esc(ix()?c[3]:c[2])}</p>`)).join(''))}
  ${sec('rules',L('Rules of the job','Reglas del cargo'),d.LESSONS.map((l,i)=>card(esc(T(l.t)),`<p class="gnote">${esc(T(l.sub))}</p>${l.body[ix()?1:0].map(p=>`<p>${p}</p>`).join('')}${d.SRC[l.src]?`<p class="gnote">${L('Source','Fuente')}: ${esc(T(d.SRC[l.src]))}</p>`:''}<button class="btn2" data-les="${i}" style="margin-top:6px">${L('Do this lesson with its question','Hacer esta lección con su pregunta')} ›</button>`)).join('')
   +card(L('The rules, one by one','Las reglas, una por una'),Object.keys(d.RULE).map(k=>`<p><b>${esc(T(d.RULE[k]).replace(/\.$/,''))}.</b> ${esc(T(d.WHY[k]))}<br><span class="gnote">${L('Source','Fuente')}: ${esc(T(d.SRC[d.RULE_SRC[k]]))}</span></p>`).join('')))}
  ${G.extra?sec('data',esc(T(G.extra.t)),G.extra.html()):''}
 </div>`;
 window.scrollTo(0,0);wireGuide(app);
 document.getElementById('gBk').onclick=()=>{A.select();S.screen='hub';render()};
 document.getElementById('gIv').onclick=()=>{A.select();S.stg=sg.n;S.screen='brief';S.li=0;S.pick=null;S.after=null;S.fromGuide=true;render()};
 document.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>{A.select();S.stg=sg.n;S.screen='brief';S.li=+b.dataset.les;S.pick=null;S.after=null;S.fromGuide=true;render()})}
