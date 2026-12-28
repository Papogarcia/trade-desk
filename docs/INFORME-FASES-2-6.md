# Fases 2 a 6: informe

Rama `migracion-fases-2-6`, creada desde `migracion-fase1`. No hay commits ni push.

**Pruebas: 227 aprobadas** (23 omitidas a propósito porque no dependen del dispositivo), en escritorio y en celular, sobre el build servido desde `/trade-desk/`. Duración: 6 minutos.

## Fase 2: Phaser

- Phaser 4.3 se carga **de forma diferida**, 300 ms después del primer dibujo, para no demorar el arranque. Toma el ciclo de dibujo solo si hay WebGL.
- **Se pausa** cuando la escena no se ve: pantallas sin escena, pestaña oculta. Vuelve al regresar.
- **Nativo en Phaser:** la lluvia (partículas que siguen el clima de la escena), las salpicaduras, los rayos con destello de cámara y la sacudida al sellar.
- **Lo que sigue dibujando el código original** (sobre un canvas que Phaser usa como textura): edificios, aviones, vehículos, personas y la caseta. Así no se perdió ningún detalle. Por eso **el renderizador anterior no se retiró**: el plan dice retirarlo solo cuando el nuevo haga todo lo que hacía. Además es el respaldo cuando no hay WebGL (computadores viejos) o con `?renderer=classic`.
- Phaser y la lógica se comunican por un bus de eventos (`src/core/events.js`): caso decidido, evento de escena, cambio de pantalla. No hay estado duplicado.
- Probado: Phaser toma la escena, se pausa y despierta, los turnos de los niveles 1 y 2 se juegan igual, `?renderer=classic` funciona y sin WebGL cae al original sin errores.

## Fase 3: cinemáticas

- **Reproductor basado en datos** (`src/cinematics/`): fondo (el aeropuerto vivo u otros escenarios dibujados), cámara (zoom y desplazamiento), personajes que entran y se mueven, expresiones, diálogos, transiciones, música y efectos.
- **Escenas:**
  - Introducción en 7 tomas, con el mismo texto de la historia anterior: el aeropuerto de noche con un avión despegando, la familia con las cuentas, el certificado de inglés, Juan, la caseta y el primer turno.
  - Ascenso al nivel 2.
  - Eventos familiares: alguien se enferma, una pérdida, aviso de arriendo y salida en familia (esta solo la primera vez).
  - Los tres finales: buen final, desalojo y soledad.
- Se puede **saltar** (botón o Esc), **avanzar a mano** (toque, clic, Enter, espacio o →) o en **automático**.
- Las frases de Juan van en inglés, con **subtítulo en español**.
- **Movimiento reducido:** cortes directos, sin cámara, sin desplazamientos y con el texto completo de una vez.
- En celular los personajes se reducen y quedan siempre encima del cuadro de texto.
- Capturas en `docs/fase3/capturas/`. Esta vez no paré para que aprobaras el estilo, porque pediste terminar todo. **Si no te convence el estilo, se ajusta sin tocar la lógica**, porque las escenas son datos.

## Fase 4: sonido y música

- **Efectos nuevos con variación** en cada uso (tono, volumen, brillo y tiempos): sello, papel, teléfono (timbre doble), avión, acierto (tres figuras distintas), error y moneda.
- **Lluvia** con volumen que sigue al clima de la escena. **Ambiente de la caseta**: murmullo, zumbido del aeropuerto y, de vez en cuando, un aviso por altavoz, un montacargas o un avión a lo lejos.
- **Música por momento**, con fundido cruzado de unos 2,5 segundos:
  - menú: marcha;
  - turno: lofi;
  - último minuto del turno: estilo nuevo «tenso»;
  - noche y fin del día: estilo nuevo «noche»;
  - buen final: cumbia;
  - mal final: estilo nuevo «triste».

  La radio comprada sigue mandando con su emisora.
- **La música baja** mientras habla un personaje.
- **Todo es audio original sintetizado en código.** Detalle en `CREDITS.md`.
- **Corrección de paso:** ahora el audio se enciende solo con el primer toque, como exigen los navegadores.

## Fase 5: voces

- **Voz propia y constante por personaje:** Juan, entrevistadora, aerolínea, exportador y narrador. Se elige la mejor voz en inglés del dispositivo según el perfil (Juan: masculina, cálida y clara) y queda guardada para las próximas sesiones.
- **Audio neuronal pregenerado** si existe; si no, la voz del dispositivo como respaldo. El navegador nunca llama a un servicio de voz.
- **Manifiesto:** 125 frases fijas en 16 paquetes (`public/voice/manifest.json`). Script para armarlo y script que genera solo lo nuevo o lo modificado (`tools/voice/`). Por defecto no gasta nada.
- **Panel de escucha:** resalta la frase que suena, repite todo o una frase (tocándola), velocidad normal o lenta, y detener.
- **Pronunciación:** AWB, DEX, HS, Incoterms, cantidades, dólares y centavos, pesos colombianos, temperaturas (2–4 °C se lee «2 to 4 degrees Celsius»), medidas y kilos.
- **Descarga por paquete** para usar sin conexión, en la ventana de Volumen. Muestra cuáles ya están disponibles.
- **Comparación de proveedores** en `docs/fase5/VOCES-PROVEEDORES.md`. **Esperando tu decisión.**

## Fase 6: demo para la universidad

- **Panel del profesor** (`profesor.html`, página aparte), marcado como «DATOS DE EJEMPLO», con 18 estudiantes ficticios. Muestra:
  - progreso, precisión, lecciones, turnos, minutos y errores frecuentes de la clase y de cada estudiante;
  - detalle con la precisión por día;
  - puntaje sugerido con pesos ajustables (60/20/20 por defecto);
  - exportación a CSV genérico;
  - exclusión de las partidas con `S.cheat`;
  - español e inglés.
- Se puede **agregar una partida real pegando su código**: se calcula en el navegador y no se envía a ningún lado.
- **El juego ahora registra** cada decisión, los aciertos, los errores por tipo y el tiempo de juego. Las partidas anteriores no tienen esos datos y el panel las marca con «*».
- **Modo demostración de unos 5 minutos:** introducción, caseta, mesa de logística, noche en casa y panel. Se abre desde el título o con `?demo=1`, y usa una partida temporal que no se guarda.
- **Interfaces preparadas, sin implementar:** `Result` y `ProgressStore`, adaptador local (modo invitado), plantilla de Supabase, nota LTI 1.3 AGS (`PendingManual`), y tablas y reglas RLS propuestas en `docs/fase6/PLATAFORMA.md`.

## Peso del build (`dist/`, 2,5 MB en total)

| Archivo | Tamaño | Comprimido |
|---|---|---|
| Juego (`main-*.js`) | 532 KB | 189 KB |
| Phaser (`game-*.js`, carga diferida) | 1,5 MB | 408 KB |
| Panel del profesor | 16 KB | 6 KB |
| Fuentes e íconos | 320 KB | — |

## Cómo probarlo

```bash
npm install
npm run dev            # juego: http://localhost:5173 · panel: http://localhost:5173/profesor.html · demo: ?demo=1
npm test               # todas las pruebas
npm run build          # dist/ para publicar
```
