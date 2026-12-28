/* Números escritos por el estudiante: acepta 1.234,5 · 1,234.5 · 1234,5 · 1234.5, con $ o espacios. Sin DOM, para usar en pruebas. */
/* a number typed by a student: accepts 1.234,5 · 1,234.5 · 1234,5 · 1234.5 · $ and spaces; returns NaN if not a number */
export function num(v){if(v==null)return NaN;let s=String(v).trim().replace(/[\s$€£%]|USD|COP|US/gi,'');if(!s)return NaN;
 if(!/^-?[\d.,]+$/.test(s))return NaN;const lc=s.lastIndexOf(','),ld=s.lastIndexOf('.');
 if(lc>-1&&ld>-1){s=lc>ld?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'')}
 else if(lc>-1){const parts=s.split(',');s=parts.length===2&&parts[1].length!==3?parts.join('.'):s.replace(/,/g,'')}
 else if(ld>-1){const parts=s.split('.');if(!(parts.length===2&&parts[1].length!==3))s=s.replace(/\./g,'')}
 const n=Number(s);return Number.isFinite(n)?n:NaN}
/* with an explicit tolerance the tolerance is exact (a premium of a few dollars must not hide inside a percentage) */
export const near=(got,want,tol)=>Number.isFinite(got)&&Math.abs(got-want)<=(tol==null?Math.max(0.01,Math.abs(want)*0.0005):tol+1e-9);
export const money=(n,lg)=>Number.isFinite(n)?n.toLocaleString(lg==='es'?'es-CO':'en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
export const int=(n,lg)=>Number.isFinite(n)?Math.round(n).toLocaleString(lg==='es'?'es-CO':'en-US'):'—';
