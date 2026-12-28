import {launch,newPage,toStage} from './lib.mjs';
const b=await launch();const {page}=await newPage(b);await toStage(page);
const out=await page.evaluate(async()=>{const m=await import('/src/chain/st02.js');const cs=await import('/src/chain/stage02/cases.js');const g=await import('/src/chain/stage02/grade.js');
 const R=[];const T=[[{product:'rose',buyer:'b3',want:'freight'},['Londres, Heathrow','Heathrow','LHR']],[{product:'rose',buyer:'b5',want:'freight'},['Tokio, Narita','Narita']],[{product:'candy',buyer:'b4',want:'freight'},['Róterdam','Rotterdam']],[{product:'candy',buyer:'b1',want:'freight'},['Port Everglades','Everglades','Puerto Everglades','Fort Lauderdale (Port Everglades)']]];
 for(const [o,ts] of T){const c=cs.genCase2(5,2,'2026-12-28',o);for(const t of ts){const p=m.placeParse(c,t);R.push({dest:c.destPlace,typed:t,parsed:p,ok:g.placesOk(c,g.expected2(c).term).includes(p)})}}return R});
console.table(out);await b.close();
