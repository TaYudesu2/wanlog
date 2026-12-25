
const name="wanlog-cd0bea475558e020"
const root=new URL(self.registration.scope).pathname
const files=["","assets/china-CTl0-MSe.js","assets/everyday-Bu5-cL9E.js","assets/index-BL7mDm3q.css","assets/index-Dt2WuNQd.js","assets/ingredients-DIoyqTS2.js","assets/japan-DV-Idmep.js","assets/packaged-D0RFMlAR.js","assets/staples-oP7rLP41.js","assets/tea-DGSZB_MJ.js","bloom-0.webp","bloom-1.webp","bloom-10.webp","bloom-11.webp","bloom-12.webp","bloom-13.webp","bloom-14.webp","bloom-15.webp","bloom-16.webp","bloom-17.webp","bloom-18.webp","bloom-19.webp","bloom-2.webp","bloom-20.webp","bloom-21.webp","bloom-22.webp","bloom-23.webp","bloom-24.webp","bloom-25.webp","bloom-3.webp","bloom-4.webp","bloom-5.webp","bloom-6.webp","bloom-7.webp","bloom-8.webp","bloom-9.webp","breakfast.webp","cheer.bin","chest-0.webp","chest-1.webp","chest-2.webp","chest-3.webp","chest-4.webp","chest-5.webp","chest-6.webp","chest-7.webp","collie-180.png","collie-192.png","collie-512.png","collie.webmanifest","collie.webp","dinner.webp","emerald.webp","exercise.webp","flora-0.webp","flora-1.webp","flora-10.webp","flora-11.webp","flora-12.webp","flora-13.webp","flora-14.webp","flora-15.webp","flora-16.webp","flora-17.webp","flora-18.webp","flora-19.webp","flora-2.webp","flora-20.webp","flora-21.webp","flora-22.webp","flora-23.webp","flora-24.webp","flora-25.webp","flora-3.webp","flora-4.webp","flora-5.webp","flora-6.webp","flora-7.webp","flora-8.webp","flora-9.webp","flora-bow.webp","flora-leaves.webp","flora-pot0.webp","flora-pot1.webp","flora-pot2.webp","flora-pot3.webp","flora-pot4.webp","flora-pot5.webp","flora-pot6.webp","flora-pot7.webp","flora-wrap.webp","garden.webp","lunch.webp","manifest.webmanifest","meal.webp","moon-garden.webp","nunito.woff2","picnic-collie.webp","picnic-pup.webp","pup.webp","room.webp","snack.webp","spring.bin","style-10.webp","style-11.webp","style-12.webp","style-13.webp","style-14.webp","style-15.webp","style-16.webp","style-17.webp","style-18.webp","style-19.webp","style-5.webp","style-6.webp","style-7.webp","style-8.webp","style-9.webp","wan-180.png","wan-192.png","wan-512.png","water-film-0.bin","water-film-1.bin","water-film-10.bin","water-film-11.bin","water-film-2.bin","water-film-3.bin","water-film-4.bin","water-film-5.bin","water-film-6.bin","water-film-7.bin","water-film-8.bin","water-film-9.bin","water-places.webp","weight.webp","zen.woff2"].map(file=>root+file)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const store=await caches.open(name)
  await store.addAll(files.map(url=>new Request(url,{cache:'reload'})))
  // Do not replace a working offline copy with a stale CDN entry point.
  const shell=await store.match(root)
  if(!shell||!(await shell.text()).includes("<meta name=\"wanlog-version\" content=\"wanlog-cd0bea475558e020\">")){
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
