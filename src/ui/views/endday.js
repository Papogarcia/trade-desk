/* ui/views/endday.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,esc,m0} from '../../core/util.js';
import {L,ix} from '../../i18n/i18n.js';
import {sp} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {BILL,EVENTS,EXTRAS,famT} from '../../data/trade.js';
import {blank,save} from '../../core/state.js';
import {go} from '../router.js';
import {confetti} from '../fx.js';
import {menuCss} from './title.js';
import {famCss,familyRow,moodTxt} from './home.js';
import {applyBills} from '../../core/economy.js';
export function vEndDay(){
 const Ls=store.S.last;if(!Ls){store.S.expDue=false;go('home');return}
 const L2=Ls.ledger,fam=store.S.family,anySick=Object.values(fam).some(m=>!m.left&&!m.dead&&m.st==='sick');
 const ex=store.S.extra?EXTRAS.find(x=>x.id===store.S.extra):null;
 const items=[['rent',L('Rent','Arriendo'),BILL.rent,true,store.S.rentMiss?L(`You owe ${store.S.rentMiss} night(s) of rent. At 3 in a row you are evicted.`,`Debes ${store.S.rentMiss} noche(s) de arriendo. Con 3 seguidas te desalojan.`):L('Three unpaid nights in a row and you are evicted.','Tres noches seguidas sin pagar y te desalojan.')],
  ['food',L('Food','Comida'),BILL.food,true,L('Without food the family gets hungry, then sick.','Sin comida la familia pasa hambre y luego se enferma.')],
  ['serv',L('Electricity and water','Luz y agua'),BILL.serv,true,L('Unpaid: the mood goes down.','Si no pagas, baja el ánimo.')],
  ['trans',L('Bus fare','Pasaje del bus'),BILL.trans,true,L('Unpaid: you walk and arrive 1 hour late tomorrow.','Si no pagas, caminas y mañana llegas 1 hora tarde.')]];
 if(anySick)items.push(['med',L('Medicine','Medicina'),BILL.med,true,L('Heals everyone who is sick.','Cura a todos los enfermos.')]);
 items.push(['fun',L('Family outing (movies, ice cream)','Salida en familia (cine, helado)'),BILL.fun,false,L('Raises the mood. High mood = +10% XP.','Sube el ánimo. Ánimo alto = +10 % XP.')]);
 app.innerHTML=`
<style>.ed{max-width:980px;margin:0 auto;padding:28px 16px 60px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:18px;align-items:start}
@media(max-width:820px){.ed{grid-template-columns:minmax(0,1fr)}}
.ledger{background:var(--paper);color:#2a241c;padding:22px;box-shadow:0 6px 0 #0d0c11;font-family:'IBM Plex Mono',monospace}
.ledger h2{font-size:28px;margin-bottom:4px}.ledger table{width:100%;border-collapse:collapse;margin-top:12px;font-size:15px}
.ledger td{padding:6px 0;border-bottom:1px dashed #c9bd9e}.ledger td:last-child{text-align:right}.ledger tr.t td{font-weight:700;border-bottom:3px double #2a241c}
.home2{background:var(--panel);border:3px solid #0d0c11;border-radius:8px;padding:20px;box-shadow:0 6px 0 #0d0c11}
.home2 h2{font-size:28px;margin-bottom:12px}
${famCss}
.bill{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.bill input{width:24px;height:24px;accent-color:var(--pink)}.bill b{font-family:'Pixelify Sans';font-size:18px;font-weight:500}
.bill .pr{font-family:'Pixelify Sans';font-size:20px;color:var(--gold)}
.sum2{display:flex;justify-content:space-between;font-family:'Pixelify Sans';font-size:22px;margin-top:14px}
.warn{color:#ff8a7a;min-height:22px;margin-top:6px}
.fev{margin-top:14px;border:3px solid #0d0c11;border-radius:8px;padding:12px 14px;background:#24324a;box-shadow:0 4px 0 #0d0c11}.fev.need{background:#4a2630}
.fevT{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.fevT b{font-family:'Pixelify Sans';font-size:18px;font-weight:500}
.fev .tag{flex:none;font:700 11px Inter;text-transform:uppercase;letter-spacing:.5px;padding:3px 7px;border-radius:4px;background:#3e7fb8;color:#fff}.fev.need .tag{background:#c0392b}
.fevB{font-family:'IBM Plex Mono',monospace;font-size:14px;color:var(--gold);margin:6px 0 2px}.fevH{font-size:13px;color:var(--soft)}
.fevBtns{display:flex;gap:8px;margin-top:10px}.fevBtns button{flex:1;min-height:42px}</style>
<div class="ed">
 <div class="ledger"><h2>${L('End of day','Fin del día')} ${store.S.day}</h2><div class="small">${esc(EVENTS[Ls.ev].n[ix()])} &middot; ${Ls.okN}/${Ls.n} ${L('right','correctos')}${Ls.total>Ls.n?' &middot; '+(Ls.total-Ls.n)+' '+L('for tomorrow','para mañana'):''}</div>
  <table><tr><td>${L('Salary','Salario')}</td><td>$${L2.ok}</td></tr><tr><td>${L('Perfect bonus','Bono perfecto')}</td><td>$${L2.perfect}</td></tr>${L2.bonus?`<tr><td>${L('Urgent bonus','Bono urgente')}</td><td>$${L2.bonus}</td></tr>`:''}
  <tr><td>${L('Citations','Multas')}</td><td>-$${L2.cit}</td></tr><tr class="t"><td>${L('Net today','Neto de hoy')}</td><td>${L2.pay<0?'-':''}$${Math.abs(L2.pay)}</td></tr><tr><td>XP</td><td>+${Ls.xp}</td></tr></table>
  ${Ls.card?`<p>${L('New postcard unlocked in Rewards.','Nueva postal desbloqueada en Recompensas.')}</p>`:''}</div>
 <div class="home2"><h2>${L('Home, at night','En casa, de noche')}</h2>${familyRow(true)}
  <p class="small muted" style="margin:10px 0 0">${L('Mood','Ánimo')}: ${moodTxt()} &middot; ${L('Savings','Ahorros')}: $${m0(store.S.cash)}</p>
  <div id="bills">${items.map(([k,n,p,def,h])=>`<label class="bill"><input type="checkbox" data-b="${k}" data-p="${p}" ${def&&store.S.cash>0?'checked':''}><span><b>${esc(n)}</b><br><span class="small muted">${esc(h)}</span></span><span class="pr">$${p}</span></label>`).join('')}</div>
  ${ex?`<div class="fev ${ex.need?'need':'want'}"><div class="fevT"><b>${esc(famT(ex.n[ix()]))}</b><span class="tag">${ex.need?L('Need','Necesidad'):L('Wish','Antojo')}</span></div><div class="fevB">$${ex.p} = ${esc(ex.br[ix()])}</div><div class="fevH">${ex.need?L('If you skip it, there is a consequence.','Si no lo pagas, hay consecuencia.'):L('Saying no is fine. Buying it lifts the mood.','Decir que no está bien. Comprarlo sube el ánimo.')}</div><div class="fevBtns"><button class="btn" data-ev="1">${L('Buy','Comprar')} $${ex.p}</button><button class="btn2 on" data-ev="0">${L('Not now','Ahora no')}</button></div><input type="checkbox" data-b="extra" data-p="${ex.p}" hidden></div>`:''}
  <div class="sum2"><span>${L('Left after bills','Te queda')}</span><span id="left"></span></div><div class="warn small" id="warn"></div>
  <button class="btn" id="sleep" style="width:100%;margin-top:10px">${L('Pay and go to sleep','Pagar y dormir')}</button></div>
</div>`;
 const upd=()=>{const tot=[...document.querySelectorAll('[data-b]')].filter(x=>x.checked).reduce((a,x)=>a+ +x.dataset.p,0);const left=store.S.cash-tot;$('#left').textContent=(left<0?'-':'')+'$'+Math.abs(left);$('#left').style.color=left<0?'#ff8a7a':'var(--gold)';const bad=tot>0&&left<0;$('#sleep').disabled=bad;$('#warn').textContent=bad?L('Not enough money. Uncheck something.','No alcanza. Quita algo.'):(store.S.cash<0&&tot===0?L('You are in debt: tonight you can\'t pay anything. Earn money tomorrow to catch up.','Estás endeudado: esta noche no puedes pagar nada. Gana dinero mañana para ponerte al día.'):'')};
 document.querySelectorAll('[data-b]').forEach(x=>x.onchange=()=>{A.tick();upd()});document.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{const cb=document.querySelector('[data-b="extra"]');cb.checked=b.dataset.ev==='1';document.querySelectorAll('[data-ev]').forEach(x=>{x.classList.toggle('on',x===b);x.className=(x===b?'btn':'btn2')+(x===b?' on':'')});A.tick();upd()});upd();
 $('#sleep').onclick=()=>{const paid={};document.querySelectorAll('[data-b]').forEach(x=>paid[x.dataset.b]=x.checked);applyBills(paid)};
}

export function vEnding(){const good=store.S.won&&!store.S.over;
 app.innerHTML=menuCss+`<div class="tt"><div class="panel" style="width:min(620px,100%)">
 <h2 style="font-size:40px;color:${good?'var(--gold)':'#ff8a7a'};margin-bottom:14px">${good?L('Certified!','¡Certificado!'):store.S.alone?L('Alone','Solo'):L('Evicted','Desalojado')}</h2>
 <div class="boss" style="text-align:left"><div class="face">${sp('boss',5)}</div><div><b>Juan</b><br>${good?L(`${store.S.name}, you passed the English certification. A flower importer in Miami just offered you a remote job as Trade Operations Analyst. I'm proud of you. You can keep working the booth while you start.`,`${store.S.name}, aprobaste la certificación de inglés. Un importador de flores de Miami te acaba de ofrecer un trabajo remoto como Trade Operations Analyst. Estoy orgulloso de ti. Puedes seguir en la caseta mientras arrancas.`):store.S.alone?L(`${store.S.name}, there is no one left at home. Your family did not survive the hard nights. Take a breath and start again: next time, food and medicine come first.`,`${store.S.name}, ya no queda nadie en casa. Tu familia no sobrevivió a las noches difíciles. Respira y vuelve a empezar: la próxima vez, la comida y la medicina van primero.`):L(`${store.S.name}, you missed the rent three nights in a row and your family lost the apartment. Take a breath, learn from it, and start again. The booth will be here.`,`${store.S.name}, no pagaste el arriendo tres noches seguidas y tu familia perdió el apartamento. Respira, aprende de esto y vuelve a empezar. La caseta te espera.`)}</div></div>
 ${familyRow()}
 <div class="mrow">${good?`<button class="btn" id="keep">${L('Keep playing','Seguir jugando')}</button>`:`<button class="btn" id="again">${L('Start this save again','Empezar esta partida de nuevo')}</button>`}<button class="btn2" id="toT">${L('Title screen','Pantalla de inicio')}</button></div></div></div>
 <style>${famCss}.fam{margin-top:16px;text-align:left}</style>`;
 if(good)confetti();else A.bad();
 $('#keep')&&($('#keep').onclick=()=>go('home'));
 $('#again')&&($('#again').onclick=()=>{const nm=store.S.name;store.S=Object.assign(blank(),{name:nm});save();go('home')});
 $('#toT').onclick=()=>go('title');
}
