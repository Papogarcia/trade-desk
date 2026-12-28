/* Código de resultado para el profesor (TDC1-…), sin DOM, para usar también en pruebas. */
export function resultCode(st2,name,c,g,when,secs,pr){const o={k:'tdc',v:2,st:st2,n:String(name||'').slice(0,40),sc:g.score,p:g.parts,m:g.miss,pr,d:when,s:secs|0};
 return 'TDC1-'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
