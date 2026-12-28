/* Small static server for the tests. Serves the repo root. With ?test=1 it inserts
   tests/helpers/hook.js before the game's boot section. Files under tests/.tmp/ are
   older versions extracted from Git, used to build the save fixtures. */
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
/* SERVE_DIR: folder to serve (the test build by default for the tests, the repo for old versions).
   PREFIX: serve it under a subfolder, as on GitHub Pages (/trade-desk/). */
const root=path.resolve(repo,process.env.SERVE_DIR||'.'),PREFIX=(process.env.PREFIX||'').replace(/\/$/,'');
const port=+(process.env.PORT||4173);
const hook=fs.readFileSync(path.join(repo,'tests/helpers/hook.js'),'utf8');
const MARK='/* ================= boot ================= */';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
http.createServer((req,res)=>{const u=new URL(req.url,'http://x');let p=decodeURIComponent(u.pathname);if(PREFIX){if(!p.startsWith(PREFIX+'/')){res.writeHead(404);res.end('outside '+PREFIX);return}p=p.slice(PREFIX.length)}if(p.endsWith('/'))p+='index.html';
 const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end('not found');return}
 let body=fs.readFileSync(f);const ext=path.extname(f);
 if(ext==='.html'&&u.searchParams.get('test')==='1'&&p.startsWith('/tests/.tmp/')){let s=body.toString('utf8');if(s.includes(MARK))s=s.replace(MARK,hook+'\n'+MARK);else s=s.replace(/\n\}\s*\n?<\/script>/,'\n'+hook+'\n}\n</script>');body=s}
 res.writeHead(200,{'content-type':types[ext]||'application/octet-stream','cache-control':'no-store'});res.end(body)}).listen(port,()=>console.log('serving '+root+' on http://localhost:'+port+PREFIX+'/'));
