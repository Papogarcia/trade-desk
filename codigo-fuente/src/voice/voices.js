/* Fase 5: voces de los personajes.
   - Cada personaje tiene una voz propia y constante: se elige una vez entre las voces en inglés del
     dispositivo y se guarda (G.voiceFor), así suena igual en cada sesión. Juan: voz masculina, cálida y clara.
   - Si existe un audio grabado con Kokoro para esa frase (public/voice/manifest.json), se usa ese audio.
     Si no (frases con las cifras de cada caso), se genera en el propio navegador con el mismo modelo y la
     misma voz (voice/neural.js). La voz del dispositivo queda solo como último respaldo. El navegador nunca
     llama a un servicio de voz ni guarda claves.
   - Se lee frase por frase: así el panel puede resaltar la frase actual, repetirla y bajar la velocidad. */
import {store} from '../core/store.js';
import {emit} from '../core/events.js';
import {pronounce,sentences,voiceId,stripName} from './pronounce.js';

export const PROFILES={
 juan:{name:['Juan','Juan'],gender:'m',pitch:.94,rate:.96,prefer:/\b(guy|andrew|brian|christopher|eric|davis|daniel|aaron|ryan|tom|google us english)\b/i},
 interviewer:{name:['Interviewer','Entrevistadora'],gender:'f',pitch:1.02,rate:1,prefer:/\b(aria|jenny|michelle|samantha|ava|allison|emma|google uk english female)\b/i},
 airline:{name:['Airline agent','Agente de la aerolínea'],gender:'f',pitch:1.06,rate:1.03,prefer:/\b(serena|karen|moira|zoe|susan|libby|sonia)\b/i},
 exporter:{name:['Exporter','Exportador'],gender:'m',pitch:1,rate:1.02,prefer:/\b(roger|steffan|george|oliver|fred|arthur)\b/i},
 narrator:{name:['Narrator','Narrador'],gender:'f',pitch:1,rate:.98,prefer:/\b(jenny|aria|samantha|ava|emma)\b/i}
};
const MALE=/\b(guy|andrew|brian|christopher|eric|davis|daniel|aaron|ryan|tom|alex|fred|george|oliver|roger|steffan|arthur|david|mark|james|male)\b/i;
const FEMALE=/\b(aria|jenny|michelle|samantha|ava|allison|emma|serena|karen|moira|zoe|susan|libby|sonia|victoria|female|kate|hazel)\b/i;
const BAD=/compact|espeak|novelty|albert|bad news|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|junior|ralph|superstar|wobble|grandma|grandpa|rocko|shelley|reed|sandy|eddy|flo/i;

/* Only real English voices. A voice whose name says it is Spanish (some devices list Spanish voices
   with an English code, or "multilingual" Spanish voices) is left out, because it reads English with a
   Spanish accent. */
const SPANISH=/spanish|espa[ñn]ol|castilian|catal|mexic|colomb|argentin|latin|\b(es|spa)[-_]|helena|laura|pablo|sabina|raul|paulina|monica|m[oó]nica|jorge|dalia|elvira|alvaro|ximena|gonzalo|salome|lupe|penelope|miguel|conchita|enrique|lucia|sergio/i;
const isEnglish=v=>/^en([-_]|$)/i.test(v.lang||'')&&!SPANISH.test(v.name||'');
let VOICES=[],ALL=0;
function load(){try{const all=speechSynthesis.getVoices();ALL=all.length;VOICES=all.filter(isEnglish)}catch(_){VOICES=[]}}
if(typeof speechSynthesis!=='undefined'){load();speechSynthesis.addEventListener?.('voiceschanged',load)}
/* Chrome and Safari load the voice list a moment after the page opens: wait for it (at most 1.5 s),
   so the first sentence is not read by the default (Spanish) voice. */
let readyP=null;
function voicesReady(){if(typeof speechSynthesis==='undefined')return Promise.resolve();if(VOICES.length)return Promise.resolve();
 if(!readyP)readyP=new Promise(res=>{let n=0;const tick=()=>{load();if(VOICES.length||ALL&&n>3||n++>15){res();return}setTimeout(tick,100)};tick()});return readyP}
const bcp=l=>String(l||'en-US').replace('_','-');
function score(v,p){let s=0;const n=v.name;if(/natural|neural|premium|enhanced|online/i.test(n))s+=100;if(p.prefer.test(n))s+=70;
 if(p.gender==='m'&&MALE.test(n))s+=40;if(p.gender==='f'&&FEMALE.test(n))s+=40;if(p.gender==='m'&&FEMALE.test(n))s-=60;if(p.gender==='f'&&MALE.test(n))s-=60;
 if(/en[-_]US/i.test(v.lang))s+=15;else if(/en[-_](GB|AU|CA|IE)/i.test(v.lang))s+=8;else s-=40;if(/google (us|uk) english/i.test(n))s+=60;if(BAD.test(n))s-=120;if(navigator.onLine===false&&v.localService===false)s-=500;return s}
/* the voice of a character: the saved one if the device still has it, otherwise the best match, saved for next time */
export function voiceFor(who){if(!VOICES.length)load();const p=PROFILES[who]||PROFILES.juan;store.G.voiceFor=store.G.voiceFor||{};
 const saved=store.G.voiceFor[who],hit=saved&&VOICES.find(v=>v.name===saved);if(hit)return hit;if(saved)delete store.G.voiceFor[who];
 if(who==='juan'&&store.G.voice){const g=VOICES.find(v=>v.name===store.G.voice);if(g)return g}
 const taken=new Set(Object.entries(store.G.voiceFor).filter(([k])=>k!==who).map(([,n])=>n));
 const best=VOICES.slice().sort((a,b)=>(score(b,p)-(taken.has(b.name)?30:0))-(score(a,p)-(taken.has(a.name)?30:0)))[0]||null;
 if(best)store.G.voiceFor[who]=best.name;return best}

/* ---- pregenerated neural audio ---- */
let MANIFEST=null,manifestP=null;
export function loadManifest(){if(manifestP)return manifestP;manifestP=fetch('voice/manifest.json').then(r=>r.ok?r.json():{entries:[]}).catch(()=>({entries:[]})).then(m=>{MANIFEST={...m,byId:Object.fromEntries((m.entries||[]).map(e=>[e.id,e]))};return MANIFEST});return manifestP}
/* the recorded audio of a sentence: quotes and the player's name are taken out before looking it up */
const clean=s=>String(s).trim().replace(/^["“”]+|["“”]+$/g,'').trim();
const audioFor=(who,s)=>{if(!MANIFEST)return null;const name=store.S&&store.S.name;
 for(const k of [clean(s),clean(stripName(clean(s),name))]){const e=MANIFEST.byId[voiceId(who,k)];if(e&&e.file)return e}return null};
export const hasAudio=(who,s)=>!!audioFor(who,s);

/* ---- playback ---- */
let Q=null; /* {who,parts,i,audio,last} */
export const isSlow=()=>!!store.G.vslow;
export function setSlow(on){store.G.vslow=!!on}
/* One shared audio element. Phones (Safari above all) only let a page play sound that starts during a
   tap; the first tap anywhere "unlocks" this element, and from then on it can play the recordings. */
const PLAYER=typeof Audio!=='undefined'?new Audio():null;let unlocked=false;
const SILENT='data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
function unlock(){if(unlocked||!PLAYER)return;unlocked=true;try{PLAYER.muted=true;PLAYER.src=SILENT;const p=PLAYER.play();if(p&&p.then)p.then(()=>{PLAYER.pause();PLAYER.muted=false}).catch(()=>{PLAYER.muted=false;unlocked=false})}catch(_){unlocked=false}}
if(typeof document!=='undefined'){['pointerdown','keydown','touchend'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));loadManifest()}
/* explicit: the player pressed a Listen button. Then the sentence always sounds: the recording if there is
   one, otherwise an English voice of the device, even with game sounds muted (the voice has its own volume). */
export function say(who,text,{explicit=false}={}){stop(true);if(!text)return;who=PROFILES[who]?who:'juan';
 const parts=sentences(text);Q={who,parts,i:0,text,explicit};emit('voice:start',{who,parts});
 /* play right away when the list of recordings is already loaded (keeps the tap's permission to play sound) */
 if(MANIFEST){playPart();return}
 loadManifest().finally(()=>{if(Q&&Q.text===text)playPart()})}
/* repeat the whole text, or only sentence i */
export function repeat(i){const last=Q||lastSaid;if(!last)return;const {who,text}=last;stop(true);
 if(i!=null){const parts=sentences(text);Q={who,parts,i,text,only:i};emit('voice:start',{who,parts});playPart()}else say(who,text)}
let lastSaid=null;
function playPart(){if(!Q)return;if(Q.i>=Q.parts.length||(Q.only!=null&&Q.i>Q.only)){finish();return}
 const {who,explicit}=Q,s=Q.parts[Q.i],slow=isSlow(),vol=(store.G.mute&&!explicit)?0:Math.min(1,(store.G.volV??1)*(store.G.volAll??1));
 emit('voice:sentence',{who,i:Q.i,text:s});
 const tok=Q,next=()=>{if(Q!==tok)return;Q.i++;playPart()};
 const device=()=>{if(Q!==tok)return;if(explicit||store.G.deviceVoice){voicesReady().then(()=>{if(Q===tok)tts(s,who,slow,vol,next)});return}Q.silentT=setTimeout(next,Math.min(5000,900+s.length*55))};
 const play=(src,onFail)=>{const el=PLAYER;try{el.pause()}catch(_){}el.muted=false;el.src=src;el.volume=vol;el.playbackRate=(slow?.8:1)*(store.G.vrate||1);el.preservesPitch=true;Q.audio=el;
  el.onended=()=>{el.onended=null;el.onerror=null;next()};el.onerror=()=>{el.onended=null;el.onerror=null;onFail()};
  const pr=el.play();if(pr&&pr.catch)pr.catch(()=>{el.onended=null;el.onerror=null;onFail()})};
 const a=audioFor(who,s);
 if(a&&PLAYER){play(a.file,device);return}
 /* no recording (a sentence with this case's own figures): the same Kokoro voice, made on this device.
    While it plays, the next sentence without a recording is already being made. */
 if(explicit&&PLAYER&&!store.G.deviceVoice&&neuralOK){const nx=Q.parts.slice(Q.i+1).find(x=>!audioFor(who,x));
  made(who,s).then(url=>{if(Q!==tok)return;if(nx)made(who,nx).catch(()=>{});play(url,device)}).catch(()=>{neuralOK=false;device()});return}
 device()}
/* ---- Kokoro in the browser (voice/neural.js, loaded only when it is needed) ---- */
let neuralOK=typeof WebAssembly!=='undefined',NEU=null;const MADE=new Map();
const neural=()=>NEU||(NEU=import('./neural.js').then(async m=>{if(!(await m.isStored()))emit('voice:loading',{p:0,mb:m.MODEL_MB});
 await m.loadModel(p=>emit('voice:loading',{p,mb:m.MODEL_MB}));emit('voice:loaded',{});return m}).catch(e=>{NEU=null;emit('voice:loaded',{failed:true});throw e}));
function made(who,s){const k=who+'|'+s;if(!MADE.has(k)){if(MADE.size>60)MADE.clear();
  MADE.set(k,neural().then(async m=>URL.createObjectURL(m.wav(await m.synth(who,s)))).catch(e=>{MADE.delete(k);throw e}))}return MADE.get(k)}
/* downloads the voice model ahead of time (Settings › Audio): {ok} */
export async function prepareNeural(){try{await neural();return {ok:true}}catch(_){return {ok:false}}}
export async function neuralStored(){try{const m=await import('./neural.js');return await m.isStored()}catch(_){return false}}
function tts(s,who,slow,vol,next){if(typeof speechSynthesis==='undefined'){setTimeout(next,Math.min(4000,s.length*60));return}
 const p=PROFILES[who]||PROFILES.juan,v=voiceFor(who),u=new SpeechSynthesisUtterance(pronounce(s));
 u.lang=bcp(v&&v.lang);if(v)try{u.voice=v}catch(_){}
 if(!v)noEnglishVoice();u.rate=(store.G.vrate||1)*p.rate*(slow?.78:1);u.pitch=p.pitch;u.volume=vol;
 let done=false;const fin=()=>{if(done)return;done=true;next()};u.onend=fin;u.onerror=fin;
 /* some browsers never fire onend: a generous safety timer keeps the queue moving */
 setTimeout(fin,Math.max(2500,s.length*120*(slow?1.3:1)));speechSynthesis.speak(u)}
/* no English voice on this device: say it once, with how to install one */
let warned=false;
function noEnglishVoice(){load();if(warned||!ALL||store.G.voiceWarned)return;warned=true;store.G.voiceWarned=true;emit('voice:missing',{});
 import('../ui/fx.js').then(m=>m.toast&&m.toast(store.G.lang==='en'?'This device has no English voice installed, so it may sound Spanish. Open Volume › Voices to see how to install one.':'Este dispositivo no tiene una voz en inglés instalada; por eso puede sonar con acento. En Configuración › Voces te explicamos cómo instalar una.')).catch(()=>{})}
export const englishVoices=()=>{load();return VOICES.slice()};
function finish(){if(!Q)return;lastSaid={who:Q.who,text:Q.text};const who=Q.who;Q=null;emit('voice:end',{who})}
export function stop(silent){if(Q){clearTimeout(Q.silentT);lastSaid={who:Q.who,text:Q.text};if(Q.audio){try{Q.audio.onended=null;Q.audio.onerror=null;Q.audio.pause()}catch(_){}}}try{speechSynthesis.cancel()}catch(_){}const was=!!Q;Q=null;if(was&&!silent)emit('voice:end',{})}
export const speaking=()=>!!Q;

/* used by the cinematics */
export function speakLine(who,text){say(who,text)}
export function stopVoice(){stop()}

/* ---- offline packs: the audio of one lesson (or scene) downloaded on demand ---- */
export async function packs(){const m=await loadManifest(),by={};for(const e of m.entries||[]){const k=e.pack||'misc';(by[k]=by[k]||{id:k,title:e.packTitle||k,total:0,ready:0,files:[]}).total++;if(e.file){by[k].ready++;by[k].files.push(e.file)}}return Object.values(by)}
export async function packStatus(id){if(typeof caches==='undefined')return {cached:0};const c=await caches.open('td-voice-'+id),keys=await c.keys();return {cached:keys.length}}
export async function downloadPack(id){const p=(await packs()).find(x=>x.id===id);if(!p||!p.files.length)return {ok:false,reason:'none'};const c=await caches.open('td-voice-'+id);await c.addAll(p.files);return {ok:true,count:p.files.length}}
export async function removePack(id){if(typeof caches!=='undefined')await caches.delete('td-voice-'+id)}
