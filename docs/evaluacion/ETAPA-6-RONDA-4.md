# Evaluación · Etapa 6 «Trámite aduanero» · Ronda 4

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora`, commit `4c5a975`. Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, `public/voice`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,91** (43/11; ronda 3: 3,73). Solo la pregunta **1** queda en 3.
- **Grupo B:** 3,00 (provisional, sin cambios).
- **G:** pasan G1, G2, G5, G6, G7 y G8. **Fallan G3 y G4**, las dos por la subpartida (hallazgos 1 y 2).
- De los 8 hallazgos de la ronda 3, 6 quedaron corregidos y 2 en parte (1 y 4).

## Los 8 hallazgos de la ronda 3

| # | Estado | Comprobación (scripts en `/tmp/ev62/`) |
|---|---|---|
| 1 Subpartida heredada | **En parte** | Clavel miniatura con 0603.12.90.00 y rosas con 0603.12 ahora se detectan, también en embarque automático: 96, sin la insignia de la SAE y con consecuencia en la etapa 9 (`v2.mjs`). El arreglo abrió los hallazgos 1 y 2 de abajo. |
| 2 Inscripción pendiente | **Corregido** | Con `ponal`, la Policía pide abrir las cajas en 600 de 600 casos. |
| 3 Automático en otra aduana | **Corregido** | Correo y app Inspección dicen que no está autorizado y llevan a la SAE. Retirar y corregir deja «Autorizado» y 96. PC y celular. |
| 4 Aviso que no se borraba | **En parte** | Se borra al corregir; con dos casillas malas se borra al tocar la primera (hallazgo 3). |
| 5 «6x20» | **Corregido** | Se rechaza; «620 kilos», «US$ 3373.85» y «60 cajas» se aceptan. |
| 6 Motivo de la siguiente salida | **Corregido** | «La inspección se dejó para antes de la siguiente salida.» |
| 7 «SAE SAE-…» | **Corregido** | Visto en el resultado. |
| 8 Total en el relevo | **Corregido** | 5.595,20 en `doc4.inv.total`. |

Sin regresiones en 4.000 casos de práctica, 972 relevos, 3.000 partidas al azar e inducción en PC y celular (100 y 100).

## Notas

| # | R3 | R4 | Evidencia | Qué falta para 4 |
|---|---|---|---|---|
| 1 | 3 | **3** | La etapa ya marca la subpartida que no corresponde. Pero puede rechazar la correcta y la explicación dice lo contrario de lo que califica. | Hallazgos 1, 2 y 3 |
| 6 | 3 | **4** | Las tres entidades dicen qué quieren; con la inscripción pendiente no se pide mostrarla; sin fitosanitario no puntúa. | — |
| 10 | 3 | **4** | Un solo mensaje, coherente entre correo, Inspección y aviso, con botón al paso siguiente. | — |
| 2, 3, 4, 5, 9, 11, 12, 15 | 4 | **4** | Sin cambios que las bajen. | — |

**Promedio A:** (3 + 10 × 4) / 11 = 43 / 11 = **3,91**.

## G1–G8

| G | Resultado | Evidencia |
|---|---|---|
| G1, G2, G5, G6, G7, G8 | Pasa | Igual que en la ronda 3; sondas repetidas. |
| G3 | **Falla** | Ahora todo se detecta y deja consecuencia, pero la explicación de la subpartida contradice la calificación (hallazgo 2). |
| G4 | **Falla** (antes pasa) | Se rechaza la subpartida correcta de diez dígitos que publica el propio instructivo (hallazgo 1). |

## Hallazgos

### Alta
Ninguno.

### Media
1. **Se rechaza la subpartida correcta del instructivo (defecto nuevo).**
   - Repetir: `v4.mjs`. Clavel miniatura con 0603.12.10.00 en la etapa 1; en la etapa 4 el estudiante escribe 0603.12, que esa etapa acepta. En la etapa 6 el instructivo dice 0603.12.10.00; declararla cuesta 3 puntos, el resultado pide «0603.12» y el acta manda «corregir» a 0603.12.
   - Alcance: 7 de los 10 productos de la etapa 1 (los que tienen cifras nacionales distintas de cero), cuando la factura trae seis dígitos. También si la etapa 1 quedó con seis dígitos o vacía.
   - Causa: `c.hsReal` solo se fija si las dos subpartidas tienen diez dígitos (`stage06/cases.js:72`), y `grade6` compara entonces con `c.doc.hs`.
   - Arreglo: cuando `hsReal` es nulo, aceptar la de la factura **o** `hsOf6(c.product)`, en `grade.js:72`, `rowsOf6` y `valOk6`. Prueba con los 7 productos y factura de seis dígitos.
2. **La explicación dice lo contrario de la calificación.**
   - Repetir: rosas con factura 0603.12 y copiarla en la SAE (`v2.mjs`). El resultado resta puntos y explica: «La SAE lleva la subpartida… de la factura y la lista de empaque». Eso fue lo que hizo el estudiante. No dice de dónde sale la correcta.
   - Si el error nació en la etapa 4, tampoco hay aviso al llegar ni en el relevo.
   - Arreglo: agregar a `RULE6.sae` (`data.js`) «si la subpartida de la factura no corresponde a la mercancía, va la del instructivo», en los dos idiomas; en `itemText`, para `hs` con `c.hsReal`, decir «la factura trae X, que no corresponde a la mercancía; el instructivo da Y». Agregar una línea en `carryLine6` cuando haya `hsReal` sin aviso heredado.

### Baja
3. Con aduana y lugar devueltos, corregir uno borra el aviso aunque el otro siga mal (`st06.js`, `[data-sa]`). Arreglo: quitar solo esa casilla: `a.saeBad=a.saeBad.filter(k=>k!==el.dataset.sa)`.

## Para cerrar
Con los hallazgos 1, 2 y 3 corregidos y probados, la pregunta 1, G3 y G4 no tendrían nada pendiente de lo revisado en esta ronda.
