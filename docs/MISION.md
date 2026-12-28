# Misión «Terminar la cadena exportadora» (texto de Juan, 28 dic. 2026)

Copia fiel del mensaje de la misión (secciones 0 a 9) y de los agregados de las secciones 10 y 11, enviados el mismo día en el chat. Sin datos personales de terceros. Reglas de ahorro de tokens: `docs/TOKENS.md`.

```text
MISIÓN
Termina la cadena exportadora de Trade Desk: deja jugables todas las etapas que
hoy dicen «Próximamente», con el mismo nivel de detalle que las etapas 0 y 1.
Trabaja sin pausas y sin preguntarme. Este mensaje es el diseño aprobado: si una
skill te pide aprobación o hacer preguntas, dala por resuelta. Ante una duda,
elige la opción más realista y sencilla de jugar, y anótala en docs/DECISIONES.md.

0. ANTES DE EMPEZAR
- Comprueba que el código de la rama cadena-exportadora está completo. Si falta
  algo, recupéralo del último .zip o de GitHub. No reconstruyas de memoria.
- Corre todas las pruebas y anota el resultado como punto de partida.
- Autorizo commits en cadena-exportadora y push SOLO de esa rama. Haz el primero
  ya, como respaldo. Prohibido tocar main, desplegar, borrar trabajo o gastar dinero.
- Relee las etapas 0 y 1 (código, guía, inducción, solución, fuentes, pruebas).
  Son tu vara de calidad. Escribe en docs/VARA.md la lista de todo lo que tienen.
- Crea docs/AVANCE.md: etapa, estado, pruebas, pendientes y siguiente paso.
  Actualízalo al cerrar cada bloque. Si pierdes contexto, léelo y sigue desde ahí.

1. ETAPAS, EN ESTE ORDEN
Si el mapa del juego tiene otro nombre o cargo, manda el mapa.
2 Negociación y venta: ejecutivo de ventas internacionales. Cotización, Incoterms
  2020, forma de pago, contraofertas en inglés, factura proforma.
3 Empaque y calidad: coordinador de empaque. Empaque, embalaje, marcado, madera
  NIMF 15, cubicaje, cadena de frío cuando aplique.
4 Documentos: analista documental. Integra el nivel 1 actual a la cadena.
5 Reserva de carga: coordinador de logística. Integra el nivel 2 actual.
6 Aduana de salida: auxiliar de agencia de aduanas. Solicitud de autorización de
  embarque, selectividad, inspección, DEX.
7 Embarque: operador de carga. Recibo, pesaje, discrepancias, AWB / BL / carta de
  porte, corte y cargue.
8 Pago: analista de tesorería internacional. Anticipo, cobranza, carta de crédito
  con discrepancias, reintegro y declaración de cambio.
9 Entrega: agente en destino. Llegada, inspección, nacionalización, entrega, reclamos.
Al final, solo si 2 a 9 están cerradas: broker y dispatcher, con el documento
«Material del nivel broker y dispatcher». Déjalo programado pero BLOQUEADO hasta
que mi amiga lo valide. No uses datos de su empresa ni copies sus correos.
Los niveles 1 y 2 deben seguir funcionando igual en el modo historia.

2. CICLO POR ETAPA (cierra una antes de abrir otra)
a) Investiga el cargo: un día normal, oficina, programas, documentos, vocabulario,
   quién lo llama, qué lo presiona, errores típicos y qué cuestan. Usa ofertas de
   empleo, manuales, videos del puesto y fuentes oficiales (DIAN, VUCE, ICA, MinCIT,
   ProColombia, Banco de la República, ICC, IATA, CBP, USDA, según aplique).
b) Escribe la ficha: qué recibe, qué decide, qué entrega, en qué se puede equivocar
   y qué detalles curiosos solo conoce quien hace ese trabajo.
c) Construye. Que se juegue HACIENDO el trabajo (llenar, comparar, calcular, llamar,
   negociar, sellar), no respondiendo un cuestionario. Cada etapa necesita una
   mecánica propia y casos variados para rejugar.
d) Completa todo lo de docs/VARA.md: escritorio y computador propios del cargo,
   correos, inducción guiada, guía del cargo, solución para la clase, insignias,
   código para el profesor, cinemática, sonido, voces y español/inglés.
e) Prueba, sabotea y arregla (sección 5). Luego commit, push de la rama y AVANCE.md.

3. LA CADENA DEBE TENER SENTIDO
- Es un solo envío: producto, cantidades, pesos, valores, Incoterm, fechas y nombres
  pasan de una etapa a otra desde una única fuente de datos.
- Lo que entrega un cargo es lo que recibe el siguiente, con un relevo visible.
- Un error no detectado produce una consecuencia creíble más adelante, y al final se
  explica en qué etapa nació.
- Ningún error deja la partida sin salida.
- Cada etapa también se juega sola en Práctica, con productos variados.

4. VERACIDAD
- Toda regla, plazo, tarifa o requisito lleva fuente y fecha de consulta en el
  documento de fuentes. Oficial primero; confirma que la norma siga vigente.
- Lo que no puedas confirmar NO entra como hecho: quítalo o márcalo «estimado del juego».
- Empresas, personas y cifras de los casos son ficticias. No imites logos ni
  pantallas oficiales al detalle.
- Nunca digas que algo está validado por expertos. Queda «pendiente de validación».

5. SABOTAJE
Cambia de papel: eres un tester que gana si rompe el juego. Si puedes usar un agente
aparte que no haya visto la construcción, úsalo. En cada etapa intenta al menos:
- doble clic, clics rapidísimos, arrastrar fuera de la pantalla, Escape y Atrás;
- campos vacíos, negativos, cero, enormes, coma y punto, letras, emojis, HTML;
- recargar o cerrar en cada paso, dos pestañas, guardado dañado o lleno;
- partidas de versiones anteriores, saltarse pasos, repetir para farmear puntos;
- cambiar idioma, tema, volumen o tamaño de ventana a mitad de una tarea;
- perder internet, celular vertical y horizontal, solo teclado, 30 minutos seguidos;
- jugar todo perfecto, todo mal y al azar; buscar respuestas correctas marcadas como
  malas y trucos para ganar sin saber.
Por cada falla: reprodúcela, busca la causa, arréglala, crea una prueba automática y
corre TODAS las pruebas otra vez. Anótala en docs/FALLAS.md. Cierra la etapa solo tras
una ronda completa sin fallas nuevas. No borres ni debilites una prueba para que pase.
Al final, recorre la cadena entera 0 a 9 en PC y celular, en español e inglés, y mira
las capturas: nada cortado, encimado ni sin traducir.

6. JUGABILIDAD
- De 10 a 15 minutos por etapa. Que se entienda qué hacer en los primeros 30 segundos.
- Dificultad progresiva, textos cortos, y cada error explica el porqué.
- Equilibrio entre serio y divertido: humor en los personajes, nunca en las reglas.
- Pregúntate en cada etapa: ¿alguien que hace este trabajo diría «así es mi día»?
  ¿Un estudiante querría repetirla? Si no, mejórala.

7. MIS REGLAS DE SIEMPRE
- Pixel art inmersivo y detallado, al nivel del menú principal. No cambies el fondo
  de El Dorado.
- La empresa exporta de todo: no la presentes como empresa de flores.
- Mismo menú para todas las etapas; la guía es del cargo, no de la cadena.
- Voces solo en inglés, naturales (Kokoro). En español, solo en las cinemáticas.
- Con el juego en español, todos los correos y contenidos van en español.
- Sin personaje del jugador en las cinemáticas. Tema claro y oscuro en todo.
- Las partidas guardadas nunca se pierden.

8. CONTINUIDAD
- No termines tu turno mientras quede trabajo. Si un bloqueo es real, anótalo y sigue
  con otra parte.
- Programa un mensaje de continuación a este mismo chat por si el turno se corta:
  «Lee docs/AVANCE.md y sigue». Renuévalo mientras falte trabajo y cancélalo al terminar.
- Calidad antes que cantidad: una etapa incompleta se queda en «Próximamente».
- Actualiza el artefacto privado de prueba al cerrar cada etapa.

9. ENTREGA FINAL
Un informe corto: etapas cerradas y pendientes, pruebas y fallas arregladas, fallas
que siguen abiertas, decisiones que tomaste por mí, qué debe validar un experto en
cada etapa, el enlace de prueba y el .zip del código. Di con claridad lo que no
alcanzaste o no pudiste probar.

Empieza ya por la sección 0.
```

```text
AGREGADO: SECCIÓN 10. VALIDACIÓN HASTA LA NOTA MÁXIMA
Hazla después de cerrar las etapas y el sabotaje, y antes de la entrega final.

a) Recupera de este chat las 41 preguntas de validación que te envié, con su texto
   exacto. Si no las ves, búscalas en el historial de este mismo chat: están poco
   antes de «calificacion global del simulador del 1 al 10». No las reescribas ni
   las resumas. Guárdalas en docs/RUBRICA.md.
   Secciones: contenido, motivación, usabilidad, apariencia, aprendizaje e inglés.
   Escala: 1 no cumple, 2 bajo, 3 moderado, 4 alto nivel. Punto de partida: 3,2 de 4.

b) Califica el juego completo (historia, cadena y práctica) y también cada etapa
   por separado. Juégalo de verdad en PC y celular antes de calificar. Cada nota
   lleva evidencia: captura, prueba, fuente o pantalla concreta. Sin evidencia no hay 4.

c) Que califique un agente aparte que no haya construido el juego y que busque
   razones para NO dar el 4. Si dos notas difieren, vale la más baja.

d) Separa los criterios en dos grupos:
   A. Los que puedes demostrar tú: contenido con fuente, claridad, legibilidad,
      consistencia, funcionamiento, mecánicas, inglés, guías y ambientación.
   B. Los que exigen jugadores o expertos reales: si motiva, si vuelven a jugar, si
      se transfiere al trabajo, duración con personas. A estos no les pongas 4:
      escribe «pendiente de jugadores reales», mejora todo lo que dependa del
      diseño y deja lista la pregunta o medición para la prueba piloto.
   No uses el grupo B para esconder algo que sí puedes arreglar.

e) Todo criterio del grupo A con menos de 4 se arregla: causa, cambio en el juego,
   pruebas completas y nueva calificación. Empieza por la nota más baja. Incluye las
   observaciones que quedaron abiertas en las evaluaciones anteriores.

f) Prohibido subir una nota sin haber cambiado el juego, cambiar la pregunta o bajar
   la exigencia. Si algo no llega a 4, déjalo con su nota real y explica qué falta.

g) Repite b, c y e. Terminas solo cuando se cumplan las tres condiciones:
   1. todos los criterios del grupo A están en 4 con evidencia;
   2. dos rondas seguidas, con evaluadores distintos, no encuentran ninguna mejora
      que un estudiante, profesor o experto llegaría a notar;
   3. todas las pruebas pasan y no hay fallas abiertas.
   No agregues cosas por agregar: si un cambio no sube una nota ni mejora la
   experiencia, no lo hagas.

h) En la entrega final incluye la tabla de las 41 preguntas: nota anterior, nota
   nueva, qué cambió, evidencia y lo pendiente de jugadores reales. Preséntala como
   autoevaluación del equipo, nunca como validación de expertos.

AGREGADO: SECCIÓN 11. PREGUNTAS PROPIAS PARA CADA NIVEL NUEVO
Complementa la sección 10. Las 41 preguntas originales no se cambian.

a) CUÁNDO. Escribe las preguntas de cada etapa después de investigar el cargo y
   ANTES de programarla. Así son la meta y no se acomodan a lo que quedó hecho.
   Guárdalas en docs/RUBRICA-ETAPAS.md. Si una etapa ya está programada, que las
   escriba un agente que solo haya visto la ficha del cargo, no el juego.
   Haz lo mismo con las etapas 0 y 1.

b) CÓMO. Usa el mismo estilo de las originales: una afirmación corta, clara, sobre
   una sola cosa, con la misma escala de 1 a 4 y las mismas 6 secciones (contenido,
   motivación, usabilidad, apariencia, aprendizaje e inglés).
   Ejemplo original: «La entrevista de trabajo en inglés es realista y útil».
   Ejemplo para aduana: «La diferencia entre la solicitud de autorización de embarque
   y la DEX queda clara al jugar la etapa».
   Entre 12 y 18 por etapa, con mínimo 2 por sección. Nada genérico: si la pregunta
   sirve igual para otro cargo, hazla más específica.

c) FUNCIONALIDAD ESPERADA. Agrega en cada etapa una séptima sección que compruebe:
   - las tareas principales del cargo se hacen de verdad y no solo se leen;
   - recibe los datos correctos de la etapa anterior y entrega los correctos a la
     siguiente;
   - cada error posible se detecta, se explica y tiene su consecuencia más adelante;
   - toda respuesta correcta se acepta y toda incorrecta se rechaza;
   - se puede terminar jugando bien, mal o regular, sin quedar bloqueado;
   - inducción, guía, solución, práctica, guardado y código del profesor funcionan.
   Estas se responden con pruebas ejecutadas, no con opiniones.

d) REVISIÓN DE LAS PREGUNTAS. Un agente aparte elimina las fáciles, repetidas o
   hechas para sacar 4, y agrega las que haría un profesional de ese cargo.
   Después de esa revisión quedan fijas: no se borran ni se suavizan. Solo se
   corrigen si una fuente oficial demuestra que están mal, y se anota el cambio.

e) CALIFICACIÓN. Aplica las mismas reglas de la sección 10: evaluador aparte,
   evidencia en cada nota, arreglar todo lo que tenga menos de 4 y volver a calificar.
   Lo que dependa de jugadores o expertos reales queda como pendiente.

f) CIERRE. Una etapa nueva se entrega como jugable solo si toda su sección de
   funcionalidad pasa y sus demás criterios demostrables están en 4. Si no, sigue
   trabajando en ella. Si no alcanzas, déjala en «Próximamente» y dilo.

g) ENTREGA. Agrega al informe una tabla por etapa con preguntas, nota, evidencia y
   pendientes. Prepara también un cuestionario limpio por cargo, sin tus notas, listo
   para que lo responda un experto o un tester real.
```
