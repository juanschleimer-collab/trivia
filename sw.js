const V='trivia-57e1cd0e';
const FILES=['./','apple-touch-icon.png','assets/index-D-Z7JXX3.css','assets/index-bfy5H6fr.js','assets/nunito-latin-600-normal-Br8yIETf.woff2','assets/nunito-latin-800-normal-Dz8SOQK_.woff2','assets/nunito-latin-900-normal-BVB1fGs6.woff2','icon-192.png','icon-512.png','index.html','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('./',c));return r}).catch(()=>caches.match('./',{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
