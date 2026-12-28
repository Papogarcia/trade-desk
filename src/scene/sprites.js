/* scene/sprites.js — separado de index.html V5.1 en la fase 1 (tools/migration/split.mjs). */

/* ================= pixel sprites ================= */
export function spr(rows,pal,s){const w=Math.max(...rows.map(r=>r.length)),h=rows.length;let r='';
 rows.forEach((row,y)=>{[...row.padEnd(w,'.')].forEach((ch,x)=>{if(pal[ch])r+=`<rect x="${x}" y="${y}" width="1.05" height="1.05" fill="${pal[ch]}"/>`})});
 return `<svg viewBox="0 0 ${w} ${h}" width="${w*s}" height="${h*s}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}
export const SP={
 plane:["...t","...tt","...ttt","...twwwwwwwwwwwwwwwwwww","..wwwbwbwbwbwbwbwbwwwwwwk","...gggggggggggggggggggg","..........wwwwwww","...........k....k"],
 truck:["..rrrrrrrrrrrrr","..rrrrrrrrrrrrr","..rrrrrrrrrrrrr.cccc","..rrrrrrrrrrrrrcccwwc","..rrrrrrrrrrrrrccccccc","..ddddddddddddddddddddd","....kk.........kk..kk"],
 tower:["..gggggg..",".gbbbbbbg.",".gbbbbbbg.","gggggggggg","...cccc...","...cccc...","...cccc...","...cccc...","...cccc...","...cccc...","...cccc...","...cccc...","..cccccc.."],
 cloud:["....wwww......","..wwwwwwww.ww..",".wwwwwwwwwwwwww","wwwwwwwwwwwwwww"],
 box:[".dddddddddd.","dbbbbbbbbbbd","dbbbbbbbbbbd","dbbllllllbbd","dbblllplbbbd","dbbllllllbbd","dbbbbbbbbbbd","dddddddddddd"],
 mini:["dddd","dbbd","dbpd","dddd"],
 fork:["......rrr.....","......r.r.....","......r.r....m","..yyyyyyyy...m",".yyyyyyyyy...m",".yyywwyyyy...m",".yyyyyyyyymmmm",".yyyyyyyyy...m","..kk....kk...."],
 crew:[".yyy.",".sss.",".sss.","ooooo","ooooo",".ooo.",".n.n.",".n.n.","kk.kk"],
 boss:["...hhhhhh...","..hhhhhhhh..","..hsssssssh.","..sgggsgggs.","..sglgsglgs.","..sssssssss.","..ssbbbbbss.","...sbmmbss..","....ssss....","..nnnwtwnnn.",".nnnnwtwnnnn","nnnnnntnnnnn"],
 mom:["..hhhhhh..",".hhhhhhhh.",".hssssssh.",".hsesseshh",".hssssssh.",".hssmmssh.","hh.ssss.hh","h.tttttt.h","..tttttt..",".tttttttt."],
 sis:["h.hhhhhh.h","hhhhhhhhhh","h.ssssss.h","..sesses..","..ssssss..","..ssmmss..","...ssss...","..tttttt..",".tttttttt.",".tttttttt."],
 gma:["...hhhh...","..hhhhhh..",".hhhhhhhh.",".hssssssh.",".sgesgess.",".ssssssss.","..ssmmss..","...ssss...","..tttttt..",".tttttttt."],
 dog:["hh......hh","hhbbbbbbhh",".bbbbbbbb.",".bkbbbbkb.",".bbbbbbbb.","..bbnnbb..","..bbbbbb..",".bbbbbbbbb",".bbbbbbbbt",".b.b..b.b."],
 plant:["...g.g..","..gggg.g",".gggggg.","..gggg..","...pp...","..pppp..","..pppp..","...pp..."],
 mug:[".s.s...","..s.s..","mmmmm..","mwwwmm.","mwwwm.m","mwwwmm.","mmmmm.."],
 radio:["........a...","........a...",".a.......a..","rrrrrrrrrrrr","rkkkkrrggggr","rkkkkrrggggr","rkkkkrrrrrrr","rrrrrrrrrrrr"],
 calc:["cccccccc","cssssssc","cccccccc","ckckckcc","cccccccc","ckckckcc","cccccccc","ckckckcc","cccccccc"],
 scan:["...gg...","..g..g..","..g..g..","...gg...","....h...",".....h..","......h."],
 flag:["pyyyyyyyy","pyyyyyyyy","pbbbbbbbb","prrrrrrrr","p","p","p",".ppp"],
 photo:["ffffffffff","fssssssssf","fsHssHsHsf","fsBssBsBsf","fsBssBsBsf","fggggggggf","ffffffffff"],
 lamp:["....ssss..","...ssssss.","..ssssssss",".....a....","....a.....","...a......","...a......","...a......","..bbbb....",".bbbbbb..."],
 globe:["..oooo...",".obbgbo..","obggbbbo.","obbbggbo.","obgbbbbo.",".obbbgo..","..oooo...","....s....","...sss...","..sssss.."],
 cat:[".w.....w.",".ww...ww.",".wwwwwww.","wwkwwwkww","wwwwpwwww","wwwwwwwwr",".wwwwwww.",".wwgggww.",".wwwwwww.","..ww.ww.."],
 trophy:["ggggggggg","g.ggggg.g","g.ggggg.g",".ggggggg.","..ggggg..","...ggg...","....g....","...ggg...","..bbbbb..","..bbbbb.."]
};
export const PAL={
 plane:{t:'#e0577a',w:'#f3f3f3',b:'#3a4a6b',g:'#c3c7d0',k:'#222'},
 truck:{r:'#ece7dc',c:'#3e7fb8',w:'#bfe3f5',d:'#555',k:'#1b1b1b'},
 tower:{g:'#cfd3db',b:'#7fc6e8',c:'#b9bec8'},cloud:{w:'#ffffff'},
 box:{d:'#8a6238',b:'#b98a55',l:'#efe6cf',p:'#e0577a'},mini:{d:'#8a6238',b:'#b98a55',p:'#e0577a'},
 fork:{y:'#f2b84b',r:'#3a3542',w:'#bfe3f5',m:'#777',k:'#1b1b1b'},
 crew:{y:'#f2d24b',s:'#b97d5a',o:'#f07a2b',n:'#2c3550',k:'#1b1b1b'},
 boss:{h:'#1c1410',s:'#c98d6a',g:'#222',l:'#bfe3f5',b:'#3a2a22',m:'#8a3b3b',n:'#2c3e6b',w:'#f3f3f3',t:'#e0577a'},
 mom:{h:'#4a2c1d',s:'#c98d6a',e:'#1b1b1b',m:'#8a3b3b',t:'#3e9b57'},sis:{h:'#2b1d17',s:'#d9a07a',e:'#1b1b1b',m:'#8a3b3b',t:'#f2b84b'},
 gma:{h:'#c9c9c9',s:'#c08a68',e:'#1b1b1b',g:'#555',m:'#8a3b3b',t:'#7b5ea7'},dog:{h:'#5a3a22',b:'#a8743f',k:'#1b1b1b',n:'#2a1a12',t:'#a8743f'},
 plant:{g:'#4f9a4a',p:'#b0623a'},mug:{m:'#e0577a',w:'#f3ead3',s:'#cfcfcf'},
 radio:{a:'#999',r:'#7a4b2a',k:'#2a2420',g:'#f2b84b'},calc:{c:'#3b3f4a',s:'#a7d1a0',k:'#e6e0d0'},scan:{g:'#7fc6e8',h:'#8a6238'},
 flag:{p:'#6b4a2f',y:'#f7d117',b:'#1f4fa3',r:'#ce1126'},photo:{f:'#8a6238',s:'#bfe3f5',H:'#4a2c1d',B:'#e0577a',g:'#7aa35b'},
 lamp:{s:'#2f7d5b',a:'#9a9a9a',b:'#333'},globe:{o:'#2a2420',b:'#3a7fc4',g:'#4f9a4a',s:'#f2b84b'},
 cat:{w:'#f6f1e6',k:'#1b1b1b',p:'#e0577a',r:'#f6f1e6',g:'#f2b84b'},trophy:{g:'#f2b84b',b:'#6b4a2f'}
};
export const sp=(k,s)=>{const R0=SP[k];return spr(R0,PAL[k],R0.length>16?s*12/R0.length:s)};
