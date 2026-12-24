/* ui/volume.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {$} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {saveG} from '../core/state.js';
import {hud,syncAudio} from './header.js';
import {modal} from './modals.js';
import {isSlow,setSlow,packs,packStatus,downloadPack} from '../voice/voices.js';
import {speakText} from '../voice/speech.js';
/* ================= VOLUME ================= */
export function volModal(){A.init();const row=(id,lab,val)=>`<div class="vrow"><label for="${id}"><b>${lab}</b><span id="${id}V">${Math.round(val*100)}%</span></label><input type="range" id="${id}" min="0" max="100" step="5" value="${Math.round(val*100)}"></div>`;
 modal(`<h2>${L('Audio and voices','Audio y voces')}</h2><style>.vrow{text-align:left;margin:14px 0}.vrow label{display:flex;justify-content:space-between;margin-bottom:6px}.vrow input{width:100%;height:34px;accent-color:#f2b84b}</style>
 ${row('vA',L('General','General'),store.G.volAll??1)}${row('vM','&#9835; '+L('Music','Música'),store.G.volM??.7)}${row('vS',L('Sound effects','Efectos de sonido'),store.G.volS??.8)}${row('vB',L('Ambience (rain, airport)','Ambiente (lluvia, aeropuerto)'),store.G.volAmb??.8)}${row('vV',L('Voices (English)','Voces (inglés)'),store.G.volV??1)}
 <div class="seg" style="justify-content:center;margin-top:8px"><button class="btn2 ${store.G.music&&!store.G.mute?'on':''}" id="vMus">${store.G.music?L('Music on','Música sí'):L('Music off','Música no')}</button><button class="btn2 ${store.G.mute?'on':''}" id="vMute">${store.G.mute?L('Muted','Silenciado'):L('Mute all','Silenciar todo')}</button></div>
 <div style="text-align:left;margin-top:14px"><b>${L('English voices','Voces en inglés')}</b><div class="seg" style="margin-top:6px"><button class="btn2" id="vSlowB"></button></div>
 <div class="small" style="margin-top:8px"><b>${L('Audio for offline use','Audio sin conexión')}</b><div id="vPacks" class="muted">${L('Loading…','Cargando…')}</div></div></div>
 <p class="small muted" style="margin-top:10px">${L('Tip: on iPhone, the side silent switch also mutes the game.','Consejo: en iPhone, el interruptor lateral de silencio también silencia el juego.')}</p>`,L('Done','Listo'),()=>{saveG();hud()});
 const lay=$('#layer'),upd=(id,key)=>{const r=lay.querySelector('#'+id);r.oninput=()=>{store.G[key]=+r.value/100;lay.querySelector('#'+id+'V').textContent=r.value+'%';A.setVol();if(key==='volS')A.tick()};r.onchange=()=>{saveG();if(key==='volV')speakText('This is the voice volume.')}};
 upd('vA','volAll');upd('vM','volM');upd('vS','volS');upd('vB','volAmb');upd('vV','volV');
 wireVoicePanel(lay);
 lay.querySelector('#vMus').onclick=e=>{store.G.music=!store.G.music;if(store.G.music&&store.G.mute)store.G.mute=false;saveG();syncAudio();hud();e.target.textContent=store.G.music?L('Music on','Música sí'):L('Music off','Música no');e.target.classList.toggle('on',store.G.music&&!store.G.mute)};
 lay.querySelector('#vMute').onclick=e=>{store.G.mute=!store.G.mute;saveG();syncAudio();hud();e.target.textContent=store.G.mute?L('Muted','Silenciado'):L('Mute all','Silenciar todo');e.target.classList.toggle('on',store.G.mute)}}

/* Voices: slow or normal speed, and the offline audio packs (one per lesson or scene). */
function wireVoicePanel(lay){const b=lay.querySelector('#vSlowB');const lab=()=>{b.textContent=isSlow()?L('Speed: slow','Velocidad: lenta'):L('Speed: normal','Velocidad: normal');b.classList.toggle('on',isSlow())};lab();
 b.onclick=()=>{setSlow(!isSlow());saveG();lab();speakText('All documents use the same figures.')};
 const box=lay.querySelector('#vPacks');packs().then(async list=>{const ready=list.filter(p=>p.ready);
  if(!ready.length){box.textContent=L(`The recorded voices are not generated yet (${list.reduce((a,p)=>a+p.total,0)} sentences in ${list.length} packs). Meanwhile the game uses this device's voice, which also works offline.`,`Las voces grabadas aún no están generadas (${list.reduce((a,p)=>a+p.total,0)} frases en ${list.length} paquetes). Mientras tanto el juego usa la voz de este dispositivo, que también funciona sin conexión.`);return}
  box.innerHTML=ready.map(p=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:4px 0"><span>${p.title} · ${p.ready}/${p.total}</span><button class="btn2" data-pk="${p.id}">…</button></div>`).join('');
  for(const p of ready){const btn=box.querySelector(`[data-pk="${p.id}"]`),st=await packStatus(p.id),have=st.cached>=p.ready;btn.textContent=have?L('Offline ✓','Sin conexión ✓'):L('Download','Descargar');btn.disabled=have;
   btn.onclick=async()=>{btn.textContent=L('Downloading…','Descargando…');const r=await downloadPack(p.id).catch(()=>({ok:false}));btn.textContent=r.ok?L('Offline ✓','Sin conexión ✓'):L('Try again','Reintentar');btn.disabled=r.ok}}})}
