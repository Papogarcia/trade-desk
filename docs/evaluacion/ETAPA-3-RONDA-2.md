# Evaluación · Etapa 3 «Empaque y cadena de frío» · Ronda 2

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora`, commit `58f480c` (copia `/tmp/ev2`, servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 4,00** (64/16, preguntas 1–14, 17 y 18). La ronda 1 dio 3,18 porque promediaba también G1–G6; sus 16 preguntas solas daban 52/16 = 3,25.
- **Compuertas:** pasan G1, G2, G5 y G6. **Fallan G3 y G4**, así que la etapa no se puede cerrar todavía.
- **Grupo B (15 y 16):** sin nota; espera jugadores.

## Qué se ejecutó (scripts y capturas en `/tmp/ev24/`)

| Prueba | Resultado |
|---|---|
| Suites `stage02` y `stage03`, escritorio y celular | 102 pasan, 61 omitidas, 1 falla («ningún texto… HT o MB»), por lanzarlas desde otra carpeta: la prueba lee `src/…` con ruta relativa. Lo comprobé aparte: no queda ningún «HT o MB» en `src/chain` |
| Inducción por la interfaz (`y5`) | 100 en PC y en 390 × 844; avisa con la estiba mala y no avanza con 15 °C |
| Práctica perfecta por la interfaz, 5 niveles × PC y celular (`y1`) | 10 de 10 dan 100, con y sin cambio de altura |
| 5.000 casos generados (`n1`) | Perfecto: 100 en todos |
| Errores típicos, todo mal y azar por la interfaz (`y2`) | Todo mal: 3. Ver G3 y G4 |
| Cadena desde el relevo de la 2 hasta la 4 o la 5, 5 envíos (`y4`) | Ver G2 y G5 |
| Mixto, todo español y todo inglés; solución con flechas; guardado y recarga (`y3`) | Funcionan |

En la cadena, el envío de la etapa 2 se cargó ya hecho y la etapa 4 se llenó con el gancho de pruebas; la etapa 3 sí se llenó por la interfaz. No se abrió el panel del profesor (el código se decodificó: `d3`, 100) ni se revisó el tema claro.

### Trampas

| Trampa | Resultado |
|---|---|
| Todo al azar (5.000) | Media 23,6; máximo 56 |
| Siempre lo mismo | Media 47,1; percentil 95: 76 |
| No mirar marcas ni contar, resto bien | Media 83,3; máximo 93 |
| Siempre aceptar el lote, resto bien | 93 cuando el lote era malo, **«Excelente trabajo»** |
| Comprar siempre la más barata · siempre aglomerado | Aciertan 56 % y 44 %: ninguna regla fija sirve |

El tono grosero no aplica: en esta etapa la respuesta no tiene tono ni texto libre.

## Notas del grupo A

| # | R1 | R2 | Evidencia observada |
|---|---|---|---|
| 1 | 4 | **4** | Gana la caja girada en 2.150 de 5.000 casos |
| 2 | 3 | **4** | La madera con falla se rechaza en 5.000 de 5.000; los textos dicen HT, MB, DH o SF |
| 3 | 4 | **4** | Ciudad como origen a EE. UU.: rechazada en 1.138 de 1.138, con 19 CFR |
| 4 | 4 | **4** | Bordes aceptados y 0,1 °C por encima rechazado; cita la fuente de cada producto |
| 5 | 4 | **4** | Gulupa con flores y rosa con frutas: error de etileno con la tabla de UC Davis |
| 6 | 2 | **4** | Las 9 flores reciben cuarto, rango y fuente propios. La planta de rosa va a flores (2–8 °C, «estimado del juego») y con frutas es error de etileno |
| 7 | 4 | **4** | Sin cambios: ficha técnica y catálogo lo dicen |
| 8 | 2 | **4** | Lista escrita con 7 estibas, 500 y 900 kg: las etapas 4 y 5 reciben 7, 500 y 900 |
| 9 | 2 | **4** | Mejor estiba: madera 2.900, aglomerado 2.100. Cada proveedor vende marcas válidas e inválidas casi por igual |
| 10 | 3 | **4** | Lote justo en Ac en 2.681 casos; el riesgo de retener o liberar aparece junto a la decisión |
| 11 | 3 | **4** | Muestra el alto y, leído el correo, avisa que pasa la máxima. Antes de leerlo no la revela. Sin estiba comprada pide comprarla |
| 12 | 4 | **4** | Informe en 390 × 844: 252 de 252 px de ancho, con desplazamiento vertical |
| 13 | 3 | **4** | En celular se ven cuarto frío, estiba, montacargas y mesa sin que nada los tape; letreros según el idioma |
| 14 | 4 | **4** | Sin cambios |
| 17 | 3 | **4** | Las 10 expresiones salen en un caso perecedero y 8 en uno seco |
| 18 | 3 | **4** | El estudiante escribe defectuosas y Ac; con cifras malas pierde el punto y deja consecuencia |

**Promedio A:** 64 / 16 = **4,00**.

## Compuertas

| G | R1 | Resultado | Evidencia |
|---|---|---|---|
| G1 | 3 | **Aprueba** | Todas las tareas se hacen; hay que mirar las marcas y escribir las cifras de la respuesta |
| G2 | 3 | **Aprueba** | Recibe producto, cajas, comprador, pedido y fecha, y el error de cajas de la proforma. Entrega estibas, tipo, medidas (120 × 100 × alto), pesos, marcas, temperatura y resultado |
| G3 | 2 | **No aprueba** | Los errores probados se detectan, citan fuente y dejan consecuencia, pero hay explicaciones que se contradicen. Escribí 5 camas donde caben 7 y dejé bien el resto: (a) Juan dice «una cama de más y la estiba se queda en la terminal», al revés de lo que pasó; (b) marca mal «cajas por estiba» y explica «**Escribiste: 14. 2 × 7 = 14**»: lo correcto es lo que escribí. Además, si las cifras de la respuesta están mal, el resultado no dice cuáles eran |
| G4 | 3 | **No aprueba** | **Acepta una incorrecta:** el rótulo con destino «Paris» para una carga a Londres da **100** y «Excelente trabajo» (5.000 de 5.000); solo se revisa que no esté vacío, y «Paris» viaja en el relevo. **Rechaza una correcta:** «8 °C» en uchuva pierde 7 puntos y explica «Fijaste: 8 °C °C. Rango: 2–10 °C» |
| G5 | 3 | **Aprueba** | Todo mal y azar terminan. Lotes de 1 a 15 unidades y de 12.000 cajas dan 100 con todo bien, con todos los productos. Observación: con «9.5 kg» en el rótulo el sello queda bloqueado y nada señala la casilla |
| G6 | 4 | **Aprueba** | Inducción, solución, práctica variada, guardado y código funcionan |

## Arreglos, por prioridad

### Alta (compuertas)
1. **Destino del rótulo (G4).** `src/chain/stage03/grade.js`, ítem `ids`.
   - *Cambio:* comparar `lDest` con el destino del caso. Se puede reutilizar `placeParse` de la etapa 2, que ya acepta ciudad, código o nombre del aeropuerto y rechaza otros.
   - *Comprobar:* «Paris» y un puerto en carga aérea fallan; «Heathrow», «LHR» y «London Heathrow (LHR)» pasan.
2. **Unidades junto al número (G4, G5).** `src/chain/kit/num.js` o las casillas de la etapa 3.
   - *Cambio:* aceptar «8 °C», «9.5 kg» y «50 cm». Marcar en rojo la casilla que no se entiende y nombrarla en la pista del paso.
   - *Comprobar:* esas tres dan el punto; «abc» queda señalado.
3. **Cajas por estiba (G3).** `stage03/grade.js`, ítem `perPallet`, y también `pallets` y `full`.
   - *Cambio:* aceptar el resultado correcto o el coherente con las cifras propias, como ya hace la etapa 2 con `ownSteps`. Así un solo error de camas no se cobra hasta cuatro veces (hoy baja a 80–86).
   - *Comprobar:* para cada ítem fallado, el valor «correcto» es distinto del escrito; un error de camas con lo demás coherente falla solo en `layers`.
4. **Frase de Juan sobre las camas (G3).** `st03.js`, `juanSays`, y `WHY3.layers`.
   - *Cambio:* texto propio cuando son menos camas («cabían más: pagas estibas y flete de más»).
   - *Comprobar:* camas de menos → no dice «una cama de más».
5. **Cifras de la respuesta (G3).** `st03.js`, `itemText`: agregar `mailFig` con lo escrito y lo correcto.

### Media
6. **Errores graves con «Excelente trabajo».** `stage03/grade.js`: devolver `serious` (el kit ya lo usa) con estiba sin marca válida, lote malo liberado, etileno, origen inválido o estiba sobre la altura. Hoy liberar un lote malo da 93 y origen inválido 95, ambos «Excelente».
7. **Títulos del resultado.** Cada error usa la regla completa como título, y se repite hasta cinco veces (rótulo, muestreo). Usar `i.label`, que ya existe.

### Baja
8. Poner registrador a mercancía seca no tiene costo ni comentario.
9. La pista `TIPS3.read` en español no menciona «cualquier aviso nuevo», que sí está en inglés.

## Límites
- No se hicieron búsquedas nuevas de fuentes en esta ronda. Siguen pendientes de cotejo por una persona las cifras de UC Davis, la resolución del ICA y la tabla de muestreo.
- Las preguntas 15 y 16 necesitan jugadores reales; se mantienen las preguntas del piloto de la ronda 1.
- El 4,00 vale para las preguntas revisadas; no compensa las dos compuertas que fallan.
