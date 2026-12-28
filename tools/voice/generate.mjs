/* Genera los audios neuronales que faltan (o los de frases que cambiaron) a partir de public/voice/manifest.json.
   Se corre en el computador de quien mantiene el juego, nunca en el navegador: la clave del proveedor se lee
   de una variable de entorno y no se guarda en el repositorio ni en el juego.
   Por defecto NO llama a ningún servicio: solo muestra qué generaría (modo de prueba). Para generar de verdad:
     VOICE_PROVIDER=azure AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=eastus node tools/voice/generate.mjs --run
   Proveedores preparados (sin probar todavía, porque aún no se ha elegido ni contratado ninguno): azure, google, elevenlabs.
   Los adaptadores siguen la documentación pública de cada servicio; antes de usarlos hay que revisarlos con la cuenta real. */
import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../..'),mf=path.join(root,'public/voice/manifest.json');
const RUN=process.argv.includes('--run'),PROVIDER=process.env.VOICE_PROVIDER||'';
/* one voice per character and provider; Juan: warm, professional and clear */
const VOICES={
 azure:{juan:'en-US-AndrewNeural',interviewer:'en-US-AvaNeural',airline:'en-US-EmmaNeural',exporter:'en-GB-RyanNeural',narrator:'en-US-AriaNeural'},
 google:{juan:'en-US-Neural2-D',interviewer:'en-US-Neural2-F',airline:'en-US-Neural2-H',exporter:'en-GB-Neural2-B',narrator:'en-US-Neural2-C'},
 elevenlabs:{juan:process.env.ELEVEN_VOICE_JUAN,interviewer:process.env.ELEVEN_VOICE_INTERVIEWER,airline:process.env.ELEVEN_VOICE_AIRLINE,exporter:process.env.ELEVEN_VOICE_EXPORTER,narrator:process.env.ELEVEN_VOICE_NARRATOR}
};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ADAPTERS={
 async azure(text,voice,slow){const key=process.env.AZURE_SPEECH_KEY,region=process.env.AZURE_SPEECH_REGION;if(!key||!region)throw new Error('Falta AZURE_SPEECH_KEY o AZURE_SPEECH_REGION');
  const ssml=`<speak version="1.0" xml:lang="en-US"><voice name="${voice}"><prosody rate="${slow?'-20%':'0%'}">${esc(text)}</prosody></voice></speak>`;
  const r=await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`,{method:'POST',headers:{'Ocp-Apim-Subscription-Key':key,'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3'},body:ssml});
  if(!r.ok)throw new Error('Azure '+r.status);return Buffer.from(await r.arrayBuffer())},
 async google(text,voice,slow){const key=process.env.GOOGLE_TTS_KEY;if(!key)throw new Error('Falta GOOGLE_TTS_KEY');
  const r=await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${key}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({input:{text},voice:{languageCode:voice.slice(0,5),name:voice},audioConfig:{audioEncoding:'MP3',speakingRate:slow?.8:1}})});
  if(!r.ok)throw new Error('Google '+r.status);return Buffer.from((await r.json()).audioContent,'base64')},
 async elevenlabs(text,voice){const key=process.env.ELEVENLABS_API_KEY;if(!key||!voice)throw new Error('Falta ELEVENLABS_API_KEY o la voz del personaje');
  const r=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`,{method:'POST',headers:{'xi-api-key':key,'Content-Type':'application/json'},body:JSON.stringify({text,model_id:process.env.ELEVEN_MODEL||'eleven_multilingual_v2'})});
  if(!r.ok)throw new Error('ElevenLabs '+r.status);return Buffer.from(await r.arrayBuffer())}
};
/* MP3 length from the frame headers (CBR files from these services), so the manifest can show durations */
function mp3Seconds(buf){let i=0,frames=0,samples=0,rate=0;if(buf.slice(0,3).toString()==='ID3'){const sz=(buf[6]<<21)|(buf[7]<<14)|(buf[8]<<7)|buf[9];i=10+sz}
 const BR=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],SR={3:[44100,48000,32000],2:[22050,24000,16000],0:[11025,12000,8000]};
 while(i+4<buf.length){if(buf[i]!==0xff||(buf[i+1]&0xe0)!==0xe0){i++;continue}const ver=(buf[i+1]>>3)&3,br=BR[(buf[i+2]>>4)&15],sr=(SR[ver]||[])[(buf[i+2]>>2)&3],pad=(buf[i+2]>>1)&1;if(!br||!sr){i++;continue}
  const spf=ver===3?1152:576,len=Math.floor((ver===3?144:72)*br*1000/sr)+pad;frames++;samples+=spf;rate=sr;i+=len}return rate?+(samples/rate).toFixed(2):null}
const m=JSON.parse(fs.readFileSync(mf,'utf8'));const todo=m.entries.filter(e=>!e.file||!fs.existsSync(path.join(root,'public',e.file)));
console.log(`${m.entries.length} frases; ${todo.length} sin audio.`);
if(!RUN){console.log('Modo de prueba: no se llamó a ningún servicio. Paquetes pendientes:');const by={};todo.forEach(e=>by[e.pack]=(by[e.pack]||0)+1);console.table(by);process.exit(0)}
if(!ADAPTERS[PROVIDER])throw new Error('VOICE_PROVIDER debe ser azure, google o elevenlabs');
let n=0;for(const e of todo){const voice=VOICES[PROVIDER][e.who]||VOICES[PROVIDER].juan,rel=`voice/${e.pack}/${e.id}.mp3`,dst=path.join(root,'public',rel);
 const buf=await ADAPTERS[PROVIDER](e.text,voice,false);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,buf);Object.assign(e,{file:rel,dur:mp3Seconds(buf),provider:PROVIDER,voice});
 if(++n%20===0){fs.writeFileSync(mf,JSON.stringify(m,null,1));console.log(n,'listos')}}
fs.writeFileSync(mf,JSON.stringify(m,null,1));console.log(`Listo: ${n} audios nuevos.`);
