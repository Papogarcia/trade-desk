# Sabotaje · Etapa 3 «Empaque y cadena de frío» · Ronda 1

**Probador:** QA independiente (no construyó la etapa). No se tocó `src/`, `tests/`, git ni documentos existentes.
**Fecha:** 29 dic. 2026. Copia `/home/claude/ev5` (commit `c5c886e`), servidor `http://localhost:5191/?test=1`.
**Herramientas:** node importando `src/chain/stage02…04`; Playwright (Chromium) a 1366×900, Pixel 7, 390×844, 844×390 y 320×568; ES, EN y mixto. No se corrió la suite del repositorio.
**Guiones (en `/tmp/sab3/`):** `lib.mjs` (siembra y jugador con clics), lógica `l1`–`l7`, `c1`; interfaz `u1`–`u8`, `c2`, `t1`, `w1`, `w2`. Capturas en `/tmp/sab3/shots/`.

**Preparación «P»:** sembrar `tradeDesk.game` con `chain:{induct,s00:{induct},s02:{induct,cine},s03:{induct,cine}}`, `lang:'es'`, `chainSim:'es'` → `#press` → `#chainBtn` → `.czSt[data-st="3"]` → `#mPractice`. Para un caso fijo, `S.c = genCase3(semilla, idx, '2026-12-29', {...})` y `__td.render()`.

**Total: 20 hallazgos · 3 altas · 7 medias · 10 bajas.** Los números 3, 6, 7, 9 y varias bajas son del kit común o del panel del profesor: no son solo de esta etapa.

---

## Altas

### 1 · «Camas» escribe las cifras al revés: «12» queda «21» y no se puede borrar
- **Dónde:** `src/chain/st03.js:238` (al escribir en `layers` hace `return render()`) + `src/chain/kit/desk.js:111` (`restoreFocus` devuelve el foco, pero no la posición del cursor: queda antes del primer dígito).
- **Pasos (`u7.mjs`):** P → comprar estiba → Plan de estiba → clic en «Camas» → teclear `1`, `2`.
- **Qué pasa:** la casilla muestra **21**. Tres veces Retroceso: sigue 21 (el cursor está al inicio). Volver a teclear 12: **2121**. Igual en PC y en Pixel 7. Las demás casillas del plan quedan bien.
- **Alcance:** la respuesta tiene dos dígitos en el 43 % de los casos (rosa, gulupa y uchuva); con 11 no se nota, así que daña el 28 %. **En la inducción la respuesta es 12:** el estudiante teclea lo que dicta Juan, queda 21 y el paso 8 de 17 no avanza. Sin un truco (escribir 2 y luego 1, pegar o usar Suprimir) no se termina el primer día.
- **Por qué no se vio antes:** los guiones que usan `fill()` ponen el valor de una sola vez. Hay que teclear.
- **Qué debería pasar:** la casilla conserva lo tecleado y el cursor.
- **Arreglo:** no redibujar al teclear: actualizar solo `#plH` (dejarlo siempre en el HTML, vacío si no aplica). Además, que `restoreFocus` guarde y reponga `selectionStart/End`. Prueba con `keyboard.type('12')` y un Retroceso, en práctica y en inducción.

### 2 · «Ver este caso resuelto» enseña cuentas que no son las de la casilla cuando cambió la altura máxima
- **Dónde:** `src/chain/st03.js:254` (`demoSteps`): los textos salen de `expected3(c,{offer})` **sin** `ev` (altura vieja) y las casillas de `perfect3(c)`, que sí usa la altura nueva.
- **Pasos (`u1.mjs`):** P con `genCase3(3,2,…,{product:'cosmetic',buyer:'b1',qty:40,maxH:160,event:true})`; el agente baja la máxima a 130; responder bien (100) → `#czSol`.
- **Qué pasa:**

| Paso | Lo que explica | Lo que escribe en la casilla |
|---|---|---|
| 5 | (160 − 14) ÷ 30 = **4** camas; 24 cajas; **2** estibas | **3**; 18; **3** |
| 6 | **207 kg** | **159** |
| 12 | **2** estibas, bruto **350 kg** | **3** y **365** |

  Muestra «Altura máxima: 160 cm» y nunca abre el correo del cambio. Quien acaba de sacar 100 ve explicada como correcta la cuenta vieja.
- **Alcance:** 67 % de los casos desde la 2.ª práctica traen el cambio.
- **Arreglo:** en `demoSteps`, `X=expected3(c,{offer:…,ev:!!c.event})`; si hay cambio, un paso con el correo `chg` y `a.ev=true` desde ahí, y usar `X.maxH` en los textos. Prueba: en cada paso, las cifras del texto son las de las casillas, con y sin evento.

### 3 · Repetir la etapa 3 en «Jugar la cadena» cambia el envío por otro al azar y borra el de la cadena
- **Dónde:** `src/chain/kit/stage.js:51` y `:75` (`lastHandoff` único, se reemplaza al cerrar) + `src/chain/stage03/cases.js:57` (solo acepta un relevo de la etapa 2). Por lectura, las etapas 2, 4, 5 y 6 tienen la misma condición.
- **Pasos (`u4.mjs repetir`):** cadena con 100 cajas de rosa, `PO-2027-900`, y proforma con error de cajas → cerrar la etapa 3 → volver al menú → «Jugar la cadena» otra vez en la etapa 3 (lo normal si quiere mejorar la nota).
- **Qué pasa:** la segunda vez sale **uchuva, 300 cajas, `PO-2027-423`**, rotulado como cadena completa. Encima avisa «Este envío trae 1 error de una etapa anterior… confírmalo con la bodega», pero ese pedido es otro y no hay correo de bodega. Al sellar, el relevo a la etapa 4 pasa a ser la uchuva: el envío real se pierde y no hay cómo recuperarlo.
- **Qué debería pasar:** repetir la etapa usa el mismo envío que le entregó la etapa 2.
- **Arreglo:** guardar el relevo por etapa (`C.handoffs[n]`) y leer `handoffs[n-1]`. Si no hay relevo válido, no mostrar errores heredados ni reemplazar el envío guardado sin avisar.

---

## Medias

### 4 · Con el lote rechazado, Juan dice «La carga sale a tiempo» y la cadena sigue como si nada
- **Dónde:** `src/chain/st03.js:358`; `released` y `lotOk` van en el relevo (`stage03/grade.js`), pero ninguna etapa posterior los lee.
- **Qué pasa:** caso perfecto con lote rechazado: 100, «lote rechazado» y Juan: «Perfecto. La carga sale **a tiempo**, legal, **fría** y revisada» (también en mercancía seca). En la cadena, el lote retenido pasa a Documentos sin reinspección. Ocurre en 50 % de los primeros casos y 25 % de los siguientes. Contradice lo que la etapa enseña: retener.
- **Arreglo:** frase propia para el rechazo («Bien retenido: se selecciona y se reinspecciona antes de salir») y «fría» solo si es perecedero. En la cadena, decir en el relevo que el lote se reinspeccionó y se liberó (estimado del juego).

### 5 · Mercancía seca: la pista manda a escribir una cifra, y cualquier cifra pierde 7 puntos
- **Dónde:** `src/chain/st03.js:37` (`BOXES.cold`) y `src/chain/stage03/grade.js:15,66` (solo vale `amb`, que pone el botón).
- **Pasos (`u8.mjs ambiente`):** café → Bodega seca → escribir «ambiente», la palabra de la hoja de frío. Sale en rojo: «No entiendo **Temperatura**: escribe solo la cifra». Al escribir `18` el sello se prende: **93**, y la explicación habla del costo del cuarto frío, que no se escogió.
- **Arreglo:** aceptar «ambiente», «ambient» y «amb» como el botón. Si el cuarto es la bodega seca, la pista debe decir «usa el botón Ambiente (sin frío)». Decidir si 15–25 °C vale; si no, explicar que la bodega seca no tiene temperatura para fijar.

### 6 · Relevos o guardados dañados: el juego se traba sin decir nada
- **Dónde:** `src/chain/stage03/cases.js:57–71`, `src/chain/kit/stage.js:54` y el modal de «Seguir el caso» (sin validar `D.wip`).
- **Pasos (`u4.mjs rotos`, `runsnull`; `u3.mjs`):**

| Dato dañado | Qué pasa |
|---|---|
| Relevo con `qty` 0, negativa, `null` o ausente | «Jugar la cadena» no hace nada: `Cannot read … 'ac'` |
| Relevo sin `dest` | No hace nada: `… 'air'` |
| `dest` desconocido | Abre, pero la Lista de empaque revienta: `… 'city'`, no se puede cerrar |
| `runs:[null]` | «Jugar la cadena» no hace nada: `… 'mode'` |
| Caso a medias sin `offers`, con `ui.seen` nulo, app inexistente o `c:{}` | «Seguir el caso» deja la pantalla sin escritorio; hay que recargar y empezar uno nuevo |

  La etapa 4 sí repara cantidad y destino faltantes (`stage04/cases.js:80–88`). Un juego normal no produce estos datos; un guardado viejo o dañado, sí.
- **Arreglo:** la misma reparación en `genCase3`; filtrar `runs` a objetos en `data()`; envolver el inicio en `try` y, si falla, descartar el caso y avisar.

### 7 · Almacenamiento lleno o bloqueado: se pierde todo sin aviso
- **Dónde:** `src/core/state.js:23` (`catch(e){}` vacío).
- **Pasos (`u3.mjs guardado`):** P; `Storage.prototype.setItem` lanza `QuotaExceededError`; jugar y sellar: 100 y seis insignias en pantalla. Al recargar: 0 casos y mejor 0. Ningún aviso, y el menú de salir dice «Tu trabajo queda guardado».
- **Arreglo:** avisar una vez por sesión: «Este navegador no está guardando tu avance. Copia tu código de resultado antes de cerrar».

### 8 · Un plan de una caja por estiba saca 90 y «Excelente trabajo»
- **Dónde:** `src/chain/stage03/grade.js:39–43` (crédito por arrastre) y `:99` (`serious`).
- **Pasos (`l3.mjs`):** todo bien, pero 1 caja por cama, 1 cama, 1 caja por estiba, tantas estibas como cajas, y la lista igual. **90 en 4.000 de 4.000 casos**, plan 15/25, sin error grave. Son 30 a 1.100 estibas de una caja. El caso contrario (todo en una sola estiba) también da 90, pero ese sí sale como grave.
- **Arreglo:** el arrastre vale si el primer dato es razonable, o marcar grave cuando las estibas pasen de, por ejemplo, el doble de las necesarias.

### 9 · Panel del profesor: un código manipulado ejecuta HTML y uno mal formado lo deja trabado
- **Dónde:** `src/teacher/main.js:64` (`r.sc` y `r.p[…]` se pintan sin escapar; `r.m` se asume lista), `:90`, y `src/chain/stage0/grade.js:132` (`readResultCode` solo revisa `k`).
- **Pasos (`t1.mjs`):** partir de un código real, cambiar `p.plan` o `sc` por `<img src=x onerror=…>` y pegarlo: **el script corre en el panel**. Con `sc:9999` muestra 9999 y daña el promedio. Con `m:'layer'` da `(r.m||[]).map is not a function`: el registro malo queda en la lista y fallan los dibujos siguientes hasta recargar, con lo que se pierden los códigos pegados. El mismo código se puede pegar dos veces y cuenta doble.
- **Arreglo:** validar en `readResultCode` (etapa conocida, `sc` de 0 a 100, partes numéricas con tope, `m` lista de textos), escapar todo, validar **antes** de agregar y rechazar repetidos. Aviso aparte: el código no va firmado, así que un estudiante puede fabricar uno de 100; conviene decirlo en el panel.

### 10 · Truco: poner como defectuosas el mismo Ac de la tabla y aceptar
- **Dónde:** `src/chain/stage03/cases.js:27` y `:69` (`lotKind`, con «edge» muy frecuente).
- **Qué pasa (`l7.mjs`):** sin abrir el informe del inspector, copiar Ac y aceptar acierta el conteo y la decisión en **51 %** (nivel 1) y **62–63 %** (niveles 2 y 3); en el nivel 0, 25 %. Con lo demás bien, eso es un 100.
- **Arreglo:** repartir mejor los aceptados (de 0 a Ac) y bajar el peso de «edge», cuidando que el límite siga saliendo.

---

## Bajas

| # | Dónde | Qué pasa | Arreglo |
|---|---|---|---|
| 11 | `kit/num.js`, `stage03/grade.js:15` | `8,500` o `8.500` kg en una caja de 8,5 se lee como 8.500 sin marcar la casilla (−4). La etapa 2 ya lo resolvió para porcentajes con `pct` | En peso por caja, medidas y temperatura, un solo separador es decimal; o mostrar «leo 8.500 kg» |
| 12 | `kit/stage.js:43–50` | Un caso de cadena viejo a medias se ofrece aunque ya llegó otro envío. Al seguirlo se cierra el viejo encima del nuevo; el aviso no dice qué pedido es | Nombrar pedido y producto; si no coincide con el relevo actual, avisar |
| 13 | `kit/stage.js` (resultado) | Recargar en el resultado, o durante el sello, pierde la explicación y el **código para el profesor**; el caso sí cuenta. En Progreso no está | Guardar el último resultado y dejar copiar el código desde Progreso |
| 14 | `stage03/grade.js:108`, `kit/stage.js:83` | `prOf3` espera la calificación y recibe el caso: el código lleva `"pr":null` en vez del producto | `prOf3=c=>c.product`, como en la etapa 2 |
| 15 | `st03.js:107` | El `aria-label` de la foto dice la respuesta («Falta el código ISO de dos letras del país», «Marca válida»), y llama «Marca válida» al plástico, que no lleva marca | Describir lo que se ve: «Sello: espiga, 5339, HT» |
| 16 | `st03.js:104–106` | El texto «CO-9354» de la marca **buena** se sale del marco por la derecha (96 contra 94): parece defectuosa justo donde se juzga la marca | Letra más pequeña o marco más ancho |
| 17 | `st03.js` (CSS) | Celular horizontal 844×390: la bandeja fija y la burbuja de Juan tapan la mayor parte. La etapa 2 ya tiene la regla `max-height:500px` (`st02.js:88`); esta no | Llevar esa regla al kit |
| 18 | `kit/desk.js` | Atrás del navegador saca del juego sin preguntar. Ya no se pierde el caso | `pushState`/`popstate` hacia el menú |
| 19 | `st03.js:164` | Con camas «3,5» o «5.3» muestra «83.89999999999999 cm» y no dice que las camas son enteras | Redondear y marcar los decimales |
| 20 | `st03.js:375`, `:395`; `kit/stage.js:37` | (a) El repaso repite siempre la misma pregunta por regla: con memoria se vacía el cuaderno. (b) En inglés el resumen dice «lot accept». (c) Con `s03:[]` guardado se juega, pero nunca se guarda nada (queda `[]`) | (a) Números sorteados. (b) «accepted / rejected». (c) `Array.isArray` en `data()` |

---

## Lo que probé y salió bien

- **Calificación:** respuestas perfectas dan 100 en 16.000 casos, sin consecuencias falsas. Todo vacío, 0. La estiba con marca mala nunca pasa.
- **Sello:** triple clic, 20 clics por código, Enter repetido, Escape y cambiar de app durante el sello: una sola corrida y los puntos no cambian. Arrastrar fuera del botón no sella.
- **Farmear:** la inducción no da mejor puntaje ni insignias; repetir no duplica insignias; la solución no cuenta como caso.
- **Entradas raras:** HTML, `<script>`, emojis, negativos, cero, enormes y vacíos se muestran como texto en el escritorio, el correo, el resultado y la etapa 4. Lo ilegible apaga el sello y nombra la casilla.
- **Recargar:** tres recargas con el caso lleno conservan todas las respuestas; recargar durante el sello no duplica.
- **Dos pestañas:** la vieja avisa, deja de guardar y al recargar ve lo nuevo.
- **Escape:** en una casilla solo sale de ella; cierra cada ventana sin abrir otra.
- **Cambios a mitad:** ES → EN → mixto → ES, tema claro, sonido y tamaño: se conserva el caso y se llega a 100. Sin textos del otro idioma en las siete apps ni en los tres papeles.
- **Sin internet:** jugar, sellar y abrir el caso siguiente funciona (con la página ya cargada; no se probó la instalación PWA).
- **Teclado:** se llega a todo con Tab y el foco vuelve al control en estibas, pictogramas, cuartos, radios y respuesta. Al abrir o cerrar un correo el foco se pierde.
- **Celular:** sin desborde horizontal en 390, 844 y 320 px.
- **Sesión larga:** 150 casos seguidos mezclando perfecto y basura: sin errores, memoria estable (12 a 14 MB). Quedan nodos sueltos (unos 1.800 por caso), sin efecto visible.
- **Relevo 2→3→4:** por pantalla, perfecto (100 y 100) y roto (84 y 74): el error viaja, la etapa 3 lo avisa y la 4 lo repara. Por lógica, 96 combinaciones de entradas malas y la etapa 4 sigue teniendo camino a 100.
- **Destinos:** unas 60 formas de escribir los 10 destinos, bien juzgadas.
- **Reglas, ayuda, teléfono, guía, buscador, tres lecciones y solución de clase:** abren en ES, EN y mixto, sin «undefined» ni errores. El panel del profesor lee el código real.

## Límites
- La inducción se siguió a mano solo hasta el paso 8, donde se traba al teclear (hallazgo 1).
- Solo Chromium. El teclado de un teléfono real no se probó; conviene hacerlo con el hallazgo 1.
- No se revisaron fuentes: los datos técnicos siguen pendientes de validación.
