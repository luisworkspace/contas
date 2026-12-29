const C='contas-v1', A=['./','index.html','icone.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
// rede primeiro (para receber atualizações), cache quando offline
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
