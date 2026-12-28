/* ui/views/title.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {startDemo} from '../demo.js';
import {$,app,esc,m0} from '../../core/util.js';
import {L,es} from '../../i18n/i18n.js';
import {PAL,SP,sp,spr} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {FAM,LESSONS,RANKS} from '../../data/trade.js';
import {blank,saveG} from '../../core/state.js';
import {go,render} from '../router.js';
import {rankOf} from '../../core/progress.js';
import {toast} from '../fx.js';
import {playStory} from './story.js';
import {modal} from '../modals.js';
import {voiceModal} from '../../voice/speech.js';
import {volModal} from '../volume.js';
import {famPicker,wireFamPicker} from '../../scene/portraits.js';
import {themePref,setTheme} from '../theme.js';
import {shortcutsModal} from '../keys.js';
import {speakText} from '../../voice/speech.js';
import {syncAudio} from '../header.js';
import {IC} from '../icons.js';
/* ================= TITLE / SLOTS ================= */
export const menuCss=`<style>.tt{min-height:100vh;display:grid;place-items:center;padding:calc(16px + env(safe-area-inset-top)) 14px calc(16px + env(safe-area-inset-bottom))}
.panel{position:relative;background:var(--panelA);border:4px solid #0d0c11;border-radius:10px;box-shadow:0 10px 0 #0d0c11;padding:22px;width:min(520px,100%);text-align:center}
.logoT{font-family:'Pixelify Sans';font-size:clamp(44px,10vw,78px);line-height:.95;color:var(--gold);text-shadow:4px 4px 0 #8f2c45,8px 8px 0 #0d0c11}
.sub{font-family:'Pixelify Sans';color:var(--ink);font-size:18px;margin:12px 0 22px}
.menu{display:grid;gap:10px}.menu button{font-family:'Pixelify Sans';font-size:22px;font-weight:500}
.press{font-family:'Pixelify Sans';font-size:24px;color:var(--ink);animation:blink 1.1s steps(2) infinite;background:none;box-shadow:none}
@keyframes blink{50%{opacity:0}}
.ttT .panel{width:min(400px,100%);padding:38px 18px 16px;margin-top:96px}
.ttT .logoT{font-size:clamp(34px,7vw,50px);text-shadow:3px 3px 0 #8f2c45,6px 6px 0 #0d0c11}
.ttT .sub{font-size:14px;margin:8px 0 14px}
.ttT .menu{gap:6px}.ttT .menu button{font-size:17px;min-height:37px;padding:5px 10px}
.ttT .menu .btn{font-size:20px;min-height:44px}
.ttT .seg button{font-size:14px!important}
.jPeek{position:absolute;left:50%;top:0;transform:translate(-50%,-100%);width:160px;height:106px;pointer-events:none;z-index:2}
.jHead{position:absolute;left:0;bottom:-22px;width:160px;overflow:hidden;height:128px;pointer-events:auto;cursor:pointer;animation:jBob 3.2s ease-in-out infinite}
.jHead svg{display:block}
.jHand{position:absolute;bottom:-14px;z-index:4;pointer-events:none}.jHand.l{left:12px}.jHand.r{right:12px;transform:scaleX(-1)}
.jHand svg{display:block}
@keyframes jBob{0%,100%{transform:translateY(10px)}40%,70%{transform:translateY(0)}}
.calm .jHead{animation:none}
.jBub{position:absolute;left:calc(50% + 86px);top:-104px;background:var(--paper);color:#2a241c;font:600 13px/1.3 Inter;padding:7px 10px;border-radius:8px;border:3px solid #0d0c11;box-shadow:0 3px 0 #0d0c11;max-width:170px;text-align:left;z-index:5;opacity:0;transform:translateY(6px);transition:.25s;pointer-events:none}
.jBub.on{opacity:1;transform:none}
.jBub:before{content:'';position:absolute;left:-10px;top:14px;border:6px solid transparent;border-right-color:#0d0c11}
.panelCover{position:absolute;left:-4px;right:-4px;top:-4px;height:40px;background:var(--panel);border:4px solid #0d0c11;border-bottom:0;border-radius:10px 10px 0 0;z-index:3;pointer-events:none}
@media(max-width:520px){.jBub{left:auto;right:-4px;top:-150px}}
.mMain{gap:8px}.mBig{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:54px!important;padding:8px 12px!important}
.mBig b{font:500 21px 'Pixelify Sans'}.mBig small,.mItem small{font:500 12px Inter;opacity:.8;letter-spacing:0}
.ttT .menu .mBig.btn{min-height:62px!important}.ttT .menu .mBig.btn b{font-size:25px}
.mPair{display:grid;grid-template-columns:1.35fr 1fr;gap:8px}.mPair .mBig b{font-size:18px}
.mHead{display:flex;align-items:center;gap:10px;margin-bottom:4px}.mHead h2{font:500 24px 'Pixelify Sans';margin:0;flex:1;text-align:left;color:var(--gold)}
.ttT .menu .mBack{min-height:38px;width:44px;padding:0;font-size:20px;flex:none}
.mItem{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;text-decoration:none;padding:9px 12px!important}.ttT .menu .mItem b{font:500 18px 'Pixelify Sans'}
.mRow{display:grid;grid-template-columns:92px 1fr;gap:8px;align-items:center;text-align:left}.mRow>span{font:600 13px Inter;color:var(--soft)}
.seg{display:flex;gap:6px;justify-content:center}.seg button{flex:1;font-size:18px}.seg .on{background:var(--gold);color:#15131b;box-shadow:0 4px 0 #9b6f1c}
.slotc{background:var(--wall);border-radius:8px;padding:16px;text-align:left;display:grid;gap:8px;box-shadow:0 4px 0 #0d0c11}
.slotc h3{font-size:24px}.slotc .row{display:flex;gap:8px;flex-wrap:wrap}.slotc .row button{flex:1}
.famIn{display:grid;grid-template-columns:1fr 1fr;gap:8px}.famIn label{display:flex;flex-direction:column;text-align:left;font-size:13px;color:var(--soft)}.famIn input{font:600 16px Inter;padding:9px;border-radius:6px;border:3px solid #0d0c11;background:var(--paper);color:#2a241c;min-height:44px}
.nm{width:100%;font:600 20px 'Pixelify Sans';padding:12px;border-radius:6px;border:3px solid #0d0c11;background:var(--paper);color:#2a241c;min-height:48px}</style>`;
export const HAND=["..ssss..",".sdddds.","sddddddg","sdgdgdgg","sdgdgdgg",".ddddddg","..gggg.."];
export const JLINES=[['Ready to work? The cargo won\'t ship itself.','¿Listo pa\' trabajar? La carga no se exporta sola.'],['Welcome to MY company. Hehe.','Bienvenido a MI empresa. Jejeje.'],['Coffee is free. Mistakes are not.','El café es gratis. Los errores no.'],['Hurry up, the plane leaves at six!','¡Apúrate, que el avión sale a las seis!'],['Hey! Stop poking me and press Play.','¡Oye! Deja de tocarme y dale a Jugar.']];
export function vTitle(){
 const head=spr(SP.bossWink.slice(0,28),PAL.bossWink,5);
 const hand=spr(HAND,{s:'#a46f50',d:'#deaa84',g:'#a46f50'},5);
 app.innerHTML=menuCss+`<div class="tt ttT"><div class="panel">
  <div class="jPeek"><div class="jHead" id="jHead" title="Juan">${head}</div></div>
  <div class="panelCover"></div>
  <div class="jPeek" style="z-index:4"><span class="jHand l">${hand}</span><span class="jHand r">${hand}</span></div>
  <div class="jBub" id="jBub"></div>
  <div class="logoT">TRADE<br>DESK</div><div class="sub">${L('A customs and export simulator','Un simulador de exportación y aduanas')}</div>
  ${!store.pressed?`<button class="press" id="press">${L('Tap to start','Toca para empezar')}</button>`:menuBody()}
 </div></div>`;
 {let jt;const jh=$('#jHead'),jb=$('#jBub');let ji=Math.floor(Math.random()*JLINES.length);
  const say=()=>{const l=JLINES[ji++%JLINES.length];jb.textContent=L(l[0],l[1]);jb.classList.add('on');clearTimeout(jt);jt=setTimeout(()=>jb.classList.remove('on'),3200)};
  jh.onclick=()=>{try{A.select()}catch(e){}say()};setTimeout(()=>{if(jb.isConnected)say()},900)}
 const pr=$('#press');if(pr){pr.onclick=()=>{store.pressed=true;A.init();A.select();render()};return}
 wireMenu();
}
/* The menu is split into categories. The first screen only shows four big buttons; each category
   opens its own short list, with a Back button (Esc also goes back). */
/* small icons for the menu */

const ic=k=>`<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[k]}</svg></span>`;
const item=(k,b,sm,chev=true)=>`${ic(k)}<span class="tx"><b>${b}</b>${sm?`<small>${sm}</small>`:''}</span>${chev?'<span class="chev" aria-hidden="true">›</span>':''}`;
const TABS=['play','learn','settings','more'];
function menuBody(){const tab=store.menuTab||'';
 const head=(t)=>`<div class="mHead"><button class="btn2 mBack" id="menuBack" aria-label="${L('Back','Volver')}">&larr;</button><h2>${t}</h2></div>`;
 if(tab==='learn')return `<div class="menu mSub">${head(L('Tutorial','Tutorial'))}
   <button class="btn2 mItem" id="howBtn">${item('help',L('How to play','Cómo se juega'),L('The rules of the booth, step by step','Las reglas de la caseta, paso a paso'))}</button>
   <button class="btn2 mItem" id="story">${item('film',L('Watch the story','Ver la historia'),L('Meet the family and Juan','Conoce a la familia y a Juan'))}</button>
   <button class="btn2 mItem" id="demo">${item('clock',L('Demo (5 min)','Demostración (5 min)'),L('A guided tour, nothing is saved','Un recorrido guiado; no se guarda nada'))}</button>${hint()}</div>`;
 /* Settings: a short list; each line shows its current value and opens its own page */
 if(tab==='settings'){const lang=es()?'Español':'English',th={dark:L('Dark','Oscuro'),light:L('Light','Claro'),auto:L('Automatic','Automático')}[themePref()],mo=store.G.motion!==false?L('On','Sí'):L('Off','No');
  const pc=v=>Math.round((v??1)*100)+'%',au=store.G.mute?L('Muted','Silenciado'):`${L('General','General')} ${pc(store.G.volAll)}`;
  return `<div class="menu mSub">${head(L('Settings','Configuración'))}
   <button class="btn2 mItem" data-tab="set:lang">${item('globe',L('Language','Idioma'),lang)}</button>
   <button class="btn2 mItem" data-tab="set:theme">${item('theme',L('Theme','Tema'),th)}</button>
   <button class="btn2 mItem" data-tab="set:motion">${item('motion',L('Animation','Animación'),mo)}</button>
   <button class="btn2 mItem" data-tab="set:audio">${item('vol',L('Audio and voices','Audio y voces'),au)}</button>
   <button class="btn2 mItem" id="keysBtn2">${item('keys',L('Keyboard shortcuts','Atajos de teclado'),L('Press ? anytime','Oprime ? cuando quieras'))}</button>${hint()}</div>`}
 const choice=(attr,val,on,label,sub)=>`<button class="btn2 mItem mChoice ${on?'on':''}" ${attr}="${val}" role="radio" aria-checked="${on}"><span class="ic" aria-hidden="true">${on?`<svg viewBox="0 0 24 24">${IC.check}</svg>`:''}</span><span class="tx"><b>${label}</b>${sub?`<small>${sub}</small>`:''}</span></button>`;
 if(tab==='set:lang')return `<div class="menu mSub" role="radiogroup">${head(L('Language','Idioma'))}
   ${choice('data-lang','es',es(),'Español',L('Menus and help in Spanish; the job stays in English','Menús y ayudas en español; el trabajo sigue en inglés'))}
   ${choice('data-lang','en',!es(),'English',L('Everything in English','Todo en inglés'))}${hint()}</div>`;
 if(tab==='set:theme')return `<div class="menu mSub" role="radiogroup">${head(L('Theme','Tema'))}
   ${[['dark',L('Dark','Oscuro'),L('Easy on the eyes at night','Descansa la vista de noche')],['light',L('Light','Claro'),L('Cream tones, best in daylight','Tonos crema, mejor de día')],['auto',L('Automatic','Automático'),L('Follows your device','Sigue a tu dispositivo')]].map(([k,n,d])=>choice('data-theme-set',k,themePref()===k,n,d)).join('')}${hint()}</div>`;
 if(tab==='set:motion')return `<div class="menu mSub" role="radiogroup">${head(L('Animation','Animación'))}
   ${choice('data-mot','1',store.G.motion!==false,L('On','Sí'),L('Moving scenes, camera and effects','Escenas en movimiento, cámara y efectos'))}
   ${choice('data-mot','0',store.G.motion===false,L('Off','No'),L('Still images and full text at once (calm mode)','Imágenes quietas y texto completo de una vez (modo calmado)'))}${hint()}</div>`;
 if(tab==='set:audio'){const sl=(id,lab,v)=>`<div class="mSlider"><label for="${id}"><span>${lab}</span><b id="${id}V">${Math.round((v??1)*100)}%</b></label><input type="range" id="${id}" min="0" max="100" step="5" value="${Math.round((v??1)*100)}"></div>`;
  return `<div class="menu mSub">${head(L('Audio and voices','Audio y voces'))}
   ${sl('sAll',L('General','General'),store.G.volAll??1)}${sl('sM',L('Music','Música'),store.G.volM??.7)}${sl('sS',L('Sound effects','Efectos de sonido'),store.G.volS??.8)}${sl('sB',L('Ambience (rain, airport)','Ambiente (lluvia, aeropuerto)'),store.G.volAmb??.8)}${sl('sV',L('Voices (English)','Voces (inglés)'),store.G.volV??1)}
   <div class="mRow"><span>${L('Voice speed','Velocidad de voz')}</span><div class="seg"><button class="btn2 ${!store.G.vslow?'on':''}" data-vs="0">${L('Normal','Normal')}</button><button class="btn2 ${store.G.vslow?'on':''}" data-vs="1">${L('Slow','Lenta')}</button></div></div>
   <div class="seg"><button class="btn2 ${store.G.mute?'on':''}" id="tSnd" aria-pressed="${!!store.G.mute}">${store.G.mute?L('Sound off · tap to turn on','Sonido apagado · toca para activar'):L('Mute everything','Silenciar todo')}</button><button class="btn2" id="tTest">&#128266; ${L('Test voice','Probar voz')}</button></div>
   <button class="btn2 mItem" id="tVol">${item('vol',L('Download all the voices','Descargar todas las voces'),L('About 120 MB at once, then they work offline','Unos 120 MB de una vez; después funcionan sin internet'))}</button>
   <button class="btn2 mItem" id="voiceBtn">${item('guide',L('More voice options','Más opciones de voz'),L('Device voice for case figures','Voz del dispositivo para cifras de cada caso'))}</button>${hint()}</div>`}
 if(tab==='more')return `<div class="menu mSub">${head(L('More','Más'))}
   <button class="btn2 mItem" id="cred">${item('team',L('Credits','Créditos'),L('Who made the game, and evaluator access','Quién hizo el juego y acceso para evaluadores'))}</button>
   <button class="btn2 mItem" id="keysBtn">${item('keys',L('Keyboard shortcuts','Atajos de teclado'),L('Play faster without the mouse (press ? anytime)','Juega más rápido sin el mouse (oprime ? cuando quieras)'))}</button></div>`;
 return `<div class="menu mMain">
   <button class="btn mBig" id="play">${item('play',L('Play','Jugar'),L('Continue or start a game','Continúa o empieza una partida'))}</button>
   <button class="btn2 mBig" id="chainBtn">${item('chain',L('Export chain','Cadena exportadora'),L('New · stages 0 and 1: diagnosis and before exporting (test)','Nuevo · etapas 0 y 1: diagnóstico y antes de exportar (prueba)'))}</button>
   <button class="btn2 mBig" data-tab="learn">${item('book',L('Tutorial','Tutorial'),L('How to play, the story and a demo','Cómo se juega, la historia y una demo'))}</button>
   <a class="btn2 mBig" id="teach" href="./profesor.html">${item('chart',L("Teacher's panel",'Panel del profesor'),L('Class results, for teachers','Resultados del curso, para docentes'))}</a>
   <div class="mPair"><button class="btn2 mBig" data-tab="settings">${item('gear',L('Settings','Configuración'),'',false)}</button><button class="btn2 mBig" data-tab="more">${item('more',L('More','Más'),'',false)}</button></div>${hint()}</div>`}
const hint=()=>`<div class="mHint" aria-hidden="true"><span><kbd>↑</kbd> <kbd>↓</kbd> ${L('move','moverse')}</span><span><kbd>Enter</kbd> ${L('open','abrir')}</span><span><kbd>Esc</kbd> ${L('back','volver')}</span><span><kbd>?</kbd> ${L('shortcuts','atajos')}</span></div>`;
function wireMenu(){const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('play',()=>{A.select();store.menuTab='';go('slots')});
 on('chainBtn',()=>{A.select();store.menuTab='';go('chain')});
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{A.select();store.menuTab=b.dataset.tab;render();focusMenu()});
 const parent=t=>t&&t.startsWith('set:')?'settings':'';
 on('menuBack',()=>{A.select();const was=store.menuTab;store.menuTab=parent(was);render();focusMenu(was)});
 on('howBtn',()=>{A.select();go('howto')});on('story',()=>{A.select();playStory('title')});on('demo',()=>{A.select();startDemo()});
 on('cred',()=>{A.select();go('credits')});on('keysBtn',()=>{A.select();shortcutsModal()});on('tVol',()=>{A.select();volModal()});on('voiceBtn',()=>{A.select();voiceModal()});
 document.querySelectorAll('[data-mot]').forEach(b=>b.onclick=()=>{store.G.motion=b.dataset.mot==='1';store.RM=!store.G.motion;document.documentElement.classList.toggle('calm',store.RM);saveG();A.select();render();focusMenu()});
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{store.G.lang=b.dataset.lang;document.documentElement.lang=store.G.lang;saveG();A.select();render();focusMenu()});
 document.querySelectorAll('[data-theme-set]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.themeSet);A.select();render();focusMenu()});
 on('tMus',()=>{store.G.music=!store.G.music;if(store.G.music)store.G.mute=false;saveG();render();focusMenu()});
 on('keysBtn2',()=>{A.select();shortcutsModal()});on('tTest',()=>speakText('All documents use the same figures. Which one do you trust?'));
 document.querySelectorAll('[data-mus]').forEach(b=>b.onclick=()=>{store.G.music=b.dataset.mus==='1';if(store.G.music)store.G.mute=false;saveG();syncAudio();A.select();render();focusMenu()});
 document.querySelectorAll('[data-vs]').forEach(b=>b.onclick=()=>{store.G.vslow=b.dataset.vs==='1';saveG();A.select();render();focusMenu();speakText('All documents use the same figures.')});
 [['sAll','volAll'],['sM','volM'],['sS','volS'],['sB','volAmb'],['sV','volV']].forEach(([id,key])=>{const r=document.getElementById(id);if(!r)return;
  r.oninput=()=>{store.G[key]=+r.value/100;if(key==='volM'&&+r.value>0&&!store.G.music){store.G.music=true;try{syncAudio()}catch(_){}}const v=document.getElementById(id+'V');if(v)v.textContent=r.value+'%';try{A.init();A.setVol()}catch(_){}if(key==='volS')A.tick()};
  r.onchange=()=>{saveG();if(key==='volV'||key==='volAll')speakText('This is the voice volume.')}});
 on('tSnd',()=>{store.G.mute=!store.G.mute;saveG();render();focusMenu()});
 /* keyboard: arrows move between buttons, Esc goes back */
 const menu=document.querySelector('.tt .menu');if(!menu)return;
 menu.onkeydown=e=>{const items=[...menu.querySelectorAll('button,a')];const i=items.indexOf(document.activeElement);
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=items[(i+(e.key==='ArrowDown'?1:items.length-1))%items.length];n&&n.focus()}
  else if(e.key==='Escape'&&store.menuTab){e.preventDefault();const was=store.menuTab;store.menuTab=was.startsWith('set:')?'settings':'';render();focusMenu(was)}}}
function focusMenu(fromTab){setTimeout(()=>{const t=fromTab&&document.querySelector(`[data-tab="${fromTab}"]`);const f=t||document.querySelector('.tt .menu button,.tt .menu a');f&&f.focus({preventScroll:true})},0)}
export function vSlots(){store.S=null;
 app.innerHTML=menuCss+`<div class="tt"><div class="panel"><h2 style="font-size:34px;margin-bottom:16px">${L('Choose a save','Elige una partida')}</h2><div class="menu">
 ${store.G.slots.map((s,i)=>s?`<div class="slotc"><h3>${i+1}. ${esc(s.name)}</h3><div class="small muted">${L('Day','Día')} ${s.day} &middot; $${m0(s.cash)} &middot; ${RANKS[rankOf(s.xp)][1]}${s.over?' &middot; '+(s.alone?L('Alone','Solo'):L('Evicted','Desalojado')):''}${s.won?' &middot; '+L('Certified','Certificado'):''}<br>${L('Last played','Última vez')}: ${esc(s.played||'')}</div>
   <div class="row"><button class="btn" data-cont="${i}">${s.over?L('Start again','Empezar de nuevo'):L('Continue','Continuar')}</button><button class="btn2" data-del="${i}">${L('Delete','Borrar')}</button></div></div>`
  :`<div class="slotc"><h3>${i+1}. ${L('Empty','Vacía')}</h3><button class="btn2" data-new="${i}">${L('New game','Nueva partida')}</button></div>`).join('')}
 <button class="btn2" id="back">&larr; ${L('Back','Volver')}</button></div></div></div>`;
 document.querySelectorAll('[data-cont]').forEach(b=>b.onclick=()=>{const i=+b.dataset.cont;store.G.active=i;
  if(store.G.slots[i].over){const nm=store.G.slots[i].name;store.G.slots[i]=Object.assign(blank(),{name:nm});}
  store.S=store.G.slots[i];if(store.G.storySeen)store.S.introSeen=true;saveG();A.select();if(!store.S.introSeen)playStory('home');else go('home')});
 document.querySelectorAll('[data-new]').forEach(b=>b.onclick=()=>{store.G.active=+b.dataset.new;A.select();go('newgame')});
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const i=+b.dataset.del;modal(`<h2>${L('Delete this save?','¿Borrar esta partida?')}</h2><p>${esc(store.G.slots[i].name)}: ${L('all progress in this slot will be lost.','se perderá todo el avance de esta ranura.')}</p>`,L('Yes, delete','Sí, borrar'),()=>{store.G.slots[i]=null;saveG();render()},L('Cancel','Cancelar'))});
 $('#back').onclick=()=>go('title');
}
export function vNew(){
 app.innerHTML=menuCss+`<div class="tt"><div class="panel"><h2 style="font-size:32px;margin-bottom:8px">${L('New game','Nueva partida')}</h2>
 <div class="boss" style="text-align:left;margin:14px 0"><div class="face">${sp('boss',4)}</div><div><b>Juan, Export Manager</b><br>${L('Welcome to El Dorado Cargo. I need a sharp analyst at the booth. What is your name?','Bienvenido a El Dorado Cargo. Necesito un analista atento en la caseta. ¿Cómo te llamas?')}</div></div>
 <form id="nf"><input class="nm" id="nmIn" maxlength="16" autocomplete="off" placeholder="${L('Your name','Tu nombre')}" aria-label="${L('Your name','Tu nombre')}">
 <p class="small" style="text-align:left;margin:14px 0 6px">${L('Your family (optional, you can change it later)','Tu familia (opcional, puedes cambiarlo después)')}</p>
 <div class="famIn">${famPicker('fn_')}</div>
 <label class="vet" style="display:flex;gap:10px;align-items:flex-start;text-align:left;background:var(--wall);padding:10px 12px;border-radius:6px;margin-top:14px;cursor:pointer"><input type="checkbox" id="vetIn" style="width:22px;height:22px;flex:none;margin-top:2px;accent-color:#f2b84b"><span><b>${L('I have played before','Ya he jugado antes')}</b><br><span class="small muted">${L('Skip the story, the review, the interview and the guided package. You start at the desk directly.','Saltar la historia, el repaso, la entrevista y el paquete guiado. Empiezas directo en el escritorio.')}</span></span></label>
 <div class="mrow"><button type="button" class="btn2" id="back">${L('Back','Volver')}</button><button class="btn" type="submit">${L('Start working','Empezar a trabajar')}</button></div></form></div></div>`;
 store.pickKinds={mom:'mom',sis:'sis',gma:'gma',dog:'dog'};wireFamPicker('fn_');$('#nmIn').focus();
 $('#nf').onsubmit=e=>{e.preventDefault();const nm=$('#nmIn').value.replace(/\s+/g,' ').trim().slice(0,16)||'Trader';const fns={};FAM.forEach(([k])=>{const v=($('#fn_'+k).value||'').replace(/\s+/g,' ').trim().slice(0,14);if(v)fns[k]=v});const vet=$('#vetIn').checked;store.S=Object.assign(blank(),{name:nm,introSeen:vet,famNames:fns,famKind:Object.assign({},store.pickKinds)},vet?{lessons:LESSONS.map((_,i)=>i),tutDone:true,coach:true,ivSkipped:true}:{});store.G.slots[store.G.active]=store.S;if(vet)store.G.storySeen=true;saveG();A.good();/* a new game starts with the story, unless the player said they have played before */if(vet)go('home');else playStory('home')};
 $('#back').onclick=()=>go('slots');
}
export function vCredits(){
 app.innerHTML=menuCss+`<div class="tt"><div class="panel"><h2 style="font-size:34px;margin-bottom:14px">${L('Credits','Créditos')}</h2>
 <p>${L('Idea and direction','Idea y dirección')}: <b>Juan</b>, ${L('International Trade student','estudiante de Comercio Internacional')}</p>
 <p>${L('Game, art and music made with Claude. Music: "Border March", an original theme.','Juego, arte y música hechos con Claude. Música: «Border March», tema original.')}</p>
 <p class="small muted">${L('Companies, people, flights and figures are invented for practice. Trade rules (Incoterms 2020, volumetric weight, FOB on the DEX) are real, but always check official sources at work.','Las empresas, personas, vuelos y cifras son inventados para practicar. Las reglas (Incoterms 2020, peso volumétrico, FOB en la DEX) son reales, pero en el trabajo verifica siempre las fuentes oficiales.')}</p>
 <p class="small muted">${L('Version','Versión')} 5.1</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between"><button class="btn2" id="back">&larr; ${L('Back','Volver')}</button><button class="btn2" id="evBtn" style="font-size:13px">${store.G.eval?L('Evaluator access: ON','Acceso para evaluadores: activo'):L('Evaluator access','Acceso para evaluadores')}</button></div></div></div>`;
 $('#back').onclick=()=>go('title');
 $('#evBtn').onclick=()=>{A.select();modal(`<h2>${L('Evaluator access','Acceso para evaluadores')}</h2><p>${L('For teachers and experts who validate the simulator. It shows the Codes tab and, on the Desk, a button to open level 2 without playing ten days.','Para docentes y expertos que validan el simulador. Muestra la pestaña Códigos y, en el Escritorio, un botón para abrir el nivel 2 sin jugar diez días.')}</p>`,store.G.eval?L('Turn off','Desactivar'):L('Turn on','Activar'),()=>{store.G.eval=!store.G.eval;store.G.codesOn=store.G.eval;saveG();toast(store.G.eval?L('Evaluator access on.','Acceso para evaluadores activo.'):L('Evaluator access off.','Acceso para evaluadores desactivado.'));render()},L('Cancel','Cancelar'))};
}
