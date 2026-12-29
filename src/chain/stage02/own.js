/* Cadena exportadora · Etapa 2 — the student's own sentence in the reply (no DOM, used by tests).
   A short frame with four blanks the student writes, in the language of the email: what we do, the discount figure,
   what we ask in return and the figure of that condition. The frame is the same whether the deal is a discount or a
   firm price, so it never tells which one is right. Each blank is checked on its own against a closed list of
   equivalents, so the result can say which one failed. */
import {pct} from './pct.js';
export const SLOTS=['oDec','oPct','oCond','oFig'];
const norm=s=>String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘´`]/g,"'").replace(/−/g,'-')
 .replace(/\bcan't\b|\bcan not\b|\bcant\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/\bdont\b/g,'do not').replace(/\bwe'(re)\b/g,'we are').replace(/\bwe'll\b/g,'we will').replace(/'d\b/g,' would');
const INSULT=/\b(thief|thieves|stupid|idiots?|cheats?|cheaters?|liars?|scam(mers?)?|crooks?|robbers?|ridiculous|morons?|dumb|fools?|garbage|trash|shut up|get lost|pigs?|hell|damn|fuck\w*|shit\w*|take it or leave it|ladron(es)?|estupid[oa]s?|idiotas?|imbecil(es)?|tramposos?|mentirosos?|estafa(dor)?(es)?|ridicul[oa]s?|tont[oa]s?|mierda|cerdos?|ratas?|larguense|bastards?|assholes?|bitch(es)?|hijuep\w+|put[oa]s?|malparid[oa]s?|gonorreas?|pendej[oa]s?|tacan[oa]s?|basuras?|cabron(es)?|lo toma o lo deja)\b/;
/* «miserable» is an insult only when it is said of people («un descuento miserable» is not) */
const MISER=/^miserables?$|\b(ustedes|usted|eres|you|they) (son |es |are )?(unos |unas |un |una |a |tan |muy |so |very )*miserables?\b|^son (unos |unas |tan |muy )*miserables\b|\b(compradores?|clientes?|gente|buyers?|customers?|people) (tan |muy )?miserables?\b|\bmiserables? (compradores?|clientes?|gente|buyers?|customers?|people)\b/;
export const insulting=own=>{const t=norm(own).replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();return INSULT.test(t)||MISER.test(t)};
/* an insult in any blank (or in the free sentence of an old saved case) */
export const rudeOwn=m=>[...SLOTS,'own'].some(k=>insulting((m||{})[k]));
export const hasSlots=m=>SLOTS.some(k=>String((m||{})[k]??'').trim()!=='');

/* figures written with words become digits */
const WORDS={zero:0,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,thirty:30,fifty:50,sixty:60,
 cero:0,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,treinta:30,cincuenta:50,sesenta:60};
const W=Object.keys(WORDS).join('|');
const clean=s=>norm(s).replace(new RegExp(`\\b(${W})(?:\\s+(?:point|coma|punto)\\s+(${W})|\\s+(and a half|y medio))?\\b`,'g'),(m,a,b,h)=>String(WORDS[a]+(b?WORDS[b]/10:h?.5:0)))
 .replace(/\b(one|uno?)(?= (percent|por ciento))/g,'1').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s*(?:percent|per cent|pct|por ciento)\b/g,'$1%').replace(/(\d)\s+%/g,'$1%').replace(/(\d)\s*-?\s*(days?|dias?|months?|meses)\b/g,'$1 $2').replace(/["«»“”¡!¿?;:()]/g,' ').replace(/,(?!\d)|\.(?!\d)/g,' ').replace(/\bcounter offer/g,'counter-offer').replace(/\s+/g,' ').trim();
const NONE=/^(-+|0|0%|no|none|nil|n\/?a|nothing( (else|more|extra|at all|in return|additional))?|no (further |other |extra )?(conditions?|discount|reduction)|without (any )?conditions?|not applicable|(it )?(does )?not apply|(we )?ask for nothing|(no )?(pedimos|exigimos) nada( (mas|a cambio))?|nada( (mas|a cambio|adicional|extra))?|ningun[oa]?( (descuento|condicion|contrapartida))?|no aplica|sin (mas )?(condicion|condiciones|descuento|contrapartida)|(0|no) (days|dias))$/;

/* ---- blank 1: what we do. Whole-phrase patterns: anything outside the list is not accepted ---- */
const re=s=>new RegExp('^(?:'+s+')$');
const EN=(()=>{
 const mod='(?:(?:can|could|will|would|do|shall|may|must|have to|need to|want to|wish to|would like to|prefer to|would prefer to|agree to|(?:have )?decided to|(?:are|would be) (?:happy|pleased|able|willing|ready|glad|prepared|going) to) )?(?:(?:only|also|gladly|still) )?',
  neg='(?:cannot|could not|will not|would not|do not|must not|are not (?:able|going|ready|willing|prepared) to|are unable to|are not in a position to) ',
  give='(?:give|offer|grant|allow|accept|approve|agree to|agree on|agree with|make|apply|authori[sz]e|extend|concede|provide|propose|confirm|do)',
  small='(?:(?:slightly |much |a bit )?(?:smaller|lower|reduced|partial|lesser|small|modest|limited|minor))',
  full='(?:(?:that |which )?you(?: have)? (?:ask|asked|request|requested|want|wanted|propose|proposed|need)(?: for)?|requested|asked for)',
  where='(?:(?:on|off) (?:the|our|your|this) (?:price|total|quote|quotation|order|invoice)|in (?:the )?price|to you)',
  noun='(?:price )?(?:discounts?|reduction|rebate|price cut|concession)',det='(?: (?:a|an|the|this|that|your|our|such a))?';
 const lower='(?:lower|reduce|cut|drop|decrease|bring down)',price='(?: (?:the|our|this))?(?: (?:quoted|original|current|total|unit))? (?:price|total|quote|quotation)';
 const adj='(?: (?:special|commercial|one-time|maximum|fair|#))*',adjF='(?: (?:special|commercial|one-time|maximum|fair|full|whole|entire|same|requested|#))*',firm='(?:(?:firm|unchanged|fixed|steady|stable|in place|the same|as quoted|as it is|as is|as offered|no discounts?|(?:that |which )?we quoted|(?:with no|without(?: any| a)?|and (?:give|offer) no) (?:discount|reduction|changes?)))';
 const keepV='(?:keep|maintain|hold|sustain|defend|stand by|stick to|stick with|stay with|stay at|stay firm on|stand firm on|hold firm on|remain at|confirm|reaffirm|leave|preserve|retain|insist on)';
 const any='(?: (?:a|an|any|the|this|that|your|more|further|such a))*';
 return {give:[re(`${mod}${give}(?: you)?${det}${adj} ${noun}(?: of #)?(?: ${where})?(?: #)?`),re(`${mod}${give}(?: you)?(?: a)? #(?: off| less)?(?: ${where})?`),re(`${mod}${lower}${price}(?: by #| a little)?`),re(`${mod}(?:accept|agree)`),re(`${mod}go (?:up )?(?:to )?#`),re(`${mod}go down (?:by )?#`),re(`${mod}take #(?: off)?(?: ${where}|${price})?`)],
  full:[re(`${mod}${give}(?: you)?(?: the| that| this| your)?${adjF} ${noun}(?: of #)?(?: ${where})?(?: ${full})?`),re(`${mod}(?:accept|agree to|agree with|approve|confirm|grant|meet|match|honou?r|fulfil?l) (?:your|the) (?:discount |price )?(?:request|proposal|counter-?offer|offer|terms|conditions?)`)],
  small:[re(`${mod}${give}(?: you)?(?: a| an| only a)? ${small}(?: ${small})? (?:${noun}|one)(?: of #)?(?: ${where})?`),re(`${mod}${give}(?: you)?(?: a)? ${noun} (?:smaller|lower)(?: than .*you ask(?:ed)?(?: for)?)?`),re(`${mod}(?:make|send|propose|offer)(?: you)?(?: a| our| another| a new)? counter-?offer(?: of #)?`),re(`${mod}meet you half ?way`),re(`${mod}${give}(?: you)? (?:less|something less|a little less)(?: than .*you ask(?:ed)?(?: for)?)?`),re(`${mod}${give}(?: you)?(?: only)? (?:(?:a )?part of the|(?:a )?half (?:of )?(?:the|that|your)|less) ${noun}`),re(`${mod}${give}(?: you)?(?: a| an)? ${small} percentage`),re(`${mod}counter(?:-offer)?(?: with| at)?(?: a)? #(?: ${noun})?`)],
  keep:[re(`${mod}${keepV}(?: (?:the|our|this|that))?(?: (?:quoted|original|current|same|initial|agreed|offered|present|full|final|best|existing|firm))* (?:prices?|quote|quotation|offer|rate|terms|total)(?: ${firm})*`),re(`${mod}(?:stand|hold|stay|remain) firm(?: on (?:the |our |this )?price)?`),
   re(`${neg}${give}(?: you)?${any}(?: #)? ?${noun}(?: of #)?(?: ${where})?(?: ${full})?`),re(`${neg}${give}(?: you)? #(?: off)?`),re(`${neg}${lower}${price}(?: any further| any more)?`),re(`${neg}change${price}`),re(`${neg}go (?:any )?(?:lower|below|down)(?: than)?(?: on)?(?: (?:this|our|the|that) price)?`),re(`${neg}(?:accept|agree to) (?:your|the) (?:discount |price )?(?:request|proposal|counter-?offer)`),
   re(`${mod}(?:decline|refuse|reject|turn down)(?: to (?:give|offer))?(?: (?:the|your|this|any|a))? (?:requested )?(?:discount|reduction|request|counter-?offer|proposal|discount request)(?: ${full})?`),re(`${mod}(?:give|offer|grant|have|allow|make) no (?:further |additional )?(?:discounts?|reductions?)(?: ${where})?`),re(`(?:the|our|this) (?:quoted )?price (?:is|stays|remains|stands|holds)(?: (?:firm|final|fixed|the same|unchanged|as quoted))?`)]}})();
const ES=(()=>{
 const mod='(?:solo )?(?:(?:si )?(?:podemos|podriamos|queremos|vamos a|decidimos|preferimos|debemos|tenemos que|estamos dispuestos a|estamos de acuerdo en|estamos en capacidad de|accedemos a|deseamos|hemos decidido|aceptamos) )?(?:solo )?(?:(?:les|le|te) )?',cl='(?:les|le|te)?',
  give='(?:damos|dar|daremos|ofrecemos|ofrecer|ofreceremos|concedemos|conceder|concederemos|otorgamos|otorgar|otorgaremos|aceptamos|aceptar|aceptaremos|autorizamos|autorizar|aprobamos|aprobar|hacemos|hacer|haremos|aplicamos|aplicar|aplicaremos|proponemos|proponer|brindamos|brindar|reconocemos|reconocer|confirmamos)'+cl,
  det='(?: (?:un|una|el|la|ese|esa|este|esta|su))?',noun='(?:descuento|rebaja|reduccion|concesion)',
  small='(?:(?:un poco )?(?:menor|mas pequen[oa]|mas baj[oa]|parcial|pequen[oa]|inferior|reducid[oa]|moderad[oa]|limitad[oa]|menos))',
  full='(?:que (?:nos )?(?:ha |han )?(?:pide[ns]?|pidieron|pidio|pedido|solicitan?|solicitaron|solicito|solicitado|quieren?|proponen?|propusieron)|tal (?:y )?como (?:lo |nos lo )?(?:pide[ns]?|pidieron|solicitan?|solicitaron)|solicitad[oa]|pedid[oa]|complet[oa]|propuest[oa])',
  where='(?:en el precio|del precio|al precio|sobre el (?:total|precio)|en (?:el|este) (?:total|pedido)|(?:sobre|para) este pedido|comercial|especial|de #|del #)';
 const lower='(?:bajamos|bajar|bajaremos|reducimos|reducir|rebajamos|rebajar|disminuimos|disminuir|descontamos|descontar|recortamos|recortar)'+cl,price='(?: (?:el|nuestro|este|su|la|nuestra))? (?:precio|total|valor|cotizacion)';
 const keepV='(?:mantenemos|mantener|mantendremos|sostenemos|sostener|sostendremos|conservamos|conservar|dejamos|dejar|ratificamos|ratificar|confirmamos|confirmar|reafirmamos|respetamos|defendemos|seguimos con|continuamos con|nos mantenemos (?:en|con)|nos quedamos con|insistimos en)';
 const kt='(?:cotizad[oa]|original|actual|inicial|igual|firme|fijo|ofrecido|final|estable|sin cambios?|sin (?:ningun[a]? )?(?:descuentos?|rebajas?)|de la cotizacion|(?:tal )?como esta|(?:de|en|para) este pedido|que (?:les |le )?cotizamos|y no damos descuento)';
 return {give:[re(`${mod}${give}${det}(?: (?:unico|maximo|buen|#))*(?: de)? ${noun}(?: ${where})*`),re(`${mod}${give}(?: un| el| hasta un| hasta el)? #(?: ${where}| de ${noun}| menos)*`),re(`${mod}${lower}${price}(?: en)?(?: un| el)?(?: #| poco)?`),re(`${mod}${lower}(?: en)?(?: un| el)? #(?: (?:del|al) precio)?`),re('aceptamos|accedemos|estamos de acuerdo'),re(`${mod}llega(?:mos|r|remos)(?: hasta| a)?(?: el| un)? #(?: ${where}| de ${noun})*`)],
  full:[re(`${mod}${give}(?: (?:el|la|ese|esa|este|esta|su|un))?(?: mismo)?(?: #)?(?: de)? ${noun}(?: ${where})*(?: ${full})?(?: ${where})*`),re(`(?:aceptamos|aceptar|accedemos a|aprobamos|estamos de acuerdo con|podemos aceptar) (?:su|la|el) (?:propuesta|contraoferta|solicitud|peticion|oferta|descuento)(?: de ${noun})?`),re('(?:aceptamos|podemos aceptar|damos|accedemos a) lo que (?:nos )?(?:piden?|pidieron|solicitan|proponen)')],
  small:[re(`${mod}${give}(?: (?:un|una|solo un|solo una))? (?:${small} )?${noun}(?: ${where})*(?: ${small})?(?: ${where})*(?: (?:(?:al|del) que (?:nos )?(?:pide[ns]?|pidieron|solicitan?|solicitaron)|al (?:solicitado|pedido|propuesto)))?`),re(`${mod}${give} un[oa]? ${small}`),re(`${mod}(?:hacemos|hacer|proponemos|proponer|enviamos|enviar)${cl} (?:una|otra|nuestra)(?: nueva)? contraoferta(?: de #)?`),re('contraofertamos'),re(`${mod}${give}(?: solo)? (?:(?:una )?parte|la mitad) del ${noun}(?: ${full})?`),re(`${mod}${give} (?:un )?porcentaje ${small}`)],
  keep:[re(`(?:(?:podemos|queremos|vamos a|decidimos|preferimos|debemos|tenemos que|deseamos|hemos decidido) )?${keepV}(?: (?:el|los|la|nuestr[oa]s?|este|ese|esta))?(?: mism[oa])? (?:precios?|cotizacion|oferta|valor|tarifa|total)(?: ${kt})*`),re(`(?:nos mantenemos|seguimos|estamos) firmes(?: (?:en|con) (?:el|nuestro) precio)?`),
   re(`no ${mod}${give}(?: (?:un|una|el|la|ningun|ninguna|ese|esa|este|su|mas|otro))?(?: #)?(?: de)? (?:${noun}|descuentos|rebajas)(?: ${where})*(?: ${full})?`),re(`no ${mod}${give}(?: un| el| ese)? #`),re(`no ${mod}(?:${lower}|cambiamos|cambiar|modificamos|modificar|movemos|mover)${price}`),re(`no (?:hay|tenemos) (?:ningun )?(?:${noun}|descuentos)`),re(`no (?:podemos )?(?:aceptamos|aceptar) (?:su|la) (?:propuesta|contraoferta|solicitud|peticion)`),
   re(`(?:rechazamos|rechazar|negamos|declinamos) (?:el|la|su|ese|esa) (?:${noun}|contraoferta|propuesta|solicitud|peticion)(?: ${full})?`),re(`(?:el|nuestro|este) precio (?:se mantiene|se sostiene|se queda|se conserva|queda|sigue|es|no cambia|no baja|sigue siendo)(?: (?:igual|firme|final|fijo|el mismo|sin cambios))?`)]}})();
const SORRY=/^(?:(?:yes|sorry|unfortunately|regretfully|we are sorry(?: but)?|are sorry(?: but)?|thank you(?: but)?|si|lo sentimos(?: pero)?|lamentablemente|gracias(?: pero)?|por ahora|esta vez|ruta andina(?: export)?) )*(?:(?:but|pero|we|nosotros|que) )*/;
const TAIL=/(?: (?:on this order|for this order|for this one|this time|for now|for you|please|(?:with|on) (?:a|one) condition|with conditions|in (?:exchange|return) for something|con (?:una )?condicion(?:es)?|con algo a cambio|a cambio de (?:algo|una condicion)|en este pedido|para este pedido|sobre este pedido|por ahora|esta vez|con gusto|por favor))+$/;
/* word order and small slips that mean the same */
const tidy=(s,es)=>es?s.replace(/\b(acced\w+) al\b/g,'$1 a el').replace(/\bde[sc]{1,2}u?[eao]n?tos?\b/g,'descuento').replace(/\bno (?:nos )?es posible\b/g,'no podemos').replace(/\b(?:les|le|te) (podemos|podriamos|queremos|vamos a|debemos)\b/g,'$1').replace(/\bhasta (?:un |el )?(?=\d)/g,'').replace(/^((?:podemos )?(?:baj|reduc|rebaj)\w+) (?:un poco|algo) /,'$1 ')
 :s.replace(/\b(?:discont|dicount|disount|discoun|discout|discunt)\b/g,'discount').replace(/\b(?:are )?(keep|hold|maintain|offer)ing\b/g,'$1').replace(/\bgiving\b/g,'give').replace(/\bup to (?=\d)/g,'');
/* the verb says yes to what the buyer asked: with a smaller discount that contradicts the decision (an acceptance is not a
   counter-offer), unless the figure offered is in the same words */
const YES=/\b(?:accept|agree|approve)\b|\b(?:acept|acced|aprob|aprueb)\w*|\bde acuerdo\b/;
export function deal(txt,es){const L=es?ES:EN,t0=tidy(clean(txt).replace(SORRY,''),es),figs=[];const code=s=>s.replace(/\d+(?:\.\d+)?%?/g,x=>{figs.push(parseFloat(x));return '#'}),hit=(k,s)=>L[k].some(r=>r.test(s));
 for(const s0 of [t0,t0.replace(TAIL,'')]){figs.length=0;
  /* «we cannot give that discount, but we can offer a smaller one» */
  const p=s0.split(/ (?:but|pero) (?:we |si )?/);if(p.length===2&&hit('keep',code(p[0].replace(/\b(?:full|whole|entire|complete|todo) /g,'')))){figs.length=0;const s=code(p[1]);if(/^(?:el |un )?#$/.test(s)||hit('small',s)||hit('give',s))return {small:true,figs:[...figs]}}
  figs.length=0;const s=code(s0),r={give:hit('give',s),full:hit('full',s),small:hit('small',s),keep:hit('keep',s),yes:YES.test(s0)&&!/\b(?:an?|un[oa]?) (?:\S+ ){0,2}(?:discount|reduction|rebate|descuento|rebaja|reduccion)\b/.test(s0),figs:[...figs]};if(r.give||r.full||r.small||r.keep)return r}
 return null}
/* ---- blank 3: what we ask in return: the key expression must be there and every word must belong to that condition ---- */
const set=s=>new Set(s.split(' '));
const ADV={en:[/\b(advance|advanced|up ?front|deposit|down ?payment|pre-?pay\w*|prepaid)\b|\bpa(y|id|yment)\b.*\bbefore\b/,set('a an the you to that your us if with of in as by at for from up on and is be paid pay payment payments make send wire transfer raise increase increased higher bigger larger greater more advance advanced upfront front deposit down downpayment prepay pre-pay prepayment pre-payment prepaid part half order total price amount value invoice cash money before shipment shipping dispatch ship we goods partial initial now this it')],
 es:[/\b(anticip\w*|adelant\w*|abon\w*|prepago|(pago|cuota) inicial|deposit\w*)\b|\bpag\w+\b.*\bantes\b/,set('un una el la los las de del al a por para con que en y se nos su mas mayor alto grande pago pagos paguen pague paga pagar pagan pagado anticipo anticipado anticipada anticipar anticipen anticipan adelanto adelantado adelantar adelanten adelantan abono abonar abonen abonan aumento aumentar aumenten aumentan aumente suban subir suben suba incremento incrementar incrementen deposito depositar depositen transferencia transfieran transferir consignen consignar pedido orden total valor precio mitad parte inicial cuota prepago antes despacho embarque envio despachar hagan hacer den dar desde hasta ustedes efectivo dinero si monto compra giren girar sea este')]};
const VOL={en:[/\b(second|2nd|another|next|new|repeat|additional|further|follow-?up|extra|subsequent|future|1 more|one more|2)( [a-z-]+){0,3} (orders?|purchases?|po)\b|\b(order|buy|purchase)( [a-z]+){0,3} again\b|\bre-?order\b|\brepeat( [a-z]+)? (order|purchase)\b/,
 set('commitment a an the 1 second 2nd another next new repeat additional further follow-up followup follow up extra more again confirmed confirm confirmation firm order orders purchase po buy reorder re-order of same size quantity volume amount as this within in days months you to that your if place make sign send us with for equal similar identical and from be by commit future subsequent the one 60 2 our it at least')],
 es:[/\b(segund[oa]|2do|2da|otr[oa]|nuev[oa]|proxim[oa]|siguiente|futur[oa])( [a-z]+){0,2} (pedido|orden|compra)\b|\b(pedido|orden|compra)( [a-z]+){0,2} (adicional|mas|nuev[oa]|futur[oa]|repetid[oa])\b|\b(repit\w+|repet\w+)\b|\brecompra\b|\bvuelv\w+ a (pedir|comprar|ordenar)\b|\bvolver a (pedir|comprar|ordenar)\b|\b(pid\w+|compr\w+|pedir|orden\w+)( [a-z]+){0,2} (de nuevo|otra vez|nuevamente)\b/,
 set('compromiso los max maximo proximos siguientes un una el la segundo segunda 2do 2da otro otra nuevo nueva proximo proxima siguiente futuro futura pedido orden compra recompra adicional mas igual mismo misma tamano cantidad volumen del de en dentro dias meses confirmado confirmada confirmen confirmar confirme confirmacion que hagan haga hacer repetir repitan repita repeticion repetido repetida vuelvan volver vuelva a pedir comprar ordenar compren pidan nos ustedes nuevamente vez firme firmen firmar con para por y su lo este similar identico al plazo coloquen colocar envien enviar se comprometan realicen realizar como menos 1 60 2')]};
/* returns 'adv', 'vol', 'none' or '' and says whether a figure in the text belongs to another blank */
export function condIn(txt,es){const t=clean(txt),k=es?'es':'en';if(!t)return {kind:''};if(NONE.test(t))return {kind:'none'};
 const words=t.replace(/\d+(?:\.\d+)?%/g,' ').split(/\s+/).filter(Boolean),pc=[...t.matchAll(/(\d+(?:\.\d+)?)%/g)].map(x=>+x[1]);
 if(/\bwe pay\b/.test(t))return {kind:''};
 const nums=words.filter(w=>/^\d+(\.\d+)?$/.test(w)).map(Number),W0=words.filter(w=>!/^\d+(\.\d+)?$/.test(w));
 if(ADV[k][0].test(t)&&W0.every(w=>ADV[k][1].has(w))){const f=[...pc,...nums];return f.every(x=>x===50||x===30&&f.includes(50))?{kind:'adv'}:{kind:'',cross:true}}
 if(VOL[k][0].test(t)&&words.every(w=>VOL[k][1].has(w))&&!pc.length)return {kind:'vol'};
 return {kind:''}}
/* ---- blank 4: 50 % for the advance, 60 days for the second order ---- */
function figOk(txt,kind){const t=clean(txt);if(!t)return false;if(kind==='none')return NONE.test(t);
 if(kind==='adv')return /^(?:(?:the|a|an|to|of|at|el|un|al|del|la|from 30%? to|del 30%? al|de 30%? a|up to|hasta el) )*(?:50(?:\.0+)?%?|half|mitad)(?: (?:of|the|order|total|price|value|in|advance|upfront|paid|del|de|pedido|valor|precio|por|anticipado|adelantado|anticipo))*$/.test(t);
 return /^(?:(?:within|in|the|a|an|period|of|un|next|maximum|max|at|most|up|to|less|than|under|before|antes|menos|en|dentro|de|los|proximos|a|maximo|plazo|hasta) )*(?:60(?: (?:calendar )?(?:days?|dias?)(?: calendario)?)?|2 (?:months?|meses))(?: period)?(?: (?:at most|max|maximum|or less|maximo|como maximo|o menos))?$/.test(t)}
function pctIn(txt){if(/usd|\$|eur|€/i.test(txt||''))return NaN;const t=clean(txt).replace(/\s*(off|discount|de descuento|descuento|less|menos)$/,'').replace(/^(a|un|el|of|de) /,'');return pct(t)}
const firstNum=t=>parseFloat((clean(t).match(/\d+(?:\.\d+)?/)||[])[0]);

/* the conditions the blank may name: the one chosen above; if that one does not fit the payment term, also the right one */
function condsFor(a,m,condOk){if(a.dec==='reject')return ['none'];if(a.dec==='accept'&&(!m.cond||m.cond==='none'))return ['none'];const right=a.pay==='cia'?'adv':'vol',own=m.cond==='adv'||m.cond==='vol'?m.cond:'';return own&&condOk(own,a.pay)?[own]:[...new Set([right,...(own?[own]:[])])]}
/* the four blanks that say the deal of the decision, in the language of the email */
export function ownSlots(c,a,m,es,condOk=()=>true){const k=condsFor(a,m||{},condOk)[0],d=String(a.dec==='partial'?a.offerD:c.counter.d).replace(/[\s%]/g,'').replace(es?'.':',',es?',':'.');
 if(a.dec==='reject')return es?{oDec:'mantenemos el precio',oPct:'0',oCond:'nada',oFig:'0'}:{oDec:'keep our price',oPct:'0',oCond:'nothing',oFig:'0'};
 const o=a.dec==='partial'?(es?'ofrecemos un descuento menor':'offer a smaller discount'):(es?'damos el descuento':'give the discount');
 return {oDec:o,oPct:d,...(k==='adv'?(es?{oCond:'un anticipo mayor',oFig:'50 %'}:{oCond:'a bigger advance',oFig:'50%'}):k==='vol'?(es?{oCond:'un segundo pedido',oFig:'60 días'}:{oCond:'a second order',oFig:'60 days'}):es?{oCond:'nada',oFig:'0'}:{oCond:'nothing',oFig:'0'})}}
/* the sentence as it goes in the email; an old saved case keeps its free sentence until a blank is written */
export function ownText(m,es){if(!hasSlots(m))return String((m||{}).own||'').trim();const v=k=>String(m[k]??'').trim().replace(/[.\s]+$/,'')||'…',p=v('oPct').replace(/\s*(%|percent|por ciento)$/i,''),f=v('oFig'),none=NONE.test(clean(f)),n=/^[\d.,]+$/.test(p)||p==='…'?p+(es?' %':'%'):p;
 return es?`Sobre este pedido, ${v('oDec')}. Descuento: ${n}. ${NONE.test(clean(m.oCond))?'No pedimos nada a cambio':`A cambio pedimos ${v('oCond')}${none?'':` (${f})`}`}.`:`On this order, we ${v('oDec')}. Discount: ${n}. ${NONE.test(clean(m.oCond))?'We ask for nothing in return':`In return, we ask for ${v('oCond')}${none?'':` (${f})`}`}.`}

/* each blank on its own: what was written, what fits the student's own decision, and why it fails */
export function ownCheck(c,a,m,condOk=()=>true){m=m||{};const es=a.elang==='es',want=ownSlots(c,a,m,es,condOk),d=a.dec==='reject'?0:a.dec==='partial'?pct(a.offerD):Number(c.counter.d),kinds=condsFor(a,m,condOk);
 const D=deal(m.oDec,es),C=condIn(m.oCond,es),same=x=>Math.abs(x-d)<.001,p=pctIn(m.oPct),nil=NONE.test(clean(m.oPct));
 const figs=D&&D.figs.length?D.figs.every(x=>a.dec==='reject'?x===Number(c.counter.d):same(x)):true;
 const dOk=!!D&&figs&&(a.dec==='reject'?D.keep:a.dec==='partial'?(D.small||D.give&&!(D.yes&&!D.figs.length)):a.dec==='grant'||a.dec==='accept'?(D.full||D.give):false);
 const kind=kinds.includes(C.kind)?C.kind:kinds[0],cf=firstNum(m.oFig);
 const ok={oDec:dOk,oPct:a.dec==='reject'?nil||p===0:d>0&&same(p),oCond:kinds.includes(C.kind),oFig:figOk(m.oFig,kind)};
 const cross={oPct:kind==='adv'&&p===50&&!same(50)||kind==='vol'&&p===60,oCond:!!C.cross,oFig:!ok.oFig&&d>0&&same(cf),oDec:!!D&&!figs};
 return SLOTS.map(id=>{const got=String(m[id]??'').trim(),good=!!got&&!!ok[id]&&!insulting(got);return {id,got,ok:good,want:want[id],why:good?'':!got?'empty':insulting(got)?'rude':cross[id]?'cross':id==='oDec'&&D?'sense':'no'}})}
/* an old saved case with a free sentence keeps its point: it was written under the old rule and is not judged again */
export const ownOk=(c,a,m,condOk)=>!rudeOwn(m)&&(hasSlots(m)?ownCheck(c,a,m,condOk).every(x=>x.ok):!!String((m||{}).own||'').trim());
