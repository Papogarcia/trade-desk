/* La bodega de empaque de Ruta Andina Export (Etapa 3), en el mismo pixel art de las cinemáticas.
   Techo de lámina con tragaluces, dos cuartos fríos con su puerta de cortina y su termómetro digital, estibas con
   cajas envueltas en película, una báscula de piso con su pantalla, el rollo de zuncho, una mesa de inspección con
   lámpara, un montacargas que va y viene, y la puerta del muelle con un camión refrigerado que espera.
   p = Pen, H = 90. Nada lleva marcas de empresas reales. */
import {dk,lt,mix,hash} from '../../cinematics/art/pen.js';
import {store} from '../../core/store.js';
/* signs follow the language of the interface */
const es=()=>!store.G||store.G.lang!=='en';
const S=Math.sin;

function roof(p,W,H,t){p.r(0,0,W,H*.16,'#5d6670');for(let x=0;x<W;x+=6)p.r(x,0,3,H*.16,'#69737e');
 /* skylights with daylight that moves slowly */
 for(let i=0;i<4;i++){const x=W*(.1+i*.24);p.r(x,1,W*.1,4,'#cfe6f5');p.alpha(.08+.04*S(t/9+i),()=>p.poly([[x,5],[x+W*.1,5],[x+W*.14,H*.7],[x-W*.03,H*.7]],'#fffbe8'))}
 p.r(0,H*.16,W,2,'#3f464e')}
function wall(p,W,H){p.r(0,H*.16+2,W,H*.6,'#c9cdd2');for(let x=0;x<W;x+=8)p.r(x,H*.16+2,1,H*.6,'#bcc1c7');
 p.r(0,H*.62,W,3,'#e5b323');for(let x=0;x<W;x+=8)p.r(x,H*.62,4,3,'#2b2b2b')}
function coldRoom(p,x,y,w,h,label,temp,col,t){p.r(x-2,y-2,w+4,h+2,'#7d8792');p.r(x,y,w,h,'#e8edf2');
 /* strip curtain */for(let i=0;i<w;i+=3)p.r(x+i,y+3,2,h-3,mix('#bfe3f2','#ffffff',(i%6)/6));
 p.alpha(.18,()=>p.r(x,y+3,w,h-3,'#9fd3ea'));
 /* header with the digital thermometer */p.r(x,y-9,w,7,'#2e3a46');p.text(label,x+2,y-3.2,'#dfe8ef',4.2);
 const blink=Math.floor(t*2)%2;p.r(x+w-17,y-17,15,6,'#0d1b12');p.r(x+w-17,y-11,15,1,'#7d8792');p.text(temp,x+w-16,y-12.6,blink?'#59f08a':'#3ed16f',4.2);
 p.glow(x+w/2,y+h*.4,w*.6,col,.12)}
function box(p,x,y,w,h,col,tape='#c8a26b'){p.r(x,y,w,h,col);p.r(x,y,w,1,lt(col,.2));p.r(x+w-1,y,1,h,dk(col,.2));p.r(x+w/2-1,y,2,h*.35,tape)}
function pallet(p,x,y,w,col='#b3874f'){p.r(x,y,w,3,col);p.r(x,y+3,3,2,dk(col,.3));p.r(x+w/2-1.5,y+3,3,2,dk(col,.3));p.r(x+w-3,y+3,3,2,dk(col,.3))}
function stack(p,x,y,cols,rows,bw,bh,col,wrap){const w=cols*bw;pallet(p,x,y,w);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)box(p,x+c*bw,y-(r+1)*bh,bw-.5,bh-.5,col);
 if(wrap)p.alpha(.22,()=>{p.r(x,y-rows*bh,w,rows*bh,'#e9f6ff');for(let i=0;i<rows*bh;i+=3)p.r(x,y-rows*bh+i,w,1,'#ffffff')})}
function scale(p,x,y,t){p.r(x,y,22,3,'#8d969f');p.r(x,y+3,22,1,'#5b636b');p.r(x+24,y-16,2,19,'#5b636b');p.r(x+21,y-22,10,7,'#2b3138');
 const kg=(392.2+S(t*3)*.1).toFixed(1);p.text(kg,x+22,y-17,'#ffb14a',3.6)}
function strap(p,x,y){p.ell(x,y,4,4,'#1f6fd1');p.ell(x,y,1.5,1.5,'#cfd8e2')}
function table(p,x,y,w,t){p.r(x,y,w,2,'#9aa3ad');p.r(x+1,y+2,1,10,'#6b737c');p.r(x+w-2,y+2,1,10,'#6b737c');
 /* lamp */p.r(x+w*.5,y-18,1,12,'#3c434a');p.r(x+w*.5-5,y-7,11,3,'#3c434a');p.alpha(.18+.05*S(t*1.3),()=>p.poly([[x+w*.5-5,y-4],[x+w*.5+6,y-4],[x+w*.5+12,y],[x+w*.5-11,y]],'#fff3c4'));
 /* sample units on the table and a clipboard */for(let i=0;i<5;i++)p.r(x+3+i*4,y-2,3,2,i===3?'#c0392b':'#e9c46a');p.r(x+w-9,y-4,6,4,'#f4efe2');p.r(x+w-9,y-4,6,1,'#5b636b')}
function forklift(p,W,H,t){const span=W*.5,x=W*.25+((t*6)%(2*span)<span?(t*6)%span:span-(t*6)%span),y=H*.86,dir=((t*6)%(2*span))<span?1:-1;
 p.c.save();if(dir<0){p.c.translate(2*x+18,0);p.c.scale(-1,1)}
 p.r(x,y-8,14,6,'#e5a823');p.r(x+2,y-15,7,7,'#3a3f45');p.r(x+3,y-14,5,4,'#9fd3ea');p.r(x+14,y-16,1,14,'#3a3f45');p.r(x+15,y-3,6,1,'#3a3f45');
 box(p,x+15,y-9,6,6,'#c9a06a');p.ell(x+3,y-1,2,2,'#1d1f22');p.ell(x+11,y-1,2,2,'#1d1f22');p.c.restore()}
function dock(p,x,y,w,h,t){p.r(x-2,y-2,w+4,h+2,'#4a535c');p.r(x,y,w,h,'#7a838c');
 /* truck back with refrigeration unit */p.r(x+3,y+4,w-6,h-6,'#f1f3f5');p.r(x+3,y+4,w-6,3,'#d6dade');p.r(x+w/2-.5,y+7,1,h-9,'#c3c8cd');
 p.r(x+w*.3,y+1,w*.4,3,'#5b636b');const on=Math.floor(t)%2;p.r(x+w*.7-2,y+1.5,1.5,1.5,on?'#59f08a':'#2e6b45');
 for(let i=0;i<h;i+=4)p.r(x-2,y+i,2,2,'#e5b323')}
function sign(p,x,y,t1,t2){p.r(x,y,34,11,'#1f4e79');p.text(t1,x+2,y+4.5,'#ffffff',3.8);p.text(t2,x+2,y+9,'#cfe0f2',3.2)}

export function drawPackHouse(p,{W,H=90,t=0}){const narrow=W<190;
 roof(p,W,H,t);wall(p,W,H);
 /* the two cold rooms */const cw=narrow?W*.2:W*.13,cy=H*.3;
 coldRoom(p,W*.04,cy,cw,H*.32,es()?'FLORES':'FLOWERS','0.5°C','#9fd3ea',t);
 coldRoom(p,W*.04+cw+6,cy,cw,H*.32,es()?'FRUTAS':'FRUIT','8.0°C','#a8e6c4',t+.4);
 if(!narrow){dock(p,W*.8,H*.28,W*.17,H*.34,t);sign(p,W*.42,H*.21,es()?'EMPAQUE':'PACKING',es()?'EXPORTACION':'EXPORTS')}
 /* floor */p.r(0,H*.65,W,H*.35,'#8f969c');for(let x=0;x<W;x+=14)p.r(x,H*.65,1,H*.35,dk('#8f969c',.08));p.r(0,H*.65,W,1,'#6b737a');
 for(let x=W*.02;x<W;x+=10)p.r(x,H*.8,5,1,'#e5b323');
 /* stacked pallets, one wrapped */const s=narrow?.8:1;
 stack(p,W*.33,H*.74,4,4,6*s,5*s,'#c9a06a',true);stack(p,W*.33+28*s,H*.74,4,3,6*s,5*s,'#d9b27a',false);
 if(!narrow)stack(p,W*.62,H*.74,3,5,6,5,'#bf9563',true);
 scale(p,narrow?W*.6:W*.55,H*.74,t);strap(p,narrow?W*.9:W*.73,H*.7);
 table(p,narrow?W*.68:W*.86,H*.78,narrow?W*.28:W*.12,t);
 forklift(p,W,H,t)}

export const lookPackHouse=null;
