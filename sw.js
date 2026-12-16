const CACHE='explora-v6-etiquetas';
const CORE=['./index.html','./styles.css?v=3','./app.js?v=4','./contenido-cientifico.js?v=3','./catalogo-modelos.js?v=4','./visor.html','./ar.html','./pwa.js','./sonidos.js?v=9','./etiquetas.js?v=9','./manifest.json','./icono-192.png','./icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.headers.has('range'))return; const nav=e.request.mode==='navigate'; e.respondWith((async()=>{const c=await caches.open(CACHE); const key=nav?new URL(e.request.url).origin+new URL(e.request.url).pathname:e.request; try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')await c.put(key,r.clone());return r;}catch(err){const r=await c.match(key)||await caches.match(key);if(r)return r;return Response.error();}})());});
