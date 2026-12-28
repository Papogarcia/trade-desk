/* Test-only hook. The test server inserts this just before the game's boot section
   when the page is opened with ?test=1. It never ships with the game. It exposes the
   internal functions that the baseline tests call. Names that an older version does
   not have come back as undefined. */
window.__td={
 get S(){return S},set S(v){S=v},get G(){return typeof G!=='undefined'?G:undefined},set G(v){G=v},get view(){return typeof view!=='undefined'?view:undefined},
 newShift:typeof newShift!=='undefined'?newShift:undefined,
 endShift:typeof endShift!=='undefined'?endShift:undefined,
 blank:typeof blank==='function'?blank:typeof blank==='object'?(()=>Object.assign({},blank)):undefined,
 fixSlot:typeof fixSlot!=='undefined'?fixSlot:undefined,
 newDay:typeof newDay!=='undefined'?newDay:undefined,
 makeCase:typeof makeCase!=='undefined'?makeCase:undefined,
 genCase:typeof genCase!=='undefined'?genCase:undefined,
 genBooking:typeof genBooking!=='undefined'?genBooking:undefined,
 flightIssues:typeof flightIssues!=='undefined'?flightIssues:undefined,
 decide:typeof decide!=='undefined'?decide:undefined,
 confirmBooking:typeof confirmBooking!=='undefined'?confirmBooking:undefined,
 endDay:typeof endDay!=='undefined'?endDay:undefined,
 applyBills:typeof applyBills!=='undefined'?applyBills:undefined,
 encodeSave:typeof encodeSave!=='undefined'?encodeSave:undefined,
 decodeSave:typeof decodeSave!=='undefined'?decodeSave:undefined,
 quotaFor:typeof quotaFor!=='undefined'?quotaFor:undefined,
 rankOf:typeof rankOf!=='undefined'?rankOf:undefined,
 pNum:typeof pNum!=='undefined'?pNum:undefined,
 EVENTS:typeof EVENTS!=='undefined'?EVENTS:undefined,
 BILL:typeof BILL!=='undefined'?BILL:undefined,
 go:typeof go!=='undefined'?go:undefined,
 render:typeof render!=='undefined'?render:undefined,
 save:typeof save!=='undefined'?save:undefined,
 saveG:typeof saveG!=='undefined'?saveG:undefined,
 setView(v){view=v},
 /* the outdoor/booth scene at a fixed clock, for screenshots */
 drawAt:typeof drawScene!=='undefined'?(t=>{try{RM=true}catch(_){}drawScene(t)}):undefined
};
