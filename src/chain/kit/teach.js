/* Panel del profesor · lo que necesita para leer los códigos de las etapas hechas con el kit (st:'d2'…'d9'):
   nombre de la etapa, partes con su máximo y nombres de las reglas. Solo módulos sin DOM. */
import {RULE2} from '../stage02/data.js';
import {MAX2} from '../stage02/grade.js';
const P2=(en,es)=>[en,es];
export const TEACH={
 d2:{t:P2('Stage 2 · Negotiation and sale','Etapa 2 · Negociación y venta'),max:MAX2,rule:RULE2,
  parts:[['term',P2('Incoterm','Incoterm')],['price',P2('Prices','Precios')],['pay',P2('Payment','Pago')],['counter',P2('Counter-offer','Contraoferta')],['pi',P2('Pro forma','Proforma')]]}};
