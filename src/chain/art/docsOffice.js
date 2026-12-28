/* La oficina de documentos de Ruta Andina Export (Etapa 4), en el mismo pixel art de las cinemáticas.
   Archivadores con carpetas por cliente, un corcho con la ruta del envío, una impresora que saca hojas, sellos y
   tampón, el reloj de pared, un ventanal con la lluvia o el sol de Bogotá sobre los techos, y el escritorio con dos
   pantallas. p = Pen, H = 90. Sin marcas de empresas reales. */
import {dk,lt,mix,hash} from '../../cinematics/art/pen.js';
const S=Math.sin;
function windowView(p,x,y,w,h,t){const k=(S(t/50)+1)/2;p.r(x-2,y-2,w+4,h+4,'#4a4f57');p.grad(x,y,w,h,[[0,mix('#8fb7d8','#2f3558',k*.7)],[1,mix('#d9e7f1','#e9a979',k*.8)]]);
 /* roofs of the old town */for(let i=0;i<9;i++){const bx=x+i*w/9,bh=h*(.25+hash(i*13)*.25);p.r(bx,y+h-bh,w/9-1,bh,mix('#9a5a3e','#6b3f2c',hash(i)));p.r(bx,y+h-bh,w/9-1,2,'#b86a46')}
 /* drizzle comes and goes */const rain=S(t/23)>.3;if(rain)for(let i=0;i<24;i++){const rx=x+((i*37+t*30)%w),ry=y+((i*53+t*90)%h);p.alpha(.5,()=>p.r(rx,ry,1,3,'#cfe3f5'))}
 p.r(x+w/2-1,y,2,h,'#4a4f57');p.r(x,y+h/2-1,w,2,'#4a4f57')}
function cabinet(p,x,y,w,h,t){p.r(x,y,w,h,'#6f7b86');p.r(x,y,w,2,lt('#6f7b86',.2));for(let i=0;i<4;i++){const dy=y+3+i*(h-4)/4;p.r(x+2,dy,w-4,(h-4)/4-2,'#7d8994');p.r(x+w/2-3,dy+2,6,1.5,'#c9d1d8');
  /* folders peeking out */for(let j=0;j<3;j++)p.r(x+4+j*((w-8)/3),dy-1,(w-8)/3-1,2,['#e9c46a','#8ecae6','#f4a261'][(i+j)%3])}}
function cork(p,x,y,w,h,t){p.r(x-1,y-1,w+2,h+2,'#8a6a3e');p.r(x,y,w,h,'#c49a6c');p.dither(x,y,w,h,'#b38a5c',3);
 const pts=[[.12,.65],[.38,.35],[.62,.55],[.88,.3]];for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i],[c,d]=pts[i+1];const n=20;for(let s=0;s<=n;s++)p.px(x+w*(a+(c-a)*s/n),y+h*(b+(d-b)*s/n),'#b8372d')}
 pts.forEach(([a,b],i)=>{p.r(x+w*a-3,y+h*b-2,6,4,['#fff','#fff59d','#e3f2fd','#fff'][i]);p.ell(x+w*a,y+h*b-2,1,1,'#b8372d')})}
function printer(p,x,y,t){p.r(x,y,22,9,'#d6dade');p.r(x,y,22,2,'#eef1f4');p.r(x+3,y+3,16,2,'#2b3138');const out=(t*0.6)%4;p.r(x+4,y-4-out,14,6+out,'#ffffff');p.r(x+6,y-2-out,9,.8,'#9aa3ad');p.r(x+6,y-.5-out,7,.8,'#9aa3ad');
 const on=Math.floor(t*2)%2;p.r(x+18,y+6,2,1.5,on?'#59f08a':'#2e6b45')}
function clock(p,x,y,r){p.ell(x,y,r,r,'#f4efe2');p.ell(x,y,r-1,r-1,'#fffdf6');const d=new Date(),h=d.getHours()%12,m=d.getMinutes(),a=(h+m/60)/12*6.283,b=m/60*6.283;
 for(let s=0;s<r-2;s++){p.px(x+Math.sin(a)*s*.6,y-Math.cos(a)*s*.6,'#2a241c')}for(let s=0;s<r-1;s++)p.px(x+Math.sin(b)*s*.85,y-Math.cos(b)*s*.85,'#2a241c')}
function desk(p,x,y,w,h,t){p.r(x,y,w,h,'#5a4636');p.r(x,y,w,2,'#7a6046');
 for(let k=0;k<2;k++){const mx=x+w*(.32+k*.2);p.r(mx,y-14,18,12,'#22262c');p.r(mx+1,y-13,16,10,k?'#eaf2fd':'#fffdf2');for(let i=0;i<4;i++)p.r(mx+3,y-11+i*2,8+(i%2)*4,.8,'#7d8a99');p.r(mx+8,y-2,2,2,'#22262c')}
 /* stamps and ink pad */p.r(x+w*.12,y-3,7,3,'#2b3138');p.r(x+w*.12+1,y-2.5,5,2,'#8a2b23');p.r(x+w*.2,y-6,2,5,'#6b4f36');p.r(x+w*.2-1,y-7,4,2,'#3a2a1e');
 /* folders on the desk */p.r(x+w*.75,y-3,14,3,'#e9c46a');p.r(x+w*.75+1,y-5,12,2,'#8ecae6');p.r(x+w*.75+2,y-7,10,2,'#f4a261')}
export function drawDocsOffice(p,{W,H=90,t=0}){const narrow=W<190;
 p.r(0,0,W,H,'#dfe3e8');p.r(0,H*.6,W,H*.4,'#cfd5db');p.r(0,H*.6,W,1.5,'#b9c1c9');
 windowView(p,narrow?W*.05:W*.04,8,narrow?W*.42:W*.3,H*.42,t);
 cabinet(p,narrow?W*.55:W*.38,H*.22,narrow?W*.18:W*.1,H*.42,t);if(!narrow)cabinet(p,W*.49,H*.22,W*.1,H*.42,t);
 if(!narrow){cork(p,W*.63,10,W*.2,H*.26,t);clock(p,W*.9,16,6)}
 printer(p,narrow?W*.8:W*.86,H*.6-9,t);
 desk(p,narrow?W*.02:W*.1,H*.68,narrow?W*.96:W*.8,H*.2,t);
 p.r(0,H*.88,W,H*.12,'#7d6a58');for(let x=0;x<W;x+=10)p.r(x,H*.88,1,H*.12,dk('#7d6a58',.15))}

export const lookDocsOffice=null;
