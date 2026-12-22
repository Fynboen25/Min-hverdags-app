const cacheName='min-hverdag-v6';
const base=self.registration.scope;
const page=new URL('index.html',base).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll([page,new URL('manifest.json',base).href,new URL('icon.png',base).href]);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(base)||u.searchParams.has('check'))return;
 u.search='';
 const key=u.href===base?page:u.href;
 if(![page,base+'icon.png',base+'manifest.json'].includes(key))return;
 e.respondWith((async()=>{
 const c=await caches.open(cacheName);
 try{const r=await fetch(e.request);if(r.ok)await c.put(key,r.clone());return r}
 catch{return await c.match(key)||Response.error()}
 })());
});
