# Reglas de uso de tokens (Juan, 28 dic. 2026)

Objetivo: gastar menos sin bajar la calidad del simulador. Si ahorrar afecta la sección F, gana la calidad.

## A. Modelo por agente
Autorizado usar agentes con el modelo y el esfuerzo de esta tabla. Indícalos siempre al lanzar cada uno; si no, heredan el modelo principal. No uses agentes tipo «fork» para ahorrar, porque también lo heredan.

| Trabajo | Modelo | Esfuerzo |
|---|---|---|
| Dirigir, arquitectura del kit común, integrar, errores difíciles | Opus (sesión principal) | alto |
| Verificar reglas de comercio, Incoterms, aduanas y fuentes | Opus | alto |
| Revisar la rúbrica y calificar cada etapa de forma independiente | Opus | alto |
| Programar una etapa con el kit ya hecho y la ficha cerrada | Sonnet | medio |
| Escribir pruebas, pixel art, cinemáticas y tema claro | Sonnet | medio |
| Buscar en el código, correr pruebas y resumir fallas, revisar textos ES/EN faltantes | Haiku | el predeterminado |

Si un agente falla dos veces en lo mismo, sube un nivel de modelo. No lo intentes una tercera vez igual.

## B. Cuándo usar un agente
- Solo si la tarea es independiente y genera mucha lectura o salida. Lo pequeño hazlo directamente.
- Máximo 2 a la vez, y nunca dos editando los mismos archivos.
- Dale solo las rutas que necesita, el resultado esperado y cómo comprobarlo. No le pegues archivos completos.
- Que responda en máximo 150 palabras: qué cambió, qué probó y qué falta.

## C. Lectura y salidas
- Busca primero y lee solo las líneas necesarias. No releas lo que ya tienes en contexto.
- Edita por partes; no reescribas archivos completos.
- Guarda las salidas largas en un archivo y muestra solo las fallas y el resumen.
- Usa scripts para lo repetitivo: empaquetar voces, comparar archivos, revisar traducciones.

## D. Pruebas
- Durante el trabajo, corre solo las pruebas de la etapa que tocas.
- Si tocas el kit común, corre también las de las etapas 0 y 1.
- La suite completa va una sola vez, al cerrar cada etapa.
- Capturas: solo de pantallas que cambiaron. Voces y publicación: al final de la etapa, no en cada ajuste.

## E. Orden de trabajo
- Primero el kit común probado y después las etapas, una a la vez. No empieces otra sin cerrar la anterior.
- Una etapa por chat. Al cerrarla: actualiza AVANCE.md, haz commit y push a cadena-exportadora y dile a Juan que abra un chat nuevo.
- No programes continuaciones automáticas sin preguntar.

## F. Lo que no se recorta
Fuentes reales, exactitud de las reglas, revisión independiente, pruebas de cierre y la calidad de `docs/VARA.md`. Si ahorrar afecta algo de esto, gana la calidad.
