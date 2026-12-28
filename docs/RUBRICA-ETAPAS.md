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

### Contenido
1. El plan de estiba prueba las dos orientaciones de la caja sobre la base y usa la que deja más cajas por cama.
2. El número de camas sale de la altura máxima del agente menos el alto de la estiba, dividido por el alto de la caja y redondeado hacia abajo.
3. Una estiba de madera solo se acepta con marca NIMF 15 completa (símbolo CIPF, código de país, código del productor y HT o MB), y la de madera procesada o plástico se acepta sin marca.
4. Para un destino en EE. UU. el rótulo exige el país de origen con su nombre en inglés, y la etapa lo relaciona con el arancel adicional de 10 %.
5. La temperatura que se fija corresponde al rango de la fuente para cada perecedero (rosa 0–1 °C, gulupa 7–10 °C) y los no perecederos van a temperatura ambiente.
6. La inspección cuenta unidades defectuosas (no defectos) y compara con Ac y Re del plan que corresponde al tamaño del lote y al AQL pactado.

### Motivación
7. Elegir estiba obliga a pesar costo contra trámite (madera con NIMF 15, plástico o aglomerado) sin una opción gratis y perfecta.
8. Un lote en el límite del número de aceptación pone al estudiante a decidir con la tabla, sabiendo que rechazar también cuesta.

### Usabilidad
9. Al cambiar la altura o la orientación, el plan de estiba muestra cuántas cajas caben y si la estiba pasa de la altura máxima, sin borrar lo escrito.
10. En celular se marcan las unidades defectuosas de la bandeja con un toque y se ve el conteo, sin que la bandeja se salga de la pantalla.

### Apariencia
11. La bodega se reconoce como un área de empaque de exportación (estibas, cajas, cuarto frío, báscula, zuncho) y se distingue de la oficina de ventas de la etapa 2.
12. La marca NIMF 15 y el rótulo del bulto se ven como reales (proporciones, campos, pictogramas reconocibles) sin copiar logotipos de empresas.

### Aprendizaje
13. Después de jugar, el estudiante puede decir qué elementos lleva una marca NIMF 15 y reconocer una marca inválida.
14. Después de jugar, el estudiante puede calcular cuántas estibas necesita un pedido dadas las medidas de la caja y la altura máxima.
15. Después de jugar, el estudiante puede encontrar en la tabla la muestra y el número de aceptación para un lote y un AQL dados, y decidir.

### Inglés
16. Las instrucciones del comprador y del agente de carga usan el lenguaje real del oficio (shipping marks, carton, pallet, max height, ISPM 15, gross/net weight, keep refrigerated, AQL).
17. El estudiante escribe el rótulo en inglés (Product of Colombia, Gross weight, Net weight, Package 1 of N) y responde en inglés al comprador con el resultado de la inspección.

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas del cargo se hacen y no solo se leen: calcular cajas por cama, camas, cajas por estiba, estibas y peso bruto; revisar la marca de la estiba; llenar el rótulo y escoger pictogramas; fijar la temperatura; marcar las unidades defectuosas y decidir el lote.
G2. Recibe de la etapa 2 producto, cantidad de cajas, unidades por caja, comprador, destino, Incoterm y modo; entrega a las etapas 4, 5, 7 y 9 la lista de empaque con bultos, estibas, pesos neto y bruto, medidas, marcas, temperatura y resultado de calidad.
G3. Cada error posible (estiba más alta que la máxima, cálculo de estibas o peso errado, madera sin marca o con marca inválida, origen ausente o no en inglés para EE. UU., pictogramas que faltan o sobran, temperatura fuera de rango, gulupa con rosas, lote aceptado sobre Re o rechazado bajo Ac) se detecta, se explica con su fuente y deja su consecuencia en la etapa 4, 5, 7 o 9 según la ficha.
G4. Toda respuesta correcta se acepta (cualquier orientación que dé el máximo, coma o punto decimal, peso con redondeo razonable, «Product of Colombia» o «Made in Colombia», cualquier temperatura dentro del rango) y toda incorrecta se rechaza.
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, y la cadena sigue con el error a cuestas.
G6. Inducción, guía del coordinador de empaque y calidad, solución con los números del caso, práctica con productos, cajas, alturas y lotes variados, guardado a mitad del plan y código del profesor funcionan.

## Etapa 4 · Documentos (analista documental de exportaciones)
Borrador escrito el 28 dic. 2026 a partir de `docs/cadena/ETAPA-4-DOCUMENTOS.md`, antes de programar.

### Contenido
1. La factura comercial trae los datos que exige 19 CFR 141.86 para EE. UU. (puerto de entrada, descripción, cantidad, precio unitario y total, moneda) y la etapa marca la falta de cada uno.
2. Cuando el precio es CPT o CIP, la factura separa el flete y el seguro del valor de la mercancía.
3. La prueba de origen cambia con el destino: autocertificación APC para EE. UU., BSF459 para Canadá, declaración en factura hasta 6.000 euros para la UE y el Reino Unido, y ninguna preferencial para Japón.
4. Los bultos y pesos de la factura son los de la lista de empaque de la etapa 3, no los que se calcularían de nuevo.

### Motivación
5. Encontrar en el borrador de la guía o de la declaración la diferencia que haría retener la carga da la sensación de haberla salvado.
6. Ver que la proforma de la etapa 2 y la lista de empaque de la etapa 3 reaparecen como base de la factura hace sentir que el envío es uno solo.

### Usabilidad
7. Se puede poner al lado la proforma o la lista de empaque mientras se llena la factura, en computador y en celular, sin perder lo escrito.
8. En la revisión de borradores, tocar un valor lo marca y tocarlo otra vez lo desmarca, con el conteo visible.

### Apariencia
9. La factura comercial se ve como un documento real de exportación (encabezado, partes, tabla de mercancía, totales, firma) sin marcas de empresas reales.
10. El escritorio se reconoce como una oficina de documentos (archivador, carpetas del envío, sellos) y se distingue de la oficina de ventas y de la bodega.

### Aprendizaje
11. Después de jugar, el estudiante puede decir qué datos de la proforma pasan a la factura y cuáles se agregan (número, fecha, puerto de llegada, marcas, bultos, pesos).
12. Después de jugar, el estudiante puede escoger la prueba de origen correcta para un destino y un valor dados.
13. Después de jugar, el estudiante revisa un documento de un tercero contra la factura y la lista de empaque, dato por dato.

### Inglés
14. Los correos del agente de carga y de la agencia de aduanas usan el lenguaje real (draft AWB, shipper, consignee, notify party, pieces, gross weight, please confirm).
15. El estudiante describe la mercancía en inglés en la factura con una descripción comercial clara (no solo la subpartida).
16. El estudiante pide en inglés la corrección de un borrador, nombrando el dato y el valor correcto.

### G · Funcionalidad esperada (se responde con pruebas ejecutadas)
G1. Las tareas del cargo se hacen y no solo se leen: llenar la factura, escoger la prueba de origen y marcar las diferencias de los borradores.
G2. Recibe de la etapa 2 la proforma y de la etapa 3 la lista de empaque, y entrega a las etapas 5, 6 y 8 la factura, la lista y la prueba de origen.
G3. Cada error posible (dato faltante o distinto de la proforma, pesos distintos de la lista de empaque, flete y seguro sin separar, prueba de origen equivocada o innecesaria, diferencia no vista o falsa alarma en un borrador) se detecta, se explica con su fuente y deja su consecuencia en la etapa 5, 6, 7, 8 o 9.
G4. Toda respuesta correcta se acepta (formatos de fecha, coma o punto, descripciones equivalentes) y toda incorrecta se rechaza.
G5. Se puede terminar la etapa jugando todo bien, todo mal o al azar sin quedar bloqueado, y la cadena sigue con el error a cuestas.
G6. Inducción, guía del analista documental, solución con los números del caso, práctica variada, guardado a mitad del caso y código del profesor funcionan; el nivel 1 del modo historia sigue funcionando igual.
