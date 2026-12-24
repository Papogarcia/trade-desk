/* scene/booth.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {esc} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {famN} from '../data/trade.js';
/* ================= IMMERSIVE BOOTH ================= */
export function deskProps(){const notes=[[L('Call Miami 3 pm','Llamar a Miami 3 pm'),'#f7e27a',-4],[L('CHECK THE DEX!!','¡¡REVISAR LA DEX!!'),'#f7b7c8',3],[store.S&&store.S.family?L(`${famN('dog')}'s vaccine`,`Vacuna de ${famN('dog')}`):'',' #b8e0f7',-2]];
 const mug=!(store.S.owned||[]).includes('mug');
 return `<div class="props" aria-hidden="true">
  <div class="sticky-row">${notes.filter(n=>n[0]).map(n=>`<span class="sticky" style="background:${n[1]};--r:${n[2]}deg">${esc(n[0])}</span>`).join('')}</div>
  ${mug&&!store.S.owned.includes('mug')?`<div class="pmug"><i class="steam1"></i><i class="steam2"></i><b></b></div>`:''}
  <div class="ppen"></div><div class="pclip"></div><div class="pclip c2"></div>
  <div class="pphone"><b></b><i></i></div>
  <div class="pplate">${esc(store.S?store.S.name:'')} &middot; ${L('BOOTH 4','CASETA 4')}</div>
  <div class="pring"></div>
 </div>`}
document.head.insertAdjacentHTML('beforeend',`<style>
/* control panel */
@media(min-width:761px) and (max-width:1500px){.hud .chip:last-child{display:none}}
@media(min-width:761px) and (max-width:1440px){.logo .lt{display:none}}
@media(max-width:440px){.hud .chip{padding:3px 5px!important;font-size:12px!important}.hb{min-width:30px!important;padding:3px 5px!important}header .wrap{gap:4px!important}.logo svg,.lgJ{transform:scale(.9)}}
.top{background:linear-gradient(180deg,#45414e,#33303b 60%,#2b2832)!important;border-color:#3a3542!important;position:relative;padding:12px 22px!important;box-shadow:inset 0 2px 0 #5a5664,inset 0 -2px 0 #1f1d25}
.top::before,.top::after{content:'';position:absolute;top:8px;width:7px;height:7px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#d9d6e0,#6b6875);box-shadow:0 1px 0 #0008}
.top::before{left:8px}.top::after{right:8px}
.topL{display:flex;flex-direction:column;gap:8px;min-width:0}
.led{display:inline-flex;gap:10px;align-items:center;flex-wrap:wrap;background:#120f0a;border:3px solid #0b0a0f;border-radius:4px;padding:5px 10px;box-shadow:inset 0 0 10px #000,0 1px 0 #5a5664;background-image:repeating-linear-gradient(0deg,rgba(255,180,60,.06) 0 1px,transparent 1px 3px);width:max-content;max-width:100%}
.led .evb{background:#f2b84b!important;color:#120f0a!important;font-weight:800!important}
.ledt{font:700 14px 'IBM Plex Mono',monospace;color:#ffb648;text-shadow:0 0 6px #ff9d1a88;letter-spacing:1px}
.slabel{display:inline-flex;align-items:center;gap:10px;background:#f6efdc;color:#2a241c!important;padding:6px 14px 6px 8px;border-radius:3px;box-shadow:0 3px 0 #0007;transform:rotate(-.4deg);width:max-content;max-width:100%;font-family:Inter,system-ui,sans-serif!important;font-weight:800!important;font-size:clamp(16px,2.1vw,22px)!important}
.slabel .bc{flex:none;width:34px;height:24px;background:repeating-linear-gradient(90deg,#2a241c 0 2px,transparent 2px 3px,#2a241c 3px 4px,transparent 4px 6px,#2a241c 6px 9px,transparent 9px 10px)}
.dots i{border-radius:50%;width:12px!important;height:12px!important;box-shadow:inset 0 0 0 2px #0b0a0f}.dots i.on{background:#f2b84b!important;box-shadow:0 0 8px #f2b84b,inset 0 0 0 2px #7a5a10}.dots i.ok{background:#3ee07a!important;box-shadow:0 0 6px #3ee07a}.dots i.no{background:#ff4a3a!important;box-shadow:0 0 6px #ff4a3a}
/* keyboard keys */
.tools{background:linear-gradient(#2e2b35,#25222b)!important;border-color:#3a3542!important;box-shadow:inset 0 2px 0 #1b1920}
.tools button{background:linear-gradient(#efeae0,#cfc8ba)!important;color:#2a241c!important;border-radius:6px!important;box-shadow:0 4px 0 #8f887a,0 5px 0 #0008!important;font-weight:700!important;transform:translateY(-1px)}
.tools button:active{transform:translateY(3px);box-shadow:0 1px 0 #8f887a!important}
.tools #guideBtn,.tools .btn{background:linear-gradient(#ff7a96,#e0577a)!important;color:#fff!important;box-shadow:0 4px 0 #9b2f4c,0 5px 0 #0008!important}
.tools #zV{font:700 13px 'IBM Plex Mono',monospace;color:#ffb648;background:#120f0a;padding:3px 6px;border-radius:3px}
.tools .hint{background:#f7e27a;color:#2a241c!important;padding:6px 10px;font-size:12px!important;transform:rotate(.8deg);box-shadow:2px 3px 0 #0006;max-width:420px}
/* desk surface */
.surf{background:radial-gradient(ellipse at 70% 0%,rgba(255,220,160,.18),transparent 60%),repeating-linear-gradient(92deg,rgba(0,0,0,.07) 0 2px,transparent 2px 23px,rgba(255,255,255,.03) 23px 25px,transparent 25px 61px),linear-gradient(#6a4e38,#4f3a2a)!important}
.surf::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 120%,rgba(0,0,0,.35),transparent 60%);z-index:1}
.props{position:absolute;inset:0;pointer-events:none;z-index:2}
.sticky-row{position:absolute;right:18px;bottom:130px;display:flex;gap:10px;align-items:flex-end}
.sticky{display:block;width:96px;min-height:70px;padding:8px;font:700 13px/1.25 'Comic Sans MS','Chalkboard SE',Inter,sans-serif;color:#2a241c;transform:rotate(var(--r));box-shadow:2px 4px 0 #0005;animation:stk 7s ease-in-out infinite}
.sticky:nth-child(2){animation-delay:-2.5s}.sticky:nth-child(3){animation-delay:-4.5s}
@keyframes stk{0%,100%{transform:rotate(var(--r))}50%{transform:rotate(calc(var(--r) + 1deg)) translateY(-1px)}}
.pmug{position:absolute;left:42%;bottom:20px;width:46px;height:50px}
.pmug b{position:absolute;bottom:0;left:0;width:38px;height:40px;background:linear-gradient(90deg,#d9534f,#b53b37);border-radius:0 0 8px 8px;box-shadow:3px 4px 0 #0005}
.pmug b::before{content:'';position:absolute;top:0;left:3px;right:3px;height:7px;background:#3a2418;border-radius:50%}
.pmug b::after{content:'';position:absolute;right:-12px;top:9px;width:12px;height:16px;border:5px solid #b53b37;border-left:0;border-radius:0 10px 10px 0}
.pmug i{position:absolute;bottom:42px;width:6px;height:16px;border-radius:50%;background:rgba(255,255,255,.35);filter:blur(1px);animation:mugst 2.6s ease-in-out infinite}
.pmug .steam1{left:10px}.pmug .steam2{left:22px;animation-delay:-1.3s}
@keyframes mugst{0%{transform:translateY(6px) scaleX(.6);opacity:0}40%{opacity:.8}100%{transform:translateY(-14px) scaleX(1.3);opacity:0}}
.ppen{position:absolute;left:calc(42% + 70px);bottom:28px;width:84px;height:7px;background:linear-gradient(90deg,#1f3b6a 0 80%,#c9c9cf 80% 92%,#2a241c 92%);border-radius:3px;transform:rotate(-18deg);box-shadow:2px 3px 0 #0005}
.pclip{position:absolute;left:calc(42% + 170px);bottom:24px;width:12px;height:26px;border:3px solid #b9bcc6;border-radius:6px;transform:rotate(30deg)}.pclip.c2{left:calc(42% + 190px);bottom:18px;transform:rotate(-10deg);border-color:#e0577a}
.pphone{position:absolute;right:20px;top:18px;width:64px;height:44px;background:#2b2b33;border-radius:8px;box-shadow:3px 4px 0 #0005}
.pphone b{position:absolute;left:6px;right:6px;top:-8px;height:12px;background:#1d1d24;border-radius:8px}
.pphone i{position:absolute;left:20px;top:14px;width:24px;height:18px;background:repeating-linear-gradient(90deg,#55555f 0 4px,transparent 4px 8px),#3a3a44;border-radius:2px}
.pplate{position:absolute;left:30%;bottom:8px;transform:translateX(-50%);background:linear-gradient(#e8c66a,#c9a227);color:#2a1a08;font:800 12px Inter;letter-spacing:1.5px;padding:4px 14px;border-radius:3px;box-shadow:0 3px 0 #6e5410,0 4px 0 #0006;text-transform:uppercase;white-space:nowrap}
.pring{position:absolute;left:140px;top:60%;width:60px;height:60px;border:5px solid rgba(70,40,20,.22);border-radius:50%}
/* stamp tray area */
.stamps{background:linear-gradient(#2b2832,#1d1b22)!important;border-top:3px solid #0d0c11!important;box-shadow:0 -4px 0 #3a3542}
.tray{background:repeating-linear-gradient(0deg,#3d3846 0 2px,#35303d 2px 4px)!important;border-color:#0d0c11!important;box-shadow:inset 0 4px 8px #0008,0 2px 0 #5a5664!important}
#flagInfo{background:#120f0a;border:2px solid #0b0a0f;border-radius:6px;padding:6px 10px;box-shadow:inset 0 0 8px #000;color:#e9dcc0!important}
/* mobile stack: same desk */
.stackw{background:repeating-linear-gradient(92deg,rgba(0,0,0,.07) 0 2px,transparent 2px 23px),linear-gradient(#6a4e38,#4f3a2a)!important}
@media(max-width:700px){.led{padding:4px 8px}.ledt{font-size:12px}.slabel{font-size:16px!important}.top{padding:10px 14px!important}}
</style>`);
