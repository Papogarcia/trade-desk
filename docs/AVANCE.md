# Avance de la misión «Terminar la cadena exportadora»

**Si pierdes contexto, lee esto y sigue desde «Siguiente paso».** Misión completa: `docs/MISION.md` (secciones 0–11). Reglas de tokens: `docs/TOKENS.md`. Guía corta: `CLAUDE.md`.
Documentos de trabajo: `docs/VARA.md` (vara de calidad), `docs/RUBRICA.md` (41 preguntas), `docs/RUBRICA-ETAPAS.md` (preguntas por etapa),
`docs/DECISIONES.md`, `docs/FALLAS.md`, fichas en `docs/cadena/ETAPA-N-*.md`.

## Estado por etapa
| Etapa | Cargo | Estado | Pruebas | Pendientes |
|---|---|---|---|---|
| 0 Diagnóstico exportador | Analista de inteligencia de mercados | Jugable | pasan | preguntas propias (agente aparte), cinemática, tema claro |
| 1 Antes de exportar | Asistente de comercio exterior | Jugable | pasan | preguntas propias (agente aparte), cinemática, tema claro |
| 2 Negociación y venta | Ejecutivo de ventas internacionales | **Evaluación aprobada** (29 dic. 2026, ronda 7): grupo A 4,00, G1–G6 pasan; sabotaje cerrado (rondas 1 a 3, sin altas ni medias abiertas); abierta solo en el build de pruebas | pasan | decidir con Juan cuándo abrirla; grupo B con jugadores |
| 3 Empaque y cadena de frío | Coordinador de empaque y calidad | **Evaluación aprobada** (29 dic. 2026, ronda 4): grupo A 4,00, G1–G6 pasan; abierta solo en el build de pruebas | pasan | sabotaje cerrado (3 rondas); decidir con Juan cuándo abrirla; grupo B con jugadores |
| 4 Documentos de exportación | Analista documental (integra nivel 1) | **Evaluación aprobada** (29 dic. 2026, ronda 5 y su comprobación): grupo A 4,00, G1–G8 pasan (G8 con cotejo humano de fuentes pendiente); abierta solo en el build de pruebas | pasan | sabotaje cerrado (3 rondas); decidir con Juan cuándo abrirla; cotejo de aranceles de Japón; grupo B con jugadores |
| 5 Reserva y transporte | Coordinador de logística (integra la lógica del nivel 2) | Ficha con fuentes, preguntas revisadas por agente y corregidas, escritorio aéreo y marítimo (peso cobrable, VGM, refrigerado, quién reserva según el Incoterm, confirmación, camión), oficina, cinemática, inducción de 11 pasos, guía; solo en el build de pruebas (d9a698b) | 13 lógica + 14 pantalla | evaluación ronda 1; sabotaje; voces grabándose |
| 6 Trámite aduanero | Auxiliar de agencia de aduanas | **Cerrada** (28 dic. 2026): cinco rondas de evaluación aparte, grupo A 4,00, G1–G8 pasan; sabotaje ronda 1; abierta en la rama (`OPEN=[6]`), sin publicar | 34 lógica + 12 pantalla (escritorio y celular), pasan | grupo B (7, 8, 13, 14, 16) espera jugadores; pendiente de validación por expertos; cotejar el texto de los arts. 349–352 del Decreto 1165 de 2019 |
| 7 Embarque y documento de transporte | Operador de carga | Ficha con fuentes y 17 preguntas + G1–G9 revisadas por agente y corregidas; escena `src/chain/art/cargoTerminal.js` dibujada; sin código de la etapa | — | **siguiente**: diseño cerrado abajo; programar |
| 8 Cobro y divisas | Analista de tesorería internacional | Próximamente | — | — |
| 9 Llegada y entrega | Agente en destino | Próximamente | — | — |
| Broker y dispatcher | — | Bloqueado hasta validación de la amiga | — | solo si 2–9 cierran |

## Sección 0 (28 dic. 2026)
- Código de la rama `cadena-exportadora` (local en `/home/claude/papogarcia/trade-desk`) completo y más reciente que el último .zip; build OK.
- Pruebas de partida: suite completa de 366 pruebas lanzada (`/tmp/baseline-all.log`); resultado abajo.
- Commit de respaldo `f539ebd` y push de `cadena-exportadora` a GitHub (28 dic., aprobado por Juan). `main` no se tocó.
- Hechos: `docs/VARA.md`, `docs/RUBRICA.md`, `docs/AVANCE.md`, `docs/DECISIONES.md`, `docs/FALLAS.md`; `.gitignore` excluye `public/voice/kokoro/`.
- Mensaje de continuación programado: «Lee docs/AVANCE.md y sigue» (renovar mientras falte trabajo).

## Resultado de pruebas de partida
366 pruebas: **306 pasan, 60 omitidas** (las que solo aplican a escritorio o a celular), **0 fallan** (9,3 min, 28 dic. 2026, antes de cualquier cambio).

## Arquitectura para las etapas 2–9 (decidida el 28 dic.)
Las etapas 0 y 1 repiten mucho código. Para que 8 etapas tengan el mismo nivel sin copiar 160 KB cada una, se crea un **kit común**:
- `src/chain/kit/stage.js`: `makeStage(def)` → progreso guardado (`store.G.chain.sNN`), empezar caso (inducción, práctica, cadena, solución), sellar, resultado (puntaje, partes, errores con regla/por qué/fuente, consecuencias en etapas siguientes, relevo, insignias, código del profesor), lecciones, repaso.
- `src/chain/kit/desk.js`: escritorio genérico (escena, placa con cargo/empresa/reloj, Juan, objetos del escritorio, apps del computador, bandeja con pasos y sello, llegada, teléfono, reglas, ayuda) y motor de la solución paso a paso.
- Cada etapa aporta: `src/chain/stageNN/{data,cases,grade,lessons}.js` + `src/chain/stNN.js` (vistas y apps del cargo, inducción, guía).
- `view.js` despacha por un registro de etapas en vez de `S.stg===0`.

## Pedidos de Juan del 28 dic. 2026 (tarde) — experiencia y arte
- **Inducción:** espera a que se deje de escribir, avisa «Hecho», deja tiempo y permite quedarse (`tour0.js`). La luz sigue la casilla y el panel no la tapa (`desk0.js`, `spotOn`). La prueba «primer día» de cada etapa mide con `window.__guideBad` que ningún paso termine sin luz o tapado.
- **Cinemáticas:** ritmo pausado, frase anterior, texto que se minimiza (`src/cinematics/player.js`).
- **Luz:** `src/chain/art/lux.js` (oficinas; color + material) y `src/cinematics/art/relight.js` (lobby, niveles 1 y 2, lobby de la cadena, cinemáticas, oficina de Juan; sobre el cuadro terminado; toma las lámparas de `glow()`). Las pruebas la apagan (`store.NOLUX`); para verla: `window.__LUX=1`.
- **Fluidez:** `src/core/pace.js`, hasta 60 cuadros por segundo y baja solo si el equipo no alcanza.
- **Personajes, animales y máquinas:** `src/cinematics/art/actors.js`, para los dos mundos de dibujo (`hdPen()` en las escenas viejas). **Muebles:** `src/cinematics/art/furniture.js`.
- **Celular:** composiciones propias (`src/scene/mobile.js`; en cada oficina, `draw…Mobile` cuando el ancho es menor de 260 unidades). No se recorta el escenario del computador.
- **Ver el diseño:** mensajes de Juan que se minimizan (`juanSay`, se guarda en `G.juanMin`), botón «Ver la escena» (`src/ui/seeScene.js`) y ampliar la oficina (`sceneBtn`). Pruebas: `tests/chain/scene-view.spec.mjs`, `guide-pace.spec.mjs`.
- **Página privada:** se arma desde lo guardado en git, con las etapas 2–6 abiertas (pasos en «Artefacto de prueba»).

## Siguiente paso
**Actualizado el 29 dic. 2026.** Etapas 2, 3 y 4 con la evaluación aprobada. **Sigue la etapa 5:** cerrar la lista de `docs/evaluacion/ETAPA-5-RONDA-1.md` y los hallazgos abiertos de `docs/sabotaje/ETAPA-5-RONDA-1.md`, y evaluarla (ronda 2). Luego: decidir con Juan qué se abre (`OPEN`) y la etapa 7. **Sabotaje de las etapas 2, 3 y 4 y del kit: cerrado el 29 dic.** (`docs/sabotaje/`, tres rondas; los últimos arreglos los comprobó quien los programó con pruebas automáticas, no un tester aparte). El kit ahora guarda un caso a medias por modo (`wips`), el relevo de cada etapa (`handoffs`, `handAt`, `freshFrom`) y el último resultado (`last`). Lo que sigue es el registro del 28 dic.

Estado al 28 dic. 2026, tarde (Bogotá). Rama `cadena-exportadora`. **Etapa 6 cerrada. Sigue la etapa 7, en un chat nuevo: programarla con el diseño de abajo.**

**Pruebas (resultado real):** suite completa al cerrar la etapa 6: 541 pasan, 112 omitidas y 1 falla. La que falló (`phase5/voices`, voz Kokoro en el navegador) fue porque en este espacio faltaba `public/voice/kokoro/`, que no está en git; reconstruida la carpeta, esa prueba pasa (11/11 del archivo). Ver «Lo que no está en git».

**Lo que cambió para todas las etapas (kit):**
- `src/chain/kit/inherit.js`: cada etapa guarda en `pendingLater` lo que dejó mal; la etapa donde se nota lo muestra al llegar (`#kInh`) y en el resultado (`#inhRes`), y `genCase(...,{inherit:[claves]})` lo recibe para cambiar el caso. La definición del escritorio puede dar textos propios con `inheritText(x,c)`. **Las etapas 2–5 ya muestran lo heredado, pero todavía no cambian el caso ni tienen textos propios.**
- La ventana del computador conserva su lugar al volver a dibujar. `g.na` oculta las partes que no aplican (`naNote` dice por qué).
- La etapa 5 toma pesos y estibas de la lista de empaque, no de lo escrito en la factura.

**Apertura:** `OPEN=[6]` en `src/chain/stages.js`. Las etapas 2–5 siguen cerradas a jugadores. **Decidir con Juan antes de publicar** si se publica la 6 sola (solo práctica) o se cierran primero las 2–5.

**Etapa 7 — diseño cerrado:** ficha `docs/cadena/ETAPA-7-EMBARQUE.md`, preguntas en `docs/RUBRICA-ETAPAS.md` (revisión: `docs/evaluacion/ETAPA-7-REVISION-PREGUNTAS.md`).
- Partes (100): recepción 15 (embarcar / dejar en espera / pedir corrección; semillas: sin novedad, falta una estiba, báscula > 1 %, precinto nuevo tras inspección física), documento y consignatario 25, llenado 30, flete 10, transmisión dentro de 24 h 10, aviso a la agencia 10. Carga retenida en la etapa 6: solo recepción y aviso, puntaje llevado a 100.
- Matriz: aéreo siempre guía aérea no negociable (consignatario: comprador; banco emisor con carta de crédito; banco cobrador con su acuerdo en D/P; parte a notificar el comprador). Marítimo: carta de crédito → B/L «to order of» banco emisor, 3 originales; D/P → B/L «to order» endosado en blanco, 3; anticipo o cuenta abierta → sea waybill al comprador, 0 originales.
- CPT/CIP (y demás C/D): Carga Andina emite la hija ligada a la master (embarcador de la master: Carga Andina; consignatario: su agente en destino). FCA: el borrador lo emite el agente del comprador (`buyerFwd`) con 2 errores sembrados y el estudiante lo corrige. Flete: prepagado en C/D, al cobro en E/F.
- Salida perdida (etapa 5 tarde o etapa 6 `rolled`): el documento lleva el vuelo o la motonave y la fecha reales.
- Esta etapa genera el extracto de la carta de crédito o de la instrucción de cobranza y lo pasa a la etapa 8.
- Ya preparado: el relevo de la etapa 5 pasa `shc` y `buyerFwd`; el de la etapa 6 pasa `shc`, `buyerFwd`, `equip`, `ctrNo`, `seal`, `phys`, `hs`, `arrive`, `vgm`, `grossFinal`; la forma de pago llega en `doc4.pi.pay`. Escena `src/chain/art/cargoTerminal.js` (sin registrar). Nada más de la etapa 7 está escrito. La etapa 6 le deja con `st:7` las consecuencias `docs`, `extra`, `booking`, `mode`, `type`, `office`, `slot`, `insp` y `ent` (textos en `LATER6`); su relevo trae `hs` tal como quedó declarada o corregida en el acta.

**Etapa 5 · pendientes:** `docs/sabotaje/ETAPA-5-RONDA-1.md` (hallazgos 15–25 bajos).
**Etapas 8–9:** sin empezar. Broker/dispatcher bloqueado hasta validación.

**Artefacto de prueba:** «Trade Desk · Cadena exportadora (prueba interna)», https://claude.ai/artifact/VQVwPJ2nHr37tjR3bMSVy8 (privado de Juan). Actualizado el 28 dic. al cerrar la etapa 6, con las etapas 2–6 abiertas y todas las voces. Cómo se arma: copiar el proyecto a una carpeta aparte, poner `OPEN=[2,…,N]` solo en esa copia, `npx vite build`, `node tools/voice/pack-neural.mjs dist`, `node tools/voice/bundle-packs.mjs dist <paquetes chain*, cine-chain* y glossary>` y subir con `publish_files` en modo patch solo lo que cambió (~55 archivos). No subir `voice/chain0-narr-es/` (no está en el manifiesto).

## Lo que no está en git y cómo recuperarlo
- **Dependencias:** `npm ci` (usa `package-lock.json`); navegador de pruebas: `npx playwright install chromium`.
- **Modelo de voz Kokoro** (para grabar las voces en inglés; los .mp3 ya grabados sí están en `public/voice/`): `pip install kokoro-onnx soundfile` (y `ffmpeg`); descargar `kokoro-v1.0.int8.onnx` y `voices-v1.0.bin` de https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 a una carpeta, p. ej. `/home/claude/kokoro`. Grabar lo pendiente: `npm run build:test && node tools/voice/build-manifest.mjs && python3 tools/voice/kokoro_generate.py --models /home/claude/kokoro` (correrlo con `nohup` en segundo plano; ~10 s por frase).
- `public/voice/kokoro/` (modelo para el navegador, 92 MB) está en `.gitignore`. Sin ella falla una prueba de `tests/phase5/voices.spec.mjs`. Para rehacerla: copiar `kokoro-v1.0.int8.onnx` como `kokoro-82m-int8.onnx` y guardar cada voz de `voices-v1.0.bin` (con `numpy.load`; `am_michael`, `af_heart`, `bf_emma`, `bm_george`, `af_bella`) como `<voz>.bin` en float32.
- `dist/`, `test-results/`, `tests/.tmp/` se regeneran.

## Decisiones de esta sesión
Etapa 6: hora límite del transportador, llegada supuesta, puntaje sobre 70 en embarque automático, retención sobre demora, DEX en la etapa 7, café con un solo soporte de la Federación, certificados que no soportan la SAE (todas en `docs/DECISIONES.md`). Etapa 7: cambios de la revisión anotados en la ficha.

Agentes: seguir `docs/TOKENS.md`; WebSearch sí, WebFetch nunca; no correr Playwright mientras un agente lo corre (puerto 4173); los agentes usan el servidor 5181.
