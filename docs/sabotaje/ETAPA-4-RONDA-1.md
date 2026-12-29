# Sabotaje · Etapa 4 «Documentos» · Ronda 1

**Probador:** QA independiente (no construyó la etapa). No se tocó `src/`, `tests/`, documentos existentes ni git.
**Fecha:** 29 dic. 2026. Copia estable `/home/claude/ev5` (commit `c5c886e`), servidor `http://localhost:5191/?test=1`.
**Herramientas:** node importando la lógica de las etapas 2 a 6; Playwright (Chromium) a 1280×900, 390×844 y 844×390 táctil, 320×568; interfaz ES / EN / mixta.
**Guiones (en `/tmp/sab4`, se corren desde esa carpeta):**
- Lógica: `l1` (cadena 2→3→4, nueve Incoterms y lugares), `l2` y `l3` (relevos rotos), `l4` (orden de compra), `l5` (respuestas equivalentes y trucos), `l6` (casos generados con versiones viejas: `6d9b4e3`, `7bcc898`, `fc522dd`), `l7` (estrategias, azar, textos enormes), `l8` (errores de la 4 hacia 5 y 6).
- Interfaz: `u1` a `u9`, con el nombre de la prueba como argumento. Ejemplo: `node u1.mjs escModal`. Capturas en `/tmp/sab4/shots`.

**Preparación «P»:** la de `lib.mjs` (`store()` y `begin()`): partida con la inducción y la cinemática de la 4 ya vistas → `#press` → `#chainBtn` → `.czSt[data-st="4"]` → `#mPractice` o `#mChain`. «Jugar perfecto» = `__td.s04.perfect(S.c)`.

**Resumen: 24 hallazgos: 6 altos, 8 medios, 10 bajos.** Los altos 1, 2 y 6 y los medios 10 y 11 son del kit común, del guardado o del panel: afectan a todas las etapas hechas con el kit. Solo la etapa 6 (de las del kit) está abierta a jugadores; el 1, el 2 y el 6 ya la alcanzan a ella.

---

## Altos

### 1 · ALTA — Cerrar «¿Sigues donde ibas?» con Escape o × hace perder el caso guardado
- **Dónde:** `src/chain/kit/stage.js:46` (`S['wipAsked'+key]=true` se pone antes de abrir el modal y nada lo devuelve a `false` si se cierra).
- **Pasos:** P → escribir algo en la factura → Salir → `#mPractice` → aparece la pregunta → Escape → `#mPractice` otra vez. `node u1.mjs escModal`.
- **Qué pasa:** la segunda vez no pregunta: empieza un caso nuevo y lo guarda encima. El número «MI-TRABAJO» queda en `""`, en pantalla y en `localStorage`.
- **Qué debería pasar:** cerrar la ventana no decide nada; al volver a entrar, pregunta otra vez.
- **Arreglo:** poner `wipAsked=false` al cerrar sin escoger, o decidir solo con los dos botones y no usar la marca.

### 2 · ALTA — Practicar borra sin avisar el caso a medias de la cadena, y al revés
- **Dónde:** `src/chain/kit/desk.js:104` (un solo `D.wip` por etapa) y `kit/stage.js:46` (solo pregunta si `D.wip.mode===mode`).
- **Pasos:** P con un relevo de la etapa 3 → `#mChain` → escribir la factura → Salir («Tu trabajo queda guardado: puedes seguir este caso después…») → `#mPractice`. `node u1.mjs wipModos`.
- **Qué pasa:** no hay pregunta. El guardado pasa de `chain` a `practice`; al volver a la cadena la factura está vacía.
- **Qué debería pasar:** cumplir la promesa del modal de salida.
- **Arreglo:** guardar por modo (`D.wip.chain`, `D.wip.practice`), leyendo todavía el formato actual para no romper partidas.

### 3 · ALTA — Con CFR o FAS no existe la respuesta correcta
- **Dónde:** `src/chain/st04.js:150`: el selector trae EXW, FCA, CPT, CIP, DAP, FOB y CIF. La etapa 2 ofrece nueve (`TERMS2`, `stage02/data.js:77`), incluidos **CFR y FAS**.
- **Pasos:** `node l1.mjs` y `node u7.mjs cfr`.
- **Qué pasa:** en 60 de 60 envíos con cada uno, lo máximo es **96** y sale «Buen puntaje, pero con un error grave». La proforma dice CFR y el estudiante no puede escribirlo.
- **Arreglo:** armar el selector con `TERMS2`. Prueba: los nueve términos de punta a punta, comprobando que la respuesta perfecta esté entre las opciones.

### 4 · ALTA — Si la proforma trae un lugar que el juego no reconoce, copiarla bien se marca mal
- **Dónde:** `termPlaceOk`, `src/chain/stage04/grade.js:60`: `want` puede ser `'other'`, pero se exige `got!=='other'` y `got===want`. Ninguna respuesta cumple las dos.
- **Pasos:** en la etapa 2, escribir como lugar «Airport of destination», «Rionegro» o el aeropuerto equivocado. `node l1.mjs` y `node u7.mjs lugar`.
- **Qué pasa:** −4 y «error grave». La corrección dice: «Escribiste: **FCA Airport of destination**. — **FCA Airport of destination**», lo mismo en los dos lados. El modo solución también queda en 96 (`u6.mjs solucion`).
- **Con qué frecuencia:** siempre que el lugar escrito en la 2 no se reconozca. «El Dorado» en un envío marítimo también (17 de 60).
- **Arreglo:** si `want==='other'`, aceptar el mismo texto normalizado o el lugar correcto del término; mejor aún, tratarlo como la subpartida errada (`hsBad`): decir que venía mal y pedir el correcto.

### 5 · ALTA — El total errado de la etapa 2 se convierte en «lo acordado» con el comprador
- **Dónde:** `applyInherit`, `src/chain/stage04/cases.js:66`: con `piDiff` la «proforma errada» se inventa (`total × 1,04`) y la orden de compra usa `c.pi.total`, que es **el total que el estudiante escribió mal**.
- **Pasos:** `node l4.mjs` y `node u7.mjs ordenDeCompra`. Ejemplo (café, 275 sacos): trato real **109.359,25**; el estudiante escribe **98.423,33** en la proforma.

| Papel en la etapa 4 | Total |
|---|---|
| «Factura proforma aceptada» | 102.360,26 (cifra que nadie escribió) |
| Orden de compra: «with what we agreed. The pro forma we received had wrong figures» | 98.423,33 (el error del estudiante) |
| Trato real de la etapa 2 | no aparece |

- **Qué pasa:** el error queda premiado como la verdad y la cifra buena se pierde en 4, 5 y 6. Además la proforma dice «Manda el total que aceptó el comprador» junto a un total que el correo desmiente.
- **Arreglo:** que el relevo de la 2 lleve también el total y el unitario acordados (`total` calculado en `stage02/grade.js:109`); la orden de compra muestra esos y la proforma muestra lo que el estudiante escribió. El `× 1,04` solo haría falta si el error fue de otro dato.

### 6 · ALTA — Un código de resultado puede ejecutar código en el panel del profesor
- **Dónde:** `src/teacher/main.js:65` (`kitTable`): `${(r.p||{})[p]??'—'}` y `${r.sc}` van sin `esc()`. Vale para `d2` a `d9`; las tablas de las etapas 0 y 1 tienen el mismo patrón (`${r.p.dofa}`, `${r.p.hs}`).
- **Pasos:** `node u9.mjs profesor`: código `TDC1-…` con `p.inv = "<img src=x onerror=…>"` → pegarlo en `#addC`. El guion **se ejecutó** en la página del profesor (`window.__pwn === true`).
- **Por qué alta:** el código lo escribe el estudiante y lo abre otra persona.
- **También:** no se valida nada. Acepta `sc: 9999` y `inv: -5`, que entran al promedio; un `st` desconocido sale como «undefined/25».
- **Arreglo:** en `readResultCode`, pasar `sc`, `s` y cada parte a número y limitarlos a su rango; rechazar etapas desconocidas; y `esc()` en todo lo que se pinta.

---

## Medios

### 7 · MEDIA — El número de factura con HTML se ejecuta en la etapa 6
- **Dónde:** `src/chain/st06.js:91`: la nota del fitosanitario (`para la factura ${c.doc.invNo}`) entra sin `esc()`; la función `ex` (línea 85) solo escapa el número. Sale de `handoff.invNo` (`stage04/grade.js:169`).
- **Pasos:** `node u4.mjs`: número `FV<img src=x onerror=…>`, sellar la 4, pasar a la 6 y abrir «El expediente» con un producto vegetal. Queda un `<img>` real y el guion corre. En la 4 y en la 5 el mismo texto sale escapado.
- **Por qué no es alta:** solo afecta a quien lo escribe.
- **Arreglo:** `esc(c.doc.invNo)` en las dos versiones de esa nota.

### 8 · MEDIA — Valores imposibles de las etapas 2 y 3 pasan y se vuelven «la respuesta correcta»
- **Dónde:** `stage04/cases.js:83-84` (solo pide `Number.isFinite`); `fobOf` no tiene piso.
- **Pasos:** `node l3.mjs`, `node u7.mjs fobNegativo`.
- **Qué pasa:** con un total menor que el flete, la declaración muestra **«FOB value (USD) −71.35»** y la app de origen «mercancía sin flete ni seguro: USD −71.35»; para sacar 100 hay que escribir `-71.35`. Con `0`, `-3` o `2,5` estibas, o bruto `0` o menor que el neto, esos son los datos «correctos» de la factura. Con bruto `-3`, 13 de 24 casos ni siquiera llegan a 100.
- **Arreglo:** tratar como dato en blanco (el colega lo completa) toda cantidad que no sea mayor que cero, estibas no enteras, bruto ≤ neto y total ≤ flete + seguro.

### 9 · MEDIA — Volver a «Jugar la cadena» en la 4 cambia el envío sin decirlo
- **Dónde:** `kit/stage.js:54` pasa `lastHandoff`; `genCase4` solo lo acepta si `stage===3` y, si no, inventa un caso.
- **Pasos:** `node u3.mjs repetirCadena`: sellar la 4 en cadena → Cadena → etapa 4 → «Jugar la cadena».
- **Qué pasa:** el pedido PO-2027-416 pasa a ser **PO-2027-423**, de práctica, con el rótulo «Cadena completa · etapa 4 de 9». Al sellarlo reemplaza el relevo: la etapa 5 sigue con un envío que nunca se vendió ni se empacó. No se puede repetir la 4 con el envío real.
- **También:** entrar a la cadena en la 4 sin relevo, o con el de otra etapa, da un caso inventado sin aviso (`u3.mjs saltar`).
- **Arreglo:** guardar el relevo de cada etapa por separado y leer el de la 3; si no existe, decirlo en pantalla.

### 10 · MEDIA — Con el almacenamiento del navegador lleno, el juego dice que guardó y no guardó
- **Dónde:** `src/core/state.js:23` (`catch(e){}`) y `kit/desk.js:117`.
- **Pasos:** `node u2.mjs lleno` (`setItem` lanza `QuotaExceededError`).
- **Qué pasa:** se juega y se califica sin errores, pero no queda nada en disco y el modal de salida sigue prometiendo «Tu trabajo queda guardado».
- **Arreglo:** que `saveG` devuelva si pudo; avisar una vez y cambiar el texto del modal.

### 11 · MEDIA — Recargar después de sellar pierde la corrección y el código para el profesor
- **Dónde:** `kit/stage.js`, `seal()`: borra el caso a medias y guarda solo puntaje, reglas y tiempo.
- **Pasos:** `node u1.mjs recargaCadaPaso` (último paso).
- **Qué pasa:** el 100 queda en `runs`, pero vuelve al título. No hay forma de volver a ver qué se corrigió ni de copiar el código.
- **Arreglo:** guardar el último resultado (o al menos su código) y ofrecer «Ver mi último resultado».

### 12 · MEDIA — Con orden de compra o tiquete de báscula, los textos mandan al papel equivocado
- **Dónde:** `stage04/lessons.js` (`CALL4.inv`, `TIPS4.inv`), `st04.js` (`NOW.inv`, `demoSteps`, `juanSays`, `itemText` de `weights`).
- **Pasos:** `node u7.mjs ordenDeCompra` y `node u8.mjs bascula2`.
- **Qué pasa:** quien copió la proforma errada saca 90 y Juan le dice **«Copia el trato de la proforma final»**, que fue justo lo que hizo. La solución repite «El trato se copia de la proforma final» sobre las cifras de la orden de compra. Con báscula, la corrección da el peso del tiquete y lo atribuye a la «lista de empaque».
- **Arreglo:** una variante de esos textos cuando hay `c.piBad` o `c.weighed`.

### 13 · MEDIA — Una misma respuesta «universal» gana puntos en todos los casos
- **Dónde:** `descOk` y `portOk`, `stage04/grade.js:57-59`.
- **Pasos:** `node l7.mjs` y `node l5.mjs`.
- **Qué pasa:** «fresh cut roses soap green coffee candy swimwear gooseberry passion fruit» da 5/5 en los 2.000 casos. Una lista con todos los aeropuertos y puertos da 2,8 de 4 en promedio. «**not** Tokyo Narita (NRT)» y «Tokyo Narita (NRT) or New York (JFK)» también valen como puerto.
- **Arreglo:** rechazar la descripción que nombra otro producto del juego y el puerto con dos lugares o negado (`dropNeg` ya existe para las correcciones).

### 14 · MEDIA — Casos guardados antes del cambio de Japón castigan la respuesta que enseña la tabla
- **Dónde:** el caso guarda `c.origin` y `originOk4` (`stage04/data.js`) lo compara con ese valor viejo.
- **Pasos:** `node l6.mjs` y `node u2.mjs wipViejo`. Rosas a Japón guardadas con `gsp`: la tabla de hoy dice que no llevan prueba; escoger «Ninguna» da **85**.
- **Con qué frecuencia:** 411 de 3.000 casos viejos (14 %). La 4 aún no está abierta a jugadores, así que hoy solo afecta partidas de prueba.
- **Arreglo:** al retomar un caso, recalcular `origin` con `originFor(c.dest,c.eur,c.product)`.

---

## Bajos

15. **Número de factura escrito de otra forma.** «FV 2027 0476», «FV20270476», «2027-0476» y con guion largo pierden 2 puntos (`grade.js:133`), aunque la corrección de la DEX sí compara por dígitos. `l5.mjs`.
16. **Decimales con tres cifras.** «5834.000» y «284.000» se leen como miles y pierden 4 puntos sin aviso (`kit/num.js`). `l5.mjs`.
17. **Correcciones con cola.** «0810.90.50.00 99 or 0603.99», «X or Y» y «anything but X» valen como corrección de subpartida y consignatario (`fixOk`). `l5.mjs`.
18. **La frase propia acepta relleno.** Pasa con «…today banana banana banana» y con una amenaza al final. `l5.mjs`.
19. **Tolerancia de 1 dólar en el total** (`grade.js:140`): 5.833,00 por 5.834,00 da 100, mientras el texto dice que «cualquier diferencia frena el pago».
20. **Se pierde lo último que se escribió** si se recarga antes de 300 ms; quien escribe de corrido no guarda hasta que hace una pausa (`desk.js:104`). Guardar también en `pagehide`. `u1.mjs recargaRapida`.
21. **Teclado:** al abrir un mensaje con Enter el foco cae al inicio de la página. Se puede terminar, con más Tab. `u5.mjs teclado`.
22. **El botón de salida dice «Salir (se pierde el caso)»** (`desk.js:75`) y el modal dice lo contrario.
23. **Café:** la lista de empaque dice «Cajas 275» y «Caja — cm» cuando van sacos (`st04.js:108`). `u7.mjs bascula`.
24. **Caso guardado dañado** (`c:{}` o una app inexistente): «Seguir el caso» no hace nada visible y deja un error en consola. Recargar y «Empezar uno nuevo» sí funciona. `u2.mjs wipDanado`.

**Observación, no contada:** el repaso del cuaderno trae siempre la misma pregunta fija por regla (`reviewQ`), aunque el kit lo describe como preguntas con números nuevos. No da puntos.

---

## Lo que se probó y salió bien

- **Clics:** doble clic en practicar, enviar y origen, triple clic en las diferencias, sello pulsado 8 veces más Enter, y «Siguiente caso» 3 veces: una sola partida, un solo avance, sin insignias dobles (PC y celular). La etapa no tiene arrastre; no da XP ni dinero.
- **Recargar en 8 momentos** (inicio, correos, factura, origen, marcas, correcciones, frase, enviado): mismo caso y mismas respuestas.
- **Dos pestañas:** la vieja avisa, deja de guardar y al recargar sigue bien.
- **Guardados dañados:** `s04` como texto, arreglo o nulo, contadores raros, `lastHandoff` y `pendingLater` rotos, `chain` nulo y cinco partidas corruptas: abre y se juega.
- **Versiones viejas:** 9.000 casos de tres versiones (de 2 a 5 diferencias, subpartida de 6 dígitos): sin excepciones y siempre se puede sacar 100. Solo falla el origen (hallazgo 14).
- **Campos:** vacíos, negativos, enormes, letras, emojis y HTML en números bloquean el sello con aviso. En la 4 y la 5 el HTML siempre sale escapado.
- **Números y nombres equivalentes:** coma o punto, `$`, `USD`, `kg`, mayúsculas; subpartida con 6, 8 o 10 dígitos; ciudad, código o «Aeropuerto de…».
- **Estrategias (2.000 casos):** vacío 0; marcar todo 0; al azar 8 en promedio; copiar los papeles sin revisar nada 51 en promedio y 72 como máximo. Puntaje siempre entero entre 0 y 100; las partes suman 100.
- **Textos de 100.000 letras** o 20.000 cifras: la calificación no pasa de 150 ms.
- **Relevo 4 → 5 → 6** con cada campo de la 4 dañado (30 envíos por variante): sin excepciones; jugar bien da 100 en 5 y 6.
- **Idioma y tamaño a mitad** (cinco combinaciones y cinco tamaños): nada cambia ni se desborda. El tema se miró en claro y oscuro. En el escritorio no hay controles de tema ni volumen, así que ese cambio no se puede hacer a mitad del caso.
- **Sin internet:** se termina con 100 y la solución abre. Se probó cortando la red con la página ya cargada, no la PWA instalada.
- **Solo teclado:** caso completo con 100. Escape en la frase no la borra.
- **Atrás del navegador:** sale del juego, y al volver el caso sigue guardado.
- **Solución** en 16 envíos con errores heredados y tres modos de idioma: 100 en todos salvo el lugar (hallazgo 4).
- **Inducción:** «Siguiente» queda bloqueado en los pasos de hacer y una factura mal escrita no avanza. Guía, buscador, lecciones, repaso, reglas y ayuda: sin errores ni textos rotos.
- **Sesión larga:** 90 casos seguidos; memoria de 12,4 a 13,5 MB, sin fuga; guardado de 9 KB.
- **Clics al azar:** unos 4.000 en tres partidas. El único error fue de la etapa 0, a donde llegaron los clics (`Cannot set properties of undefined (setting 'fsf')`); no lo investigué.

## Límites
- La sesión larga fue de 90 casos acelerados por guion, no de 30 minutos de reloj.
- El celular es emulación de Chromium; no se probó un equipo real ni Safari.
- La inducción completa hasta el sello no se repitió aquí: se probaron sus primeros pasos y las salidas.
- El sonido y las voces no se escucharon.
- No se corrió la suite del repositorio.
