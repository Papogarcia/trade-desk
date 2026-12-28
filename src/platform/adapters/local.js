/* Modo invitado: todo queda en este navegador (localStorage). Es el único modo activo hoy. */
const KEY='tradeDesk.game',RESULTS='tradeDesk.results';
export const localStore={
 async whoAmI(){return {user_id:null,guest:true}},
 async loadGame(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){return null}},
 async saveGame(G){localStorage.setItem(KEY,JSON.stringify(G))},
 /* results stay on the device until the student is linked to a class */
 async submitResult(r){const all=JSON.parse(localStorage.getItem(RESULTS)||'[]');all.push(r);localStorage.setItem(RESULTS,JSON.stringify(all.slice(-200)));return {ok:true,id:String(all.length)}}
};
