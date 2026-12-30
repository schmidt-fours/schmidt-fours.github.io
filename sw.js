/* guarda o jogo no aparelho; com internet, busca sempre a versão mais nova */
const V='schmidt-455dd4bb',F='schmidt-letras';
const A=['./','index.html','manifest.json','icone-192.png','icone-512.png','icone-180.png','icone-corte-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('schmidt-')&&n!=V&&n!=F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(F).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);c.put(e.request,r.clone());return r}));return}
 if(u.origin!=location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);try{const t=new AbortController(),x=setTimeout(()=>t.abort(),4000);const r=await fetch(e.request.url,{signal:t.signal,cache:'no-cache'});clearTimeout(x);if(r.ok)c.put(e.request,r.clone());return r}catch(_){return await c.match(e.request,{ignoreSearch:true})||await c.match('./')||Response.error()}})())});
