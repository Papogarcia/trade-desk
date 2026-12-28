# Avance de la misión «Terminar la cadena exportadora»

**Si pierdes contexto, lee esto y sigue desde «Siguiente paso».** Misión completa: `docs/MISION.md` (secciones 0–11). Reglas de tokens: `docs/TOKENS.md`. Guía corta: `CLAUDE.md`.
Documentos de trabajo: `docs/VARA.md` (vara de calidad), `docs/RUBRICA.md` (41 preguntas), `docs/RUBRICA-ETAPAS.md` (preguntas por etapa),
`docs/DECISIONES.md`, `docs/FALLAS.md`, fichas en `docs/cadena/ETAPA-N-*.md`.

## Estado por etapa
| Etapa | Cargo | Estado | Pruebas | Pendientes |
|---|---|---|---|---|
| 0 Diagnóstico exportador | Analista de inteligencia de mercados | Jugable | pasan | preguntas propias (agente aparte), cinemática, tema claro |
| 1 Antes de exportar | Asistente de comercio exterior | Jugable | pasan | preguntas propias (agente aparte), cinemática, tema claro |
| 2 Negociación y venta | Ejecutivo de ventas internacionales | Construida; arreglos de evaluación ronda 1 y sabotaje ronda 1 hechos; ronda 2 de evaluación en curso; abierta solo en el build de pruebas | 21 lógica + 19 pantalla (escritorio y celular) | ronda 2 de evaluación; sabotaje ronda 2; abrir en producción |
| 3 Empaque y cadena de frío | Coordinador de empaque y calidad | Ficha con fuentes, preguntas revisadas por agente y corregidas, escritorio, bodega, cinemática, voces; solo en el build de pruebas | 9 lógica + 14 pantalla | evaluación ronda 1 en curso (agente); sabotaje |
| 4 Documentos de exportación | Analista documental (integra nivel 1) | Ficha con fuentes (F1–F4, O1–O6, E1–E2), preguntas en borrador, escritorio (correo, factura, prueba de origen, revisión de borradores, solicitud de corrección), oficina, cinemática, inducción de 12 pasos, guía; solo en el build de pruebas; commit 8911e43 | 7 lógica + 14 pantalla | revisión de preguntas (agente, en curso); evaluación; sabotaje; tema claro; voces grabándose |
| 5 Reserva y transporte | Coordinador de logística (integra la lógica del nivel 2) | Ficha con fuentes, preguntas revisadas por agente y corregidas, escritorio aéreo y marítimo (peso cobrable, VGM, refrigerado, quién reserva según el Incoterm, confirmación, camión), oficina, cinemática, inducción de 11 pasos, guía; solo en el build de pruebas (d9a698b) | 13 lógica + 14 pantalla | evaluación ronda 1; sabotaje; voces grabándose |
| 6 Trámite aduanero | Auxiliar de agencia de aduanas | Construida; sabotaje 1 y evaluación 1 hechos (grupo A 3,00 antes de arreglos); arreglos FALLAS 54–62 hechos; solo en el build de pruebas | 20 lógica + 8 pantalla, pasan | FALLAS 63 (abiertas); evaluación ronda 2 |
| 7 Embarque y documento de transporte | Operador de carga | Ficha con fuentes y 17 preguntas + G1–G9 revisadas por agente y corregidas; escena `src/chain/art/cargoTerminal.js` dibujada; sin código de la etapa | — | diseño cerrado abajo; programar |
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

## Siguiente paso
Estado al 28 dic. 2026, 13:40 (Bogotá). Rama `cadena-exportadora`. Ninguna etapa 2–6 está abierta a jugadores (`OPEN=[]` en `src/chain/stages.js`); todas se juegan en el build de pruebas.

**Pruebas (resultado real):**
- Última suite completa: 451 pasan, 111 omitidas, 0 fallan (antes de construir la etapa 6).
- Después: etapa 6 lógica 20/20 y pantalla 14/14 (escritorio y celular); etapa 0 «la ruta cambia…» 2/2 tras pasar el «Próximamente» a la etapa 7; etapas 5 y 0 sin fallas (73 pasan) tras cambiar el relevo de la etapa 5. Corrida etapas 6 + 0 + 2 con la prueba nueva de Escape: 53 pasan, 8 omitidas, 1 falla (la prueba de teclado de la etapa 2 esperaba el comportamiento viejo); se actualizó al nuevo (Escape en una casilla solo sale de ella y conserva lo escrito) y pasa.
- Suite completa pendiente al cerrar la etapa 6.

**Etapa 6 — qué falta para cerrarla:**
1. Suite completa una vez (el cambio de Escape en `src/chain/view.js`, `wireKeys`, toca a todas las etapas).
2. FALLAS 63 (abiertas): leer `pendingLater` del relevo y mostrar al llegar los errores heredados (sirve a todas las etapas; `src/chain/kit/desk.js` o `stage.js`); casillas «tipo de declaración» y «lugar de embarque» en la SAE (`src/chain/st06.js` `appSae`, `src/chain/stage06/grade.js` `grade6`); acta con número, fecha, lugar y firmas (`appInsp`); aviso de demora con la nueva hora estimada (`stage06/lessons.js` `noticeText6`); en embarque automático no mostrar «Inspección 0/30» (kit `makeStage`, barra de partes); pregunta 6 (antinarcóticos de la etapa 1) queda «pendiente» en DECISIONES si no hay mecanismo con fuente.
3. Evaluación ronda 2 con agente aparte (Opus, alto) y sabotaje ronda 2 si la ronda 2 encuentra fallas; luego suite completa; si el grupo A queda en 4, abrir la etapa (agregar 6 a `OPEN`) y actualizar el artefacto de prueba.

**Etapa 7 — diseño cerrado (después de cerrar la 6):** ficha `docs/cadena/ETAPA-7-EMBARQUE.md`, preguntas en `docs/RUBRICA-ETAPAS.md` (revisión: `docs/evaluacion/ETAPA-7-REVISION-PREGUNTAS.md`).
- Partes (100): recepción 15 (embarcar / dejar en espera / pedir corrección; semillas: sin novedad, falta una estiba, báscula > 1 %, precinto nuevo tras inspección física), documento y consignatario 25, llenado 30, flete 10, transmisión dentro de 24 h 10, aviso a la agencia 10. Carga retenida en la etapa 6: solo recepción y aviso, puntaje llevado a 100.
- Matriz: aéreo siempre guía aérea no negociable (consignatario: comprador; banco emisor con carta de crédito; banco cobrador con su acuerdo en D/P; parte a notificar el comprador). Marítimo: carta de crédito → B/L «to order of» banco emisor, 3 originales; D/P → B/L «to order» endosado en blanco, 3; anticipo o cuenta abierta → sea waybill al comprador, 0 originales.
- CPT/CIP (y demás C/D): Carga Andina emite la hija ligada a la master (embarcador de la master: Carga Andina; consignatario: su agente en destino). FCA: el borrador lo emite el agente del comprador (`buyerFwd`) con 2 errores sembrados y el estudiante lo corrige. Flete: prepagado en C/D, al cobro en E/F.
- Salida perdida (etapa 5 tarde o etapa 6 `rolled`): el documento lleva el vuelo o la motonave y la fecha reales.
- Esta etapa genera el extracto de la carta de crédito o de la instrucción de cobranza y lo pasa a la etapa 8.
- Ya preparado: el relevo de la etapa 5 pasa `shc` y `buyerFwd`; el de la etapa 6 pasa `shc`, `buyerFwd`, `equip`, `ctrNo`, `seal`, `phys`, `hs`, `arrive`, `vgm`, `grossFinal`; la forma de pago llega en `doc4.pi.pay`. Escena `src/chain/art/cargoTerminal.js` (sin registrar). Nada más de la etapa 7 está escrito.

**Etapas 2–5 · pendientes:** ver `docs/evaluacion/ETAPA-2-RONDA-2.md` (P8, P10, P16–P17, dificultad), `ETAPA-3-RONDA-1.md` (lote < 16, dificultad), `ETAPA-4-RONDA-1.md` (subpartida de 10 dígitos, corrección escrita en inglés), `docs/sabotaje/ETAPA-5-RONDA-1.md` (hallazgos 15–25 bajos).
**Etapas 8–9:** sin empezar. Broker/dispatcher bloqueado hasta validación.

**Artefacto de prueba:** «Trade Desk · Cadena exportadora (prueba interna)», https://claude.ai/artifact/VQVwPJ2nHr37tjR3bMSVy8 (privado de Juan). Actualizado el 28 dic. con el código de las etapas 2–6; faltan ~1.250 audios nuevos (se suben al cerrar la etapa: archivos de `dist/voice/` que no estén en el artefacto, sin `voice/kokoro/` ni el `.wasm`, en tandas de ≤ 250 archivos con `publish_files` en modo patch).

## Lo que no está en git y cómo recuperarlo
- **Dependencias:** `npm ci` (usa `package-lock.json`); navegador de pruebas: `npx playwright install chromium`.
- **Modelo de voz Kokoro** (para grabar las voces en inglés; los .mp3 ya grabados sí están en `public/voice/`): `pip install kokoro-onnx soundfile` (y `ffmpeg`); descargar `kokoro-v1.0.int8.onnx` y `voices-v1.0.bin` de https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 a una carpeta, p. ej. `/home/claude/kokoro`. Grabar lo pendiente: `npm run build:test && node tools/voice/build-manifest.mjs && python3 tools/voice/kokoro_generate.py --models /home/claude/kokoro` (correrlo con `nohup` en segundo plano; ~10 s por frase).
- `public/voice/kokoro/` (modelo para el navegador, 92 MB) está en `.gitignore`; no se publica.
- `dist/`, `test-results/`, `tests/.tmp/` se regeneran.

## Decisiones de esta sesión
Etapa 6: hora límite del transportador, llegada supuesta, puntaje sobre 70 en embarque automático, retención sobre demora, DEX en la etapa 7, café con un solo soporte de la Federación, certificados que no soportan la SAE (todas en `docs/DECISIONES.md`). Etapa 7: cambios de la revisión anotados en la ficha.

Agentes: seguir `docs/TOKENS.md`; WebSearch sí, WebFetch nunca; no correr Playwright mientras un agente lo corre (puerto 4173); los agentes usan el servidor 5181.
