/* tools/voice/pack-neural.mjs — for hosts that limit file size and file types (the test copy of the game):
   splits the voice model, the voices and the WebAssembly engine of a built copy into pieces that are served
   like audio files, and writes voice/kokoro/parts.json (voice/neural.js reads it). Never run it on public/.
     node tools/voice/pack-neural.mjs <built dir> [piece MB, default 24] */
import {readFileSync,writeFileSync,readdirSync,rmSync} from 'node:fs';
import {join} from 'node:path';
const [dir,mbArg]=process.argv.slice(2);if(!dir){console.error('usage: pack-neural.mjs <built dir> [MB]');process.exit(1)}
const MB=(+mbArg||24)*1048576,K=join(dir,'voice/kokoro'),out={files:{},engine:null};
const split=(buf,prefix)=>{const names=[];for(let i=0,k=0;i<buf.length;i+=MB,k++){const n=`${prefix}-${k}.mp3`;writeFileSync(join(K,n),buf.subarray(i,Math.min(buf.length,i+MB)));names.push(n)}return names};
for(const f of readdirSync(K)){if(f.endsWith('.mp3')||f==='parts.json')continue;const b=readFileSync(join(K,f));out.files[f]=split(b,f.endsWith('.onnx')?'model':'v-'+f.replace(/\.bin$/,''));rmSync(join(K,f))}
const A=join(dir,'assets'),w=readdirSync(A).find(f=>f.endsWith('.wasm'));
if(w){out.engine=split(readFileSync(join(A,w)),'engine');rmSync(join(A,w))}
writeFileSync(join(K,'parts.json'),JSON.stringify(out));console.log(JSON.stringify(out))
