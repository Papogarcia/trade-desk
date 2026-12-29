/* Cadena exportadora · Etapa 0 — lecciones, conceptos, pistas y correo de Juan. Mismo formato que la etapa 1:
   textos [inglés, español], frase para escuchar, una pregunta con su porqué, términos del glosario y la fuente. */
import {MARKETS00,GOALS00} from './data.js';
const P2=(en,es)=>[en,es];

export const LESSONS00=[
 {t:['Your new job: is the company ready?','Tu nuevo trabajo: ¿está lista la empresa?'],sub:['Market intelligence analyst at an export company','Analista de inteligencia de mercados en una empresa exportadora'],
  body:[['You are the new <b>Market Intelligence Analyst</b> at Ruta Andina Export, a flower farm in Facatativá that has always sold through third parties. The board wants to export directly. Before anyone registers, classifies or negotiates, someone must answer two questions: <b>is the company ready?</b> and <b>to which market?</b>',
         'ProColombia puts this first in its export route: identify the company\'s <b>export potential</b>. The first rule is about volume: offer only what you can produce <b>stably and continuously</b>, every week.',
         'The math is simple: <b>free capacity = stable weekly production × (100% − % already committed)</b>. If it does not reach the importer\'s weekly program, the answer is <b>not yet</b>.'],
        ['Eres el nuevo <b>analista de inteligencia de mercados</b> de Ruta Andina Export, una finca de flores de Facatativá que siempre ha vendido a través de terceros. La junta quiere exportar directamente. Antes de registrar, clasificar o negociar, alguien debe responder dos preguntas: <b>¿está lista la empresa?</b> y <b>¿a qué mercado?</b>',
         'ProColombia pone esto primero en su ruta exportadora: identificar el <b>potencial exportador</b> de la empresa. La primera regla es de volumen: se ofrece solo lo que se puede producir <b>de forma estable y continua</b>, cada semana.',
         'La cuenta es sencilla: <b>capacidad libre = producción semanal estable × (100 % − % ya comprometido)</b>. Si no alcanza el programa semanal del importador, la respuesta es <b>todavía no</b>.']],
  phrase:'We only offer what we can produce stably, every week.',
  q:['The farm produces 150,000 stems a week and 80% is already committed. Importers ask for 40,000 stems a week. Can it supply them?','La finca produce 150.000 tallos por semana y el 80 % ya está comprometido. Los importadores piden 40.000 tallos por semana. ¿Puede abastecerlos?'],
  opts:[['No: only 30,000 stems are free','Yes: it produces 150,000 stems','Yes: 80% is free'],['No: solo quedan 30.000 tallos libres','Sí: produce 150.000 tallos','Sí: el 80 % está libre']],a:0,
  why:['150,000 × 20% = 30,000 free stems, less than the 40,000 asked. Promising more than you produce stably loses the client.','150.000 × 20 % = 30.000 tallos libres, menos que los 40.000 pedidos. Prometer más de lo que se produce de forma estable hace perder el cliente.'],
  terms:['export potential','free capacity','weekly program'],src:'potential'},
 {t:['The SWOT matrix (DOFA)','La matriz DOFA'],sub:['Inside the company, and outside it','Dentro de la empresa y fuera de ella'],
  body:[['A <b>SWOT</b> matrix (in Spanish, <b>DOFA</b>) sorts what you know into four boxes. <b>Strengths</b> and <b>weaknesses</b> are <b>internal</b>: production, team, costs, clients, certifications. <b>Opportunities</b> and <b>threats</b> are <b>external</b>: tariffs, trade agreements, competitors, the exchange rate.',
         'The most common mistake is to call something good that happens outside the company a strength. A 0% tariff in Canada is great news, but the company did nothing to get it: it is an <b>opportunity</b>.',
         'Colombian export plans pair the SWOT with two profiles: <b>PCI</b> (internal capacity) and <b>POAM</b> (opportunities and threats of the environment). It is a planning tool, not a legal requirement.'],
        ['Una matriz <b>DOFA</b> (en inglés, <b>SWOT</b>) ordena lo que sabes en cuatro cuadros. <b>Fortalezas</b> y <b>debilidades</b> son <b>internas</b>: producción, equipo, costos, clientes, certificaciones. <b>Oportunidades</b> y <b>amenazas</b> son <b>externas</b>: aranceles, acuerdos comerciales, competidores, la tasa de cambio.',
         'El error más común es llamar fortaleza a algo bueno que pasa fuera de la empresa. Un arancel de 0 % en Canadá es una gran noticia, pero la empresa no hizo nada para tenerlo: es una <b>oportunidad</b>.',
         'Los planes exportadores colombianos acompañan la DOFA con dos perfiles: <b>PCI</b> (capacidad interna) y <b>POAM</b> (oportunidades y amenazas del medio). Es una herramienta de planeación, no un requisito legal.']],
  phrase:'A zero tariff abroad is an opportunity, not a strength.',
  q:['«Canada charges 0% on Colombian roses thanks to the FTA.» Where does it go?','«Canadá cobra 0 % a las rosas colombianas gracias al TLC.» ¿Dónde va?'],
  opts:[['Opportunity: it is good and it is outside the company','Strength: it is good for the company','Threat: it is a tariff'],['Oportunidad: es bueno y está fuera de la empresa','Fortaleza: es bueno para la empresa','Amenaza: es un arancel']],a:0,
  why:['First ask: is it inside or outside the company? Outside → opportunity or threat. Then: does it help or hurt?','Primero pregunta: ¿es interno o externo a la empresa? Externo → oportunidad o amenaza. Luego: ¿ayuda o perjudica?'],
  terms:['SWOT analysis','strength','opportunity'],src:'dofa'},
 {t:['Choose the market and cross the SWOT','Elegir el mercado y cruzar la DOFA'],sub:['Tariffs, agreements and the board\'s criteria','Aranceles, acuerdos y los criterios de la junta'],
  body:[['Compare markets with real data. The <b>general (MFN) duty</b> is what any country pays; an agreement can lower it for Colombia. The difference is the <b>preference margin</b>: in Canada roses pay 10.5%, Colombian roses 0%, so the margin is 10.5 points.',
         'An agreement that is <b>signed but not in force</b> gives nothing yet: Colombia and the UAE signed one in 2024, but today Colombian roses still pay 5% of the CIF value in Dubai. The same goes for the United States: Colombian roses pay 0% under the trade agreement plus an <b>additional 12.5%</b> (Section 301) since 24 July 2026; the deal announced on 16 December 2026 would remove it, but it is not in force. And when every country pays 0% (Japan), there is no advantage over competitors.',
         'Then <b>cross</b> the SWOT: <b>SO</b> uses a strength to seize an opportunity, <b>ST</b> uses a strength against a threat, <b>WO</b> fixes a weakness to seize an opportunity, <b>WT</b> reduces a weakness so a threat hurts less. Last, apply <b>every</b> criterion of the board to every candidate.'],
        ['Compara mercados con datos reales. El <b>arancel general (NMF)</b> es el que paga cualquier país; un acuerdo puede bajarlo para Colombia. La diferencia es el <b>margen de preferencia</b>: en Canadá las rosas pagan 10,5 %, las colombianas 0 %, así que el margen es de 10,5 puntos.',
         'Un acuerdo <b>firmado pero no vigente</b> todavía no da nada: Colombia y Emiratos firmaron uno en 2024, pero hoy la rosa colombiana sigue pagando 5 % del valor CIF en Dubái. Lo mismo pasa con Estados Unidos: la rosa colombiana paga 0 % por el TLC más <b>12,5 % adicional</b> (sección 301) desde el 24 de julio de 2026; el acuerdo anunciado el 16 de diciembre de 2026 lo quitaría, pero aún no está vigente. Y cuando todos los países pagan 0 % (Japón), no hay ventaja frente a los competidores.',
         'Después <b>cruza</b> la DOFA: <b>FO</b> usa una fortaleza para aprovechar una oportunidad, <b>FA</b> usa una fortaleza contra una amenaza, <b>DO</b> corrige una debilidad para aprovechar una oportunidad, <b>DA</b> reduce una debilidad para que una amenaza golpee menos. Por último, aplica <b>cada</b> criterio de la junta a cada candidato.']],
  phrase:'The agreement is signed, but it is not in force yet.',
  q:['Colombia and the UAE signed an agreement in 2024 that is not in force yet. What duty do Colombian roses pay in Dubai today?','Colombia y Emiratos firmaron en 2024 un acuerdo que aún no rige. ¿Qué arancel paga hoy la rosa colombiana en Dubái?'],
  opts:[['5% of the CIF value','0%: the agreement is signed','It depends on the season'],['5 % del valor CIF','0 %: el acuerdo está firmado','Depende de la temporada']],a:0,
  why:['A trade agreement lowers duties only from its entry into force. Until then the general tariff applies: in the UAE, 5% of the CIF value.','Un acuerdo comercial baja aranceles solo desde su entrada en vigor. Mientras tanto se aplica el arancel general: en Emiratos, 5 % del valor CIF.'],
  terms:['MFN tariff','preference margin','in force'],src:'ae'}
];

/* short concepts the induction opens only if the student taps them: [en title, es title, en text, es text] */
export const CONCEPTS00={
 diag:['Export diagnosis','Diagnóstico exportador','Checking, before exporting, whether the company can supply a foreign market and which market suits it best.','Revisar, antes de exportar, si la empresa puede abastecer un mercado externo y cuál le conviene más.'],
 internal:['Internal vs external','Interno vs externo','Internal: what the company controls (production, team, costs). External: what happens outside it (tariffs, agreements, competitors, the dollar).','Interno: lo que la empresa controla (producción, equipo, costos). Externo: lo que pasa fuera de ella (aranceles, acuerdos, competidores, el dólar).'],
 swot:['SWOT / DOFA','DOFA','Strengths and weaknesses (internal), opportunities and threats (external): four boxes to sort what you know before deciding.','Fortalezas y debilidades (internas), oportunidades y amenazas (externas): cuatro cuadros para ordenar lo que sabes antes de decidir.'],
 cap:['Free capacity','Capacidad libre','Stable weekly production times the share that is not committed yet. It is what you can really offer a new client.','Producción semanal estable por la parte que todavía no está comprometida. Es lo que de verdad puedes ofrecerle a un cliente nuevo.'],
 mfn:['MFN tariff','Arancel NMF','The general duty a country charges any member of the WTO without an agreement (most favoured nation).','El arancel general que un país cobra a cualquier miembro de la OMC sin acuerdo (nación más favorecida).'],
 margin:['Preference margin','Margen de preferencia','The general duty minus the duty for Colombia under an agreement. The bigger it is, the bigger the advantage over countries without an agreement.','El arancel general menos el arancel para Colombia por un acuerdo. Cuanto más grande, más ventaja frente a países sin acuerdo.'],
 force:['In force','Vigente','An agreement applies only from its entry into force, not from the day it is signed.','Un acuerdo se aplica solo desde su entrada en vigor, no desde el día en que se firma.'],
 cross:['Cross SWOT','DOFA cruzada','Strategies that combine two boxes: SO, ST, WO and WT.','Estrategias que combinan dos cuadros: FO, FA, DO y DA.'],
 board:['The board\'s criteria','Los criterios de la junta','What the company wants from the new market. You apply them to the data; you do not change them.','Lo que la empresa quiere del nuevo mercado. Tú los aplicas a los datos; no los cambias.']
};

/* new glossary words (added to the game's glossary) */
export const GLOSS00={
 'export potential':['What a company can really sell abroad: stable volume, quality, cost and people to sell.','"First we assess our export potential."','Potencial exportador: lo que una empresa puede vender de verdad afuera: volumen estable, calidad, costo y gente que venda.'],
 'free capacity':['The part of stable production that is not committed to current clients.','"Our free capacity is 30,000 stems a week."','Capacidad libre: la parte de la producción estable que no está comprometida con los clientes actuales.'],
 'weekly program':['A standing order: the same volume every week for a season or the whole year.','"The importer wants a weekly program of 40,000 stems."','Programa semanal: un pedido fijo, el mismo volumen cada semana por una temporada o todo el año.'],
 'SWOT analysis':['Strengths, weaknesses, opportunities and threats: DOFA in Spanish.','"Our SWOT analysis shows a strong cold chain."','Análisis DOFA: fortalezas, oportunidades, debilidades y amenazas.'],
 'strength':['Something good inside the company.','"Our main strength is a stable production."','Fortaleza: algo bueno dentro de la empresa.'],
 'opportunity':['Something good outside the company that it can take advantage of.','"The zero tariff in Canada is an opportunity."','Oportunidad: algo bueno fuera de la empresa que puede aprovechar.'],
 'MFN tariff':['The general duty for any WTO member without a trade agreement.','"The MFN tariff on roses in Canada is 10.5%."','Arancel NMF: el arancel general para cualquier miembro de la OMC sin acuerdo.'],
 'preference margin':['The general duty minus the preferential duty.','"Our preference margin in the U.K. is 8 points."','Margen de preferencia: el arancel general menos el arancel preferencial.'],
 'in force':['Applying now, legally effective.','"The agreement is signed but not yet in force."','Vigente: que se aplica ya, con efecto legal.']
};

/* Juan's tips, by what is next on the list */
export const TIPS00={
 read:['The board sent the brief to your mail. Read it first: the goal, the criteria and what importers ask for.','La junta mandó el encargo a tu correo. Léelo primero: el objetivo, los criterios y lo que piden los importadores.'],
 dofa:['Now the findings: the company folder and the news clippings. Put each one in its box of the <b>SWOT board</b>.','Ahora los hallazgos: la carpeta de la empresa y los recortes. Pon cada uno en su cuadro del <b>tablero DOFA</b>.'],
 cap:['Open the <b>capacity calculator</b>: stable weekly production, the % committed and the importers\' program.','Abre la <b>calculadora de capacidad</b>: producción semanal estable, el % comprometido y el programa de los importadores.'],
 mkt:['Compare the candidates in <b>Markets</b>: general duty, duty for Colombia, and 2025 share.','Compara los candidatos en <b>Mercados</b>: arancel general, arancel para Colombia y participación de 2025.'],
 strat:['Cross the SWOT in <b>Strategies</b>: which boxes does each one combine?','Cruza la DOFA en <b>Estrategias</b>: ¿qué cuadros combina cada una?'],
 dec:['Decide in <b>Diagnosis</b>: ready or not, and the market that meets <b>every</b> criterion.','Decide en <b>Diagnóstico</b>: si está lista o no, y el mercado que cumple <b>todos</b> los criterios.'],
 report:['Last: the report to the board, in the mail. Decision, market with a figure, a strength and a weakness with its action.','Por último: el informe para la junta, en el correo. Decisión, mercado con un dato, una fortaleza y una debilidad con su acción.'],
 done:['Everything is ready. Stamp the diagnosis.','Todo listo. Sella el diagnóstico.'],
 g_dofa:['Ask two questions for each finding: inside or outside the company? Does it help or hurt?','Hazte dos preguntas por hallazgo: ¿es de adentro o de afuera de la empresa? ¿Ayuda o perjudica?'],
 g_cap:['Multiply the weekly production by the % that is still free. Then compare with the importers\' program.','Multiplica la producción semanal por el % que sigue libre. Luego compáralo con el programa de los importadores.']
};
/* what Juan says on the phone */
export const CALL00={read:P2('Start with the brief in your mail: the board wrote what it wants.','Empieza por el encargo en tu correo: la junta escribió lo que quiere.'),
 dofa:P2('Inside or outside the company? That decides strength-weakness or opportunity-threat. Then: helps or hurts.','¿Adentro o afuera de la empresa? Eso decide fortaleza-debilidad u oportunidad-amenaza. Luego: ayuda o perjudica.'),
 cap:P2('Free capacity is what is not sold yet: production times the free percentage.','La capacidad libre es lo que todavía no está vendido: producción por el porcentaje libre.'),
 mkt:P2('Margin = general duty minus the duty for Colombia. And a signed agreement is not the same as one in force.','Margen = arancel general menos el de Colombia. Y un acuerdo firmado no es lo mismo que uno vigente.'),
 strat:P2('Look at the two findings in each strategy and at their boxes: that is its name.','Mira los dos hallazgos de cada estrategia y sus cuadros: ese es su nombre.'),
 dec:P2('If there is not enough free volume, it is not yet. If there is, look for a weakness that blocks the sale.','Si no hay volumen libre suficiente, es todavía no. Si lo hay, busca una debilidad que bloquee la venta.'),
 report:P2('Write it like a memo: decision, market and a figure, a strength, a weakness and what to do.','Escríbelo como un memo: decisión, mercado y un dato, una fortaleza, una debilidad y qué hacer.'),
 done:P2('All set. Stamp it and let\'s see the result.','Todo listo. Séllalo y veamos el resultado.')};

/* the brief from the board, through Juan */
export function briefMail(c,lang){const G=GOALS00[c.goal],es=lang==='es',L=es?1:0,names=c.cands.map(id=>MARKETS00[id].name[L]);
 const n=v=>v.toLocaleString(es?'es-CO':'en-US');
 if(es)return `Buenos días:\n\nLa junta quiere que Ruta Andina exporte directamente. Objetivo: «${G.t[1]}». Necesito tu diagnóstico antes del viernes.\n\nCandidatos: ${names.join(', ')}.\n\nCriterios de la junta:\n${G.crit.map((x,i)=>`${i+1}) ${x[1]}`).join('\n')}\n\nLos importadores que contactamos piden un programa mínimo de ${n(c.M)} tallos por semana, todo el año.\n\nQuiero saber: ¿estamos listos?, ¿a qué mercado vamos? Y envíame un informe corto para la junta.\n\nJuan · Gerente de exportaciones`;
 return `Good morning,\n\nThe board wants Ruta Andina to export directly. Goal: «${G.t[0]}». I need your diagnosis before Friday.\n\nCandidates: ${names.join(', ')}.\n\nThe board's criteria:\n${G.crit.map((x,i)=>`${i+1}) ${x[0]}`).join('\n')}\n\nThe importers we contacted ask for a minimum program of ${n(c.M)} stems a week, all year round.\n\nI want to know: are we ready? Which market do we go to? And send me a short report for the board (one of the partners is a foreign investor, so English, please).\n\nJuan · Export Manager`}
