# Fase 0: análisis y línea base

Rama: `migracion-fase0`, creada desde `v5.1-preparacion`. Esta fase no cambia nada del juego: `index.html`, `sw.js` y los demás archivos publicados están intactos. Todo lo nuevo está en `tests/`, `docs/fase0/`, `package.json`, `playwright.config.mjs` y `.gitignore`. Nada está en un commit todavía.

## 1. Verificación de los datos del documento

| Dato del documento | Lo que encontré en el código | ¿Cambia algo? |
|---|---|---|
| `index.html` de unas 2.670 líneas | Tiene **3.485 líneas y 544 KB** (190 KB comprimido con gzip). Las 2.670 eran de la V4 publicada (`5ad98b6`, 2.673 líneas). La V5.1 sumó las escenas HD. | Sí: hay más código de dibujo para migrar en la fase 2. |
| Organizado con comentarios de sección | 37 secciones `/* ===== ... ===== */`, todas dentro de un solo bloque `{ ... }` en un `<script>` | No |
| Escena en Canvas 2D: `drawScene` y `loop` | `drawScene` (línea 648) y `loop` (línea 1365). Las escenas V5.1 de los niveles 1 y 2 y la escena exterior se dibujan con primitivas en alta resolución (`drawTerminal`, `drawControlRoom`, `drawOutdoor`, `hdPlane`, `reeferSide`…) y no con sprites. | Sí: en la fase 2 casi todo esto es dibujo por código, no hojas de sprites. |
| Sprites generados por código: `spr` | La función se llama **`sp`** (línea 166). Además hay retratos de 32x32 (Juan, la familia, los objetos de la tienda). | Solo el nombre |
| Documentos, sellos y menús en HTML con pointer events | Correcto. Hay 23 vistas `vX()` que reescriben `app.innerHTML`. | No |
| Audio: objeto `A`, Web Audio, estilos lofi, `cumbia` y `march` | Correcto: `A` (línea 214). El estilo lofi es el valor por defecto (`LOFI`). | No |
| Voces: `speakText` con `speechSynthesis` y una sola voz | Correcto (línea 2970). Ya elige la voz en inglés más natural del dispositivo (`vScore`), deletrea AWB, DEX y HS, y respeta `G.volV` y `G.vrate`. | No |
| Cinemáticas: `STORY` y `vStory` con 6 viñetas; `vEnding` | Correcto: 6 viñetas. `vEnding` es un panel de texto con la familia, sin animación. | No |
| Guardado: `tradeDesk.game`, clave antigua `tradeDesk.v1`, dos ranuras, códigos | Correcto. Los códigos son `base64({v:2,S})`. **No existe un número de versión del esquema**: la compatibilidad se arregla en `fixSlot`, que rellena con `blank()` los campos que faltan. | Sí: la fase 1 debe agregar `schemaVersion` sin romper esto. |
| Códigos secretos | Se comparan por hash (`CODE_HASH`) y marcan la partida con `S.cheat=true` | No |
| PWA con lista manual | Correcto: `sw.js`, `VERSION='trade-desk-v40'`, 15 archivos escritos a mano | No |
| Movimiento reducido y modo calmado | Son **el mismo interruptor**: `G.motion` y `RM`, que ponen la clase `calm`. **El juego no lee la preferencia del sistema** (`prefers-reduced-motion`). | Sí: conviene leerla desde la fase 1. |
| Volúmenes separados | Correcto: `G.volM`, `G.volS` y `G.volV`, más silencio total | No |

Otros hallazgos que pesan en la migración:

- **El azar es global.** Hay 27 usos de `Math.random`, y los casos no tienen semilla (solo las preguntas de la entrevista la usan). Las pruebas fijan `Math.random`. La fase 1 debería inyectar el generador de números aleatorios en lugar de llamarlo directamente.
- **La lógica y la interfaz están mezcladas.** Por ejemplo, `decide()` calcula el pago y también llama a `render()`, `A.good()`, `toast()` y `save()`. Pasa lo mismo en `confirmBooking`, `endDay` y `applyBills`. Separar eso es el trabajo central de la fase 1.
- **El estado es mutable y compartido:** `S`, `G` y `view` se leen y se escriben desde todas partes.
- **Hay ganchos de recarga en caliente del entorno de artifacts** (`window.claude.hot`). Fuera de claude.ai no hacen nada, y en Vite se reemplazan por los suyos.

## 2. Estructura de carpetas propuesta (fases 1 y 2)

```
trade-desk/
├─ index.html              solo el esqueleto: <div id="app">, el canvas y la carga de src/main.js
├─ public/                 archivos que se copian tal cual: íconos, fuentes, manifest
├─ src/
│  ├─ main.js              arranque: carga partidas, idioma, registra el service worker
│  ├─ core/                lógica pura, sin DOM ni Phaser (se prueba en Node)
│  │  ├─ rng.js            azar con semilla
│  │  ├─ state.js          S y G, creación (blank) y acceso
│  │  ├─ save/             guardado, códigos de partida, schemaVersion y migraciones
│  │  ├─ cases/            generador del nivel 1 (makeCase, errores, correcciones)
│  │  ├─ bookings/         generador del nivel 2 (genBooking, flightIssues)
│  │  ├─ rules/            decidir y calificar: decide, confirmBooking
│  │  ├─ economy/          pagos, cuentas, familia, ánimo, finales
│  │  ├─ progress/         XP, rangos, insignias, glosario, cuaderno de errores
│  │  └─ events.js         bus de eventos: «caso decidido», «día cerrado», etc.
│  ├─ data/                productos, lecciones, glosario, preguntas, textos ES/EN
│  ├─ i18n/                L(), idioma activo
│  ├─ ui/                  vistas HTML (una por pantalla), modales, teléfono, guía
│  ├─ audio/               A (efectos y música) y, después, la mezcla y el ducking
│  ├─ voice/               speakText y, en la fase 5, el reproductor de audios pregenerados
│  ├─ scene/               renderizador actual en Canvas 2D (se conserva hasta la fase 2)
│  └─ phaser/              fase 2: escenas de Phaser que escuchan el bus de eventos
├─ tests/
│  ├─ baseline/            pruebas de los flujos críticos (ya existen)
│  ├─ screens/             capturas de comparación (ya existen)
│  ├─ fixtures/            partidas reales de versiones anteriores y casos de referencia
│  └─ unit/                fase 1: pruebas de core/ en Node, sin navegador
└─ docs/
```

Reglas: `core/` no importa nada de `ui/`, `scene/` ni `phaser/`. Las vistas y la escena leen el estado y reaccionan a eventos. La lógica nunca llama a `render()`.

## 3. Riesgos, de mayor a menor

1. **Romper partidas guardadas.** Ya hay estudiantes y expertos jugando la V4. *Mitigación:* las pruebas cargan partidas reales generadas con el código de 10 versiones (las 7 publicadas que cambiaron el juego, más V1, V2 y V5). `schemaVersion` se agregará con una migración que solo añade campos y nunca borra.
2. **Cambiar el comportamiento sin darse cuenta al separar módulos.** El orden de las llamadas a `Math.random` define los casos. *Mitigación:* la prueba de referencia compara 36 casos exactos generados con semilla. Si un solo número cambia, falla.
3. **Phaser 4 está centrado en WebGL.** Phaser 4 es la versión actual. Según su propio changelog, casi todo lo nuevo no funciona en Canvas. Algunos computadores viejos de una universidad pueden no tener WebGL. *Mitigación:* mantener el renderizador actual como respaldo hasta probar en equipos reales (la fase 2 ya dice retirarlo solo al final).
4. **El peso de la instalación.** Hoy todo pesa 190 KB comprimido. Phaser agrega bastante más (lo mido al elegir la versión). *Mitigación:* cargarlo diferido, como plantea la fase 2, y medir el peso del build en cada fase.
5. **La lógica mezclada con la interfaz** hace que la fase 1 sea la más delicada. *Mitigación:* migrar sección por sección, con todas las pruebas en verde después de cada paso.
6. **El servicio offline.** Si cambian los nombres de archivo (Vite les agrega un hash), la lista manual de `sw.js` deja de servir. *Mitigación:* generar la lista en el build (ya está en la fase 1) y probar el modo sin conexión.
7. **Las rutas en subcarpeta** (GitHub Pages en `/trade-desk/`). *Mitigación:* `base: './'` en Vite y una prueba servida desde una subcarpeta.
8. **Para la investigación:** la V4 está en validación. La migración no debe cambiar las reglas ni las cifras sin anotarlo, para que la V5.2 publicada sea comparable. *Mitigación:* las pruebas de pagos fijan las reglas actuales, y cualquier cambio a propósito queda registrado.

## 4. Orden de migración propuesto para la fase 1

1. Vite con un `index.html` que carga el juego actual sin cambios. Pruebas en verde.
2. Extraer los datos (productos, lecciones, glosario, textos) a `src/data/`. Son los menos riesgosos.
3. Extraer `rng`, el estado, el guardado y los códigos de partida. Agregar `schemaVersion` y la migración.
4. Extraer los generadores (nivel 1 y nivel 2). La prueba de referencia debe seguir idéntica.
5. Extraer las reglas y la economía como funciones puras que devuelven el resultado, y dejar que la interfaz se encargue de mostrar, sonar y guardar.
6. Extraer el audio, la voz, el i18n y, al final, las vistas y la escena tal como están.
7. Generar la lista offline en el build y probar sin conexión, en subcarpeta, en escritorio y en celular.

## 5. Pruebas creadas

Se corren con `npm test`. Usan Playwright 1.63 con el Chromium instalado, en escritorio (1366x900) y en celular (Pixel 7, táctil).

| Archivo | Qué prueba |
|---|---|
| `tests/baseline/saves.spec.mjs` | Las partidas reales de 10 versiones cargan y se puede seguir jugando: nueva, a mitad de turno y día 2. Los códigos de partida antiguos se cargan. La clave `tradeDesk.v1` pasa a la ranura 1. Cargar un código desde la pantalla funciona. |
| `tests/baseline/cases.spec.mjs` | 24 casos del nivel 1 y 12 reservas del nivel 2 con semilla, comparados con la referencia exacta. Reglas: el peso cobrable nunca es menor que el bruto ni que el volumétrico y está redondeado a 0,5; la mejor oferta es la válida más barata. |
| `tests/baseline/decide-pay.spec.mjs` | Pagos del nivel 1: aprobar bien (12 + 5 de perfecto), rechazar bien, multas de 5, marcas falsas (-2), dinero nunca negativo. Nivel 2: reserva perfecta (16 + 6), formato colombiano del peso, vuelo inválido (-5 y -3), primer día sin multas. |
| `tests/baseline/end-day.spec.mjs` | Cerrar el día; cuentas de 45; botón «Pagar y dormir»; hambre y luego enfermedad; llegar tarde sin pasaje; desalojo tras 3 noches sin arriendo. |
| `tests/baseline/ui-flows.spec.mjs` | Recorridos reales con mouse, teclado y táctil: el paquete guiado del día 1 (marcar y sellar) y una reserva completa del nivel 2. |
| `tests/screens/baseline-screens.spec.mjs` | 18 capturas por dispositivo (`npm run shots`). |

Resultado: **116 pruebas aprobadas** y 2 omitidas a propósito (la generación de casos no depende del tamaño de pantalla), en 1 minuto 43 segundos.

Cómo funciona: un servidor de pruebas (`tests/serve.mjs`) agrega un gancho solo cuando la página se abre con `?test=1`. El juego publicado no lleva ese gancho. Las partidas de referencia se regeneran con `npm run fixtures:saves`, que saca cada versión antigua de la historia de Git.

## 6. Capturas de línea base

En `docs/fase0/capturas/escritorio/` y `docs/fase0/capturas/celular/`, 18 cada una: título, ranuras, historia, inicio del nivel 1, entrenamiento, turno, resultado, fin del día, guía, tienda, premios, glosario, código de partida, cómo se juega, inicio del nivel 2, turno, resultado y final.

## 7. Versiones (consultadas el 23 de diciembre de 2026)

- **Vite 8.4.x.** Vite 8 salió el 12 de marzo de 2026 y usa Rolldown. Requiere Node 20.19+ o 22.12+; aquí hay Node 22.23.
- **Phaser 4.3.0**, del 10 de diciembre de 2026. Phaser 4 salió el 10 de abril de 2026 con un renderizador WebGL nuevo; la API es casi la misma de Phaser 3. La otra opción es Phaser 3.90, que es más estable en Canvas pero ya no es la línea principal.

## 8. Decisiones que necesito antes de la fase 1

1. **Base de la migración:** propongo partir de la V5.1 (rama `v5.1-preparacion`) y no de la V4 de `main`.
2. **Phaser 4 o Phaser 3.90:** recomiendo Phaser 4, con el renderizador actual como respaldo hasta probarlo en equipos de la universidad.
3. **TypeScript:** propongo que la fase 1 sea en JavaScript con módulos, para no cambiar el comportamiento, y empezar TypeScript en `core/` cuando las pruebas unitarias estén listas.
