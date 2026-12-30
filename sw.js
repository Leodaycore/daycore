const C='daycore-v4',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('daycore-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// serve from cache at once, refresh in the background for the next open
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const net=caches.open(C).then(c=>fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok)await c.put(r,res.clone());return res}));
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||net.catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())))});
