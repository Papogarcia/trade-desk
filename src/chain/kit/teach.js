/* Panel del profesor · lo que necesita para leer los códigos de las etapas hechas con el kit (st:'d2'…'d9'):
   nombre de la etapa, partes con su máximo y nombres de las reglas. Solo módulos sin DOM. */
import {RULE2} from '../stage02/data.js';
import {MAX2} from '../stage02/grade.js';
import {RULE3} from '../stage03/data.js';
import {MAX3} from '../stage03/grade.js';
import {RULE4} from '../stage04/data.js';
import {MAX4} from '../stage04/grade.js';
import {RULE5} from '../stage05/data.js';
import {MAX5} from '../stage05/grade.js';
import {RULE6} from '../stage06/data.js';
import {MAX6} from '../stage06/grade.js';
const P2=(en,es)=>[en,es];
export const TEACH={
 d2:{t:P2('Stage 2 · Negotiation and sale','Etapa 2 · Negociación y venta'),max:MAX2,rule:RULE2,
  parts:[['term',P2('Incoterm','Incoterm')],['price',P2('Prices','Precios')],['pay',P2('Payment','Pago')],['counter',P2('Counter-offer','Contraoferta')],['pi',P2('Pro forma','Proforma')]]},
 d3:{t:P2('Stage 3 · Packing and cold chain','Etapa 3 · Empaque y cadena de frío'),max:MAX3,rule:RULE3,
  parts:[['plan',P2('Pallet plan','Plan de estiba')],['pallet',P2('ISPM 15','NIMF 15')],['label',P2('Marks','Rótulo')],['cold',P2('Cold chain','Frío')],['quality',P2('Inspection','Inspección')],['list',P2('Packing list','Lista')]]},
 d4:{t:P2('Stage 4 · Documents','Etapa 4 · Documentos'),max:MAX4,rule:RULE4,parts:[['inv',P2('Invoice','Factura')],['origin',P2('Origin','Origen')],['review',P2('Review','Revisión')]]},
 d5:{t:P2('Stage 5 · Booking','Etapa 5 · Reserva'),max:MAX5,rule:RULE5,parts:[['weight',P2('Weight','Peso')],['opt',P2('Departure','Salida')],['req',P2('Request','Solicitud')],['review',P2('Confirmation','Confirmación')],['truck',P2('Truck','Camión')]]},
 d6:{t:P2('Stage 6 · Customs clearance','Etapa 6 · Trámite aduanero'),max:MAX6,rule:RULE6,parts:[['docs',P2('Supports','Soportes')],['sae',P2('SAE','SAE')],['insp',P2('Inspection','Inspección')],['notice',P2('Notice','Aviso')]]}};
