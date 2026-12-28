/* Pronunciación del inglés de comercio exterior, para la voz del dispositivo y para generar los audios.
   Convierte siglas, Incoterms, cantidades, monedas, medidas y temperaturas en palabras que se leen bien. */
const LETTERS={AWB:'A W B',DEX:'D E X',HS:'H S',DIAN:'DIAN',ICA:'I C A',ULD:'U L D',ETA:'E T A',ETD:'E T D',PO:'P O',BOG:'B O G',MIA:'M I A',LAX:'L A X',JFK:'J F K',MAD:'M A D',AMS:'A M S'};
const INCOTERMS=['EXW','FCA','FAS','FOB','CFR','CIF','CPT','CIP','DAP','DPU','DDP'];
const num=s=>Number(String(s).replace(/,/g,''));
function money(amount,word){const n=num(amount);if(!isFinite(n))return amount+' '+word;const whole=Math.floor(n),cents=Math.round((n-whole)*100);
 return `${whole.toLocaleString('en-US')} ${word}${cents?` and ${cents} cents`:''}`}
export function pronounce(text){let t=String(text);
 t=t.replace(/USD\s?\$?\s?([\d,]+(?:\.\d+)?)/g,(_,a)=>money(a,'dollars')).replace(/US\$\s?([\d,]+(?:\.\d+)?)/g,(_,a)=>money(a,'dollars'))
  .replace(/COP\s?\$?\s?([\d.,]+)/g,(_,a)=>a.replace(/\./g,'')+' Colombian pesos').replace(/\$\s?([\d,]+(?:\.\d+)?)/g,(_,a)=>money(a,'dollars'))
  .replace(/(-?\d+(?:\.\d+)?)\s?(?:–|-|to)\s?(-?\d+(?:\.\d+)?)\s?°\s?C\b/g,'$1 to $2 degrees Celsius').replace(/(-?\d+(?:\.\d+)?)\s?°\s?C\b/g,'$1 degrees Celsius').replace(/°C/g,' degrees Celsius')
  .replace(/(\d)\s?x\s?(\d)/g,'$1 by $2').replace(/(\d)\s?cm\b/g,'$1 centimeters').replace(/\/\s?kg\b/g,' per kilo').replace(/(\d)\s?kg\b/g,'$1 kilos').replace(/(\d)\s?m³/g,'$1 cubic meters')
  .replace(/\bNo\.\s?(\d)/g,'number $1').replace(/\bpcs\b/g,'pieces').replace(/\be\.g\./g,'for example');
 for(const [k,v] of Object.entries(LETTERS))t=t.replace(new RegExp(`\\b${k}\\b`,'g'),v);
 for(const k of INCOTERMS)t=t.replace(new RegExp(`\\b${k}\\b`,'g'),k.split('').join(' '));
 return t.replace(/\s*–\s*/g,', ').replace(/\s+/g,' ').trim()}
/* splits a text into sentences, keeping the punctuation */
/* A sentence ends at . ! or ? followed by a space and a capital, a digit or a quote, or at the end; not
   inside a number (0.80), an abbreviation (S.A.S., e.g., No. 4) or a short code. Line breaks also end one. */
const ABBR=/(?:\b[A-Za-z]|\be\.g|\bi\.e|\bNo|\bMr|\bMrs|\bMs|\bDr|\bvs|\betc|\bInc|\bLtd|\bCo)\.$/;
export const sentences=t=>{const out=[];for(const line of String(t).split(/\n+/)){let cur='';const re=/[.!?]+["”]?(?=\s+["“(]?[A-Z0-9¿¡]|\s*$)/g;let last=0,m;
  while((m=re.exec(line))){const end=m.index+m[0].length,piece=line.slice(last,end);if(ABBR.test(line.slice(0,m.index+1))&&end<line.length){continue}cur+=piece;out.push(cur.trim());cur='';last=end}
  const rest=line.slice(last).trim();if(rest||cur.trim())out.push((cur+line.slice(last)).trim())}
 return out.filter(Boolean)};
/* stable id for a (character, sentence) pair: FNV-1a 32 bits; the generator script uses the same function */
export function voiceId(who,text){let h=0x811c9dc5;const s=who+'|'+text;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')}
/* removes the player's name from a sentence ("Welcome, Ana." → "Welcome."), so lines that greet the player
   can use a recorded audio; the catalog does the same with "{name}" */
export function stripName(text,name){if(!name)return String(text);const n=String(name).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return String(text).replace(new RegExp(`,\\s*${n}(?=[\\s.,!?])`,'g'),'').replace(new RegExp(`(^|[.!?]\\s+)${n},\\s*(\\w)`,'g'),(m,a,b)=>a+b.toUpperCase()).replace(new RegExp(`\\s${n}(?=[.!?])`,'g'),'').replace(/\s+/g,' ').trim()}
