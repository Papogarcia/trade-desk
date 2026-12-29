# Sabotaje · Etapa 4 «Documentos» y cadena 2→3→4→5→6 · Ronda 2

**Probador:** QA independiente (no construyó la etapa). No se tocó `src/`, `tests/`, documentos existentes ni git.
**Fecha:** 29 dic. 2026. Copia estable `/home/claude/ev5` (commit `83edf2a`), servidor `http://localhost:5191/?test=1`.
**Herramientas:** node importando la lógica de las etapas 2 a 6; Playwright (Chromium) a 1280×900, 390×844 y 844×390 táctil; interfaz ES / EN / mixta.
**Guiones (en `/tmp/sab42`, se corren desde esa carpeta):** los de la ronda 1 (`l1`–`l8`, `u1`–`u9`, ajustados al guardado nuevo), `c2`–`c5` (cierre de la ronda 1), `n1`–`n9` (lógica nueva), `v1`–`v7` (pantalla nueva). `./run.sh segundos guion.mjs prueba`.

**Resumen.** Ronda 1: **23 de 24 cerrados, 1 parcial (el 9)**. El 5 quedó cerrado en su caso, pero deja una variante (hallazgo 1).
**Nuevos: 15 = 2 altos, 5 medios, 8 bajos.** Los altos 1 y 2 son el mismo problema: la 4 da por verdadera una cifra que no es la real.

---

## Cierre de la ronda 1

| # | Hallazgo | Estado | Comprobación |
|---|---|---|---|
| 1 | Escape en «¿Sigues donde ibas?» | Cerrado | vuelve a preguntar y conserva la factura (`u1 escModal`) |
| 2 | Práctica borra la cadena | Cerrado | los dos casos se conservan (`c2 wipModos`) |
| 3 | CFR y FAS | Cerrado | nueve términos, 60/60 a 100 cada uno; selector completo (`l1`, `u7 cfr`) |
| 4 | Lugar no reconocido | Cerrado | 16 lugares raros, 60/60 a 100; explica cuál es el correcto (`u7 lugar`). Ver el nuevo 6 |
| 5 | Total errado = «lo acordado» | Cerrado en su caso | proforma 98.423,33 y orden 109.359,25 (`u7 ordenDeCompra`). Ver los nuevos 1 y 3 |
| 6 | Código en el panel del profesor | Cerrado | HTML, 9999, −5 y etapa inexistente: «No se pudo leer ese código» (`c4 prof`) |
| 7 | HTML en la etapa 6 | Cerrado | `u4`: nada inyectado |
| 8 | Valores imposibles | Cerrado | `l3`: sin casos negativos ni medios; `n9`: 4.000 combinaciones |
| 9 | Repetir la 4 cambia el envío | **Parcial** | con relevo por etapa repite el mismo envío (`c3 repetir`). Falta el aviso: ver el nuevo 8 |
| 10 | Almacenamiento lleno | Cerrado | avisa una vez y el modal cambia (`c4`, `u2 lleno`) |
| 11 | Recargar tras sellar | Cerrado | «Último resultado» con su código en el avance; las correcciones no se vuelven a ver |
| 12 | Textos al papel equivocado | Cerrado | corrección, Juan y solución nombran la orden o la báscula (`u7`, `u8`) |
| 13 | Respuesta universal | Cerrado | puerto y descripción universales: 0. Ver los nuevos 4 y 5 |
| 14 | Casos viejos a Japón | Cerrado | 12.000 casos de cuatro versiones a 100; en pantalla 100 (`l6`, `u2 wipViejo`) |
| 15 | Número de factura | Cerrado | espacios, guion largo, sin prefijo o sin guiones |
| 16 | Decimales con tres cifras | Cerrado | `l5` |
| 17 | Correcciones con cola | Cerrado | `l5` |
| 18 | Frase con relleno o amenaza | Cerrado | `l5` |
| 19 | Un dólar menos en el total | Cerrado | ya no pasa |
| 20 | Se pierde lo último escrito | Cerrado | `u1 recargaRapida` |
| 21 | Foco con teclado | Cerrado | pasa a «Bandeja»; caso completo con 100 (`u5 teclado`) |
| 22 | Botón de salida | Cerrado | dice «Salir» |
| 23 | Café en sacos | Cerrado | «Sacos 275», «Saco 90 × 60 × 22 cm» |
| 24 | Caso guardado dañado | Cerrado | vuelve al menú y deja empezar otro (`u2 wipDanado`) |

---

## Altos

### 1 · ALTA — Quien cotizó mal, pero hizo bien su proforma, recibe una orden de compra con un precio que nadie ofreció
- **Dónde:** `stage02/grade.js`, el trato del relevo (`deal.total`) sale de `X.quote`, la cotización correcta del juego. La misma función acepta como buena la proforma coherente con la cotización **propia** (`own`). `stage04/cases.js` compara la proforma con `agreed` y crea `piBad`.
- **Pasos:** en la 2, bajar 6 % los precios (recargo sobre el costo en vez de margen, el error más común) y llenar la proforma con esos números. `node n4.mjs`; en pantalla, `./run.sh 150 v1.mjs cotizacion`.
- **Qué pasa, en 60 de 60 envíos:**

| Pantalla | Dice |
|---|---|
| Etapa 2 | proforma 18/18; relevo «USD 4.442,50»; más adelante «la venta no deja el margen» |
| Etapa 4, proforma | 17,77 · 4.442,50 · «la orden de compra la corrige» |
| Etapa 4, correo del comprador | «con lo acordado. La proforma traía datos errados»: **18,90 · 4.725,00** |
| Etapas 5 y 6 | siguen con 4.725,00 |

- **Por qué alta:** el comprador ofrece pagar **más** de lo que le cotizaron, y el error de precio se borra solo. Contradice a la etapa 2 y a su consecuencia de la etapa 8. No hay aviso de error heredado. Con precios más altos pasa lo contrario: el comprador «acordó» menos.
- **Arreglo:** calcular `deal` con la misma `base` que usa la calificación (la cotización propia si la proforma es coherente con ella). La orden de compra solo debe salir cuando la 2 marcó `piDiff`.

### 2 · ALTA — El «tiquete de báscula certificado» nunca trae el peso real
- **Dónde:** `applyInherit`, `src/chain/stage04/cases.js`: con `weight`, `c.weighed = lo que escribió el estudiante + 3 %`.
- **Pasos:** `node n5.mjs`; en pantalla, `./run.sh 150 v1.mjs peso`.
- **Qué pasa:** en 40 envíos por cada una de nueve variantes, la báscula coincide con el peso real **0 veces**. Ejemplo de la pantalla: la etapa 3 corrige «250 cajas × 2,6 + 3 estibas × tara = **725 kg**» y la 4 dice «Peso bruto: **896 kg**. La lista (870 kg) no corresponde».

| Error en la 3 (vestidos de baño; real: neto 340, bruto 500, 5 estibas) | Lo que la 4 da por cierto |
|---|---|
| Bruto con la coma corrida (5.000) | báscula 5.150 kg para 340 kg netos |
| Solo el neto errado (374) | neto 374 y bruto 515: el error queda como verdad y el dato bueno se cambia |
| Solo las estibas erradas (6) | 6 estibas y bruto 515 |

- **Consecuencia:** la 5 reserva y la 6 declara con ese peso.
- **Por qué alta:** es el mismo defecto del hallazgo 5 de la ronda 1, en los pesos. El estudiante ve dos «verdades» distintas para la misma carga.
- **Arreglo:** que el relevo de la 3 lleve los valores correctos (`X.pallets`, neto y bruto) y que la terminal informe esos: el bruto real y, si fueron el neto o las estibas, el conteo real. Los relevos viejos pueden seguir como hoy.

---

## Medios

### 3 · MEDIA — La orden de compra «corrige» una proforma idéntica, y el dato que estaba mal no se ve
- **Dónde:** `applyInherit` (rama `deal`) y `viewPi`. El relevo ya trae `piQty` y `piLead`, pero la 4 no los usa.
- **Pasos:** `node n3.mjs`; `./run.sh 100 v1.mjs cantidad` y `v1.mjs plazo`.

| Error en la proforma de la 2 | Qué muestra la 4 (40 de 40) |
|---|---|
| Cantidad (260 por 250) | proforma con 250, igual a la orden |
| Plazo de entrega o validez que choca con el correo | proforma igual a la orden |
| Total en blanco | proforma con el total completo |
| Pago en blanco | proforma con una forma de pago que nadie escribió |
| Total y pago errados | solo se ve el total; el pago sale bien |

- **Qué pasa:** el aviso, la nota y el correo hablan de «datos errados», y no hay ninguno que encontrar.
- **Arreglo:** mostrar en la proforma la cantidad, el plazo y el pago tal como se escribieron («—» si faltan), y que la orden incluya el plazo. Si nada de lo que va en la factura cambió, no enviar la orden.

### 4 · MEDIA — «Miami, U.S.A.» y «London Heathrow, U.K.» se marcan mal (lo creó el arreglo del 13)
- **Dónde:** `oneDest`, `stage04/grade.js`: parte el texto por `\b(or|o|either|u)\b`, y la «u» de «U.S.A.» cuenta como la conjunción «u». `ALT` tiene lo mismo para el consignatario.
- **Pasos:** `node n1.mjs` y `node n7.mjs`; en pantalla, `./run.sh 150 v4.mjs usa`. En el commit anterior (`c5c886e`) se aceptaban (`n1old.mjs`).
- **Se rechazan:** «Miami, U.S.A.», «Miami, U.S.», «Miami, E.U.», «London Heathrow, U.K.», «Felixstowe, U.K.», «Port Everglades, U.S.A.», «Harbor Lane Imports LLC, Miami, U.S.A.». «USA», «UK» y «EE. UU.» sí pasan.
- **Qué pasa:** −4 en el puerto; si la diferencia era el destino, otros −4 y «error grave». En la inducción el paso 4 no avanza ni dice por qué.
- **Arreglo:** quitar los puntos de las siglas antes de partir (`u.s.a.` → `usa`), o aceptar la «u» solo entre espacios.

### 5 · MEDIA — Descripciones honestas rechazadas (−5)
- **Dónde:** `otherGoods` (nuevo) y `BAD_DESC` (ya estaba; la ronda 1 no lo vio), `stage04/grade.js`.
- **Pasos:** `node n2.mjs` y `./run.sh 150 v4.mjs desc`.
- **Nuevo, por el arreglo del 13:** «Natural soap bars with roses and coffee», «Soaps: rose, coffee and passion fruit scents», «Soap bars with coffee», «Hard candies, coffee and passion fruit flavours», «Hard candies filled with coffee», «Fresh cut carnations, rose colour».
- **De antes:** «Fresh physalis with husk, 12 **plastic** clamshells per box» (la proforma habla de cajas de 12 bandejas), «Fresh cut roses in plastic sleeves», «Fresh passion fruit, not frozen», «Green coffee beans **for roasting**», «Women's swimwear for beach and **pool**», «Fresh purple passion-fruit», «Hard boiled sweets».
- **Arreglo:** aceptar varios productos ajenos si van como aroma, sabor o ingrediente (con «with», «filled with», «scents», «flavours»); en `BAD_DESC`, ignorar lo negado («not frozen») y permitir «plastic» junto a un empaque, «for roasting» y «pool» en vestidos de baño.

### 6 · MEDIA — Lugares que sí valen se declaran «no válidos para este envío» (lo creó el arreglo del 4)
- **Dónde:** `placeBad` y `placeIs`, `stage04/cases.js`.
- **Pasos:** `./run.sh 150 v4.mjs dap` y `node n6.mjs`.
- **Qué pasa:** la proforma dice «DAP Buyer's warehouse, Miami, FL» y la 4 responde «no es un lugar válido… en la factura escribe el correcto para DAP»: Miami (MIA). Copiarla da 96 y «error grave». En DAP la bodega del comprador es un lugar convenido normal. También «EXW Medellín, Antioquia», cuando la respuesta mostrada es «Our plant, Medellín, Antioquia».
- **Arreglo:** en DAP aceptar un sitio del comprador en la ciudad de destino; en EXW, la ciudad de la planta. Si el juego prefiere otro lugar, decir «no es el lugar del trato», no «no es válido».

### 7 · MEDIA — El puerto de salida cambia solo entre la etapa 4 y la 5
- **Dónde:** `genCase5`, `src/chain/stage05/cases.js`: `c.port` se escoge por destino (Japón → Buenaventura, los demás → Cartagena) y no mira la proforma ni `portName`; el relevo de la 4 no lo lleva.
- **Pasos:** `node n8.mjs` y `./run.sh 90 v7.mjs puerto5`.
- **Qué pasa:** con la cadena **jugada perfecta**, 28 de 65 envíos marítimos cambian de puerto. Ejemplo: factura «FCA Cartagena» y borrador desde Cartagena; en la 5, solicitud y camión van a Buenaventura (12 h). La 6 sigue con el puerto de la 5.
- **Por qué no es alta:** en la 5 y la 6 se puede sacar 100; confunde, no quita puntos.
- **Arreglo:** pasar `port` en el relevo de la 4 y usarlo en la 5.

---

## Bajos

8. **Cadena sin envío, todavía sin aviso** (resto del 9). Entrar a la 4 sin relevo, o con el de otra etapa, da un caso inventado con el rótulo «Cadena completa · etapa 4 de 9». Con una partida guardada antes del arreglo (solo `lastHandoff`), repetir la 4 aún cambia PO-2027-416 por PO-2027-423 y reemplaza el relevo. `u3 saltar`, `u3 repetirCadena`.
9. **Relevos guardados antes del arreglo del 5:** siguen con la proforma inventada (× 1,04) y el total errado como «lo acordado». `n7`.
10. **La solución no cuenta el lugar ni la subpartida corregidos:** dice «El trato se copia de la proforma final» mientras escribe otro lugar u otra subpartida. `v3`.
11. **Correcciones honestas rechazadas (−4):** «0901.11.90.00 (green coffee)», «Partida 0901.11.90.00», «80 units» y «80 unidades» (el campo se llama «unidades comerciales»), «370 kg (not 730)», «5834.25 dollars», «Estados Unidos de América», «EUA». `n7`.
12. **El número con rótulo** («N.º FV-2027-0439», «Factura FV-2027-0439») vale en la corrección de la declaración y no en la factura (−2). `n6`.
13. **Carga aérea:** en el campo «Puerto de entrada» no se acepta «Port of entry: Miami» ni «Puerto de entrada Miami». `n1`.
14. **Inducción con el celular horizontal (844×390):** entre la barra y el panel quedan 65 px. El campo queda visible al abrir el paso, pero solo se puede tocar en 4 de 17 posiciones de desplazamiento (7 con el panel reducido). `v6`.
15. **Descripción con otra mercancía:** «Fresh cut roses and orchids» y «Natural soap bars (gift sets), 40 boxes and other stuff, weapons» dan los 5 puntos. `n2`, `l5`.

**Observación, no contada:** quien escoge CPT cuando el trato era FCA puede quedar con un FOB de 59,00 en un pedido de 4.190,00, porque el flete se resta de un precio que no lo incluía (19 de 4.000 combinaciones). `n9`.

---

## Lo que se probó y salió bien

- **Azar combinado:** 4.000 cadenas con 1 a 3 errores en la 2 y 0 a 2 en la 3: ninguna excepción, siempre 2 o 3 diferencias, ningún valor negativo, FOB igual en la 4 y la 6, y 100 posible en la 4, la 5 y la 6.
- **Cadena completa en pantalla**, con sello y botón «Seguir» reales, en cinco mezclas de errores: sin errores de consola ni textos rotos.
- **Orden de compra** con total, unitario o pago errados: la proforma muestra lo escrito, la orden el trato, y la 5 y la 6 siguen el trato.
- **Flete que sube o lista nueva:** 120 envíos con las mismas cifras en la 4, la 5 y la 6.
- **Inducción completa hasta el sello, tecla por tecla:** 100 en computador (mixto, todo inglés y todo español) y en celular vertical (mixto y todo español), y queda guardada. En celular horizontal el guion no llegó al final por tiempo (hallazgo 14).
- **Solución paso a paso:** 44 envíos × 3 modos de idioma con orden de compra, báscula, subpartida, lugar errado o vacío, flete nuevo, EXW, CIF, DAP y todo junto: 132 de 132 terminan en 100, sin «undefined».
- **Lugares:** unas 90 formas en español e inglés; ciudades, códigos, aeropuertos y puertos pasan, salvo lo anotado.
- **Teclado, café, guardados dañados, HTML, panel del profesor y versiones viejas:** ver la tabla de cierre.

## Límites
- En la cadena en pantalla las respuestas de cada etapa se pusieron en el estado del juego; los avisos, el sello y el paso a la etapa siguiente sí fueron los reales. Teclear de verdad se hizo en la inducción y en casos de la 4.
- El celular es emulación de Chromium, sin teclado en pantalla. No se probó un equipo real ni Safari.
- El sonido y las voces no se escucharon. No se corrió la suite del repositorio.
