# Etapa 7 · Embarque y documento de transporte — revisión de la ficha y de las preguntas

**Revisión interna** hecha por un agente aparte el 28 dic. 2026, antes de programar la etapa. No es una validación por expertos.
Se revisó: `docs/cadena/ETAPA-7-EMBARQUE.md` (ficha) y `docs/RUBRICA-ETAPAS.md` (sección «Etapa 7», preguntas 1–16 y G1–G8). Contexto: `docs/VARA.md`, `docs/cadena/ETAPA-6-ADUANA.md`, `docs/evaluacion/ETAPA-6-REVISION-PREGUNTAS.md`. Para ver qué llega de la cadena se leyeron también `src/chain/stage0/data.js` (`CHAIN_STAGES`), `src/chain/stage02/data.js` (formas de pago `PAYMENTS2`: `cia`, `lc`, `dp`, `oa`, `oa90`), `src/chain/stage04/cases.js` (la forma de pago viaja en `pi.pay`), `src/chain/stage05/data.js` y `cases.js` (consecuencias `LATER` con `st:7`; en FCA, agente designado del comprador `buyerFwd`) y `src/chain/stage06/data.js` (consecuencias con `st:7`). No se modificó ningún archivo existente, no se tocó `src/` ni `tests/`, no se usó git.

**Límite del método:** los hechos se buscaron solo con WebSearch, que devuelve títulos y direcciones, no el texto. Ningún número de artículo, plazo o casilla se leyó en la fuente. Lo que se afirma con conocimiento del oficio y de las reglas ICC queda marcado **«a verificar»** con la fuente que hay que abrir. Todas las fuentes se consultaron el **28 dic. 2026**.

Severidad: **Crítico** = la regla está mal o el juego enseñaría lo contrario del oficio, o rompe el relevo. **Alto** = falta una decisión central del cargo o la pregunta no se puede medir. **Medio** = mejora de precisión, de fuente o de diseño. **Bajo** = redacción.

---

## 1. Hallazgos críticos

### C1. Consignatario de la guía aérea con carta de crédito: la guía no puede ir «a la orden de» nadie
**Problema.** La ficha (línea 21) y la pregunta 3 dicen: consignatario «el comprador o "a la orden de" el banco cuando hay carta de crédito», y la tabla de errores habla de «carta de crédito a la orden del banco» para la guía. La guía aérea **no es negociable** (Resolución 600a de IATA; la misma ficha lo dice en la línea 11): no admite «to order». Se consigna a una persona con nombre. Con carta de crédito, el consignatario es **el que diga la carta de crédito** (en la práctica casi siempre el banco emisor, con el comprador como parte a notificar). La UCP 600 (art. 23) **no fija** el consignatario: fija firma, transportador, aeropuertos, fecha y original para el embarcador. El consignatario lo pone el condicionado de la carta de crédito, y los datos del documento no deben contradecirlo (art. 14 d, a verificar texto). En marítimo, el B/L va «to order of [banco emisor]» o «to order» con endoso en blanco, también según la carta de crédito.
**Cambio propuesto.** El juego entrega un **extracto de la carta de crédito** (cláusula del documento de transporte) y el estudiante lo copia bien. Es el trabajo real: el auxiliar de documentación lee la cláusula 46A.

- Ficha, línea 21 (nuevo texto): «**Documento de transporte:** en aéreo, siempre guía aérea, consignada a una persona con nombre: el comprador, o el banco que indique la carta de crédito (normalmente el emisor), con el comprador como parte a notificar. En marítimo, B/L "a la orden de" el banco o "a la orden" con endoso en blanco, según la carta de crédito, o sea waybill / B/L nominativo al comprador cuando no hay que retener la mercancía. El estudiante copia la cláusula de la carta de crédito, no la adivina.»
- Tabla de errores, fila 2 (nuevo texto): «Consignar la guía o el B/L distinto de lo que pide la carta de crédito (por ejemplo, la guía al comprador cuando la carta pide consignarla al banco emisor) → el banco rechaza los documentos por discrepancia y el comprador puede retirar la carga sin pagar (etapa 8).»
- Fila «A verificar antes de programar», punto 1: se reemplaza por «Leer UCP 600 arts. 14, 20 y 23 e ISBP (publicación 821) sobre consignatario y parte a notificar en guía aérea y B/L».

**Fuentes:** ICC, UCP 600 (ICC Digital Library) https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm · ICC, ISBP (edición 2023, publicación 821) https://library.iccwbo.org/content/tfb/RULES/tfb-isbp-2023-rules.htm · IATA, Resolución 600b (condiciones del contrato; la 600a es el formato con «Not Negotiable») https://www.iata.org/contentassets/783ac75f30d74e32a8eaef26af5696b6/csc-600b-en-28dec2019.pdf — consultadas el 28 dic. 2026; **a verificar** el texto de los artículos.

### C2. En FCA el documento no lo emite nuestro agente de carga
**Problema.** La ficha pone al estudiante como operador de **Carga Andina Logística**, «el mismo de la etapa 5». Pero la etapa 5 ya enseña que en FCA el transporte principal lo contrata el comprador por su **agente designado** (`buyerFwd`: Northline Freight, Harbor Gate Logistics, Bluewater Forwarding). En FCA el que emite la guía hija o el B/L es ese agente o el transportador que contrató el comprador, no Carga Andina. Tal como está, en un tercio de los casos el estudiante emitiría un documento que en la vida real no le toca.
**Cambio propuesto.** En FCA, la tarea cambia de **emitir** a **entregar y revisar**: el estudiante entrega la carga al agente designado del comprador (entrega FCA), recibe el borrador del documento que emite ese agente y lo revisa contra la factura y la reserva (embarcador = nosotros, flete al cobro, consignatario según la forma de pago). Si hay carta de crédito con B/L a bordo, pide al agente del comprador el B/L con anotación a bordo (opción de Incoterms® 2020, FCA A6/B6, a verificar redacción).
- Ficha, «Cargo» (agregar al final): «En CPT y CIP emite el documento como agente del vendedor; en FCA entrega la carga al agente designado del comprador y revisa el documento que ese agente emite.»
- Ficha, «Qué decide y hace», punto 2 (agregar): «En FCA: revisar el borrador del agente del comprador y pedir la corrección de cada dato que no cuadre.»

**Fuente:** ICC, Incoterms® 2020 (FCA A6/B6; CPT/CIP A6) https://iccwbo.org/resources-for-business/incoterms-2020/ · EDC, «Incoterms® Free Carrier rule» https://www.edc.ca/en/article/incoterms-free-carrier-rule.html — consultadas el 28 dic. 2026; **a verificar** texto de A6/B6.

### C3. Faltan los documentos hijo y master; la etapa 9 depende de eso
**Problema.** Un agente de carga casi nunca emite el documento del transportador: en aéreo consolida y emite la **guía hija (HAWB)** a nombre del exportador, bajo la **guía master (MAWB)** de la aerolínea, donde el embarcador es el agente de carga y el consignatario es su **agente en destino**. En marítimo pasa lo mismo con el HB/L y el MB/L (NVOCC). Consecuencias para la cadena:
- La etapa 9 («Agente en destino», `CHAIN_STAGES`) es justamente el consignatario de la master: la aerolínea le entrega a él y él entrega al consignatario de la hija. La entrega de la ficha («a la etapa 9 a quién entrega el transportador») queda incompleta si no se distinguen los dos niveles.
- La carta de crédito acepta un documento emitido por un agente de carga solo si va firmado como transportador o como agente de un transportador con nombre (UCP 600 arts. 14 l, 20 y 23; a verificar texto). La etapa 8 lo revisará.
- En Colombia el manifiesto lo presenta el transportador; el agente de carga internacional presenta la información de sus documentos hijos y del consolidado (Resolución 46 de 2019, **a verificar** artículo y plazo).
**Pregunta nueva N1** (ver sección 3) y cambio en la ficha:
- Ficha, «Un día normal», línea nueva: «**Hija y master:** en carga consolidada Carga Andina emite la guía hija (HAWB) o el B/L hijo a nombre del exportador y la aerolínea o naviera emite la master con Carga Andina como embarcador y su agente en destino como consignatario. En destino, el transportador entrega al consignatario de la master, que entrega al de la hija (fuentes: IATA e-AWB SOP, DHL; Res. 46 de 2019 a verificar).»

**Fuentes:** IATA, «e-AWB Standard Operating Procedures» (ejemplo, Bombay) https://www.iata.org/contentassets/b559d10aeb734d5196332b4953dcf312/e-awb-sop-bom.pdf · DHL Global Forwarding, «Air cargo documentation» https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/air-cargo-documentation.html · DIAN, Resolución 46 de 2019 https://normograma.dian.gov.co/DIAN/compilacion/docs/resolucion_dian_0046_2019.htm · DIAN, Resolución 39 de 2021 (modifica la 46) https://normograma.dian.gov.co/DIAN/compilacion/docs/resolucion_dian_0039_2021.htm — consultadas el 28 dic. 2026.

### C4. La carga que pierde la salida: el documento lleva la salida y la fecha reales
**Problema.** Las etapas 5 y 6 ya mandan a la etapa 7 consecuencias que dejan la carga para la siguiente salida: `LATER5.cut` (llega después del cierre), `cap` (sin espacio), `vgm` (contenedor no se carga), `LATER6.slot` (inspección termina después del cierre), `docs` (falta permiso), `insp` (retención más larga). La ficha y las preguntas no dicen qué hace el operador entonces. Lo que pasa en el oficio: el documento se emite con el **vuelo o la motonave reales** y la **fecha real** de embarque; emitirlo con la salida reservada es antedatar, y con carta de crédito la fecha de embarque es la fecha de emisión de la guía (o la fecha de vuelo anotada) y en el B/L la de la anotación «a bordo» (UCP 600 arts. 20 a ii y 23 a iii, a verificar texto). Si la nueva fecha pasa la fecha límite de embarque de la carta de crédito, eso explota en la etapa 8.
**Pregunta nueva N2** (sección 3) y cambio en la ficha:
- Ficha, «Errores típicos», fila nueva: «Emitir el documento con la salida o la fecha reservada cuando la carga salió en otra → documento falso (antedatado); con carta de crédito, discrepancia o embarque tardío (etapa 8); el agente en destino espera otro vuelo o motonave (etapa 9).»

**Fuentes:** ICC, UCP 600 (arriba) · ICC Banking Commission, «Recommendations … in respect of the requirements for an On board Notation» https://library.iccwbo.org/tfb/ps/Recommendations-of-the-Banking-Commission-in-respect-of-the-requirements-for-an-On-board-Notation.pdf — consultadas el 28 dic. 2026.

---

## 2. Hallazgos altos

### A1. Pregunta 5 (manifiesto): no se puede medir y confunde quién transmite
**Problema.** «Entiende que con eso queda certificado el embarque» no es una acción. Además, el manifiesto lo presenta el **transportador**; el operador de un agente de carga presenta la información de sus documentos hijos. La ficha dice «dentro de las 24 horas siguientes al embarque»: hay que confirmar desde qué momento corre (terminación del cargue o salida del medio de transporte) y si es igual en aéreo y marítimo (Res. 46 de 2019, art. 398, citado en los conceptos 1437 y 1079 de 2024; **a verificar** texto). Por último, la consecuencia «la DEX se retrasa… (etapa 8)» no tiene fuente: el banco de la etapa 8 no revisa la DEX. Lo que sí pasa es una sanción al obligado (régimen sancionatorio del Decreto 920 de 2023, **a verificar** la infracción exacta) y que la agencia no puede presentar la DEX.
**Texto propuesto (pregunta 5):** «Con el reloj del juego, el estudiante transmite a tiempo la información del embarque que le toca a su cargo (en consolidado, los documentos hijos ligados a la master; si el juego simula al transportador, el manifiesto) dentro del plazo de la Resolución 46 de 2019 contado desde el momento que diga la norma; la etapa marca la transmisión tardía o con datos que no cuadran con el documento.»
**Ficha, tabla de errores, fila 5 (nuevo texto):** «Manifiesto o documentos hijos fuera de plazo o con datos distintos del documento → el embarque no queda certificado a tiempo, la agencia no puede presentar la DEX y hay sanción al obligado (Decreto 920 de 2023, a verificar infracción).»
**Fuentes:** DIAN, Concepto 1437 de 2024 https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_1437_2024.htm · Concepto 1079 de 2024 https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_1079_2024.htm · Resolución 46 de 2019 (arriba) · Decreto 920 de 2023 https://normograma.dian.gov.co/DIAN/compilacion/docs/decreto_0920_2023.htm · Analdex, «Los 50 cambios del régimen sancionatorio (2a pte)» (26 jun. 2023) https://analdex.org/2023/06/26/los-50-cambios-del-regimen-sancionatorio-2a-pte/ — consultadas el 28 dic. 2026.

### A2. Pregunta 2 (documento): doble, «sabe que» no se mide, y en aéreo no hay elección de documento
**Problema.** Une escoger el documento y «saber» que la guía no es negociable. En aéreo no hay nada que escoger: siempre es guía aérea; la decisión real es el consignatario. En marítimo sí: B/L a la orden, B/L nominativo o sea waybill, según si hay que retener la mercancía hasta el pago. La pregunta debe medir esa decisión con la forma de pago que trae la cadena (`pi.pay`).
**Matriz que propongo para el juego** (marcar en la guía qué es regla y qué es **estimado del juego / práctica bancaria**):

| Forma de pago (etapa 2) | Marítimo | Aéreo |
|---|---|---|
| `lc` carta de crédito | B/L original, juego completo, como diga la carta (a la orden del banco emisor o a la orden con endoso en blanco) | Guía consignada a quien diga la carta (normalmente el banco emisor), notificar al comprador |
| `dp` cobranza D/P (URC 522) | B/L a la orden, endosado en blanco, enviado por los bancos | Guía al comprador = el comprador retira sin pagar (riesgo); consignarla al banco cobrador solo con su acuerdo previo (URC 522 art. 10, a verificar) |
| `cia` anticipo 30 % + 70 % antes del embarque | Sea waybill o B/L nominativo al comprador (ya pagó) | Guía al comprador |
| `oa`, `oa90` cuenta abierta | Sea waybill o B/L nominativo al comprador | Guía al comprador |

**Texto propuesto (pregunta 2):** «Con el modo y la forma de pago del caso, el estudiante escoge el tipo de documento (en marítimo: B/L a la orden, B/L nominativo o sea waybill) y el consignatario (comprador, banco que indique la carta de crédito o banco cobrador con acuerdo), y la etapa rechaza un documento que entrega la mercancía antes del pago cuando la forma de pago exige retenerla.»
**Fuentes:** ICC, URC 522 https://library.iccwbo.org/content/tfb/RULES/tfb-urc522-rules.htm · Bank Austria, guía de negocio documentario (cobranzas) https://www.bankaustria.at/files/PB_dokgeschaeft_ratgeber_E.pdf · Maersk, «Difference between bill of lading and sea waybill» (3 oct. 2023) https://maersk.com/logistics-explained/shipping-documentation/2023/10/03/difference-bill-of-lading-sea-waybill · Maersk, «Air waybill» (12 dic. 2024, T4 de la ficha) · UCP 600 (arriba) — consultadas el 28 dic. 2026.

### A3. Pregunta 3 (llenado) mezcla demasiado y trae el error de C1
**Problema.** Nueve datos en una pregunta, el consignatario mal planteado (C1) y «número de originales» igual para guía y B/L. La guía aérea tiene tres originales por el Convenio de Montreal (para el transportador, el consignatario y el expedidor), pero no se «presenta en juego» como el B/L: con carta de crédito va al banco el **original para el expedidor** (UCP 600 art. 23 a iv, a verificar). El B/L se emite en juego (normalmente 3/3) y la carta de crédito pide el **juego completo** (art. 20 a iv). Falta también la fecha que importa: emisión de la guía o anotación «a bordo» del B/L. Y falta el código de manejo especial que ya decide la etapa 5 (PEF, PER/PEP, GEN), que debe pasar a «Handling information» de la guía.
**Texto propuesto (pregunta 3):** «El estudiante llena el documento con los datos de las etapas anteriores, cada uno con su fuente: embarcador (factura), parte a notificar, aeropuerto o puerto de salida y destino (reserva), bultos y peso bruto (lista de empaque y recibo de la terminal), descripción, código de manejo especial de la reserva en aéreo, contenedor y precinto en marítimo, y la fecha de emisión o de anotación a bordo; en B/L, el número de originales que pide la forma de pago. La etapa marca cada casilla que no cuadra.»
**Ficha, línea 21:** cambiar «número de originales y fecha de embarque» por «en B/L, número de originales (juego completo si hay carta de crédito); en la guía, el original para el expedidor va al banco; fecha de emisión (guía) o de anotación a bordo (B/L)».
**Fuentes:** Convenio de Montreal de 1999, art. 7 (EUR-Lex) https://eur-lex.europa.eu/eli/convention/2001/539/oj/eng · UCP 600 (arriba) · IATA e-AWB SOP (arriba; la guía electrónica reemplaza el papel) — consultadas el 28 dic. 2026.

### A4. Pregunta 1 (recepción): el operador de un agente de carga no recibe el contenedor
**Problema.** En marítimo FCL, el contenedor lo recibe la **terminal portuaria** en la portería (con su comprobante de ingreso); el agente de carga compara ese ingreso con la reserva, la autorización y su documento. En aéreo, la carga se recibe en la bodega del agente (si consolida) o en la del operador de la aerolínea, donde se pesa y pasa por seguridad. La ficha no da tolerancias ni razones para rechazar, así que «aceptar, rechazar o dejar en espera» no se puede calificar. Además se cruza con el acta de inspección de la etapa 6 («rótulos», bultos, peso). Un detalle que solo conoce quien hace el trabajo: después de una **inspección física**, el contenedor sale con un **precinto nuevo** y el documento debe llevar ese número, no el de la reserva (**a verificar** en la práctica de la DIAN/Policía en Cartagena y Buenaventura; si no se confirma, marcar «estimado del juego»).
**Texto propuesto (pregunta 1):** «El estudiante compara el recibo de la terminal (bultos, peso de báscula, número de contenedor y de precinto) con la reserva, la autorización de la etapa 6 y la lista de empaque, y decide: embarcar, dejar en espera (carga retenida o sin autorización) o pedir corrección (precinto cambiado tras la inspección, peso fuera de la tolerancia que muestra la pantalla); la etapa nunca deja embarcar carga sin autorización.»
**Ficha, «Un día normal», Recepción:** agregar «En marítimo la terminal recibe el contenedor; el agente compara su comprobante de ingreso. Tolerancia de peso: estimado del juego (la del acta de la etapa 6, ≤ 1 %), a confirmar. Tras una inspección física el precinto puede cambiar.»
**Fuente:** práctica del oficio (T6 de la ficha) — **estimado del juego**; Aerocivil, RAC 160 (seguridad de la aviación civil, carga) https://www.aerocivil.gov.co/normatividad/RACHISTORICO2019JUNIO/RAC%20%20160%20-%20Seguridad%20de%20la%20Aviaci%C3%B3n%20Civil.pdf (versión histórica 2019; **a verificar** versión vigente) — consultada el 28 dic. 2026.

### A5. La ficha y G2/G3 no reciben las consecuencias que ya apuntan a la etapa 7
**Problema.** En el código hay consecuencias con `st:7` que la etapa 7 tiene que hacer aparecer: etapa 5 `cut`, `cap`, `req` (reserva con dato errado), `review`, `free` (detención), `alarm`, `vgm`; etapa 6 `docs`, `office`, `slot`, `insp`. G2 y G3 no las nombran. También: la forma de pago llega en `pi.pay` de la etapa 4 (no directo de la etapa 2), y **ninguna etapa produce el condicionado de la carta de crédito** que la etapa 7 necesita copiar (C1) y que la etapa 8 va a revisar.
**Texto propuesto (G2):** «Recibe de la etapa 2 (vía `pi.pay` de la etapa 4) la forma de pago y el Incoterm®; de la etapa 4 la factura y la lista de empaque; de la etapa 5 la reserva, la salida, el contenedor, el precinto, la VGM, el código de manejo y, en FCA, el agente designado del comprador; de la etapa 6 la SAE y su estado; **con las consecuencias marcadas para la etapa 7** (`cut`, `cap`, `req`, `review`, `free`, `alarm`, `vgm`, `docs`, `office`, `slot`, `insp`). Genera con la semilla del caso un extracto de la carta de crédito (o de la instrucción de cobranza) que entrega a la etapa 8 desde una sola fuente. Entrega a la etapa 8 el documento (tipo, número, emisor y firma como transportador o agente, consignatario, parte a notificar, flete, originales, fecha de embarque) y a la etapa 9 el consignatario de la master y el de la hija, si se exigen originales para retirar, el flete al cobro y la llegada estimada.»
**Fuente:** código del repositorio (`src/chain/stage05/data.js`, `src/chain/stage06/data.js`, `src/chain/stage04/cases.js`), leído el 28 dic. 2026.

### A6. Errores de la ficha sin fuente o con consecuencia dudosa
| Fila de la ficha | Problema | Nuevo texto |
|---|---|---|
| «Embarcar carga retenida → la carga se devuelve (etapa 9)» | Sin fuente. En la práctica el sistema y la terminal no dejan cargar sin autorización; si pasa, es infracción. | «Embarcar carga retenida o sin autorización → infracción aduanera del transportador y del agente (Decreto 920 de 2023, a verificar); en el juego la carga se baja y pierde la salida (estimado del juego).» |
| «B/L negociable para una cuenta abierta → el comprador no puede retirar la carga sin los originales» | Exagerado: puede retirarla cuando le lleguen los originales. | «B/L a la orden en cuenta abierta → hay que mandar los originales por mensajería; si llegan después que el barco, la carga paga almacenaje en destino o hay que pedir liberación sin originales (telex release) (etapa 9).» |
| «Flete "al cobro" en CPT/CIP o "prepagado" en FCA → cobro doble o carga detenida» | Los Incoterms® no regulan la anotación del flete; se deriva de quién contrató (A4/B4). Con carta de crédito, la carta suele pedir «freight prepaid». | Mantener, con la etiqueta: «regla del juego derivada de Incoterms® 2020 A4/B4 y de la carta de crédito; consecuencia: estimado del juego.» |

**Fuentes:** Decreto 920 de 2023 (arriba) · Flexport, «Bills of lading by transportation» https://www.flexport.com/help/bills-of-lading-by-transportation/ · Expeditors, «Original Bill of Lading vs. Sea Waybill» https://info.expeditors.com/horizon/original-bill-of-lading-vs.-sea-waybill — consultadas el 28 dic. 2026.

### A7. Artículos citados que hay que leer antes de programar
- T1 cita el **art. 360** del Decreto 1165 para definir el embarque. Las definiciones del decreto están en el **art. 3**; el 360 puede ser el del embarque dentro del régimen de exportación. **A verificar** cuál cita el oficio 30378 de 2019 y citar ese.
- T1 cita los **arts. 363 y 347**. **A verificar** que el 363 sea el de la certificación del embarque y que el Decreto 659 de 2024 no los haya cambiado.
- T2: «formato 1165» del manifiesto de salida. **A verificar** el número de formato vigente.
- El plazo para presentar la DEX después de la certificación sigue abierto (ficha, «A verificar»). Mientras no se lea, el juego no debe poner un plazo: solo el orden (certificación → DEX).

**Fuentes:** DIAN, Oficio 30378 de 2019 https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_30378_2019.htm · Decreto 1165 de 2019 https://normograma.dian.gov.co/DIAN/compilacion/docs/decreto_1165_2019.htm · DIAN, Oficio 17466 de 2025 https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_17466_2025.htm · DIAN, Oficio 914067 de 2021 https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_914067_2021.htm — consultadas el 28 dic. 2026.

---

## 3. Preguntas nuevas

| Id | Sección | Grupo | Texto propuesto | Cómo se mide | Por qué |
|---|---|---|---|---|---|
| N1 | Contenido | A | «En carga consolidada el estudiante emite la guía hija (o B/L hijo) a nombre del exportador y la liga a la master de la aerolínea o naviera, donde Carga Andina es el embarcador y su agente en destino el consignatario; la etapa marca una hija con los datos de la master o al revés.» | `grade.js`: campo por campo de hija y master; prueba con caso consolidado. | C3. Lo pide el oficio, el manifiesto y la etapa 9. |
| N2 | Contenido | A | «Si la carga pierde la salida reservada (llegó tarde, sin espacio, inspección después del cierre), el estudiante emite el documento con el vuelo o la motonave reales y la fecha real; la etapa rechaza la salida o la fecha de la reserva y, si hay carta de crédito, muestra si la nueva fecha pasa la fecha límite de embarque.» | `grade.js` compara vuelo/motonave y fecha con la salida real del caso; prueba con un `cut` o `slot` heredado. | C4. Hoy las consecuencias `st:7` de las etapas 5 y 6 no tienen dónde aterrizar. |

**No se agregan** (decisión razonada):
- **Mercancías peligrosas (declaración del expedidor, IATA DGR):** los productos de la cadena (flores, gulupa, uchuva, jabones y cremas, café verde, caramelos, vestidos de baño) normalmente no son mercancía peligrosa. Una pregunta enseñaría una tarea que en estos casos no aparece. Propuesta: una línea en la guía del cargo («en estos productos va "Not restricted"; un perfume con alcohol sí necesitaría declaración del expedidor») y nada más. Fuente: IATA, Dangerous Goods Regulations https://www.iata.org/en/publications/dgr · IATA, formulario de declaración del expedidor https://www.iata.org/contentassets/b08040a138dc4442a4f066e6fb99fe2a/en_form_nonrad.pdf — consultadas el 28 dic. 2026.
- **Seguridad de la carga aérea (expedidor reconocido, inspección por rayos X):** en Colombia la regula la Aerocivil (RAC 160) y la Policía Antinarcóticos ya inspecciona en la etapa 6. Una pregunta aquí repetiría la etapa 6. Propuesta: en la recepción aérea, la pantalla muestra «carga inspeccionada / segura» como dato del recibo; si falta, la carga queda en espera (estimado del juego). Para EE. UU. hay además datos anticipados de la guía hija antes de cargar (ACAS de CBP, regla ampliada del 21 nov. 2025); puede ir en el glosario. Fuentes: RAC 160 (arriba) · Federal Register, «Enhanced Air Cargo Advance Screening (ACAS)» (21 nov. 2025) https://www.federalregister.gov/documents/2025/11/21/2025-20606/enhanced-air-cargo-advance-screening-acas — consultadas el 28 dic. 2026.

---

## 4. Revisión pregunta por pregunta

Grupo A: se comprueba con el juego o con una prueba. Grupo B: necesita jugadores reales.

| # | Veredicto | Motivo | Texto propuesto | Cómo se mide | Grupo |
|---|---|---|---|---|---|
| 1 | Reescribir | A4: rol, tolerancias, cruce con la etapa 6. | Ver A4. | `grade.js`: decisión por caso; G7 garantiza una sola correcta. | A |
| 2 | Reescribir | A2: doble, «sabe que» no se mide, en aéreo no hay elección. | Ver A2. | Matriz modo × forma de pago; prueba sobre ≥1.500 casos. | A |
| 3 | Reescribir | A3 y C1. | Ver A3. | Casilla por casilla contra el kit. | A |
| 4 | Reescribir (menor) | Correcta, pero falta FCA (C2) y la carta de crédito. | «El flete va "prepagado" en CPT y CIP y "al cobro" en FCA, y coincide con lo que pide la carta de crédito si la hay; en FCA el estudiante lo revisa en el borrador del agente del comprador.» | Campo flete; caso FCA con borrador. | A |
| 5 | Reescribir | A1. | Ver A1. | Hora del juego vs. plazo; datos vs. documento. | A |
| 6 | Reescribir (menor) | Bien orientada; «la etapa muestra» no mide al estudiante. | «El estudiante avisa a la agencia de aduanas el número del documento (hija y master si hay consolidado) y la fecha de certificación; la etapa no deja pedir la DEX antes de la certificación.» | Botón bloqueado; campos del aviso. | A |
| 7 | Mantener | Sensación clara del cierre. | — | Encuesta. | B |
| 8 | Reescribir | No es una sensación sino una regla de diseño (va en G2/G3). | «Ver que los errores de las etapas 2, 5 y 6 (forma de pago, salida perdida, retención) cambian lo que se puede embarcar y escribir hace sentir que el envío es uno solo.» | Encuesta. | B |
| 9 | Mantener | Igual que en etapas 5 y 6. | — | Prueba de UI en celular. | A |
| 10 | Mantener | Buena; ayuda sin revelar. | — | Prueba de UI: ayuda por casilla no contiene el valor. | A |
| 11 | Reescribir (menor) | El agente de carga trabaja en una oficina de operaciones junto a la terminal, no es la terminal. | «El escritorio se reconoce como la oficina de operaciones de un agente de carga junto a la terminal (báscula y carga por la ventana, carpetas de guías y B/L, sello "ORIGINAL", impresora de etiquetas) y se distingue de la agencia de aduanas.» | Encuesta. | B |
| 12 | Reescribir (menor) | Agregar detalle real del número de guía y de la hija. | «La guía y el B/L se ven como documentos reales (casillas en el orden del formato IATA, "Not negotiable" en la guía, "ORIGINAL 1/3" en el B/L, número de guía con prefijo de 3 dígitos y 8 dígitos con dígito de control), con transportador, prefijo y logos ficticios.» | Encuesta + prueba del dígito de control. | B |
| 13 | Mantener | Transferible. | — | Pregunta abierta tras jugar. | B |
| 14 | Reescribir (menor) | Agregar la diferencia entre guía y B/L con carta de crédito. | «Después de jugar, el estudiante dice para una venta nueva (modo, Incoterm® y forma de pago) qué documento va, quién es el consignatario y si el flete es prepagado o al cobro, y por qué la guía con carta de crédito va al banco y no "a la orden".» | Pregunta abierta tras jugar. | B |
| 15 | Reescribir (menor) | Faltan términos que el estudiante va a leer. | «Los mensajes usan el lenguaje real (air waybill, house/master, bill of lading, sea waybill, shipper, consignee, notify party, freight prepaid/collect, shipped on board, clean, full set 3/3, to order, telex release, rolled over, cargo manifest) y cada término aparece en contexto.» | Lista contra el catálogo de textos. | A |
| 16 | Reescribir (menor) | En CPT/CIP el vendedor debe avisar al comprador (A10, a verificar); con carta de crédito el aviso puede ser un documento exigido. | «El estudiante redacta en inglés el aviso de embarque al comprador con el número de la guía o del B/L, el vuelo o la motonave reales, la fecha de embarque y la llegada estimada (grupo B mientras el juego redacte el correo).» | Campos del aviso. | A o B |

**Conteo resultante:** Contenido 8 (1, 2, 3, 4, 5, 6, N1, N2), Motivación 2, Usabilidad 2, Apariencia 2, Aprendizaje 2, Inglés 2. **Total 18** (el máximo). Si se quiere margen, fundir la 6 dentro de la 5 («transmitir y avisar a la agencia») deja 17.

**Tiempo de juego (10–15 min).** Ocho tareas de contenido no caben siempre. Propuesta: no todas salen en cada caso. Nivel 1 (inducción): aéreo, CPT, cuenta abierta, sin consolidado ni salida perdida (recepción, guía, flete, aviso: ~8 min). Nivel 2: marítimo con carta de crédito (B/L a la orden, originales, anotación a bordo: ~12 min). Nivel 3: aéreo consolidado con D/P o carta de crédito y una salida perdida heredada (hija/master, fecha real: ~15 min). Eso da la dificultad progresiva que hoy la rúbrica no pide (ver G9).

---

## 5. Cambios a la sección G

| G | Veredicto | Cambio propuesto |
|---|---|---|
| G1 | Reescribir | «Las tareas se hacen y no solo se leen: comparar el recibo de la terminal, decidir embarcar o dejar en espera, escoger documento y consignatario por modo y forma de pago, llenar la hija (y ligarla a la master), copiar la cláusula de la carta de crédito, transmitir dentro del plazo y avisar a la agencia. En FCA, entregar al agente del comprador y revisar su borrador. La etapa termina en la carga a bordo (o en espera) y la DEX habilitada.» |
| G2 | Reescribir | Ver A5. |
| G3 | Reescribir | Lista: embarcar carga retenida o sin autorización; aceptar precinto o peso que no cuadra; documento que entrega la mercancía antes del pago; consignatario distinto de la carta de crédito; guía «a la orden»; flete al revés; originales equivocados en B/L; hija con datos de la master; salida o fecha de la reserva cuando la carga salió en otra; transmisión tarde; falsa alarma en la recepción. «Cada error se detecta, se explica con su fuente y deja su consecuencia en la etapa 8 o 9.» |
| G4 | Reescribir (menor) | Agregar: «número de guía con o sin guion; fechas dd/mm/aaaa o 28 DEC 2026; nombre del banco con o sin "S.A."; "to order of" con o sin "the"; "consigned to" o solo el nombre. Se rechaza: guía "to order", B/L "to order" en cuenta abierta cuando se pidió sea waybill, fecha de la reserva en carga que salió después.» |
| G5 | Reescribir (menor) | Agregar «las cinco formas de pago (`cia`, `lc`, `dp`, `oa`, `oa90`), con y sin consolidado, y con consecuencias `st:7` heredadas de las etapas 5 y 6». |
| G6 | Mantener + | Agregar: «el extracto de la carta de crédito, el banco, los prefijos de guía y las motonaves son ficticios; ningún prefijo coincide con uno asignado por IATA (a verificar contra la lista).» |
| G7 | Reescribir (menor) | «En cada caso hay un solo documento y un solo consignatario correctos según la matriz; la salida real es una sola; en 2.000 casos jugar todo bien da 100 y dejar todo vacío da 0.» |
| G8 | Reescribir | «Los hechos que la etapa da por ciertos (embarque previa autorización; plazo y obligado del manifiesto y de los documentos hijos, Res. 46 de 2019; guía no negociable, IATA 600a; B/L a la orden negociable y en juego de originales; consignatario según la carta de crédito, UCP 600 arts. 14, 20 y 23; no consignar al banco cobrador sin acuerdo, URC 522 art. 10; tres originales de la guía, Convenio de Montreal art. 7) coinciden con la fuente fechada que cita la guía.» |
| G9 (nueva) | Agregar | «La práctica sube de dificultad: el nivel 1 no tiene consolidado, carta de crédito ni salida perdida; el nivel 3 tiene al menos dos de esas tres. Un caso de cada nivel se termina en 10–15 minutos en la prueba de UI.» |

---

## 6. Relevos de la cadena (qué necesita la etapa 7 y qué entrega)

**Necesita y hoy recibe:** Incoterm® y forma de pago (`pi.pay`, etapa 4 desde la 2); reserva, salida, contenedor, precinto y VGM (etapa 5); SAE y estado (etapa 6). Bien.
**Necesita y hoy no recibe:**
1. **Agente designado del comprador** en FCA (`buyerFwd` de la etapa 5): hay que pasarlo en el kit (C2).
2. **Código de manejo especial** de la reserva aérea (etapa 5, pregunta N3 de esa etapa): para la guía.
3. **Consecuencias `st:7`** de las etapas 5 y 6 (A5) y, de ellas, la **salida real** (C4).
4. **Precinto nuevo** si hubo inspección física en la etapa 6 (A4, a verificar).
5. **Condicionado de la carta de crédito o instrucción de cobranza:** ninguna etapa lo genera. Recomendación: la etapa 7 lo genera con la semilla y lo deja en el kit para la etapa 8 (una sola fuente), con consignatario, parte a notificar, flete, juego de originales, puerto/aeropuerto, fecha límite de embarque y plazo de presentación.

**Debe entregar a la etapa 8 (cobro y divisas):** tipo de documento y número; emisor y firma (como transportador o agente de un transportador con nombre); consignatario y parte a notificar; anotación de flete; limpio o con cláusulas; originales (juego completo en B/L; original del expedidor en guía); **fecha de embarque** (emisión de la guía o anotación a bordo), que la etapa 8 usa para el plazo de presentación de **21 días** después del embarque y dentro de la vigencia (UCP 600 art. 14 c, a verificar texto). La ficha hoy solo dice «fecha de embarque y consignatario»: queda corto.
**Debe entregar a la etapa 9 (agente en destino):** consignatario de la master (el propio agente en destino) y de la hija; si se exigen originales para retirar (B/L a la orden) o basta identificarse (sea waybill, guía); flete al cobro a pagar en destino (FCA); vuelo o motonave reales y llegada estimada; parte a notificar.

**Límite con la etapa 6:** la etapa 6 termina en la autorización (revisión de la etapa 6, hallazgo 2). La etapa 7 no repite la inspección: solo lee su resultado (autorizado, siguiente salida, retenido) y, si hubo física, el precinto nuevo.

---

## 7. Fuentes de esta revisión (consultadas el 28 dic. 2026 con WebSearch; solo se vieron título y dirección)

| Id | Fuente | Para qué |
|---|---|---|
| R1 | DIAN, Resolución 46 de 2019 y Resolución 39 de 2021. https://normograma.dian.gov.co/DIAN/compilacion/docs/resolucion_dian_0046_2019.htm · https://normograma.dian.gov.co/DIAN/compilacion/docs/resolucion_dian_0039_2021.htm | C3, A1, A7 |
| R2 | DIAN, Conceptos 1437 y 1079 de 2024; Oficios 30378 de 2019, 17466 de 2025 y 914067 de 2021. https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_1437_2024.htm · https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_1079_2024.htm · https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_30378_2019.htm · https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_17466_2025.htm · https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_914067_2021.htm | A1, A7 |
| R3 | DIAN, Decreto 1165 de 2019. https://normograma.dian.gov.co/DIAN/compilacion/docs/decreto_1165_2019.htm | A7 |
| R4 | DIAN, Decreto 920 de 2023 (régimen sancionatorio); Analdex, «Los 50 cambios del régimen sancionatorio (2a pte)», 26 jun. 2023. https://normograma.dian.gov.co/DIAN/compilacion/docs/decreto_0920_2023.htm · https://analdex.org/2023/06/26/los-50-cambios-del-regimen-sancionatorio-2a-pte/ | A1, A6 |
| R5 | ICC, UCP 600; ISBP edición 2023 (publicación 821). https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm · https://library.iccwbo.org/content/tfb/RULES/tfb-isbp-2023-rules.htm · ICC Suecia, borrador 2 de revisión de ISBP (ene. 2025, la edición puede cambiar) https://www.icc.se/wp-content/uploads/2025/01/ISBP-821-Revision-Draft-2.doc | C1, C3, C4, A2, A3, sección 6 |
| R6 | ICC Banking Commission, recomendación sobre la anotación a bordo. https://library.iccwbo.org/tfb/ps/Recommendations-of-the-Banking-Commission-in-respect-of-the-requirements-for-an-On-board-Notation.pdf | C4 |
| R7 | ICC, URC 522; Bank Austria, guía de negocio documentario. https://library.iccwbo.org/content/tfb/RULES/tfb-urc522-rules.htm · https://www.bankaustria.at/files/PB_dokgeschaeft_ratgeber_E.pdf | A2 |
| R8 | ICC, Incoterms® 2020; EDC, regla FCA. https://iccwbo.org/resources-for-business/incoterms-2020/ · https://www.edc.ca/en/article/incoterms-free-carrier-rule.html | C2, A6 |
| R9 | IATA, Resolución 600b (dic. 2019, T3 de la ficha); IATA e-AWB SOP; DHL, documentación de carga aérea. https://www.iata.org/contentassets/783ac75f30d74e32a8eaef26af5696b6/csc-600b-en-28dec2019.pdf · https://www.iata.org/contentassets/b559d10aeb734d5196332b4953dcf312/e-awb-sop-bom.pdf · https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/air-cargo-documentation.html | C1, C3, A3 |
| R10 | Convenio de Montreal de 1999 (EUR-Lex). https://eur-lex.europa.eu/eli/convention/2001/539/oj/eng | A3 |
| R11 | Maersk, «Difference between bill of lading and sea waybill» (3 oct. 2023); Flexport; Expeditors. https://maersk.com/logistics-explained/shipping-documentation/2023/10/03/difference-bill-of-lading-sea-waybill · https://www.flexport.com/help/bills-of-lading-by-transportation/ · https://info.expeditors.com/horizon/original-bill-of-lading-vs.-sea-waybill | A2, A6 |
| R12 | Australian Border Force, «Airway bill check digit formula» (dígito de control módulo 7). https://www.abf.gov.au/help-and-support/ics/integrated-cargo-system-(ics)/software-developers/reference-materials/check-digital-algorithms/airway-bill-check-digit-formula | Pregunta 12 |
| R13 | Aerocivil, RAC 160 (versión histórica 2019). https://www.aerocivil.gov.co/normatividad/RACHISTORICO2019JUNIO/RAC%20%20160%20-%20Seguridad%20de%20la%20Aviaci%C3%B3n%20Civil.pdf | A4, sección 3 |
| R14 | Federal Register, «Enhanced Air Cargo Advance Screening (ACAS)», 21 nov. 2025. https://www.federalregister.gov/documents/2025/11/21/2025-20606/enhanced-air-cargo-advance-screening-acas | Sección 3 |
| R15 | IATA, Dangerous Goods Regulations y formulario de declaración del expedidor. https://www.iata.org/en/publications/dgr · https://www.iata.org/contentassets/b08040a138dc4442a4f066e6fb99fe2a/en_form_nonrad.pdf | Sección 3 |

**Lo que se pudo contrastar y coincide con lo que se sabe del oficio:** la guía aérea no es negociable; el B/L a la orden es negociable y se emite en juego de originales; el sea waybill no es negociable; en CPT y CIP el vendedor contrata el transporte principal y en FCA el comprador; el manifiesto se presenta después del embarque y con eso se certifica; la DEX va después de la certificación. Todo sigue **a verificar en el texto**, porque solo se vieron títulos.

**Pendientes para quien programe la etapa:** (1) decidir el papel del estudiante en FCA (C2); (2) leer UCP 600 arts. 14, 20 y 23 y URC 522 art. 10 y escribir la matriz de la guía con su fuente; (3) leer el art. 398 de la Res. 46 (desde cuándo corren las 24 h y quién transmite qué); (4) confirmar los artículos 360 y 363 del Decreto 1165; (5) confirmar si cambia el precinto tras la inspección física; (6) generar el extracto de carta de crédito en el kit para la etapa 8; (7) actualizar el encabezado de la sección «Etapa 7» de la rúbrica cuando se acepten los cambios.
