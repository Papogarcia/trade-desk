/* ui/views/feedback.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,esc,m1,m2,pick,shuffle} from '../../core/util.js';
import {L,ix} from '../../i18n/i18n.js';
import {A} from '../../audio/audio.js';
import {TIPS} from '../../data/trade.js';
import {save} from '../../core/state.js';
import {go} from '../router.js';
import {addXP} from '../../core/progress.js';
import {PAPERS,stopTimer} from '../../core/day.js';
import {PTITLE} from '../documents.js';
import {FLDN} from './shift.js';
import {whyOk} from '../../core/rules.js';
import {endDay} from '../../core/economy.js';
import {hh,hhEn} from '../../core/bookings.js';
import {issueText} from './ops.js';
import {addSay,srcLine} from './review.js';
import {sayBtn} from '../../voice/speech.js';
import {l2Day} from '../help.js';
/* V5.1: complete the email instead of choosing it */
export function findTok(t,tok){if(!tok)return -1;let i=-1;while((i=t.indexOf(tok,i+1))>=0){const a=t[i-1]||' ',b=t[i+tok.length]||' ';if(!/[\d]/.test(a)&&!/[\d]/.test(b))return i}return -1}
export function buildMail(e,c){const B=[],segs=[];const mk=(o)=>{const ord=shuffle([0,1,2].slice(0,o.length));B.push({o:ord.map(i=>o[i]),k:ord.indexOf(0)});return {b:B.length-1}};
 const tk=v=>String(v).replace(/ K$/,'').replace(/ \(Incoterms 2020\)$/,'');
 segs.push(mk(['Dear','Hey','Listen,']),` ${c.ex.n} team,\n\n`);
 let t=e.memo,marks=[];
 if(e.fx){const g=tk(e.fx.good),i=findTok(t,g);if(i>=0){const wr=e.fx.o.map(tk).filter(x=>x!==g);if(wr.length)marks.push({i,len:g.length,o:[g].concat(wr).slice(0,3)})}}
 const rq=t.match(/Could you please|Kindly|Please/);if(rq)marks.push({i:rq.index,len:rq[0].length,o:[rq[0],'You must','I demand that you']});
 marks.sort((a,b)=>a.i-b.i);let pos=0;for(const m of marks){if(m.i<pos)continue;segs.push(t.slice(pos,m.i),mk(m.o));pos=m.i+m.len}segs.push(t.slice(pos));
 segs.push('\n\n',mk(['Kind regards','Later','Thanks or whatever']),`,\n${store.S.name}`);return{segs,B}}
export function mailText(M,pickAll){return M.segs.map(x=>typeof x==='string'?x:M.B[x.b].o[pickAll?M.B[x.b].k:0]).join('')}
export function replyHTML(e,r,s){const c=s.cases[s.i];if(!r.mail){r.mail=buildMail(e,c);r.mail.p=r.mail.B.map(()=>-1);save()}const M=r.mail,d=!!M.done;
 const body=M.segs.map(x=>{if(typeof x==='string')return esc(x).replace(/\n/g,'<br>');const b=M.B[x.b],p=M.p[x.b];
  if(d)return `<b class="${p===b.k?'mok':'mno'}">${esc(b.o[b.k])}</b>${p!==b.k&&p>=0?` <s class="small">${esc(b.o[p])}</s>`:''}`;
  return `<select class="msel" data-mb="${x.b}"><option value="-1">______</option>${b.o.map((o,k)=>`<option value="${k}" ${p===k?'selected':''}>${esc(o)}</option>`).join('')}</select>`}).join('');
 const right=M.B.filter((b,i)=>M.p[i]===b.k).length;
 return `<div class="memo mailq"><span>${L('Reply to the exporter: complete the email (+$3 if every blank is right)','Responde al exportador: completa el correo (+$3 si aciertas todos los espacios)')}</span>
 <div class="mailb">${body}</div>
 ${d?`<p style="margin:8px 0 0"><b>${right===M.B.length?L('Perfect email.','Correo perfecto.'):L(`${right}/${M.B.length} right.`,`${right}/${M.B.length} correctos.`)}</b> ${L('A professional email opens with «Dear», asks politely («Could you please», «Kindly»), gives the exact correct value and closes with «Kind regards».','Un correo profesional abre con «Dear», pide con cortesía («Could you please», «Kindly»), da el valor correcto exacto y cierra con «Kind regards».')} ${sayBtn(mailText(M,true))}</p>`
 :`<div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn2" id="mailGo" ${M.p.includes(-1)?'disabled':''}>${L('Send email','Enviar correo')}</button></div>`}</div>`}
export function fldName(f){const a=f.split('.'),n=FLDN[a[a.length-1]];return (PTITLE[a[0]]||'')+(n?' · '+n[ix()]:'')}
export function fixHTML(e,r,label){const F=e.fx,p=(r.fix||{})[e.id],d=p!=null;
 return `<div class="memo fixq"><span>${L('Fix it: which value is correct for','Corrígelo: ¿cuál es el valor correcto para')} ${esc(fldName(F.f))}? (+$1)</span>
 ${F.o.map((v,k)=>`<button class="rop ${d?(k===F.k?'ok':k===p?'no':''):''}" data-fx="${e.id}" data-k="${k}" ${d?'disabled':''}>${esc(v)}</button>`).join('')}
 ${d?`<p style="margin:6px 0 0"><b>${p===F.k?L('Correct. The exporter will reissue it with this value.','Correcto. El exportador lo reexpide con este valor.'):L('Not that one. The correct value is ','Ese no. El valor correcto es ')+(p===F.k?'':esc(F.good)+'.')}</b></p>`:''}</div>`}
export function vFeedback(){
 const s=store.S.cur,c=s.cases[s.i],r=s.res[s.i];stopTimer();
 const head=!c.errors.length?(r.dec==='approve'?[L('Cleared for departure','Listo para salir'),L('This package was clean and you approved it.','El paquete estaba limpio y lo aprobaste.'),'ok']:[L('False alarm','Falsa alarma'),L('This package was clean. Rejecting it delayed a good shipment.','El paquete estaba limpio. Rechazarlo retrasó un buen envío.'),'no'])
  :(r.wrongReason?[L('Rejected for the wrong reason','Rechazado por el motivo equivocado'),L('The package did have problems, but none of the values you flagged was one of them. Customs fines unjustified rejections.','El paquete sí tenía problemas, pero ninguno de los valores que marcaste era uno de ellos. La aduana multa los rechazos injustificados.'),'no']:r.dec==='reject'?(r.perfect?[L('Great catch','¡Buena atrapada!'),L('You rejected it and flagged every problem.','Lo rechazaste y marcaste todos los problemas.'),'ok']:[L('Rejected, but check the details','Rechazado, pero revisa los detalles'),L('Right decision. Look at what you missed or over-flagged.','Buena decisión. Mira lo que se te pasó o marcaste de más.'),'ok']):[L('Problems got through','Se colaron problemas'),L('You approved a package with errors. Customs could hold the cargo.','Aprobaste un paquete con errores. La aduana podría retener la carga.'),'no']);
 const label=id=>PTITLE[id.split('.')[0]]||'';
 app.innerHTML=`
<style>.fb{padding:24px 16px 60px;max-width:860px}
.memoP{background:var(--paper);color:#2a241c;padding:22px;box-shadow:0 6px 0 #0d0c11;animation:drop .35s ease-out}
@keyframes drop{from{transform:translateY(-14px) rotate(-1.2deg);opacity:.2}to{transform:none;opacity:1}}
.vh{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;border-bottom:3px double #2a241c;padding-bottom:10px}
.vh h1{font-size:clamp(26px,4.4vw,38px)}.vh.ok h1{color:var(--ok)}.vh.no h1{color:var(--no)}
.pay{font-family:'Pixelify Sans';font-size:20px;text-align:right}
.ec{border-top:1px solid #d9ccab;padding:14px 0 4px}.ec h3{font-size:20px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.pill{font-size:12.5px;padding:1px 8px;font-family:Inter;font-weight:700;color:#fff}.pill.y{background:var(--ok)}.pill.n{background:var(--no)}
.memo{background:#e9dfc4;padding:10px 12px;margin-top:8px;font-size:15px}.memo span{display:block;font-size:12.5px;color:#7a705f;margin-bottom:3px}
.lbx{font-size:13px;color:#7a705f;margin:2px 0 6px}
.msel{font:600 15px Inter;padding:4px 6px;border:2px solid #2a241c;border-radius:5px;background:#fff8e6;color:#2a241c;max-width:100%;margin:2px 0}.mailb{background:#fbf6e8;border:1px solid #d9ccab;padding:10px 12px;line-height:2;font-size:15px}.mok{color:var(--ok)}.mno{color:var(--no)}
.rop{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;font:500 15px Inter;border:2px solid #2a241c;border-radius:6px;background:#f6eed8;color:#2a241c;min-height:44px;cursor:pointer;box-shadow:none}.rop.ok{background:#cfe9d3;border-color:var(--ok)}.rop.no{background:#f3cfc8;border-color:var(--no)}</style>
<div class="wrap fb"><div class="memoP">
 <div class="vh ${head[2]}"><div><h1>${head[0]}</h1><p style="margin:4px 0 0">${head[1]}</p></div><div class="pay">${r.parts.map(esc).join('<br>')}<br><span style="font-size:15px">+${r.pts} XP</span></div></div>
 ${c.errors.map(e=>{const hit=r.found.includes(e.id);return `<div class="ec"><h3>${esc(e.name[ix()])} <span class="pill ${hit?'y':'n'}">${hit?L('Found','Encontrado'):L('Missed','Se te pasó')}</span></h3>
  <p class="lbx">${L('Where','Dónde')}: ${[...new Set(e.f.map(label))].join(', ')}</p><p style="margin:0">${esc(e.x[ix()])}</p>${srcLine(e.id)}${hit&&r.dec==='reject'&&e.fx?fixHTML(e,r,label):''}
  ${r.ok&&r.dec==='reject'&&e.id===r.found[0]?replyHTML(e,r,s):`<div class="memo"><span>${L('How you would write it to the team','Cómo lo escribirías al equipo (en inglés)')} ${sayBtn(e.memo)}</span>${esc(e.memo)}</div>`}</div>`}).join('')}
 ${r.falseF.length?`<div class="ec"><h3>${L('Flags on correct values','Marcaste valores correctos')} <span class="pill n">-5 XP, -$2</span></h3>${r.falseF.map(f=>`<div class="memo"><span>${esc(label(f))}: ${esc(c.d[f])}</span>${esc(whyOk(c,f))}</div>`).join('')}</div>`:''}
 ${!c.errors.length&&r.dec==='approve'?`<div class="ec"><h3>${L('Email you would send','Correo que enviarías (en inglés)')}</h3><div class="memo"><span>${L('To the customer','Al cliente')}</span>We confirm that your order has been delivered to the airline. Flight ${c.flight}, AWB ${c.awb}, ${c.boxes} boxes, ${m1(c.gross)} kg gross. Please find attached the commercial invoice and packing list.</div></div>`:''}
 <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn" id="nx">${s.i<s.cases.length-1?L('Next package','Siguiente paquete')+' &rarr;':L('End of day','Fin del día')}</button></div>
</div></div>`;
 app.querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>{r.fix=r.fix||{};const id=b.dataset.fx;if(r.fix[id]!=null)return;const e=c.errors.find(x=>x.id===id),k=+b.dataset.k;r.fix[id]=k;if(k===e.fx.k){store.S.cash+=1;s.ledger.pay+=1;s.ledger.bonus+=1;r.parts.push(L('+$1 fixed value','+$1 dato corregido'));addXP(3);A.coin()}else A.bad();save();const y=scrollY;vFeedback();scrollTo(0,y)});
 app.querySelectorAll('[data-mb]').forEach(el=>el.onchange=()=>{r.mail.p[+el.dataset.mb]=+el.value;save();const g=$('#mailGo');if(g)g.disabled=r.mail.p.includes(-1)});
 {const g=$('#mailGo');if(g)g.onclick=()=>{const M=r.mail;if(M.done||M.p.includes(-1))return;M.done=1;if(M.B.every((b,i)=>M.p[i]===b.k)){store.S.cash+=3;s.ledger.pay+=3;s.ledger.bonus+=3;r.parts.push(L('+$3 good email','+$3 buen correo'));addXP(5);A.coin()}else A.bad();save();const y=scrollY;vFeedback();scrollTo(0,y)}}
 $('#nx').onclick=()=>{A.paper();
  if(s.i<s.cases.length-1){
   store.pendingMsg=!r.ok?(c.errors.length?L(`${store.S.name}, customs flagged ${c.flight}: ${c.errors[0].name[0].toLowerCase()}. That's a $5 citation. Double-check before you stamp.`,`${store.S.name}, la aduana reportó el ${c.flight}: ${c.errors[0].name[1].toLowerCase()}. Son $5 de multa. Revisa bien antes de sellar.`):L(`${store.S.name}, that package was clean and now the flight is delayed. $5 citation.`,`${store.S.name}, ese paquete estaba limpio y ahora el vuelo va retrasado. $5 de multa.`)):pick(TIPS)[ix()];
   s.i++;s.flags=[];s.tab='sum';s.phase='inspect';s.arrive=true;s.urgentStart=null;s.posn=null;s.open=['sum'];s.zs=PAPERS.slice();save();go('shift')}
  else{s.phase='done';save();endDay()}};
}
export function vFeedback2(){
 const s=store.S.cur,B=s.cases[s.i],r=s.res[s.i],f=B.flights[r.fi],bf=B.best>=0?B.flights[B.best]:null;stopTimer();if(!store.S.g2done&&s.i===0&&l2Day()<=1){store.S.g2done=true;save()}
 const ok=r.ok,head=ok?(r.perfect?[L('Perfect booking','Reserva perfecta'),L('Right flight, best price, right truck time.','Vuelo correcto, mejor precio y camión a tiempo.'),'ok']:[L('Booked, but check the details','Reservado, pero revisa los detalles'),L('The cargo flies. Look at what could be better.','La carga vuela. Mira qué se podía mejorar.'),'ok'])
  :[L('The cargo did not fly','La carga no voló'),L('This booking broke a rule. Here is what went wrong.','Esta reserva rompió una regla. Esto fue lo que falló.'),'no'];
 const latest=Math.floor(f.cut-B.drive);
 const row=(good,t,x)=>`<div class="ec"><h3>${t} <span class="pill ${good?'y':'n'}">${good?'OK':L('Wrong','Mal')}</span></h3><p style="margin:0">${x}</p></div>`;
 app.innerHTML=`<style>.fb{padding:24px 16px 60px;max-width:860px}
.memoP{background:var(--paper);color:#2a241c;padding:22px;box-shadow:0 6px 0 #0d0c11;animation:drop .35s ease-out}
@keyframes drop{from{transform:translateY(-14px) rotate(-1.2deg);opacity:.2}to{transform:none;opacity:1}}
.vh{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;border-bottom:3px double #2a241c;padding-bottom:10px}
.vh h1{font-size:clamp(26px,4.4vw,38px)}.vh.ok h1{color:var(--ok)}.vh.no h1{color:var(--no)}
.pay{font-family:'Pixelify Sans';font-size:20px;text-align:right}
.ec{border-top:1px solid #d9ccab;padding:12px 0 4px}.ec h3{font-size:19px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.pill{font-size:12.5px;padding:1px 8px;font-family:Inter;font-weight:700;color:#fff}.pill.y{background:var(--ok)}.pill.n{background:var(--no)}
.memo{background:#e9dfc4;padding:10px 12px;margin-top:10px;font-size:15px;white-space:pre-line}.memo span{display:block;font-size:12.5px;color:#7a705f;margin-bottom:3px;white-space:normal}</style>
<div class="wrap fb"><div class="memoP">
 <div class="vh ${head[2]}"><div><h1>${head[0]}</h1><p style="margin:4px 0 0">${head[1]}</p></div><div class="pay">${r.parts.map(esc).join('<br>')}<br><span style="font-size:15px">+${r.pts} XP</span></div></div>
 ${row(r.chOK,L('Chargeable weight','Peso cobrable'),L(`Gross ${B.boxes} x ${B.p.box.gross} = ${m1(B.gross)} kg. Volumetric ${B.boxes} x ${m2(B.volBox)} = ${m1(B.vol)} kg. Chargeable = ${m1(B.ch)} kg. You wrote ${m1(r.ch)} kg.`,`Bruto ${B.boxes} x ${B.p.box.gross} = ${m1(B.gross)} kg. Volumétrico ${B.boxes} x ${m2(B.volBox)} = ${m1(B.vol)} kg. Cobrable = ${m1(B.ch)} kg. Escribiste ${m1(r.ch)} kg.`)+srcLine('weight'))}
 ${row(!r.iss.length,L('Flight','Vuelo')+' '+esc(f.code),r.iss.length?r.iss.map(k=>esc(issueText(B,f,k))+srcLine(k)).join(''):L('Space, cold room, arrival and cut-off all work.','Espacio, cuarto frío, llegada y corte funcionan.'))}
 ${row(r.cheapest,L('Price','Precio'),bf?L(`The cheapest valid offer was ${bf.code} at USD ${m2(B.costs[B.best])}.${r.cheapest?'':' Yours: USD '+m2(B.costs[r.fi])+'.'}`,`La oferta válida más barata era ${bf.code} por USD ${m2(B.costs[B.best])}.${r.cheapest?'':' La tuya: USD '+m2(B.costs[r.fi])+'.'}`):'')}
 ${row(r.pickOK,L('Truck pickup','Recogida del camión'),r.pk<B.ready?L(`${hh(r.pk)} is before the flowers are ready (${hh(B.ready)}).`,`${hh(r.pk)} es antes de que las flores estén listas (${hh(B.ready)}).`):r.pk+B.drive>f.cut?L(`Picking up at ${hh(r.pk)} + ${B.drive} h arrives after the cut-off (${hh(f.cut)}). Latest pickup for this flight: ${latest>=B.ready?hh(latest):L('none','ninguna')}.`,`Recoger a las ${hh(r.pk)} + ${B.drive} h llega después del corte (${hh(f.cut)}). Última recogida para este vuelo: ${latest>=B.ready?hh(latest):L('ninguna','ninguna')}.`):L(`Pickup ${hh(r.pk)} + ${B.drive} h reaches the terminal before the cut-off (${hh(f.cut)}).`,`Recoger ${hh(r.pk)} + ${B.drive} h llega a la terminal antes del corte (${hh(f.cut)}).`))}
 <div class="memo"><span>${L('Booking confirmation you would send (in English)','Confirmación de reserva que enviarías (en inglés)')}</span>${esc(bf?`Dear ${B.ex.n} team,

We have booked your ${B.boxes} boxes of ${B.p.name.toLowerCase()} on flight ${bf.code} (${bf.car}), departing ${B.org} ${hhEn(bf.dep)} and arriving ${B.im.apt} ${hhEn(bf.arr)}.
Chargeable weight: ${m1(B.ch)} kg at USD ${bf.rate.toFixed(2)}/kg (USD ${m2(B.costs[B.best])}).
Our truck will pick up the cargo at your farm ${hhEn(B.ready)}. Cargo cut-off is ${hhEn(bf.cut)}.
Please keep the boxes at 2-4 °C until pickup.

Kind regards,
${store.S.name}`:'')}</div>
 <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn" id="nx">${s.i<s.cases.length-1?L('Next booking','Siguiente reserva')+' &rarr;':L('End of day','Fin del día')}</button></div>
</div></div>`;
 addSay(app.querySelector('.memoP .memo'),'span');
 $('#nx').onclick=()=>{A.paper();
  if(s.i<s.cases.length-1){store.pendingMsg=!r.ok?L(`${store.S.name}, ${B.ex.n} called: their cargo did not fly. That's a citation. Check every rule before you confirm.`,`${store.S.name}, llamaron de ${B.ex.n}: su carga no voló. Eso es una multa. Revisa todas las reglas antes de confirmar.`):pick([['Check the space left before the price.','Revisa el espacio disponible antes que el precio.'],['A connection without cold room is never a bargain.','Una conexión sin cuarto frío nunca es una ganga.'],['Count the truck time backwards from the cut-off.','Cuenta el tiempo del camión hacia atrás desde el corte.']])[ix()];
   s.i++;s.form={ch:'',fi:null,pk:null};s.phase='inspect';s.arrive=true;s.urgentStart=null;save();go('shift')}
  else{s.phase='done';save();endDay()}};
}
