/* core/util.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */

/* ================= helpers ================= */
export const $=s=>document.querySelector(s);
export const app=$('#app'),stage=$('#stage');
export const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
export const pick=a=>a[rnd(0,a.length-1)];
export const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
export const r2=n=>Math.round(n*100)/100, r1=n=>Math.round(n*10)/10;
/* numbers typed by players: accepts 1200, 1.200, 1,200, 1200,5, 1.200,5, 1,200.5 and 1200.5 */
export const pNum=v=>{let t=String(v==null?'':v).trim().replace(/\s|kg|usd|\$/gi,'');if(!t)return NaN;
 const d=t.lastIndexOf('.'),c=t.lastIndexOf(',');
 if(d>=0&&c>=0){const dec=d>c?'.':',',th=dec==='.'?',':'.';t=t.split(th).join('').replace(dec,'.')}
 else if(c>=0)t=/^\d{1,3}(,\d{3})+$/.test(t)?t.replace(/,/g,''):t.replace(',','.');
 else if(d>=0&&/^\d{1,3}(\.\d{3})+$/.test(t)&&t.split('.').length>2||/^\d{1,3}\.\d{3}$/.test(t))t=t.replace(/\./g,'');
 return /^-?\d*\.?\d+$/.test(t)?parseFloat(t):NaN};
export const ch5=x=>Math.ceil(x*2-1e-9)/2; /* IATA: chargeable weight rounded up to the next 0.5 kg */
export const m2=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
export const m1=n=>n.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
export const m0=n=>n.toLocaleString('en-US');
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const today=()=>ymd(new Date());
export const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return ymd(d)};
