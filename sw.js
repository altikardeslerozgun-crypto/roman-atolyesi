/* MasterHu Roman Atölyesi: iPhone ve tarayıcıda internetsiz açılsın diye program telefona saklanır.
   İnternet varsa her açılışta yenisi alınır ve saklanır; yoksa saklanan açılır. */
const AD="roman-atolyesi-v1",SAYFA=["./","./index.html","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(AD).then(c=>c.addAll(SAYFA)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==AD).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const sayfa=r.mode==="navigate"||/\/(index\.html)?$/.test(u.pathname),ikon=/apple-touch-icon\.png$/.test(u.pathname);if(!sayfa&&!ikon)return;
 e.respondWith(fetch(r,{cache:"no-store"}).then(y=>{if(y.ok){const k=y.clone();caches.open(AD).then(c=>c.put(sayfa?"./index.html":r,k))}return y}).catch(()=>caches.match(sayfa?"./index.html":r,{ignoreSearch:true}).then(c=>c||caches.match("./",{ignoreSearch:true}))))});
