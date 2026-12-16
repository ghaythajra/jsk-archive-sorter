const C='jsk-v3',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','pdf.min.js','pdf.worker.min.js','jszip.min.js','docx-preview.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const fresh=fetch(e.request).then(async r=>{if(r.ok)await (await caches.open(C)).put(e.request,r.clone());return r});
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fresh));
 e.waitUntil(fresh.catch(()=>{}))});
