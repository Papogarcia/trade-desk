# Voces neuronales: comparación de proveedores (fase 5)

**No se contrató ni se gastó nada.** Este documento es para que decidas. Precios consultados el 23 de diciembre de 2026 en las páginas de cada proveedor. Pueden cambiar: hay que confirmarlos al crear la cuenta.

## Cuánto hay que generar

Hoy el juego tiene **125 frases fijas en inglés, que suman 4.181 caracteres**, en 16 paquetes (lecciones, entrevistas, glosario y escenas). Si además se genera una versión lenta grabada, son unos 8.400 caracteres. La versión lenta no es obligatoria: el juego ya puede bajar la velocidad del audio.

Con este volumen, **el costo no decide**: los tres proveedores lo cubren con su nivel gratuito o con pocos centavos. Lo que decide es la calidad, la licencia para distribuir los audios dentro del juego y lo fácil que sea crear la cuenta.

## Comparación

| | Microsoft Azure AI Speech | Google Cloud Text-to-Speech | ElevenLabs |
|---|---|---|---|
| Calidad para inglés de negocios | Muy buena (voces Neural y Neural HD). Hay voces masculinas cálidas para Juan, como *Andrew*. | Muy buena (Neural2; Chirp 3 HD es más expresiva). | La más natural y expresiva, ideal para personajes. |
| Precio | Nivel gratuito de 0,5 millones de caracteres neuronales al mes, que alcanza de sobra. Por encima se cobra por millón de caracteres (la página exige iniciar sesión para ver la cifra). | Neural2: USD 16 por millón de caracteres. Chirp 3 HD: USD 30 por millón. Las cuentas nuevas reciben créditos de prueba. | Planes mensuales. El gratuito no permite uso comercial. Starter cuesta USD 6 al mes con licencia comercial; Creator, USD 22. |
| Licencia para distribuir los audios | Hay que revisar los términos de Azure al crear la cuenta. | Hay que revisar los términos de Google Cloud. | Exige un plan pago para uso comercial. El plan gratuito obliga a dar crédito y no permite uso comercial. |
| Cuenta y pago | Cuenta de Azure con tarjeta, aunque se use el nivel gratuito. | Cuenta de Google Cloud con facturación activa. | Cuenta simple; para usar los audios hay que pagar al menos un mes del plan Starter. |
| Control de pronunciación | SSML completo: velocidad, pausas, lexicones. | SSML; Chirp 3 HD permite menos control. | Menos control fino; se ajusta escribiendo el texto. |

## Recomendación

1. **Azure AI Speech**, con la voz *Andrew* para Juan. Tiene buena calidad, el mejor control de pronunciación para siglas, Incoterms y cifras, y un nivel gratuito que cubre todo el juego. Antes de publicar hay que confirmar los términos de uso de los audios en una plataforma educativa.
2. **ElevenLabs Starter (USD 6, un mes)**, si se quiere la voz más natural para los personajes. Se generan todos los audios en ese mes y se cancela; hay que confirmar que la licencia comercial siga vigente para lo ya generado.
3. **Google Neural2**: una alternativa sólida y barata si la universidad ya trabaja con Google Cloud.

## Qué ya está listo, sin importar el proveedor

- `public/voice/manifest.json`: frase, personaje, paquete, archivo y duración.
- `tools/voice/build-manifest.mjs`: actualiza el manifiesto cuando cambian los textos.
- `tools/voice/generate.mjs`: genera solo los audios nuevos o modificados. Por defecto no llama a ningún servicio; para generar hay que agregar `--run` y la clave en una variable de entorno. Trae adaptadores para los tres proveedores. **No están probados**, porque no hay cuenta. La clave nunca va en el juego ni en el repositorio.
- El juego ya usa estos audios si existen. Si no, usa la voz del dispositivo, con un perfil por personaje y el diccionario de pronunciación.
- Descarga por paquete para usar sin conexión, desde la ventana de Volumen.

## Idea futura (sin implementar)

Reconocimiento de pronunciación con el micrófono, para que el estudiante repita la frase y reciba una calificación. Antes de hacerlo hay que revisar la privacidad: grabación de voz de estudiantes, consentimiento y dónde se procesa el audio.
