const CACHE='explora-v8-voces';
const CORE=['./index.html','./styles.css?v=3','./app.js?v=12','./narraciones.js?v=12','./contenido-cientifico.js?v=3','./catalogo-modelos.js?v=4','./visor.html','./ar.html','./pwa.js','./sonidos.js?v=12','./etiquetas.js?v=9','./manifest.json','./icono-192.png','./icono-512.png'];
const AUDIOS=Array.from({length:54},(_,i)=>'./audios/g'+(Math.floor(i/9)+1)+'-t'+(i%9)+'.mp3?v=12');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(CORE);
 // Las narraciones se guardan si están disponibles; no bloquean la instalación si falta alguna.
 for(let i=0;i<AUDIOS.length;i+=6)await Promise.allSettled(AUDIOS.slice(i,i+6).map(a=>c.add(a)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 const esAudio=url.origin===self.location.origin&&/\/audios\/g[1-6]-t[0-8]\.mp3$/.test(url.pathname);
 const rango=e.request.headers.get('range');
 if(rango&&!esAudio)return;
 if(esAudio){
  e.respondWith((async()=>{
   const c=await caches.open(CACHE);
   let r=await c.match(url.href);
   if(!r){
    try{
     r=await fetch(url.href);
     if(!r.ok)return r;
     await c.put(url.href,r.clone());
    }catch(err){return Response.error();}
   }
   if(!rango)return r;
   const m=/^bytes=(\d*)-(\d*)$/.exec(rango);
   const b=await r.arrayBuffer(), n=b.byteLength;
   if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
   const a=m[1]?Number(m[1]):Math.max(0,n-Number(m[2]));
   const z=m[1]&&m[2]?Math.min(n-1,Number(m[2])):n-1;
   if(a>=n||a>z)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
   return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+a+'-'+z+'/'+n,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}});
  })());
  return;
 }
 const nav=e.request.mode==='navigate';
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  const key=nav?url.origin+url.pathname:e.request;
  try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')await c.put(key,r.clone());return r;}
  catch(err){return await c.match(key)||await caches.match(key)||Response.error();}
 })());
});
