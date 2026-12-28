# Trade Desk · guía para sesiones nuevas

Simulador académico en pixel art (estilo Papers, Please) de una **cadena de exportaciones en general** (no solo flores) para un estudiante de Comercio Internacional (Juan). Responder siempre en español.

## Leer primero
1. `docs/TOKENS.md`: reglas de modelos, agentes, lectura y pruebas (obligatorio).
2. `docs/AVANCE.md`: estado por etapa y **«Siguiente paso»**.
3. Solo cuando la tarea lo pida: `docs/MISION.md` (misión completa, secciones 0–11), `docs/VARA.md` (vara de calidad), `docs/RUBRICA.md` (41 preguntas), `docs/RUBRICA-ETAPAS.md` (preguntas por etapa), `docs/DECISIONES.md`, `docs/FALLAS.md`, fichas `docs/cadena/ETAPA-N-*.md`, informes `docs/evaluacion/` y `docs/sabotaje/`.

## Estructura
- `src/chain/stage0/`, `stage00/`, `desk0.js`, `desk00.js`, `tour0.js`, `view.js`: etapas 0 y 1 (originales) y el menú de la cadena.
- `src/chain/kit/`: kit común de las etapas 2–9 (`makeDesk` en `desk.js`, `makeStage` en `stage.js`, `teach.js` para el panel del profesor, `num.js`).
- Cada etapa N (2–9): `src/chain/stage0N/{data,cases,grade,lessons}.js` (lógica sin DOM) + `src/chain/st0N.js` (escritorio, apps, inducción, guía, cinemática) + escena en `src/chain/art/`.
- Registro: `src/chain/stages.js` (`STAGE_KITS`; `OPEN` = etapas abiertas a jugadores; en el build de pruebas se abren todas), `src/testing/hook.js` (`window.__td.s0N`), `src/chain/kit/teach.js` (`dN`), `src/voice/catalog.js` (frases para voces).
- Historia (niveles 1–2), economía, lecciones, insignias, tienda, glosario: `src/core`, `src/ui`, `src/data`. No romperlos.
- Pruebas: `tests/` (Playwright, proyectos `escritorio` y `celular`); por etapa `tests/chain/stage0N-logic.spec.mjs` y `stage0N-ui.spec.mjs`.

## Comandos
- `npm ci` (dependencias) · `npx playwright install chromium` si falta el navegador.
- `npm run build:test` (build con etapas en construcción abiertas) · `npm run build` (build de jugadores).
- `npx playwright test tests/chain/stage06-logic.spec.mjs --reporter=line` (una etapa) · `npx playwright test --reporter=line` (suite completa, ~13 min; solo al cerrar etapa).
- Servidor de desarrollo para capturas/agentes: `npx vite --port 5181 --strictPort --mode test`. Las pruebas usan el puerto 4173: nunca matar `tests/serve.mjs` ni correr dos suites a la vez.
- Voces: `npm run build:test && node tools/voice/build-manifest.mjs && python3 tools/voice/kokoro_generate.py --models <carpeta del modelo>` (ver AVANCE, «Lo que no está en git»).

## Prohibiciones
- Trabajar solo en la rama `cadena-exportadora`; nunca tocar `main`, desplegar, borrar trabajo ni gastar dinero. Commit y push solo de esa rama.
- No inventar datos: cada regla con fuente y fecha de consulta; lo no confirmado se quita o se marca «estimado del juego». Empresas ficticias, sin logos oficiales. Nunca decir «validado por expertos»: «pendiente de validación».
- Voces solo en inglés (Kokoro); español solo en cinemáticas. En modo español los correos van en español. Sin personaje del jugador en cinemáticas.
- No llamar servicios de voz desde el navegador ni exponer claves. No contratar ni gastar: mostrar opciones y esperar.
- Agentes: WebSearch sí, WebFetch nunca (se bloquea). Informes en archivos nuevos.
- No romper partidas guardadas (excluir `S.cheat`), niveles 1–2, economía, lecciones, insignias, tienda, glosario, tutorial ni códigos. ES y EN, offline/PWA, ratón/táctil/teclado, movimiento reducido, rutas relativas.
- No programar continuaciones automáticas sin preguntar a Juan.
- Broker/dispatcher bloqueado hasta que la amiga de Juan valide; no usar datos de su empresa.
