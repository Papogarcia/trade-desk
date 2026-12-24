/* Interfaces para cuando existan cuentas, clases y la conexión con la plataforma de la universidad.
   Todavía NO hay cuentas, base de datos ni LTI: hoy solo funciona el modo invitado (guardado local).
   Lo que sigue define la forma de los datos, para que conectar Supabase o LTI 1.3 después no obligue
   a cambiar el juego. */

/** Resultado de una actividad, en el formato que espera la plataforma (y la tabla `results`).
 * @typedef {Object} Result
 * @property {string} user_id      identificador del estudiante (de la cuenta o de LTI)
 * @property {string} class_id     clase o curso
 * @property {string} activity_id  actividad, por ejemplo 'trade-desk-nivel-1'
 * @property {number} score        puntaje sugerido (0 a max_score)
 * @property {number} max_score    100
 * @property {string} completed_at fecha ISO 8601
 * @property {Object} [detail]     resumen: precisión, lecciones, turnos, minutos y errores frecuentes
 */

/** Dónde se guardan las partidas y los resultados. El juego solo habla con esta interfaz.
 * @typedef {Object} ProgressStore
 * @property {() => Promise<{user_id:string|null, guest:boolean}>} whoAmI
 * @property {() => Promise<Object>} loadGame            el objeto G (ranuras y ajustes)
 * @property {(G:Object) => Promise<void>} saveGame
 * @property {(r:Result) => Promise<{ok:boolean, id?:string}>} submitResult
 */

/** Builds a Result from a summary (platform/summary.js). */
export function buildResult(summary,{userId,classId,activityId,completedAt=new Date().toISOString()}){
 if(!userId||!classId||!activityId)throw new Error('userId, classId y activityId son obligatorios');
 return {user_id:userId,class_id:classId,activity_id:activityId,score:summary.score,max_score:summary.maxScore,completed_at:completedAt,
  detail:{accuracy:summary.accuracy,lessons:summary.lessonsDone,lessons_total:summary.lessonsTotal,shifts:summary.shifts,minutes:summary.minutes,level:summary.level,top_errors:summary.missed.slice(0,5)}}}
