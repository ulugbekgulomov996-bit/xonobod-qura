// Sahifa internetsiz ham ochilsin: avval internetdan, bo'lmasa saqlangan nusxadan
const K='xonobod-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(['./','manifest.json','belgi-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('xonobod-')&&x!==K).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const s=e.request.mode==='navigate',k=s?'./':e.request;
  e.respondWith((async()=>{const c=await caches.open(K);try{const q=new AbortController(),t=setTimeout(()=>q.abort(),6000),r=await fetch(s?new Request('./',{cache:'no-cache',signal:q.signal}):e.request);clearTimeout(t);if(r.ok)await c.put(k,r.clone());return r}catch(x){return(await c.match(k))||Response.error()}})())});
