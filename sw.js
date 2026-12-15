// Guarda o app no aparelho para funcionar sem internet em campo.
const V='fisc-sema-v48';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./camadas.json','https://cdn.jsdelivr.net/npm/@turf/turf@6.5.0/turf.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'];
const CACHEAVEL=u=>u.origin===location.origin||/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!CACHEAVEL(u))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(u.origin+u.pathname,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put('./index.html',c))}return r}).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);return hit||net}))});
