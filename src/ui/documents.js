/* ui/documents.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {esc,m0,m1} from '../core/util.js';
import {L,TL,es} from '../i18n/i18n.js';
import {APT} from '../data/trade.js';
import {MTITLE} from './views/shift.js';
export const F=(d,id,fl)=>`<span class="f ${fl.includes(id)?'fl':''}" data-f="${id}" tabindex="0" role="button">${esc(d[id])}</span>`;
export const PTITLE={sum:'Order summary',inv:'Commercial invoice',pl:'Packing list',awb:'Air waybill',dex:'Draft for DIAN (SAE → DEX)'};
export function body(id,c,fl){const d=c.d;
 if(id==='sum')return `<table class="kv">
 <tr><th>${TL('Order / PO')}</th><td>${c.order} / ${c.po}</td></tr><tr data-k="exporter"><th>${TL('Exporter')}</th><td>${esc(c.ex.n)}, ${esc(c.ex.city)}</td></tr>
 <tr data-k="customer"><th>${TL('Customer')}</th><td>${esc(c.im.n)}, ${esc(c.im.city)}</td></tr>
 <tr data-k="product"><th>${TL('Product')}</th><td>${esc(c.p.name)} (${esc(c.p.bot)}), ${esc(c.p.len)}. HS ${c.p.hs} (Colombia ${c.p.hs10})</td></tr>
 <tr><th>${TL('Varieties')}</th><td>${c.lines.map((l,i)=>`<span data-k="var${i}">${esc(l.v)} (${l.col}): ${l.boxes} boxes, ${m0(l.stems)} stems at USD ${l.price.toFixed(2)}</span>`).join('<br>')}</td></tr>
 <tr data-k="qty"><th>${TL('Quantity')}</th><td>${m0(c.stems)} stems in ${c.boxes} boxes of ${c.p.per}</td></tr>
 <tr data-k="box"><th>${TL('Box')}</th><td>${c.p.box.L} x ${c.p.box.W} x ${c.p.box.H} cm. Net ${c.p.box.net} kg, gross ${c.p.box.gross} kg per box</td></tr>
 <tr data-k="weights"><th>${TL('Weights')}</th><td>Net ${m1(c.net)} kg, gross ${m1(c.gross)} kg</td></tr>
 <tr data-k="route"><th>${TL('Route')}</th><td>Truck to ${APT[c.ex.apt]} &rsaquo; flight ${c.flight} &rsaquo; ${APT[c.im.apt]}</td></tr>
 <tr data-k="incoterm"><th>${TL('Incoterm')}</th><td>${esc(c.incText)}, Incoterms 2020</td></tr>
 <tr data-k="rate"><th>${TL('Air freight rate')}</th><td>USD ${c.rate.toFixed(2)} per chargeable kg</td></tr></table>
 <p class="note">${L('Source of truth: nothing on this sheet is wrong.','Fuente de la verdad: nada en esta hoja está mal.')}</p>`;
 if(id==='inv')return `<div class="g2"><div><span class="lb">${TL('Exporter / seller')}</span>${F(d,'inv.exporter',fl)}</div>
 <div><span class="lb">${TL('Consignee / buyer')}</span>${F(d,'inv.consignee',fl)}</div>
 <div><span class="lb">${TL('Terms of delivery')}</span>${F(d,'inv.incoterm',fl)}</div><div><span class="lb">${TL('Mode / routing')}</span>${F(d,'inv.route',fl)}</div></div>
 <div class="scroll"><table class="dt"><thead><tr><th>${TL('Description')}</th><th>${TL('HS')}</th><th>${TL('Boxes')}</th><th>${TL('Stems')}</th><th>${TL('USD/stem')}</th><th>${TL('Amount')}</th></tr></thead><tbody>
 ${c.lines.map((l,i)=>`<tr><td>${esc(l.v)} (${l.col})</td><td>${F(d,'inv.l'+i+'.hs',fl)}</td><td>${F(d,'inv.l'+i+'.boxes',fl)}</td><td>${F(d,'inv.l'+i+'.stems',fl)}</td><td>${F(d,'inv.l'+i+'.price',fl)}</td><td>${F(d,'inv.l'+i+'.amt',fl)}</td></tr>`).join('')}
 <tr class="tot"><td>${TL('Total')}</td><td></td><td>${F(d,'inv.boxes',fl)}</td><td>${F(d,'inv.stems',fl)}</td><td></td><td>${F(d,'inv.goods',fl)}</td></tr></tbody></table></div>
 <table class="kv"><tr><th>${TL('Value of goods')}</th><td>${F(d,'inv.goods',fl)}</td></tr><tr><th>${TL('International air freight')}</th><td>${F(d,'inv.freight',fl)}</td></tr><tr><th>${TL('Cargo insurance')}</th><td>${F(d,'inv.ins',fl)}</td></tr><tr><th><b>${TL('Total invoice value (USD)')}</b></th><td><b>${F(d,'inv.total',fl)}</b></td></tr></table>`;
 if(id==='pl')return `<div class="g2"><div><span class="lb">${TL('Consignee')}</span>${F(d,'pl.consignee',fl)}</div><div><span class="lb">${TL('Box dimensions')}</span>${F(d,'pl.dims',fl)}<br><span class="lb">${TL('Volumetric weight')}</span>${F(d,'pl.vol',fl)}</div></div>
 <div class="scroll"><table class="dt"><thead><tr><th>${TL('Variety')}</th><th>${TL('Boxes')}</th><th>${TL('Stems')}</th><th>${TL('Net kg')}</th><th>${TL('Gross kg')}</th></tr></thead><tbody>
 ${c.lines.map((l,i)=>`<tr><td>${esc(l.v)} (${l.col})</td><td>${F(d,'pl.l'+i+'.boxes',fl)}</td><td>${F(d,'pl.l'+i+'.stems',fl)}</td><td>${F(d,'pl.l'+i+'.net',fl)}</td><td>${F(d,'pl.l'+i+'.gross',fl)}</td></tr>`).join('')}
 <tr class="tot"><td>${TL('Total')}</td><td>${F(d,'pl.boxes',fl)}</td><td>${F(d,'pl.stems',fl)}</td><td>${F(d,'pl.net',fl)}</td><td>${F(d,'pl.gross',fl)}</td></tr></tbody></table></div>`;
 if(id==='awb')return `<div class="g2"><div><span class="lb">${TL('Shipper')}</span>${F(d,'awb.shipper',fl)}</div><div><span class="lb">${TL('Consignee')}</span>${F(d,'awb.consignee',fl)}</div>
 <div><span class="lb">${TL('Airport of departure')}</span>${F(d,'awb.from',fl)}</div><div><span class="lb">${TL('Airport of destination')}</span>${F(d,'awb.to',fl)}</div>
 <div><span class="lb">${TL('Flight')}</span>${c.flight}</div><div><span class="lb">${TL('Charges')}</span>${F(d,'awb.pp',fl)}</div></div>
 <div class="scroll"><table class="dt"><thead><tr><th>${TL('Pieces')}</th><th>${TL('Gross weight')}</th><th>${TL('Chargeable kg')}</th><th>${TL('Rate')}</th><th>${TL('Total freight')}</th></tr></thead><tbody>
 <tr><td>${F(d,'awb.pieces',fl)}</td><td>${F(d,'awb.gross',fl)}</td><td>${F(d,'awb.charge',fl)}</td><td>${F(d,'awb.rate',fl)}</td><td>${F(d,'awb.total',fl)}</td></tr></tbody></table></div>
 <table class="kv"><tr><th>${TL('Nature of goods')}</th><td>${esc(c.p.name.toUpperCase())}, ${m0(c.stems)} STEMS, ${F(d,'awb.hs',fl)}</td></tr><tr><th>${TL('Declared value for customs')}</th><td>${F(d,'awb.dvc',fl)}</td></tr><tr><th>${TL('Handling')}</th><td>PERISHABLE. KEEP COOL 2-4 C.</td></tr></table>`;
 const rows=[['Exporter','dex.exporter'],['Tariff item','dex.hs'],['Destination','dex.dest'],['Mode of transport','dex.mode'],['Packages','dex.boxes'],['Net weight','dex.net'],['Gross weight','dex.gross'],['FOB value (USD)','dex.fob'],['Transport document','dex.awb'],['Commercial invoice','dex.inv']];
 return `<table class="kv">${rows.map(r=>`<tr><th>${TL(r[0])}</th><td>${F(d,r[1],fl)}</td></tr>`).join('')}</table>`}
export function sumKeys(f){const p=f.split('.')[0],k=f.split('.').slice(1).join('.'),m=k.match(/^l(\d+)\.(\w+)$/);
 if(m)return m[2]==='hs'?['product']:['var'+m[1]];
 const T={exporter:['exporter'],shipper:['exporter'],consignee:['customer'],incoterm:['incoterm'],route:['route'],from:['route'],to:['route'],dest:['route'],mode:['route'],boxes:['qty'],stems:['qty'],pieces:['qty'],goods:['vars'],fob:['vars','incoterm'],freight:['rate','box'],ins:['incoterm'],total:p==='awb'?['rate','box']:['incoterm','vars'],dvc:['incoterm','vars'],net:['weights'],gross:['weights'],dims:['box'],vol:['box'],charge:['box','rate'],rate:['rate'],pp:['incoterm'],hs:['product']};
 return T[k]||[]}
store.HLK=[];
export function applyHL(keys){if(keys)store.HLK=keys;document.querySelectorAll('[data-k].hl').forEach(e=>e.classList.remove('hl'));
 store.HLK.forEach(k=>document.querySelectorAll(k==='vars'?'[data-k^="var"]':`[data-k="${k}"]`).forEach(e=>e.classList.add('hl')))}
export function stripHTML(c){const open=store.G.strip!==false;
 return `<div class="sumStrip ${open?'':'off'}" id="sumStrip"><button class="ssH" id="ssH" aria-expanded="${open}"><span>${L('Order summary','Resumen del pedido')}</span><small>${open?L('hide','ocultar'):L('show','mostrar')}</small></button>
 <div class="ssB"><div data-k="exporter"><b>${TL('Exporter')}</b> ${esc(c.ex.n)}</div><div data-k="customer"><b>${TL('Customer')}</b> ${esc(c.im.n)}</div>
 <div data-k="product"><b>HS</b> ${c.p.hs} (Colombia ${c.p.hs10})</div>
 ${c.lines.map((l,i)=>`<div data-k="var${i}"><b>${esc(l.v)}</b> ${l.boxes} boxes · ${m0(l.stems)} stems · USD ${l.price.toFixed(2)}</div>`).join('')}
 <div data-k="qty"><b>${TL('Quantity')}</b> ${m0(c.stems)} stems · ${c.boxes} boxes</div>
 <div data-k="box"><b>${TL('Box')}</b> ${c.p.box.L} x ${c.p.box.W} x ${c.p.box.H} cm · net ${c.p.box.net} · gross ${c.p.box.gross} kg</div>
 <div data-k="weights"><b>${TL('Weights')}</b> net ${m1(c.net)} kg · gross ${m1(c.gross)} kg</div>
 <div data-k="route"><b>${TL('Route')}</b> ${c.ex.apt} › ${c.flight} › ${c.im.apt}</div>
 <div data-k="incoterm"><b>Incoterm</b> ${esc(c.incText)}</div>
 <div data-k="rate"><b>${TL('Air freight rate')}</b> USD ${c.rate.toFixed(2)} / kg</div></div></div>`}
export const pnum=(id,c)=>id==='sum'?c.order:id==='inv'?c.inv:id==='pl'?'Ref. '+c.inv:id==='awb'?c.awb:'DIAN';
export function paperHTML(id,c,fl,flat){const n=fl.filter(f=>f.startsWith(id+'.')).length;
 return `<div class="paper ${id==='sum'?'sumP':''} ${flat?'flat':''}" data-p="${id}">${flat?'':`<div class="mlab"><b>${MTITLE[id][0]}</b>${es()?`<small>${MTITLE[id][1]}</small>`:''}${n?`<i>${n}</i>`:''}</div>`}<div class="ph"><span>${flat?'':`<button class="pmin" data-min title="${L('Put back in the tray','Guardar en la bandeja')}" aria-label="${L('Put back in the tray','Guardar en la bandeja')}">&#8211;</button>`}${PTITLE[id]}</span><span class="pn">${n?`<span class="cnt">${n}</span> `:''}${esc(pnum(id,c))}</span></div><div class="pb">${body(id,c,fl)}</div></div>`}
