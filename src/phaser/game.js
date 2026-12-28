/* Escena del aeropuerto y de la caseta en Phaser 4 (fase 2).
   Phaser maneja el ciclo de dibujo, la pausa, la cámara y los efectos del clima. Los edificios,
   aviones, vehículos y personajes los sigue dibujando el código de la escena original (scene/*.js)
   sobre su propio canvas, que Phaser usa como textura; así no se pierde ningún detalle.
   Encima, Phaser dibuja de forma nativa: lluvia, salpicaduras, rayos y la sacudida del sello.
   Se carga de forma diferida (import dinámico) y solo si hay WebGL. */
import Phaser from 'phaser';
import {store} from '../core/store.js';
import {stage} from '../core/util.js';
import {on} from '../core/events.js';
import {cv,drawScene,sizeStage,wx,skyCol} from '../scene/scene.js';

const FPS_MS=33; /* the original scene ran at about 30 frames per second; keep it */
let game=null;
/* menu backgrounds move slowly: 20 frames per second is enough there and saves battery and processor */
const frameMs=()=>/\b(title|chainhub)\b/.test(stage.className)?50:FPS_MS;

class StageScene extends Phaser.Scene{
 constructor(){super('stage')}
 create(){
  this.last=0;this.tw=0;this.th=0;this.world=null;
  this.makeDot('drop',1,6,'#d9e2ee');this.makeDot('splash',2,1,'#e6eef8');
  this.rain=this.add.particles(0,0,'drop',{x:{min:-40,max:this.scale.width+40},y:-10,lifespan:900,speedY:{min:420,max:560},speedX:{min:-70,max:-40},
   rotate:8,alpha:{start:.5,end:.25},quantity:0,frequency:16,emitting:false}).setDepth(2);
  this.splash=this.add.particles(0,0,'splash',{x:{min:0,max:this.scale.width},y:{min:this.scale.height*.72,max:this.scale.height},lifespan:260,
   scale:{start:1,end:2},alpha:{start:.55,end:0},quantity:0,frequency:40,emitting:false}).setDepth(2);
  this.bolt=this.add.graphics().setDepth(3);this.flashT=-1;
  this.off=[on('case:decided',()=>{if(!store.RM&&!store.CINE_ACTIVE&&this.isOutdoor()===false)this.cameras.main.shake(90,.004)}),
   on('scene:event',e=>{if(!store.RM&&!store.CINE_ACTIVE&&e.kind==='go'&&this.isOutdoor()===false)this.cameras.main.shake(60,.002)})];
  this.events.once('destroy',()=>this.off.forEach(f=>f()));
 }
 makeDot(key,w,h,col){if(this.textures.exists(key))return;const g=this.make.graphics({x:0,y:0},false);g.fillStyle(Phaser.Display.Color.HexStringToColor(col).color,1);g.fillRect(0,0,w,h);g.generateTexture(key,w,h);g.destroy()}
 isOutdoor(){return !stage.classList.contains('shift')}
 syncWorld(){
  if(!sizeStage())return false;
  if(cv.width!==this.tw||cv.height!==this.th||!this.world){
   this.tw=cv.width;this.th=cv.height;this.scale.resize(this.tw,this.th);
   if(this.textures.exists('world'))this.textures.remove('world');
   this.worldTex=this.textures.addCanvas('world',cv);
   if(this.world)this.world.setTexture('world');else this.world=this.add.image(0,0,'world').setOrigin(0,0).setDepth(0);
   this.rain.updateConfig({x:{min:-40,max:this.tw+40}});
   this.splash.updateConfig({x:{min:0,max:this.tw},y:{min:this.th*.72,max:this.th}});
  }
  return true}
 update(){
  const now=performance.now();if(now-this.last<frameMs())return;this.last=now;
  if(!this.syncWorld())return;
  const tt=store.RM?30:(store.FIXED_TT!=null?store.FIXED_TT:now/1000); /* FIXED_TT: solo para pruebas */
  try{drawScene(tt)}catch(e){if(!this.warned){this.warned=1;console.warn('scene draw failed:',e)}}this.worldTex.refresh();
  this.weather(tt);
 }
 weather(tt){
  const out=this.isOutdoor()&&!store.RM,w=out?wx(tt):{r:0},r=w.r||0,night=out?skyCol().n:0;
  if(r>0){const heavy=w.heavy;this.rain.frequency=heavy?6:16;this.rain.quantity=heavy?3:1;this.rain.setParticleTint(night>.3?0x9fb3d0:0xd9e2ee);
   this.rain.emitting=true;this.rain.alpha=Math.min(1,r*1.6);
   this.splash.frequency=heavy?18:45;this.splash.quantity=1;this.splash.emitting=true;this.splash.alpha=r}
  else{this.rain.emitting=false;this.splash.emitting=false}
  /* lightning in night downpours, on the same 13.7-second beat as the original scene */
  this.bolt.clear();
  if(out&&w.heavy&&night>.3){const lp=(tt*10)%137;
   if(lp<1.2){const k=1-lp/1.2,beat=Math.floor(tt*10/137);
    if(beat!==this.flashT){this.flashT=beat;this.cameras.main.flash(260,223,230,255,true)}
    const bx=this.tw*(.15+((beat*37)%70)/100);this.bolt.lineStyle(Math.max(1,this.th/150*.6),0xf4f6ff,k);this.bolt.beginPath();
    let x=bx,y=4;this.bolt.moveTo(x,y);for(let i=0;i<6;i++){x+=((i*13)%7)-3;y+=(this.th*.5)/6;this.bolt.lineTo(x,y)}this.bolt.strokePath()}}
 }
}

export function startPhaser(){
 if(game)return game;
 game=new Phaser.Game({type:Phaser.WEBGL,parent:stage,width:Math.max(2,cv.width),height:Math.max(2,cv.height),backgroundColor:'#1f1c27',
  pixelArt:true,roundPixels:true,antialias:false,transparent:false,banner:false,
  audio:{noAudio:true},input:{keyboard:false,mouse:false,touch:false,gamepad:false},
  scale:{mode:Phaser.Scale.NONE},fps:{target:60,smoothStep:false},scene:[StageScene]});
 const canvas=game.canvas;canvas.id='phv';canvas.setAttribute('aria-hidden','true');stage.classList.add('phaser-on'); /* hides the classic canvas, also where :has() is not supported (Safari before iOS 15.4) */
 return game}

/* Pause the whole Phaser loop when nobody can see the scene. */
/* While the game is asleep (another screen, another tab) no time passes for the rain; on waking, the first frame
   would count the whole time away and let out all those drops at once (a bucket of water). So the rain is
   switched off before waking, and weather() turns it back on from the next frame at its normal rate. */
export function setAwake(awake){if(!game||!game.loop)return;
 if(awake&&!game.loop.running){try{const sc=game.scene.getScene('stage');if(sc&&sc.rain){sc.rain.emitting=false;sc.splash.emitting=false}}catch(_){}game.loop.wake()}else if(!awake&&game.loop.running)game.loop.sleep()}
export const phaserGame=()=>game;
