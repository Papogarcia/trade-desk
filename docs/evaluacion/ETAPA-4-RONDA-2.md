# Evaluación · Etapa 4 «Documentos» · Ronda 2

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora`, commit `4981e2e` (copia `/home/claude/ev5`, servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,54** (46/13, preguntas 1–7, 10–13, 16 y 17). Las mismas 13 preguntas daban 40/13 = 3,08 en la ronda 1; el 3,00 de entonces promediaba también G1–G8.
- **Compuertas:** pasan G1, G2, G5, G6 y G8 (G8 con un cotejo humano pendiente). **Fallan G3, G4 y G7.** La etapa no se puede cerrar todavía.
- **G7 falla solo por la letra:** los casos tienen ahora 4 o 5 diferencias reales y la rúbrica dice 2 o 3. Es una decisión, no un daño al juego.
- **Grupo B (8, 9, 14, 15 y 18):** sin nota; espera jugadores.

## Qué se ejecutó (scripts y capturas en `/tmp/ev45/`)

| Prueba | Resultado |
|---|---|
| Práctica perfecta por la interfaz: mixto, inglés y español × PC (1280) y 390 × 844 × casos 1, 2 y 4 (`u1`, `u1b`) | 18 de 18 dan 100, sin desborde lateral ni errores de página |
| Inducción por la interfaz (`u3`) | 100 en PC y en celular; no avanza con «Gatwick» como puerto |
| 5.000 casos generados (`n1`) | Perfecto: 100 en todos. Vacío: 0 en todos |
| Errores, trampas y guardado por la interfaz (`u2`, `u3`) | Ver G3 y G4. Todo mal, en español y celular: 0, sin bloqueo |
| 3.000 envíos por código 2 → 3 → 4 → 5 → 6 con errores al azar (`n4`) | Ninguna excepción. En 33, copiar bien la proforma no da 100. Las etapas 5 y 6 reciben el peso y el número de factura de la 4 |
| Cadena por la interfaz desde el relevo de la 3 hasta abrir la 5 (`u2`, `u3`) | Funciona con 5 errores heredados a la vez (100 en PC y celular, mixto y español) |
| Frase propia y equivalencias, unas 150 entradas (`n2`, `n3`) | Ver G4 |
| Solución con flechas, guía de 6 pestañas, recarga a mitad del caso | Funcionan |
| Nivel 1 del modo historia (`l1`, script propio) | Los 24 casos son iguales a la línea base; paga 17, 17 y −5, como se espera |

En la cadena, el relevo de la etapa 3 se cargó ya hecho y la etapa 6 solo se comprobó por código. No se corrió la suite del repositorio, no se revisó el tema claro y no se abrió un código en el panel del profesor.

### Trampas (2.000 casos cada una, salvo el azar)

| Trampa | Resultado |
|---|---|
| Todo al azar (5.000) | Media 12,5; máximo 45 |
| **Marcar los 18 datos y copiar todos los valores, resto bien** | Media 91,8; máximo 94. Por la interfaz: **94, «Excelente trabajo» y la insignia «Por mi cuenta» con 13 falsas alarmas** |
| Marcar todo sin escribir valores, resto bien | Media 82,4 |
| Siempre marcar solo los dos pesos brutos, resto bien | Media 76,9 |
| No revisar los borradores, resto bien | Media 69,2 |
| Origen equivocado, resto bien | 85 |

## Estado de los arreglos de la ronda 1

| Arreglo pedido | Estado | Evidencia |
|---|---|---|
| 1. Idioma de los documentos | **Hecho** | En mixto, renglones, asunto y solicitud salen en inglés |
| 2. Borradores sin siembra | **Hecho** | El café va en «bags»; Buenaventura sale de la proforma; terminales reales |
| 3. Correcciones por tipo de campo | **Parcial** | Subpartida, ±0,5 kg, Pearson (YYZ) y país en dos idiomas, bien. «UK», «USA» y «612 kg» siguen rechazados |
| 4. Relevo y aviso | **Hecho** | Lleva la factura escrita, el lugar y las cajas; el aviso de blancos sale solo si faltaba algo |
| 5. Declaración | **Parcial** | Hay casillas de flete y seguro. Los 10 dígitos solo salen en flores |
| 6. Corrección errada y fuentes | **Parcial** | Deja consecuencia en la etapa 7 y el puerto tiene otra fuente fuera de EE. UU. La revisión sigue citando ofertas de empleo |
| 7. Valor de la mercancía | **Hecho** | Se escribe y se califica |
| 8. Casos cerca de 6.000 euros | **Hecho** | 1.263 de 1.932 casos (65 %) entre 5.400 y 6.600: 613 por debajo y 650 por encima, contando desde 5.400 |
| 9. Tabla de mercancía y marcas | **Parcial** | Existen, pero las cifras se ven cortadas |
| 10. Descripción | **Parcial** | Acepta «bathing suits» y «arabica» y rechaza «roasted». Sigue aceptando mercancías equivocadas |
| 11. Celular | **Hecho** | Se ven archivador, mesa y monitor; nada los tapa |
| 12. Prueba del nivel 1 | **Hecho** | `tests/baseline/cases.spec.mjs` y `decide-pay.spec.mjs` |

## Notas del grupo A

| # | R1 | R2 | Evidencia observada | Qué falta para 4 |
|---|---|---|---|---|
| 1 | 4 | **4** | Pide los datos, no deja sellar sin ellos y marca el flete en blanco. Vendedor, comprador, moneda y origen, impresos | — |
| 2 | 3 | **4** | En CPT y CIP pide flete, seguro y mercancía; una mercancía de 5 falla. En FCA no los pide | — |
| 3 | 3 | **3** | Las 5 pruebas aparecen y el límite se juega por los dos lados. La cobertura del SGP de Japón sigue «pendiente de validación» en el propio juego | Cotejo humano de la lista del MOFA y del límite del Reino Unido |
| 4 | 2 | **4** | Los datos sin error cuadran entre proforma, lista y borradores, incluidos sacos y puerto de salida | — |
| 5 | 4 | **3** | La primera cotización se rechaza. Pero con 400 cajas la proforma muestra 29,85 y 11.941,60: no cuadran, y copiarlos bien cuesta 4 puntos | Arreglo 4 |
| 6 | 3 | **4** | Valor FOB = total − flete − seguro, con sus dos casillas. El número de cada casilla no se pudo cotejar | — |
| 7 | 2 | **2** | La subpartida se compara con el producto. Pero solo 750 de 5.000 casos de práctica muestran 10 dígitos: 6 de los 7 productos salen con 6, bajo el título «Subpartida del Arancel (Colombia…)» | Arreglo 8 |
| 10 | 4 | **4** | En celular, abrir la lista y volver conserva lo escrito | — |
| 11 | 4 | **4** | «Marcados: 1 → 0 → 1», también con `aria-pressed` | — |
| 12 | 3 | **3** | Ya hay tabla, marcas y certificación. Pero a 1280, 1366 y 1920 px se cortan la subpartida («0810.9»), el precio y el total («30730.(»): caben unos 36 px y hacen falta de 42 a 67 | Arreglo 7 |
| 13 | 3 | **4** | En PC se ven archivador, carpetas, corcho y mesa de sellos; en celular, archivador y monitor «AWB» | — |
| 16 | 2 | **4** | Correos y renglones usan shipper, consignee, pieces, gross weight, «please confirm» y «please amend» | — |
| 17 | 3 | **3** | Acepta «Swimming pools», «Coffee mugs», «Soap dispenser» y «Plastic roses, cut»; rechaza «Coffee beans, not roasted» | Arreglo 11 |

**Promedio A:** 46 / 13 = **3,54**.

## Compuertas

| G | R1 | Resultado | Evidencia |
|---|---|---|---|
| G1 | 4 | **Aprueba** | Todas las tareas se hacen; ahora también una frase propia y un cambio de bodega a mitad del turno |
| G2 | 2 | **Aprueba** | Recibe los datos y los errores de las etapas 1, 2 y 3. Una factura «FV-2027-9999» y un peso de 500 kg escritos por el estudiante viajan en el relevo, junto al peso real de 316 kg |
| G3 | 3 | **No aprueba** | Los errores probados se detectan, pero hay cuatro explicaciones que se contradicen (ver abajo) |
| G4 | 2 | **No aprueba** | Rechaza respuestas correctas y acepta incorrectas (ver abajo) |
| G5 | 3 | **Aprueba** | Bien, mal y al azar terminan. Observación: con «612 kg» en la factura el sello queda bloqueado y nada señala la casilla |
| G6 | 3 | **Aprueba** | Inducción, guía, solución, práctica, guardado y código funcionan. El nivel 1 sigue igual |
| G7 | 3 | **No aprueba (por la letra)** | Perfecto 100, vacío 0 y ninguna diferencia igual al valor correcto. Pero desde el caso 2 cada caso tiene 4 o 5 diferencias reales: 2 o 3 de digitación y siempre los dos pesos brutos |
| G8 | 3 | **Aprueba, con cotejo pendiente** | Tabla, calificación y lección coinciden. De las fuentes solo se pudo ver el título |

### G3: explicaciones que se contradicen
1. **Cantidad errada, total bien.** Escribí 2.500 × 16,70 y el total correcto. Cobra dos veces y dice: «**Escribiste: 4175.00. 250 × 16,70 = 4.175,00**».
2. **Corrección con unidad.** «**Escribiste: 612 kg. Valor correcto: 612.**»
3. **Subpartida mal desde la etapa 1.** La proforma trae 0603.11 para claveles. Quien la copia falla (la correcta es 0603.12.90.00), pero la explicación dice que la factura debe ser igual a la proforma, y Juan repite «Copia el trato de la proforma final».
4. **Mercancía errada en CIP.** El resultado muestra el flete y el seguro correctos, que son los que escribí, y no dice cuál era el valor de la mercancía.

### G4: qué acepta y qué rechaza

| Caso | Resultado |
|---|---|
| Rechaza correctas | «612 kg», «80 boxes», «UK», «USA», «Sakura Select KK» (sin puntos), «Thistle & Co Imports Ltd» (sin un punto) |
| Rechaza en la frase propia | «by noon», «by Friday», «today», «no later than 3 p.m.», «hoy mismo», «para las 3 p. m.», «1224 kg instead of 1200 kg» sin dos puntos antes |
| **Acepta incorrectas** | Frase que pide cambiar el **peso neto** en vez del bruto: **100**, «Excelente trabajo». También «1224 lb», «Do not change…» y, en español, «guía aérea» para un envío marítimo |
| **Acepta incorrectas** | Con el error ICA heredado: corregí la mercancía a **99 cajas** cuando eran 24 y dio **100** |

## Arreglos, por prioridad

### Alta (compuertas)
1. **Correcciones equivalentes (G3, G4).** `src/chain/stage04/grade.js`, `fixOk`, y `src/chain/kit/num.js`.
   - *Cambio:* aceptar la unidad junto al número (kg, boxes, cajas, pallets, estibas), también en la factura; ignorar puntos en nombres de empresa; agregar «US», «USA» y «UK». Señalar la casilla que no se entiende.
   - *Comprobar:* las seis respuestas correctas de la tabla dan el punto; «abc» queda señalado.
2. **Cantidad en la línea de mercancía (G4).** `fixOk0`.
   - *Cambio:* comparar todos los números del texto. Hoy se descartan los de una o dos cifras y «124» vale por «24».
   - *Comprobar:* para «24 boxes · Fresh cut roses», «99 boxes…» y «124 boxes…» fallan; «24 boxes of fresh roses» pasa.
3. **Frase propia (G4).** `noteParts`.
   - *Cambio:* exigir «gross» o «bruto»; rechazar «net», «neto», otra unidad, negaciones y el documento del otro medio en español. Aceptar «by» más día u hora, «today», «no later than», «hoy», «para las…» y «X instead of Y».
   - *Comprobar:* las listas de `/tmp/ev45/n3.mjs`: pasan las marcadas CORRECTA y fallan las marcadas MALA.
4. **Total y precio unitario (G3, G5, pregunta 5).** `grade.js`, ítem `total`, y `cases.js`, donde se fija `unitFixed`.
   - *Cambio:* calificar el total solo contra el de la proforma. Cuando el unitario se recalcula, usar más decimales o ajustar la tolerancia al redondeo por cantidad.
   - *Comprobar:* cantidad errada con total bien falla solo en `qtyunit`; 400 cajas y 11.941,60 dan 100; los 3.000 envíos de cadena dan 100.
5. **Explicaciones de la subpartida y de la mercancía (G3).** `st04.js`, `itemText` y `juanSays`.
   - *Cambio:* texto propio cuando la proforma traía mal la subpartida, con aviso en el escritorio; agregar la mercancía correcta en `split`.
   - *Comprobar:* ningún texto dice «copia la proforma» en ese caso; `split` muestra las tres cifras.
6. **Número de diferencias (G7).** Decidir una de dos: volver a 2 o 3 por caso, o anotar en `RUBRICA-ETAPAS.md` que las dos del cambio de bodega se suman.
   - *Comprobar:* la prueba de 2.000 casos usa el mismo límite que la rúbrica.

### Media
7. **Cifras cortadas en la factura (12).** `st04.js`, estilos `.ivT`. *Cambio:* quitar relleno, dar ancho mínimo a subpartida, precio y total, y pasar la descripción a renglón propio. *Comprobar:* «0603.11.00.00» y «45826.00» se leen completos a 1280, 1366 y 1920 px.
8. **Subpartida de 10 dígitos (7).** `cases.js`, `hsDex`. *Cambio:* la subpartida colombiana, con fuente, para gulupa, uchuva, jabón, café, dulces y trajes de baño. *Comprobar:* 5.000 de 5.000 casos con 10 dígitos.
9. **Errores graves con «Excelente trabajo».** `grade.js` no devuelve `serious`, aunque las etapas 2 y 3 sí. *Cambio:* activarlo con total, Incoterm® o forma de pago errados, consignatario o destino sin ver, y muchas falsas alarmas. *Comprobar:* total, Incoterm® y pago errados a la vez (hoy 90, «Excelente») y marcar los 18 datos (hoy 94) ya no lo dicen.
10. **Frase obligatoria sobre un peso que ya está bien.** En la inducción y en 443 de los 556 primeros casos, el peso bruto del borrador es correcto y el juego obliga a pedir su corrección, mientras enseña que una falsa alarma cuesta un día. *Cambio:* pedir la frase sobre una diferencia real del caso. *Comprobar:* la frase nunca trata de un dato que cuadra.
11. **Descripción (17).** `DESC4` y `descOk`. *Cambio:* rechazar otras mercancías (pools, mugs, dispenser, plastic, dried, frozen) y aceptar «not roasted». *Comprobar:* las listas de `/tmp/ev45/n2.mjs`.
12. **Peso neto imposible en el borrador.** En 1.424 de los casos con cambio de bodega, el neto errado copia el bruto **nuevo**: el borrador muestra neto 745 y bruto 730, aunque se escribió antes del cambio. *Cambio:* copiar el bruto anterior. *Comprobar:* el neto del borrador nunca supera su bruto.

### Baja
13. No ver el cambio de bodega se cobra en seis tarjetas (74 puntos en el caso probado). Conviene agruparlas.
14. Si la cadena trae CIF o DAP, el valor FOB correcto es el total completo y el flete sale en 0.
15. En «todo en español», el país y la mercancía de los borradores siguen en inglés.
16. Una corrección en blanco dice que el agente «escribe el valor que pediste».
17. `rulesNote` dice que las pruebas de origen «son reales (revisados…)», pero la de Japón está pendiente.

## Fuentes: qué se pudo confirmar
WebSearch devolvió solo títulos y direcciones, no el texto.

| Regla | Qué se vio | Estado |
|---|---|---|
| 6.000 euros (UE) | Título de la DIAN: «Exportaciones inferiores a 6000 Euros no requieren Certificado EUR1» | Coincide en el título |
| BSF459 (Canadá) | Título de la CBSA: «Certificate of Origin – Canada-Colombia Free Trade Agreement» | Coincide en el título |
| 19 CFR 141.86, art. 4.15 del APC | Existen las páginas citadas | Texto sin leer |
| Reino Unido, 6.000 euros | Existen el resumen de GOV.UK y el anexo de reglas de origen | **Sin confirmar** |
| SGP de Japón | Existen las listas del MOFA y de la aduana japonesa | **Sin confirmar** que Colombia siga y que cubra cada producto |
| Casillas 108, 119, 120 y 122 del formulario 600 | Solo aparecen copias de 2005 | **Sin confirmar** |

Dos dudas para la persona que coteje:
- **Tasa de los 6.000 euros.** Existe una tabla oficial polaca de límites de valor 2026 y 2027 para este acuerdo. Puede indicar que los equivalentes se fijan por año y no con la tasa del día.
- **Arancel sin prueba de origen.** Si un producto ya entra libre de arancel (posible en el café verde), no aplica la consecuencia «paga el arancel pleno».

## Límites
- Las preguntas 8, 9, 14, 15 y 18 necesitan jugadores reales; se mantienen las preguntas del piloto de la ronda 1.
- Los porcentajes de la cadena salen de errores al azar, no de estudiantes.
- El efecto de los errores de esta etapa dentro de las etapas 5 y 6 se vio en el relevo y los avisos, no jugándolas completas.
