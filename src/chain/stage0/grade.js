/* Cadena exportadora · Etapa 0 — calificación (versión 2). Funciones puras: no tocan el estado, la pantalla ni el sonido.
   Respuestas del jugador (ans):
   { hs:'0603.11.00.00',                       la subpartida escrita en el expediente del envío
     flags:{'rut.b54':'missing', ...},           los datos marcados en los documentos y qué problema tienen
     filed:['rut22', ...],                       los trámites radicados en los portales
     q:{inspect:0, origin:0, brief:0},           las respuestas a las preguntas del comprador
     email:'...', elang:'en'|'es',               el correo (en inglés, o en español en el modo «todo en español»)
     dec:'ontime'|'reschedule', newShip:'YYYY-MM-DD'   la decisión sobre el despacho }  */
import {CARDS0,Q0,LATER0,COMPANY0} from './data.js';
import {productOf,fmtDate} from './cases.js';
/* dates for the emails in Spanish: «30 de diciembre de 2026» */
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
export const fmtDateLongEs=ymd=>{const [y,m,d]=String(ymd).split('-').map(Number);return `${d} de ${MES[m-1]} de ${y}`};
import {plan} from './procs.js';

export const MAX0={hs:25,file:35,q:10,email:20,dec:10};
export const digits=s=>String(s||'').replace(/\D/g,'');
export const RULE_OF={rut:'rut',sig:'sig',vuce:'vuce',icaLp:'ica',icaEx:'ica',ponal:'ponal'};
export const defectFixes=c=>c.defects.map(([k,d])=>CARDS0[k].defects[d].fix);
/* the real plan of the case: when the company is ready, and whether the shipping date still works */
export function expected(c){const P=plan(c.base,defectFixes(c));return {ready:P.ready,done:P.done,resched:P.ready>c.order.ship}}

const codeTokens=t=>(String(t).match(/\d[\d.\s-]{3,18}\d/g)||[]).map(digits);
const MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
/* dates written in the email: «January 15», «Jan 15th», «15 January», «2027-01-15» */
export function datesIn(text,base){const t=String(text||''),out=[],by=+base.slice(0,4),bm=+base.slice(5,7);
 const push=(m,d,y)=>{if(m<1||m>12||d<1||d>31)return;const yy=y||(m<bm?by+1:by);out.push(`${yy}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`)};
 for(const x of t.matchAll(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?/gi))push(MONTHS.indexOf(x[1].toLowerCase())+1,+x[2],x[3]&&+x[3]);
 for(const x of t.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:,?\s+(\d{4}))?/gi))push(MONTHS.indexOf(x[2].toLowerCase())+1,+x[1],x[3]&&+x[3]);
 for(const x of t.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g))push(+x[2],+x[3],+x[1]);
 /* Spanish: «30 de diciembre de 2026», «30 dic 2026», «30 de dic.» */
 const ES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
 for(const x of t.matchAll(/\b(\d{1,2})\s+(?:de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic)[a-záéíóú]*\.?(?:\s+(?:de|del)?\s*(\d{4}))?/gi)){const k=x[2].toLowerCase()==='set'?8:ES.indexOf(x[2].toLowerCase());if(k>=0)push(k+1,+x[1],x[3]&&+x[3])}
 return out}

/* checks on the free-written email */
/* is it English at all? share of words that are common English words or this case's own words */
const COMMON=new Set(('a about after again all also am an and any are as at be because been before being best but by can could date dear do does done during each email even every for from get go goods good have hello hi how i if in instead into is it its just kind know let like make many may me more morning most much must my need needed new next no not now of on once one only or order other our out over own please plan port possible ready regards same see send ship shipped shipping shipment should since sincerely so some still such sure take than thank thanks that the their them then there these they this those time to today too under until up us very want was we week well were what when which while who will with would yes you your thank flowers flower roses rose boxes box tariff subheading customs code certificate certification origin preference inspection inspected inspect arrival first registration registrations update updated renew signature digital exporter police anti narcotics company farm procedure procedures pending complete completed confirm propose apologize change days business section duties schedule quote price trade agreement tpa vuce rut ica dian miami united states u s colombia colombian fresh cut bunches stems change changed additional current official check checked note released release planned schedule happy glad receive received questions question answer answers about regarding following best kind warm').split(' '));
export function englishShare(c,text){const w=(String(text||'').toLowerCase().match(/[a-zà-ÿ']+/g)||[]);if(!w.length)return 0;
 const own=new Set([...(c.buyer.name+' '+c.buyer.co+' '+productOf(c).name[0]+' '+COMPANY0.name+' '+c.ref).toLowerCase().match(/[a-zà-ÿ']+/g)||[],'jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec','january','february','march','april','june','july','august','september','october','november','december']);
 return w.filter(x=>COMMON.has(x)||own.has(x)||/(ed|ing|ly|tion|s)$/.test(x)&&COMMON.has(x.replace(/(ed|ing|ly|s)$/,''))).length/w.length}
export function checkEmail(c,text,lang='en'){if(lang==='es')return checkEmailEs(c,text);const t=String(text||''),P=productOf(c),code=digits(P.code),E=expected(c);
 const words=(t.match(/[A-Za-zÀ-ÿ']+/g)||[]).length,gaps=c.defects.map(d=>d[0]);
 const KW={rut:/\brut\b|tax (id|registration)/i,sig:/signature/i,vuce:/\bvuce\b/i,icaLp:/\bica\b/i,icaEx:/\bica\b/i,ponal:/anti-?\s?narcotics|police/i};
 const dates=datesIn(t,c.base);
 const it={greet:/\b(dear|hello|hi|good (morning|afternoon|evening))\b/i.test(t),
  close:/(best|kind|warm|warmest) regards|sincerely|regards,|thank you|thanks/i.test(t),
  hs:codeTokens(t).some(x=>x.length>=6&&code.startsWith(x.slice(0,6))&&(x.length<10||x===code)),
  pending:gaps.every(k=>KW[k].test(t)),
  date:E.resched?dates.some(d=>d>=E.ready):(dates.includes(c.order.ship)||/(on schedule|as planned|on time|confirm (the|your) (shipping )?date|ready to ship)/i.test(t)),
  inspect:/inspect/i.test(t)&&/(port|arrival|arrive|miami|cbp|usda|aphis)/i.test(t),
  origin:/certificat(e|ion) of origin/i.test(t),words,dates,eng:englishShare(c,t)};
 it.status=it.pending&&it.date;it.missingKw=gaps.filter(k=>!KW[k].test(t));return it}
/* the same checks for an email written in Spanish (mode «all in Spanish», for students who are not yet
   taking business English): the content counts, not the language */
export function checkEmailEs(c,text){const t=String(text||''),P=productOf(c),code=digits(P.code),E=expected(c);
 const words=(t.match(/[A-Za-zÀ-ÿ']+/g)||[]).length,gaps=c.defects.map(d=>d[0]);
 const KW={rut:/\brut\b|registro [úu]nico tributario/i,sig:/firma/i,vuce:/\bvuce\b/i,icaLp:/\bica\b/i,icaEx:/\bica\b/i,ponal:/antinarc[óo]ticos|anti-?\s?narc[óo]ticos|polic[íi]a/i};
 const dates=datesIn(t,c.base);
 const it={greet:/\b(estimad[oa]s?|hola|buen(os|as) (d[íi]as|tardes|noches)|apreciad[oa]|se[ñn]or[a]?)\b/i.test(t),
  close:/(cordial(es)? saludos?|saludos?\b|atentamente|cordialmente|muchas gracias|gracias)/i.test(t),
  hs:codeTokens(t).some(x=>x.length>=6&&code.startsWith(x.slice(0,6))&&(x.length<10||x===code)),
  pending:gaps.every(k=>KW[k].test(t)),
  date:E.resched?dates.some(d=>d>=E.ready):(dates.includes(c.order.ship)||/(seg[úu]n lo (previsto|planeado)|como estaba (previsto|planeado)|a tiempo|en la fecha (prevista|acordada|pedida)|confirmamos (el|la) (despacho|fecha|env[íi]o))/i.test(t)),
  inspect:/inspecci[óo]n|inspeccion|inspector|inspeccionad|inspeccionar|revisa/i.test(t)&&/(puerto|llegada|llegar|miami|cbp|usda|aphis)/i.test(t),
  origin:/certifica(do|ci[óo]n) de origen/i.test(t),words,dates,eng:1,lang:'es'};
 it.status=it.pending&&it.date;it.missingKw=gaps.filter(k=>!KW[k].test(t));return it}

export function gradeStage0(c,ans){const P=productOf(c),items=[],miss=new Set(),E=expected(c);
 const flags=ans.flags||{},filed=ans.filed||[],needed=defectFixes(c);
 /* 1. classification */
 const typed=digits(ans.hs),code=digits(P.code);
 const hsPts=typed===code?MAX0.hs:typed.length>=6&&typed.slice(0,6)===code.slice(0,6)?Math.round(MAX0.hs*.4):0;
 items.push({id:'hs',ok:hsPts===MAX0.hs,part:hsPts>0&&hsPts<MAX0.hs,pts:hsPts,max:MAX0.hs,rule:'hs',got:ans.hs||'',want:P.code});if(hsPts<MAX0.hs)miss.add('hs');
 /* 2. the company file: find each problem (the right value and what is wrong with it) and file the right procedure */
 let raw=0;const rawMax=8*c.defects.length;
 for(const [k,d] of c.defects){const df=CARDS0[k].defects[d];const keys=df.fields.map(f=>k+'.'+f);const hit=keys.find(x=>flags[x]);
  const found=!!hit&&flags[hit]===df.status,near=!!hit&&!found,fixed=filed.includes(df.fix);raw+=(found?4:near?2:0)+(fixed?4:0);
  items.push({id:'card:'+k,card:k,ok:found&&fixed,found,near,fixed,want:df.status,got:hit?flags[hit]:null,wantFix:df.fix,rule:RULE_OF[k]});if(!(found&&fixed))miss.add(RULE_OF[k])}
 const okKeys=new Set(c.defects.flatMap(([k,d])=>CARDS0[k].defects[d].fields.map(f=>k+'.'+f)));
 const falseFlags=Object.keys(flags).filter(x=>flags[x]&&!okKeys.has(x)),extra=filed.filter(x=>!needed.includes(x));
 for(const x of falseFlags){const k=x.split('.')[0];items.push({id:'false:'+x,card:k,falseFlag:true,field:x.split('.')[1],ok:false,rule:RULE_OF[k]});miss.add(RULE_OF[k])}
 for(const x of extra){items.push({id:'extra:'+x,extraProc:x,ok:false,rule:'plan'});miss.add('plan')}
 const pen=falseFlags.length+extra.length;
 const filePts=Math.max(0,c.defects.length?Math.round(raw/rawMax*MAX0.file)-4*pen:MAX0.file-7*pen);
 /* 3. the buyer's questions */
 let qOk=0;for(const q of c.qs){const ok=(ans.q||{})[q]===Q0[q].a;if(ok)qOk++;else miss.add(Q0[q].src);items.push({id:'q:'+q,ok,rule:Q0[q].src,got:(ans.q||{})[q]})}
 const qPts=Math.round(qOk/c.qs.length*MAX0.q);
 /* 4. the email */
 const el=ans.elang==='es'?'es':'en',M=checkEmail(c,ans.email,el);let ePts=(M.greet&&M.close?4:M.greet||M.close?2:0)+(M.hs?4:0)+(M.status?4:M.pending||M.date?2:0)+(M.inspect?4:0)+(M.origin?4:0);
 const short=M.words<35;if(short)ePts=Math.floor(ePts/2);const notEnglish=el==='en'&&M.words>0&&M.eng<.45;if(notEnglish)ePts=0;items.push({id:'email',ok:ePts===MAX0.email,pts:ePts,max:MAX0.email,rule:'email',check:M,short,notEnglish});if(ePts<MAX0.email)miss.add('email');
 /* 5. the decision about the shipping date */
 const want=E.resched?'reschedule':'ontime';let dPts=0,late=false;
 if(ans.dec===want){if(want==='ontime')dPts=10;else{const n=ans.newShip||'';late=!!n&&n>plusDays(E.ready,10);dPts=n&&n>=E.ready?(late?8:10):6}}
 items.push({id:'dec',ok:dPts===10,pts:dPts,rule:'plan',got:ans.dec,want,newShip:ans.newShip||null,ready:E.ready,late});if(dPts<10)miss.add('plan');
 const parts={hs:hsPts,file:filePts,q:qPts,email:ePts,dec:dPts},score=Object.values(parts).reduce((a,b)=>a+b,0);
 /* what goes on in the chain */
 const gaps=c.defects.filter(([k])=>!items.find(x=>x.id==='card:'+k).ok).map(d=>d[0]);
 const handoff={stage:0,product:c.product.id,variety:c.product.variety,boxes:c.order.boxes,buyerCo:c.buyer.co,hs:ans.hs||'',hsOk:hsPts===MAX0.hs,gaps,filed:filed.slice(),
  ship:ans.dec==='reschedule'&&ans.newShip?ans.newShip:c.order.ship,readyOn:E.ready,shipsUnready:ans.dec==='ontime'&&E.resched,needlessDelay:ans.dec==='reschedule'&&!E.resched,
  originCert:(ans.q||{}).origin===Q0.origin.a&&M.origin,inspectPlanned:(ans.q||{}).inspect===Q0.inspect.a,tariffChecked:c.qs.includes('brief')?(ans.q||{}).brief===Q0.brief.a:null,ref:c.ref};
 return {score,max:100,parts,items,miss:[...miss],handoff,expected:E,later:consequences(handoff)}}
const plusDays=(d,n)=>{const t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)};

export function consequences(h){const out=[];if(!h.hsOk)out.push({id:'hs',...LATER0.hs});const seen=new Set();
 for(const k of h.gaps||[]){const g=RULE_OF[k];if(seen.has(g))continue;seen.add(g);out.push({id:g,...LATER0[g]})}
 if(h.shipsUnready)out.push({id:'late',...LATER0.late});if(h.needlessDelay)out.push({id:'resched',...LATER0.resched});
 if(!h.originCert)out.push({id:'origin',...LATER0.origin});if(!h.inspectPlanned)out.push({id:'inspect',...LATER0.inspect});
 if(h.tariffChecked===false)out.push({id:'tariff',...LATER0.tariff});return out.sort((a,b)=>a.st-b.st)}

/* the answers of a perfect file (for the model email, the solution and the tests) */
export function perfectAnswers(c,lang='en'){const E=expected(c),flags={};for(const [k,d] of c.defects){const df=CARDS0[k].defects[d];flags[k+'.'+df.fields[0]]=df.status}
 const q={};for(const k of c.qs)q[k]=Q0[k].a;return {hs:productOf(c).code,flags,filed:defectFixes(c),q,email:modelEmail(c,lang),elang:lang,dec:E.resched?'reschedule':'ontime',newShip:E.resched?E.ready:null}}

export function modelEmail(c,lang='en'){if(lang==='es')return modelEmailEs(c);const P=productOf(c),g=c.defects.map(d=>d[0]),B=c.buyer.name.split(' ')[0],E=expected(c);
 const todo={rut:'update our RUT so it shows code 22 (Exporter)',sig:'renew our digital signature certificate',vuce:'register our company as a VUCE user',icaLp:'renew or update the ICA registration of our production site',icaEx:'renew or obtain our ICA flower exporter registration',ponal:'register or update our company with the Anti-narcotics Police in the VUCE'};
 const list=g.map(k=>todo[k]).join('; ').replace(/; ([^;]*)$/,'; and $1');
 const status=!g.length?`All our export registrations are in force, so we confirm shipment on ${fmtDate(c.order.ship)}.`
  :E.resched?`Before we ship, we need to ${list}. These procedures will be completed by ${fmtDate(E.ready)}, so we propose to ship on ${fmtDate(E.ready)} instead of ${fmtDate(c.order.ship)}. We apologize for the change.`
  :`Before we ship, we need to ${list}. This will be done by ${fmtDate(E.ready)}, so we confirm shipment on ${fmtDate(c.order.ship)} as planned.`;
 return `Dear ${B},\n\nThank you for your order ${c.ref}. The goods (${P.name[0].toLowerCase()}) are classified under subheading ${P.code}.\n\n${status}\n\nAbout your questions: all imported cut flowers must be available for inspection at the first U.S. port of arrival (Miami) until they are released, so please plan some time for it. To claim the TPA preference we will send a certification of origin with the minimum data required.\n\nBest regards,\n[Your name]\nForeign Trade Assistant, ${COMPANY0.name}`}

const TODO_ES={rut:'actualizar nuestro RUT para que muestre el código 22 (Exportador)',sig:'renovar nuestro certificado de firma digital',vuce:'registrar la empresa como usuaria de la VUCE',icaLp:'renovar o actualizar el registro ICA de nuestro lugar de producción',icaEx:'renovar u obtener nuestro registro ICA de exportador de flores',ponal:'registrar o actualizar la empresa ante la Policía Antinarcóticos en la VUCE'};
const listEs=g=>g.map(k=>TODO_ES[k]).join('; ').replace(/; ([^;]*)$/,'; y $1');
export function modelEmailEs(c){const P=productOf(c),g=c.defects.map(d=>d[0]),B=c.buyer.name.split(' ')[0],E=expected(c),S=fmtDateLongEs(c.order.ship),R=fmtDateLongEs(E.ready);
 const status=!g.length?`Todos nuestros registros de exportación están vigentes, así que confirmamos el despacho el ${S}.`
  :E.resched?`Antes de despachar debemos ${listEs(g)}. Estos trámites estarán listos el ${R}, así que proponemos despachar el ${R} en lugar del ${S}. Pedimos disculpas por el cambio.`
  :`Antes de despachar debemos ${listEs(g)}. Esto estará listo el ${R}, así que confirmamos el despacho el ${S}, según lo previsto.`;
 return `Estimada ${B}:\n\nGracias por su pedido ${c.ref}. La mercancía (${P.name[1].toLowerCase()}) se clasifica en la subpartida ${P.code}.\n\n${status}\n\nSobre sus preguntas: todas las flores cortadas importadas deben quedar disponibles para inspección en el primer puerto de llegada de EE. UU. (Miami) hasta que las liberen, así que conviene prever ese tiempo. Para pedir la preferencia del TPA les enviaremos una certificación de origen con los datos mínimos exigidos.\n\nCordial saludo,\n[Tu nombre]\nAsistente de comercio exterior, ${COMPANY0.name}`}
export function resultCode(name,c,g,when,secs,md){const o={k:'tdc',v:2,st:0,n:String(name||'').slice(0,40),sc:g.score,p:g.parts,m:g.miss,pr:c.product.id,d:when,s:secs|0};if(md)o.md=md;
 const b=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return 'TDC1-'+b}
export function readResultCode(s){/* it may come from a mail: with text around it, quotes or a line break in the middle */
 const t=String(s||''),i=t.indexOf('TDC1-');if(i<0)return null;let acc='';
 /* join the pieces one by one (dropping the «>» of a quoted mail) until they make a whole code: a signature below is ignored */
 for(const x of t.slice(i).split(/\s+/).map(y=>y.replace(/^[>|]+/,'')).filter(Boolean).slice(0,40)){acc+=x;const m=acc.match(/^TDC1-([A-Za-z0-9_-]+)/),o=m&&decode(m);if(o)return o}
 return null}
function decode(m){try{const o=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))));return cleanCode(o)}catch(e){return null}}
/* the code comes from outside: only known stages, scores from 0 to 100, numeric parts and a list of short rule names get in */
function cleanCode(o){if(!o||typeof o!=='object'||o.k!=='tdc')return null;const st=o.st==null?0:o.st;if(!(st===0||/^d[0-9]$/.test(String(st))))return null;
 const n=x=>typeof x==='number'&&Number.isFinite(x);if(!n(o.sc)||o.sc<0||o.sc>100)return null;
 const p={};if(o.p!=null){if(typeof o.p!=='object'||Array.isArray(o.p))return null;for(const [k,v] of Object.entries(o.p)){if(!/^\w{1,20}$/.test(k)||!n(v)||v<0||v>100)return null;p[k]=v}}
 if(o.m!=null&&!Array.isArray(o.m))return null;const m=(o.m||[]).filter(x=>typeof x==='string').slice(0,40).map(x=>x.slice(0,40));
 return {...o,st,p,m,n:String(o.n==null?'':o.n).slice(0,40),pr:o.pr==null?'':String(o.pr).slice(0,40),d:String(o.d||'').slice(0,20),s:n(o.s)?Math.max(0,o.s|0):0}}

/* the email kit: three correct options for each part of the reply, for students who are still learning
   to write a business email (always in the induction; optional, «with help», in the other cases) */
export const KIT_PARTS=[['greet',['Greeting','Saludo'],['Greet the buyer by name','Saluda al comprador por su nombre']],['open',['Opening','Apertura'],['Thank them and name the order','Agradece y nombra el pedido']],
 ['hs',['Subheading','Subpartida'],['Say how the goods are classified','Di cómo se clasifica la mercancía']],['pending',['What is pending','Lo que falta'],['Say what you still must do, or that all is ready','Di qué te falta hacer, o que todo está listo']],
 ['date',['Date','Fecha'],['Give a realistic shipping date','Da una fecha de despacho realista']],['answers',['Answers','Respuestas'],['Answer each question','Responde cada pregunta']],['close',['Closing','Despedida'],['Close politely and sign','Despídete con cortesía y firma']]];
export function emailKit(c,name,lang='en'){if(lang==='es')return emailKitEs(c,name);const P=productOf(c),g=c.defects.map(d=>d[0]),B=c.buyer.name.split(' ')[0],E=expected(c),S=fmtDate(c.order.ship),R=fmtDate(E.ready),prod=P.name[0].toLowerCase();
 const todo={rut:'update our RUT so it shows code 22 (Exporter)',sig:'renew our digital signature certificate',vuce:'register our company as a VUCE user',icaLp:'renew or update the ICA registration of our production site',icaEx:'renew or obtain our ICA flower exporter registration',ponal:'register or update our company with the Anti-narcotics Police in the VUCE'};
 const list=g.map(k=>todo[k]).join('; ').replace(/; ([^;]*)$/,'; and $1');
 const ans={inspect:['All imported cut flowers are inspected at the first U.S. port of arrival (Miami), so please plan some time for it.','Yes: the flowers will be inspected at the first U.S. port of arrival, in Miami.','Please note that an inspector checks cut flowers at the first U.S. port of arrival (Miami).'],
  origin:['To claim the TPA preference, we will send a certification of origin.','We will issue a certification of origin so you can claim the TPA preference.','Yes, you can claim the TPA preference with our certification of origin.'],
  brief:['Please do not quote with the 2025 brief: tariffs changed, so check the current official U.S. tariff schedule.','Tariffs changed in 2026, so please check the current official U.S. tariff schedule before quoting.','The 2025 brief is out of date; the current official U.S. tariff schedule is the source to use.']};
 const sign=`\n${name||'[Your name]'}\nForeign Trade Assistant, ${COMPANY0.name}`;
 return {greet:[`Dear ${B},`,`Hello ${B},`,`Good morning ${B},`],
  open:[`Thank you for your order ${c.ref}.`,`Thanks a lot for your order ${c.ref}.`,`We are glad to receive your order ${c.ref}.`],
  hs:[`The ${prod} are classified under subheading ${P.code}.`,`For customs, the tariff subheading of the ${prod} is ${P.code}.`,`Our ${prod} go under subheading ${P.code} of the customs tariff.`],
  pending:g.length?[`Before we ship, we need to ${list}.`,`We still have to ${list} before shipping.`,`One step is still pending on our side: we must ${list}.`]:[`All our export registrations are in force.`,`Our registrations and permits are all in order.`,`Everything is ready on our side for this export.`],
  date:E.resched?[`These procedures will be completed by ${R}, so we propose to ship on ${R} instead of ${S}.`,`We will be ready on ${R}, so the new shipping date is ${R}. We apologize for the change.`,`Since we will be ready on ${R}, could we ship on ${R} instead of ${S}?`]
   :g.length?[`This will be done by ${R}, so we confirm shipment on ${S} as planned.`,`It will be ready on ${R}, so we can ship on ${S}, as planned.`,`It will be ready in time, so the shipping date of ${S} stays as planned.`]
   :[`We confirm shipment on ${S}.`,`So we will ship on ${S}, as planned.`,`The shipment leaves on ${S}, as planned.`],
  answers:[0,1,2].map(i=>c.qs.map(q=>ans[q][i]).join(' ')),
  close:['Best regards,','Kind regards,','Sincerely,'].map(x=>x+sign)}}
export function emailKitEs(c,name){const P=productOf(c),g=c.defects.map(d=>d[0]),B=c.buyer.name.split(' ')[0],E=expected(c),S=fmtDateLongEs(c.order.ship),R=fmtDateLongEs(E.ready),prod=P.name[1].toLowerCase(),list=listEs(g);
 const ans={inspect:['Todas las flores cortadas importadas se inspeccionan en el primer puerto de llegada de EE. UU. (Miami), así que conviene prever ese tiempo.','Sí: las flores se inspeccionan en el primer puerto de llegada de EE. UU., en Miami.','Tengan en cuenta que un inspector revisa las flores cortadas en el primer puerto de llegada de EE. UU. (Miami).'],
  origin:['Para pedir la preferencia del TPA les enviaremos una certificación de origen.','Emitiremos una certificación de origen para que puedan pedir la preferencia del TPA.','Sí, pueden pedir la preferencia del TPA con nuestra certificación de origen.'],
  brief:['Por favor no coticen con el informe de 2025: los aranceles cambiaron; revisen el arancel oficial vigente de EE. UU.','Los aranceles cambiaron en 2026; por favor revisen el arancel oficial vigente de EE. UU. antes de cotizar.','El informe de 2025 está desactualizado; la fuente que se debe usar es el arancel oficial vigente de EE. UU.']};
 const sign=`\n${name||'[Tu nombre]'}\nAsistente de comercio exterior, ${COMPANY0.name}`;
 return {greet:[`Estimada ${B}:`,`Hola, ${B}:`,`Buenos días, ${B}:`],
  open:[`Gracias por su pedido ${c.ref}.`,`Muchas gracias por su pedido ${c.ref}.`,`Recibimos con gusto su pedido ${c.ref}.`],
  hs:[`Las ${prod} se clasifican en la subpartida ${P.code}.`,`Para la aduana, la subpartida arancelaria de las ${prod} es ${P.code}.`,`Nuestras ${prod} van en la subpartida ${P.code} del arancel.`],
  pending:g.length?[`Antes de despachar debemos ${list}.`,`Todavía nos falta ${list} antes del despacho.`,`Queda un paso pendiente de nuestro lado: debemos ${list}.`]:[`Todos nuestros registros de exportación están vigentes.`,`Nuestros registros y permisos están en regla.`,`De nuestro lado todo está listo para esta exportación.`],
  date:E.resched?[`Estos trámites estarán listos el ${R}, así que proponemos despachar el ${R} en lugar del ${S}.`,`Estaremos listos el ${R}, así que la nueva fecha de despacho es el ${R}. Pedimos disculpas por el cambio.`,`Como estaremos listos el ${R}, ¿podemos despachar el ${R} en lugar del ${S}?`]
   :g.length?[`Esto estará listo el ${R}, así que confirmamos el despacho el ${S}, según lo previsto.`,`Estará listo el ${R}, así que podemos despachar el ${S}, como estaba previsto.`,`Estará listo a tiempo, así que la fecha de despacho del ${S} se mantiene según lo previsto.`]
   :[`Confirmamos el despacho el ${S}.`,`Así que despachamos el ${S}, según lo previsto.`,`El envío sale el ${S}, según lo previsto.`],
  answers:[0,1,2].map(i=>c.qs.map(q=>ans[q][i]).join(' ')),
  close:['Cordial saludo,','Atentamente,','Un saludo,'].map(x=>x+sign)}}
export function kitEmail(kit,pick){const v=k=>pick[k]!=null?kit[k][pick[k]]:'';
 return [v('greet'),[v('open'),v('hs')].filter(Boolean).join(' '),[v('pending'),v('date')].filter(Boolean).join(' '),v('answers'),v('close')].filter(Boolean).join('\n\n')}
