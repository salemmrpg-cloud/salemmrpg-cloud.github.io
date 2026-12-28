const C='taza-v2';
const SHELL=['/taza/app/','/taza/app/app.css?v=2','/taza/app/app.js?v=1','/taza/app/manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{
    const u=new URL(r.url);
    if(u.origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}
    return res;
  }).catch(()=>caches.match('/taza/app/'))));
});
