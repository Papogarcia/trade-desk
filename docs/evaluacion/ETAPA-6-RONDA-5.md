# Evaluación · Etapa 6 «Trámite aduanero» · Ronda 5

**Evaluador aparte.** 28 dic. 2026, rama `cadena-exportadora`, commit `b2d63b0`. Alcance: los 3 hallazgos de la ronda 4 y los defectos que pudieran traer sus arreglos. Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, `public/voice`, documentos existentes ni git.

## Resumen
- **Grupo A: 4,00** (44/11; ronda 4: 3,91). La pregunta 1 sube a 4; ninguna baja.
- **Grupo B:** 3,00 (provisional; falta el piloto con jugadores).
- **G1–G8:** pasan todas.

## Los 3 hallazgos de la ronda 4

| # | Estado | Comprobación (scripts en `/tmp/ev62/`) |
|---|---|---|
| 1 Se rechazaba la subpartida del instructivo | **Corregido** | Los 7 productos afectados, con factura de seis dígitos: se acepta la de diez y el acta queda conforme (`v4.mjs`). En pantalla da 100 (`v2.mjs`). La trampa de la etapa 1 sigue detectándose: 96 o 97 y consecuencia en la etapa 9. |
| 2 Explicación contraria a la calificación | **Corregido** | El resultado dice: la factura trae 0603.12, no corresponde a la mercancía, y el instructivo da 0603.11.00.00. La regla lo incluye en los dos idiomas. El relevo pide revisar la subpartida, también si el error nació en la etapa 4. |
| 3 El aviso se borraba con otra casilla aún mal | **Corregido** | Con aduana y lugar devueltos, corregir la aduana deja el aviso del lugar (`v3.mjs`). |

## Regresiones
- 4.000 casos de práctica y 972 relevos: perfecto 100. 3.000 partidas al azar: sin excepciones, máximo 32.
- Inspección física con subpartida heredada mala, en celular en español y PC en inglés (`v5.mjs`): el acta manda al instructivo sin dar la cifra y acepta la corrección.
- Inducción: 100 en PC y en celular. Sin errores de página.

## Notas

| # | R4 | R5 | Evidencia |
|---|---|---|---|
| 1 | 3 | **4** | Marca lo que no cuadra con la reserva y con la mercancía, acepta la forma larga y la corta cuando son equivalentes, y explica de dónde sale la correcta. |
| 2, 3, 4, 5, 6, 9, 10, 11, 12, 15 | 4 | **4** | Sin cambios que las bajen. |

**Promedio A:** 44 / 11 = **4,00**.

## G1–G8

| G | Resultado | Evidencia |
|---|---|---|
| G1, G2, G5, G6, G7, G8 | Pasa | Como en la ronda 4; sondas repetidas. |
| G3 | **Pasa** (antes falla) | La subpartida distinta se detecta en las tres selectividades, se explica y deja consecuencia. |
| G4 | **Pasa** (antes falla) | Se acepta la subpartida del instructivo; se rechaza la trampa. |

## Hallazgos
**Alta y media:** ninguno.

**Baja (no baja notas):** el relevo a la etapa 7 lleva la subpartida de la factura aunque en la SAE se haya declarado otra. Dos casos: se declara la de diez dígitos y sigue la de seis; o se declara una errada y, sin corregirla, sigue la correcta (`hsFinal`, `grade.js`). La consecuencia sí viaja aparte. Conviene resolverlo al conectar la etapa 7: entregar la declarada o la corregida en el acta.

## Límites
- G8 se apoya en títulos de búsqueda, no en el texto completo de las normas.
- Las preguntas 7, 8, 13, 14 y 16 dependen de jugadores reales.
- El 4,00 vale para lo revisado; no reemplaza la validación por expertos.
