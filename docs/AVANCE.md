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
| 5 Reserva y transporte | Coordinador de logística (integra nivel 2) | Próximamente | — | — |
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
0. (28 dic., 02:10) Etapa 4 subida en 8911e43. Agentes en curso: evaluación etapa 3 (`docs/evaluacion/ETAPA-3-RONDA-1.md`), revisión de preguntas etapa 4 (`docs/evaluacion/ETAPA-4-REVISION-PREGUNTAS.md`), ronda 2 etapa 2 (espera permiso de WebFetch de Juan). Mientras tanto: investigar y escribir la ficha de la etapa 5 (`docs/cadena/ETAPA-5-RESERVA.md`).
1. Leer `docs/evaluacion/ETAPA-2-RONDA-2.md` (agente aparte) y arreglar lo demostrable < 4. Pendientes ya conocidos de la ronda 1: cambio de tarifa a mitad del caso (pregunta 8), reacción del comprador a la respuesta (pregunta 6), redacción en inglés más libre (16).
2. Sabotaje ronda 2 de la etapa 2 (agente aparte) sobre el código nuevo.
3. Etapa 3: cuando el agente revise las preguntas (`docs/RUBRICA-ETAPAS.md`), evaluación y sabotaje con agentes aparte; revisar tema claro.
4. Cerrar 2 y 3: agregarlas a OPEN en `src/chain/stages.js`, suite completa, commit, push y artefacto.
5. Etapa 4 (Documentos), integrando el nivel 1 del modo historia sin romperlo.

Hecho en esta sesión (28 dic.): arreglos de 24 fallas (docs/FALLAS.md), guardado a mitad de caso, protección de dos pestañas, movimiento reducido del sistema, etapa 3 completa en el build de pruebas.
Antes: kit común (`src/chain/kit/`), registro de etapas en `view.js`, guía genérica, panel del profesor lee `d2`, escena `art/salesOffice.js`, etapa 2 completa con pruebas.
