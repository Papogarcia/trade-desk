/* ui/views/rewards.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {app,esc,m0} from '../../core/util.js';
import {L,es,ix} from '../../i18n/i18n.js';
import {spr} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {BADGES,CARDS,GLOSS,RANKS} from '../../data/trade.js';
import {save} from '../../core/state.js';
import {render} from '../router.js';
import {addXP,rankOf} from '../../core/progress.js';
import {confetti} from '../fx.js';
/* ================= REWARDS & GLOSSARY ================= */
export function vRewards(){
 const r=rankOf(store.S.xp);
 app.innerHTML=`
<style>.rw{padding:30px 16px 60px}.rw h1{font-size:clamp(30px,4.5vw,44px)}.rw h2{font-size:26px;margin:28px 0 12px}
.ranks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:8px}
.rk{border-radius:6px;padding:12px;background:var(--wall)}.rk.on{background:var(--pink);color:#fff}.rk.lock{opacity:.45}
.bd{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px}
.b{background:var(--wall);border-radius:6px;padding:14px;display:flex;flex-direction:column;gap:6px}.b.lock{opacity:.5}.b button{margin-top:auto;min-height:40px}
.pc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}
.card{border-radius:6px;aspect-ratio:3/2;padding:16px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;border:4px solid #fff}
.card h3{font-size:30px}.card p{margin:0;font-size:14px;text-shadow:0 1px 2px #0006}
.card.lock{background:var(--wall)!important;color:var(--soft);border:3px dashed var(--line)}
.card .stamp{position:absolute;right:12px;top:12px;border:3px solid #fff;width:62px;height:62px;display:grid;place-items:center;font-family:'Pixelify Sans';font-size:16px;transform:rotate(-12deg)}</style>
<div class="wrap rw"><h1>${L('Rewards','Recompensas')}</h1><p class="muted">${L('Ranks come with XP. Badges and postcards pay a bonus when you claim them.','Los rangos llegan con XP. Las insignias y postales dan un bono al reclamarlas.')}</p>
 <h2>${L('Career path','Carrera')}</h2><div class="ranks">${RANKS.map((k,i)=>`<div class="rk ${i===r?'on':i>r?'lock':''}"><b class="px">${esc(k[1])}</b><br><span class="small">${m0(k[0])} XP</span></div>`).join('')}</div>
 <h2>${L('Badges','Insignias')}</h2><div class="bd">${BADGES.map(b=>{const got=store.S.badges.includes(b.id),cl=store.S.claimed.includes(b.id);return `<div class="b ${got?'':'lock'}">
  ${spr(["..gggg..",".gyyyyg.","gyyrryyg","gyrrrryg","gyrrrryg","gyyrryyg",".gyyyyg.","..gggg.."],{g:got?'#f2b84b':'#777',y:got?'#e0577a':'#555',r:got?'#fff':'#999'},6)}
  <b class="px" style="font-size:19px">${esc(b.n[ix()])}</b><span class="small muted">${esc(b.d[ix()])}</span>
  ${got&&!cl?`<button class="btn" data-cb="${b.id}">${L('Claim','Reclamar')} +${b.xp} XP</button>`:got?`<span class="small" style="color:var(--ok);font-weight:700">${L('Claimed','Reclamada')}</span>`:`<span class="small muted">${L('Locked','Bloqueada')}</span>`}</div>`}).join('')}</div>
 <h2>${L('Postcards','Postales')}</h2>
 <div class="pc">${CARDS.map(k=>{const got=store.S.cards.includes(k.code),cl=store.S.cardsClaimed.includes(k.code);
  return got&&cl?`<div class="card" style="background:linear-gradient(135deg,${k.g[0]},${k.g[1]})"><span class="stamp">${k.code}</span><h3>${esc(k.c)}</h3><p>${esc(k.f[ix()])}</p></div>`
  :got?`<div class="card" style="background:linear-gradient(135deg,${k.g[0]},${k.g[1]})"><span class="stamp">?</span><h3>${L('New postcard','Postal nueva')}</h3><button class="btn2" data-cc="${k.code}">${L('Claim','Reclamar')} +20 XP</button></div>`
  :`<div class="card lock"><h3>???</h3><p>${L('Finish another day to unlock.','Termina otro día para desbloquearla.')}</p></div>`}).join('')}</div></div>`;
 app.querySelectorAll('[data-cb]').forEach(b=>b.onclick=()=>{const id=b.dataset.cb;store.S.claimed.push(id);addXP(BADGES.find(x=>x.id===id).xp);save();A.good();confetti();render()});
 app.querySelectorAll('[data-cc]').forEach(b=>b.onclick=()=>{store.S.cardsClaimed.push(b.dataset.cc);addXP(20);save();A.good();confetti();render()});
}
export function vGloss(){const all=Object.keys(GLOSS);
 app.innerHTML=`<style>.gl{padding:30px 16px 60px}.gl h1{font-size:clamp(30px,4.5vw,44px)}
.gg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:10px;margin-top:18px}
.w{background:var(--paper);color:#2a241c;border-radius:3px;padding:14px;box-shadow:0 4px 0 #0d0c11}.w h3{font-size:20px;margin-bottom:4px}.w i{display:block;margin-top:6px;color:#b23a5a}
.w.lock{background:var(--wall);color:var(--soft);box-shadow:none}</style>
<div class="wrap gl"><h1>${L('Business English words','Palabras de inglés de negocios')}</h1><p class="muted">${store.S.gloss.length} / ${all.length} ${L('unlocked. New words appear as you train and catch errors.','desbloqueadas. Aparecen más al entrenar y encontrar errores.')}</p>
<div class="gg">${all.map(t=>store.S.gloss.includes(t)?`<div class="w"><h3>${esc(t)}</h3>${esc(GLOSS[t][es()?2:0])}<i>${esc(GLOSS[t][1])}</i></div>`:`<div class="w lock"><h3>${L('Locked word','Palabra bloqueada')}</h3><span class="small">${L('Keep playing to unlock it.','Sigue jugando para desbloquearla.')}</span></div>`).join('')}</div></div>`}
