/* Supabase (Auth + Postgres + RLS): PREPARADO, NO IMPLEMENTADO.
   Cuando se active:
   - el modo invitado sigue existiendo (adapters/local.js) y la partida local se puede subir al iniciar sesión;
   - la clave pública (anon) va en la configuración; nunca la clave de servicio;
   - las reglas RLS de docs/fase6/PLATAFORMA.md impiden que un estudiante lea datos de otro.
   Este archivo no importa el SDK todavía, para no agregar peso al juego. */
export function createSupabaseStore(/* {url, anonKey} */){
 const no=()=>{throw new Error('Supabase aún no está configurado. Ver docs/fase6/PLATAFORMA.md')};
 return {whoAmI:no,loadGame:no,saveGame:no,submitResult:no}}
