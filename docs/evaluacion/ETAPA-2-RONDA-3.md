# Evaluación · Etapa 2 «Negociación y venta» · Ronda 3

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora`, commit `231581b` (copia `/tmp/ev2`, servidor 5190). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,75** (45/12). La ronda 2 dio 3,22 sobre 18 ítems porque promediaba también G1–G6; sus 12 preguntas A solas daban 40/12 = 3,33. Quedan en 3 las preguntas **8, 16 y 17**.
- **Compuertas de la etapa:** pasan G1, G5 y G6. **Fallan G2, G3 y G4.**
- **G7 y G8 no existen para la etapa 2** en `RUBRICA-ETAPAS.md` (solo hay G1–G6). Se aplicaron por analogía con la etapa 6: G7 pasa, **G8 falla**.
- **Grupo B (6, 7, 12, 13, 14):** sin nota; espera jugadores.
- Fuera de las preguntas de la etapa hay un hallazgo alto: las cifras de las notas del teléfono se leen mal (hallazgo 1).

## Qué se ejecutó (scripts y capturas en `/tmp/ev23/`)

| Prueba | Resultado |
|---|---|
| Suite oficial de la etapa (`stage02`, escritorio y celular, contra el servidor 5190) | 57 pasaron, 33 omitidas, 0 fallaron |
| Inducción completa por la interfaz (`u1`) | 100 en PC y 100 en celular; con FOB avisa y con un lugar errado no avanza |
| Práctica perfecta por la interfaz, casos con índice 0, 1, 2, 3, 4 y 6, PC y celular (`u2`) | 12 de 12 dan 100; sin desborde ni errores de página |
| 10 casos con errores típicos por la interfaz (`u4`), más uno que rompe el margen (`u9`) | Ver tabla de trampas |
| 5.000 casos generados (`l1`, `l2`) | Perfecto: 100 en todos |
| Azar por la interfaz, 6 casos (`u8`) | 2 a 23 puntos; nunca bloquea; cada error trae fuente |
| Cadena 2→3→4→5 con cuatro juegos de respuestas; otros tres casos hasta la 3 (`u5`) | Ver G2 y G5 |
| Idiomas mixto, todo español y todo inglés; solución con flechas; guardado y recarga en celular; calculadora (`u7`, `u8`) | Funcionan, salvo la calculadora (hallazgo 11) |

En la cadena, las etapas 3 y 4 se llenaron con la respuesta perfecta del gancho de pruebas, no a mano. El código del profesor se decodificó, pero no se abrió el panel. El tema claro no se comprobó.

### Trampas

| Trampa | Resultado |
|---|---|
| Todo al azar (5.000) | Media 21,9; máximo 51 |
| Siempre lo mismo, sin calcular (5.000) | Media 44,7; máximo 58 |
| Lo cualitativo bien y ningún cálculo | Media 58,4; máximo 64 |
| Siempre rechazar el descuento, resto bien | Media 94,4; nunca menos de 93 |
| **Siempre pago anticipado, resto bien** | **100 en los 5.000**: no hace falta leer la ficha de crédito |
| **Tono grosero, resto bien** | **98, «Excelente trabajo»**; el trato no cambia en 5.000 de 5.000 |
| Grosero, razón equivocada y 90 días en el correo | 96–97 |
| FOB en carga aérea, resto bien | 91, «Excelente trabajo» |
| Aceptar un descuento que rompe el margen mínimo | 92, «Excelente trabajo» |

## Notas del grupo A

| # | R2 | R3 | Evidencia observada | Qué falta para 4 |
|---|---|---|---|---|
| 1 | 4 | **4** | FOB, CFR, CIF y FAS se rechazan en los 3.713 casos aéreos, con consecuencia en la etapa 5. | — |
| 2 | 3 | **4** | Los escalones suman bien por aire y mar. FCA en nuestra planta sin camión da 100 por la interfaz. | — |
| 3 | 4 | **4** | El seguro al 100 % y el de cláusulas C se rechazan en 1.510 de 1.510. | — |
| 4 | 4 | **4** | El flete con peso bruto se rechaza en los 1.399 casos donde manda el volumen. El cargo mínimo nunca aplica (0 de 2.346). | — |
| 5 | 4 | **4** | El recargo del 25 % se rechaza siempre (72–78 puntos) y Juan nombra el error. | — |
| 8 | 2 | **3** | No se borra nada y los renglones afectados quedan marcados. Pero los escalones no se recalculan: con el flete de 500 a 900, el escalón FCA→CPT sigue en 2.364,60; con EXW en 100, la cotización sigue en 15.131,72 (`u6`). | Arreglo 6 |
| 9 | 4 | **4** | En 390×844, ir y volver conserva precio, regla y lugar; sin desborde. | — |
| 10 | 3 | **4** | Oficina, mesa verde y objetos comerciales propios; se distingue de la etapa 1 aun sin la escena (`desk-d`, `stage1-d`). | — |
| 11 | 3 | **4** | Número, fecha, vendedor, comprador, HS, origen, Incoterm con lugar, moneda, pago, plazo, validez, seguro y pesos, en el idioma del documento (`pidoc-enes`). | — |
| 15 | 3 | **4** | RFQ con *quote, lead time, payment terms, validity*; «subject to final confirmation» lo dice el exportador. «Counter-offer» no sale en el correo del comprador: ahí daría la respuesta. | — |
| 16 | 3 | **3** | Ya hay tres tonos y contrapartida calificada. Pero la grosería cuesta 2 puntos, no afecta al comprador y el resultado solo dice «Corrige: un tono cortés y profesional». | Arreglo 7 |
| 17 | 3 | **3** | Se escoge la razón. Pero equivocarla cuesta 1 punto y el resultado no dice cuál era; las casillas traen «FCA» y «FOB» de ejemplo, que es la respuesta de los casos FOB en origen; «airplane» se rechaza. | Arreglos 4 y 7 |

**Promedio A:** (9 × 4 + 3 × 3) / 12 = 45 / 12 = **3,75**.

## Compuertas

| G | Resultado | Evidencia |
|---|---|---|
| G1 | **Aprueba** | Precios, lugar, descuento, plazo y proforma se escriben; ningún precio sale de una lista. |
| G2 | **No aprueba** | (a) El mercado y el arancel de la etapa 0 no llegan: aun entregándole Países Bajos, Japón o Canadá, el caso va a EE. UU. (`l4`); la pantalla solo habla de arancel si se heredó un error. (b) Si el estudiante escribe 100 cajas en una proforma de 60, el relevo lleva 60: la cantidad se corrige sola, mientras precio y total sí viajan errados. Lo demás de la etapa 1 llega bien. |
| G3 | **No aprueba** | (a) Correo con validez de 30 días y proforma con 15: 100 puntos, sin aviso. (b) Un solo error de margen marca también FCA, CPT y CIP, explica peso volumétrico y seguro, que estaban bien, y anuncia en la etapa 9 «CIP o CIF sin el seguro exigido», que es falso. (c) Con FOB en contenedor la explicación dice que FOB es para transporte marítimo, que es justo el caso. (d) Al romper el margen Juan dice «Estaríamos vendiendo a pérdida» y la pantalla muestra utilidad de USD 560,82; la utilidad fue positiva en 1.186 de 1.186. |
| G4 | **No aprueba** | Rechaza respuestas correctas: «airplane», «aeroplane», «maritime», «vía marítima», «buque» y «14 days» en el plazo del correo. Acepta incorrectas: «London City Airport» por Heathrow y «PortMiami» o «Puerto de Miami» en carga aérea. |
| G5 | **Aprueba** | Todo bien, todo mal y al azar terminan. Con precio bajo el costo (pérdida de USD 2.882,72) la cadena siguió hasta la etapa 5. |
| G6 | **Aprueba** | Inducción, solución, práctica variada, guardado y código funcionan. Con las observaciones 1, 9 y 10. |
| G7 (por analogía) | Aprueba | 5.000 casos perfectos dan 100; vacío da 0 en la suite oficial (1.500 casos). |
| G8 (por analogía) | **No aprueba** | La consecuencia `ctrTerm` dice que en FOB el riesgo pasa «en la borda del barco». Ese criterio es anterior a Incoterms® 2010; en 2020 pasa con la mercancía **a bordo**, como dice la propia tabla de la guía. Las demás reglas revisadas no muestran error. |

### Herencia a las etapas siguientes
- **Etapa 3:** arranca y conserva los datos (`carry`), pero no muestra nada de la etapa 2. Ninguna consecuencia de la etapa 2 apunta a la 3, y la ficha tampoco la pide.
- **Etapa 4:** muestra `piDiff` y `noValid`. Con total y unitario incoherentes (9.999 contra 50 × 80), la respuesta perfecta de la etapa 4 da **96**, no 100.
- **Etapa 5:** muestra el Incoterm marítimo en carga aérea.
- **Etapas 8 y 9:** los errores quedan guardados; esas etapas aún no existen.
- **De 0 y 1 a 2:** con cuatro errores heredados, los cuatro se muestran explicados y el caso perfecto da 100.

## Arreglos, por prioridad

### Alta
1. **Notas del teléfono ilegibles.** `src/chain/st02.js`, estilo `.notes`.
   - *Falla:* «flete» se lee «Aete» y «confirmado», «conArmado»; el 2 y el 5 se confunden con el 8 («12 días» parece «18»). Es la única fuente de tarifas y plazo. El arreglo 14 de `FALLAS.md` no surte efecto: `font:` va después de apagar las ligaduras y las reactiva (medido: `font-variant-ligatures: normal`).
   - *Cambio:* poner `font:` primero y las cifras (`.notes b`) en IBM Plex Mono.
   - *Comprobar:* `getComputedStyle('.notes').fontVariantLigatures === 'none'` y captura a escala 1.
2. **Explicaciones falsas (G3, G8).** `stage02/grade.js`, `stage02/data.js`, `st02.js` (`itemText`, `juanSays`).
   - Calificar cada escalón también contra las cifras propias (FCA = EXW propio + costos; CPT = FCA propio + flete propio; CIP = CPT propio ÷ (1 − 1,1 × tasa)). Si el paso es correcto, no cobrarlo de nuevo o decir «este paso está bien; arrastra el error de EXW».
   - Dejar `noIns` solo si falla el cálculo del seguro o falta el seguro.
   - `WHY2.term` propio para contenedor.
   - Cambiar «en la borda del barco» por «cuando la mercancía está a bordo».
   - Cambiar «vendiendo a pérdida» (Juan) y «la venta pierde plata» (`WHY2.floor`) por «por debajo del margen mínimo», salvo utilidad negativa.
   - *Comprobar:* recargo coherente → solo falla `exw` y no hay `noIns`; FOB en contenedor → el texto no dice «carga aérea»; margen roto con utilidad positiva → no aparece «pérdida».
3. **Validez distinta entre correo y proforma (G3).** `stage02/grade.js`, `piValid`.
   - *Cambio:* si el correo ofrece 30 días, exigir esa misma fecha en la proforma, con mensaje propio y `piDiff`.
   - *Comprobar:* correo 30 y proforma 15 → menos de 100, con explicación.
4. **Respuestas correctas rechazadas e incorrectas aceptadas (G4).** `stage02/grade.js` (`fixOk`, plazo), `stage02/place.js`.
   - *Cambio:* aceptar airplane, aeroplane, maritime, marítima, buque y vía marítima; leer el número en «14 days» y «14 días» en correo y proforma; rechazar London City (LCY) y puertos en carga aérea.
   - *Comprobar:* una prueba con cada palabra de esta lista.
5. **Relevo (G2).** `stage0/grade.js`, `stage02/cases.js`, `stage02/grade.js`, `st02.js`.
   - *Cambio:* pasar mercado y arancel de la etapa 0 por el relevo de la 1; mostrarlos en la etapa 2 con la nota «lo paga el comprador; no se suma al CIP». Si el pedido es de otro país, decirlo («elegiste Países Bajos; este pedido es de Miami»).
   - Agregar `piQty` con lo que escribió el estudiante y mostrar la diferencia en la etapa 3.
   - En la etapa 4, decidir qué total es correcto si unitario × cantidad no cuadra.
   - *Comprobar:* cadena 0→1→2 con mercado NL; proforma con 100 cajas → la etapa 3 lo avisa; `perfect4` = 100 con total incoherente.

### Media (suben las preguntas 8, 16 y 17)
6. **Hoja viva (pregunta 8).** `st02.js`, `liveHTML`.
   - *Cambio:* mostrar junto a cada renglón el valor que sale de las cifras propias («con tu FCA y tu flete: X») sin tocar lo escrito.
   - *Comprobar:* cambiar el flete de 500 a 900 sube 400 el CPT derivado y mueve el CIP; las casillas no cambian.
7. **Tono y razón con efecto (preguntas 16 y 17).** `stage02/grade.js` (`outcome`, pesos), `st02.js` (`itemText`).
   - *Cambio:* con tono grosero, el comprador reduce el pedido o se va, y se avisa antes de decidir. En el resultado, citar la frase escogida, por qué falla y la correcta; igual con la razón. Quitar «FCA» y «FOB» de los ejemplos de las casillas.
   - Agregar una frase corta escrita por el estudiante, revisada por cifra y condición.
   - *Comprobar:* grosero → menos unidades y el resultado muestra la frase correcta; razón errada → aparece la correcta.
8. **Errores graves con «Excelente trabajo».** `stage02/grade.js` o `kit/stage.js`.
   - *Cambio:* con Incoterm inválido, margen roto o tono grosero, no mostrar «Excelente» ni dar la insignia «Por mi cuenta».
   - Dar un costo al pago anticipado cuando el comprador es bueno y pidió crédito, para que la ficha de crédito importe.
   - *Comprobar:* FOB aéreo no dice «Excelente»; «siempre anticipo» deja de dar 100 en todos los casos.

### Baja
9. **Inducción.** `st02.js`, `TOUR2`. El paso 7 dice «Escoge Bogotá» y hay que escribirlo. El paso 2 no nombra cuatro de los ocho objetos. El paso 16 ilumina la vista previa vacía al final mientras las casillas por llenar quedan arriba, fuera de vista: iluminar primero la frase del Incoterm.
10. **«Nuestro aeropuerto».** `data.js`, `WANTS2`. En la hoja y el resultado, la voz es la del exportador y parece Bogotá: usar «el aeropuerto o puerto del comprador». Con un lugar errado, la consecuencia dice «Sin lugar convenido»: usar «lugar equivocado».
11. **Calculadora.** `st02.js`, `calcEval`. No resuelve «3.320,00÷0,75», el formato que muestra la pantalla en español, y no avisa: aceptarlo o mostrar un mensaje.
12. **Variedad.** `cases.js`: que el cargo mínimo aplique en algunos casos, o quitarlo.
13. **Por verificar:** la subpartida 3401.11 para un set de jabones **y cremas**; confirmar la clasificación o dejar solo jabones.

## Límites
- Las fuentes se buscaron con WebSearch, que solo devolvió títulos y enlaces (ICC Academy, trade.gov, cisg-online, Cancillería, ASEAN). **No se leyó el texto de las normas**; G8 se apoya en la coherencia interna y el conocimiento del evaluador.
- Las preguntas 6, 7, 12, 13 y 14 necesitan jugadores reales.
- Llegar a 4,00 exige los arreglos 4, 6 y 7. Pasar las compuertas exige del 2 al 5. El 1 no mueve la nota de la etapa, pero afecta a todo jugador.
