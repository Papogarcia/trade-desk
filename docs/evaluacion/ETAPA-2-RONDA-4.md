# Evaluación · Etapa 2 «Negociación y venta» · Ronda 4

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora`, commit `58f480c` (copia `/tmp/ev2`, servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,83** (46/12; ronda 3: 3,75). Sube la 17. Quedan en 3 la **8** y la **16**.
- **Compuertas:** pasan G1, **G2 (antes fallaba)**, G5 y G6. **Fallan G3 y G4.**
- G7 y G8 no existen para esta etapa; aplicadas por analogía, las dos pasan.
- **Grupo B (6, 7, 12, 13, 14):** sin nota; espera jugadores.

## Qué se ejecutó (scripts y capturas en `/tmp/ev24/`)

| Prueba | Resultado |
|---|---|
| Suites `stage02` y `stage03`, escritorio y celular | 102 pasan, 61 omitidas, 1 falla. La falla es de la etapa 3 y se debe a que las lancé desde otra carpeta (lee `src/…` con ruta relativa); no es un defecto del juego |
| Inducción por la interfaz (`u1`) | 100 en PC y celular; avisa con FOB y no avanza con un lugar errado |
| Práctica perfecta por la interfaz, 6 niveles × PC y celular (`u2`) | 12 de 12 dan 100, sin desborde ni errores |
| 5.000 casos (`l1`, `l2`) | Perfecto: 100 en todos |
| Errores típicos y azar por la interfaz (`u4`, `u8`, `u9`, `x1`) | Ver tablas |
| Cadena 0→1→2 con mercado Países Bajos (`y5`) y 2→3→4→5 con cuatro juegos de respuestas (`u5`) | Ver G2 y G5 |
| Idiomas, solución con flechas, guardado, calculadora (`u7`, `u8`) | Funcionan |

En las cadenas, las etapas 0, 1, 3 y 4 se llenaron con respuestas del gancho de pruebas o del código, no a mano. No se abrió el panel del profesor (el código sí se decodificó) ni se revisó el tema claro.

### Trampas

| Trampa | R3 | R4 |
|---|---|---|
| Todo al azar (5.000) | media 21,9 | media 19,8; máximo 51 |
| Siempre lo mismo | media 44,7 | media 43,1; máximo 57 |
| Siempre pago anticipado, resto bien | 100 siempre | media 94,4; mínimo 91 |
| Tono grosero escogido en la lista | 98, «Excelente trabajo» | **91, «Buen puntaje, pero con un error grave»**; el trato cambia en 5.000 de 5.000 |
| **Grosería escrita en la frase propia** («You are thieves: 8% and another order.») | — | **100, «Excelente trabajo»** |
| FOB en carga aérea · descuento bajo el margen mínimo | «Excelente» | 91, «error grave» |

## Los arreglos de la ronda 3

| # | Estado | Comprobación |
|---|---|---|
| 1 Notas del teléfono | **Corregido en las cifras clave**, queda un resto | Ligaduras apagadas y montos en IBM Plex Mono. El «0,5 kg» del texto del flete aéreo sigue en la letra pixelada y parece «0,8 kg» (`notes-d2.png`) |
| 2 Explicaciones falsas | **Corregido en 4 de 5** | Margen errado: solo falla ese renglón, sin seguro falso; dice «a bordo»; ya no dice «a pérdida». **FOB en contenedor sigue igual** (G3) |
| 3 Validez distinta | **Corregido** | Correo 30 y proforma 15: 97, con explicación propia |
| 4 Palabras y lugares | **Corregido lo listado** | airplane, buque, vía marítima y «14 days» se aceptan; London City y PortMiami se rechazan. Aparecen casos nuevos (G4) |
| 5 Relevo | **Corregido** | Ver G2 |
| 6 Hoja viva | **Parcial** | Ver pregunta 8 |
| 7 Tono y razón | **Parcial** | Ver preguntas 16 y 17 |
| 8 «Excelente» con error grave | **Corregido** | Ver trampas |

## Notas del grupo A

| # | R3 | R4 | Evidencia observada |
|---|---|---|---|
| 1 | 4 | **4** | FOB, CFR, CIF y FAS se rechazan en los 3.713 casos aéreos |
| 2 | 4 | **4** | Los 5.000 casos cuadran por aire y mar |
| 3 | 4 | **4** | Seguro al 100 % y cláusulas C, rechazados en 1.510 de 1.510 |
| 4 | 4 | **4** | Flete con peso bruto, rechazado en los 1.399 casos donde manda el volumen |
| 5 | 4 | **4** | El recargo del 25 % se detecta en 5.000 de 5.000; Juan nombra el error |
| 8 | 3 | **3** | Cada renglón muestra lo que sale de tus cifras y no se borra nada. Pero solo se mueve el escalón siguiente: con el flete de 500 a 900, el CPT sube 400 y el **CIP sugerido sigue en 19.550,90**; con EXW en 100, solo cambia FCA. La pregunta pide «todos los escalones» |
| 9 | 4 | **4** | En 390 × 844 conserva precio, regla y lugar; sin desborde |
| 10 | 4 | **4** | Oficina comercial propia, con escalera EXW–CIP, mapa y muestras |
| 11 | 4 | **4** | Todos los datos de una proforma, en el idioma del documento |
| 15 | 4 | **4** | RFQ con *quote, lead time, payment terms, validity* |
| 16 | 3 | **3** | Ya se escribe una frase propia y el tono tiene efecto. Pero la revisión de esa frase falla: rechaza inglés correcto, acepta groserías y negaciones, y **acepta la frase en español dentro del correo en inglés** (100 puntos). Cuando la marca mal no muestra un ejemplo |
| 17 | 3 | **4** | La razón equivocada baja a 99, cita la frase escogida, dice por qué no sirve y muestra la correcta; las casillas ya no traen la respuesta |

**Promedio A:** (10 × 4 + 2 × 3) / 12 = 46 / 12 = **3,83**.

## Compuertas

| G | Resultado | Evidencia |
|---|---|---|
| G1 | **Aprueba** | Precios, lugar, descuento, plazo, frase y proforma se escriben |
| G2 | **Aprueba** | Jugando 0→1→2, la hoja dice que elegiste Países Bajos (0 %), que el arancel no se suma y que el pedido va a Miami. Proforma con 120 cajas en vez de 80: la etapa 3 lo avisa y el correo del comprador repite la cifra. Total incoherente: la etapa 4 perfecta da 100 |
| G3 | **No aprueba** | Con FOB en un contenedor, el resultado dice «La carga aérea se cotiza en FCA, CPT o CIP…» aunque el caso va por mar. El texto correcto existe (`WHY2.termSea`), pero nunca se muestra: `itemText` devuelve `why` y `itemHTML` (`kit/stage.js`) solo lee `i.why` |
| G4 | **No aprueba** | **Rechaza correctas:** «if you order again within 60 days», «one more order», «a 50% down payment», «50% deposit», «half in advance», «si repiten el pedido», «un abono del 50 %», «Our price is firm», «we cannot give a discount». Y como lugar de FCA, «Our premises, Facatativá» (*seller's premises* es el término usual): con la cuenta bien hecha da **81**. **Acepta incorrectas:** «We do not give 7% even with a second order» (100), «We cannot keep this price, take 20% off» |
| G5 | **Aprueba** | Bien, mal y al azar terminan; con pérdida de USD 2.882,72 la cadena llega a la etapa 5 |
| G6 | **Aprueba** | Inducción, solución, práctica, guardado y código funcionan |
| G7, G8 (por analogía) | Aprueban | Perfecto da 100 en 5.000 casos; el riesgo en FOB ya pasa «a bordo» |

## Arreglos, por prioridad

### Alta (compuertas y 4,00)
1. **Explicación de FOB en contenedor (G3).** `src/chain/kit/stage.js`, `itemHTML`, o `stage02/grade.js`.
   - *Cambio:* pasar `why:'termSea'` en el `add('term',…)` cuando `c.mode==='sea'`, o usar `ex.why` en `itemHTML`.
   - *Comprobar por pantalla:* FOB en café o caramelos → el resultado nombra el contenedor y no dice «carga aérea».
2. **Frase propia (G4, pregunta 16).** `stage02/grade.js`, `ownOk`; `st02.js`, `itemText`.
   - *Opción recomendada:* frase con huecos escritos (cifra, condición y cantidad), que se revisa sin adivinar redacciones.
   - *Si sigue libre:* ampliar sinónimos (again, one more, repeat, down payment, deposit, half, prepay; repetir, otra orden, abono, mitad), rechazar negaciones e insultos, exigir el idioma del correo y, ante la duda, no cobrar el punto sino mostrar un modelo.
   - En ambos casos, mostrar siempre una frase modelo en el resultado.
   - *Comprobar:* una prueba con cada frase de G4; las groseras, negadas y en otro idioma no dan el punto.
3. **Lugar en la planta (G4).** `stage02/place.js`: aceptar *premises*, *facility* e «instalaciones» como nuestra planta.
   - *Comprobar:* «Our premises» con el precio sin camión → 100.
4. **Hoja viva en cascada (pregunta 8).** `stage02/grade.js`, `ownSteps`, y `ownTxt` en `st02.js`.
   - *Cambio:* cada sugerido sale del sugerido anterior, no de la casilla escrita (FCA → CPT → CIP), sin tocar las casillas. Mantener aparte la cuenta actual, que se usa para no cobrar dos veces.
   - *Comprobar:* flete de 500 a 900 → suben CPT y CIP; EXW en 100 → bajan los tres.

### Baja
5. Notas del teléfono: poner también «0,5 kg» en `<b>`.
6. El relevo lleva `lead: c.lead` aunque el estudiante haya escrito otro plazo en la proforma; decidir si debe viajar lo escrito.
7. Desde la ronda 3, por verificar: subpartida 3401.11 para los sets de jabón.

## Límites
- No se hicieron búsquedas nuevas de fuentes en esta ronda; G8 se apoya en la coherencia interna y el conocimiento del evaluador.
- Las preguntas 6, 7, 12, 13 y 14 necesitan jugadores reales.
