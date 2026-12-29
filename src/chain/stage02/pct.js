import {num} from '../kit/num.js';
/* a percentage typed with one separator is a decimal, even with three figures after it (10.725 is not ten thousand) */
export const pct=v=>{const s=String(v==null?'':v).replace(/[\s%]/g,'');return /^\d+([.,]\d+)?$/.test(s)?Number(s.replace(',','.')):num(s)};
