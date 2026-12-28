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
export function saveG(){try{if(store.S&&!store.S.demo)store.G.slots[store.G.active]=store.S;localStorage.setItem(GKEY,JSON.stringify(store.G))}catch(e){}}
export const save=()=>{if(store.S)store.S.played=today();saveG()};
