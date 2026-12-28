# Cadena exportadora · Etapa 1: «Antes de exportar»

> **Cambio de numeración (24 dic. 2026).** Esta etapa se llamaba «etapa 0». Ahora es la **etapa 1**, porque antes de ella va el
> **diagnóstico exportador** (DOFA, capacidad y elección de mercado), documentado en `ETAPA-0-DIAGNOSTICO.md`. El contenido,
> las reglas y las fuentes de esta etapa no cambiaron; en el código conserva sus nombres internos (`stage0`, `LESSONS0`) para no
> romper partidas guardadas ni códigos del profesor. Donde este documento dice «etapa 0» refiriéndose a esta etapa, léase «etapa 1».

Ficha de diseño. Rama interna `cadena-exportadora`, sin publicar. Fecha de la investigación: diciembre de 2026.

## 1. El cargo y el lugar

**Cargo:** Asistente de comercio exterior (*Foreign Trade Assistant*).

**Empresa:** Floras de la Sabana S.A.S. Es ficticia: una finca exportadora de flores en Facatativá (Cundinamarca). Ofertas reales de este cargo existen en fincas de flores de Facatativá, Funza y El Rosal.

**Jefe y mentor:** Juan, gerente de exportaciones. Es el mismo personaje del juego y guía toda la cadena.

**El lugar (escena en pixel art):**
- Una oficina administrativa dentro de la finca.
- Por la ventana se ven los invernaderos de plástico de la Sabana, los cerros y el cielo, que cambia durante el día.
- Detrás de un vidrio está la sala de poscosecha: operarias arman ramos de rosas en mesas largas, hay cajas apiladas y la puerta del cuarto frío marca 2 °C.
- En el escritorio hay un computador con la ventanilla de comercio exterior abierta, carpetas del expediente de la empresa, un teléfono y un tablero con fechas de vencimiento.

## 2. Qué enseña

Antes de vender y despachar, la empresa tiene que estar habilitada y el producto bien identificado. Esta etapa enseña tres cosas:
1. **Clasificar el producto** con la subpartida de 10 dígitos del Arancel de Aduanas.
2. **Revisar si la empresa está habilitada para exportar ese día:** registros, firmas y permisos vigentes.
3. **Responder al comprador en inglés:** qué pasa al llegar a Estados Unidos y qué necesita para pedir la preferencia del TLC.

## 3. Cómo se juega un caso (versión 2: el puesto de trabajo)

Un caso dura de 6 a 10 minutos. No hay pestañas: hay **un escritorio y un computador**, como en una oficina de comercio exterior de una finca de la Sabana. En celular se cambia entre los dos con un botón.

**Al empezar** suena el teléfono: Juan cuenta el pedido del día. El reloj de la oficina arranca a las 08:00 y avanza con cada acción (leer un correo, radicar un trámite).

**En el escritorio:**
- **Carpeta de la empresa:** los seis documentos (RUT con sus casillas 53 y 54, firma digital, usuario VUCE, ICA lugar de producción, ICA exportador de flores, Policía Antinarcóticos), arriba la franja con los datos reales de la empresa y la fecha de despacho. El jugador **toca el dato que está mal** y escoge qué tiene: *Falta*, *Vencido en la fecha de despacho* o *No coincide con la empresa*. El dato queda encerrado en rojo. Como en el nivel 1, marcar algo que está bien resta.
- **Libro del Arancel:** se navega como el de verdad: sección → capítulo → partida → líneas de 10 dígitos, con la Regla 1 a la vista. Las ramas equivocadas avisan y hacen volver.
- **Tablero de pendientes:** cada trámite radicado deja su comprobante con fecha, y un calendario marca hoy, la fecha de despacho, los fines de semana y los festivos de Colombia, y el día en que la empresa queda lista.
- **Teléfono:** llamar a Juan da una pista según el paso del día; las llamadas se cuentan en el resultado.

**En el computador:**
- **Correo:** el pedido del comprador (en inglés, con 2 o 3 preguntas que se contestan escogiendo), la nota de Juan y un boletín que no pide nada. La respuesta se **escribe en inglés**, con un banco de frases que se tocan para insertar y un contador de palabras.
- **Portales DIAN, VUCE e ICA:** cada problema se corrige **radicando** el trámite correcto. Cada trámite tiene su plazo en días hábiles y algunos dependen de otros: sin firma digital vigente la VUCE rechaza la inscripción; sin usuario VUCE no hay inscripción ante la Policía. Hay trámites distractores (por ejemplo, la firma electrónica de la DIAN o el fitosanitario, que es de otra etapa).
- **Expediente del envío:** se escribe la subpartida de 10 dígitos y se decide la fecha: **mantener** el despacho o **reprogramarlo** para una fecha concreta.

**Cerrar:** una lista de seis pasos muestra lo que falta y una línea dice qué hacer ahora. Con todo listo se **sella el expediente**.

**Errores posibles al clasificar:** otra especie; fresco frente a preservado (0603.90); flor cortada frente a planta (0602.40); miniatura frente a «las demás» en clavel; pompón frente a «los demás» en crisantemo; hortensia (0603.19.90.10).

## 4. Reglas y fuentes (todas verificadas en diciembre de 2026)

| Regla del juego | Fuente oficial |
|---|---|
| El Arancel de Aduanas vigente es el del Decreto 1881 de 2021 (rige desde el 1.º de enero de 2022). Rosas frescas 0603.11.00.00; clavel miniatura 0603.12.10.00 y los demás 0603.12.90.00; orquídeas 0603.13.00.00; crisantemo pompón 0603.14.10.00 y los demás 0603.14.90.00; lirios 0603.15.00.00; gypsophila 0603.19.10.00; aster 0603.19.20.00; alstroemeria 0603.19.30.00; gerbera 0603.19.40.00; hortensias 0603.19.90.10; las demás 0603.19.90.90; las demás flores (no frescas) 0603.90.00.00; rosales (plantas) 0602.40.00.00 | DIAN, normograma: Decreto 1881 de 2021 |
| Para exportar, el RUT debe tener la responsabilidad 10 (usuario aduanero) en la casilla 53 y el código 22 (exportador) en la casilla 54 | DIAN, «Paso a paso: registro del representante aduanero en el RUT»; DIAN, Oficio 8660 de 2024 |
| La firma digital para la VUCE es distinta de la firma electrónica de la DIAN, y se solicita en el módulo de firma digital de la VUCE | MinCIT/VUCE, «Guía para solicitud de firma digital» (2025 y 2026) |
| Quien exporta flores o ramas cortadas debe tener el registro de exportador ante el ICA, y la finca el registro del lugar de producción para exportación, que se tramitan en SimplifICA | ICA, Resolución 2191 de 2024 (deroga la 63625 de 2020); ICA, «Instructivo registro empresa exportadora» |
| La empresa exportadora se inscribe y actualiza ante la Policía Antinarcóticos por un módulo de la VUCE, y eso es requisito para la inspección simultánea (SIIS) | VUCE, folleto SIIS 2025; ProColombia/MinCIT, módulo Policía Antinarcóticos en la VUCE |
| En Estados Unidos, toda flor cortada importada debe quedar disponible para inspección en el puerto de primera llegada hasta que la liberen | 7 CFR § 319.74-2 (USDA APHIS) |
| La prueba de origen del TLC con Estados Unidos no tiene formato oficial. La puede emitir el importador, el exportador o el productor, con un contenido mínimo | DIAN, «Preguntas frecuentes APC Colombia–Estados Unidos»; TLC, artículo 4.15 |
| Los aranceles cambian: desde el 24 de julio de 2026 Estados Unidos cobra derechos adicionales (sección 301) a productos de 60 economías. Una ficha de mercado de 2025 que diga «entra sin arancel» está desactualizada y hay que verificar en el HTS oficial antes de cotizar | USTR, Federal Register 2026-15181 (91 FR 47318); CBP, CSMS 69326983 |

Los datos de las empresas, personas, números de registro y pedidos son **ficticios**. Las reglas no.

## 5. Cómo se califica

La función pura `gradeStage0(caso, respuestas)` no toca la pantalla ni el estado. Las respuestas son `{hs, flags, filed, q, email, dec, newShip}`.
- **Clasificación (25 puntos):** subpartida completa; los 6 dígitos del SA valen una parte.
- **Expediente y trámites (35 puntos):** por cada problema, encontrar el dato (y decir bien qué tiene) y radicar el trámite que lo corrige. Cada marca falsa y cada trámite de más restan.
- **Preguntas del comprador (10 puntos).**
- **Correo en inglés (20 puntos):** saludo y cierre, subpartida, cada pendiente, una fecha realista (la del despacho si se mantiene, o desde el día en que la empresa queda lista si se reprograma), inspección en el primer puerto y certificación de origen. Menos de 35 palabras vale la mitad.
- **Fecha de despacho (10 puntos):** el plan real se calcula con los plazos y las dependencias (`plan()` en `procs.js`). Si la empresa queda lista después del despacho hay que reprogramar para ese día o después; mucho más tarde de lo necesario también resta.

Cada error queda con su regla, su fuente y el porqué, y entra en el **cuaderno de errores**; el repaso usa productos, fechas y plazos distintos (incluida una pregunta de días hábiles).

**Insignias del oficio:** expediente perfecto, ojo de águila, planeador realista, redactor de negocios, sin falsas alarmas y por mi cuenta (más de 90 sin llamar a Juan).

## 6. Lo que pasa a la etapa siguiente (expediente del envío)

Al terminar, el envío lleva este registro: subpartida declarada, pendientes sin resolver y si se emitió la prueba de origen.

Lo que se haga mal aquí **aparece después**. La pantalla final ya muestra esta vista previa:
- Una subpartida equivocada hace que la aduana rechace o corrija la declaración (Etapa 5).
- Un RUT sin código 22 impide presentar la solicitud de embarque (Etapa 5).
- Un registro ICA vencido deja la carga sin certificado fitosanitario (Etapa 3).
- Sin la prueba de origen, el comprador paga el arancel general (Etapa 8).

## 7. Modos y entrada

**Mapa de la cadena:** la ruta del envío en pixel art (finca, carretera, Bogotá, El Dorado, el mar, Miami) con las 10 etapas como marcadores (antes 9); las etapas 0 y 1 están activas y las demás dicen «próximamente». Debajo, un menú con la misma estética del menú principal (Juan asomado, botones grandes).

- **Jugar la cadena:** un envío de rosas, etapa por etapa (por ahora la 0).
- **Practicar la etapa 0:** casos nuevos cada vez; el primero es guiado.
- **Primer día (inducción):** para quien llega sin profesor. Sobre un caso real, Juan presenta cada parte del puesto en 20 pasos (qué es, qué se compara, dónde va cada cosa). Los pasos de «hacer» los hace el estudiante y avanzan solos; si se equivoca, un aviso corto le dice por qué. Cada paso tiene conceptos de una o dos frases («¿Qué es…?») que solo se abren si se tocan. Se ofrece la primera vez que alguien entra a jugar o practicar.
- **Ver la solución (para la clase):** el mismo puesto se llena paso a paso; un foco oscurece todo menos lo que se explica, y un panel muestra la fase, palabras clave para seguir la explicación, una frase y su fuente. Se avanza con botones o con las flechas, o en automático.
- **Manual:** las 3 lecciones cortas con pregunta.
- **Progreso:** puntaje, insignias, nombre para el código del profesor y repaso de errores.

**Fondo y Juan:** el menú tiene su propia escena, hecha con el mismo motor y la misma escala que el aeropuerto del menú principal (`src/scene/chainHub.js`). No está atada a un producto: muestra el recorrido general de una exportación, de izquierda a derecha: el campo de cultivos con un tractor, la planta de proceso con sus silos y su muelle, el centro logístico con el patio de contenedores y su grúa pórtico, la aduana con su escáner y su barrera, y el puerto con un buque portacontenedores y dos grúas que descargan. De vez en cuando despega un avión de carga, y por la vía pasan camiones con contenedores y uno refrigerado. Las partes quietas se dibujan una vez y se guardan; cada cuadro solo dibuja lo que se mueve, a 20 cuadros por segundo en los menús. Cada capa se dibuja por separado: si una fallara, las demás siguen apareciendo. Si el navegador le quita la tarjeta gráfica a la página, la escena pasa sola al dibujo clásico en vez de quedar en negro. El menú cabe en la pantalla sin desplazarse: en pantallas bajas se dibuja más pequeño. Juan se asoma por un borde del panel y cada 7 segundos se esconde y aparece por otro.

**Idioma:** «Español» (instrucciones y trabajo en español), «Español + inglés» (instrucciones en español; documentos, productos y portales en inglés con la traducción debajo) e «English». El correo del comprador siempre está en inglés. Las fechas se escriben en el idioma de la pantalla.

**Salir en cualquier momento:** la inducción tiene «Salir de la inducción» en su panel; el botón ‹ de arriba y la tecla Esc hacen lo mismo. Las tres preguntan una vez y vuelven al menú de la cadena (la inducción se puede repetir desde «Primer día»). La solución guiada tiene «Salir» en su panel, y ‹ y Esc la cierran sin preguntar.

**Idioma de los correos:** en «Todo en español» el correo del comprador, el de Juan, el boletín, las preguntas, las frases de ayuda, el kit «Con ayuda», la respuesta del estudiante y el correo modelo están en español, para cursos que todavía no ven inglés de negocios (por ejemplo, Fundamentos de comercio, primer semestre). La calificación revisa lo mismo en español (saludo y despedida, subpartida, lo pendiente, la fecha, la inspección y la certificación de origen). En «Español + inglés» y en «English» el correo sigue en inglés.

**Voces en la copia de prueba:** las frases fijas están grabadas; las del correo de la inducción y de la solución también, en los dos idiomas. Las frases de cada caso al azar en inglés se generan en el equipo con la misma voz del juego (modelo Kokoro, unos 100 MB la primera vez). Como la copia de prueba limita tamaño y tipo de archivo, el modelo y los paquetes grabados se sirven en piezas (`tools/voice/pack-neural.mjs` y `tools/voice/bundle-packs.mjs`). El cuadro de la voz dice qué voz suena (grabada, del juego o del equipo). Al pasar de paso en la inducción o en la solución, la voz se detiene y su cuadro se cierra.

**Clima del menú:** al azar, con ratos secos largos y lluvias ocasionales (alrededor de una quinta parte del tiempo); después de llover quedan charcos en lugares distintos cada vez, que se secan en un par de minutos.

**Voces:** la inducción, la solución y la llegada se narran solas en el idioma de las instrucciones (en español con Kokoro em_alex, grabado; en inglés con af_bella), con un botón para apagar la narración. Durante el juego solo suena lo que el estudiante pulsa; el juego detecta si la frase está en español o en inglés y usa la voz de ese idioma. En español hay botones «EN» para escuchar en inglés la explicación, las palabras clave y los conceptos. La inducción y la solución usan casos de ejemplo con fecha fija (24 dic 2026), para que toda su narración esté grabada. Donde el alojamiento limita la cantidad de archivos (el artefacto de prueba admite 512), los paquetes de narración se unen en un archivo por paquete con `node tools/voice/bundle-packs.mjs <copia del build> chain0-narr-es chain0-narr-en`; el juego descarga ese archivo una vez y reproduce cada frase desde la memoria. Mientras suena la narración de la inducción o de la solución, los subtítulos se muestran arriba para no tapar el panel.

**Correo con ayuda:** siete partes (saludo, apertura, subpartida, lo que falta, fecha, respuestas, despedida), cada una con tres opciones correctas; en la inducción siempre, fuera de ella se escoge «Con ayuda» o «Sin ayuda». Cualquier combinación vale los 20 puntos y el resultado dice que se armó con ayuda. Un texto que no se lee como inglés vale 0.

**Más ayudas:** la subpartida se escribe solo con números y los puntos aparecen solos; mientras la guía enfoca algo, la pantalla no se desplaza.

Al entrar a un caso aparece una tarjeta de llegada (la oficina, el cargo, la empresa, el día y la hora) y después suena el teléfono.

## 8. Requisitos de la validación que cumple

| Dimensión del formulario | Cómo la cumple la etapa 0 |
|---|---|
| A. Apariencia | Escena nueva en el mismo pixel art y paleta; se lee en computador y en celular |
| B. Usabilidad | Primer caso guiado, pestañas como el nivel 1, teclado, toque y mouse, sin conexión, progreso guardado aparte de las partidas |
| C. Contenido | Reglas reales con fuente y fecha, errores verosímiles, dificultad que sube (de 1 a 3 problemas por caso) |
| D. Aprendizaje | Explicación por regla, «corregir además de detectar» (escoger la acción), cuaderno de errores, repaso con cifras nuevas, consecuencias en la cadena |
| E. Inglés de negocios | Pedido y correo en inglés, escritura libre calificada, glosario, voz de Juan |
| F. Motivación | Casos cortos, pedidos variados, puntaje y mejor marca, ver la solución |
| Profesor | Código de resultado para pegar en el Panel del profesor |

## 9. Estado (24 de diciembre de 2026, versión 2)

En la rama `cadena-exportadora`, sin commit ni push.

**Versión 2 (puesto de trabajo):**
- `src/chain/desk0.js`: escritorio (carpeta, libro del Arancel, tablero, teléfono) y computador (correo, portales, expediente del envío), lista del día, reloj y sello; la solución paso a paso usa la misma pantalla.
- `src/chain/stage0/procs.js`: festivos de Colombia (Ley 51 de 1983), días hábiles, portales, trámites con plazo, dependencias y plan.
- `grade.js` reescrito para el nuevo modelo; `data.js` con los campos que se pueden marcar en cada documento.
- Oficina en pixel art más completa en pantallas anchas (estante con carpetas, mapa BOG–MIA, tablero de corcho, impresora, planta) y el mes real en el calendario.
- Sonido de teléfono; frases nuevas de Juan grabadas con Kokoro.
- Pruebas: 13 de lógica y 9 recorridos de pantalla (computador y celular).

**Pendiente para la próxima ronda:**
- Etapa 1 (Negociación y venta), que recibe el expediente del envío.
- Productos por barco y por carretera desde la etapa 2.
- Conectar el expediente guardado (`G.chain.lastHandoff`) con la etapa 1.
- Validar los plazos «estimados del juego» (firma, VUCE, Policía) con el socio profesional de comercio.

## Menú por etapa y guía del cargo
- Al tocar una etapa en «Ruta del envío», el menú queda igual pero pasa a esa etapa («Practicar la etapa N», Primer día, Solución, Guía). Las etapas sin construir muestran sus botones desactivados con «Próximamente».
- La guía es la del cargo de la etapa elegida («Guía del asistente de comercio exterior», «Guía del ejecutivo de ventas internacionales»…), con el mismo aspecto que la «Guía del analista» de los niveles 1 y 2. La de una etapa sin construir solo dice que está en construcción, sin contenido inventado.
- Las voces son solo en inglés; el español se lee con la voz del equipo únicamente en las cinemáticas.
