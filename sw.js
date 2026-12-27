// Appli élèves ACTS : l'appli fonctionne hors connexion ; l'emploi du temps est toujours redemandé en priorité au réseau.
const VERSION='acts-eleves-2.1.10';
const FICHIERS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon.png','logo.jpg','reglement-interieur-2026.pdf','reglement-des-etudes-2026-2027.pdf'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{
  const u=new URL(e.request.url); if (e.request.method!=='GET' || u.origin!==location.origin) return;
  if (u.pathname.endsWith('donnees.json') || e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{ const c=r.clone(); caches.open(VERSION).then(x=>x.put(e.request,c)); return r; }).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
    return; }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
