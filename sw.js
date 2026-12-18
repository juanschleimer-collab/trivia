const V='trivia-v2';
const FILES=['./','index.html','geo.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png',
  'peques/','peques/index.html','chicos/','chicos/index.html','grandes/','grandes/index.html','adultos/','adultos/index.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(e.request,copy))}return res;
  }).catch(()=>caches.match('index.html'))));
});
