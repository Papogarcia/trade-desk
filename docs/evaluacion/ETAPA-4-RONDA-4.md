# Evaluación · Etapa 4 «Documentos» · Ronda 4

**Evaluador aparte.** 29 dic. 2026, código del commit `af80b13` (copia `/home/claude/ev5`, idéntica en `src/`; servidor 5191). Revisión interna, no validación por expertos. Verificación acotada: lo que impidió cerrar y lo que cambió. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,92** (51/13). Sube la **7** (de 3 a 4); la 3 sigue en 3 y la 17 en 4. Las otras 10 notas se conservan de la ronda 3.
- **No se puede cerrar todavía: fallan G3 y G4.** Los dos arreglos son pequeños.
  - **G3:** a quien pide el SGP para un producto que entra libre a Japón, el juego le explica que «el comprador paga el arancel pleno». Es falso y contradice el mismo renglón.
  - **G4:** en español, la frase propia rechaza «debería ser» cuando se nombra también el valor errado, y dice que faltó el valor correcto. En inglés quedó bien.
- G7 aprueba y G8 aprueba con cotejo pendiente. G1, G2, G5 y G6 se conservan de la ronda 3.
- El grupo B (8, 9, 14, 15 y 18) espera jugadores.

## Qué se ejecutó (`/tmp/ev47/e4/`)

| Prueba | Resultado |
|---|---|
| 5.000 casos | Perfecto: 100 en todos. Vacío: 0 en todos. Siempre 2 o 3 diferencias |
| 1.000 envíos 2 → 3 → 4 → 5 → 6 con errores (y otra tanda de 3.000) | Sin excepciones; jugar bien da 100 en 4, 5 y 6 |
| Frase propia por código | Ver G4 |
| 16 partidas por la interfaz, PC y 390 × 844 | Sin desborde ni errores de página |

## G4: la frase propia

**Lo que bloqueó en la ronda 3 está corregido:**
- Destino copiado de la pantalla: los 10 destinos pasan en las 5 redacciones. «from London Gatwick (LGW) to London Heathrow (LHR)» da 100 por la interfaz.
- Los 39 plazos de la ronda 3 pasan. Por la interfaz, «para el viernes» y «by January 16» dan 100.
- «replace X with Y» y «we have Y» pasan. Las 23 redacciones de la ronda 3 pasan en las 1.922 diferencias probadas con cada una.
- Lo malo se rechaza: valor invertido, otro documento, sin valor y sin plazo, en los dos idiomas. Invertida y sin plazo, también por la interfaz (94).

**Lo que falla: «debería» en español.** Probé 15 maneras de decir el valor, en 4 datos:

| Idioma | Rechaza | Cuáles |
|---|---|---|
| Inglés | 0 de 60 | — |
| Español | **22 de 60** | Todos los datos: «dice W pero debería ser V», «dice W y debería decir V», «está W y debe estar V». En destino y consignatario, además: «debería ser V, no W», «debería ser V en lugar de W», «tiene que ser V y no W», «sería V, no W» |

Por la interfaz, con todo lo demás perfecto:

> «En la guía aérea el peso bruto dice 1010 kg pero **debería ser 1030 kg**. Por favor corrijan antes de emitir la definitiva.» (390, español)

- Da **94** y dice «**Faltó: el valor correcto**», que está escrito. Lo mismo con el destino en PC.
- La frase equivalente en inglés («says … but it should be …») da 100.
- **Por qué bloquea:** es la manera corriente de decirlo en español, afecta cualquier dato y es la misma falta que bloqueó la ronda 3. Solo ocurre con los correos en español y cuando se nombra también el valor errado; «debería ser V» a secas pasa.
- **Causa:** `leads` en español (`grade.js`, `partsFor`) tiene «debe ser» y «debe decir», pero no «debería».

## Japón y el origen por producto

| Pregunta | Respuesta |
|---|---|
| ¿El estudiante tiene en pantalla lo necesario? | **Sí.** «Acuerdos», en el escritorio, dice qué hacer con cada producto; se lee completo en 390 y está también en la guía |
| ¿Tabla y calificación coinciden? | **Sí**, en los 7 productos de práctica y las 6 opciones. Dulces acepta las dos respuestas |
| ¿Lección, regla y guía coinciden? | **Sí.** Solo la línea de puntaje de la guía olvida el producto («para el destino y el valor») |
| ¿La explicación del error coincide? | **No** (G3) |
| ¿Hay casos sin dato? | La rosa preservada quedaría «libre» sin fuente (`jpKind` por defecto), pero no llega a Japón: la cadena de la etapa 1 va siempre a EE. UU. (6.000 de 6.000) |

### G3: por qué falla
Caso: rosas a Japón, el estudiante pide el SGP (85 puntos; visto en 390 español, y con café y vestidos de baño en PC). El mismo renglón dice, en este orden:
1. «Si ya entra libre, o no tiene tarifa SGP, el certificado no baja nada.» Correcto.
2. «Correcto: Ninguna prueba… (no hay acuerdo ni preferencia que baje el arancel).» Correcto.
3. «**Sin la prueba correcta el comprador paga el arancel pleno en vez del preferencial.**» **Falso:** las rosas y el café entran libres, y los vestidos de baño pagan lo mismo con o sin certificado.

La consecuencia de la etapa 9 empieza igual («El comprador paga el arancel pleno…, o pierde tiempo con una prueba que no aplica»).

**Por qué bloquea:** pedir el SGP es el error natural, porque la opción nombra a Japón. Cerca de un 14 % de los casos de práctica va a Japón con «ninguna» como única respuesta correcta. Nació con el cambio de esta ronda.

## Otros cambios revisados
- **Jabón:** «3401.11.00.00 (pendiente de validación)» se ve en la proforma de la inducción, en PC y 390.
- **Cantidad × 10:** 96 con «Buen puntaje, pero con un error grave», en PC y 390.
- **Descripción (17):** acepta las naturales en los 7 productos. Rechaza «Ice cream», «Cream cheese», «Roasted coffee», «Dried roses» y «Swimming pools». Quedan «Green coffee cups» y «Cut rose oil» (rebuscado), y rechaza «Assorted fruit sweets», válida en inglés británico.

## Fuentes
Hice 7 búsquedas en modo extendido. **Todas devolvieron solo títulos y direcciones, sin extractos.** No pude confirmar ninguna cifra ni leer el texto de ninguna fuente.

| Regla | Qué se vio | Estado |
|---|---|---|
| Colombia, beneficiaria del SGP | Existe el PDF citado de la aduana de Japón (FAX1504e) | Contenido **sin leer** |
| Vestidos de baño, 10,9 % sin SGP | Existe la página citada del arancel de 2026, capítulo 61 | Cifra **sin leer** |
| Gulupa con SGP | Existe el manual citado de la UNCTAD, **1999/2000**, y una revisión posterior (`poitcdtsbm42r1.en.pdf`) | **Sin confirmar**; la fuente tiene más de 25 años |
| Café, jabón y flores, libres | Las búsquedas no mostraron las páginas citadas de café y flores | **Sin confirmar** |

La gulupa cuesta 15 puntos con una fuente tan vieja. La nota de reglas dice que está pendiente, pero la tabla del escritorio la da como hecho y solo marca dulces y plantas de rosal.

## Notas y compuertas

| | R3 | R4 | Motivo |
|---|---|---|---|
| 3 | 3 | **3** | La regla por producto es mejor, pero sin fuente leída y con la explicación falsa. El texto de la pregunta («SGP para Japón») ya no describe la regla: conviene que otro agente lo revise |
| 7 | 3 | **4** | La subpartida pendiente se avisa donde se usa |
| 17 | 4 | **4** | Ver arriba |
| G3 | Aprueba | **No aprueba** | Explicación falsa en Japón |
| G4 | No | **No aprueba** | «debería» en español; el resto, corregido |
| G7 | Aprueba | **Aprueba** | 5.000 casos |
| G8 | Aprueba, con cotejo pendiente | **Igual** | Tabla y calificación coinciden; las fuentes esperan cotejo humano |

**Promedio A:** 51 / 13 = **3,92**.

## Arreglos

### Alta (bloquean)
1. **Explicación del origen (G3).** `data.js` y `grade.js`: un porqué y una consecuencia propios cuando lo correcto es «ninguna» («Este producto entra libre, o no tiene tarifa SGP: el certificado no baja nada y cuesta tiempo»), y otros cuando sí falta la prueba. *Comprobar:* café, rosa y vestido de baño a Japón con SGP no mencionan «arancel pleno»; gulupa sin prueba sí.
2. **«Debería» (G4).** En `leads` en español, agregar «debería/tiene que/tendría que/sería» + «ser/decir/estar» y «debe estar». *Comprobar:* `/tmp/ev47/e4/w3.mjs` con 0 rechazos en español, y `w1.mjs`, `n3.mjs` y `n9.mjs` con las malas rechazadas.

### Media
3. Marcar la gulupa como «pendiente de validación» en la tabla.
4. Aceptar los plazos «a la mayor brevedad», «lo más rápido posible», «al mediodía», «a primera hora», «as quickly as possible», «first thing tomorrow», «at noon».

### Baja
5. Aceptar «Please put V in…, because W is wrong» y «pongan V en…, porque W está errado».
6. En la línea de puntaje de la guía, agregar «y el producto para Japón».

## Límites
- Las frases las escribí yo; no son una muestra de estudiantes.
- No se repitieron la inducción completa, el guardado, la solución ni el panel del profesor. No se corrió la suite del repositorio.
