/* Elige quién dibuja la escena.
   - Al arrancar dibuja el renderizador original (scene/*.js en un canvas 2D), para que la
     pantalla aparezca de inmediato.
   - Después carga Phaser de forma diferida. Si hay WebGL y nada falla, Phaser toma el
     control del ciclo de dibujo; si no, el original sigue solo (respaldo).
   - ?renderer=classic en la dirección, o G.renderer='classic', fuerza el original. */
import {store} from '../core/store.js';
import {stage} from '../core/util.js';
import {on} from '../core/events.js';
store.RENDERER='classic';
const webgl=()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(_){return false}};
export function wantPhaser(){return webgl()&&store.G.renderer!=='classic'&&!/[?&]renderer=classic\b/.test(location.search)}
let mod=null;
export async function startRenderer(){
 if(!wantPhaser())return 'classic';
 try{mod=await import('../phaser/game.js');const g=mod.startPhaser();
  await new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error('phaser timeout')),8000);g.events.once('ready',()=>{clearTimeout(t);ok()})});
  store.RENDERER='phaser';store.NATIVE_FX=true;
  const awake=()=>{if(store.RENDERER!=='phaser')return;try{mod.setAwake(!document.hidden&&!stage.classList.contains('off'))}catch(_){}};
  document.addEventListener('visibilitychange',awake);on('stage:mode',()=>setTimeout(awake,0));awake();
  /* if the browser takes the graphics card away (another tab, a sleeping laptop, a frame hidden in the page),
     the Phaser canvas turns black and stays black: the original renderer takes over at once */
  g.canvas.addEventListener('webglcontextlost',()=>toClassic('webgl context lost'),{once:true});
  return 'phaser'}
 catch(e){console.warn('Phaser no disponible, sigue el renderizador original:',e);store.RENDERER='classic';store.NATIVE_FX=false;
  try{mod&&mod.phaserGame()&&mod.phaserGame().destroy(true)}catch(_){}stage.classList.remove('phaser-on');return 'classic'}}
/* State of the Phaser loop, for the tests and the debug panel. */
function toClassic(why){if(store.RENDERER!=='phaser')return;console.warn('Escena: vuelve el renderizador original:',why);store.RENDERER='classic';store.NATIVE_FX=false;
 try{const g=mod&&mod.phaserGame();if(g)g.destroy(true)}catch(_){}const c=document.getElementById('phv');if(c)c.remove();stage.classList.remove('phaser-on')}
export function phaserState(){const g=mod&&mod.phaserGame();if(!g||!g.loop)return null;let rain=0;try{const sc=g.scene.getScene('stage');rain=sc&&sc.rain?sc.rain.getAliveParticleCount():0}catch(_){}return {sleeping:!g.loop.running,w:g.scale.width,h:g.scale.height,rain}}
