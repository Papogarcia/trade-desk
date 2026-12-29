# Evaluación · Etapa 3 «Empaque y cadena de frío» · Ronda 4

**Evaluador aparte.** 29 dic. 2026, código del commit `fc522dd` (copia `/home/claude/ev5`, idéntica en `src/`; servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 4,00** (64/16), igual que la ronda 3.
- **Compuertas:** pasan las seis, G1 a G6. **Ninguna impide cerrar la etapa.**
- **Grupo B (15 y 16):** sin nota; necesita jugadores reales.

**Criterio de G3 y G4 en esta ronda:** fallan si un estudiante típico se topa con el problema. Lo rebuscado va como mejora.

## Qué se ejecutó (scripts, registros y capturas en `/tmp/ev26/`)

| Prueba | Resultado |
|---|---|
| Inducción por la interfaz, PC y 390 × 844 (`y5b`) | 100 en las dos; avisa con la estiba mala y no avanza con 15 °C |
| Práctica perfecta por la interfaz, 5 niveles × PC y celular (`y1`) | 10 de 10 dan 100, sin desborde |
| 5.000 casos generados (`n1`) | Perfecto: 100 en todos |
| Errores uno por uno, todo mal y azar por la interfaz (`h3`, `h4`, `y2`, `pl`) | Ver G3 y G4 |
| Cadena 0→1→2→3→4 (`g1`) y 3→4→5 con 5 envíos (`y4`) | Funcionan |
| Mixto, todo español y todo inglés; solución; guardado y recarga (`y3`) | Funcionan |

En las cadenas, las etapas 0, 1 y 4 se llenaron con el gancho de pruebas; en `y4` el envío de la etapa 2 se cargó hecho. No se corrió la suite del repositorio.

### Trampas

| Trampa | R3 | R4 |
|---|---|---|
| Todo al azar (5.000) | media 24,5; máximo 55 | media 24,5; máximo 52 |
| Azar y todo mal por la interfaz | 32 a 51; 3 | 23 a 43; 3 |
| Siempre lo mismo | media 50,6; p95 79 | media 51,3; p95 80 |
| No mirar marcas ni contar, resto bien | media 83,3; máximo 93 | media 83,3; máximo 93 |
| Siempre aceptar el lote, resto bien | — | media 98,0; si el lote era malo, 93 con «error grave» |

«Siempre lo mismo» acierta un caso completo de vez en cuando, porque el rótulo y los datos de la caja iban bien.

## Los arreglos de la ronda 3

| # | Estado | Comprobación por la interfaz |
|---|---|---|
| 1 Lista de empaque | **Corregido** | Plan con una estiba de más y lista verdadera: 94, falla solo el plan. Una tarjeta dice «deben decir lo mismo. El número correcto es 4, el de tu lista: corrige el plan». Al revés, 99 y «el de tu plan: corrige la lista». Ningún renglón contradice a otro |
| 2 Juan y la calidad | **Corregido** | Letra y muestra: habla de la tabla. Conteo: de unidades. Lote malo liberado: de Ac y Re. Lote bueno retenido: «Retuviste un lote que cumplía». Cifras de la respuesta: del registro |
| 3 Destino | **Corregido** | «Pearson International Airport» da 100; «London, Ontario» da 98 y se explica. Por código, aeropuertos en carga marítima rechazados |
| 4 Temperatura grave | **Corregido** | 25 °C: 93 con «error grave», y Juan habla de la temperatura. Retener un lote bueno también es grave |
| 5 Porqués que no corresponden | **Corregido** | Seco en cuarto frío: condensación y costo. Perecedero en bodega seca: sin refrigeración. Destino, pesos, medidas, bultos y contenido: cada uno con su texto |
| 6 Registrador en mercancía seca | **Corregido** | 100, con el comentario de que es un costo más |
| 7 Unidades | **Corregido** | «8 degrees», *kilograms* y *centimeters* dan 100; «abc» bloquea el sello y marca la casilla |

## Notas del grupo A

| # | R3 | R4 | Evidencia |
|---|---|---|---|
| 1 | 4 | **4** | Gana la caja girada en 2.150 de 5.000 casos |
| 2 | 4 | **4** | Madera con falla, rechazada en 5.000 de 5.000; por pantalla nombra la falla |
| 3 | 4 | **4** | Ciudad como origen a EE. UU.: rechazada en 1.138 de 1.138 |
| 4 | 4 | **4** | Bordes aceptados y 0,1 °C por encima rechazado; cita la fuente de cada producto |
| 5 | 4 | **4** | Por pantalla, gulupa en el cuarto de flores: etileno, con la tabla de UC Davis |
| 6 | 4 | **4** | Las 9 flores de la etapa 1 dan 100 con su cuarto y rango |
| 7 | 4 | **4** | No tocada; vale lo de la ronda 3 |
| 8 | 4 | **4** | Lista con 7 estibas, 500 y 900 kg: las etapas 4 y 5 reciben 7 y 500 kg; la 5 usa 946, del tiquete de la terminal |
| 9 | 4 | **4** | Mejor estiba: madera 2.900, aglomerado 2.100 |
| 10 | 4 | **4** | Lote justo en Ac en 2.681 casos; ahora retenerlo se marca grave y se explica |
| 11 | 4 | **4** | Muestra 1.214 cm y, leído el correo, «¡pasa la máxima de 220 cm!» |
| 12 | 4 | **4** | Informe en 390 × 844: 252 de 252 px, con desplazamiento vertical |
| 13 | 4 | **4** | No tocada; vale lo de la ronda 3 |
| 14 | 4 | **4** | No tocada; vale lo de la ronda 3 |
| 17 | 4 | **4** | Comprobación rápida: correos leídos en los tres modos de idioma |
| 18 | 4 | **4** | Con cifras malas pierde el punto (99) y deja consecuencia en la etapa 8 |

**Promedio A:** 64 / 16 = **4,00**.

## Compuertas

| G | Resultado | Evidencia |
|---|---|---|
| G1 | **Aprueba** | Todas las tareas se hacen, con marcas que mirar y cifras que escribir |
| G2 | **Aprueba** | Proforma con 35 cajas en vez de 10: la etapa 3 lo avisa. Entrega estibas, tipo, medidas, pesos, marcas, temperatura y resultado |
| G3 | **Aprueba** | Los errores probados se detectan, con fuente y consecuencia. No encontré explicaciones que contradigan lo hecho |
| G4 | **Aprueba** | Las correctas y las incorrectas naturales que probé quedan bien juzgadas |
| G5 | **Aprueba** | Todo mal da 3; el azar termina. Lotes de 9 a 12.000 cajas dan 100 |
| G6 | **Aprueba** | Inducción, solución, práctica, guardado y código del resultado funcionan. No se abrió el panel del profesor |

## Mejoras (ninguna bloquea)
1. **Plan mal calculado.** Con cajas por cama, por estiba o número de estibas errados, Juan solo dice «Buen trabajo. Lee los detalles». Podría nombrar la cuenta que falló.
2. **Número de pedido** sin guiones o sin «PO»: se rechaza (98). Podría aceptarse sin guiones.
3. **Título.** Destino equivocado en las cajas da 98 y «Excelente trabajo», aunque la terminal separa la carga.

## Límites
- No se buscaron fuentes nuevas. Siguen pendientes de cotejo por una persona las cifras de UC Davis, la resolución del ICA y la tabla de muestreo.
- No se revisó el tema claro.
- Las preguntas 15 y 16 necesitan jugadores reales.
