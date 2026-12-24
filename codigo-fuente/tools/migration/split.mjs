/* Fase 1: separa el script único de index.html (V5.1) en módulos ES, sin cambiar el código.
   - Cada sentencia de primer nivel va al módulo de su sección (o al que diga OVERRIDES).
   - Las variables que se reasignan (S, G, view, …) pasan a un objeto compartido store
     (src/core/store.js), porque un módulo no puede reasignar una variable importada.
   - Cada módulo exporta lo que declara e importa lo que usa de los demás.
   Se corre una sola vez: node tools/migration/split.mjs <index.html de origen> <carpeta src> */
import fs from 'node:fs';import path from 'node:path';
import {parse} from '@babel/parser';import _traverse from '@babel/traverse';import MagicString from 'magic-string';
const traverse=_traverse.default||_traverse;
const [,,SRC='index.html',OUT='src']=process.argv;
const html=fs.readFileSync(SRC,'utf8'),lines=html.split('\n');
const open=lines.findIndex((l,i)=>l==='{'&&lines[i-1]==='<script>'),close=lines.findIndex((l,i)=>i>open&&l==='}'&&lines[i+1]==='</script>');
const body=lines.slice(open+1,close).join('\n'),LINE0=open+2;/* file line of body line 1 */

/* section start line (in index.html) -> module file */
const SECTIONS=[
 [133,'core/util.js'],[156,'core/settings.js'],[165,'scene/sprites.js'],[213,'audio/audio.js'],[284,'data/trade.js'],
 [456,'core/state.js'],[480,'core/cases.js'],[572,'scene/scene.js'],[1097,'scene/hd.js'],[1169,'scene/level1.js'],[1262,'scene/level2.js'],
 [1372,'ui/header.js'],[1395,'ui/views/title.js'],[1492,'ui/views/home.js'],[1566,'ui/views/interview.js'],[1742,'core/day.js'],
 [1767,'ui/documents.js'],[1826,'ui/views/shift.js'],[2182,'core/economy.js'],[2270,'ui/views/story.js'],[2317,'ui/views/guide.js'],
 [2414,'ui/calculator.js'],[2482,'core/bookings.js'],[2765,'ui/modals.js'],[2773,'ui/views/shop.js'],[2787,'ui/views/rewards.js'],
 [2823,'core/savecodes.js'],[2839,'core/codes.js'],[2864,'ui/views/review.js'],[2993,'ui/tutorial.js'],[3035,'ui/help.js'],
 [3122,'ui/volume.js'],[3133,'core/mood.js'],[3204,'scene/portraits.js'],[3219,'scene/portraits.js'],[3267,'ui/desk.js'],
 [3316,'scene/items.js'],[3373,'scene/booth.js'],[3436,'ui/corkboard.js'],[3466,'main.js']];
/* declarations that belong somewhere other than their section */
const OVERRIDES={
 'i18n/i18n.js':['es','L','ix','TL','DOCES'],
 'core/progress.js':['rankOf','addXP','unlockTerms','award','checkBadges'],
 'ui/fx.js':['toast','confetti'],
 'core/rules.js':['decide','whyOk'],
 'ui/views/feedback.js':['vFeedback','vFeedback2','replyHTML','buildMail','mailText','findTok','fixHTML','fldName'],
 'ui/views/endday.js':['vEndDay','vEnding'],
 'data/lessons2.js':['LESSONS2'],
 'ui/views/ops.js':['vOps','issueText'],
 'ui/views/save.js':['vSave'],
 'ui/views/codes.js':['vCodes'],
 'voice/speech.js':['sayBtn','VOICES','loadVoices','vScore','bestVoice','speakText','voiceModal'],
 'ui/router.js':['go','render','view']
};
const byName={};for(const [f,ns] of Object.entries(OVERRIDES))ns.forEach(n=>byName[n]=f);
const sectionOf=line=>{let f=SECTIONS[0][1];for(const [l,m] of SECTIONS)if(line>=l)f=m;return f};

const ast=parse(body,{sourceType:'module',errorRecovery:false,ranges:false});
const ms=new MagicString(body);
let prog;traverse(ast,{Program(p){prog=p;p.stop()}});
const B=prog.scope.bindings;
const mutable=new Set(Object.keys(B).filter(n=>B[n].constantViolations.length>0));
/* rewrite every use of a mutable top-level variable to ST.<name> */
const done=new Set();
for(const n of mutable){const b=B[n];
 const fix=id=>{if(done.has(id.node.start))return;done.add(id.node.start);const par=id.parentPath;
  if(par&&par.isObjectProperty()&&par.node.shorthand&&par.node.value===id.node)ms.overwrite(id.node.start,id.node.end,`${n}:store.${n}`);
  else ms.overwrite(id.node.start,id.node.end,'store.'+n)};
 b.referencePaths.forEach(fix);
 b.constantViolations.forEach(v=>{const ids=v.getBindingIdentifierPaths?v.getBindingIdentifierPaths():{};(Array.isArray(ids[n])?ids[n]:ids[n]?[ids[n]]:[]).forEach(fix)})}
/* statements and their modules */
const stmts=prog.get('body');const declOf=s=>{const n=s.node;
 if(n.type==='FunctionDeclaration'||n.type==='ClassDeclaration')return [n.id.name];
 if(n.type==='VariableDeclaration')return n.declarations.flatMap(d=>Object.keys(s.get('declarations')[n.declarations.indexOf(d)].getBindingIdentifiers()));return []};
let prevMod=null,prevSec=null;const plan=stmts.map((s,i)=>{const line=s.node.loc.start.line+LINE0-1,sec=sectionOf(line),names=declOf(s);
 let mod=names.map(x=>byName[x]).find(Boolean)||(names.length?sec:(prevSec===sec&&prevMod?prevMod:sec));prevMod=mod;prevSec=sec;
 return {s,i,names,mod,line}});
/* declarations of mutable variables become assignments to ST */
for(const p of plan){const n=p.s.node;if(n.type!=='VariableDeclaration')continue;const mut=p.names.filter(x=>mutable.has(x));if(!mut.length)continue;
 const parts=[],keep=[];n.declarations.forEach(d=>{if(d.id.type!=='Identifier')throw new Error('destructured mutable at '+p.line);const init=d.init?ms.slice(d.init.start,d.init.end):null;
  if(mutable.has(d.id.name))parts.push(`store.${d.id.name}=${init===null?'undefined':init}`);else keep.push(d.id.name+(init===null?'':'='+init))});
 ms.overwrite(n.start,n.end,parts.join(';')+';'+(keep.length?` export ${n.kind} ${keep.join(',')};`:''));p.mutDecl=true;p.keptNames=p.names.filter(x=>!mutable.has(x))}
/* exports */
for(const p of plan){if(p.mutDecl||!p.names.length)continue;ms.prependLeft(p.s.node.start,'export ')}
const owner={};plan.forEach(p=>{(p.mutDecl?(p.keptNames||[]):p.names).forEach(n=>owner[n]=p.mod)});
/* text of each module: statement plus the comments/whitespace before it */
const files={};plan.forEach((p,k)=>{const from=k?plan[k-1].s.node.end:0,to=p.s.node.end;(files[p.mod]=files[p.mod]||{text:[],uses:new Set(),usesST:false}).text.push(ms.slice(from,to))});
/* imports: references to other modules' immutable bindings, and ST */
for(const p of plan){p.s.traverse({Identifier(id){if(!id.isReferencedIdentifier())return;const n=id.node.name,b=B[n];if(!b||id.scope.getBinding(n)!==b)return;
 if(mutable.has(n)){files[p.mod].usesST=true;return}if(owner[n]&&owner[n]!==p.mod)files[p.mod].uses.add(n)}});
 if(p.mutDecl||p.names.some(x=>mutable.has(x)))files[p.mod].usesST=true}
const rel=(from,to)=>{let r=path.relative(path.dirname(from),to).replace(/\\/g,'/');return r.startsWith('.')?r:'./'+r};
const order=[...new Set(plan.map(p=>p.mod))];
const keep=fs.existsSync(path.join(OUT,'testing'))?fs.readFileSync(path.join(OUT,'testing/hook.js')):null;fs.rmSync(OUT,{recursive:true,force:true});if(keep){fs.mkdirSync(path.join(OUT,'testing'),{recursive:true});fs.writeFileSync(path.join(OUT,'testing/hook.js'),keep)}
for(const mod of order){const f=files[mod],byMod={};[...f.uses].sort().forEach(n=>(byMod[owner[n]]=byMod[owner[n]]||[]).push(n));
 const imp=[];if(f.usesST)imp.push(`import {store} from '${rel(mod,'core/store.js')}';`);
 for(const m of order)if(byMod[m])imp.push(`import {${byMod[m].join(',')}} from '${rel(mod,m)}';`);
 const head=`/* ${mod} — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */\n`;
 const extra=mod==='main.js'?order.filter(m=>m!=='main.js').map(m=>`import '${rel(mod,m)}';`).join('\n')+'\n':'';
 let txt=f.text.join('').replace(/^\n+/,'');
 if(mod==='main.js')txt=txt.replace('/* ================= boot ================= */',"if(import.meta.env.VITE_TEST_HOOK)import('./testing/hook.js'); /* sin await: un await aquí bloquea el arranque */\n/* ================= boot ================= */");
 const dst=path.join(OUT,mod);fs.mkdirSync(path.dirname(dst),{recursive:true});
 fs.writeFileSync(dst,head+imp.join('\n')+'\n'+extra+txt+'\n')}
fs.mkdirSync(path.join(OUT,'core'),{recursive:true});
fs.writeFileSync(path.join(OUT,'core/store.js'),`/* Estado compartido que se reasigna durante el juego (antes eran variables let del script único).\n   ${[...mutable].sort().join(', ')} */\nexport const store={};\n`);
fs.writeFileSync(path.join(OUT,'.split-report.json'),JSON.stringify({mutable:[...mutable].sort(),modules:order.map(m=>({m,stmts:plan.filter(p=>p.mod===m).length,imports:files[m].uses.size})),owner},null,1));
console.log('modules',order.length,'mutable',[...mutable].join(','));
