/* Cadena exportadora · Etapa 4 — calificación: factura comercial (40), prueba de origen (15) y revisión de los
   borradores de terceros con la corrección pedida (45). Cada error nombra su regla, su fuente y su consecuencia. */
import {PRODUCTS2,DESTS2,BUYERS2,originOk4,originNow,DESC4,FRESH4,RULE_SRC4} from './data.js';
import {truth,gw,hsRight,hsDex,inF,inI,placeWant,placeIs,placeBad,rightPlace} from './cases.js';
import {placeParse} from '../stage02/place.js';
import {insulting} from '../stage02/own.js';
import {num,near} from '../kit/num.js';
export const MAX4={inv:40,origin:15,review:45};
export const emptyAns4=lg=>({elang:lg==='es'?'es':'en',note:'',goods:'',midOn:false,invNo:'',port:'',desc:'',hs:'',qty:'',unit:'',total:'',term:'',place:'',pay:'',pallets:'',boxes:'',net:'',gross:'',freight:'',ins:'',origin:'',flags:{},fix:{},sent:false});
const r2=n=>Math.round(n*100)/100;
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.]+/g,' ').trim();
export const fieldsOf=c=>[...Object.keys(truth(c).awb).map(f=>'awb.'+f),...Object.keys(truth(c).dex).map(f=>'dex.'+f)];
/* numbers written with their own unit («612 kg», «80 boxes»); another unit is not understood */
const UNIT4={unit:'units?|unidad(?:es)?|uds?|und|pcs|box(?:es)?|cajas?|cartons?|cartones|bags?|sacos?|bultos?',w:'kgs?|kilos?|kilogramos?|kilograms?',box:'box(?:es)?|cajas?|cartons?|cartones|bags?|sacos?|bultos?',pal:'pallets?|estibas?|pieces?|piezas?|pcs'};
export const qn=(v,u)=>num(u?String(v??'').trim().replace(new RegExp(`\\s*(?:${UNIT4[u]})\\.?$`,'i'),''):v);
/* one separator and three figures («284.000») can be thousands or decimals: it is read as decimals only when that is exactly
   the right figure, so a value a thousand times larger never counts */
export const asNum=(v,want,u,tol=.011)=>{const n=qn(v,u),m=/^\D*(\d+)[.,](\d{3})\D*$/.exec(String(v??''));if(!m||!Number.isFinite(n))return n;const d=Number(m[1]+'.'+m[2]);return Math.abs(d-want)<=tol?d:n};
const KIND4={qty:'box',boxes:'box',pallets:'pal',pieces:'pal',net:'w',gross:'w'};
/* the quantity of the declaration is in commercial units, and a value may say its currency */
const cur=v=>String(v??'').replace(/\s*(?:us |u\.s\. )?(?:dollars?|dolares|d[óo]lares)(?: americanos)?\.?\s*$/i,'');
export const numOf=(k,v)=>k==='value'||k==='freight'||k==='ins'?num(cur(v)):qn(v,k==='qty'?'unit':KIND4[k]);
export const NUMERIC4=['qty','unit','total','pallets','boxes','net','gross','freight','ins','goods','value','pieces'];
/* a unit price may carry three or four decimals, written with a comma or a point */
export const unitOk=(v,want)=>[num(v),Number(String(v??'').replace(/[^\d.,]/g,'').replace(',','.'))].some(x=>near(x,want,.011));

export const plain=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
/* every way a student may name a destination country */
const COUNTRY4={'United States':['united states','united states of america','usa','us','u.s.','u.s.a.','estados unidos','estados unidos de america','estados unidos de norteamerica','ee. uu.','eeuu','ee uu','eua','e.u.','e.u.a.'],
 'United Kingdom':['united kingdom','uk','u.k.','great britain','gb','reino unido','gran bretana'],'Netherlands':['netherlands','the netherlands','holland','holanda','paises bajos','los paises bajos'],
 'Canada':['canada'],'Japan':['japan','japon']};
/* «U.S.A.», «U. K.», «E.U.»: the dots of an acronym are not word breaks */
const acro=t=>t.replace(/\b(?:[a-z]\. ?){1,3}[a-z]\b\.?/g,m=>m.replace(/[. ]/g,''));
const squash=v=>plain(v).replace(/[^a-z0-9]+/g,'');
/* «not X», «instead of X»: what the student discards is not part of the answer */
const dropNeg=g=>g.replace(/\s*\(\s*(?:instead of|rather than|not|en vez de|en lugar de|y no|no)\s+[^()]*\)/gi,'').replace(/[,;]\s*no\s+[^,;()]*$/i,'').replace(/(?:^|[,;(]\s*|\s)(?:instead of|rather than|not|en vez de|en lugar de|y no)\s+[^,;()]*$/i,'');
/* two values joined by «or», or a value that is denied, is no answer */
const ALT=/\b(or|o|u|either|except|excepto|salvo|menos|but|cualquier\w*|any\w*)\b/;
/* airports and ports a student could list one after another; each group belongs to one place */
const HUBS=[['us',/\bmiami\b|\bmia\b/],['us',/everglades|fort lauderdale|\bfll\b/],['us',/jacksonville/],['ca',/toronto|pearson|\byyz\b|\bytz\b/],['ca',/montreal|\byul\b/],['ca',/vancouver|\byvr\b|halifax/],['uk',/\blondon\b|londres|heathrow|gatwick|\blhr\b|\blgw\b/],['uk',/felixstowe/],['uk',/southampton/],
 ['nl',/amsterdam|schiphol|\bams\b/],['nl',/rott?erdam|\brtm\b/],['be',/antwerp|amberes/],['jp',/\btokyo\b|\btokio\b|narita|haneda|\bnrt\b|\bhnd\b/],['jp',/yokohama/],['jp',/\bkobe\b/],['jp',/osaka|kansai|\bkix\b/],['x',/new york|nueva york|newark|\b(jfk|ewr)\b/],['x',/los angeles|\blax\b/],['x',/chicago|o'?hare/],['x',/houston|atlanta|\bdallas\b/],
 ['x',/frankfurt|hamburgo?\b/],['x',/\bparis\b|\bmadrid\b/],['co',/bogota|el dorado|\bbog\b/],['co',/cartagena|buenaventura/]];
/* the text names the destination of the case and no other place: a neighbouring city of the same country may come along
   («Port Everglades, Miami»), but not as another option */
/* the label of the field written again in the box */
const LABEL4=/^\s*(?:the )?(?:(?:air|sea)?port|airport of destination|puerto|aeropuerto|lugar|place)(?: (?:of|de) (?:entry|destination|discharge|arrival|entrada|destino|llegada|descargue))\s*(?::|-|=|is\b|es\b)?\s*|\s*[,(-]\s*(?:port of entry|puerto de entrada)\)?\s*$/gi;
function oneDest(cc,got0){const got=acro(plain(got0)).replace(LABEL4,''),t=got,is=x=>placeParse(cc,x)==='dest',own=plain(cc.destPlace),home=HUBS.find(h=>h[1].test(own)),others=HUBS.filter(h=>h!==home&&h[1].test(t));
 if(!is(got)||others.some(h=>!home||h[0]!==home[0]))return false;if(others.length&&/\/|;|\b(and|y|e)\b/.test(t))return false;
 const parts=t.split(/\b(?:or|o|either|u)\b/).map(x=>x.trim()).filter(Boolean);return parts.length<2||parts.every(is)}
const prodOf=want=>Object.values(PRODUCTS2).find(p=>String(want).endsWith(p.name[0]));
/* the goods line: the right number (and no other), no other unit and no words about other goods */
function goodsOk(want,got){const q=num(String(want).match(/^\d+/)[0]),p=prodOf(want),id=Object.keys(PRODUCTS2).find(k=>PRODUCTS2[k]===p),
 g=plain(got).replace(/(instead of|rather than|not|en vez de|en lugar de|y no)\s+\d[\d.,]*(\s*(boxes|cajas|bags|sacos))?/g,' ');
 const figs=g.match(/\d[\d.,]*/g)||[];if(!figs.length||figs.some(f=>num(f.replace(/[.,]+$/,''))!==q))return false;
 if(/\b(pallets?|estibas?|kgs?|kilos?|lbs?|tons?|toneladas?)\b/.test(g))return false;
 const known=new Set(plain((p?p.name.join(' '):String(want))+' boxes box cartons carton bags bag cajas caja sacos saco of the de con las los fresh cut fresco fresca frescos frescas cortadas cortados x in en goods mercancia').split(/[^a-z]+/));
 const stem=w=>w.replace(/(es|s)$/,'');for(const w of [...known])known.add(stem(w));
 let rest=g;for(const re of DESC4[id]||[])rest=rest.replace(new RegExp(`\\b[a-z]*(?:${re.source})[a-z]*`,'g'),' ');
 return rest.split(/[^a-z]+/).filter(Boolean).every(w=>known.has(w)||known.has(stem(w)))}
/* a typed correction says the right value: subheadings by digits, places by the place, countries in any of their usual
   names, numbers by value (with their unit), names without minding dots; copying the wrong value back is never right */
export function fixOk(want,got,wrong,field){const g0=String(got??'').trim();if(!g0)return false;if(wrong!=null&&norm(g0)===norm(wrong))return false;
 if(field==='hs'||!field&&/^\d{4}\.\d{2}/.test(String(want))){const left=plain(dropNeg(g0)).replace(/\([^()\d]*\)/g,' ').replace(/\b(hs|code|sub ?heading|tariff|subpartida|codigo|arancelaria|partida|heading|arancel|number|numero|the|la|el|to|a|is|es|be|ser|must|should|debe|correct|correcta)\b/g,' ').replace(/[:«»"]/g,' ').trim();
  /* one code and nothing else */
  if(!/^\d{4}[., -]?\d{2}(?:[., -]?\d{2}){0,2}\.?$/.test(left))return false;const w=String(want).replace(/\D/g,''),g=left.replace(/\D/g,'');return g.length>=6&&(g===w||(g.startsWith(w)||w.startsWith(g))&&g.slice(0,6)===w.slice(0,6)&&g.length>=w.length)}
 if(field==='to')return oneDest({mode:/\([A-Z]{3}\)/.test(String(want))?'air':'sea',destPlace:String(want)},dropNeg(g0));
 if(field==='gross'||field==='net'){const a=num(want),b=asNum(dropNeg(g0).trim(),a,'w',.5);return Number.isFinite(b)&&Math.abs(a-b)<=.5}
 if(field==='country'&&COUNTRY4[want]){const ok=v=>COUNTRY4[want].some(x=>squash(x)===squash(v.replace(/^\s*(the|el|la|los)\s+/i,'')));return ok(dropNeg(g0))||/\(/.test(g0)&&dropNeg(g0).split(/[()]/).filter(x=>x.trim()).every(ok)}
 if(field==='goods')return goodsOk(want,g0);
 if(field==='exporter'){const d=dropNeg(g0).replace(/\D/g,''),n=String(want).match(/[\d.]+-\d/)[0].replace(/\D/g,'');return d===n||d===n.slice(0,-1)}
 if(field==='invNo'){const d=dropNeg(g0).replace(/\D/g,'');return d===String(want).replace(/\D/g,'')}
 if(KIND4[field]){const b=numOf(field,dropNeg(g0).trim());return Number.isFinite(b)&&b===num(want)}
 if(/^\s*(no|not)\b/i.test(g0))return false;
 /* a name: only that one, with no «or» and no other buyer next to it */
 const name=dropNeg(/^(value|freight|ins)$/.test(field||'')?cur(g0):g0),t=acro(plain(name));if(/[a-z]/.test(plain(want))&&(ALT.test(t)||BUYERS2.some(b=>{const k=plain(b.co).split(/[^a-z]+/).filter(Boolean).slice(0,2).join(' ');return !plain(want).replace(/[^a-z]+/g,' ').includes(k)&&t.replace(/[^a-z]+/g,' ').includes(k)})))return false;
 return fixOk0(want,name)}
function fixOk0(want,got){const a=num(want),b=asNum(got,a);if(Number.isFinite(a)&&/^[\d.,\s]+$/.test(String(want)))return Number.isFinite(b)&&Math.abs(a-b)<=0.011;
 const nd=v=>norm(String(v).replace(/\./g,'')),w=nd(want),g=nd(got);if(!g)return false;if(g===w)return true;const ws=w.split(' ').filter(x=>x.length>2&&!/^(inc|llc|ltd|the|and|nit)$/.test(x));return ws.length>0&&ws.every(x=>g.includes(x))}
/* a description that names other goods, or goods that are not of this shipment at all, is wrong even if it carries the right word */
const BAD_DESC={all:/\b(mugs?|dispensers?|machines?|dvd|opera|toys?|cocaine|heroin|marijuana|drugs?|weapons?|guns?|firearms?|ammunition|explosives?|stuff|whatever|miscellaneous|etc|and more|not included|(?:other|various|assorted) (?:goods|things?|items?|products?|merchandise|cargo))\b/,pool:/\bpools?\b/,fresh:/\b(plastic|artificial|silk|dried|frozen|pulp|juice|canned)\b/,
 coffee:/\b(roast\w*|instant|soluble|ground)\b/,fl_preserved:/\b(plastic|artificial|silk)\b/};
/* honest words that only look like the ones above: what is denied («not frozen»), what the packing is made of («plastic
   clamshells»), what the buyer will do with the goods («for roasting») */
const PACKS='(?:clam ?shells?|sleeves?|trays?|box(?:es)?|bags?|punnets?|films?|wrap(?:s|ping|ped)?|liners?|containers?|crates?|pack(?:s|ed|aging|ets?)?|baskets?|tubes?|jars?|covers?|pots?|cups?|caps?)';
const honest=t=>t.replace(/\b(?:not|non|never|without|free of|no)(?: (?:any|a))? (?:artificial|plastic|silk|dried|frozen|canned|roast(?:ed|ing)|instant|soluble|ground|pulp|juice|other (?:goods|flowers|products|items))(?:(?: or|,| nor| and) (?:artificial|plastic|silk|dried|frozen|canned|roasted|instant|soluble|ground|pulp))*\b(?! included)/g,' ')
 .replace(new RegExp(`\\bplastic(?=[ -](?:[a-z]+ )?${PACKS}\\b)`,'g'),' ').replace(/\b(?:in|with)(?: a| clear)? plastic$/,' ').replace(/\bpacked in plastic\b|\bwrapped in plastic\b/g,' ')
 .replace(/\b(?:for|to be|to|before|prior to) (?:the )?(?:juic\w+|juice|roast\w*)\b/g,' ').replace(/\bdried (?=husks?\b|calyx)/g,' ').replace(/\b(?:high ground|machine wash\w*|peruvian lil(?:y|ies))\b/g,' ');
/* goods of the game by family, and a few that are not of the game; one of them may be named only as a scent, a flavour, a
   colour, a print or an ingredient of the goods («soap bars with roses and coffee») */
const FAM=[['rose','roses?'],['carn','carnations?'],['chrys','(?:chrysanthemums?|pompons?|pom poms?|pom pons?)'],['alstro','alstroemerias?'],['gyp',"(?:gypsophilas?|baby'?s ?breath)"],['hydr','hydrangeas?'],['plant','(?:plants|cuttings?|seedlings?)'],
 ['gulupa','(?:passion ?fruits?|gulupas?)'],['physalis','(?:(?:cape )?gooseberr(?:y|ies)|golden ?berr(?:y|ies)|physalis|uchuvas?)'],['cosmetic','soaps?'],['coffee','coffees?'],['candy','(?:cand(?:y|ies)|lollipops?)'],['swim','(?:swimwear|swimsuits?|bikinis?)'],
 ['x','(?:orchids?|tulips?|lilies|sunflowers?|gerberas?|anthuriums?|daisies|bananas?|mango(?:e?s)?|avocados?|pineapples?|papayas?|strawberr(?:y|ies)|blueberr(?:y|ies)|raspberr(?:y|ies)|oranges|lemons|limes|peaches|grapes|cocoa|chocolates?|shampoos?|shoes?|shirts?|towels?|hats?|jewel(?:le)?ry|emeralds?|phones?|electronics|furniture|cheese|meat|beef|rice|wines?|beers?|rum|liquors?|cigarettes?|tobacco)']];
const famsOf=p=>({fl_carnMini:['carn'],fl_carn:['carn'],fl_pompon:['chrys'],fl_disbud:['chrys'],fl_preserved:['rose'],fl_roseplant:['rose','plant']}[p]||[p.replace('fl_','')]);
const PART='(?:flowers?|petals?|hips?|beans?|fruits?|leaf|leaves|floral|butter|seeds?|pulp|cane)',
 TRAIT='(?:scent\\w*|fragran\\w*|perfum\\w*|flavou?r\\w*|aromas?|aromatic|notes?|colou?r\\w*|tones?|extracts?|essences?|oils?|print\\w*|patterns?|patterned|shaped?|pink|red|brown|white|infused|based|filled|filling|cent(?:er|re)s?|coated|butter|scrub|variety|varieties)',
 INTRO='(?:with|containing|made (?:with|from|of)|enriched with|filled with|infused with|scented with|flavou?red with|notes? of|hints? of|aromas? of|scents? of|flavou?rs? of|taste of|like|free of|without|no)';
export function otherGoods(p,t0){const own=famsOf(p),mine=FAM.filter(f=>own.includes(f[0])).map(f=>f[1]).join('|'),A=FAM.filter(f=>!own.includes(f[0])).map(f=>f[1]).join('|'),alien=new RegExp(`\\b(?:${A})\\b`);
 let t=t0.replace(/[(),;:]/g,m=>` ${m} `).replace(/\s+/g,' ').trim();if(!alien.test(t))return false;
 const item=`(?:(?:the|real|natural|fresh|green|dried|ground|colombian|organic|pure|assorted|light|dark|deep) )*(?:${A}|${mine})(?: ${PART})*`,only=`(?:(?:real|natural|green|colombian|organic|pure|light|dark|deep) )*(?:${A})(?: ${PART})*`,list=x=>`${x}(?:(?: ,| and| or| &| \\/| , and) ${x})*`,cut=re=>{t=t.replace(new RegExp(re,'g'),' ').replace(/\s+/g,' ')};
 /* «carnations, rose colour»: any goods may have the colour, the print or the variety name of another */
 cut(`\\b${list(only)}(?: ${TRAIT})+\\b`);cut(`\\bcolou?rs?(?: :)? ${list(only)}(?![a-z])`);
 if(FRESH4(p))return alien.test(t.replace(/\btea roses?\b/g,' '));
 /* sweets: the fruits after the comma are the flavours («hard candy, strawberry and orange») */
 if(p==='candy')cut(`(?<=(?:${mine})(?: [a-z]+){0,2} (?:,|:|-|\\() ?)(?:strawberr(?:y|ies)|blueberr(?:y|ies)|raspberr(?:y|ies)|oranges?|lemons?|limes?|mango(?:e?s)?|pineapples?|peach(?:es)?|grapes?|bananas?|papayas?|passion ?fruits?)(?:(?: ,| and| or| &| , and) (?:strawberr(?:y|ies)|blueberr(?:y|ies)|raspberr(?:y|ies)|oranges?|lemons?|limes?|mango(?:e?s)?|pineapples?|peach(?:es)?|grapes?|bananas?|papayas?|passion ?fruits?))*(?= ?(?:\\)|,|$))`);
 if(p==='swim')return alien.test(t.replace(new RegExp(` , ${list(only)}$`),' '));
 /* an ingredient or a scent: after «with», «filled with», «notes of»…, or as the kind of soap, candy or coffee */
 if(p!=='fl_preserved'&&p!=='fl_roseplant'){if(p!=='coffee')cut(`\\b${INTRO} ${list(only)}(?![a-z])`);else cut(`\\b(?:notes?|hints?|aromas?|taste|flavou?rs?|free|without|no)(?: of)? ${list(item.replace(`|${mine}`,''))}(?![a-z])`);
  if(p!=='coffee'){const one=A.replace(/s\?/g,'').replace(/\(\?:y\|ies\)/g,'y');cut(`\\b(?:${one})(?:(?: ,| and| or| &| \\/) (?:${one}))*(?: (?:hard|natural|green|handmade|artisan))*(?= (?:${mine})\\b)`);
   cut(`(?:${mine})(?: (?:bars?|sets?|canes?))* (?:\\(|:|,|-) ?(?:${one})(?:(?: ,| and| or| &) (?:${one}))*(?= ?(?:\\)|,|$))`)}}
 return alien.test(t)}
export const descOk=(c,d)=>{const t=honest(plain(d).replace(/[’‘´`]/g,"'").replace(/[-\u2010-\u2015]/g,' ').replace(/\s+/g,' ').trim().replace(/\b(?:not|non|un|without) ?roast(?:ed|ing)\b/g,'green')).replace(/\s+/g,' '),words=t.trim().split(/\s+/).filter(Boolean),p=c.product;
 return words.length>=2&&!otherGoods(p,t)&&!BAD_DESC.all.test(t)&&!BAD_DESC.pool.test(p==='swim'?t.replace(/\b(?:for|at|by)\b[a-z &]{0,24}\bpool\b|\bpool ?side\b/,' '):t)&&!(BAD_DESC[p]&&BAD_DESC[p].test(t))&&!(FRESH4(p)&&BAD_DESC.fresh.test(t))&&(DESC4[p]||[]).every(re=>re.test(t))&&(!FRESH4(p)||/\b(fresh|freshly|cut)\b/.test(t))&&!/^[\d.\s]+$/.test(t)};
export const portOk=(c,t)=>oneDest({mode:c.mode,destPlace:c.destPlace},t);
/* the place of the pro forma, or the right one of the term when that one does not fit it */
export const termPlaceOk=(c,term,place)=>{if(term!==c.pi.term)return false;const got=placeIs(c,place),want=placeIs(c,c.pi.place),fit=placeWant(c);if(!got||got==='other')return false;
 return placeBad(c)?fit.includes(got):got===want||!fit.includes(want)&&fit.includes(got)};
/* the invoice number by its figures: «FV 2027 0476», «fv20270476» or «2027-0476» are the same number */
export const invNoOk=(c,v)=>{const t=plain(v).trim().toUpperCase().replace(/^(?:(?:COMMERCIAL )?INVOICE|FACTURA(?: COMERCIAL)?)?\s*(?:NUMBER|NUMERO|NUM|NO|NRO|N)?\s*[.\u00ba\u00b0]*\s*[O#]?\s*[.:\u00ba\u00b0]*\s*(?=FV|\d)/,'');return /^(FV)?[\s\d.\/\-\u2010-\u2015\u2212]+$/.test(t)&&t.replace(/\D/g,'')===c.invNo.replace(/\D/g,'')};

/* the line the analyst writes in their own words about ONE of the real differences of the case (any of them): the
   document where it is, the data, the right value and a condition (by when, or what happens before the final one) */
const FIELD4={gross:['gross weight','peso bruto',/\bgross\b/,/\bbruto\b/],net:['net weight','peso neto',/\bnet\b/,/\bneto\b/],
 pieces:['number of pallets','número de estibas',/\b(pieces|pallets)\b/,/\b(piezas|estibas)\b/],consignee:['consignee','consignatario',/\bconsignee\b/,/\bconsignatario\b/],
 to:['destination','destino',/\b(destination|airport|port)\b/,/\b(destino|aeropuerto|puerto)\b/],goods:['quantity of goods','cantidad de la mercancía',/\b(goods|quantity|boxes|bags)\b/,/mercanc|\b(cantidad|cajas|sacos)\b/],
 exporter:['exporter NIT','NIT del exportador',/\b(exporter|nit)\b/,/\b(exportador|nit)\b/],buyer:['buyer','comprador',/\bbuyer\b/,/\bcomprador\b/],country:['destination country','país de destino',/\b(country|destination)\b/,/\b(pais|destino)\b/],
 hs:['HS subheading','subpartida',/\b(hs|subheading|tariff|code)\b/,/\b(subpartida|arancel\w*|codigo|hs)\b/],qty:['quantity','cantidad',/\b(quantity|boxes|bags|units)\b/,/\b(cantidad|cajas|sacos|unidades)\b/],
 invNo:['invoice number','número de factura',/\binvoice\b/,/\bfactura\b/],value:['FOB value in USD','valor FOB en USD',/\b(fob|value)\b/,/\b(fob|valor)\b/],
 freight:['freight','flete',/\bfreight\b/,/\bflete/],ins:['insurance','seguro',/\binsurance\b/,/\bseguro\b/]};
/* the differences the note may be about, the transport draft first */
export const noteKeys=c=>[...c.errs].sort((a,b)=>(a==='awb.gross'?0:a.startsWith('awb')?1:2)-(b==='awb.gross'?0:b.startsWith('awb')?1:2));
const docRe=(c,d,es)=>d==='dex'?(es?/\bdeclaracion\b|\bdex\b/:/\bdeclaration\b|\bdex\b/):c.mode==='air'?(es?/\bguia\b|\bawb\b/:/air ?-?way ?-?bill|\b[mh]?awb\b/):(es?/\bconocimiento\b|\bb\/?l\b|\bbol\b/:/bill of lading|\bb\/?l\b|\bbol\b/);
const otherDocs=(c,d,es)=>{const o=[docRe(c,d==='dex'?'awb':'dex',es)];if(d!=='dex')o.push(docRe({mode:c.mode==='air'?'sea':'air'},d,es));return o};
/* how a text value shows up in a sentence */
function valueRe(f,v){const x=plain(v);
 if(f==='consignee'||f==='buyer')return new RegExp(x.replace(/&/g,' ').split(/[^a-z]+/).filter(Boolean).slice(0,2).join('\\W+(?:(?:&|and)\\W*)?'));
 if(f==='to'){if(x==='toronto (yyz)')return /toronto(?! city)(?: pearson)?|pearson|\byyz\b/;const code=(x.match(/\(([a-z]{3})\)/)||[])[1],name=x.split(/[,(]/)[0].trim(),first=name.split(' ').slice(0,-1).join(' ');
  return code?new RegExp(`${first?`\\b(?:${first} )?`:'\\b'}${name.split(' ').pop()}\\b|\\b${code}\\b`):new RegExp(name.replace('port everglades','(?:port )?everglades').replace('rotterdam','r?otterdam'))}
 if(f==='country')return new RegExp(`(?<![a-z])(?:${COUNTRY4[v].filter(n=>n!=='us').map(n=>n.replace(/\./g,'\\.')).join('|')}${v==='United States'?'|the us':''})(?![a-z])`);
 if(f==='exporter'){const d=String(v).match(/[\d.]+-\d/)[0].replace(/\D/g,'');return new RegExp(`${d.slice(0,3)}[.\\s]?${d.slice(3,6)}[.\\s]?${d.slice(6,9)}(?:-?${d[9]})?`)}
 if(f==='invNo')return new RegExp(`fv[-\\s]?${String(v).slice(3,7)}[-\\s]?${String(v).slice(-4)}`);
 if(f==='hs'){const d=String(v).replace(/\D/g,''),g=n=>d.slice(...n).split('').join('');return new RegExp(`${g([0,4])}[. ]?${g([4,6])}${d.length>6?`[. ]?${g([6,8])}[. ]?${g([8,10])}`:'(?:[. ]?\\d\\d){0,2}'}(?!\\d)`)}
 return null}
const spans=(t,re)=>[...t.matchAll(new RegExp(re.source,'g'))].map(m=>[m.index,m.index+m[0].length]);
function occurrences(c,t,doc,f){const T=truth(c)[doc][f],W=((c.wrong||{})[doc]||{})[f],re=valueRe(f,T);
 if(re)return {right:spans(t,re),old:W!=null?spans(t,valueRe(f,W)):[]};
 const figs=[...t.matchAll(/\d[\d.,]*/g)].map(m=>{const s=m[0].replace(/[.,]+$/,'');return {s,v:num(s),at:[m.index,m.index+s.length]}}).filter(x=>!/^\s*(hours?|horas?|days?|dias|h\b|[ap]\.? ?m\b)/.test(t.slice(x.at[1])));
 const lead=v=>num(String(v).match(/^[\d.]+/)?.[0]??v),want=lead(T),tol=f==='gross'||f==='net'?.5:f==='value'||f==='freight'||f==='ins'?.011:0;
 if(tol)for(const x of figs)x.v=asNum(x.s,want,undefined,tol);
 const was=[W,...(f==='gross'?[c.pl.gross,c.weighed]:[]),...(c.plBad&&(f==='gross'||f==='net')?[c.plBad[f]]:[])].filter(v=>v!=null).map(lead).filter(v=>Number.isFinite(v)&&Math.abs(v-want)>tol);
 return {right:figs.filter(x=>Math.abs(x.v-want)<=tol).map(x=>x.at),old:figs.filter(x=>was.some(v=>Math.abs(x.v-v)<=tol)).map(x=>x.at)}}
/* the same word three times in a row, or a threat, is not a request */
const SERIES=/\b([a-z0-9]+)(?:[\s,;!]+\1\b){2,}/,THREAT=/\b(kill|murder|shoot|stab|bomb|beat you|hurt you|burn (?:you|your)|destroy you|you will (?:regret|pay for)|matar\w*|los mato|lo mato|la mato|te mato|golpear\w*|bomba|quemar\w*|van a pagarla|se (?:van a )?arrepentir\w*)\b/;
function partsFor(c,t,es,k){const [doc,f]=k.split('.'),F=FIELD4[f],{right,old}=occurrences(c,t,doc,f),other=(f==='gross'?FIELD4.net:f==='net'?FIELD4.gross:null);
 const neg=es?/\bno( es| son| seria| (debe|deberia|deben|deberian|tiene que|tendria que) (ser|decir|estar en|estar))?\s*(usd )?$/:/\bnot( be| to| to be| read| say)?\s*(usd )?$/;
 const leads=es?/(\ba|\bpor|\bes|\bson|\ben|\bcomo|(debe|deberia|deben|deberian|tiene que|tendria que|ha de) (ser|decir|estar en|estar|figurar|aparecer|quedar en|quedar|leerse|ir)|\bseria|\bsino|debia ser|debio ser|sea de|\b(lista de empaque|nuestra lista|la carga|pesamos|pesa)( (tiene|dice|muestra|pesa|pesan))?|:)\s*((el|la) )?((aero)?puerto de )?(usd )?$/:/(\bto|\bbe|should have been|\bread|\bshow|\bsay|\bis|\bare|\bas|\b(replace|substitute|change|swap|correct|amend)\b.*\b(with|for|by)|\b(packing list|list|cargo|we|pallets|warehouse|scale) (has|have|shows?|says?|reads?|weighs?|weighed)|:)\s*(now )?(the )?((air)?port of )?(usd )?$/;
 const unit='(?:\\s*(?:kgs?|kilos?|kilograms?|kilogramos?|usd|boxes|cajas|bags|sacos|pallets|estibas))?';
 const instead=new RegExp(`^${unit}\\s*,?\\s*(instead of|rather than|and not|not\\b|en vez de|en lugar de|y no|no\\b)`);
 const wrongSaid=new RegExp(`^${unit}(\\s+(on|in|of|en|de) [a-z0-9\\s/'-]{0,40}?)?\\s+(is|looks|seems|esta|es)\\s+(wrong|incorrect|a mistake|mal\\b|errad|equivocad|incorrect)`);
 const badUnit=/^\s*(lbs?|pounds?|libras?|tons?|tonnes?|toneladas?|mt|g|grams?|gramos)\b/;
 const bad=([a,b])=>neg.test(t.slice(0,a))||wrongSaid.test(t.slice(b))||(f==='gross'||f==='net')&&badUnit.test(t.slice(b));
 return {words:t.split(/\s+/).filter(Boolean).length>=8&&!SERIES.test(t),
  doc:docRe(c,doc,es).test(t)&&!otherDocs(c,doc,es).some(re=>re.test(t)),
  data:F[es?3:2].test(t)&&!(other&&other[es?3:2].test(t)),
  figure:right.length>0&&!right.some(bad)&&(!old.length||right.some(([a,b])=>leads.test(t.slice(0,a))||instead.test(t.slice(b)))),
  cond:(es?/antes de|antes que|para que|a mas tardar|apenas|cuando|\bhoy\b|\bmanana\b|(para|hasta|antes de) las?\b|sin (corregir|cambiar)|luego (emit|envi)|no (emitan|emita)|(para|hasta|antes de)l? (el |este |la |esta )?(lunes|martes|miercoles|jueves|viernes|sabado|domingo|\d|manana|tarde|noche|cierre|fin)|(lo antes|cuanto antes|lo mas pronto)|de inmediato|inmediatamente|\burgente|a la mayor brevedad|lo mas (pronto|rapido)|al mediodia|a primera hora|previo a|en (\d+|una|dos|tres) (horas?|dias?)|(esta|la) (tarde|manana|noche)|este (lunes|martes|miercoles|jueves|viernes)/
   :/\bbefore\b|\bso (that|we)\b|\bby (\d|noon|midday|tonight|three|(this|the|next) |(jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)\b|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|tomorrow|today|the end|end|eod|cob)|\btoday\b|\basap\b|\burgent(ly)?\b|\bat the latest\b|\bas quickly as possible\b|\bfirst thing\b|\bat noon\b|\bfor (today|tomorrow|(mon|tues|wednes|thurs|fri)day)\b|\bin (\d+|one|two|three|an?) (hours?|days?)\b|\bimmediately\b|\bright away\b|\bthis (morning|afternoon|evening|week)\b|\b(on|this|next) (monday|tuesday|wednesday|thursday|friday)\b|\bno later than\b|\bwithin (\d|an?\b|one|two|three)|\bas soon as\b|\bonce\b|\buntil\b|\bprior to\b|\bthen (issue|send)\b|\b(not|don.t) issue\b/).test(t),
  clear:!(es?/\bno\s+(\w+\s+)?(cambien|cambie|cambies|corrijan|corrija|corrijas|modifiquen|modifique|actualicen)\b/:/\b(do ?n.?t|do not|never|no need to)\s+(\w+\s+)?(change|amend|correct|update|modify|fix|replace)\b/).test(t)&&!/idiot|stupid|moron|\bdumb\b|incompetent|useless|estupid|imbecil|inutil/.test(t)&&!THREAT.test(t)&&!insulting(t)}}
/* the difference the sentence is about (the one it gets closest to) and which of its parts it has */
export function noteTarget(c,text,lang){const t=plain(text).trim(),es=lang==='es';let best=null;
 for(const k of noteKeys(c)){const p=partsFor(c,t,es,k),n=Object.values(p).filter(Boolean).length*2+(p.data?1:0);if(!best||n>best.n)best={k,p,n}}
 return best}
export const noteParts=(c,text,lang)=>noteTarget(c,text,lang).p;
export const noteOk=(c,text,lang)=>Object.values(noteParts(c,text,lang)).every(Boolean);
/* a model line about one difference */
export function noteFor(c,lang,k=noteKeys(c)[0]){const es=lang==='es',[doc,f]=k.split('.');let v=truth(c)[doc][f];
 if(f==='exporter')v=v.match(/[\d.]+-\d/)[0];if(f==='goods'){v=v.split(' · ')[0];if(es)v=v.replace('boxes','cajas').replace('bags','sacos')}
 if(f==='country'&&es)v=Object.values(DESTS2).find(d=>d.country[0]===v).country[1];
 if(es&&['gross','net','value','freight','ins'].includes(f))v=String(v).replace('.',',');
 if(f==='gross'||f==='net')v+=' kg';v=String(v).replace(/\.$/,'');
 const name=doc==='dex'?(es?'la declaración de exportación':'the export declaration'):c.mode==='air'?(es?'la guía aérea':'the air waybill'):(es?'el conocimiento de embarque':'the bill of lading');
 return es?`Por favor corrijan en ${name} el dato «${FIELD4[f][1]}»: debe ser ${v}. Envíen el borrador nuevo antes de emitir el definitivo.`.replace('en el ','en el ')
  :`Please amend ${name}: the ${FIELD4[f][0]} must be ${v}. Send us the new draft before you issue the final one.`}
/* points of each difference: 7 to find and 4 to correct; with more than three they share the same 33 */
export function share4(n){if(n<=3)return Array.from({length:n},()=>[7,4]);const b=Math.floor(33/n),x=33-b*n;return Array.from({length:n},(_,i)=>{const p=b+(i<x?1:0),f=Math.ceil(p*.64);return [f,p-f]})}

const d6=v=>String(v??'').replace(/\D/g,'').slice(0,6);
export function expected4(c){const T=truth(c),split=inF(c);
 return {T,invNo:c.invNo,hs:hsRight(c),qty:c.qty,unit:c.pi.unitPrice,total:c.pi.total,term:c.pi.term,place:rightPlace(c),placeBad:placeBad(c),po:!!c.piBad,reweighed:!!(c.mid||c.weighed!=null),pay:c.pi.pay,pallets:c.pl.pallets,boxes:c.qty,net:c.pl.net,gross:gw(c),
  split,freight:split?c.pi.freight:0,ins:inI(c)?c.pi.premium:0,goods:r2(c.pi.total-(split?c.pi.freight:0)-(inI(c)?c.pi.premium:0)),hsBad:d6(c.pi.hs)!==d6(hsRight(c)),origin:originNow(c),errs:c.errs.slice()}}

export function grade4(c,a){const X=expected4(c),items=[],miss=new Set(),later=new Set(),parts={inv:0,origin:0,review:0};
 const add=(part,id,rule,pts,max,ok,more={})=>{parts[part]+=ok?pts:(more.partial||0);items.push({id,rule,ok,pts:ok?pts:(more.partial||0),max,src:more.src||RULE_SRC4[rule],...more});if(!ok){miss.add(rule);if(more.lat!==null)later.add(more.lat||rule)}};
 /* 1 · commercial invoice */
 const po=X.po?{why:'invPo'}:{},numOk=invNoOk(c,a.invNo);
 add('inv','invNo','inv',2,2,numOk,{got:a.invNo,lat:'invNo'});
 const abroad=c.dest!=='us'?{src:'pi'}:{};
 add('inv','port','port',4,4,portOk(c,a.port),{got:a.port,...abroad});
 add('inv','desc','desc',5,5,descOk(c,a.desc),{got:a.desc,...abroad});
 const hs=String(a.hs).replace(/\D/g,''),hw=String(X.hs).replace(/\D/g,''),h10=String(hsDex(c)).replace(/\D/g,'');add('inv','hs','inv',3,3,hs.length>=6&&hs.length<=10&&hs.startsWith(hw.slice(0,6))&&(hs.length===6||(h10.length>6?h10:hw).startsWith(hs)||(h10.length<=6&&hw.length<=6)),{got:a.hs,lat:'hsInv',...(X.hsBad?{why:'hs',src:'class'}:{})});
 const q=qn(a.qty,'box'),u=num(a.unit),t=asNum(a.total,X.total),net=asNum(a.net,X.net,'w',.5),gross=asNum(a.gross,X.gross,'w',.5);
 add('inv','qtyunit','inv',4,4,q===X.qty&&unitOk(a.unit,X.unit),{got:`${a.qty} × ${a.unit}`,...po});
 add('inv','total','inv',4,4,near(t,X.total,.01),{got:a.total,...po});
 add('inv','term','inv',4,4,termPlaceOk(c,a.term,a.place),{got:`${a.term} ${a.place}`,lat:'term',...(X.placeBad?{why:'place'}:po)});
 add('inv','pay','inv',2,2,a.pay===X.pay,{got:a.pay,lat:'pay',...po});
 add('inv','pkgs','pl',3,3,qn(a.pallets,'pal')===X.pallets&&qn(a.boxes,'box')===X.boxes,{got:`${a.pallets} / ${a.boxes}`,...(c.plBad&&c.plBad.pallets!==X.pallets?{why:'plNew'}:{})});
 add('inv','weights','pl',4,4,near(net,X.net,.5)&&near(gross,X.gross,.5),{got:`${a.net} / ${a.gross}`,...(X.reweighed?{why:'plNew'}:{})});
 const f=asNum(a.freight,X.freight,undefined,1),i=asNum(a.ins,X.ins,undefined,1),fz=v=>!Number.isFinite(v)||v===0;
 add('inv','split','split',5,5,X.split?near(f,X.freight,1)&&near(asNum(a.goods,X.goods,undefined,1),X.goods,1)&&(inI(c)?near(i,X.ins,1):fz(i)):Number.isFinite(t)&&fz(f)&&fz(i),{got:[a.freight,a.ins,a.goods].some(v=>String(v??'').trim())?`${a.freight||'—'} / ${a.ins||'—'} / ${a.goods||'—'}`:'—'});
 /* 2 · proof of origin */
 add('origin','origin','origin',15,15,originOk4(c,a.origin),{got:a.origin,...(X.origin==='none'&&a.origin&&a.origin!=='none'?{why:'originNone',lat:'originNone'}:c.dest!=='jp'?(c.product==='coffee'?{why:'originPolicy',lat:'originPolicy'}:{why:'originIf',lat:'originIf'}):{})});
 /* 3 · review of the third-party drafts: each real difference found (7) and corrected with the right value (4); false alarms cost */
 const flags=Object.keys(a.flags||{}).filter(k=>a.flags[k]),fx=a.fix||{};
 const sh=share4(X.errs.length),fa=flags.filter(k=>!X.errs.includes(k)),room=39-sh.reduce((x,[f,p])=>x+f+p,0);
 /* marking nearly everything is not reviewing (game rule, told in the guide) */
 const noise=fa.length>=4,unseen=[];
 X.errs.forEach((k,n)=>{const [doc,fl]=k.split('.'),found=flags.includes(k),right=found&&fixOk(X.T[doc][fl],fx[k],(c.wrong[doc]||{})[fl],fl),blank=!String(fx[k]??'').trim(),[pf,px]=sh[n],lk=doc==='dex'?'dex_'+fl:'awb_'+fl;
  if((fl==='consignee'||fl==='to')&&!right)unseen.push(k);
  add('review','find:'+k,'review',pf,pf,found&&!noise,{field:k,noise:noise&&found,got:(c.wrong[doc]||{})[fl],want:X.T[doc][fl],src:k==='dex.value'?'dex':undefined,lat:noise&&found?null:lk});
  add('review','fix:'+k,'review',px,px,right&&!noise,{field:k,noise:noise&&right,got:fx[k],want:X.T[doc][fl],lat:!found||(noise&&right)?null:blank?'fixBlank':'fixBad'})});
 const nt=noteTarget(c,a.note,a.elang);
 add('review','note','note',6,6,Object.values(nt.p).every(Boolean),{got:a.note,note:nt.p,about:nt.k});
 const fpts=Math.max(0,room-Math.min(room,fa.length*Math.ceil(room/2)));
 add('review','alarms','alarm',room,room,!!a.sent&&fa.length===0,{partial:a.sent?fpts:0,got:fa});
 /* a repacking nobody noticed is one mistake with many effects: one card instead of five or six */
 const gk=['find:awb.gross','find:dex.gross','fix:awb.gross','fix:dex.gross'];
 if(c.mid&&items.filter(x=>gk.slice(0,2).includes(x.id)&&!x.ok&&!x.noise).length===2){const g=items.filter(x=>(gk.includes(x.id)||x.id==='weights')&&!x.ok),at=items.indexOf(g[0]),sum=k=>g.reduce((n,x)=>n+x[k],0);
  const one={id:'mid',rule:'review',ok:false,pts:sum('pts'),max:sum('max'),src:RULE_SRC4.review,parts:g.map(x=>x.id)};items.splice(at,1,one);for(const x of g.slice(1))items.splice(items.indexOf(x),1)}
 /* a high score with one of these is not excellent work */
 const bad=id=>items.some(x=>x.id===id&&!x.ok),farQ=bad('qtyunit')&&!(q>=X.qty*.5&&q<=X.qty*2),serious=farQ||bad('total')||bad('term')||bad('pay')||unseen.length>0||fa.length>=3;
 const score=Math.round(parts.inv+parts.origin+parts.review);
 const handoff={stage:4,port:c.mode==='air'?'bog':/buenaventura/i.test(c.portName||'')?'bun':'ctg',product:c.product,qty:c.qty,dest:c.dest,destPlace:c.destPlace,buyer:c.buyer,mode:c.mode,ship:c.ship,po:c.po,invNo:numOk?c.invNo:String(a.invNo||'').trim().toUpperCase()||c.invNo,invNoOk:numOk,place:a.place,boxes:qn(a.boxes,'box'),
  inv:{total:t,term:a.term,pay:a.pay,net,gross,pallets:qn(a.pallets,'pal'),hs:a.hs,desc:a.desc},pl:{...c.pl,gross:gw(c)},pi:c.pi,origin:a.origin,originOk:originOk4(c,a.origin),
  docsOk:!miss.has('inv')&&!miss.has('pl'),draftsOk:X.errs.every(k=>flags.includes(k)),falseAlarms:fa.length};
 return {score,max:100,parts,items,miss:[...miss],later:[...later],exp:X,handoff,serious}}

export function perfect4(c){const X=expected4(c),P=PRODUCTS2[c.product];
 return {midOn:!!c.mid,note:noteFor(c,'en'),goods:X.split?X.goods.toFixed(2):'',
  invNo:c.invNo,port:c.destPlace,desc:`${FRESH4(c.product)?'Fresh ':''}${P.name[0].replace(/^Fresh /,'')}, ${c.qty} ${P.box?'boxes':'bags'}`,hs:X.hs,qty:String(X.qty),unit:Math.round(X.unit*100)===X.unit*100?X.unit.toFixed(2):String(X.unit),total:X.total.toFixed(2),term:X.term,place:X.place,pay:X.pay,
  pallets:String(X.pallets),boxes:String(X.boxes),net:String(X.net),gross:String(X.gross),freight:X.split?X.freight.toFixed(2):'',ins:inI(c)?X.ins.toFixed(2):'',origin:X.origin,
  flags:Object.fromEntries(X.errs.map(k=>[k,true])),fix:Object.fromEntries(X.errs.map(k=>{const [d,f]=k.split('.');return [k,X.T[d][f]]})),sent:true}}
export const prOf4=c=>c.product;
