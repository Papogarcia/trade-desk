/* Registro de las etapas 2 a 9 hechas con el kit común. En el juego publicado una etapa se abre solo cuando está
   cerrada (ficha, preguntas, construcción, pruebas y sabotaje): se agrega a OPEN. En el build de pruebas todas las
   registradas se abren, para poder probarlas antes de cerrarlas. */
import {CHAIN_STAGES} from './stage0/data.js';
import {STAGE2} from './st02.js';
import {STAGE3} from './st03.js';
import {STAGE4} from './st04.js';
import {STAGE5} from './st05.js';
import {STAGE6} from './st06.js';
export const STAGE_KITS={2:STAGE2,3:STAGE3,4:STAGE4,5:STAGE5,6:STAGE6};
const OPEN=[6];
const TEST=typeof import.meta!=='undefined'&&import.meta.env&&import.meta.env.MODE==='test';
for(const n of Object.keys(STAGE_KITS))CHAIN_STAGES[n].ready=OPEN.includes(+n)||!!TEST;
