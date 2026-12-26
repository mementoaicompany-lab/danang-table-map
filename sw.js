'use strict';
const prefix='danang-table-static-',cacheName=prefix+'914a1eb668f5fe';
const assets=["./", "./LICENSE-font.txt", "./LICENSE-map.txt", "./LICENSE-serif.txt", "./app.js", "./cover.jpg", "./data.js", "./guide-map.js", "./guide.woff2", "./head.woff2", "./icon.svg", "./image-banhmi.jpg", "./image-baskets.jpg", "./image-beach.jpg", "./image-boats.jpg", "./image-bridge.jpg", "./image-buncha.jpg", "./image-caolau4.jpg", "./image-cathedral.jpg", "./image-coast.jpg", "./image-comtam.jpg", "./image-egg4.jpg", "./image-ice.jpg", "./image-lamp.jpg", "./image-market3.jpg", "./image-old4.jpg", "./image-pho.jpg", "./image-river.jpg", "./image-salt3.jpg", "./image-street.jpg", "./image-yellow.jpg", "./leaflet.css", "./leaflet.js", "./qr.js", "./streets.js", "./style.css"];
const local=path=>new URL(path,self.registration.scope).href;
const allowed=new Set(assets.map(local));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(assets.map(x=>new Request(local(x),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(x=>x.startsWith(prefix)&&x!==cacheName).map(x=>caches.delete(x)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const u=new URL(e.request.url);u.search='';u.hash='';
 const key=u.href===local('./index.html')?local('./'):u.href;
 if(!allowed.has(key))return;
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName),cached=await cache.match(key);
  return cached||fetch(e.request)
 })())
});
