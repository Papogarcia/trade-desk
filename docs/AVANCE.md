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
| 6 Trámite aduanero | Auxiliar de agencia de aduanas | Construida (28 dic.): expediente de soportes, SAE simulada, selectividad (automática, documental, física simultánea), cita contra la hora límite, acta (conforme, corregir con soporte, retención), aviso al comprador; agencia, cinemática, inducción de 10 pasos, guía, voces; solo en el build de pruebas | 14 lógica + 7 pantalla (escritorio y celular) | sabotaje ronda 1 y evaluación ronda 1 en curso (agentes); N1 antinarcóticos y casillas «tipo de declaración» y «lugar de embarque» (DECISIONES) |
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
Estado al 28 dic. 2026, 10:45 (hora de Bogotá). Último commit: 54f6a78. Suite completa después de los arreglos: 449 pasan, 111 omitidas, 0 fallan (13,2 min). Ninguna etapa nueva está cerrada todavía (siguen «Próximamente» para jugadores; se juegan en el build de pruebas).

**Rondas hechas:** etapa 2 evaluación 1 y 2 + sabotaje 1; etapa 3 evaluación 1; etapa 4 revisión de preguntas + evaluación 1; etapa 5 revisión de preguntas + sabotaje 1 + evaluación 1 (grupo A 3,35 antes de los arreglos 53); etapa 6 revisión de preguntas. Arreglos en FALLAS 26–53 (último commit 196348f). Suite completa: 451 pasan, 111 omitidas, 0 fallan.

**Etapa 2 · pendientes** (`docs/evaluacion/ETAPA-2-RONDA-2.md`): P8 cambio de tarifa durante el día; P10 objetos propios del escritorio de ventas; P16–P17 opciones de tono y razón de usar FCA; dificultad progresiva. Luego sabotaje 2 y evaluación 3.
**Etapa 3 · pendientes** (`docs/evaluacion/ETAPA-3-RONDA-1.md`): lote de menos de 16 unidades (DECISIONES); dificultad progresiva; ronda 2 y sabotaje.
**Etapa 4 · pendientes** (`docs/evaluacion/ETAPA-4-RONDA-1.md`, grupo A 3,00 antes de los arreglos 42–44): tabla de mercancía en la factura (P12), subpartida de 10 dígitos (P7, pendiente de fuente), que el estudiante escriba la corrección en inglés (P18), lenguaje del oficio con interfaz en español (P16: revisar que los correos y borradores queden en el idioma del documento). Luego sabotaje y evaluación 2.
**Etapa 5 · pendientes** (`docs/sabotaje/ETAPA-5-RONDA-1.md`, hallazgos 15–25 bajos): avisar antes de borrar la revisión al cambiar de salida; Escape dentro de un campo; enviar la VGM antes del cierre documental (no se modela la hora de envío); línea de tiempo del camión; tarjetas del tablero en celular sin el equipo. Luego evaluación ronda 1 (agente).
**Etapa 6:** construida (commit e0ea5b2). Agentes aparte: sabotaje → `docs/sabotaje/ETAPA-6-RONDA-1.md`; evaluación → `docs/evaluacion/ETAPA-6-RONDA-1.md` (ambos usan el servidor de pruebas en el puerto 5181, no el 4173). Al llegar: reproducir cada falla, arreglar, prueba nueva, FALLAS.md. Voces: 100 frases nuevas en grabación (`/tmp/kok9.log`).
**Etapas 7–9:** sin empezar.

Agentes: nunca usar WebFetch; informes en archivos nuevos; no correr Playwright mientras un agente lo corre (comparten el puerto 4173).

Hecho en esta sesión (28 dic.): arreglos de 24 fallas (docs/FALLAS.md), guardado a mitad de caso, protección de dos pestañas, movimiento reducido del sistema, etapa 3 completa en el build de pruebas.
Antes: kit común (`src/chain/kit/`), registro de etapas en `view.js`, guía genérica, panel del profesor lee `d2`, escena `art/salesOffice.js`, etapa 2 completa con pruebas.
