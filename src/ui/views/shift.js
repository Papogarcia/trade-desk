/* ui/views/shift.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,esc} from '../../core/util.js';
import {SHIFT_SECS} from '../../core/settings.js';
import {L,es,ix} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {EVENTS,SHOP} from '../../data/trade.js';
import {save,saveG} from '../../core/state.js';
import {go} from '../router.js';
import {toast} from '../fx.js';
import {sceneEvent,setSky} from '../../scene/scene.js';
import {beltBox} from '../../scene/level1.js';
import {hud,syncAudio} from '../header.js';
import {PAPERS,startTimer,wide} from '../../core/day.js';
import {applyHL,paperHTML,stripHTML,sumKeys} from '../documents.js';
import {decide} from '../../core/rules.js';
import {vFeedback,vFeedback2} from './feedback.js';
import {endDay} from '../../core/economy.js';
import {closeGuideDrawer,openGuideDrawer} from './guide.js';
import {calcCss,calcHTML,wireCalc} from '../calculator.js';
import {vOps} from './ops.js';
import {coach,phone,showIntro} from '../modals.js';
import {tutStart} from '../tutorial.js';
import {showMean} from '../help.js';
import {deskItems,deskStamps,fitDesk,shelfHTML} from '../../scene/items.js';
import {deskProps} from '../../scene/booth.js';
/* ================= SHIFT VIEW ================= */
export const MTITLE={sum:['ORDER SUMMARY','Resumen'],inv:['INVOICE','Factura'],pl:['PACKING LIST','Lista de empaque'],awb:['AIR WAYBILL','Guía aérea'],dex:['DRAFT FOR DIAN','Borrador (SAE → DEX)'],};
export const MINI=.26,miniPos=id=>{const sf=$('#surf'),H=sf?sf.clientHeight:640,g=Math.max(70,Math.min(112,(H-220)/4));return [14,10+PAPERS.indexOf(id)*g]};
export function defaultPos(W){const sx=196,x0=sx+390*store.G.zoom+18;return {sum:[sx,14],inv:[x0,14],pl:[x0,14],awb:[x0,14],dex:[x0,14]}}
export function isOpen(id){const s=store.S.cur;s.open=s.open||['sum'];return s.open.includes(id)}
export function openP(id){const s=store.S.cur;s.open=s.open||['sum'];if(id!=='sum')s.open=s.open.filter(x=>x==='sum');if(!s.open.includes(id))s.open.push(id);s.zs=s.zs.filter(x=>x!==id).concat(id);A.paper();save();layoutDesk()}
export function closeP(id){const s=store.S.cur;s.open=(s.open||[]).filter(x=>x!==id);A.paper();save();layoutDesk()}
export function vShift(){
 const s=store.S.cur;if(!s){go('home');return}
 if(s.phase==='feedback')return s.kind==='log'?vFeedback2():vFeedback();
 if(s.phase==='done'){endDay();return}
 if(s.kind==='log')return vOps();
 const c=s.cases[s.i],E=EVENTS[s.ev],W=wide();if(s._hlc!==s.i){s._hlc=s.i;store.HLK=[]}
 if(c.urgent===undefined)c.urgent=E.urgent===s.i;
 if(c.urgent&&s.urgentStart===null)s.urgentStart=s.time;
 setSky(s.time/SHIFT_SECS);
 const deco=SHOP.filter(x=>store.S.owned.includes(x.id)&&!x.fn);
 app.innerHTML=`
<style>
.shw{max-width:1240px;margin:0 auto;padding:0 0 120px}
.top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;background:#2a2431;border:10px solid #3a3542;border-top:0;border-bottom:0}
.top h1{font-size:clamp(18px,2.6vw,26px)}
.evb{background:var(--panel);color:var(--gold);font-family:'Pixelify Sans';padding:2px 8px;border-radius:4px;font-size:15px}
.dots{display:flex;gap:5px}.dots i{width:22px;height:10px;background:var(--panel)}.dots i.on{background:var(--gold)}.dots i.ok{background:var(--ok)}.dots i.no{background:var(--no)}
.urgent{background:var(--no);color:#fff;font-family:'Pixelify Sans';padding:6px 12px;font-size:17px}
.tools{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 14px;background:#2a2431;border:10px solid #3a3542;border-top:0;border-bottom:0}
.tools button{min-height:38px;padding:4px 12px;font-family:'Pixelify Sans';font-weight:500}
.tools .hint{font-size:13px;color:var(--soft);margin-left:auto}
.surf{position:relative;height:max(640px,calc(100vh - 250px));overflow:hidden;background:repeating-linear-gradient(90deg,#00000010 0 2px,transparent 2px 60px),linear-gradient(var(--desk),var(--desk2));border:10px solid #3a3542;border-top:0;--z:${store.G.zoom}}
.deco{position:absolute;line-height:0;filter:drop-shadow(3px 4px 0 #0005);pointer-events:none}
.lampglow{position:absolute;right:2%;top:18%;width:360px;height:360px;background:radial-gradient(#ffe9a855,transparent 65%);pointer-events:none}
.fnb{position:absolute;background:#0003;border-radius:6px;padding:6px;line-height:0;min-height:0;box-shadow:none;z-index:2}
.paper{position:absolute;width:620px;background:var(--paper);color:#2a241c;box-shadow:4px 6px 0 #2a1f16;transform:scale(var(--z));transform-origin:0 0;font-size:15px}
.paper.sumP{width:390px;background:#fff8e6}
.surf .paper{transition:left .3s cubic-bezier(.2,.8,.3,1),top .3s cubic-bezier(.2,.8,.3,1),transform .3s cubic-bezier(.2,.8,.3,1),box-shadow .2s}
.surf .paper.drag{transition:none}
.surf .paper.mini{transform:scale(${MINI});cursor:pointer;box-shadow:10px 14px 0 #1d150f}
.surf .paper.mini:hover{transform:scale(${MINI+.02}) translateY(-10px)}
.mlab{display:none}
.surf .paper.mini .mlab{display:flex;flex-direction:column;align-items:center;justify-content:center;position:absolute;left:0;right:0;top:0;height:300px;z-index:3;background:linear-gradient(#2a241cee,#2a241cdd);color:#f3ead3;text-align:center;padding:20px;border-bottom:12px solid #f2b84b}
.mlab b{font:800 64px/1 Inter,sans-serif;letter-spacing:2px}.mlab small{font:600 44px/1.2 Inter,sans-serif;color:var(--gold);margin-top:14px}
.mlab i{position:absolute;right:24px;top:20px;font:800 54px Inter;font-style:normal;background:#d23b3b;color:#fff;border-radius:50%;width:84px;height:84px;display:grid;place-items:center}
.sumP .mlab{background:linear-gradient(#1f4a2eee,#1f4a2edd)!important}
.pmin{margin-right:10px;vertical-align:2px;min-height:0;width:28px;height:24px;padding:0;background:#2a241c;color:#f3ead3;border-radius:4px;font:800 16px/1 Inter;box-shadow:0 2px 0 #0008;cursor:pointer}
.surf .paper.mini .pmin{display:none}
.paper.front{box-shadow:6px 10px 0 #1d150f}
.ph{display:flex;justify-content:space-between;gap:8px;align-items:center;background:#e3d6b4;padding:7px 12px;font-family:'Pixelify Sans';font-size:18px;cursor:grab;touch-action:none;user-select:none;border-bottom:2px solid #2a241c}
.ph:active{cursor:grabbing}.sumP .ph{background:#cfe9d4}
.ph .pn{font-family:'IBM Plex Mono';font-size:12.5px}
.pb{padding:12px 16px 14px}
.paper [data-k],.sumStrip [data-k]{transition:background .2s}
tr[data-k].hl th,tr[data-k].hl td,span[data-k].hl,.sumStrip [data-k].hl{background:#ffe27a!important;box-shadow:0 0 0 2px #e0a800 inset}
.cnt{background:var(--no);color:#fff;border-radius:3px;padding:0 6px;font-family:Inter;font-size:12px}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:8px 18px;margin-bottom:10px}
.lb{display:block;font-size:12.5px;color:#7a705f}
.tm{border-bottom:1px dotted currentColor;cursor:help}
.scroll{overflow-x:auto}
table.dt,table.kv{width:100%;border-collapse:collapse;margin-bottom:8px}
.dt th{background:#2a241c;color:var(--paper);text-align:left;padding:6px;font-weight:600;font-size:12.5px;white-space:nowrap}
.dt td{padding:6px;border-bottom:1px solid #d9ccab;white-space:nowrap;font-family:'IBM Plex Mono',monospace;font-size:13.5px}.dt td:first-child{white-space:normal;font-family:Inter}
.dt tr.tot td{font-weight:700;background:#e9dfc4}
.kv th{text-align:left;font-weight:600;padding:6px 10px 6px 0;width:36%;vertical-align:top;font-size:13.5px}
.kv td{padding:6px 0;border-bottom:1px solid #d9ccab}
.f{cursor:pointer;padding:1px 3px;border-bottom:2px dotted #8a7d63}
.f:hover{background:#f6d0cc}.f.fl{background:var(--no);color:#fff;border-bottom-color:transparent}
.note{font-size:13px;margin:4px 0 0;color:#7a705f}
.mark{position:absolute;left:50%;top:45%;--r:-12deg;font-family:'Pixelify Sans';font-size:58px;padding:4px 18px;border:6px solid currentColor;border-radius:8px;transform:translate(-50%,-50%) rotate(var(--r));pointer-events:none;animation:slam .22s ease-in;background:#ffffff33;z-index:5}
.mark.ap{color:var(--ok)}.mark.rj{color:var(--no)}
@keyframes slam{from{transform:translate(-50%,-50%) rotate(var(--r)) scale(1.8);opacity:0}to{transform:translate(-50%,-50%) rotate(var(--r)) scale(1);opacity:1}}
.shake{animation:shake .25s}@keyframes shake{25%{transform:translate(3px,2px)}50%{transform:translate(-3px,-1px)}75%{transform:translate(2px,-2px)}}
.stackw{background:linear-gradient(var(--desk),var(--desk2));border:10px solid #3a3542;border-top:0;padding:10px;--z:${store.G.zoom}}
.tabs{display:flex;gap:3px;overflow-x:auto}
.tabs button{flex:none;background:#cdbf9c;color:#2a241c;border-radius:6px 6px 0 0;min-height:40px;padding:6px 10px;font-family:'Pixelify Sans';font-weight:500;font-size:15px;box-shadow:none}
.tabs button.on{background:var(--paper)}
.paper.flat{position:relative;width:auto;transform:none;font-size:calc(15px * var(--z))}
.paper.flat .ph{cursor:default}
body:has(.rstamp.armed) .paper{cursor:pointer}
.sumStrip{position:sticky;z-index:20;background:#e7f4ea;color:#1d3a26;border:2px solid #2a241c;border-radius:6px;margin:0 0 8px;box-shadow:0 4px 0 #0004;font-size:13px}
.ssH{display:flex;justify-content:space-between;align-items:center;width:100%;background:#cfe9d4;color:#1d3a26;border-radius:4px 4px 0 0;min-height:38px;padding:4px 10px;font:700 14px Inter;box-shadow:none}
.ssH small{font-weight:600;color:#3d6b4a}
.ssB{max-height:28vh;overflow:auto;padding:4px 10px 6px;font-family:'IBM Plex Mono';line-height:1.45}
.ssB b{font-family:Inter;color:#3d6b4a;font-size:12px;margin-right:4px}
.sumStrip.off .ssB{display:none}.sumStrip.off .ssH{border-radius:4px}
.decoRow{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end;margin-top:12px}
${calcCss}
.stamps{position:fixed;left:0;right:0;bottom:0;background:var(--panel);border-top:3px solid #0d0c11;z-index:70;padding:10px 0 calc(10px + env(safe-area-inset-bottom))}
.stamps .wrap{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.stamps .grow{flex:1;font-size:14px;color:var(--soft);min-width:150px}
.tray{display:flex;gap:18px;align-items:flex-end;background:#3a3542;border:3px solid #0d0c11;border-radius:8px;padding:6px 14px 4px;box-shadow:inset 0 4px 0 #0003}
.rstamp{position:relative;width:96px;height:62px;cursor:grab;touch-action:none;user-select:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;transition:transform .12s}
.rstamp:hover{transform:translateY(-4px)}.rstamp.armed{transform:translateY(-10px);filter:drop-shadow(0 0 6px #f2b84b)}
.rstamp .knob{width:30px;height:26px;border-radius:14px 14px 6px 6px;background:linear-gradient(#a8743f,#7a4b2a);border:3px solid #2a1a12}
.rstamp .neck{width:14px;height:8px;background:#5a3a22;border-left:3px solid #2a1a12;border-right:3px solid #2a1a12}
.rstamp .base{width:96px;height:22px;border:3px solid #2a1a12;border-radius:4px;display:grid;place-items:center;font-family:'Pixelify Sans';font-size:15px;color:#fff;letter-spacing:.5px}
.rstamp.ap .base{background:#2f7d47}.rstamp.rj .base{background:#b8362d}
.rstamp:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.stamps .nsShort{display:none}
@media(max-width:700px){#stage.shift{height:200px;min-height:200px;touch-action:pan-y;border-width:6px}
.stamps{padding:6px 0 calc(6px + env(safe-area-inset-bottom))}.stamps .wrap{gap:8px;flex-wrap:nowrap;padding:0 10px}
.stamps .grow{font-size:12.5px;line-height:1.35;min-width:0}.stamps .nsLong{display:none}.stamps .nsShort{display:inline}
.tray{gap:10px;padding:4px 8px 3px;flex:none}.rstamp{width:70px;height:50px}.rstamp .base{width:70px;height:20px;font-size:11px;letter-spacing:0}.rstamp .knob{width:24px;height:20px}.rstamp .neck{height:6px}}
.ghost{position:fixed;z-index:95;pointer-events:none;transform:translate(-50%,-85%) rotate(-8deg) scale(1.15);filter:drop-shadow(6px 10px 0 #0006)}
.ghost.press{transition:transform .12s ease-in;transform:translate(-50%,-80%) rotate(-8deg) scale(.95)}
.ghost.back{transition:all .25s ease-out;opacity:0}
.stp{font-family:'Pixelify Sans';font-size:20px;padding:10px 20px;min-height:52px;color:#fff;border-radius:6px}
.stp.ap{background:var(--ok);box-shadow:0 5px 0 #24603a}.stp.rj{background:var(--no);box-shadow:0 5px 0 #7f2621}
.stp:active{transform:translateY(4px);box-shadow:none}.stp kbd{font-family:inherit;font-size:13px;opacity:.7;margin-left:6px}
@media(max-width:600px){.stamps .grow{flex-basis:100%;font-size:13px}.tray{margin:0 auto}.rstamp{width:84px}.rstamp .base{width:84px}}
</style>
<div class="belt"><span class="box ${s.arrive?'in':''}" id="box"><img src="${beltBox(((s.cases||[])[s.i]||{}).p?s.cases[s.i].p.key:'roses')}" width="120" height="76" alt="" style="image-rendering:pixelated;display:block"></span></div>
<div class="shw ${W?'wide':''}" id="desk">
 <div class="top"><div class="topL"><div class="led"><span class="evb">${esc(E.n[ix()])}</span> <span class="ledt">${L('PKG','PAQ')} ${s.i+1}/${s.cases.length}${s.i<s.carried?' '+L('(YESTERDAY)','(DE AYER)'):''} &middot; ${c.ex.apt} &#9992; ${c.im.apt}</span></div><h1 class="slabel"><i class="bc"></i>${esc(c.p.name)} &rarr; ${esc(c.im.n)}</h1></div>${shelfHTML()}
 <div class="dots">${s.cases.map((x,i)=>`<i class="${i<s.i?(s.res[i]&&s.res[i].ok?'ok':'no'):i===s.i?'on':''}"></i>`).join('')}</div></div>
 ${c.urgent?`<div class="urgent">${L('URGENT FLIGHT','VUELO URGENTE')} &middot; <span id="urg">${Math.max(0,90-(s.time-s.urgentStart))}${L('s left for the bonus',' s para el bono')}</span></div>`:''}
 <div class="tools"><button class="btn2" id="zOut" aria-label="Zoom out">&minus;</button><button class="btn2" id="zIn" aria-label="Zoom in">+</button><span class="small" id="zV">${Math.round(store.G.zoom*100)}%</span>
  <button class="btn" id="guideBtn">${L('Guide','Guía')} (G)</button>
  ${W?`<button class="btn2" id="tidy">${L('Tidy up','Ordenar')}</button>`:''}
  ${store.S.owned.includes('radio')?`<button class="btn2" id="radioBtn">${L('Radio','Radio')}</button>`:''}${store.S.owned.includes('scan')?`<button class="btn2" id="scanBtn">${L('Scanner','Escáner')}</button>`:''}
  ${W?'<div id="flagInfo" class="ledInfo"></div>':''}<span class="hint">${W?L('Click a paper in the tray to open it; – puts it back. Drag by the top bar. Tap dotted values to flag them.','Haz clic en un papel de la bandeja para agrandarlo; el botón – lo guarda. Arrástralo por su barra. Toca los valores punteados para marcarlos.'):L('Tap dotted values to flag them.','Toca los valores punteados para marcarlos.')}${es()?' '+L('','Toca un título subrayado para ver su traducción. Mantén presionado un valor para ver qué significa.'):''}</span></div>
 ${W?`<div class="surf" id="surf">
   ${deskProps()}
   ${store.S.owned.includes('lamp')?'<div class="lampglow"></div>':''}
   ${deskItems()}${deskStamps()}<div class="trayCap">${L('Click a paper to open it','Clic en un papel para abrirlo')}</div>
   ${calcHTML()}
   ${PAPERS.map(id=>paperHTML(id,c,s.flags)).join('')}
  </div>`
 :`<div class="stackw"><div class="tabs" id="tabs"></div><div id="docArea"></div>
   ${calcHTML()}
   ${shelfHTML('mshelf')}</div>`}
</div>
${W?'':`<div class="stamps"><div class="wrap"><span class="grow" id="flagInfo"></span>
 <div class="tray" role="group" aria-label="Stamps">${['approve','reject'].map(d=>`<div class="rstamp ${d==='approve'?'ap':'rj'}" data-st="${d}" tabindex="0" role="button" aria-label="${d==='approve'?'APPROVED stamp':'REJECTED stamp'}"><i class="knob"></i><i class="neck"></i><b class="base">${d==='approve'?'APPROVED':'REJECTED'}</b></div>`).join('')}</div></div></div>`}`;
 if(s.arrive){A.bell();s.arrive=false;sceneEvent('arrive',c)}else if(!store.SE)sceneEvent('wait',c);
 if(W){fitDesk();layoutDesk()}else paintStack();
 const dr=$('#deskRadio');if(dr)dr.onclick=()=>$('#radioBtn')&&$('#radioBtn').click();const ds=$('#deskScan');if(ds)ds.onclick=()=>$('#scanBtn')&&$('#scanBtn').click();
 flagInfo();if(W)requestAnimationFrame(()=>fitDesk(true));
 wireStamps();
 $('#zIn').onclick=()=>setZoom(store.G.zoom+.1);$('#zOut').onclick=()=>setZoom(store.G.zoom-.1);
 $('#guideBtn').onclick=openGuideDrawer;
 $('#tidy')&&($('#tidy').onclick=()=>{s.posn=null;s.open=['sum'];s.zs=PAPERS.slice();A.paper();layoutDesk()});
 wireCalc($('#surf')||$('.stackw'));
 const rb=$('#radioBtn');if(rb)rb.onclick=()=>{const o=['march','cumbia','lofi'];store.S.station2=o[(o.indexOf(store.S.station2)+1)%3];store.G.music=true;save();hud();syncAudio();toast('Radio: '+{march:'Border March',cumbia:'Cumbia FM',lofi:'Lo-fi Terminal'}[store.S.station2])};
 const sb=$('#scanBtn');if(sb)sb.onclick=()=>{if(store.S.scanDay===store.S.day){toast(L('The scanner is recharging. Try tomorrow.','El escáner se está recargando. Prueba mañana.'));return}store.S.scanDay=store.S.day;save();A.ping();const n=c.errors.length;toast(n?L(`Scanner: ${n} problem(s) in this package.`,`Escáner: ${n} problema(s) en este paquete.`):L('Scanner: this package looks clean.','Escáner: este paquete parece limpio.'))};
 startTimer();
 if(c.tut&&!store.S.tutDone&&s.phase==='inspect'){if(s.intro){s.intro=false;save();showIntro()}tutStart()}
 else if(s.intro){s.intro=false;save();showIntro()}else if(!store.S.coach)coach();
 if(store.pendingMsg){const m=store.pendingMsg;store.pendingMsg=null;setTimeout(()=>phone(m),900)}
}
export function setZoom(z){store.G.zoom=Math.round(Math.max(.6,Math.min(1.5,z))*10)/10;saveG();const sf=$('#surf')||$('.stackw');if(sf)sf.style.setProperty('--z',store.G.zoom);const zv=$('#zV');if(zv)zv.textContent=Math.round(store.G.zoom*100)+'%'}
export function layoutDesk(){const s=store.S.cur,sf=$('#surf');if(!sf)return;if(!s.posn)s.posn=defaultPos(sf.clientWidth);s.open=s.open||['sum'];
 const openZ=s.zs.filter(isOpen);
 s.zs.forEach(id=>{const el=sf.querySelector(`.paper[data-p="${id}"]`);if(!el)return;const o=isOpen(id),p=o?s.posn[id]:miniPos(id);el.classList.toggle('mini',!o);el.style.left=p[0]+'px';el.style.top=p[1]+'px';
  el.style.zIndex=o?20+openZ.indexOf(id):5+PAPERS.indexOf(id);el.classList.toggle('front',o&&openZ[openZ.length-1]===id)});
 sf.querySelectorAll('.paper').forEach(el=>wirePaper(el));}
export function front(id){const s=store.S.cur;if(!isOpen(id)){openP(id);return}s.zs=s.zs.filter(x=>x!==id).concat(id);const sf=$('#surf'),oz=s.zs.filter(isOpen);oz.forEach((pid,k)=>{const el=sf.querySelector(`.paper[data-p="${pid}"]`);if(!el)return;el.style.zIndex=20+k;el.classList.toggle('front',k===oz.length-1)})}
export function wirePaper(el){const id=el.dataset.p,s=store.S.cur,ph=el.querySelector('.ph');
 if(el.classList.contains('mini')){el.onpointerdown=null;ph.onpointerdown=null;el.onclick=e=>{e.stopPropagation();e.preventDefault();openP(id)};return}
 el.onclick=null;
 const mb=el.querySelector('[data-min]');if(mb){mb.onpointerdown=e=>e.stopPropagation();mb.onclick=e=>{e.stopPropagation();closeP(id)}}
 el.onpointerdown=()=>{const oz=s.zs.filter(isOpen);if(oz[oz.length-1]!==id){front(id);A.paper()}};
 ph.onpointerdown=e=>{if(e.target.closest('[data-min]'))return;e.preventDefault();el.classList.add('drag');const sf=$('#surf'),sx=e.clientX,sy=e.clientY,[ox,oy]=s.posn[id];ph.setPointerCapture(e.pointerId);
  ph.onpointermove=m=>{const W=sf.clientWidth,H=sf.clientHeight;let nx=ox+(m.clientX-sx),ny=oy+(m.clientY-sy);nx=Math.max(-el.offsetWidth*store.G.zoom+80,Math.min(W-80,nx));ny=Math.max(-10,Math.min(H-40,ny));s.posn[id]=[nx,ny];el.style.left=nx+'px';el.style.top=ny+'px'};
  ph.onpointerup=()=>{ph.onpointermove=null;el.classList.remove('drag');save()}};
 wireFlags(el)}
export function wireFlags(root){const s=store.S.cur;
 root.querySelectorAll('.f').forEach(e=>{const ks=sumKeys(e.dataset.f);e.addEventListener('mouseenter',()=>applyHL(ks));e.addEventListener('focus',()=>applyHL(ks));e.addEventListener('click',()=>applyHL(ks));const tog=()=>{const id=e.dataset.f;s.flags=s.flags.includes(id)?s.flags.filter(x=>x!==id):[...s.flags,id];A.tick();save();repaint(id.split('.')[0])};let lpT=null,lpF=false;e.onpointerdown=()=>{lpF=false;clearTimeout(lpT);lpT=setTimeout(()=>{lpF=true;showMean(e)},480)};e.onpointerup=e.onpointerleave=e.onpointercancel=()=>clearTimeout(lpT);e.oncontextmenu=ev=>ev.preventDefault();e.onclick=()=>{if(lpF){lpF=false;return}tog()};e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();tog()}}});
 root.querySelectorAll('.tm').forEach(t=>t.onclick=ev=>{ev.stopPropagation();toast(t.dataset.es)})}
export function repaint(pid){const s=store.S.cur,c=s.cases[s.i];
 if($('#surf')){const el=$('#surf').querySelector(`.paper[data-p="${pid}"]`);const tmp=document.createElement('div');tmp.innerHTML=paperHTML(pid,c,s.flags);const nw=tmp.firstElementChild;
  nw.style.cssText=el.style.cssText;nw.className=el.className;el.replaceWith(nw);wirePaper(nw)}else paintStack();applyHL();flagInfo()}
export function paintStack(){const s=store.S.cur,c=s.cases[s.i];
 $('#tabs').innerHTML=PAPERS.map(id=>{const n=s.flags.filter(f=>f.startsWith(id+'.')).length;const lab={sum:L('Summary','Resumen'),inv:L('Invoice','Factura'),pl:L('Packing list','Empaque'),awb:'AWB',dex:L('DIAN draft','Borrador DIAN')}[id];return `<button class="${s.tab===id?'on':''}" data-t="${id}">${lab}${n?` <span class="cnt">${n}</span>`:''}</button>`}).join('');
 $('#docArea').innerHTML=(s.tab!=='sum'?stripHTML(c):'')+paperHTML(s.tab,c,s.flags,true);{const st=$('#sumStrip'),hd=document.querySelector('header');if(st&&hd)st.style.top=hd.offsetHeight+'px';const sh=$('#ssH');if(sh)sh.onclick=()=>{store.G.strip=store.G.strip===false;saveG();paintStack()}}s.seen=s.seen||[];if(!s.seen.includes(s.tab))s.seen.push(s.tab);
 document.querySelectorAll('#tabs [data-t]').forEach(b=>b.onclick=()=>{if(s.tab!==b.dataset.t){A.paper();s.tab=b.dataset.t;paintStack()}});
 wireFlags($('#docArea'));applyHL();flagInfo()}
export function flagInfo(){const s=store.S.cur,n=s.flags.length,el=$('#flagInfo');if(!el)return;
 let miss='',ms='';if(!$('#surf')){s.seen=s.seen||[];const m=PAPERS.filter(p=>p!=='sum'&&!s.seen.includes(p)).map(p=>({inv:L('Invoice','Factura'),pl:L('Packing list','Empaque'),awb:'AWB',dex:L('DIAN draft','Borrador DIAN')})[p]);if(m.length){miss=' <span style="color:var(--gold)">'+L('Still to check: ','Te falta revisar: ')+m.join(', ')+'.</span>';ms=' <span style="color:var(--gold)">'+L('To check: ','Falta: ')+m.join(', ')+'</span>'}}
 const long=n?L(`${n} flagged. Finish checking the other papers, then stamp <b>REJECTED</b>.`,`Llevas ${n} marcado(s). Termina de revisar los demás papeles y luego sella <b>REJECTED</b>.`):L('Compare each paper with the green <b>order summary</b>. Tap any value that does not match. All good? Stamp <b>APPROVED</b>.','Compara cada papel con el <b>order summary</b> verde. Toca el valor que no coincida. ¿Todo bien? Sella <b>APPROVED</b>.');
 const short=n?L(`${n} flagged → check the rest, then <b>REJECTED</b>.`,`${n} marcado(s) → revisa el resto y sella <b>REJECTED</b>.`):L('Compare with the <b>summary</b>. Tap what doesn\'t match.','Compara con el <b>resumen</b>. Toca lo que no coincida.');
 el.innerHTML='<span class="nsl">'+L('What now?','¿Qué hago?')+'</span> <span class="nsLong">'+long+miss+'</span><span class="nsShort">'+short+ms+'</span>'}
addEventListener('keydown',e=>{if(store.view!=='shift'||!store.S||!store.S.cur||store.S.cur.phase!=='inspect'||$('#layer').children.length||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
 if(e.key==='g'||e.key==='G'){$('#gdrawer')?closeGuideDrawer():openGuideDrawer();return}
 if(store.S.cur.kind==='log')return;
 if(e.key==='a'||e.key==='A')stampIt('approve');if(e.key==='r'||e.key==='R')stampIt('reject');if(e.key==='+'||e.key==='=')setZoom(store.G.zoom+.1);if(e.key==='-')setZoom(store.G.zoom-.1)});
addEventListener('wheel',e=>{if(store.view==='shift'&&(e.ctrlKey||e.metaKey)&&e.target.closest&&e.target.closest('#surf')){e.preventDefault();setZoom(store.G.zoom+(e.deltaY<0?.1:-.1))}},{passive:false});

store.stamping=false;
store.armed=null;
export function wireStamps(){
 /* iPhone Safari only sends a tap as a click to elements that look clickable or have their own click handler,
    so "tap the stamp, then tap a paper" needs the paper areas to have one (the stamping itself is the window
    listener below) */
 for(const id of ['surf','docArea']){const a=document.getElementById(id);if(a&&!a.onclick)a.onclick=()=>{}}
 document.querySelectorAll('.rstamp').forEach(st=>{const dec=st.dataset.st;
  st.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stampIt(dec)}};
  st.onpointerdown=e=>{if(store.stamping||store.S.cur.phase!=='inspect')return;e.preventDefault();const sx=e.clientX,sy=e.clientY;let moved=false,gh=null;
   const mk=()=>{gh=st.cloneNode(true);gh.classList.add('ghost');gh.classList.remove('armed');document.body.appendChild(gh)};
   const mv=m=>{if(!moved&&Math.hypot(m.clientX-sx,m.clientY-sy)>6){moved=true;mk();A.paper()}if(gh){gh.style.left=m.clientX+'px';gh.style.top=m.clientY+'px'}};
   const up=m=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
    if(!moved){store.armed=store.armed===dec?null:dec;document.querySelectorAll('.rstamp').forEach(x=>x.classList.toggle('armed',x.dataset.st===store.armed));if(store.armed)toast(L('Now tap a document to stamp it.','Ahora toca un documento para sellarlo.'));return}
    gh.style.display='none';const el=document.elementFromPoint(m.clientX,m.clientY);const paper=el&&el.closest&&el.closest('.paper');gh.style.display='';
    if(paper){gh.classList.add('press');setTimeout(()=>gh.remove(),140);stampIt(dec,paper,m.clientX,m.clientY)}
    else{const r=st.getBoundingClientRect();gh.classList.add('back');gh.style.left=(r.left+r.width/2)+'px';gh.style.top=(r.top+r.height)+'px';setTimeout(()=>gh.remove(),260)}};
   addEventListener('pointermove',mv);addEventListener('pointerup',up)}});
}
addEventListener('click',e=>{if(!store.armed||store.view!=='shift'||!store.S||!store.S.cur||store.S.cur.phase!=='inspect')return;const paper=e.target.closest&&e.target.closest('.paper');if(!paper||e.target.closest('.f,.ph,.tm'))return;stampIt(store.armed,paper,e.clientX,e.clientY)},true);

export function stampIt(dec,paper,px,py){if(store.stamping||!store.S.cur||store.S.cur.phase!=='inspect')return;
 if(dec==='approve'&&store.TUT&&store.S.cur.cases[store.S.cur.i].tut){store.armed=null;document.querySelectorAll('.rstamp').forEach(x=>x.classList.remove('armed'));A.bad();phone(L('Not this one: this package has errors. Find them first, then use the red REJECTED stamp.','Este no: este paquete tiene errores. Primero encuéntralos y luego usa el sello rojo REJECTED.'));return}
 if(dec==='reject'&&!store.S.cur.flags.length){store.armed=null;document.querySelectorAll('.rstamp').forEach(x=>x.classList.remove('armed'));A.bad();phone(L(`${store.S.name}, rejected why? Customs needs a reason. Tap the wrong value first, then stamp.`,`${store.S.name}, ¿rechazado por qué? La aduana necesita el motivo. Toca primero el valor equivocado y luego sella.`));return}store.stamping=true;store.armed=null;const s=store.S.cur;sceneEvent(dec==='approve'?'go':'held',s.cases[s.i]);
 const top=paper||($('#surf')?$('#surf').querySelector(`.paper[data-p="${s.zs[s.zs.length-1]}"]`):$('#docArea .paper'));
 if(top){const r=top.getBoundingClientRect(),z=top.classList.contains('flat')?1:store.G.zoom;const x=px!=null?(px-r.left)/z:top.offsetWidth/2,y=py!=null?(py-r.top)/z:top.offsetHeight*.45;
  top.insertAdjacentHTML('beforeend',`<div class="mark ${dec==='approve'?'ap':'rj'}" style="left:${x}px;top:${y}px;--r:${(-16+Math.random()*22).toFixed(1)}deg">${dec==='approve'?'APPROVED':'REJECTED'}</div>`)}
 A.stamp();$('#desk').classList.add('shake');
 setTimeout(()=>{const b=$('#box');if(b){b.classList.remove('in');b.classList.add('out')}},350);
 setTimeout(()=>{store.stamping=false;decide(dec)},900)}
export const FLDN={gross:['gross weight','peso bruto'],charge:['chargeable weight','peso cobrable'],incoterm:['Incoterm','Incoterm'],fob:['FOB value','valor FOB'],hs:['HS code','código HS'],consignee:['consignee','consignatario'],pieces:['pieces','piezas'],to:['destination airport','aeropuerto de destino'],ins:['insurance','seguro'],stems:['stems','tallos'],amt:['line amount','valor de la línea'],total:['total','total']};
