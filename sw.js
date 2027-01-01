const C="scenarioten-a15808611d",P="scenarioten-pics-07222df0",FILES=["./","icon-192.png","icon-512.png","icon-mask.png","manifest.webmanifest","questions.bin","roboto.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("scenarioten-")&&x!==C&&x!==P).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;const pic=u.pathname.includes("/pics/");
 e.respondWith(caches.open(pic?P:C).then(async c=>{const hit=await c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true});if(hit)return hit;const r=await fetch(e.request);if(pic&&r.ok)c.put(e.request,r.clone());return r}))});
