/* ui/router.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {stageMode} from '../scene/level2.js';
import {hud,syncAudio} from './header.js';
import {vCredits,vNew,vSlots,vTitle} from './views/title.js';
import {vHome} from './views/home.js';
import {vJobIv,vLesson,vTrain} from './views/interview.js';
import {stopTimer} from '../core/day.js';
import {vShift} from './views/shift.js';
import {vEndDay,vEnding} from './views/endday.js';
import {vStory} from './views/story.js';
import {vCinematic} from '../cinematics/player.js';
import {closeGuideDrawer,vGuide} from './views/guide.js';
import {closePhone} from './modals.js';
import {closeAll} from './overlays.js';
import {vShop} from './views/shop.js';
import {vGloss,vRewards} from './views/rewards.js';
import {vSave} from './views/save.js';
import {vCodes} from './views/codes.js';
import {vReview} from './views/review.js';
import {vHowto} from './help.js';
import {snap} from '../main.js';
import {vChain} from '../chain/view.js';
store.view='title';store.lessonIdx=0;store.timer=null;store.phoneT=null;store.pendingMsg=null;store.pressed=false; export let lessonStep=0,lessonPicked=null;

export function go(v){if(store.view==='shift'&&v!=='shift')stopTimer();const from=store.view;store.view=v;closePhone();closeGuideDrawer();closeAll(v);render();window.scrollTo(0,0);focusMain(from)}
/* after changing screen, the keyboard focus goes to the new screen (not to a button that no longer exists) */
function focusMain(from){if(store.view==='cinematic')return;setTimeout(()=>{const a=document.activeElement;if(a&&a!==document.body&&a.isConnected)return;const t=document.querySelector('#app h1,#app h2');if(t){t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}},0)}
export function render(){
 stageMode(store.view==='chain'&&(!store.ch||!store.ch.screen||store.ch.screen==='hub')?'chainhub':['title','slots','newgame','credits','story','cinematic'].includes(store.view)?'title':store.view==='home'?'home':store.view==='shift'?(store.S&&store.S.cur&&store.S.cur.kind==='log'?'shift ops':'shift'):'off');
 hud();({cinematic:vCinematic,guide:vGuide,story:vStory,title:vTitle,slots:vSlots,newgame:vNew,credits:vCredits,ending:vEnding,home:vHome,train:vTrain,lesson:vLesson,shift:vShift,endday:vEndDay,shop:vShop,rewards:vRewards,glossary:vGloss,save:vSave,codes:vCodes,review:vReview,howto:vHowto,jobiv:vJobIv,chain:vChain})[store.view]();syncAudio();snap()}
