/* Cadena exportadora · Etapa 0 «Diagnóstico exportador» — datos.
   Analista de inteligencia de mercados en Ruta Andina Export S.A.S. (ficticia). Antes de exportar, la empresa
   decide si está lista y a qué mercado: diagnóstico interno (capacidad, equipo, costos), entorno (aranceles,
   acuerdos, competencia), matriz DOFA, DOFA cruzada y selección de mercado.
   Los datos de mercado son reales y llevan su fuente (revisados el 24 de diciembre de 2026). Las cifras
   internas de la empresa son inventadas, de orden realista. Ver docs/cadena/ETAPA-0-DIAGNOSTICO.md. */
const P2=(en,es)=>[en,es];
export const REVIEWED='2026-12-24';

/* ---------- sources (shown with each rule and each data point) ---------- */
export const SRC00={
 potential:P2('ProColombia, Export route for goods, phase 1: identify the internationalization potential; offer only what can be produced stably and continuously.','ProColombia, Ruta exportadora de bienes, fase 1: identificar el potencial de internacionalización; ofrecer solo lo que se pueda producir de forma estable y continua.'),
 steps:P2('MinCIT, How to export goods: subheading, RUT, then market study and potential demand (channels, prices, requirements, tariff preferences).','MinCIT, Cómo exportar bienes: subpartida, RUT y luego estudio de mercado y demanda potencial (canales, precios, requisitos, preferencias arancelarias).'),
 dofa:P2('Strategic planning method (PCI, POAM, SWOT) used in Colombian export plans (EAFIT, USTA, UIS): strengths and weaknesses are internal; opportunities and threats are external.','Método de planeación estratégica (PCI, POAM, DOFA) usado en planes exportadores colombianos (EAFIT, USTA, UIS): fortalezas y debilidades son internas; oportunidades y amenazas, externas.'),
 cross:P2('Cross SWOT matrix: SO offensive, ST defensive, WO reorientation, WT survival strategies (Government of Mendoza, SWOT training, 2020; UGC).','Matriz DOFA cruzada: estrategias FO ofensivas, FA defensivas, DO de reorientación, DA de supervivencia (Gobierno de Mendoza, capacitación FODA, 2020; UGC).'),
 lang:P2('ICEX Export Potential Self-diagnosis: is there permanent communication capacity in the languages needed?','Autodiagnóstico de Potencial Exportador del ICEX: ¿hay capacidad de comunicación permanente en los idiomas necesarios?'),
 us:P2('White House joint statement (16 Dec 2026), MinCIT and Thursd (22 Dec 2026): U.S.: 0% under the trade agreement (TPA), plus an additional 12.5% (Section 301) since 24 July 2026. On 16 December 2026 a deal was announced that would remove it for flowers; it is not in force yet. General (MFN) duty on roses: 6.8% (USITC HTS). Portafolio, 17 Dec 2026: Colombia supplies about 60% of U.S. flower imports, Ecuador under 20%. How the additional charge is shown in the official HTS: pending expert validation.','Declaración conjunta de la Casa Blanca (16 dic. 2026), MinCIT y Thursd (22 dic. 2026): EE. UU.: 0 % por el TLC, más 12,5 % adicional (sección 301) desde el 24 de julio de 2026. El 16 de diciembre de 2026 se anunció un acuerdo que lo quitaría para las flores; aún no está vigente. Arancel general (NMF) para rosas: 6,8 % (USITC HTS). Portafolio, 17 dic. 2026: Colombia aporta cerca del 60 % de las flores que importa EE. UU., Ecuador menos del 20 %. Cómo aparece el cargo adicional en el HTS oficial: pendiente de validación.'),
 ca:P2('Canada Border Services Agency, Customs Tariff 2027, chapter 6: 0603.11 roses, MFN 10.5%; COLT (Colombia): free.','Agencia de Fronteras de Canadá (CBSA), Arancel 2027, capítulo 6: 0603.11 rosas, NMF 10,5 %; COLT (Colombia): libre.'),
 uk:P2('GOV.UK, Andean Countries preferential tariff v1.8 (2025): Colombia, chapter 06 at 0.00%; UK Global Tariff for roses: 8%.','GOV.UK, Arancel preferencial países andinos v1.8 (2025): Colombia, capítulo 06 al 0,00 %; arancel general del Reino Unido para rosas: 8 %.'),
 eu:P2('EU–Colombia/Peru trade agreement, Annex I, EU schedule: 0603 11 00 roses, category 0 (duty-free from entry into force); EU general duty 8.5% (Jan–May, Nov–Dec) or 12% (Jun–Oct).','Acuerdo comercial UE–Colombia/Perú, Anexo I, lista de la UE: 0603 11 00 rosas, categoría 0 (libre desde la entrada en vigor); arancel general de la UE 8,5 % (ene.–may., nov.–dic.) o 12 % (jun.–oct.).'),
 jp:P2('Japan Customs, Japan\'s Tariff Schedule as of 3 Dec 2026, 0603.11 roses: free (general, WTO and every agreement).','Aduana de Japón, arancel vigente al 3 dic. 2026, 0603.11 rosas: libre (general, OMC y todos los acuerdos).'),
 ae:P2('Dubai Customs (u.ae): 5% of the CIF value for most goods (GCC common tariff). Colombia–UAE CEPA signed 18 Apr 2024; passed its first Senate debate in Nov 2026 (La República), not yet in force.','Aduana de Dubái (u.ae): 5 % del valor CIF para la mayoría de bienes (arancel común del CCG). CEPA Colombia–Emiratos firmado el 18 abr. 2024; superó su primer debate en el Senado en nov. 2026 (La República), aún no vigente.'),
 share:P2('MinCIT, 4 May 2026: in 2025 Colombia exported US$2,439.5 million of flowers, second exporter in the world; destinations: U.S. 77%, Netherlands 4%, U.K. 3%, Japan 3%, Canada 3%; 94% by air.','MinCIT, 4 may. 2026: en 2025 Colombia exportó US$2.439,5 millones en flores, segundo exportador del mundo; destinos: EE. UU. 77 %, Países Bajos 4 %, Reino Unido 3 %, Japón 3 %, Canadá 3 %; 94 % por vía aérea.'),
 tar25:P2('Asocolflores via Portafolio, Dec 2026: between April 2025 and October 2026, U.S. tariffs cost the sector about US$303.4 million in duties.','Asocolflores en Portafolio, dic. 2026: entre abril de 2025 y octubre de 2026 los aranceles de EE. UU. le costaron al sector unos US$303,4 millones.'),
 fx:P2('La FM, 2026: Asocolflores warned of a crisis from U.S. tariffs and the low price of the dollar.','La FM, 2026: Asocolflores alertó por crisis por los aranceles de EE. UU. y el bajo precio del dólar.'),
 fas:P2('USDA Foreign Agricultural Service report (Greenhouse Grower, 2026): to depend less on the U.S., Colombia is growing in the U.K., Japan and the UAE.','Informe del Servicio Agrícola Exterior de EE. UU. (Greenhouse Grower, 2026): para depender menos de EE. UU., Colombia busca crecer en Reino Unido, Japón y Emiratos.'),
 fsf:P2('Valora Analitik, 2025: more than 70% of Colombian export flower farms hold the Florverde Sustainable Flowers (FSF) seal.','Valora Analitik, 2025: más del 70 % de los cultivos de flores de exportación de Colombia tienen el sello Florverde Sustainable Flowers (FSF).'),
 cost:P2('ProColombia, Export route for goods: production-cost tool based on activity-based costing (ABC); Bancóldex self-diagnosis: know your production capacity and cost structure.','ProColombia, Ruta exportadora: herramienta de costos de producción por actividades (ABC); autodiagnóstico de Bancóldex: conocer la capacidad de producción y la estructura de costos.'),
 job:P2('Real job posts «Market intelligence analyst» (elempleo.com, Sep–Oct 2026): analyze international markets and trends and identify growth opportunities.','Ofertas reales «Analista de inteligencia de mercados» (elempleo.com, sep.–oct. 2026): analizar mercados y tendencias internacionales e identificar oportunidades de crecimiento.'),
 board:P2('The board\'s criteria are a decision of this (fictional) company for this case, not an official rule.','Los criterios de la junta son una decisión de esta empresa (ficticia) para este caso, no una regla oficial.')
};

/* ---------- candidate markets (fresh cut roses, 0603.11) ----------
   mfn: general duty (for the EU the low season rate; mfnHi the high season); pref: duty for Colombian roses under the agreement;
   extra: an additional charge on top of it, a different collection (the U.S. Section 301 duty); chk: date this row was checked (24 Dec 2026 if missing);
   share: % of Colombian flower exports in 2025 (MinCIT; null = inside «others»); en: English is an official language */
export const MARKETS00={
 us:{name:P2('United States','Estados Unidos'),city:'Miami',flag:'🇺🇸',mfn:6.8,pref:0,extra:12.5,chk:'2026-12-28',share:77,en:true,lang:P2('English','inglés'),
  basis:P2('0% under the TPA, plus an additional 12.5% (Section 301) since 24 July 2026; deal to remove it announced, not in force','0 % por el TLC, más 12,5 % adicional (sección 301) desde el 24 jul. 2026; acuerdo para quitarlo anunciado, aún no vigente'),src:'us'},
 ca:{name:P2('Canada','Canadá'),city:'Toronto',flag:'🇨🇦',mfn:10.5,pref:0,share:3,en:true,lang:P2('English and French','inglés y francés'),
  basis:P2('Canada–Colombia FTA (in force since 2011)','TLC Canadá–Colombia (vigente desde 2011)'),src:'ca'},
 uk:{name:P2('United Kingdom','Reino Unido'),city:'London',flag:'🇬🇧',mfn:8,pref:0,share:3,en:true,lang:P2('English','inglés'),
  basis:P2('UK–Andean countries trade agreement','Acuerdo comercial Reino Unido–países andinos'),src:'uk'},
 nl:{name:P2('Netherlands (EU)','Países Bajos (UE)'),city:'Amsterdam',flag:'🇳🇱',mfn:8.5,mfnHi:12,pref:0,share:4,en:false,lang:P2('Dutch','neerlandés'),
  basis:P2('EU–Colombia trade agreement, category 0','Acuerdo comercial UE–Colombia, categoría 0'),src:'eu'},
 jp:{name:P2('Japan','Japón'),city:'Tokyo',flag:'🇯🇵',mfn:0,pref:0,share:3,en:false,lang:P2('Japanese','japonés'),
  basis:P2('No duty on roses for any country','Sin arancel para rosas de ningún país'),src:'jp'},
 ae:{name:P2('United Arab Emirates','Emiratos Árabes Unidos'),city:'Dubai',flag:'🇦🇪',mfn:5,pref:5,share:null,en:false,lang:P2('Arabic','árabe'),
  basis:P2('GCC common tariff, 5% of CIF value; CEPA signed in 2024, not yet in force','Arancel común del CCG, 5 % del valor CIF; CEPA firmado en 2024, aún no vigente'),src:'ae'}
};
/* what a Colombian rose really pays today: the duty under the agreement plus any additional charge */
export const dutyNow=m=>Math.round((m.pref+(m.extra||0))*10)/10;
export const chkOf=m=>m.chk||'2026-12-24';
/* the same in words: «0% under the agreement + 12.5% additional» */
export const dutyTxt=m=>m.extra?P2(`${m.pref}% under the trade agreement + ${m.extra}% additional (Section 301)`,`${m.pref} % por el TLC + ${String(m.extra).replace('.',',')} % adicional (sección 301)`):P2(`${m.pref}%`,`${String(m.pref).replace('.',',')} %`);
export const MKT_ORDER=['us','ca','uk','nl','jp','ae'];

/* ---------- the board's goal: criteria that leave exactly one valid market among the three candidates ---------- */
export const GOALS00={
 first:{t:P2('First direct export market','Primer mercado de exportación directa'),
  crit:[P2('0% duty for Colombian roses today','Arancel 0 % para la rosa colombiana hoy'),P2('English is an official language there (the team will negotiate in English)','El inglés es idioma oficial allá (el equipo negociará en inglés)')],
  ok:m=>dutyNow(m)===0&&m.en},
 diversify:{t:P2('Diversify: a second market, not the U.S.','Diversificar: un segundo mercado, distinto de EE. UU.'),
  crit:[P2('Not the United States','Que no sea Estados Unidos'),P2('0% duty for Colombian roses today','Arancel 0 % para la rosa colombiana hoy'),P2('English is an official language there','El inglés es idioma oficial allá')],
  ok:(m,id)=>id!=='us'&&dutyNow(m)===0&&m.en},
 proven:{t:P2('A proven route: where Colombian flowers already go','Una ruta probada: a donde ya van las flores colombianas'),
  crit:[P2('Not the United States','Que no sea Estados Unidos'),P2('0% duty for Colombian roses today','Arancel 0 % para la rosa colombiana hoy'),P2('The largest share of Colombian flower exports in 2025 among the rest','La mayor participación en las exportaciones colombianas de flores de 2025 entre los demás')],
  ok:null /* decided by bestProven() */}
};

/* ---------- findings: internal (the company's own files) ----------
   q: quadrant (F strength, D weakness). block: a weakness that stops a sale until it is fixed. short: label used in
   strategies and the report. doc: which file of the folder shows it. */
export const INTERNAL00={
 stable:{q:'F',doc:'prod',t:P2('Stable production all 52 weeks of the year, measured over the last two years.','Producción estable las 52 semanas del año, medida en los dos últimos años.'),short:P2('stable year-round production','producción estable todo el año'),src:'potential'},
 cold:{q:'F',doc:'prod',t:P2('Own cold room and refrigerated truck to El Dorado: no break in the cold chain.','Cuarto frío propio y camión refrigerado hasta El Dorado: la cadena de frío no se corta.'),short:P2('own cold chain','cadena de frío propia'),src:'potential'},
 quality:{q:'F',doc:'prod',t:P2('Quality rejections last year: 2% of the stems (internal records).','Rechazos por calidad el año pasado: 2 % de los tallos (registros internos).'),short:P2('low quality rejection','bajo rechazo por calidad'),src:'potential'},
 peak:{q:'D',doc:'prod',t:P2('For Valentine\'s Day the whole production is already sold to current customers.','Para San Valentín toda la producción ya está vendida a los clientes actuales.'),short:P2('no free volume at Valentine\'s','sin volumen libre en San Valentín'),src:'potential'},
 fsf:{q:'F',doc:'cert',t:P2('Florverde Sustainable Flowers (FSF) seal in force: social and environmental good practices.','Sello Florverde Sustainable Flowers (FSF) vigente: buenas prácticas sociales y ambientales.'),short:P2('the FSF seal','el sello FSF'),src:'fsf'},
 client:{q:'D',doc:'cert',t:P2('85% of sales go to a single national trading company.','El 85 % de las ventas va a un solo comercializador nacional.'),short:P2('one client with 85% of sales','un cliente con el 85 % de las ventas'),src:'dofa'},
 noexp:{q:'D',doc:'cert',t:P2('No direct export experience: it always sold through third parties.','Sin experiencia exportando directamente: siempre vendió a través de terceros.'),short:P2('no direct export experience','sin experiencia exportadora directa'),src:'potential'},
 eng:{q:'F',doc:'team',lang:true,t:P2('Two people in sales with a certified B2 level of English.','Dos personas del área comercial con inglés B2 certificado.'),short:P2('two sales people with B2 English','dos comerciales con inglés B2'),src:'lang'},
 noeng:{q:'D',doc:'team',block:'lang',t:P2('Nobody on the team negotiates in English: everything is done in Spanish.','Nadie del equipo negocia en inglés: todo se hace en español.'),short:P2('nobody negotiates in English','nadie negocia en inglés'),src:'lang'},
 cost:{q:'F',doc:'team',priced:true,t:P2('The company knows its cost per stem (activity-based costing).','La empresa conoce su costo por tallo (costeo por actividades, ABC).'),short:P2('a known cost per stem','un costo por tallo conocido'),src:'cost'},
 nocost:{q:'D',doc:'team',block:'price',t:P2('There is no export price: it sells at the price the trading company sets.','No hay precio de exportación: vende al precio que pone el comercializador.'),short:P2('no export price','no hay precio de exportación'),src:'cost'},
 cash:{q:'D',doc:'team',t:P2('Tight cash flow: the company cannot wait more than 30 days to be paid.','Flujo de caja ajustado: la empresa no puede esperar más de 30 días para cobrar.'),short:P2('tight cash flow','flujo de caja ajustado'),src:'dofa'}
};
/* pairs that cannot appear together (contradictions) */
export const EXCLUSIVE00=[['eng','noeng'],['cost','nocost']];

/* ---------- findings: external (real news and data, with source) ----------
   mk: the market it talks about (shown only when that market is a candidate; '*' = any case) */
export const EXTERNAL00={
 usfree:{q:'O',mk:'us',t:P2('On 16 December 2026 the U.S. and Colombia announced a deal that would remove the additional 12.5% on flowers. It is not in force yet (checked 28 Dec 2026).','El 16 de diciembre de 2026 EE. UU. y Colombia anunciaron un acuerdo que quitaría el 12,5 % adicional a las flores. Aún no está vigente (dato del 28 dic. 2026).'),short:P2('the deal announced with the U.S., not in force yet','el acuerdo anunciado con EE. UU., sin vigencia todavía'),src:'us'},
 uscost:{q:'A',mk:'us',t:P2('Between April 2025 and October 2026, U.S. tariffs cost the Colombian flower sector about US$303.4 million.','Entre abril de 2025 y octubre de 2026, los aranceles de EE. UU. le costaron al sector floricultor unos US$303,4 millones.'),short:P2('changing U.S. tariffs','aranceles cambiantes en EE. UU.'),src:'tar25'},
 ecu:{q:'A',mk:'us',t:P2('Ecuador competes in the U.S.: it supplies almost 20% of the flowers the U.S. imports.','Ecuador compite en EE. UU.: aporta casi el 20 % de las flores que importa EE. UU.'),short:P2('competition from Ecuador','la competencia de Ecuador'),src:'us'},
 conc:{q:'A',mk:'*',t:P2('77% of Colombia\'s flower exports went to a single country in 2025: the U.S.','El 77 % de las flores que exportó Colombia en 2025 fue a un solo país: EE. UU.'),short:P2('dependence on one destination','depender de un solo destino'),src:'share'},
 ca0:{q:'O',mk:'ca',t:P2('Canada charges 10.5% on roses, but 0% on Colombian roses thanks to the FTA.','Canadá cobra 10,5 % a las rosas, pero 0 % a las colombianas gracias al TLC.'),short:P2('0% in Canada (10.5% for others)','el 0 % en Canadá (10,5 % para otros)'),src:'ca'},
 uk0:{q:'O',mk:'uk',t:P2('United Kingdom: 0% for Colombian roses under the Andean agreement; the general duty is 8%.','Reino Unido: 0 % para la rosa colombiana por el acuerdo andino; el arancel general es 8 %.'),short:P2('0% in the U.K. (8% for others)','el 0 % en Reino Unido (8 % para otros)'),src:'uk'},
 eu0:{q:'O',mk:'nl',t:P2('EU: 0% for Colombian roses under the trade agreement; others pay 8.5% or 12% depending on the season.','UE: 0 % para la rosa colombiana por el acuerdo comercial; los demás pagan 8,5 % o 12 % según la temporada.'),short:P2('0% in the EU (8.5–12% for others)','el 0 % en la UE (8,5–12 % para otros)'),src:'eu'},
 jp0:{q:'O',mk:'jp',t:P2('Japan charges no duty on roses, whatever their origin.','Japón no cobra arancel a las rosas, vengan de donde vengan.'),short:P2('no duty in Japan','sin arancel en Japón'),src:'jp'},
 ae5:{q:'A',mk:'ae',t:P2('The UAE charges 5% of the CIF value on Colombian roses today.','Emiratos cobra hoy 5 % del valor CIF a las rosas colombianas.'),short:P2('5% duty in the UAE','el 5 % en Emiratos'),src:'ae'},
 aecepa:{q:'O',mk:'ae',t:P2('Colombia and the UAE signed an agreement in 2024 that includes flowers; it is moving through Congress.','Colombia y Emiratos firmaron en 2024 un acuerdo que incluye flores; avanza en el Congreso.'),short:P2('the agreement signed with the UAE','el acuerdo firmado con Emiratos'),src:'ae'},
 air:{q:'O',mk:'*',t:P2('94% of Colombian flower exports leave by air, and El Dorado (Bogotá) moves most of them.','El 94 % de las flores colombianas sale por avión, y El Dorado (Bogotá) mueve la mayor parte.'),short:P2('air connections from El Dorado','la conexión aérea desde El Dorado'),src:'share'},
 second:{q:'O',mk:'*',t:P2('Colombia is the world\'s second flower exporter, after the Netherlands.','Colombia es el segundo exportador mundial de flores, después de Países Bajos.'),short:P2('Colombia\'s name in flowers','el prestigio de Colombia en flores'),src:'share'},
 fx:{q:'A',mk:'*',t:P2('Asocolflores warned that the low price of the dollar hurts exporters: each dollar buys fewer pesos.','Asocolflores alertó que el dólar barato golpea a los exportadores: cada dólar se convierte en menos pesos.'),short:P2('a cheap dollar','el dólar barato'),src:'fx'},
 divers:{q:'O',mk:'*',t:P2('The sector is growing in the U.K., Japan and the UAE to depend less on the U.S. (USDA report, 2026).','El sector busca crecer en Reino Unido, Japón y Emiratos para depender menos de EE. UU. (informe del USDA, 2026).'),short:P2('new markets opening up','mercados nuevos que se abren'),src:'fas'}
};

export const QUADS=['F','D','O','A'];
export const QNAME=P2({F:'Strength',D:'Weakness',O:'Opportunity',A:'Threat'},{F:'Fortaleza',D:'Debilidad',O:'Oportunidad',A:'Amenaza'});
export const QINIT={F:P2('S','F'),D:P2('W','D'),O:P2('O','O'),A:P2('T','A')};
export const CROSS=[['FO',P2('SO · offensive','FO · ofensiva')],['FA',P2('ST · defensive','FA · defensiva')],['DO',P2('WO · reorientation','DO · reorientación')],['DA',P2('WT · survival','DA · supervivencia')]];
/* documents of the folder */
export const DOCS00={prod:P2('Production sheet','Ficha de producción'),cert:P2('Clients and certifications','Clientes y certificaciones'),team:P2('Team, costs and cash','Equipo, costos y caja')};

/* what each rule is about, for the result and the review */
export const RULE00=P2({dofa:'SWOT matrix',cap:'Available capacity',mkt:'Market data',strat:'Cross SWOT',ready:'Ready to export?',market:'Market choice',report:'Report to the board'},
 {dofa:'Matriz DOFA',cap:'Capacidad disponible',mkt:'Datos de mercado',strat:'DOFA cruzada',ready:'¿Lista para exportar?',market:'Elección del mercado',report:'Informe para la junta'});
export const WHY00={
 dofa:P2('Internal facts (production, team, costs, clients) are strengths or weaknesses; facts about the outside world (tariffs, agreements, competitors, the dollar) are opportunities or threats. A good thing outside the company is an opportunity, not a strength.','Los hechos internos (producción, equipo, costos, clientes) son fortalezas o debilidades; los del mundo exterior (aranceles, acuerdos, competencia, el dólar) son oportunidades o amenazas. Algo bueno fuera de la empresa es una oportunidad, no una fortaleza.'),
 cap:P2('Free capacity = stable weekly production × (100% − % already committed). Offer only what you can produce stably every week.','Capacidad libre = producción semanal estable × (100 % − % ya comprometido). Se ofrece solo lo que se puede producir de forma estable cada semana.'),
 mkt:P2('The preference margin is the general (MFN) duty minus the duty for Colombia under the agreement. An agreement that is announced or signed but not in force gives nothing yet, and an additional charge (like the U.S. Section 301 duty) is paid on top.','El margen de preferencia es el arancel general (NMF) menos el arancel para Colombia por el acuerdo. Un acuerdo anunciado o firmado pero no vigente todavía no da nada, y un cargo adicional (como el de la sección 301 de EE. UU.) se paga aparte.'),
 strat:P2('SO uses a strength to seize an opportunity; ST uses a strength against a threat; WO fixes a weakness to seize an opportunity; WT reduces a weakness so a threat hurts less.','FO usa una fortaleza para aprovechar una oportunidad; FA usa una fortaleza contra una amenaza; DO corrige una debilidad para aprovechar una oportunidad; DA reduce una debilidad para que una amenaza golpee menos.'),
 ready:P2('Not yet if the free capacity does not reach the importer\'s weekly program. Yes, with an improvement plan, if it reaches but a weakness blocks the sale (no export price, or nobody to negotiate in the market\'s language). Yes, otherwise.','Todavía no si la capacidad libre no alcanza el programa semanal del importador. Sí, con plan de mejora, si alcanza pero una debilidad bloquea la venta (sin precio de exportación o sin quien negocie en el idioma del mercado). Sí, en los demás casos.'),
 market:P2('Apply every criterion of the board to every candidate, with the data table: only one market meets all of them.','Aplica cada criterio de la junta a cada candidato, con la tabla de datos: solo un mercado los cumple todos.'),
 report:P2('A board report says the decision, the market with one figure that supports it, the key strength, the key weakness with its action, and closes politely.','Un informe para la junta dice la decisión, el mercado con un dato que lo respalde, la fortaleza clave, la debilidad clave con su acción, y cierra con cortesía.')
};
export const RULE_SRC00={dofa:'dofa',cap:'potential',mkt:'steps',strat:'cross',ready:'potential',market:'board',report:'job'};
/* what a mistake here would cause later in the chain (stage numbers of the 10-stage chain) */
export const LATER00={
 cap:{st:2,t:P2('Sales promises weekly volumes the farm cannot deliver: the importer cancels the program after the first missed week.','Ventas promete volúmenes semanales que la finca no puede cumplir: el importador cancela el programa en la primera semana incumplida.')},
 market:{st:1,t:P2('The next stage prepares registrations and permits for a market that does not fit the board\'s criteria.','La etapa siguiente prepara registros y permisos para un mercado que no cumple los criterios de la junta.')},
 ready:{st:2,t:P2('The company goes out to negotiate without a price or without someone who speaks the buyer\'s language.','La empresa sale a negociar sin precio o sin alguien que hable el idioma del comprador.')},
 mkt:{st:2,t:P2('The price is calculated with the wrong duty, and the margin is lost.','El precio se calcula con el arancel equivocado y se pierde el margen.')}
};
