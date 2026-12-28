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
import {WRONGMEMO} from '../ui/views/review.js';
import {sentences,voiceId,stripName} from './pronounce.js';
import {LESSONS0,TIPS0,CALL0,GLOSS0,JUANMAIL0} from '../chain/stage0/lessons.js';
import {narrationTexts} from '../chain/tour0.js';
import {mailVoiceTexts} from '../chain/desk0.js';
import {Q0} from '../chain/stage0/data.js';
import {LESSONS00,TIPS00,CALL00,GLOSS00,briefMail} from '../chain/stage00/lessons.js';
import {narrationTexts00} from '../chain/tour00.js';
import {tourCase00,demoCase00} from '../chain/stage00/cases.js';
import {kit00} from '../chain/stage00/grade.js';
import {INTERNAL00,EXTERNAL00} from '../chain/stage00/data.js';
import {narrationTexts2,LESSONS2 as LESSONS_ST2,TIPS2,CALL2,rfqMail,counterMail,CINE2} from '../chain/st02.js';
import {GLOSS2,MAILKIT2} from '../chain/stage02/lessons.js';
import {tourCase2,demoCase2} from '../chain/stage02/cases.js';
import {narrationTexts3,LESSONS3,TIPS3,CALL3,buyerMail,forwarderMail,CINE3} from '../chain/st03.js';
import {GLOSS3,MAILKIT3} from '../chain/stage03/lessons.js';
import {tourCase3,demoCase3} from '../chain/stage03/cases.js';
import {narrationTexts4,LESSONS4,TIPS4,CALL4,fwdMail,agencyMail,CINE4} from '../chain/st04.js';
import {GLOSS4} from '../chain/stage04/lessons.js';
import {tourCase4,demoCase4} from '../chain/stage04/cases.js';
import {narrationTexts5,CINE5} from '../chain/st05.js';
import {LESSONS5,TIPS5,CALL5,GLOSS5,handoverMail,fwdOptionsMail} from '../chain/stage05/lessons.js';
import {tourCase5,demoCase5} from '../chain/stage05/cases.js';
import {narrationTexts6,CINE6} from '../chain/st06.js';
import {LESSONS6,TIPS6,CALL6,GLOSS6,handoverMail6,ticketMail6,fwdMail6} from '../chain/stage06/lessons.js';
import {tourCase6,demoCase6} from '../chain/stage06/cases.js';
export function collectVoiceTexts(){const out=[],seen=new Set();
 const add=(who,text,pack,packTitle)=>{if(!text||/\{who\}/.test(text))return;if(/\{name\}/.test(text))add(who,String(text).replace(/\{name\}/g,'analyst'),pack,packTitle);text=stripName(String(text),'{name}');if(/\{name\}/.test(text))return;for(const s of sentences(String(text).replace(/^"|"$/g,''))){const id=voiceId(who,s);if(seen.has(id))continue;seen.add(id);out.push({id,who,text:s,pack,packTitle})}};
 LESSONS.forEach((l,i)=>{const t=`Level 1 · ${l.t[0]}`;add('juan',l.phrase,`lesson1-${i}`,t);(QPOOL[i]||[]).forEach(q=>add('juan',q.q[0],`lesson1-${i}`,t))});
 LESSONS2.forEach((l,i)=>{const t=`Level 2 · ${l.t[0]}`;add('juan',l.phrase,`lesson2-${i}`,t);(QPOOL2[i]||[]).forEach(q=>add('juan',q.q[0],`lesson2-${i}`,t))});
 JOBQ1.forEach(q=>{add('juan',q.q,'interview1','Job interview · Level 1');add('juan',q.o[0],'interview1','Job interview · Level 1')});JOBQ2.forEach(q=>{add('juan',q.q,'interview2','Job interview · Level 2');add('juan',q.o[0],'interview2','Job interview · Level 2')});
 Object.values(REVIEW).forEach(r=>add('juan',r.q,'review','Notebook review'));
 Object.entries(GLOSS).forEach(([k,g])=>add('juan',g[1],'glossary','Glossary examples'));
 Object.entries(CINE).forEach(([id,sc])=>{if(typeof sc==='function')return;sc.shots.forEach(sh=>(sh.lines||[]).forEach(l=>{if(l.en)add(l.who,l.t[0],`cine-${id}`,`Scene · ${id}`);else if(l.t&&l.t[0]&&!/\{[A-Z]+\}/.test(l.t[0]))add('narrator',l.t[0],`cine-${id}`,`Scene · ${id}`)}))});
 /* fixed sentences inside texts that change with each case (memos, emails, the guided package): recorded,
    so they sound at once; the sentences with the case's own figures are made on the device (voice/neural.js) */
 FIXED.forEach(t=>add('juan',t,'fixed','Fixed sentences in emails and memos'));Object.values(WRONGMEMO).forEach(t=>add('juan',t,'fixed','Fixed sentences in emails and memos'));
 /* export chain · stage 0 (internal test): lessons, the buyer's questions, Juan's tips and new glossary words */
 LESSONS0.forEach((l,i)=>{const t=`Chain · stage 0 · ${l.t[0]}`;add('juan',l.phrase,`chain0-${i}`,t)});
 Object.values(Q0).forEach(q=>add('juan',q.q[0],'chain0-buyer','Chain · stage 0 · buyer'));
 add('juan',JUANMAIL0.replace(/\n+/g,' '),'chain0-call','Chain · stage 0 · mail');
 /* the tutorials of the export chain, in English (Spanish is never read aloud; cinematics in Spanish use the device voice) */
 try{const N=narrationTexts();N.en.forEach(t=>add('narrator',t,'chain0-narr-en','Chain · tutorials (English)'))}catch(e){console.warn(e)}
  try{const M=mailVoiceTexts();M.en.forEach(t=>add('juan',t,'chain0-mail-en','Chain · emails of the induction and the solution'))}catch(e){console.warn(e)}
 Object.values(CALL0).forEach(t=>add('juan',t[0],'chain0-call','Chain · stage 0 · phone'));
 Object.values(TIPS0).forEach(t=>add('juan',t[0].replace(/<[^>]+>/g,''),'chain0-tips','Chain · stage 0 · Juan'));
 Object.values(GLOSS0).forEach(g=>add('juan',g[1],'glossary','Glossary examples'));
 /* export chain · stage 0, export diagnosis: lessons, Juan, the board's brief and the report of the fixed cases,
    the findings (read in the folder and the clippings) and the tutorials */
 LESSONS00.forEach((l,i)=>{const t=`Chain · stage 0 diagnosis · ${l.t[0]}`;add('juan',l.phrase,`chain00-${i}`,t)});
 Object.values(TIPS00).forEach(t=>add('juan',t[0].replace(/<[^>]+>/g,''),'chain00-tips','Chain · stage 0 diagnosis · Juan'));
 Object.values(CALL00).forEach(t=>add('juan',t[0],'chain00-tips','Chain · stage 0 diagnosis · Juan'));
 for(const c of [tourCase00(),demoCase00()]){add('juan',briefMail(c,'en').replace(/\n+/g,' '),'chain00-mail-en','Chain · stage 0 diagnosis · emails');const k=kit00(c,'','en');for(const part of Object.keys(k))k[part].forEach(o=>add('juan',String(o).split('\n')[0],'chain00-mail-en','Chain · stage 0 diagnosis · emails'))}
 [...Object.values(INTERNAL00),...Object.values(EXTERNAL00)].forEach(f=>add('narrator',f.t[0],'chain00-tips','Chain · stage 0 diagnosis · findings'));
 try{const N=narrationTexts00();N.en.forEach(t=>add('narrator',t,'chain00-narr-en','Chain · stage 0 diagnosis · tutorials (English)'))}catch(e){console.warn(e)}
 Object.values(GLOSS00).forEach(g=>add('juan',g[1],'glossary','Glossary examples'));
 /* stage 2 · negotiation and sale */
 LESSONS_ST2.forEach((l,i)=>add('juan',l.phrase,`chain02-${i}`,`Chain · stage 2 sales · ${l.t[0]}`));
 [...Object.values(TIPS2),...Object.values(CALL2)].forEach(t=>add('juan',t[0].replace(/<[^>]+>/g,''),'chain02-tips','Chain · stage 2 sales · Juan'));
 for(const c of [tourCase2(),demoCase2()]){add('juan',rfqMail(c,'en').replace(/\n+/g,' '),'chain02-mail-en','Chain · stage 2 sales · emails');add('juan',counterMail(c,'en').replace(/\n+/g,' '),'chain02-mail-en','Chain · stage 2 sales · emails')}
 for(const part of Object.values(MAILKIT2))for(const v of Object.values(part))if(v[0])add('juan',v[0],'chain02-mail-en','Chain · stage 2 sales · emails');
 CINE2.scene.shots.forEach(sh=>(sh.lines||[]).forEach(l=>add(l.en?l.who:'narrator',l.t[0],'cine-chain2','Scene · chain2')));
 try{const N=narrationTexts2();N.en.forEach(t=>add('narrator',t,'chain02-narr-en','Chain · stage 2 sales · tutorials (English)'))}catch(e){console.warn(e)}
 Object.values(GLOSS2).forEach(g=>add('juan',g[1],'glossary','Glossary examples'));
 /* stage 3 · packing and cold chain */
 LESSONS3.forEach((l,i)=>add('juan',l.phrase,`chain03-${i}`,`Chain · stage 3 packing · ${l.t[0]}`));
 [...Object.values(TIPS3),...Object.values(CALL3)].forEach(t=>add('juan',t[0].replace(/<[^>]+>/g,''),'chain03-tips','Chain · stage 3 packing · Juan'));
 for(const c of [tourCase3(),demoCase3()]){add('juan',buyerMail(c,'en').replace(/\n+/g,' '),'chain03-mail-en','Chain · stage 3 packing · emails');add('juan',forwarderMail(c,'en').replace(/\n+/g,' '),'chain03-mail-en','Chain · stage 3 packing · emails')}
 for(const part of Object.values(MAILKIT3))for(const v of Object.values(part))if(v[0])add('juan',v[0],'chain03-mail-en','Chain · stage 3 packing · emails');
 CINE3.scene.shots.forEach(sh=>(sh.lines||[]).forEach(l=>add(l.en?l.who:'narrator',l.t[0],'cine-chain3','Scene · chain3')));
 try{const N=narrationTexts3();N.en.forEach(t=>add('narrator',t,'chain03-narr-en','Chain · stage 3 packing · tutorials (English)'))}catch(e){console.warn(e)}
 Object.values(GLOSS3).forEach(g=>add('juan',g[1],'glossary','Glossary examples'));
 /* stage 4 · documents */
 LESSONS4.forEach((l,i)=>add('juan',l.phrase,`chain04-${i}`,`Chain · stage 4 documents · ${l.t[0]}`));
 [...Object.values(TIPS4),...Object.values(CALL4)].forEach(t=>add('juan',t[0].replace(/<[^>]+>/g,''),'chain04-tips','Chain · stage 4 documents · Juan'));
 for(const c of [tourCase4(),demoCase4()]){add('juan',fwdMail(c,'en').replace(/\n+/g,' '),'chain04-mail-en','Chain · stage 4 documents · emails');add('juan',agencyMail(c,'en').replace(/\n+/g,' '),'chain04-mail-en','Chain · stage 4 documents · emails')}
 CINE4.scene.shots.forEach(sh=>(sh.lines||[]).forEach(l=>add(l.en?l.who:'narrator',l.t[0],'cine-chain4','Scene · chain4')));
 try{const N=narrationTexts4();N.en.forEach(t=>add('narrator',t,'chain04-narr-en','Chain · stage 4 documents · tutorials (English)'))}catch(e){console.warn(e)}
 Object.values(GLOSS4).forEach(g=>add('juan',g[1],'glossary','Glossary examples'));
 /* stage 5 · booking */
 LESSONS5.forEach((l,i)=>add('juan',l.phrase,`chain05-${i}`,`Chain · stage 5 booking · ${l.t[0]}`));
 [...Object.values(TIPS5),...Object.values(CALL5)].forEach(t=>add('juan',t[0].replace(/<[^>]+>/g,''),'chain05-tips','Chain · stage 5 booking · Juan'));
 for(const c of [tourCase5(),demoCase5()]){add('juan',handoverMail(c,'en').replace(/\n+/g,' '),'chain05-mail-en','Chain · stage 5 booking · emails');add('juan',fwdOptionsMail(c,'en').replace(/\n+/g,' '),'chain05-mail-en','Chain · stage 5 booking · emails')}
 CINE5.scene.shots.forEach(sh=>(sh.lines||[]).forEach(l=>add(l.en?l.who:'narrator',l.t[0],'cine-chain5','Scene · chain5')));
 try{const N=narrationTexts5();N.en.forEach(t=>add('narrator',t,'chain05-narr-en','Chain · stage 5 booking · tutorials (English)'))}catch(e){console.warn(e)}
 Object.values(GLOSS5).forEach(g=>add('juan',g[1],'glossary','Glossary examples'));
 /* stage 6 · customs */
 LESSONS6.forEach((l,i)=>add('juan',l.phrase,`chain06-${i}`,`Chain · stage 6 customs · ${l.t[0]}`));
 [...Object.values(TIPS6),...Object.values(CALL6)].forEach(t=>add('juan',t[0].replace(/<[^>]+>/g,''),'chain06-tips','Chain · stage 6 customs · Juan'));
 for(const c of [tourCase6(),demoCase6()]){add('juan',handoverMail6(c,'en').replace(/\n+/g,' '),'chain06-mail-en','Chain · stage 6 customs · emails');add('juan',fwdMail6(c,'en').replace(/\n+/g,' '),'chain06-mail-en','Chain · stage 6 customs · emails');if(c.seeds.gross&&c.seeds.gross.k==='ticket')add('juan',ticketMail6(c,'en',c.seeds.gross.v).replace(/\n+/g,' '),'chain06-mail-en','Chain · stage 6 customs · emails')}
 CINE6.scene.shots.forEach(sh=>(sh.lines||[]).forEach(l=>add(l.en?l.who:'narrator',l.t[0],'cine-chain6','Scene · chain6')));
 try{const N=narrationTexts6();N.en.forEach(t=>add('narrator',t,'chain06-narr-en','Chain · stage 6 customs · tutorials (English)'))}catch(e){console.warn(e)}
 Object.values(GLOSS6).forEach(g=>add('juan',g[1],'glossary','Glossary examples'));
 return out}
const FIXED=['This is the ORDER SUMMARY.','It is the truth: it is always right.','Now the PACKING LIST.',"There's the error!",'Tap that value to flag it in red.','Good!','Flag the total too.',
 'You found the problems. Now drag the red REJECTED stamp onto any paper (or tap it, then tap a paper). With errors, never approve.',
 'Could you please confirm with the airline?','Could you please correct the packing list before the truck leaves?','Kindly ask the agent to amend it.','Kindly ask the cargo agent to correct it before check-in.',
 'Kindly ask the customs agency to correct it before filing.','Please correct it so all documents match.','Please correct the amount.','Please correct the number of pieces.','Please update the invoice.',
 'The invoice is CIP but shows no insurance.','This is urgent: please correct it before booking is confirmed.','Under CIP we must cover at least 110% of the value.',
 'Please keep the boxes at 2-4 °C until pickup.','Kind regards,','Please book air freight for this shipment:','Thank you,',
 'All documents use the same figures. Which one do you trust?','This is the voice volume.'];
