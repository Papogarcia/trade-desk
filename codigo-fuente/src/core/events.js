/* Bus de eventos entre la lógica y lo visual (Phaser, cinemáticas, sonido).
   La lógica avisa lo que pasó; quien dibuja o suena decide cómo mostrarlo. Nadie guarda estado aquí.
   Eventos: 'scene:event' {kind, c}  ·  'case:decided' {ok, perfect, level}  ·  'stage:mode' {mode}
            'day:ended' {}  ·  'cinematic:start'/'cinematic:end' {id}  ·  'voice:start'/'voice:end' {who} */
const H=new Map();
export const on=(type,fn)=>{if(!H.has(type))H.set(type,new Set());H.get(type).add(fn);return ()=>H.get(type).delete(fn)};
export const emit=(type,detail={})=>{const s=H.get(type);if(!s)return;for(const fn of [...s]){try{fn(detail)}catch(e){console.error(e)}}};
