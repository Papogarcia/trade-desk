/* ui/views/ops.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,esc,m0,m1,m2,pNum,r2} from '../../core/util.js';
import {SHIFT_SECS} from '../../core/settings.js';
import {L,TL,es,ix} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {APT,EVENTS} from '../../data/trade.js';
import {save} from '../../core/state.js';
import {toast} from '../fx.js';
import {sceneEvent,setSky} from '../../scene/scene.js';
import {beltBox} from '../../scene/level1.js';
import {hud,syncAudio} from '../header.js';
import {startTimer} from '../../core/day.js';
import {openGuideDrawer} from './guide.js';
import {calcCss,calcHTML,wireCalc} from '../calculator.js';
import {coach2,confirmBooking,flightIssues,hh,hhEn} from '../../core/bookings.js';
import {phone,showIntro} from '../modals.js';
import {addSay} from './review.js';
import {l2Day,nextStep2} from '../help.js';
export const issueText=(B,f,k)=>({cap:L(`Space left ${m0(f.cap)} kg is less than the chargeable ${m1(B.ch)} kg: the cargo would be offloaded.`,`El espacio disponible (${m0(f.cap)} kg) es menor que el cobrable (${m1(B.ch)} kg): la carga quedaría por fuera del vuelo.`),
 cold:L('No cold room on this route: the flowers would arrive damaged.','Esta ruta no tiene cuarto frío: las flores llegarían dañadas.'),
 late:L(`Arrives ${hh(f.arr)}, after the customer's deadline (${hh(B.deadline)}).`,`Llega ${hh(f.arr)}, después del límite del cliente (${hh(B.deadline)}).`),
 cut:L(`Cut-off is ${hh(f.cut)}, but the cargo is ready at ${hh(B.ready)} and the truck needs ${B.drive} h: it can arrive ${hh(B.ready+B.drive)} at the earliest.`,`El corte es ${hh(f.cut)}, pero la carga está lista ${hh(B.ready)} y el camión tarda ${B.drive} h: llega como pronto ${hh(B.ready+B.drive)}.`)}[k]);

/* ---------- booking desk view ---------- */
export function vOps(){
 const s=store.S.cur,B=s.cases[s.i],E=EVENTS[s.ev],F=s.form||(s.form={ch:'',fi:null,pk:null});
 if(B.urgent===undefined)B.urgent=E.urgent===s.i;if(B.urgent&&s.urgentStart===null)s.urgentStart=s.time;
 setSky(s.time/SHIFT_SECS);
 const slots=[];for(let h=Math.max(5,B.ready-2);h<=B.ready+8;h++)slots.push(h);
 app.innerHTML=`<style>
.opw{max-width:1240px;margin:0 auto;padding:0 0 110px}
.otop{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;background:#1f2a33;border:10px solid #3a3542;border-top:0;border-bottom:0}
.otop h1{font-size:clamp(18px,2.6vw,26px)}
.evb{background:var(--panel);color:var(--gold);font-family:'Pixelify Sans';padding:2px 8px;border-radius:4px;font-size:15px}
.dots{display:flex;gap:5px}.dots i{width:22px;height:10px;background:var(--panel)}.dots i.on{background:var(--gold)}.dots i.ok{background:var(--ok)}.dots i.no{background:var(--no)}
.urgent{background:var(--no);color:#fff;font-family:'Pixelify Sans';padding:6px 12px;font-size:17px}
.otools{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 14px;background:#1f2a33;border:10px solid #3a3542;border-top:0;border-bottom:0}
.otools .hint{font-size:13px;color:var(--soft);margin-left:auto}
.obg{background:linear-gradient(#26313b,#1c252d);border:10px solid #3a3542;border-top:0;padding:14px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,320px);grid-template-areas:"mail form" "mon form";gap:14px;align-items:start}
.obg .mail{grid-area:mail}.obg .mon{grid-area:mon}.obg .ofm{grid-area:form}
.scroll{overflow-x:auto}
@media(max-width:900px){.obg{grid-template-columns:minmax(0,1fr);grid-template-areas:"mail" "mon" "form"}}
.mail{background:var(--paper);color:#2a241c;box-shadow:4px 6px 0 #0006;font-size:15px}
.mail .mh{background:#e3d6b4;padding:8px 12px;font-size:13px;border-bottom:2px solid #2a241c;font-family:'IBM Plex Mono',monospace}
.mail .mb{padding:12px 14px;line-height:1.6}.mail b{font-weight:700}
.mon{overflow-x:auto;-webkit-overflow-scrolling:touch;background:#0f1a14;border:8px solid #2b2f36;border-radius:8px;box-shadow:0 6px 0 #0007;color:#a7e3b0;font-family:'IBM Plex Mono',monospace}
.mon h3{font-family:'Pixelify Sans';color:var(--gold);font-size:18px;padding:8px 12px 0}
.mon table{width:100%;border-collapse:collapse;font-size:13.5px}
.mon th{text-align:left;color:#6fbf7d;font-weight:500;padding:6px 8px;border-bottom:1px solid #24402c;font-size:12px;white-space:nowrap}
.mon td{padding:8px;border-bottom:1px solid #1c3324;white-space:nowrap}
.mon tr.sel td{background:#1d3b27;color:#e8ffe9}
.mon tr{cursor:pointer}.mon tr:hover td{background:#16301f}
.mon .no{color:#ff8a7a}.mon .yes{color:#a7e3b0}
.mon td{padding:7px 8px}.mon .sm{font-size:11px;color:#6fbf7d}.mon .via{font-size:11px;background:#3a2a10;color:var(--gold);border-radius:3px;padding:0 4px}
.mycargo{display:flex;flex-wrap:wrap;gap:4px 14px;margin:8px 12px 6px;padding:8px 10px;background:#1d3b27;border:2px solid #2f6b40;border-radius:6px;font-size:12.5px;color:#cfeed3}
.mycargo b{color:var(--gold);font-family:'Pixelify Sans';font-size:15px;width:100%}.mycargo i{font-style:normal;color:#fff;font-weight:600}.mycargo small{color:#8fc79a}
.rev{margin:4px 12px 12px;border-top:1px dashed #2f6b40;padding-top:8px;font-size:13px}
.rev h4{font-family:'Pixelify Sans';color:var(--gold);font-size:15px;margin-bottom:4px}
.rev table td{white-space:normal;border-bottom:1px solid #1c3324;padding:5px 6px}.rev .k{color:#6fbf7d;width:26%}
.rev .vd{font-weight:800;width:34px;text-align:center;font-size:18px}
.mon td[data-l]::before{display:none}
@media(max-width:700px){.mon thead{display:none}.mon .scroll>table,.mon .scroll>table>tbody{display:block}.mon tr[data-fi]{display:grid;grid-template-columns:30px repeat(3,minmax(0,1fr));gap:4px 10px;padding:10px 10px;border-bottom:1px solid #24402c}.mon tr[data-fi] td{border:0;padding:0;white-space:normal}.mon tr[data-fi] td:first-child{grid-row:span 3;align-self:center}.mon tr[data-fi] td:nth-child(2){grid-column:2/-1}.mon td[data-l]::before{content:attr(data-l);display:block;font-size:10.5px;color:#6fbf7d}.mon tr[data-fi].sel{background:#1d3b27;box-shadow:inset 4px 0 0 #f2b84b}.mon tr[data-fi].sel td,.mon tr[data-fi]:hover td{background:transparent}.rev .k{width:30%}}.rev .vd.ok{color:#7fe08a}.rev .vd.bad{color:#ff8a7a}
.rev p{color:#8fc79a;font-size:12px;margin-top:6px}
.mon input[type=radio]{accent-color:#f2b84b;width:18px;height:18px}
.mon .tm{border-bottom:1px dotted currentColor;cursor:help}
.ofm{background:#2f333d;border:3px solid #1d2027;border-radius:8px;padding:12px;color:#e6e0d0}
.ofm h3{font-family:'Pixelify Sans';font-size:19px;margin-bottom:8px;color:var(--gold)}
.ofm label{display:block;font-size:13px;margin:8px 0 4px;color:#c9c3b3}
.ofm input,.ofm select{width:100%;font:600 16px 'IBM Plex Mono',monospace;padding:8px;border-radius:5px;border:0;background:#e6e0d0;color:#2a241c;min-height:44px}
.ofm .est{background:#a7d1a0;color:#14301f;border-radius:5px;padding:8px;margin-top:10px;font-family:'IBM Plex Mono',monospace;font-size:14px;min-height:40px}
.ofm .calcW{width:100%;margin-top:12px}
${calcCss}
.obar{position:fixed;left:0;right:0;bottom:0;background:var(--panel);border-top:3px solid #0d0c11;z-index:70;padding:10px 0 calc(10px + env(safe-area-inset-bottom))}
.obar .wrap{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.obar .grow{flex:1;color:var(--soft);font-size:14px;min-width:160px}
.bigbtn{font-family:'Pixelify Sans';font-size:20px;padding:12px 24px;min-height:54px;background:#c0392b;color:#fff;border-radius:10px;box-shadow:0 6px 0 #6d1f17,inset 0 -4px 0 #0003}
.bigbtn:active{transform:translateY(5px);box-shadow:0 1px 0 #6d1f17}
</style>
<div class="belt"><span class="box ${s.arrive?'in':''}" id="box"><img src="${beltBox(((s.cases||[])[s.i]||{}).p?s.cases[s.i].p.key:'roses')}" width="120" height="76" alt="" style="image-rendering:pixelated;display:block"></span></div>
<div class="opw" id="desk">
 <div class="otop"><div><span class="evb">${esc(E.n[ix()])}</span> <span class="small">${L('Booking','Reserva')} ${s.i+1} / ${s.cases.length} &middot; ${B.org} &rsaquo; ${B.im.apt}</span><h1>${L('Logistics desk','Mesa de logística')} &middot; ${esc(B.ex.n)}</h1></div>
 <div class="dots">${s.cases.map((x,i)=>`<i class="${i<s.i?(s.res[i]&&s.res[i].ok?'ok':'no'):i===s.i?'on':''}"></i>`).join('')}</div></div>
 ${B.urgent?`<div class="urgent">${L('URGENT BOOKING','RESERVA URGENTE')} &middot; <span id="urg">${Math.max(0,90-(s.time-s.urgentStart))}${L('s left for the bonus',' s para el bono')}</span></div>`:''}
 <div class="otools"><button class="btn" id="guideBtn">${L('Guide','Guía')} (G)</button>${store.S.owned.includes('radio')?`<button class="btn2" id="radioBtn">Radio</button>`:''}<span class="hint">${L('Read the request, pick the flight, schedule the truck, confirm.','Lee la solicitud, elige el vuelo, programa el camión y confirma.')}${es()?' '+L('','Toca un título subrayado para ver su traducción. Mantén presionado un valor para ver qué significa.'):''}</span></div>
 <div class="obg">
  <div class="mail"><div class="mh">From: logistics@${B.ex.n.split(' ')[0].toLowerCase()}.example<br>To: ${esc(store.S.name.toLowerCase().replace(/\s+/g,'.'))}@desk.example<br><b>Subject: Booking request ${B.ref} – ${B.boxes} boxes to ${B.im.apt}</b></div>
   <div class="mb">Hi ${esc(store.S.name)},<br><br>Please book air freight for this shipment:<br>
   &bull; Product: <b>${esc(B.p.name)}</b> (perishable, keep 2-4 °C)<br>
   &bull; Boxes: <b>${B.boxes}</b> &middot; Box size: <b>${B.p.box.L} x ${B.p.box.W} x ${B.p.box.H} cm</b><br>
   &bull; Gross weight: <b>${B.p.box.gross} kg per box</b><br>
   &bull; Ready at our farm in ${esc(B.ex.city.split(',')[0])}: <b>${hhEn(B.ready)}</b><br>
   &bull; Truck time from the farm to ${B.org}: <b>${B.drive} h</b><br>
   &bull; Consignee: ${esc(B.im.n)}, must arrive <b>${APT[B.im.apt]}</b> before <b>${hhEn(B.deadline)}</b><br><br>
   Thank you,<br>${esc(B.ex.n)}<br><span class="noSay" style="font-size:12px;color:#7a705f">${L('All times are Bogotá time.','Todas las horas son de Bogotá.')}</span></div></div>
  <div class="mon"><h3>${L('Flight offers','Ofertas de vuelo')} &middot; ${B.org} &rarr; ${B.im.apt}</h3>
   <div class="mycargo"><b>${L('Your cargo','Tu carga')}</b>
    <span>${L('Chargeable','Cobrable')}: <i id="mcCh">${F.ch?esc(F.ch)+' kg':L('write it in the form','escríbelo en el formulario')}</i></span>
    <span>${L('Needs','Necesita')}: <i>${L('cold room','cuarto frío')}</i></span>
    <span>${L('At the airport from','En el aeropuerto desde')}: <i>${hhEn(B.ready+B.drive)}</i> <small>(${L('ready','lista')} ${hhEn(B.ready).replace('Today ','')} + ${B.drive} h)</small></span>
    <span>${L('Must arrive before','Debe llegar antes de')}: <i>${hhEn(B.deadline)}</i></span></div>
   <div class="scroll"><table><thead><tr><th></th><th>${TL('Flight')}</th><th>${TL('Space left')}</th><th>${TL('Cold room')}</th><th>${TL('Arrives')}</th><th>${TL('Cut-off')}</th><th>${TL('Rate USD/kg')}</th></tr></thead><tbody>
   ${B.flights.map((f,i)=>`<tr data-fi="${i}" class="${F.fi===i?'sel':''}"><td><input type="radio" name="fl" ${F.fi===i?'checked':''} aria-label="${f.code}"></td><td><b>${f.code}</b>${f.via?` <span class="via">via ${f.via}</span>`:''}<br><span class="sm">${f.car} · ${L('departs','sale')} ${hhEn(f.dep).replace('Today ','').replace('Tomorrow ','+1 ')}</span></td><td data-l="${L('Space left','Espacio')}">${m0(f.cap)} kg</td><td data-l="${L('Cold room','Cuarto frío')}" class="${f.cold?'yes':'no'}">${f.cold?'YES':'NO'}</td><td data-l="${L('Arrives','Llega')}">${hhEn(f.arr)}</td><td data-l="${L('Cut-off','Corte')}">${hhEn(f.cut)}</td><td data-l="USD/kg">${f.rate.toFixed(2)}</td></tr>`).join('')}
   </tbody></table></div><div style="padding:6px 12px 4px;font-size:12px;color:#6fbf7d">${L('Minimum charge on every airline: USD 150.','Cargo mínimo en todas las aerolíneas: USD 150.')}</div>
   <div class="rev" id="rev"></div></div>
  <div class="ofm"><h3>${L('Booking form','Formulario de reserva')}</h3>
   <label for="chIn">${L('Chargeable weight (kg)','Peso cobrable (kg)')}</label><input id="chIn" inputmode="decimal" autocomplete="off" value="${esc(F.ch)}" placeholder="${L('e.g. 1200.5','ej. 1.200,5')}">
   <label>${L('Selected flight','Vuelo elegido')}</label><div id="selF" style="font-family:'IBM Plex Mono';font-size:15px;min-height:24px">${F.fi!==null?esc(B.flights[F.fi].code):L('Tap a flight on the monitor','Toca un vuelo en el monitor')}</div>
   <label for="pkIn">${L('Truck pickup at the farm','Recogida del camión en la finca')}</label><select id="pkIn"><option value="">${L('Choose a time','Elige una hora')}</option>${slots.map(h=>`<option value="${h}" ${F.pk==h?'selected':''}>${hh(h)}</option>`).join('')}</select>
   <div class="est" id="est"></div>
   ${calcHTML()}</div>
 </div></div>
<div class="obar"><div class="wrap"><span class="grow" id="flagInfo">${L('All three fields filled? Press the button to confirm the booking.','¿Llenaste los tres campos? Presiona el botón para confirmar la reserva.')}</span><button class="bigbtn" id="book">${L('CONFIRM BOOKING','CONFIRMAR RESERVA')}</button></div></div>`;
 if(s.arrive){A.bell();s.arrive=false;sceneEvent('arrive',B)}else if(!store.SE)sceneEvent('wait',B);
 const est=()=>{const ch=pNum(F.ch);let t='';if(F.fi!==null&&isFinite(ch)){const f=B.flights[F.fi];const cost=Math.max(f.min,r2(ch*f.rate));t=`${L('Freight','Flete')}: ${m1(ch)} kg x ${f.rate.toFixed(2)} = USD ${m2(cost)}`}else t=L('Enter the chargeable weight and choose a flight to see the cost.','Escribe el peso cobrable y elige un vuelo para ver el costo.');$('#est').textContent=t};est();
 const guided=l2Day()<=2||!store.S.coach2;
 const rev=()=>{const el=$('#rev');if(!el)return;if(F.fi===null||F.fi===undefined){el.innerHTML=`<p>${L('Tap a flight to review it step by step.','Toca un vuelo para revisarlo paso a paso.')}</p>`;return}const f=B.flights[F.fi],iss=flightIssues(B,f),chv=pNum(F.ch);
  const vd=k=>guided?`<td class="vd ${iss.includes(k)?'bad':'ok'}">${iss.includes(k)?'&#10007;':'&#10003;'}</td>`:'';
  el.innerHTML=`<h4>${L('Check','Revisión')} ${esc(f.code)}</h4><table><tr><td class="k">1. ${L('Space','Espacio')}</td><td>${m0(f.cap)} kg ${L('free','libres')} &harr; ${L('your chargeable','tu cobrable')} ${isFinite(chv)?m1(chv)+' kg':L('(write it first)','(escríbelo primero)')}</td>${vd('cap')}</tr><tr><td class="k">2. ${L('Cold room','Cuarto frío')}</td><td>${f.cold?'YES':'NO'} &harr; ${L('flowers need it','las flores lo necesitan')}</td>${vd('cold')}</tr><tr><td class="k">3. ${L('Arrival','Llegada')}</td><td>${hhEn(f.arr)} &harr; ${L('deadline','límite')} ${hhEn(B.deadline)}</td>${vd('late')}</tr><tr><td class="k">4. ${L('Cut-off','Corte')}</td><td>${hhEn(f.cut)} &harr; ${L('your cargo reaches the airport','tu carga llega al aeropuerto')} ${hhEn(B.ready+B.drive)}</td>${vd('cut')}</tr></table><p>${guided?L('Training days: the marks show if each check passes. From day 3 you decide alone.','Días de entrenamiento: las marcas te dicen si cada punto pasa. Desde el día 3 decides tú solo.'):L('Does it pass all four? Then compare prices: the cheapest valid flight wins.','¿Pasa los cuatro? Entonces compara precios: gana el vuelo válido más barato.')}</p>`};rev();
 const ci=$('#chIn');ci.oninput=()=>{F.ch=ci.value;est();rev();const mc=$('#mcCh');if(mc)mc.textContent=ci.value?ci.value+' kg':L('write it in the form','escríbelo en el formulario');save()};ci.onkeydown=e=>e.stopPropagation();
 document.querySelectorAll('.mon tr[data-fi]').forEach(tr=>tr.onclick=()=>{F.fi=+tr.dataset.fi;A.tick();document.querySelectorAll('.mon tr[data-fi]').forEach(x=>{x.classList.toggle('sel',+x.dataset.fi===F.fi);x.querySelector('input').checked=+x.dataset.fi===F.fi});$('#selF').textContent=B.flights[F.fi].code;est();rev();save()});
 $('#pkIn').onchange=e=>{F.pk=e.target.value===''?null:+e.target.value;A.tick();save()};
 document.querySelectorAll('.mon .tm').forEach(t=>t.onclick=ev=>{ev.stopPropagation();toast(t.dataset.es)});
 addSay(app.querySelector('.mail'),'.mh');nextStep2();$('#book').onclick=()=>confirmBooking();$('#guideBtn').onclick=openGuideDrawer;
 const rb=$('#radioBtn');if(rb)rb.onclick=()=>{const o=['march','cumbia','lofi'];store.S.station2=o[(o.indexOf(store.S.station2)+1)%3];store.G.music=true;save();hud();syncAudio();toast('Radio: '+{march:'Border March',cumbia:'Cumbia FM',lofi:'Lo-fi Terminal'}[store.S.station2])};
 wireCalc($('.ofm'));
 startTimer();
 if(s.intro){s.intro=false;save();showIntro()}else if(!store.S.coach2)coach2();
 if(store.pendingMsg){const m=store.pendingMsg;store.pendingMsg=null;setTimeout(()=>phone(m),900)}
}
