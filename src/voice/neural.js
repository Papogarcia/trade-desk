/* voice/neural.js — the characters' Kokoro voices, generated in the browser.
   The fixed sentences of the game are recorded MP3s (public/voice/). The sentences built from each case
   (an email with this case's flight, boxes and prices) cannot be recorded in advance, so they are made
   here, on this device, with the same open model (Kokoro-82M, Apache 2.0) and the same voices.
   - Nothing is sent anywhere: the model runs locally (onnxruntime-web, WebAssembly). No keys, no service.
   - It is downloaded only the first time one of those sentences is played (about 108 MB with the engine)
     and kept in the browser's storage, so after that it also works offline.
   - Text to phonemes uses eSpeak NG (phonemizer.js), exactly as the recorder does
     (tools/voice/kokoro_generate.py), with the same pronunciation rules (voice/pronounce.js). */
import * as ort from 'onnxruntime-web/wasm';
import wasmUrl from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
import {phonemize} from 'phonemizer';
import VOCAB from './kokoro-vocab.json';
import {pronounce} from './pronounce.js';

const BASE='voice/kokoro/',MODEL='kokoro-82m-int8.onnx',CACHE='td-kokoro-1',SR=24000;
/* the same voice, accent and speed per character as the recordings */
const VOICE={juan:['am_michael','en-us',.97],interviewer:['af_heart','en-us',1],airline:['bf_emma','en-gb',1],exporter:['bm_george','en-gb',1],narrator:['af_bella','en-us',1]};
export const MODEL_MB=Math.round((92361271+14848852)/1048576);

/* the game's address: the page's, or the one the page gives this module when it runs in its own thread
   (voice/neural.worker.js), where there is no page */
const ROOT=()=>self.__TDBASE||(typeof document!=='undefined'?document.baseURI:self.location.href);
ort.env.wasm.numThreads=1; /* threads need cross-origin isolation, which GitHub Pages does not give */

/* Where a host limits file size and file types (the test copy of the game), the model, the voices and the
   engine are shipped in pieces listed in voice/kokoro/parts.json (tools/voice/pack-neural.mjs):
   {"files":{"kokoro-82m-int8.onnx":["model-0.mp3",...],"af_bella.bin":["v-af_bella.mp3"],...},"engine":["engine-0.mp3"]} */
let PARTS=undefined;
async function parts(){if(PARTS!==undefined)return PARTS;try{const r=await fetch(new URL(BASE+'parts.json',ROOT()).href);PARTS=r.ok&&/json/i.test(r.headers.get('content-type')||'')?await r.json():null}catch(_){PARTS=null}return PARTS}
async function getPieces(list,onBytes){const bufs=[];for(const f of list)bufs.push(await getFile(f,onBytes,true));const n=bufs.reduce((a,b)=>a+b.length,0),o=new Uint8Array(n);let i=0;for(const b of bufs){o.set(b,i);i+=b.length}return o}
async function getAny(path,onBytes){const P=await parts();if(P&&P.files&&P.files[path])return getPieces(P.files[path],onBytes);return getFile(path,onBytes)}
/* a file from the browser's storage, or downloaded once (with progress) and stored */
async function getFile(path,onBytes,anyType){const url=new URL(BASE+path,ROOT()).href;let c=null;
 try{c=await caches.open(CACHE);const hit=await c.match(url);if(hit)return new Uint8Array(await hit.arrayBuffer())}catch(_){}
 const res=await fetch(url);/* never keep a page (a 404 or a fallback HTML) in place of the model */
 if(!res.ok||/text\/html/i.test(res.headers.get('content-type')||''))throw new Error('voice model '+res.status);
 const total=+res.headers.get('content-length')||0,reader=res.body&&res.body.getReader();let buf;
 if(reader){const chunks=[];let got=0;for(;;){const {done,value}=await reader.read();if(done)break;chunks.push(value);got+=value.length;onBytes&&onBytes(value.length,total)}
  buf=new Uint8Array(got);let o=0;for(const ch of chunks){buf.set(ch,o);o+=ch.length}}
 else{buf=new Uint8Array(await res.arrayBuffer());onBytes&&onBytes(buf.length,total)}
 try{c&&await c.put(url,new Response(buf,{headers:{'content-type':'application/octet-stream'}}))}catch(_){/* storage full: it still works this session */}
 return buf}

let sessionP=null;const styles={};
/* loads the model once; onProgress(0..1) while it downloads */
export function loadModel(onProgress){if(sessionP)return sessionP;let got=0;const want=92361271;
 sessionP=(async()=>{ort.env.wasm.wasmPaths={wasm:new URL(wasmUrl,ROOT()).href};const P=await parts();if(P&&P.engine){ort.env.wasm.wasmBinary=await getPieces(P.engine)}
  const b=await getAny(MODEL,n=>{got+=n;onProgress&&onProgress(Math.min(1,got/want))});return ort.InferenceSession.create(b,{executionProviders:['wasm']})})()
  .catch(e=>{sessionP=null;throw e});return sessionP}
async function styleFor(file){if(!styles[file])styles[file]=getAny(file+'.bin').then(b=>new Float32Array(b.buffer,b.byteOffset,b.byteLength/4));return styles[file]}
/* every character's voice file, so the generator also works offline afterwards */
export async function prefetchVoices(){for(const [file] of Object.values(VOICE))await styleFor(file)}
/* only download and keep the files (model, engine, voices), without starting the engine: used in the background */
export async function downloadOnly(){const P=await parts();if(P&&P.engine)await getPieces(P.engine);await getAny(MODEL);for(const [file] of Object.values(VOICE))await getAny(file+'.bin')}
export async function isStored(){try{const c=await caches.open(CACHE),P=await parts(),f=P&&P.files&&P.files[MODEL]?P.files[MODEL][P.files[MODEL].length-1]:MODEL;return !!(await c.match(new URL(BASE+f,ROOT()).href))}catch(_){return false}}
export async function forget(){try{await caches.delete(CACHE)}catch(_){}sessionP=null}

/* text to phonemes, the way phonemizer (Python) does it with preserve_punctuation and with_stress:
   each stretch between punctuation is read by eSpeak, the punctuation keeps its place and its spaces,
   and a comma or point inside a number stays part of the number (2,500 · 2.30) */
const MARKS=';:,.!?¡¿—…"«»“”(){}[]',RX=new RegExp(`(\\s*[${MARKS.replace(/[\]\\^-]/g,'\\$&')}]+\\s*)`);
export async function toPhonemes(text,lang='en-us'){
 const t=String(text).replace(/(\d)([,.])(?=\d)/g,(m,a,b)=>a+(b===','?'\u0001':'\u0002'));let out='';
 for(const p of t.split(RX)){if(!p)continue;if(RX.test(p)){out+=p.replace(/\s+/g,' ');continue}
  const s=p.trim();if(!s){out+=' ';continue}const r=await phonemize(s.replace(/\u0001/g,',').replace(/\u0002/g,'.'),lang);out+=r.join(' ').trim()}
 /* a newer eSpeak writes "oːɹ" where the recorder's writes "ɔːɹ" */
 return [...out.replace(/oːɹ/g,'ɔːɹ').replace(/\s+/g,' ').trim()].filter(ch=>ch in VOCAB).join('')}

/* one sentence in a character's voice, as 24 kHz samples */
export async function synth(who,text){const [file,lang,speed]=VOICE[who]||VOICE.juan;
 const [sess,style]=await Promise.all([loadModel(),styleFor(file)]);
 const ph=await toPhonemes(pronounce(text),lang),ids=[...ph].map(ch=>VOCAB[ch]);
 const pieces=[];/* the model takes at most 510 phonemes: longer text is cut at a space */
 for(let i=0;i<ids.length;){let j=Math.min(ids.length,i+510);if(j<ids.length){const k=ph.lastIndexOf(' ',j);if(k>i+50)j=k}pieces.push(ids.slice(i,j));i=j}
 const out=[];for(const p of pieces){if(!p.length)continue;const n=p.length,row=Math.min(n,510)-1;
  const feeds={tokens:new ort.Tensor('int64',BigInt64Array.from([0,...p,0].map(BigInt)),[1,n+2]),style:new ort.Tensor('float32',style.slice(row*256,row*256+256),[1,256]),speed:new ort.Tensor('float32',Float32Array.from([speed]),[1])};
  const r=await sess.run(feeds);out.push(r.audio.data)}
 return trim(concat(out))}
const concat=a=>{const n=a.reduce((s,x)=>s+x.length,0),o=new Float32Array(n);let i=0;for(const x of a){o.set(x,i);i+=x.length}return o};
/* silence off both ends, then a short pause, as the recordings */
function trim(s){const th=.003;let a=0,b=s.length-1;while(a<b&&Math.abs(s[a])<th)a++;while(b>a&&Math.abs(s[b])<th)b--;
 const pad=Math.round(SR*.12),o=new Float32Array(b-a+1+pad);o.set(s.subarray(a,b+1));return o}
/* 16-bit mono WAV, to play it with the same audio element as the recordings */
export function wav(s){const b=new ArrayBuffer(44+s.length*2),v=new DataView(b),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+s.length*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,SR,true);v.setUint32(28,SR*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,s.length*2,true);
 for(let i=0;i<s.length;i++){const x=Math.max(-1,Math.min(1,s[i]));v.setInt16(44+i*2,x<0?x*32768:x*32767,true)}
 return new Blob([b],{type:'audio/wav'})}
