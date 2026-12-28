/* ui/header.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {audioCue,pickCue} from '../audio/cues.js';
import {$,esc,m0} from '../core/util.js';
import {SHIFT_SECS} from '../core/settings.js';
import {L,ix} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {save,saveG} from '../core/state.js';
import {go} from './router.js';
import {rankOf} from '../core/progress.js';
import {volModal} from './volume.js';
import {moodChip} from '../core/mood.js';
import {svgIcon} from './icons.js';
/* ================= header ================= */
const NAV_IC={home:'desk',guide:'guide',shop:'shop',rewards:'trophy',glossary:'words',save:'save',codes:'code'};
export const NAV=[['home',['Desk','Escritorio']],['guide',['Guide','Guía']],['shop',['Shop','Tienda']],['rewards',['Rewards','Premios']],['glossary',['Words','Palabras']],['save',['Save','Guardar']],['codes',['Codes','Códigos']]];
export const clockText=t=>{const mins=6*60+Math.floor(t/SHIFT_SECS*720);return String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0')};
export function hud(){
 document.body.classList.toggle('ingame',!!store.S&&!['title','slots','newgame','credits','ending','story','chain'].includes(store.view));
 $('#helpBtn').innerHTML=svgIcon('help')+'<span class="hbl">'+L('Help','Ayuda')+'</span>';$('#helpBtn').title=L('Help for this screen','Ayuda de esta pantalla');$('#mus').innerHTML=svgIcon('music')+'<span class="hbl">'+L('Music','Música')+'</span>';$('#mus').title=L('Music (M)','Música (M)');$('#snd').title=L('Volume and voices (V)','Volumen y voces (V)');$('#menuBtn').title=L('Main menu','Menú principal');$('#mus').classList.toggle('off',!store.G.music||store.G.mute);
 $('#snd').innerHTML=svgIcon(store.G.mute?'mute':'vol')+'<span class="hbl">'+L('Volume','Volumen')+'</span>';$('#snd').classList.toggle('off',store.G.mute);
 $('#menuBtn').innerHTML=svgIcon('menu')+'<span class="hbl">'+L('Menu','Menú')+'</span>';
 if(!store.S)return;const r=rankOf(store.S.xp),cur=store.S.cur;
 $('#hud').innerHTML=`<span class="chip">${L('Day','Día')} <b>${store.S.day}</b></span>${cur&&store.view==='shift'?`<span class="chip" id="clockChip">&#9719; <b id="clock">${clockText(cur.time)}</b></span>`:''}<span class="chip">$ <b>${m0(store.S.cash)}</b></span>${['shift','endday','home'].includes(store.view)&&(cur||store.S.anger>0||(store.S.pstreak||0)>=3)?moodChip():''}<span class="chip">${esc(store.S.name)}</span>`;
 $('#nav').innerHTML=NAV.filter(([k])=>k!=='codes'||store.G.codesOn).map(([k,n],i)=>`<button data-go="${k}" title="${n[ix()]}${i<6?` (${i+1})`:''}" aria-keyshortcuts="${i<6?i+1:''}" class="${store.view===k||(store.view==='lesson'&&k==='train')||((store.view==='shift'||store.view==='endday')&&k==='home')?'on':''}">${svgIcon(NAV_IC[k])}<span class="nl">${n[ix()]}</span></button>`).join('');
 document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>{A.select();go(b.dataset.go)})}
export function syncAudio(){if(store.view==='cinematic')return;A.ambient(store.view==='shift'&&!!store.S&&!!store.S.cur);audioCue(pickCue())}
$('#snd').onclick=()=>{A.select();volModal()};
$('#helpBtn').onclick=()=>{A.select();import('./tour.js').then(m=>m.helpModal())};
$('#mus').onclick=()=>{store.G.music=!store.G.music;if(store.G.music&&store.G.mute)store.G.mute=false;saveG();hud();syncAudio()};
$('#menuBtn').onclick=()=>{save();go('title')};
$('#goHome').onclick=()=>go('home');
