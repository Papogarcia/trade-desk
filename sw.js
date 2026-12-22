// Trade Desk offline cache. Change VERSION when you upload a new game version.
const VERSION='trade-desk-v33';
const FILES=['./','./index.html','./manifest.webmanifest','./fonts.css','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon.png',
 './fonts/pixelify-sans-latin-500-normal.woff2','./fonts/pixelify-sans-latin-700-normal.woff2','./fonts/inter-latin-400-normal.woff2','./fonts/inter-latin-600-normal.woff2','./fonts/inter-latin-700-normal.woff2','./fonts/ibm-plex-mono-latin-500-normal.woff2','./fonts/ibm-plex-mono-latin-600-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Offline first: answer from the cache at once, then refresh the cache in the background when there is internet.
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(VERSION).then(async c=>{
  const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('./index.html'):null);
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return (await net)||new Response('Sin conexión',{status:503});
 }));
});
