/* LTI 1.3 (Advantage, servicio de notas AGS): PREPARADO, NO IMPLEMENTADO.
   El envío de notas a la plataforma de la universidad (Moodle, Canvas, Blackboard, Brightspace…) se hace
   desde un servidor: el navegador nunca firma mensajes LTI ni guarda claves privadas.
   El juego solo prepara el puntaje con este formato y se lo entrega a ese servidor. */
/** Score de AGS a partir de un Result (platform/results.js). */
export function toAgsScore(result,{ltiUserId}){return {userId:ltiUserId,scoreGiven:result.score,scoreMaximum:result.max_score,
 activityProgress:'Completed',gradingProgress:'PendingManual', /* el profesor confirma la nota: el puntaje es sugerido */
 timestamp:result.completed_at,comment:`Trade Desk: precisión ${result.detail&&result.detail.accuracy!=null?Math.round(result.detail.accuracy*100)+'%':'sin datos'}`}}
export async function sendToLti(){throw new Error('LTI 1.3 aún no está conectado. Ver docs/fase6/PLATAFORMA.md')}
