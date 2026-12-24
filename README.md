# Trade Desk Simulator · V5.1

Juego educativo de pixel art, en el estilo de *Papers, Please*, para estudiantes de comercio internacional (español e inglés).

**Jugar:** https://papogarcia.github.io/trade-desk/ · **Panel del profesor:** https://papogarcia.github.io/trade-desk/profesor.html · **Demostración:** https://papogarcia.github.io/trade-desk/?demo=1

## Organización del repositorio

| Carpeta | Qué es |
| --- | --- |
| Raíz (`index.html`, `assets/`, `fonts/`, `voice/`, `sw.js`…) | El juego compilado que publica GitHub Pages. No se edita a mano: sale de `codigo-fuente/` con `npm run build`. |
| `codigo-fuente/` | El proyecto completo: código (`src/`), pruebas, herramientas de voces y documentos. Ver `codigo-fuente/README.md`. |

El informe de esta versión está en `codigo-fuente/docs/INFORME-V5.1.md`.

## Publicar una versión nueva

Dentro de `codigo-fuente/`, con Node 20.19+ o 22.12+:

```bash
npm install
npm test         # todas las pruebas
npm run build    # genera dist/
```

Luego se reemplaza el contenido de la raíz (todo menos `codigo-fuente/`, `README.md` y `.nojekyll`) por el contenido de `dist/`.
