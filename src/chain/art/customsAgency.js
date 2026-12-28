/* La agencia de aduanas ficticia (Etapa 6), en el mismo pixel art de las cinemáticas: archivadores con expedientes,
   un ventanal a la zona de inspección de la terminal (perro detector, montacargas, báscula), un tablero de estados
   del sistema aduanero simulado y un escritorio con sellos y una pantalla. p = Pen, H = 90. Sin marcas reales. */
import {dk,mix} from '../../cinematics/art/pen.js';
const S=Math.sin;
function cabinets(p,x,y,w,h){for(let i=0;i<3;i++){const cx=x+i*(w/3);p.r(cx,y,w/3-2,h,'#7d8a99');p.r(cx,y,w/3-2,1.5,'#9aa6b3');
 for(let d=0;d<4;d++){const dy=y+3+d*(h-4)/4;p.r(cx+2,dy,w/3-6,(h-4)/4-2,'#6b7785');p.r(cx+w/6-4,dy+2,4,1,'#c9d1da');
  /* folders sticking out */if((i+d)%2===0)for(let f=0;f<3;f++)p.r(cx+4+f*3,dy-1.5,2,2,['#e9c46a','#b8372d','#1f6fd1'][f])}}}
function inspectionYard(p,x,y,w,h,t){p.r(x-2,y-2,w+4,h+4,'#3e444c');p.grad(x,y,w,h,[[0,'#b9d3e6'],[1,'#e6eef4']]);
 /* warehouse floor and the inspection bay lines */p.r(x,y+h*.62,w,h*.38,'#9aa1a8');for(let i=0;i<5;i++)p.r(x+i*w/5+4,y+h*.66,w/5-8,1,'#e9c46a');
 /* pallets on the bay */const cols=['#d8c7a2','#c9b48a','#e2d3b0'];for(let i=0;i<3;i++){p.r(x+w*.1+i*w*.12,y+h*.62-7,w*.1,7,cols[i]);p.r(x+w*.1+i*w*.12,y+h*.62-1,w*.1,1.5,'#8a6a40')}
 /* a forklift going back and forth */const fx=x+w*.5+S(t/6)*w*.12;p.r(fx,y+h*.62-6,9,5,'#d9a441');p.r(fx+7,y+h*.62-11,1,10,'#2b3138');p.r(fx+8,y+h*.62-3,4,1,'#2b3138');p.r(fx+1,y+h*.62-1,2,2,'#1c2026');p.r(fx+6,y+h*.62-1,2,2,'#1c2026');
 /* the detector dog with its handler, walking along the pallets */const dx=x+w*.12+((t*3)%(w*.38));p.r(dx,y+h*.62-4,5,2.5,'#6b4a2e');p.r(dx+4.5,y+h*.62-5,2,2,'#6b4a2e');p.r(dx+.5,y+h*.62-1.5,1,1.5,'#6b4a2e');p.r(dx+3.5,y+h*.62-1.5,1,1.5,'#6b4a2e');
 p.r(dx-5,y+h*.62-12,3,8,'#2f3e5a');p.r(dx-5,y+h*.62-15,3,3,'#c99a73');p.r(dx-2,y+h*.62-8,3,.6,'#1c2026');
 /* the floor scale with its display */p.r(x+w*.78,y+h*.62-1,w*.16,2,'#5b6470');p.r(x+w*.9,y+h*.62-14,6,7,'#1c2026');p.r(x+w*.9+1,y+h*.62-13,4,2,'#8fe3a8');
 p.r(x+w/2-1,y,2,h*.6,'#3e444c')}
function statusBoard(p,x,y,w,h,t){p.r(x-1,y-1,w+2,h+2,'#15181c');p.r(x,y,w,h,'#1d2127');const rows=4,rh=(h-5)/rows,shift=Math.floor(t/3)%rows;
 for(let i=0;i<rows;i++){const ry=y+3+i*rh,k=(i+shift)%rows;p.r(x+2,ry,w*.5,rh-2,'#2a2f37');for(let c=0;c<5;c++)p.r(x+3+c*(w*.09),ry+1,w*.06,rh-4,'#e9eef2');
  p.r(x+w*.56,ry,w*.4,rh-2,['#2f7d47','#d9a441','#2f7d47','#b8372d'][k])}}
function desk(p,x,y,w,h,t){p.r(x,y,w,h,'#5a4636');p.r(x,y,w,2,'#7a604a');
 /* stacked files */for(let i=0;i<4;i++)p.r(x+w*.06,y-2-i*2,18,2,['#e9c46a','#d9a441','#f2e2b0','#c9a24a'][i]);
 /* screen with the simulated customs form */const mx=x+w*.38;p.r(mx,y-15,24,13,'#1c2026');p.r(mx+1,y-14,22,11,'#f3f6f9');p.r(mx+1,y-14,22,3.4,'#2f5d3a');p.text('SAE · ADUANA',mx+2,y-13.9,'#ffffff',2.8);
 for(let i=0;i<4;i++){p.r(mx+3,y-11+i*2,5,.8,'#7d8a99');p.r(mx+9,y-11+i*2,10,.8,i===Math.floor(t)%4?'#1f6fd1':'#c9d1da')}p.r(mx+11,y-2,2,2,'#1c2026');
 /* the rubber stamp going down now and then, and its pad */const up=Math.max(0,S(t*1.2))*3;p.r(x+w*.7,y-3,12,3,'#2b3138');p.r(x+w*.7+1,y-3.4,10,1.6,'#b8372d');
 /* stamped sheet, then the wooden handle with its rubber base */const sx=x+w*.83;p.r(sx-3,y-.8,16,1,'#f7f2e2');p.r(sx,y-.8,8,1,'#b8372d');
 p.ell(sx+4,y-14-up,2.6,2.6,'#8a5a34');p.r(sx+2.6,y-12.5-up,2.8,6.5,'#6b4a2e');p.r(sx-.5,y-6-up,9,2.6,'#4a3220');p.r(sx-.5,y-3.4-up,9,1.6,'#b8372d')}
export function drawCustomsAgency(p,{W,H=90,t=0}){const narrow=W<190;
 p.r(0,0,W,H,'#e8e2d6');p.r(0,H*.6,W,H*.4,mix('#d9d0bf','#cfc5b2',.5));p.r(0,H*.6,W,1.5,'#b8ad98');
 if(!narrow)cabinets(p,W*.03,H*.2,W*.2,H*.4);
 inspectionYard(p,narrow?W*.04:W*.26,8,narrow?W*.56:W*.4,H*.46,t);
 statusBoard(p,narrow?W*.64:W*.7,10,narrow?W*.32:W*.26,H*.26,t);
 desk(p,narrow?W*.02:W*.08,H*.68,narrow?W*.96:W*.84,H*.2,t);
 p.r(0,H*.88,W,H*.12,'#5e5246');for(let x=0;x<W;x+=10)p.r(x,H*.88,1,H*.12,dk('#5e5246',.15))}
