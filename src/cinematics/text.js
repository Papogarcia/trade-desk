/* Textos de las cinemáticas: {name}, {M} (mamá o papá), {S} (hermanita o hermanito), {G} (abuela o abuelo), {D} (mascota). */
import {store} from '../core/store.js';
import {L,ix} from '../i18n/i18n.js';
import {FAMK,famN,fk} from '../data/trade.js';
export const famWord=k=>FAMK[k][fk(k)][ix()];
export const famLabel=k=>k==='dog'?famN('dog'):famWord(k)+(famN(k)?' '+famN(k):'');
export function fillText(s,en){const nm=store.S&&store.S.name?store.S.name:(en?'analyst':L('analyst','analista'));
 return String(s).replace(/\{name\}/g,nm).replace(/\{([MSG])\}/g,(_,c)=>{const k={M:'mom',S:'sis',G:'gma'}[c];return famWord(k).toLowerCase()+(famN(k)?' '+famN(k):'')}).replace(/\{D\}/g,famN('dog'))}
