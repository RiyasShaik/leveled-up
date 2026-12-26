// network first, so updates arrive; the cached copy is used offline
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open("leveled-up").then(async c=>{
    try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
    catch(err){return (await c.match(e.request))||Response.error()}
  }));
});
self.addEventListener("install",e=>e.waitUntil(caches.open("leveled-up").then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png"]))));
