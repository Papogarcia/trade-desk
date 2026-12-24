/* ui/calculator.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {$,ch5,esc,m0,m1,m2,pNum,r1,r2} from '../core/util.js';
import {L} from '../i18n/i18n.js';
import {A} from '../audio/audio.js';
import {FAM} from '../data/trade.js';
import {save,saveG} from '../core/state.js';
import {render} from './router.js';
import {modal} from './modals.js';
import {famPicker,wireFamPicker} from '../scene/portraits.js';
/* ================= DESK CALCULATOR ================= */
store.calcExpr='';export const calcTab='basic';
export const calcCss=`.calcW{background:#2f333d;border-radius:8px;padding:10px;width:270px;box-shadow:4px 6px 0 #0006;border:3px solid #1d2027;color:#e6e0d0;font-family:'IBM Plex Mono',monospace}
#surf .calcW{position:absolute;z-index:60}
.stackw .calcW{width:100%;margin-top:12px}
.calcW .chd{display:flex;justify-content:space-between;align-items:center;font-family:'Pixelify Sans';font-size:16px;cursor:grab;touch-action:none;user-select:none;margin-bottom:6px}
.calcW .chd button{min-height:30px;padding:2px 9px;background:#454b58;color:#e6e0d0;box-shadow:none;font-size:14px}
.ctabs{display:flex;gap:3px;margin-bottom:6px}.ctabs button{flex:1;min-height:32px;padding:3px 4px;font:600 12px Inter;background:#3b404b;color:#c9c3b3;box-shadow:none;border-radius:4px}.ctabs button.on{background:#a7d1a0;color:#14301f}
.cdisp{background:#a7d1a0;color:#14301f;border-radius:4px;padding:6px 8px;margin-bottom:6px}
.cdisp input{width:100%;background:transparent;border:0;font:600 17px 'IBM Plex Mono',monospace;color:#14301f;text-align:right;min-height:30px;padding:0}
.cdisp input:focus{outline:none}
.cres{text-align:right;font-size:20px;font-weight:600;min-height:26px}
.ckeys{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.ckeys button{min-height:40px;padding:0;font:600 17px 'IBM Plex Mono',monospace;background:#e6e0d0;color:#2a241c;box-shadow:0 3px 0 #9d978a;border-radius:4px}
.ckeys button.op{background:#f2b84b;box-shadow:0 3px 0 #9b6f1c}.ckeys button.eq{background:#3e9b57;color:#fff;box-shadow:0 3px 0 #24603a}.ckeys button.fn{background:#c9c3b3}
.ckeys button:active{transform:translateY(2px);box-shadow:none}
.ctape{margin-top:6px;max-height:84px;overflow:auto;font-size:12.5px;border-top:1px dashed #555b68;padding-top:4px}
.ctape button{display:block;width:100%;text-align:right;background:none;color:#c9c3b3;box-shadow:none;min-height:24px;padding:1px 2px;font:12.5px 'IBM Plex Mono',monospace}
.ctape button:hover{color:#a7d1a0}
.cform{display:grid;grid-template-columns:1fr 1fr;gap:5px}.cform label{display:flex;flex-direction:column;font:11.5px Inter;color:#c9c3b3}
.cform input{font:600 15px 'IBM Plex Mono',monospace;padding:6px;border-radius:4px;border:0;background:#e6e0d0;color:#2a241c;min-height:38px;width:100%}
.cform .out{grid-column:1/-1;background:#a7d1a0;color:#14301f;border-radius:4px;padding:6px 8px;font-size:13.5px;line-height:1.45;min-height:40px}
.calcW.min .cbody{display:none}`;
export function calcHTML(){const min=store.G.calcMin;
 const keys=[['C','fn'],['(','fn'],[')','fn'],['⌫','fn'],['7'],['8'],['9'],['÷','op'],['4'],['5'],['6'],['×','op'],['1'],['2'],['3'],['−','op'],['0'],['.'],['%','fn'],['+','op'],['=','eq']];
 return `<div class="calcW ${min?'min':''}" id="calcW"><div class="chd" id="calcHd"><span>${L('Calculator','Calculadora')}</span><button id="calcMin" aria-label="${min?'Expand':'Minimize'}">${min?'+':'&minus;'}</button></div>
 <div class="cbody">
 ${calcTab==='basic'?`<div class="cdisp"><input id="calcIn" inputmode="decimal" autocomplete="off" aria-label="${L('Expression','Operación')}" value="${esc(store.calcExpr)}" placeholder="0"><div class="cres" id="calcOut"></div></div>
  <div class="ckeys">${keys.map(([k,c])=>`<button data-k="${k}" class="${c||''}" ${k==='='?'style="grid-column:span 4"':''}>${k}</button>`).join('')}</div>
  <div class="ctape" id="ctape">${(store.S.tape||[]).map(t=>`<button data-tape="${esc(t[1])}">${esc(t[0])} = <b>${esc(t[1])}</b></button>`).join('')}</div>`
 :calcTab==='vol'?`<form class="cform" data-cf="vol"><label>${L('Length cm','Largo cm')}<input name="l" inputmode="decimal"></label><label>${L('Width cm','Ancho cm')}<input name="w" inputmode="decimal"></label><label>${L('Height cm','Alto cm')}<input name="h" inputmode="decimal"></label><label>${L('Boxes','Cajas')}<input name="n" inputmode="decimal"></label><label>${L('Gross kg/box','Kg brutos/caja')}<input name="g" inputmode="decimal"></label><label>${L('Rate USD/kg','Tarifa USD/kg')}<input name="r" inputmode="decimal"></label><div class="out"></div></form>`
 :calcTab==='fob'?`<form class="cform" data-cf="fob"><label>${L('Invoice total','Total factura')}<input name="t" inputmode="decimal"></label><label>${L('Freight','Flete')}<input name="f" inputmode="decimal"></label><label>${L('Insurance','Seguro')}<input name="i" inputmode="decimal" placeholder="0"></label><label>${L('Goods (for CIP)','Mercancía (CIP)')}<input name="g" inputmode="decimal"></label><div class="out"></div></form>`
 :`<form class="cform" data-cf="line"><label>${L('Stems','Tallos')}<input name="a" inputmode="decimal"></label><label>${L('USD per stem','USD por tallo')}<input name="b" inputmode="decimal"></label><label>${L('Boxes','Cajas')}<input name="n" inputmode="decimal"></label><label>${L('Stems per box','Tallos por caja')}<input name="p" inputmode="decimal"></label><div class="out"></div></form>`}
 </div></div>`}
export function calcEval(src){let e=String(src).replace(/×|x|X/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/,/g,'');
 e=e.replace(/^(.+?)\s*([+\-])\s*(\d+(?:\.\d+)?)%\s*$/,(m,a,op,b)=>'('+a+')*(1'+op+b+'/100)').replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');
 if(!e.trim()||!/^[\d+\-*/(). ]+$/.test(e))return null;try{const r=Function('"use strict";return ('+e+')')();return isFinite(r)?Math.round(r*1e6)/1e6:null}catch(err){return null}}
export function wireCalc(root){const W=root.querySelector('#calcW');if(!W)return;
 const s=store.S.cur,inp=W.querySelector('#calcIn'),out=W.querySelector('#calcOut');
 const show=()=>{if(!inp)return;const r=calcEval(inp.value);out.textContent=r===null?'':'= '+r.toLocaleString('en-US',{maximumFractionDigits:6})};
 const tapeHTML=()=>(store.S.tape||[]).map(t=>`<button data-tape="${esc(t[1])}">${esc(t[0])} = <b>${esc(t[1])}</b></button>`).join('');
 const wireTape=()=>W.querySelectorAll('[data-tape]').forEach(b=>b.onclick=()=>{store.calcExpr+=b.dataset.tape;inp.value=store.calcExpr;show()});
 const commit=()=>{const r=calcEval(inp.value);if(r===null)return;store.S.tape=[[inp.value,String(r)],...(store.S.tape||[])].slice(0,6);store.calcExpr=String(r);inp.value=store.calcExpr;save();A.tick();const tp=W.querySelector('#ctape');if(tp){tp.innerHTML=tapeHTML();wireTape()}show()};
 const refresh=()=>{const host=W.parentElement,st=W.style.cssText;W.outerHTML=calcHTML();const nw=host.querySelector('#calcW');nw.style.cssText=st;wireCalc(host)};
 if(inp){const toEnd=()=>setTimeout(()=>{const n=inp.value.length;if(inp.selectionStart===inp.selectionEnd){try{inp.setSelectionRange(n,n)}catch(e){}}},0);inp.onfocus=toEnd;inp.onmouseup=toEnd;inp.oninput=()=>{store.calcExpr=inp.value;show()};inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();commit()}};show()}
 W.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;A.tick();
  if(k==='C')store.calcExpr='';else if(k==='⌫')store.calcExpr=store.calcExpr.slice(0,-1);else if(k==='='){commit();return}else store.calcExpr+=k;
  inp.value=store.calcExpr;show()});
 if(inp)wireTape();
 W.querySelector('#calcMin').onclick=()=>{store.G.calcMin=!store.G.calcMin;saveG();refresh()};
 const f=W.querySelector('.cform');if(f){const num=k=>pNum(f.elements[k].value);
  const run=()=>{const o=f.querySelector('.out');let t='';const g=num;
   if(f.dataset.cf==='vol'){const vb=r2(g('l')*g('w')*g('h')/6000),n=g('n'),vt=r1(vb*n),gt=r1(g('g')*n);if(isFinite(vb))t=`${L('Volumetric','Volumétrico')}: ${m2(vb)} kg/${L('box','caja')}`;if(isFinite(vt)&&isFinite(gt)){const ch=ch5(Math.max(vt,gt));t+=`<br>${L('Total vol.','Vol. total')} ${m1(vt)} · ${L('Gross','Bruto')} ${m1(gt)}<br><b>${L('Chargeable','Cobrable')}: ${m1(ch)} kg</b>`;if(isFinite(g('r')))t+=`<br>${L('Freight','Flete')}: USD ${m2(r2(ch*g('r')))}`}}
   else if(f.dataset.cf==='fob'){const ins=isFinite(g('i'))?g('i'):0;if(isFinite(g('t'))&&isFinite(g('f')))t=`<b>FOB = USD ${m2(r2(g('t')-g('f')-ins))}</b>`;if(isFinite(g('g'))&&isFinite(g('f')))t+=`${t?'<br>':''}${L('CIP insurance (game)','Seguro CIP (juego)')}: USD ${m2(r2((g('g')+g('f'))*1.1*.004))}`}
   else{if(isFinite(g('a'))&&isFinite(g('b')))t=`<b>${L('Amount','Valor')}: USD ${m2(r2(g('a')*g('b')))}</b>`;if(isFinite(g('n'))&&isFinite(g('p')))t+=`${t?'<br>':''}${L('Stems','Tallos')}: ${m0(g('n')*g('p'))}`}
   o.innerHTML=t||L('Fill in the fields.','Llena los campos.')};
  f.oninput=run;f.onsubmit=e=>e.preventDefault();f.querySelectorAll('input').forEach(i=>i.onkeydown=e=>e.stopPropagation());run()}
 const hd=W.querySelector('#calcHd'),sf=$('#surf');
 if(sf&&W.parentElement===sf){if(!store.S.calcPos)store.S.calcPos=[sf.clientWidth-W.offsetWidth-14,14];
  const clamp=()=>{store.S.calcPos[0]=Math.max(0,Math.min(sf.clientWidth-60,store.S.calcPos[0]));store.S.calcPos[1]=Math.max(0,Math.min(sf.clientHeight-40,store.S.calcPos[1]));W.style.left=store.S.calcPos[0]+'px';W.style.top=store.S.calcPos[1]+'px'};clamp();
  hd.onpointerdown=e=>{if(e.target.closest('button'))return;e.preventDefault();const sx=e.clientX,sy=e.clientY,[ox,oy]=store.S.calcPos;hd.setPointerCapture(e.pointerId);
   hd.onpointermove=m=>{store.S.calcPos=[ox+m.clientX-sx,oy+m.clientY-sy];clamp()};hd.onpointerup=()=>{hd.onpointermove=null;save()}}}
}

export function editFamily(){const live=FAM.filter(([k])=>!store.S.family[k].dead);
 modal(`<h2>${L('Family names','Nombres de la familia')}</h2><div class="famIn2">${famPicker('fe_',live.map(f=>f[0]))}</div><style>.famIn2{display:grid;gap:8px}.famIn2 label{display:flex;flex-direction:column;font-size:13px;color:var(--soft)}.famIn2 input{font:600 16px Inter;padding:9px;border-radius:6px;border:3px solid #0d0c11;background:var(--paper);color:#2a241c;min-height:44px}</style>`,L('Save','Guardar'),()=>{store.S.famKind=Object.assign({},store.S.famKind||{},store.pickKinds);store.S.famNames=store.S.famNames||{};live.forEach(([k])=>{const v=(vals[k]||'').replace(/\s+/g,' ').trim().slice(0,14);if(v)store.S.famNames[k]=v;else delete store.S.famNames[k]});save();render()},L('Cancel','Cancelar'));
 store.pickKinds=Object.assign({mom:'mom',sis:'sis',gma:'gma',dog:'dog'},store.S.famKind||{});wireFamPicker('fe_');
 const vals={};live.forEach(([k])=>{const i=document.getElementById('fe_'+k);vals[k]=i.value;i.oninput=()=>{vals[k]=i.value}})}
