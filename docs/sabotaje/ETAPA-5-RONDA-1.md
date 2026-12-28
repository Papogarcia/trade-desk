# Sabotaje · Etapa 5 «Reserva y transporte» · Ronda 1

**Probador:** QA independiente (no construyó la etapa).
**Fecha:** 28 dic. 2026, servidor Vite en modo test en `http://localhost:5181/`.
**Herramientas:** node (módulos de `src/chain/stage05` importados directamente), Playwright (Chromium) a 1366×900 y 390×844 táctil, tema claro y movimiento reducido. Scripts en `tools/tmp/sab5/` (`logic1.mjs` … `logic6.mjs`, `ui1.mjs` … `ui4.mjs`); capturas en `tools/tmp/sab5/shots/`.
**Línea base:** `npx playwright test tests/chain/stage05-logic.spec.mjs tests/chain/stage05-ui.spec.mjs` → 39 pasan, 1 se salta. Ninguna de las fallas de abajo la detectan esas pruebas.

**Preparación común (pasos «P»):** sembrar `localStorage['tradeDesk.game']` con
`{"lang":"es","chainSim":"en","mute":true,"music":false,"storySeen":true,"slots":[null,null],"chain":{"induct":"2026-12-01","s00":{"induct":"2026-12-01"},"s05":{"induct":"2026-12-01","cine":"2026-12-01","idx":2}}}`
→ `#press` → `#chainBtn` → `.czSt[data-st="5"]` → `#mPractice`. Para un caso fijo: `S=__td.chainState(); S.c=(await import('/src/chain/stage05/cases.js')).genCase5(semilla,idx,'2027-01-18',{…}); __td.render()`. «Jugar perfecto» = las respuestas de `__td.s05.perfect(S.c)`. La calificación es la real (`grade5`).

---

## Hallazgos

### 1 · ALTA — Enviar la solicitud de reserva vacía revela las respuestas (incluido el peso cobrable de 15 puntos)
- **Cómo:** P con un caso aéreo. Sin calcular el peso y sin llenar nada, ir a *Solicitud de reserva* → **Enviar**. Abrir *Correo* → la confirmación. (`ui4.mjs`, captura `shots/L_empty_request_conf.png`; conteo en `logic5.mjs`.)
- **Qué pasa:** la confirmación trae los valores correctos que el estudiante no escribió: «Piezas (estibas): 5 · **Peso cobrable (kg): 1500** · Código de manejo: PER». En 3.000 casos: el peso cobrable correcto aparece en **1.112 de 1.641** aéreos (68 %); el código de manejo correcto en 1.252; en marítimo, el equipo correcto en 990 de 1.359 y la consigna correcta en 364 de 554 refrigerados. Copiar el cobrable de la confirmación al campo *Peso* da los 15 puntos en 1.112 de 1.112 casos. Después se puede llenar la solicitud con lo que «dijo» el transportador y reenviarla.
- **Qué debería pasar:** el transportador solo puede devolver lo que se le pidió. Un campo vacío debería volver vacío o «por confirmar» (o no dejar enviar la solicitud incompleta), y el cobrable de la confirmación debería ser el que calcula la aerolínea a partir de lo que el estudiante mandó, nunca la respuesta del ejercicio.
- **Causa:** `src/chain/stage05/grade.js:16-20` (`requestTruth`: «a blank field takes the right value», por ejemplo `chargeable:…:chargeOf(c)`, `shc:q.shc||(…)`, `equip:…:c.equip`, `setpoint:…:c.temp[0]`); `src/chain/st05.js:167` deja enviar sin validar nada.

### 2 · ALTA — Revisión de la confirmación: marcar todo da casi todos los puntos
- **Cómo:** P, enviar la solicitud perfecta, en *Confirmación* tocar **las seis filas**, escribir en cada corrección el valor que uno mismo pidió (está en la solicitud) y enviar. Variante: tocar las seis y no escribir nada. (`logic1.mjs` prueba 2; `ui2.mjs` en celular.)
- **Qué pasa:** con 2 diferencias sembradas (todos los casos con `diff ≥ 1`, o sea casi todos) marcar todo y reescribir la solicitud da **18/20** de promedio (2.400 casos): las 4 falsas alarmas solo cuestan 2 puntos. Marcar todo sin escribir nada da **12/20**, más que un estudiante honesto que encuentra y corrige solo una diferencia (6 + 3 + 2 = 11). Al revés, con 1 diferencia (primer caso de práctica), **confirmar sin mirar** («Confirmar la reserva» sin marcar nada) da 11/20. En la prueba en celular, un estudiante apurado que marcó todo sacó 12/20 en esta parte sin una sola corrección.
- **Qué debería pasar:** una falsa alarma tiene que costar al menos lo que da encontrar una diferencia (la regla «alarm» dice que retrasa las correcciones reales), y confirmar sin revisar no debería dar más de la mitad. Por ejemplo: cada falsa alarma −6 hasta 0, sin tope de 2 puntos.
- **Causa:** `src/chain/stage05/grade.js:78-79` (`room=20-9*X.errs.length` → solo 2 puntos en juego por falsas alarmas con dos diferencias; con una, 11 puntos que se ganan sin marcar).

### 3 · ALTA — Corregir el cierre documental copiando la hora equivocada de la confirmación se califica bien
- **Cómo:** caso cuya confirmación trae la diferencia `docCut`. En *Confirmación* marcar «Cierre documental» y escribir como corrección **la misma hora que muestra la confirmación errada** (p. ej. «18:00»). (`logic1.mjs` prueba 1.)
- **Qué pasa:** aceptado en **435 de 435** casos. La diferencia sembrada es el mismo cierre **un día después** (misma hora), y la corrección solo compara HH:MM; el campo además pide «hora, p. ej. 14:00», así que el estudiante ni siquiera puede escribir el día, que es justamente lo que está mal.
- **Qué debería pasar:** la corrección de un cierre debe incluir el día (selector de día como en *Camión*, o aceptar «mié 20 18:00») y compararse con día y hora; copiar el valor errado nunca puede dar puntos.
- **Causa:** `src/chain/stage05/grade.js:34` (`S.docCut=T.docCut+24`) y `grade.js:38` (`fixOk5` con `isTime` compara solo `hh()`); `src/chain/st05.js:149` (placeholder solo de hora).

### 4 · ALTA — En la cadena, quién reserva sale de la factura tipeada en la etapa 4, y todo lo que no sea FCA/CPT/CIP se convierte en FCA
- **Cómo:** `genCase4(778,1,'2027-01-15',{product:'rose',term:'CPT'})`, jugar la etapa 4 perfecta pero escribir en la factura otro Incoterm®; pasar su `handoff` a `genCase5(9,1,'2027-01-18',{from:h})`. (Comando en la sección de scripts; también `logic2.mjs` prueba 2.)
- **Qué pasa:** con la proforma en **CPT** (nosotros contratamos el flete), si la factura dice FCA, CIF, DAP o EXW, la etapa 5 pone **FCA** y se inventa un agente del comprador («Harbor Gate Logistics»): el correo de relevo dice «el comprador nombró a su agente de carga» y se califica como correcto mandar la solicitud a ese agente. Un CIF o un DAP (los paga y los reserva el vendedor) se enseña al revés. Si la proforma misma trae FOB/CFR/CIF/DAP (posibles desde la etapa 2), pasa lo mismo.
- **Qué debería pasar:** quién reserva lo decide el contrato (la proforma o el pedido), no un error de tipeo de la factura; un término fuera de los tres debe mapearse por su significado (C y D: reserva el vendedor; E, F y FOB: el comprador) o mostrarse como error heredado de la etapa anterior, pero nunca inventar un agente.
- **Causa:** `src/chain/stage05/cases.js:72` (`from.inv.term` antes que `from.pi.term`) y `cases.js:74` (`if(!['FCA','CPT','CIP'].includes(c.term))c.term='FCA'`).

### 5 · ALTA — Un plan de camión imposible saca hasta 14/20
- **Cómo (marítimo):** en *Camión*, retiro del vacío **día 0, 00:00**, llegada a la terminal **día 0, 01:00** (antes de que la carga esté lista y con 20 h de carretera a Cartagena). **Aéreo:** hora de salida ilegible (`zz` o `9:3o`, el campo es texto libre y cuenta como «lleno»), llegada día 0 a las 00:00. (`logic1.mjs` prueba 6; `ui2.mjs`.)
- **Qué pasa:** marítimo **14/20** en 600 casos (llega antes del cierre 8 + tiempo libre 6); aéreo **10/20** (llega antes del cierre). La pantalla de resultado incluso dice «llega antes del cierre» como logro.
- **Qué debería pasar:** «llega a tiempo» y «tiempo libre» solo cuentan si el plan es posible (salida después de la carga lista, con el viaje y el llenado); una hora ilegible debe marcarse en el campo y no dejar sellar.
- **Causa:** `src/chain/stage05/grade.js:85` (si `P` no es número, `intime` ignora el viaje), `grade.js:88` (marítimo: `intime` solo mira `R<=cut`), `grade.js:89` (`free` no exige que el plan sea posible); `src/chain/st05.js:48` (el paso se marca hecho con cualquier texto).

### 6 · MEDIA — Un camión sin ningún margen recibe 20/20
- **Cómo:** poner la llegada **exactamente** a la hora del cierre (aéreo: salida = cierre − viaje). (`logic1.mjs` prueba 7.)
- **Qué pasa:** 20/20 en **600 de 600** casos. La consecuencia «El camión no tiene margen: no queda tiempo para la inspección aduanera» y la rúbrica (G3 «camión sin margen», pregunta 16 «con margen») nunca se activan por falta de margen.
- **Qué debería pasar:** exigir un margen mínimo antes del cierre (p. ej. 1–2 h en aéreo, unas horas en marítimo para la inspección) y decirlo en las notas del patio.
- **Causa:** `src/chain/stage05/grade.js:85` y `:88` (`R<=cut+1e-9`, sin margen).

### 7 · MEDIA — Los botones siguen diciendo «✓ Enviada» después de que editar un campo des-envía
- **Cómo:** P, enviar la solicitud, luego cambiar una letra en «Peso bruto». Igual: enviar la corrección y editar una corrección; enviar la VGM y editar la VGM. (`ui1.mjs` B, C, E; capturas `shots/B_stale_sent.png`, `shots/B_stale_sent_l_es.png`, `shots/B_stale_sent_m.png`.)
- **Qué pasa:** el estado pasa a no enviado (`reqSent:false`, `sent:false`, `vgmSent:false`), la confirmación desaparece del correo y el sello se apaga, pero el botón sigue en verde: «✓ Enviada: la confirmación está en el correo», «✓ Enviada (aún puedes editar)», «✓ VGM enviada (aún puedes editar)». El «aún puedes editar» es engañoso: editar **retira** el envío. La vista previa de la VGM muestra el valor nuevo como si ya se hubiera mandado.
- **Qué debería pasar:** al editar, el botón vuelve a «Enviar…» (o el texto dice «si editas, hay que reenviar»).
- **Causa:** `src/chain/st05.js:164`, `:166` y `:169` cambian el estado y llaman `refresh`, que solo actualiza pasos y sello (`src/chain/kit/desk.js:103-105`); los botones se dibujan en `st05.js:121`, `:142` y `:151`.

### 8 · MEDIA — Correcciones correctas que se rechazan (y no coinciden con lo que acepta la solicitud)
- **Cómo:** marcar la diferencia y escribir la corrección de distintas formas. (`logic1.mjs` pruebas 3 y 4; `logic2.mjs` prueba 1 para la solicitud.)
- **Qué pasa:** en la **solicitud** se acepta el destino por código o nombre («MIA», «LHR», «Toronto», «Londres»), pero en la **corrección** se rechazan: «MIA», «LHR», «YYZ», «NRT», «AMS», **«London Heathrow»**, «Toronto», «Tokyo Narita», «Montreal» (para «Montreal, QC»), «Róterdam». Equipo: se acepta solo «40RF»; se rechazan «40 RF», «40′ reefer», «40' refrigerado». Motonave: «MV Punta Gallinas» se rechaza si no trae el viaje («· 633N»).
- **Qué debería pasar:** la corrección del destino debe usar la misma regla que la solicitud (`destOk`); el equipo, aceptar el tamaño y el tipo en palabras o con espacio; la motonave, aceptar el nombre (y pedir el viaje solo si es lo que está mal).
- **Causa:** `src/chain/stage05/grade.js:38-39` (`fixOk5` exige que cada palabra del valor esperado, incluido el código entre paréntesis, esté en lo escrito).

### 9 · MEDIA — Escribir la unidad anula el número
- **Cómo:** Peso cobrable «1280 kg», VGM «13792 kg», peso bruto «842 kg», consigna «5 °C», «5°C», «+5» o «+05.0 °C». (`logic1.mjs` prueba 5; comando `num` en la sección de scripts.)
- **Qué pasa:** todos se leen como «no es número» → 0 puntos (15 en el peso, 4 en la consigna). Las reservas reales de refrigerados escriben la consigna con signo y unidad («+05.0 °C»).
- **Qué debería pasar:** quitar «kg», «kilos», «°C», «C» y aceptar el «+»; si algo sigue sin leerse, marcarlo en el campo antes de sellar.
- **Causa:** `src/chain/kit/num.js:3` (solo quita `$ € £ % USD COP`; el `+` no pasa la expresión) y `src/chain/stage05/grade.js:71`.

### 10 · MEDIA — Modo «Español + inglés»: los correos en inglés llevan los nombres de los campos en español
- **Cómo:** P (`chainSim:'en'`, interfaz en español). Enviar la solicitud, abrir la confirmación y escribir una corrección. (`ui3.mjs`; captura `shots/mprev_long_m_sea.png`.)
- **Qué pasa:** «Good morning, We confirm booking AWB-BKG-400507: • **Vuelo**: AC428 • **Aeropuerto de destino**: … • **Código de manejo**: GEN • **Cierre de recibo de carga**: Tue Jan 19 · 00:00 … Please check and let us know any amendment.» Y la corrección «Please amend the following…: • **Código de manejo**: PER • **Aeropuerto de destino**: Miami (MIA) … Everything else is correct.» Justo el texto que la rúbrica (17 y 18) usa para practicar el inglés del oficio.
- **Qué debería pasar:** las etiquetas de los documentos van en el idioma del documento (`elOf(S)`), no en el de la interfaz.
- **Causa:** `src/chain/st05.js:37` (`LB` usa `T()`, el idioma de la interfaz) usado en `st05.js:105` (`confMail`) y `st05.js:150` (`amendText`).

### 11 · MEDIA — El resultado muestra códigos internos en vez de palabras
- **Cómo:** sellar con una salida trampa y con respuestas equivocadas en la solicitud (`ui2.mjs`, `ui3.mjs`; captura `shots/result_bad_m_sea.png`).
- **Qué pasa:** «Escogiste PX206: **cut**.», «Escogiste MV Río Magdalena: **phys**.», «Escribiste: **ours**.», «Escribiste: **carrier**», «Escribiste: **no**.», y en ventilación «lo correcto es **open**». También en inglés («You chose PX206: cut.»).
- **Qué debería pasar:** traducir: «no alcanza el cierre de carga», «nuestro agente», «No», «Abierta», etc. (los textos ya existen en `demoSteps` y en los selects).
- **Causa:** `src/chain/st05.js:239` (`${o.fault}`), `:241` (`w(q.to)`), `:246` (`w(q.cold)`), `:249` (`w(q.vent)` y `${c.vent}`).

### 12 · MEDIA — La confirmación toma el error del estudiante como verdad: corregir con la lista de empaque se califica mal
- **Cómo:** caso aéreo con la diferencia `pieces`. En la solicitud pedir **3** piezas cuando la lista de empaque dice **4**. La confirmación sembrada muestra «4». Marcarla y «corregir» a 4. (`logic1.mjs` pruebas 11 y 12.)
- **Qué pasa:** en **407 de 407** casos la «diferencia sembrada» queda igual al valor real de la lista de empaque. Corregir a 4 se califica **mal** y el resultado dice que lo correcto era **3**. Pasa con cualquier campo (+1 pieza, +50 kg de cobrable, −3 °C de consigna): el juego enseña a defender un dato equivocado contra uno bueno.
- **Qué debería pasar:** cuando lo pedido no coincide con la lista de empaque, la «verdad» de la corrección debe ser el dato correcto (o aceptar ambos y explicar el error de la solicitud), y la diferencia sembrada no debe caer en el valor real.
- **Causa:** `src/chain/stage05/grade.js:18-20` (`requestTruth` usa `q.pieces`, `a.ch`, `q.setpoint`…) y `grade.js:75-77` (la corrección se compara con esa «verdad»).

### 13 · MEDIA — Aguacate: un comprador japonés recibe en Port Everglades (también en la solución de clase)
- **Cómo:** `demoCase5()` o cualquier caso de aguacate. Abrir la lista de empaque.
- **Qué pasa:** «Comprador: **Sakura Select K.K.** · Miami, FL», destino Port Everglades. Pasa en **264 de 521** casos de aguacate y en el caso fijo de la **solución de clase** (`demoCase5`: `buyer:'b5'`, `dest:'us'`). Además, todo el aguacate va a Estados Unidos.
- **Qué debería pasar:** si el destino de práctica es Estados Unidos, el comprador debe ser uno de Estados Unidos (b1); o usar otro destino real para Japón.
- **Causa:** `src/chain/stage05/cases.js:67` (`b=pick(['b1','b5'])` y `dest:B.dest==='jp'||B.dest==='ca'?'us':B.dest`).

### 14 · MEDIA — Teclado: al marcar una fila de la confirmación con Enter se pierde el foco
- **Cómo:** P, Tab hasta una fila de *Confirmación* (`[data-flag]`) → Enter. (`ui1.mjs` D, también en celular.)
- **Qué pasa:** la fila se marca, la pantalla se redibuja y el foco cae en `<body>`. Para revisar seis filas hay que volver a recorrer toda la página cada vez. (En el tablero y en los selects el foco sí vuelve.)
- **Qué debería pasar:** devolver el foco a la fila tocada (y, al marcar, quizá al campo de corrección que aparece).
- **Causa:** `src/chain/kit/desk.js:99` (`keyOf` no conoce `data-flag`; los botones `.dRow` no tienen `id`, `src/chain/st05.js:148`).

### 15 · BAJA — Cambiar la salida después de terminar deja todo a medias y reenviar borra la revisión sin avisar
- **Cómo:** P, completar todo, luego elegir otra salida en el tablero. (`ui1.mjs` F.)
- **Qué pasa:** la solicitud queda «no enviada», pero la corrección sigue «enviada» (`sent:true`) con sus marcas; el select «Motonave» de la solicitud sigue con la salida vieja (si se reenvía sin cambiarlo, pierde el punto). Al reenviar, **se borran todas las marcas y correcciones** sin aviso.
- **Qué debería pasar:** avisar que hay que rehacer la revisión, sincronizar la salida de la solicitud con el tablero (o al menos advertir que no coinciden) y poner `sent=false`.
- **Causa:** `src/chain/st05.js:165` (cambio de salida) y `:167` (`sendReq` vacía `flags` y `fix`).

### 16 · BAJA — Desmarcar una fila borra la corrección escrita
- **Cómo:** marcar, escribir la corrección, desmarcar y volver a marcar (`ui1.mjs` D2).
- **Qué pasa:** la corrección desaparece y hay que escribirla otra vez.
- **Causa:** `src/chain/st05.js:168` (`delete f[k]`).

### 17 · BAJA — Escape dentro de un campo abre «¿Salir de este caso?»
- **Cómo:** escribir en `#tk_pTime` y presionar Escape (`ui1.mjs` G).
- **Qué pasa:** aparece el diálogo de salida. Bien: el foco queda en «Quedarme» y el trabajo está guardado. Pero Escape en un campo suele ser «cancelar el autocompletar».
- **Qué debería pasar:** no abrir la salida cuando el foco está en un campo de texto.

### 18 · BAJA — Una corrección larga sin espacios se sale del recuadro de la vista previa
- **Cómo:** escribir 300 caracteres seguidos en una corrección (`ui2.mjs`; `shots/mprev_long_m_sea.png`).
- **Qué pasa:** el texto se corta fuera de la caja (`scrollWidth` 2.773 contra 252 px). La página no se desplaza a lo ancho.
- **Causa:** `src/chain/st05.js:72` (`.mailPrev` sin `overflow-wrap:anywhere`).

### 19 · BAJA — Relevos raros de la etapa 4
- **Cómo:** `logic2.mjs` prueba 4.
- **Qué pasa:** (a) `dest` fuera de la lista (`'de'`, vacío o `undefined`, posible con un guardado viejo o corrupto en `lastHandoff`) → **TypeError «Cannot read properties of undefined (reading 'air')»** dentro de `genCase5`: en la interfaz el botón «Cadena» no hace nada. (b) Un producto desconocido descarta la cadena **en silencio** y genera otro envío (uchuva a Toronto). (c) Campos vacíos se rellenan con los de **otro caso aleatorio** (`genCase4(seed+5)`): pedido de rosas con «cantidad» vacía («  cajas de…») y bruto de otro caso. (d) Bruto 999.999 kg → todos los vuelos tienen capacidad para 1.000 t y un camión de 1,5 h lo lleva.
- **Qué debería pasar:** validar el relevo, avisar en el escritorio qué se completó (como hace la etapa 4 con `patched`) y no aceptar pesos imposibles.
- **Causa:** `src/chain/stage05/cases.js:63` (`from` solo exige un producto conocido), `:72` y `:76` (`DESTS2[c.dest].air`).

### 20 · BAJA — Trampas con dos fallas; el resultado solo nombra la primera
- **Cómo:** `logic2.mjs` prueba 5 (5.000 casos).
- **Qué pasa:** 833 opciones fallan por dos razones (697 «cierre documental + físico», 136 «cierre + sin frío»). Si el estudiante elige un vuelo sin frío que además no alcanza el cierre, el resultado y la consecuencia solo hablan del cierre (etapa 7), nunca de la carga dañada (etapa 9).
- **Causa:** `src/chain/stage05/cases.js:38` y `:51` (`o.fault=f[0]`); `grade.js:52` califica solo `o.fault`.

### 21 · BAJA — Siempre 2 diferencias en la confirmación (la ficha dice 1–2)
- **Qué pasa:** `nErr=… 2+(r()<.3?0:0)` vale siempre 2 salvo en el primer caso de práctica; la expresión aleatoria no hace nada.
- **Causa:** `src/chain/stage05/cases.js:87`.

### 22 · BAJA — Mensaje equivocado cuando la hora del retiro es ilegible
- **Qué pasa:** con `pTime` ilegible, la consecuencia dice «El vacío se retiró muy pronto: la naviera cobra detención», aunque no hay hora de retiro.
- **Causa:** `src/chain/stage05/grade.js:89` (`free` falla con `P` = NaN y deja `lat:'free'`).

### 23 · BAJA — Celular: las tarjetas del tablero no dicen qué equipo hay
- **Qué pasa:** en 390 px la tarjeta dice «✓ equipo» / «✗ sin equipo»; en escritorio dice «✓ hay 40′ refrigerado». La rúbrica (10) pide no perder la columna de equipo. (`shots/app_board_m_sea.png`.)
- **Causa:** `src/chain/st05.js:126`.

### 24 · BAJA — La «línea de tiempo» del camión no existe
- **Qué pasa:** la ficha (Mecánica) promete un planificador con línea de tiempo y hay estilos `.tkLine`, pero *Camión* solo tiene dos filas de día y hora (`shots/app_truck_m_sea.png`). Ver el cierre y el tiempo libre en una barra ayudaría con los hallazgos 5 y 6.
- **Causa:** `src/chain/st05.js:74` (CSS sin uso) y `:153-159`.

### 25 · BAJA — Coherencia con la realidad (no cambia puntos)
- La confirmación de la naviera trae el **amarre «previsto»** (`c.dunnage`): es un dato del exportador, no de la naviera. También trae el **número y la tara del contenedor** antes del retiro; en la práctica se conocen al retirar el vacío (comodato o EIR). (`src/chain/stage05/lessons.js`, `confMail`.)
- En **FCA** la confirmación llega de la aerolínea o la naviera (`st05.js:105`), aunque reservó el agente del comprador; lo creíble es que la reenvíe ese agente.
- Todo lo marítimo sale por **Cartagena**, también a Yokohama (lo natural es Buenaventura); `DRIVE5.bun` existe pero nunca se usa (`cases.js:77`).
- El correo pide «enviar la VGM antes del cierre documental» y la ficha lista «VGM enviada tarde» como error, pero el momento del envío no se modela ni se califica.
- La solución «perfecta» marítima retira el vacío 71 h antes de la llegada (usa 71 de las 72 h libres; el contenedor lleno espera unas 40 h en planta), lo contrario de lo que pide la lección («no retires el vacío muy pronto») (`grade.js`, `perfect5`).
- Elegir una salida que llega **después de la fecha del comprador** deja en promedio **78/100** («Bien, con detalles por corregir») cuando el resto está bien (`logic1.mjs` prueba 8): el envío que rompe la venta pesa menos que la parte de la confirmación.
- «aguacate **hass** fresco» / «fresh **hass** avocados» en el correo de relevo (`lessons.js`, `handoverMail`, `toLowerCase()`).

---

## Lo que intenté romper y no pude
- **Dos pestañas:** al guardar en una, la otra muestra «La partida cambió en otra pestaña» y deja de guardar (`ui4.mjs` M).
- **Recargar a mitad del caso:** «¿Sigues donde ibas?» devuelve las respuestas idénticas, incluidas marcas, correcciones, VGM y camión (`ui1.mjs` H).
- **Enviar dos veces** la solicitud, la corrección o la VGM: no duplica nada ni rompe el estado.
- **Horas imposibles o raras:** `24:00`, `00:60`, `-1:00`, `2:30 pm`, `14:30:00`, dígitos de ancho completo y arábigos se rechazan; `1430`, `930`, `14 30`, `14h`, `9h30`, `7.05` y ` 7:05 ` se leen bien (`logic1.mjs` prueba 9). («14,30» se rechaza; la rúbrica no lo pide.)
- **VGM:** coma, punto y miles (`13.792`, `13,792`, `13792,9`) se aceptan dentro de ±1 kg; sin tara, sin amarre o sin enviar se rechaza; sin la solicitud enviada no se puede enviar.
- **Generador:** en 20.000 casos (`diff:3`) siempre hay una salida válida, y **ninguna** salida «válida» falla al recalcular con los números de la tabla (el arreglo de emergencia de `cases.js:86` nunca se activa); ninguna válida tiene menos de 30 min de margen (`logic6.mjs`).
- **Productos de la etapa 1 (`fl_*`):** `fl_preserved` sin frío y con PEF o GEN; `fl_roseplant` y `fl_hydr` con frío y PEF; la cadena conserva producto, PO, factura y pesos.
- **Cadena perfecta 2 → 3 → 4 → 5** (400 casos): solo llegan FCA, CPT y CIP, sin errores (`logic2.mjs` prueba 3).
- **Celular 390×844:** tablero, solicitud, peso y camión sin desplazamiento lateral.
- **HTML o emojis** en los campos: se escapan; un texto largo no rompe la página (solo la vista previa, hallazgo 18).
- **Escape:** el diálogo de salida enfoca «Quedarme» (en la etapa 2 enfocaba «Salir»). Flechas en el tablero y en los selects conservan el foco.
- **Inducción:** no da insignias ni mejor puntaje, y el código del profesor lleva el modo.
- **Fuentes:** la Resolución 0004 de 2016 de la DIMAR existe y es sobre la masa bruta verificada (búsqueda web, 28 dic. 2026); la regla 1:6.000 y el redondeo a 0,5 kg, PEF/PER/PEP y «consigna nunca por debajo de la temperatura de transporte» coinciden con lo que cita la guía.

## Scripts
- `node tools/tmp/sab5/logic1.mjs` — correcciones, revisión, camión, horas, VGM, verdad de la solicitud (hallazgos 2, 3, 5, 6, 8, 9, 12).
- `node tools/tmp/sab5/logic2.mjs` — destino en la solicitud, Incoterm® de la cadena, relevos raros, generador (4, 19, 20).
- `node tools/tmp/sab5/logic3.mjs` · `logic4.mjs` — plan perfecto marítimo, puertos y destinos (13, 25).
- `node tools/tmp/sab5/logic5.mjs` — solicitud vacía (1). `logic6.mjs` — recálculo de las fallas (no se pudo romper).
- `node tools/tmp/sab5/ui1.mjs [m] [light] [es]` — botones «Enviada», foco, cambio de salida, Escape, recarga, texto largo (7, 14, 15, 16, 17, 18).
- `node tools/tmp/sab5/ui2.mjs [m] [air]` — celular y resultado con respuestas malas (2, 5, 11, 18, 23). `ui3.mjs` — idioma de los correos (10, 11). `ui4.mjs` — teclado, solicitud vacía, dos pestañas (1).
- Incoterm® de la factura (hallazgo 4):
  `node -e "Promise.all([import('./src/chain/stage04/cases.js'),import('./src/chain/stage04/grade.js'),import('./src/chain/stage05/cases.js')]).then(([a,b,c])=>{for(const t of ['FCA','CIF','DAP','EXW','']){const c4=a.genCase4(778,1,'2027-01-15',{product:'rose',term:'CPT'}),x=b.perfect4(c4);x.term=t;const h=b.grade4(c4,x).handoff;const c5=c.genCase5(9,1,'2027-01-18',{from:h});console.log('PI',h.pi.term,'factura',t,'→',c5.term,c5.buyerFwd||'')}})"`
