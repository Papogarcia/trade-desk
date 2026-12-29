/* Cadena exportadora · Etapa 2 — el lugar convenido escrito por el estudiante (sin DOM, para usar en pruebas). */
/* the named place is typed, as in a real quote; this reads it: airport or port code or name, the destination, or our plant */
const ALIAS=[[/\broterdam\b/g,'rotterdam'],[/\blondres\b/g,'london'],[/\btokio\b/g,'tokyo'],[/\bamsterdam\b/g,'amsterdam'],[/\bmontreal\b/g,'montreal'],[/\bjokohama\b/g,'yokohama']];
/* other airports and ports of the same cities: never the named place of this case */
const WRONG=/\b(gatwick|lgw|stansted|stn|luton|ltn|haneda|hnd|opa.?locka|opf|fort lauderdale|fll|toronto city|ytz|rotterdam the hague|rtm|eindhoven|ein|kansai|kix|tilbury|southampton|everglades|miami port|antwerp|lcy|london city)\b/;
export function placeParse(c,txt){const t=String(txt||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(!t.trim())return '';let u=t;for(const [re,v] of ALIAS)u=u.replace(re,v);
 if(WRONG.test(u)&&!(WRONG.exec(u)[0]&&c.destPlace.toLowerCase().includes(WRONG.exec(u)[0])))return 'other';
 const D=c.destPlace.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),code=(D.match(/\(([a-z]{3})\)/)||[])[1],city=D.split(/[,(]/)[0].trim();
 /* our plant: «seller's premises» is the usual term; a «facility» or «instalaciones» at the airport or port is not ours */
 const ours=/planta|plant\b|farm|finca|premises/.test(t)||/facility|facilities|instalaciones/.test(t)&&!/airport|aeropuerto|dorado|\bbog\b|cargo|terminal|\bport\b|puerto/.test(t);
 if(/\bbog\b|dorado|bogota/.test(t)&&!ours)return c.mode==='air'?'bog':'other';
 if(ours&&!/airport|aeropuerto|dorado|\bport\b|puerto/.test(t))return 'farm';
 if(/cartagena|\bctg\b/.test(t))return c.mode==='sea'?'ctg':'other';if(/buenaventura|\bbun\b/.test(t))return c.mode==='sea'?'bun':'other';
 /* cargo by air never names a seaport */
 if(c.mode==='air'&&/\b(port|puerto|seaport)\b|portmiami/.test(u))return 'other';
 const words=city.split(/\s+/).filter(w=>w.length>=5&&!/^(port|airport|aeropuerto|puerto)$/.test(w));
 if((code&&new RegExp('\\b'+code+'\\b').test(u))||(city&&u.includes(city))||words.some(w=>u.includes(w)))return 'dest';
 if(ours||/fabrica|factory|warehouse|bodega/.test(t))return 'farm';return 'other'}
