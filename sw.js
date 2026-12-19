
const name="wanlog-0bd7731b28fcbabd"
const root=new URL(self.registration.scope).pathname
const files=["","assets/china-CTl0-MSe.js","assets/everyday-Bu5-cL9E.js","assets/index-Cgxr7kcc.js","assets/index-I4aH7cbO.css","assets/ingredients-DIoyqTS2.js","assets/japan-DV-Idmep.js","assets/packaged-D0RFMlAR.js","assets/staples-oP7rLP41.js","assets/tea-DGSZB_MJ.js","breakfast.webp","cheer.bin","collie-180.png","collie-192.png","collie-512.png","collie.webmanifest","collie.webp","dinner.webp","exercise.webp","lunch.webp","manifest.webmanifest","meal.webp","nunito.woff2","picnic-collie.webp","picnic-pup.webp","pup.webp","snack.webp","spring.bin","wan-180.png","wan-192.png","wan-512.png","water-film-0.bin","water-film-1.bin","water-film-10.bin","water-film-11.bin","water-film-2.bin","water-film-3.bin","water-film-4.bin","water-film-5.bin","water-film-6.bin","water-film-7.bin","water-film-8.bin","water-film-9.bin","water-places.webp","weight.webp","zen.woff2"].map(file=>root+file)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const store=await caches.open(name)
  await store.addAll(files.map(url=>new Request(url,{cache:'reload'})))
  // Do not replace a working offline copy with a stale CDN entry point.
  const shell=await store.match(root)
  if(!shell||!(await shell.text()).includes("<meta name=\"wanlog-version\" content=\"wanlog-0bd7731b28fcbabd\">")){
    await caches.delete(name)
    throw Error('Incomplete release')
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const id of await caches.keys())if(id.startsWith('wanlog-') && id!==name)await caches.delete(id)
  await self.clients.claim()
})()))
self.addEventListener('message',e=>{
  if(e.data?.type==='wanlog-version')e.source?.postMessage({type:'wanlog-version',version:name})
})
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url)
  if(e.request.method!=='GET'||url.origin!==self.location.origin)return
  const path=url.pathname===root+'index.html'||url.pathname===root.slice(0,-1)?root:url.pathname
  if(files.includes(path))e.respondWith(caches.open(name).then(c=>c.match(path)).then(hit=>hit||fetch(e.request)))
})
