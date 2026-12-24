/* Fase 4: efectos con variación, ambiente de la caseta, lluvia, aviones y teléfono.
   Todo se sintetiza en el navegador con Web Audio: no hay archivos de audio ni material de terceros.
   Cada efecto cambia un poco en cada uso (tono, volumen, brillo y tiempos), para que no suene idéntico. */
import {store} from '../core/store.js';
import {A} from './audio.js';

/* random factor around 1: vary(.08) -> 0.92 .. 1.08. The last values are kept for the tests. */
export const lastVary=[];
export function vary(p){const v=1+(Math.random()*2-1)*p;lastVary.push(+v.toFixed(4));if(lastVary.length>40)lastVary.shift();return v}
const ok=()=>A.ok();
const now=()=>A.ctx.currentTime;

/* a filtered noise burst on the effects bus */
function burst({t=0,dur=.1,type='bandpass',f=1000,f2=null,q=1,g=.3,attack=.004,dest}){const c=A.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),v=c.createGain(),t0=now()+t;
 s.buffer=A.noise;fl.type=type;fl.frequency.setValueAtTime(f,t0);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t0+dur);fl.Q.value=q;
 v.gain.setValueAtTime(.0001,t0);v.gain.exponentialRampToValueAtTime(g,t0+attack);v.gain.exponentialRampToValueAtTime(.0001,t0+dur);
 s.connect(fl).connect(v).connect(dest||A.sfxBus);s.start(t0,Math.random()*1.5);s.stop(t0+dur+.05)}
function osc({t=0,f=440,f2=null,dur=.2,type='sine',g=.1,attack=.008,dest}){const c=A.ctx,o=c.createOscillator(),v=c.createGain(),t0=now()+t;o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
 v.gain.setValueAtTime(.0001,t0);v.gain.exponentialRampToValueAtTime(g,t0+attack);v.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(v).connect(dest||A.sfxBus);o.start(t0);o.stop(t0+dur+.05)}

export const SFX={
 /* rubber stamp: wooden thump, ink clack and a short paper slap */
 stamp(){if(!ok())return;const p=vary(.08),g=vary(.18);
  osc({f:92*p,f2:38*p,dur:.26,type:'sine',g:.65*g});
  osc({f:185*p,dur:.08,type:'triangle',g:.18*g});
  burst({dur:.05,type:'bandpass',f:1800*vary(.2),q:1.6,g:.5*g});
  burst({t:.012,dur:.16,type:'lowpass',f:520*vary(.15),g:.55*g})},
 /* paper: two or three small rustles with different brightness */
 paper(){if(!ok())return;const n=2+Math.round(Math.random());for(let i=0;i<n;i++){const f=2200*vary(.3);burst({t:i*.045*vary(.4),dur:.07+.08*Math.random(),type:'bandpass',f,f2:f*1.4,q:.8,g:.18*vary(.25)})}},
 /* desk phone: two short rings */
 phone(){if(!ok())return;const p=vary(.03);for(let r=0;r<2;r++){const t=r*.42;for(let k=0;k<6;k++){osc({t:t+k*.05,f:440*p,dur:.045,type:'square',g:.035});osc({t:t+k*.05,f:480*p,dur:.045,type:'square',g:.03})}}},
 /* cargo jet taking off far away: rising rumble that fades */
 plane(){if(!ok())return;const d=3.4*vary(.15);burst({dur:d,type:'lowpass',f:180,f2:900*vary(.2),q:.7,g:.12*vary(.2),attack:.9});burst({t:.3,dur:d*.8,type:'bandpass',f:1600,f2:3200,q:2,g:.025})},
 /* success: one of three short bright figures, slightly detuned each time */
 good(){if(!ok())return;const P=[[523,659,784,1046],[587,740,880,1175],[523,784,659,1046]][Math.floor(Math.random()*3)],p=vary(.015);P.forEach((f,i)=>osc({t:i*.068*vary(.1),f:f*p,dur:.18,type:'square',g:.045}));osc({t:.28,f:P[3]*p*2,dur:.35,type:'sine',g:.03})},
 /* mistake: a low buzz that drops, never the same */
 bad(){if(!ok())return;const p=vary(.06);osc({f:220*p,f2:120*p,dur:.36,type:'sawtooth',g:.055*vary(.15)});osc({t:.05,f:110*p,f2:70*p,dur:.3,type:'square',g:.025})},
 coin(){if(!ok())return;const p=vary(.03);osc({f:988*p,dur:.08,type:'square',g:.05});osc({t:.075,f:1319*p,dur:.3,type:'square',g:.05})}
};

/* ---- rain: a looping filtered noise whose level follows the weather of the scene ---- */
let rain=null;
/* During a cinematic the rain of the live scene is not heard: only the rain of the shot itself (the street,
   or softly through the window at home), and lower, so the dialogue is clear. */
export function setRain(level,heavy){if(!A.ctx){return}if(store.CINE_ACTIVE){level=store.CINE_RAIN<0?(level||0)*.5:(store.CINE_RAIN||0)*.5;heavy=false}const want=store.G.mute?0:Math.max(0,Math.min(1,level||0));
 if(!rain&&want>0){const c=A.ctx,s=c.createBufferSource(),hp=c.createBiquadFilter(),lp=c.createBiquadFilter(),v=c.createGain();s.buffer=A.noise;s.loop=true;hp.type='highpass';hp.frequency.value=900;lp.type='lowpass';lp.frequency.value=6000;v.gain.value=.0001;s.connect(hp).connect(lp).connect(v).connect(A.ambBus||A.sfxBus);s.start();rain={s,v,lp,lvl:0}}
 if(!rain)return;if(Math.abs(rain.lvl-want)<.02&&rain.heavy===!!heavy)return;rain.lvl=want;rain.heavy=!!heavy;
 rain.v.gain.setTargetAtTime(Math.max(.0001,want*(heavy?.09:.05)),now(),.6);rain.lp.frequency.setTargetAtTime(heavy?7500:5000,now(),.6);
 if(want===0)setTimeout(()=>{if(rain&&rain.lvl===0){try{rain.s.stop()}catch(_){}rain=null}},3000)}

/* ---- booth ambience: room tone, the airport hum and small sounds now and then ---- */
let amb=null,ambTimer=null;
export function setAmbient(on){if(!A.ctx)return;
 if(on&&!store.G.mute&&!amb){const c=A.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain(),hum=c.createOscillator(),hv=c.createGain();
  s.buffer=A.noise;s.loop=true;f.type='lowpass';f.frequency.value=260;v.gain.value=.0001;v.gain.setTargetAtTime(.04,now(),1);s.connect(f).connect(v).connect(A.ambBus||A.sfxBus);s.start();
  hum.type='sine';hum.frequency.value=55;hv.gain.value=.0001;hv.gain.setTargetAtTime(.018,now(),1.5);hum.connect(hv).connect(A.ambBus||A.sfxBus);hum.start();
  amb={s,v,hum,hv};const next=()=>{ambTimer=setTimeout(()=>{if(!amb)return;distant();next()},14000+Math.random()*22000)};next()}
 else if((!on||store.G.mute)&&amb){const a=amb;amb=null;clearTimeout(ambTimer);a.v.gain.setTargetAtTime(.0001,now(),.4);a.hv.gain.setTargetAtTime(.0001,now(),.4);setTimeout(()=>{try{a.s.stop();a.hum.stop()}catch(_){}},1500)}}
export const ambientOn=()=>!!amb;
/* far-away sounds: the PA chime, a forklift reversing or a jet */
function distant(){if(!ok())return;const k=Math.floor(Math.random()*3);
 if(k===0){[659,523,784].forEach((f,i)=>osc({t:i*.32,f,dur:.6,type:'sine',g:.022}))}
 else if(k===1){for(let i=0;i<3;i++)osc({t:i*.5,f:1150*vary(.02),dur:.22,type:'square',g:.012})}
 else SFX.plane()}

/* ---- ducking: lower the music while a character speaks ---- */
let ducked=false;
export function duck(on){if(!A.ctx||!A.musBus)return;ducked=on;const q=v=>Math.max(0,Math.min(1,v))**2*1.6,base=q(store.G.volM??.7)*(store.G.volAll??1)*(store.CINE_ACTIVE?.75:1);
 A.musBus.gain.setTargetAtTime(on?base*.3:base,now(),on?.08:.5)}
export const isDucked=()=>ducked;
