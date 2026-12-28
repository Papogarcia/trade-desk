# Sabotaje · Etapa 6 «Trámite aduanero» · Ronda 1

**Probador:** QA independiente (no construyó la etapa). No se tocó `src/` ni `tests/`; nada se confirmó ni se subió.
**Fecha:** 28 dic. 2026. Servidor Vite en modo test ya levantado en `http://localhost:5181/` (no se arrancó ni se detuvo ningún servidor; no se corrió `npx playwright test`).
**Herramientas:** node importando `src/chain/stage02…06` directamente; Playwright (Chromium) a 1280×800 y 390×844 táctil, tema oscuro y claro, interfaz ES / mixta / EN.
**Scripts (se pueden volver a correr desde la raíz del proyecto):**
- Lógica: `tools/tmp/sab6_logic1.mjs` (invariantes, 16.000 casos), `sab6_logic2.mjs` (citas), `sab6_logic3.mjs` (entradas adversarias), `sab6_logic4.mjs` (relevos de la etapa 5 rotos), `sab6_logic5.mjs` y `sab6_logic5b.mjs` (cadena completa 2→6 con cada Incoterm®), `sab6_logic6.mjs` (partes, estados, 20.000 respuestas al azar), `sab6_logic7.mjs` (casos de inducción y solución).
- Interfaz: `tools/tmp/sab6_ui_1.mjs [m] [light]` (caso completo con clics reales y recarga), `sab6_ui_2.mjs [es|mix|en]` (retirar SAE, marcas, citas, teclado, reglas), `sab6_ui_3.mjs [es|mix|en] [m]` (solución, inducción, ayuda + Escape), `sab6_ui_4.mjs [es|mix|en] [m]` (pantalla de resultado), `sab6_ui_esc.mjs` (Escape en una casilla). Capturas en `/tmp/sab6_*.png`.

**Preparación común (pasos «P»):** sembrar `localStorage['tradeDesk.game']` con
`{"lang":"es","chainSim":"es","mute":true,"music":false,"storySeen":true,"slots":[null,null],"chain":{"induct":"2026-12-01","s00":{"induct":"2026-12-01"},"s06":{"induct":"2026-12-01","cine":"2026-12-01"}}}`
→ `#press` → `#chainBtn` → `.czSt[data-st="6"]` → `#mPractice`. Para un caso fijo: `S=__td.chainState(); S.c=(await import('/src/chain/stage06/cases.js')).genCase6(semilla,idx,S.c.base,{…}); __td.render()`. «Jugar perfecto» = `__td.s06.perfect(S.c)`.

---

## Hallazgos (ordenados por severidad)

### 1 · ALTA — El botón «Reglas» de la etapa 6 revienta: el modal no abre y hay error de página
- **Dónde:** `src/chain/st06.js:213` (`rules:['docs','extra',…]`) + `src/chain/kit/desk.js:121` (`rulesModal` hace `T(def.RULE[k])` para cada regla). `RULE6`/`WHY6`/`RULE_SRC6` (`src/chain/stage06/data.js`) no tienen la clave `extra` (solo `LATER6.extra`).
- **Cómo:** P → en cualquier momento del caso tocar el ícono de reglas `#czGuide`. Script: `node tools/tmp/sab6_ui_2.mjs es` (campo `rules` vacío y `errs`).
- **Qué pasa:** `TypeError: Cannot read properties of undefined (reading '1') at T (view.js:38) … at rulesModal (kit/desk.js:121)`. No aparece ningún modal; el estudiante no puede ver las reglas ni sus fuentes fechadas en toda la etapa (G6/G8).
- **Qué debería pasar:** el modal lista las 8 reglas con su porqué y su fuente.
- **Arreglo sugerido:** agregar `RULE6.extra`, `WHY6.extra` y `RULE_SRC6.extra='permits'` (p. ej. «No marques permisos que no aplican: un certificado de origen o de venta libre no soporta la SAE»), o quitar `'extra'` de `rules`. Agregar una prueba que abra `#czGuide` en cada etapa.

### 2 · ALTA — Citas «que ya pasaron» sin que el juego muestre la hora actual (44 % de los casos con inspección)
- **Dónde:** `src/chain/stage06/cases.js:55` (`c.now=Math.floor(min(arrive,cut)-3 o -20)`), `:35` (cita trampa `c.now-1` o `-1,5`), `slotFault6 → 'past'`; vista `appInsp` en `src/chain/st06.js` (la línea de datos muestra camión, cierre, hora límite y duración, **no** la hora actual).
- **Cómo:** `node tools/tmp/sab6_logic2.mjs`. Ejemplo (semilla 3007, idx 3, base 2027-01-20, documental): «ahora» del caso = **dom 24 ene · 20:00**; citas: dom 24 ene 18:30 (marcada «esa hora ya pasó»), dom 24 ene 20:00 OK, lun 25 ene 00:30 OK. En pantalla la placa dice **07:30** y la fecha del caso es **20 ene**; los correos llegan a las 07:40 y 09:10.
- **Qué pasa:** en 1.640 de 3.735 casos con inspección hay una cita «pasada»; en 780 la cita pasada es incluso posterior a cualquier hora visible (09:10 del día base) o cae días después. El estudiante que elige la cita más temprana pierde 10 puntos de cita y, por el estado real, 12 del aviso (ver hallazgo 7) por algo que no podía saber.
- **Qué debería pasar:** toda trampa debe ser deducible en pantalla (rúbrica 10 y G5).
- **Arreglo sugerido:** mostrar «Ahora: {whenOf(c.now)}» en la línea de datos de la inspección y en el correo de selectividad (y que el reloj de la placa y la hora del correo `sel` salgan de `c.now`), o quitar la trampa `past`.

### 3 · ALTA — Las reglas y la lección contradicen lo que califica la cita (28 % de los casos con inspección)
- **Dónde:** `RULE6.slot` (`src/chain/stage06/data.js:42`): «La inspección debe terminar **antes del cierre**, y no puede empezar antes de que la carga llegue a la terminal»; lección 3 y `CALL6.slot` («pide una cita después de que la carga llega a la terminal»). El código (`slotOk6`) usa la **hora límite del transportador** (`c.rel`, posterior al cierre: aéreo 1,5 h antes de salir, marítimo 12 h) y en inspección **documental** acepta citas **antes** de la llegada del camión (`slotsFor`: `lo=c.now`).
- **Cómo:** `node tools/tmp/sab6_logic2.mjs` (campo `ruleFollowerWrong` y ejemplo `rule_doc`). Ejemplo (semilla 3004, documental, aéreo): camión 13:30, cierre 15:00, hora límite 18:30; citas 08:30 (pasada), 10:00 OK, 13:00 OK, 18:30 tarde. Quien sigue la regla del modal (empezar después de 13:30 y terminar antes de 15:00) no encuentra ninguna y pide «siguiente salida» → **0/10** en la cita y aviso equivocado.
- **Qué pasa:** en 1.036 de 3.735 casos con inspección, seguir la regla publicada da la cita incorrecta. En 568 de 1.640 documentales todas las citas válidas son anteriores a la llegada del camión. El instructivo del escritorio sí dice lo que hace el código, así que la etapa tiene dos reglas distintas a la vista.
- **Arreglo sugerido:** reescribir `RULE6.slot`, `CONCEPTS6.slot`, la lección 3 y `CALL6.slot` con la misma regla del código: «Física: después de que llega la carga. Toda inspección: termina antes de la hora límite del transportador». Ver también el hallazgo 15 sobre si la documental puede ir antes del ingreso de la carga.

### 4 · ALTA — Cadena con un Incoterm® distinto de FCA/CPT/CIP: no hay camino a 100 y el FOB esperado incluye el flete
- **Dónde:** `src/chain/stage06/cases.js:43` (`term:String(h.term||'FCA').toUpperCase()` sin normalizar), `:19` (`docOf`: flete y seguro solo para CPT/CIP), `fobOf6`, y `grade6` ítem `freight` (cualquier término que no sea FCA/CPT cae en la rama CIP). La etapa 2 deja elegir 9 términos (`TERMS2` en `src/chain/stage02/data.js:73`) y las etapas 3–5 los pasan tal cual.
- **Cómo:** `node tools/tmp/sab6_logic5.mjs` (cadena 2→3→4→5→6 jugando perfecto todo menos el término de la etapa 2) y `node tools/tmp/sab6_logic5b.mjs`.
- **Qué pasa:** con EXW, DAP, FAS, FOB, CFR o CIF, `perfect6` saca **98** en 40/40 casos (la solución de la clase sale «mal»). Con CFR o CIF la proforma trae flete USD 1.781,60 (y prima USD 26,57 en CIF), pero la etapa 6 pone flete 0 y espera **FOB = total de la factura** (4.254), justo el error que la regla `fob` dice castigar. La única forma de sacar 100 es escribir «0» en flete **y** «0» en seguro (vacío no sirve).
- **Arreglo sugerido:** en `genCase6` tratar CFR/CIF como CPT/CIP (flete; seguro en CIF) y DAP como CPT para el FOB, y FAS/FOB/EXW como FCA; o normalizar el término al recibir el relevo y anotar el error de la etapa 2 como `later`. Agregar la cadena 2→6 con los 9 términos a la prueba G5.

### 5 · ALTA — Camión tarde de la etapa 5 + embarque automático = «autorizado, sale en la salida reservada»
- **Dónde:** `realStatus6` (`src/chain/stage06/grade.js:37`: si no hay inspección devuelve `'cleared'`), `handoff.rolled` (`hasInsp6(c)&&…` → `false` en automático), `noticeText6` (`cleared`: «La carga sale en la salida reservada»).
- **Cómo:** `node tools/tmp/sab6_logic4.mjs` (mutaciones `lateTruck` y `veryLate`): `genCase6(…,{from:handoff5})` con `arrive > opt.cut`. Ejemplo: dulces por mar, camión 128 h, cierre 126 h, selectividad automática.
- **Qué pasa:** en 850 casos la etapa 6 dice «Autorizado para embarque», el aviso al comprador promete la salida reservada y el relevo a la etapa 7 va `cleared:true, rolled:false`, aunque la carga no alcanzó el cierre de recepción. El correo de relevo tampoco dice que llegó tarde (en la cadena solo da la hora; el aviso «después del cierre» solo existe para el retraso de práctica, `c.delay`).
- **Arreglo sugerido:** si `c.arrive>c.cut`, el estado real es «siguiente salida» también en automático (y `rolled:true`); el correo de relevo debe decir «llegó después del cierre» siempre que pase, no solo en práctica.

### 6 · MEDIA — La tecla Escape abre «¿Salir de este caso?»: desde una casilla y al cerrar cualquier modal
- **Dónde:** `src/chain/view.js:150` (Escape → `backFrom()` si no hay modal) y `src/ui/keys.js:20` (Escape cierra el modal pero no detiene la propagación, así que el manejador de `view.js` ya no ve modal y abre el de salida). Es del kit común, pero se vive en la etapa 6.
- **Cómo:** `node tools/tmp/sab6_ui_esc.mjs`: escribir en «Subpartida» y pulsar Escape. `node tools/tmp/sab6_ui_3.mjs es`: abrir «?» (Cómo se juega) y pulsar Escape → aparece «¿Salir de la inducción?» con «Volver al menú» como botón de Enter.
- **Qué pasa:** el estudiante que usa Escape para quitar el autocompletado o cerrar la ayuda termina frente a un modal de salida cuyo botón por defecto (Enter) es «Salir». El trabajo queda guardado, pero el caso se interrumpe.
- **Arreglo sugerido:** en `keys.js`, `e.stopImmediatePropagation()` cuando `closeTop()` cerró algo; en `view.js:150`, ignorar Escape si `e.target` es `INPUT/SELECT/TEXTAREA`.

### 7 · MEDIA — Una cita equivocada se castiga dos veces sin aviso visible (−22 puntos)
- **Dónde:** `appInsp` y `wire` en `src/chain/st06.js` (después de «Pedir esta cita» no aparece ningún mensaje de que la inspección no alcanza), `realStatus6` (estado real «en inspección»).
- **Cómo:** `node tools/tmp/sab6_logic6.mjs` (ejemplo `wrongSlot`): jugar perfecto, pero pedir una cita que termina después de la hora límite y avisar «Autorizado».
- **Qué pasa:** 78/100: pierde la cita (10) **y** el estado del aviso (12), aunque el juego nunca le dijo que la carga se quedó. El acta incluso se firma normalmente.
- **Qué debería pasar:** si el estado real cambia por la cita, el sistema simulado lo tiene que decir (p. ej. un correo «La inspección terminó a las HH:MM, después de la hora límite: la carga pasa a la siguiente salida»). Entonces el aviso mide si el estudiante lee, no si adivina. Lo mismo para la cita «pasada»: un sistema real la rechazaría al pedirla.

### 8 · MEDIA — El relevo a las etapas 7 y 8 no lleva lo que se corrigió en el acta y pierde datos de la etapa 5
- **Dónde:** `grade6` → `handoff` (`src/chain/stage06/grade.js:76`).
- **Cómo:** `node tools/tmp/sab6_logic4.mjs` (`out.ticket` y `handoff_drops_from5`).
- **Qué pasa:**
  - Con repeso (`ticket`), el acta corrige el peso bruto de la SAE, pero `handoff.pl.gross` sigue con el peso viejo de la lista de empaque en **3.000 de 3.000** casos (ej.: 1.200 kg entregados, 1.236 kg verificados). La etapa 7 haría la guía o el B/L con el peso equivocado.
  - Si el FOB de la SAE estaba mal y el acta lo corrige bien, `handoff.fobDecl` sigue siendo el valor errado y `fobOk:false` (1.610 de 1.610 casos CPT/CIP): la etapa 8 recibe un FOB que la SAE ya no tiene.
  - Del relevo de la etapa 5 se pierden `vgm`, `arrive`, `onTime`, `reviewOk`, `booker` (y en marítimo `ctrNo`, `seal`, `equip`, `setpoint`, que el relevo 6 no tiene), datos que necesita «Embarque y documento de transporte».
- **Arreglo sugerido:** construir el relevo con los valores corregidos por el acta (`val`), y copiar los campos de la etapa 5 (`...c.h`, guardando `ctrNo/seal/equip/vgm/arrive`).

### 9 · MEDIA — El sello del acta dice «POLFA», que no es la Policía Antinarcóticos
- **Dónde:** `src/chain/st06.js:156` (`<span class="stamp">DIAN · POLFA · ICA · INVIMA</span>`).
- **Qué pasa:** la lección, el correo de selectividad y la fuente A6 (MinCIT, SIIS) dicen **Policía Antinarcóticos**; POLFA es la Policía Fiscal y Aduanera, otra entidad. Además el sello imita un sello oficial con los nombres de cuatro entidades reales.
- **Arreglo sugerido:** «DIAN · ANTINARCÓTICOS · ICA · INVIMA (simulado)» o un sello genérico «Inspección simultánea (simulada)».

### 10 · MEDIA — Puntos con decimales en el resultado y en el código del profesor
- **Dónde:** `grade6` (`each=14/need.length`, `src/chain/stage06/grade.js:46`) + `src/chain/kit/stage.js:84` (muestra `g.parts[k]` sin redondear).
- **Cómo:** `node tools/tmp/sab6_ui_4.mjs mix` (caso de rosas con solo factura y mandato) o `node tools/tmp/sab6_logic6.mjs` (`fracParts`: 2.023 de 4.000 casos).
- **Qué pasa:** la barra dice **«9.333333333333334/20»** y el código del profesor lleva `"docs":9.333333333333334`. Con café (4 documentos) salen 3,5 por documento.
- **Arreglo sugerido:** puntos enteros por documento (p. ej. repartir 14 en enteros que sumen 14) o redondear al mostrar y al codificar.

### 11 · MEDIA — Equivalencias de país que se rechazan (G4)
- **Dónde:** `countryOk6` / `ISO` (`src/chain/stage06/grade.js:15`).
- **Cómo:** `node tools/tmp/sab6_logic3.mjs` (bloque `country`).
- **Qué pasa:** se rechazan «U.S.A.», «U.S.», «Estados Unidos de América», «United States of America», «E.U.A.», «U.K.», «Gran Bretaña», «Great Britain», «The Netherlands», «Nederland». Se aceptan «EE.UU.», «USA», «Holanda», «GB». Cada rechazo cuesta 3 puntos por escribir el país correcto.
- **Arreglo sugerido:** ampliar la lista (o comparar sin puntos: «U.S.A.» → `usa`) y quitar «the »/«de América» antes de comparar.

### 12 · MEDIA — Juan dice «carga despachada» cuando la carga quedó retenida
- **Dónde:** `juanSays` (`src/chain/st06.js:266`) y el texto común «Nada de esta etapa causará problemas más adelante en la cadena».
- **Cómo:** `node tools/tmp/sab6_ui_4.mjs mix` (caso `held_perfect`: caja sin rótulo, todo bien hecho) o `sab6_ui_1.mjs`.
- **Qué pasa:** 100 puntos con estado «Retenido por la aduana», y Juan dice «Perfecto… carga despachada»; el resultado dice que nada causará problemas, aunque la etapa 7 recibe `held:true`.
- **Arreglo sugerido:** que el mensaje de 100 dependa de `g.handoff.status` («Bien manejado: la carga quedó retenida y el comprador lo sabe») y que la nota de la cadena mencione la retención o la siguiente salida.

### 13 · MEDIA — En embarque automático la barra «Inspección 0/30» aparece como si el estudiante hubiera fallado
- **Dónde:** `PARTS` en `makeStage` (`src/chain/st06.js`) y `vResult` en `src/chain/kit/stage.js:84`.
- **Cómo:** `node tools/tmp/sab6_ui_4.mjs mix` (caso `auto_frac`).
- **Qué pasa:** la barra de inspección sale vacía, «0/30», aunque no había inspección y el puntaje se escala sobre 70 (DECISIONES, fila 15). La suma visible (9,3+30+0+20) no explica el 85.
- **Arreglo sugerido:** ocultar la barra o mostrar «no aplica (automático)» cuando `g.avail===70`.

### 14 · MEDIA — Seleccionar un visto bueno del INVIMA obliga a inventar su número para poder presentar la SAE
- **Dónde:** `saeComplete6` (`permitKeys6(a).every(…)`) y `appSae` (casilla «N.º visto bueno INVIMA»).
- **Cómo:** P con jabones o dulces (el expediente trae un certificado de venta libre `INV-CVL-…`). Marcar «Visto bueno de exportación del INVIMA», cerrar el expediente, llenar la SAE: el botón «Presentar la SAE» queda deshabilitado hasta escribir algo en esa casilla.
- **Qué pasa:** la única salida es copiar el número del certificado de venta libre (otro documento) o inventar uno. El juego empuja a declarar un número de permiso falso.
- **Arreglo sugerido:** dejar la casilla de un permiso que no existe en el expediente como opcional, o mostrar «no hay número en el expediente» y dejar presentar (el error ya se cobra en «expediente limpio»).

### 15 · MEDIA (contenido, a verificar) — Selectividad antes de que la carga llegue a la terminal
- **Dónde:** `wire` → `sendSae` (la selectividad llega en el correo apenas se presenta la SAE) y `slotsFor` (la documental puede hacerse antes de la llegada del camión).
- **Qué pasa:** en el procedimiento colombiano, hasta donde sabe este probador, la selectividad se aplica después de que la terminal informa el ingreso de la mercancía a zona primaria (la ficha cita el «traslado a zona primaria», fuente A3, pero no lo modela). Ninguna fuente de la ficha dice que la inspección documental pueda hacerse antes de que la carga llegue. No se pudo confirmar en esta ronda: una búsqueda devolvió solo enlaces al Decreto 1165 de 2019 (normograma DIAN) sin el texto.
- **Arreglo sugerido:** verificar los artículos 349–352 del Decreto 1165 de 2019. Si se confirma, mostrar el ingreso a la terminal antes de la selectividad y pedir que toda cita vaya después de la llegada (esto también arregla el hallazgo 3).

### 16 · BAJA — El aviso dice «la inspección no alcanzó» cuando el que llegó tarde fue el camión
- **Dónde:** `noticeText6` (`src/chain/stage06/lessons.js:86`) y `STATUS6.inspection` («En inspección»).
- **Cómo:** caso de práctica con `c.delay` (camión después del cierre) y sin caja extra: el aviso esperado es «En inspección» y el texto dice «La inspección no alcanzó a terminar a tiempo; la carga sale en la siguiente salida».
- **Qué pasa:** el estado se llama «En inspección» aunque la carga ya se pasó a la siguiente salida y la causa fue el camión. El comprador recibe una razón falsa.
- **Arreglo sugerido:** un estado «Siguiente salida» (o el texto según la causa: `c.arrive>c.cut` → «la carga llegó después del cierre»).

### 17 · BAJA — Números sin formato en español
- **Dónde:** `ticketMail6` (`src/chain/stage06/lessons.js:82`, `${v} kg`), claves de la solución (`demoSteps`, `FOB ${d.total} − …`), valor de «corregir» en el acta.
- **Cómo:** `node tools/tmp/sab6_ui_2.mjs es` (`mail_ticket`), `node tools/tmp/sab6_ui_3.mjs es` (`demo`).
- **Qué pasa:** en modo español: «el peso bruto verificado es **18375.2 kg**», «FOB 129952.5 − 20710.92 − 584.79 = 108656.79», «→ 18344.3». El resto de la etapa usa «18.375,20 kg».
- **Arreglo sugerido:** usar `money()`/`kg()` con el idioma del correo.

### 18 · BAJA — Subpartida demasiado laxa con ceros al final
- **Dónde:** `hsSame`/`digits` (`src/chain/stage06/cases.js:23`, quita los ceros finales).
- **Cómo:** `node tools/tmp/sab6_logic3.mjs` (bloque `hs`).
- **Qué pasa:** para 0810.90 se acepta «0810.9» y «08109»; para 0804.40 «0804.4»; con cualquier número de ceros extra («0603110000000000000»). Para 0603.11 se rechaza «0603.1», lo cual está bien, pero el trato no es igual entre productos.
- **Arreglo sugerido:** comparar los primeros 6 dígitos completos (rellenando con ceros solo a la derecha hasta 6 o 10) y exigir al menos 6.

### 19 · BAJA — «Sin flete» escrito con palabras cuenta como error
- **Dónde:** `z` en `grade6` (`src/chain/stage06/grade.js:59`).
- **Cómo:** `node tools/tmp/sab6_logic3.mjs` (bloque `fca`).
- **Qué pasa:** en FCA, «N/A», «—», «-» o «no aplica» en Fletes cuestan 2 puntos; vacío, «0» o «0,00» pasan. El marcador de posición dice «vacío si no hay», así que es menor, pero G4 pide aceptar lo equivalente.
- **Arreglo sugerido:** tratar como vacío `n/a`, `na`, `no aplica`, `—`, `-`.

### 20 · BAJA — Año del número de la SAE distinto del pedido en práctica
- **Cómo:** P (práctica). La SAE sale `SAE-2026-…` (año de `today()`), y el pedido y la factura `PO-2027-…`, `FV-2027-…`.
- **Arreglo sugerido:** tomar el año de la factura o de `FIX6`.

### 21 · BAJA — Relevos corruptos de la etapa 5 dan casos incoherentes (no alcanzable hoy)
- **Cómo:** `node tools/tmp/sab6_logic4.mjs` (`badDest`, `badMode`).
- **Qué pasa:** con `dest` inválido el caso va a EE. UU. con el comprador de Japón (`b5`); con `mode` inválido el café sale por avión con aduana de Cartagena. No revienta, pero queda incoherente. La etapa 5 siempre normaliza, así que hoy no se alcanza.
- **Arreglo sugerido:** tomar el destino del comprador y el modo del producto (`prod5(p).mode`) cuando el relevo no es válido.

### 22 · BAJA — Afirmación sin fuente en el glosario
- **Dónde:** `GLOSS6['supporting documents']` (`src/chain/stage06/lessons.js:55`): «Keep the supporting documents for five years.»
- **Qué pasa:** ninguna fuente de la ficha respalda el plazo de 5 años.
- **Arreglo sugerido:** citar el artículo del Decreto 1165 que lo fija, o cambiar el ejemplo.

### 23 · BAJA — En el acta, el FOB documental se rotula «(factura)»
- **Dónde:** `rowFound` en `src/chain/st06.js`.
- **Qué pasa:** en CPT/CIP el acta muestra «USD 6.071,52 (factura)», pero la factura dice un total de 6.740 y no ese número; el valor es el FOB calculado.
- **Arreglo sugerido:** «(factura − flete − seguro)».

---

## Lo que aguantó
- **G7:** en 16.000 casos (4.000 semillas × práctica libre, por producto, por producto y modo, y las 3 selectividades forzadas), `perfect6` da **100** y las respuestas vacías dan **0** siempre; también el caso de inducción y el de la solución. No hubo cuerdas NaN/undefined en la factura, el FOB, los correos ni el relevo, ni siquiera con relevos de la etapa 5 sin `arrive`, sin `doc4`, sin `opt`, sin `pl`, con números como texto («1234,5»), NaN, término en minúsculas o la respuesta vacía de la etapa 5 (todos dan 100 con `perfect6`, salvo el hallazgo 4).
- **Al azar:** 20.000 respuestas al azar (HTML, `<script>`, `1e309`, negativos, vacíos, dígitos árabes, ids de cita inexistentes) → sin errores, puntaje siempre entre 0 y 100. El texto del estudiante sale escapado en el resultado.
- **Casos sin cita válida:** solo aparecen en el retraso del camión de práctica (789/789), y ahí «siguiente salida» da 100. Nunca hubo citas duplicadas ni horas que no fueran media hora.
- **Números:** «9.332,0», «9,332.0», «9332 kg», «9332 KGS», «USD 59,520.00», «US$ 59.520,00», «20 estibas», «20,0» se aceptan; «-9332», «9332000» y el total como FOB se rechazan; la tolerancia de USD 1 en el FOB es exacta (0,99 pasa, 1,01 no). Números de permiso y de SAE sin importar mayúsculas, espacios ni guiones; permisos intercambiados se rechazan.
- **Interfaz:** un caso completo jugado con clics y teclado reales (escritorio 1280×800 y celular 390×844 táctil, tema claro) da 100; en modo español todos los correos (relevo, selectividad, repeso, aviso) salen en español y en modo mixto o inglés, en inglés. Retirar la SAE (`#editSae`) anula cita, acta y aviso y quita el correo de selectividad; cambiar una marca del expediente después de presentar reabre el expediente y deja la SAE sin presentar; las citas se bloquean una vez pedidas; editar el aviso después de enviarlo devuelve el botón a «Enviar al comprador». Recargar a mitad del caso ofrece «Seguir el caso» y recupera las respuestas idénticas. La solución paso a paso (6 pasos) y el inicio de la inducción no dan errores de página; en celular no hubo texto cortado en la SAE, el acta ni el resultado.
- **Contenido:** ningún texto dice «validado por expertos» (todos dicen «pendiente de validación»); agencia, NIT, números de SAE y de permisos se marcan como ficticios; la SAE se rotula «formulario simulado… no es un formulario oficial». Las reglas sobre inicio con la SAE (art. 347), aduana donde está la mercancía (art. 348), permisos por producto e inspección simultánea coinciden con las fuentes A6, A7, V1–V5 de la ficha (salvo el sello POLFA, hallazgo 9, y el hallazgo 15).
- **Nota:** en consola aparece dos veces «The script has an unsupported MIME type ('text/html')» al cargar (no parece de la etapa 6; probablemente el service worker en dev).
