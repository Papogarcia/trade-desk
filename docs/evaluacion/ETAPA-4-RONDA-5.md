# Evaluación · Etapa 4 «Documentos» · Ronda 5

**Evaluador aparte.** 29 dic. 2026, commit `2d08fbd` (copia `/home/claude/ev5`, idéntica en `src/`; servidor 5191). Revisión interna, no validación por expertos. Verificación corta: lo que impidió cerrar y lo que cambió. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 4,00** (52/13). Sube la **3** (de 3 a 4), apoyada en evidencia de segunda mano (ver «Pregunta 3 y G8»). Las otras 12 notas se conservan.
- **G4 aprueba.** El «debería ser» en español quedó corregido.
- **G3 no aprueba: no se puede cerrar todavía.** Japón quedó bien. Pero la misma explicación falsa sale con el **café verde a los otros cuatro destinos**. Ya existía en la ronda 4 y **no la señalé entonces: fue omisión mía.**
- G7 aprueba; G8 aprueba con cotejo pendiente. G1, G2, G5 y G6 se conservan de la ronda 3.

## G3: prueba de origen equivocada

| Caso | Vista | Porqué y consecuencia | ¿Corresponde? |
|---|---|---|---|
| Café a Japón, pide SGP | PC | «Entra libre o no tiene tarifa preferencial… no baja nada y solo cuesta tiempo y trámite» | **Sí** |
| Rosa a Japón, pide SGP | 390, español | Igual | **Sí** |
| Vestido de baño a Japón, pide SGP | 390, inglés | Igual, en inglés | **Sí** |
| Gulupa a Japón, sin prueba | PC, español | «El comprador paga el arancel pleno en vez del preferencial» | **Sí**: 5 % en vez de 2,5 % |
| **Café a EE. UU., sin prueba** | PC, español | «El comprador paga el arancel pleno en vez del preferencial» | **No** |

Por código, en 6.000 casos, los siete productos a Japón reciben la explicación que toca. En esas partidas no hubo desborde ni errores de página.

### Por qué falla el café fuera de Japón
- La tabla del escritorio dice que el café verde «ya entra libre» y que la prueba va por **política de la empresa**. Quien no la incluye lee otra razón: que el comprador pagará el arancel pleno.
- El mismo renglón dice «si ya entra libre… el certificado no baja nada». El estudiante termina sin saber por qué falló.
- **Es un error natural:** la lección, la tabla y Juan enseñan, para Japón, que «si entra libre, ninguna». Aplicarlo al café en Róterdam o Miami es lo esperable.
- **Frecuencia:** 722 de 6.000 casos de práctica (12 %) son café a EE. UU., Canadá, Países Bajos o Reino Unido. El caso de Japón que bloqueó la ronda 4 era cerca del 14 %. Aplico el mismo criterio.

## G4: la frase propia

| Lista | Resultado |
|---|---|
| Las 60 combinaciones en español que fallaban en 22 (ronda 4) | acepta 60 |
| 20 redacciones correctas en español × 849 diferencias | 18 pasan siempre |
| 6 correctas en inglés × 849 | 5 pasan siempre |
| Malas: 14 en español y 5 en inglés × 849 (valor invertido, negado, sin valor) | rechaza todas |
| Sin plazo, 3 × 849 | rechaza todas |
| Listas de las rondas 3 y 4 | sin regresiones |

- Por la interfaz (390, español): «El destino en la guía aérea dice London Gatwick (LGW) pero **debería ser** London Heathrow (LHR). Corrijan **a la mayor brevedad**» da **100**.
- Se aceptan los plazos nuevos («al mediodía», «a primera hora», «as quickly as possible», «first thing tomorrow», «at noon»). «Por favor», «gracias» y similares no pasan por plazo.
- **Quedan como mejora:** «no debe ser W **sino** V» se rechaza siempre. «Debía ser V, no W» y «should have been V, not W» fallan solo en destino y consignatario.

## G7
- 5.000 casos: perfecto 100, vacío 0, siempre 2 o 3 diferencias.
- 1.000 envíos 2 → 3 → 4 → 5 → 6 con errores: sin excepciones; jugar bien da 100 en 4, 5 y 6.

## Etapa 2 (solo mirar)
- **Modelo de frase: corregido.** En 30.000 combinaciones ninguna cifra iguala ni supera la pedida cuando hay espacio, ni pasa del espacio. Por la interfaz: pidieron 5 %, ofreció 6 %, el modelo dice 4 %.
- **«o sostener»: corregido**, y «u ofrecer» sigue bien.
- 5.000 perfectos dan 100. La etapa 2 sigue aprobada.

## Pregunta 3 y G8
Repetí 5 búsquedas en modo extendido: **otra vez solo títulos y direcciones.** No leí el texto de ninguna fuente. La sesión principal informa que sí recibió extractos; los valoro como evidencia de segunda mano.

| Regla del juego | Extracto informado | Lo que vi yo |
|---|---|---|
| Gulupa: 5 %, SGP 2,5 % | webTARIFF 0810902105: «GSP 2.5 %» | La página existe |
| Colombia, beneficiaria | FAX1504e, 1 abr. 2026: «24 Colombia» | El PDF existe |
| Vestidos de baño, sin SGP | e_61, 8 ago. 2026: «General 10.9 %», sin columna SGP | La página existe |
| Café verde, libre | e_09, 2026: «0901.11 Free» | No apareció |
| UE, 6.000 euros | Comisión Europea: «does not exceed €6,000» | La página del acuerdo existe |
| Reino Unido | Incorpora las disposiciones de la UE | No la busqué en esta ronda |

- **Pregunta 3: 4.** Los extractos traen dirección, fecha y cifra, coinciden con el juego y reemplazan el manual de 1999/2000. La nota descansa en ellos, no en una lectura mía: si el cotejo los contradice, vuelve a 3.
- **G8: aprueba, con cotejo pendiente.** Tabla y calificación coinciden en todos los destinos.
- **Más débil:** uchuva sin SGP se apoya en una guía de JETRO de 2011, y jabón libre, en una fuente secundaria. Conviene marcarlos como pendientes en la tabla.
- **Para cotejar:** si el Reino Unido fija cada año el equivalente en su moneda, el límite no es exactamente 6.000 euros a la tasa del día. Importa porque muchos casos caen cerca de esa cifra.

## Notas y compuertas

| | R4 | R5 |
|---|---|---|
| Pregunta 3 | 3 | **4** |
| G3 | No | **No aprueba** (café fuera de Japón) |
| G4 | No | **Aprueba** |
| G7 | Aprueba | **Aprueba** |
| G8 | Con cotejo pendiente | **Aprueba, con cotejo pendiente** |

**Promedio A:** 52 / 13 = **4,00**.

## Arreglos

### Alta (única que impide cerrar)
1. **Café con acuerdo vigente.** En `grade.js`, junto a `originNone`: si el producto es café y el destino no es Japón, usar un porqué y una consecuencia propios. Por ejemplo: «El café verde ya entra libre, pero la política de la empresa es enviar siempre la prueba del acuerdo vigente». La consecuencia no debe hablar de arancel pleno.
   - *Comprobar:* `/tmp/ev47/e4/g3.mjs` no debe mostrar `origin/origin` en las filas «coffee»; una partida de café a EE. UU. sin prueba.
   - *Revisar también:* si el jabón u otro producto entra libre a esos destinos. No lo comprobé.

### Media
2. Aceptar «no debe ser W sino V», «debía ser» y «should have been».
3. Marcar uchuva y jabón en Japón como pendientes de validación.

## Límites
- Las frases las escribí yo; no son una muestra de estudiantes.
- No se repitieron la inducción, el guardado, la solución ni el panel del profesor. No se corrió la suite del repositorio.
- Guiones y capturas: `/tmp/ev47/e4/`.

---

## Comprobación tras el arreglo
Commit `6924b15`, copia idéntica en `src/`. 29 dic. 2026.

**Decisión: G3 todavía no aprueba. Falta cambiar dos textos.** El café quedó corregido, pero al revisar los demás productos, como se pidió, no pude dar por ciertas las explicaciones de gulupa y jabón. La causa es una sola: el juego afirma si el comprador paga arancel o no, sin tener el arancel de cada producto en cada destino. Con textos condicionales se resuelve.

### Lo que se comprobó

| Prueba | Resultado |
|---|---|
| Café a EE. UU. sin prueba (PC, español) | **Bien.** Porqué: política de la empresa, «el arancel no cambia». Consecuencia: «un correo más y un día perdido» |
| Café a los cuatro destinos con acuerdo, por código | **Bien** en todos |
| Jabón a EE. UU. sin prueba (390) | Sale el mismo texto. Ver abajo |
| 5.000 casos y 1.000 envíos de cadena | Perfecto 100, vacío 0, 2 o 3 diferencias; sin excepciones |
| Frase propia | Las 26 redacciones correctas × 849 pasan todas, incluidas «sino», «debía ser» y «should have been». Las malas y las que no tienen plazo, todas rechazadas |
| Uchuva y jabón en Japón | Ya salen como pendientes de validación en la tabla y en la nota de reglas |

### Los demás productos con acuerdo vigente
La columna «Sospecha» sale de mi memoria: hice 5 búsquedas y solo devolvieron títulos. **No está confirmada.** Sí es un hecho que el juego no cita fuente para estos aranceles.

| Producto | Lo que dice el juego | Sospecha | ¿Se sostiene? |
|---|---|---|---|
| Rosas | Paga el arancel pleno | — | **Sí**: la etapa 0 trae el arancel general con fuente (EE. UU. 6,8 %, Canadá 10,5 %, Reino Unido 8 %, UE 8,5 o 12 %) |
| **Gulupa** | Paga el arancel pleno | Entraría libre a la UE, el Reino Unido y Canadá | **Probablemente falso** en tres destinos |
| Uchuva | Paga el arancel pleno | Libre en Canadá; paga en la UE | Dudoso en Canadá |
| **Jabón** | Texto de «ya entra libre», igual al café | Canadá cobraría cerca de 6,5 % | **Probablemente falso** en Canadá: ahí faltar la prueba sí costaría |
| Dulces y vestidos de baño | Paga el arancel pleno | Pagan en los cuatro destinos | Probablemente sí, sin fuente en el juego |

**Por qué lo dejo como bloqueo:** es la misma falta de las rondas 4 y 5 (una razón que puede ser falsa ante un error corriente), y el proyecto exige que lo no confirmado se quite o se marque. Es más débil que el caso del café, porque aquí el juego no se contradice y yo no pude confirmar los aranceles.

### Arreglo
Usar el texto de política solo para el café. Para los demás productos con acuerdo vigente, un texto condicional, cierto sea cual sea el arancel:

- **Porqué:** «Sin la prueba correcta, el comprador no puede pedir la tarifa del acuerdo: si el producto paga arancel general en ese destino, lo paga completo. La empresa la envía siempre».
- **Consecuencia (etapa 9):** «Sin la prueba que aplica, el comprador no puede pedir la tarifa del acuerdo y paga el arancel general, si lo hay».
- **Se quedan igual:** el café (texto actual) y la gulupa a Japón, que sí tiene cifra y fuente.

*Comprobar:* `/tmp/ev47/e4/g3.mjs`: solo las filas «coffee» muestran `originPolicy`, y fuera de Japón ningún texto afirma «paga el arancel pleno» sin condición. **Con ese cambio y esa comprobación, G3 aprueba y la etapa se puede cerrar;** no hace falta otra ronda.

### Compuertas
G4 y G7 aprueban. G8 aprueba con cotejo pendiente. G1, G2, G5 y G6 se conservan. Promedio A: 4,00 (52/13).

### Nota de la sesión principal (29 dic. 2026)
Aplicados los dos textos condicionales tal como se pidieron. `g3.mjs` contra el código nuevo: solo las filas «coffee» muestran `originPolicy`; los demás productos con acuerdo muestran `originIf`; «arancel pleno» sin condición queda solo en gulupa a Japón. Se cumple la condición que puso el evaluador para aprobar G3 sin otra ronda. Esta comprobación la hizo quien programó el cambio, no el evaluador.
