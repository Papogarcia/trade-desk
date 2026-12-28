/* voice/neural.worker.js — runs the Kokoro voice generator (voice/neural.js) in its own thread.
   Loading the model and making a sentence take seconds of work; done on the page, they froze the game
   (the screen, the buttons and Juan) while "Listen" was being prepared. Here the page keeps moving.
   Messages: {id,op,a} → {id,ok,r} | {id,ok:false,err} | {id,progress} while the model downloads. */
import * as N from './neural.js';
self.onmessage=async e=>{const {id,op,a}=e.data||{};
 try{if(op==='base'){self.__TDBASE=a;return}
  let r=true;
  if(op==='stored')r=await N.isStored();
  else if(op==='load')await N.loadModel(p=>self.postMessage({id,progress:p}));
  else if(op==='wav'){r=await N.wav(await N.synth(a.who,a.text)).arrayBuffer();self.postMessage({id,ok:true,r},[r]);return}
  else if(op==='voices')await N.prefetchVoices();
  else if(op==='download')await N.downloadOnly();
  else if(op==='forget')await N.forget();
  else throw new Error('unknown op '+op);
  self.postMessage({id,ok:true,r})}
 catch(err){self.postMessage({id,ok:false,err:String(err&&err.message||err)})}};
self.postMessage({ready:true});
