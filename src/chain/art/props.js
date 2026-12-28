/* Utilería común de los escenarios de la cadena: piso y paredes con textura, muebles con cara superior y lateral
   (proyección isométrica), lámparas, pantallas, plantas, gente trabajando, y el orden por profundidad (Y-sorting).
   Cada pieza dice su material con p.mat(z, brillo, luz propia, fn): z = cercanía (0 pared del fondo … 1 frente).
   Medidas en unidades del mundo (la escena tiene 90 de alto). Sin marcas reales. */
import {dk,lt,mix,hash} from '../../cinematics/art/pen.js';
const S=Math.sin,fr=x=>x-Math.floor(x);
/* depth of something standing on the floor at height y (fl = where the floor starts) */
export const zAt=(y,fl=62,H=90)=>Math.max(.12,Math.min(.95,.3+(y-fl)/(H-fl)*.6));
/* everything that stands on the floor, painted from the back to the front */
export const ySort=(p,items,fl=62,H=90)=>items.filter(Boolean).sort((a,b)=>a.y-b.y).forEach(o=>p.mat(o.z??zAt(o.y,fl,H),o.gl??.15,0,()=>{if(o.sh!==0)shadow(p,o.x,o.y,o.w||12,o.sh??.28);o.draw()}));
export function shadow(p,x,y,w,a=.28){p.alpha(a,()=>{p.ell(x,y,w*.55,1.6,'#0b0912');p.ell(x,y,w*.42,1,'#0b0912')})}

/* ---------- room ---------- */
export function wall(p,W,fl,col,{seam=18,rail='#7a6a55',low=null,lowH=16,beam=null}={}){
 p.mat(.06,.08,0,()=>{p.grad(0,0,W,fl,[[0,dk(col,.16)],[.5,col],[1,dk(col,.07)]]);
  for(let x=1;x<W;x+=3.7)for(let y=2;y<fl;y+=4.3){const h=hash(x*13+y*71);if(h>.62)p.r(x+h*2,y+h*3,.5+h*.6,.4,h>.82?lt(col,.07):dk(col,.06))}
  if(seam)for(let x=seam;x<W;x+=seam)p.r(x,0,.4,fl,dk(col,.09))});
 if(low)p.mat(.1,.2,0,()=>{p.r(0,fl-lowH,W,lowH,low);for(let x=0;x<W;x+=9){p.r(x,fl-lowH+2,8,lowH-4,lt(low,.05));p.r(x,fl-lowH+2,8,.5,dk(low,.2));p.r(x+7.5,fl-lowH+2,.5,lowH-4,dk(low,.12))}});
 p.mat(.14,.25,0,()=>{if(low)p.r(0,fl-lowH-1.2,W,1.4,rail);p.r(0,fl-2.2,W,2.2,dk(rail,.15));p.r(0,fl-2.2,W,.5,lt(rail,.15))});
 if(beam)p.mat(.2,.15,0,()=>{p.r(0,0,W,3.4,beam);p.r(0,3,W,.6,dk(beam,.3))})}
export function floor(p,W,fl,H,col,{kind='wood',gl=.45}={}){const cx=W/2;
 p.mat(.22,gl,0,()=>{p.grad(0,fl,W,H-fl,[[0,dk(col,.22)],[.35,col],[1,dk(col,.12)]]);
  if(kind==='wood'){/* boards that open towards us, each with its own tone and grain */
   const n=Math.ceil(W/13);for(let i=-n;i<=n;i++){const a=cx+i*9,b=cx+i*17,h=hash(i*31+7);p.alpha(.16,()=>p.poly([[a,fl],[a+9,fl],[b+17,H],[b,H]],h>.5?lt(col,.22*h):dk(col,.3)));p.alpha(.5,()=>p.poly([[a,fl],[a+.35,fl],[b+.6,H],[b,H]],dk(col,.4)));
    for(let k=0;k<3;k++){const v=hash(i*17+k*5),y=fl+(H-fl)*v,x=a+(b-a)*v;p.alpha(.35,()=>p.r(x+1+v*3,y,3+v*7,.4,dk(col,.3)))}}}
  else if(kind==='tile'){for(let k=0;k<7;k++){const y=fl+(H-fl)*Math.pow(k/7,1.5);p.r(0,y,W,.35+.05*k,dk(col,.2))}const n=Math.ceil(W/20);for(let i=-n;i<=n;i++)p.poly([[cx+i*15,fl],[cx+i*15+.4,fl],[cx+i*30+.7,H],[cx+i*30,H]],dk(col,.2));
   for(let i=0;i<W/7;i++){const h=hash(i*91);p.alpha(.25,()=>p.r(h*W,fl+hash(i*37)*(H-fl),2+h*3,.4,lt(col,.35)))}}
  else{for(let i=0;i<W/2.2;i++){const a=hash(i*53),b=hash(i*97);p.alpha(.35,()=>p.r(a*W,fl+b*(H-fl),1+a*4,.5,a>.5?lt(col,.12):dk(col,.18)))}
   for(let x=20;x<W;x+=62)p.poly([[x,fl],[x+.6,fl],[x+(x-cx)*.35+1,H],[x+(x-cx)*.35,H]],dk(col,.3))}})
}
/* a window: the frame comes forward, what is outside is drawn by view(x,y,w,h) and has its own light */
export function windowBox(p,x,y,w,h,view,{frame='#4a4f57',cols=3,rows=2,sill=true,em=.22}={}){
 p.mat(.03,.5,em,()=>p.clip(x,y,w,h,()=>view(x,y,w,h)));
 p.mat(.03,.9,0,()=>p.alpha(.13,()=>{p.poly([[x+w*.12,y],[x+w*.24,y],[x+w*.06,y+h],[x-w*.06<x?x:x,y+h]],'#ffffff');p.poly([[x+w*.6,y],[x+w*.66,y],[x+w*.5,y+h],[x+w*.44,y+h]],'#ffffff')}));
 p.mat(.24,.35,0,()=>{p.r(x-2.4,y-2.4,w+4.8,2.4,lt(frame,.1));p.r(x-2.4,y+h,w+4.8,2,frame);p.r(x-2.4,y,2.4,h,frame);p.r(x+w,y,2.4,h,dk(frame,.12));for(let i=1;i<cols;i++)p.r(x+w*i/cols-.6,y,1.2,h,frame);for(let i=1;i<rows;i++)p.r(x,y+h*i/rows-.5,w,1,frame)});
 if(sill)p.mat(.36,.4,0,()=>{p.r(x-4,y+h+2,w+8,2.2,lt(frame,.28));p.r(x-4,y+h+4,w+8,.6,dk(frame,.3))})}
/* blinds pulled halfway: strips of light and shadow */
export function blinds(p,x,y,w,h,col='#d9d2c0'){p.mat(.3,.3,.06,()=>{for(let i=0;i<h;i+=2){p.r(x,y+i,w,1.1,col);p.r(x,y+i+1.1,w,.3,dk(col,.3))}p.r(x+w-3,y+h,.3,5,'#8a8272')})}

/* ---------- isometric boxes ---------- */
/* front at (x, y=bottom), w wide, h high, d deep: the top and the right side are seen */
export function iso(p,x,y,w,h,d,col,{top=null,side=null,edge=true}={}){const dx=d*.62,dy=d*.36;
 p.poly([[x,y-h],[x+dx,y-h-dy],[x+w+dx,y-h-dy],[x+w,y-h]],top||lt(col,.2));p.poly([[x+w,y-h],[x+w+dx,y-h-dy],[x+w+dx,y-dy],[x+w,y]],side||dk(col,.28));p.r(x,y-h,w,h,col);
 if(edge){p.r(x,y-h,w,.4,lt(col,.32));p.r(x,y-.5,w,.5,dk(col,.3))}}
export function crate(p,x,y,w=9,h=7,d=6,col='#c9a06a',tape='#e6cfa0'){iso(p,x,y,w,h,d,col);p.r(x+w*.44,y-h,w*.13,h,tape);p.poly([[x+w*.44,y-h],[x+w*.57,y-h],[x+w*.57+d*.62,y-h-d*.36],[x+w*.44+d*.62,y-h-d*.36]],lt(tape,.2));p.r(x+w*.1,y-h*.55,w*.24,h*.26,'#f4efe2');p.r(x+w*.12,y-h*.48,w*.18,.4,'#5b636b')}
export function palletLoad(p,x,y,{cols=3,rows=3,w=8,h=6,d=14,col='#c9a06a',wrap=false}={}){const W=cols*w,wood='#a87b45';
 for(let i=0;i<3;i++)iso(p,x+i*(W-3)/2,y,3,2,d,dk(wood,.2),{edge:false});iso(p,x,y-2,W,1.4,d,wood);
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const k=hash(r*7+c*13+x)*.08;iso(p,x+c*w,y-3.4-r*h,w-.3,h-.3,d,k>.04?lt(col,k):dk(col,k));p.r(x+c*w+w*.42,y-3.4-r*h-h+.3,w*.14,h-.6,'#e6cfa0')}
 if(wrap){const top=y-3.4-rows*h;p.alpha(.2,()=>{p.r(x,top,W,rows*h,'#eaf6ff');p.poly([[x+W,top],[x+W+d*.62,top-d*.36],[x+W+d*.62,y-3.4-d*.36],[x+W,y-3.4]],'#d6ecfa')});p.alpha(.5,()=>{for(let i=0;i<4;i++)p.r(x+2+i*W/4,top+1,.5,rows*h-3,'#ffffff')})}}
export function desk(p,x,y,w,{h=13,d=12,col='#7a5233',legs=true,drawers=true}={}){const dx=d*.62,dy=d*.36;
 if(legs){p.r(x+1,y-h+2,1.8,h-2,dk(col,.35));p.r(x+w-2.8,y-h+2,1.8,h-2,dk(col,.35));p.r(x+w+dx-3,y-h-dy+3,1.5,h-3,dk(col,.5))}
 if(drawers){iso(p,x+w*.68,y-1,w*.24,h-3,d*.8,dk(col,.12));for(let i=0;i<3;i++){p.r(x+w*.68+.8,y-h+3+i*(h-4)/3,w*.24-1.6,.4,dk(col,.45));p.r(x+w*.8-1.4,y-h+4.4+i*(h-4)/3,2.8,.6,'#c9b27a')}}
 iso(p,x,y-h+2,w,2,d,col);for(let i=0;i<w/6;i++){const k=hash(i*19+x);p.alpha(.35,()=>p.poly([[x+i*6+k*3,y-h],[x+i*6+k*3+2.4,y-h],[x+i*6+k*3+dx+2.4,y-h-dy],[x+i*6+k*3+dx,y-h-dy]],dk(col,.18)))}}
export function chair(p,x,y,col='#2f3a48'){p.r(x-.6,y-6,1.2,5,'#22262c');for(const a of [-4,0,4])p.r(x+a-1,y-1,2,1,'#22262c');p.r(x-4.4,y-2,8.8,.7,'#3a3f46');iso(p,x-4.5,y-5.5,8,2,4,col);p.rr(x-3.8,y-17,8.6,9,dk(col,.1));p.r(x-3,y-16.2,7,.7,lt(col,.22));p.r(x-.6,y-9,1.6,3,'#22262c')}

/* ---------- things on desks, with their own light ---------- */
export function monitor(p,x,y,w,h,paint,{em=.75}={}){p.r(x+w/2-1.2,y-2.4,2.4,2.4,'#23262d');p.r(x+w/2-4,y-.7,8,.9,'#2f333b');p.rr(x-1,y-h-3.4,w+2,h+2,'#1a1c22');p.r(x-1,y-h-3.4,w+2,.4,'#4a4f5a');p.mat(null,.8,em,()=>p.clip(x,y-h-2.4,w,h,()=>paint(x,y-h-2.4,w,h)));p.alpha(.1,()=>p.poly([[x+w*.55,y-h-2.4],[x+w*.8,y-h-2.4],[x+w*.45,y-2.4],[x+w*.2,y-2.4]],'#ffffff'))}
export function rowsUI(p,x,y,w,h,t,{head='#2f5d3a',bg='#f3f6f9',ink='#7d8a99',hot='#1f6fd1',title=''}={}){p.r(x,y,w,h,bg);p.r(x,y,w,2.6,head);if(title)p.text(title,x+1,y+.1,'#ffffff',2.4);const n=Math.floor((h-4)/2);for(let i=0;i<n;i++){const on=Math.floor(t*.8)%n===i;p.r(x+1.2,y+4+i*2,w*.22,.7,ink);p.r(x+w*.32,y+4+i*2,w*(.3+hash(i*7)*.3),.7,on?hot:'#b9c4cf');p.r(x+w-3,y+3.8+i*2,1.6,1.1,['#2f7d47','#d9a441','#2f7d47','#b8372d'][(i+Math.floor(t/5))%4])}}
export function keyboard(p,x,y,w=14){p.poly([[x,y],[x+w,y],[x+w+1.6,y-2.4],[x+1.6,y-2.4]],'#2b2f36');for(let r=0;r<3;r++)for(let i=0;i<w-1;i+=1.3)p.r(x+.6+i+r*.5,y-.7-r*.7,.9,.35,'#5a616c')}
export function mug(p,x,y,t,col='#e9e4d8'){p.r(x,y-4.4,4,4.4,col);p.r(x,y-4.4,4,.5,lt(col,.4));p.r(x+3.3,y-4.4,.7,4.4,dk(col,.2));p.r(x+4,y-3.6,1.2,.6,col);p.r(x+4.7,y-3.6,.6,2,col);p.r(x+4,y-1.8,1.2,.6,col);p.r(x+.5,y-4.2,2.8,.5,'#5a3018');for(let i=0;i<3;i++){const v=fr(t/3+i/3);p.alpha((1-v)*.35,()=>p.r(x+1.4+S(t*1.6+i*2)*1.1,y-5-v*8,1,1.4,'#ffffff'))}}
export function papers(p,x,y,n=5,w=12){for(let i=0;i<n;i++){const o=hash(i*11+x)*1.4;p.poly([[x+o,y-i*.5],[x+w+o,y-i*.5],[x+w+2.4+o,y-3.2-i*.5],[x+2.4+o,y-3.2-i*.5]],i===n-1?'#fffdf4':i%2?'#efe8d6':'#e3dac4')}const y0=y-(n-1)*.5;for(let i=0;i<3;i++)p.r(x+2.6+i*.4,y0-1-i*.7,w*.6,.3,'#8a8272')}
export function lampDesk(p,x,y,col='#2f7d6d'){p.r(x-3,y-1,6,1,'#23262d');p.r(x-.4,y-10,.8,9,'#3a3f46');p.poly([[x-.4,y-10],[x+.6,y-10],[x+6,y-14],[x+5.2,y-14.6]],'#3a3f46');p.poly([[x+3,y-13],[x+10,y-13],[x+8,y-17],[x+5,y-17]],col);p.mat(null,.5,1,()=>p.r(x+3.6,y-13,5.8,.9,'#ffe9b0'))}
export function lampCeil(p,x,y,w=16,col='#fff4d2'){p.r(x-.3,0,.6,y,'#3a3f46');p.poly([[x-w/2,y+2.4],[x+w/2,y+2.4],[x+w/2-3,y],[x-w/2+3,y]],'#4a505a');p.mat(null,.4,1,()=>p.r(x-w/2+1.4,y+2.2,w-2.8,1.1,col))}
export function clock(p,x,y,r,now,off=null){const d=now||new Date(),h=off==null?d.getHours()+d.getMinutes()/60:((d.getUTCHours()+d.getUTCMinutes()/60+off+24)%24),m=d.getMinutes()+d.getSeconds()/60;p.ell(x,y,r,r,'#2a241c');p.ell(x,y,r-1,r-1,'#fbf6e8');for(let i=0;i<12;i++)p.r(x+S(i*.5236)*(r-1.7)-.2,y-Math.cos(i*.5236)*(r-1.7)-.2,.5,.5,'#8a7d68');
 const hand=(a,l,c,w)=>{for(let k=0;k<l;k+=.4)p.r(x+S(a)*k-w/2,y-Math.cos(a)*k-w/2,w,w,c)};hand((h%12)/12*6.2832,r*.5,'#2a241c',.9);hand(m/60*6.2832,r*.74,'#b8372d',.6);p.r(x-.5,y-.5,1,1,'#2a241c')}
export function plant(p,x,y,t,{h=22,pot='#b06a3b',kind=0}={}){iso(p,x-4,y,8,6,4,pot);p.r(x-4.6,y-7,9.2,1.4,lt(pot,.14));p.r(x-3.4,y-7,8,.6,'#4a3322');
 const n=kind?7:9;for(let i=0;i<n;i++){const a=-1.35+i*2.7/(n-1),sw=S(t*.8+i)*.7,l=h*(.6+hash(i*29+x)*.45),ex=x+S(a)*l*.6+sw,ey=y-7-Math.cos(a*.8)*l,c=['#2f7d47','#3f8f55','#57a862','#26683a'][i%4];
  p.poly([[x-.4,y-7],[x+S(a)*l*.25-1.5,y-7-l*.5],[ex,ey],[x+S(a)*l*.3+1.5,y-7-l*.42],[x+.5,y-7]],c);p.poly([[x,y-7],[x+S(a)*l*.28,y-7-l*.48],[ex,ey],[x+S(a)*l*.27,y-7-l*.43]],lt(c,.16))}}
export function shelf(p,x,y,w,h,{rows=3,col='#6a4c34',items=['#1f4f8f','#0f6d63','#3e8b3e','#b8372d','#e9c46a','#6b3d8a']}={}){iso(p,x,y,w,h,5,col);p.r(x+1.2,y-h+1.4,w-2.4,h-2.8,dk(col,.45));const rh=(h-2.8)/rows;
 for(let r=0;r<rows;r++){const by=y-1.4-r*rh;p.r(x+1.2,by-.9,w-2.4,.9,lt(col,.08));let bx=x+2;let i=0;while(bx<x+w-4){const k=hash(r*41+i*17+x),bw=2+k*2.2,bh=rh*(.55+k*.28);if(k>.13){const c=items[(i+r*2)%items.length];p.r(bx,by-.9-bh,bw,bh,c);p.r(bx,by-.9-bh,.4,bh,lt(c,.25));p.r(bx+.5,by-.9-bh+1.4,bw-1,1.6,'#f4f0e4')}bx+=bw+.3;i++}}}
export function cabinet(p,x,y,w,h,{col='#7d8a99',n=4,open=-1}={}){iso(p,x,y,w,h,6,col);const dh=(h-1.6)/n;for(let i=0;i<n;i++){const dy=y-h+1+i*dh,o=i===open?2.4:0;if(o){iso(p,x-1.6,dy+dh+1.4,w,dh-.6,6,lt(col,.08));for(let j=0;j<5;j++)p.r(x+1+j*(w-4)/5,dy-1.6,(w-4)/5-.5,3,['#e9c46a','#8ecae6','#f4a261','#fffdf2','#b8372d'][j])}else{p.r(x+.9,dy+.4,w-1.8,dh-.8,lt(col,.07));p.r(x+.9,dy+dh-.6,w-1.8,.4,dk(col,.3))}p.r(x+w/2-2-(o?1.6:0),dy+dh*.42+(o?2:0),4,.9,'#d6dbe0');p.r(x+w/2-2.6-(o?1.6:0),dy+dh*.16+(o?2:0),5.2,1.1,'#f7f3e6')}}
export function board(p,x,y,w,h,t,paint,{frame='#1b1e24',bg='#12151a',em=.6}={}){p.rr(x-1.4,y-1.4,w+2.8,h+2.8,frame);p.r(x-1.4,y-1.4,w+2.8,.5,lt(frame,.3));p.mat(null,.7,em,()=>p.clip(x,y,w,h,()=>{p.r(x,y,w,h,bg);paint(x,y,w,h)}));p.mat(null,.7,0,()=>{for(let i=0;i<h;i+=1.6)p.alpha(.12,()=>p.r(x,y+i,w,.4,'#000000'))})}
export function frame(p,x,y,w,h,paint,col='#6b4a2e'){p.rr(x-1.2,y-1.2,w+2.4,h+2.4,col);p.r(x-1.2,y-1.2,w+2.4,.5,lt(col,.3));p.clip(x,y,w,h,()=>paint(x,y,w,h))}
export function cork(p,x,y,w,h){frame(p,x,y,w,h,()=>{p.r(x,y,w,h,'#c49a6c');for(let i=0;i<w*h/7;i++)p.r(x+hash(i*13)*w,y+hash(i*29)*h,.6,.5,hash(i)>.5?'#b38a5c':'#d3ab7c')},'#7a5636')}
export function pinned(p,x,y,w,h,col='#fffdf2',head=null){p.alpha(.3,()=>p.r(x+.6,y+.8,w,h,'#2a1a0c'));p.r(x,y,w,h,col);if(head)p.r(x,y,w,1.6,head);for(let i=0;i<(h-3)/1.6;i++)p.r(x+1,y+2.6+i*1.6,(w-2)*(.5+hash(i*7+x)*.5),.4,'#8a8272');p.ell(x+w/2,y+.2,.7,.7,'#d0453b')}
export function bin(p,x,y){iso(p,x,y,5,6,3.6,'#4a505a');p.poly([[x+.6,y-6],[x+2.6,y-7.4],[x+5.6,y-7],[x+5,y-6]],'#efe8d6')}
export function cooler(p,x,y,t){iso(p,x,y,7,15,5,'#e4e8ec');p.r(x+1,y-11,5,3,'#c3ccd4');p.r(x+1.6,y-9.6,1,1,'#2f6fb0');p.r(x+4,y-9.6,1,1,'#c0392b');p.mat(null,.85,.05,()=>{p.rr(x+1,y-25,5.6,9,'#9fd3ea');p.r(x+1.6,y-24,1,7,'#d9f0fa');const v=fr(t/5);if(v<.4)p.ell(x+3.6,y-17-v*16,.6,.6,'#eaf8ff')})}

/* ---------- people of the company (never the student) ----------
   act: 'type' | 'stand' | 'walk' | 'carry' | 'check' ; about 26 units high; f=-1 looks left */
const SKIN=['#c98e6a','#e0b18c','#a8714e','#8a5a3c'],HAIR=['#2a1c14','#4a2f1e','#1c1a1e','#6b4a2e'];
export function person(p,x,y,t,{i=0,top='#2f5d8a',pants='#2c3040',act='stand',f=1,vest=null,helmet=null,sc=1,long=false}={}){const c=p.c,sk=SKIN[i%4],hr=HAIR[(i*3+1)%4],walk=act==='walk'||act==='carry',st=S(t*7+i),br=S(t*1.8+i)*.18;
 c.save();c.translate(x,y);c.scale(f*sc,sc);const seat=act==='type'?5:0;
 /* legs and shoes */const a=walk?st*1.9:0;p.r(-2.6+a,-9.6+seat,2.4,9-seat,pants);p.r(.3-a,-9.6+seat,2.4,9-seat,dk(pants,.18));p.r(-2.8+a,-1,3.4,1.1,'#1c1a1e');p.r(.2-a,-1,3.4,1.1,'#1c1a1e');
 /* body, with light on one side */const ty=-18.6+seat+br;p.rr(-3.6,ty,7.4,9.6,top);p.r(-3.4,ty+1,1.1,7.6,lt(top,.18));p.r(2.6,ty+1,1.1,7.6,dk(top,.22));p.r(-.4,ty+.4,1,8.6,dk(top,.12));p.poly([[-1.6,ty],[1.8,ty],[.2,ty+2.6]],'#f4efe2');if(vest){p.r(-3.6,ty+.6,2.4,8.4,vest);p.r(1.6,ty+.6,2.2,8.4,vest);p.mat(null,.8,.12,()=>p.r(-3.6,ty+5,7.4,1,'#eef2a8'))}
 /* head */const hy=ty-6.6;p.r(-.9,ty-1.2,2,1.6,dk(sk,.18));p.rr(-2.5,hy,5.4,6,sk);p.r(2,hy+1.6,.9,2.6,lt(sk,.12));p.r(1.5,hy+2.4,.7,.8,'#1c1a1e');p.r(2.8,hy+2.9,.6,.9,dk(sk,.08));p.r(1.3,hy+4.6,1.2,.4,dk(sk,.35));p.r(-2.9,hy-1.2,5.6,2.2,hr);p.r(-2.9,hy-.4,1.9,long?7.4:4,hr);p.r(-2.2,hy-1.2,3.6,.5,lt(hr,.18));if(helmet){p.rr(-3.1,hy-2,6.4,2.8,helmet);p.r(-3.1,hy+.5,7,.7,dk(helmet,.15))}
 /* arms */const arm=(ax,ay,bx,by,col)=>{p.poly([[ax-1,ay],[ax+1,ay],[bx+.9,by],[bx-.9,by]],col);p.ell(bx,by+.3,.9,.8,sk)};
 if(act==='type'){const k=S(t*11+i)*.5;arm(1.6,ty+1.6,6.4,ty+7+k,dk(top,.1));arm(-.6,ty+1.8,5.2,ty+7.4-k,lt(top,.06))}
 else if(act==='carry'){arm(1.8,ty+1.6,6,ty+6,dk(top,.1));crate(p,3.4,ty+7,6.4,5,3.4)}
 else if(act==='check'){const k=S(t*1.4+i);arm(1.8,ty+1.6,5,ty+5.4,dk(top,.1));p.r(3.6,ty+2.6,4,5.4,'#6b4a2e');p.r(4,ty+3.2,3.2,4.4,'#fffdf2');arm(-.4,ty+1.8,4.6+k*.7,ty+5.6+k*.6,lt(top,.06));p.r(4.8+k*.7,ty+3.8+k*.6,.4,1.8,'#1f6fd1')}
 else{arm(2.8,ty+1.6,3.2+(walk?-st*1.4:0),ty+9,dk(top,.12));arm(-2.8,ty+1.6,-3.2+(walk?st*1.4:0),ty+9,lt(top,.05))}
 c.restore()}
export {dk,lt,mix,hash,fr};
