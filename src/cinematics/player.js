/* Reproductor de cinemáticas (versión 2). Dibuja cada toma en un canvas de pixel art: escenario,
   personajes de cuerpo completo animados, cámara y efectos. Encima van el cuadro de diálogo, las notas
   y las fichas de presentación en HTML, para que el texto se lea nítido.
   Se puede saltar (botón o Esc), avanzar a mano (toque, clic, Enter, espacio o →) o en automático.
   Con movimiento reducido: sin cámara, sin desplazamientos, sin animación y con el texto completo. */
import {store} from '../core/store.js';
import {app,esc,stage} from '../core/util.js';
import {L,ix,es} from '../i18n/i18n.js';
import {sp} from '../scene/sprites.js';
import {A} from '../audio/audio.js';
import {emit} from '../core/events.js';
import {go} from '../ui/router.js';
import {CINE} from './scenes.js';
import {fillText,famLabel} from './text.js';
import {speakLine,stopVoice,speaking} from '../voice/voices.js';
import {audioCue} from '../audio/cues.js';
import {setRain} from '../audio/sfx.js';
import {Pen} from './art/pen.js';
import {drawCharacter,charHeight} from './art/characters.js';
import {relight,lampsStart} from './art/relight.js';
import {pacer} from '../core/pace.js';
import {ROOMS,drawSet,drawSetFront,drawPlane,SET_TOP,SET_BOTTOM} from './art/sets.js';
import {fk} from '../data/trade.js';

/* reading pace: letters on screen, time per letter in automatic mode, shortest wait. «Calm» is the default. */
const PACES={calm:{type:42,read:105,min:5500,hold:1.8,guard:450},normal:{type:28,read:80,min:4000,hold:1.2,guard:350}};
const PACE=()=>store.CINE_PACE||PACES[store.G.cinePace==='normal'?'normal':'calm'];
/* back to the previous sentence, or to the last one of the previous shot */
function prev(){if(!C)return;clearTimeout(C.autoT);if(C.line>0){showLine(C.line-1);return}if(C.shot>0){const i=C.shot-1;showShot(i);const n=(C.scene.shots[i].lines||[]).length;if(n>1)showLine(n-1)}}
let C=null;
const T=t=>fillText(Array.isArray(t)?t[ix()]:t);
const NAMES={juan:['Juan, Export Manager','Juan, Export Manager'],narrator:['','']};
const FAMKEYS=['mom','sis','gma','dog'];
/* family slots follow the player's choices (mom or dad, sister or brother, grandma or grandpa, dog or cat) */
const charOf=a=>FAMKEYS.includes(a.char)?fk(a.char):a.char;
const ease=k=>k<.5?2*k*k:1-((-2*k+2)**2)/2;
const clamp=x=>Math.max(0,Math.min(1,x));

export function playCinematic(id,{onEnd,back,ctx}={}){
 const def=CINE[id],scene=typeof def==='function'?def(ctx||{}):def;if(!scene){onEnd&&onEnd();return}
 C={id,scene,shot:0,line:0,timer:null,typing:false,auto:!!store.G.cineAuto,onEnd,back:back||store.view,t0:performance.now(),shotT0:performance.now(),over:{},raf:0};
 store.CINE_ACTIVE=id;emit('cinematic:start',{id});go('cinematic')}
export const cinematicIds=()=>Object.keys(CINE);
export const cinematicPlaying=()=>!!C;

export function vCinematic(){
 if(!C){go('home');return}
 app.innerHTML=`<style>
header{display:none!important} /* the game bar would cover the Skip button */
.cin{position:fixed;inset:0;z-index:2;overflow:hidden;color:var(--ink);font-family:Inter,system-ui,sans-serif}
#cinCv{position:absolute;inset:0;width:100%;height:100%}
.cin .props{position:absolute;inset:0;pointer-events:none}
.cin .cdoc{animation-delay:inherit;position:relative;width:clamp(84px,10vw,124px);aspect-ratio:.78;background:linear-gradient(#fffaf0,#efe7d6);border-radius:3px;transform:rotate(calc(var(--r) * -.4));box-shadow:0 6px 14px #0007,inset 0 0 0 1px #d8ccb4;padding:12% 10%;display:flex;flex-direction:column;gap:9%}
.cin .cdoc::after{content:'';position:absolute;right:0;top:0;border-width:0 14px 14px 0;border-style:solid;border-color:#0d0c11 #0d0c11 #d8ccb4 #d8ccb4;opacity:.55}
.cin .cdoc i{display:block;height:4%;background:#b9b1a2;border-radius:2px;width:88%}.cin .cdoc i:nth-child(2){width:64%}.cin .cdoc i:nth-child(3){width:76%}.cin .cdoc i.s{width:40%;margin-top:auto}
.cin .cdoc b{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%) rotate(var(--r));font:400 clamp(11px,1.5vw,17px)/1 'Pixelify Sans',monospace;letter-spacing:.06em;color:var(--c);padding:6px 9px;border:3px solid var(--c);outline:1.5px solid var(--c);outline-offset:2px;border-radius:5px;opacity:.88;
 -webkit-mask:repeating-radial-gradient(circle at 30% 40%,#000 0 2px,#0009 3px,#000 4px);mask:repeating-radial-gradient(circle at 30% 40%,#000 0 2px,#0009 3px,#000 4px);animation:cdocHit .5s cubic-bezier(.3,1.6,.5,1) both;animation-delay:inherit}
@keyframes cdocHit{0%{transform:translate(-50%,-50%) rotate(var(--r)) scale(1.9);opacity:0}100%{transform:translate(-50%,-50%) rotate(var(--r)) scale(1);opacity:.88}}
html.calm .cin .cdoc b{animation:none}
.cin .prop>div[style*=Jersey]{background:rgba(13,12,17,.8);border-radius:10px;padding:10px 24px 12px;width:max-content;max-width:88vw}
.cin .prop{position:absolute;transform:translate(-50%,-50%);animation:cinPop .45s ease-out both}
@keyframes cinPop{from{opacity:0}to{opacity:1}}
html.calm .cin .prop,html.calm .cin .card{animation:none}
.cin .mini{font-size:14px;color:var(--soft);margin:0 0 8px;padding:0 0 8px;border-bottom:1px solid var(--line);line-height:1.35}.cin .mini b{color:var(--gold);font-family:'Pixelify Sans';font-size:17px}.cin .mini span{display:block;font-size:13px;margin-top:2px}.cin .mini[hidden]{display:none}
.cin .veil{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .45s}.cin .veil.on{opacity:1}
.cin .card{position:absolute;right:max(16px,4vw);top:14%;width:min(340px,80vw);background:var(--panelA);border:4px solid #0d0c11;border-left:8px solid var(--gold);border-radius:8px;box-shadow:0 8px 0 #0d0c11;padding:14px 16px;animation:cinCard .6s ease-out both}
@keyframes cinCard{from{transform:translateX(120%)}to{transform:none}}
.cin .card .nm{font:700 clamp(26px,4vw,38px) 'Pixelify Sans';color:var(--gold);line-height:1}.cin .card .rl{color:var(--soft);font-size:14px;margin:4px 0 10px}
.cin .card li{list-style:none;margin:5px 0;font-size:15px;display:flex;gap:8px}.cin .card ul{margin:0;padding:0}.cin .card li b{min-width:1.3em}
.cin .box{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(820px,calc(100% - 24px));background:var(--panelA);border:4px solid #0d0c11;border-radius:10px;box-shadow:0 8px 0 #0d0c11;padding:14px 16px 12px;cursor:pointer}
.cin .box.min{padding:8px 14px}.cin .box.min .who,.cin .box.min .txt,.cin .box.min .sub,.cin .box.min .mini,.cin .box.min .hint{display:none}.cin .box.min .bar{margin-top:0}
.cin .who{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.cin .who b{font-family:'Pixelify Sans';color:var(--gold);font-size:19px}
.cin .face{width:44px;height:44px;border-radius:6px;background:#4f7fae;display:grid;place-items:center;overflow:hidden;line-height:0}
.cin .txt{font-size:18px;line-height:1.5;min-height:3em}.cin .sub{font-size:15px;color:var(--soft);margin-top:4px;font-style:italic}
.cin .bar{display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px;flex-wrap:wrap}
.cin .dots{display:flex;gap:5px}.cin .dots i{width:9px;height:9px;background:var(--wall2)}.cin .dots i.on{background:var(--gold)}
.cin .top{position:absolute;top:calc(12px + env(safe-area-inset-top));right:12px;display:flex;gap:8px;z-index:3}.cin .top button{min-height:40px}
.cin .hint{font-size:13px;color:var(--soft)}
@media(max-width:699px){.cin .box{max-height:44vh;overflow:auto}.cin .txt{font-size:16px}.cin .sub{font-size:14px}.cin .hint,.cin .bk{display:none}.cin .bar{flex-wrap:nowrap}.cin .dots{flex-wrap:wrap;max-width:30%}.cin .bar .btn{white-space:nowrap;flex:none}.cin .top button{white-space:nowrap;padding:4px 10px;font-size:13px}.cin .card{top:auto;bottom:calc(46vh + 10px);right:10px;padding:10px 12px}.cin .card li{font-size:14px}}
</style>
<div class="cin" id="cin" role="dialog" aria-label="${esc(T(C.scene.title||['Story','Historia']))}">
 <canvas id="cinCv" aria-hidden="true"></canvas><div class="props" id="cinProps"></div><div class="veil ${store.RM?'':'on'}" id="cinV"></div>
 <div class="top"><button class="btn2" id="cinPace"></button><button class="btn2" id="cinAuto" aria-pressed="${C.auto}">${C.auto?L('Auto: on','Auto: sí'):L('Auto: off','Auto: no')}</button><button class="btn2" id="cinSkip">${L('Skip','Saltar')} &rsaquo;&rsaquo;</button></div>
 <div class="box" id="cinBox" aria-live="polite"><div class="mini" id="cinMini" hidden></div><div class="who" id="cinWho"></div><div class="txt" id="cinTxt"></div><div class="sub" id="cinSub"></div>
  <div class="bar"><div class="dots" id="cinDots"></div><span class="hint">${L('Tap, Enter or → to continue · Esc to skip','Toca, Enter o → para seguir · Esc para saltar')}</span><button class="btn2" id="cinMin" aria-label="${L('Hide or show the text','Minimizar o mostrar el texto')}" title="${L('Hide or show the text','Minimizar o mostrar el texto')}">▾</button><button class="btn2" id="cinBack" aria-label="${L('Previous sentence','Frase anterior')}">&lsaquo;<span class="bk"> ${L('Back','Atrás')}</span></button><button class="btn" id="cinNext">${L('Next','Siguiente')} &rsaquo;</button></div></div>
</div>`;
 const $=id=>document.getElementById(id);
 $('cinSkip').onclick=()=>finish(true);$('cinMin').onclick=e=>{e.stopPropagation();const b=$('cinBox').classList.toggle('min');e.currentTarget.textContent=b?'▴':'▾'};$('cinBack').onclick=e=>{e.stopPropagation();prev()};
 {const b=$('cinPace'),lab=()=>{b.textContent=store.G.cinePace==='normal'?L('Pace: normal','Ritmo: normal'):L('Pace: calm','Ritmo: pausado')};lab();b.onclick=e=>{e.stopPropagation();store.G.cinePace=store.G.cinePace==='normal'?'calm':'normal';lab();if(C&&C.auto&&!C.typing)armAuto()}}
 $('cinAuto').onclick=e=>{e.stopPropagation();C.auto=!C.auto;store.G.cineAuto=C.auto;e.target.setAttribute('aria-pressed',C.auto);e.target.textContent=C.auto?L('Auto: on','Auto: sí'):L('Auto: off','Auto: no');if(C.auto&&!C.typing)armAuto()};
 $('cinBox').onclick=e=>{if(!e.target.closest('button'))next()};$('cinNext').onclick=e=>{e.stopPropagation();next()};
 $('cinCv').onclick=()=>next();
 keyOff();document.addEventListener('keydown',onKey,true);
 showShot(0,true);loop();requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=document.getElementById('cinV');v&&v.classList.remove('on')}));
}
function onKey(e){if(!C||store.view!=='cinematic')return keyOff();if(e.key==='Escape'){e.preventDefault();finish(true)}else if(e.key==='ArrowLeft'){e.preventDefault();prev()}else if(['Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();next()}}
function keyOff(){document.removeEventListener('keydown',onKey,true)}

/* ---------- drawing ----------
   The canvas works at the screen's real resolution (up to 2x on phones), so nothing is blown up
   and nothing looks blurry. P is the old "logical pixel" size, kept so the framing stays the same. */
function layout(){const cv=document.getElementById('cinCv');if(!cv)return null;const Wc=innerWidth,Hc=innerHeight,P=Math.max(2,Math.round(Math.min(Wc,Hc)/225)),dpr=Math.min(2,window.devicePixelRatio||1);
 const W=Math.round(Wc*dpr),H=Math.round(Hc*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const box=document.getElementById('cinBox'),bt=box?box.getBoundingClientRect().top:Hc*.78,phone=Wc<700;
 const flCss=Math.min(Hc*.84,Math.max(Hc*.45,(phone?Hc*.62:bt)-6*P));
 /* device pixels per world unit before the camera zoom */
 const K=P*dpr*Math.min(1,Wc/(300*P));
 return {cv,W,H,K,fl:Math.round(flCss*dpr),phone}}
function loop(){if(!C)return;C.raf=requestAnimationFrame(loop);const now=performance.now();if(!PC.due(now))return;try{draw()}catch(e){console.error(e)}PC.done(performance.now()-now)}
const PC=pacer();
/* The scene is drawn in fixed world units: the floor at FL=170 and the room spread around x=200.
   The set always has the same width (SW), so nothing in it shifts while the camera moves. */
const FL=170,WX=200,SW=1000;
/* colour grade per set, applied over the whole picture (characters included), so everyone is lit by the room */
/* the light of each story set: how much the floor shines, the fog and the direction of the light */
const LOOK={street:{reflect:.6,fog:.4,sun:[.4,-.8,.6],sunCol:'#9fb4e8',bloom:1.2,lampK:1.2},ops:{reflect:.35,sunCol:'#bfe8ff',bloom:1.1},candle:{sunK:.35,sunCol:'#ff9a4a',lampK:1.3,fog:.12,bloom:1.2},dream:{fog:.5,ground:.8,bloom:1.3,sunCol:'#c9d0ff'},home:{reflect:.18,sunCol:'#ffd9a8'},exam:{sunCol:'#ffffff',sunK:.6,bloom:.12,fog:.03,lampK:.35}};
const GRADE={home:['#ffb35a',.10],office:['#ff9a5a',.07],booth:['#ffe0b0',.04],dream:['#5866c8',.12],street:['#3050a0',.14],ops:['#20a090',.07],candle:['#ff9a3a',.14],exam:['#ffffff',.04]};
function draw(){const Lo=layout();if(!Lo||!C)return;const {cv,W,H,K,fl}=Lo,ctx=cv.getContext('2d'),shot=C.scene.shots[C.shot],rm=store.RM;
 const now=performance.now(),el=(now-C.shotT0)/1000,t=rm?2:(now-C.t0)/1000;
 lampsStart();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,W,H);
 if(shot.bg==='airport'){if(shot.plane){const p=new Pen(ctx),pl=shot.plane,q=rm?1:clamp(el/(pl.dur||6)),e=q*q*(3-2*q);
   const X=W*(pl.from[0]+(pl.to[0]-pl.from[0])*e),Y=H*(pl.from[1]+(pl.to[1]-pl.from[1])*e),sc=(pl.s||1)*K*.9;
   /* the plane flies nose first, pitched up while it climbs */
   const ang=Math.atan2(-(pl.to[1]-pl.from[1])*H,(pl.to[0]-pl.from[0])*W);ctx.setTransform(sc,0,0,sc,X,Y);ctx.rotate(-Math.min(.35,Math.max(-.35,ang))*.8);drawPlane(p,-24,-4,1,1)}}
 else{
 const cam=shot.cam||{},from=cam.from||[1.25,0,0],to=cam.to||from,k=rm?1:ease(clamp(el/((cam.dur||1)*2.1))),c=[0,1,2].map(i=>from[i]+(to[i]-from[i])*k);
 const p=new Pen(ctx,.5);let z=c[0]*K,ox=W/2-z*(WX+c[1]),oy=fl-z*(FL+c[2]);
 const room=ROOMS.has(shot.bg);
 /* a phone in portrait: as close as the people of the shot allow, and centred on them, so there is less ceiling */
 if(Lo.phone&&!room&&H>W*1.3){const xs=(shot.actors||[]).map(a=>a.to&&a.to.x!=null?a.to.x:a.x).filter(x=>Math.abs(x)<150),lo=xs.length?Math.min(...xs):0,hi=xs.length?Math.max(...xs):0;z=Math.max(z,Math.min(z*1.42,W/(hi-lo+78)));const cx=xs.length?c[1]*.1+(lo+hi)/2*.9:c[1];ox=W/2-z*(WX+cx);oy=fl-z*(FL+c[2])}
 if(room){/* the shot's zoom still counts, but the ceiling never leaves an empty wall above it; phones show a wide strip instead */
  const bot=Math.min(H,fl+(H-fl)*.3),hh=Math.min(bot,Lo.phone?W*1.12:W*170/215),push=Math.max(1,Math.min(1.3,.86+c[0]*.24));z=hh/FL*push;ox=W/2-z*(WX+(Lo.phone?Math.max(-60,Math.min(60,c[1]*.8)):c[1]*.8));oy=bot-hh-(z*FL-hh)*.6}
 p.r(0,0,W,fl,room?'#0d0c11':SET_TOP[shot.bg]||'#0d0c11');p.r(0,fl,W,H-fl,SET_BOTTOM[shot.bg]||'#0d0c11');
 if(room){ctx.save();ctx.beginPath();ctx.rect(0,Math.max(0,oy),W,H);ctx.clip()}
 ctx.setTransform(z,0,0,z,ox,oy);
 const dx=WX-SW/2,o={W:SW,H:FL+Math.ceil((H-fl)/z)+60,fl:FL,t,cam:c[1]};
 const set=f=>{ctx.save();ctx.translate(dx,0);f(p,shot.bg,o);ctx.restore()};
 set(drawSet);
 const actors=(shot.actors||[]).map(a=>actorState(a,el,rm,t,WX,FL));
 const pc=new Pen(ctx,1);
 /* depth order: everyone at the characters' line is behind the front layer (counters, tables, consoles);
    only those placed nearer the camera (dy > 0, like the dog) are drawn over it */
 const near=a=>!a.behind&&(a.dy||0)>0;
 actors.filter(a=>!near(a)).sort((a,b)=>a.y-b.y).forEach(a=>drawActor(pc,a));
 set(drawSetFront);
 actors.filter(near).sort((a,b)=>a.y-b.y).forEach(a=>drawActor(pc,a));
 if(room)ctx.restore();
 /* light and depth over the whole frame: the room's colour, then a soft vignette */
 ctx.setTransform(1,0,0,1,0,0);const g=GRADE[shot.bg];
 if(g){ctx.save();ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=g[1]*3;ctx.fillStyle=g[0];ctx.fillRect(0,0,W,H);ctx.restore()}
 {const r=ROOMS.has(shot.bg),q=LOOK[shot.bg]||{};relight(cv,{px:z*.5,t,sun:[-.6,-.7,.8],sunK:.9,floor:fl+(room?999:0),reflect:.25,fog:.16,horizon:fl*.8,ground:.35,fogCol:(GRADE[shot.bg]||['#cdbfae'])[0],lampK:1,bloom:.8,...q,...(r?{bump:.25,sunK:.4,reflect:0,fog:.05,lampK:.3,bloom:.2}:{})})}
 const vg=ctx.createRadialGradient(W/2,H*.45,Math.min(W,H)*.3,W/2,H*.45,Math.hypot(W,H)*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 ctx.setTransform(z,0,0,z,ox,oy);
 /* name tags appear one after another */
 actors.forEach(a=>{if(a.tag&&(rm||el>=(a.tagAt||0)))tag(pc,a)});}
 /* cross-fade: the last frame of the previous shot fades out over the new one */
 if(C.prevCv){const q=(now-C.fadeT0)/(C.fadeDur*1000);if(q>=1)C.prevCv=null;else{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1-ease(clamp(q));ctx.drawImage(C.prevCv,0,0,W,H);ctx.globalAlpha=1}}
}
function actorState(a,el,rm,t,cx,fl){const ov=C.over[a.id]||{},hasMove=!!a.to,k=hasMove?(rm?1:clamp((el-(a.delay||0))/((a.dur||2)*1.35))):1,e=hasMove?(k<1?k:1):1;
 const x=cx+a.x+(hasMove?((a.to.x??a.x)-a.x)*e:0),y=fl+(a.dy||0)+(hasMove&&a.to.dy!=null?(a.to.dy-(a.dy||0))*e:0);
 const ln=(C.scene.shots[C.shot].lines||[])[C.line];
 return {...a,x,y,t:t+(a.id.length*.7),walk:hasMove&&k>0&&k<1&&!a.glide,pose:ov.pose||(hasMove&&k<1?'idle':a.pose),expr:ov.expr||a.expr,talk:!!(C.typing&&ln&&ln.who===a.id),still:store.RM}}
function drawActor(p,a){drawCharacter(p,charOf(a),a.x,a.y,a)}
function tag(p,a){const ch=charOf(a),txt=a.label?T(a.label):famLabel(a.char)||'';if(!txt)return;const y=a.y-charHeight(ch,a)-9;
 p.c.font="5px 'Pixelify Sans',monospace";const w=Math.ceil(p.c.measureText(txt).width)+6;p.r(a.x-w/2,y-1,w,8,'#15131b');p.r(a.x-w/2,y+7,w,.6,'#f2b84b');p.r(a.x-.6,y+7.6,1.2,1.2,'#15131b');p.text(txt,a.x,y+.5,'#f2b84b',5,undefined,'center')}

/* ---------- shots and lines ---------- */
function showShot(i,first){const shot=C.scene.shots[i],rm=store.RM,prev=C.scene.shots[C.shot];
 C.shot=i;C.line=0;C.over={};clearTimeout(C.timer);clearInterval(C.timer);
 /* keep the last frame to cross-fade from (no black flash between shots) */
 const cv=document.getElementById('cinCv');
 if(!first&&!rm&&cv&&cv.width){if(!C.prevCv)C.prevCv=document.createElement('canvas');const pc=C.prevCv;pc.width=cv.width;pc.height=cv.height;const x=pc.getContext('2d');x.clearRect(0,0,pc.width,pc.height);
  if(prev&&prev.bg==='airport'){/* the live scene is behind: fade it out with CSS instead */C.prevCv=null}else x.drawImage(cv,0,0);C.fadeT0=performance.now();C.fadeDur=shot.transition==='cut'?0:1.4}
 else C.prevCv=null;
 C.shotT0=performance.now();
 store.CINE_SKY=shot.sky!=null?shot.sky:null;
 /* rain sound only when it rains in this shot: the street, or softly through the window at home */
 store.CINE_RAIN=shot.rain!=null?shot.rain:shot.bg==='airport'?-1:({street:.9,home:.35,dream:.3}[shot.bg]||0);try{if(store.CINE_RAIN>=0)setRain(store.CINE_RAIN);A.setVol()}catch(_){}
 /* the live airport scene fades in and out smoothly */
 const toAir=shot.bg==='airport';stage.style.transition=rm||first?'none':'opacity .7s ease';
 if(toAir){stage.style.visibility='visible';stage.style.opacity=first||rm?'1':'0';requestAnimationFrame(()=>{stage.style.opacity='1'})}
 else{stage.style.opacity='0';const tok=C;clearTimeout(C.stageT);C.stageT=setTimeout(()=>{if(C===tok&&C.scene.shots[C.shot].bg!=='airport')stage.style.visibility='hidden'},rm||first?0:720)}
 /* phones: the character card goes, in short, inside the text box, so it does not cover the picture */
 const small=innerWidth<700,mini=document.getElementById('cinMini');
 if(mini){mini.innerHTML=shot.card&&small?`<b>${esc(T(shot.card.name))}</b> · ${esc(T(shot.card.role))}${shot.card.short?`<span>${esc(T(shot.card.short))}</span>`:''}`:'';mini.hidden=!(shot.card&&small)}
 const pr=document.getElementById('cinProps');if(pr)pr.innerHTML=(shot.props||[]).map(p=>`<div class="prop" style="left:${p.x}%;top:max(${small?150:112}px,${p.y}%);animation-delay:${rm?0:(p.delay||0)}s">${typeof p.html==='function'?p.html():p.html}</div>`).join('')+(shot.card&&!small?cardHTML(shot.card):'');
 liftStage(toAir);
 if(shot.music!==undefined)audioCue(shot.music);
 if(shot.sfx&&A[shot.sfx])try{A.init();A[shot.sfx]()}catch(_){}
 const d=document.getElementById('cinDots');if(d)d.innerHTML=C.scene.shots.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('');
 showLine(0)}
/* On a tall phone screen the live airport is drawn to the bottom of the screen, behind the text box: lift it
   by the height of the box, so Bogotá, El Dorado and the apron are seen and only sky goes under the box. */
function liftStage(on){const box=document.getElementById('cinBox'),tall=innerHeight>innerWidth*1.15;
 const px=on&&tall&&box?Math.round(innerHeight-box.getBoundingClientRect().top+8):0;stage.style.translate=px?`0 -${px}px`:''}
addEventListener('resize',()=>{if(C)liftStage(C.scene.shots[C.shot].bg==='airport')});
function cardHTML(c){return `<div class="card" role="note" style="animation-delay:${store.RM?0:(c.delay??2.4)}s"><div class="nm">${esc(T(c.name))}</div><div class="rl">${esc(T(c.role))}</div><ul>${c.traits.map(([ic,tx])=>`<li><b>${ic}</b><span>${esc(T(tx))}</span></li>`).join('')}</ul></div>`}

function showLine(k){if(!C)return;const shot=C.scene.shots[C.shot],lines=shot.lines||[],ln=lines[k];C.line=k;C.lineT0=performance.now();clearTimeout(C.timer);clearInterval(C.timer);stopVoice();{const b=document.getElementById('cinBack');if(b)b.disabled=!C.shot&&!k}
 const who=document.getElementById('cinWho'),txt=document.getElementById('cinTxt'),sub=document.getElementById('cinSub');if(!who||!txt)return;
 if(!ln){who.innerHTML='';txt.textContent='';sub.textContent='';C.typing=false;C.full='';armAuto(shot.hold||2.5);return}
 if(ln.who&&(ln.expr||ln.pose))C.over[ln.who]={...C.over[ln.who],...(ln.expr?{expr:ln.expr}:{}),...(ln.pose?{pose:ln.pose}:{})};
 const actor=(shot.actors||[]).find(a=>a.id===ln.who);
 const nm=ln.who&&NAMES[ln.who]?NAMES[ln.who][ix()]:(actor&&actor.char?famLabel(actor.char):'');
 who.innerHTML=nm?`${ln.who==='juan'?`<span class="face">${sp('bossTalk',40/32)}</span>`:''}<b>${esc(nm)}</b>`:'';
 const main=ln.en?ln.t[0]:T(ln.t),subT=ln.en&&es()?fillText(ln.t[1]):'';
 const who2=s0=>ln.vars&&ln.vars.who?s0.replace(/\{who\}/g,famLabel(ln.vars.who)):s0;
 const full=who2(fillText(main,!!ln.en));sub.textContent=who2(subT);C.full=full;
 /* English lines in the character's voice; the narration of a cinematic is also read aloud, in Spanish
    with the device's Spanish voice when the game is in Spanish, in English with the narrator otherwise */
 if(ln.en&&ln.who)speakLine(ln.who,full);else if(full&&!ln.en&&!store.G.mute)speakLine(es()?'narr_es':'narrator',full,{explicit:true});
 if(store.RM){txt.textContent=full;C.typing=false;armAuto();return}
 let i=0;C.typing=true;txt.textContent='';
 C.timer=setInterval(()=>{if(!C||!txt.isConnected)return;i+=1;txt.textContent=full.slice(0,i);if(i%5===0)A.tick();if(i>=full.length){clearInterval(C.timer);C.typing=false;armAuto()}},PACE().type)}
/* auto mode waits long enough to read calmly (about 13 characters per second, at least 3.5 s), and never
   moves on while a character is still speaking */
function armAuto(hold){if(!C)return;clearTimeout(C.autoT);if(!C.auto)return;const P=PACE(),ms=(hold?hold*1000*P.hold:0)||Math.max(P.min,(C.full||'').length*P.read);
 const tok=C,go=()=>{if(C!==tok)return;if(speaking()){C.autoT=setTimeout(go,1100);return}next(true)};C.autoT=setTimeout(go,ms)}
/* a second tap by accident does not skip a sentence that has just appeared */
function next(auto){if(!C)return;const now=performance.now();if(!auto&&now-(C.lineT0||0)<PACE().guard)return;clearTimeout(C.autoT);
 if(C.typing){clearInterval(C.timer);const t=document.getElementById('cinTxt');if(t)t.textContent=C.full;C.typing=false;armAuto();return}
 A.paper();const shot=C.scene.shots[C.shot];
 if(C.line<(shot.lines||[]).length-1){showLine(C.line+1);return}
 if(C.shot<C.scene.shots.length-1){showShot(C.shot+1);return}
 finish(false)}
function finish(skipped){if(!C)return;const c=C;C=null;stage.style.translate='';cancelAnimationFrame(c.raf);clearInterval(c.timer);clearTimeout(c.autoT);keyOff();stopVoice();
 clearTimeout(c.stageT);store.CINE_SKY=null;store.CINE_ACTIVE=null;store.CINE_RAIN=0;try{A.setVol()}catch(_){}stage.style.transform='';stage.style.transition='';stage.style.visibility='';stage.style.opacity='';
 emit('cinematic:end',{id:c.id,skipped});if(c.onEnd)c.onEnd(skipped);else go(c.back||'home')}
