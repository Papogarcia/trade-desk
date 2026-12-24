/* core/progress.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {L,es} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {BADGES,GLOSS,LESSONS,RANKS} from '../data/trade.js';
import {confetti,toast} from '../ui/fx.js';
export const rankOf=xp=>{let i=0;RANKS.forEach((r,k)=>{if(xp>=r[0])i=k});return i};
export function addXP(n){const b=rankOf(store.S.xp);store.S.xp+=n;const a=rankOf(store.S.xp);if(a>b)setTimeout(()=>{confetti();A.good();toast(L('Promotion! You are now ','¡Ascenso! Ahora eres ')+RANKS[a][1])},500)}
export function unlockTerms(list){list.forEach(t=>{if(GLOSS[t]&&!store.S.gloss.includes(t))store.S.gloss.push(t)})}
export function award(id){if(!store.S.badges.includes(id)){store.S.badges.push(id);const b=BADGES.find(x=>x.id===id);setTimeout(()=>{confetti();toast(L('New badge: ','Nueva insignia: ')+b.n[es()?1:0])},900)}}
export function checkBadges(){const T=k=>store.S.byType[k]||0;
 if(store.S.lessons.length>=LESSONS.length)award('onboard');if(store.S.shifts>=1)award('first');if(store.S.found>=25)award('eagle');
 if(T('incoterm')>=3)award('incoterm');if(T('charge')>=3)award('weight');if(T('dexfob')>=3)award('fob');if(T('hs')>=3)award('hs');
 if(store.S.streak>=3)award('streak3');if(store.S.streak>=7)award('streak7')}
