/* Kit de dibujo de pixel art para las cinemáticas. El canvas trabaja a la resolución real de la
   pantalla; cada rectángulo se ajusta a los pixeles del dispositivo, así el pixel art queda nítido,
   sin bordes borrosos ni costuras, aunque la cámara haga zoom. */
import {lamp} from './relight.js';
export const hex2=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
export const mix=(a,b,t)=>{const x=hex2(a),y=hex2(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
export const dk=(c,t=.25)=>mix(c,'#000000',t),lt=(c,t=.25)=>mix(c,'#ffffff',t);
const ID=[1,0,0,1,0,0];
export class Pen{
 /* u: size of a "detail pixel" (lines, dots, dithers). Sets use half a world unit, for more density. */
 constructor(ctx,u=1){this.c=ctx;this.u=u}
 /* a rectangle snapped to device pixels */
 r(x,y,w,h,col){if(w===0||h===0)return;if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}const c=this.c,m=c.getTransform();c.fillStyle=col;
  if(m.b||m.c){c.fillRect(x,y,w,h);return}
  let x0=Math.round(m.a*x+m.e),x1=Math.round(m.a*(x+w)+m.e),y0=Math.round(m.d*y+m.f),y1=Math.round(m.d*(y+h)+m.f);
  if(x1===x0)x1=x0+1;if(y1===y0)y1=y0+1;
  c.setTransform(...ID);c.fillRect(Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0),Math.abs(y1-y0));c.setTransform(m)}
 /* a small sprite canvas, drawn without smoothing and snapped */
 img(cv,x,y){const c=this.c,m=c.getTransform(),x0=Math.round(m.a*x+m.e),y0=Math.round(m.d*y+m.f),x1=Math.round(m.a*(x+cv.width)+m.e),y1=Math.round(m.d*(y+cv.height)+m.f);
  c.setTransform(...ID);const s=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(cv,x0,y0,x1-x0,y1-y0);c.imageSmoothingEnabled=s;c.setTransform(m)}
 px(x,y,col){const u=this.u;this.r(x,y,u,u,col)}
 hl(x1,x2,y,col){const u=this.u;this.r(Math.min(x1,x2),y,Math.abs(x2-x1)+u,u,col)}
 vl(x,y1,y2,col){const u=this.u;this.r(x,Math.min(y1,y2),u,Math.abs(y2-y1)+u,col)}
 /* pixel ellipse, row by row */
 ell(cx,cy,rx,ry,col){for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry||1))));this.r(cx-w,cy+y,w*2+1,1,col)}}
 /* rectangle with rounded corners */
 rr(x,y,w,h,col){this.r(x+1,y,w-2,h,col);this.r(x,y+1,w,h-2,col)}
 grad(x,y,w,h,stops,horiz){const g=horiz?this.c.createLinearGradient(x,0,x+w,0):this.c.createLinearGradient(0,y,0,y+h);stops.forEach(([o,c])=>g.addColorStop(o,c));this.c.fillStyle=g;this.c.fillRect(x,y,w,h)}
 glow(x,y,rad,col,a=.6){{const m=this.c.getTransform();lamp(m.a*x+m.e,m.d*y+m.f,rad*Math.abs(m.a),col,a)}const c=this.c,g=c.createRadialGradient(x,y,0,x,y,rad);const [R,G,B]=hex2(col);g.addColorStop(0,`rgba(${R},${G},${B},${a})`);g.addColorStop(1,`rgba(${R},${G},${B},0)`);c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2);c.restore()}
 shade(x,y,w,h,a=.25,col='#000000'){const c=this.c;c.save();c.globalAlpha=a;this.r(x,y,w,h,col);c.restore()}
 poly(pts,col){const c=this.c;c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
 /* checkerboard dither, for soft pixel-art shadows and textures */
 dither(x,y,w,h,col,step=2){const u=this.u;for(let j=0;j<h;j+=u)for(let i=((j/u)%2)*u;i<w;i+=step*u)this.px(x+i,y+j,col)}
 text(s,x,y,col,size=6,font="'Pixelify Sans',monospace",align='left'){const c=this.c;c.fillStyle=col;c.font=`${size}px ${font}`;c.textAlign=align;c.textBaseline='top';c.fillText(s,x,y)}
 /* draws fn only inside a rectangle; mat() is the material of what fn draws (chain/art/lux.js), nothing here */
 clip(x,y,w,h,fn){const c=this.c;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();try{fn()}finally{c.restore()}}
 mat(z,gl,em,fn){fn()}
 alpha(a,fn){const c=this.c,o=c.globalAlpha;c.globalAlpha=o*a;fn();c.globalAlpha=o}
}
/* deterministic pseudo random, so textures and city lights do not flicker */
export const hash=(n)=>{n=(n<<13)^n;return ((n*(n*n*15731+789221)+1376312589)&0x7fffffff)/0x7fffffff};
