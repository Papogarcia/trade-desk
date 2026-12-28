/* main.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './core/store.js';
import './ui/theme.js';
import './ui/keys.js';
import {render} from './ui/router.js';
import {startRenderer} from './scene/renderer.js';
import './audio/cues.js';
import './voice/panel.js';
import './core/util.js';
import './core/settings.js';
import './i18n/i18n.js';
import './scene/sprites.js';
import './audio/audio.js';
import './data/trade.js';
import './core/state.js';
import './ui/router.js';
import './core/progress.js';
import './ui/fx.js';
import './core/cases.js';
import './scene/scene.js';
import './scene/hd.js';
import './scene/level1.js';
import './scene/level2.js';
import './ui/header.js';
import './ui/views/title.js';
import './ui/views/home.js';
import './ui/views/interview.js';
import './core/day.js';
import './ui/documents.js';
import './ui/views/shift.js';
import './core/rules.js';
import './ui/views/feedback.js';
import './core/economy.js';
import './ui/views/endday.js';
import './ui/views/story.js';
import './ui/views/guide.js';
import './ui/calculator.js';
import './core/bookings.js';
import './ui/views/ops.js';
import './data/lessons2.js';
import './ui/modals.js';
import './ui/views/shop.js';
import './ui/views/rewards.js';
import './core/savecodes.js';
import './ui/views/save.js';
import './core/codes.js';
import './ui/views/codes.js';
import './ui/views/review.js';
import './voice/speech.js';
import './ui/tutorial.js';
import './ui/help.js';
import './ui/volume.js';
import './core/mood.js';
import './scene/portraits.js';
import './ui/desk.js';
import './ui/seeScene.js';
import './scene/items.js';
import './scene/booth.js';
import './ui/corkboard.js';
if(import.meta.env.VITE_TEST_HOOK)import('./testing/hook.js'); /* sin await: un await aquí bloquea el arranque */
/* ================= boot ================= */
document.documentElement.lang=store.G.lang;
export function snap(){window.claude?.hot?.snapshot?.(()=>({view:['shift','endday','lesson','ending','story','review'].includes(store.view)?'home':store.view,active:store.G.active,pressed:store.pressed}))}
export const start=d=>{if(d&&d.view&&d.view!=='title'&&store.G.slots[d.active]){store.G.active=d.active;store.S=store.G.slots[store.G.active];store.pressed=true;store.view=['slots','newgame','credits'].includes(d.view)?d.view:d.view}
 if(store.view!=='title'&&!store.S&&!['slots','newgame','credits'].includes(store.view))store.view='title';render()};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
/* Phaser se carga después del primer dibujo, para no demorar el arranque */
setTimeout(()=>{startRenderer()},300);
/* the English voices download quietly in the background after the game opens (see voice/voices.js) */
if(import.meta.env.MODE!=='test')setTimeout(()=>{const go=()=>import('./voice/voices.js').then(m=>m.prefetchAll()).catch(()=>{});'requestIdleCallback' in window?requestIdleCallback(go,{timeout:8000}):go()},12000);
/* ?demo=1 opens the 5-minute demonstration directly */
if(/[?&]demo=1\b/.test(location.search))setTimeout(()=>import('./ui/demo.js').then(m=>m.startDemo()),400);
