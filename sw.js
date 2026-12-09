/* Lençóis Center Turismo — service worker: funciona offline e carrega mais rápido */
const V='pc-f008e3a893';
const CORE=['./','index.html','en.html','es.html','catalogo.html','catalogo-en.html','catalogo-es.html','404.html','manifest.webmanifest',
 'assets/dados.js','assets/logo.jpg','assets/icon-192.png','assets/fonts/fraunces.woff2','assets/fonts/dmsans-400.woff2',
 'assets/fonts/dmsans-500.woff2','assets/fonts/dmsans-700.woff2','assets/fonts/caveat-700.woff2'];
// cada arquivo é guardado separadamente: se um faltar, a instalação não falha
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'&&/obrigado/.test(new URL(r.url).pathname)){e.respondWith(fetch(r));return} // confirmação: nunca em cache
  if(r.mode==='navigate'){ // páginas: rede primeiro, cache se offline
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  if(r.url.endsWith('dados.js')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
