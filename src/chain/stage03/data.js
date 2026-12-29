/* Cadena exportadora · Etapa 3 «Empaque y cadena de frío» — los datos del cargo (coordinador de empaque y calidad).
   Los productos son los mismos de la etapa 2 (un solo envío viaja por la cadena). Aquí se agregan los datos del
   empaque: peso neto por caja, unidades de inspección, estibas, cuartos fríos, pictogramas ISO 780, el plan de
   muestreo MIL-STD-105E (nivel II, normal, simple), las reglas con su fuente y lo que cada error causa después.
   Fuentes y fecha de consulta: docs/cadena/ETAPA-3-EMPAQUE.md. */
import {PRODUCTS2,DESTS2,BUYERS2} from '../stage02/data.js';
export {PRODUCTS2,DESTS2,BUYERS2};
const P2=(en,es)=>[en,es];
export const REVIEWED3='2026-12-28';

/* per product: net kg per box (estimado del juego), inspection unit and units per box, cold chain, handling symbols that apply.
   coffee: the bag measures are an estimate of the game (estimado del juego) so the pallet plan can be done */
export const PACK3={
 rose:{net:8.2,iu:P2('bunch','ramo'),iuPl:P2('bunches','ramos'),per:10,cold:'rose',sym:['temp','up'],defects:'flower'},
 gulupa:{net:2.3,iu:P2('clamshell of 6 fruits','bandeja de 6 frutas'),iuPl:P2('clamshells','bandejas'),per:6,cold:'fruit',sym:['temp','up'],defects:'fruit'},
 physalis:{net:3.0,iu:P2('clamshell','bandeja'),iuPl:P2('clamshells','bandejas'),per:12,cold:'fruit',sym:['temp','up'],defects:'fruit'},
 cosmetic:{net:7.1,iu:P2('gift set','set de regalo'),iuPl:P2('gift sets','sets de regalo'),per:24,cold:null,sym:['fragile','up'],defects:'set'},
 coffee:{net:70,iu:P2('bag','saco'),iuPl:P2('bags','sacos'),per:1,cold:null,sym:['dry','hooks'],defects:'bag',box:[90,60,22]},
 candy:{net:10,iu:P2('carton of 10 kg','cartón de 10 kg'),iuPl:P2('cartons','cartones'),per:1,cold:null,sym:['dry','heat'],defects:'candy'},
 swim:{net:6.8,iu:P2('piece','pieza'),iuPl:P2('pieces','piezas'),per:40,cold:null,sym:['dry'],defects:'swim'}};
/* the other flowers that can arrive from stage 1: same packing family as the rose; per = bunches, stems or trays per box */
for(const k of Object.keys(PRODUCTS2).filter(k=>k.startsWith('fl_'))){const P=PRODUCTS2[k],fresh=!['fl_preserved','fl_roseplant'].includes(k),unitE=P.unit[0].match(/\d+ (\w+)/)[1],unitS=P.unit[1].match(/\d+ (\w+)/)[1];
 PACK3[k]={net:Math.round(P.kg*.86*10)/10,iu:P2(unitE.replace(/s$/,''),unitS.replace(/s$/,'')),iuPl:P2(unitE,unitS),per:P.per,cold:fresh||k==='fl_roseplant'?'rose':null,sym:fresh||k==='fl_roseplant'?['temp','up']:['dry','up'],defects:'flower'}}
export const boxOf=p=>PRODUCTS2[p].box||PACK3[p].box;

/* cold rooms of the packing house: the fruit room and the flower room (fictional plant) */
export const ROOMS3={
 rose:{t:P2('Cold room 1 · flowers','Cuarto frío 1 · flores')},
 fruit:{t:P2('Cold room 2 · fruit','Cuarto frío 2 · frutas')},
 dry:{t:P2('Dry warehouse (ambient)','Bodega seca (ambiente)')}};
/* acceptable set-points (°C) from the sources; null = ambient, no set-point */
export const TEMP3={rose:[0,1],fruitG:[7,10],fruitP:[2,10]};
/* other fresh temperate cut flowers: 0–1 °C like most temperate cut flowers (UC Davis); rose plants 2–8 °C (game estimate) */
export const tempRange=p=>p==='rose'?TEMP3.rose:p==='gulupa'?TEMP3.fruitG:p==='physalis'?TEMP3.fruitP:p==='fl_roseplant'?[2,8]:p.startsWith('fl_')&&p!=='fl_preserved'?[0,1]:null;
export const roomOf=p=>PACK3[p].cold||'dry';

/* ISO 780 handling symbols used in the game. The mapping "which apply to which product" is a criterion of the game
   built from the function of each symbol (temperature limits for perishables, fragile for glass, keep dry for goods
   that absorb moisture, keep away from heat for candy, no hooks for bags, this way up for liquids and upright packs) */
export const SYMS3={
 fragile:{t:P2('Fragile','Frágil'),iso:'ISO 7000-0621'},
 up:{t:P2('This way up','Este lado arriba'),iso:'ISO 7000-0623'},
 dry:{t:P2('Keep dry','Mantener seco'),iso:'ISO 7000-0626'},
 heat:{t:P2('Keep away from heat','Proteger del calor'),iso:'ISO 7000-0624'},
 temp:{t:P2('Temperature limits','Límites de temperatura'),iso:'ISO 7000-0632'},
 hooks:{t:P2('Use no hooks','No usar ganchos'),iso:'ISO 7000-0622'},
 stack:{t:P2('Do not stack','No apilar'),iso:'ISO 7000-2402'}};
export const SYM_ORDER3=['fragile','up','dry','heat','temp','hooks','stack'];

/* pallets: base and height in cm, tare in kg (estimado del juego), price in USD (estimado del juego, varies per case) */
export const PALLETS3={
 wood:{t:P2('Wooden pallet','Estiba de madera'),base:[120,100],h:15,tare:25,needsMark:true},
 ply:{t:P2('Presswood pallet (processed wood)','Estiba de aglomerado (madera procesada)'),base:[120,100],h:14,tare:15,needsMark:false},
 plastic:{t:P2('Plastic pallet','Estiba de plástico'),base:[120,100],h:15,tare:18,needsMark:false}};

/* ISPM 15 mark faults the student must spot */
export const MARK_FAULTS={
 none:P2('Valid mark: IPPC symbol, country code, producer code and treatment code','Marca válida: símbolo CIPF, código de país, código del productor y código del tratamiento'),
 noTreat:P2('The treatment code (HT, MB, DH or SF) is missing','Falta el código del tratamiento (HT, MB, DH o SF)'),
 noCountry:P2('The two-letter ISO country code is missing','Falta el código ISO de dos letras del país'),
 hand:P2('The mark is hand-drawn','La marca está hecha a mano'),
 sticker:P2('The mark is a stick-on label','La marca es una etiqueta adhesiva'),
 badCode:P2('"XT" is not an ISPM 15 treatment code (HT, MB, DH or SF)','«XT» no es un código de tratamiento de la NIMF 15'),
 noMark:P2('There is no ISPM 15 mark at all','No tiene marca NIMF 15')};

/* the sampling plan the game uses: MIL-STD-105E tables I and II-A, general level II, normal, single.
   [lot from, lot to, letter, sample, {AQL: [Ac, Re]}] */
export const PLAN3=[
 [16,25,'C',5,{'1.0':null,'1.5':null,'2.5':[0,1],'4.0':null}],
 [26,50,'D',8,{'1.0':null,'1.5':[0,1],'2.5':null,'4.0':null}],
 [51,90,'E',13,{'1.0':[0,1],'1.5':null,'2.5':null,'4.0':[1,2]}],
 [91,150,'F',20,{'1.0':null,'1.5':null,'2.5':[1,2],'4.0':[2,3]}],
 [151,280,'G',32,{'1.0':null,'1.5':[1,2],'2.5':[2,3],'4.0':[3,4]}],
 [281,500,'H',50,{'1.0':[1,2],'1.5':[2,3],'2.5':[3,4],'4.0':[5,6]}],
 [501,1200,'J',80,{'1.0':[2,3],'1.5':[3,4],'2.5':[5,6],'4.0':[7,8]}],
 [1201,3200,'K',125,{'1.0':[3,4],'1.5':[5,6],'2.5':[7,8],'4.0':[10,11]}],
 [3201,10000,'L',200,{'1.0':[5,6],'1.5':[7,8],'2.5':[10,11],'4.0':[14,15]}]];
export const AQLS3=['1.0','1.5','2.5','4.0'];
/* letter G with AQL 1.0 is an arrow in table II-A (the plan moves to another sample size): the game never asks for it */
/* lots under 16 units are inspected completely, zero defects accepted (game estimate: the plan table starts at 16) */
export const SMALL3=15;
export function planFor(lot,aql){if(lot>=1&&lot<=SMALL3)return {letter:'T',n:lot,ac:0,re:1};const r=PLAN3.find(p=>lot>=p[0]&&lot<=p[1]);if(!r||!r[4][aql])return null;const [ac,re]=r[4][aql];return {letter:r[2],n:r[3],ac,re}}

/* defects found by the inspector, by product family: major ones make the unit defective, minor ones do not
   (the buyer's AQL is for major defects) */
export const DEFECTS3={
 flower:{maj:[P2('Botrytis spots on petals','Manchas de botrytis en pétalos'),P2('Broken stem','Tallo partido'),P2('Bent neck','Cuello doblado')],min:[P2('Stem 2 cm shorter than spec','Tallo 2 cm más corto'),P2('One guard petal bruised','Un pétalo de guarda maltratado')]},
 fruit:{maj:[P2('Mould','Moho'),P2('Split fruit','Fruta rajada'),P2('Fruit soft and leaking','Fruta blanda con escurrido')],min:[P2('Slight colour difference','Leve diferencia de color'),P2('Small scar on the skin','Pequeña cicatriz en la cáscara')]},
 set:{maj:[P2('Broken soap bar','Jabón partido'),P2('Soap softened or melted','Jabón ablandado o derretido'),P2('Missing item in the set','Falta un producto del set')],min:[P2('Ribbon slightly loose','Cinta un poco suelta'),P2('Small crease on the gift box','Pequeño doblez en la caja de regalo')]},
 bag:{maj:[P2('Torn bag, beans spilling','Saco roto con pérdida de grano'),P2('Wet or mouldy bag','Saco mojado o con moho'),P2('Weight under 69 kg','Peso menor a 69 kg')],min:[P2('Stencil slightly smudged','Marca del saco un poco corrida'),P2('Loose thread at the seam','Hilo suelto en la costura')]},
 candy:{maj:[P2('Torn bag','Bolsa rota'),P2('Candies stuck together (heat)','Caramelos pegados (calor)'),P2('Wrong flavour in the bag','Sabor equivocado en la bolsa')],min:[P2('Label slightly crooked','Etiqueta un poco torcida'),P2('Lot code faint but readable','Código de lote tenue pero legible')]},
 swim:{maj:[P2('Open seam','Costura abierta'),P2('Wrong size label','Talla equivocada en la etiqueta'),P2('Stain on the fabric','Mancha en la tela')],min:[P2('Loose thread','Hilo suelto'),P2('Hang tag slightly bent','Etiqueta colgante un poco doblada')]}};

/* forwarder instruction: maximum pallet height including the pallet (case data) */
export const MAXH3={air:[150,160],sea:[200,220]};

/* company policy (estimado del juego): among the pallets that comply, choose the cheapest */
export const POLICY3={cheapest:true};

/* the rules with their source */
export const RULE3={
 layer:P2('Boxes per layer: try both orientations of the box on the pallet base and keep the larger count.','Cajas por cama: prueba las dos orientaciones de la caja sobre la base y quédate con la que da más.'),
 layers:P2('Layers = (maximum height − pallet height) ÷ box height, rounded down. A pallet above the forwarder\'s maximum is refused.','Camas = (altura máxima − alto de la estiba) ÷ alto de la caja, redondeado hacia abajo. Una estiba más alta que la máxima del agente se rechaza.'),
 pallets:P2('Pallets = boxes ÷ boxes per pallet, rounded up. Gross weight per full pallet = boxes × gross kg + pallet tare.','Estibas = cajas ÷ cajas por estiba, redondeado hacia arriba. Peso bruto de una estiba llena = cajas × kg brutos + tara de la estiba.'),
 ispm:P2('Wood packaging in international trade must be treated and carry the ISPM 15 mark: IPPC symbol, ISO country code, producer code and the treatment code (HT, MB, DH or SF), not hand-drawn, not a label. Processed wood and plastic are outside ISPM 15.','El embalaje de madera en comercio internacional debe ir tratado y con la marca NIMF 15: símbolo CIPF, código ISO del país, código del productor y el código del tratamiento (HT, MB, DH o SF), no hecha a mano ni en etiqueta. La madera procesada y el plástico quedan fuera de la NIMF 15.'),
 cheap:P2('Company policy: among the pallets that comply, buy the cheapest.','Política de la empresa: entre las estibas que cumplen, compra la más barata.'),
 origin:P2('For the United States the country of origin must appear in English, legibly and indelibly (19 CFR 134.11, 134.41); unmarked goods pay 10 % extra duty (19 CFR 134.2).','Para Estados Unidos el país de origen debe ir en inglés, legible e indeleble (19 CFR 134.11 y 134.41); sin marca se paga un arancel adicional de 10 % (19 CFR 134.2).'),
 marks:P2('Shipping marks: buyer\'s mark, destination, order number, package number, gross and net weight in kg, dimensions in cm, origin. Do not write what is inside.','Rótulo: marca del comprador, destino, número de pedido, número de bulto, pesos bruto y neto en kg, medidas en cm y origen. No escribas qué hay adentro.'),
 syms:P2('Use only the ISO 780 handling symbols that apply to the goods.','Usa solo los pictogramas ISO 780 que aplican a la mercancía.'),
 temp:P2('Store roses dry at 0–1 °C; partially ripe passion fruit at 7–10 °C; cape gooseberry refrigerated (the game accepts 2–10 °C). Non-perishables go at ambient temperature.','Rosa en seco a 0–1 °C; gulupa parcialmente madura a 7–10 °C; uchuva refrigerada (el juego acepta 2–10 °C). Lo no perecedero va a temperatura ambiente.'),
 eth:P2('Passion fruit is among the highest ethylene producers and some roses are ethylene-sensitive: do not store them together.','La gulupa es de las frutas que más etileno producen y algunas rosas son sensibles al etileno: no se guardan juntas.'),
 logger:P2('Company policy: a perishable load travels with a temperature logger so the cold chain can be proved.','Política de la empresa: una carga perecedera viaja con registrador de temperatura para poder demostrar la cadena de frío.'),
 aql:P2('Sampling by attributes (level II, normal, single): the lot size gives the code letter and sample size; the AQL gives Ac and Re. Defective units ≤ Ac: accept. ≥ Re: reject. Count defective units, not defects; minor defects do not count against a major-defect AQL.','Muestreo por atributos (nivel II, normal, simple): el tamaño del lote da la letra y la muestra; el AQL da Ac y Re. Unidades defectuosas ≤ Ac: se acepta. ≥ Re: se rechaza. Se cuentan unidades defectuosas, no defectos; los defectos menores no cuentan contra un AQL de defectos mayores.')};
export const WHY3={
 layer:P2('A badly oriented box wastes space: more pallets, more freight.','Una caja mal orientada desperdicia espacio: más estibas y más flete.'),
 layers:P2('The aircraft or container has a height limit; an over-height pallet is rebuilt at the terminal.','El avión o el contenedor tienen un límite de altura; una estiba muy alta se rehace en la terminal.'),
 layersLow:P2('More layers fit under the maximum height: with fewer you pay for more pallets and more freight than needed.','Cabían más camas bajo la altura máxima: con menos pagas más estibas y más flete de lo necesario.'),
 pallets:P2('Documents and the booking are made with these numbers.','Los documentos y la reserva se hacen con estos números.'),
 ispm:P2('Untreated wood can carry pests across borders; without the mark the importing country can treat, destroy or send it back.','La madera sin tratar puede llevar plagas; sin la marca el país importador puede tratarla, destruirla o devolverla.'),
 cheap:P2('Packing is a cost of the sale: paying more than needed eats the margin.','El empaque es un costo de la venta: pagar de más se come el margen.'),
 origin:P2('Customs looks for the origin on the package; without it the goods are held or pay extra.','La aduana busca el origen en el bulto; sin él la mercancía se retiene o paga de más.'),
 marks:P2('Whoever handles the cargo identifies it by the marks; writing the contents invites theft.','Quien maneja la carga la identifica por el rótulo; escribir el contenido invita al robo.'),
 /* one reason per item of the marks, the cold room, the inspection and the list */
 pkgs:P2('With «1 of N» on every box, whoever receives the cargo knows at once if a box is missing.','Con «1 de N» en cada caja, quien recibe la carga sabe de inmediato si falta un bulto.'),
 boxW:P2('The terminal compares the weights printed on the boxes with the scale and with the documents.','La terminal compara los pesos impresos en las cajas con la báscula y con los documentos.'),
 dims:P2('With the dimensions the carrier works out the space and the volumetric weight without opening or measuring the boxes.','Con las medidas el transportista calcula el espacio y el peso volumétrico sin abrir ni medir las cajas.'),
 dest:P2('Whoever moves the cargo reads the destination on the box: with another place, the box takes another route.','Quien mueve la carga lee el destino en la caja: con otro lugar, la caja toma otra ruta.'),
 ids:P2('The mark and the order number tell the buyer whose box it is and which order it belongs to.','La marca y el número de pedido le dicen al comprador de quién es la caja y a qué pedido pertenece.'),
 contents:P2('Whoever handles the cargo identifies it by the marks; writing the contents invites theft.','Quien maneja la carga la identifica por el rótulo; escribir el contenido invita al robo.'),
 originAny:P2('The buyer asked for the country of origin on every box: a city or a region is not a country.','El comprador pidió el país de origen en cada caja: una ciudad o una región no es un país.'),
 warmRoom:P2('The dry warehouse has no refrigeration: a perishable loses shelf life there from the first hour.','La bodega seca no tiene refrigeración: un perecedero pierde vida útil allí desde la primera hora.'),
 coldRoom:P2('Each cold room is kept at the temperature and with the products of its group: in another room the goods share a range that is not theirs.','Cada cuarto frío se mantiene a la temperatura y con los productos de su grupo: en otro cuarto la mercancía queda en un rango que no es el suyo.'),
 dryRoom:P2('Dry goods do not need cold: a cold room costs more and, when they leave it, moisture condenses on the boxes.','La mercancía seca no necesita frío: el cuarto frío cuesta más y, al salir, la humedad se condensa en las cajas.'),
 ambient:P2('The dry warehouse has no thermostat: its goods stay at ambient, 15 to 25 °C (game estimate). There is no colder or warmer figure to set.','La bodega seca no tiene termostato: su mercancía queda a temperatura ambiente, de 15 a 25 °C (estimado del juego). No hay una cifra más fría o más caliente para fijar.'),
 aqlTable:P2('The table fixes the sample and the limits: with other numbers the result cannot be defended before the buyer.','La tabla fija la muestra y los límites: con otros números el resultado no se puede defender ante el comprador.'),
 aqlCount:P2('The limits Ac and Re are in defective units: counting findings, or minor ones, changes the decision.','Los límites Ac y Re están en unidades defectuosas: contar hallazgos, o los menores, cambia la decisión.'),
 aqlMail:P2('The buyer decides with your reply: it must say what the inspection record says.','El comprador decide con tu respuesta: debe decir lo mismo que el registro de inspección.'),
 listWhy:P2('Documents and booking copy the packing list, and the terminal checks it against the real cargo.','Documentos y reserva copian la lista de empaque, y la terminal la compara con la carga real.'),
 syms:P2('A symbol that does not apply confuses the handler and the ones that apply get ignored.','Un símbolo que no aplica confunde al operario y los que aplican se ignoran.'),
 temp:P2('Too warm shortens shelf life; too cold causes chilling injury in tropical fruit.','Muy caliente acorta la vida útil; muy frío causa daño por frío en fruta tropical.'),
 eth:P2('Ethylene from ripening fruit makes sensitive flowers wilt and drop petals.','El etileno de la fruta que madura marchita las flores sensibles.'),
 logger:P2('Without the record a claim for a warm load cannot be proved.','Sin el registro no se puede probar un reclamo por carga caliente.'),
 aql:P2('The buyer agreed to an AQL; releasing a bad lot brings a claim and holding a good one loses the booking.','El comprador pactó un AQL; despachar un lote malo trae reclamo y retener uno bueno pierde la reserva.')};
export const SRC3={
 ispm:P2('IPPC/FAO, ISPM 15 and its explanatory guide (2017), sections 3, 5.1, 6.2, 7.1 and 8; ICA (Colombia), Resolution 38438 of 2018. ippc.int — consulted 28 Dec. 2026','CIPF/FAO, NIMF 15 y su guía explicativa (2017), secciones 3, 5.1, 6.2, 7.1 y 8; ICA, Resolución 38438 de 2018. ippc.int — consultado el 28 dic. 2026'),
 marks:P2('U.S. Commercial Service, A Basic Guide to Exporting: «Packing» and «Labeling». export.gov — consulted 28 Dec. 2026','U.S. Commercial Service, A Basic Guide to Exporting: «Packing» y «Labeling». export.gov — consultado el 28 dic. 2026'),
 iso780:P2('ISO 780:2015, Graphical symbols for handling and storage of packages. iso.org — consulted 28 Dec. 2026','ISO 780:2015, símbolos gráficos para manejo y almacenamiento de bultos. iso.org — consultado el 28 dic. 2026'),
 cfr:P2('19 CFR 134.2, 134.11 and 134.41 (country of origin marking). ecfr.gov — consulted 28 Dec. 2026','19 CFR 134.2, 134.11 y 134.41 (marcado del país de origen). ecfr.gov — consultado el 28 dic. 2026'),
 rose:P2('UC Davis Postharvest Center, «Rose»: store dry at 0–1 °C; some cultivars are ethylene sensitive. postharvest.ucdavis.edu — consulted 28 Dec. 2026','UC Davis Postharvest Center, «Rose»: guardar en seco a 0–1 °C; algunos cultivares son sensibles al etileno. postharvest.ucdavis.edu — consultado el 28 dic. 2026'),
 passion:P2('UC Davis Postharvest Center, «Passion Fruit» (A. Kader): 7–10 °C partially ripe, 90–95% RH; among the highest ethylene producers. postharvest.ucdavis.edu — consulted 28 Dec. 2026','UC Davis Postharvest Center, «Passion Fruit» (A. Kader): 7–10 °C parcialmente madura, 90–95 % HR; de los mayores productores de etileno. postharvest.ucdavis.edu — consultado el 28 dic. 2026'),
 physalis:P2('Balaguera-López et al. (2015), Agronomía Colombiana 33(3) (2 and 6 °C); García-Muñoz and Tarazona (2024), AIMS Agriculture and Food 9(3) (10 °C). Game range 2–10 °C based on these studies — consulted 28 Dec. 2026','Balaguera-López et al. (2015), Agronomía Colombiana 33(3) (2 y 6 °C); García-Muñoz y Tarazona (2024), AIMS Agriculture and Food 9(3) (10 °C). Rango del juego 2–10 °C basado en esos estudios — consultado el 28 dic. 2026'),
 temperate:P2('UC Davis Postharvest Center: most temperate cut flowers are stored at 0–1 °C (note in «Bouvardia»). postharvest.ucdavis.edu — consulted 28 Dec. 2026','UC Davis Postharvest Center: la mayoría de las flores de corte de clima templado se guardan a 0–1 °C (nota en «Bouvardia»). postharvest.ucdavis.edu — consultado el 28 dic. 2026'),
 compat:P2('UC Davis Postharvest Center, Compatibility chart for short-term transport or storage (ethylene below 1 ppm; keep producers and sensitive products apart) — consulted 28 Dec. 2026','UC Davis Postharvest Center, tabla de compatibilidad para transporte o almacenamiento corto (etileno bajo 1 ppm; separar productores y sensibles) — consultado el 28 dic. 2026'),
 aql:P2('U.S. DoD, MIL-STD-105E (1989): 3.1, 4.9.1, 4.10.1.1, tables I and II-A (numbers kept in ANSI/ASQ Z1.4 and ISO 2859-1). Values pending validation by a quality expert — consulted 28 Dec. 2026','U.S. DoD, MIL-STD-105E (1989): 3.1, 4.9.1, 4.10.1.1, tablas I y II-A (números conservados en ANSI/ASQ Z1.4 e ISO 2859-1). Valores pendientes de validación por un experto en calidad — consultado el 28 dic. 2026'),
 policy:P2('Ruta Andina Export internal policy: packing purchases and temperature loggers (fictional company; game estimate)','Política interna de Ruta Andina Export: compras de empaque y registradores de temperatura (empresa ficticia; estimado del juego)'),
 gameT:P2('Game estimate (estimado del juego), no source (pending validation): rose plants at 2–8 °C; preserved flowers and dry goods (sets, coffee, candy, swimwear) at ambient temperature in the dry warehouse','Dato estimado del juego, sin fuente (pendiente de validación): plantas de rosa a 2–8 °C; flores preservadas y mercancía seca (sets, café, caramelos, ropa de baño) a temperatura ambiente en la bodega seca'),
 plan:P2('The forwarder\'s instruction in the case and the arithmetic of the pallet plan (pallet tares: game estimate)','La instrucción del agente de carga del caso y la aritmética del plan de estiba (taras de estiba: estimado del juego)'),
 job:P2('Real job offers in Colombia (elempleo, computrabajo, magneto365) — consulted 28 Dec. 2026','Ofertas de empleo reales en Colombia (elempleo, computrabajo, magneto365) — consultado el 28 dic. 2026')};
export const RULE_SRC3={layer:'plan',layers:'plan',pallets:'plan',ispm:'ispm',cheap:'policy',origin:'cfr',marks:'marks',syms:'iso780',temp:'rose',eth:'compat',logger:'policy',aql:'aql'};
/* temperature source depends on the product */
export const tempSrc=p=>p==='rose'?'rose':p==='gulupa'?'passion':p==='physalis'?'physalis':p==='fl_roseplant'||p==='fl_preserved'?'gameT':p.startsWith('fl_')?'temperate':'gameT';

/* what each mistake causes later in the chain (stage number) */
export const LATER3={
 height:{st:7,t:P2('The airline or terminal refuses the over-height pallet: it is rebuilt and misses the departure.','La aerolínea o la terminal rechaza la estiba muy alta: se rehace y pierde la salida.')},
 count:{st:5,t:P2('The booking is made for the wrong number of pallets or kilos: extra charges or cargo left behind.','La reserva se hace con estibas o kilos equivocados: cobros extra o carga que se queda.')},
 weight:{st:4,t:P2('The packing list does not match the invoice and the scale at the airport.','La lista de empaque no cuadra con la factura ni con la báscula del aeropuerto.')},
 ispm:{st:9,t:P2('At destination the wood pallet without a valid ISPM 15 mark is treated, destroyed or returned at our cost.','En destino la estiba de madera sin marca NIMF 15 válida se trata, se destruye o se devuelve a nuestro costo.')},
 cost:{st:8,t:P2('The pallet cost more than needed: less margin when the sale is collected.','La estiba costó más de lo necesario: menos margen al cobrar la venta.')},
 origin:{st:9,t:P2('US customs charges 10 % extra duty on goods not marked with the country of origin in English.','La aduana de EE. UU. cobra 10 % adicional a la mercancía sin el país de origen en inglés.')},
 marks:{st:7,t:P2('Incomplete marks: the cargo is misplaced or delayed at the terminal.','Rótulo incompleto: la carga se pierde o se demora en la terminal.')},
 dest:{st:7,t:P2('Another destination on the boxes: the terminal separates them from the shipment until someone clears it up.','Otro destino en las cajas: la terminal las separa del envío hasta que alguien lo aclare.')},
 boxDims:{st:7,t:P2('The dimensions printed on the boxes are not the real ones: the terminal measures the cargo again.','Las medidas impresas en las cajas no son las reales: la terminal vuelve a medir la carga.')},
 noOrigin:{st:7,t:P2('The boxes do not carry the country of origin the buyer asked for: they are relabelled at the terminal.','Las cajas no llevan el país de origen que pidió el comprador: se vuelven a rotular en la terminal.')},
 contents:{st:7,t:P2('The box says what is inside: more risk of theft while it waits at the terminal.','La caja dice qué lleva adentro: más riesgo de robo mientras espera en la terminal.')},
 syms:{st:7,t:P2('Wrong handling symbols: boxes turned, stacked or left in the rain.','Pictogramas equivocados: cajas volteadas, apiladas o mojadas.')},
 temp:{st:9,t:P2('The goods arrive with cold or heat damage and the buyer files a claim.','La mercancía llega con daño por frío o por calor y el comprador reclama.')},
 eth:{st:9,t:P2('Flowers stored with passion fruit arrive wilted by ethylene.','Las flores guardadas con gulupa llegan marchitas por el etileno.')},
 logger:{st:9,t:P2('Without the temperature record the claim cannot be proved.','Sin el registro de temperatura no se puede probar el reclamo.')},
 badLot:{st:9,t:P2('A lot over the rejection number reaches the buyer: quality claim.','Un lote sobre el número de rechazo llega al comprador: reclamo de calidad.')},
 goodLot:{st:5,t:P2('A lot that complied was held: a second inspection is paid and the shipment loses time.','Se retuvo un lote que cumplía: se paga otra inspección y el envío pierde tiempo.')},
 dry:{st:9,t:P2('Dry goods stored in the wrong conditions reach the buyer with condensation or heat damage.','La mercancía seca guardada en malas condiciones llega al comprador con condensación o daño por calor.')},
 boxWeight:{st:7,t:P2('The weights printed on the boxes do not match the scale: the terminal weighs the cargo again.','Los pesos impresos en las cajas no cuadran con la báscula: la terminal vuelve a pesar la carga.')},
 sampling:{st:9,t:P2('The inspection record does not match the sampling plan: if the buyer claims, we cannot defend the result.','El registro de inspección no cuadra con el plan de muestreo: si el comprador reclama, no podemos defender el resultado.')},
 badMail:{st:9,t:P2('The buyer was told a result or an action that is not the real one: dispute when the goods arrive.','Al comprador se le informó un resultado o una acción que no es la real: disputa cuando llegue la mercancía.')},
 figures:{st:8,t:P2('The inspection figures sent to the buyer do not match the record: the buyer holds the payment until it is explained.','Las cifras de inspección enviadas al comprador no cuadran con el registro: el comprador retiene el pago hasta que se expliquen.')}};
