// Service worker: deliberately never caches authenticated requests or client data.
const OFFLINE_CACHE="agencepilot-offline-v1";
self.addEventListener("install",event=>event.waitUntil(caches.open(OFFLINE_CACHE).then(c=>c.add(new URL("offline.html",self.registration.scope))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("agencepilot-offline-")&&k!==OFFLINE_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 if(event.request.mode!=="navigate"||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).catch(()=>caches.match(new URL("offline.html",self.registration.scope))));
});
