# Evaluación · Etapa 2 «Negociación y venta» · Ronda 6

**Evaluador aparte.** 29 dic. 2026, código del commit `fc522dd` (copia `/home/claude/ev5`, idéntica en `src/`; servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 4,00** (48/12). Suben la **8** y la **16** (de 3 a 4).
- **Compuertas:** pasan G1, G2, **G4**, G5 y G6. **Falla G3, por un solo caso.** La etapa no se puede cerrar todavía.
- **Grupo B (6, 7, 12, 13, 14):** sin nota; necesita jugadores reales.

**Criterio de G3 y G4 en esta ronda:** fallan si un estudiante típico se topa con el problema. Lo rebuscado va como mejora.

## Qué se ejecutó (scripts, registros y capturas en `/tmp/ev26/`)

| Prueba | Resultado |
|---|---|
| Inducción por la interfaz, PC y celular (`u1`) | 100 en las dos. Con tres huecos llenos no avanza; con cuatro, sí |
| Práctica perfecta por la interfaz, 6 niveles × PC y celular (`u2`) | 12 de 12 dan 100, sin desborde ni errores |
| 5.000 casos generados (`l1`, `s4`) | Perfecto en inglés y en español: 100. Vacío: 0. Rechazo correcto y descuento menor correcto: 100 |
| 959 entradas para los huecos, por código (`s1`), y 78 tomadas de los textos en pantalla (`s2`) | Ver «La frase con huecos» |
| 13 frases con huecos y 5 arreglos de la ronda 5 por la interfaz, varios en 390 × 844 (`s3`) | Ver abajo |
| 7 errores típicos por la interfaz (`s5`) | Ver G3 |
| Hoja de costos en vivo, guardado y partida vieja (`x2`) | Funcionan |
| Cadena 0→1→2→3→4 (`g1`) y 2→3→4→5 con errores (`u5`) | Funcionan |
| Azar por la interfaz (`u8`), solución con flechas (`u7`) | Funcionan |

En las cadenas, las etapas 0, 1 y 4 se llenaron con el gancho de pruebas. En `u5` solo la 2 se jugó por la interfaz. No se corrió la suite del repositorio.

### Trampas

| Trampa | R5 | R6 |
|---|---|---|
| Todo al azar (5.000) | media 19,6; máximo 55 | media 19,7; máximo 46 |
| Azar por la interfaz (6 partidas) | 3 a 22 | 3 a 22 |
| Siempre lo mismo | media 43,1 | media 43,1; máximo 57 |
| Siempre pago anticipado, resto bien | media 94,4 | media 94,4 |
| Siempre ofrecer 1 %, resto bien | media 99,0 | media 99,0 |
| Insulto dentro de un hueco | — | 91, «error grave» |

## La frase con huecos
**El esqueleto no regala la respuesta.** Con las cuatro decisiones muestra la misma frase, las mismas pistas grises y la misma nota. Sí ayuda que «50 %» y «60 días» estén en los botones de la condición, justo arriba: el último hueco se puede copiar. Es apoyo razonable, porque escoger la condición sigue siendo del estudiante.

| Lista | Resultado |
|---|---|
| Expresiones que ya están en pantalla (78) | acepta 72 |
| Las 12 más naturales de cada hueco, a mi juicio (244) | acepta 239 (98 %) |
| Todas las correctas (571) | acepta 492 (86 %) |
| Incorrectas (388) | rechaza 381; ninguna de las 7 aceptadas es grave |

- **Aceptadas que no debían:** «7 usd» y «4,5 USD» en el porcentaje, «advance» sola, «an order in advance», «pay before», y «nada» o «nothing» en el otro idioma.
- **Por la interfaz:** otras redacciones correctas dan 100 en español e inglés. Contradecir la decisión, cruzar las cifras, dar el descuento sobre el segundo pedido, dejar vacío o escribir en otro idioma da 99. El resultado nombra el hueco, lo escrito y lo correcto.
- **Partida vieja con frase libre:** conserva su frase y su punto, lo avisa en pantalla y da 100. Con dos huecos llenos y recarga, los conserva.
- Las listas las escribí yo después de leer el código: son una muestra, no una medida con estudiantes.

## Los arreglos de la ronda 5

| # | Estado | Comprobación |
|---|---|---|
| 1 Frase propia | **Corregido** | Huecos escritos; ver arriba |
| 2 Lugar | **Corregido** | «La bodega del comprador» ya falla (95) y se explica. Pearson se acepta. «London, Ontario» y los aeropuertos en carga marítima se rechazan |
| 3 Consecuencias falsas | **Corregido lo pedido** | Flete con USD 3 de menos y cotización correcta: 95, sin consecuencia. CIP con USD 500 de más: 94, sin «no tiene póliza». Ofrecer más de lo pedido: explica «menos de 3 %». Queda otro caso (G3) |
| 4 Cascada en pantalla | **Corregido** | Ver pregunta 8 |
| 5 Mercado y destino | **Corregido** | Dice por qué va a Miami y da el arancel de EE. UU. |
| 6 Proforma 10 veces menor | **Corregido** | 96 con «error grave», y Juan habla de esa cifra |
| 7 y 8 Redacción | **Corregidos** | «u ofrecer»; «El total no coincide» |
| 9 Error al salir de la etapa 1 | No se revisó | No afecta esta etapa |
| 10 Subpartida del jabón | No se cotejó con la fuente | — |

## Notas del grupo A

| # | R5 | R6 | Evidencia |
|---|---|---|---|
| 1 | 4 | **4** | FOB, CFR y CIF rechazados en los 5.000 casos (3.713 aéreos) |
| 2 | 4 | **4** | El perfecto cuadra en 5.000 casos |
| 3 | 4 | **4** | Seguro al 100 % y cláusulas C, rechazados en 1.510 de 1.510; el primero también por pantalla |
| 4 | 4 | **4** | Flete con peso bruto, rechazado en 1.399 de 1.399; por pantalla muestra bruto, volumen y cobrable |
| 5 | 4 | **4** | Recargo del 25 % detectado en 5.000 de 5.000; Juan nombra el error |
| 8 | 3 | **4** | Por pantalla, PC y 390 × 844: flete de 500 a 900 sube 400 el CPT y también el CIP (5.867,95 a 6.269,59); con EXW en 100 bajan los tres. Lo escrito no se borra |
| 9 | 4 | **4** | Comprobación rápida: partidas completas en celular, sin desborde |
| 10 | 4 | **4** | No tocada; vale lo de la ronda 5 |
| 11 | 4 | **4** | No tocada; proforma llenada en cada partida |
| 15 | 4 | **4** | No tocada; RFQ leído de nuevo en la cadena |
| 16 | 3 | **4** | Escribe qué hace, cuánto, qué pide y su cifra; cada hueco se revisa aparte y siempre sale un modelo. Ya no felicita una frase que cambia el trato |
| 17 | 4 | **4** | La razón errada da 99, cita lo escogido y da la correcta |

**Promedio A:** 48 / 12 = **4,00**.

## Compuertas

| G | Resultado | Evidencia |
|---|---|---|
| G1 | **Aprueba** | Precios, lugar, descuento, plazo, huecos y proforma se escriben |
| G2 | **Aprueba** | Reino Unido en la etapa 0 y pedido a Miami: explicado. Una proforma de 35 cajas en vez de 10 llega a la 3 y a la 4, que lo avisan |
| G3 | **No aprueba** | Ver abajo |
| G4 | **Aprueba, con mejora recomendada** | Lo natural se acepta y lo incorrecto natural se rechaza. Quedan redacciones menos frecuentes: cuestan 1 punto y el mensaje admite «o no reconozco la expresión» |
| G5 | **Aprueba** | El azar termina; con pérdida de USD 2.882,72 la cadena llega a la etapa 5 |
| G6 | **Aprueba** | Inducción, solución, práctica, guardado y código del resultado funcionan. No se abrió el panel del profesor |

### G3: el caso que falla
**Sostener el precio cuando había espacio para el descuento.** Visto por pantalla en PC (inglés) y 390 × 844 (español); da 93.
- Juan dice: «Nunca des algo a cambio de nada, ni más del espacio que tienes». El estudiante **no dio nada**.
- El porqué del renglón repite «ninguna concesión sin algo a cambio». Tampoco corresponde.
- El renglón sí dice cuál era la respuesta correcta, pero no por qué estuvo mal sostener el precio. La única pista está en otra tarjeta: «el comprador pide la mitad».

**Por qué bloquea:** es una de las cuatro opciones de la decisión, el error natural de quien protege el margen, y es posible en 4.008 de 5.000 casos. Es la misma falta que bloqueó la etapa 3 en su ronda 3 (Juan contradice lo hecho). **No es una regresión:** el texto ya estaba en la ronda 5 y ninguna ronda anterior lo señaló.

La misma frase de Juan sale al ofrecer más de lo pedido; eso es rebuscado y no bloquea.

## Arreglos

### Alta (única que impide cerrar)
1. **Explicar el rechazo con espacio.** `juanSays` en `src/chain/st02.js`, y el `why` del ítem `dec` en `grade.js` con su texto en `WHY2`.
   - *Cambio:* separar por lo que hizo: rechazó con espacio («Había espacio para dar algo sin romper el margen mínimo: al sostener el precio, el comprador pide menos»); dio sin pedir (la frase actual); ofreció tanto o más de lo pedido.
   - *Comprobar:* `s5.mjs`, casos `rechazar-con-espacio` y `dar-sin-pedir`.

### Media
2. **Ampliar huecos** (`own.js`):
   - Qué hacemos: «aceptamos lo que piden», «les podemos dar el descuento», «no les podemos dar descuento», «no es posible dar el descuento», «podemos ofrecer hasta 4,5 %», «bajamos un poco el precio», «can offer less», «are keeping our price».
   - Condición: «un segundo pedido dentro de los próximos 60 días», «un compromiso de segundo pedido», «nada adicional».
   - Cifra: «antes de 60 días», «menos de 60 días», «up to 60 days».
   - De la pantalla: «aceptamos el descuento tal como lo piden», «keep the price: no discount».
3. **Tolerar una letra errada** («discont», «decuento») o decir que es ortografía.
4. **«A cambio pedimos nada»** no es español correcto y sale como modelo. Mejor «No pedimos nada a cambio».

### Baja
5. Rechazar «USD» en el hueco del porcentaje.
6. Un hueco que contradice la decisión cuesta 1 punto y el título sigue en «Excelente trabajo».

## Límites
- No se buscaron fuentes nuevas ni se revisó el tema claro.
- Las preguntas 6, 7, 12, 13 y 14 necesitan jugadores reales.
