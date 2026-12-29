# Etapa 0 · Diagnóstico exportador

**Cargo:** Analista de inteligencia de mercados · **Empresa:** Ruta Andina Export S.A.S. (ficticia), Facatativá.
**Lugar en la cadena:** primera etapa. Antes de clasificar, registrarse y negociar, la empresa decide **si está lista para exportar y a qué mercado**. La etapa que antes era la 0 («Antes de exportar», asistente de comercio exterior) pasa a ser la **etapa 1**; el resto se corre un número (10 etapas en total).

Datos de mercado y reglas revisados el **24 de diciembre de 2026**; la fila de Estados Unidos, el **28 de diciembre de 2026** (la tabla del juego muestra la fecha de cada fila). Empresas, personas y cifras internas de la empresa son ficticias; las reglas y los datos de mercado son reales y cada uno lleva su fuente en el juego.

## 1. Por qué esta etapa va primero (fuentes)

| Fuente | Qué dice | Cómo se usa |
|---|---|---|
| ProColombia, *Ruta exportadora de bienes* (fase 1) — procolombia.co/…/RUTA_BIENES.pdf | La primera fase es *identificar el potencial de internacionalización de la empresa*; antes de internacionalizarse se analizan los elementos con que cuenta la empresa; se debe ofrecer solo lo que se pueda producir **de forma estable y continua**; se evalúan calidad, valor agregado, relación precio/calidad, adaptabilidad y canal. La fase 2 es conocer los requisitos de los mercados y seleccionar mercado. | Orden de la etapa y regla de capacidad. |
| ProColombia, *Los cinco pasos* (El Espectador) | Paso uno: prepararse; evaluar el potencial exportador y escoger los productos de mayor valor. | Lección 1. |
| MinCIT, *Cómo exportar bienes* — mincit.gov.co/mincomercioexterior/como-exportar/bienes | Pasos 1–3: subpartida, RUT y **estudio de mercado y localización de la demanda potencial** (canales, precios, requisitos, preferencias arancelarias). | La etapa 1 hace la subpartida y el RUT; esta etapa prepara el estudio de mercado. |
| Planes exportadores EAFIT / Cámara de Comercio de Medellín (repository.eafit.edu.co) | Metodología: diagnóstico de la empresa (potencial exportador) → preselección de mercados → plan de acción. | Estructura de la etapa. |
| Planes estratégicos de universidades colombianas (USTA, UIS) | DOFA junto con PCI (perfil de capacidad interna) y POAM (perfil de oportunidades y amenazas). | Lección 2. |
| Matriz DOFA cruzada (UGC; Gobierno de Mendoza, capacitación FODA 2020) | Fortalezas y debilidades son internas; oportunidades y amenazas, externas. Estrategias FO (ofensivas), FA (defensivas), DO (reorientación), DA (supervivencia). | Tablero DOFA y estrategias. |
| ICEX, Autodiagnóstico de Potencial Exportador (emprendedores.es) | Pregunta si hay capacidad de comunicación permanente en los idiomas necesarios. | Capacidad de negociar en el idioma del mercado. |
| Bancóldex, *La internacionalización* | Autodiagnóstico: capacidad de producción definida, costos, canales. | Fichas internas. |
| Ofertas reales de «Analista de inteligencia de mercados» (elempleo.com, sep.–oct. 2026) | Analizar mercados y tendencias internacionales e identificar oportunidades; estudios de mercado y benchmarking. | Nombre y tareas del cargo. |

Ni la DIAN ni el Ministerio exigen un DOFA: es una herramienta de planeación. El juego lo presenta así.

## 2. Datos de mercado (rosas frescas, subpartida 0603.11)

| Mercado | Arancel general (NMF) | Arancel para Colombia hoy | Base | Fuente |
|---|---|---|---|---|
| Estados Unidos | 6,8 % | **12,5 %**: 0 % por el TLC **más 12,5 % adicional** (sección 301) desde el 24 jul. 2026 | TLC Colombia–EE. UU. y sección 301. El 16 dic. 2026 se anunció un acuerdo que quitaría el cargo a las flores; **aún no está vigente** | Casa Blanca, declaración conjunta (16 dic. 2026): https://www.whitehouse.gov/briefings-statements/2026/12/joint-statement-on-framework-for-united-states-colombia-agreement-on-reciprocal-trade/ · Thursd (22 dic. 2026): https://thursd.com/articles/colombian-flowers-tariff · revisado el 28 dic. 2026 |
| Canadá | 10,5 % | **0 %** | TLC Canadá–Colombia (COLT) | CBSA, arancel 2027, cap. 6 |
| Reino Unido | 8 % | **0 %** | Acuerdo Reino Unido–países andinos | GOV.UK, preferencias andinas v1.8 (cap. 06: 0 %) |
| Países Bajos (UE) | 8,5 % (ene.–may., nov.–dic.) / 12 % (jun.–oct.) | **0 %** | Acuerdo UE–Colombia, categoría 0 | Arancel UE (SKAT); Lista de la UE, Anexo I del acuerdo |
| Japón | **0 %** para todos | 0 % | Arancel de Japón | Japan Customs, 3 dic. 2026 |
| Emiratos Árabes Unidos | 5 % sobre valor CIF | **5 %** (CEPA firmado en abril de 2024, aún no vigente) | Arancel común del CCG | Dubai Customs (u.ae); La República, 7 nov. 2026 |

**Corrección del 28 dic. 2026 (informe de correcciones, n.º 1).** El juego decía que EE. UU. ya cobraba 0 %. No es así: el acuerdo está anunciado, no vigente. En el código (`stage00/data.js`) el 0 % del TLC (`pref`) y el cargo adicional (`extra`) van en campos aparte, porque son cobros distintos; `dutyNow()` los suma. Consecuencias: EE. UU. ya no cumple «arancel 0 % hoy»; el caso guiado y el modo cadena ahora los gana Canadá o Reino Unido, con EE. UU. como candidato que no cumple; la pregunta «¿en cuál paga arancel hoy?» sale solo si hay una única respuesta. El pedido de la etapa 1 sigue siendo de Miami y la etapa 2 lo aclara.
**Pendiente de validación:** cómo se muestra el cargo de 12,5 % frente al 0 % del TLC con el HTS oficial a la vista.

Participación de cada destino en las exportaciones colombianas de flores en 2025 (MinCIT, 4 may. 2026): EE. UU. 77 %, Países Bajos 4 %, Reino Unido 3 %, Japón 3 %, Canadá 3 %, otros 10 %. El sector exportó US$2.439,5 millones; el 94 % salió por vía aérea.

## 3. El puesto de trabajo

Igual que en la etapa 1, el **escritorio** y el **computador**:

- **Escritorio:** carpeta de la empresa (fichas internas: producción, finanzas, equipo, clientes, certificaciones), recortes del entorno (noticias y datos reales con su fuente), **tablero DOFA** (cuatro cuadrantes) y teléfono (Juan da pistas).
- **Computador:** correo (encargo de Juan y la junta), **Mercados** (tabla con los datos reales de la sección 2), **Calculadora de capacidad**, **Estrategias** (DOFA cruzada) y **Diagnóstico** (decisión y mercado recomendado).

## 4. Lo que hace el jugador (lista del día)

1. **Leer el encargo:** la junta dice el objetivo (primer mercado directo, o diversificar fuera de EE. UU.) y sus criterios.
2. **Clasificar 10 hallazgos en la matriz DOFA:** cada ficha interna o recorte del entorno va a F, D, O o A. Es objetivo: interno o externo, a favor o en contra.
3. **Calcular la capacidad disponible:** producción estable por semana × (100 % − % comprometido) y decidir si alcanza para el programa mínimo del importador. Regla de ProColombia: ofrecer solo lo que se produce de forma estable.
4. **Comparar mercados:** responder con la tabla real (margen de preferencia = arancel NMF − arancel para Colombia; dónde se paga arancel hoy).
5. **DOFA cruzada:** ubicar cuatro estrategias en FO, FA, DO o DA.
6. **Decidir:** ¿lista para exportar (sí / sí, con plan de mejora / todavía no)? y mercado recomendado según los criterios de la junta.
7. **Informe para la junta:** correo con saludo, diagnóstico, fortaleza clave, debilidad y acción, mercado con su dato y cierre (con ayuda o a mano; en español en el modo «todo en español», en inglés en los otros).

Al final se **sella el diagnóstico**.

## 5. Calificación (100 puntos)

| Parte | Puntos | Qué cuenta |
|---|---|---|
| Matriz DOFA | 30 | 3 por hallazgo bien ubicado. |
| Capacidad | 15 | 10 la cifra (±1 %), 5 la decisión alcanza / no alcanza. |
| Mercados | 15 | Las dos preguntas con la tabla real. |
| Estrategias | 10 | 2,5 por estrategia bien ubicada. |
| Decisión | 15 | 7 la preparación, 8 el mercado. |
| Informe | 15 | Saludo y cierre, la decisión, el mercado, un dato (arancel o margen), una fortaleza, una debilidad con acción; mínimo 35 palabras. |

Reglas de la decisión (siempre con los datos del caso):
- **Todavía no:** la capacidad libre no alcanza el programa mínimo (no se puede ofrecer de forma estable).
- **Sí, con plan de mejora:** alcanza, pero el caso tiene una debilidad que bloquea la venta (sin precio de exportación calculado o sin nadie que negocie en el idioma del mercado).
- **Sí:** alcanza y no hay debilidad que bloquee.
- **Mercado:** el único de los tres candidatos que cumple todos los criterios de la junta (el generador lo garantiza).

## 6. Igual que la etapa 1

Lecciones con pregunta y fuente (3), inducción guiada (primer día), solución para la clase, guía del cargo, insignias, cuaderno de errores con repaso, código para el profesor, tres idiomas (español, mixto, inglés), mouse, toque y teclado, movimiento reducido, voces en inglés grabadas.

## 7. Lo que queda como dato del juego y no como norma

- Las cifras internas de Ruta Andina (hectáreas, tallos, porcentajes, flujo de caja) son inventadas pero de orden realista.
- Los criterios de la junta son decisiones de la empresa del caso, no reglas oficiales.
