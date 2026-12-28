# Preguntas propias de cada etapa de la cadena

Escala igual a las 41 originales: 1 No cumple · 2 Cumple en bajo nivel · 3 Cumple moderadamente · 4 Cumple en alto nivel · No pude evaluarlo.
Cada etapa: 12 a 18 preguntas en las 6 secciones (mínimo 2 por sección) y una sección G de funcionalidad que se responde con pruebas ejecutadas.
Regla: se escriben **antes** de programar la etapa (o, si ya está programada, las escribe un agente que solo vio la ficha). Después de la revisión del agente aparte quedan fijas; solo se corrigen si una fuente oficial demuestra un error, y el cambio se anota aquí.

---

## Etapa 0 · Diagnóstico exportador (analista de inteligencia de mercados)
**Escritas por agente aparte el 28 dic. 2026 solo a partir de la ficha `docs/cadena/ETAPA-0-DIAGNOSTICO.md`, sin ver el juego — fijas.**

### Contenido
1. Cada hallazgo se clasifica en la matriz DOFA con la regla real: fortalezas y debilidades son internas; oportunidades y amenazas, externas.
2. La capacidad disponible se calcula con la producción estable semanal y el porcentaje no comprometido, no con la producción máxima.
3. El arancel de cada mercado coincide con la fuente oficial que cita el juego y con la fecha de revisión que muestra.
4. El arancel de los Países Bajos usa la tarifa estacional de la UE (8,5 % o 12 %) que corresponde al mes del caso.
5. El juego presenta el DOFA como herramienta de planeación y no como un requisito de la DIAN o del Ministerio.

### Motivación
6. El encargo de la junta (primer mercado directo o diversificar fuera de EE. UU.) hace que elegir mercado se sienta como una decisión con consecuencias.
7. Descubrir que el mercado más grande no siempre es el recomendado despierta interés por comparar los mercados con datos.

### Usabilidad
8. Ubicar un hallazgo en el tablero DOFA y moverlo a otro cuadrante funciona igual con mouse, toque y teclado.
9. La tabla de Mercados se lee completa en celular sin perder la columna del arancel para Colombia ni la fuente.

### Apariencia
10. El diseño de las fichas internas y de los recortes del entorno no delata a qué cuadrante DOFA pertenece cada hallazgo.
11. El puesto del analista de inteligencia de mercados se distingue a simple vista del escritorio de la etapa 1.

### Aprendizaje
12. Después de jugar, el estudiante puede calcular el margen de preferencia de un mercado (arancel NMF menos arancel para Colombia) y explicar qué significa para el comprador.
13. Después de jugar, el estudiante distingue con los datos del caso cuándo la respuesta es «todavía no» y cuándo «sí, con plan de mejora».
14. Después de jugar, el estudiante puede justificar una estrategia FO, FA, DO o DA nombrando el factor interno y el externo que cruza.

### Inglés
15. El vocabulario de inteligencia de mercados en inglés (SWOT, MFN tariff, preferential tariff, market share, production capacity) es correcto y aparece en contexto.
16. La calificación del informe en inglés baja la nota a un texto que cumple el número de palabras pero omite la decisión, el mercado o el dato que la sustenta.
17. Redactar el informe para la junta en inglés es alcanzable para un estudiante de primeros semestres con las ayudas que ofrece la etapa.

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las seis tareas del cargo se hacen y no solo se leen: ubicar los 10 hallazgos, calcular la capacidad, responder con la tabla real, ubicar las 4 estrategias, decidir preparación y mercado, y redactar el informe.
G2. Como primera etapa, entrega a las etapas 1 y 2 el producto, el mercado recomendado, su arancel, la decisión de preparación y la misma empresa exportadora; si el mercado elegido no es EE. UU., la etapa 1 no plantea reglas propias de EE. UU. (inspección en primer puerto, prueba de origen del TLC) como si lo fuera.
G3. Cada error posible (hallazgo en cuadrante equivocado, capacidad fuera de ±1 %, «alcanza / no alcanza» errado, margen de preferencia mal calculado, estrategia mal ubicada, preparación equivocada, mercado que incumple un criterio de la junta, informe incompleto) se detecta, se explica con su fuente y deja una consecuencia visible en una etapa posterior.
G4. Toda respuesta correcta se acepta (capacidad dentro de ±1 %, coma o punto decimal, informe en español en el modo «todo en español») y toda incorrecta se rechaza; en muchos casos generados hay siempre un único mercado que cumple todos los criterios.
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, y la decisión «todavía no» no deja la cadena sin salida.
G6. Inducción, guía del analista, solución para la clase, práctica con casos nuevos (cifras y criterios de la junta distintos), guardado a mitad de la etapa y código del profesor funcionan.

### Cambios de la revisión
- Nuevas (no había borrador): se escribieron desde la ficha, sin ver el juego.
- Se incluyó la tarifa estacional de la UE (4) porque es el dato que más fácil se simplifica mal.
- Se incluyó que las fichas no delaten su cuadrante (10) para que la apariencia no regale la respuesta.
- Se exige que la nota del informe dependa del contenido y no del conteo de palabras (16).
- G2 revisa que un mercado distinto de EE. UU. no herede las reglas de EE. UU. en la etapa 1, porque la ficha de la etapa 1 está escrita solo para EE. UU.
- G2 revisa la misma empresa en toda la cadena: la ficha de la etapa 0 dice Ruta Andina Export y la de la etapa 1 dice Floras de la Sabana.
- G3 pide consecuencia posterior aunque la ficha no la describe; queda como meta.

---

## Etapa 1 · Antes de exportar (asistente de comercio exterior)
**Escritas por agente aparte el 28 dic. 2026 solo a partir de la ficha `docs/cadena/ETAPA-1-ANTES-DE-EXPORTAR.md` (parte del cargo y sus reglas), sin ver el juego — fijas.**

### Contenido
1. Las subpartidas de 10 dígitos de cada flor coinciden con el Arancel de Aduanas del Decreto 1881 de 2021.
2. Radicar la firma electrónica de la DIAN no resuelve la falta de firma digital para la VUCE.
3. El RUT se revisa en la casilla 53 (responsabilidad 10) y en la casilla 54 (código 22), como lo exige la DIAN para exportar.
4. Las dependencias entre trámites (sin firma digital no hay inscripción en la VUCE; sin usuario VUCE no hay inscripción ante la Policía Antinarcóticos) se aplican como en la realidad.
5. Los días hábiles se cuentan sin fines de semana y con los festivos de Colombia del año del caso.
6. Lo que la etapa dice sobre el arancel de las flores en EE. UU. es coherente con el dato de la etapa 0 y con la advertencia de verificar en el HTS oficial.

### Motivación
7. La fecha de despacho en riesgo da una presión real, porque cada trámite tarda días hábiles que no se pueden saltar.
8. Las insignias del oficio (ojo de águila, planeador realista, sin falsas alarmas) dan ganas de repetir el caso para mejorar.

### Usabilidad
9. El libro del Arancel se navega de sección a línea de 10 dígitos y avisa con claridad al entrar en una rama equivocada.
10. En celular se puede tocar un dato del expediente y marcarlo como Falta, Vencido o No coincide sin marcar por error el dato vecino.

### Apariencia
11. La oficina de la finca (invernaderos, sala de poscosecha, cuarto frío a 2 °C) se reconoce como una exportadora de flores de la Sabana.
12. Los seis documentos de la carpeta se reconocen como los reales sin reproducir logos oficiales de la DIAN, la VUCE, el ICA o la Policía.

### Aprendizaje
13. Después de jugar, el estudiante distingue una rosa fresca (0603.11) de una flor preservada (0603.90) y de un rosal (0602.40) al clasificar.
14. Después de jugar, el estudiante decide con los plazos en días hábiles si mantener o reprogramar el despacho y para qué fecha.
15. El repaso del cuaderno de errores usa productos, fechas y plazos distintos, de modo que no se aprueba memorizando la respuesta anterior.

### Inglés
16. El correo en inglés explica al comprador que la carga queda disponible para inspección en el primer puerto de llegada a EE. UU.
17. El correo en inglés explica que la certificación de origen del TLC no tiene formato oficial y quién puede emitirla.
18. La calificación del correo en inglés rechaza una fecha de despacho que el plan de trámites hace imposible, aunque el resto del correo esté completo.

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas del cargo se hacen y no solo se leen: navegar el Arancel y escribir la subpartida, tocar el dato que está mal y decir qué tiene, radicar el trámite que lo corrige, decidir la fecha de despacho y escribir el correo.
G2. Recibe de la etapa 0 el producto, el mercado y la empresa (la misma en las dos etapas), y entrega a la etapa 2 producto, subpartida declarada, cantidad y unidad, destino, comprador, fecha deseada, pendientes sin resolver y si se emitió la prueba de origen; una subpartida equivocada llega equivocada, sin corregirse sola.
G3. Cada error posible (las seis confusiones de clasificación, cada documento faltante, vencido o que no coincide, marca falsa, trámite distractor o de más, fecha antes de que la empresa quede lista o demasiado tarde, correo sin inspección o sin origen) se detecta, se explica con su regla y su fuente y deja su consecuencia en la etapa 3, 5 u 8.
G4. Toda respuesta correcta se acepta (subpartida con o sin puntos, cualquier combinación válida del correo «Con ayuda», cualquier fecha reprogramada válida según el plan) y toda incorrecta se rechaza (fecha en festivo o fin de semana si el plan no la admite, trámite que no corrige el problema, texto que no se lee como inglés).
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, incluso radicando trámites en orden equivocado o manteniendo el despacho con pendientes.
G6. Inducción (con salida por botón, ‹ y Esc), guía del asistente de comercio exterior, solución para la clase, práctica con primer caso guiado, guardado, código del profesor y los tres modos de idioma (con el correo calificado en español en «todo en español») funcionan.

### Cambios de la revisión
- Nuevas (no había borrador): se escribieron desde la ficha, sin ver el juego.
- Se pregunta por la coherencia del arancel de EE. UU. con la etapa 0 (6), porque las fichas dan datos que pueden chocar (0 % desde dic. 2026 frente a la sección 301).
- Se exige que la firma equivocada no resuelva el pendiente (2) en lugar de solo «explicar la diferencia».
- Se exige que una fecha imposible baje la nota del correo (18), para que el correo no se apruebe solo por mencionar todo.
- G2 lista todo lo que la ficha de la etapa 2 espera recibir; la ficha de la etapa 1 solo promete subpartida, pendientes y prueba de origen.
- No se preguntó por la voz, el clima del menú ni la escena del mapa: no son tareas del cargo.

---

## Etapa 2 · Negociación y venta (ejecutivo de ventas internacionales)
Borrador escrito el 28 dic. 2026 a partir de `docs/cadena/ETAPA-2-NEGOCIACION.md`, antes de programar.
**Revisada por agente aparte el 28 dic. 2026 — fija.**

### Contenido
1. Cuando el comprador pide FOB o CIF para una carga aérea, la etapa exige corregir a FCA, CPT o CIP.
2. Cada escalón de precio (EXW → FCA → CPT → CIP) suma exactamente los costos que ese Incoterm traslada al vendedor.
3. El seguro de una cotización CIP se calcula sobre al menos el 110 % del precio con Cláusulas A, distinto del mínimo de Cláusulas C en CIF.
4. El flete aéreo del CPT se calcula con el peso cobrable (el mayor entre bruto y volumétrico), no con el peso bruto.
5. La etapa distingue el margen sobre el precio del recargo sobre el costo, y un recargo del 25 % no se acepta como margen del 25 %.

### Motivación
6. La contraoferta del comprador obliga a elegir entre cerrar la venta y proteger el margen, sin que la mejor respuesta sea evidente.
7. Ver en el cobro (etapa 8) la plata que ganó o perdió la cotización motiva a calcular el margen con cuidado.

### Usabilidad
8. La hoja de costos recalcula todos los escalones al cambiar un costo, sin borrar lo ya escrito.
9. En celular se puede pasar de la solicitud del comprador a la hoja de costos y volver sin perder lo escrito.

### Apariencia
10. El escritorio se reconoce como una oficina comercial de exportaciones y se distingue a simple vista del escritorio de la etapa 1.
11. La proforma se ve como un documento comercial real (encabezado, comprador, Incoterm con lugar, moneda, validez, origen) sin imitar la marca de ninguna empresa.

### Aprendizaje
12. Después de jugar, el estudiante puede explicar por qué una respuesta que «acepta» pero cambia el precio es una contraoferta (CISG art. 19).
13. Después de jugar, el estudiante pide algo a cambio (volumen, anticipo o plazo) antes de conceder un descuento.
14. Después de jugar, el estudiante puede ordenar las formas de pago de menor a mayor riesgo para el exportador y escoger una según el perfil del comprador.

### Inglés
15. Los correos del comprador usan el lenguaje real de una negociación (RFQ, quote, lead time, payment terms, counteroffer, subject to final confirmation, validity).
16. El estudiante completa en inglés una contraoferta que propone algo a cambio de una concesión, con tono cortés y profesional.
17. El estudiante explica en inglés al comprador, sin ofenderlo, por qué propone FCA en lugar del FOB que pidió para una carga aérea.

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas del cargo se hacen y no solo se leen: calcular cada escalón de precio, elegir Incoterm y escribir el lugar convenido, elegir la forma de pago con el perfil de crédito, completar el correo de respuesta y llenar la proforma; ningún precio se elige de una lista.
G2. Recibe de la etapa 1 producto, subpartida, cantidad y unidad, destino, comprador y fecha deseada, y de la etapa 0 el mercado y su arancel (que no se suma al precio CIP); entrega a las etapas 3, 4 y 8 la proforma aceptada con exactamente esos datos más precio, moneda, Incoterm con lugar, forma de pago, validez y origen.
G3. Cada error posible (Incoterm marítimo en aéreo, Incoterm sin lugar, precio bajo el costo o bajo el margen mínimo, margen calculado como recargo, seguro faltante, menor al 110 % o con Cláusulas C en CIP, cuenta abierta a comprador nuevo sin garantía, contraoferta aceptada bajo el margen, proforma distinta a lo acordado, proforma sin validez) se detecta, se explica con su fuente y deja su consecuencia en la etapa 4, 5, 7, 8 o 9 según la ficha.
G4. Toda respuesta correcta se acepta (FCA, CPT o CIP si los costos y el lugar son coherentes, redondeos razonables, coma o punto decimal, distintas redacciones válidas de la contraoferta) y toda incorrecta se rechaza (FOB, FAS, CFR o CIF en aéreo, seguro al 100 %, lugar vacío).
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, incluso aceptando una contraoferta con margen negativo, y la cadena sigue con el error a cuestas.
G6. Inducción, guía del ejecutivo de ventas internacionales, solución con los números del caso, práctica con productos, pesos y fletes variados, guardado a mitad de la hoja de costos y código del profesor funcionan.

### Cambios de la revisión
- Quitada 2 del borrador (orden de la hoja de costos): medía dos cosas; se reemplazó por la exactitud de cada escalón (2).
- Quitada 4 (forma de pago según riesgo): vaga; pasó a aprendizaje con el perfil del comprador (14).
- Quitada 6 (personalidades de los compradores): genérica, serviría para cualquier juego; se reemplazó por la consecuencia en el cobro (7).
- Quitada 7 (primeros 30 segundos): genérica y fácil de sacar 4; se reemplazó por la navegación en celular (9).
- Quitada 12 (consecuencia de cada error): repetía G3.
- Quitada 13 (solución con el cálculo): es funcionalidad; quedó dentro de G6.
- Partida 8 del borrador: quedó solo el recálculo sin perder lo escrito (8).
- Nuevas 4 (peso cobrable) y 5 (margen frente a recargo): errores que un ejecutivo de ventas real ve a diario.
- Nueva 13 (pedir algo a cambio antes de ceder) y 17 (corregir FOB por FCA en inglés con cortesía): detalles del oficio que la ficha nombra y el borrador no preguntaba.
- 15 agrega «validity» y «subject to final confirmation», que protegen al exportador cuando suben los fletes.
- G2 agrega el arancel de la etapa 0 (no se suma al CIP); G3 agrega margen como recargo y Cláusulas C en CIP; G4 lista lo que se debe rechazar; G5 exige que la cadena siga con el error.

## Etapa 3 · Empaque y cadena de frío (coordinador de empaque y calidad)
Borrador escrito el 28 dic. 2026 a partir de `docs/cadena/ETAPA-3-EMPAQUE.md`, antes de programar.
**Revisada por agente aparte el 28 dic. 2026 — fija.**

### Contenido
1. El plan de estiba prueba las dos orientaciones de la caja sobre la base de 120 × 100 cm y usa la que deja más cajas por cama.
2. Una estiba de madera se rechaza si su marca NIMF 15 no trae código de tratamiento o código de país, está hecha a mano, es una etiqueta adhesiva o lleva un código de tratamiento que no existe.
3. Para un destino en EE. UU., el rótulo acepta «Product of Colombia» o «Made in Colombia» como origen y rechaza el nombre de una ciudad o de una región.
4. La temperatura aceptada para cada perecedero coincide con su fuente: rosa 0–1 °C y gulupa 7–10 °C (UC Davis), y uchuva 2–10 °C, marcado como rango del juego.
5. Guardar la gulupa en el cuarto de flores o las rosas en el de frutas se califica como error de etileno, con la tabla de compatibilidad de UC Davis como fuente, y no como un simple error de temperatura.
6. En modo cadena, una flor de la etapa 1 distinta de la rosa (clavel, crisantemo, hortensia, rosa preservada, plantas de rosa) recibe el cuarto, el rango y la fuente de esa flor, y no los de la uchuva ni los de la rosa.
7. Los pesos netos por caja, las taras y los precios de las estibas aparecen en pantalla marcados como estimado del juego.
8. Las etapas 4 y 5 reciben las estibas y los pesos totales que el estudiante escribió en la lista de empaque (no los de la solución), porque esa lista es el relevo a documentos y reserva.

### Motivación
9. En unos casos la estiba de madera con NIMF 15 es la más barata que cumple y en otros lo es la de aglomerado, así que hay que revisar el catálogo en cada caso y no sirve una regla fija.
10. Un lote con defectuosos justo en el número de aceptación obliga a decidir con la tabla, sabiendo que retener un lote que cumple hace perder la reserva.

### Usabilidad
11. Al escribir el número de camas, la hoja muestra el alto total de la estiba y avisa si pasa la altura máxima del agente de carga.
12. En celular, el registro del inspector (unidad, defecto, mayor o menor) se lee completo, con desplazamiento, sin salirse de la pantalla.

### Apariencia
13. La bodega se reconoce como un área de empaque de exportación (estibas, cajas, cuarto frío, báscula, zuncho) y se distingue de la oficina de ventas de la etapa 2.
14. La marca NIMF 15 de cada oferta se ve como una marca estarcida real (símbolo a la izquierda, código de país y productor, código de tratamiento), con un símbolo propio del juego en lugar del de la CIPF y avisado en pantalla.

### Aprendizaje
15. Después de jugar, el estudiante puede calcular cuántas estibas necesita un pedido dadas las medidas de la caja, la estiba y la altura máxima.
16. Después de jugar, el estudiante decide un lote contando unidades con defecto mayor (una unidad con dos defectos cuenta una vez, los menores no cuentan) contra el Ac y el Re de la tabla.

### Inglés
17. Los correos del comprador y del agente de carga usan el lenguaje real del oficio (shipping marks, carton, pallet, maximum pallet height, ISPM 15, gross/net weight, keep refrigerated, temperature logger, AQL, major defects).
18. El estudiante responde en inglés al comprador con el resultado real de la inspección («passed» y despacho, o «did not pass» y retención) y las cifras de la muestra.

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas del cargo se hacen y no solo se leen: calcular cajas por cama, camas, cajas por estiba, estibas y peso bruto de una estiba llena; revisar la marca de cada estiba y comprar una; llenar el rótulo y escoger pictogramas; escoger cuarto, temperatura y registrador; buscar letra, muestra, Ac y Re en la tabla, contar unidades defectuosas en el registro del inspector y decidir el lote; llenar la lista de empaque y la respuesta al comprador.
G2. Recibe de la etapa 2 producto (incluidas las flores de la etapa 1), cantidad de cajas, unidades por caja, comprador, destino y lugar, Incoterm, modo, fecha de despacho y número de pedido, con los errores que trae; entrega a las etapas 4, 5, 7, 8 y 9 la lista de empaque con estibas y su tipo, pesos neto y bruto totales, medidas, marcas, temperatura fijada y resultado de calidad.
G3. Cada error posible (estiba más alta que la máxima, cálculo de estibas o peso errado, madera sin marca o con marca inválida, estiba que cumple pero no es la más barata, origen ausente o no en inglés para EE. UU., contenido escrito en el rótulo, pictogramas que faltan o sobran, cuarto o temperatura fuera de rango, gulupa con rosas, perecedero sin registrador, defectuosos mal contados, lote aceptado con defectuosos ≥ Re o rechazado con defectuosos ≤ Ac, respuesta al comprador que no dice el resultado real) se detecta, se explica con su fuente y deja su consecuencia en la etapa 4, 5, 7, 8 o 9 según la ficha.
G4. Toda respuesta correcta se acepta (cualquier orientación que dé el máximo, medidas de la caja en cualquier orden, coma o punto decimal, peso de la estiba llena con ±1 kg, «Product of Colombia» o «Made in Colombia», cualquier temperatura dentro del rango, estiba de plástico o aglomerado sin marca) y toda incorrecta se rechaza (ciudad o región como origen, madera con marca inválida, temperatura fuera de rango, pictogramas de más).
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, también con lotes de menos de 51 o más de 10 000 unidades (se inspeccionan en cajas) y con cualquier flor de la etapa 1, y la cadena sigue con el error a cuestas.
G6. Inducción, guía del coordinador de empaque y calidad, solución con los números del caso, práctica con productos, cajas, alturas, estibas y lotes variados, guardado a mitad del plan y código del profesor funcionan.

### Cambios de la revisión
- Quitada 2 del borrador (redondeo de las camas): queda en el aviso de altura (11), en el cálculo de estibas (15) y en G3.
- Partida 3 (NIMF 15): la marca inválida quedó en 2; el plástico y el aglomerado sin marca pasaron a G4 como respuesta correcta.
- 4 del borrador (origen en EE. UU. más arancel): medía dos cosas. Quedó lo que se acepta y lo que se rechaza como origen (3); el 10 % ya está en G3.
- 5 (temperaturas): se quitó «los no perecederos a ambiente», que era otra idea, y se exige que la uchuva figure como rango del juego (4).
- 6 (unidades frente a Ac/Re) pasó a aprendizaje como una sola idea (16); la tabla quedó en G1.
- 9 (plan de estiba): medía dos cosas. Quedó el aviso de altura (11), que el juego sí muestra.
- 10 (marcar la bandeja en celular): el juego no tiene bandeja sino el registro del inspector; se preguntó por ese registro (12).
- 12 (marca y rótulo «reales»): medía dos cosas. Quedó la marca NIMF 15 con el aviso del símbolo sustituto (14).
- 13 (elementos de la marca): repetía la 2; 15 (buscar en la tabla y decidir) se unió con el conteo de unidades (16).
- 17 (rótulo y correo en inglés): medía dos cosas. El origen en inglés está en 3; quedó la respuesta con el resultado real (18).
- Nuevas: separación por etileno (5), flores de la etapa 1 en modo cadena (6), estimados del juego a la vista (7), la lista de empaque como relevo (8) y las ofertas que cambian de caso a caso (9).
- 7 del borrador («sin una opción gratis y perfecta»): no se podía verificar; se reemplazó por la 9.
- G2 agrega fecha, pedido, flores de la etapa 1 y la etapa 8; G3 agrega estiba más cara, contenido escrito, registrador, conteo y respuesta al comprador; G4 lista lo que se rechaza; G5 agrega lotes fuera de 51–10 000 y flores de la etapa 1.
- Ver «Revisión del 28 dic. 2026 (agente)» en la ficha: las preguntas 4 a 6 y G2 tocan hallazgos del código (fuente de la uchuva citada para otras flores, hoja de frío sin esas flores, plantas de rosa en el cuarto de la gulupa, relevo sin temperatura fijada ni marcas).

## Etapa 4 · Documentos (analista documental de exportaciones)
Borrador escrito el 28 dic. 2026 antes de programar; revisado el mismo día por un agente aparte (`docs/evaluacion/ETAPA-4-REVISION-PREGUNTAS.md`) y corregido. Revisión interna, no validación por expertos.

### Contenido
1. La factura comercial pide al estudiante los datos de 19 CFR 141.86(a) que el juego le deja (puerto de entrada, descripción detallada, cantidad, precio unitario, total y cargos de flete y seguro) y marca como error cada uno que falte; los que el juego fija (vendedor, comprador, moneda, país de origen) aparecen impresos.
2. Cuando el precio es CPT o CIP, la factura muestra el flete y, en CIP, el seguro como partes del total, y mercancía + flete + seguro da el total de la proforma; en FCA esos campos no se exigen.
3. La prueba de origen que el juego da por correcta cambia con el destino y coincide con la fuente que cita: certificación del exportador del APC para EE. UU., BSF459 para Canadá, declaración en factura para la UE y el Reino Unido si el valor de la mercancía convertido a euros con la tasa del día es de 6.000 o menos (EUR.1 por encima), y certificado SGP de la DIAN para Japón.
4. Los bultos (estibas y cajas) y los pesos neto y bruto son los mismos en la factura, en la lista de empaque de la etapa 3, en el borrador de la guía o del conocimiento de embarque y en el borrador de la declaración de exportación, y el juego marca cualquier diferencia.
5. (C1) El precio unitario, el total, el Incoterm® 2020 con su lugar y la forma de pago de la factura son los de la proforma final aceptada en la etapa 2, no los de la primera cotización, y el total es igual a cantidad × precio unitario.
6. (C2) En el borrador de la declaración de exportación, el valor que se revisa es el valor FOB en USD (en CPT o CIP, el total menos el flete y el seguro), con el flete y el seguro en sus casillas aparte (formulario 600 de la DIAN).
7. (C3) La subpartida de la factura corresponde a la descripción del producto, y la del borrador de la declaración es la subpartida arancelaria colombiana de 10 dígitos cuyos primeros 6 coinciden. *Hoy el juego muestra 6 dígitos: pendiente.*

### Motivación
8. Encontrar en el borrador de la guía o de la declaración la diferencia que haría retener la carga da la sensación de haberla salvado.
9. Ver que la proforma de la etapa 2 y la lista de empaque de la etapa 3 reaparecen como base de la factura hace sentir que el envío es uno solo.

### Usabilidad
10. Mientras llena la factura, el estudiante puede consultar la proforma y la lista de empaque (al lado en computador, cambiando de panel en celular) y vuelve a la factura sin perder lo escrito.
11. En la revisión de borradores, tocar un valor lo marca y tocarlo otra vez lo desmarca, con el conteo visible.

### Apariencia
12. La factura comercial se ve como un documento real de exportación: encabezado con el exportador y su NIT, comprador, tabla de mercancía, totales, Incoterm® con lugar, país de origen y declaración de veracidad.
13. El escritorio se reconoce como una oficina de documentos (archivador, carpetas del envío, sellos) y se distingue de la oficina de ventas y de la bodega.

### Aprendizaje
14. Después de jugar, el estudiante puede decir qué datos de la proforma pasan sin cambio a la factura (comprador, descripción, cantidad, precio, total, Incoterm® con lugar, forma de pago) y cuáles se agregan (número consecutivo, puerto de entrada, bultos y pesos de la lista de empaque).
15. Después de jugar, el estudiante puede escoger la prueba de origen correcta para un destino y un valor en dólares dados, convirtiendo a euros cuando el destino es la UE o el Reino Unido.

### Inglés
16. Los correos del agente de carga y de la agencia de aduanas, y los campos de los borradores, usan el lenguaje real del oficio: draft air waybill o bill of lading, draft export declaration, shipper, consignee, pieces, gross weight, please confirm, amend.
17. El estudiante describe la mercancía en inglés en la factura con una descripción comercial clara (qué es y, si es perecedero, que es fresco o cortado), no solo la subpartida.
18. Después de jugar, el estudiante puede escribir en inglés, sin plantilla, una solicitud de corrección que nombre el documento, el dato y el valor correcto (grupo B mientras el juego redacte el correo).

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas del cargo se hacen y no solo se leen: llenar la factura, escoger la prueba de origen, marcar las diferencias de los dos borradores, escribir el valor correcto de cada una y enviar la solicitud de corrección, o la confirmación si no hay diferencias.
G2. Recibe de la etapa 2 comprador, producto, subpartida, cantidad, precio unitario, total, Incoterm® con lugar, flete, seguro, forma de pago y pedido, y de la etapa 3 estibas, pesos y tipo de estiba, con los errores que traen; los datos en blanco los completa un colega y se avisa en el escritorio. Entrega a las etapas 5, 6 y 8 el número de factura, el total, el Incoterm®, la forma de pago, los bultos, los pesos, la subpartida, la descripción, la prueba de origen y el estado de los borradores.
G3. Cada error posible (número de factura no consecutivo; puerto ausente o de otra terminal; descripción vaga; subpartida, cantidad, precio, total, Incoterm®, lugar o forma de pago distintos de la proforma final; bultos o pesos distintos de la lista; flete o seguro sin separar; prueba de origen equivocada, incluido el límite de 6.000 euros; diferencia no vista; corrección con un valor errado; falsa alarma) se detecta, se explica con su fuente y deja su consecuencia en la etapa 5, 6, 7, 8 o 9.
G4. Se acepta lo equivalente (coma o punto; pesos con ±0,5 kg; subpartida con o sin punto, de 6 a 10 dígitos que empiecen igual; lugar escrito de formas equivalentes; correcciones sin importar mayúsculas ni tildes; en FCA, flete y seguro vacíos o en 0) y se rechaza lo incorrecto (total de la primera cotización, neto igual al bruto, otra terminal de la misma ciudad).
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, con cualquier producto de la etapa 2 y cualquier flor de la etapa 1, los cinco destinos y envíos de la cadena con campos en blanco; la cadena sigue con el error a cuestas.
G6. Inducción, guía del analista documental, solución con los números del caso, práctica variada, guardado a mitad del caso y código del profesor funcionan; la tasa, la numeración de facturas y las empresas aparecen como ficticias o estimadas del juego; el nivel 1 del modo historia sigue igual.
G7. En cada caso hay 2 o 3 diferencias reales sembradas en los borradores, ninguna coincide por azar con el valor correcto, y en 2.000 casos jugar todo bien da 100 y dejar todo vacío da 0.
G8. La prueba de origen correcta de cada destino coincide con la tabla de acuerdos del escritorio y con la fuente fechada que cita.

## Etapa 5 · Reserva y transporte (coordinador de logística de exportaciones)
Borrador escrito el 28 dic. 2026 antes de programar; revisado el mismo día por un agente aparte (`docs/evaluacion/ETAPA-5-REVISION-PREGUNTAS.md`) y corregido. Revisión interna, no validación por expertos.

### Contenido
1. En carga aérea el estudiante calcula el peso cobrable de las estibas de la lista de empaque (volumétrico = largo × ancho × alto en cm ÷ 6.000, redondeado hacia arriba a 0,5 kg como en la etapa 2), y la etapa rechaza el peso bruto cuando el volumétrico es mayor.
2. En carga marítima el estudiante calcula la VGM por el método 2 (peso bruto de la carga con estibas, más el material de amarre, más la tara que figura en el contenedor asignado) y la etapa rechaza la suma sin tara o sin amarre.
3. La salida escogida cumple a la vez el cierre (de recibo aéreo, o documental y físico marítimo), la capacidad, el equipo (frío o seco, 20 o 40 pies) y la llegada antes del plazo del comprador.
4. La reserva de un contenedor refrigerado lleva una consigna dentro del rango de temperatura de transporte del producto, en °C, y la ventilación de aire fresco abierta para fruta que respira (caso de práctica: aguacate Hass).
5. (N1) La etapa hace reservar el transporte principal a quien corresponde según el Incoterm®: en CPT o CIP lo pide el estudiante con nuestro agente; en FCA lo reserva el agente designado del comprador y el estudiante le envía los datos del envío.
6. (N2) En carga marítima el plan retira el contenedor vacío dentro del tiempo libre; retirarlo antes de lo necesario deja un cobro visible (detención, estimado del juego).
7. (N3) En carga aérea la solicitud de reserva lleva el código de manejo especial que corresponde al producto (PEF para flores; PER o PEP para fruta; GEN para carga general) y la etapa rechaza uno equivocado.

### Motivación
8. Encontrar en la confirmación de reserva la diferencia (equipo, puerto, salida, temperatura o cierre) antes del embarque da la sensación de haber evitado un problema caro.
9. Ver que la lista de empaque de la etapa 3 y la factura de la etapa 4 dan los pesos y bultos de la reserva hace sentir que el envío es uno solo.

### Usabilidad
10. El tablero de salidas se lee completo en celular sin desplazamiento lateral y sin perder las columnas de cierre, capacidad, equipo y llegada.
11. El plan del camión se arma con horas de 24 h y se puede corregir una hora sin borrar las demás; el margen se califica al sellar.

### Apariencia
12. El escritorio se reconoce como una oficina de logística (tablero de salidas, mapa de rutas, contenedor a escala, puerto y avión por la ventana) y se distingue de la oficina de documentos.
13. La confirmación de reserva y la instrucción de VGM se ven como documentos reales de transportador: número de reserva, motonave o vuelo, puertos, cierres, equipo, y en la VGM el número de contenedor, el método y la firma del responsable.

### Aprendizaje
14. Después de jugar, el estudiante explica la diferencia entre el cierre documental y el cierre físico, y qué tiene que estar entregado antes de cada uno.
15. Después de jugar, el estudiante calcula, para un envío nuevo, el peso cobrable de una carga aérea y la VGM de un contenedor.
16. Después de jugar, el estudiante programa hacia atrás desde el cierre las horas de un camión para un caso nuevo, con margen.

### Inglés
17. Los correos del agente de carga y del transportador usan el lenguaje real del oficio (booking confirmation, cut-off, VGM, set-point, ETD/ETA, free time, nominated forwarder) y cada término aparece en contexto.
18. El estudiante escribe en inglés la solicitud de corrección de la confirmación, nombrando el campo y el valor correcto (grupo B mientras el juego redacte el correo).

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas del cargo se hacen y no solo se leen: decidir según el Incoterm® a quién va la solicitud, calcular el peso cobrable o la VGM, escoger la salida, llenar la reserva (código de manejo en aéreo; equipo, consigna y ventilación en marítimo), revisar la confirmación, armar el plan del camión y enviar la VGM.
G2. Recibe de las etapas 2 a 4 la PO, el comprador, el Incoterm®, el modo, el destino, la factura, las estibas y los pesos, con los errores que traen; entrega a las etapas 6, 7 y 9 el número de reserva, la salida, el contenedor y el precinto, la VGM, la hora de llegada a la terminal y los errores cometidos.
G3. Cada error posible (reservar con el agente equivocado según el Incoterm®; peso cobrable con el bruto; cierre no alcanzado; llegada tarde; sin frío; capacidad corta; equipo equivocado; consigna fuera de rango; código de manejo equivocado; VGM sin tara o sin amarre, o sin enviar; vacío retirado fuera del tiempo libre; diferencia no vista; corrección con un valor errado; falsa alarma; camión sin margen) se detecta, se explica con su fuente y deja su consecuencia en la etapa 6, 7, 8 o 9.
G4. Se acepta lo equivalente (coma o punto; kg con la tolerancia dicha; horas como 14:30, 14.30 o 14h30; destino por código o por nombre; correcciones sin importar mayúsculas ni tildes) y se rechaza lo incorrecto (el bruto cuando el volumétrico es mayor, la VGM sin tara, una hora imposible).
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, con los dos modos, los Incoterms® FCA, CPT y CIP y envíos de la cadena; la cadena sigue con el error a cuestas.
G6. Inducción, guía del coordinador de logística, solución con los números del caso, práctica variada (aérea y marítima, seca y refrigerada), guardado a mitad del caso y código del profesor funcionan; transportadores, motonaves, itinerarios, tarifas, taras y tiempos aparecen como ficticios o estimados del juego; el nivel 2 del modo historia sigue igual.
G7. En cada caso hay al menos una salida válida, cada opción trampa falla por una razón visible en la tabla, la confirmación trae 1 o 2 diferencias reales que no coinciden por azar con lo pedido, y en 2.000 casos jugar todo bien da 100 y dejar todo vacío da 0.
G8. Las reglas que la etapa da como hechos (método 2 de la VGM y la Resolución 0004 de 2016 de la DIMAR, peso cobrable 1:6.000, consigna según la carga, quién reserva según el Incoterm®) coinciden con la fuente fechada que cita la guía.

## Etapa 6 · Trámite aduanero (auxiliar de agencia de aduanas)
Borrador escrito el 28 dic. 2026 antes de programar; revisado el mismo día por un agente aparte (`docs/evaluacion/ETAPA-6-REVISION-PREGUNTAS.md`) y corregido. Revisión interna, no validación por expertos. Lo marcado «a verificar» se confirma antes de programar.

### Contenido
1. El estudiante arma la SAE a partir del borrador corregido en la etapa 4 y completa lo que solo sabe la agencia: la aduana de salida y el modo según la reserva de la etapa 5 (El Dorado, Cartagena o Buenaventura), el tipo de declaración, el número de cada visto bueno exigido y el lugar de embarque; la etapa marca cada dato que no cuadre con la reserva o con los documentos.
2. Antes de presentar la SAE, el estudiante arma la lista de soportes del caso: factura, mandato de la agencia y los vistos buenos o trámites que exige el par producto–destino (fitosanitario del ICA para flores, fruta y café verde; trámites de la Federación Nacional de Cafeteros para el café), sin agregar los que no aplican (por ejemplo, un visto bueno del INVIMA para jabones, dulces o vestidos de baño).
3. Cuando sale inspección, el estudiante compara lo declarado con los documentos (documental) o con lo encontrado en la carga (física) y, por cada diferencia, elige la acción correcta: corregir la SAE con el dato soportado por la lista de empaque o la báscula, o aceptar la retención cuando la diferencia no se explica.
4. El estudiante presenta la SAE con tiempo para el ingreso a la terminal, la selectividad y la inspección que salga, de modo que la autorización de embarque quede antes del cierre de la etapa 5; la etapa rechaza un plan que no alcanza el cierre.
5. El valor FOB de la SAE es el total de la factura menos el flete y el seguro cuando el Incoterm® los incluye (CPT, CIP), con el flete y el seguro en sus casillas; la etapa rechaza el total como FOB y entrega a la etapa 8 el valor declarado.
6. (N1) En la inspección simultánea (DIAN, Policía Antinarcóticos, ICA e INVIMA a la vez, a partir de la SAE; MinCIT, SIIS de la VUCE) el estudiante atiende lo que seleccione cada entidad, y la etapa retiene la carga si la inscripción ante la Policía Antinarcóticos de la etapa 1 quedó mal (a verificar el mecanismo exacto en aeropuerto y puerto).

### Motivación
7. Resolver una inspección sin perder el cierre da la sensación de haber salvado el envío.
8. Ver que los errores de las etapas 1, 4 y 5 aparecen en la aduana hace sentir que el envío es uno solo.

### Usabilidad
9. La SAE se llena al lado de la factura y la lista de empaque (cambiando de panel en celular) sin perder lo escrito.
10. El resultado de la selectividad (embarque automático, inspección documental o física) se ve claro y dice el paso siguiente sin revelar qué diferencia hay.

### Apariencia
11. El escritorio se reconoce como una agencia de aduanas (expedientes, sello, pantalla de un sistema aduanero simulado) y se distingue de la oficina de logística.
12. La SAE y el acta de inspección se ven como formularios reales, con sus casillas numeradas, el número de la solicitud y el resultado de la selectividad.

### Aprendizaje
13. Después de jugar, el estudiante nombra en orden los pasos de una exportación en Colombia (vistos buenos, SAE, ingreso a la terminal, selectividad, inspección si sale, autorización, embarque, certificación del transportador, DEX) y dice en cuál la SAE se vuelve DEX.
14. Después de jugar, el estudiante dice, para un producto y un destino nuevos, qué vistos buenos o trámites hacen falta antes de la SAE y cuáles no aplican.

### Inglés
15. Los correos con el agente de carga y el comprador usan el lenguaje real (customs broker, export declaration, shipping authorization, customs inspection, held for inspection, anti-narcotics inspection, phytosanitary certificate, cleared for export) y cada término aparece en contexto.
16. El estudiante avisa en inglés al comprador el estado del despacho (autorizado, en inspección o retenido), con el número de la SAE y, si hay demora, la nueva hora estimada (grupo B mientras el juego redacte el correo).

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas se hacen y no solo se leen: armar la lista de soportes y vistos buenos del par producto–destino, llenar la SAE, planear contra el cierre y atender la inspección simultánea. La etapa termina en la autorización de embarque o en la retención; la DEX aparece cuando la etapa 7 certifica el embarque.
G2. Recibe de la etapa 1 la subpartida, el RUT y la inscripción antinarcóticos; de la etapa 2 el producto, el destino y el Incoterm®; de la etapa 4 la factura, la lista de empaque y el borrador de DEX corregido; de la etapa 5 la reserva, la aduana de salida, el contenedor, la VGM y el cierre, con los errores que traen. Entrega a la etapa 7 la SAE autorizada (o la carga retenida) y su número, y a la etapa 8 el valor FOB declarado.
G3. Cada error posible (subpartida distinta; RUT sin el código de exportador; inscripción antinarcóticos mal hecha; visto bueno faltante o pedido sin aplicar; aduana o modo distintos de la reserva; FOB igual al total en CPT o CIP; pesos o bultos distintos; plan que no alcanza el cierre; diferencia de inspección mal resuelta; falsa alarma) se detecta, se explica con su fuente y deja su consecuencia en la etapa 7, 8 o 9.
G4. Se acepta lo equivalente (subpartida con o sin puntos; aduana por nombre o ciudad; valores con coma o punto y la tolerancia dicha; número de visto bueno sin importar mayúsculas ni guiones) y se rechaza lo incorrecto.
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, con cada producto de la cadena, los dos modos, los cinco destinos y los Incoterms® de la cadena; la cadena sigue con el error a cuestas.
G6. Inducción, guía del auxiliar de aduanas, solución con los números del caso, práctica variada (las tres selectividades), guardado a mitad del caso y código del profesor funcionan; la agencia, los números de SAE y DEX, el sistema y los funcionarios son ficticios, sin logos ni formularios oficiales copiados.
G7. En cada caso los datos se generan coherentes con las etapas anteriores, hay al menos un camino que da 100 y en 2.000 casos jugar todo bien da 100 y dejar todo vacío da 0.
G8. Los hechos que la etapa da por ciertos (inicio con la SAE, vistos buenos por producto, inspección simultánea, SAE que se vuelve DEX) coinciden con fuentes vigentes fechadas.

### Respuestas G de la etapa 6 (pruebas ejecutadas el 28 dic. 2026)
| G | Resultado | Prueba |
|---|---|---|
| G1 | Pasa | `stage06-ui` «primer día…termina con 100» (expediente, SAE, cita, acta, aviso hechos por el estudiante); la DEX queda para la etapa 7 (DECISIONES). |
| G2 | Pasa en parte | `stage06-logic` «modo cadena…» y `stage06-ui` «modo cadena…»: recibe de la etapa 5 reserva, puerto, cierre, camión y factura de la etapa 4; entrega SAE, estado y FOB. No recibe RUT ni inscripción antinarcóticos de la etapa 1 (DECISIONES, N1). |
| G3 | Pasa en parte | `stage06-logic`: permisos faltantes o de más, aduana, FOB igual al total, cita imposible, acta mal resuelta, aviso equivocado; cada uno con fuente y consecuencia. Sin RUT ni antinarcóticos (N1). |
| G4 | Pasa | `stage06-logic` «la aduana…subpartida con o sin puntos…país en los dos idiomas» y «aviso…sin importar mayúsculas ni guiones». |
| G5 | Pasa | `stage06-logic` «2.000 casos…» (8 productos, dos modos, tres selectividades, tres estados) y «jugar al azar nunca rompe…». |
| G6 | Pasa | `stage06-ui`: inducción, guía, cinemática, retirar y corregir la SAE; solución en `demoSteps`; agencia y números ficticios. |
| G7 | Pasa | `stage06-logic` «2.000 casos: todo bien da 100, todo vacío da 0». |
| G8 | Pasa | Fuentes A1–A7 y V1–V5 de la ficha (art. 347 y 348 del Decreto 1165 de 2019 confirmados el 28 dic.); `stage06-logic` revisa que cada regla tenga fuente fechada. |

## Etapa 7 · Embarque y documento de transporte (operador de carga)
Borrador escrito el 28 dic. 2026 antes de programar; revisado el mismo día por un agente aparte (`docs/evaluacion/ETAPA-7-REVISION-PREGUNTAS.md`) y corregido (C1–C4, A1–A6). Revisión interna, no validación por expertos. Lo marcado «a verificar» se confirma o se rotula «estimado del juego».

### Contenido
1. El estudiante compara el recibo de la terminal (bultos, peso de báscula y, en marítimo, contenedor y precinto) con la reserva, la autorización de la etapa 6 y la lista de empaque, y decide: embarcar, dejar en espera (carga retenida o sin autorización) o pedir corrección (precinto o peso que no cuadra, fuera de la tolerancia que muestra la pantalla); la etapa nunca deja embarcar carga sin autorización.
2. Con el modo y la forma de pago del caso, el estudiante escoge el tipo de documento (en marítimo: B/L a la orden, B/L nominativo o sea waybill; en aéreo siempre guía aérea, no negociable) y el consignatario (comprador o el banco que indique la carta de crédito); la etapa rechaza un documento que entrega la mercancía antes del pago cuando la forma de pago exige retenerla.
3. El estudiante llena el documento con los datos de las etapas anteriores, cada uno con su fuente: embarcador (factura), parte a notificar, salida y destino (reserva), bultos y peso bruto (recibo de la terminal), código de manejo en aéreo, contenedor y precinto en marítimo, fecha de embarque; en B/L, los originales que pide la forma de pago; la etapa marca cada casilla que no cuadra.
4. El flete va «prepagado» en CPT y CIP y «al cobro» en FCA; en FCA el estudiante lo revisa en el borrador del agente designado del comprador, que es quien emite el documento.
5. Con el reloj del juego, el estudiante transmite a tiempo la información de su documento (en consolidado, la guía o el B/L hijo ligado a la master) dentro de las 24 horas de la Resolución 46 de 2019, art. 398; la etapa marca la transmisión tardía o con datos que no cuadran.
6. El estudiante avisa a la agencia de aduanas el número del documento y la fecha de certificación; la etapa no deja pedir la DEX antes de la certificación.
7. (N1) En carga consolidada el estudiante emite la hija a nombre del exportador y la liga a la master del transportador (donde Carga Andina es el embarcador y su agente en destino el consignatario); la etapa marca una hija con los datos de la master.
8. (N2) Si la carga perdió la salida reservada (etapas 5 o 6), el documento lleva el vuelo o la motonave reales y la fecha real; la etapa rechaza la salida o la fecha de la reserva (antedatar).

### Motivación
9. Ver salir el avión o el barco con la carga a bordo, después de las etapas anteriores, se siente como el cierre del envío.
10. Ver que los errores de las etapas 2, 5 y 6 cambian lo que se puede embarcar y escribir hace sentir que el envío es uno solo.

### Usabilidad
11. El documento se llena al lado de la reserva, la factura, la carta de crédito y el recibo (cambiando de panel en celular) sin perder lo escrito.
12. Cada casilla dice de dónde sale el dato cuando el estudiante pide ayuda, sin revelar el valor.

### Apariencia
13. El escritorio se reconoce como la oficina de operaciones de un agente de carga junto a la terminal (báscula y carga por la ventana, carpetas de guías y B/L, sello «ORIGINAL», impresora de etiquetas) y se distingue de la agencia de aduanas.
14. La guía y el B/L se ven como documentos reales («Not negotiable» en la guía, «ORIGINAL 1/3» en el B/L, número de guía con prefijo de 3 dígitos), con transportador, prefijo y logos ficticios.

### Aprendizaje
15. Después de jugar, el estudiante dice para una venta nueva (modo, Incoterm® y forma de pago) qué documento va, quién es el consignatario, si el flete es prepagado o al cobro y por qué la guía con carta de crédito va al banco y no «a la orden».

### Inglés
16. Los mensajes usan el lenguaje real (air waybill, house/master, bill of lading, sea waybill, shipper, consignee, notify party, freight prepaid/collect, shipped on board, full set 3/3, to order, rolled over, cargo manifest) y cada término aparece en contexto.
17. El estudiante avisa en inglés al comprador el embarque con el número del documento, el vuelo o la motonave reales, la fecha y la llegada estimada (grupo B mientras el juego redacte el correo).

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas se hacen y no solo se leen: comparar el recibo, decidir embarcar o dejar en espera, escoger documento y consignatario, llenar la hija ligada a la master (o revisar el borrador del agente del comprador en FCA), transmitir a tiempo y avisar a la agencia. Termina en la carga a bordo (o en espera) y la DEX habilitada.
G2. Recibe la forma de pago y el Incoterm® (vía `pi.pay` de la etapa 4), la factura y la lista de empaque, la reserva, la salida, el contenedor, el precinto, el código de manejo y el agente del comprador (etapa 5), la SAE y su estado (etapa 6), con sus consecuencias para la etapa 7; genera con la semilla del caso el extracto de la carta de crédito o de la instrucción de cobranza y lo entrega a la etapa 8 con el documento (tipo, número, consignatario, flete, originales, fecha de embarque); a la etapa 9, consignatarios de master e hija y si se exigen originales.
G3. Cada error posible (embarcar sin autorización; aceptar precinto o peso que no cuadra; documento que entrega la mercancía antes del pago; consignatario distinto de la carta de crédito; guía «a la orden»; flete al revés; originales equivocados; hija con datos de la master; fecha o salida de la reserva cuando la carga salió en otra; transmisión tarde; falsa alarma en la recepción) se detecta, se explica con su fuente y deja su consecuencia en la etapa 8 o 9.
G4. Se acepta lo equivalente (números con coma o punto, número de guía con o sin guion, «to order of» con o sin «the», nombre del banco con o sin «S.A.») y se rechaza lo incorrecto.
G5. Se termina jugando todo bien, todo mal o al azar sin quedar bloqueado, con cada producto, los dos modos, los Incoterms® y las formas de pago de la cadena, con y sin salida perdida heredada.
G6. Inducción, guía del operador de carga, solución, práctica variada, guardado a mitad del caso y código del profesor funcionan; transportadores, bancos, prefijos y números ficticios.
G7. En cada caso hay un solo documento y un solo consignatario correctos; en 2.000 casos jugar todo bien da 100 y dejar todo vacío da 0.
G8. Los hechos (embarque previa autorización; 24 horas de la Res. 46 de 2019; guía no negociable; B/L a la orden negociable en juego de originales; consignatario según la carta de crédito) coinciden con fuentes fechadas o quedan rotulados «estimado del juego».
G9. La práctica sube de dificultad: nivel 1 aéreo sin carta de crédito ni salida perdida; nivel 3 con al menos dos de: carta de crédito, cobranza, salida perdida.


