const V='satz-1',F=["./", "index.html", "fonts.css", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/baloo-2-700.woff2", "fonts/baloo-2-800.woff2", "fonts/outfit-400.woff2", "fonts/outfit-600.woff2", "fonts/outfit-800.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('satz-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// newest version when online, saved copy when offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(q=>q.put(r,c)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
