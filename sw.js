const cache='tabela-bolo-v2.1', files=['./','./index.html','./192.png','./512.png','./manifest.webmanifest']
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(cache);return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./index.html'):Response.error())}))
}