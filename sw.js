/* Avec internet : dernière version du jeu. Sans internet, ou si le réseau est trop lent : version gardée sur le téléphone. */
const CACHE='awale-ludo',FICHIERS=['./','manifest.json','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const cle=r.mode=='navigate'?new URL('./',location.href).href:r.url;
 const reseau=fetch(cle,{cache:'no-cache'}).then(async p=>{if(p.ok)await(await caches.open(CACHE)).put(cle,p.clone());return p});
 e.waitUntil(reseau.catch(()=>{}));
 e.respondWith((async()=>{const garde=await caches.match(cle);if(!garde)return reseau;
  const p=await Promise.race([reseau.catch(()=>null),new Promise(f=>setTimeout(f,4000,null))]);return p&&p.ok?p:garde})())});
