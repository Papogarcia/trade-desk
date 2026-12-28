/* Arma public/voice/manifest.json con todas las frases fijas en inglés que dicen los personajes.
   Abre el build de pruebas en un navegador sin ventana, pide la lista al juego (voice/catalog.js) y la
   une con el manifiesto anterior: las frases que no cambiaron conservan su archivo y su duración.
   Uso: npm run build:test && node tools/voice/build-manifest.mjs */
import {chromium} from '@playwright/test';import {spawn} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../..'),out=path.join(root,'public/voice/manifest.json');
const old=fs.existsSync(out)?JSON.parse(fs.readFileSync(out,'utf8')):{entries:[]},byId=Object.fromEntries(old.entries.map(e=>[e.id,e]));
const srv=spawn('node',[path.join(root,'tests/serve.mjs')],{env:{...process.env,SERVE_DIR:'dist-test',PORT:'4198'},stdio:'ignore'});await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch();const p=await b.newPage();await p.goto('http://localhost:4198/index.html?test=1');await p.waitForFunction(()=>!!window.__td);
const list=await p.evaluate(()=>window.__td.voiceTexts());await b.close();srv.kill();
const entries=list.map(e=>{const prev=byId[e.id];return {...e,file:prev&&prev.file||null,dur:prev&&prev.dur||null,provider:prev&&prev.provider||null}});
const kept=entries.filter(e=>e.file).length;
fs.writeFileSync(out,JSON.stringify({version:1,updated:new Date().toISOString().slice(0,10),note:'file y dur se llenan con tools/voice/generate.mjs',entries},null,1));
console.log(`${entries.length} frases en ${new Set(entries.map(e=>e.pack)).size} paquetes; ${kept} ya tienen audio; ${entries.length-kept} pendientes.`);
