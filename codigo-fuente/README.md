# Trade Desk Simulator · V5.1

Juego educativo de pixel art, en el estilo de *Papers, Please*, para estudiantes de comercio internacional (español e inglés).

El informe de esta versión está en `docs/INFORME-V5.1.md`.

## Cómo publicarlo

`npm run build` deja en `dist/` el sitio listo para GitHub Pages: se copia tal cual (rutas relativas, funciona en una subcarpeta como `/trade-desk/`). El `index.html` de la raíz del código fuente **no** es el que se publica: es la entrada de Vite.

## Cómo trabajar con el código

Se necesita Node 20.19+ o 22.12+.

```bash
npm install          # una vez
npm run dev          # servidor de desarrollo en http://localhost:5173
npm run build        # build de producción en dist/ (incluye sw.js con la lista offline)
npm run preview      # sirve dist/ para probarlo
npm test             # todas las pruebas: escritorio y celular, build de producción en subcarpeta y sin internet
npm run shots        # capturas de las pantallas principales en docs/fase1/capturas/
```

`dist/` se puede publicar tal cual en cualquier carpeta (por ejemplo, GitHub Pages en `/trade-desk/`), porque usa rutas relativas.

## Organización

| Carpeta | Contenido |
|---|---|
| `src/core/` | Lógica: estado compartido (`store.js`), guardado y `schemaVersion` (`state.js`, `save/`), códigos de partida, generador de casos, reservas del nivel 2, reglas y calificación, economía, progreso, ánimo de Juan |
| `src/data/` | Productos, lecciones, glosario, eventos y lecciones del nivel 2 |
| `src/i18n/` | `L()` y el idioma activo |
| `src/audio/`, `src/voice/` | Efectos, música y ambiente (Web Audio) y las voces en inglés grabadas con Kokoro (`public/voice/`) |
| `src/scene/` | Escenas del canvas: aeropuerto, caseta, sala de control, retratos y objetos |
| `src/cinematics/` | Reproductor de cinemáticas, escenas (`scenes.js`) y su arte: personajes y escenarios (`art/`) |
| `src/phaser/` | Escena en Phaser 4 (carga diferida, con el dibujo anterior como respaldo) |
| `src/ui/` | Vistas HTML, menús, modales, guía, escritorio, tutorial, recorrido de menús, despacho en vivo y ayudas |
| `profesor.html` | Panel del profesor (datos de ejemplo) |
| `src/main.js` | Arranque |
| `src/testing/hook.js` | Gancho para las pruebas. Solo entra en `npm run build:test`. |
| `public/` | Íconos, fuentes y manifest, que se copian sin cambios |
| `tests/` | Pruebas automáticas (línea base, migración, Phaser, cinemáticas, sonido, voces, panel y demo) y partidas reales de versiones anteriores |
| `tools/voice/` | Scripts para armar el manifiesto de voces y grabarlas con Kokoro |
| `tools/migration/` | Herramienta que separó el archivo único en módulos (fase 1) y el `sw.js` manual anterior |

La V5.1 en un solo archivo sigue en la historia de Git (rama `v5.1-preparacion`).
