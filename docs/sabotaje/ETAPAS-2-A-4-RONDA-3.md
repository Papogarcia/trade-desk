# Sabotaje · Etapas 2, 3, 4 y kit común · Ronda 3

**Probador:** QA independiente (no construyó el juego). No se tocó `src/`, `tests/`, git ni documentos existentes.
**Fecha:** 29 dic. 2026. Copia `/home/claude/ev5` (commit `de7b1a6`, igual al `src` de la rama), servidor `http://localhost:5191/?test=1`.
**Herramientas:** node con la lógica de las etapas 2 a 6; Playwright (Chromium) a 1366×900, Pixel 7, 390×844, 844×390 y 320×568; el botón Atrás también con la tecla real (Alt+Izquierda) en Chromium con ventana.
**Guiones (en `/tmp/sab53/`):** los de las rondas anteriores (`b1`, `r1`, `n1`, `hd`, `m1`, `t2`, `t4`; en `a4/`, los de la etapa 4) y nuevos: `f1z` (cadenas con errores), `p5k` (perfectos), `q1`, `q2`, `q5` (relevos en pantalla), `q3` (código con nombre), `q4` (panel), `d1` (descripciones y puertos).

## Conclusión

**¿Hay alguna alta abierta? No.**
**¿Hay alguna media abierta? Sí, tres, todas nuevas.** Las tres son textos o avisos del relevo entre etapas. Ninguna quita puntos, borra trabajo ni traba.

- Los 3 altos y los 9 medios de la ronda 2 están cerrados. El medio 4 del kit deja una variante (hallazgo 2).
- **Nuevos: 7 = 0 altos, 3 medios, 4 bajos.**

---

## Medias

### 1 · Al jugar «otro envío», las etapas siguientes le cargan los errores del envío anterior
- **Dónde:** `src/chain/kit/stage.js`, `start` y `seal`: con «Jugar con otro envío» se cambia de envío, pero `pendingLater` conserva los errores de las etapas anteriores, que son del otro.
- **Pasos (`q1.mjs T2`):** etapa 2 con CIF en carga aérea → entrar a la 4 → en «Este envío todavía no llega aquí», «Jugar con otro envío» → sellar → «Seguir a la etapa 5».
- **Qué pasa:** la 4 abre `PO-2027-416` (cosméticos, **FCA**), sin errores heredados. La 5 dice de ese mismo pedido: «Et. 2 · Un Incoterm marítimo en carga aérea: el coordinador de logística no sabe quién reserva el vuelo…». Nadie escribió eso en este envío. Sale también en el resultado.
- **Igual con la etapa 1 (`q5.mjs V1`, con el error puesto en la partida):** la 6 dice «La subpartida quedó mal al principio» de un producto que nadie clasificó.
- **Por qué media:** hay que saltarse una etapa y escoger «otro envío», pero el juego acusa de un error falso y contradice los papeles.
- **Arreglo:** al empezar con «otro envío», marcar el caso (`c.fresh=true`); al sellarlo, dejar en `pendingLater` solo lo de esa etapa. Prueba: 2 con CIF aéreo → 4 con otro envío → la 5 no muestra nada de la etapa 2.

### 2 · Repetir una etapa que no es la inmediata anterior no avisa en el caso a medias
- **Dónde:** `src/chain/kit/stage.js`, `oldWip`: `if(!p…) return ''`. Al repetir la 2 se borra el relevo de la 3; sin ese relevo, no hay aviso.
- **Pasos (`q1.mjs T1`):** 2 con 999 cajas en la proforma → 3 → 4 a medias → salir → repetir la 2 perfecta → entrar a la 4.
- **Qué pasa:** sale «¿Sigues donde ibas?» **sin ningún aviso**. Al seguir, el caso conserva la proforma con 999 cajas y el error heredado, y al sellar se guarda como relevo para la 5. Si se repite la inmediata anterior (la 3), el aviso sí sale y «Empezar uno nuevo» funciona.
- **Por qué media:** es poco común, pero quien repitió la 2 para arreglarla ve que no sirvió y no sabe por qué. Es el medio 4 de la ronda 2 con una etapa de por medio.
- **Arreglo:** si el caso venía de la cadena (`w.c.fromAt`) y ya no hay relevo de la etapa anterior, avisar: «Repetiste la etapa 2: este caso usa la versión vieja. Falta pasar por la 3». Prueba: la de estos pasos.

### 3 · La etapa 5 dice que la reserva va con estibas o kilos equivocados, y ya están corregidos
- **Dónde:** `LATER3.count` (`src/chain/stage03/data.js`); la etapa 5 no tiene un `inheritText` propio, como sí lo tienen la 3, la 4 y la 6.
- **Pasos (`q2.mjs`):** en la 3, plan de una cama y 3 estibas en la lista (la real es 1) → la 4 lo corrige con el tiquete → la 5.
- **Qué pasa:** la 5 abre con «Este envío trae errores de etapas anteriores: **La reserva se hace con estibas o kilos equivocados**», pero su lista trae la estiba y los kilos correctos. En 3.000 cadenas al azar salió 787 veces, y en las 787 las cifras de la 5 eran las reales.
- **Por qué media:** el error de conteo es de los más comunes en la 3, y el estudiante busca en la 5 un error que no existe. No quita puntos. Lo dejó a la vista el arreglo del peso: antes la 5 sí recibía las estibas erradas.
- **Arreglo:** un `inheritText5` que diga: «El conteo de estibas quedó mal en la etapa 3; la terminal ya lo corrigió y estas cifras son las buenas». De paso, revisar «Se retuvo un lote que cumplía: se pierde la reserva» (`goodLot`), porque la reserva tampoco se pierde.

---

## Bajas

| # | Dónde | Qué pasa | Arreglo |
|---|---|---|---|
| 4 | `tour0.js`, regla nueva `@media(max-height:500px)` | **Celular horizontal, inducción, botón ⇅:** el panel se estira de arriba abajo (de 8 a 386 px de 390) y tapa todo el escritorio. Con otro toque a ⇅ vuelve. Lo creó el `bottom:4px!important` del arreglo de la baja 12. Baja porque es un botón opcional y se deshace en el mismo sitio (`q4.mjs`) | No aplicar ese `bottom` cuando el panel está arriba |
| 5 | `stage0/grade.js`, `readResultCode` | Un código partido en dos líneas **y** con una firma debajo («Gracias, Ana») o citado con «>» se rechaza. Cada cosa por separado se acepta (`q3.mjs P`) | Unir solo las líneas que sigan siendo parte del código |
| 6 | `view00.js:65` | Por lectura, sin probar en pantalla: cerrar otra vez la etapa 0 borra los errores pendientes de las etapas 1 a 5, pero no sus relevos. Los envíos viejos siguen, sin sus avisos | Llamar también a `keepHandoff`, o no borrar los pendientes |
| 7 | `stage04/grade.js`, `otherGoods` | «Fruit-flavoured hard candy, strawberry and orange» se rechaza (−5). Es la única de 40 honestas nuevas | Aceptar la lista de sabores al final |

---

## Cierre de la ronda 2

### Etapas 2 y 3 y kit (15)
| # | Estado | Comprobación |
|---|---|---|
| 1 ALTA | **Cerrado** | Atrás en «¿Sigues donde ibas?» conserva el caso, en PC y Pixel 7; «¿Es tu primer día?» vuelve al menú en las siete etapas (que vuelva a preguntar, por lectura) |
| 2 | **Cerrado** | Con el mismo relevo no hay aviso en las etapas 2 a 5; la 6 no se alcanzó a ver, pero usa el mismo código |
| 3 | **Cerrado** | Repetir la 2 y entrar a la 4 da «Este envío todavía no llega aquí». «Ir a la etapa», «otro envío», Atrás, Escape y Enter hacen lo esperado, también después de la cinemática. Ver el nuevo 1 |
| 4 | **Cerrado en su caso** | Con la etapa anterior repetida sale el aviso y empezar uno nuevo trae lo corregido. Ver el nuevo 2 |
| 5 | **Cerrado** | El nombre se escribe en el resultado y el código copiado lo lleva (etapas 2, 3 y 4; PC y móvil; tildes, comillas, `<b>`, emoji). Progreso también. Se guarda al recargar |
| 6 | Cerrado | Con solo `lastHandoff` de la 2, repetir la 3 da el mismo pedido. Con el de la 4 da un ejemplo; por lectura del código, ahora con aviso |
| 7, 8, 9, 10 | Cerrados | Atrás salta la cinemática, sale del juego a la primera desde el título, vuelve a la guía desde una lección y se ignora durante el sello |
| 11 | Cerrado | Se ilumina «‹ Bandeja» |
| 12 | Cerrado | En 844×390 el panel mide 133 a 166 px y la inducción de la 4 se completó con 100. A 320×568 sigue haciendo falta ▾. Ver el nuevo 4 |
| 13 | Cerrado | «damos el descuento» 0 de 199 en la oferta parcial; «un descuento menor» 199 de 199 |
| 14 | Cerrado casi todo | Espacios, texto, comillas y saltos se leen. Ver el nuevo 5 |
| 15 | Cerrado | Por lectura: la 0 y la 1 llevan la marca de inducción y no promedian. El título cambió |

### Etapa 4 (15)
| # | Estado | Comprobación |
|---|---|---|
| 1 ALTA | **Cerrado** | Quien cotizó mal y llenó bien su proforma: 0 de 60 reciben orden de compra. En 3.000 cadenas la orden siempre trae un precio que el estudiante cotizó o el correcto |
| 2 ALTA | **Cerrado** | El tiquete trae el conteo y el peso reales en 360 de 360 (nueve errores distintos) y en las 3.000 cadenas |
| 3 | **Cerrado** | La proforma muestra cantidad, precio, total, pago, plazo y validez como se escribieron, y nunca es idéntica a la orden que la corrige |
| 4 | **Cerrado** | «U.S.A.», «U.K.», «U.S.» y paréntesis pasan en los diez destinos; «París o Miami» y «not Miami» no. En la inducción «London Heathrow, U.K.» avanza |
| 5 | **Cerrado** | Todas las frases del informe pasan. De 40 honestas nuevas se rechaza una (nuevo 7); de 26 deshonestas no pasa ninguna |
| 6 | **Cerrado** | «DAP Buyer's warehouse, Miami» y «EXW Medellín» dan 100; el texto dice «no es el lugar del trato» |
| 7 | **Cerrado** | 65 de 65 envíos marítimos conservan el puerto de la 2 a la 6 |
| 8 a 15 | Cerrados | Queda sin aceptar «Port of entry: Miami», solo en el lugar del CIP; nadie lo escribe así por accidente. El 10, por lectura del código |

---

## Lo que se probó y salió bien

- **5.000 casos perfectos por etapa, 2 a 6 (25.000):** todos 100, sin excepciones, errores graves ni consecuencias. Hoja vacía: 0.
- **3.000 cadenas 2→3→4→5→6** con 0 a 3 errores al azar en la 2, la 3 y la 4 (1.852 con orden de compra): ninguna excepción ni texto roto. La 4, la 5 y la 6 siempre pueden dar 100. Ninguna muestra un dato que el estudiante no escribió, ni pesos, totales, término o puerto falsos. Lo único falso fue el texto del hallazgo 3.
- **Mezcla de errores en pantalla**, PC y Pixel 7, con sello y «Seguir» reales: avisos, proforma, lista, orden y tiquete coinciden con lo escrito.
- **Inducciones hasta el sello, tecleando:** 100 en la 2 (PC ES y EN, Pixel 7) y en la 4 (PC, celular vertical en español y celular horizontal).
- **Atrás real:** cuatro seguidos en el escritorio y en la inducción no sacan del juego.
- **Partidas viejas:** `wip` antiguo conserva respuestas y modo. Casos de la 4 de versiones anteriores: 100.
- **Almacenamiento lleno (PC):** avisa y vuelve a guardar al haber espacio.
- **Panel del profesor:** HTML, valores imposibles, etapa inexistente y código repetido se rechazan.
- **Clics al azar:** 4 sesiones, unas 2.580 acciones (clics, teclas, Atrás, recargas, sellos), dos en PC y dos en Pixel 7: sin errores de página, pantallas vacías ni salidas del juego.

## Límites
- Solo Chromium. El Atrás de un teléfono real y Safari no se probaron.
- La inducción de la 3 no se jugó entera en esta ronda: se revisaron el paso 4, el 11 y el panel.
- En las cadenas en pantalla las respuestas se pusieron en el estado del juego; el sello, los avisos y el paso a la etapa siguiente fueron los reales.
- La etapa 1 no se jugó: su relevo se armó con su propia función de calificación.
- Las primeras corridas agotaron la memoria del equipo por abrir demasiados navegadores; se repitieron de a dos y solo cuentan esas.
- No se revisaron fuentes: los datos técnicos siguen pendientes de validación.
