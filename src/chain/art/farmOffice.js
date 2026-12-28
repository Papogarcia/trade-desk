/* La oficina de comercio exterior de la finca (Etapa 0), en el mismo pixel art de las cinemáticas.
   Por la ventana: la Sabana de Bogotá con los invernaderos, los cerros, el cielo que cambia y una operaria que
   pasa con su carretilla. Tras el vidrio: la sala de poscosecha (operarias armando ramos, baldes de rosas,
   cajas y la puerta del cuarto frío a 2 °C). En la pared: el tablero de vencimientos, el reloj y el
   calendario. Abajo: el escritorio con el computador abierto en la ventanilla única. p = Pen, H = 90. */
import {dk,lt,mix} from '../../cinematics/art/pen.js';
const S=Math.sin,frac=x=>x-Math.floor(x);

function sky(p,x,y,w,h,t){/* a slow day: morning blue to golden afternoon, looping every 4 minutes */
 const k=(S(t/38)+1)/2;
 p.grad(x,y,w,h,[[0,mix('#6aa6d8','#e8a86a',k*.55)],[.7,mix('#bfe0f0','#f6d29a',k*.6)],[1,mix('#e8f2ea','#f9e6c0',k*.5)]]);
 p.glow(x+w*.78,y+h*.18,h*.5,'#fff3c4',.35);
 for(let i=0;i<3;i++){const cx=x+frac(t/(70+i*23)+i*.37)*(w+40)-20,cy=y+5+i*5;p.alpha(.9,()=>{p.ell(cx,cy,6+i,1.6,'#ffffff');p.ell(cx-2,cy-1.4,3,1.6,'#ffffff');p.ell(cx+2.5,cy-2,3.4,2,'#ffffff');p.ell(cx+1,cy+.6,5,1,'#e4edf3')})}}

function sabana(p,x,y,w,h,t){sky(p,x,y,w,h*.55,t);
 /* far mountains (the eastern hills), then the green plain */
 const hz=y+h*.42;p.poly([[x,hz],[x,hz-6],[x+w*.12,hz-10],[x+w*.25,hz-7],[x+w*.38,hz-13],[x+w*.5,hz-8],[x+w*.66,hz-14],[x+w*.82,hz-9],[x+w,hz-12],[x+w,hz]],'#7f9bb0');
 p.poly([[x,hz+2],[x,hz-2],[x+w*.2,hz-5],[x+w*.45,hz-3],[x+w*.7,hz-6],[x+w,hz-2],[x+w,hz+2]],'#6f8f74');
 p.grad(x,hz,w,y+h-hz,[[0,'#7fa66c'],[1,'#5e8650']]);
 /* a row of windbreak trees (eucalyptus and cypress) */
 for(let i=0;i<w;i+=5){const th=4+((i*37)%5);p.r(x+i,hz-th+1,3,th,i%2?'#3f6a45':'#4b7a4f');p.r(x+i+1,hz-th,1,1,'#5d9060')}
 /* greenhouses: rows of arched plastic roofs that get bigger towards us, with green strips between them */
 const rows=[[hz+3,3.6],[hz+9,5.4],[hz+17,7.8],[hz+28,11]];
 rows.forEach(([gy,gh],ri)=>{const bw=gh*2.6;if(gy>y+h)return;for(let gx=x-((ri*9)%bw);gx<x+w;gx+=bw+gh*.5){
  p.r(gx,gy,bw,gh,'#c6d3d8');p.r(gx,gy,bw,gh*.35,'#dfe8ec');
  for(let j=0;j<bw-.5;j+=bw/3){p.poly([[gx+j,gy+.2],[gx+j+bw/6,gy-gh*.3],[gx+j+bw/3,gy+.2]],'#eef3f5');p.r(gx+j,gy,.4,gh,'#a8b8bf')}
  p.alpha(.28,()=>p.r(gx,gy+gh*.55,bw,gh*.45,'#6f9a68'));p.r(gx,gy+gh-.5,bw,.5,'#7d8e94')}});
 /* a worker with a wheelbarrow of buckets walks between the greenhouses */
 const wx=x+frac(t/26)*(w+20)-10,wy=hz+26,st=Math.floor(t*4)%2;
 p.r(wx,wy-5,1.6,3,'#2f5d8a');p.r(wx-.2,wy-6.6,2,1.6,'#e3b48d');p.r(wx-.4,wy-7.2,2.4,.8,'#f2f2ee');p.r(wx+(st?.2:.8),wy-2,.7,2,'#3a3a46');p.r(wx+(st?1:.4),wy-2,.7,2,'#3a3a46');
 p.r(wx+2,wy-3.4,4,2,'#6b6f78');p.r(wx+2.4,wy-4.6,1.4,1.3,'#d23b55');p.r(wx+4,wy-4.6,1.4,1.3,'#f08aa6');p.ell(wx+5.6,wy-1,1,1,'#222')}

function worker(p,x,y,t,i,col){/* a post-harvest worker at the table, bunching roses */
 p.c.save();p.c.translate(x,y);p.c.scale(1.25,1.25);p.c.translate(-x,-y);const a=S(t*3+i*1.7);p.r(x-2,y-14,4,6,col);p.r(x-1.6,y-17.6,3.2,3.6,['#c98e6a','#e0b18c','#a8714e'][i%3]);p.r(x-2,y-18.4,4,1.6,'#f4f4f0');
 p.r(x-2.6,y-8,5.2,1,'#f4f4f0');/* apron edge */
 p.r(x+2,y-12+a,3.2,1.2,col);p.r(x-5,y-12-a,3.2,1.2,col);p.r(x+4.8,y-12.6+a,1.4,1.4,'#e0b18c');p.r(x-5.8,y-12.6-a,1.4,1.4,'#e0b18c');p.c.restore()}

function postharvest(p,x,y,w,h,t){
 /* back wall with white tiles, a beam with lamps, and a grey floor */
 p.grad(x,y,w,h*.7,[[0,'#cdd9df'],[1,'#dfe8ec']]);for(let i=0;i<w;i+=6)for(let j=10;j<h*.7;j+=6)p.r(x+i+((j/6)%2)*3,y+j,.4,.4,'#b5c4cc');
 p.r(x,y,w,6,'#8f9ea6');p.r(x,y+6,w,.8,'#6f7d85');
 for(let i=8;i<w-4;i+=26){p.r(x+i,y+7,14,1.4,'#ffffff');p.glow(x+i+7,y+8,13,'#ffffff',.22)}
 p.grad(x,y+h*.7,w,h*.3,[[0,'#a9b4b9'],[1,'#8e999e']]);
 p.r(x+4,y+11,38,6,'#2f7d6d');p.text('QUALITY · 2–4 °C',x+5.5,y+12.2,'#e6f4ec',3.2);
 /* the cold room door */
 const dx=x+w-22;p.r(dx,y+13,18,h-13,'#8fa4ae');p.r(dx+1,y+14,16,h-15,'#b9cbd3');p.r(dx+13,y+h*.55,1.4,6,'#55636b');for(let i=0;i<5;i++)p.r(dx+2+i*3,y+15,1.6,h-17,'#c7d7de');
 p.r(dx+3,y+18,11,6,'#1f5f9e');p.text('2°C',dx+4.2,y+18.8,'#ffffff',4.4);
 for(let i=0;i<3;i++){const v=frac(t/3+i/3);p.alpha((1-v)*.5,()=>p.ell(dx+4+i*5,y+h-4-v*12,2+v*2.5,1.3,'#ffffff'))}
 /* stacked boxes ready for the cold room */
 for(let r=0;r<4;r++)for(let c=0;c<2;c++){const bx=dx-17+c*7.6,by=y+h-6-r*5;p.r(bx,by,7,4.6,'#c9a06a');p.r(bx,by,7,.9,'#e0bd88');p.r(bx+1.2,by+2,4.6,.8,'#8a6a3e')}
 /* wrapping bench: bunches in sleeves, waiting to be boxed */
 const wb=dx-44;if(wb>x+50){p.r(wb,y+h-14,24,2,'#7d8a90');p.r(wb+2,y+h-12,1,12,'#5f6a70');p.r(wb+20,y+h-12,1,12,'#5f6a70');
  for(let i=0;i<5;i++){const sx=wb+2+i*4.4;p.poly([[sx,y+h-14],[sx+3.4,y+h-14],[sx+2.4,y+h-21],[sx+1,y+h-21]],'#e9f0f2');p.r(sx+.9,y+h-22.6,1.6,1.8,i%2?'#e86a8a':'#c8203f')}}
 /* the long table with roses and the workers */
 const ty=y+h-12,te=Math.min(wb>x+50?wb-4:dx-22,x+70);
 [[x+11,'#2f7d6d'],[x+27,'#6a4c93'],[x+43,'#2f7d6d'],[x+59,'#b0543a']].forEach(([wx,col],i)=>{if(wx<te-4)worker(p,wx,ty+9,t,i,col)});
 p.r(x+3,ty,te-x-3,2.2,'#7d8a90');p.r(x+3,ty+2.2,te-x-3,1,'#5f6a70');for(let i=x+5;i<te;i+=16)p.r(i,ty+3,1.2,9,'#5f6a70');
 for(let i=x+6;i<te-3;i+=8){p.r(i+.6,ty-2.4,.8,2.6,'#3f7a3f');p.r(i+2,ty-2.8,.8,3,'#3f7a3f');p.ell(i+1,ty-3,1.2,1.1,'#d23b55');p.ell(i+2.4,ty-3.6,1.2,1.1,'#c22b47')}
 /* buckets on the floor */
 for(let i=0;i<3;i++){const bx=x+5+i*9,by=y+h-1;p.r(bx,by-6,6,6,'#2a6fb0');p.r(bx,by-6,6,1,'#3d85c6');for(let j=0;j<4;j++){p.r(bx+.6+j*1.3,by-9.5-((j*3)%2),.8,3.6,'#3f7a3f');p.ell(bx+1+j*1.3,by-10-((j*3)%2),1.1,1,j%2?'#e86a8a':'#d23b55')}}}

export function drawFarmOffice(p,{W,H=90,t=0,now=null}){const narrow=W<190;
 /* the wall: soft sage paint, a skirting board and a tiled floor strip */
 p.grad(0,0,W,H,[[0,'#3f4a43'],[.65,'#4d5a50'],[1,'#3a4540']]);
 for(let x=4;x<W;x+=10)for(let y=6;y<60;y+=10)p.alpha(.06,()=>p.r(x+((y/10)%2)*5,y,1,1,'#f2ecd8'));
 p.r(0,0,W,3,'#262d29');p.r(0,62,W,1.2,'#2e3630');
 /* ---- the window onto the Sabana ---- */
 const wx=narrow?4:6,ww=narrow?Math.max(58,W*.46):Math.min(150,W*.36),wy=9,wh=50;
 p.r(wx-2,wy-2,ww+4,wh+4,'#e8e2d2');p.r(wx-1,wy-1,ww+2,wh+2,'#bdb5a2');
 p.c.save();p.c.beginPath();p.c.rect(wx,wy,ww,wh);p.c.clip();sabana(p,wx,wy,ww,wh,t);p.c.restore();
 p.r(wx+ww/2-.6,wy,1.2,wh,'#e8e2d2');p.r(wx,wy+wh*.48,ww,1,'#e8e2d2');
 p.alpha(.12,()=>p.poly([[wx+ww*.1,wy],[wx+ww*.28,wy],[wx+ww*.08,wy+wh],[wx,wy+wh]],'#ffffff'));
 p.r(wx-3,wy+wh+2,ww+6,2,'#d9d2c0');
 /* a rose in a glass on the sill */
 p.r(wx+ww-10,wy+wh-3,3,5,'#bfe3ea');p.r(wx+ww-9,wy+wh-9,.8,7,'#3f7a3f');p.ell(wx+ww-8.6,wy+wh-10,1.6,1.4,'#c8203f');
 /* ---- the post-harvest room behind the glass partition ---- */
 const gx=wx+ww+(narrow?6:10),gw=narrow?0:Math.min(170,W-gx-8);
 if(gw>40){const gy=6,gh=56;p.c.save();p.c.beginPath();p.c.rect(gx,gy,gw,gh);p.c.clip();postharvest(p,gx,gy,gw,gh,t);p.c.restore();
  p.r(gx-1.5,gy-1.5,gw+3,1.5,'#9aa6a0');p.r(gx-1.5,gy+gh,gw+3,1.5,'#9aa6a0');p.r(gx-1.5,gy,1.5,gh,'#9aa6a0');p.r(gx+gw,gy,1.5,gh,'#9aa6a0');
  for(let i=gw/3;i<gw;i+=gw/3)p.r(gx+i,gy,1,gh,'#9aa6a0');
  p.alpha(.1,()=>p.poly([[gx+gw*.55,gy],[gx+gw*.68,gy],[gx+gw*.5,gy+gh],[gx+gw*.38,gy+gh]],'#ffffff'));
  p.r(gx+3,gy+2,26,5,'#1d3b2f');p.text('POSTHARVEST',gx+4,gy+2.6,'#d8f0e0',3.4)}
 /* ---- on the wall: the expiry board, the clock and a calendar ---- */
 const bx=gw>40?gx+gw+6:wx+ww+8;
 if(bx+30<W){p.r(bx,10,30,26,'#f4f2ea');p.r(bx,10,30,4,'#2f7d6d');p.text('EXPIRY',bx+2,10.4,'#ffffff',3.4);
  const lines=[['RUT','#3e9b57'],['SIG','#d0453b'],['ICA','#e0a030'],['DIRAN','#3e9b57']];
  lines.forEach(([s,c],i)=>{p.text(s,bx+2,16+i*4.8,'#3a3a40',3.2);p.r(bx+17,17+i*4.8,10,1.6,c)});
  /* the wall clock, with the player's real time */
  const cx=bx+15,cy=46,d=now||new Date(),hr=d.getHours()%12+d.getMinutes()/60,mi=d.getMinutes()+d.getSeconds()/60;
  p.ell(cx,cy,6,6,'#2a2a30');p.ell(cx,cy,5,5,'#f8f6ee');
  const hand=(ang,len,col)=>{for(let k=0;k<len;k+=.5)p.r(cx+S(ang)*k-.4,cy-Math.cos(ang)*k-.4,.8,.8,col)};
  hand(hr/12*Math.PI*2,3,'#2a2a30');hand(mi/60*Math.PI*2,4.4,'#d0453b')}
 if(bx+46<W){const kx=bx+34;p.r(kx,12,14,16,'#ffffff');p.r(kx,12,14,4,'#d0453b');p.text(['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][(now||new Date()).getMonth()],kx+2.6,12.4,'#ffffff',3.2);
  for(let i=0;i<9;i++)p.r(kx+2+(i%3)*4,18+Math.floor(i/3)*3,2,1.5,i===4?'#d0453b':'#c7c2b6');p.ell(kx+8.5,24.6,1.2,1,'#d0453b')}
 /* ---- the desk in front: computer on the single window, papers, a mug ---- */
 p.grad(0,63,W,H-63,[[0,'#7a5a3e'],[1,'#5c422c']]);p.r(0,63,W,1.2,'#9a7652');
 const mx=Math.max(wx+ww*.6,W*.5)-24,my=49;p.r(mx,my,40,17,'#1c1f26');p.r(mx+1.5,my+1.5,37,13.5,'#eef3f8');p.r(mx+1.5,my+1.5,37,3.4,'#1f4f8f');
 p.text('VUCE · EXPORTS',mx+3,my+1.8,'#ffffff',3);for(let i=0;i<3;i++){p.r(mx+4,my+7+i*2.6,18,1.2,'#9db0c4');p.r(mx+25,my+7+i*2.6,10,1.2,i===1?'#d0453b':'#3e9b57')}
 p.r(mx+17,my+17,5,1.6,'#2a2d34');p.r(mx+13,my+18,14,1.2,'#2a2d34');
 p.r(mx-26,66,18,2.4,'#f3ead3');p.r(mx-24,64.8,16,2.4,'#fbf6e8');p.r(mx-22,65.4,10,.6,'#9a8a70');
 const kx2=mx+48;if(kx2+8<W){p.r(kx2,61,6,6,'#e9e4d8');p.r(kx2+6,62.4,1.6,3,'#e9e4d8');p.r(kx2+.8,61.2,4.4,1.4,'#6a3e22');
  for(let i=0;i<2;i++){const v=frac(t/2.4+i*.5);p.alpha((1-v)*.45,()=>p.r(kx2+2+i*1.6+S(t*2+i)*.6,59-v*7,.8,1.6,'#ffffff'))}}
 /* ---- wide screens: the rest of the office (binders, the route map, the cork board, a printer and a plant) ---- */
 const rx=Math.max(bx+52,mx+60);if(rx+40<W)rightWall(p,rx,W,H,t)
}
function rightWall(p,x0,W,H,t){let x=x0;
 /* a shelf of binders, one per authority, with their colored spines */
 if(x+44<W){p.r(x,20,44,1.6,'#5c422c');p.r(x,40,44,1.6,'#5c422c');p.r(x+1,21.6,1.4,18.4,'#4a3424');p.r(x+41.6,21.6,1.4,18.4,'#4a3424');
  const spines=[['DIAN','#1f4f8f'],['VUCE','#0f6d63'],['ICA','#3e8b3e'],['PONAL','#2f3e66'],['AWB','#b8372d']];
  spines.forEach(([n,c],i)=>{const bxx=x+3+i*7.6,hh=15+((i*7)%3);p.r(bxx,40-hh,6.4,hh,c);p.r(bxx+1.2,40-hh+3,4,4.8,'#f4f2ea');p.text(n.slice(0,4),bxx+1.3,40-hh+3.3,'#2a2a30',1.9)});
  p.r(x+3,15,10,5,'#f3ead3');p.r(x+4,13.6,8,1.6,'#e8dcc0');x+=52}
 /* the route map: Bogotá to Miami, with a little plane on the dashed line */
 if(x+46<W){p.r(x,9,46,30,'#2b4f6e');p.r(x+1,10,44,28,'#3d6f95');
  p.poly([[x+18,27],[x+24,24],[x+30,26],[x+31,31],[x+27,37],[x+22,37],[x+19,32]],'#7fae6a');p.poly([[x+6,12],[x+20,11],[x+24,15],[x+18,19],[x+10,18]],'#7fae6a');p.r(x+21,18,3,2,'#7fae6a');
  const ax=x+23,ay=29,bx2=x+20,by=17;for(let k=0;k<1;k+=.08){const qx=ax+(bx2-ax)*k-6*Math.sin(k*Math.PI),qy=ay+(by-ay)*k;p.r(qx,qy,.9,.9,'#f8f6ee')}
  const v=(t/9)%1,qx=ax+(bx2-ax)*v-6*Math.sin(v*Math.PI),qy=ay+(by-ay)*v;p.r(qx-1.2,qy-.4,2.4,.9,'#ffd34d');p.r(qx-.4,qy-1.2,.9,2.4,'#ffd34d');
  p.ell(ax,ay,1.2,1.2,'#d0453b');p.ell(bx2,by,1.2,1.2,'#d0453b');p.text('BOG',ax+1.6,ay-.6,'#ffffff',2.4);p.text('MIA',bx2+1.6,by-1.6,'#ffffff',2.4);x+=54}
 /* the cork board: a pinned air waybill, a boarding schedule and sticky notes */
 if(x+40<W){p.r(x,11,40,27,'#8a5a32');p.r(x+1.2,12.2,37.6,24.6,'#c99a62');
  p.r(x+4,15,14,18,'#fbf6e8');p.r(x+4,15,14,3,'#b8372d');p.text('AWB',x+5,15.2,'#ffffff',2.4);for(let i=0;i<5;i++)p.r(x+5.5,20+i*2.6,11,.7,'#9a8a70');
  p.r(x+21,15,15,9,'#f2d46b');p.r(x+22,17,10,.7,'#7a6a40');p.r(x+22,19.4,8,.7,'#7a6a40');
  p.r(x+22,27,13,8,'#9fd3a8');p.r(x+23,29,9,.7,'#3e6a48');p.r(x+23,31.4,7,.7,'#3e6a48');
  [[x+11,15],[x+28,15],[x+28,27]].forEach(([a,b])=>p.ell(a,b,1,1,'#d0453b'));x+=48}
 /* a printer on a side table, now and then pushing out a page */
 if(x+26<W){p.r(x,48,26,15,'#d8d4ca');p.r(x,48,26,2,'#efebe2');p.r(x+3,52,20,2,'#2a2d34');p.r(x+19,49.5,3,1.2,'#3e9b57');
  const v=(t/6)%1;if(v<.5){const h=Math.min(1,v*4)*8;p.r(x+5,54-0+0,16,h,'#fbf6e8');p.r(x+7,55,9,.6,'#9a8a70')}x+=34}
 /* a potted plant, swaying a little */
 if(x+14<W){const sw=Math.sin(t*.9)*.8;p.r(x+3,54,9,9,'#b86a3e');p.r(x+2,53,11,2,'#a35a32');
  for(let i=0;i<6;i++){const a=-1.2+i*.48;p.poly([[x+7.5,54],[x+7.5+Math.sin(a)*9+sw,54-Math.cos(a)*14],[x+8.6+Math.sin(a)*7+sw,54-Math.cos(a)*10]],i%2?'#3e8b3e':'#56a54f')}}
}

export const lookFarmOffice=null;
