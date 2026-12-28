# Evaluación · Etapa 6 «Trámite aduanero» · Ronda 3

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora`, commit `6229cd4`. Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,73** (41/11; ronda 2: 3,45). En 3: preguntas **1, 6 y 10**. Las otras ocho, en 4.
- **Grupo B:** 3,00 (provisional, sin cambios).
- **G:** pasan G1, G2, G4, G5, G6, G7 y G8. **Falla G3.**
- De los 15 hallazgos de la ronda 2, 12 quedaron corregidos y 3 en parte (5, 7 y 15).
- Los arreglos metieron dos defectos nuevos: la inscripción pendiente que hay que «mostrar» y el embarque automático que dice a la vez «autorizado» y «no se autoriza».

## Qué se ejecutó
Scripts en `/tmp/ev62/`.

| Prueba | Resultado |
|---|---|
| `p1.mjs`, `p5.mjs`: 4.000 casos de práctica, 1.500 por combinación heredada, 972 relevos (productos × 9 Incoterms® × 3 selectividades), 3.000 partidas al azar | Perfecto 100 y vacío 0 siempre; sin excepciones; azar 8,8 de promedio y 46 de máximo |
| `p4.mjs`, `q1.mjs`, `q2.mjs`, `q3.mjs`: cadena real 2→3→4→5→6 con un error a la vez | Ver hallazgos |
| `q1.mjs`: 199 envíos con peso y estibas mal en la etapa 4 | La etapa 5 sigue dando 100 y conserva el peso de la lista |
| `play.mjs`, `tour.mjs`: partidas e inducción en PC 1366 y celular 390, español, inglés y mixto, claro y oscuro | Inducción 100 y 100; sin desborde ni errores de página |
| `chainui.mjs`, `r3.mjs`, `r4.mjs`, `r5.mjs`: cadena con errores heredados y sabotaje en pantalla | Ver hallazgos |
| `kit.mjs`: etapas 2 a 5 con el cambio de `.dkWin` | Conserva el lugar; abrir un correo empieza arriba; ningún paso de la solución queda fuera de la vista |

## Los 15 hallazgos de la ronda 2

| # | Estado | Comprobación |
|---|---|---|
| 1 Peso de la etapa 4 | **Corregido** | Factura 885, lista 835: la etapa 6 muestra las dos cifras y pide 835. Igual con las estibas (9 y 3). |
| 2 FOB negativo | **Corregido** | 0 de 149 cadenas con error de decimal (antes 58). El relevo explica la factura reexpedida. |
| 3 Volver a presentar tras el acta | **Corregido** | Las 7 marcas quedan bloqueadas al pedir la cita. |
| 4 Ventana al inicio | **Corregido** | Acta: 884 → 884. «Solicitud no aceptada» visible en PC y celular. |
| 5 Avisos heredados | **En parte** | `ponal`, `rut`, `pl` y `truck` ya describen el caso. `hs` da un texto falso (hallazgo 1). |
| 6 Camión sin margen | **Corregido** | Con 0 o 0,5 h de margen la carga queda lista más tarde y a veces no hay cita. |
| 7 Consecuencias falsas | **En parte** | Tipo, modo, aduana y cita tienen texto propio. Queda la contradicción del embarque automático (hallazgo 3). |
| 8 Fitosanitario que no está | **Corregido** | Ya no puntúa y el despacho queda pendiente. |
| 9 «FCA Aduana» | **Corregido** | «FCA Cartagena». |
| 10 Hora y posición de la cita | **Corregido** | Reloj, correo y SAE coinciden; ninguna posición fija pasa del 32 %. |
| 11 Unidades y tolerancia | **Corregido** | «620 kilos» y «dólares» se aceptan; la tolerancia está en el formulario. |
| 12 Texto en casillas de cifras | **Corregido** | «abc» no deja presentar. |
| 13 Textos cortados | **Corregido** | Las 4 listas caben en 390 px. |
| 14 Doble punto | **Corregido** | En el código de la ventana de reglas y de la guía (`desk.js`, `guide.js`); no se volvió a mirar en pantalla. |
| 15 Subpartida heredada | **En parte** | Con la casilla vacía el texto es cierto; con otra subpartida nacional es falso (hallazgo 1). |

## Notas

| # | Pregunta | R2 | R3 | Evidencia | Qué falta para 4 |
|---|---|---|---|---|---|
| 1 | Armar la SAE y marcar lo que no cuadra | 3 | **3** | Aviso visible; tipo con su propia consecuencia; tolerancia dicha. Pero una subpartida heredada equivocada no se marca en embarque automático y recibe la insignia «Cada casilla de la SAE correcta». | Hallazgo 1 |
| 2 | Lista de soportes | 4 | **4** | Marcar todo: 10/20. | — |
| 3 | Comparar y resolver en la inspección | 3 | **4** | La diferencia de la etapa 4 llega de verdad; el acta dice qué es la mercancía y manda al instructivo, sin dar la subpartida; no hay atajo para repetir la SAE. | — |
| 4 | Presentar con tiempo | 3 | **4** | Posición de la cita sin patrón; una sola hora en reloj, correo y SAE; el camión justo cambia el plan; motivo de cada cita mala en el resultado. | — |
| 5 | Valor FOB | 3 | **4** | Nunca negativo; cuenta explicada; el dato corregido va a la etapa 8. | — |
| 6 | (N1) Inspección simultánea | 3 | **3** | Cada entidad dice qué quiere y la respuesta de la Policía varía. Pero en la mitad de los casos sin inscripción la respuesta correcta es «Mostrar la inscripción». | Hallazgo 2 |
| 9 | SAE al lado de la factura | 4 | **4** | Lado a lado; recarga y cambio de panel conservan lo escrito. | — |
| 10 | Selectividad clara y paso siguiente | 4 | **3** | Bajó: con la SAE en otra aduana y embarque automático, el correo dice «queda autorizado» y «no se autoriza», y la app Inspección dice solo «queda autorizado». | Hallazgo 3 |
| 11 | Agencia reconocible | 4 | **4** | Sin cambios. | — |
| 12 | Formularios reales | 3 | **4** | Acta con selectividad, fecha, lugar, filas 1 a 7 y firmas; listas completas en celular. | — |
| 15 | Inglés del oficio | 4 | **4** | Los ocho términos siguen en contexto. | — |

**Promedio A:** 3+4+4+4+4+3+4+3+4+4+4 = 41 / 11 = **3,73**.
**Grupo B (provisional):** 7, 8, 13, 14 y 16 = 3 cada una. Falta el piloto con jugadores.

## G1–G8

| G | Resultado | Evidencia |
|---|---|---|
| G1 | Pasa | Tareas hechas en PC y celular. |
| G2 | **Pasa** (antes falla) | Pesos, estibas, total, subpartida, RUT, inscripción y camión llegan a la etapa 6 con su error, en la cadena real. |
| G3 | **Falla** | La subpartida heredada equivocada no se detecta en dos situaciones y no deja consecuencia (hallazgo 1). La inscripción pendiente se da por mostrada (hallazgo 2). |
| G4 | Pasa | Formatos, unidades, países y permisos. |
| G5 | Pasa | 972 relevos y 3.000 partidas al azar sin bloqueo. |
| G6 | Pasa | Inducción, solución, guía, recarga y código. |
| G7 | Pasa | 4.000 casos. |
| G8 | Pasa | Sin hechos normativos nuevos que cambien la nota. Sigue el límite de la ronda 2: la búsqueda da títulos, no el texto de los artículos. |

## Hallazgos

### Alta
Ninguno.

### Media
1. **La subpartida equivocada de la etapa 1 pasa sin detectarse.**
   - **a) Misma partida de seis dígitos.** En 7 de los 10 productos de la etapa 1, la trampa comparte los seis dígitos con la correcta (`stage0/data.js`); por ejemplo, clavel miniatura: 0603.12.10.00 frente a 0603.12.90.00. Con el clavel miniatura declarado como 0603.12.90.00, la etapa 6 dice «la factura ya trae la correcta», el acta da «Conforme» y el puntaje es 100 (`q3.mjs`). Escribir 0603.11 del instructivo con factura 0603.11.90.00 se rechaza.
   - **b) Embarque automático (25 % de los casos).** Con 0603.12 para rosas, el resultado dice 100, «declaración correcta», «Cada casilla de la SAE correcta» y «Nada de esta etapa causará problemas», y debajo avisa que la subpartida no corresponde (`w_hs.png`). El relevo a la etapa 7 lleva 0603.12 sin consecuencia.
   - Causa: `hsReal` compara solo seis dígitos (`stage06/cases.js`, `genCase6`); `inheritText6` da por correcta la factura si `hsReal` es nulo (`lessons.js:103`); `grade6` acepta como correcta la subpartida de la factura.
   - Arreglo: guardar en el relevo la subpartida nacional correcta y comparar los diez dígitos cuando la etapa 1 los fijó; ponerlos en el instructivo. Si `c.hsReal` existe y se declaró la otra, agregar la consecuencia `sae` (etapa 9), quitar la insignia y no mostrar «Nada de esta etapa…». Decidir si resta puntos: el instructivo ya trae la correcta.
   - Prueba: `fl_carnMini` con 0603.12.90.00, y `hs` heredado con `sel:'auto'`.
2. **Hay que «mostrar» una inscripción que está pendiente (defecto nuevo).**
   - Repetir: heredar `ponal`; en 300 de 600 casos `polAsk` es `reg`. El expediente dice «pendiente», sin número; la Policía pregunta «¿El exportador está inscrito ante nosotros?» y la respuesta calificada es «Mostrar la inscripción» (100 puntos, `r3.mjs`).
   - Arreglo: con `c.noPolice`, fijar `c.polAsk='open'` (`stage06/cases.js`), o agregar la respuesta «Informar que está pendiente».
3. **Embarque automático con la SAE en otra aduana: mensajes contrarios (defecto nuevo).**
   - Repetir: caso automático, aduana equivocada, presentar dos veces. El correo dice «El embarque queda autorizado» y luego «El cargue no se autoriza hasta corregirla». La app Inspección dice «queda autorizado. Avísale al comprador», pero avisar «Autorizado» está mal calificado: el estado real es pendiente.
   - Arreglo: en `selMail6` y en la rama sin inspección de `appInsp` (`st06.js:164`), cuando `blocked6(c,a)==='office'`, cambiar el texto por «Sin inspección, pero la solicitud está en otra aduana: retírala y corrígela» y llevar a la SAE.

### Baja
4. El aviso «Solicitud no aceptada… aduana de salida» sigue en pantalla después de corregir la casilla, hasta volver a presentar (`st06.js`, manejador de `[data-sa]`: limpiar `a.saeBad`).
5. Las casillas de cifras borran las letras del medio: «6x20» vale 620 (`grade.js`, `numU`). Quitar la unidad solo al inicio o al final.
6. Pedir la siguiente salida sin necesidad produce un aviso al comprador que dice «quedó en inspección y no terminó a tiempo», lo que no pasó (`noticeText6`).
7. El relevo a la etapa 7 repite «SAE SAE-2027-…» (`st06.js`, `handoffHTML`).
8. La etapa 8 recibirá `doc4.inv.total` con el total malo (559,52) junto al FOB correcto (4.386,80). Pasar el total reexpedido en el relevo.

## Para cerrar
Con los hallazgos 1, 2 y 3 corregidos y probados, las preguntas 1, 6 y 10 y G3 no tendrían nada más pendiente de lo revisado en esta ronda.
