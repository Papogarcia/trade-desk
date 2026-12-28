/* La oficina de logística de Ruta Andina Export (Etapa 5), en el mismo pixel art de las cinemáticas.
   Un tablero de salidas que pasa renglones, un mapa con rutas aéreas y marítimas, un ventanal con grúas de puerto y un
   avión que despega, un contenedor a escala sobre el escritorio y dos pantallas. p = Pen, H = 90. Sin marcas reales. */
import {dk,lt,mix,hash} from '../../cinematics/art/pen.js';
const S=Math.sin;
function windowView(p,x,y,w,h,t){const k=(S(t/60)+1)/2;p.r(x-2,y-2,w+4,h+4,'#3e444c');p.grad(x,y,w,h,[[0,mix('#86b4dc','#2c355a',k*.6)],[1,mix('#dbe8f2','#e8a878',k*.7)]]);
 /* sea and quay */p.r(x,y+h*.7,w,h*.3,mix('#3d6f95','#24405e',k*.5));for(let i=0;i<6;i++)p.r(x+((i*29+t*6)%w),y+h*.78+(i%3)*3,6,1,'#9cc3e0');
 /* stacked containers */const cols=['#b8372d','#2f7d47','#1f6fd1','#e9c46a','#7a4fa0'];for(let i=0;i<7;i++)for(let j=0;j<2+(i%2);j++)p.r(x+4+i*(w*.08),y+h*.7-4-j*4,w*.075,3.5,cols[(i+j*2)%5]);
 /* a gantry crane moving its spreader */const cx=x+w*.72,sp=S(t/9)*w*.06;p.r(cx,y+h*.25,2,h*.45,'#d9a441');p.r(cx+w*.18,y+h*.25,2,h*.45,'#d9a441');p.r(cx-4,y+h*.25,w*.2+8,2,'#d9a441');
 p.r(cx+w*.09+sp,y+h*.27,1,h*.15+S(t/5)*3,'#2b3138');p.r(cx+w*.09+sp-3,y+h*.42+S(t/5)*3,7,3,'#1f6fd1');
 /* a plane climbing far away */const px=x+((t*9)%(w+30))-15,py=y+h*.3-((t*9)%(w+30))*.12;p.r(px,py,7,1.2,'#f4f6f8');p.r(px+2,py-1,2,3,'#f4f6f8');p.r(px+6,py-1,1,1.5,'#f4f6f8');
 p.r(x+w/2-1,y,2,h,'#3e444c')}
function board(p,x,y,w,h,t){p.r(x-1,y-1,w+2,h+2,'#15181c');p.r(x,y,w,h,'#1d2127');const rows=5,rh=(h-6)/rows,shift=Math.floor(t/2.5)%rows;
 for(let i=0;i<rows;i++){const ry=y+4+i*rh,k=(i+shift)%rows;p.r(x+2,ry,w*.18,rh-2,'#2a2f37');for(let c=0;c<3;c++)p.r(x+3+c*(w*.055),ry+1,w*.04,rh-4,'#f2b84b');
  p.r(x+w*.24,ry,w*.44,rh-2,'#2a2f37');for(let c=0;c<6;c++)p.r(x+w*.25+c*(w*.07),ry+1,w*.05,rh-4,'#e9eef2');
  p.r(x+w*.72,ry,w*.25,rh-2,['#2f7d47','#2f7d47','#b8372d','#d9a441','#2f7d47'][k])}}
function routeMap(p,x,y,w,h,t){p.r(x-1,y-1,w+2,h+2,'#6b5a45');p.r(x,y,w,h,'#cfe3ee');
 /* continents as blobs */[[.18,.35,.16,.22],[.28,.68,.08,.18],[.55,.3,.14,.18],[.8,.4,.12,.2]].forEach(([a,b,c,d])=>p.ell(x+w*a,y+h*b,w*c,h*d,'#9cc58a'));
 /* dashed routes from Colombia */const o=[.27,.55],ds=[[.18,.3],[.55,.28],[.82,.38]];for(const [dx,dy] of ds){for(let s=0;s<=24;s++){if(((s+Math.floor(t*4))%3)===0)continue;const q=s/24;p.px(x+w*(o[0]+(dx-o[0])*q),y+h*(o[1]+(dy-o[1])*q)-S(q*3.14)*h*.12,'#b8372d')}}
 p.ell(x+w*o[0],y+h*o[1],1.5,1.5,'#b8372d')}
function desk(p,x,y,w,h,t){p.r(x,y,w,h,'#4e5a63');p.r(x,y,w,2,'#66737d');
 for(let k=0;k<2;k++){const mx=x+w*(.3+k*.22);p.r(mx,y-14,20,12,'#1c2026');p.r(mx+1,y-13,18,10,k?'#e8f1fb':'#f6fbff');
  if(k){for(let i=0;i<4;i++){p.r(mx+3,y-11+i*2,4,.9,'#1f6fd1');p.r(mx+8,y-11+i*2,7,.9,'#7d8a99')}}else{/* a timeline with a truck going to the cut-off */p.r(mx+2,y-7,15,.8,'#7d8a99');p.r(mx+14,y-10,1,6,'#b8372d');const tx=mx+2+((t*2)%11);p.r(tx,y-9,3,2,'#2f7d47')}
  p.r(mx+9,y-2,2,2,'#1c2026')}
 /* a scale container and a phone */p.r(x+w*.1,y-5,14,5,'#b8372d');for(let i=0;i<6;i++)p.r(x+w*.1+1+i*2.2,y-4.5,1,4,dk('#b8372d',.2));
 p.r(x+w*.8,y-3,8,3,'#2a2d34');p.r(x+w*.8+1,y-5,6,2,'#3a3d46')}
export function drawLogisticsOffice(p,{W,H=90,t=0}){const narrow=W<190;
 p.r(0,0,W,H,'#e1e6ea');p.r(0,H*.6,W,H*.4,'#d0d7dd');p.r(0,H*.6,W,1.5,'#b5bec6');
 windowView(p,narrow?W*.04:W*.03,8,narrow?W*.5:W*.34,H*.44,t);
 board(p,narrow?W*.58:W*.41,10,narrow?W*.38:W*.24,H*.3,t);
 if(!narrow)routeMap(p,W*.69,10,W*.26,H*.3,t);
 desk(p,narrow?W*.02:W*.08,H*.68,narrow?W*.96:W*.84,H*.2,t);
 p.r(0,H*.88,W,H*.12,'#6d6158');for(let x=0;x<W;x+=10)p.r(x,H*.88,1,H*.12,dk('#6d6158',.15))}

export const lookLogisticsOffice=null;
