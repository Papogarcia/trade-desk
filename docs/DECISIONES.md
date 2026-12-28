# Decisiones tomadas sin consulta

Registro según la misión del 28 dic. 2026: «ante una duda, elige la opción más realista y sencilla de jugar, y anótala aquí».

| Fecha | Decisión | Por qué |
|---|---|---|
| 2026-12-28 | `public/voice/kokoro/` (modelo Kokoro de 92 MB y voces .bin) queda fuera de git (`.gitignore`). | GitHub advierte desde 50 MB y rechaza más de 100 MB; el modelo es una descarga pública. Las frases ya grabadas (`public/voice/*/`) sí van en git. Para regenerar el build con voz neuronal hay que copiar el modelo a esa carpeta. |
| 2026-12-28 | Nombres de etapa: manda el mapa del juego (`CHAIN_STAGES`). La etapa 8 del mapa se llama «Cobro y divisas» y la 9 «Llegada y entrega»; la misión las llama «Pago» y «Entrega». | La misión dice «si el mapa del juego tiene otro nombre o cargo, manda el mapa». |
