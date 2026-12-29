# Evaluación · Etapa 3 «Empaque y cadena de frío» · Ronda 3

**Evaluador aparte.** 28 dic. 2026, commit `4981e2e` (copia `/home/claude/ev5`, servidor 5191). Revisión interna, no validación por expertos. Sin cambios en `src/`, `tests/`, documentos existentes ni git.

## Resumen
- **Grupo A: 4,00** (64/16), igual que la ronda 2.
- **Compuertas:** pasan G1, G2, G5 y G6. **Fallan G3 y G4**, por menos casos que en la ronda 2. La etapa no se puede cerrar.
- **Grupo B (15 y 16):** sin nota; necesita jugadores reales.

## Qué se ejecutó (scripts y capturas en `/tmp/ev25/`)

| Prueba | Resultado |
|---|---|
| Inducción por la interfaz, PC y 390 × 844 (`y5b`) | 100 en las dos; avisa con la estiba mala y no avanza con 15 °C |
| Práctica perfecta por la interfaz, 5 niveles × PC y celular (`y1`) | 10 de 10 dan 100, sin desborde |
| 5.000 casos generados (`n1`) | Perfecto: 100 en todos |
| Errores, todo mal y azar por la interfaz (`y2`, `h3`) | Ver G3 y G4 |
| Cadena 0→1→2→3→4 (`g1`) y 3→4→5 con 5 envíos (`y4`) | Ver G2 y G5 |
| Mixto, todo español y todo inglés; solución; guardado y recarga (`y3`) | Funcionan |

En `g1` las etapas 0, 1 y 4 se llenaron con el gancho de pruebas o el código. En `y4` el envío de la etapa 2 se cargó hecho. La etapa 3 siempre se jugó por la interfaz. No se corrió la suite del repositorio.

### Trampas

| Trampa | R2 | R3 |
|---|---|---|
| Todo al azar (5.000) | media 23,6 | media 24,5; máximo 55 |
| Siempre lo mismo | media 47,1; p95 76 | media 50,6; p95 79 (el rótulo y los datos de la caja iban bien) |
| No mirar marcas ni contar, resto bien | media 83,3 | media 83,3; máximo 93 |
| Aceptar un lote malo, resto bien | 93, «Excelente» | **93, «con un error grave»** |
| Comprar siempre la más barata · siempre aglomerado | 56 % · 44 % | 56 % · 44 % |

## Los arreglos de la ronda 2

| # | Estado | Comprobación |
|---|---|---|
| 1 Destino del rótulo | **Corregido lo pedido** | «Paris» y un puerto en carga aérea bajan a 98 y se explican. Quedan casos (G4) |
| 2 Unidades | **Corregido** | «8 °C» y «9.5 kg» dan 100. «8 degrees» o «abc» bloquean el sello, marcan la casilla en rojo y la pista la nombra |
| 3 Cajas, estibas y peso con cifras propias | **Parcial** | Una cama de menos o de más falla solo en `layers` (95). La lista de empaque quedó por fuera (G3) |
| 4 Juan y las camas de menos | **Corregido** | «Cabían más camas…: con menos pagas estibas y flete de más» |
| 5 Cifras de la respuesta | **Corregido** | Muestra lo escrito y lo correcto |
| 6 Errores graves | **Corregido lo pedido** | Lote malo, etileno, estiba sobre la altura y origen inválido dicen «error grave». Falta la temperatura (arreglo 4) |
| 7 Títulos del resultado | **Corregido** | Cada error lleva su propio título |
| 8 Registrador en mercancía seca | Sin cambio | Da 100, sin comentario |
| 9 Pista de los correos | **Corregido** | Ya dice «cualquier aviso nuevo» |

## Notas del grupo A

| # | R2 | R3 | Evidencia observada |
|---|---|---|---|
| 1 | 4 | **4** | Gana la caja girada en 2.150 de 5.000 casos |
| 2 | 4 | **4** | Madera con falla, rechazada en 5.000 de 5.000; «XT» se explica por su nombre |
| 3 | 4 | **4** | Ciudad como origen a EE. UU.: rechazada en 1.138 de 1.138, con 19 CFR |
| 4 | 4 | **4** | Bordes aceptados y 0,1 °C por encima rechazado; cita la fuente de cada producto |
| 5 | 4 | **4** | Por pantalla, gulupa en el cuarto de flores: etileno, con la tabla de UC Davis |
| 6 | 4 | **4** | Las 9 flores de la etapa 1 dan 100 con su cuarto, rango y fuente |
| 7 | 4 | **4** | La ficha técnica y el catálogo lo dicen |
| 8 | 4 | **4** | Lista con 7 estibas, 500 y 900 kg: las etapas 4 y 5 reciben 7 y 500 kg; la 4 recibe 900 y la 5 usa 946 (el tiquete de la terminal) |
| 9 | 4 | **4** | Mejor estiba: madera 2.900, aglomerado 2.100 |
| 10 | 4 | **4** | Lote justo en Ac en 2.681 casos; el riesgo de cada error aparece junto a la decisión |
| 11 | 4 | **4** | Muestra 494 cm y, leído el correo, «¡pasa la máxima de 160 cm!» |
| 12 | 4 | **4** | Informe en 390 × 844: 252 de 252 px, con desplazamiento vertical |
| 13 | 4 | **4** | Cuartos fríos, estibas, montacargas y mesa de empaque; muy distinta de la oficina de la etapa 2 |
| 14 | 4 | **4** | Marca con código y tratamiento; avisa que la espiga reemplaza el símbolo de la CIPF |
| 17 | 4 | **4** | Las 10 expresiones en un caso perecedero y 8 en uno seco |
| 18 | 4 | **4** | Escribe defectuosas y Ac; con cifras malas pierde el punto y deja consecuencia |

**Promedio A:** 64 / 16 = **4,00**.

## Compuertas

| G | Resultado | Evidencia |
|---|---|---|
| G1 | **Aprueba** | Todas las tareas se hacen, con marcas que mirar y cifras que escribir |
| G2 | **Aprueba** | Proforma con 35 cajas en vez de 10: la etapa 3 lo avisa. Entrega estibas, tipo, medidas, pesos, marcas, temperatura y resultado |
| G3 | **No aprueba** | **(a) Dos respuestas «correctas» opuestas en el mismo resultado.** Con 4 estibas en el plan y 3 en la lista, un renglón dice que lo correcto es 3 y otro marca mal ese 3: «La lista lleva las estibas de tu plan: 4». También marca mal el peso bruto verdadero (475 kg). **(b) Juan contradice lo hecho.** Ante cualquier error de calidad dice «Cuenta unidades, no renglones», aunque el conteo esté bien: pasa al retener un lote bueno (6 ≤ 7), al liberar uno malo, al errar la letra y la muestra, y al errar solo las cifras de la respuesta |
| G4 | **No aprueba** | **Rechaza correctas:** estibas y peso verdaderos en la lista (caso a, baja a 92) y «Pearson International Airport» para Toronto (98). **Acepta incorrectas:** «London, Ontario» para Heathrow da 100 por pantalla; por código, también «Montreal Airport» y «Rotterdam Airport» en carga marítima |
| G5 | **Aprueba** | Todo mal da 3; el azar da entre 32 y 51 en 4 partidas y termina. Lotes de 1 a 12.000 cajas dan 100 con todos los productos |
| G6 | **Aprueba** | Inducción, solución, práctica, guardado y código funcionan |

## Arreglos, por prioridad

### Alta (compuertas)
1. **Lista de empaque (G3, G4).** `src/chain/stage03/grade.js`, ítems `plPallets` y `plGross`.
   - *Cambio:* aceptar el valor verdadero (`X.pallets` y su peso) o el coherente con el plan propio. Si plan y lista no coinciden, avisarlo como incoherencia, sin llamar errado al dato verdadero.
   - *Comprobar:* plan con una estiba de más y lista verdadera → falla solo `pallets`; ningún renglón da como correcto un valor distinto del otro.
2. **Juan y la calidad (G3).** `src/chain/st03.js`, `juanSays`.
   - *Cambio:* separar por ítem: `count` (la frase actual), `dec` («compara con Ac y Re»), `plan`/`acre` («busca la fila del lote y la columna del AQL») y `mail`/`mailFig` («la respuesta lleva las cifras del registro»).
   - *Comprobar:* un error de cada tipo, con el conteo bien → Juan no habla de contar.
3. **Destino (G4).** `src/chain/stage02/place.js` (compartido con la etapa 2): aceptar Pearson; rechazar «Ontario» con Londres y aeropuerto en carga marítima.
   - *Comprobar:* `f2.mjs` y el rótulo por pantalla.

### Media
4. **Temperatura grave.** `serious` en `grade.js`: uchuva a **25 °C** da 93 y «Excelente trabajo». Incluir perecedero fuera de rango o en bodega seca. Decidir si también retener un lote bueno (93, «Excelente»), porque pierde la reserva.
5. **Porqués que no corresponden.** `WHY3`: un producto seco en el cuarto frío se explica con «fruta tropical»; origen, pesos, medidas y destino errados comparten «escribir el contenido invita al robo», y un destino equivocado deja «rótulo incompleto». Poner un texto por ítem.

### Baja
6. Registrador en mercancía seca: agregar un comentario, sin quitar puntos.
7. Aceptar *kilograms*, *centimeters* y *degrees*, que hoy obligan a corregir la casilla.

## Límites
- No se buscaron fuentes nuevas. Siguen pendientes de cotejo por una persona las cifras de UC Davis, la resolución del ICA y la tabla de muestreo.
- No se abrió el panel del profesor ni se revisó el tema claro.
- Las preguntas 15 y 16 necesitan jugadores reales.
- El 4,00 no compensa las dos compuertas que fallan.
