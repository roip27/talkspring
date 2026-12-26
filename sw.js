const CACHE='talkspring-v2.3.2';
const SHELL=['./','./index.html','./app.js','./curriculum.js','./manifest.webmanifest','./icon3-192.png','./icon3-512.png','./icon3-maskable-192.png','./icon3-maskable-512.png','./apple-touch-icon3.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // network first for the page and the code, so updates arrive; cache as fallback offline
  if(e.request.mode==='navigate'||/\.(js|json)$/.test(u.pathname)){
    const key=e.request.mode==='navigate'?'./index.html':e.request;
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key)));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
