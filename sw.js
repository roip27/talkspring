const CACHE='talkspring-v3.11.0';
const SHELL=['./','./index.html','./app.js','./curriculum.js','./kids.js','./manifest3.webmanifest','./icon3-192.png','./icon3-512.png','./icon3-maskable-192.png','./icon3-maskable-512.png','./apple-touch-icon3.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // network first, skipping the browser's HTTP cache, so a new version arrives at once; cache only as a fallback offline
  if(e.request.mode==='navigate'||/\.(js|json|webmanifest)$/.test(u.pathname)){
    const key=e.request.mode==='navigate'?'./index.html':u.pathname.replace(/^.*\//,'./');
    e.respondWith(fetch(u.href,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key)));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
