# Sabotaje · Etapa 2 «Negociación y venta» · Ronda 2 (repaso de lo nuevo)

**Probador:** QA independiente (no construyó la etapa). No se tocó `src/`, `tests/`, git ni documentos existentes.
**Fecha:** 29 dic. 2026. Copia `/home/claude/ev5` (commit `c5c886e`), servidor `http://localhost:5191/?test=1`.
**Alcance:** la frase con cuatro huecos (`stage02/own.js`), el lugar convenido (`stage02/place.js`), la tarifa que cambia a mitad y la solución. No es un sabotaje completo de la etapa.
**Guiones (en `/tmp/sab3/`):** `o1.mjs` (frases), `o2.mjs` (tiempos, insultos, cifras), `o3.mjs` (lugares), `l5.mjs`, `l6.mjs`, `v1.mjs`, `v2.mjs`, `w1.mjs`, `c1.mjs`, `c2.mjs`.

**Preparación «P»:** la de `ETAPA-3-RONDA-1.md`, con `.czSt[data-st="2"]`.

**Total: 9 hallazgos · 1 alta · 2 medias · 6 bajas.**

---

## Alta

### 1 · La tarifa nueva redibuja la hoja mientras se escribe el CPT y desordena las cifras
- **Dónde:** `src/chain/st02.js:275` (al salir de «Flete principal» llega el correo del agente y, 350 ms después, `render()`) + `src/chain/kit/desk.js:111` (`restoreFocus` repone el foco, no el cursor).
- **Pasos (`v1.mjs`, `w1.mjs`):** P con un caso desde el 2.º, flete o flete y seguro. Llenar EXW y FCA, escribir el flete, Tab (o clic) a CPT y seguir escribiendo.
- **Qué pasa:** al teclear `18882.80`:

| Velocidad (ms por tecla) | Queda en la casilla |
|---|---|
| 60 | `.8018882` |
| 110, y 150 en Pixel 7 | `82.80188` |
| 180 y 250 | `882.8018` |

  Nada marca la casilla en rojo: es un número válido. Quien no lo note pierde los puntos del CPT, y su cotización y proforma salen de esa cifra.
- **Alcance:** 75 % de los casos de práctica desde el 2.º, una vez por caso.
- **Qué debería pasar:** el aviso llega sin tocar lo que se está escribiendo.
- **Arreglo:** no redibujar si el foco está en una casilla (actualizar solo el contador del correo y las marcas ⟳), o esperar al siguiente `change`. Y que `restoreFocus` guarde y reponga `selectionStart/End`: es la misma causa del hallazgo 1 de la etapa 3. Prueba con `keyboard.type`, no con `fill`.

---

## Medias

### 2 · La solución escribe un correo falso sobre el Incoterm, y en español dice «por air»
- **Dónde:** `src/chain/stage02/grade.js:128` (`perfect2` pone siempre `term:'fix'` y `tMode:'air'/'sea'`) y `src/chain/stage02/lessons.js:122` (`mailText2` lo imprime sin mirar si hacía falta).
- **Pasos (`l6.mjs`; por pantalla `w1.mjs`, con `genCase2(7,2)`):** sellar → «Ver este caso resuelto» → paso «Decidir y responder».
- **Qué pasa:**
  - Cuando el comprador **ya pidió** el Incoterm correcto (25 % de los casos), el correo modelo dice «cotizamos **CIP en lugar de CIP**: FOB, CFR y CIF solo sirven para transporte marítimo…». Corrige un error que nadie cometió. En el escritorio esa fila ni aparece.
  - Con todo en español: «Como la mercancía viaja por **air**» o «por **sea**». Pasa en todos los casos, incluida la solución de clase.
- **Arreglo:** poner `term`, `reason`, `tMode`, `tRule` y `tAsk` solo si `!terms.includes(askTerm)`, y «avión» o «barco» cuando `elang==='es'`.

### 3 · La frase rechaza respuestas correctas y acepta una que contradice la decisión
- **Dónde:** `src/chain/stage02/own.js` (listas `EN`, `ES`, `ADV`, `VOL`, `figOk`; línea 109, `D.small||D.give`).
- **Correctas que marca mal** (cada una cuesta 1 punto y dice «no cuadra con tu decisión, o no reconozco la expresión»). De 156 formas naturales del primer hueco rechazó 24:

| Decisión | Español | Inglés |
|---|---|---|
| Dar el descuento | «accedemos al descuento», «damos el descuento con una condición» | «take 7% off the price», «offer you the full 7% discount», «grant your discount request», «can meet your request» |
| Uno menor | «podemos llegar **hasta el** 4,5 %», «damos solo una parte del descuento», «ofrecemos un descuento inferior al solicitado» | «can go **up to** 4.5%», «can not give the full discount, but we can offer 4.5%», «counter with 4.5%» |
| Sin descuento, qué pedimos | «no pedimos nada» | «does not apply» |
| Cifra de la condición | «en un plazo de 60 días», «60dias» | «60days», «60-day» |

  «Llegar hasta» y «go up to» están previstos en la lista, pero `tidy` borra antes «hasta el» y «up to» y el patrón ya no los encuentra.
- **Contradictoria que da por buena:** con la decisión «Ofrecer un descuento menor», escribir «**aceptamos**», «accept» o «agree» da la frase por correcta (100). El correo dice que acepta la contraoferta y a la vez pone otra cifra: justo la confusión entre aceptar y contraofertar (CISG art. 19) que la etapa enseña a evitar.
- **Arreglo:** corregir el choque con `tidy`; agregar las formas de la tabla y unidades pegadas al número; en `partial`, no aceptar verbos solos de aceptación. Pasar `o1.mjs` a prueba automática.

---

## Bajas

| # | Dónde | Qué pasa | Arreglo |
|---|---|---|---|
| 4 | `st02.js:284`, `:287` | Al escribir en cualquier hueco, la firma del correo cambia del nombre del estudiante a «[Tu nombre]» hasta el siguiente redibujo. Un nombre con `$&` se imprime «Luis [Tu nombre] Ñ» | Una sola función para la vista previa, con `replace(…,()=>nombre)` |
| 5 | `st02.js:44` | Con los cuatro huecos vacíos la lista marca ✓ la respuesta, dice «Todo listo» y deja sellar (99). La tarea nueva se puede saltar sin que nadie la mencione | Exigir los huecos en el paso, o que la pista los nombre |
| 6 | `S.ans.elang` (se fija al empezar el caso) | Pasar todo a inglés a mitad de un caso deja los correos y la respuesta en español para siempre en ese caso. La etapa 3 sí cambia | Avisar «este caso sigue en español» o permitir el cambio si la respuesta está vacía |
| 7 | `own.js:10` | No reconoce insultos comunes, varios de Colombia: «hijueputa», «malparidos», «gonorreas», «pendejos», «tacaños», «basura», «bastards», «asshole», «bitch». Cuestan 1 punto en vez de anular el correo. Al revés, «un descuento miserable» cuenta como insulto | Ampliar la lista; «miserables» solo dirigido a personas |
| 8 | `place.js` | «Fort Lauderdale (Port Everglades)», que nombra bien el puerto, se rechaza. «no es Miami», «cualquier lugar menos Miami» y «Miami, Oklahoma» se aceptan | Si nombra el puerto exacto, vale aunque diga la ciudad; rechazar con negaciones |
| 9 | `grade.js` (`fixOk`) | En el Incoterm: «aire», «vuelo» y «flight» como medio, y «FCA.» o «F.C.A.» como regla, se rechazan | Agregar sinónimos y quitar puntos |

El hallazgo 3 de la etapa 3 (repetir una etapa de la cadena cambia el envío) toca también a esta por código (`stage02/cases.js:35`). Se cuenta allá.

---

## Lo que probé y salió bien

- **Frase completa:** tecleada hueco por hueco en PC y Pixel 7 da 100, conserva el cursor y se lee bien en 412 px.
- **Rechazos correctos:** «no damos descuento» y otras 25 formas de sostener el precio en español pasan todas. Negaciones, otra cifra (5 %, 70 %), condiciones al revés («menos anticipo», «cancelar el segundo pedido») y el idioma equivocado se rechazan.
- **Inyección:** `<img onerror>`, `<b>`, `"><script>` y emojis en los cuatro huecos salen como texto en la vista previa y en el resultado.
- **Largo:** la casilla corta en 80 caracteres; 60.000 textos armados para trabar las reglas: máximo 37 ms.
- **Resultado:** nombra cada hueco, lo escrito y el modelo para la decisión del estudiante.
- **Casos guardados viejos:** la frase libre anterior se conserva, se muestra escapada y mantiene el punto. Si se borra lo escrito en los huecos, vuelve.
- **Lugares:** unas 110 formas de los destinos y de Bogotá, Cartagena, Buenaventura y la planta, bien juzgadas salvo las del hallazgo 8. Gatwick, Haneda, London City y Cartagena (España) se rechazan.
- **Porcentajes:** `10.725`, `7,5`, `7.5 %` y `,5` se leen bien; negativos y letras no.
- **Solución:** las cuentas del texto y de las casillas coinciden, también con la tarifa nueva.
- **Relevo a la 3:** cantidad 0, negativa o 999 en la proforma y total en 0 llegan sin trabar; el error de cajas se avisa en la etapa 3.

## Límites
- Las listas de frases las escribí yo; son un muestreo, no una medida de lo que escribirán los estudiantes.
- Solo Chromium. No se repitieron los hallazgos de la ronda 1 que no tocan lo nuevo.
