# Decisiones tomadas sin consulta

Registro según la misión del 28 dic. 2026: «ante una duda, elige la opción más realista y sencilla de jugar, y anótala aquí».

| Fecha | Decisión | Por qué |
|---|---|---|
| 2026-12-28 | `public/voice/kokoro/` (modelo Kokoro de 92 MB y voces .bin) queda fuera de git (`.gitignore`). | GitHub advierte desde 50 MB y rechaza más de 100 MB; el modelo es una descarga pública. Las frases ya grabadas (`public/voice/*/`) sí van en git. Para regenerar el build con voz neuronal hay que copiar el modelo a esa carpeta. |
| 2026-12-28 | Nombres de etapa: manda el mapa del juego (`CHAIN_STAGES`). La etapa 8 del mapa se llama «Cobro y divisas» y la 9 «Llegada y entrega»; la misión las llama «Pago» y «Entrega». | La misión dice «si el mapa del juego tiene otro nombre o cargo, manda el mapa». |
| 2026-12-28 | Etapa 3: un lote de menos de 16 unidades de inspección rompería `genCase3` (la tabla del juego empieza en 16). No se alcanza hoy porque la etapa 1 entrega 64 cajas o más; queda anotado como falla latente para la ronda 2. | El evaluador lo encontró; arreglarlo exige una inspección al 100 % que hoy no existe en la vista. |
| 2026-12-28 | Etapa 4: para Japón la prueba correcta pasa a ser el certificado de origen SGP que expide la DIAN (Colombia está en la lista de beneficiarios del SGP de Japón, MOFA; la DIAN expide certificados SGP, código 250). El juego supone que el producto está cubierto por el SGP japonés: pendiente de validación por producto. | Lo detectó el revisor de preguntas; la fuente oficial lo confirma. |
| 2026-12-28 | Etapa 4: el límite de 6.000 euros (UE y Reino Unido) se compara con el valor de la mercancía sin flete ni seguro. Pendiente de validación con la DIAN. | La regla habla del valor de los productos originarios del envío; el total CIP incluye servicios. |
| 2026-12-28 | Etapa 4: la subpartida de 10 dígitos en el borrador de la DEX queda pendiente (pregunta 7 de la etapa 4 en «pendiente»). | Exige la subpartida nacional de cada producto con fuente del Arancel (Decreto 1881 de 2021); no se inventan códigos. |
