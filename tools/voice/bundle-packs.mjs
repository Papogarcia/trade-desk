/* tools/voice/bundle-packs.mjs — joins the recordings of some voice packs into one file per pack, for hosts
   that limit how many files a site may have. Run it on a built copy of the game (never on public/):
     node tools/voice/bundle-packs.mjs <built dir> <pack> [<pack> ...]
   For each pack it writes voice/<pack>-all.mp3 (served like the other recordings), removes voice/<pack>/, and in voice/manifest.json replaces the
   entry's "file" with "bundle", "off" and "len" (voice/voices.js reads both forms). */
import {readdirSync,readFileSync,writeFileSync,rmSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const [dir,...packs]=process.argv.slice(2);
if(!dir||!packs.length){console.error('usage: bundle-packs.mjs <built dir> <pack> [...]');process.exit(1)}
const mp=join(dir,'voice/manifest.json'),m=JSON.parse(readFileSync(mp,'utf8'));
for(const pack of packs){const parts=[];let off=0,n=0;const bin=`voice/${pack}-all.mp3`;
 for(const e of m.entries){if(e.pack!==pack||!e.file)continue;const f=join(dir,e.file);
  if(!existsSync(f)){console.error('missing',e.file);process.exit(1)}
  const b=readFileSync(f);parts.push(b);delete e.file;Object.assign(e,{bundle:bin,off,len:b.length});off+=b.length;n++}
 if(!n){console.error('no recordings in pack',pack);process.exit(1)}
 writeFileSync(join(dir,bin),Buffer.concat(parts));
 console.log(`${pack}: ${n} recordings → ${bin} (${(off/1048576).toFixed(1)} MB)`)}
/* the loose files go at the end: a sentence of one pack may use the recording kept in another pack's folder */
const used=new Set(m.entries.map(e=>e.file).filter(Boolean));
for(const pack of packs){const d=join(dir,'voice',pack);if(!existsSync(d))continue;for(const f of readdirSync(d))if(!used.has(`voice/${pack}/${f}`))rmSync(join(d,f));if(!readdirSync(d).length)rmSync(d,{recursive:true})}
writeFileSync(mp,JSON.stringify(m));
