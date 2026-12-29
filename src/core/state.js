/* core/state.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from './store.js';
import {SCHEMA_VERSION,migrateSlot,migrateGame} from './save/schema.js';
import {today} from './util.js';
import {GKEY} from './settings.js';
import {PRODUCTS} from '../data/trade.js';
/* ================= state per slot ================= */
export const blank=()=>({schemaVersion:SCHEMA_VERSION,name:'Trader',xp:0,lessons:[],shifts:0,cases:0,found:0,byType:{},streak:0,lastDay:'',badges:[],claimed:[],cards:[],cardsClaimed:[],gloss:[],coach:false,es:false,
 day:1,cash:40,owned:[],station2:'march',scanDay:0,cur:null,carry:[],last:null,expDue:false,extra:null,
 family:{mom:{st:'ok',sd:0,left:false},sis:{st:'ok',sd:0,left:false},gma:{st:'ok',sd:0,left:false},dog:{st:'ok',sd:0,left:false}},mood:2,rentMiss:0,noFun:0,late:false,won:false,over:false,introSeen:false,role:'docs',l2:false,lessons2:[],carry2:[],coach2:false,seed:Math.floor(Math.random()*1e6)+1,created:today(),played:today(),morning:null});
export const relink=c=>{if(c&&c.p)c.p=PRODUCTS.find(p=>p.key===c.p.key)||c.p;return c};
export function fixSlot(o){o=migrateSlot(o);const s=Object.assign(blank(),o);if(!o.seed)s.seed=Math.floor(Math.random()*1e6)+1;if(!s.family||!s.family.mom)s.family=blank().family;if(s.cur&&!s.cur.zs){s.cur.zs=['sum','inv','pl','awb','dex'];s.cur.posn=null;s.cur.tab='sum'}if(s.last&&!s.last.ledger)s.last=null;if(s.cur&&s.cur.cases)s.cur.cases.forEach(relink);(s.carry||[]).forEach(relink);return s}
migrateGame(store.G);store.G.slots=store.G.slots.map(x=>x?fixSlot(x):null);
if(/^#(codigos|evaluador)$/i.test(location.hash||'')){store.G.codesOn=true;if(/evaluador/i.test(location.hash))store.G.eval=true}
/* two tabs of the same game: when another tab saves, this one stops saving (it would overwrite the newer progress)
   and asks to reload, which loads the newer save. */
let staleG=false;
export const gameIsStale=()=>staleG;
if(typeof window!=='undefined')window.addEventListener('storage',e=>{if(e.key!==GKEY||staleG)return;staleG=true;
 try{const d=document.createElement('div');d.id='staleG';d.setAttribute('role','alertdialog');d.style.cssText='position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:rgba(10,10,16,.82);font:15px/1.5 Inter,system-ui;color:#fff;padding:20px';
  const es=(store.G&&store.G.lang)==='es';d.innerHTML=`<div style="max-width:420px;background:#1d2130;border:1px solid #3a4256;border-radius:12px;padding:20px;text-align:center"><h2 style="margin:0 0 8px;font-size:19px">${es?'La partida cambió en otra pestaña':'Your game changed in another tab'}</h2><p style="margin:0 0 14px">${es?'Para no borrar lo que hiciste allá, esta pestaña ya no guarda. Recárgala para seguir con lo más reciente.':'To avoid erasing what you did there, this tab no longer saves. Reload it to continue with the latest progress.'}</p><button id="staleReload" style="font:600 15px Inter;padding:10px 18px;border-radius:8px;border:0;background:#e6457a;color:#fff;cursor:pointer">${es?'Recargar':'Reload'}</button></div>`;
  document.body.appendChild(d);const b=document.getElementById('staleReload');b.onclick=()=>location.reload();b.focus()}catch(_){}});
export function saveG(){if(staleG)return;try{if(store.S&&!store.S.demo)store.G.slots[store.G.active]=store.S;localStorage.setItem(GKEY,JSON.stringify(store.G));store.noSave=false}catch(e){warnNoSave()}}
/* a full or blocked storage: say it once per session instead of losing the progress in silence */
let warned=false;function warnNoSave(){store.noSave=true;if(warned||typeof document==='undefined'||!document.body)return;warned=true;const es=(store.G&&store.G.lang)==='es',d=document.createElement('div');d.id='noSave';d.setAttribute('role','alert');
 d.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:99998;max-width:560px;margin:0 auto;background:#fff1d6;color:#3a2a08;border:2px solid #c77d16;border-radius:10px;padding:10px 14px;font:14px/1.45 Inter,system-ui;display:flex;gap:10px;align-items:center';
 const t=document.createElement('span');t.style.flex='1';t.textContent=es?'Este navegador no está guardando tu avance (almacenamiento lleno o bloqueado). Copia tu código de resultado antes de cerrar.':'This browser is not saving your progress (storage full or blocked). Copy your result code before closing.';
 const b=document.createElement('button');b.textContent='OK';b.style.cssText='font:600 14px Inter;padding:6px 12px;border-radius:7px;border:0;background:#8a4b00;color:#fff;cursor:pointer';b.onclick=()=>d.remove();d.append(t,b);document.body.appendChild(d)}
export const save=()=>{if(store.S)store.S.played=today();saveG()};
