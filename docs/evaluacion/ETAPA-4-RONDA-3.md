# Evaluación · Etapa 4 «Documentos» · Ronda 3

**Evaluador aparte.** 28 dic. 2026 (Bogotá), rama `cadena-exportadora`, commit `fc522dd` (copia `/home/claude/ev5`, servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,85** (50/13). En la ronda 2 fue 3,54 (46/13).
- **Compuertas:** pasan G1, G2, G3, G5, G6, G7 y G8 (G8 con cotejo humano pendiente). **Falla G4.** La etapa no se puede cerrar todavía.
- **Lo que bloquea es una sola pieza: la calificación de la frase propia** (`grade.js`). Rechaza frases correctas y corrientes, y le dice al estudiante que faltó algo que sí escribió.
- De los 17 arreglos, 16 están hechos y 1 está parcial (el 3, la frase propia).
- **Grupo B (8, 9, 14, 15 y 18):** sin nota; espera jugadores.

## Qué se ejecutó (scripts y capturas en `/tmp/ev46/`)

| Prueba | Resultado |
|---|---|
| Práctica perfecta por la interfaz: mixto, inglés y español × 1280, 1366 y 390 × 844 × casos 1, 2 y 4 (`u1`) | 27 de 27 dan 100, sin desborde lateral ni errores de página. Varias se repitieron porque la máquina estaba cargada |
| Inducción (`u3`) | 100 en PC y celular; no avanza con «Gatwick» |
| 5.000 casos generados (`n1`, `n10`) | Perfecto: 100 en todos. Vacío: 0 en todos. Siempre 2 o 3 diferencias y ninguna igual al valor correcto |
| 3.000 envíos por código 2 → 3 → 4 → 5 → 6 con errores al azar (`n4`) | Sin excepciones. Jugar bien da 100 en las etapas 4, 5 y 6. Siempre 2 o 3 diferencias |
| Cadena por la interfaz desde el relevo de la 3 hasta abrir la 5, con errores (`u2`, `u3`) | Funciona, también con 5 errores heredados (100 en PC y celular, mixto y español) |
| Guardado a mitad del caso, PC y celular | Mismo caso y mismas respuestas al volver; termina en 100 |
| Todo mal, en español y celular | 0, sin bloqueo |
| Solución, guía de 6 pestañas | Funcionan |
| Nivel 1 del modo historia (`l1`) | 24 casos iguales a la línea base; paga 17, 17 y −5 |

En la cadena, el relevo de la etapa 3 se cargó ya hecho y la etapa 6 se comprobó solo por código. No se corrió la suite del repositorio ni se abrió un código en el panel del profesor.

### Trampas (2.000 casos cada una, salvo el azar)

| Trampa | Ronda 2 | Ronda 3 |
|---|---|---|
| Todo al azar (5.000) | Media 12,5; máximo 45 | Media 10,3; máximo 48 |
| Marcar los 18 datos y copiar todos los valores, resto bien | Media 91,8 | **61 siempre**, «Hay que practicar más» |
| Marcar siempre solo los dos pesos brutos, resto bien | Media 76,9 | Media 75; máximo 89 |
| No revisar los borradores, resto bien | Media 69,2 | Media 70,3 |
| Origen equivocado, resto bien | 85 | 85 |

## Estado de los 17 arreglos de la ronda 2

| # | Arreglo | Estado | Evidencia |
|---|---|---|---|
| 1 | Correcciones equivalentes | **Hecho** | Pasan «612 kg», «80 boxes», «USA», «UK» y «Sakura Select KK». «abc» queda en rojo con «No entiendo este número» |
| 2 | Cantidad en la mercancía | **Hecho** | «99 boxes» y «124 boxes» fallan; «24 boxes of fresh roses» pasa |
| 3 | Frase propia | **Parcial** | Las listas de la ronda 2 salen bien (30 correctas pasan, 15 malas fallan). Falla con destinos y con varias fechas (ver G4) |
| 4 | Total y unitario | **Hecho** | Cantidad errada con total bien cobra una sola vez (96). 400 cajas: 29,854 × 400 = 11.941,60 y da 100 |
| 5 | Explicación de subpartida y mercancía | **Hecho** | Aviso en la proforma, texto propio y Juan ya no dice «copia». `split` muestra las tres cifras |
| 6 | Número de diferencias | **Hecho** | 2 o 3 en los 5.000 casos y en los 3.000 envíos |
| 7 | Cifras cortadas | **Hecho** | Subpartida, cantidad, precio y total completos a 1280, 1366, 1920 y 390 |
| 8 | Subpartida de 10 dígitos | **Hecho** | 5.000 de 5.000 casos. Fuentes: ver abajo |
| 9 | Errores graves | **Hecho** | Total, Incoterm® y pago errados: 90, «Buen puntaje, pero con un error grave» |
| 10 | Frase sobre un dato que ya está bien | **Hecho** | La frase es sobre una diferencia real, a elección |
| 11 | Descripción | **Hecho** | Las listas de la ronda 2 salen todas bien |
| 12 | Neto mayor que el bruto | **Hecho** | 0 casos |
| 13 | Cambio de bodega no visto | **Hecho** | Una sola tarjeta (74 puntos) |
| 14 | CIF y DAP | **Hecho** | FOB y flete se separan |
| 15 | Todo en español | **Hecho** | País y mercancía en español |
| 16 | Corrección en blanco | **Hecho** | Tiene su propia consecuencia |
| 17 | `rulesNote` y Japón | **Hecho** | Dice que está pendiente |

## Notas del grupo A

| # | R2 | R3 | Evidencia | Qué falta para 4 |
|---|---|---|---|---|
| 1 | 4 | **4** | No tocada; comprobación rápida en las 27 partidas | — |
| 2 | 4 | **4** | CPT, CIP y FCA por la interfaz; CIF y DAP por código | — |
| 3 | 3 | **3** | Las 5 pruebas y el límite por los dos lados funcionan. No pude leer ninguna fuente sobre Japón ni sobre el Reino Unido | Cotejo humano |
| 4 | 4 | **4** | Todo cuadra, también tras el reempaque | — |
| 5 | 3 | **4** | Copiar bien la proforma da 100 en 3.000 de 3.000 envíos | — |
| 6 | 4 | **4** | Comprobación rápida: FOB = total − flete − seguro | — |
| 7 | 2 | **3** | 10 dígitos en todos los casos y los primeros 6 coinciden. Pero la del jabón sale de un código usado en Perú y está «pendiente» en `data.js`, mientras la pantalla la titula «Subpartida del Arancel de Colombia». Es el producto de la inducción | Arreglo 2 |
| 10 | 4 | **4** | Comprobación rápida: en celular conserva lo escrito | — |
| 11 | 4 | **4** | Comprobación rápida: marca, desmarca y cuenta | — |
| 12 | 3 | **4** | Tabla legible. Solo se recorta el final de «Bogotá, El Dorado Airport (BOG)» y, en celular, el de descripciones largas | — |
| 13 | 4 | **4** | No tocada; vista en las capturas | — |
| 16 | 4 | **4** | No tocada en inglés; comprobación rápida | — |
| 17 | 3 | **4** | Pide qué es y si es fresca o cortada; acepta unas 45 descripciones normales y rechaza pools, mugs, plastic, dried y roasted | — |

**Promedio A:** 50 / 13 = **3,85**.

## Compuertas

| G | R2 | Resultado | Evidencia |
|---|---|---|---|
| G1 | Aprueba | **Aprueba** | Todas las tareas se hacen |
| G2 | Aprueba | **Aprueba** | Un número «FV-2027-9999» y un peso de 500 kg viajan en el relevo, junto al peso real de 316 kg |
| G3 | No | **Aprueba** | Las cuatro contradicciones de la ronda 2 desaparecieron. La explicación falsa de la frase propia tiene la misma causa que G4 y se cuenta allí |
| G4 | No | **No aprueba** | Ver abajo |
| G5 | Aprueba | **Aprueba** | Bien, mal y al azar terminan; la casilla ilegible se señala |
| G6 | Aprueba | **Aprueba** | Inducción, guía, solución, práctica, guardado y código funcionan. Nivel 1 igual |
| G7 | No | **Aprueba** | 2 o 3 diferencias, 100 y 0 |
| G8 | Aprueba | **Aprueba, con cotejo pendiente** | Tabla, calificación y lección coinciden entre sí; las fuentes no se pudieron leer |

### G4: por qué falla con un estudiante típico

**1. Copiar el destino tal como aparece en pantalla se rechaza.** Por la interfaz, con todo lo demás perfecto:

> «Please change the destination on the air waybill from London Gatwick (LGW) to London Heathrow (LHR) before you issue the final one.»

- Da **94** y dice «**Faltó: el valor correcto**», aunque está escrito. Igual en español y en celular.
- Pasa con Heathrow, Narita, Schiphol y Port Everglades cuando la frase nombra también el valor errado: 5 de 5 redacciones fallan. Miami, Toronto, Montreal, Róterdam, Yokohama y Felixstowe pasan.
- Esa diferencia sale en 277 de 3.000 casos (9 %).
- **Causa:** `valueRe` busca solo la última palabra («heathrow»), y `leads` exige «to» justo antes. Lo que encuentra antes es «to london».

**2. Rechaza plazos normales, justo lo que pide la pantalla («para cuándo»).** Estos dos dieron 94 por la interfaz: «Lo necesitamos **para el viernes**» y «We need it **by January 16**».

| | Rechaza | Acepta |
|---|---|---|
| Español | para el viernes, para el 16 de enero, hasta el viernes, lo antes posible, cuanto antes, de inmediato, esta tarde | para mañana, antes del viernes, a más tardar el viernes |
| Inglés | by January 16, by the 16th, by this afternoon, ASAP, immediately | by Friday, before January 16, as soon as possible |

**3. Rechaza verbos corrientes cuando se nombra el valor viejo.** «Please **replace** 1200 kg **with** 1224 kg…» y «…is 1200 kg but our packing list **has** 1224 kg».

Lo incorrecto sí se rechaza: 40 frases malas sobre 8 datos (valor invertido, valor errado, otro documento, sin valor y negada), ninguna aceptada.

### Rebuscado: mejora, no bloqueo
- La descripción acepta «Ice cream» y «Cream cheese» para el jabón (nuevo: se agregó «cream»), «Green coffee cups» y «Cut rose oil».
- La corrección acepta «Tokyo» a secas para Narita, aunque el errado sea Haneda.
- Con 1 sola caja y el error ICA heredado, el borrador dice «0 boxes».

## Arreglos, por prioridad

### Alta (bloquea)
1. **Frase propia (G4).** `src/chain/stage04/grade.js`.
   - *Destino:* en `valueRe`, para `to`, incluir el nombre completo opcional («london heathrow (lhr)», «port everglades, fl»), de modo que «to» quede justo antes.
   - *Plazo:* en `cond`, aceptar «by» + mes, «the» + día o «this»; «immediately», «ASAP»; «para el», «hasta el», «lo antes posible», «cuanto antes», «de inmediato», «esta tarde».
   - *Verbos:* aceptar «replace X with Y», «change X for Y» y «has / have / weighed Y».
   - *Comprobar:* en `/tmp/ev46/n9.mjs`, los 10 destinos pasan en las 5 redacciones; en `n8.mjs`, 0 fallos; las malas de `n3.mjs` y `n9.mjs` siguen rechazadas.

### Media
2. **Jabón (7).** Mostrar «pendiente de validación» junto a 3401.11.00.00 en la proforma, o leer el código en el Decreto 1881 de 2021. *Comprobar:* la marca se ve en la inducción.
3. **Cantidad × 10.** Da 96 y «Excelente trabajo». Contarla como error grave, igual que el total.

### Baja
4. Correo en español para carga marítima: dice «el borrador de **la** conocimiento de embarque» (`lessons.js`, `fwdMail`).
5. Quitar «cream» como palabra suficiente para el jabón.
6. El lugar «Bogotá, El Dorado Airport (BOG)» no cabe en su casilla.

## Fuentes: qué se pudo ver
Hice 11 búsquedas con WebSearch, varias en modo extendido. **Todas devolvieron solo títulos y direcciones, sin extractos.** No leí el texto de ninguna fuente.

| Regla | Qué se vio exactamente | Estado |
|---|---|---|
| SGP de Japón | Aduana de Japón: «1504 List of GSP Beneficiaries (Countries and Territories)(FAQ)»; MOFA: `gsp/benef.pdf` y «Generalized System of Preferences». Ningún título nombra a Colombia ni productos | **Sin confirmar** |
| Reino Unido, 6.000 euros | GOV.UK: «summary of uk andean countries trade agreement» y «UK-Andean countries trade agreement». Ningún título da la cifra | **Sin confirmar** |
| UE, 6.000 euros | DIAN: «Exportaciones inferiores a € 6.000 no requieren Certificado EUR1» | Coincide en el título |
| Gulupa 0810.90.10.30 | Aparecen el Decreto 2646 de 2007 (el que cita el código) y el Decreto 1881 de 2021 | Existen; código **sin leer** |
| Uchuva, café, dulces, trajes de baño | Aparece el Decreto 1881 de 2021; no el informe de Analdex sobre uchuva | Códigos **sin leer** |
| Jabón 3401.11.00.00 | Página de la aduana del Perú con la partida 3401110000 | Solo Perú, como dice el código |

**Para quien coteje:** revisar si algún producto (café verde, rosas) ya entra a Japón sin arancel. En ese caso el certificado SGP no daría ventaja y la consecuencia «paga el arancel pleno» no aplicaría. Es una duda mía, sin fuente leída.

## Límites
- Las preguntas 8, 9, 14, 15 y 18 necesitan jugadores reales.
- Las frases de prueba las escribí yo; no son una muestra de estudiantes. El 9 % mide cuántos casos traen esa diferencia, no cuántos estudiantes fallarían.
- El efecto de los errores dentro de las etapas 5 y 6 se vio en el relevo y los avisos, no jugándolas completas.
