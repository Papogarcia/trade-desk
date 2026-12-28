# Fase 1: Vite y módulos

Rama `migracion-fase1`, creada desde `migracion-fase0`. No hay commits ni push.

## Qué cambió

- **Vite 8.4** con módulos ES y `base: './'`. `index.html` quedó con el marcado y los estilos, y el juego se carga desde `src/main.js`. El script único de 3.339 líneas ahora son **54 módulos** en `src/`, organizados así:
  - `core/`: estado, guardado, códigos de partida, casos, reservas, reglas, economía, progreso, ánimo y día.
  - `data/`: productos, lecciones, glosario, eventos y las lecciones del nivel 2.
  - `i18n/`: textos en los dos idiomas.
  - `audio/` y `voice/`: efectos, música y voz.
  - `scene/`: escenas del canvas, retratos y objetos.
  - `ui/`: vistas, modales, guía, escritorio, tutorial y ayudas.
- **La separación se hizo con una herramienta** (`tools/migration/split.mjs`), no a mano. La herramienta analiza el código, mueve cada declaración a su módulo y escribe los `import` y `export`. Así el código de cada función es el mismo de la V5.1. A partir de ahora `src/` es la fuente: la herramienta no se vuelve a correr.
- **Las 46 variables que el juego reasigna** (`S`, `G`, `view`, el canvas, los temporizadores…) quedaron en un objeto compartido, `store` (`src/core/store.js`). Hace falta porque un módulo no puede reasignar una variable que importa de otro módulo. En el código se ven como `store.S`, `store.G`, etc.
- **`schemaVersion`** (`src/core/save/schema.js`):
  - Las partidas sin número de versión pasan a la versión 1 al cargarse, sin perder nada. La partida y el conjunto de ranuras quedan marcados.
  - Las partidas nuevas nacen con la versión 1.
  - Para cambios futuros hay una lista de migraciones (`MIGRATIONS`) que solo agregan o ajustan campos.
  - Una partida de una versión más nueva se deja intacta.
  - Los códigos de partida nuevos son `{v:3, schemaVersion, S}`. Siguen cargando los antiguos (`v:2`), y las versiones anteriores del juego pueden leer los nuevos.
- **La lista offline se genera en el build.** `dist/sw.js` sale de los archivos reales del build. Su versión es un hash del contenido, así que cambia sola cuando cambia cualquier archivo. El `sw.js` manual quedó guardado en `tools/migration/`.
- **El cálculo quedó separado de la pantalla** en los tres puntos donde se decide el dinero:
  - `gradeCase` calcula el resultado de un paquete del nivel 1.
  - `gradeBooking` calcula el resultado de una reserva del nivel 2.
  - `settleNight` aplica las cuentas de la noche y sus consecuencias.

  Ninguna de las tres dibuja, suena ni guarda. `decide`, `confirmBooking` y `applyBills` ahora las llaman y se encargan de la pantalla.
- **Los archivos estáticos** (íconos, fuentes y manifest) se movieron a `public/`.

## Qué no cambió

- La apariencia y el comportamiento: las capturas de la fase 1 coinciden con las de la fase 0. Las únicas diferencias son el instante de la animación: aviones, carros y el texto que se va escribiendo.
- Los casos: con la misma semilla salen idénticos a la línea base (36 casos, comparados número por número).
- La velocidad de dibujo de la escena: unos 28 ms por cuadro antes y después, medidos en este servidor sin tarjeta gráfica.

## Qué probé

**168 pruebas aprobadas** (6 omitidas a propósito porque no dependen del dispositivo), en 2 minutos 54 segundos, en escritorio y en celular (Pixel 7, táctil). Corren sobre el build, servido desde `/trade-desk/` como en GitHub Pages:

- Las 118 pruebas de la fase 0: partidas reales de 10 versiones, códigos de partida, casos de referencia, pagos, cierre del día y recorridos con mouse, teclado y táctil.
- `schemaVersion`: una partida publicada (V4) se guarda con versión 1 y conserva nombre, día, dinero, XP, lecciones e insignias. Cubre también el código de partida nuevo y los casos raros de la migración.
- Las funciones de cálculo no cambian la partida y dan el mismo resultado que el juego.
- El build de producción no trae el gancho de pruebas. El manifest y los íconos cargan desde la subcarpeta.
- **Sin internet:** después de la primera visita, se corta la red, se recarga y el juego abre y responde.
- Las 18 capturas por dispositivo, en `docs/fase1/capturas/`.
- El servidor de desarrollo (`npm run dev`) también carga sin errores.

## Peso del build

| | V5.1 (un archivo) | Fase 1 (`dist/`) |
|---|---|---|
| JavaScript y HTML | 544 KB (190 KB gzip) | 496 KB + 13 KB (172 KB + 5 KB gzip) |
| Total con fuentes e íconos | ~860 KB | 844 KB |

El build pesa un poco menos porque Vite minifica el código.

## Qué falta o queda pendiente

- **Las vistas siguen escribiendo HTML con `innerHTML`**, igual que antes; se mueven tal como están. Separarlas más no hace falta para la fase 2.
- **La lógica aún llama a la interfaz en otros puntos**, por ejemplo `addXP`, que muestra el confeti. Los tres cálculos de dinero ya son puros. Lo demás conviene ordenarlo cuando la fase 2 use el bus de eventos.
- **Movimiento reducido del sistema:** el juego sigue sin leer `prefers-reduced-motion`. No lo cambié porque la fase 1 no debía cambiar comportamiento. Propongo que, si el jugador nunca eligió una opción, el juego siga la del sistema.
- **TypeScript:** no empezó, como acordamos.
- **Archivos sueltos:** en la raíz del repositorio quedan siete fuentes duplicadas de una subida anterior. El juego no las usa; se pueden borrar cuando se publique.

## Cómo probarlo

En la carpeta del proyecto, con Node 22:

```bash
npm install
npm run dev        # abre http://localhost:5173 y juega
npm test           # corre todas las pruebas
npm run build      # genera dist/ para publicar
```
