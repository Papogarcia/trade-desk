/* audio/audio.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {store} from '../core/store.js';
import {rnd} from '../core/util.js';
import {syncAudio} from '../ui/header.js';
/* ================= audio ================= */
export const A={ctx:null,noise:null,amb:null,
 init(){if(this.ctx)return;try{this.ctx=new(window.AudioContext||window.webkitAudioContext)();const b=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.noise=b;this.sfxBus=this.ctx.createGain();this.musBus=this.ctx.createGain();this.ambBus=this.ctx.createGain();this.sfxBus.connect(this.ctx.destination);this.musBus.connect(this.ctx.destination);this.ambBus.connect(this.ctx.destination);this.setVol()}catch(e){this.ctx=null}},
 setVol(){if(!this.ctx)return;const q=v=>Math.max(0,Math.min(1,v))**2*1.6,all=store.G.volAll??1;this.sfxBus.gain.value=q(store.G.volS??.8)*all;if(this.ambBus)this.ambBus.gain.value=q(store.G.volAmb??.8)*all;this.musBus.gain.value=q(store.G.volM??.7)*all*(store.CINE_ACTIVE?.75:1)},
 ok(){return this.ctx&&!store.G.mute},
 tone(f,t0,dur,type,g,f2){const c=this.ctx,o=c.createOscillator(),v=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,c.currentTime+t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,c.currentTime+t0+dur);v.gain.setValueAtTime(0.0001,c.currentTime+t0);v.gain.exponentialRampToValueAtTime(g,c.currentTime+t0+.01);v.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+t0+dur);o.connect(v).connect(this.sfxBus);o.start(c.currentTime+t0);o.stop(c.currentTime+t0+dur+.05)},
 nz(dur,ft,f,g,q,f2){const c=this.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),v=c.createGain();s.buffer=this.noise;fl.type=ft;fl.frequency.setValueAtTime(f,c.currentTime);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,c.currentTime+dur);fl.Q.value=q||1;v.gain.setValueAtTime(g,c.currentTime);v.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+dur);s.connect(fl).connect(v).connect(this.sfxBus);s.start();s.stop(c.currentTime+dur)},
 stamp(){if(!this.ok())return;this.nz(.18,'lowpass',500,.9);this.tone(90,0,.28,'sine',.7,40)},
 paper(){if(!this.ok())return;this.nz(.2,'bandpass',2400,.25,.7,3600)},
 bell(){if(!this.ok())return;this.tone(1046,0,1.1,'sine',.15);this.tone(1568,.02,.9,'sine',.08)},
 /* office phone: two short trill bursts */
 phone(){if(!this.ok())return;for(const b of [0,.42])for(let i=0;i<8;i++){const t=b+i*.04;this.tone(i%2?640:800,t,.04,'square',.035)}},
 ping(){if(!this.ok())return;this.tone(1318,0,.15,'sine',.12);this.tone(1760,.12,.25,'sine',.1)},
 good(){if(!this.ok())return;[523,659,784,1046].forEach((f,i)=>this.tone(f,i*.07,.18,'square',.05))},
 bad(){if(!this.ok())return;this.tone(220,0,.35,'sawtooth',.06,130)},
 coin(){if(!this.ok())return;this.tone(988,0,.08,'square',.05);this.tone(1319,.08,.3,'square',.05)},
 tick(){if(!this.ok())return;this.tone(2200,0,.03,'square',.025)},
 voice(){if(!this.ok())return;const f=95+Math.random()*85;this.tone(f,0,.07,'square',.04);this.tone(f*2,0,.04,'triangle',.015)},
 select(){if(!this.ok())return;this.tone(660,0,.06,'square',.04);this.tone(990,.06,.08,'square',.04)},
 whoosh(){if(!this.ok())return;this.nz(2.6,'bandpass',300,.09,1.2,1400)},
 ambient(on){if(!this.ctx)return;if(on&&!store.G.mute&&!this.amb){const c=this.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain();s.buffer=this.noise;s.loop=true;f.type='lowpass';f.frequency.value=260;v.gain.value=.04;s.connect(f).connect(v).connect(this.ambBus||this.sfxBus);s.start();this.amb={s,v}}
  else if((!on||store.G.mute)&&this.amb){try{this.amb.s.stop()}catch(e){}this.amb=null}},
 music:{on:false,style:null,timer:null,next:0,step:0,out:null,delay:null,mel:0},
 note(dest,f,t,dur,type,g,cut){const c=this.ctx,o=c.createOscillator(),v=c.createGain(),fl=c.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f,t);fl.type='lowpass';fl.frequency.value=cut||2000;
  v.gain.setValueAtTime(0.0001,t);v.gain.linearRampToValueAtTime(g,t+Math.min(.06,dur/3));v.gain.setTargetAtTime(0.0001,t+dur*.6,dur*.25);o.connect(fl).connect(v).connect(dest);o.start(t);o.stop(t+dur+.6)},
 hit(dest,t,dur,f,g,ty){const c=this.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),v=c.createGain();s.buffer=this.noise;fl.type=ty||'highpass';fl.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(fl).connect(v).connect(dest);s.start(t,Math.random());s.stop(t+dur+.02)},
 play(on,style){const M=this.music;if(!this.ctx)return;
  if(!on){if(M.on){M.on=false;clearInterval(M.timer);const o=M.out;if(o){o.gain.setTargetAtTime(0.0001,this.ctx.currentTime,.8);setTimeout(()=>o.disconnect(),4000)}M.out=null}return}
  if(M.on&&M.style===style)return;
  if(M.on)this.play(false);
  const c=this.ctx,out=c.createGain(),dl=c.createDelay(),fb=c.createGain();out.gain.setValueAtTime(0.0001,c.currentTime);out.gain.linearRampToValueAtTime(.55,c.currentTime+2.5);out.connect(this.musBus);
  dl.delayTime.value=style==='cumbia'?.3:style==='march'?.25:.42;fb.gain.value=.28;dl.connect(fb).connect(dl);dl.connect(out);
  Object.assign(M,{on:true,style,out,delay:dl,step:0,next:c.currentTime+.15,mel:0});
  const LOFI={bpm:78,ch:[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]],scale:[57,60,62,64,67,69,72,74,76]};
  const TENSE={bpm:104,ch:LOFI.ch,scale:LOFI.scale,tense:1},NIGHT={bpm:66,ch:[[57,60,64,67],[53,57,60,64],[50,53,57,60],[52,55,59,62]],scale:[57,60,62,64,67,69],night:1},SAD={bpm:58,ch:[[57,60,64],[53,57,60],[48,52,55],[52,55,59]],scale:[57,60,62,64,65,69],sad:1};
  const CUM={bpm:96,ch:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]],scale:[60,62,64,67,69,72,74,76,79]};
  const mf=n=>440*2**((n-69)/12);
  const MEL=[[74,2],[69,1],[69,1],[74,2],[76,2], [77,3],[76,1],[74,2],[69,2], [70,2],[74,1],[74,1],[79,2],[77,2], [76,4],[73,2],[69,2],
   [74,2],[69,1],[69,1],[74,2],[76,2], [77,2],[79,1],[77,1],[76,2],[74,2], [67,2],[70,2],[69,2],[73,2], [74,6],[0,2],
   [81,2],[79,1],[77,1],[79,2],[81,2], [79,2],[77,1],[76,1],[77,2],[72,2], [74,1],[76,1],[77,1],[79,1],[81,2],[77,2], [76,6],[69,2],
   [70,2],[74,2],[77,2],[82,2], [81,3],[79,1],[77,2],[72,2], [70,1],[69,1],[67,2],[76,2],[73,2], [74,4],[69,2],[62,2]];
  const slots=[];MEL.forEach(([n,l])=>{slots.push([n,l]);for(let k=1;k<l;k++)slots.push(null)});
  const Dm=[50,[62,65,69]],Gm=[43,[62,67,70]],AA=[45,[61,64,69]],Bb=[46,[62,65,70]],FF=[41,[60,65,69]],CC=[48,[60,64,67]];
  const CH=[[Dm],[Dm],[Gm],[AA],[Dm],[Bb],[Gm,AA],[Dm],[FF],[CC],[Dm],[AA],[Bb],[FF],[Gm,AA],[Dm]];
  const tick=()=>{if(!M.on)return;const st=M.style==='cumbia'?CUM:M.style==='march'?{bpm:120}:M.style==='tense'?TENSE:M.style==='night'?NIGHT:M.style==='sad'?SAD:LOFI,e=60/st.bpm/2;
   while(M.next<c.currentTime+.25){const t=M.next,i=M.step,beat=i%16;
    if(M.style==='march'){
     const s128=i%128,bar=Math.floor(s128/8),b8=s128%8,cb=CH[bar],chd=cb.length>1&&b8>=4?cb[1]:cb[0];
     const sl=slots[s128];if(sl&&sl[0]){const f=mf(sl[0]),d=e*sl[1]*.92,loud=i>=128?1:.85;this.note(out,f,t,d,'square',.045*loud,2600);this.note(out,f/2,t,d,'sawtooth',.02*loud,1400);this.note(M.delay,f,t,d,'square',.012,2000)}
     if(b8===0||b8===4)this.note(out,mf(b8===0?chd[0]:chd[0]+7),t,e*1.7,'triangle',.2,500);
     if(b8===2||b8===6)chd[1].forEach(n=>this.note(out,mf(n-12),t,e*.8,'square',.016,1600));
     if(b8===0||b8===4){const o=c.createOscillator(),v=c.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(45,t+.15);v.gain.setValueAtTime(.35,t);v.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(v).connect(out);o.start(t);o.stop(t+.25)}
     if(b8===2||b8===6)this.hit(out,t,.12,1700,.11,'bandpass');
     if(b8===7)this.hit(out,t,.05,2200,.05,'bandpass');
     if(bar===15&&b8>=4)this.hit(out,t+e/2,.05,2200,.05,'bandpass');
    }else{const ch=st.ch[Math.floor(i/16)%st.ch.length];
     if(M.style==='cumbia'){
      if(beat%4===0)this.note(out,mf(ch[0]-24),t,e*1.6,'triangle',.16,600);
      if(beat%4===2)this.note(out,mf(ch[2]-24),t,e*1.2,'triangle',.12,600);
      this.hit(out,t,beat%2?.05:.09,beat%2?5200:3000,.05,'bandpass');
      if(beat%4===2)ch.forEach(n=>this.note(out,mf(n),t,e*.7,'square',.018,1800));
      if(Math.random()<.45&&beat%2===0){M.mel=Math.max(0,Math.min(st.scale.length-1,M.mel+rnd(-2,2)));this.note(out,mf(st.scale[M.mel]),t,e*1.4,'sawtooth',.03,1500);this.note(M.delay,mf(st.scale[M.mel]),t,e*1.4,'sawtooth',.012,1500)}
     }else{
      if(st.sad){if(beat===0)ch.forEach(n=>this.note(out,mf(n-12),t,e*16,'sine',.05,700));if(beat===0||beat===8)this.note(out,mf(ch[0]-24),t,e*7,'sine',.12,300);if(beat%4===0&&Math.random()<.35){M.mel=Math.max(0,Math.min(st.scale.length-1,M.mel+rnd(-1,1)));this.note(M.delay,mf(st.scale[M.mel]+12),t,e*4,'sine',.035,1800)}M.next+=e;M.step++;continue}
      if(beat===0)ch.forEach(n=>this.note(out,mf(n),t,e*16,'triangle',st.night?.028:.035,st.night?600:900));
      if(st.tense){if(beat%2===0)this.note(out,mf(ch[0]-24),t,e*.9,'square',.05,500);if(beat%4===0)this.hit(out,t,.05,6000,.03)}
      if(beat===0||beat===10)this.note(out,mf(ch[0]-24),t,e*5,'sine',.16,400);
      if(beat%4===2)this.hit(out,t,.04,7000,.018);
      if(beat%8===4)this.hit(out,t,.12,1800,.05,'bandpass');
      if(Math.random()<(st.night?.14:.3)){M.mel=Math.max(0,Math.min(st.scale.length-1,M.mel+rnd(-2,2)));const f=mf(st.scale[M.mel]+12);this.note(out,f,t,e*2.5,'sine',.04,3000);this.note(M.delay,f,t,e*2.5,'sine',.025,3000)}
     }}
    M.next+=e;M.step++}};
  M.timer=setInterval(tick,40);tick()}
};
addEventListener('pointerdown',()=>{A.init();if(A.ctx&&A.ctx.state==='suspended')A.ctx.resume();syncAudio()},{capture:true});
