# Evaluación · Etapa 6 «Trámite aduanero» · Ronda 1

**Evaluador aparte y exigente.** 28 dic. 2026. Rama `cadena-exportadora`. Revisé el código actual de `src/chain/st06.js`, `src/chain/stage06/*.js` y `src/chain/kit/*.js`, contra la sección «## Etapa 6» de `docs/RUBRICA-ETAPAS.md`, `docs/VARA.md`, la ficha `docs/cadena/ETAPA-6-ADUANA.md` y las filas de la etapa 6 en `docs/DECISIONES.md`. No cambié `src/`, `tests/`, documentos existentes ni git.

Escala 1–4. **Grupo A:** se puede demostrar ahora con el juego, el código o una sonda. **Grupo B:** solo se sabe con jugadores reales; la nota es provisional y no puede ser 4.

## Qué se ejecutó (evidencia común)

### Sonda de lógica
`node tools/tmp/ev6_probe.mjs` → `tools/tmp/ev6/probe.log`, sobre 3.000 casos de práctica.
- **Puntaje:** todo bien da 100 en 3.000 de 3.000; todo vacío da 0 en 3.000 de 3.000.
- **Selectividad:** automática 723, documental 1.006, física 1.271.
- **Modo:** 1.688 aéreos y 1.312 marítimos.
- **Incoterms:** FCA 1.449, CPT 768 y CIP 783.
- **Destinos:** los 5 aparecen. **Productos:** los 8 aparecen.
- **Estado real:** autorizado 2.289, retenido 570, en inspección 141.

Estrategias tramposas que se midieron:

| Estrategia | Resultado |
|---|---|
| Marcar los 7 documentos del expediente | 14/20 |
| Marcar solo factura y mandato | 12,85/20 |
| Escoger siempre la **2.ª cita** de la lista | **9,13/10** (`ev6_probe2.mjs`) |
| Escoger siempre la 1.ª o la última cita | 0/10 |
| Pedir siempre la siguiente salida | 0,87/10 |
| Acta toda «Conforme» con una SAE perfecta | 17,08/20 |
| Avisar siempre «Autorizado» | 17,16/20 |
| Declarar el total como FOB | 90,7/100 en promedio |

- **El acta muestra el dato correcto:** en las 2.277 inspecciones, el acta trae el FOB, la subpartida, los bultos y el peso correctos aunque la SAE se haya llenado con basura.

### Sonda de la cadena
`node tools/tmp/ev6_probe2.mjs` → `tools/tmp/ev6/probe2.log`.
- **Posición de la cita buena:** en 2.080 de 2.080 casos con cita posible, las citas que sirven son siempre la 2.ª y la 3.ª de la lista.
- **Camión sin margen en la etapa 5:** con la llegada igual al cierre o a 30 min del cierre, siempre hay una cita física posible (400 de 400).
- **Relevos raros** (destino «de» o vacío, producto «zz», modo «rail», `opt` nulo, sin `pl` ni `doc4`): no lanzan excepción. Con EXW o DAP, todo bien da **98**.
- **Productos de la cadena:** los 17 dan 100.
  - Las flores llevan fitosanitario.
  - `fl_preserved` (rosas preservadas) queda sin fitosanitario.
  - El certificado de venta libre del INVIMA aparece en jabones, dulces y en **96 de 326 casos de vestidos de baño**.

### Partidas reales en el servidor de pruebas :5181
`node tools/tmp/ev6_play.mjs <flujo> <d|m> <interfaz> <documentos> <tema>`, con registros en `tools/tmp/ev6/*.log` y capturas en `/tmp/ev6_*.png`.

| Flujo | Variante | Resultado |
|---|---|---|
| Inducción | escritorio, oscuro | 100 (`/tmp/ev6_tour_d_esen_dark_*.png`) |
| Inducción | celular, táctil | 100 (`/tmp/ev6_tour_m_esen_dark_*.png`) |
| Práctica con FOB = total y certificado de origen | escritorio, mixto, oscuro | 89 |
| Lo mismo | escritorio, todo en español, claro | 89 |
| Lo mismo | celular, inglés, claro | 89 |
| Solución para la clase (#mDemo, flechas del teclado) | escritorio y celular | 6 pasos |
| Guía | escritorio en inglés y claro; celular en español | se abre |
| SAE en celular | cambio de panel y recarga a mitad del caso | valores conservados |
| **Oráculo** | SAE basura → leer el acta → retirar → volver a presentar | **100** |

- En ninguna vista hubo desbordamiento lateral: `scrollWidth == clientWidth` en 1280 y en 390 px.
- El único error de consola es «The script has an unsupported MIME type» en todas las pantallas. No es de la etapa.

### Fuentes
Solo WebSearch, que devuelve títulos y no el texto. Los documentos de la VUCE y del MinCIT sobre el SIIS nombran a la **Policía Antinarcóticos**, como dice la fuente A6 de la ficha. No se cotejó el texto completo de ninguna norma.

## Tabla de calificación (16 preguntas)

| # | Pregunta (resumida) | Grupo | Nota | Evidencia | Qué falta para 4 |
|---|---|---|---|---|---|
| 1 | Armar la SAE desde el borrador de la Et. 4 y completar lo de la agencia: aduana y modo según la reserva, tipo de declaración, número de cada visto bueno y lugar de embarque; la etapa marca lo que no cuadra. | A | **3** | SAE con 14 casillas numeradas, aduana, números de permisos (`st06.js:124-139`; `/tmp/ev6_tour_d_esen_dark_12_t6b.png`). **Faltan el tipo de declaración, el lugar de embarque y el modo** (DECISIONES, fila 17). La aduana es una lista de 3 opciones. Lo que no cuadra solo se ve en el acta (si hay inspección) o en el resultado. | Agregar las casillas «tipo de declaración» (exportación definitiva, embarque único con datos definitivos), «lugar de embarque» y «modo de transporte», calificadas contra la reserva. Al presentar, un aviso del sistema simulado que marque cada casilla que no cuadra con la reserva (aduana, modo, lugar), sin dar el valor. |
| 2 | Lista de soportes del par producto–destino, sin agregar lo que no aplica. | A | **3** | `docsFor` (`data.js:21`). Faltante y sobrante se detectan (prueba de lógica, líneas 22-28). Pero: (a) **marcar los 7 documentos da 14/20**, así que sobremarcar cuesta poco; (b) **certificado de venta libre del INVIMA para vestidos de baño** (`cases.js:128`, 96 casos) y posible para rosas preservadas: el INVIMA no regula textiles ni flores; (c) marcar el certificado de origen deja la consecuencia «Pagamos un permiso que el producto no necesitaba» (`/tmp/ev6_wrong_m_enen_light_15_result.png`), y ese certificado no es un permiso ni se pagó por la SAE. | El certificado de venta libre solo para jabones, cremas y dulces. Bajar `doc:*` a 10 y subir `clean` a 10, para que marcarlo todo dé ≤ 10/20. Consecuencia propia para el certificado de origen («la agencia adjunta documentos que la DIAN no pide; el expediente se demora»). Prueba: marcar todo ≤ 10/20; `swim` nunca trae `cvl`. |
| 3 | En la inspección, comparar lo declarado con los documentos (documental) o con la carga (física) y corregir con el dato soportado o aceptar la retención. | A | **3** | `rowsOf6` (`grade.js:23-31`). Variación ≤ 1 % conforme, repeso → corregir, caja sin rótulo → retención (`/tmp/ev6_demo_d_esen_dark_07_d4.png`). Pero: (a) **el acta escribe el dato correcto de los documentos al lado del declarado** (`st06.js:141-144`), así que el estudiante no compara nada; (b) **la inspección documental nunca siembra una diferencia** (`cases.js:132`: solo física), así que solo encuentra errores propios. | En el acta, mostrar en la columna de documentos el **nombre del documento** («lista de empaque», «tiquete de báscula», «factura») y no el número: el estudiante lo busca en su escritorio. Sembrar en la documental una diferencia entre factura y lista de empaque que llegue de la Et. 4. Prueba: el HTML del acta no contiene `c.fob` ni `c.doc.hs` cuando la SAE es distinta. |
| 4 | Presentar con tiempo para la terminal, la selectividad y la inspección, y que la autorización quede antes del cierre; rechazar un plan que no alcanza. | A | **3** | `slotOk6`/`slotFault6` con trampas visibles y su razón en el resultado (`st06.js:36`). Pero: (a) **escoger siempre la 2.ª cita da 9,13/10**: las buenas siempre son la 2.ª y la 3.ª (`cases.js:100-106`); (b) la hora a la que se presenta la SAE no influye (el reloj del escritorio es decorativo); (c) el camión sin margen de la Et. 5 nunca deja sin cita. | Mezclar el orden de las citas o poner 0–2 trampas antes de la buena. Que `c.now` avance con `spend()` y que una cita anterior a la hora del reloj quede «pasada». Que un camión sin margen (llegada ≥ cierre − 0,5 h) deje la física sin cita. Prueba: en 2.000 casos, ninguna posición fija da más de 4/10 en promedio. |
| 5 | FOB = total − flete − seguro en CPT y CIP, cada uno en su casilla; el total como FOB se rechaza; se entrega a la Et. 8. | A | **3** | `fobOf6` (`cases.js:82`); resultado con la cuenta: «USD 6,064.40 − flete USD 894.49 − seguro USD 27.29 = USD 5,142.62» (`/tmp/ev6_wrong_d_esen_dark_15_result.png`); `handoff.fobDecl`/`fobOk`. Pero **el acta revela el FOB correcto** y retirar la SAE no cuesta nada: con una SAE basura se llega a **100** (`tools/tmp/ev6/oracle_d.log`, `/tmp/ev6_oracle_d_esen_dark_03_record_reveals.png`). El error principal cuesta en promedio 9 puntos. | Que retirar y volver a presentar después de ver el acta **mantenga las notas de la primera SAE** (calificar `firstSae`) o cueste una segunda selectividad. Que el acta no muestre el FOB calculado (ver pregunta 3). Prueba de UI: SAE con FOB = total → acta → retirar → corregir → el ítem `fob` sigue en 0. |
| 6 | (N1) Inspección simultánea: atender lo que seleccione cada entidad; retener si la inscripción antinarcóticos de la Et. 1 quedó mal. | A | **2** | El acta es una sola, sin filas por entidad. **No se recibe la inscripción ante la Policía Antinarcóticos** (DECISIONES, fila 17). **El sello dice «DIAN · POLFA · ICA · INVIMA»** (`st06.js:156`; `/tmp/ev6_tour_d_esen_dark_15_t8.png`): la POLFA es la Policía Fiscal y Aduanera, no la Policía Antinarcóticos que nombra la fuente A6. | Sello «DIAN · ANTINARCÓTICOS · ICA · INVIMA». Una fila o nota por entidad en la física (p. ej. ICA revisa el fitosanitario; Antinarcóticos, la inscripción). Cuando la Et. 1 entregue `ponal` errado, retención con su razón. |
| 7 | Resolver una inspección sin perder el cierre da la sensación de haber salvado el envío. | B | **3** (prov.) | Insignia «Cabeza fría», Juan comenta y el aviso dice «sale en la salida reservada». No hay un momento en el escritorio que muestre que se salvó el cierre. | **Pendiente de jugadores.** Pregunta del piloto: «¿Qué habría pasado si pedías la otra cita?» Meta: ≥ 70 % nombra la salida perdida. |
| 8 | Ver que los errores de las etapas 1, 4 y 5 aparecen en la aduana hace sentir que el envío es uno solo. | B | **2** (prov.) | **`pendingLater` se guarda y no se lee en ninguna parte** (`kit/stage.js:71`, `grep`). Las consecuencias que las etapas 1 (`hs`, `rut`, `ponal`), 4 (`pl`) y 5 (`truck`) anuncian «en la Et. 6» nunca aparecen. Solo el camión tarde llega como «siguiente salida». | Leer `C.pendingLater` con `st===6` en `genCase6` y sembrarlo: subpartida distinta en el acta, SAE rechazada sin código 22, retención antinarcóticos, factura y lista que no cuadran, camión sin margen. Mostrarlo en el relevo («Logística advierte…»). Prueba de lógica con cada clave. |
| 9 | La SAE se llena al lado de la factura y la lista de empaque (en celular cambiando de panel) sin perder lo escrito. | A | **4** | En escritorio, la SAE y la factura se ven lado a lado (`/tmp/ev6_tour_d_esen_dark_12_t6b.png`). En celular, después de cambiar de panel quedan `["0603.11","1200","7082.00"]`, y también después de recargar (guardado a mitad del caso) (`tools/tmp/ev6/saepane_m_eses_dark.log`). | — |
| 10 | La selectividad se ve clara, dice el paso siguiente y no revela la diferencia. | A | **4** | Correo «Resultado de la selectividad: INSPECCIÓN FÍSICA … pida cita en la terminal cuando la carga esté allí» con botón «Abrir Inspección», y sello de color en la app (`/tmp/ev6_wrong_d_esen_dark_10_sel_mail.png`). No nombra ninguna diferencia. | — (el acta sí revela; va en la 3 y la 5). |
| 11 | El escritorio se reconoce como agencia de aduanas (expedientes, sello, sistema aduanero simulado) y se distingue de la oficina de logística. | A | **3** | Archivadores, ventana al muelle de inspección con inspector y **perro antinarcóticos**, tablero, monitor con formulario verde (`/tmp/ev6_wrong_d_esen_dark_03_desk.png`). Se distingue del puerto y avión de la Et. 5. Pero **el sello no se reconoce** (un rectángulo rojo de pocos píxeles) y la pantalla del sistema no tiene nombre ni rótulo. | Un sello de caucho y una almohadilla visibles sobre el escritorio, y que el monitor muestre «SISTEMA ADUANERO (SIMULADO)» o una barra con «SAE». Captura a 1280 y 390 px. |
| 12 | La SAE y el acta se ven como formularios reales, con casillas numeradas, número de solicitud y resultado de la selectividad. | A | **3** | La SAE tiene casillas 1–14 numeradas, número `SAE-…` y la nota «formulario simulado» (`/tmp/ev6_wrong_d_esen_dark_09_sae_filed.png`). El acta tiene número y sello, pero **son tarjetas sin numerar**, sin fecha ni hora, sin lugar, sin firmas ni resultado de la selectividad (`/tmp/ev6_wrong_d_esen_dark_13_record_signed.png`). Faltan las casillas de la pregunta 1. | En el acta: encabezado con fecha y hora de la cita, lugar (muelle o revisión en línea), tipo de inspección, filas numeradas y espacio de firma del funcionario (ficticio) y del auxiliar. |
| 13 | Nombra en orden los pasos (vistos buenos, SAE, terminal, selectividad, inspección, autorización, embarque, certificación, DEX) y en cuál la SAE se vuelve DEX. | B | **3** (prov.) | Lección 1 y su pregunta (`lessons.js:96-105`); la guía «Paso a paso». No hay ninguna actividad de ordenar los pasos; la DEX no se juega (es correcto, DECISIONES fila 18). | **Pendiente.** Pregunta del piloto: ordenar 9 tarjetas. Meta: ≥ 70 % ordena bien y nombra la certificación del transportador. |
| 14 | Para un producto y un destino nuevos, dice qué vistos buenos hacen falta y cuáles no. | B | **3** (prov.) | Tabla de permisos en la guía, lección 2 y `reviewQ('docs'/'extra')`. El ejemplo de vestidos de baño con el INVIMA puede enseñar algo falso (pregunta 2). | **Pendiente.** Pregunta: «Uchuva a Canadá; jabones al Reino Unido: ¿qué va con la SAE?» Meta: ≥ 70 % acierta las dos. |
| 15 | Correos con el agente de carga y el comprador con el lenguaje real (customs broker, export declaration, shipping authorization, customs inspection, held for inspection, anti-narcotics inspection, phytosanitary certificate, cleared for export), en contexto. | A | **2** | En los correos solo aparecen «Shipping authorization request», «Cleared for export», «Held by customs» y «anti-narcotics police». **No hay correo con el agente de carga.** «Customs broker», «export declaration», «held for inspection», «anti-narcotics inspection» y «phytosanitary certificate» solo están en lecciones y glosario (`lessons.js:134-144`). En modo mixto, la app de inspección mezcla frase en español con fechas en inglés: «Camión en la terminal: Wed Jan 20 · 13:30» (`/tmp/ev6_tour_d_esen_dark_14_t7b.png`). | Un correo del agente de carga («Is the shipment cleared for export? We need the export declaration number after loading») y un relevo que nombre el «phytosanitary certificate» y al «customs broker». Aviso al comprador con «held for inspection» y «anti-narcotics inspection» cuando aplique. Fechas en el idioma de la frase. Prueba de UI: el texto de los correos contiene los 8 términos en algún caso. |
| 16 | Avisa en inglés al comprador el estado, con el número de la SAE y, si hay demora, la nueva hora estimada. | B | **2** (prov.) | El juego redacta todo el correo; el estudiante escoge el estado y escribe el número. En «en inspección» dice «we will send the new estimate», **sin hora nueva** (`lessons.js:174`). | Pedir la nueva ETD (la siguiente salida) en un campo y calificarla. Cuerpo libre opcional calificado por «SAE», el estado y la hora. **Pendiente de jugadores.** |

## G · Funcionalidad (pasa / falla)

| # | Resultado | Evidencia |
|---|---|---|
| G1 | **Pasa** | Soportes, SAE, cita y acta se hacen con clic, toque y escritura en las 6 partidas. La etapa termina en autorizado o retenido; la DEX queda para la Et. 7 (`grade.js:75-77`, DECISIONES fila 18). La «inspección simultánea» es una sola acta genérica (ver pregunta 6). |
| G2 | **Falla** | No recibe nada de la Et. 1: ni subpartida, ni RUT, ni inscripción antinarcóticos (`genCase6` solo lee el relevo de la Et. 5). De la Et. 5 ignora `ctrNo`, `seal`, `vgm` y `reviewOk`. `from5` se calcula y no se usa (`cases.js:138`). Los errores que traen las etapas 1, 4 y 5 no llegan (`pendingLater` sin lector). Sí entrega `saeNo`, el estado y `fobDecl`/`fobOk`. |
| G3 | **Falla** | Se detectan: subpartida, faltante y sobrante, aduana, FOB igual al total, pesos y bultos, cita que no alcanza, acta mal resuelta y falsa alarma (`act` ≠ «ok»). **No existen** los errores de RUT sin código 22, inscripción antinarcóticos y modo distinto de la reserva. Además, la consecuencia del certificado de origen sobrante es falsa («pagamos un permiso»). |
| G4 | **Pasa** | Se aceptan «USD 4293.84», «$4,293.84», «4.293,84», «840 kg», «840kgs», «081090», «0810.90.00.00», «0810 90», «USA», «EE.UU.», «Japón», y el fitosanitario en minúsculas y sin guiones. La aduana es una lista. Se rechazan «0810» y «Colombia». Observación: «United States of America» y «Estados Unidos de América» se rechazan (`grade.js:15-16`). |
| G5 | **Pasa** | Todo bien → 100 con los 17 productos, los dos modos, los 5 destinos y FCA, CPT y CIP. 600 partidas al azar no rompen nada (prueba de lógica). Los relevos raros no lanzan excepción. Partidas `wrong` sin bloqueo. Latente: EXW y DAP → 98 (`grade.js:59`); un producto desconocido cae a práctica sin avisar. |
| G6 | **Pasa** | Inducción → 100 en escritorio y en celular. La guía tiene pestañas y la tabla de permisos. La solución tiene 6 pasos con los números del caso (`/tmp/ev6_demo_d_esen_dark_07_d4.png`). Las tres selectividades aparecen. El guardado a mitad del caso funciona. Hay código `TDC1-…` y `TEACH.d6` (`kit/teach.js:21`). Agencia, números y sistema dicen «ficticio» o «simulado». El arte (`art/customsAgency.js`) no tiene texto ni logos. |
| G7 | **Pasa** | 3.000 casos: siempre hay un camino a 100, y todo vacío da 0. Con la cadena desde la Et. 5 (60 casos de la prueba y 400 de la sonda) da 100. Observación grave fuera de la letra de G7: el oráculo del acta y la posición fija de la cita (preguntas 4 y 5). |
| G8 | **Falla** | Inicio con la SAE, art. 347 y 348, permisos ICA/FNC y el paso de SAE a DEX coinciden con A1, A2, A6 y A7. Pero: (a) **el acta de toda inspección física nombra a la «POLFA»** como entidad de la inspección simultánea; A6 y los documentos de la VUCE nombran a la Policía Antinarcóticos; (b) **certificado de venta libre del INVIMA para vestidos de baño**: ninguna fuente fechada lo respalda (el INVIMA cubre alimentos, medicamentos, cosméticos y dispositivos); (c) rosas preservadas sin fitosanitario: ninguna fuente de la ficha lo dice. |

## Nota promedio
- **Grupo A (11 preguntas):** 1, 2, 3, 4, 5, 6, 9, 10, 11, 12 y 15 = 3+3+3+3+3+2+4+4+3+3+2 = 33 → **3,00**.
- **Grupo B (5 preguntas, provisionales):** 7, 8, 13, 14 y 16 = 3+2+3+3+2 = 13 → 2,60.
- **G1–G8:** pasan G1, G4, G5, G6 y G7; **fallan G2, G3 y G8**.

## Hallazgos ordenados por impacto (con el arreglo concreto)
1. **El acta sirve de oráculo y retirar la SAE no cuesta nada → 100 con una SAE basura.**
   - Qué pasa: el acta muestra el FOB, la subpartida, los bultos y el peso correctos (`st06.js:141-145`), y «Retirar y corregir» borra el error (`st06.js:178`).
   - Evidencia: `tools/tmp/ev6/oracle_d.log` (SCORE 100) y `/tmp/ev6_oracle_d_esen_dark_03_record_reveals.png`.
   - Arreglo: calificar la **primera** SAE presentada, o cobrar una nueva selectividad al retirar después de abrir el acta. En el acta, la columna «documentos» nombra el documento y no da la cifra.
   - Prueba de UI: el flujo del oráculo da ≤ 75.
2. **La cita buena está siempre en la misma posición.**
   - Qué pasa: «siempre la 2.ª» da 9,13/10 (`cases.js:100-106`; `probe2.log`).
   - Arreglo: barajar el número y la posición de las trampas, con 0 a 2 trampas tempranas.
   - Prueba de lógica: ninguna posición fija da > 4/10 en promedio sobre 2.000 casos.
3. **Errores de etapas anteriores que nunca llegan a la aduana.**
   - Qué pasa: `pendingLater` no se lee; las claves `hs`, `rut` y `ponal` (Et. 1), `pl` (Et. 4) y `truck` (Et. 5) prometen consecuencias «Et. 6» que no ocurren. Un camión sin margen siempre consigue cita (400/400).
   - Arreglo: en `genCase6`, sembrar desde `pendingLater` (y `from5`) diferencias en el acta, rechazo de la SAE o retención, y anunciarlo en el relevo.
   - Pruebas de lógica, una por clave.
   - Afecta las preguntas 8 y 6, G2 y G3.
4. **«POLFA» en el sello de la inspección simultánea** (`st06.js:156`).
   - Arreglo: «DIAN · ANTINARCÓTICOS · ICA · INVIMA», como dicen A6 y la VUCE. Afecta G8 y la pregunta 6.
5. **Certificado de venta libre del INVIMA para vestidos de baño (y posible para rosas preservadas)** (`cases.js:128`).
   - Arreglo: solo para `cosmetic` y `candy`.
   - Rosas preservadas: confirmar con una fuente si necesitan fitosanitario y anotarlo en la ficha, o marcarlo «a verificar».
6. **Consecuencia falsa para el certificado de origen sobrante:** «pagamos un permiso que no necesitaba».
   - Arreglo: clave propia (`extraDoc`) con texto sobre la demora o el expediente desordenado, y otra para el sobrante de un permiso pagado (visto bueno del INVIMA).
7. **Sobremarcar es barato:** marcar todo da 14/20.
   - Arreglo: repartir 10 + 10 (ver pregunta 2).
8. **Faltan datos que pide la rúbrica.**
   - Qué falta: el tipo de declaración, el lugar de embarque y el modo en la SAE, y los errores de RUT y de modo.
   - Arreglo: casillas nuevas calificadas contra la reserva y el relevo de la Et. 1 (preguntas 1 y 12, G3).
9. **Inglés de oficio fuera de los correos** (pregunta 15).
   - Arreglo: correo del agente de carga; relevo y aviso con los 8 términos.
   - Arreglo: fechas en el idioma de la frase en la app de inspección. En modo mixto: «Camión en la terminal: Wed Jan 20», mientras la narración de Juan dice «mié 20 ene».
10. **El aviso de demora no lleva la nueva hora estimada** (pregunta 16).
    - Arreglo: campo «nueva ETD», calificado con la siguiente salida.
11. **Inconsistencia en el instructivo.**
    - Qué pasa: dice «Una inspección toma 1 h en el aeropuerto», y su pie de página (`SRC6.game`) dice «la inspección de 2 horas son ficticios» (`/tmp/ev6_wrong_d_esen_dark_12_record.png`).
    - Arreglo: «1 h en aeropuerto y 2 h en puerto» en `SRC6.game` y en `INSP_H6` (sin uso).
12. **Menores.**
    - Se lee «SAE SAE-2026-…» en el resumen del resultado (`st06.js:226`): quitar el prefijo.
    - En celular, la aduana de salida queda cortada («Bogotá · Aduana del Aeropu⌄», `/tmp/ev6_tour_m_esen_dark_12_t6b.png`): usar textos cortos en el `<option>`.
    - EXW y DAP dan 98 con todo bien: tratar todo término que no sea C como FCA.
    - Con el destino vacío en el relevo, el caso cae a EE. UU. sin avisar.
    - «United States of America» se rechaza.
    - El chip «Acta de inspección» sale en el paso del aviso de la inducción.

## Verificaciones pedidas
- **Afirmaciones sobre la aduana colombiana sin respaldo de las fuentes fechadas:**
  - POLFA en la inspección simultánea.
  - Certificado de venta libre del INVIMA para vestidos de baño.
  - Rosas preservadas sin fitosanitario.
  - «La DEX se presenta después de la certificación» tiene respaldo (A7). «Art. 348: ante la aduana donde está la mercancía» también (A7).
  - Los tiempos (1 h y 2 h de inspección, hora límite de 1,5 h y 12 h, tolerancia de 1 %) están marcados como estimados del juego.
- **Validación por expertos:** ningún texto la afirma. La guía, `rulesNote` y la ficha dicen «Pendiente de validación por expertos».
- **Empresas o logos reales:**
  - No hay logos. El arte no tiene texto.
  - Agencia, exportadora, NIT, números de SAE y mandato son ficticios.
  - Los compradores y transportadores vienen de etapas anteriores y también son ficticios.
- **Idioma:**
  - Con «todo en español», el relevo, la selectividad, el repeso y el aviso salen en español, sin botón de voz (`wrong_d_eses_light.log`, `saepane_m_eses_dark.log`).
  - Las voces son solo en inglés (`sayBtn` solo con documentos en inglés).
  - Hay mezcla de idiomas en modo mixto, en la app de inspección (hallazgo 9).

## Scripts y registros
- `node tools/tmp/ev6_probe.mjs` → `tools/tmp/ev6/probe.log`.
- `node tools/tmp/ev6_probe2.mjs` → `tools/tmp/ev6/probe2.log`.
- `node tools/tmp/ev6_play.mjs <tour|wrong|oracle|demo|guide|saepane> <d|m> <es|en> <en|es> <dark|light>` → `tools/tmp/ev6/*.log` y `/tmp/ev6_*.png`.
- No se corrió `npx playwright test`, por la instrucción de no usar el puerto 4173. Las comprobaciones de las pruebas de lógica se repitieron con las sondas de Node.
