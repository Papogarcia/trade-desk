/* Lista de todas las frases fijas en inglés que dice un personaje, agrupadas en paquetes (una lección,
   una escena). De aquí sale public/voice/manifest.json (tools/voice/build-manifest.mjs).
   Las frases con el nombre del jugador entran sin el nombre («Welcome, {name}.» → «Welcome.»): el juego
   quita el nombre antes de buscar el audio. Las frases con cifras de cada caso no tienen audio grabado. */
import {LESSONS,GLOSS} from '../data/trade.js';
import {LESSONS2} from '../data/lessons2.js';
import {QPOOL,JOBQ1,JOBQ2} from '../ui/views/interview.js';
import {REVIEW} from '../ui/views/review.js';
import {QPOOL2} from '../core/bookings.js';
import {CINE} from '../cinematics/scenes.js';
import {sentences,voiceId,stripName} from './pronounce.js';
export function collectVoiceTexts(){const out=[],seen=new Set();
 const add=(who,text,pack,packTitle)=>{if(!text||/\{who\}/.test(text))return;if(/\{name\}/.test(text))add(who,String(text).replace(/\{name\}/g,'analyst'),pack,packTitle);text=stripName(String(text),'{name}');if(/\{name\}/.test(text))return;for(const s of sentences(String(text).replace(/^"|"$/g,''))){const id=voiceId(who,s);if(seen.has(id))continue;seen.add(id);out.push({id,who,text:s,pack,packTitle})}};
 LESSONS.forEach((l,i)=>{const t=`Level 1 · ${l.t[0]}`;add('juan',l.phrase,`lesson1-${i}`,t);(QPOOL[i]||[]).forEach(q=>add('juan',q.q[0],`lesson1-${i}`,t))});
 LESSONS2.forEach((l,i)=>{const t=`Level 2 · ${l.t[0]}`;add('juan',l.phrase,`lesson2-${i}`,t);(QPOOL2[i]||[]).forEach(q=>add('juan',q.q[0],`lesson2-${i}`,t))});
 JOBQ1.forEach(q=>{add('juan',q.q,'interview1','Job interview · Level 1');add('juan',q.o[0],'interview1','Job interview · Level 1')});JOBQ2.forEach(q=>{add('juan',q.q,'interview2','Job interview · Level 2');add('juan',q.o[0],'interview2','Job interview · Level 2')});
 Object.values(REVIEW).forEach(r=>add('juan',r.q,'review','Notebook review'));
 Object.entries(GLOSS).forEach(([k,g])=>add('juan',g[1],'glossary','Glossary examples'));
 Object.entries(CINE).forEach(([id,sc])=>{if(typeof sc==='function')return;sc.shots.forEach(sh=>(sh.lines||[]).forEach(l=>{if(l.en)add(l.who,l.t[0],`cine-${id}`,`Scene · ${id}`)}))});
 return out}
