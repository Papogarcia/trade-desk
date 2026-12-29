/* Personajes de cuerpo completo para las cinemáticas (versión 3, alta densidad).
   La cabeza de cada personaje es EXACTAMENTE su retrato original del juego (el mismo Juan del menú,
   la misma mamá, abuela, etc.); el cuerpo se dibuja con la misma paleta y el mismo estilo.
   Todo se dibuja en "pixeles de arte": 1 pixel de arte = ART unidades del mundo (más pequeños que
   antes, así hay más detalle). Los pies quedan en (x, y).
   Animación continua (se dibuja a 60 cuadros por segundo): respiran, cambian el peso de un pie al otro,
   parpadean, mueven la boca al hablar, pasan de un gesto a otro sin saltos y caminan apoyando el pie
   (la zancada sale de la distancia recorrida, así no patinan). Brazos y manos se trazan a media unidad. */
import {SP,PAL} from '../../scene/sprites.js';
import '../../scene/portrait-data.js';
import {dk,lt,mix} from './pen.js';

export const ART=0.66;
const sin=Math.sin;
const phase=k=>[...k].reduce((a,c)=>a+c.charCodeAt(0),0)*0.37;
const fr=v=>v-Math.floor(v),ease=k=>{k=k<0?0:k>1?1:k;return k*k*(3-2*k)},lerp=(a,b,k)=>a+(b-a)*k;
/* a step: the foot is planted while the body passes over it (it moves back exactly as fast as the body
   advances), then swings forward in the air. u = distance / stride. Returns [offset, lift] */
function step(u,len){u=fr(u);if(u<.5)return [len/4-len*u,0];const v=(u-.5)/.5;return [-len/4+len/2*ease(v),sin(v*Math.PI)]}

/* Juan's smiling and sad mouths, made from his own portrait */
function juanMouths(){if(SP.bossSmile)return;const B=SP.boss;
 SP.bossSmile=B.map((r,i)=>i===18?'...........dllhhhhllg...........':i===19?'...........ddgllllgdg...........':r);PAL.bossSmile=PAL.boss;
 SP.bossSad=B.map((r,i)=>i===18?'...........ddddlldddg...........':i===19?'...........ddlddddldg...........':r);PAL.bossSad=PAL.boss}

/* ---------- what each character is made of ----------
   head: portrait key, rows [first,last] to draw (last = bottom of the neck).
   blink: rows of the eyes, which letters are the eyes, skin letter (or 'above') and the lash letter.
   mouth: rows of the mouth and the letters that open when talking.
   body: torso and leg lengths in art pixels, shoulder width, and the outfit. */
const MOUTH='#4a1416';
export const CHARS={
 juan:{head:'boss',rows:[1,22],torso:38,legs:54,sw:30,kid:false,skin:'#c98d6a',skinD:'#a46f50',outfit:'suit',
  c:{jacket:'#2c3e6b',jacketD:'#22305a',lapel:'#3b5294',shirt:'#f3f0e8',tie:'#e0577a',tieD:'#a83a59',pin:'#f2b84b',pinD:'#d89a2e',pants:'#22305a',shoes:'#141414',belt:'#3a2a22'}},
 mom:{head:'mom',rows:[2,22],torso:34,legs:50,sw:26,skin:'#c98d6a',skinD:'#a46f50',outfit:'blouse',hairBack:'#4a2c1d',
  blink:{rows:[11,12],eye:'lkh',skin:'e',lash:'h'},mouth:{rows:[17,18],open:'p',from:13,to:18},
  c:{top:'#3e9b57',topD:'#2f7d44',trim:'#e8d6a0',skirt:'#2f7d44',shoes:'#5a3a28',ear:'#f2b84b'}},
 dad:{head:'dad',rows:[2,22],torso:38,legs:52,sw:30,skin:'#b07a52',skinD:'#8d5d3d',outfit:'plaid',
  blink:{rows:[12,13],eye:'gh',skin:'d',lash:'h'},mouth:{rows:[18,18],open:'m',from:13,to:18},
  c:{top:'#c0392b',topD:'#a33024',collar:'#e8e2d2',pants:'#3b5b8a',shoes:'#4a3020',belt:'#3a2a22'}},
 sis:{head:'sis',rows:[4,23],torso:23,legs:32,sw:20,kid:true,skin:'#d9a07a',skinD:'#b97f5c',outfit:'kidTee',
  blink:{rows:[13,14],eye:'ef',skin:'b',lash:'f'},mouth:{rows:[20,20],open:'j',from:13,to:18},
  c:{top:'#f06ca0',topD:'#d04f84',heart:'#ffffff',skirt:'#3e6fb0',socks:'#ffffff',shoes:'#e0577a'}},
 bro:{head:'bro',rows:[2,22],torso:24,legs:33,sw:21,kid:true,skin:'#c48a62',skinD:'#a06c48',outfit:'kidShorts',
  blink:{rows:[13,14],eye:'bg',skin:'e',lash:'g'},mouth:{rows:[20,20],open:'j',from:13,to:18},
  c:{top:'#f2c230',topD:'#d9a81c',logo:'#e0577a',shorts:'#5a6a80',socks:'#ffffff',shoes:'#2f6db0'}},
 gma:{head:'gma',rows:[0,22],torso:32,legs:44,sw:25,skin:'#c08a68',skinD:'#9c6a4c',outfit:'cardigan',old:true,
  blink:{rows:[12,13],eye:'e',skin:'c',lash:'e'},mouth:{rows:[18,18],open:'i',from:13,to:18},
  c:{top:'#7b5ea7',topD:'#634a8a',lace:'#f6f2e8',skirt:'#4a3a5e',shoes:'#6a4a5a',cane:'#6b4a2a'}},
 gpa:{head:'gpa',rows:[2,22],torso:36,legs:48,sw:28,skin:'#b8805c',skinD:'#946244',outfit:'jacket',old:true,
  blink:{rows:[12,13],eye:'i',skin:'e',lash:'i'},mouth:{rows:[20,20],open:'l',from:13,to:18},
  c:{top:'#8a6a4a',topD:'#6e5238',shirt:'#f3f0e8',button:'#d6c49a',pants:'#5a4a3a',shoes:'#2a1d16',cane:'#6b4a2a'}}
};
/* the family's other portraits for sad (hungry) and sick */
const VARIANT=(k,state)=>SP[k+'_'+state]?k+'_'+state:k;

/* ---------- heads: rows → small cached canvases (the pixels are copied as they are) ---------- */
const CACHE=new Map();
function headCanvas(key,rows,pal){
 if(CACHE.has(key))return CACHE.get(key);
 const w=Math.max(...rows.map(r=>r.length)),h=rows.length,cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;
 const c=cv.getContext('2d'),at=(x,y)=>{const ch=(x<0||y<0||y>=h||x>=rows[y].length)?'.':rows[y][x];if(ch==='.')return null;return ch==='Z'?MOUTH:pal[ch]||null};
 const G=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=at(x,y),A=at(x,y-1),B=at(x+1,y),C=at(x-1,y),D=at(x,y+1);
  [[C===A&&C!==D&&A!==B?A:P,0,0],[A===B&&A!==C&&B!==D?B:P,1,0],[D===C&&D!==B&&C!==A?C:P,0,1],[B===D&&B!==A&&D!==C?D:P,1,1]].forEach(([col,a,b])=>{if(col)(G[y*2+b]||(G[y*2+b]=[]))[x*2+a]=col})}
 const on=(x,y)=>!!(G[y]&&G[y][x]);
 for(let y=0;y<h*2;y++)for(let x=0;x<w*2;x++){if(!on(x,y))continue;let col=G[y][x];
  if(/^#[0-9a-f]{6}$/i.test(col)){if(!on(x+1,y)||!on(x+2,y))col=dk(col,.2);else if(!on(x+3,y)||!on(x+4,y))col=dk(col,.09);else if(!on(x-1,y)||!on(x-2,y))col=lt(col,.13);else if(!on(x,y-1)||!on(x,y-2))col=lt(col,.1)}
  c.fillStyle=col;c.fillRect(x,y,1,1)}
 CACHE.set(key,cv);return cv}
/* a head canvas (twice the art resolution) at (x, y), snapped to the screen's pixels */
function headImg(p,cv,x,y){const c=p.c,m=c.getTransform(),x0=Math.round(m.a*x+m.e),y0=Math.round(m.d*y+m.f),x1=Math.round(m.a*(x+cv.width/2)+m.e),y1=Math.round(m.d*(y+cv.height/2)+m.f);
 c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.drawImage(cv,x0,y0,x1-x0,y1-y0);c.setTransform(m)}
function headFor(kind,o,blink,talk){juanMouths();
 const S=CHARS[kind];let key=S.head;const ex=o.expr||'neutral',sick=o.state==='sick';
 if(kind==='juan'){key=ex==='mad'?'bossMad':ex==='wink'?'bossWink':(talk||ex==='surprised')?'bossTalk':ex==='smile'||ex==='proud'?'bossSmile':ex==='sad'?'bossSad':'boss'}
 else if(sick)key=VARIANT(S.head,'sick');
 else if(ex==='sad'||ex==='mad')key=VARIANT(S.head,'hungry');
 const ck=key+(blink?'|b':'')+(talk&&kind!=='juan'?'|t':'');
 if(CACHE.has(ck))return CACHE.get(ck);
 let rows=SP[key].slice(S.rows[0],S.rows[1]+1).map(r=>r.split(''));const off=S.rows[0];
 if(blink&&kind==='juan'){/* behind the glasses: lenses go clear, a dark line for the closed eyes */
  rows[12-off]=rows[12-off].map((ch,x)=>x>=10&&x<=21&&(ch==='h'||ch==='j')?'i':ch);
  rows[13-off]=rows[13-off].map((ch,x)=>x>=10&&x<=21&&(ch==='i'||ch==='j')?'f':ch);}
 else if(blink&&S.blink){const b=S.blink,cols=new Set();
  for(let y=b.rows[0];y<=b.rows[1];y++){const R=rows[y-off];for(let x=9;x<=22;x++)if(b.eye.includes(R[x])){R[x]=b.skin;cols.add(x)}}
  const R=rows[b.rows[1]-off];cols.forEach(x=>R[x]=b.lash)}
 if(talk&&kind!=='juan'&&S.mouth){const m=S.mouth;for(let y=m.rows[0];y<=m.rows[1];y++){const R=rows[y-off];for(let x=m.from;x<=m.to;x++)if(m.open.includes(R[x]))R[x]='Z'}}
 return headCanvas(ck,rows.map(r=>r.join('')),PAL[key]||PAL[S.head])}

/* ---------- a few drawing helpers in art pixels ---------- */
/* a body part: fill, 1px darker outline, light edge on the left and shade on the right */
function part(p,x,y,w,h,col,ol){if(w<=0||h<=0)return;const o=ol||dk(col,.5);
 /* corners cut by one pixel, so arms, legs and shoes are not plain boxes; light from above, shade below */
 if(w>3&&h>3){p.r(x+1,y,w-2,h,o);p.r(x,y+1,w,h-2,o);p.r(x+1,y+1,w-2,h-2,col)}else{p.r(x,y,w,h,o);p.r(x+1,y+1,w-2,h-2,col)}
 if(w>4){p.r(x+1,y+1,1,h-2,lt(col,.14));p.r(x+w-2,y+1,1,h-2,dk(col,.18));if(h>6){p.r(x+2,y+1,w-4,1,lt(col,.08));p.r(x+2,y+h-3,w-4,1,dk(col,.1))}}}
/* a rounded block (shoulders, skirt) */
function block(p,x,y,w,h,col,ol){if(w<=0||h<=0)return;const o=ol||dk(col,.5);
 p.r(x+3,y,w-6,h,o);p.r(x+1,y+1,w-2,h-1,o);p.r(x,y+3,w,h-3,o);
 p.r(x+3,y+1,w-6,h-2,col);p.r(x+1,y+3,w-2,h-4,col);p.r(x+2,y+2,w-4,1,col);
 p.r(x+1,y+3,1,h-5,lt(col,.14));p.r(x+3,y+1,w-6,1,lt(col,.1));p.r(x+w-2,y+3,1,h-5,dk(col,.18));p.r(x+2,y+h-3,w-4,1,dk(col,.1))}
function hand(p,x,y,s,skin,skinD){const o=dk(skinD,.35);p.r(x,y-1,s,s+2,o);p.r(x-1,y,s+2,s,o);p.r(x,y,s,s,skin);p.r(x,y+s-1,s,1,skinD);p.r(x+s-1,y+1,1,s-1,skinD);p.r(x+1,y+1,1,1,lt(skin,.2));
 /* fingers and the thumb */p.r(x+1,y+s-2,1,1,skinD);p.r(x+3,y+s-2,1,1,skinD);p.r(x-1,y+1,1,2,skin)}

/* ---------- limbs and hands ----------
   Arms and hands are built as rounded shapes (capsules) on the pixel grid, then shaded like a cylinder lit
   from the upper left, with a dark outline. So an arm has a round shoulder, a narrower elbow and wrist,
   and bends at any angle without turning into a box. */
const LX=-.6,LY=-.8;
const Q=2;/* cells per art pixel */
function blob(){const m=new Map();
 return {m,
  cap(ax,ay,bx,by,ra,rb){ax*=Q;ay*=Q;bx*=Q;by*=Q;ra*=Q;rb*=Q;const r0=Math.max(ra,rb)+1,x0=Math.floor(Math.min(ax,bx)-r0),x1=Math.ceil(Math.max(ax,bx)+r0),y0=Math.floor(Math.min(ay,by)-r0),y1=Math.ceil(Math.max(ay,by)+r0);
   const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy||1e-6;
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5;let t=((px-ax)*dx+(py-ay)*dy)/L2;t=t<0?0:t>1?1:t;
    const ox=px-(ax+dx*t),oy=py-(ay+dy*t),d=Math.sqrt(ox*ox+oy*oy),r=ra+(rb-ra)*t;if(d<=r){const key=y*4096+x,e=m.get(key);if(!e)m.set(key,{x,y,v:(ox*LX+oy*LY)/r,k:d/r});else if(d/r<e.k){e.v=(ox*LX+oy*LY)/r;e.k=d/r}}}},
  has(x,y){return m.has(y*4096+x)},
  /* edge(x,y) (in art pixels) may say how an outline cell is drawn: 0 outline, 1 no outline (the shape melts
     into what is under it), 2 a soft crease */
  draw(p,col,o,edge){const ol=o||dk(col,.52),L=lt(col,.16),D=dk(col,.22),M=dk(col,.09),cr=dk(col,.3),runs=new Map();
   for(const e of m.values()){const {x,y,v}=e,key=y*4096+x;let c=v>.5?L:v<-.55?D:v<-.15?M:col;
    if(!m.has(key-1)||!m.has(key+1)||!m.has(key-4096)||!m.has(key+4096)){const k=edge?edge(x/Q,y/Q):0;if(k!==1)c=k===2?cr:ol}
    let a=runs.get(c);if(!a)runs.set(c,a=[]);a.push(key)}
   for(const [c,a] of runs){a.sort((u,v)=>u-v);for(let i=0;i<a.length;){let j=i+1;while(j<a.length&&a[j]===a[j-1]+1)j++;const k=a[i],y=Math.round(k/4096),x=k-y*4096;p.r(x/Q,y/Q,(j-i)/Q,1/Q,c);i=j}}}}}
/* a hand at the wrist (wx,wy), fingers pointing along (dx,dy); ts is the side the thumb is on (+1/-1)
   kind: open, fist, point, thumb, wave */
function hand2(p,wx,wy,dx,dy,ts,kind,sc,skin,skinD,t){const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const nx=-dy*ts,ny=dx*ts;
 const P=(a,b)=>[wx+dx*a*sc+nx*b*sc,wy+dy*a*sc+ny*b*sc];const B=blob();
 const fist=kind==='fist'||kind==='point'||kind==='thumb';
 {const [a,b]=P(.4,0),[c,d]=P(fist?2.4:2.9,0);B.cap(a,b,c,d,1.9*sc,(fist?2.6:2.5)*sc)}/* palm */
 if(!fist){const [a,b]=P(3,kind==='wave'?.4:0),[c,d]=P(kind==='wave'?5.8:5.4,kind==='wave'?.6:0);B.cap(a,b,c,d,2.3*sc,1.5*sc)}/* fingers */
 if(kind==='point'){const [a,b]=P(3.4,-.9),[c,d]=P(6.8,-.9);B.cap(a,b,c,d,.95*sc,.8*sc)}
 {const up=kind==='thumb',rl=kind==='relaxed';const [a,b]=P(up?1.2:1,rl?1.3:1.6),[c,d]=up?P(1.6,4.4):rl?P(2.7,1.8):P(kind==='wave'?2.8:2.6,2.6);B.cap(a,b,c,d,1.05*sc,.9*sc)}/* thumb */
 B.draw(p,skin,dk(skinD,.38));
 /* the lines between the fingers, and a knuckle highlight */
 const fc=dk(skin,.2);
 const line=(k,off)=>{const [x,y]=P(k,off),xi=Math.floor(x*Q),yi=Math.floor(y*Q);if(B.has(xi,yi)&&B.has(xi+1,yi)&&B.has(xi-1,yi)&&B.has(xi,yi+1)&&B.has(xi,yi-1))p.r(xi/Q,yi/Q,1/Q,1/Q,fc)};
 if(!fist){for(const off of kind==='wave'?[-1.15,0,1.15]:[-.9,0,.9])for(let k=4.1;k<=5.6;k+=.3)line(k,off+(kind==='wave'?.5:0))}
 else{for(const off of [-1.2,0,1.2])for(let k=3;k<=3.8;k+=.3)line(k,off)}
 {const [x,y]=P(1.2,-.6);p.r(x,y,1,.5,lt(skin,.2))}}

/* ---------- humanoid ---------- */
export function charHeight(kind,o={}){if(kind==='dog'||kind==='cat')return 38*ART;const S=CHARS[kind]||CHARS.juan;
 const h=(S.rows[1]-S.rows[0]+1)+S.torso+S.legs+5;return (o.seated?h-Math.round(S.legs*.42):h)*ART}
export function drawCharacter(p,kind,x,fy,o={}){
 if(kind==='boxes')return drawBoxes(p,x,fy);
 const c=p.c;c.save();c.translate(x,fy);c.scale(ART,ART);
 try{if(kind==='dog'||kind==='cat')drawPet(p,kind,o);else drawHuman(p,kind,o)}finally{c.restore()}}

function drawHuman(p,kind,o){
 const S=CHARS[kind]||CHARS.juan,C=S.c,t=o.t||0,ph=phase(kind),still=!!o.still,kid=!!S.kid;
 const sick=o.state==='sick',skin=S.skin,skinD=S.skinD;
 const headRows=S.rows[1]-S.rows[0]+1,seatDrop=o.seated?Math.round(S.legs*.42):0;
 const H=headRows+S.torso+S.legs+5-seatDrop;
 const top=-H,torsoY=top+headRows,hipY=torsoY+S.torso,sw=S.sw,hw=Math.round(sw*.84),ux=-Math.floor(sw/2);
 const walk=o.walk&&!still,c=p.c;
 /* the walk cycle comes from where the character is, so a planted foot stays put on the floor */
 const stride=kid?17:24,u=walk?(o.x||0)/stride:0,bob=walk?Math.abs(Math.cos(u*Math.PI*2))*1.4-.7:0;
 const breath=still?0:(sin(t*1.9+ph)+1)*.45;
 /* the weight shifts slowly from one leg to the other */
 const sway=still||walk||o.seated?0:sin(t*.55+ph)*.8+sin(t*.23+ph*2)*.35;
 /* soft shadow */
 if(o.shadow!==false)p.alpha(.25,()=>p.ell(0,0,Math.round(sw*.62),3,'#000000'));
 if(S.hairBack)part(p,-11,torsoY-6,22,16,S.hairBack,dk(S.hairBack,.4));

 /* ---- legs ----
    Each row of the leg is drawn with its own width, like a real leg: full thigh, a narrower knee, the
    curve of the calf and a thin ankle. Trousers hang straighter (less calf, wider hem) and join at the
    crotch. Feet sit under the hips. */
 const legW=kid?7:9,gap=kid?1:2,legTop=hipY,legBot=-5;
 const gait=side=>walk?step(u+(side<0?0:.5),stride):[0,0];
 const pants=C.pants||C.skirt||C.shorts;
 const smooth=(a0,b0,x)=>{const k=Math.max(0,Math.min(1,(x-a0)/(b0-a0)));return k*k*(3-2*k)};
 /* width of a leg at height t (0 hip, 1 ankle), as a share of the thigh */
 const prof=(t,cloth)=>{const thigh=cloth?1.06:1,knee=cloth?.8:.72,calf=cloth?.82:.88,ankle=cloth?.76:.5;
  if(t<.5)return thigh-(thigh-knee)*smooth(.08,.5,t);if(t<.7)return knee+(calf-knee)*smooth(.5,.68,t);return calf-(calf-ankle)*smooth(.7,1,t)};
 const shoe=(cx,sy,w)=>{const c=C.shoes,o2=dk(c,.55),x=cx-w/2;p.r(x-1,sy-2,w+2,1,o2);p.r(x-2,sy-1,w+4,5,o2);p.r(x-3,sy+1,w+6,3,o2);
  p.r(x-1,sy-1,w+2,4,c);p.r(x-2,sy+1,w+4,2,c);p.r(x,sy-1,w-1,1,lt(c,.3));p.r(x-2,sy+3,w+4,1,dk(c,.3));p.r(x+1,sy,2,1,lt(c,.45));p.r(x-2,sy+3.5,w+4,.5,dk(c,.65));p.r(x+w/2-1,sy-1,2,.5,dk(c,.45));p.r(x+w/2-.5,sy,1,.5,lt(c,.3))};
 const legs=(col,cloth,socks)=>{const o2=dk(col,.52),Wt=legW+(cloth?2:1),hipC=Math.round(legW/2+gap/2+.5);
  for(const side of [-1,1]){const [off,air]=gait(side),up=air*4,y1=legBot-up,len=y1-legTop,dx=off/ART;let ankle=null;
   for(let j=0;j<Math.ceil(len);j++){const t=Math.min(1,j/len),w=Math.max(3,Math.round(Wt*prof(t,cloth))),
     /* knees a little closer, like a relaxed stance; a lifted leg bends at the knee */
     c0=side*(hipC-(t>.3&&t<.66?1:0))+dx*t+sway*(1-t)+side*air*2.2*Math.max(0,1-Math.abs(t-.55)*3.5);
    let xi=side<0?c0+Math.floor(w/2):c0-Math.floor(w/2),xo=side<0?c0-Math.ceil(w/2):c0+Math.ceil(w/2);
    if(cloth&&t<.12&&!walk){xi=sway}/* trousers join at the crotch */
    const x0=Math.min(xi,xo),x1=Math.max(xi,xo),y=legTop+j;
    p.r(x0-1,y,x1-x0+2,1,o2);let fc=col;if(socks&&t>.78)fc=socks;
    p.r(x0,y,x1-x0,1,fc);/* light from the outside, shadow on the inner side of each leg */const ix0=side<0?x1-1:x0,ox0=side<0?x0:x1-1;p.r(ox0,y,1,1,lt(fc,.16));p.r(ix0,y,1,1,dk(fc,.24));if(x1-x0>5)p.r(side<0?x1-2:x0+1,y,1,1,dk(fc,.1));
    if(cloth&&t>.14&&t<.97)p.r(c0,y,1,1,lt(fc,.08));/* crease */
    if(!cloth&&Math.abs(t-.5)<.02)p.r(x0+1,y,x1-x0-2,1,dk(fc,.1));/* knee */
    if(cloth&&Math.abs(t-.52)<.012)p.r(x0+1,y,(x1-x0)*.6,.5,dk(fc,.22));if(cloth&&Math.abs(t-.9)<.012)p.r(x0+1.5,y,(x1-x0)*.55,.5,dk(fc,.22));/* creases at knee and ankle */
    if(cloth&&t>.95)p.r(x0,y,x1-x0,1,dk(fc,.24));/* hem */
    ankle={c:c0,w}}
   if(cloth)p.r(-1,legTop,2,Math.round(len*.12),dk(col,.25));
   shoe(ankle.c,y1,Math.max(legW-1,ankle.w))}};
 if(o.seated){const kneeY=legTop+6,col=(S.outfit==='blouse'||S.outfit==='cardigan')?skinD:(S.outfit==='kidTee'||S.outfit==='kidShorts')?skin:pants;
  for(const side of [-1,1]){const x=side*(gap/2+legW/2);const sh_=blob();sh_.cap(x,kneeY,x+side*.6,legBot-1,legW*.46,legW*.3);sh_.draw(p,col);const th=blob();th.cap(x*.8,legTop+1,x*1.08,kneeY,legW*.62,legW*.6);th.draw(p,col);p.r(x*1.08-legW*.3,kneeY-2,legW*.55,.5,lt(col,.28));p.r(x*1.08-legW*.3,kneeY+legW*.55,legW*.6,.5,dk(col,.3));shoe(x+side*.6,legBot,legW-1)}}
 else if(S.outfit==='blouse'||S.outfit==='cardigan')legs(skinD,false);
 else if(S.outfit==='kidTee'||S.outfit==='kidShorts')legs(skin,false,C.socks);
 else legs(pants,true);
 const lx=-gap/2-legW;
 /* ---- lower clothes ---- */
 /* a skirt that flares out towards the hem, with soft pleats */
 const skirt=(top,sl,wTop,flare,col)=>{const o2=dk(col,.5);for(let j=0;j<sl;j++){const w=Math.round(wTop+flare*j/sl),x=-Math.floor(w/2);p.r(x-1,top+j,w+2,1,o2);p.r(x,top+j,w,1,j<2?lt(col,.08):j>sl-3?dk(col,.18):col)}
  p.r(-Math.floor(wTop/2),top-1,wTop,1,o2);for(let k=-2;k<=2;k++){const xx=Math.round(k*wTop*.2);for(let j=3;j<sl-2;j++)p.r(xx+Math.round(k*flare*.2*j/sl),top+j,1,1,dk(col,.14))}
  p.r(-Math.floor(wTop/2)+1,top+1,1,sl-3,lt(col,.12))};
 if(S.outfit==='blouse'||S.outfit==='cardigan'){const sl=Math.round(S.legs*(o.seated?.35:(S.outfit==='cardigan'?.7:.58)));skirt(hipY-2,sl,hw+2,o.seated?6:10,C.skirt)}
 if(S.outfit==='kidTee'){const sl=Math.round(S.legs*(o.seated?.3:.42));skirt(hipY-2,sl,hw+2,8,C.skirt);p.r(-Math.floor((hw+8)/2)+2,hipY+sl-5,hw+4,1,lt(C.skirt,.3))}
 if(S.outfit==='kidShorts'){const sl=Math.round(S.legs*(o.seated?.3:.36));part(p,lx-1,hipY-2,legW*2+gap+2,sl,C.shorts);p.r(-0.5,hipY+2,1,sl-4,dk(C.shorts,.3))}
 if(C.belt&&!o.seated){part(p,-Math.floor(hw/2),hipY-2,hw,4,C.belt);p.r(-2,hipY-1,4,2,'#c9a24a')}

 c.save();c.translate(sway,walk?bob:-breath*.8);
 /* ---- arms behind the body (the far side of crossed arms etc. is drawn later) ---- */
 const pose=o.pose||'idle',[aL,aR]=POSES[pose]||POSES.idle,armW=kid?6:7,armL=Math.round(S.torso*.92)+(kid?2:4);
 const sleeve=C.sleeve||C.top||C.jacket,sleeveD=dk(sleeve,.12);

 /* ---- torso ---- */
 const ty=torsoY;
 drawTorso(p,S,C,ux,ty,sw,hw,o,t);
 /* shadow under the chin and a fold at the waist */
 p.alpha(.35,()=>{p.r(-5,ty,10,2,'#000');p.r(-3,ty+2,6,1,'#000')});p.r(-Math.floor(hw/2)+2,hipY-4,hw-4,1,dk(C.top||C.jacket,.12));
 /* ---- arms ----
    Each arm is a shoulder, an upper arm, an elbow and a forearm, shaded like a sleeve with folds, then the
    hand. Poses only say where the elbow and the wrist go. */
 /* the torso's outline, row by row, as drawTorso draws it: used so the shoulders melt into the body */
 const tsm=(a0,b0,x)=>{const k=Math.max(0,Math.min(1,(x-a0)/(b0-a0)));return k*k*(3-2*k)};
 const inTorso=(x,y)=>{const j=y-ty;if(j<0||j>=S.torso)return false;const sl=j<1?5:j<2?3:j<3?1:0,w=Math.round(sw-(sw-hw)*tsm(.32,.9,j/S.torso))-sl*2,x0=-Math.floor(w/2);return x>=x0-1&&x<=x0+w};
 const swing=walk?sin(u*Math.PI*2)*3.2:0,U=Math.round(armL*.5),F=Math.round(armL*.44),hsc=kid?1.08:1.32;
 const talkG=!!o.talk&&!still&&(pose==='idle'||pose==='wave'&&false);/* gestures while talking */
 const rS=kid?3.5:4.3,rE=kid?2.5:3,rW=kid?2.1:2.5;
 const target=(side,kA,shX,shY)=>{
  let e,w,hk='open',hd=null,ts=-side,extra=null;
  const wob=(a,f)=>still?0:sin(t*f+ph+side)*a;
  if(kA==='down'&&talkG&&side>0)kA='explain';
  switch(kA){
   case 'up':{e=[shX+side*6,shY-U*.55];w=[e[0]-side*.5+wob(1.4,7),e[1]-F];hk='wave';hd=[wob(.25,7)*side,-1];ts=-side;break}
   case 'forward':{e=[shX+side*7,shY+U*.62];w=[e[0]+side*F*1.05,e[1]-1.5];hk='point';hd=[side,0];ts=-1;break}
   case 'cross':{e=[shX+side*2.2,shY+U+1];w=[shX-side*(sw*.7),shY+U-(side>0?4:1)];hk='fist';hd=[-side,-.2];ts=-1;break}
   case 'hip':{e=[shX+side*8,shY+U*.75];w=[shX+side*2.2,shY+U+5];hk='fist';hd=[-side*.9,.5];ts=-1;break}
   /* sitting behind a desk: elbows out, hands resting on the top */
   case 'desk':{const br_=still?0:sin(t*1.9+ph+side*.4)*.5;e=[shX+side*4.5,shY+U+2];w=[shX-side*4.5,shY+U+13+br_];hk='relaxed';hd=[-side*.8,.6];ts=-1;break}
   case 'hold':{e=[shX+side*1.5,shY+U];w=[e[0]-side*7,e[1]+2];hk='open';hd=[-side,.3];ts=-1;break}
   case 'stir':{const s=wob(2,6);e=[shX+side*1.5,shY+U];w=[e[0]-side*6+s,e[1]+1];hk='fist';hd=[-side,0];ts=-1;
    extra=()=>{p.r(Math.round(w[0]-side*3.5),Math.round(w[1])-12,2,15,'#8a5a32');p.r(Math.round(w[0]-side*3.5)-1,Math.round(w[1])-14,4,3,'#8a5a32')};break}
   case 'knit':{const s=still?0:(sin(t*7+ph+side*1.6)+1)*.7;e=[shX+side*1.5,shY+U];w=[e[0]-side*6,e[1]+1+s];hk='fist';hd=[-side,0];ts=-1;
    if(side>0)extra=()=>{p.r(-7,Math.round(shY)+10,14,8,'#e0577a');p.dither(-7,Math.round(shY)+10,14,8,'#f6a0b5');p.r(-9,Math.round(shY)+5,1,14,'#d8d4cf');p.r(8,Math.round(shY)+5,1,14,'#d8d4cf')};break}
   case 'write':{const s=side>0?wob(1.5,9):0;e=[shX+side*1.5,shY+U];w=[e[0]-side*7+s,e[1]+1];hk='fist';hd=[-side,.2];ts=-1;
    if(side>0)extra=()=>p.r(Math.round(w[0])-6,Math.round(w[1])-5,1,7,'#f2c84b');break}
   case 'cane':{e=[shX+side*1.5,shY+U];w=[shX+side*3,shY+U+F];hk='fist';hd=[side*.15,1];ts=-side;
    extra=()=>{const cx=Math.round(w[0]+side*1),cy=Math.round(w[1]+3);p.r(cx,cy,2,-cy,C.cane||'#6b4a2a');p.r(cx-2,cy-1,5,2,C.cane||'#6b4a2a')};break}
   case 'thumb':{e=[shX+side*1.5,shY+U];w=[e[0]-side*5,e[1]-7];hk='thumb';hd=[-side,.15];ts=-side;break}
   case 'explain':{const b=wob(1.6,3.2);e=[shX+side*2,shY+U];w=[e[0]+side*6,e[1]-5+b];hk='open';hd=[side*.8,-.6];ts=-1;break}
   default:{const sw_=side<0?swing:-swing,br_=still?0:sin(t*1.9+ph+side*.4)*.7;e=[shX+side*(2+br_*.3),shY+U];w=[shX+side*(2.8+br_*.6),shY+U+F+sw_];hk='relaxed';hd=[side*.12,1];ts=side;
    if(!still&&!walk&&((t*.45+ph+side*1.3)%5)<.35)hk='fist';/* now and then the hand closes */}
  }
  return {e,w,hk,hd,ts,extra}};
 /* the last pose of each actor, to glide from one gesture to the next */
 let mem=null;if(!still&&o.id){mem=MEM.get(o.id);if(!mem||mem.kind!==kind||t<mem.seen-.05||t-mem.seen>.5)MEM.set(o.id,mem={kind,pose,prev:pose,t0:t-1,seen:t});if(mem.pose!==pose){mem.prev=mem.pose;mem.pose=pose;mem.t0=t}mem.seen=t}
 const mk=mem?ease((t-mem.t0)/.5):1,[pL,pR]=mk<1?(POSES[mem.prev]||POSES.idle):[aL,aR];
 const arm=(side,kA)=>{const shX=side<0?ux+1.2:ux+sw-1.2,shY=ty+4.2;
  let {e,w,hk,hd,ts,extra}=target(side,kA,shX,shY);
  if(mk<1){const A=target(side,side<0?pL:pR,shX,shY),arc=sin(mk*Math.PI)*2.4*side;e=[lerp(A.e[0],e[0],mk)+arc,lerp(A.e[1],e[1],mk)];w=[lerp(A.w[0],w[0],mk)+arc,lerp(A.w[1],w[1],mk)];if(mk<.5){hk=A.hk;hd=A.hd;ts=A.ts;extra=A.extra}else if(mk<.8)extra=null}
  /* the sleeve: round shoulder, the upper arm, the elbow and the forearm tapering to the wrist */
  const A=blob();A.cap(shX,shY,e[0],e[1],rS,rE);A.cap(e[0],e[1],w[0],w[1],rE+(kA==='cross'?.4:0),rW+(kA==='cross'?.4:0));const shoulderEdge=(x,y)=>{const near=Math.hypot(x+.5-shX,y+.5-shY)<rS+2.2;if(inTorso(x,y)||inTorso(x+side,y))return near||y<shY?1:2;return y<shY+1&&near&&!inTorso(x-side*3,y)?0:0};
  A.draw(p,kA==='cross'&&side>0?sleeveD:sleeve,null,shoulderEdge);
  const fx=w[0]-e[0],fy=w[1]-e[1],fl=Math.hypot(fx,fy)||1,ux_=fx/fl,uy_=fy/fl;
  const bx=e[0]-shX,by=e[1]-shY,cr=(bx*fy-by*fx)/((Math.hypot(bx,by)||1)*fl);
  /* folds at the elbow: on the inside of the bend, or across the sleeve when the arm hangs straight */
  if(Math.abs(cr)<.25){p.r(Math.round(e[0]-1),Math.round(e[1]),2,1,dk(sleeve,.2));p.r(Math.round(e[0]-1+side),Math.round(e[1]+2),2,1,dk(sleeve,.14))}
  else{const s=Math.sign(cr),ix=e[0]+(-uy_)*s*-1.2,iy=e[1]+ux_*s*-1.2;p.r(Math.round(ix),Math.round(iy),1,1,dk(sleeve,.3));p.r(Math.round(ix+ux_*1.5),Math.round(iy+uy_*1.5),1,1,dk(sleeve,.18))}
  /* the cuff */
  const cB=blob();cB.cap(w[0]-ux_*1.6,w[1]-uy_*1.6,w[0],w[1],rW+.35,rW+.35);cB.draw(p,dk(sleeve,.1));
  if(S.outfit==='suit'){const sB=blob();sB.cap(w[0]-ux_*.2,w[1]-uy_*.2,w[0]+ux_*.7,w[1]+uy_*.7,rW-.2,rW-.2);sB.draw(p,C.shirt,dk(C.shirt,.35))}
  if(extra&&(kA==='stir'||kA==='cane'))extra();
  const d=hd||[ux_,uy_];hand2(p,w[0]+ux_*.6,w[1]+uy_*.6,d[0],d[1],ts,hk,hsc,skin,skinD,t);
  if(extra&&!(kA==='stir'||kA==='cane'))extra()};
 /* the arm whose forearm goes in front is drawn last */
 if(pose==='cross'){arm(1,aR);arm(-1,aL)}else{arm(-1,aL);arm(1,aR)}

 /* ---- head (the original portrait) ---- */
 const blink=!still&&((t*0.9+ph)%3.7)<.12,talk=!!o.talk&&!still&&(sin(t*14+ph)+sin(t*8.3)*.7>.1);
 const hc=headFor(kind,o,blink,talk);
 /* the head is never stock still: a glance to a side now and then, and it nods while talking */
 const glance=still||walk?0:ease((sin(t*.31+ph*3)-.55)*4)*1.1-ease((-sin(t*.31+ph*3)-.7)*4)*1.1,nod=!!o.talk&&!still?sin(t*5.2+ph)*.6:0;
 headImg(p,hc,-16+glance,top+nod+(still?0:breath*.15));
 if(S.outfit==='blouse'&&C.ear){p.r(-9,top+13,1,2,C.ear);p.r(8,top+13,1,2,C.ear)}
 if(sick){p.r(ux-2,ty+1,sw+4,S.torso-6,'#5d7fb0');p.dither(ux-2,ty+1,sw+4,S.torso-6,'#7d9fd0',3);p.r(ux-2,ty+1,sw+4,1,'#9db7e0')}
 if(o.item)drawItem(p,o.item,ty,sw,kid);
 c.restore();
}
const MEM=new Map();
const POSES={idle:['down','down'],wave:['down','up'],point:['down','forward'],cross:['cross','cross'],hip:['hip','hip'],handhip:['down','hip'],
 hold:['hold','hold'],stir:['down','stir'],knit:['knit','knit'],write:['down','write'],cane:['down','cane'],thumb:['down','thumb'],cheer:['up','up'],desk:['desk','desk'],desktalk:['desk','explain']};

function drawTorso(p,S,C,ux,ty,sw,hw,o,t){const h=S.torso,cx=0;
 const topC=C.top||C.jacket;
 /* shoulders and chest, narrowing to the waist */
 /* the torso row by row: sloped shoulders, a full chest, and the waist narrowing towards the hips */
 {const o2=dk(topC,.5),sm=(a0,b0,x)=>{const k=Math.max(0,Math.min(1,(x-a0)/(b0-a0)));return k*k*(3-2*k)};
  /* shaded like a body, not a plate: light on the left, the far side turning away into shadow, a soft
     form under the chest and the shirt drawn in a little at the waist */
  const L1=lt(topC,.12),L0=lt(topC,.05),D1=dk(topC,.1),D2=dk(topC,.2),D0=dk(topC,.05);
  for(let j=0;j<h;j++){const t=j/h,sl=j<1?5:j<2?3:j<3?1:0,w=Math.round(sw-(sw-hw)*sm(.32,.9,t))-sl*2,x0=-Math.floor(w/2),y=ty+j;
   p.r(x0-1,y,w+2,1,o2);
   const band=(u0,u1,c)=>{const a=x0+Math.round(w*u0),b=x0+Math.round(w*u1);if(b>a)p.r(a,y,b-a,1,c)};
   band(0,1,j<2?L0:topC);
   band(0,.1,L1);if(t>.06&&t<.34)band(.16,.42,L0);/* chest catching the light */
   band(.74,.88,D1);band(.88,1,D2);
   if(t>.36&&t<.42)band(.2,.8,D0);/* under the chest */
   if(t>.86)band(.1,.9,D0);
   if(t>.55&&t<.62)p.r(x0+2,y,1,1,dk(topC,.12))}
  /* folds pulling from the armpits towards the waist */
  for(let k=0;k<5;k++){const y=ty+Math.round(h*.42)+k*2;if(y>=ty+h-3)break;p.r(-Math.floor(sw/2)+3+Math.round(k*.6),y,2,1,D1);p.r(Math.floor(sw/2)-5-Math.round(k*.6),y,2,1,D2)}
  p.r(-Math.floor(sw/2)+5,ty-1,sw-10,1,o2)}
 /* seams at the shoulders and a stitched hem */
 for(const d of [-1,1]){for(let j=3;j<12;j+=1)p.r(d*(sw/2-3.5-j*.12),ty+j,.5,1,dk(topC,.3))}for(let x=-hw/2+2;x<hw/2-2;x+=2)p.r(x,ty+h-2,1,.5,lt(topC,.22));
 switch(S.outfit){
  case 'suit':{/* white shirt, pink tie, blue lapels, gold pin: as in his portrait */
   p.poly([[cx-6,ty],[cx+6,ty],[cx+2,ty+18],[cx-2,ty+18]],C.shirt);
   p.r(-2,ty+1,4,3,C.tieD);p.poly([[cx-2,ty+3],[cx+2,ty+3],[cx+3,ty+20],[cx,ty+23],[cx-3,ty+20]],C.tie);p.r(0,ty+5,1,14,C.tieD);
   p.poly([[cx-6,ty],[cx-11,ty+3],[cx-3,ty+20]],C.lapel);p.poly([[cx+6,ty],[cx+11,ty+3],[cx+3,ty+20]],C.lapel);
   p.r(ux+sw-10,ty+5,3,3,C.pin);p.r(ux+sw-9,ty+6,1,1,C.pinD);
   p.r(ux+4,ty+10,6,1,C.shirt);/* pocket square */
   [ty+22,ty+28].forEach(y=>p.r(2,y,2,2,C.pin));
   p.r(-0.5,ty+20,1,h-22,dk(C.jacket,.35));break}
  case 'blouse':{for(let i=0;i<sw-6;i+=2)p.r(ux+3+i,ty+1,1,2,(i/2)%2?C.trim:C.top);
   p.poly([[cx-5,ty],[cx+5,ty],[cx,ty+6]],S.skin);p.r(-5,ty,10,1,C.trim);
   for(let y=ty+6;y<ty+h-4;y+=5)for(let x=ux+4+((y/5)%2)*2;x<ux+sw-4;x+=5)p.r(x,y,1,1,lt(C.top,.22));
   p.r(ux+2,ty+h-6,sw-4,2,C.topD);break}
  case 'plaid':{for(let x=ux+3;x<ux+sw-2;x+=4)p.r(x,ty+2,1,h-3,C.topD);for(let y=ty+4;y<ty+h-1;y+=4)p.r(ux+2,y,sw-4,1,C.topD);
   p.poly([[cx-6,ty],[cx+6,ty],[cx,ty+6]],C.collar);p.r(-0.5,ty+6,1,h-7,dk(C.top,.35));[ty+10,ty+17,ty+24].forEach(y=>p.r(1,y,1,1,C.collar));break}
  case 'kidTee':{p.poly([[cx-4,ty],[cx+4,ty],[cx,ty+3]],S.skin);
   p.r(-3,ty+8,2,2,C.heart);p.r(1,ty+8,2,2,C.heart);p.r(-3,ty+10,6,1,C.heart);p.r(-2,ty+11,4,1,C.heart);p.r(-1,ty+12,2,1,C.heart);break}
  case 'kidShorts':{p.poly([[cx-4,ty],[cx+4,ty],[cx,ty+3]],S.skin);p.r(ux+2,ty+9,sw-4,3,C.logo);p.r(-2,ty+13,4,3,C.logo);break}
  case 'cardigan':{for(let i=0;i<sw-6;i+=2)p.r(ux+3+i,ty+1,1,2,(i/2)%2?C.lace:C.top);p.r(ux+4,ty,sw-8,1,C.lace);
   p.r(-0.5,ty+3,1,h-4,C.topD);[ty+8,ty+14,ty+20,ty+26].forEach(y=>p.r(1,y,2,2,C.lace));p.r(ux+2,ty+Math.round(h*.55),sw-4,h-Math.round(h*.55)-1,C.topD);break}
  case 'jacket':{p.poly([[cx-6,ty],[cx+6,ty],[cx+2,ty+16],[cx-2,ty+16]],C.shirt);[ty+5,ty+10].forEach(y=>p.r(0,y,1,1,C.button));
   p.poly([[cx-6,ty],[cx-10,ty+3],[cx-2,ty+17]],C.topD);p.poly([[cx+6,ty],[cx+10,ty+3],[cx+2,ty+17]],C.topD);
   p.r(ux+4,ty+h-12,7,5,C.topD);p.r(ux+sw-11,ty+h-12,7,5,C.topD);break}
  case 'hoodie':{p.r(-6,ty,12,4,C.topD);p.r(-2,ty+3,1,9,C.string);p.r(2,ty+3,1,9,C.string);p.r(-8,ty+h-12,16,8,C.topD);p.r(-7,ty+h-11,14,1,lt(C.topD,.15));
   p.r(ux+1,ty+2,3,h-6,C.strap);p.r(ux+sw-4,ty+2,3,h-6,C.strap);break}
 }}

function drawItem(p,item,ty,sw,kid){
 if(item==='clipboard'){p.r(3,ty+12,13,17,'#8a5a32');p.r(4,ty+13,11,15,'#f4f1ea');p.r(7,ty+10,5,3,'#c9ccd3');for(let j=17;j<27;j+=3)p.r(6,ty+j,7,1,'#9aa0aa')}
 if(item==='mug'){p.r(6,ty+14,8,9,'#f4f1ea');p.r(14,ty+16,2,4,'#f4f1ea');p.r(6,ty+16,8,1,'#c62828');p.r(7,ty+15,6,1,'#5a3a22')}
 if(item==='spoon'){p.r(-16,ty+2,2,20,'#8a5a32');p.r(-17,ty,4,4,'#8a5a32')}
 if(item==='book'){p.r(-8,ty+15,16,11,'#3e7fb8');p.r(-1,ty+15,2,11,'#f4f1ea');p.r(-8,ty+15,16,1,lt('#3e7fb8',.3))}
 if(item==='ball'){p.ell(14,ty+26,5,5,'#f4f1ea');p.r(13,ty+25,3,3,'#1b1b1b');p.r(10,ty+22,2,2,'#1b1b1b')}
 if(item==='cert'){p.r(-10,ty+9,20,15,'#efe9dc');p.r(-10,ty+9,20,1,'#c9a24a');p.r(-7,ty+12,13,1,'#e0577a');p.r(-7,ty+15,14,1,'#9aa0aa');p.r(-7,ty+18,11,1,'#9aa0aa');p.ell(6,ty+20,2,2,'#c62828')}
}

/* ---------- pets: the portrait head on a sitting body ---------- */
function drawPet(p,kind,o){const t=o.t||0,still=!!o.still,dog=kind==='dog';
 const key=o.state==='sick'?VARIANT(kind,'sick'):kind,rows=dog?[4,22]:[3,22];
 const blink=!still&&(t*0.8%3.1)<.12,sick=o.state==='sick';
 const ck='pet|'+key+(blink?'|b':'');let hc=CACHE.get(ck);
 if(!hc){let R=SP[key].slice(rows[0],rows[1]+1).map(r=>r.split(''));
  if(blink){const ey=dog?[10,11]:[13,14],eye=dog?'c':'d';const cols=new Set();
   for(let y=ey[0];y<=ey[1];y++){const r=R[y-rows[0]],above=R[ey[0]-rows[0]-1];for(let x=8;x<=23;x++)if(r[x]===eye&&y<=ey[1]){r[x]=above[x]==='.'?r[x-1]:above[x];cols.add(x)}}
   const r=R[ey[1]-rows[0]];const xs=[...cols];if(xs.length){const L=xs.filter(x=>x<16),Rr=xs.filter(x=>x>=16);[L,Rr].forEach(g=>{if(!g.length)return;for(let x=Math.min(...g);x<=Math.max(...g);x++)r[x]=eye})}}
  hc=headCanvas(ck,R.map(r=>r.join('')),PAL[key]||PAL[kind])}
 const body=dog?'#f1ede4':'#e8913a',bodyD=dog?'#d8d2c6':'#c06a20',patch=dog?'#5e3f2a':'#c06a20',belly=dog?'#fffdf6':'#f6c487';
 const br=still?0:sin(t*(dog?sick?2.4:5.5:2.2)),happy=!still&&!sick;
 p.alpha(.3,()=>p.ell(1,0,17,3,'#000'));
 /* tail: a chain that bends along its length; the dog wags it fast, the cat curls it slowly */
 {const T=blob();let x=9,y=-6,a=dog?-.55:-.25;const n=dog?5:7,seg=dog?3.4:3.3,tip=[];
  for(let i=0;i<n;i++){const w=happy?sin(t*(dog?11:1.8)-i*(dog?.35:.7))*(dog?.2:.22)*(dog?1:i/n+.3):0;a+=(dog?-.2:-.27)+w;const nx=x+Math.cos(a)*seg,ny=y+Math.sin(a)*seg;T.cap(x,y,nx,ny,(dog?2.7:2.3)-i*.22,(dog?2.5:2.2)-i*.22);if(i===n-1)tip.push(nx,ny);x=nx;y=ny}
  T.draw(p,dog?patch:body);const E=blob();E.cap(tip[0],tip[1],tip[0],tip[1],dog?1.3:1.1,1);E.draw(p,dog?body:belly,dk(dog?patch:body,.2));
  if(!dog)for(let i=2;i<7;i+=2)p.r(9+i*1.7,-7-i*2.4,2.4,.5,bodyD)}
 /* haunches, then the chest that rises as it breathes, then the front legs and paws */
 const inB=blob();inB.cap(0,-17,0,-8,9+br*.35,11.5);
 for(const d of [-1,1]){const H=blob();H.cap(d*7.5,-9,d*9.5,-5,5.4,5);H.draw(p,body);const F=blob();F.cap(d*11,-2,d*13.5,-1.8,2.2,2.3);F.draw(p,body)}
 inB.draw(p,body);
 if(dog){const q=blob();q.cap(5.4,-17,7,-13,3.4,2.6);q.draw(p,patch,dk(body,.18));const q2=blob();q2.cap(-9,-8,-7.5,-6,2.6,2);q2.draw(p,patch,dk(body,.18))}
 else for(let i=0;i<3;i++){for(const d of [-1,1])p.r(d*(8.6-i*.5)-(d<0?0:3),-15+i*3.4,3,1,bodyD)}
 /* the chest fur */
 {const C_=blob();C_.cap(0,-18,0,-12,4.6+br*.3,3);C_.draw(p,belly,dk(belly,.12),()=>1);for(let i=-2;i<=2;i++)p.r(i*1.8-.3,-11.4+Math.abs(i)*-.8,.5,2.2,dk(belly,.14))}
 for(const d of [-1,1]){const L=blob();L.cap(d*3.6,-13,d*3.8,-2.6,2.7,2.1);L.draw(p,body,dk(body,.4),(x,y)=>y<-10?1:0);const P_=blob();P_.cap(d*3.8-.9,-1.7,d*3.8+.9,-1.7,2,2);P_.draw(p,dog?body:belly,dk(body,.45));
  for(const k of [-.9,.7])p.r(d*3.8+k,-1.6,.5,1.8,dk(body,.4))}
 /* collar with a tag that swings */
 {const C_=blob();C_.cap(-6.6,-22.4,0,-21,1.3,1.3);C_.cap(0,-21,6.6,-22.4,1.3,1.3);C_.draw(p,dog?'#d23b3b':'#3e7fb8');const sw_=still?0:sin(t*3.1)*.5;p.r(-1.2+sw_,-21,2.4,2.6,'#f2b84b');p.r(-.8+sw_,-20.6,.8,.8,'#fff1b0')}
 const hd=still?0:dog?br*.35:sin(t*.6)*.8;
 headImg(p,hc,-16+(dog||still?0:hd),-22-(rows[1]-rows[0]+1)+1+(dog?hd:br*.3));
 /* the tongue while it pants */
 if(!sick&&dog&&!still){const l=Math.max(0,sin(t*1.3)*2+.6);if(l>.05){const len=Math.min(1,l)*(2.6+br*.7);p.r(-1.2,-24.2+hd,2.8,len,'#e0577a');p.r(-.1,-24.2+hd,.5,len*.8,'#a83a59')}}
 if(sick){const B_=blob();B_.cap(-7,-14,7,-14,8,8);B_.draw(p,'#5d7fb0');for(let x=-11;x<12;x+=4)p.r(x,-20,1,11,'#7d9fd0');p.r(-13,-15,26,1,'#9db7e0')}
}

/* moving boxes, for the eviction ending (in world units): three faces, tape, labels and creases */
function drawBoxes(p,x,fy){const B=(bx,by,w,h)=>{const d=3.2;p.poly([[bx,by],[bx+d,by-d*.8],[bx+w+d,by-d*.8],[bx+w,by]],'#d8ac70');p.poly([[bx+w,by],[bx+w+d,by-d*.8],[bx+w+d,by+h-d*.8],[bx+w,by+h]],'#7a5428');
  p.r(bx,by,w,h,'#8a6234');p.grad(bx+.5,by+.5,w-1,h-1,[[0,'#c6955a'],[1,'#a2743e']]);p.r(bx+.5,by+.5,w-1,.8,'#e2b880');
  p.r(bx+w*.42,by,w*.16,h*.45,'#dcc094');p.poly([[bx+w*.42+d,by-d*.8],[bx+w*.58+d,by-d*.8],[bx+w*.58,by],[bx+w*.42,by]],'#e8d0a4');p.r(bx+w*.1,by+h*.55,w*.34,h*.26,'#efe9dc');for(let k=0;k<3;k++)p.r(bx+w*.13,by+h*.6+k*1.1,w*(.26-k*.05),.45,'#6a6458');
  p.r(bx+w*.72,by+h*.3,.6,3,'#5a3a1a');p.r(bx+w*.84,by+h*.3,.6,3,'#5a3a1a');p.r(bx+w*.68,by+h*.3+3.6,w*.22,.5,'#5a3a1a');p.r(bx+1,by+h*.2,w*.2,.5,'#8a6234')};
 p.alpha(.3,()=>p.ell(x+2,fy,23,2.4,'#000'));B(x-19,fy-14,18,14);B(x+3,fy-12,16,12);B(x-11,fy-27,16,12);
 /* grandma's plant on top and a rolled rug */
 p.r(x+7,fy-18,7,6,'#b5643a');p.r(x+6.4,fy-18.6,8.2,1.4,'#d07a4a');for(const [dx,dy,w] of [[8,-24,2.4],[10.5,-26,2.6],[12.5,-23,2.4],[7,-21,2],[11,-21,3]]){p.r(x+dx,fy+dy,w,4,'#3d8b4f');p.r(x+dx+.4,fy+dy,.8,2.6,'#6ab06a')}}
