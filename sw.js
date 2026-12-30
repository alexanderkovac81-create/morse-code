const CACHE='morse-v5';
const FILES=['./','index.html','manifest.json','icon-v5-192.png','icon-v5-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('morse-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Newest version when online, saved copy when not
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{}));return r}).catch(()=>caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||Response.error())));
});
