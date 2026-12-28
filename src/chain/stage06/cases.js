/* Cadena exportadora · Etapa 6 — casos: el envío que llega de la etapa 5 (o uno de práctica armado con las etapas 4 y 5),
   el expediente con sus permisos, la selectividad, las citas de inspección contra la hora límite del transportador
   y los hallazgos sembrados del acta. Las horas se cuentan desde la medianoche del día base de la etapa 5. */
import {hsOf6,prod5,docsFor,PRODUCTS2,DESTS2,BUYERS2,SCALE_TOL6} from './data.js';
import {genCase5} from '../stage05/cases.js';
import {perfect5,grade5} from '../stage05/grade.js';
import {rng} from '../stage0/cases.js';
export const FIX6='2027-01-20';
export const COMPANY6={name:'Ruta Andina Export S.A.S.',nit:'901.482.337-5',agency:'Agencia de Aduanas Altiplano S.A.S. Nivel 2'};
const r2=n=>Math.round(n*100)/100,r1=n=>Math.round(n*10)/10;
const n0=(...v)=>{for(const x of v){const n=Number(String(x??'').replace(/,/g,''));if(x!==''&&x!=null&&Number.isFinite(n))return n}return null};
/* hours the inspection takes and how long before departure the carrier must have the cargo released (game estimates) */
export const INSP6={air:1,sea:2},RELEASE6={air:1.5,sea:12};
/* C and D terms put the international freight on the invoice; CIF and CIP also the insurance (Incoterms® 2020) */
export const freightIn6=t=>/^[CD]/.test(String(t||'').toUpperCase()),insIn6=t=>/^(CIF|CIP)$/.test(String(t||'').toUpperCase());
export const fobOf6=d=>r2(d.total-(freightIn6(d.term)?d.freight:0)-(insIn6(d.term)?d.ins:0));

/* the figures of the invoice and the packing list on the desk (as stage 4 issued them, else the pro forma) */
function docOf(c,h){const pi=(h.doc4&&h.doc4.pi)||{},inv=(h.doc4&&h.doc4.inv)||{},P=prod5(c.product);
 const total=n0(inv.total,pi.total,c.qty*((PRODUCTS2[c.product]||{cost:[30,30]}).cost||[30,30])[0]/0.72);
 const freight=freightIn6(c.term)?n0(pi.freight,r2(total*0.1)):0,ins=insIn6(c.term)?n0(pi.premium,r2(total*0.0045)):0;
 const hsRaw=String(inv.hs||pi.hs||P.hs||''),hs=/\d{4}/.test(hsRaw)?hsRaw:P.hs;
 /* the packing list (stage 3, from the scale) rules over the figures copied in the invoice (stage 4) */const L=h.pl||{};
 /* an invoice total that is not the one agreed: the exporter reissued it (else the FOB would make no sense) */
 const agreed=n0(pi.total),wrote=n0(inv.total),fixTotal=agreed!=null&&wrote!=null&&Math.abs(agreed-wrote)>1?wrote:null;
 return {hs,fixTotal,qty:n0(c.qty),pallets:n0(L.pallets,inv.pallets),net:n0(L.net,inv.net),gross:n0(L.gross,inv.gross),total:r2(fixTotal!=null?agreed:total),freight:r2(freight),ins:r2(ins),term:c.term,
  country:DESTS2[c.dest].country,invNo:h.invNo||c.invNo}}
/* invoice figures that differ from the packing list: shown side by side on the desk */
function invDiffOf(d,h){const inv=(h.doc4&&h.doc4.inv)||{},o={};for(const k of ['pallets','net','gross']){const v=n0(inv[k]);if(v!=null&&Math.abs(v-d[k])>(k==='pallets'?0:.5))o[k]=v}return o}
/* same subheading: the six HS digits complete, and the national digits only when both write them */
const digits=s=>String(s??'').replace(/\D/g,'');
export const hsSame=(a,b)=>{const x=digits(a),y=digits(b);if(x.length<6||y.length<6||x.length>10||x.slice(0,6)!==y.slice(0,6))return false;return x.slice(6).replace(/0+$/,'')===y.slice(6).replace(/0+$/,'')}
const six=s=>digits(s).slice(0,6);

/* inspection slots: all need the cargo in the terminal (received before the cut-off; for the documentary one this is
   the prudent choice of the game, see DECISIONES); every one must end
   before the carrier's release time; a "next departure" choice is right only when no slot works */
/* when the cargo is received in the terminal and can be inspected */
export const recv6=c=>Number.isFinite(c.recv)?c.recv:c.arrive;
export function slotOk6(c,s){if(!s||s.roll||c.noPolice)return false;const ins=INSP6[c.mode];if(s.t+ins>c.rel+1e-9)return false;if(s.t<c.now-1e-9)return false;
 if(!(c.arrive<=c.cut+1e-9))return false;if(s.t<recv6(c)-1e-9)return false;return true}
export const slotFault6=(c,s)=>!s?null:s.roll?null:c.noPolice?'police':s.t<c.now-1e-9?'past':!(c.arrive<=c.cut+1e-9)?'missed':s.t<recv6(c)-1e-9?'early':s.t+INSP6[c.mode]>c.rel+1e-9?'late':null;
export const anyOk6=c=>c.slots.some(s=>slotOk6(c,s));
function slotsFor(r,c){const pick=a=>a[Math.floor(r()*a.length)],ins=INSP6[c.mode],hf=x=>Math.round(x*2)/2,L=[];
 const lo=Math.max(c.now,recv6(c)),hi=c.rel-ins,okWin=hi>=lo-1e-9&&c.arrive<=c.cut+1e-9;
 if(okWin){const a=Math.ceil(lo*2)/2;L.push(a);if(!c.tight&&hi-a>=1&&r()<.35)L.push(hf(a+Math.max(.5,Math.floor((hi-a)*r()*2)/2)))}
 /* decoys: before the cargo is in the terminal and ending after the release time; never before now */
 if(c.arrive-c.now>=1){const all=[.5,1,1.5,2,2.5].map(x=>hf(c.arrive-x)).filter(t=>t>=c.now&&t<c.arrive),n=pick([0,1,2,3]);for(let i=0;i<n&&all.length;i++)L.push(all.splice(Math.floor(r()*all.length),1)[0])}
 const lt=[.5,1,1.5,2,3].map(x=>hf(Math.max(c.now,hi)+x)),nl=pick(L.length>1?[0,1,2,3]:[1,2,3]);for(let i=0;i<nl;i++)L.push(lt.splice(Math.floor(r()*lt.length),1)[0]);
 const uniq=[...new Set(L.map(x=>Math.round(x*2)/2))].sort((a,b)=>a-b);
 const out=uniq.map((t,i)=>({id:'s'+(i+1),t}));out.push({id:'roll',roll:true});return out}

export function genCase6(seed,idx,base,opt={}){const r=rng(seed*7919+idx*104729+23),pick=a=>a[Math.floor(r()*a.length)];
 let h=opt.from&&opt.from.stage===5&&prod5(opt.from.product)?opt.from:null,fromChain=!!h;
 if(!h){const c5=genCase5(seed+6,idx,base,{product:opt.product,mode:opt.mode,buyer:opt.buyer,diff:opt.diff});h=grade5(c5,perfect5(c5)).handoff}
 const c={product:h.product,qty:n0(h.qty),buyer:h.buyer||BUYERS2[0].id,dest:DESTS2[h.dest]?h.dest:'us',destPlace:h.destPlace,mode:h.mode==='sea'?'sea':'air',po:h.po,invNo:h.invNo,term:String(h.term||'FCA').toUpperCase(),bkNo:h.bkNo,
  base:h.base||base,fromChain,ref:h.po,diff:opt.diff!=null?opt.diff:Math.min(3,idx)};
 if(!Number.isFinite(c.qty))c.qty=(h.pl&&h.pl.pallets)||10;
 c.port=h.port||(c.mode==='air'?'bog':c.dest==='jp'?'bun':'ctg');
 c.doc=docOf(c,h);if(!Number.isFinite(c.doc.pallets))c.doc.pallets=1;if(!Number.isFinite(c.doc.net))c.doc.net=r1(c.doc.gross*0.85||100);if(!Number.isFinite(c.doc.gross))c.doc.gross=r1(c.doc.net*1.15);
 c.fob=fobOf6(c.doc);c.need=docsFor(c.product);
 /* departure, cut-off and the truck's arrival from stage 5 (a missing arrival is taken as the policy hour before the cut-off) */
 const o=h.opt||{};c.dep=n0(o.dep,30);c.cut=n0(o.cut,c.dep-(c.mode==='air'?5:30));c.vessel=o.vessel||null;c.flight=o.code||null;
 c.arrive=n0(h.arrive);c.arriveGuess=!Number.isFinite(c.arrive);if(c.arriveGuess)c.arrive=c.cut-1;
 c.sel=opt.sel||(r()<.25?'auto':r()<.45?'doc':'phys');
 /* practice: now and then the truck of stage 5 is delayed on the road and misses the cut-off */
 c.delay=false;if(!fromChain&&c.diff>=2&&c.sel!=='auto'&&!opt.sel&&r()<.15){c.arrive=c.cut+pick([.5,1,2]);c.delay=true}
 /* mistakes of earlier stages (full chain): each one changes this case */
 const inh=Array.isArray(opt.inherit)?opt.inherit:[];/* less than the hour of margin: the terminal takes longer to receive the cargo (game estimate) */
 const mar=c.cut-c.arrive;c.tight=fromChain&&mar>=-1e-9&&mar<1-1e-9;c.recv=c.arrive+(c.tight?(c.mode==='air'?2.5:12):0);
 if(inh.includes('ponal')){c.sel='phys';c.noPolice=true}
 const hs0=hsOf6(c.product),full=digits(c.doc.hs).length===10&&digits(hs0).length===10;c.hsReal=hs0&&(six(c.doc.hs)!==six(hs0)||full&&!hsSame(c.doc.hs,hs0))?hs0:null;
 /* the next departure, when this one is lost (game estimate: a day by air, a week by sea) */
 c.next=c.dep+(c.mode==='air'?24:168);
 c.rel=c.dep-RELEASE6[c.mode];c.now=Math.floor(Math.min(c.arrive,c.cut)-(c.mode==='air'?3:20));
 /* the RUT without code 22 had to be updated first: the SAE is filed after the cargo is in the terminal */
 c.rutLate=inh.includes('rut');if(c.rutLate)c.now=Math.min(c.arrive,c.cut)+(c.mode==='air'?.5:4);
 c.invDiff=invDiffOf(c.doc,h);
 if(!fromChain&&c.sel==='doc'&&!opt.sel&&c.diff>=1&&r()<.5)c.invDiff={gross:r1(c.doc.gross*(1+pick([-1,1])*pick([.04,.06,.09])))};
 /* permits in the file (numbers are fictional), plus documents that exist but do not support the SAE */
 c.permits={};const yy=String(c.base).slice(2,4)||'27';
 if(c.need.includes('fito'))c.permits.fito=`CFE-${yy}-${String(100000+Math.floor(r()*899999))}`;
 if(c.need.includes('fnc'))c.permits.fnc=`FNC-AE-${String(10000+Math.floor(r()*89999))}`;
 c.extraDocs=['origin'];if((c.product==='cosmetic'||c.product==='candy')&&r()<.7)c.extraDocs.push('cvl');
 c.polAsk=r()<.5||c.noPolice?'open':'reg';c.regNo=`PONAL-${String(3000+Math.floor(r()*6999))}`;
 c.originNo=`CO-${yy}-${String(20000+Math.floor(r()*79999))}`;c.cvlNo=`INV-CVL-${String(1000+Math.floor(r()*8999))}`;
 c.saeNo=`SAE-${String(c.base).slice(0,4)}-${String(600000000+Math.floor(r()*99999999))}`;
 /* what the inspection can find besides the agency's own mistakes */
 c.seeds={};if(c.sel==='phys'){const pool=['var','ticket','extra'],n=c.diff<2?1:2,picked=pool.sort(()=>r()-.5).slice(0,n);
  if(picked.includes('var')&&picked.includes('ticket'))picked.splice(picked.indexOf('var'),1);
  for(const k of picked){if(k==='var')c.seeds.gross={k:'var',v:r1(c.doc.gross*(1+pick([-1,1])*pick([.003,.005,.008])))};
   if(k==='ticket')c.seeds.gross={k:'ticket',v:r1(c.doc.gross*(1+pick([.025,.03,.04])))};
   if(k==='extra')c.seeds.pkgs={k:'extra'}}}
 /* a documentary review can also meet a certified weighing that came after the packing list */
 if(c.sel==='doc'&&c.diff>=1&&!Object.keys(c.invDiff).length&&r()<.6)c.seeds.gross={k:'ticket',v:r1(c.doc.gross*(1+pick([.025,.03,.04])))};
 if(opt.seeds)c.seeds=opt.seeds(c);
 c.h={vgm:h.vgm??null,pl:h.pl,opt:h.opt,doc4:h.doc4,portName:h.portName,shc:h.shc||null,buyerFwd:h.buyerFwd||null,equip:h.equip||null,ctrNo:h.ctrNo||null,seal:h.seal||null,pay:(h.doc4&&h.doc4.pi&&h.doc4.pi.pay)||null};c.slots=slotsFor(r,c);c.from5={onTime:!!h.onTime,reviewOk:h.reviewOk!==false,arriveGuess:c.arriveGuess};
 return c}
export const scaleTol6=v=>Math.abs(v)*SCALE_TOL6/100;

export function tourCase6(){const c=genCase6(20270120,0,FIX6,{product:'rose',mode:'air',diff:1,sel:'phys',seeds:c=>({gross:{k:'var',v:r1(c.doc.gross*1.004)}})});
 c.polAsk='open';
 /* the induction always teaches the CIP split: freight and insurance out of the FOB */
 if(c.term!=='CIP'){const d=c.doc,goods=d.total;c.term=d.term='CIP';d.freight=r2(goods*0.12);d.ins=r2(goods*0.0045);d.total=r2(goods+d.freight+d.ins);c.fob=fobOf6(d)}return c}
export function demoCase6(){return genCase6(20270121,2,FIX6,{product:'coffee',mode:'sea',diff:2,sel:'phys',seeds:c=>({gross:{k:'ticket',v:r1(c.doc.gross*1.03)},pkgs:{k:'extra'}})})}
