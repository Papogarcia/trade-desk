/* La terminal de carga ficticia (Etapa 7), en el mismo pixel art de las cinemáticas: un portón abierto a la plataforma
   con un avión carguero y, al fondo, una grúa pórtico cargando un barco; estibas con malla sobre una báscula de piso,
   un montacargas que las lleva al portón y un mostrador con la impresora de guías. p = Pen, H = 90. Sin marcas reales. */
import {dk,mix} from '../../cinematics/art/pen.js';
const S=Math.sin;
function apron(p,x,y,w,h,t){const k=(S(t/50)+1)/2;p.r(x-2,y-2,w+4,h+4,'#3a3f46');p.grad(x,y,w,h,[[0,mix('#8fb7da','#f0b37a',k*.5)],[1,mix('#dfe9f1','#f5d6b0',k*.4)]]);
 /* sea and a ship being loaded far away */p.r(x,y+h*.52,w,h*.1,'#4f7fa5');p.r(x+w*.58,y+h*.44,w*.36,h*.08,'#2b3138');for(let i=0;i<6;i++)p.r(x+w*.6+i*w*.05,y+h*.4,w*.045,h*.04,['#b8372d','#2f7d47','#1f6fd1','#e9c46a','#7a4fa0','#b8372d'][i]);
 const gx=x+w*.8;p.r(gx,y+h*.14,2,h*.32,'#d9a441');p.r(gx-w*.12,y+h*.14,w*.2,2,'#d9a441');p.r(gx-w*.06+S(t/7)*w*.04,y+h*.16,1,h*.18+S(t/4)*2,'#2b3138');
 /* apron and the freighter with its cargo door open */p.r(x,y+h*.62,w,h*.38,'#7d858d');for(let i=0;i<6;i++)p.r(x+i*w/6+3,y+h*.8,w/12,1,'#e9eef2');
 const ax=x+w*.06;p.r(ax,y+h*.48,w*.5,h*.1,'#eef2f5');p.ell(ax+w*.5,y+h*.53,w*.05,h*.05,'#eef2f5');p.r(ax+w*.02,y+h*.3,w*.06,h*.2,'#dfe5ea');p.r(ax+w*.18,y+h*.56,w*.22,h*.04,'#c9d1da');
 for(let i=0;i<8;i++)p.r(ax+w*.1+i*w*.045,y+h*.5,w*.02,h*.025,'#9fb5c8');const open=(S(t/9)+1)/2;p.r(ax+w*.26,y+h*.48-h*.1*open,w*.1,h*.1*open,'#c9d1da');
 /* a ULD going up the loader */const ly=y+h*.6-((t*4)%(h*.12));p.r(ax+w*.27,ly,w*.07,h*.06,'#d8c7a2');p.r(ax+w*.27,ly,w*.07,1,'#6b5a45')}
function floor(p,x,y,w,h,t){/* netted pallets on the floor scale with its display */const cols=['#d8c7a2','#c9b48a','#e2d3b0'];
 for(let i=0;i<3;i++){const px=x+i*w*.11;p.r(px,y-9,w*.09,9,cols[i]);for(let n=0;n<4;n++)p.r(px+n*w*.022,y-9,.6,9,'#3b4a2e');p.r(px,y-5,w*.09,.6,'#3b4a2e');p.r(px,y-1,w*.09,1.5,'#8a6a40')}
 p.r(x-2,y+.5,w*.35,2,'#5b6470');p.r(x+w*.36,y-16,7,9,'#1c2026');p.r(x+w*.36+1,y-15,5,2,'#8fe3a8');
 /* forklift carrying a pallet to the door */const fx=x+w*.45+((t*5)%(w*.4));p.r(fx,y-6,10,5,'#d9a441');p.r(fx+8,y-13,1,12,'#2b3138');p.r(fx+9,y-10,6,6,'#c9b48a');p.r(fx+1,y-1,2,2,'#1c2026');p.r(fx+6,y-1,2,2,'#1c2026')}
function counter(p,x,y,w,h,t){p.r(x,y,w,h,'#4e5a63');p.r(x,y,w,2,'#66737d');
 /* the label and waybill printer pushing paper out */const px=x+w*.12,out=(t*3)%6;p.r(px,y-7,16,7,'#2b3138');p.r(px+3,y-7-out,10,out,'#fffdf2');p.r(px+2,y-3,12,1,'#1c2026');
 /* screen with a waybill form */const mx=x+w*.42;p.r(mx,y-15,24,13,'#1c2026');p.r(mx+1,y-14,22,11,'#f6f8fb');p.r(mx+1,y-14,22,2,'#1f6fd1');for(let i=0;i<4;i++){p.r(mx+3,y-11+i*2,6,.8,'#7d8a99');p.r(mx+10,y-11+i*2,10,.8,'#c9d1da')}p.r(mx+11,y-2,2,2,'#1c2026');
 /* seals and a stamp */for(let i=0;i<3;i++)p.r(x+w*.72+i*4,y-3,2,3,'#e9c46a');p.r(x+w*.86,y-6,4,5,'#6b4a2e');p.r(x+w*.86-1,y-1,6,1,'#2b3138')}
export function drawCargoTerminal(p,{W,H=90,t=0}){const narrow=W<190;
 p.r(0,0,W,H,'#d9dde2');p.r(0,H*.6,W,H*.4,'#bfc5cb');p.r(0,H*.6,W,1.5,'#a5adb5');
 /* the big door frame */p.r(narrow?W*.03:W*.18,4,narrow?W*.94:W*.64,H*.56,'#5b6470');
 apron(p,narrow?W*.05:W*.2,6,narrow?W*.9:W*.6,H*.52,t);
 floor(p,narrow?W*.04:W*.04,H*.66,narrow?W*.92:W*.5,H*.2,t);
 counter(p,narrow?W*.5:W*.58,H*.7,narrow?W*.48:W*.38,H*.18,t);
 p.r(0,H*.88,W,H*.12,'#5f666d');for(let x=0;x<W;x+=12)p.r(x,H*.88,6,1,dk('#e9c46a',.1))}

export const lookCargoTerminal=null;
