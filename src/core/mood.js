/* core/mood.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {$,app,esc} from './util.js';
import {L,ix} from '../i18n/i18n.js';
import {PAL,SP,sp} from '../scene/sprites.js';
import {A} from '../audio/audio.js';
import {save} from './state.js';
import {confetti} from '../ui/fx.js';
/* ================= JUAN'S MOOD ================= */
SP.bossMad=["...hhhhhh...","..hhhhhhhh..","..hkssssskh.","..skkgsgkks.","..sglgsglgs.","..sssssssss.","..smmmmmmss.","..smwwwwmss.","...smmmms...","..nnnwtwnnn.",".nnnnwtwnnnn","nnnnnntnnnnn"];
PAL.bossMad=Object.assign({},PAL.boss,{s:'#e27a62',k:'#2a1712',m:'#5e1414',w:'#ffffff'});
export const moodLv=()=>{const a=store.S.anger||0;return a>=75?3:a>=45?2:a>=20?1:0};
export const MOODFACE=['&#128522;','&#128528;','&#128544;','&#129324;'];
export function moodChip(){const lv=moodLv();return `<span class="chip mood m${lv}" title="${L('Juan\'s mood','Humor de Juan')}">${MOODFACE[lv]}</span>`}
export const MADLINES={
 1:[['Careful, {n}. That one was right there on the summary.','Cuidado, {n}. Ese dato estaba ahí mismo en el resumen.'],
    ['Check it again. Customs won\'t forgive that one.','Revíselo otra vez. La aduana no perdona eso.'],
    ['Coffee break? No. Focus first, coffee later.','¿Pausa para café? No. Primero concentración, después café.'],
    ['That mistake just cost us a phone call with the client.','Ese error nos acaba de costar una llamada con el cliente.'],
    ['Compare with the green sheet. Always. Every time.','Compare con la hoja verde. Siempre. Todas las veces.'],
    ['I pay you to catch errors, not to collect them.','Le pago para atrapar errores, no para coleccionarlos.']],
 2:[['{n}!!! The client is calling ME! At LUNCH TIME!','¡¡¡{n}!!! ¡El cliente me está llamando a MÍ! ¡En mi HORA DE ALMUERZO!'],
    ['Do you KNOW what a held shipment costs?! Storage, cold room, penalties!','¡¿Usted SABE cuánto cuesta una carga retenida?! ¡Bodegaje, cuarto frío, multas!'],
    ['The flowers are wilting while we fix this, {n}!','¡Las flores se están marchitando mientras corregimos esto, {n}!'],
    ['Two in a row! Slow down and check line by line.','¡Dos seguidos! Baje el ritmo y revise línea por línea.'],
    ['I\'m going to frame this mistake and hang it by the coffee machine.','Voy a enmarcar este error y colgarlo al lado de la cafetera.'],
    ['READ. THE. SUMMARY. It\'s GREEN for a REASON!','LEA. EL. RESUMEN. ¡Es VERDE por una RAZÓN!']],
 3:[['THAT\'S IT! Tomorrow you start with a refresher on the summary!','¡SE ACABÓ! ¡Mañana empieza con un repaso del resumen!'],
    ['MY BLOOD PRESSURE! SOMEONE BRING ME MY PILLS!','¡MI PRESIÓN! ¡QUE ALGUIEN ME TRAIGA LAS PASTILLAS!'],
    ['CUSTOMS JUST CALLED. THREE TIMES. THREE!','¡LLAMÓ LA ADUANA. TRES VECES. ¡TRES!'],
    ['ONE MORE AND WE CHECK EVERY PAPER TOGETHER, ONE BY ONE!','¡UNO MÁS Y REVISAMOS JUNTOS CADA PAPEL, UNO POR UNO!'],
    ['I HAD HAIR BEFORE THIS SHIPMENT, {n}!','¡YO TENÍA PELO ANTES DE ESTE ENVÍO, {n}!'],
    ['AAAAAAAAAAAAAAAAAAAAH!!!','¡¡¡AAAAAAAAAAAAAAAAAAAAH!!!']]};
export const HAPPY=[['Hmph. Not bad. Don\'t get used to it.','Mmm. Nada mal. No se acostumbre.'],['Look at you, working. Who would have thought.','Mírelo, trabajando. Quién lo hubiera creído.'],['Good. Maybe I won\'t fire you today.','Bien. A lo mejor hoy no lo echo.'],['Finally! A miracle at El Dorado!','¡Por fin! ¡Un milagro en El Dorado!'],['Okay, okay, that was decent. Keep going.','Ya, ya, eso estuvo decente. Siga así.']];
export const CALM=[['Better. I\'m calming down... a little. Don\'t push it.','Mejor. Me estoy calmando… un poquito. No abuse.'],['Ok. I can breathe again. Barely.','Ok. Ya puedo respirar. Más o menos.'],['That\'s more like it. My blood pressure thanks you.','Así sí. Mi presión se lo agradece.']];
export const WARN=[['FORMAL WARNING! $10 off your pay to cover the client\'s claim.','¡LLAMADO DE ATENCIÓN! Le descuento $10 para cubrir el reclamo del cliente.'],['THAT\'S IT! -$10! That\'s for my therapist!','¡SE ACABÓ! ¡-$10! ¡Eso es para mi psicólogo!']];
export const TRUST=[['You know what, {n}? You remind me of myself when I started. Don\'t tell anyone I said that.','¿Sabe qué, {n}? Usted me recuerda a mí cuando empecé. No le diga a nadie que le dije eso.'],
 ['Between us: the good coffee is on the 3rd floor. Now you know. Don\'t share it.','Entre nos: el café bueno está en el tercer piso. Ya lo sabe. No lo comparta.'],
 ['If you keep this up, I\'ll recommend you to the director. I mean it.','Si sigue así, lo voy a recomendar con el director. Lo digo en serio.'],
 ['I trust your eyes more than mine now. And I wear glasses.','Ya confío más en sus ojos que en los míos. Y eso que uso gafas.'],
 ['Today I\'m leaving the booth in your hands. I\'m going for an empanada.','Hoy le dejo la caseta en sus manos. Yo me voy por una empanada.'],
 ['Do you know why I\'m hard on you? Because you\'re good. Don\'t make me say it again.','¿Sabe por qué soy duro con usted? Porque es bueno. No me haga repetirlo.'],
 ['The client asked for you by name. BY NAME, {n}. I\'m almost proud.','El cliente preguntó por usted por su nombre. POR SU NOMBRE, {n}. Casi me siento orgulloso.'],
 ['Keep going like this and one day you\'ll have my office. Not soon. But one day.','Siga así y algún día tendrá mi oficina. No pronto. Pero algún día.']];
export const pickL=a=>a[Math.floor(Math.random()*a.length)][ix()].replace(/\{n\}/g,store.S.name);
export function moodAfter(r){if(!r)return;const before=moodLv();let d;store.S.pstreak=r.perfect?(store.S.pstreak||0)+1:0;
 if(!r.ok)d=r.dec==='approve'?32:26;else if(!r.perfect)d=10;else d=-15;const ff=Array.isArray(r.falseF)?r.falseF.length:(+r.falseF||0);if(r.ok&&ff)d+=6*ff;
 store.S.anger=Math.max(0,Math.min(100,(store.S.anger||0)+d));const lv=moodLv();
 if(store.S.anger>=100&&store.S.warnDay!==store.S.day){store.S.warnDay=store.S.day;store.S.cash-=10;store.S.anger=65;save();setTimeout(()=>bossPop(3,pickL(WARN)),450);return}
 save();
 if(d>0&&lv>0){const t=pickL(MADLINES[lv]);setTimeout(()=>bossPop(lv,t),450)}
 else if(d<0&&before>=2&&lv<before){const t=pickL(CALM);setTimeout(()=>bossPop(0,t),450)}
 else if(d<0&&lv===0&&(store.S.pstreak===3||store.S.pstreak===5||store.S.pstreak===7||(store.S.pstreak>=10&&store.S.pstreak%4===2))){store.S.anger=0;save();const t=pickL(TRUST);setTimeout(()=>bossPop('t',t),450)}
 else if(d<0&&Math.random()<.3){const t=pickL(HAPPY);setTimeout(()=>bossPop(0,t),450)}}
export function bossPop(lv,text){document.querySelectorAll('.bpop').forEach(x=>x.remove());const d=document.createElement('div');d.className='bpop l'+lv;
 d.innerHTML=`<div class="bpf">${sp(lv==='t'?'bossWink':lv>=2?'bossMad':'boss',lv>=3?7:6)}${lv>=2?'<span class="steam s1"></span><span class="steam s2"></span>':''}${lv==='t'?'<span class="heart">&#10084;</span>':''}</div><div class="bpt"><b>JUAN${lv==='t'?' <i>· '+L('between us','entre nos')+'</i>':''}</b><span>${esc(text)}</span></div>`;
 document.body.appendChild(d);d.onclick=()=>d.remove();
 if(lv==='t'){A.good();setTimeout(()=>A.coin(),250);if(typeof confetti==='function')confetti()}else if(lv>=1){A.bad();if(lv>=2){const dk=$('#desk')||app;dk.classList.remove('shake');void dk.offsetWidth;dk.classList.add('shake')}}else A.good();
 let k=0;const n=Math.min(14,Math.round(text.length/4)),iv=setInterval(()=>{if(k++>=n){clearInterval(iv);return}if(lv>=2){A.voice();setTimeout(()=>A.voice(),40)}else A.voice()},lv>=2?70:95);
 setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),300)},lv==='t'?5200:lv>=2?3600:2600)}
document.head.insertAdjacentHTML('beforeend',`<style>
.face.mad{background:#e0573b!important}.chip.mood.m1{background:#4a3f2a}.chip.mood.m2{background:#5a2f25;color:#ffd2c4}.chip.mood.m3{background:#7a1f1f;color:#fff;animation:moodp .6s ease-in-out infinite}
@keyframes moodp{50%{transform:scale(1.08)}}
.bpop{position:fixed;left:50%;top:calc(90px + env(safe-area-inset-top));transform:translateX(-50%);z-index:110;display:flex;gap:12px;align-items:center;background:var(--panel);border:4px solid #f2b84b;border-radius:10px;padding:10px 16px 10px 10px;box-shadow:0 8px 0 #0d0c11;max-width:min(520px,calc(100vw - 20px));animation:bpin .25s ease-out;cursor:pointer}
.bpop.l1{border-color:#e9a03b}.bpop.l2{border-color:#e0573b;background:#2a1412}.bpop.l3{border-color:#ff2d2d;background:#3a0f0f;animation:bpin .25s ease-out,bshake .12s linear 6 .25s}
.bpop.lt{border-color:#f2b84b;background:linear-gradient(#2b2416,#1d1810);box-shadow:0 0 0 4px #f2b84b55,0 8px 0 #0d0c11}.bpop.lt .bpf{background:#f2b84b}.bpt i{font-style:normal;color:#cfc4a8;font-size:13px;letter-spacing:0}
.heart{position:absolute;right:-8px;top:-12px;color:#e0577a;font-size:22px;animation:heartb .8s ease-in-out infinite}@keyframes heartb{50%{transform:scale(1.3)}}
.bpop.out{opacity:0;transform:translateX(-50%) translateY(-12px);transition:.3s}
.bpf{position:relative;flex:none;background:#7fc6e8;border:3px solid #0d0c11;border-radius:6px;line-height:0}.bpop.l2 .bpf,.bpop.l3 .bpf{background:#e0573b}
.bpt{display:flex;flex-direction:column;gap:2px;color:#f3ead3;flex:1;min-width:0}
.bpop{width:max-content}@media(max-width:440px){header .wrap{gap:5px}.hud{gap:4px}.hud .chip{padding:4px 6px;font-size:13px}.hb{min-width:32px;padding:4px 6px;font-size:14px}.logo svg{width:20px;height:20px}}
@media(max-width:700px){.bpop{width:calc(100vw - 20px)}.chip.mood .mlab{display:none}.bpt span{font-size:15px}.bpop.l3 .bpt span{font-size:16px}}.bpt b{font-family:'Pixelify Sans';color:var(--gold);letter-spacing:1px}.bpt span{font:600 17px/1.3 Inter}.bpop.l3 .bpt span{font-size:19px;text-transform:uppercase}
.steam{position:absolute;top:-10px;width:10px;height:10px;background:#fff;opacity:.85;animation:steam 1s ease-out infinite}.steam.s1{left:8px}.steam.s2{right:8px;animation-delay:.5s}
@keyframes steam{0%{transform:translateY(6px) scale(.6);opacity:.9}100%{transform:translateY(-18px) scale(1.3);opacity:0}}
@keyframes bpin{0%{transform:translateX(-50%) scale(.6);opacity:0}100%{transform:translateX(-50%) scale(1);opacity:1}}
@keyframes bshake{0%,100%{margin-left:0}25%{margin-left:-6px}75%{margin-left:6px}}
</style>`);
