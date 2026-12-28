/* ui/fx.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */
import {pick} from '../core/util.js';
export function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2800)}
export function confetti(){const cols=['#e0577a','#f2b84b','#3e9b57','#7fc6e8','#efe9dc'];for(let i=0;i<50;i++){const c=document.createElement('i');c.className='conf';c.style.left=Math.random()*100+'vw';c.style.background=pick(cols);c.style.animationDelay=(Math.random()*.6)+'s';c.style.animationDuration=(1.4+Math.random())+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),3200)}}
