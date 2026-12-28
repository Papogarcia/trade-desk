/* Gancho para las pruebas automáticas. Solo entra en el build de pruebas
   (npm run build:test, con VITE_TEST_HOOK=1); el build normal no lo incluye. */
import {store} from '../core/store.js';
import {expected2,perfect2,grade2} from '../chain/stage02/grade.js';
import {expected3,perfect3,grade3} from '../chain/stage03/grade.js';
import {expected4,perfect4,grade4} from '../chain/stage04/grade.js';
import {expected5,perfect5,grade5} from '../chain/stage05/grade.js';
import {expected6,perfect6,grade6} from '../chain/stage06/grade.js';
import {blank,fixSlot,save,saveG} from '../core/state.js';
import {newDay,quotaFor} from '../core/day.js';
import {makeCase,genCase} from '../core/cases.js';
import {genBooking,flightIssues,confirmBooking,gradeBooking} from '../core/bookings.js';
import {decide,gradeCase} from '../core/rules.js';
import {endDay,applyBills,settleNight} from '../core/economy.js';
import {SCHEMA_VERSION,migrateSlot} from '../core/save/schema.js';
import {encodeSave,decodeSave} from '../core/savecodes.js';
import {rankOf} from '../core/progress.js';
import {pNum} from '../core/util.js';
import {EVENTS,BILL} from '../data/trade.js';
import {go,render} from '../ui/router.js';
import {drawScene} from '../scene/scene.js';
import {phaserState} from '../scene/renderer.js';
import {playCinematic,cinematicIds,cinematicPlaying} from '../cinematics/player.js';
import {CINE} from '../cinematics/scenes.js';
import {collectVoiceTexts} from '../voice/catalog.js';
import * as voices from '../voice/voices.js';
import {pronounce,sentences} from '../voice/pronounce.js';
import {pickCue,styleFor,currentCue} from '../audio/cues.js';
import {lastVary,isDucked,ambientOn,SFX} from '../audio/sfx.js';
import {A} from '../audio/audio.js';
import {startDemo,exitDemo,demoOn} from '../ui/demo.js';
import {summarize} from '../platform/summary.js';
import {REVIEW} from '../ui/views/review.js';
import {LESSONS} from '../data/trade.js';
import {LESSONS2} from '../data/lessons2.js';
import {quadOf as quadOf00,expected00,perfect00,grade00} from '../chain/stage00/grade.js';
/* tests go fast through the pauses made for people, unless a test asks for the real ones (window.__REALPACE) */
if(!window.__REALPACE){store.TOUR_WAIT={settle:120,look:350};store.CINE_PACE={type:25,read:75,min:3500,hold:1,guard:0}}
/* tests draw the plain pictures (no graphics card there), unless a test asks for the light (window.__LUX) */
store.NOLUX=!window.__LUX;
window.__td={
 get S(){return store.S},set S(v){store.S=v},get G(){return store.G},set G(v){store.G=v},get view(){return store.view},setView(v){store.view=v},
 chainState:()=>store.ch,saveNow:()=>import('../core/state.js').then(m=>m.saveG()),s00:{quadOf:quadOf00,expected:expected00,perfect:perfect00,grade:grade00},s02:{expected:expected2,perfect:perfect2,grade:grade2},s03:{expected:expected3,perfect:perfect3,grade:grade3},s04:{expected:expected4,perfect:perfect4,grade:grade4},s05:{expected:expected5,perfect:perfect5,grade:grade5},s06:{expected:expected6,perfect:perfect6,grade:grade6},forceWx:v=>{store.FORCE_WX=v},setSky:v=>{store.CINE_SKY=v},blank,fixSlot,newDay,makeCase,genCase,genBooking,flightIssues,decide,confirmBooking,endDay,applyBills,encodeSave,decodeSave,
 CINE,gradeCase,gradeBooking,settleNight,SCHEMA_VERSION,migrateSlot,quotaFor,rankOf,pNum,EVENTS,BILL,go,render,save,saveG,drawAt:t=>{store.RM=true;drawScene(t)},get renderer(){return store.RENDERER},setClock(t){store.FIXED_TT=t},phaserState,playCinematic,cinematicIds,cinematicPlaying,voiceTexts:collectVoiceTexts,voices,pronounce,sentences,pickCue,styleFor,get cue(){return currentCue},lastVary,isDucked,ambientOn,SFX,A,startDemo,exitDemo,demoOn,summarize,REVIEW,lessonCounts:()=>[LESSONS.length,LESSONS2.length]
};
