/* Writes a short summary of the test run for GitHub (job summary page): totals per browser and the
   failing tests with their first error line. Used by .github/workflows/pruebas.yml. */
import fs from 'node:fs';
const f='test-results/results.json',out=process.env.GITHUB_STEP_SUMMARY;
if(!fs.existsSync(f)){if(out)fs.appendFileSync(out,'No se generó el informe de pruebas.\n');process.exit(0)}
const r=JSON.parse(fs.readFileSync(f,'utf8')),per={},fails=[],skips=new Map();
const walk=(s,path=[])=>{for(const x of s.suites||[])walk(x,[...path,x.title]);for(const sp of s.specs||[])for(const t of sp.tests||[]){
 const pj=t.projectName,st=t.status==='skipped'?'omitida':t.status==='expected'?'aprobada':t.status==='flaky'?'inestable':'fallida';
 per[pj]=per[pj]||{aprobada:0,fallida:0,omitida:0,inestable:0};per[pj][st]++;
 if(st==='omitida'){for(const a of t.annotations||[])if(a.type==='skip'&&a.description&&!/no depende/.test(a.description)){const k=`${pj}: ${a.description}`;skips.set(k,(skips.get(k)||0)+1)}}
 if(st==='fallida'){const res=(t.results||[]).at(-1)||{},msg=String((res.error&&res.error.message)||'').split('\n')[0].replace(/\u001b\[[0-9;]*m/g,'').slice(0,200);fails.push(`| ${pj} | ${[...path.filter(Boolean),sp.title].join(' › ')} | ${msg.replace(/\|/g,'/')} |`)}}};
walk(r);
let md='## Pruebas por navegador\n\n| Navegador | Aprobadas | Fallidas | Inestables | Omitidas |\n|---|---|---|---|---|\n';
const name={escritorio:'Chrome (computador)',celular:'Chrome (Android)',iphone:'Safari (iPhone)',firefox:'Firefox (computador)'};
for(const [k,v] of Object.entries(per))md+=`| ${name[k]||k} | ${v.aprobada} | ${v.fallida} | ${v.inestable} | ${v.omitida} |\n`;
if(fails.length)md+=`\n### Fallidas (${fails.length})\n\n| Navegador | Prueba | Error |\n|---|---|---|\n${fails.join('\n')}\n`;
if(skips.size)md+=`\n### Omitidas con motivo\n\n${[...skips].map(([k,n])=>`- ${k} (${n})`).join('\n')}\n`;
if(out)fs.appendFileSync(out,md);else console.log(md);
