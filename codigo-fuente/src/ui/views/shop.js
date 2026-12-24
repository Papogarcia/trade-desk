/* ui/views/shop.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {app,esc,m0} from '../../core/util.js';
import {L,ix} from '../../i18n/i18n.js';
import {sp} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {SHOP} from '../../data/trade.js';
import {save} from '../../core/state.js';
import {render} from '../router.js';
import {confetti,toast} from '../fx.js';
/* ================= SHOP ================= */
export function vShop(){
 app.innerHTML=`
<style>.sp{padding:30px 16px 60px}.sp h1{font-size:clamp(30px,4.5vw,44px)}.sp h2{font-size:26px;margin:24px 0 4px}
.items{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;margin-top:12px}
.it{background:var(--wall);border-radius:6px;padding:14px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 0 #15131b}
.it .ic{background:linear-gradient(var(--desk),var(--desk2));border-radius:4px;height:100px;display:grid;place-items:center}
.it h3{font-size:21px}.it button{margin-top:auto}</style>
<div class="wrap sp"><h1>${L('Terminal shop','Tienda de la terminal')}</h1><p class="muted">${L('You have','Tienes')} <b style="color:var(--gold)">$${m0(store.S.cash)}</b>. ${L('Remember: your family needs about $45 every night, and the exam costs $400.','Recuerda: tu familia necesita unos $45 cada noche, y el examen cuesta $400.')}</p>
${[[L('Tools','Herramientas'),SHOP.filter(x=>x.fn)],[L('Desk decorations','Decoración del escritorio'),SHOP.filter(x=>!x.fn)]].map(([h,list])=>`<h2>${h}</h2><div class="items">${list.map(x=>{const own=store.S.owned.includes(x.id);return `<div class="it"><div class="ic">${sp(x.sp,7)}</div><h3>${esc(x.n[ix()])}</h3><span class="small muted">${esc(x.d[ix()])}</span>
 ${own?`<span class="small" style="color:var(--ok);font-weight:700">${L('On your desk','En tu escritorio')}</span>`:`<button class="${store.S.cash>=x.p?'btn':'btn2'}" data-buy="${x.id}" ${store.S.cash>=x.p?'':'disabled'}>${L('Buy','Comprar')} $${x.p}</button>`}</div>`}).join('')}</div>`).join('')}</div>`;
 app.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const x=SHOP.find(i=>i.id===b.dataset.buy);if(store.S.cash<x.p)return;store.S.cash-=x.p;store.S.owned.push(x.id);if(x.id==='radio'){store.S.station2='cumbia';store.G.music=true}save();A.coin();confetti();toast(x.n[ix()]+L(' is on your desk.',' ya está en tu escritorio.'));render()});
}
