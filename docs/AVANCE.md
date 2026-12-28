# Avance de la misión «Terminar la cadena exportadora»

**Si pierdes contexto, lee esto y sigue desde «Siguiente paso».** Misión completa: mensaje de Juan del 28 dic. 2026 (secciones 0–11).
Documentos de trabajo: `docs/VARA.md` (vara de calidad), `docs/RUBRICA.md` (41 preguntas), `docs/RUBRICA-ETAPAS.md` (preguntas por etapa),
`docs/DECISIONES.md`, `docs/FALLAS.md`, fichas en `docs/cadena/ETAPA-N-*.md`.

## Estado por etapa
| Etapa | Cargo | Estado | Pruebas | Pendientes |
|---|---|---|---|---|
| 0 Diagnóstico exportador | Analista de inteligencia de mercados | Jugable | pasan | preguntas propias (agente aparte), cinemática, tema claro |
| 1 Antes de exportar | Asistente de comercio exterior | Jugable | pasan | preguntas propias (agente aparte), cinemática, tema claro |
| 2 Negociación y venta | Ejecutivo de ventas internacionales | Ficha y preguntas escritas; en construcción | — | todo el ciclo c–e |
| 3 Empaque y cadena de frío | Coordinador de empaque y calidad | Próximamente | — | — |
| 4 Documentos de exportación | Analista documental (integra nivel 1) | Próximamente | — | — |
| 5 Reserva y transporte | Coordinador de logística (integra nivel 2) | Próximamente | — | — |
| 6 Trámite aduanero | Auxiliar de agencia de aduanas | Próximamente | — | — |
| 7 Embarque y documento de transporte | Operador de carga | Próximamente | — | — |
| 8 Cobro y divisas | Analista de tesorería internacional | Próximamente | — | — |
| 9 Llegada y entrega | Agente en destino | Próximamente | — | — |
| Broker y dispatcher | — | Bloqueado hasta validación de la amiga | — | solo si 2–9 cierran |

## Sección 0 (28 dic. 2026)
- Código de la rama `cadena-exportadora` (local en `/home/claude/papogarcia/trade-desk`) completo y más reciente que el último .zip; build OK.
- Pruebas de partida: suite completa de 366 pruebas lanzada (`/tmp/baseline-all.log`); resultado abajo.
- **Commit y push: bloqueados** por el modo automático de permisos al intentar `git commit` + `git push -u origin cadena-exportadora`. Hay que pedirle a Juan que lo apruebe. Nada se ha subido.
- Hechos: `docs/VARA.md`, `docs/RUBRICA.md`, `docs/AVANCE.md`, `docs/DECISIONES.md`, `docs/FALLAS.md`; `.gitignore` excluye `public/voice/kokoro/`.
- Mensaje de continuación programado: «Lee docs/AVANCE.md y sigue» (renovar mientras falte trabajo).

## Resultado de pruebas de partida
(se completa al terminar la corrida)

## Arquitectura para las etapas 2–9 (decidida el 28 dic.)
Las etapas 0 y 1 repiten mucho código. Para que 8 etapas tengan el mismo nivel sin copiar 160 KB cada una, se crea un **kit común**:
- `src/chain/kit/stage.js`: `makeStage(def)` → progreso guardado (`store.G.chain.sNN`), empezar caso (inducción, práctica, cadena, solución), sellar, resultado (puntaje, partes, errores con regla/por qué/fuente, consecuencias en etapas siguientes, relevo, insignias, código del profesor), lecciones, repaso.
- `src/chain/kit/desk.js`: escritorio genérico (escena, placa con cargo/empresa/reloj, Juan, objetos del escritorio, apps del computador, bandeja con pasos y sello, llegada, teléfono, reglas, ayuda) y motor de la solución paso a paso.
- Cada etapa aporta: `src/chain/stageNN/{data,cases,grade,lessons}.js` + `src/chain/stNN.js` (vistas y apps del cargo, inducción, guía).
- `view.js` despacha por un registro de etapas en vez de `S.stg===0`.

## Siguiente paso
1. Esperar el informe del agente que revisa las preguntas (etapa 2 y escribe 0 y 1) y dejarlas fijas.
2. Escribir el kit (`kit/stage.js`, `kit/desk.js`) y el registro en `view.js`, sin romper etapas 0 y 1 (correr `tests/chain`).
3. Construir la etapa 2 con el kit siguiendo `docs/cadena/ETAPA-2-NEGOCIACION.md`.
