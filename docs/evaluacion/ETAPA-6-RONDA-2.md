# Evaluación · Etapa 6 «Trámite aduanero» · Ronda 2

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora` (commit `2d1d021`). Revisión interna, no validación por expertos. No se cambió `src/`, `tests/`, documentos existentes ni git.

Escala 1–4. **Grupo A:** demostrable ahora. **Grupo B:** solo con jugadores; provisional, no puede ser 4.

## Resumen
- **Grupo A: 3,45** (38/11; ronda 1: 3,00). En 4: preguntas 2, 9, 10, 11 y 15. Por debajo de 4: 1, 3, 4, 5, 6 y 12.
- **Grupo B (provisional): 3,00** (ronda 1: 2,60).
- **G:** pasan G1, G4, G5, G6, G7 y G8. **Fallan G2 y G3.**
- **Lo más grave:** en la cadena real, el error de pesos o estibas de la etapa 4 no llega como diferencia. El peso equivocado reemplaza al de la lista de empaque y la etapa 6 lo da por correcto. La prueba de FALLAS 63 pasa porque usa un relevo armado a mano.

## Qué se ejecutó
Scripts en `/tmp/ev62/`; capturas en la misma carpeta (`*.png`).

| Script | Qué hizo | Resultado |
|---|---|---|
| `p1.mjs` | 4.000 casos de práctica; 1.500 por cada combinación de herencia (`ponal`, `rut`, `hs`, `pl`, `truck`, todas); estrategias tramposas | Perfecto = 100 y vacío = 0 en todos |
| `p2.mjs` | Formatos de respuesta y textos de los correos | Ver G4 |
| `p3.mjs`, `p4.mjs` | Cadena real 2→3→4→5→6 con `perfectN`, `gradeN` y `carryLater`, metiendo un error a la vez | Hallazgos 1, 2, 5 y 6 |
| `p5.mjs` | 972 relevos (todos los productos × 9 Incoterms® × 3 selectividades, con y sin herencia); 3.000 partidas al azar con entradas raras | 0 por debajo de 100 y 0 excepciones; azar: promedio 9, máximo 36 |
| `play.mjs` | 4 partidas con pantalla: PC claro mixto, PC oscuro, celular oscuro en español, celular claro en inglés; con SAE devuelta y recarga a mitad | Se conserva lo escrito; sin desborde lateral (1366 y 390 px); 0 errores de página |
| `tour.mjs` | Inducción en celular y en PC, solución con teclado, guía | 100 y 100; 6 pasos; guía completa |
| `chainui.mjs` | 5 partidas de cadena con errores heredados | Hallazgos 1, 2, 5, 6 y 9 |
| `sab.mjs`, `more.mjs` | Sabotaje: SAE basura, volver a presentar, desplazamiento de la ventana, embarque automático | Hallazgos 3, 4 y 9 |

La partida de `chainui.mjs` llega con el relevo que producen las etapas reales; las etapas 2 a 5 se resolvieron por código, no clic a clic.

**Estrategias tramposas**

| Estrategia | Ronda 1 | Ronda 2 |
|---|---|---|
| Marcar los 7 documentos | 14/20 | **10/20** |
| Marcar siempre factura, mandato y fitosanitario | — | 14,9/20 |
| Mejor posición fija de la cita contando desde arriba | 91 % | **32 %** |
| Escoger siempre la **penúltima** cita | — | **66 %** |
| Acta toda «Conforme» con SAE perfecta | 17,1/20 | física 25,7/30; documental 28,8/30 |
| Avisar siempre «Autorizado» | 17,2/20 | 17,1/20 |
| SAE basura → ver el acta → volver a presentar | 100 | **96** (hallazgo 3) |

## Notas (16 preguntas)

| # | Pregunta | Gr. | R1 | R2 | Evidencia | Qué falta para 4 |
|---|---|---|---|---|---|---|
| 1 | Armar la SAE y marcar lo que no cuadra | A | 3 | **3** | Ya están tipo, aduana, modo, lugar y números de permiso; el sistema devuelve una vez lo que no cuadra (`e_2rej.png`). Pero en PC el aviso queda fuera de la vista: `scrollTop` pasa de 317 a 0 (`s_rej_view.png`). El tipo equivocado nunca se avisa, y su consecuencia dice que la SAE «no se aceptó a la primera», lo que es falso. | Mostrar el aviso arriba del formulario o llevar la vista a `#saeBad` (`st06.js`, `appSae` y `ss.onclick`). Consecuencia propia para `type` (`grade.js:62`, `data.js:88`). |
| 2 | Lista de soportes sin lo que no aplica | A | 3 | **4** | Reparto 10 + 10; marcar todo da 10/20. Sin certificado de venta libre en vestidos de baño; fitosanitario en toda flor. Faltantes y sobrantes con regla, fuente y consecuencia propia (`auto_res.png`). | — |
| 3 | Comparar en la inspección y resolver | A | 3 | **3** | Repeso, variación, caja sin rótulo y factura distinta funcionan en práctica. Pero: (a) en la cadena la diferencia factura–lista no aparece nunca (hallazgo 1); (b) con subpartida heredada, el acta dicta la respuesta: «La mercancía descrita va en la 0901.11» (`st06.js`, `rowFound`, `seed==='class'`); (c) se puede volver a presentar la SAE después de ver el acta; (d) 486 de 1.352 documentales (36 %) no traen diferencia. | Hallazgos 1 y 3. En `rowFound`, describir la mercancía («café verde sin tostar») y pedir la subpartida del instructivo o la guía. |
| 4 | Presentar con tiempo y rechazar el plan que no alcanza | A | 3 | **3** | Trampas con motivo claro y posición variable. Pero: (a) la penúltima cita acierta el 66 %, porque `nl` casi siempre pone una sola cita tardía (`cases.js:45`); (b) la etapa dice «SAE presentada: dom 24 ene · 20:00» mientras el reloj marca 07:49 y el correo de aceptación 09:10 (`d_5acta.png`): la hora de presentar no la decide el estudiante; (c) «camión sin margen» casi no cambia nada (hallazgo 6). | Variar el número de citas tardías (0 a 3). Una sola hora para reloj, correo y SAE, o decir «hoy es dom 24 ene» al presentar. Con `tight`, dejar un margen real menor. |
| 5 | FOB = total − flete − seguro | A | 3 | **3** | En práctica, bien: cuenta explicada, casillas propias, FOB corregido llega a la etapa 8. El acta ya no lo revela. Pero con el total mal digitado en la etapa 4 la respuesta «correcta» es un **FOB negativo** (USD −648,88, con 100 puntos; hallazgo 2). | Tope en `docOf`/`fobOf6` (`cases.js:16-25`): si el total no cubre flete y seguro, usar el de la proforma y avisarlo en el relevo. |
| 6 | (N1) Inspección simultánea y antinarcóticos | A | 2 | **3** | Tres entidades con respuesta; `ponal` impide la cita; el sello es correcto. Pero: (a) el aviso heredado dice «las cajas quedan retenidas en El Dorado» para un café que sale de **Cartagena**, y la respuesta correcta es «Pendiente: pasa a la siguiente salida» (`c_ponalMar_1.png`); (b) «Mostrar el fitosanitario» vale completo aunque el expediente se cerró sin él; (c) Policía e INVIMA tienen siempre la misma respuesta: solo el ICA varía; (d) la regla dice que el INVIMA revisa «los productos bajo su control» y con jabones o dulces la respuesta es «Nada». | Texto de `ponal` según el puerto y el estado (hallazgo 5). En `ent:ica`, contar solo si `docs.fito` está marcado y dar una consecuencia. Aclarar en `RULE6.ent` que sin visto bueno exigido no se muestra nada al INVIMA. |
| 7 | Salvar el envío | B | 3 | **3** (prov.) | Insignia «Cabeza fría», Juan comenta según el estado, el aviso lleva la salida. | Jugadores: «¿Qué habría pasado con la otra cita?» Meta ≥ 70 %. |
| 8 | Un solo envío | B | 2 | **3** (prov.) | Los errores anteriores se muestran al llegar y en el resultado (`#kInh`, `#inhRes`). Tres de los cinco textos no describen lo que pasa en el caso (hallazgos 1, 5 y 6). | Corregir esos textos; luego, jugadores. |
| 9 | SAE al lado de la factura sin perder lo escrito | A | 4 | **4** | Lado a lado en PC (`S1.png`); en celular, cambio de panel y recarga conservan los valores. | — |
| 10 | Selectividad clara y sin revelar | A | 4 | **4** | Correo, sello de color y botón al paso siguiente; no nombra diferencias. | — |
| 11 | Se reconoce la agencia de aduanas | A | 3 | **4** | Sello de caucho con almohadilla, pantalla «SAE · ADUANA», expedientes, muelle con perro; se lee en 1366 y en 390 px, claro y oscuro. | — |
| 12 | SAE y acta como formularios reales | A | 3 | **3** | SAE con 15 a 17 casillas; acta numerada, con fecha, lugar y firmas. Pero: (a) el acta no trae el **tipo de inspección** ni el resultado de la selectividad: están en otra caja; (b) en celular el tipo se corta en «Definitiva · embarque únic⌄», justo antes de «definitivos» o «provisionales» (`S4.png`, `e_2rej.png`); (c) la factura muestra «Incoterm® 2020: **FCA Aduana**» en todo FCA marítimo en español; (d) cada lista que se escoge en el acta devuelve la ventana al inicio en PC (691 → 0). | Agregar «Tipo de inspección» en `actaH`. Textos cortos en `TYPES6` («Único · definitivos»). `viewInv`: usar el nombre del puerto, no `T(OFFICES6[...]).split(' ')[0]`. Conservar `scrollTop` de `.dkWin` en `kit/desk.js`, `vDesk`. |
| 13 | Orden de los pasos | B | 3 | **3** (prov.) | Lección 1 y correo del agente de carga («After loading we certify… you can file the export declaration»). | Jugadores: ordenar 9 tarjetas. Meta ≥ 70 %. |
| 14 | Permisos para un caso nuevo | B | 3 | **3** (prov.) | Tabla en la guía, lección 2 y repaso, ya sin el error del INVIMA. | Jugadores: uchuva a Canadá y jabones al Reino Unido. Meta ≥ 70 %. |
| 15 | Inglés del oficio en los correos | A | 2 | **4** | El correo del agente de carga trae los términos en contexto: customs broker, shipping authorization, cleared for export, customs inspection, anti-narcotics inspection, held for inspection, phytosanitary certificate (en lo vegetal) y export declaration. El aviso usa «Cleared for export». Fechas en el idioma correcto. | — |
| 16 | Avisar el estado en inglés | B | 2 | **3** (prov.) | Estado, número y salida calificados; el correo escribe la nueva fecha. El juego redacta. | Jugadores; cuerpo libre opcional. |

**Promedio A:** 3+4+3+3+3+3+4+4+4+3+4 = 38 / 11 = **3,45**. **Promedio B:** 15 / 5 = 3,00.

## G1–G8

| G | Resultado | Evidencia |
|---|---|---|
| G1 | **Pasa** | Expediente, SAE, cita, acta con tres entidades y aviso hechos con ratón y toque; termina en autorizado, siguiente salida o retenido. |
| G2 | **Falla** | Llegan producto, destino, Incoterm®, reserva, puerto, camión, VGM, RUT, antinarcóticos y subpartida. **No llega bien el error de pesos o estibas de la etapa 4** (hallazgo 1), y un total mal escrito produce un FOB negativo (hallazgo 2). |
| G3 | **Falla** | Los errores se detectan y traen fuente, pero hay consecuencias falsas: tipo («no se aceptó a la primera», cuando entró), aduana («la rechazan y se pierde el cierre», con estado «Autorizado» en 3.017 de 3.017 casos que con todo bien quedan autorizados) y cita («terminó después del cierre», también si fue muy temprano). Sin fitosanitario el estado sigue siendo «Autorizado» y ese es el aviso correcto. |
| G4 | **Pasa** | Se aceptan coma o punto, «USD», «$», «kg», subpartida con o sin puntos, países con sus variantes y permisos sin guiones ni mayúsculas. Se rechaza «0603», «0603.1», «Rotterdam». Por mejorar: hallazgo 11. |
| G5 | **Pasa** | 972 relevos y 3.000 partidas al azar sin bloqueo ni excepción. |
| G6 | **Pasa** | Inducción 100 en PC y en celular, solución, guía, práctica con las tres selectividades, recarga a mitad y código. Agencia, sistema y números ficticios. |
| G7 | **Pasa** | 4.000 casos: perfecto 100, vacío 0. |
| G8 | **Pasa** | WebSearch confirma que existen y tratan el tema las fuentes del SIIS (MinCIT, folleto SIIS 2025), el módulo antinarcóticos de la VUCE y el Decreto 1165 de 2019. Límite: la búsqueda devolvió títulos y enlaces, no el texto de los artículos. |

Fuentes vistas en la búsqueda: [folleto SIIS 2025](https://www.vuce.gov.co/getattachment/ayuda/sistema-de-inspeccion-simultanea-siis/folleto-sistema-integrado-de-inspeccion-simultanea/ver-folleto-sistema-integrado-de-inspeccion-simult/abrochure-siis-2025.pdf.aspx), [SIIS, MinCIT](https://www.mincit.gov.co/mincomercioexterior/temas-de-interes/modulo-vuce-inspeccion-simultanea), [módulo antinarcóticos, ProColombia](https://procolombia.co/sites/default/files/2024-05/modulo_presentacion_y_actualizacion_de_datos_empresas_exportadoras_ante_policia_antinarcoticos_a_traves_de_la_vuce.pdf), [Decreto 1165 de 2019, DIAN](https://normograma.dian.gov.co/DIAN/compilacion/docs/decreto_1165_2019.htm).

## Hallazgos

### Alta
1. **El peso o las estibas mal escritos en la etapa 4 se vuelven el dato «correcto» de la etapa 6.**
   - Repetir: `node /tmp/ev62/p4.mjs`, línea «pesos E4»; o cadena con el peso bruto de la factura 50 kg por encima (835 → 885).
   - Pasa: la etapa 6 muestra solo 885 kg, sin diferencia, y declarar 885 da 100. El aviso de llegada dice que factura, lista y báscula «no cuadran», pero en el escritorio todo cuadra (`c_pesosE4_2inv.png`). Con 9 estibas en vez de 3 ocurre lo mismo.
   - Causa: `src/chain/stage05/cases.js:73` arma `c.pl` con `src.inv` antes que con `src.pl`; `docOf` (`stage06/cases.js:24`) recibe esa lista ya alterada y `invDiffOf` da vacío.
   - Arreglo: en la etapa 5, `pl` sale de `src.pl` y la factura queda en `doc4.inv` (revisar que la etapa 5 siga dando 100); o que la etapa 6 lea `h.doc4.pl` primero. Prueba con la cadena real 4→5→6, no con un relevo armado a mano.

### Media
2. **FOB negativo como respuesta correcta.** Total de la etapa 4 mal escrito («559.52» por «5595.20») en CPT: factura de USD 559,52 con flete de USD 1.208,40, FOB esperado −648,88 y 100 puntos (`c_fobNeg_2inv.png`). Con un error de decimal ocurre en 58 de 149 cadenas. Arreglo: pregunta 5.
3. **Se puede volver a presentar la SAE después de ver el acta.** «Retirar y corregir» se oculta, pero marcar y desmarcar un documento en Expediente reabre todo (`st06.js`, `wire`, `[data-doc]` → `resetFromSae`). Una SAE con datos basura terminó en 96. Arreglo: bloquear las marcas cuando `a.slotSent`, o calificar la primera SAE.
4. **En PC la ventana del computador vuelve al inicio con cada cambio.** El aviso «Solicitud no aceptada» no se ve después de presentar, y en el acta hay que bajar otra vez después de cada una de las 7 listas (`s_rej_view.png`, `scroll_view.png`). Arreglo: guardar y reponer `scrollTop` de `.dkWin` en `kit/desk.js`; beneficia a todas las etapas del kit.
5. **Avisos heredados de la etapa 1 que contradicen el caso.** `ponal`: «retenidas en El Dorado» en un envío marítimo por Cartagena cuyo estado correcto es «siguiente salida». `rut`: «no podrá presentar la SAE», pero se presenta y puede quedar autorizada. Origen: `stage0/data.js:142` y `:146`. Arreglo: textos propios de la etapa 6 para `ponal`, `rut`, `hs`, `pl` y `truck`, según puerto y estado.
6. **«Camión sin margen» sin efecto y a veces falso.** El aviso dice «no queda tiempo para la inspección», y en 1.500 casos la proporción de estados fue idéntica con y sin esa herencia: solo se quita la segunda cita buena. Si el error de la etapa 5 fue un viaje imposible, el camión llega 11,5 h antes del cierre y el relevo dice «salió con poco margen antes del cierre» (`stage06/cases.js:42`, `lessons.js`, `carryLine6`). Arreglo: usar `cut − arrive` para decidir el texto y la dificultad.
7. **Consecuencias que no corresponden** (`stage06/data.js:87`, `:88` y `:92`): tipo, aduana y cita, como dice G3. `LATER6.slot` sigue hablando del «cierre», aunque FALLAS 56 figura como arreglada. Arreglo: textos por causa, y que una SAE en otra aduana o sin permiso no quede «Autorizado».
8. **Entidades sin relación con el expediente.** Sin fitosanitario, «Mostrar el fitosanitario» vale 2/2 (`p5.mjs`, última línea). Ver pregunta 6.

### Baja
9. «FCA Aduana» en la factura de todo FCA marítimo en español (`st06.js`, `viewInv`).
10. Hora de la SAE distinta del reloj y del correo; penúltima cita correcta en el 66 % (pregunta 4).
11. Se rechazan «620 kilos», «60 tallos», «3373.85 dólares» y «the United States», aunque se aceptan «620 kg», «2 estibas» y «The Netherlands» (`grade.js:10` y `:16`). La tolerancia de 0,5 kg y USD 1 no se dice en ninguna parte.
12. La SAE se puede presentar con texto en casillas numéricas («abc»); el relevo queda con `fobDecl` = NaN y la etapa 8 lo recibiría así.
13. Texto cortado del tipo de declaración y del lugar de embarque en celular (pregunta 12).
14. Doble punto en «Las reglas, una por una» de la guía y en la ventana de reglas («…do not apply..»): el texto ya trae punto y el kit agrega otro.
15. Si la subpartida de la etapa 1 quedó vacía, el aviso dice que no coincide, aunque la factura ya trae la correcta.

## Arreglos de la ronda 1 confirmados
- «Retirar y corregir» oculto al pedir la cita (queda el atajo del hallazgo 3) y acta sin el FOB correcto.
- Posición de la cita variable, sin citas ya pasadas.
- Sello con la Policía Antinarcóticos.
- INVIMA solo en jabones y dulces; toda flor con fitosanitario.
- Expediente 10 + 10; consecuencia propia para documentos de más.
- EXW, FOB, CFR, CIF y DAP dan 100.
- Correo del agente de carga con la siguiente salida; el aviso lleva fecha nueva.
- Duración de la inspección coherente en el instructivo (1 h y 2 h).

## Para subir a 4
Corregir los hallazgos 1 a 8 cubre G2, G3 y las preguntas 1, 3, 5 y 6. Las preguntas 4 y 12 necesitan además los hallazgos 9, 10 y 13 y el tipo de inspección en el acta.
