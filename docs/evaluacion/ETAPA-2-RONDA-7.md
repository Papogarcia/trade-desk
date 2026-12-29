# Evaluación · Etapa 2 «Negociación y venta» · Ronda 7

**Evaluador aparte.** 29 dic. 2026, código del commit `af80b13` (copia `/home/claude/ev5`, idéntica en `src/`; servidor 5191). Revisión interna, no validación por expertos. Verificación acotada: lo que impidió cerrar y lo que cambió. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 4,00** (48/12). Solo se revisó la 16, que sigue en 4. Las otras 11 notas se conservan de la ronda 6.
- **G3 y G4 aprueban.** G1, G2, G5 y G6 se conservan de la ronda 6; no se tocaron y no se vio ninguna regresión.
- **Nada impide cerrar la etapa.** El grupo B (6, 7, 12, 13 y 14) espera jugadores reales.

## G3: el caso que fallaba, por la interfaz

| Lo que hace el estudiante | Dónde | Nota | ¿Juan y el porqué corresponden? |
|---|---|---|---|
| Sostiene el precio con espacio | PC (inglés) y 390 × 844 (español) | 93 | **Sí.** «Había espacio para dar algo. Al sostener el precio cuidas el margen, pero el comprador pide menos o se va». El renglón dice por qué convenía un descuento con condición |
| Da el descuento sin pedir nada | PC y 390 | 92 | **Sí.** «Nunca des algo a cambio de nada…» |
| Ofrece menos sin pedir nada | PC | 91 | **Sí**, la misma frase |
| Ofrece igual a lo pedido, como «menos» | PC y 390 | 93 | **Sí.** «La cifra debe ser menor que la de ellos» |
| Ofrece más de lo pedido, con espacio | PC (todo en inglés) y 390 | 93 | **Sí**, pero el modelo de frase falla (arreglo 1) |
| Ofrece más que el espacio | PC | 93, «error grave» | **Sí**: margen mínimo. El modelo falla igual |
| Acepta sin espacio | 390 | 92, «error grave» | **Sí**: margen mínimo |
| Sostiene el precio sin espacio (correcto) | PC | 100 | — |

Todas sin desborde ni errores de página.

## G4: los huecos ampliados (por código)

| Lista | Resultado |
|---|---|
| Redacciones pedidas en la ronda 6 (24) | acepta 20 |
| Redacciones nuevas y naturales, mías (65) | acepta 55 |
| Incorrectas nuevas, mías (65) | rechaza las 65 |
| Correctas de la ronda 6 (571) | acepta 512 (90 %; antes 492) |
| Incorrectas de la ronda 6 (388) | rechaza 383 (antes 381); ninguna aceptada es grave |

- Por la interfaz, en 390 y español: «bajamos un poco el precio» con «antes de 60 días» da 100, y «no les podemos dar descuento» también.
- «7 usd» en el porcentaje ya se rechaza.
- **Quedó sin hacer:** «un segundo pedido dentro de los próximos 60 días» y «en los próximos 60 días» todavía se rechazan. Falta «los» en la lista `VOL.es`. Cuesta 1 punto, el plazo tiene su propio hueco y el mensaje admite «o no reconozco la expresión»: es mejora.

## Regresiones
- 5.000 casos: el perfecto da 100 en todos.
- De la lista de 78 expresiones en pantalla de la ronda 6, acepta 75 (antes 72).
- Dos partidas perfectas por la interfaz (PC inglés, 390 español): 100.
- Flete con peso bruto, recargo del 25 % y seguro al 100 %, por pantalla: se detectan igual que en la ronda 6.

## Nota y compuertas

| | R6 | R7 | Evidencia |
|---|---|---|---|
| Pregunta 16 | 4 | **4** | Acepta más redacciones y rechaza las malas; el modelo errado sale solo al ofrecer igual o más de lo pedido |
| G3 | No | **Aprueba** | Tabla de arriba |
| G4 | Aprueba | **Aprueba** | Listas de arriba |

## Mejoras (ninguna bloquea)
1. **Alta: el modelo de frase repite el trato errado.** Pidieron 4 %, el estudiante ofrece 5 %, y sale «Un modelo de tu frase **con el trato correcto**: … Descuento: 5 %», mientras el renglón dice «menos de 4 %». Si ofrece 8 %, el modelo propone 6,4 %. *Dónde:* `modelOwn` en `src/chain/st02.js`; exigir también una cifra menor que `c.counter.d` cuando el caso es `inside`. No bloquea porque Juan, el renglón y el porqué dicen lo correcto, y ofrecer más de lo pedido se clasificó como rebuscado en la ronda 6.
2. **Media:** agregar «los» a `VOL.es`. También se rechazan «60 días o menos», «60 days max», «no podemos bajar más el precio» y «les mantenemos el precio».
3. **Baja:** «ofrecer menos con condición **u** sostener el precio» debe decir «o sostener».

## Límites
- Las frases las escribí yo; no miden a estudiantes reales.
- No se repitieron la inducción, la cadena completa, el guardado ni el panel del profesor. No se corrió la suite del repositorio.
- Guiones y capturas: `/tmp/ev47/e2/`.
