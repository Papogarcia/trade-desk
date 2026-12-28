/* La oficina de ventas internacionales de Ruta Andina Export (Etapa 2), en el mismo pixel art de las cinemáticas.
   Por el ventanal: Bogotá con los cerros orientales y la iglesia en lo alto, edificios con ventanas que se encienden
   al atardecer y un avión que sale de El Dorado. En la pared: el mapa del mundo con hilos desde Bogotá hasta los
   compradores, cuatro relojes (Bogotá, Miami, Londres, Tokio) que dan la hora real, y el tablero con la escalera de
   precios. Abajo: el escritorio con el portátil, el teléfono y notas amarillas. p = Pen, H = 90. */
import {dk,lt,mix,hash} from '../../cinematics/art/pen.js';
const S=Math.sin;

function sky(p,x,y,w,h,t){const k=(S(t/40)+1)/2;
 p.grad(x,y,w,h,[[0,mix('#5b9bd5','#3b2f5c',k*.8)],[.7,mix('#a9d3f0','#e89a6a',k)],[1,mix('#d8ecf7','#f4c48a',k)]]);return k}
function hills(p,x,y,w,h,t){/* the eastern hills of Bogotá with the church on the top */
 const base=y+h;p.poly([[x,base],[x,y+h*.55],[x+w*.18,y+h*.3],[x+w*.32,y+h*.42],[x+w*.48,y+h*.12],[x+w*.62,y+h*.36],[x+w*.8,y+h*.22],[x+w,y+h*.45],[x+w,base]],'#4f7a5a');
 p.poly([[x,base],[x,y+h*.7],[x+w*.25,y+h*.55],[x+w*.5,y+h*.62],[x+w*.75,y+h*.5],[x+w,y+h*.66],[x+w,base]],'#3f6649');
 const cx=x+w*.48;p.r(cx-2,y+h*.12-4,4,4,'#f2efe6');p.r(cx-.5,y+h*.12-6,1,2,'#f2efe6');p.r(cx-1,y+h*.12-2,2,2,'#8a6a3e')}
function city(p,x,y,w,h,t,dusk){/* a row of towers, deterministic, with windows lighting up at dusk */
 let i=0;for(let bx=x;bx<x+w;i++){const bw=6+Math.floor(hash(i*7+3)*9),bh=h*(.35+hash(i*13+5)*.6),col=mix('#7d8a99','#4a5566',hash(i*3+1));
  p.r(bx,y+h-bh,bw,bh,col);p.r(bx,y+h-bh,bw,1,lt(col,.2));
  for(let wy=y+h-bh+3;wy<y+h-2;wy+=3)for(let wx=bx+1;wx<bx+bw-1;wx+=2){const on=hash(Math.floor(wx*31+wy*17))<dusk*.8;p.r(wx,wy,1,1,on?'#ffd98a':dk(col,.25))}
  bx+=bw+1}}
function plane(p,x,y,w,h,t){const per=26,ph=(t%per)/per;if(ph>.6)return;const px=x+w*(ph/.6)-8,py=y+h*.7-ph*h*1.1;
 p.r(px,py,9,2,'#f4f6f8');p.r(px+7,py-1,2,1,'#f4f6f8');p.r(px+3,py+2,3,1,'#c9d1da');p.r(px,py-2,2,2,'#b8372d');p.px(px+9,py+.5,'#ffd98a')}
function worldMap(p,x,y,w,h,t){p.r(x-1,y-1,w+2,h+2,'#2a241c');p.r(x,y,w,h,'#d9ecf5');
 const land=[[.08,.18,.22,.28],[.18,.5,.12,.35],[.44,.16,.14,.22],[.47,.4,.12,.32],[.6,.15,.3,.3],[.8,.62,.12,.16]];
 land.forEach(([a,b,c,d],j)=>{p.r(x+w*a,y+h*b,w*c,h*d,'#9cc58f');p.r(x+w*a+1,y+h*b+1,w*c-2,1,'#b7d8a9')});
 const bog=[x+w*.25,y+h*.58],dst=[[x+w*.23,y+h*.38],[x+w*.2,y+h*.3],[x+w*.48,y+h*.25],[x+w*.5,y+h*.27],[x+w*.86,y+h*.33]];
 const c=p.c;c.save();c.strokeStyle='#b8372d';c.lineWidth=.5;dst.forEach(d=>{c.beginPath();c.moveTo(bog[0],bog[1]);c.quadraticCurveTo((bog[0]+d[0])/2,Math.min(bog[1],d[1])-6,d[0],d[1]);c.stroke()});c.restore();
 dst.forEach((d,j)=>{const bl=Math.floor(t*2+j)%5===0;p.r(d[0]-1,d[1]-1,2,2,bl?'#ffd34d':'#1f6fd1')});p.r(bog[0]-1.5,bog[1]-1.5,3,3,'#f2b84b');p.px(bog[0]-.5,bog[1]-.5,'#8a2b23')}
function clock(p,x,y,r,hrs,label,col){p.ell(x,y,r,r,'#2a241c');p.ell(x,y,r-1,r-1,'#fbf6e8');
 const a=hrs/12*Math.PI*2,m=(hrs%1)*Math.PI*2,c=p.c;c.save();c.strokeStyle='#2a241c';c.lineWidth=.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(a)*(r-2.5),y-Math.cos(a)*(r-2.5));c.stroke();
 c.lineWidth=.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(m)*(r-1.5),y-Math.cos(m)*(r-1.5));c.stroke();c.restore();p.text(label,x,y+r+1,col,3.4,"'Pixelify Sans',monospace",'center')}
function board(p,x,y,w,h){p.r(x-1,y-1,w+2,h+2,'#6b5e48');p.r(x,y,w,h,'#f7f9fb');
 const st=[['EXW','#2f7d47'],['FCA','#1f6fd1'],['CPT','#6b3d8a'],['CIP','#b8372d']];
 /* the price ladder: each rule one step higher, labels inside the board, no text in only one language */
 st.forEach(([s,c],i)=>{const sx=x+3+i*(w-6)/4,sy=y+h-3-i*3.2;p.r(sx,sy,(w-6)/4-1,2,c);p.text(s,sx,sy-4.2,c,3.4,'monospace')});p.r(x+w-8,y+h,5,2,'#2a241c')}
function desk(p,x,y,w,h,t){p.r(x,y,w,h,'#7a5233');p.r(x,y,w,2,'#9a6a43');p.r(x,y+h-2,w,2,dk('#7a5233',.3));
 const lx=x+w*.42;p.r(lx,y-11,22,11,'#2d3440');p.r(lx+1,y-10,20,9,'#cfe3f5');p.r(lx+2,y-9,10,1,'#1f4e79');for(let i=0;i<4;i++)p.r(lx+2,y-7+i*1.6,8+(i%2)*6,.8,'#7d8a99');p.r(lx+14,y-7,6,5,'#eaf2fd');p.r(lx-2,y-1,26,1.5,'#9aa3ad');
 const blink=Math.floor(t*1.5)%2;p.px(lx+19,y-2.5,blink?'#2f7d47':'#1b2430');
 p.r(x+w*.15,y-4,9,4,'#2a2d34');p.r(x+w*.15+1,y-6,7,2,'#3a3d46');if(Math.floor(t)%9===0)p.px(x+w*.15+8,y-6,'#ffd34d');
 p.r(x+w*.72,y-3,6,3,'#fff59d');p.r(x+w*.72+7,y-2.5,5,2.5,'#ffcc80');p.r(x+w*.85,y-6,3,6,'#e9e1cf');p.r(x+w*.85,y-6,3,1,'#6b3d8a')}

export function drawSalesOffice(p,{W,H=90,t=0,now=null}){const narrow=W<190;
 /* wall */p.r(0,0,W,H,'#e9e3d6');p.r(0,H*.62,W,H*.38,'#d9d0bd');
 /* the big window */const wx=narrow?W*.06:W*.04,ww=narrow?W*.52:W*.42,wy=8,wh=H*.5;
 p.r(wx-2,wy-2,ww+4,wh+4,'#4a4f57');const k=sky(p,wx,wy,ww,wh,t);hills(p,wx,wy+wh*.2,ww,wh*.5,t);city(p,wx,wy+wh*.5,ww,wh*.5,t,k);plane(p,wx,wy,ww,wh,t);
 for(let i=1;i<3;i++)p.r(wx+ww*i/3,wy,1,wh,'#4a4f57');p.r(wx,wy+wh*.45,ww,1,'#4a4f57');
 p.alpha(.14,()=>p.poly([[wx+ww*.1,wy],[wx+ww*.22,wy],[wx+ww*.05,wy+wh],[wx-ww*.07,wy+wh]],'#ffffff'));
 /* map, clocks and board */
 if(!narrow){const mx=W*.5,mw=W*.24;worldMap(p,mx,10,mw,26,t);
  const d=now||new Date(),utc=d.getUTCHours()+d.getUTCMinutes()/60;[['BOG',-5],['MIA',-5],['LON',0],['TYO',9]].forEach(([l,o],i)=>clock(p,W*.79+i*W*.052,15,4.5,((utc+o+24)%24)%12,l,'#5b4f3c'));
  board(p,W*.79,28,W*.2,20)}else{worldMap(p,W*.62,10,W*.34,22,t)}
 /* plant */const px2=narrow?W*.9:W*.47;p.r(px2-3,H*.62-8,6,8,'#b06a3b');for(let i=0;i<6;i++)p.ell(px2+(i-2.5)*1.6,H*.62-11-((i*7)%4),2,3,i%2?'#3f8a52':'#2f7d47');
 desk(p,narrow?W*.02:W*.08,H*.66,narrow?W*.96:W*.84,H*.22,t);
 /* floor */p.r(0,H*.88,W,H*.12,'#8a7a63');for(let x=0;x<W;x+=12)p.r(x,H*.88,1,H*.12,dk('#8a7a63',.15))}

export const lookSalesOffice=null;
