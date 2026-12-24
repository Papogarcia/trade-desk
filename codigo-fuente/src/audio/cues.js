/* Fase 4: la música cambia con suavidad según el momento del juego.
   Momentos (cues): menu, shift (turno), tense (último minuto del turno), home, night, good, sad, fanfare.
   El cambio entre estilos es un fundido cruzado de unos 2,5 segundos (A.play).
   Si el jugador compró la radio, su emisora elegida reemplaza la música del menú, la casa y el turno. */
import {store} from '../core/store.js';
import {A} from './audio.js';
import {SFX,setAmbient,setRain,duck} from './sfx.js';
import {on} from '../core/events.js';
import {SHIFT_SECS} from '../core/settings.js';

/* the improved effects replace the original ones (after all modules have loaded: audio, header and cues import each other) */
let installed=false;
export function installSfx(){if(installed||!SFX)return;installed=true;Object.assign(A,{stamp:SFX.stamp,paper:SFX.paper,good:SFX.good,bad:SFX.bad,coin:SFX.coin,phone:SFX.phone,plane:SFX.plane,ambient:setAmbient})}
setTimeout(installSfx,0);

const STYLE={menu:'march',shift:'lofi',tense:'tense',home:'lofi',night:'night',good:'cumbia',sad:'sad',fanfare:'march'};
export let currentCue=null;
export function pickCue(){const v=store.view,S=store.S;
 if(['title','slots','newgame','credits','story'].includes(v))return 'menu';
 if(v==='ending')return S&&S.won&&!S.over?'good':'sad';
 if(v==='endday')return 'night';
 if(v==='shift'&&S&&S.cur)return (SHIFT_SECS-(S.cur.time||0))<=60?'tense':'shift';
 if(v==='home')return store.skyT>=.8||store.skyT<0?'night':'home';
 return S&&S.role==='log'?'shift':'menu'}
export function styleFor(cue){if(cue==null)return null;const S=store.S;
 if(S&&S.owned&&S.owned.includes('radio')&&['menu','home','shift','night'].includes(cue))return S.station2||STYLE[cue];
 return STYLE[cue]||'lofi'}
export function audioCue(cue){installSfx();currentCue=cue; /* the audio context starts on the first tap (A.init), as browsers require */const st=styleFor(cue);A.play(!!st&&store.G.music&&!store.G.mute,st||undefined)}

/* the home screen follows its own day and night, so check now and then */
setInterval(()=>{if(store.view==='home'&&A.ctx){const c=pickCue();if(c!==currentCue)audioCue(c)}},8000);
/* rain stops when the outdoor scene is not on screen */
on('stage:mode',({mode})=>{if(mode!=='home'&&mode!=='title')setRain(0)});
/* lower the music while someone speaks */
on('voice:start',()=>duck(true));on('voice:end',()=>duck(false));
