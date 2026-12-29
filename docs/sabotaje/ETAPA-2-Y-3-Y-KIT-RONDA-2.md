# Sabotaje · Etapas 2 y 3, kit común y panel del profesor · Ronda 2

**Probador:** QA independiente (no construyó el juego). No se tocó `src/`, `tests/`, git ni documentos existentes.
**Fecha:** 29 dic. 2026. Copia `/home/claude/ev5` (commit `83edf2a`), servidor `http://localhost:5191/?test=1`.
**Herramientas:** Playwright (Chromium) a 1366×900, Pixel 7, 390×844, 844×390 y 320×568; ES y EN; node para la lógica. El botón Atrás se probó también en Chromium con ventana y la tecla real Alt+Izquierda. No se corrió la suite del repositorio.
**Guiones (en `/tmp/sab32/`):** los de `/tmp/sab3` repetidos, y nuevos `b1` (Atrás), `hd` (Atrás real), `r1` (relevos), `n1` (código, partidas viejas, almacenamiento), `t2`–`t4` (inducciones), `m1` (azar), `v3`, `w3`, `e1`, `f1`. Capturas en `/tmp/sab32/shots/`.

**Preparación «P»:** la de `ETAPA-3-RONDA-1.md`.

**Resultado:** los 29 hallazgos anteriores quedaron cerrados en partidas nuevas; uno (el 3 de la etapa 3) sigue abierto en partidas viejas. **Nuevos: 15 · 1 alta · 4 medias · 10 bajas.** La alta y dos medias las crearon los arreglos.

---

## Alta

### 1 · Atrás en «¿Sigues donde ibas?» borra el caso guardado
- **Dónde:** `src/chain/view.js`, `popstate`: `getElementById('mNo')||getElementById('mX')` hace clic en `#mNo`. En esta ventana `#mNo` no es «Cancelar»: es «Empezar uno nuevo», que llama a `dropWip` (`src/chain/kit/stage.js`, `start`).
- **Pasos (`b1.mjs A`, `t2.mjs B`):** P → llenar el Plan de estiba → ‹ → Salir → «Practicar» → sale la ventana → Atrás del navegador o del teléfono.
- **Qué pasa:** el caso `PO-2027-413`, con el plan lleno, desaparece y empieza otro (`PO-2027-412`) vacío. No pregunta y no se puede recuperar. Igual en PC, en Pixel 7, en modo cadena y al llegar con «Seguir a la etapa 3». Escape, la × y un clic afuera sí cierran sin borrar.
- **El mismo error en «¿Es tu primer día?»:** Atrás equivale a «Ya conozco el puesto». Quien quería volver entra al caso **sin inducción**, y la pregunta no sale otra vez en esa sesión. Pasa en las siete etapas (0 a 6).
- **Por qué es alta:** el botón Atrás es lo natural en un teléfono para «no, volver», y se pierde trabajo que la ventana acaba de decir que está guardado.
- **Arreglo:** que Atrás use siempre `#mX`, el cierre que no decide nada. Prueba: con esa ventana abierta, `history.back()` y comprobar que `wips` no cambia, en práctica y en cadena; y que «¿Es tu primer día?» vuelve al menú.

---

## Medias

### 2 · Etapa 2: el aviso «ya llegó un envío más nuevo» sale siempre y es falso
- **Dónde:** `src/chain/kit/stage.js`, `oldWip`: compara el pedido del relevo (`PO-32677`) con `w.c.ref`. En la etapa 2, `c.ref` es el número de la solicitud (`RFQ-2027-312`); el pedido está en `c.po`. Nunca coinciden.
- **Pasos (`r1.mjs B`):** cerrar la etapa 1, entrar a la 2 por la cadena, salir y volver a «Jugar la cadena».
- **Qué pasa:** «Ojo: ya llegó un envío más nuevo de la etapa anterior. Si sigues este, toma su lugar en la cadena». Es el mismo envío. El aviso empuja a «Empezar uno nuevo», que borra lo hecho. En las etapas 3 a 6 no sale.
- **Arreglo:** comparar con `w.c.po||w.c.ref`. Prueba por etapa: con el mismo relevo no hay aviso; con otro, sí.

### 3 · Repetir una etapa y saltarse la siguiente cambia el envío sin decirlo
- **Dónde:** `src/chain/kit/inherit.js` (`keepHandoff` borra los relevos de las etapas siguientes) + `src/chain/kit/stage.js`, `prevOf` (si falta el relevo, usa `lastHandoff`, que es de otra etapa y no sirve).
- **Pasos (`r1.mjs A`):** cadena completa 2→6 con 10 cajas de rosa, `PO-32677`. Repetir la 2 y entrar a la 4.
- **Qué pasa:** la 4 abre con **caramelos, 900 cajas, `PO-2027-427`**, rotulado «Cadena completa · etapa 4 de 9». Repetirla da cosméticos. Con 2→3→5, la 5 abre con vestidos de baño. Ningún aviso. Descartar los relevos viejos es correcto; lo malo es entregar otro envío como si fuera el de la cadena.
- **Arreglo:** si falta el relevo de la etapa anterior y hay uno más atrás, avisar: «Repetiste la etapa 2: falta pasar por la 3 para que este envío llegue aquí», con «Ir a la etapa 3» y «Jugar con otro envío».

### 4 · Corregir una etapa anterior no llega al caso que ya estaba a medias, y no se avisa
- **Dónde:** `src/chain/kit/stage.js`, `oldWip` (solo mira el número de pedido).
- **Pasos (`n1.mjs B`):** etapa 2 con 999 cajas en la proforma → empezar la 3 (avisa el error heredado) → salir → repetir la 2 perfecta → «Seguir a la etapa 3» → «Seguir el caso».
- **Qué pasa:** el caso sigue con `piQty` 999 y «La proforma declaró 999 cajas y se vendieron 10», cuando el relevo guardado ya dice 10. Quien repitió la etapa para arreglarlo ve que no sirvió. La ventana no dice nada.
- **Arreglo:** guardar en el caso una marca del relevo (fecha de cierre o huella) y, si cambió, decir: «Cerraste otra vez la etapa anterior: este caso usa la versión vieja».

### 5 · El código no lleva el nombre aunque se siga la instrucción del juego
- **Dónde:** `src/chain/kit/stage.js`, `seal` (`D.last.code` queda fijo al sellar) y `src/chain/view.js`, `progressModal`.
- **Pasos (`n1.mjs A`):** sin nombre escrito, sellar. El resultado dice «Escribe tu nombre en el menú de la cadena para que el código lo lleve». Ir a Progreso, escribir «Ana Pérez», «Copiar su código».
- **Qué pasa:** el nombre se guarda, pero el código sale con `n:""`, también al reabrir Progreso. El profesor recibe «(sin nombre)». No se puede volver al resultado.
- **Arreglo:** guardar los datos del último resultado y armar el código al copiar, con el nombre actual. Más simple para el estudiante: pedir el nombre en la misma pantalla de resultado.

---

## Bajas

| # | Dónde | Qué pasa | Arreglo |
|---|---|---|---|
| 6 | `kit/stage.js`, `prevOf` | **Partidas viejas sin `handoffs`:** con solo `lastHandoff` de la etapa 2, la primera vez sale bien (rosa, 100, `PO-2027-900`); al repetir la 3 sale uchuva, 300, `PO-2027-423`, y se pierde el envío. Con `lastHandoff` de la 4, repetir la 3 da cosméticos. Es el hallazgo 3 de la ronda 1 en guardados viejos. Baja porque hoy las etapas 2 a 5 no están abiertas a jugadores: afecta a partidas de prueba | Al cargar, si no hay `handoffs`, crear `handoffs[lastStage]` con `lastHandoff` |
| 7 | `view.js`, `popstate` | En la cinemática de llegada, el primer Atrás no hace nada y el segundo saca del juego | Que Atrás salte la cinemática |
| 8 | `view.js`, `arm` | Después de salir de la cadena con «‹ Menú principal» (o con Adelante), el primer Atrás en el título no hace nada | Quitar la entrada con `history.back()` al salir, o aceptarlo |
| 9 | `view.js`, `backFrom` | En una lección abierta desde la guía, ‹ vuelve a la guía; Atrás y Escape van al menú | Usar el mismo destino que ‹ |
| 10 | `view.js`, `backFrom` | Atrás durante la animación del sello deja «¿Salir de este caso?» encima del resultado. El caso cuenta una vez | Ignorar Atrás si `S.stamping` |
| 11 | `st03.js`, `TOUR3` paso 4 | «Abre el correo del agente» llega con el correo del comprador abierto: no se ilumina nada. Hay que volver a la Bandeja o tocar «Correo», y no lo dice. En la 2 pasa lo mismo si el correo está abierto (paso 12) | Si hay otro correo abierto, iluminar `#mBack` |
| 12 | `tour0.js` (estilos) | Inducción en celular horizontal (844×390): el panel ocupa de 232 a 284 px de 390, y 186 con ▾. Queda visible casilla y media. A 320×568 hay que usar ▾ | En pantallas bajas, dejar solo «Tu turno» y los botones |
| 13 | `stage02/own.js` | Con «Ofrecer un descuento menor», escribir «damos el descuento» da la frase por correcta (100). «Aceptamos» ya se rechaza (99) | Exigir «menor», «parcial» o la cifra |
| 14 | `stage0/grade.js`, `readResultCode`; `teacher/main.js` | Un código con un espacio en medio (pasa al copiarlo de un correo), con texto antes o entre comillas, se rechaza sin decir por qué. Uno de una etapa sin tabla (`d9`) se acepta y no aparece. Uno de las etapas 0 o 1 sin partes muestra «undefined/25» | Buscar `TDC1-…` dentro del texto y quitar espacios; rechazar etapas sin tabla; usar «—» |
| 15 | `stage0/grade.js`, `stage00/grade.js`, `teacher/main.js` | Los códigos de la inducción de las etapas 0 y 1 no llevan la marca `md:'tour'` y entran al promedio; los del kit no. El título de la sección sigue diciendo «etapas 0 y 1» aunque muestra las 2 a 6 | Poner la misma marca y cambiar el título |

---

## Hallazgos anteriores

### Etapa 3, ronda 1 (20): cerrados
| # | Comprobación |
|---|---|
| 1 | Tecleado con `keyboard.type`: «12» queda «12» en PC y Pixel 7, en práctica y en inducción. Insertar en medio y redibujar conserva el cursor |
| 2 | La solución abre el correo del cambio y las cifras del texto son las de las casillas (caso 160 → 130 cm) |
| 3 | Cerrado en partidas nuevas: repetir 3→4 conserva pedido y cajas. **Abierto en partidas viejas** (baja 6); ver también la media 3 |
| 4 | Lote rechazado: «Bien retenido… se reinspecciona antes de salir». En secos dice «seca» |
| 5 | «ambiente» vale como el botón; 15–25 °C en bodega seca también |
| 6 | Catorce relevos dañados: trece se jugaron hasta 100 y el de otra etapa abre con un envío nuevo. Casos a medias dañados: abren, o avisan y dejan empezar otro. Queda uno artificial: sin `c.plan`, Inspección no abre |
| 7 | Con el almacenamiento lleno de verdad sale el aviso, la ventana de salir dice que se pierde, y vuelve a guardar al haber espacio |
| 8 | Una caja por estiba: 73 y error grave en 4.000 casos |
| 9 | Códigos con HTML, `sc` 9999 o `m` de texto se rechazan; el repetido también |
| 10 | Defectuosas = Ac baja a 9 % (nivel 0) y 22–25 % (los demás) |
| 11, 14, 15, 16, 19 | «3,400» se lee 3,4; el código lleva el producto; las fotos describen lo que se ve; «CO-9354» cabe en el marco; «3,5» camas avisa |
| 12, 13, 18 | Cerrados, pero cada arreglo dejó algo: media 2, media 5 y alta 1 |
| 17 | En 844×390 la bandeja ya no tapa el escritorio |
| 20 | (c) comprobado; (a) y (b), por lectura del código |

### Etapa 2, ronda 2 (9): cerrados
| # | Comprobación |
|---|---|
| 1 | `18882.80` tecleado en CPT a 60, 180 y 250 ms, y a 150 en Pixel 7: queda igual |
| 2 | Sin corrección falsa del Incoterm; «avión», no «air» |
| 3 | De 156 formas correctas del primer hueco se rechazan 4, todas raras. Queda la baja 13 |
| 4, 5, 6 | La firma se conserva; con huecos vacíos la pista los nombra; en inglés avisa que el caso sigue en español, y si no había respuesta sí cambia |
| 7, 8, 9 | Insultos, lugares y «aire», «vuelo», «F.C.A.» bien juzgados. No reconoce «jerks», «payaso» ni «cretino»: no lo cuento como falla |

---

## Lo que probé y salió bien

- **Inducción de la 3, tecleando hasta el sello:** 100 en PC (ES y EN), Pixel 7 y 390×844, con errores borrados con Retroceso. También a ritmo real: 96 s en PC y 90 s en Pixel 7. No da mejor puntaje ni insignias.
- **Inducción de la 2, igual:** 100 en PC (ES y EN) y Pixel 7.
- **Atrás:** en escritorio, inducción, solución, resultado, repaso, guía, Progreso, reglas, ayuda y teléfono hace lo esperado. Cuatro Atrás seguidos con la tecla real no sacan del juego. Entrar y salir de la cadena no acumula historial. El nombre escrito en Progreso se guarda al salir con Atrás.
- **Cadena 2→3→4→5→6:** mismo pedido y mismas cajas; repetir 3→4 también.
- **Práctica y cadena a medias a la vez:** cada una conserva lo suyo, sobrevive a recargar, y sellar la práctica no toca la cadena.
- **Guardado viejo `wip`:** se ofrece en su modo y conserva las respuestas.
- **Recargar justo después de teclear:** no se pierde la última cifra.
- **Azar:** 8 sesiones, unas 3.450 acciones (clics, teclas, Atrás, recargas y sellos) en PC y móvil: sin errores de página, sin pantallas vacías, sin «undefined» y sin salirse del juego.

## Límites
- Solo Chromium. El Atrás de un teléfono real y Safari no se probaron.
- La etapa 1 no se jugó: su relevo se armó con su propia función de calificación.
- Las etapas 4 a 6 solo se usaron para comprobar los relevos.
- Con `localStorage` bloqueado del todo, el juego abre y se entra al menú de la cadena; no se jugó un caso así.
- Salir menos de 300 ms después de la última tecla pierde esa cifra; solo se logró con un guion.
- No se revisaron fuentes: los datos técnicos siguen pendientes de validación.
