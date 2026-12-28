import {launch,newPage,toStage,st,play,perfect,SHOTS} from './lib.mjs';
const b=await launch();const {page}=await newPage(b);await toStage(page);
const out=await page.evaluate(async()=>{const m=await import('/src/chain/st02.js');const cs=await import('/src/chain/stage02/cases.js');const g=await import('/src/chain/stage02/grade.js');
 const mk=o=>cs.genCase2(5,2,'2026-12-28',o);const R=[];
 const tests=[[{product:'candy',buyer:'b1',want:'insured'},['Port of Miami','Miami airport','Port Everglades, FL','Puerto de Houston']],
  [{product:'rose',buyer:'b3',want:'freight'},['London Gatwick (LGW)','London Heathrow (LHR)','London','Londres']],
  [{product:'rose',buyer:'b5',want:'insured'},['Tokyo Haneda (HND)','Tokyo Narita (NRT)']],
  [{product:'rose',buyer:'b2',want:'origin'},['Bogota','Medellín, José María Córdova Airport (MDE)','Rionegro airport','Our plant']]];
 for(const [o,txts] of tests){const c=mk(o);for(const t of txts){const p=m.placeParse(c,t);const X=g.expected2(c);R.push({dest:c.destPlace,mode:c.mode,want:c.want,typed:t,parsed:p,graded:g.placesOk(c,X.term).includes(p)})}}
 return R});
console.table(out);await b.close();
