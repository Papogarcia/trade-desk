# Etapa 6 · Trámite aduanero — ficha del cargo

**Estado:** borrador escrito antes de programar (28 dic. 2026); preguntas revisadas por un agente aparte. Pendiente de validación por expertos. Antes de programar falta confirmar: el artículo vigente del Decreto 1165 de 2019 que convierte la SAE en DEX (la fuente A4 es de 2008), el uso de la reserva como documento soporte y los plazos de los datos provisionales.

## Cargo
**Auxiliar de agencia de aduanas** de una agencia ficticia (Agencia de Aduanas Altiplano, la misma de los borradores de la etapa 4) que representa a Ruta Andina Export S.A.S. ante la DIAN. Arma la solicitud de autorización de embarque, revisa los documentos soporte y los vistos buenos, atiende la inspección y sigue el envío hasta que la solicitud se vuelve declaración de exportación.

## Un día normal (proceso real, Decreto 1165 de 2019)
- El trámite empieza con la **solicitud de autorización de embarque (SAE)** en el sistema de la DIAN (art. 347 del Decreto 1165 de 2019, citado por la DIAN en el oficio 6626 de 2026; fuente A1).
- Antes de presentarla, los **vistos buenos** que pida el producto deben estar tramitados (MinCIT, «Cómo exportar bienes»; fuente A2). En el juego: **certificado fitosanitario del ICA** para flores, fruta fresca y café verde (fuentes V1–V2); para el café, además, los trámites ante la **Federación Nacional de Cafeteros** (registro de exportador, anuncio de exportación, contribución cafetera, repeso y muestra de calidad; fuente V3); para cosméticos, dulces y vestidos de baño, **ningún visto bueno de exportación** por regla general: el INVIMA expide certificados de exportación solo a solicitud del usuario y pide visto bueno de exportación solo para productos específicos (fuentes V4–V5). Pedir un visto bueno que no aplica es una trampa del juego.
- El sistema decide si el embarque es **automático**, con **inspección documental** o con **inspección física**; la física se hace en la terminal del puerto, de la aerolínea o en el lugar autorizado (A2). La inspección es **simultánea**: DIAN, Policía Antinarcóticos, ICA e INVIMA actúan a la vez a partir de la información de la SAE, a través del Sistema Integrado de Inspección Simultánea (SIIS) de la VUCE (fuente A6); en carga agrícola la Policía Antinarcóticos inspecciona con frecuencia (A3).
- Autorizado el embarque, embarcada la mercancía y **certificado el embarque** por el transportador, la SAE se convierte en **declaración de exportación (DEX)** (A4).

## Qué recibe (de las etapas 4 y 5)
Factura comercial, lista de empaque, prueba de origen, borrador de DEX corregido (etapa 4); reserva, salida, contenedor y precinto, VGM y hora de llegada a la terminal (etapa 5).

## Qué decide y hace (se juega haciendo)
1. **Documentos soporte:** confirmar que están la factura, el documento de transporte o la reserva, el mandato de la agencia y los vistos buenos que pide el producto.
2. **Diligenciar la SAE:** subpartida, cantidad, pesos, valor FOB en USD, fletes y seguros aparte, país de destino, aduana de salida y lugar de inspección.
3. **Atender la inspección** (si sale): comparar lo declarado con los documentos y lo encontrado, y resolver diferencias.
4. **Seguir el embarque** hasta la certificación y la DEX.

## Qué entrega (a las etapas 7 y 8)
Embarque autorizado (o retenido), número de SAE y de DEX, valor FOB declarado (base del reintegro de divisas en la etapa 8).

## Errores típicos y lo que cuestan (a confirmar con la revisión)
| Error | Consecuencia creíble más adelante |
|---|---|
| Presentar la SAE sin el visto bueno que pide el producto | La SAE no se acepta o la carga se retiene; se pierde el cierre (etapa 7). |
| Valor FOB distinto de la factura | Inspección documental y demora; diferencia en el reintegro (etapa 8). |
| Pesos o bultos distintos de la lista de empaque | La inspección física encuentra la diferencia (etapa 6) y el embarque se demora. |
| Lugar de inspección o aduana de salida equivocados | La carga no llega a tiempo al cierre (etapa 7). |

## Fuentes (consultadas el 28 dic. 2026)
| Id | Fuente | Para qué |
|---|---|---|
| A1 | DIAN, oficio 6626 de 2026 (normograma): el trámite de exportación inicia con la SAE (art. 347 del Decreto 1165 de 2019). https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_6626_2026.htm | Inicio del trámite |
| A2 | MinCIT, «Cómo exportar bienes»: vistos buenos antes de la DEX; el sistema determina inspección física, automática o documental. https://www.mincit.gov.co/mincomercioexterior/como-exportar/bienes | Vistos buenos e inspección |
| A3 | Gobernación de Cundinamarca, «Ruta exportadora · productos agroindustriales»: inspección documental o física, planilla de traslado a zona primaria, inspección de la Policía Antinarcóticos. https://cundinet.cundinamarca.gov.co/portal/asuntos-internacionales/documentos/1170-ruta-exportadora-productos-agroindustriales.pdf | Carga agrícola |
| A4 | Decreto 1530 de 2008 (modificó el 2685 de 1999, hoy derogado por el 1165 de 2019): autorizado el embarque, embarcada la mercancía y certificado el embarque, la SAE se convierte en declaración de exportación. https://colombia.justia.com/nacionales/decretos/decreto-no-1530/gdoc — **a verificar el artículo equivalente vigente en el Decreto 1165 de 2019.** | SAE → DEX |
| V1 | ProColombia, «Guía para la solicitud del certificado fitosanitario para exportación ante el ICA» (requisito para exportar mercancías de origen vegetal). https://co-nectados.procolombia.co/system/files/2024-05/guia_fitosanitario_0.pdf | Fitosanitario |
| V2 | ICA, Resolución 2191 de 2024 (registro de exportador de flores) y Resolución 824 de 2022 (registro de lugares de producción, exportadores y empacadoras de vegetales frescos). https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_ica_2191_2024.htm · https://normograma.invima.gov.co/compilacion/docs/resolucion_ica_0824_2022.htm | Registros ICA |
| V3 | Federación Nacional de Cafeteros y ProColombia, «Aspectos de café» (registro de exportador, anuncio de exportación, contribución cafetera, certificado de repeso, muestra de calidad). https://federaciondecafeteros.org/app/uploads/2025/09/cartilla-procolombia-aspectos-de-cafe.pdf | Café |
| V4 | INVIMA, «Acceso a mercados internacionales»: certificados de venta libre y de no requiere registro sanitario con fines de exportación, a solicitud del usuario. https://invima.gov.co/el-instituto/acceso-a-mercados-internacionales | Cosméticos y alimentos |
| V5 | INVIMA, instructivo de vistos buenos de exportación (productos con cannabis, componentes anatómicos y otros específicos). https://www.invima.gov.co/biblioteca/preview/146105 — **a verificar la lista completa.** | Vistos buenos INVIMA |
| A6 | MinCIT, «Sistema Integrado de Inspección Simultánea – SIIS» de la VUCE: integra DIAN, Policía Antinarcóticos, ICA e INVIMA y las terminales; el proceso inicia con la información de la SAE que envía MUISCA. https://www.mincit.gov.co/mincomercioexterior/temas-de-interes/modulo-vuce-inspeccion-simultanea | Inspección simultánea |
| A5 | DIAN, formulario 600 (DEX): casillas de valor FOB, fletes y seguros (misma fuente que la etapa 4). | Datos de la DEX |
