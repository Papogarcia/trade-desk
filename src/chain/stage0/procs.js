/* Cadena exportadora · Etapa 0 — trámites, portales y plazos. Funciones puras.
   Cada problema del expediente se corrige radicando un trámite en su portal (DIAN, VUCE, ICA). Cada trámite tarda
   unos días hábiles y algunos dependen de otro (sin firma digital vigente no se firma nada en la VUCE). Con eso se
   calcula desde qué fecha la empresa queda lista para exportar, y si el despacho alcanza o hay que reprogramarlo.
   Los plazos de la DIAN y del ICA salen de sus fuentes; los demás son estimados del juego y así se muestran. */

/* ---- festivos de Colombia (Ley 51 de 1983: fijos, trasladables al lunes y los que dependen de la Pascua) ---- */
const iso=d=>d.toISOString().slice(0,10);
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return Date.UTC(y,mo-1,da)}
const toMonday=t=>{const d=new Date(t),w=d.getUTCDay();return w===1?t:t+((8-w)%7)*864e5};
const HOL={};
export function holidays(y){if(HOL[y])return HOL[y];const s=new Set(),U=(m,d)=>Date.UTC(y,m-1,d);
 [[1,1],[5,1],[7,20],[8,7],[12,8],[12,25]].forEach(([m,d])=>s.add(iso(new Date(U(m,d)))));
 [[1,6],[3,19],[6,29],[8,15],[10,12],[11,1],[11,11]].forEach(([m,d])=>s.add(iso(new Date(toMonday(U(m,d))))));
 const E=easter(y);[-3,-2].forEach(n=>s.add(iso(new Date(E+n*864e5))));[43,64,71].forEach(n=>s.add(iso(new Date(toMonday(E+n*864e5)))));
 return HOL[y]=s}
export const isBusiness=ymd=>{const d=new Date(ymd+'T00:00:00Z'),w=d.getUTCDay();return w!==0&&w!==6&&!holidays(d.getUTCFullYear()).has(ymd)};
/* the date n business days after ymd (0 = the same day if it is a business day, if not the next one) */
export function addBusiness(ymd,n){let t=Date.parse(ymd+'T00:00:00Z');let d=iso(new Date(t));while(!isBusiness(d)){t+=864e5;d=iso(new Date(t))}
 let left=n;while(left>0){t+=864e5;d=iso(new Date(t));if(isBusiness(d))left--}return d}

/* ---- the procedures that can be filed, by portal ---- */
export const PORTALS={
 dian:{t:['DIAN · Online services','DIAN · Servicios en línea'],sub:['RUT · update','RUT · actualización'],color:'#1f4f8f'},
 vuce:{t:['VUCE · Single Window','VUCE · Ventanilla Única'],sub:['Foreign trade procedures','Trámites de comercio exterior'],color:'#0f6b5c'},
 ica:{t:['ICA · SimplifICA','ICA · SimplifICA'],sub:['Plant health registrations','Registros de sanidad vegetal'],color:'#3f7a2f'}
};
/* days: business days; src: 'dian' | 'ica' (from the authority) or 'est' (estimate of the game); needs: another procedure first */
export const PROCS={
 rut22:{app:'dian',days:0,src:'dian',t:['Add customs quality: code 22 Exporter (box 54)','Agregar calidad aduanera: código 22 Exportador (casilla 54)']},
 rut10:{app:'dian',days:0,src:'dian',t:['Add responsibility 10 Customs user (box 53) and code 22 Exporter (box 54)','Agregar responsabilidad 10 Usuario aduanero (casilla 53) y código 22 Exportador (casilla 54)']},
 x_dianAddr:{app:'dian',days:0,src:'dian',x:true,t:['Update the address','Actualizar la dirección']},
 x_dianEsig:{app:'dian',days:0,src:'dian',x:true,t:['Request a DIAN electronic signature','Solicitar la firma electrónica de la DIAN']},
 sigRenew:{app:'vuce',days:3,src:'est',t:['Digital signature: request or renew the certificate','Firma digital: solicitar o renovar el certificado']},
 vuceReg:{app:'vuce',days:2,src:'est',needs:'sigRenew',t:['Register the company as a VUCE user','Registrar la empresa como usuario de la VUCE']},
 ponalReg:{app:'vuce',days:2,src:'est',needs:'vuceReg',t:['Anti-narcotics Police module: register the exporter','Módulo Policía Antinarcóticos: inscribir la empresa exportadora']},
 ponalUpdate:{app:'vuce',days:2,src:'est',needs:'vuceReg',t:['Anti-narcotics Police module: update the company data','Módulo Policía Antinarcóticos: actualizar los datos de la empresa']},
 x_vuceVB:{app:'vuce',days:1,src:'est',x:true,t:['Request a prior approval (visto bueno) for this shipment','Solicitar un visto bueno para este envío']},
 icaLpRenew:{app:'ica',days:13,src:'ica',t:['Renew the production site registration','Renovar el registro del lugar de producción']},
 icaLpUpdate:{app:'ica',days:13,src:'ica',t:['Modify the production site registration (farm data)','Modificar el registro del lugar de producción (datos de la finca)']},
 icaExReg:{app:'ica',days:13,src:'ica',t:['Apply for the flower exporter registration','Solicitar el registro de exportador de flores']},
 icaExRenew:{app:'ica',days:13,src:'ica',t:['Renew the flower exporter registration','Renovar el registro de exportador de flores']},
 x_icaPhyto:{app:'ica',days:1,src:'ica',x:true,t:['Request the phytosanitary certificate for this shipment','Solicitar el certificado fitosanitario de este envío']}
};
export const PROC_ORDER={dian:['rut22','rut10','x_dianAddr','x_dianEsig'],vuce:['sigRenew','vuceReg','ponalReg','ponalUpdate','x_vuceVB'],ica:['icaLpRenew','icaLpUpdate','icaExReg','icaExRenew','x_icaPhyto']};
export const PROC_SRC={
 dian:['DIAN · Self-service channels: adding or removing customs qualities in the RUT is done online.','DIAN · Canales de autogestión: agregar o retirar calidades aduaneras del RUT se hace en línea.'],
 ica:['ICA · Instructions for registrations (Res. 2191 of 2024): 8 business days for the document review and 5 to issue the registration in SimplifICA.','ICA · Instructivos de registro (Res. 2191 de 2024): 8 días hábiles para la revisión documental y 5 para generar el registro en SimplifICA.'],
 est:['Estimate used by the game; the real time depends on the provider and the case.','Estimado del juego; el tiempo real depende del proveedor y del caso.']
};

/* does a procedure need another one first, given the company's situation? (only if that one is also a problem) */
export function blockedBy(id,defectFixes,filed){const n=PROCS[id]&&PROCS[id].needs;if(!n)return null;
 /* ponal needs a VUCE account: blocks only if the company has no VUCE account (vuceReg is a needed fix) */
 if(defectFixes.includes(n)&&!filed.includes(n))return n;
 /* and a VUCE account needs a valid signature */
 if(n==='vuceReg'&&defectFixes.includes('sigRenew')&&!filed.includes('sigRenew'))return 'sigRenew';
 return null}

/* when each filed procedure is done: chains respect the dependencies (signature → VUCE → police) */
export function plan(base,filedIds){const done={};
 const end=id=>{if(done[id])return done[id];const P=PROCS[id];let start=base;
  const dep=P.needs&&filedIds.includes(P.needs)?P.needs:(P.needs==='vuceReg'&&!filedIds.includes('vuceReg')&&filedIds.includes('sigRenew')?'sigRenew':null);
  if(dep)start=end(dep);return done[id]=addBusiness(start,P.days)};
 filedIds.forEach(end);
 const ready=filedIds.length?filedIds.map(id=>done[id]).sort().pop():addBusiness(base,0);
 return {done,ready}}
