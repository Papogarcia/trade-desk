/* ui/views/interview.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../../core/store.js';
import {$,app,esc,shuffle} from '../../core/util.js';
import {L,es,ix} from '../../i18n/i18n.js';
import {SP,sp} from '../../scene/sprites.js';
import {A} from '../../audio/audio.js';
import {LESSONS} from '../../data/trade.js';
import {save} from '../../core/state.js';
import {go} from '../router.js';
import {addXP,checkBadges,unlockTerms} from '../../core/progress.js';
import {toast} from '../fx.js';
import {QPOOL2} from '../../core/bookings.js';
import {LESSONS2} from '../../data/lessons2.js';
import {modal} from '../modals.js';
import {sayBtn} from '../../voice/speech.js';
import {mountOfficeLive} from '../officeLive.js';
/* ================= INTERVIEW (training with Juan) ================= */
store.ivLevel=1;export const IVL=()=>store.ivLevel===2?LESSONS2:LESSONS,IVQ=()=>store.ivLevel===2?QPOOL2:QPOOL,IVD=()=>store.ivLevel===2?(store.S.lessons2||(store.S.lessons2=[])):store.S.lessons;
export const QPOOL=[
 [{q:['The invoice shows a quantity that is different from the order summary. Which one do you trust?','La factura muestra una cantidad distinta al order summary. ¿Cuál es la correcta?'],o:[['The order summary','The invoice','The bigger number'],['El order summary','La factura','El número más grande']],w:['The order summary is the reference. The invoice gets corrected.','El order summary es la referencia. La factura se corrige.']},
  {q:['What must match across all the documents?','¿Qué debe coincidir en todos los documentos?'],o:[['Boxes, stems, weights, values and codes','Only the total value','Only the company names'],['Cajas, tallos, pesos, valores y códigos','Solo el valor total','Solo los nombres de las empresas']],w:['Every figure must tell the same story, not just one of them.','Todas las cifras deben contar la misma historia, no solo una.']},
  {q:['Where do you copy the gross weight from?','¿De dónde copias el peso bruto?'],o:[['From the order summary','From memory','From last week\'s shipment'],['Del order summary','De memoria','Del envío de la semana pasada']],w:['Never from memory. Always from the order summary.','Nunca de memoria. Siempre del order summary.']}],
 [{q:['2,500 stems at USD 0.44 per stem. What is the amount?','2.500 tallos a USD 0,44 cada uno. ¿Cuál es el valor?'],o:[['USD 1,100.00','USD 1,010.00','USD 11,000.00'],['USD 1.100,00','USD 1.010,00','USD 11.000,00']],w:['2,500 x 0.44 = 1,100.00.','2.500 x 0,44 = 1.100,00.']},
  {q:['4,000 stems at USD 0.25. What is the amount?','4.000 tallos a USD 0,25. ¿Cuál es el valor?'],o:[['USD 1,000.00','USD 100.00','USD 1,250.00'],['USD 1.000,00','USD 100,00','USD 1.250,00']],w:['4,000 x 0.25 = 1,000.00.','4.000 x 0,25 = 1.000,00.']},
  {q:['A line says 1,000 stems x USD 0.50 = USD 600.00. What do you do?','Una línea dice 1.000 tallos x USD 0,50 = USD 600,00. ¿Qué haces?'],o:[['Flag it: it should be USD 500.00','Approve it, it is close enough','Change the stems to 1,200'],['Marcarla: debería ser USD 500,00','Aprobarla, está cerca','Cambiar los tallos a 1.200']],w:['1,000 x 0.50 = 500.00. The line does not add up.','1.000 x 0,50 = 500,00. La línea no da.']}],
 [{q:['The invoice says 100 boxes and the packing list says 98. What do you do?','La factura dice 100 cajas y la lista de empaque 98. ¿Qué haces?'],o:[['Stop it and get it corrected','Approve it, the difference is small','Let the airline fix it'],['Pararlo y hacerlo corregir','Aprobarlo, la diferencia es pequeña','Que la aerolínea lo arregle']],w:['Any mismatch can hold the cargo at customs.','Cualquier diferencia puede retener la carga en aduana.']},
  {q:['20 boxes, 17 kg gross per box. What is the gross weight?','20 cajas, 17 kg brutos por caja. ¿Cuál es el peso bruto?'],o:[['340 kg','320 kg','37 kg'],['340 kg','320 kg','37 kg']],w:['20 x 17 = 340 kg.','20 x 17 = 340 kg.']},
  {q:['What is the difference between net and gross weight?','¿Cuál es la diferencia entre peso neto y bruto?'],o:[['Gross includes the packaging','Net includes the packaging','They are always the same'],['El bruto incluye el empaque','El neto incluye el empaque','Siempre son iguales']],w:['Net is the product only. Gross adds the packaging.','Neto es solo el producto. Bruto le suma el empaque.']}],
 [{q:['100 boxes of 100 x 40 x 30 cm, 18 kg gross each. Chargeable weight?','100 cajas de 100 x 40 x 30 cm, 18 kg brutos cada una. ¿Peso cobrable?'],o:[['2,000 kg','1,800 kg','3,800 kg'],['2.000 kg','1.800 kg','3.800 kg']],w:['100 x 40 x 30 / 6,000 = 20 kg per box. 20 > 18, so 20 x 100 = 2,000 kg.','100 x 40 x 30 / 6.000 = 20 kg por caja. 20 > 18, así que 20 x 100 = 2.000 kg.']},
  {q:['A box of 105 x 50 x 22 cm weighs 21 kg gross. What does the airline charge per box?','Una caja de 105 x 50 x 22 cm pesa 21 kg brutos. ¿Qué cobra la aerolínea por caja?'],o:[['21 kg: the gross is higher','19.25 kg: the volumetric','40.25 kg: both added'],['21 kg: el bruto es mayor','19,25 kg: el volumétrico','40,25 kg: los dos sumados']],w:['105 x 50 x 22 / 6,000 = 19.25 kg. 21 is higher, so the airline charges 21 kg.','105 x 50 x 22 / 6.000 = 19,25 kg. 21 es mayor, así que cobran 21 kg.']},
  {q:['Chargeable weight 2,000 kg, rate USD 2.10 per kg. What is the freight?','Peso cobrable 2.000 kg, tarifa USD 2,10 por kg. ¿Cuánto es el flete?'],o:[['USD 4,200.00','USD 3,780.00','USD 2,102.10'],['USD 4.200,00','USD 3.780,00','USD 2.102,10']],w:['2,000 x 2.10 = 4,200.00.','2.000 x 2,10 = 4.200,00.']}],
 [{q:['Roses flying from Bogota to Miami. Which Incoterm on the invoice is a red flag?','Rosas que vuelan de Bogotá a Miami. ¿Qué Incoterm en la factura es una alerta?'],o:[['FOB Bogota','CPT Miami','FCA Bogota'],['FOB Bogotá','CPT Miami','FCA Bogotá']],w:['FOB is only for sea and inland waterway.','FOB es solo marítimo y fluvial.']},
  {q:['Under CIP, who must buy the cargo insurance?','En CIP, ¿quién debe comprar el seguro de la carga?'],o:[['The seller','The buyer','The airline'],['El vendedor','El comprador','La aerolínea']],w:['CIP = Carriage and Insurance Paid To. The seller insures at least 110%.','CIP = transporte y seguro pagados hasta. El vendedor asegura mínimo el 110 %.']},
  {q:['Under CPT Miami, where does the risk pass to the buyer?','En CPT Miami, ¿dónde pasa el riesgo al comprador?'],o:[['At origin, when the first carrier gets the goods','In Miami, when the plane lands','At the buyer\'s warehouse'],['En origen, cuando el primer transportista recibe la carga','En Miami, cuando aterriza el avión','En la bodega del comprador']],w:['The seller pays freight to Miami, but the risk passes at origin.','El vendedor paga el flete hasta Miami, pero el riesgo pasa en origen.']}],
 [{q:['CIP total USD 11,775.00, freight USD 4,200.00, insurance USD 51.62. FOB value?','Total CIP USD 11.775,00, flete USD 4.200,00, seguro USD 51,62. ¿Valor FOB?'],o:[['USD 7,523.38','USD 11,775.00','USD 7,575.00'],['USD 7.523,38','USD 11.775,00','USD 7.575,00']],w:['11,775.00 - 4,200.00 - 51.62 = 7,523.38.','11.775,00 - 4.200,00 - 51,62 = 7.523,38.']},
  {q:['CPT invoice total USD 6,000.00, freight USD 1,500.00. FOB value for the DEX?','Factura CPT por USD 6.000,00, flete USD 1.500,00. ¿Valor FOB para la DEX?'],o:[['USD 4,500.00','USD 6,000.00','USD 7,500.00'],['USD 4.500,00','USD 6.000,00','USD 7.500,00']],w:['6,000.00 - 1,500.00 = 4,500.00. CPT has no insurance to subtract.','6.000,00 - 1.500,00 = 4.500,00. CPT no tiene seguro que restar.']},
  {q:['The AWB shows HS 0603.11 and the DEX shows 0306.11. What is wrong?','La guía dice HS 0603.11 y la DEX dice 0306.11. ¿Qué está mal?'],o:[['The DEX: 0306 is seafood, roses are 0603.11','Nothing, they look similar','The AWB code'],['La DEX: 0306 son mariscos, las rosas son 0603.11','Nada, se parecen','El código de la guía']],w:['Heading 0306 is crustaceans. The code must be the same everywhere.','La partida 0306 es de crustáceos. El código debe ser igual en todos lados.']}]
];
export const srand=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
export function pickQ(li){const seed=(((store.S.seed||1)*48271+li*7919*131+store.ivLevel*104729)%2147483646)+1,r=srand(seed);r();r();r();const pool=IVQ()[li],q=pool[Math.floor(r()*pool.length)];
 const order=[0,1,2].map(i=>[r(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);return {q,order,correct:order.indexOf(0)}}
export const BOSS2=SP.boss.map((r,i)=>i===7?'...sbkkbss..':r);
store.ivLine=0;store.ivPhase='talk';store.ivTimer=null;store.ivPick=null;
export function lessonLines(li){const Lz=IVL()[li],k=ix(),name=store.S.name;const lines=[];
 if(li===0&&store.ivLevel===2)lines.push(L(`Congratulations, ${name}. Ten days without letting a single package down. I need you at the logistics desk. Let me explain how booking works.`,`Felicitaciones, ${name}. Diez días sin dejar caer un solo paquete. Te necesito en la mesa de logística. Déjame explicarte cómo funciona una reserva.`));
 else if(li===0)lines.push(L(`Come in, ${name}. Have a seat. I'm Juan, export manager here at El Dorado Cargo. Before I give you a stamp, I want to see what you know.`,`Pasa, ${name}. Siéntate. Soy Juan, gerente de exportaciones aquí en El Dorado Cargo. Antes de darte un sello, quiero ver qué sabes.`));
 else lines.push(L(`Next topic: ${Lz.t[0].toLowerCase()}.`,`Siguiente tema: ${Lz.t[1].toLowerCase()}.`));
 Lz.body[k].forEach(p=>lines.push(p));
 lines.push(L(`Say it like a pro: "${Lz.phrase}"`,`Repite conmigo, en inglés: "${Lz.phrase}"`));
 return lines}
export const strip=h=>h.replace(/<[^>]+>/g,'');
export function skipIvModal(){A.select();modal(`<h2>${L('Skip the review and interview?','¿Saltar el repaso y la entrevista?')}</h2><div class="boss"><div class="face">${sp('boss',4)}</div><div><b>Juan</b><br>${esc(L('If you already know how this job works, I won\'t keep you. All topics will be marked as done and you can start working. You can still open any topic later to review it.','Si ya sabes cómo funciona este cargo, no te detengo. Todos los temas quedarán como vistos y podrás empezar a trabajar. Igual puedes abrir cualquier tema después para repasarlo.'))}</div></div>`,L('Skip and start','Saltar y empezar'),()=>{const D=IVD();IVL().forEach((_,i)=>{if(!D.includes(i))D.push(i)});store.S.ivSkipped=true;save();toast(L('Review skipped. Good luck at the desk!','Repaso saltado. ¡Éxitos en el escritorio!'));go('home')},L('Cancel','Cancelar'))}
export function vTrain(){
 app.innerHTML=officeCss+`<div class="office"><div class="owall ${store.ivLevel===2?'ops':''}" style="${store.ivLevel===2?'background:repeating-linear-gradient(90deg,#ffffff06 0 2px,transparent 2px 80px),linear-gradient(#2d3a44,#22303a)':''}">${officeDecor()}</div>
 <div class="ocard">${store.S.l2?`<div class="mrow" style="margin:0 0 10px">${[[1,L('Level 1 · Documents','Nivel 1 · Documentos')],[2,L('Level 2 · Logistics','Nivel 2 · Logística')]].map(([lv,n])=>`<button class="${store.ivLevel===lv?'btn':'btn2'}" data-lv="${lv}">${n}</button>`).join('')}</div>`:''}<h1>${store.ivLevel===2?L('Operations room','Sala de operaciones'):L('Juan\'s office','Despacho de Juan')}</h1><p class="muted">${L('Review with Juan: six topics. Juan explains, then asks you one question. At the end, a short job interview in English.','Repaso con Juan: seis temas. Juan explica y luego te hace una pregunta. Al final, una entrevista de trabajo corta en inglés.')}</p>
 <div class="ls">${IVL().map((l,i)=>{const d=IVD().includes(i);return `<button class="l ${d?'done':''}" data-l="${i}"><span class="n">${d?'&#10003;':i+1}</span><span><h3>${esc(l.t[ix()])}</h3><span class="muted small">${esc(l.sub[ix()])}</span></span><span class="small muted">${d?L('Done','Hecho'):'25 XP'}</span></button>`}).join('')}</div>${IVD().length<IVL().length?`<div style="margin-top:14px;display:flex;justify-content:flex-end"><button class="btn2" id="ivSkip">${L('Skip review and interview (I already know this)','Saltar repaso y entrevista (ya me lo sé)')} &raquo;</button></div>`:''}</div></div>`;
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{A.paper();store.lessonIdx=+b.dataset.l;store.ivLine=0;store.ivPhase='talk';store.ivPick=null;go('lesson')});
 app.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{store.ivLevel=+b.dataset.lv;A.select();vTrain()});
 $('#ivSkip')&&($('#ivSkip').onclick=skipIvModal);
}
export const officeCss=`<style>
.office{max-width:1000px;margin:0 auto;padding:20px 16px 60px}
.owall{position:relative;height:270px;background:linear-gradient(#4a4152,#3b3443);border:6px solid #0d0c11;border-bottom:0;border-radius:8px 8px 0 0;overflow:hidden}
.owin{position:absolute;left:5%;top:24px;width:26%;height:120px;background:linear-gradient(#f4a483,#fde2b8);border:6px solid #2b2735;overflow:hidden}
.owin .tw{position:absolute;left:58%;bottom:0}.owin .pl{position:absolute;left:8%;top:22%}
.owin::after{content:'';position:absolute;left:50%;top:0;bottom:0;width:4px;background:#2b2735}
.shelf{position:absolute;right:5%;top:30px;width:22%;height:130px;background:#5a4331;border:4px solid #2b2735;display:grid;grid-template-rows:repeat(3,1fr);gap:4px;padding:4px}
.shelf i{display:flex;gap:2px;align-items:flex-end}.shelf b{display:block;width:8px;background:var(--c);height:var(--h)}
.diploma{position:absolute;left:40%;top:26px;width:72px;height:54px;background:var(--paper);border:5px solid #8a6238;font-family:'Pixelify Sans';font-size:10px;color:#2a241c;display:grid;place-items:center;text-align:center;line-height:1}
.oflag{position:absolute;left:34%;top:100px}.oplant{position:absolute;right:30%;bottom:6px}
.olive{position:absolute;inset:0;width:100%;height:100%;display:block}
.jbig{z-index:1;position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);line-height:0;filter:drop-shadow(0 6px 0 #0005)}
.jbig svg+svg{display:none}.jbig.talk svg:first-child{display:none}.jbig.talk svg+svg{display:block}
.fboard{position:absolute;left:4%;top:22px;width:34%;background:#0b0c10;border:5px solid #2b2735;font:12px 'IBM Plex Mono',monospace;color:var(--gold);padding:6px 8px;line-height:1.7}.fboard i{display:grid;grid-template-columns:1.2fr .8fr 1fr 1.3fr;font-style:normal}.fboard .rd{color:#ff6a5e}
.scr{position:absolute;right:5%;top:26px;width:22%;background:#0f1a14;border:6px solid #2b2f36;border-radius:4px;color:#a7e3b0;font:11px 'IBM Plex Mono',monospace;padding:6px;line-height:1.6}.scr.s2{top:128px;right:12%;width:16%}.blinkc{animation:blink 1s steps(2) infinite}
.owall.ops{height:300px}
.ops .fboard{left:3%;top:16px;width:33%}
.ops .scr{right:3%;top:16px;width:19%}.ops .scr.s2{top:132px;right:3%;width:19%}
.scr .ln{display:block;opacity:0;animation:lnIn 7s var(--d) infinite}
@keyframes lnIn{0%{opacity:0}6%,80%{opacity:1}92%,100%{opacity:0}}
.alt{position:relative;display:inline-block}.alt b{font-weight:400}.alt b+b{position:absolute;left:0;top:0;opacity:0}.alt b{animation:altA 6s infinite}.alt b+b{animation:altB 6s infinite}.alt .gr{color:#7fe08a}
@keyframes altA{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}@keyframes altB{0%,45%{opacity:0}50%,95%{opacity:1}100%{opacity:0}}
.omap{position:absolute;left:3%;top:170px;width:33%;height:110px;border:5px solid #2b2735;background:#163049;line-height:0;box-shadow:0 4px 0 #0005}
.inco{position:absolute;left:63%;top:16px;width:14%;min-width:104px;background:#f3ead3;color:#2a241c;border:4px solid #8a6238;padding:6px 7px;font:10.5px/1.35 'IBM Plex Mono',monospace;box-shadow:0 4px 0 #0005}
.inco b{display:block;font:700 12px 'Pixelify Sans';color:#8f2c45;margin-bottom:3px}.inco small{display:block;font:700 9.5px Inter;color:#3e7fb8;margin-top:4px}.inco em{display:block;margin-top:5px;font:700 9.5px Inter;color:#c0392b;font-style:normal}
.oclock{position:absolute;left:calc(50% - 22px);top:10px;width:44px;height:44px;border-radius:50%;background:#f3ead3;border:4px solid #2b2735;box-shadow:0 3px 0 #0006}
.oclock i{position:absolute;left:50%;bottom:50%;width:3px;margin-left:-1.5px;background:#2a241c;transform-origin:50% 100%;border-radius:2px}
.oclock .hm{height:13px;transform:rotate(40deg)}.oclock .hs{height:16px;width:2px;background:#c0392b;animation:tick 60s steps(60) infinite}
@keyframes tick{to{transform:rotate(360deg)}}
.oclock.l1{left:62%;top:22px}
.cab{position:absolute;right:3%;bottom:0;width:10%;min-width:64px;height:58px;background:#6b6f7a;border:4px solid #2b2735;border-bottom:0;display:grid;grid-template-rows:repeat(3,1fr);gap:3px;padding:4px}
.cab i{background:#565a64;border-radius:2px;position:relative}.cab i::after{content:'';position:absolute;left:40%;top:40%;width:20%;height:3px;background:#c9c9c9}
@media(max-width:600px){.scr,.fboard,.cab{display:none}.owall.ops{height:220px}.ops .omap{top:14px;width:36%;height:82px}.ops .inco{left:auto;right:3%;width:30%;min-width:0;font-size:9px}.ops .inco em{display:none}.oclock.l1,.ops .oclock{display:none}}
.odesk{position:relative;background:linear-gradient(#7a5a3c,#5a4331);border:6px solid #0d0c11;border-top:6px solid #8a6238;height:44px;display:flex;align-items:center;justify-content:center}
.plate{background:#2b2735;color:var(--gold);font-family:'Pixelify Sans';padding:3px 12px;font-size:15px;border:2px solid #c9a227}
.ocard{background:var(--panelA);border:4px solid #0d0c11;border-radius:8px;padding:18px;box-shadow:0 8px 0 #0d0c11;margin-top:-4px}
.ocard h1{font-size:clamp(28px,4.5vw,40px);margin-bottom:4px}
.ls{display:grid;gap:10px;margin-top:16px}
.l{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:14px;align-items:center;background:var(--wall);border-radius:6px;padding:12px 14px;text-align:left;color:var(--ink);font-weight:400;box-shadow:0 4px 0 #0d0c11}
.l .n{width:48px;height:48px;border-radius:4px;display:grid;place-items:center;font-family:'Pixelify Sans';font-size:22px;background:var(--panel);color:var(--pink)}.l.done .n{background:var(--ok);color:#fff}.l h3{font-size:20px}
.dlg{background:var(--panelA);border:4px solid #0d0c11;border-radius:8px;padding:18px 20px;box-shadow:0 8px 0 #0d0c11;margin-top:14px;cursor:pointer}
.dlg .who{font-family:'Pixelify Sans';color:var(--gold);font-size:18px;margin-bottom:6px;display:flex;justify-content:space-between;gap:10px}
.dtext{font-size:18px;line-height:1.55;min-height:4.8em}
.dnext{font-family:'Pixelify Sans';color:var(--soft);font-size:14px;text-align:right;animation:blink 1s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
.opt{display:block;width:100%;text-align:left;margin:8px 0;background:var(--wall2);color:var(--ink);font-weight:600;box-shadow:0 4px 0 #0d0c11;font-size:17px}
.opt.good{background:var(--ok);color:#fff}.opt.bad{background:var(--no);color:#fff}
.opt .k{font-family:'Pixelify Sans';color:var(--gold);margin-right:8px}
@media(max-width:600px){.owall{height:210px}}
</style>`;
export const ROUTEMAP=`<svg viewBox="0 0 200 112" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="200" height="112" fill="#163049"/>
<path d="M8 22 L40 14 L70 16 L86 24 L84 34 L74 40 L70 50 L60 54 L52 52 L46 46 L30 44 L18 36 Z" fill="#3e7a4f"/>
<path d="M58 56 L66 54 L72 60 L70 66 L64 64 Z" fill="#3e7a4f"/>
<path d="M60 70 L74 66 L90 74 L96 86 L88 100 L78 110 L70 110 L66 96 L58 84 Z" fill="#3e7a4f"/>
<path d="M112 18 L150 12 L190 18 L194 40 L170 46 L150 40 L130 44 L114 34 Z" fill="#3e7a4f" opacity=".7"/>
<path d="M118 50 L140 48 L150 64 L140 90 L128 92 L120 70 Z" fill="#3e7a4f" opacity=".7"/>
<g stroke="#f2b84b" stroke-width="1" stroke-dasharray="2 2" fill="none"><path d="M64 74 Q60 60 66 48"/><path d="M64 74 Q70 50 76 30"/><path d="M64 74 Q56 56 48 44"/><path d="M64 74 Q60 52 62 40"/><path d="M64 74 Q40 54 20 38"/></g>
<g fill="#fff"><circle cx="64" cy="74" r="2.4" fill="#f2b84b"/><circle cx="66" cy="48" r="1.6"/><circle cx="76" cy="30" r="1.6"/><circle cx="48" cy="44" r="1.6"/><circle cx="62" cy="40" r="1.6"/><circle cx="20" cy="38" r="1.6"/></g>
<g font-family="monospace" font-size="6" fill="#e6f2ff"><text x="67" y="79">BOG</text><text x="69" y="49">MIA</text><text x="79" y="30">JFK</text><text x="34" y="44">IAH</text><text x="55" y="37">ATL</text><text x="10" y="34">LAX</text></g>
<g><path d="M-3 -2 L3 0 L-3 2 Z" fill="#fff"><animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path="M64 74 Q70 50 76 30"/></path></g>
<text x="4" y="108" font-family="monospace" font-size="6.5" fill="#f2b84b">EXPORT ROUTES · 2027</text></svg>`;
export const INCOPOSTER=`<div class="inco"><b>INCOTERMS&reg; 2020</b><small>Any mode</small><span>EXW FCA CPT CIP<br>DAP DPU DDP</span><small>Sea &amp; inland waterway</small><span>FAS FOB CFR CIF</span><em>Air cargo? Never FOB.</em></div>`;
export const OCLOCK=`<div class="oclock"><i class="hm"></i><i class="hs"></i></div>`;
export function officeDecor(talk){if(store.ivLevel===2)return `<div class="fboard"><b>DEPARTURES · CARGO</b>${[['SA812','MIA','21:00','ON TIME'],['AF240','JFK','22:30','BOOKED'],['CC118','LAX','23:15','FULL'],['CB305','ATL','00:40','ON TIME'],['SA907','IAH','01:20','DELAYED']].map((r,k)=>`<i><span>${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span>${k===0?'<span class="alt"><b>ON TIME</b><b class="gr">BOARDING</b></span>':`<span class="${r[3]==='FULL'||r[3]==='DELAYED'?'rd':''}">${r[3]}</span>`}</i>`).join('')}</div>
 <div class="omap">${ROUTEMAP}</div>${OCLOCK}${INCOPOSTER}
 <div class="scr">RATE MIA 2.05<br>SPACE 1,240 KG<br>COLD ROOM: YES<br>CUT-OFF 18:00<br><span class="blinkc">_</span></div><div class="scr s2"><span class="ln" style="--d:0s">BK-48213 OK</span><span class="ln" style="--d:1.5s">BK-48214 OK</span><span class="ln" style="--d:3s">BK-48215 OK</span><span class="ln" style="--d:4.5s">BK-48216 ...</span></div>
 <div class="cab"><i></i><i></i><i></i></div><span class="oflag" style="left:39%;top:150px">${sp('flag',4)}</span><div class="jbig ${talk?'talk':''}" id="jbig">${sp('boss',15)}${sp('bossTalk',15)}</div>`;const sh=[['#e0577a',30],['#3e7fb8',24],['#f2b84b',28],['#3e9b57',22],['#c9c9c9',30],['#7b5ea7',26]];
 setTimeout(mountOfficeLive,0);
 return `<canvas class="olive" aria-hidden="true"></canvas>
 <div class="jbig ${talk?'talk':''}" id="jbig">${sp('boss',15)}${sp('bossTalk',15)}</div>`}

/* V5.1: a real short job interview in English, after the review with Juan */
export const JOBQ1=[
 {q:'Tell me a little about yourself.',qs:'Háblame un poco de ti.',o:['I study International Trade. I am detail-oriented, I work well with Excel, and I want to grow in export logistics.','Well, I like music and sleeping a lot, ha ha.','I am me. Everything is on my CV.'],w:['Talk about your studies, your skills and your goal for this job, in two or three sentences.','Habla de tus estudios, tus habilidades y tu meta en este cargo, en dos o tres frases.']},
 {q:'Why do you want to work in air cargo?',qs:'¿Por qué quieres trabajar en carga aérea?',o:['Colombia is a leading flower exporter, and I want to help those shipments arrive on time and without errors.','Because I need money. Any job is fine.','I don\'t know. A friend told me about it.'],w:['Connect your answer to the company and to what you can add.','Conecta tu respuesta con la empresa y con lo que puedes aportar.']},
 {q:'What would you do if you found an error in a customer\'s documents?',qs:'¿Qué harías si encuentras un error en los documentos de un cliente?',o:['I would hold the shipment, tell the exporter exactly which value is wrong, and ask for a corrected document.','I would fix it myself and not tell anyone.','I would approve it. Small errors are not important.'],w:['Show a clear, honest process: stop, report the exact problem, ask for the correction.','Muestra un proceso claro y honesto: detener, reportar el problema exacto y pedir la corrección.']},
 {q:'What is your greatest strength?',qs:'¿Cuál es tu mayor fortaleza?',o:['Attention to detail. I compare documents line by line and I always recheck the numbers.','I never make mistakes.','I am good at everything.'],w:['Name one strength and give a concrete example. Avoid absolute claims.','Nombra una fortaleza y da un ejemplo concreto. Evita afirmaciones absolutas.']},
 {q:'Tell me about a time you worked under pressure.',qs:'Cuéntame de una vez que trabajaste bajo presión.',o:['At university we had two days to deliver a project. I split the tasks, made a schedule, and we delivered on time.','I don\'t work well under pressure, so I avoid it.','Pressure? That never happens to me.'],w:['Use the STAR method: Situation, Task, Action, Result.','Usa el método STAR: Situación, Tarea, Acción y Resultado.']},
 {q:'Where do you see yourself in five years?',qs:'¿Dónde te ves en cinco años?',o:['Coordinating export logistics, and working with international clients, maybe remotely.','In your chair, ha ha.','I don\'t plan that far.'],w:['Show ambition that fits the company. Keep it realistic.','Muestra una ambición que encaje con la empresa. Que sea realista.']}];
export const JOBQ2=[
 {q:'The flight you planned has no space left. What do you do?',qs:'El vuelo que planeaste ya no tiene espacio. ¿Qué haces?',o:['I check other flights for space, cold room, arrival and cut-off, book the cheapest valid one, and inform the exporter.','I send the cargo anyway and hope it flies.','I cancel the order.'],w:['Explain your checks step by step and close with communication to the client.','Explica tus verificaciones paso a paso y cierra con la comunicación al cliente.']},
 {q:'How do you calculate chargeable weight?',qs:'¿Cómo calculas el peso cobrable?',o:['I compare gross and volumetric weight, L x W x H / 6,000 per box, take the higher, and round up to the next half kilo.','I always use the gross weight.','The airline tells me later.'],w:['Technical questions want the method, not only the result.','Las preguntas técnicas piden el método, no solo el resultado.']},
 {q:'A customer is angry because the cargo arrived late. How do you answer?',qs:'Un cliente está molesto porque la carga llegó tarde. ¿Cómo respondes?',o:['I apologize, explain the cause with facts, and offer a concrete solution with a new time.','I tell them it was the airline\'s fault, not mine.','I wait until they calm down before answering.'],w:['Apologize, give facts, offer a solution. Never blame others in front of a client.','Disculpa, hechos y solución. Nunca culpes a otros frente al cliente.']},
 {q:'How do you organize many bookings on the same day?',qs:'¿Cómo organizas muchas reservas el mismo día?',o:['I sort them by cut-off time, check each flight\'s conditions, and confirm every booking in writing.','I do them in the order the emails arrive.','I book everything on the first flight of the day.'],w:['Show priorities and a way to check your own work.','Muestra prioridades y una forma de verificar tu propio trabajo.']},
 {q:'Why should we give you this position?',qs:'¿Por qué deberíamos darte este cargo?',o:['At the booth I learned the documents well and made fewer errors every week. I am ready to coordinate flights.','Because I have been here long enough.','Because nobody else wants it.'],w:['Give evidence of results, not time or luck.','Da evidencia de resultados, no de tiempo ni de suerte.']}];
export const JOBLAST=[{q:'Do you have any questions for us?',qs:'¿Tienes alguna pregunta para nosotros?',o:['Yes. What does a typical day look like in this position, and how do you measure success?','No, nothing.','How many vacation days do I get, and can I leave early?'],w:['Always ask something about the job. It shows real interest.','Siempre pregunta algo sobre el trabajo. Demuestra interés real.']},
 {q:'Do you have any questions for us?',qs:'¿Tienes alguna pregunta para nosotros?',o:['Yes. Which airlines do we work with most, and how does the team talk with exporters?','No. When do I get paid?','Not really, I think I know everything.'],w:['Always ask something about the job. It shows real interest.','Siempre pregunta algo sobre el trabajo. Demuestra interés real.']}];
store.jv=null;
export function startJobIv(){const pool=store.ivLevel===2?JOBQ2:JOBQ1,qs=shuffle(pool.slice()).slice(0,3).concat([JOBLAST[store.ivLevel===2?1:0]]);store.jv={qs:qs.map(q=>({q,ord:shuffle([0,1,2])})),i:0,pick:null,good:0};go('jobiv')}
export function finishIv(){if(store.ivLevel===2){store.S.role='log';save()}toast(L('Interview passed. Time to clock in!','¡Entrevista superada! A marcar entrada.'));
 /* first time: no stop at home, the first day starts with the guided package */
 if(store.S.onboarding&&store.ivLevel!==2&&!store.S.shifts&&!store.S.cur){store.S.onboarding=false;save();import('../../core/day.js').then(({newDay})=>{newDay();go('shift')});return}
 go('home')}
export function vJobIv(){if(!store.jv){go('train');return}const it=store.jv.qs[store.jv.i],Q=it.q,d=store.jv.pick!==null,last=store.jv.i===store.jv.qs.length-1;
 app.innerHTML=officeCss+`<div class="office"><div class="owall ${store.ivLevel===2?'ops':''}" style="${store.ivLevel===2?'background:repeating-linear-gradient(90deg,#ffffff06 0 2px,transparent 2px 80px),linear-gradient(#2d3a44,#22303a)':''}">${officeDecor(false)}</div><div class="odesk"><span class="plate">JUAN &middot; ${store.ivLevel===2?'OPERATIONS':'EXPORT MANAGER'}</span></div>
 <div class="dlg" style="cursor:default"><div class="who"><span>Juan &middot; ${L('Job interview','Entrevista de trabajo')}</span><span class="small muted">${L('Question','Pregunta')} ${store.jv.i+1}/${store.jv.qs.length}</span></div>
 <div class="dtext" style="min-height:0">${esc(Q.q)} ${sayBtn(Q.q)}${es()?`<div class="small muted" style="margin-top:4px">${esc(Q.qs)}</div>`:''}</div>
 <p class="small muted" style="margin:8px 0 0">${L('Choose the most professional answer.','Elige la respuesta más profesional (en inglés, como en una entrevista real).')}</p>
 ${it.ord.map((oi,pos)=>`<button class="opt ${d?(oi===0?'good':pos===store.jv.pick?'bad':''):''}" data-jp="${pos}" ${d?'disabled':''}><span class="k">${'ABC'[pos]}</span>${esc(Q.o[oi])}</button>`).join('')}
 ${d?`<p style="margin:10px 0 0"><b>${it.ord[store.jv.pick]===0?L('Good answer.','Buena respuesta.'):L('Not the best answer.','No es la mejor respuesta.')}</b> ${esc(Q.w[ix()])} ${sayBtn(Q.o[0])}</p>
 ${last?`<p style="margin:10px 0 0">${esc(L(`${store.jv.good}/${store.jv.qs.length} professional answers. `,`${store.jv.good}/${store.jv.qs.length} respuestas profesionales. `)+(store.jv.good<3?L('Practice these answers: in a real interview they matter. ','Practica estas respuestas: en una entrevista real pesan mucho. '):''))}${esc(store.ivLevel===2?L(`${store.S.name}, you are our new logistics coordinator. The booking desk is yours.`,`${store.S.name}, eres nuestro nuevo coordinador de logística. La mesa de reservas es tuya.`):L(`${store.S.name}, you're hired. Welcome to the team. Your booth is waiting.`,`${store.S.name}, estás contratado(a). Bienvenido al equipo. Tu caseta te espera.`))}</p>`:''}
 <div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn" id="jvNx">${last?L('Start working','Empezar a trabajar'):L('Next question','Siguiente pregunta')} &rarr;</button></div>`:''}
 </div></div>`;
 app.querySelectorAll('[data-jp]').forEach(b=>b.onclick=()=>{if(store.jv.pick!==null)return;store.jv.pick=+b.dataset.jp;if(it.ord[store.jv.pick]===0){store.jv.good++;A.good()}else A.bad();vJobIv()});
 const nx=$('#jvNx');if(nx)nx.onclick=()=>{A.paper();if(last){store.jv=null;finishIv()}else{store.jv.i++;store.jv.pick=null;vJobIv();scrollTo(0,0)}}}
export function vLesson(){clearInterval(store.ivTimer);
 const li=store.lessonIdx,lines=lessonLines(li),Q=pickQ(li),k=ix();
 let text='',isQ=false;
 if(store.ivPhase==='talk')text=lines[store.ivLine];
 else if(store.ivPhase==='q'){text=Q.q.q[k];isQ=true}
 else text=(store.ivPick===Q.correct?L('Correct. ','Correcto. '):L('Not quite. ','No exactamente. '))+Q.q.w[k]+(li<IVL().length-1?'':' '+L('Review finished. Now the real part: a short job interview, in English.','Repaso terminado. Ahora sí, la entrevista de trabajo: unas preguntas cortas en inglés.'));
 app.innerHTML=officeCss+`<div class="office"><div class="owall ${store.ivLevel===2?'ops':''}" style="${store.ivLevel===2?'background:repeating-linear-gradient(90deg,#ffffff06 0 2px,transparent 2px 80px),linear-gradient(#2d3a44,#22303a)':''}">${officeDecor(false)}</div><div class="odesk"><span class="plate">JUAN &middot; EXPORT MANAGER</span></div>
 <div class="dlg" id="dlg"><div class="who"><span>Juan</span><span class="small muted">${L('Topic','Tema')} ${li+1}/${IVL().length} &middot; ${esc(IVL()[li].t[k])}</span></div>
 <div class="dtext" id="dtext"></div>
 ${isQ?`<div id="opts">${Q.order.map((oi,pos)=>`<button class="opt" data-pos="${pos}"><span class="k">${'ABC'[pos]}</span>${esc(Q.q.o[k][oi])}</button>`).join('')}</div>`:`<div class="dnext" id="dnext">${L('Tap to continue','Toca para continuar')} &#9660;</div>`}
 </div>
 <div style="display:flex;justify-content:space-between;margin-top:14px;gap:10px;flex-wrap:wrap"><button class="btn2" id="back">&larr; ${L('Leave the office','Salir del despacho')}</button>${!es()?`<button class="btn2" id="esBtn">${store.S.es?'Hide':'Show'} Spanish</button>`:''}</div>
 ${!es()&&store.S.es&&store.ivPhase==='talk'?`<div class="dlg" style="cursor:default"><div class="small">${strip(IVL()[li].body[1][Math.max(0,Math.min(IVL()[li].body[1].length-1,store.ivLine-1))]||'')}</div></div>`:''}
 </div>`;
 const el=$('#dtext'),jb=$('#jbig'),plain=strip(text);let i=0,done=false;
 const fin=()=>{clearInterval(store.ivTimer);done=true;el.innerHTML=text;jb.classList.remove('talk')};
 if(store.RM)fin();else store.ivTimer=setInterval(()=>{i+=2;el.textContent=plain.slice(0,i);if(i%4===0){A.voice();jb.classList.toggle('talk')}if(i>=plain.length)fin()},32);
 const adv=()=>{if(!done){fin();return}
  if(store.ivPhase==='talk'){if(store.ivLine<lines.length-1){store.ivLine++;vLesson()}else{store.ivPhase='q';vLesson()}}
  else if(store.ivPhase==='r'){if(li<IVL().length-1){store.lessonIdx++;store.ivLine=0;store.ivPhase='talk';store.ivPick=null;A.paper();vLesson()}else{A.paper();startJobIv()}}};
 $('#dlg').onclick=e=>{if(!e.target.closest('.opt'))adv()};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(!done)fin();const pos=+b.dataset.pos;store.ivPick=pos;const ok=pos===Q.correct;ok?A.good():A.bad();
  if(!IVD().includes(li)){IVD().push(li);addXP(ok?25:15);unlockTerms(IVL()[li].terms);checkBadges();save()}
  document.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(j===Q.correct)x.classList.add('good');else if(j===pos)x.classList.add('bad')});
  setTimeout(()=>{store.ivPhase='r';vLesson()},900)});
 $('#back').onclick=()=>{clearInterval(store.ivTimer);go('train')};
 $('#esBtn')&&($('#esBtn').onclick=e=>{e.stopPropagation();store.S.es=!store.S.es;save();vLesson()});
}
