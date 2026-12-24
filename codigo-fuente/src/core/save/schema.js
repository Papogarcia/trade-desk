/* Versión del formato de las partidas guardadas.
   0 = sin número (todas las versiones hasta la V5.1).
   1 = formato de la V5.1, con los campos que fixSlot completa para partidas antiguas.
   Para cambiar el formato: sube SCHEMA_VERSION y agrega MIGRATIONS[n], que recibe una partida
   en la versión n-1 y la devuelve en la versión n. Una migración solo agrega o ajusta campos;
   nunca borra progreso. Una partida de una versión más nueva que este juego se deja como está. */
export const SCHEMA_VERSION=1;
const MIGRATIONS={
 1:s=>s /* el ajuste real de las partidas antiguas lo hace fixSlot, como siempre */
};
export function migrateSlot(s){
 if(!s||typeof s!=='object')return s;
 let v=Number.isInteger(s.schemaVersion)?s.schemaVersion:0;
 while(v<SCHEMA_VERSION){v++;s=(MIGRATIONS[v]||(x=>x))(s)||s;s.schemaVersion=v}
 return s}
export function migrateGame(G){if(!Number.isInteger(G.schemaVersion)||G.schemaVersion<SCHEMA_VERSION)G.schemaVersion=SCHEMA_VERSION;return G}
