const cacheName='co3049-web-v2';
const root=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(['./','./manifest.webmanifest','./icon-192.png','./icon-512.png']);
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('co3049-web-')&&k!==cacheName)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(root))return;
 const u=new URL(e.request.url);u.search='';u.hash='';
 const key=u.href===root+'index.html'?root:u.href;
 if(![root,root+'icon-192.png',root+'icon-512.png',root+'manifest.webmanifest'].includes(key))return;
 e.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   try{const res=await fetch(e.request);if(res.ok){await cache.put(key,res.clone());return res}return await cache.match(key)||res}
   catch{return await cache.match(key)||Response.error()}
 })());
});
