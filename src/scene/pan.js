/* En una pantalla alta (celular), la escena del lobby se dibuja más grande y más ancha que la pantalla, para que se vean
   los detalles y no el cielo. La vista la recorre despacio de lado a lado, y el dedo la mueve a donde uno quiera. */
import {store} from '../core/store.js';
import {stage} from '../core/util.js';
const V={x:0,dir:1,max:0,hold:0,last:0,on:false,v:0};
/* vw: width of the drawing, w: width of the screen, both in CSS pixels */
export function setPan(vw,w){const max=Math.max(0,vw-w);if(max===V.max)return;const k=V.max?V.x/V.max:.42;V.max=max;V.x=max*k;stage.classList.toggle('wide',max>0);stage.style.setProperty('--vw',vw+'px');put();if(max&&!V.on){V.on=true;requestAnimationFrame(step)}}
const put=()=>stage.style.setProperty('--pan',(-V.x).toFixed(1)+'px');
function step(now){if(!V.max){V.on=false;return}requestAnimationFrame(step);const dt=Math.min(.1,(now-V.last)/1000);V.last=now;if(document.hidden||stage.classList.contains('off')||D.id!=null)return;
 /* the push of the finger dies out, then the slow walk goes on */
 if(Math.abs(V.v)>4){V.x=Math.max(0,Math.min(V.max,V.x-V.v*dt));V.v*=Math.pow(.04,dt);put();return}
 if(store.RM||store.FIXED_TT!=null||now<V.hold)return;const edge=Math.min(1,.12+Math.min(V.x,V.max-V.x)/90);V.x+=V.dir*11*edge*dt;if(V.x>=V.max){V.x=V.max;V.dir=-1}else if(V.x<=0){V.x=0;V.dir=1}put()}
const D={id:null,x:0,y:0,x0:0,go:false,t:0};
addEventListener('pointerdown',e=>{if(!V.max||stage.classList.contains('off')||(stage.classList.contains('shift')&&!stage.contains(e.target))||(e.target.closest&&e.target.closest('button,a,input,select,textarea,[role=dialog] .box,.modal')))return;D.id=e.pointerId;D.x=e.clientX;D.y=e.clientY;D.x0=V.x;D.go=false;D.t=performance.now();V.v=0},{passive:true});
addEventListener('pointermove',e=>{if(D.id!==e.pointerId)return;const dx=e.clientX-D.x;if(!D.go){if(Math.abs(dx)<8)return;if(Math.abs(e.clientY-D.y)>Math.abs(dx)){D.id=null;return}D.go=true}
 const x=Math.max(0,Math.min(V.max,D.x0-dx)),now=performance.now();V.v=V.v*.7-(x-V.x)/Math.max(.008,(now-D.t)/1000)*.3;D.t=now;V.x=x;put()},{passive:true});
const end=e=>{if(D.id!==e.pointerId)return;if(D.go){V.hold=performance.now()+9000;store.PANNED=performance.now();if(performance.now()-D.t>90)V.v=0}else V.v=0;D.id=null};
addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);
