# Vara de calidad de la cadena exportadora

Lista de todo lo que tienen hoy las etapas 0 (Diagnóstico exportador) y 1 (Antes de exportar).
Cada etapa nueva debe tener **todo** esto antes de salir de «Próximamente». Se revisó en el código
el 28 dic. 2026 (`src/chain/`, `tests/chain/`, `docs/cadena/`).

## 1. Investigación y documentación
- [ ] Ficha del cargo en `docs/cadena/ETAPA-N-<NOMBRE>.md`: rol, un día normal, qué recibe, qué decide, qué entrega, errores típicos y su costo, detalles que solo conoce quien hace el trabajo.
- [ ] Tabla de fuentes con enlace y **fecha de consulta**; fuentes oficiales primero (DIAN, VUCE, ICA, MinCIT, ProColombia, BanRep, ICC, IATA, CBP, USDA…).
- [ ] Cada regla del juego apunta a su fuente (`RULE_SRC`, `SRC`); lo no confirmado se marca «estimado del juego».
- [ ] Preguntas propias de la etapa en `docs/RUBRICA-ETAPAS.md`, escritas **antes** de programarla (sección 11).

## 2. Datos y casos (`src/chain/stageNN/`)
- [ ] `data.js`: datos del cargo, reglas (`RULE`), por qué de cada regla (`WHY`), consecuencias en etapas posteriores (`LATER`, con `st` = etapa donde explota), fuentes.
- [ ] `cases.js`: generador con semilla `genCase(seed, idx, base, opt)`, variado por producto, mercado, cantidades y errores; caso fijo de inducción (`tourCase`) y de solución (`demoCase`).
- [ ] Invariantes probadas sobre ≥1.500 casos: siempre hay una respuesta correcta y una sola, nada contradictorio, se puede terminar.
- [ ] Recibe el envío de la etapa anterior y entrega el suyo (relevo/kit) desde una sola fuente de datos.

## 3. Calificación (`grade.js`)
- [ ] Puntaje sobre 100 por partes, con ítems que nombran la regla incumplida.
- [ ] `expected` (respuestas correctas), `perfect` (llena todo bien → 100), `emptyAns`.
- [ ] Lista de errores con regla, por qué y fuente; consecuencias que aparecen en etapas siguientes.
- [ ] Kit de entrega para la siguiente etapa (`KIT`) y texto del relevo.
- [ ] Código de resultado para el profesor `TDC1-…` con `st` propio; el panel del profesor lo lee (`src/teacher/main.js`).

## 4. Escritorio del cargo (`deskNN.js`)
- [ ] Escritorio pixel art con objetos propios del cargo (carpetas, libros, tablero, teléfono…) y computador con apps propias.
- [ ] Encabezado: cargo, empresa ficticia, caso, reloj y fecha; barra de pasos con pista del paso actual.
- [ ] El trabajo se hace (llenar, comparar, calcular, elegir, escribir), no es un cuestionario.
- [ ] Botón de sellar/cerrar bloqueado hasta completar los pasos.
- [ ] Juan narra con botón EN (voz grabada); llamadas telefónicas con información.
- [ ] Modal de reglas con fuente; funciona con mouse, toque y teclado; celular vertical.

## 5. Aprendizaje
- [ ] Lecciones cortas (3) con preguntas, conceptos y glosario de la etapa (`LESSONS`, `CONCEPTS`, `GLOSS`, `TIPS`, `CALL`).
- [ ] Inducción guiada (`tourNN.js`): foco que sigue al elemento, no deja avanzar sin hacer el paso, nombra lo que falta, se puede salir o saltar.
- [ ] Solución para la clase (demo): pasos con flechas del teclado y narración.
- [ ] Pantalla de resultado: puntaje, partes, errores con regla y fuente, consecuencias, kit, insignias y código.
- [ ] Repaso de errores (`reviewQs`, `startReview`) y progreso por etapa.
- [ ] Insignias propias (`BADGES`).
- [ ] Guía del cargo (`guideNN.js`) con pestañas: cómo se juega, pasos, puntaje, conceptos, reglas y datos.

## 6. Menú y modos
- [ ] Mismo menú de etapa en la ruta del envío (pin → Practicar / Lecciones / Progreso / Guía del cargo).
- [ ] Práctica sola con productos variados y modo cadena que continúa a la siguiente etapa.

## 7. Idioma, voz y presentación
- [ ] Interfaz en español e inglés; documentos en inglés (modo mixto) o todo en español; con el juego en español todos los correos en español.
- [ ] Voces solo en inglés, grabadas con Kokoro (`src/voice/catalog.js` + `kokoro_generate.py`), 0 frases pendientes.
- [ ] Llegada a la etapa (rótulo «ETAPA N» y narración) y sonido de sello/eventos.
- [ ] Tema claro y oscuro (verificar en cada etapa nueva).
- [ ] Sin texto cortado, encimado ni sin traducir en PC y celular.

## 8. Pruebas (`tests/chain/`)
- [ ] `stageNN-logic.spec.mjs`: reglas, invariantes sobre ≥1.500 casos, perfecto = 100, código de resultado, kit.
- [ ] `stageNN-ui.spec.mjs`: inducción hasta 100, práctica con un error (puntaje, solución, repaso), demo con teclado, modo español, modo cadena → etapa siguiente, celular, partida antigua.
- [ ] Todas las suites pasan en `escritorio` y `celular`.

## Huecos que tienen también las etapas 0 y 1 (no son vara cumplida)
- No hay cinemática propia de la cadena (solo rótulo de llegada y narración). La misión la pide para cada etapa.
- Tema claro: verificar que el escritorio de la cadena se vea bien.
- Sus preguntas propias (sección 11) aún no existen.
