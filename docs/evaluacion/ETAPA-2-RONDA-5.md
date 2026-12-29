# Evaluación · Etapa 2 «Negociación y venta» · Ronda 5

**Evaluador aparte.** 28 dic. 2026, commit `4981e2e` (copia `/home/claude/ev5`, servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 3,83** (46/12), igual que la ronda 4. Siguen en 3 la **8** y la **16**.
- **Compuertas:** pasan G1, G2, G5 y G6. **Fallan G3 y G4.** La etapa no se puede cerrar.
- G7 y G8 no existen para esta etapa.
- **Grupo B (6, 7, 12, 13, 14):** sin nota; necesita jugadores reales.

## Qué se ejecutó (scripts y capturas en `/tmp/ev25/`)

| Prueba | Resultado |
|---|---|
| Inducción por la interfaz, PC y celular (`u1`) | 100 en las dos; avisa con FOB y no avanza con un lugar errado |
| Práctica perfecta por la interfaz, 6 niveles × PC y celular (`u2`) | 12 de 12 dan 100, sin desborde ni errores |
| 5.000 casos generados (`l1`, `l2`) | Perfecto: 100 en todos |
| Errores por la interfaz (`u4`, `u9`, `x1`, `h2`), varios en 390 × 844 | Ver arreglos, G3 y G4 |
| 207 frases propias inventadas para esta ronda, ES y EN, por código (`f1`); 8 de ellas o parecidas también por la interfaz (`h2`) | Ver G4 |
| Lugares inventados (`f2`) | Ver G4 |
| Cadena 0→1→2→3→4 (`g1`): PC y celular con Reino Unido, PC en inglés con EE. UU. | Ver G2 |
| Cadena 2→3→4→5 con errores (`u5`) | Ver G2 y G5 |
| Azar, solución con flechas, guardado, teclado, calculadora (`u7`, `u8`) | Funcionan |

En las cadenas, las etapas 0, 1 y 4 se llenaron con el gancho de pruebas o el código. En `g1` las etapas 2 y 3 se jugaron por la interfaz; en `u5`, solo la 2. No se corrió la suite del repositorio.

### Trampas

| Trampa | R4 | R5 |
|---|---|---|
| Todo al azar (5.000) | media 19,8 | media 19,6; máximo 55 |
| Siempre lo mismo | media 43,1 | media 43,1; máximo 57 |
| Siempre pago anticipado, resto bien | media 94,4 | media 94,4; mínimo 91 |
| Siempre ofrecer 1 %, resto bien | — | media 99,0; mínimo 93 (el comprador reduce el pedido, el puntaje no) |
| Tono grosero de la lista | 91, error grave | 91, error grave |
| «You are thieves…» en la frase propia | 100 | **91, error grave** |
| «You are pigs, but 8% off if you order again.» | — | **100, «Excelente trabajo»** |

## Los arreglos de la ronda 4

| # | Estado | Comprobación |
|---|---|---|
| 1 FOB en contenedor | **Corregido** | Por pantalla explica el contenedor y el terminal, con la nota de la ICC, y dice 91 con error grave |
| 2 Frase propia | **Parcial** | Las frases de la ronda 4 que volví a probar por pantalla salen bien, se exige el idioma del correo y siempre sale un modelo. Fallan muchas frases nuevas (G4) |
| 3 Lugar en la planta | **Corregido lo pedido** | «Our premises, Facatativá» da 100. Ahora acepta de más (G4) |
| 4 Hoja viva en cascada | **No llegó a la pantalla** | `ownSteps(c,a,true)` hace la cascada y tiene prueba de código, pero `ownTxt` en `st02.js` llama `ownSteps(S.c,a)` sin `true` |
| 5 «0,5 kg» en las notas | **Corregido** | Se lee en letra monoespaciada |
| 6 Plazo en el relevo | **Corregido** | Viajan `lead` y `piLead` |
| 7 Subpartida 3401.11 | Pendiente | No se verificó en esta ronda |

## Notas del grupo A

| # | R4 | R5 | Evidencia observada |
|---|---|---|---|
| 1 | 4 | **4** | FOB, CFR y CIF se rechazan en los 3.713 casos aéreos |
| 2 | 4 | **4** | El perfecto cuadra en 5.000 casos, por aire y mar |
| 3 | 4 | **4** | Seguro al 100 % y cláusulas C, rechazados en 1.510 de 1.510 |
| 4 | 4 | **4** | Flete con peso bruto, rechazado en los 1.399 casos donde manda el volumen |
| 5 | 4 | **4** | Recargo del 25 % detectado en 5.000 de 5.000; Juan nombra el error |
| 8 | 3 | **3** | Con el flete de 500 a 900, el CPT sugerido sube 400 y el **CIP sigue en 15.436,23**. Con EXW en 100, solo cambia el FCA. No se borra nada |
| 9 | 4 | **4** | En 390 × 844 conserva precio, regla y lugar; sin desborde |
| 10 | 4 | **4** | Oficina con ventana, mapa de rutas y pantalla de cifras en USD |
| 11 | 4 | **4** | Proforma con comprador, Incoterm y lugar, pago, bultos, seguro, condición, plazo y validez |
| 15 | 4 | **4** | RFQ con *quote, lead time, payment terms, validity*; la contraoferta llega como «We accept if…» |
| 16 | 3 | **3** | El modelo ya sale siempre, pero la revisión felicita con 100 frases que cambian el trato («We give 50% off if you pay 4% in advance») y descuenta frases correctas |
| 17 | 4 | **4** | La razón errada baja a 99, cita lo escogido y da la correcta |

**Promedio A:** (10 × 4 + 2 × 3) / 12 = 46 / 12 = **3,83**.

## Compuertas

| G | Resultado | Evidencia |
|---|---|---|
| G1 | **Aprueba** | Precios, lugar, descuento, plazo, frase y proforma se escriben |
| G2 | **Aprueba, con mejora recomendada** | Con Reino Unido en la etapa 0, la hoja dice: elegiste Reino Unido, arancel 0 %, lo paga el comprador, no se suma, «Este pedido no es para ese mercado: va a Miami (MIA)». Es correcto, pero no dice **por qué** ni da el arancel del destino real (0 % por el TLC + 12,5 % adicional, según la etapa 0). El total y las cajas erradas llegan a las etapas 3 y 4, que los explican |
| G3 | **No aprueba** | Tres explicaciones o consecuencias falsas, vistas por pantalla: **(a)** flete escrito con USD 3 de menos y CPT y CIP correctos → «error grave» y «la venta no deja el margen», aunque la cotización es la correcta; **(b)** CIP con USD 500 de más → «CIP o CIF sin el seguro exigido… no tiene póliza»; **(c)** piden 6 % y ofrezco 7 % → lo marca mal, pero lo correcto dice «ofrecer menos con condición (máximo 10,9 %)», que 7 % cumple |
| G4 | **No aprueba** | Ver abajo |
| G5 | **Aprueba** | Azar por pantalla: 6 de 6 terminan (3 a 22 puntos). Con pérdida de USD 2.882,72 la cadena llega a la etapa 5 |
| G6 | **Aprueba** | Inducción, solución, práctica, guardado y código funcionan |

### G4 en detalle
**Frase propia.** De 129 correctas inventadas rechaza **36**; de 78 incorrectas acepta **41**. Muchas incorrectas son rebuscadas a propósito, así que el porcentaje no representa a un estudiante típico. Estas sí son naturales:
- **Rechaza (99 por pantalla):** «Damos 3 % si suben el anticipo del 30 % al 50 %» (el 30 % es el anticipo real del juego), «We give 7% off if you raise the advance from 30% to 50%», «Este ya es nuestro mejor precio».
- **Rechaza (por código):** «Nuestro precio no es negociable», «Our price stays as quoted», «We cannot give 7% without a second order», «Aceptamos darles 7 % si duplican el pedido».
- **Acepta (100 por pantalla):** «We give 7% off your second order» y «Damos 7 % de descuento en el segundo pedido» (descuento sobre otro pedido), «We give 50% off if you pay 4% in advance» (cifras cruzadas), «You are pigs, but…».
- **Acepta (por código):** «We will raise the price 7%…», «Damos 7 % de aumento…», «We keep our price and add a small discount».

**Lugar.**
- Con FCA, **«La bodega del comprador» da 100**: se lee como nuestra planta. Por código pasa igual con «Buyer's premises», «your premises» y «bodega del cliente».
- Acepta «London, Ontario» para Heathrow, y «Montreal Airport» y «Rotterdam Airport» en carga marítima.
- Rechaza «Pearson Airport» y «Aeropuerto Pearson» para Toronto (YYZ).

## Arreglos, por prioridad

### Alta (compuertas y 4,00)
1. **Frase propia (G4, 16).** `src/chain/stage02/own.js` y la fila `own` de `st02.js`.
   - *Cambio recomendado:* frase con huecos escritos (cifra, verbo o sentido, condición y su cifra). Es la segunda ronda en que ampliar sinónimos no alcanza.
   - *Si sigue libre:* cuando no se reconoce, no cobrar el punto y mostrar el modelo («No pude revisar tu frase; compárala»). Exigir que la cifra del descuento vaya con el descuento y el 50 con el anticipo; aceptar «del 30 al 50 %»; rechazar aumento, *raise*, *charge* y descuento «en» o «sobre» el segundo pedido.
   - *Comprobar:* las listas de `f1.mjs`; ninguna de las naturales de arriba queda mal juzgada.
2. **Lugar (G4).** `src/chain/stage02/place.js`.
   - *Cambio:* si aparece comprador, cliente, *buyer*, *customer*, *your* o *forwarder*, no es nuestra planta. Aceptar Pearson. Rechazar aeropuerto en carga marítima y «Ontario» con Londres.
   - *Comprobar:* `f2.mjs`; «La bodega del comprador» falla con FCA.
3. **Consecuencias falsas (G3).** `src/chain/stage02/grade.js`.
   - *Cambio:* `lowPrice` y `serious` según la cotización final (`ownQuote`) y el precio del producto, no por cualquier escalón. `noIns` solo si el CIP queda por debajo del correcto. En `dec`, si lo ofrecido supera lo pedido, decir «no ofrezcas más de lo que pidieron» y poner como tope el menor entre lo pedido y el máximo (`itemText` en `st02.js`).
   - *Comprobar:* `f3.mjs` y los tres casos (a), (b), (c) por pantalla.
4. **Cascada en pantalla (8).** `src/chain/st02.js`, `ownTxt`: `ownSteps(S.c,a,true)[k]`.
   - *Comprobar por la interfaz, no solo por código:* flete de 500 a 900 → suben CPT y CIP; EXW en 100 → bajan los tres.

### Media
5. **Mercado y destino (G2).** `marketNote` en `st02.js`: decir por qué va a Miami (el pedido ya venía de la etapa 1; el mercado elegido es para el siguiente paso de la empresa) y dar el arancel de EE. UU.
6. **Proforma con el total 10 veces menor:** 96 y «Excelente trabajo». Sumarla a `serious` cuando el total se aleje mucho del acordado.

### Baja
7. «darlo con condición o ofrecer…» → «u ofrecer».
8. «total no coinciden con el trato» → concordancia cuando falla un solo dato.
9. **Etapa 1 (no afecta la nota):** al salir del escritorio antes de la llamada inicial, `ringPhone` (`desk0.js`) lanzó un error de JavaScript con el caso de otra etapa. Salió con el guion, que va muy rápido.
10. Subpartida 3401.11 para los sets de jabón: por verificar.

## Límites
- No se buscaron fuentes nuevas ni se abrió el panel del profesor; no se revisó el tema claro.
- Las preguntas 6, 7, 12, 13 y 14 necesitan jugadores reales.
