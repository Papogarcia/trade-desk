/* Código de resultado para el profesor (TDC1-…), sin DOM, para usar también en pruebas. */
/* md: 'tour' marks a guided induction case (Juan dictates every step), so the teacher does not take it as the student's own work */
export function resultCode(st2,name,c,g,when,secs,pr,md){const o={k:'tdc',v:2,st:st2,n:String(name||'').slice(0,40),sc:g.score,p:g.parts,m:g.miss,pr,d:when,s:secs|0};if(md)o.md=md;
 return 'TDC1-'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
