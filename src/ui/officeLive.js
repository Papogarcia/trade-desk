/* ui/officeLive.js — the review and interview scene: Juan at his desk, drawn live on a canvas
   with the same art as the cinematics: the apron through the window (a plane taking off, the loader, the
   tug), the flag moving, steam from the coffee, planes along the routes on the map and a clock with the
   player's own time. With reduced motion it is drawn still and only the clock moves, once a second. */
import {store} from '../core/store.js';
import {pacer} from '../core/pace.js';
import {Pen} from '../cinematics/art/pen.js';
import {drawJuanScene} from '../cinematics/art/sets.js';
import {relight,lampsStart} from '../cinematics/art/relight.js';
import {hourOf} from '../chain/art/lux.js';
const T0=performance.now();
function run(cv){const ctx=cv.getContext('2d');let last=0,talkAt=-1e9,was=false;const pc=pacer();
 const frame=now=>{if(!cv.isConnected)return;
  const still=!!store.RM,dpr=Math.min(2,window.devicePixelRatio||1),r=cv.getBoundingClientRect(),Wp=Math.round(r.width*dpr),Hp=Math.round(r.height*dpr);
  if(Wp&&Hp&&!document.hidden&&(pc.due(now)||!last)){last=now;const c0=performance.now();if(cv.width!==Wp||cv.height!==Hp){cv.width=Wp;cv.height=Hp}
   const H=r.height<350?130:150,z=Hp/H;
   /* the dialogue flickers .talk on #jbig while Juan is saying a line: that is the signal for mouth and hand */
   const talkOn=!!document.getElementById('jbig')?.classList.contains('talk');if(talkOn||was)talkAt=now;was=talkOn;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,Wp,Hp);ctx.setTransform(z,0,0,z,0,0);ctx.imageSmoothingEnabled=false;
   try{lampsStart();const d=hourOf(new Date());drawJuanScene(new Pen(ctx,.5),{W:Wp/z,H,t:still?2:(now-T0)/1000,now:new Date(),level:store.ivLevel,talk:!still&&now-talkAt<300,still,lang:store.G.lang});relight(cv,{px:z*.5,t:still?2:(now-T0)/1000,day:d.day,sunCol:d.gold>.3?'#ffc080':'#fff1d6',sunK:.9,floor:Hp*.85,reflect:.12,fog:.14,horizon:Hp*.5,ground:.5,fogCol:'#d8c4a8',lampK:.9})}catch(e){console.warn(e);return}pc.done(performance.now()-c0)}
  if(still)setTimeout(()=>requestAnimationFrame(frame),1000);else requestAnimationFrame(frame)};
 requestAnimationFrame(frame)}
/* starts every office canvas on the page that is not running yet */
export function mountOfficeLive(){document.querySelectorAll('canvas.olive:not([data-on])').forEach(cv=>{cv.dataset.on='1';run(cv)})}
