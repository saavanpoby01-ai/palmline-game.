const CACHE='palmline-mobile-v1';
const APP=['./','./index.html','./manifest.webmanifest','./icon.svg'];
const CDN='https://cdn.babylonjs.com/babylon.js';
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(APP);try{const r=await fetch(CDN,{mode:'cors'});if(r.ok)await c.put(CDN,r);}catch(e){}await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET')return;
 if(u.origin===location.origin){event.respondWith(caches.match(event.request).then(r=>r||fetch(event.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));return res;}).catch(()=>caches.match('./index.html'))));}
 else if(u.href===CDN){event.respondWith(caches.match(CDN).then(r=>r||fetch(event.request)));}
});