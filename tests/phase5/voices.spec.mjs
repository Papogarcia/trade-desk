/* Fase 5: voz propia y constante por personaje, pronunciación, audio pregenerado con respaldo,
   velocidad lenta, repetir frase, panel con resaltado y paquetes sin conexión. */
import {test,expect} from '@playwright/test';import {openGame,gameWith,baseSlot,enterSlot} from '../helpers/game.mjs';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del dispositivo')});
/* a device with four English voices, and a speechSynthesis that records what it is asked to say */
const fakeVoices=()=>{const V=[{name:'Microsoft Andrew Online (Natural) - English (United States)',lang:'en-US',localService:false},{name:'Microsoft Aria Online (Natural) - English (United States)',lang:'en-US',localService:false},{name:'Google UK English Female',lang:'en-GB',localService:false},{name:'eSpeak English',lang:'en',localService:true}];
 window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};window.__said=[];speechSynthesis.getVoices=()=>V;speechSynthesis.speak=u=>{window.__said.push({t:u.text,v:u.voice&&u.voice.name,r:u.rate,p:u.pitch});setTimeout(()=>u.onend&&u.onend(),30)};speechSynthesis.cancel=()=>{}};
test('cada personaje tiene su voz y se conserva en la próxima sesión',async({page})=>{await page.addInitScript(fakeVoices);const e=await openGame(page,{storage:gameWith(baseSlot())});
 const r=await page.evaluate(()=>{const T=window.__td;return {juan:T.voices.voiceFor('juan').name,iv:T.voices.voiceFor('interviewer').name,saved:{...T.G.voiceFor}}});
 expect(r.juan).toContain('Andrew');expect(r.iv).toContain('Aria');expect(r.saved.juan).toBe(r.juan);
 await page.evaluate(()=>window.__td.saveG());await page.reload();await page.waitForFunction(()=>!!window.__td);
 expect(await page.evaluate(()=>window.__td.voices.voiceFor('juan').name)).toBe(r.juan);expect(e).toEqual([]);
});
test('pronunciación de siglas, Incoterms, cantidades, monedas y temperaturas',async({page})=>{const e=await openGame(page);
 const p=await page.evaluate(()=>{const f=window.__td.pronounce;return [f('Check the AWB and the DEX.'),f('Total USD 1,234.50 FOB Bogota'),f('Keep it at 2-4 °C.'),f('Boxes of 100 x 40 x 30 cm, 18 kg each.'),f('HS code 0603.11')]});
 expect(p[0]).toBe('Check the A W B and the D E X.');expect(p[1]).toBe('Total 1,234 dollars and 50 cents F O B Bogota');expect(p[2]).toBe('Keep it at 2 to 4 degrees Celsius.');
 expect(p[3]).toBe('Boxes of 100 by 40 by 30 centimeters, 18 kilos each.');expect(p[4]).toBe('H S code 0603.11');expect(e).toEqual([]);
});
test('si el jugador la activa, las frases sin grabación usan la voz del dispositivo, frase por frase, y la velocidad lenta',async({page})=>{await page.addInitScript(fakeVoices);const e=await openGame(page,{storage:gameWith(baseSlot(),{deviceVoice:true})});await enterSlot(page,0);
 await page.evaluate(()=>window.__td.voices.say('juan','The pallet weighs 4,321 kilos. Check the AWB of flight CC 671.'));await page.waitForFunction(()=>window.__said.length>=2);
 const normal=await page.evaluate(()=>window.__said.slice());expect(normal.map(x=>x.t)).toEqual(['The pallet weighs 4,321 kilos.','Check the A W B of flight CC 671.']);expect(normal[0].v).toContain('Andrew');
 await page.evaluate(()=>{window.__said=[];window.__td.voices.setSlow(true);window.__td.voices.say('juan','The pallet weighs 4,321 kilos.')});await page.waitForFunction(()=>window.__said.length>=1);
 const slow=await page.evaluate(()=>window.__said[0]);expect(slow.r).toBeLessThan(normal[0].r);expect(e).toEqual([]);
});
test('el panel resalta la frase que suena y permite repetir una sola frase',async({page})=>{await page.addInitScript(fakeVoices);const e=await openGame(page,{storage:gameWith(baseSlot(),{deviceVoice:true})});await enterSlot(page,0);
 await page.evaluate(()=>{window.__td.voices.say('juan','One. Two. Three.')});await expect(page.locator('#vpanel')).toHaveClass(/on/);
 await expect(page.locator('#vpTxt span')).toHaveCount(3);await page.waitForFunction(()=>window.__said.length>=3);
 await page.evaluate(()=>{window.__said=[]});await page.locator('#vpTxt span[data-i="1"]').click();await page.waitForTimeout(300);
 expect(await page.evaluate(()=>window.__said.map(x=>x.t))).toEqual(['Two.']);expect(e).toEqual([]);
});
test('el manifiesto lista las frases fijas por paquete, con el mismo id que el juego',async({page})=>{const e=await openGame(page);
 const r=await page.evaluate(async()=>{const m=await (await fetch('voice/manifest.json')).json(),live=window.__td.voiceTexts();return {n:m.entries.length,live:live.length,same:m.entries.every((x,i)=>x.id===live[i].id),packs:[...new Set(m.entries.map(x=>x.pack))].length,noVars:m.entries.every(x=>!/\{name\}/.test(x.text))}});
 expect(r.n).toBeGreaterThan(100);expect(r.n).toBe(r.live);expect(r.same).toBe(true);expect(r.packs).toBeGreaterThan(10);expect(r.noVars).toBe(true);expect(e).toEqual([]);
});
test('la ventana de volumen muestra la velocidad y el estado de los audios sin conexión',async({page})=>{const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 await page.locator('#snd').click();await expect(page.locator('#vSlowB')).toContainText('Velocidad');await expect(page.locator('#vPacks')).toContainText(/Level 1 · .*\d+\/\d+/);expect(e).toEqual([]);
});
test('nunca usa una voz española para el inglés, aunque el dispositivo la marque como inglesa',async({page})=>{
 await page.addInitScript(()=>{const V=[{name:'Microsoft Sabina - Spanish (Mexico)',lang:'en-US',localService:true},{name:'Microsoft Jorge Online (Natural) - Spanish (Mexico)',lang:'es-MX',localService:false},{name:'English United States',lang:'en_US',localService:true}];
  window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};window.__said=[];speechSynthesis.getVoices=()=>V;speechSynthesis.speak=u=>{window.__said.push({v:u.voice&&u.voice.name,l:u.lang});setTimeout(()=>u.onend&&u.onend(),30)};speechSynthesis.cancel=()=>{}});
 const e=await openGame(page,{storage:gameWith(baseSlot(),{deviceVoice:true})});
 await page.evaluate(()=>{window.__td.G.voiceFor={juan:'Microsoft Sabina - Spanish (Mexico)'};window.__td.voices.say('juan','Hello there.')});await page.waitForFunction(()=>window.__said.length>=1);
 const s=await page.evaluate(()=>window.__said[0]);expect(s.v).toBe('English United States');expect(s.l).toBe('en-US');expect(e).toEqual([]);
});
test('por defecto no usa la voz del sistema: las frases grabadas suenan con su MP3 y las demás se resaltan en silencio',async({page})=>{await page.addInitScript(fakeVoices);
 await page.addInitScript(()=>{window.__played=[];const P=HTMLMediaElement.prototype;P.play=function(){if(this.src.startsWith('data:'))return Promise.resolve();window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),20);return Promise.resolve()}});
 const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);
 const m=await page.evaluate(()=>fetch('voice/manifest.json').then(r=>r.json()));const rec=m.entries.find(x=>x.file&&x.who==='juan');test.skip(!rec,'aún no hay audios generados');
 await page.evaluate(t=>window.__td.voices.say('juan',t+' Your total is 4,321 kilos.'),rec.text);await page.waitForFunction(()=>window.__played.length>=1);await page.waitForTimeout(2500);
 const r=await page.evaluate(()=>({played:window.__played,said:window.__said}));expect(r.played[0]).toContain(rec.file);expect(r.said).toEqual([]);expect(e).toEqual([]);
});
test('el botón Escuchar siempre suena: con la grabación, aunque el juego esté en silencio',async({page})=>{await page.addInitScript(fakeVoices);
 await page.addInitScript(()=>{window.__played=[];const P=HTMLMediaElement.prototype;P.play=function(){if(this.src.startsWith('data:'))return Promise.resolve();window.__played.push({src:this.src,vol:this.volume});setTimeout(()=>this.onended&&this.onended(),20);return Promise.resolve()}});
 const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);await page.waitForTimeout(500);
 await page.evaluate(()=>{const b=document.createElement('button');b.className='say';b.dataset.say='All documents use the same figures.';b.id='tsay';document.body.appendChild(b)});
 await page.locator('#tsay').click();await page.waitForFunction(()=>window.__played.length>=1);
 const r=await page.evaluate(()=>window.__played[0]);expect(r.src).toContain('voice/');expect(r.vol).toBeGreaterThan(0);
expect(e).toEqual([]);
});
/* A sentence with this case's own figures has no recording: it is made on the device with the same Kokoro
   voice (voice/neural.js), never with the device's voice. */
test('el botón Escuchar lee las cifras de cada caso con la voz Kokoro, generada en el navegador',async({page})=>{test.setTimeout(240_000);await page.addInitScript(fakeVoices);
 await page.addInitScript(()=>{window.__lt=0;try{new PerformanceObserver(l=>{for(const x of l.getEntries())window.__lt=Math.max(window.__lt,x.duration)}).observe({type:'longtask'})}catch(_){}});
 await page.addInitScript(()=>{window.__played=[];const P=HTMLMediaElement.prototype;P.play=function(){if(this.src.startsWith('data:'))return Promise.resolve();window.__played.push({src:this.src,vol:this.volume});setTimeout(()=>this.onended&&this.onended(),20);return Promise.resolve()}});
 const e=await openGame(page,{storage:gameWith(baseSlot())});await enterSlot(page,0);await page.waitForTimeout(400);
 await page.evaluate(()=>{const b=document.createElement('button');b.className='say';b.id='tsay';b.dataset.say='Our truck will pick up the cargo at your farm Today 10:00. Kind regards,';document.body.appendChild(b)});
 await page.locator('#tsay').click();
 await expect(page.locator('#vpLoad')).toHaveClass(/on/,{timeout:10000});/* first time: the panel says the voice is being prepared */
 await page.waitForFunction(()=>window.__played.length>=2,null,{timeout:220000});
 const r=await page.evaluate(()=>({p:window.__played.map(x=>x.src),said:window.__said.length}));
 expect(r.p[0]).toMatch(/^blob:/);expect(r.p[1]).toContain('voice/');expect(r.said).toBe(0);
 /* the model stays in the browser's storage for next time */
 expect(await page.evaluate(()=>window.__td.voices.neuralStored())).toBe(true);
 /* the generator works in its own thread: preparing the voice never freezes the page (it used to block it for seconds) */
 expect(await page.evaluate(()=>performance.getEntriesByType('resource').some(x=>/neural\.worker/.test(x.name)))).toBe(true);
 expect(await page.evaluate(()=>window.__lt)).toBeLessThan(1500);expect(e).toEqual([]);
});
test('las cinemáticas tienen grabada cada frase en inglés, también «Welcome, analyst.» sin partida',async({page})=>{const e=await openGame(page);
 const miss=await page.evaluate(async()=>{const T=window.__td;await T.voices.loadManifest();const out=[];const sent=T.sentences;
  for(const [id,v] of Object.entries(T.CINE)){if(typeof v==='function')continue;for(const sh of v.shots)for(const l of (sh.lines||[]))if(l.en){const t=l.t[0].replace(/\{name\}/g,'analyst');for(const s of sent(t))if(!T.voices.hasAudio(l.who,s))out.push(s)}}return out});
 expect(miss).toEqual([]);expect(e).toEqual([]);
});
