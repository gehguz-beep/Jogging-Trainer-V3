/* Offline-Cache: App-Dateien + chess.js werden einmal geladen, danach kein Datenverbrauch.
   Kartendaten/Standort-Abfragen laufen nicht über den Cache (sie liegen in localStorage). */
const C='runcoach-v5',F=['./','index.html','style.css','app.js','manifest.json','icon.svg','icon-192.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;
 if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||u.includes('chess.js')))return;
 e.respondWith(caches.match(e.request).then(r=>{
  const f=fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n}).catch(()=>r);
  return r||f}))});
