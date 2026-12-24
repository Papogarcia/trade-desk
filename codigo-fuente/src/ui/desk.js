/* ui/desk.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {$,esc} from '../core/util.js';
import {L,ix} from '../i18n/i18n.js';
import {sp} from '../scene/sprites.js';
import {A} from '../audio/audio.js';
import {FAM,FAMK,famN,fk} from '../data/trade.js';
import {moodLv} from '../core/mood.js';
import {moodKey} from '../scene/portraits.js';
/* ================= LIVING DESK ================= */
store.lifeIv=null;store.typedKey='';
export function radioTicker(){const lv=moodLv(),f=k=>famN(k)||FAMK[k][fk(k)][ix()];
 const sick=FAM.find(([k])=>!store.S.family[k].dead&&!store.S.family[k].left&&store.S.family[k].st==='sick'),hungry=FAM.find(([k])=>!store.S.family[k].dead&&!store.S.family[k].left&&store.S.family[k].st==='hungry');
 const items=[L('Valentine\'s season: flower exports from Bogotá expected to jump','Temporada de San Valentín: se espera un salto en las exportaciones de flores desde Bogotá'),
  L('Rain in Miami delays two cargo arrivals this afternoon','Lluvia en Miami retrasa dos llegadas de carga esta tarde'),
  L('El Dorado Cargo breaks its own record: 50 freighters this week','El Dorado Cargo rompe su récord: 50 cargueros esta semana'),
  L('Reminder from DIAN: the DEX declares the FOB value','Recordatorio de la DIAN: la DEX declara el valor FOB'),
  L('Cold room 3 back in service after maintenance','El cuarto frío 3 vuelve a funcionar tras el mantenimiento'),
  lv>=2?L('Witnesses report the Export Manager yelling at a printer','Testigos reportan al Export Manager gritándole a una impresora'):L('The Export Manager was seen smiling. Experts are confused','Vieron sonreír al Export Manager. Los expertos están confundidos'),
  sick?L(`At home: ${f(sick[0])} needs medicine tonight`,`En casa: ${f(sick[0])} necesita medicina esta noche`):hungry?L(`At home: ${f(hungry[0])} is hungry`,`En casa: ${f(hungry[0])} tiene hambre`):L('At home: everyone is fine. Keep it that way','En casa: todos están bien. Que siga así'),
  L(`Analyst ${store.S.name} starts day ${store.S.day} at booth 4`,`El analista ${store.S.name} empieza el día ${store.S.day} en la caseta 4`)];
 const txt=items.map(t=>'<span>'+esc(t)+'</span>').join('<i>✦</i>');
 return `<div class="radio" aria-label="Radio El Dorado"><b>📻 RADIO EL DORADO</b><div class="rtrack"><div class="rmove">${txt}<i>✦</i>${txt}<i>✦</i></div></div></div>`}
export function homeLife(){clearInterval(store.lifeIv);
 // live clock on the board
 const tick=()=>{const c=$('#bClock');if(!c||store.view!=='home'){clearInterval(store.lifeIv);return}const d=new Date();c.textContent=String(d.getHours()).padStart(2,'0')+(d.getSeconds()%2?':':' ')+String(d.getMinutes()).padStart(2,'0');};
 const ST=['ON TIME','BOARDING','GATE 14','DEPARTED','DELAYED','ON TIME','FINAL CALL'];let n=0;
 store.lifeIv=setInterval(()=>{tick();if(++n%5)return;const rows=[...document.querySelectorAll('.board tr.other')];if(!rows.length)return;const r=rows[Math.floor(Math.random()*rows.length)],s=r.querySelector('.st');if(!s)return;
  const v=ST[Math.floor(Math.random()*ST.length)];s.classList.add('flip');setTimeout(()=>{s.textContent=v;s.className='st flip2 '+(v==='DELAYED'?'held':v==='BOARDING'||v==='FINAL CALL'?'boarding':v==='DEPARTED'?'cleared':'scheduled');setTimeout(()=>s.classList.remove('flip2'),300)},180)},1000);tick();
 // Juan types his message (once per day and message)
 const m=$('#hMsg');if(!m)return;const full=m.dataset.full,key=store.S.day+'|'+full;if(store.typedKey===key||store.G.motion===false)return;store.typedKey=key;
 const face=$('#hFace'),k=moodKey(),talk=k==='boss'?'bossTalk':k;let i=0;m.textContent='';m.classList.add('typing');
 const iv=setInterval(()=>{if(!document.body.contains(m)){clearInterval(iv);return}i+=2;m.textContent=full.slice(0,i);if(i%6===0)A.voice();
  if(face&&talk!==k)face.innerHTML=sp((i/2)%2?talk:k,4);if(i>=full.length){clearInterval(iv);m.textContent=full;m.classList.remove('typing');if(face)face.innerHTML=sp(k,4)}},28);
 m.parentElement.onclick=()=>{i=full.length}}
document.head.insertAdjacentHTML('beforeend',`<style>
.radio{display:flex;align-items:center;gap:10px;margin-top:18px;background:#0b0a0f;border:3px solid #0d0c11;border-radius:8px;overflow:hidden;box-shadow:0 6px 0 #0d0c11}
.radio b{flex:none;background:#c0392b;color:#fff;font:700 13px Inter;padding:9px 12px;letter-spacing:1px;animation:onair 2s steps(2) infinite}
@keyframes onair{50%{background:#8f2a20}}
.rtrack{overflow:hidden;flex:1;mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}
.rmove{display:inline-flex;gap:18px;white-space:nowrap;animation:ticker 70s linear infinite;color:var(--gold);font:600 14px 'IBM Plex Mono',monospace;padding:8px 0}
.rmove i{color:#e0577a;font-style:normal}
@keyframes ticker{to{transform:translateX(-50%)}}
.bclk{color:var(--gold);font-family:'IBM Plex Mono',monospace;margin-right:8px}
.st.flip{transform:scaleY(.1);transition:transform .18s}.st.flip2{animation:flipin .3s ease-out}@keyframes flipin{0%{transform:scaleY(.1)}100%{transform:scaleY(1)}}
.st.boarding{animation:blinkb 1.2s steps(2) infinite}@keyframes blinkb{50%{opacity:.55}}
.ck-frame>div:not(.ck-plate){animation:sway 6s ease-in-out infinite;transform-origin:50% 0}
.ck-frame>div:nth-child(3n){animation-duration:7.5s;animation-delay:-2s}.ck-frame>div:nth-child(2n){animation-duration:5.2s;animation-delay:-1s}
@keyframes sway{0%,100%{transform:rotate(var(--r,0deg))}50%{transform:rotate(calc(var(--r,0deg) + 1.4deg))}}
.fm .fface{animation:bob 3.2s ease-in-out infinite}.fm:nth-child(2n) .fface{animation-delay:-1.4s}
.fm.hungry .fface{animation:sadbob 2.4s ease-in-out infinite}.fm.sick .fface{animation:shiver .5s linear infinite}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes sadbob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(2px) rotate(-3deg)}}
@keyframes shiver{0%,100%{transform:translateX(0)}25%{transform:translateX(-1px)}75%{transform:translateX(1px)}}
#hMsg.typing::after{content:'▌';color:var(--gold);animation:blinkb .6s steps(2) infinite}
</style>`);
