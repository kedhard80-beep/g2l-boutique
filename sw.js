const V='g2l-v49';
const CORE=['./','index.html','style.css','app.js','atelier.js','config.js','products.json','manifest.webmanifest','icon-192.png','og.jpg','img/b-aurore.jpg','img/b-lagon.jpg','img/b-ebene.jpg','img/b-prenom.jpg','img/j-ovale.jpg','img/j-bagues.jpg','img/e-epices.jpg','img/e-cuilleres.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=new URL(e.request.url).origin===location.origin;e.respondWith(fetch(e.request,same?{cache:'no-cache'}:{}).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
