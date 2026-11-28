const CACHE='kigambo-v3';
const FILES=['./','./index.html','./coop.html','./admin.html','./dashboard.html','./member.html','./me.html','./dev.html','./developer.html','./kigambo-pc.html','./manifest.json','./icon.png','./logo.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(clients.claim()); });
self.addEventListener('fetch',e=>{ e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html')))); });
