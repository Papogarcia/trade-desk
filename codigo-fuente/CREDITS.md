# Créditos y licencias

## Audio
| Qué | Origen | Licencia |
|---|---|---|
| Todos los efectos: sellos, papeles, teléfono, aviones, lluvia, ambiente de la caseta, aciertos, errores, campanas | Sintetizados en tiempo real con Web Audio por el propio juego (`src/audio/audio.js`, `src/audio/sfx.js`). No se usa ningún archivo de audio. | Original del proyecto |
| Música: estilos lofi, cumbia, marcha, tenso (último minuto), noche y triste | Compuesta y sintetizada en código por el juego (`src/audio/audio.js`). La melodía de la marcha es original. | Original del proyecto |
| Voces en inglés grabadas (208 frases) | Kokoro-82M con kokoro-onnx, generadas en el computador de quien mantiene el juego (ver «Voces de los personajes»). Cada audio queda registrado con su proveedor y su voz en `public/voice/manifest.json`. | Apache 2.0 (modelo) y MIT (kokoro-onnx) |
| Voz para cifras de cada caso (opcional) | Voz del sistema operativo de cada dispositivo (`speechSynthesis`), solo si el jugador la activa. El juego no distribuye esos audios. | Sujeta a los términos del sistema de cada usuario |

## Imágenes
| Qué | Origen | Licencia |
|---|---|---|
| Pixel art: personajes, retratos, objetos, escenas del aeropuerto, la caseta y la sala de control | Dibujado en código por el proyecto (`src/scene/`) | Original del proyecto |
| Cinemáticas: cuerpos de los personajes, escenarios, la plataforma del aeropuerto y el despacho de Juan | Dibujado en código por el proyecto (`src/cinematics/art/`) | Original del proyecto |

## Fuentes
| Fuente | Licencia |
|---|---|
| Pixelify Sans | SIL Open Font License 1.1 |
| Inter | SIL Open Font License 1.1 |
| IBM Plex Mono | SIL Open Font License 1.1 |
| Jersey 20 (títulos de los días) | SIL Open Font License 1.1 (`public/fonts/jersey-20-LICENSE.txt`) |

## Código de terceros incluido en el juego
| Biblioteca | Uso | Licencia |
|---|---|---|
| Phaser 4.3 | Escena del aeropuerto y de la caseta (se carga de forma diferida) | MIT |

## Herramientas de desarrollo (no se distribuyen con el juego)
Vite (MIT), Playwright (Apache 2.0), Babel parser y traverse (MIT), magic-string (MIT).

## Voces de los personajes
- Las frases en inglés están grabadas con **Kokoro-82M** (hexgrad), modelo de voz abierto con licencia Apache 2.0,
  usando **kokoro-onnx** (licencia MIT). Voces: `am_michael` (Juan), `af_heart` (entrevistadora), `bf_emma`
  (agente de la aerolínea), `bm_george` (exportador), `af_bella` (narradora).
- Se generan en el computador de quien mantiene el juego con `tools/voice/kokoro_generate.py`; el juego
  reproduce los MP3 de `public/voice/`. No hay claves, servicios en la nube ni costos.
- Las frases que cambian en cada caso (cifras, nombres, vuelos) no pueden grabarse antes. El botón Escuchar las
  genera **en el propio navegador** con el mismo modelo y la misma voz (`src/voice/neural.js`):
  - modelo `public/voice/kokoro/kokoro-82m-int8.onnx` (Kokoro-82M cuantizado, Apache 2.0) y las cinco voces;
  - **onnxruntime-web** (Microsoft, MIT) para ejecutar el modelo;
  - **phonemizer** (Apache 2.0), que incluye **eSpeak NG** compilado a WebAssembly. eSpeak NG tiene licencia
    **GPL-3.0**: su código fuente está en https://github.com/espeak-ng/espeak-ng y el del paquete en
    https://github.com/xenova/phonemizer.
  - Se descargan solo la primera vez que se escucha una de esas frases (unos 108 MB) y quedan guardados en el
    navegador; no se incluyen en la descarga inicial del juego. Si no se pueden cargar, se usa la voz del
    dispositivo como último respaldo.
