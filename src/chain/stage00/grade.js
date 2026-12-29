/* Cadena exportadora · Etapa 0 — calificación (funciones puras: no tocan la pantalla, el estado ni el sonido).
   100 puntos: matriz DOFA 30, capacidad 15, mercados 15, DOFA cruzada 10, decisión 15, informe 15. */
import {MARKETS00,INTERNAL00,EXTERNAL00,GOALS00,dutyNow} from './data.js';
import {freeCap} from './cases.js';

export const MAX00={dofa:30,cap:15,mkt:15,strat:10,dec:15,report:15};
export const emptyAns00=(elang='en')=>({dofa:{},cap:'',capOk:null,q1:null,q2:null,strat:{},ready:null,market:null,email:'',elang,emailHelp:false});
export const quadOf=id=>(INTERNAL00[id]||EXTERNAL00[id]).q;
export const isInternal=id=>!!INTERNAL00[id];
export const num=s=>{const t=String(s||'').replace(/[^\d.,]/g,'');if(!t)return NaN;return Number(t.replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.'))};
export const fmtN=(n,lang)=>Math.round(n).toLocaleString(lang==='es'?'es-CO':'en-US');
export const fmtPct=(n,lang)=>(Math.round(n*10)/10).toLocaleString(lang==='es'?'es-CO':'en-US');
export const wc00=t=>(String(t||'').match(/[A-Za-zÀ-ÿ']+/g)||[]).length;

/* what the decision should be, from the case numbers and its findings */
export function expected00(c){const free=freeCap(c.P,c.U),enough=free>=c.M;
 const blocks=c.internal.filter(k=>INTERNAL00[k].block);
 return {free,enough,ready:!enough?'notyet':blocks.length?'plan':'yes',blocks,market:c.valid}}

/* ---------- the report: what a reader can check in it ---------- */
const RX={
 greet:[/\b(dear|hello|hi|good (morning|afternoon))\b/i,/\b(estimad[oa]s?|hola|buen(os|as) (días|tardes)|respetad[oa]s?|señor(es|a)?)\b/i],
 close:[/\b(best regards|kind regards|regards|sincerely|thank you|thanks)\b/i,/(cordial(es)? saludos?|cordialmente|atentamente|saludos|muchas gracias|gracias)/i],
 yes:[/\b(ready to export|we are ready|is ready|can export now|go ahead)\b/i,/(lista para exportar|está lista|estamos listos|puede exportar ya|podemos exportar ya)/i],
 plan:[/\b(improvement plan|after (we|it) (fix|calculate|train)|once we (fix|have|train)|ready,? (but|after)|with a plan)\b/i,/(plan de mejora|después de (corregir|calcular|capacitar)|cuando (tengamos|corrijamos)|lista,? (pero|después)|con un plan)/i],
 notyet:[/\b(not (yet )?ready|not yet|cannot (export|supply) (yet|now)|not enough (capacity|volume))\b/i,/(todavía no|aún no|no está lista|no alcanza|no podemos exportar todavía)/i],
 action:[/\b(train|hire|calculate|fix|build|set|reserve|plan|improve|negotiate|diversify|get|rely|ask|propose|must)\b/i,/(capacitar|contratar|calcular|corregir|construir|definir|reservar|plan|mejorar|negociar|diversificar|conseguir|apoyar|propongo|debemos)/i],
 pct:[/\d+([.,]\d+)?\s?%/,/\d+([.,]\d+)?\s?%/]
};
/* each finding, by the words a writer would use for it */
const KW={stable:[/stable|year-round|all year|52 weeks/i,/estable|todo el año|52 semanas/i],cold:[/cold (room|chain)|refrigerat/i,/cuarto frío|cadena de frío|refriger/i],quality:[/quality|reject/i,/calidad|rechazo/i],
 fsf:[/fsf|florverde|seal|certif/i,/fsf|florverde|sello|certific/i],eng:[/english|b2/i,/inglés|b2/i],cost:[/cost per stem|costing|abc|know (its|our) cost/i,/costo por tallo|costeo|abc|conoce su costo/i],
 peak:[/valentine/i,/san valentín|valentin/i],client:[/single|one (client|customer|trading)|85 ?%/i,/un solo|un cliente|comercializador|85 ?%/i],noexp:[/experience|third part/i,/experiencia|terceros/i],
 noeng:[/english|language/i,/inglés|idioma/i],nocost:[/price|cost/i,/precio|costo/i],cash:[/cash|paid|30 days/i,/caja|cobrar|30 días/i]};

export function checkReport(c,text,lang){const L=lang==='es'?1:0,t=String(text||''),X=expected00(c),M=MARKETS00[X.market];
 const has=k=>RX[k][L].test(t)||RX[k][1-L].test(t);
 const mk=new RegExp([M.name[0],M.name[1],M.city,...(X.market==='us'?['EE\\. ?UU','U\\.S\\.','USA','EEUU']:[]),...(X.market==='nl'?['Holanda','Netherlands','Países Bajos','Amsterdam','UE\\b','EU\\b']:[]),...(X.market==='uk'?['U\\.K\\.','UK\\b','Reino Unido','Inglaterra','London','Londres']:[])].map(x=>x.replace(/[()]/g,'')).join('|'),'i');
 const kwOf=id=>KW[id]&&(KW[id][L].test(t)||KW[id][1-L].test(t));
 const F=c.internal.filter(k=>INTERNAL00[k].q==='F'),D=c.internal.filter(k=>INTERNAL00[k].q==='D');
 const decWord=X.ready==='yes'?has('yes')&&!has('notyet'):X.ready==='plan'?has('plan'):has('notyet');
 return {greet:has('greet'),close:has('close'),decision:decWord,market:mk.test(t),figure:has('pct'),strength:F.some(kwOf),weakness:D.some(kwOf)&&has('action'),words:wc00(t)}}
export function reportPoints(ch){let p=(ch.greet&&ch.close?2:ch.greet||ch.close?1:0)+(ch.decision?3:0)+(ch.market?3:0)+(ch.figure?2:0)+(ch.strength?2:0)+(ch.weakness?3:0);
 if(!ch.decision&&!ch.market&&!ch.strength)p=Math.min(p,2);/* without content, greetings alone are not a report */
 if(ch.words<35)p=Math.round(p*.6);return Math.min(MAX00.report,p)}

/* ---------- the whole grade ---------- */
export function grade00(c,a){const X=expected00(c),items=[],miss=new Set(),parts={dofa:0,cap:0,mkt:0,strat:0,dec:0,report:0};
 for(const id of [...c.internal,...c.external]){const want=quadOf(id),got=a.dofa[id]||null,ok=got===want;if(ok)parts.dofa+=3;else miss.add('dofa');
  items.push({id:'dofa:'+id,rule:'dofa',f:id,want,got,ok,inside:isInternal(id),sideOk:got?isInternal(id)===(got==='F'||got==='D'):false})}
 const v=num(a.cap),capOk=Number.isFinite(v)&&Math.abs(v-X.free)<=Math.max(1,X.free*.01);parts.cap+=capOk?10:0;
 const dOk=a.capOk===(X.enough?'yes':'no');parts.cap+=dOk?5:0;if(!capOk||!dOk)miss.add('cap');
 items.push({id:'cap',rule:'cap',want:X.free,got:a.cap,ok:capOk,enoughWant:X.enough,enoughGot:a.capOk,dOk});
 const q1=a.q1===c.q1.a,q2=a.q2===c.q2.ai;parts.mkt=(q1?8:0)+(q2?7:0);if(!q1||!q2)miss.add('mkt');
 items.push({id:'q1',rule:'mkt',ok:q1,got:a.q1},{id:'q2',rule:'mkt',ok:q2,got:a.q2});
 const sOk=c.strats.filter((s,i)=>a.strat[i]===s.k).length;parts.strat=[0,3,5,8,10][sOk];if(sOk<4)miss.add('strat');
 c.strats.forEach((s,i)=>items.push({id:'strat:'+i,rule:'strat',want:s.k,got:a.strat[i]||null,ok:a.strat[i]===s.k,s}));
 const rOk=a.ready===X.ready,mOk=a.market===X.market;parts.dec=(rOk?7:0)+(mOk?8:0);if(!rOk)miss.add('ready');if(!mOk)miss.add('market');
 items.push({id:'ready',rule:'ready',want:X.ready,got:a.ready,ok:rOk,blocks:X.blocks},{id:'market',rule:'market',want:X.market,got:a.market,ok:mOk});
 const ch=checkReport(c,a.email,a.elang||'en');parts.report=reportPoints(ch);if(parts.report<MAX00.report)miss.add('report');
 items.push({id:'report',rule:'report',ok:parts.report>=MAX00.report,pts:parts.report,max:MAX00.report,check:ch});
 const score=Object.values(parts).reduce((x,y)=>x+y,0);
 const later=[];if(!capOk||!dOk)later.push('cap');if(!mOk)later.push('market');if(!rOk&&X.ready!=='yes'&&a.ready==='yes')later.push('ready');if(!q1)later.push('mkt');
 return {score,parts,items,miss:[...miss],later,exp:X,handoff:{market:a.market,ready:a.ready}}}

/* ---------- the report kit (with help): one option per part, all of them correct ---------- */
export const KIT00=[['greet',['Greeting','Saludo'],['Address the board','Dirígete a la junta']],['diag',['Diagnosis','Diagnóstico'],['Ready, ready with a plan, or not yet','Lista, lista con plan o todavía no']],
 ['strength',['Key strength','Fortaleza clave'],['The strength that helps most','La fortaleza que más ayuda']],['weakness',['Weakness and action','Debilidad y acción'],['What to fix, and how','Qué corregir y cómo']],
 ['market',['Market and figure','Mercado y dato'],['The market, with a figure from the table','El mercado, con un dato de la tabla']],['close',['Closing','Cierre'],['Close politely and sign','Cierra con cortesía y firma']]];
export function kit00(c,name,lang='en'){const X=expected00(c),M=MARKETS00[X.market],es=lang==='es',L=es?1:0,n=name||(es?'[Tu nombre]':'[Your name]');
 const F=c.internal.filter(k=>INTERNAL00[k].q==='F'),D=c.internal.filter(k=>INTERNAL00[k].q==='D');
 const f=INTERNAL00[X.blocks[0]?F[0]:F[0]].short[L],dk=X.blocks[0]||D[0],d=INTERNAL00[dk].short[L];
 const act={noeng:es?'capacitar o contratar a alguien que negocie en inglés':'train or hire someone to negotiate in English',nocost:es?'calcular el precio de exportación con el costo por tallo':'calculate the export price from the cost per stem',
  peak:es?'reservar volumen para el nuevo cliente desde ya':'reserve volume for the new client from now on',client:es?'diversificar clientes para no depender de uno solo':'diversify clients so we do not depend on just one',
  noexp:es?'apoyarnos en ProColombia y en un agente de carga con experiencia':'rely on ProColombia and an experienced freight forwarder',cash:es?'negociar pago anticipado o una carta de crédito':'negotiate advance payment or a letter of credit'}[dk]||(es?'corregirlo con un plan':'fix it with a plan');
 const fig=dutyNow(M)===0&&M.mfn>0?(es?`allá la rosa colombiana paga 0 % y los demás pagan ${fmtPct(M.mfn,'es')} %`:`Colombian roses pay 0% there, while others pay ${fmtPct(M.mfn,'en')}%`):dutyNow(M)===0?(es?'allá la rosa paga 0 % de arancel':'roses pay a 0% duty there'):(es?`allá se paga ${fmtPct(dutyNow(M),'es')} %`:`a ${fmtPct(dutyNow(M),'en')}% duty applies there`);
 const cap=es?`tenemos ${fmtN(X.free,'es')} tallos libres por semana frente a ${fmtN(c.M,'es')} que piden los importadores`:`we have ${fmtN(X.free,'en')} free stems a week against the ${fmtN(c.M,'en')} that importers ask for`;
 if(es)return {greet:['Estimados miembros de la junta:','Buenos días, estimada junta:','Estimados señores de la junta:'],
  diag:X.ready==='yes'?[`Ruta Andina está lista para exportar: ${cap}.`,`El diagnóstico muestra que la empresa está lista para exportar, porque ${cap}.`,`Estamos listos para exportar: ${cap}.`]
   :X.ready==='plan'?[`La empresa está lista para exportar con un plan de mejora: ${cap}, pero primero debemos corregir una debilidad.`,`Recomiendo exportar con un plan de mejora: ${cap}.`,`Estamos listos, pero con un plan de mejora: ${cap}.`]
   :[`Todavía no estamos listos para exportar: ${cap}.`,`El diagnóstico dice que todavía no: ${cap}, y no podemos prometer lo que no producimos de forma estable.`,`Aún no podemos exportar: ${cap}.`],
  strength:[`Nuestra fortaleza clave es ${f}.`,`A favor tenemos ${f}.`,`Contamos con ${f}, que nos ayuda a entrar.`],
  weakness:[`La debilidad clave es que ${d}; propongo ${act}.`,`Debemos ${act}, porque ${d}.`,`Para corregir que ${d}, la acción es ${act}.`],
  market:[`Recomiendo ${M.name[1]}: ${fig}.`,`El mercado que cumple los criterios es ${M.name[1]}, porque ${fig}.`,`Propongo empezar por ${M.name[1]}: ${fig}.`],
  close:[`Cordial saludo,\n${n}`,`Atentamente,\n${n}`,`Quedo atento a sus comentarios.\nCordialmente,\n${n}`]};
 return {greet:['Dear members of the board,','Good morning, dear board,','Dear board members,'],
  diag:X.ready==='yes'?[`Ruta Andina is ready to export: ${cap}.`,`The diagnosis shows the company is ready to export, because ${cap}.`,`We are ready to export: ${cap}.`]
   :X.ready==='plan'?[`The company is ready to export with an improvement plan: ${cap}, but first we must fix one weakness.`,`I recommend exporting with an improvement plan: ${cap}.`,`We are ready, but with an improvement plan: ${cap}.`]
   :[`We are not ready to export yet: ${cap}.`,`The diagnosis says not yet: ${cap}, and we cannot promise what we do not produce stably.`,`We are not yet ready: ${cap}.`],
  strength:[`Our key strength is ${f}.`,`In our favour we have ${f}.`,`We count on ${f}, which helps us enter.`],
  weakness:[`The key weakness is ${d}; I propose to ${act}.`,`We must ${act}, because of ${d}.`,`To fix ${d}, the action is to ${act}.`],
  market:[`I recommend ${M.name[0]}: ${fig}.`,`The market that meets the criteria is ${M.name[0]}, because ${fig}.`,`I propose to start with ${M.name[0]}: ${fig}.`],
  close:[`Best regards,\n${n}`,`Kind regards,\n${n}`,`I look forward to your comments.\nSincerely,\n${n}`]}}
export const kitText00=(kit,pk)=>{const o=k=>pk[k]!=null?kit[k][pk[k]]:'';const body=['diag','strength','weakness','market'].map(o).filter(Boolean).join(' ');
 return [o('greet'),body,o('close')].filter(Boolean).join('\n\n')};
export const model00=(c,lang)=>kitText00(kit00(c,'',lang),{greet:0,diag:0,strength:0,weakness:0,market:0,close:0});

/* the answers that get 100 (for the solution and the tests) */
export function perfect00(c,lang='en'){const X=expected00(c),a=emptyAns00(lang);
 for(const id of [...c.internal,...c.external])a.dofa[id]=quadOf(id);
 a.cap=String(X.free);a.capOk=X.enough?'yes':'no';a.q1=c.q1.a;a.q2=c.q2.ai;c.strats.forEach((s,i)=>a.strat[i]=s.k);a.ready=X.ready;a.market=X.market;a.email=model00(c,lang);return a}

/* the teacher's result code: same format as stage 1, with st:'d0' */
export function resultCode00(name,c,g,when,secs,md){const o={k:'tdc',v:2,st:'d0',n:String(name||'').slice(0,40),sc:g.score,p:g.parts,m:g.miss,pr:c.goal,d:when,s:secs|0};if(md)o.md=md;
 return 'TDC1-'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
