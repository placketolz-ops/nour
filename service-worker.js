
const CACHE='noor-v1'; const CORE=['./','./index.html','./css/style.css','./js/storage.js','./js/app.js','./manifest.webmanifest','./data/adhkar/adhkar.json','./data/hadith/hadith.json','./data/lessons/lessons.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))); self.skipWaiting();});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(cached=>{let f=fetch(e.request).then(res=>{if(res.ok){let cl=res.clone(); caches.open(CACHE).then(c=>c.put(e.request,cl));} return res;}).catch(()=>cached); return cached||f;}));});
