# Trade Desk V5.1: informe de la versión

23 de diciembre de 2026 · Luis Hernán García Orozco

## Resumen

La V5.1 de Trade Desk está lista para volver a pruebas: conserva el juego que los testers conocen, con sus reglas y cifras, y lo rehace por dentro y por fuera. Pasó **247 pruebas automáticas** en computador y en celular, y una revisión final del sitio tal como quedará en GitHub Pages.

Lo que cambió, en cuatro frases:

- **Por dentro:** el juego dejó de ser un solo archivo de 3.485 líneas y ahora es un proyecto ordenado en 86 módulos, con guardado versionado, uso sin internet automático y pruebas que cuidan que nada se rompa.
- **Lo que se ve:** cinemáticas nuevas con personajes de cuerpo completo, escenarios con profundidad y animación, tema claro y oscuro, y el despacho de Juan y la caseta con vida.
- **Lo que se oye:** música por momento, efectos que varían, ambiente y lluvia con volumen propio, y las frases de Juan grabadas con voces neuronales en inglés nativo.
- **Para enseñar:** una partida nueva hace el tutorial completo sin pausas, cada menú se explica dentro del juego, y hay un panel del profesor y un modo demostración de 5 minutos.

Este informe resume el trabajo; no reemplaza la validación de los expertos. La V4 sigue en validación y la V5.1 no ha sido evaluada por ellos todavía.

## Punto de partida y alcance

El informe compara la versión que está publicada en GitHub, que es la que conocen los testers y los expertos, con la V5.1 que se entrega ahora. En el medio hubo una V5.1 preparada que nunca se publicó y que sirvió de base.

| Versión | Dónde está | Cómo está hecha | Qué traía |
| --- | --- | --- | --- |
| V4 | GitHub, rama `main` (publicada) | Un archivo `index.html` de 2.673 líneas | Niveles 1 y 2, economía, lecciones, insignias, tienda, glosario, tutorial y códigos secretos |
| V5.1 preparada | Rama `v5.1-preparacion` (sin publicar) | El mismo archivo, ya con 3.485 líneas | Escenas de los niveles 1 y 2 en alta resolución, escena exterior con clima y ciclo de día y noche, camión refrigerado, tráfico y charcos; corrección del peso cobrable en formato colombiano y primer día del nivel 2 sin multas |
| **V5.1 (esta entrega)** | Rama `migracion-fases-2-6` y el zip adjunto | Proyecto con código fuente en 86 módulos que se compila con Vite | Todo lo anterior, más lo que describe este informe |

Las **reglas del juego y las cifras no cambiaron**: pagos, multas, cuentas, peso cobrable y generación de casos son los mismos. Las pruebas lo comprueban comparando 36 casos generados con semilla, número por número, contra la versión anterior. Así la V5.1 sigue siendo comparable con la V4 para la investigación.

## Cómo está construido ahora

El juego pasó de un solo archivo a un proyecto organizado, para poder seguir creciendo (los niveles de la cadena exportadora) sin romper lo que ya funciona. El jugador no nota este cambio, salvo en que todo carga y responde igual o mejor.

| Antes (V4 y V5.1 preparada) | Ahora (V5.1) | Para qué sirve |
| --- | --- | --- |
| Un `index.html` con todo el código | 86 módulos en `src/`, compilados con Vite 8 | Cada parte se encuentra, se cambia y se prueba por separado |
| Lógica, pantalla y sonido mezclados | La lógica (`core/`) no depende de la pantalla ni de Phaser; se comunican por un bus de eventos | Las reglas se prueban solas y la pantalla puede cambiar sin tocarlas |
| Cálculos del dinero dentro de los botones | Tres funciones puras: `gradeCase` (nivel 1), `gradeBooking` (nivel 2) y `settleNight` (cuentas de la noche) | Los pagos son exactos y verificables |
| Escena dibujada solo con Canvas 2D | Phaser 4.3 para la escena, cargado después del primer dibujo, con el dibujo anterior como respaldo si no hay WebGL | Lluvia, salpicaduras y rayos con más calidad, sin dejar por fuera computadores viejos |
| Partidas guardadas sin número de versión | `schemaVersion` con migraciones que solo agregan datos | Las partidas viejas siguen cargando en esta y en las próximas versiones |
| Lista offline escrita a mano en `sw.js` | La lista se genera sola en cada compilación y cambia de versión cuando cambia cualquier archivo | Funciona sin internet y los celulares reciben la versión nueva con un aviso para actualizar |
| Sin pruebas | 14 archivos de pruebas automáticas en computador y en celular | Cada cambio se comprueba en minutos |

La separación en módulos se hizo con una herramienta propia (`tools/migration/split.mjs`), no a mano, para que el código de cada función quedara igual al de la V5.1 preparada.

## Lo que ve el jugador

La historia que antes eran seis viñetas de texto ahora son cinemáticas animadas, con personajes de cuerpo completo y escenarios con profundidad. El estilo pixel art y la paleta se mantienen.

**Cinemáticas.** Hay 9 escenas: la introducción (9 tomas), el ascenso al nivel 2, los eventos familiares (enfermedad, pérdida, aviso de arriendo, salida en familia) y los tres finales. Cada una:

- se puede saltar, avanzar a mano (toque, clic, Enter, espacio o →) o ver en automático;
- da tiempo para leer: el texto se escribe a un ritmo cómodo y la toma espera a que termine la voz;
- pasa de una toma a otra con un fundido suave, sin sacudidas;
- respeta la coherencia del mundo: las calles no se mueven y los aviones solo avanzan hacia adelante al despegar.

**Personajes.** Juan y la familia usan exactamente sus retratos originales como cabeza, con parpadeo y boca que habla. Los cuerpos se dibujan por filas de pixeles, como un cuerpo real:

- hombros que salen del torso sin corte, brazos con codo y muñeca, y manos con dedos que se cierran en puño, señalan o saludan;
- pecho con luz y sombra, cintura y pliegues de la ropa;
- piernas con muslo, rodilla y pantorrilla, y pantalón que se une en la cadera;
- respiran, gesticulan al hablar y de vez en cuando cierran la mano.

No hay personaje para el jugador: la cámara es su mirada.

**Escenarios.** La casa, el despacho de Juan, la caseta, el escritorio del sueño, la calle con lluvia, el examen y la sala de logística son cuartos en perspectiva, con sombras, lámparas, objetos y libros detallados. Por las ventanas se ve la plataforma del aeropuerto al atardecer:

- un avión que despega cada pocos segundos;
- un carguero con la nariz abierta y un cargador que sube pallets;
- un tractor con carretas, reflectores y un señalero con varitas iluminadas.

**La caseta.** En el mostrador hay una almohadilla de tinta con los sellos verde y rojo. El verde baja cada tanto sobre una hoja y deja su marca. «APPROVED» y «REJECTED» aparecen como hojas selladas.

**El despacho de Juan (repaso y entrevista).** Ahora es una escena en vivo detrás de Juan:

- la ventana a la plataforma animada, con persianas y polvo en la luz;
- la bandera de Colombia ondeando, el diploma de Incoterms y la foto del equipo;
- un reloj con la hora real del jugador;
- una biblioteca con carpetas AWB, DEX, INV y PL, un trofeo, un globo que gira y un avión a escala;
- el mapa de rutas con aviones en movimiento, una cafetera echando humo y una planta.

**Tema claro y oscuro.** El jugador elige oscuro, claro o automático (sigue al sistema). Los dos se revisaron para que los textos se lean bien: el claro usa un blanco crema y el título del menú tiene contorno para no perderse. Los títulos de los días usan una fuente pixel más fina (Jersey 20), más clara de leer.

**Presentación de Juan.** Se dejó general a propósito: «gerente de exportaciones en El Dorado Cargo», sin atarlo a las flores, porque el juego sumará más productos.

## Menús, configuración, teclado y accesibilidad

Los menús se reorganizaron para que sean más intuitivos y menos cargados: cada opción tiene ícono, nombre y una línea que explica para qué sirve.

- **Menú principal por categorías:** Jugar, Tutorial (cómo se juega, ver la historia, demostración), Configuración y Más (créditos, panel del profesor, atajos de teclado).
- **Configuración agrupada:** una lista corta con el valor actual de cada cosa. Cada una abre su propia página: Idioma, Tema, Animación y Audio y voces.
- **Barra del juego:** íconos claros con nombre (Escritorio, Guía, Tienda, Premios, Palabras, Guardar), un botón de ayuda y el engranaje de configuración. El texto siempre cabe dentro de los botones, en español y en inglés.
- **Ventanas que se cierran bien:** al cambiar de pantalla no quedan ventanas abiertas, y Esc cierra la de arriba.
- **Atajos de teclado:** Esc (volver o cerrar), ? (ayuda), 1 a 6 (pestañas del juego), M (música) y V (volumen). Todo se puede usar con mouse, toque o teclado.
- **Accesibilidad:** modo calmado (sin animaciones ni sacudidas, cortes directos en las cinemáticas), contraste revisado en los dos temas, foco visible y textos que no se cortan.

## Sonido, música y voces

Todo el sonido y la música siguen siendo originales, sintetizados en código; lo nuevo es que cambian según el momento y que cada cosa tiene su volumen. Las frases de Juan en inglés ahora suenan con voz neuronal nativa.

**Efectos y ambiente.** El sello, el papel, el teléfono, el avión, los aciertos, los errores y la moneda varían un poco en cada uso, para no sonar repetidos. La caseta tiene ambiente propio: murmullo, zumbido del aeropuerto y, de vez en cuando, un aviso por altavoz o un avión lejano. La lluvia sigue al clima de la escena.

**Música por momento,** con fundido cruzado: marcha en el menú, lofi en el turno, una pieza tensa en el último minuto, otra de noche, cumbia en el buen final y una triste en el mal final. La música baja sola mientras habla un personaje y un poco durante las cinemáticas.

**Lluvia en las cinemáticas.** Si en el juego está lloviendo y empieza una cinemática, esa lluvia no se oye. Solo suena la lluvia de la toma misma (fuerte en la calle, suave por la ventana de la casa), y más baja, para que se entienda el diálogo.

**Volúmenes separados:** general, música, efectos, ambiente (lluvia y aeropuerto) y voces, en Configuración y en la ventana de volumen del juego. Para no oír música basta con bajar su barra a cero.

**Voces en inglés.** Las 179 frases fijas de Juan (lecciones, preguntas, entrevistas, repaso, glosario y cinemáticas) están grabadas con Kokoro-82M, un modelo de voz abierto y gratuito, en inglés nativo:

- cada personaje tiene su voz: Juan (`am_michael`), la entrevistadora, la agente de la aerolínea, el exportador y la narradora;
- se generan en el computador de quien mantiene el juego; el navegador solo reproduce los MP3, sin claves, servicios en la nube ni costos;
- se leen completas, incluido el saludo con el nombre del jugador («Welcome, analyst»);
- el botón Escuchar funciona siempre, aunque el sonido general esté apagado;
- las siglas y cifras (AWB, DEX, HS, Incoterms, dólares, temperaturas) se pronuncian bien.

Las frases con cifras que cambian en cada caso no tienen audio grabado. Para esas, el jugador puede activar la voz del dispositivo en «Más opciones de voz».

## Partida nueva y tutorial completo

Un jugador nuevo ahora hace todo el tutorial de corrido, sin quedarse quieto en el escritorio entre pasos:

1. Escribe su nombre y elige su familia (opcional).
2. Ve la cinemática de introducción: el aeropuerto, la familia y las cuentas, el sueño del certificado de inglés, Juan y la caseta.
3. Pasa directo al repaso con Juan en su despacho: los seis temas seguidos.
4. Presenta la entrevista.
5. Al aprobarla empieza el primer día, con el paquete guiado de práctica.
6. Al volver al escritorio después del primer día, un recorrido resalta cada pestaña (Escritorio, Guía, Tienda, Premios, Palabras y Guardar) y explica para qué sirve, con su tecla de atajo.

Quien marca «Ya he jugado antes» se salta la historia y entra directo al escritorio, como antes.

El botón de ayuda (?) de la barra explica la pantalla en la que está el jugador y puede repetir el recorrido cuando quiera.

## Panel del profesor y modo demostración

Para presentar el juego en la universidad hay ahora un panel del profesor y una demostración guiada. Los dos funcionan sin servidor: nada se envía a ningún lado.

**Panel del profesor** (`profesor.html`, se abre desde Más):

- viene marcado como «DATOS DE EJEMPLO», con 18 estudiantes ficticios;
- muestra progreso, precisión, lecciones, turnos, minutos y errores frecuentes, de la clase y de cada estudiante, con la precisión por día;
- calcula un puntaje sugerido con pesos ajustables (60/20/20 por defecto) y exporta a CSV;
- permite agregar una partida real pegando su código; el cálculo se hace en el navegador;
- excluye las partidas que usaron códigos secretos;
- tiene un diseño sobrio, con fuentes legibles en lugar de pixel art, y está en español e inglés.

Para alimentarlo, el juego ahora registra cada decisión, los aciertos, los errores por tipo y el tiempo de juego. Las partidas anteriores no tienen esos datos y el panel las marca con un asterisco.

**Modo demostración** de unos 5 minutos (desde el Tutorial o con `?demo=1`): introducción, caseta, mesa de logística, noche en casa y panel. Usa una partida temporal que no se guarda.

La conexión con una plataforma real (Supabase, o la nota en el LMS por LTI 1.3) quedó diseñada en `docs/fase6/PLATAFORMA.md`, pero no implementada.

## Partidas guardadas, uso sin internet y publicación

Nadie pierde su partida al pasar a la V5.1, y el juego sigue funcionando sin internet después de la primera visita.

- **Partidas guardadas:** se probaron partidas reales creadas con 10 versiones anteriores del juego, los códigos de partida viejos y la clave de guardado más antigua. Todas cargan y se puede seguir jugando. Las partidas pasan solas a la versión 1 del esquema sin perder nada, y las versiones viejas del juego pueden leer los códigos nuevos.
- **Sin internet:** después de la primera visita se corta la red, se recarga y el juego abre y responde. Los audios de voz se descargan por paquete cuando se necesitan y quedan guardados.
- **Actualizaciones:** cuando haya una versión nueva, el juego muestra «Hay una versión nueva del juego» con un botón para actualizar.
- **Publicación:** el sitio usa rutas relativas y funciona en una subcarpeta, como `/trade-desk/` en GitHub Pages.

| Parte del sitio | Tamaño | Comprimido | Cuándo se descarga |
| --- | --- | --- | --- |
| Juego (`main-*.js`) | 631 KB | 224 KB | Al abrir |
| Phaser (`game-*.js`) | 1,55 MB | 410 KB | Después del primer dibujo, sin demorar el arranque |
| Voces (179 MP3) | 3,8 MB | — | Por paquete, cuando se usan |
| Fuentes e íconos | 0,2 MB | — | Al abrir |
| **Total del sitio** | **6,3 MB, 203 archivos** |  |  |

En la revisión final, el sitio abrió en aproximadamente 1 segundo, medido en el servidor de pruebas.

## Calidad: cómo se probó

La V5.1 pasó **247 pruebas automáticas** en 7 minutos, en un computador (1366 × 900) y en un celular simulado (Pixel 7, táctil), sobre el sitio compilado y servido desde una subcarpeta como en GitHub Pages. Otras 27 corren solo en computador a propósito, porque no dependen de la pantalla.

| Qué se prueba | Cómo |
| --- | --- |
| Reglas y cifras | 36 casos con semilla comparados número por número; pagos, multas, cuentas, hambre, enfermedad y desalojo |
| Partidas guardadas | Partidas reales de 10 versiones, códigos viejos y nuevos, migración del esquema |
| Recorridos reales | Paquete guiado del día 1 y una reserva completa del nivel 2, con mouse, teclado y toque |
| Escena y Phaser | Que Phaser tome la escena, se pause al no verse, y que sin WebGL caiga al dibujo anterior |
| Cinemáticas | Las 9 escenas completas con teclado, saltar, tocar, subtítulos, movimiento reducido y partida nueva → historia → repaso |
| Menús | Categorías, configuración agrupada, temas, atajos, ventanas que se cierran y el recorrido de menús |
| Sonido y voces | Efectos, música, volúmenes, ducking, y que cada frase de Juan tenga su audio |
| Profesor y demo | Panel con datos de ejemplo, exclusión de trampas, CSV y la demostración completa |
| Publicación | Sin internet, en subcarpeta, y que el gancho de pruebas no esté en el sitio final |

**Revisión final del sitio** tal como irá a GitHub, en computador y en celular:

- partida nueva → cinemática → despacho de Juan, panel del profesor y modo demostración abren sin errores;
- ningún archivo falta: los 179 audios del manifiesto existen;
- el sitio no incluye el gancho de pruebas ni claves;
- las dependencias no tienen vulnerabilidades conocidas (`npm audit`: 0).

Las pruebas corren en Chromium, el motor de Chrome, Edge y Android. No se pudo probar en Safari (iPhone) ni en Firefox desde este entorno.

## Herramientas, licencias y costos

La V5.1 no generó costos: todo lo que usa es gratuito y de licencia abierta, y no depende de servicios pagos ni de claves.

| Herramienta | Para qué | Licencia | Va dentro del juego |
| --- | --- | --- | --- |
| Phaser 4.3 | Escena del aeropuerto y de la caseta | MIT | Sí |
| Kokoro-82M con kokoro-onnx | Grabar las voces en inglés | Apache 2.0 y MIT | Solo los MP3 que produce |
| Pixelify Sans, Inter, IBM Plex Mono, Jersey 20 | Fuentes | SIL Open Font License 1.1 | Sí |
| Vite 8 | Compilar el proyecto | MIT | No |
| Playwright | Pruebas automáticas | Apache 2.0 | No |
| Babel y magic-string | Herramienta que separó el archivo en módulos | MIT | No |

El pixel art, los escenarios, los efectos de sonido y la música son originales del proyecto, dibujados y sintetizados en código. El detalle está en `CREDITS.md`.

## Pendientes y recomendaciones

La versión está lista para volver a pruebas. Estos puntos no la frenan, pero conviene decidirlos o revisarlos.

**Antes de entregar a los testers**

- [ ] **Decidir dónde se publica.** Si la V5.1 reemplaza la raíz de `main`, los expertos que validan la V4 pasarían a ver la V5.1. Opción: publicarla en una subcarpeta, por ejemplo `/trade-desk/v5.1/`, para que los testers la prueben mientras la V4 sigue igual para los expertos.
- [ ] **Avisar a quien ya abrió el juego:** la V4 no avisa cuando hay versión nueva, así que verá la versión anterior una vez más. Basta con cerrar y volver a abrir el juego. Desde la V5.1 el aviso aparece solo.
- [ ] **Probar en iPhone (Safari) y en Firefox**, que no se pudieron probar en este entorno, y en los computadores de la universidad (si no tienen WebGL, el juego usa el dibujo anterior).

**Para las próximas versiones**

- **Movimiento reducido del sistema:** que el juego siga la preferencia del dispositivo cuando el jugador no haya elegido una opción.
- **Productos:** las lecciones, los casos y los códigos HS siguen centrados en flores. Al sumar productos conviene que cada uno sea un dato (código HS, temperatura, empaque, documentos) para no reescribir las reglas.
- **Panel del profesor con datos reales:** hoy usa datos de ejemplo y códigos pegados a mano; la conexión con una base de datos o con el LMS está diseñada pero no construida.
- **Voces para las cifras de cada caso:** hoy usan la voz del dispositivo si el jugador la activa.
- **Peso:** Phaser es la parte más pesada (410 KB comprimido). Se carga sin demorar el arranque; se puede revisar si algún nivel futuro lo necesita menos.
- **Orden del repositorio:** en la raíz de GitHub hay siete fuentes duplicadas de una subida anterior que el juego no usa y se pueden borrar.
- **Investigación:** cuando llegue el consolidado de los expertos sobre la V4, preparar la V5.2 con sus ajustes y calcular I-CVI y S-CVI.

## Próximos pasos: la cadena exportadora completa

Después de esta ronda de pruebas, el trabajo sigue con los niveles que completan la cadena de exportación, uno por uno. La V5.1 deja la base lista para eso: cada nivel nuevo se suma como módulos, lecciones y escenas sin tocar las reglas de los anteriores, y las pruebas cuidan que lo existente siga igual.

| Nivel | Rol en el juego | Estado |
| --- | --- | --- |
| Nivel 0 | Por definir | Por diseñar |
| Nivel 1 | Analista documental (caseta: revisar y sellar paquetes) | Listo |
| Nivel 2 | Coordinador de logística (reservas de vuelo, camiones y espacio) | Listo |
| Nivel 3 | Ventas de exportación | Anunciado en el juego como «Próximamente» |
| Nivel 4 | Aduanas y cumplimiento | Anunciado en el juego como «Próximamente» |

Para cada nivel nuevo conviene definir antes: qué parte de la cadena enseña, qué decide el jugador, qué documentos o datos usa y cómo se califica.
