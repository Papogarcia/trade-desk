# Avance de la misión «Terminar la cadena exportadora»

**Si pierdes contexto, lee esto y sigue desde «Siguiente paso».** Misión completa: mensaje de Juan del 28 dic. 2026 (secciones 0–11).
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
| 6 Trámite aduanero | Auxiliar de agencia de aduanas | Próximamente | — | — |
| 7 Embarque y documento de transporte | Operador de carga | Próximamente | — | — |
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
Estado al 28 dic. 2026, 09:30 (hora de Bogotá). Últimos commits: a2b3da5 (etapa 3), 5a79d97 (etapa 2), da2557b (etapa 4). Etapa 5 construida en el build de pruebas (d9a698b, 57105f8). Suite completa a las 13:30 UTC: 390 pasan, 2 fallaban (prueba vieja de etapa cerrada, ya corregida).

**Etapa 2 · pendientes de la ronda 2** (`docs/evaluacion/ETAPA-2-RONDA-2.md`, grupo A 3,22):
- P8: cambio de tarifa durante el día y escalera que se recalcula sin borrar lo escrito.
- P10: objetos del escritorio propios del cargo de ventas.
- P11 y P15: proforma en inglés con fecha, bultos y notas en inglés; responder el *lead time*; «subject to final confirmation» en el correo del exportador.
- P16 y P17: opciones de tono calificadas (una descortés) y que el estudiante escoja la razón de usar FCA.
- G5: `floorOk` en el relevo y prueba de cadena con margen negativo.
- G6: compradores por rubro (no «Harbor Lane Produce» comprando vestidos de baño); la solución marítima no debe decir «FOB es para barcos».
- Menores: «en inglés» en el paso y la regla con todo en español; la «C» de la fuente pixel parece «O»; el cargo mínimo aéreo nunca aplica; dificultad progresiva.
Luego: sabotaje ronda 2 (agente aparte, solo WebSearch) y cerrar (OPEN, suite completa, artefacto).

**Etapa 3 · pendientes de la ronda 1** (`docs/evaluacion/ETAPA-3-RONDA-1.md`, grupo A 3,18):
- Q13: en celular el encabezado tapa la bodega; letreros de la bodega según el idioma.
- G5: lote de menos de 16 unidades (falla latente, ver DECISIONES); dificultad progresiva.
- Ronda 2 de evaluación y sabotaje con agentes aparte.

**Etapa 4:** preguntas revisadas y corregidas. Pendiente: subpartida de 10 dígitos en la DEX (pregunta 7, decisión en DECISIONES), campo de marcas en la factura, que el estudiante escriba la línea de corrección en inglés (pregunta 18 a grupo A), luego evaluación ronda 1 y sabotaje con agentes aparte.

**Etapa 5:** construida. Pendiente: evaluación ronda 1 y sabotaje con agentes aparte; que el estudiante escriba la línea de corrección en inglés (pregunta 18); prueba explícita de que el nivel 2 del modo historia no cambió.

**Etapa 4:** evaluación ronda 1 en curso (agente, `docs/evaluacion/ETAPA-4-RONDA-1.md`). No correr Playwright mientras un agente lo corre: matar `tests/serve.mjs` tumba su servidor.

Agentes: nunca usar WebFetch (bloquea esperando permiso); pedir informes en archivos nuevos y no editar documentos existentes.

Hecho en esta sesión (28 dic.): arreglos de 24 fallas (docs/FALLAS.md), guardado a mitad de caso, protección de dos pestañas, movimiento reducido del sistema, etapa 3 completa en el build de pruebas.
Antes: kit común (`src/chain/kit/`), registro de etapas en `view.js`, guía genérica, panel del profesor lee `d2`, escena `art/salesOffice.js`, etapa 2 completa con pruebas.
