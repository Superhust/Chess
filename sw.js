/* Henter alltid nyeste versjon. Kopien brukes bare når nettet er borte. */
const LAGER='sjakk-1',FILER=['./','sora.woff','app.webmanifest','ikon-192.png','ikon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(LAGER).then(c=>c.addAll(FILER)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('sjakk-')&&n!=LAGER).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.href.startsWith(registration.scope))return;
 /* Motoren er stor og endres aldri under samme navn: lageret først */
 if(u.pathname.includes('/stockfish/')){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(t=>t||fetch(e.request).then(r=>{if(r.ok&&r.type=='basic'){const k=r.clone();e.waitUntil(caches.open(LAGER).then(c=>c.put(e.request,k)))}return r})));return}
 const side=e.request.mode=='navigate',nokkel=side?'./':e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.type=='basic'){const k=r.clone();e.waitUntil(caches.open(LAGER).then(c=>c.put(nokkel,k)))}return r}).catch(()=>caches.match(nokkel,{ignoreSearch:true}).then(r=>r||Response.error())))});
