/* Cadena exportadora · Etapa 2 — the sentence the student writes in the reply (no DOM, used by tests).
   It must say the deal of the decision in the language of the email: figure + what is asked in return, or that the price
   stays. A negated deal, an insult or the other language earn nothing; when in doubt the point is not given and the
   result shows a model sentence. */
import {pct} from './pct.js';
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘´`]/g,"'")
 .replace(/\bcan't\b|\bcan not\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/\bcant\b/g,'cannot').replace(/\bdont\b/g,'do not').replace(/'(re|ll|ve)\b/g,' ');
const INSULT=/\b(thief|thieves|stupid|idiots?|cheats?|cheaters?|liars?|scam(mers?)?|crooks?|robbers?|ridiculous|morons?|dumb|fools?|garbage|trash|shut up|hell|damn|fuck\w*|shit\w*|take it or leave it|ladron(es)?|estupid[oa]s?|idiotas?|imbecil(es)?|tramposos?|mentirosos?|estafa(dor)?(es)?|ridicul[oa]s?|tont[oa]s?|mierda|lo toma o lo deja)\b/;
export const insulting=own=>INSULT.test(norm(own));
/* words that only one of the two languages uses */
const ES_ONLY=/\b(descuentos?|pedidos?|anticipo|anticipado|adelantado|adelanto|abono|precios?|si|damos|ofrecemos|podemos|mantenemos|sostenemos|confirman|repiten|otr[oa]|segund[oa]|nuev[oa]|orden|nuestr[oa]|sin|por|ciento|mitad|con|para|el|los|las|que|una|del|les|ustedes|hacemos|rebaja|compra|pago|pagan)\b/;
const EN_ONLY=/\b(discounts?|orders?|we|you|if|price|the|advance|give|offer|with|our|your|keep|off|payment|deposit|upfront|cannot|will|can|percent)\b/;
/* figures written with words, only where they are a percentage */
const WORDS={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,fifty:50,
 cero:0,un:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,treinta:30,cincuenta:50};
const W=Object.keys(WORDS).join('|'),MARK='(?:%|percent|per cent|pct|por ciento|off\\b|discount|de descuento)';
const figures=t=>t.replace(new RegExp(`\\b(${W})(?:\\s+(?:point|coma|punto)\\s+(${W})|\\s+(and a half|y medio))?(?=[\\s-]*${MARK})`,'g'),(m,a,b,h)=>String(WORDS[a]+(b?WORDS[b]/10:h?.5:0)))
 .replace(/(\d)\s*(?:and a half|y medio)/g,'$1.5').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s*(?:percent|per cent|pct|por ciento)\b/g,'$1%').replace(/(\d)\s+%/g,'$1%').replace(/(\d)-(?=percent|%)/g,'$1');
/* phrases with «no» or «not» that deny nothing */
const HARMLESS=[[/\b(no|not) (later|less) than\b/g,' by '],[/\b(cannot|not able to|unable to|not) (give|offer|go|do|grant)( you)? (more|higher) than\b/g,' at most '],[/\bno (podemos )?(dar|ofrecer)?(les)? ?mas de\b/g,' maximo '],[/\b(no|not) more than\b/g,' at most '],[/\b(not only|no problem|no doubt|why not|no solo|sin problema|sin duda)\b/g,' ']];
const NEG=/\b(no|not|never|cannot|without|nothing|neither|nor|none|refuse|unable|impossible|sin|nunca|jamas|ni|tampoco|ningun[oa]?)\b/;
/* what they asked for is not what we offer */
const ASKED=/\b(instead of|rather than|not|en vez de|en lugar de|(you )?(asked|requested)( for)?|(que )?(pidieron|pidio|piden))( the| el| un| a)? \d+(\.\d+)?%/g;
const ADV=/\b(advance|in advance|up ?front|deposit|down ?payment|pre-?pay(ment)?|prepaid|before (the )?(shipment|shipping|dispatch)|anticip\w*|adelant\w*|abon\w*|antes del (despacho|envio|embarque))\b/;
const VOL=[/\b(second|2nd|another|next|new|repeat|additional|further|follow[- ]?up|one more|extra|subsequent|future)( [a-z-]+){0,2} (orders?|purchases?)\b/,/\b(order(ing)?|buy(ing)?|purchas(e|ing))( [a-z]+){0,3} (again|once more|twice)\b/,/\bre-?order\w*\b|\brepeat (the |your |this )?(order|purchase)\b/,
 /\b(segund[oa]|otr[oa]|nuev[oa]|proxim[oa]|siguiente)( [a-z]+){0,2} (pedido|orden|compra)s?\b/,/\b(pedido|orden|compra)( [a-z]+){0,2} (adicional|mas\b|de nuevo|otra vez)/,/\b(repit\w+|repet\w+)( [a-z]+){0,3} (pedido|orden|compra)\b|\b(pedido|orden|compra) repetid[oa]\b|\brecompra\b/,/\b(vuelv\w+|volver) a (pedir|comprar|ordenar)\b|\b(piden|compran|ordenan) (de nuevo|otra vez)\b/];
const pcts=t=>[...t.matchAll(/(\d+(?:\.\d+)?)\s*(?:%|(?=off\b|discount|de descuento|de rebaja))/g)].map(x=>Number(x[1]));
const clauses=s=>s.split(/,(?!\d)|:/).map(x=>x.trim()).filter(Boolean);
const sentences=t=>t.split(/(?<!\d)\.|\.(?!\d)|[;!?]/).map(x=>x.trim()).filter(Boolean);
const BUT=/\b(but|however|although|pero|aunque|sin embargo)\b/;

/* «we keep the price»: a refusal or a firm price, and no discount offered anywhere */
function keeps(t){let u=t.replace(/\b(with )?(no|without)( a| any)?( further)? (discount|reduction)s?\b|\bsin (ningun )?(descuento|rebaja)\b/g,' nodisc ')
  .replace(/\b(cannot|not able to|unable to|not possible to|will not|do not|are not able to)( [a-z]+)?( give| offer| grant| make| apply| do| accept)?( you)?( a| any| the| this| that)?( \d+(\.\d+)?%)? (discount\w*|reduction)\b/g,' nodisc ')
  .replace(/\b(cannot|not able to|unable to|will not|do not) (lower|reduce|cut|drop|change)( the| our| this)? (price|it)\b/g,' nodisc ')
  .replace(/\bprice (will not|does not|cannot) change\b|\bprecio no (cambia|va a cambiar)\b/g,' price stays the same ')
  .replace(/\bno (podemos|es posible|vamos a|estamos en condiciones de) (dar|ofrecer|hacer|aplicar|otorgar|aceptar)(les|le)?( un| el| ningun| ese)?( \d+(\.\d+)?%)?( de)? (descuento|rebaja)\b|\bno (hay|tenemos|damos|ofrecemos|hacemos) (ningun )?(descuento|rebaja)s?\b/g,' nodisc ')
  .replace(/\bno (podemos|es posible|vamos a) (bajar|reducir|rebajar|cambiar)(le|les)?( el| nuestro| este)? ?(precio)?\b/g,' nodisc ');
 let ok=false;
 for(const s of sentences(u))for(const k of clauses(s.replace(new RegExp(BUT,'g'),','))){const c=k.replace(ASKED,' '),neg=NEG.test(c);
  if(!neg&&(pcts(c).length||/\b(give|offer|grant|take|damos|ofrecemos|hacemos)\b.*\b(discount|descuento|off|rebaja)\b/.test(c)))return false;
  if(neg&&/\b(keep|maintain|hold|mantener|mantenemos|sostener|sostenemos|firm|final|firme)\b/.test(c))return false;
  if(/\bnodisc\b/.test(c)||!neg&&/\b(keep|maintain|hold|holding|stick|stand by|stay)\w*\b.*\bprice\b|\bprice\b.*\b(firm|final|fixed|same|unchanged|stands|best|holds|remains)\b|\b(firm|final|best) price\b|\b(mantenemos|sostenemos|conservamos)\b.*\bprecio\b|\bmantener\b.*\bprecio\b|\bprecio\b.*\b(firme|final|se mantiene|mejor)\b/.test(c))ok=true}
 return ok}

/* the figure and the condition, neither of them denied */
function gives(t,d,cond){const kept=[];const isD=x=>Math.abs(x-d)<.001;
 for(let s of sentences(t)){const parts=s.split(new RegExp(BUT.source.replace(/[()]/g,m=>m==='('?'(?:':m)));
  /* «we cannot reach that, but we give 7 %…»: what matters is what comes after */
  if(parts.length>1&&pcts(parts[parts.length-1]).some(isD))s=parts[parts.length-1];else s=parts.join(', ');
  for(const k of clauses(s)){const c=k.replace(ASKED,' '),p=pcts(c);
   if(NEG.test(c)){const other=p.length&&!p.some(x=>isD(x)||cond==='adv'&&x===50),cnd=cond==='adv'?ADV.test(c):cond==='vol'&&VOL.some(r=>r.test(c));
    if(!other||cnd||c.split(/\s+/).length<4)return false;continue}
   if(p.some(x=>!isD(x)&&!(cond==='adv'&&x===50)))return false;kept.push(c)}}
 const u=kept.join(', ');
 if(!pcts(u).some(isD))return false;
 if(cond==='adv')return /\b50\b|\b50%|\b(half|mitad|fifty|cincuenta)\b/.test(u)&&ADV.test(u);
 if(cond==='vol')return VOL.some(r=>r.test(u));
 return cond==='any'}

export function ownOk(c,a,m){let t=norm(m.own);if(t.trim().split(/\s+/).length<4||INSULT.test(t))return false;
 if(a.elang==='en'&&ES_ONLY.test(t)||a.elang==='es'&&EN_ONLY.test(t))return false;
 t=figures(t);for(const [re,v] of HARMLESS)t=t.replace(re,v);
 if(a.dec==='reject')return keeps(t);
 const d=a.dec==='partial'?pct(a.offerD):c.counter.d;if(!(d>0))return false;
 if(a.dec==='accept')return gives(t,d,'any');
 return (m.cond==='adv'||m.cond==='vol')&&gives(t,d,m.cond)}
