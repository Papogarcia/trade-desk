/* Cadena exportadora · Etapa 2 — el lugar convenido escrito por el estudiante (sin DOM, para usar en pruebas). */
/* the named place is typed, as in a real quote; this reads it: airport or port code or name, the destination, or our plant */
const ALIAS=[[/\broterdam\b/g,'rotterdam'],[/\blondres\b/g,'london'],[/\btokio\b/g,'tokyo'],[/\bamsterdam\b/g,'amsterdam'],[/\bmontreal\b/g,'montreal'],[/\bjokohama\b/g,'yokohama']];
/* other airports and ports of the same cities: never the named place of this case */
const WRONG=/\b(gatwick|lgw|stansted|stn|luton|ltn|haneda|hnd|opa.?locka|opf|fort lauderdale|fll|toronto city|ytz|rotterdam the hague|rtm|eindhoven|ein|kansai|kix|tilbury|southampton|everglades|miami port|antwerp|lcy|london city)\b/;
/* places that share a name with the city but are somewhere else, or another part of it */
const ELSEWHERE=/\blondon\b.*\b(ontario|canada|kentucky)\b|\b(new|east) london\b|londonderry|london bridge|miami beach|tokyo bay|toronto island|billy bishop|\bmiami\b.*\b(oklahoma|ohio|arizona|queensland)\b|\bmiami,? (ok|oh|az)\b|\btoronto\b.*\bohio\b|\b(amsterdam|rotterdam),? (new york|ny)\b|\bbogota,? (new jersey|nj)\b|cartagena\b.*\b(spain|espana|murcia)\b/;
/* our own plant said in full («our premises», «seller's plant», «planta del vendedor»); a building of the buyer, of the
   customer or of a carrier is never ours */
const SITE='(?:planta|plant|farm|finca|premises|facility|facilities|instalaciones|warehouse|bodega|factory|fabrica|cultivo|packing ?house|sede)';
const OWN=new RegExp(`\\b(?:our|nuestr[oa]s?|seller'?s?|exporter'?s?)(?: own)? (?:[a-z]+ )?${SITE}\\b|\\b${SITE}(?: [a-z]+)? del (?:vendedor|exportador)\\b`);
const THEIRS=/\b(buyer|customer|client|consignee|importer|forwarder|carrier|airline|your|comprador|cliente|consignatario|importador|agente|transportista|aerolinea|naviera|su|sus)(?:'?s)?\b/;
const OWN_THEIRS=/\b(?:our|nuestr[oa]s?) (?:buyer|customer|client|forwarder|carrier|comprador|cliente|agente|transportista)/;
/* a place that is denied («no es Miami», «cualquier lugar menos Miami») names none */
const DENY=/^no [a-z]|\bno (?:es|sea|en|a|va)\b|\b(?:not|menos|excepto|salvo|except|nunca|never)\b|\b(?:other than|anywhere but|anything but|distinto de|diferente de|que no)\b/;
export function placeParse(c,txt){const t=String(txt||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘´`]/g,"'");if(!t.trim())return '';let u=t;for(const [re,v] of ALIAS)u=u.replace(re,v);
 if(DENY.test(t))return 'other';
 /* Fort Lauderdale is the city of Port Everglades: with the port itself named, the place is right */
 if(c.mode==='sea'&&/everglades/i.test(c.destPlace)&&/everglades/.test(u))u=u.replace(/fort lauderdale/g,'');
 if(WRONG.test(u)&&!(WRONG.exec(u)[0]&&c.destPlace.toLowerCase().includes(WRONG.exec(u)[0])))return 'other';
 if(ELSEWHERE.test(u))return 'other';
 const D=c.destPlace.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),code=(D.match(/\(([a-z]{3})\)/)||[])[1],city=D.split(/[,(]/)[0].trim();
 const site=new RegExp(`\\b${SITE}\\b`).test(t),hub=/airport|aeropuerto|dorado|\bbog\b|\bport\b|puerto|terminal/.test(t),theirs=THEIRS.test(t)&&(!OWN.test(t)||OWN_THEIRS.test(t));
 /* a building of the other party, with no airport or port named, is not a place of this quote */
 if(theirs&&site&&!hub)return 'other';
 /* cargo by sea never names an airport */
 if(c.mode==='sea'&&/airport|aeropuerto|\b(yul|trudeau|ams|schiphol)\b/.test(u))return 'other';
 /* our plant: «seller's premises» is the usual term; a «facility» or «instalaciones» at the airport or port is not ours */
 const ours=!theirs&&(/planta|plant\b|farm|finca|premises|cultivo|packing ?house/.test(t)||/facility|facilities|instalaciones/.test(t)&&!/airport|aeropuerto|dorado|\bbog\b|cargo|terminal|\bport\b|puerto/.test(t));
 if(/\bbog\b|dorado|bogota/.test(t)&&!ours)return c.mode==='air'&&!/\b(port|puerto|seaport)\b/.test(t)?'bog':'other';
 if(ours&&!/airport|aeropuerto|dorado|\bport\b|puerto/.test(t))return 'farm';
 if(/cartagena|\bctg\b/.test(t))return c.mode==='sea'?'ctg':'other';if(/buenaventura|\bbun\b/.test(t))return c.mode==='sea'?'bun':'other';
 /* cargo by air never names a seaport */
 if(c.mode==='air'&&/\b(port|puerto|seaport)\b|portmiami/.test(u))return 'other';
 if(code==='yyz'&&/\bpearson\b/.test(u))return 'dest';
 const words=city.split(/\s+/).filter(w=>w.length>=5&&!/^(port|airport|aeropuerto|puerto)$/.test(w));
 if((code&&new RegExp('\\b'+code+'\\b').test(u))||(city&&u.includes(city))||words.some(w=>u.includes(w)))return 'dest';
 if(!theirs&&(ours||/fabrica|factory|warehouse|bodega|nuestra sede/.test(t)))return 'farm';return 'other'}
