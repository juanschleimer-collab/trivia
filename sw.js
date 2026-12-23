const V='trivia-32fc8096';
const FILES=['./','apple-touch-icon.png','assets/index-BN-9b1JA.css','assets/index-CiJg9qfF.js','assets/nunito-latin-600-normal-Br8yIETf.woff2','assets/nunito-latin-800-normal-Dz8SOQK_.woff2','assets/nunito-latin-900-normal-BVB1fGs6.woff2','icon-192.png','icon-512.png','index.html','manifest.webmanifest'];
const IMGS=['img/p0-7e6cf9be.webp','img/p1-749a04a8.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES).then(()=>Promise.allSettled(IMGS.map(u=>caches.match(u).then(r=>r?c.put(u,r):c.add(u)))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('./',c));return r}).catch(()=>caches.match('./',{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&u.pathname.includes('/img/')){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res})));
});
