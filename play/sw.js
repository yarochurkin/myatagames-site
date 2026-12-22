const CACHE="myata-play-v1.0.2-d302127bda";
const PRECACHE=["/play/","/play/index.html","/play/assets/index-BUJgBlgs.css","/play/assets/index-CB62YAaT.js","/play/assets/manrope-cyrillic-400-normal-BEg3i1Ia.woff","/play/assets/manrope-cyrillic-400-normal-BZUOmJok.woff2","/play/assets/manrope-cyrillic-600-normal-Dd5Po4KR.woff","/play/assets/manrope-cyrillic-600-normal-bN2wPbiF.woff2","/play/assets/manrope-cyrillic-700-normal-4mLii7EA.woff","/play/assets/manrope-cyrillic-700-normal-xxA9VfpE.woff2","/play/assets/manrope-latin-400-normal-BA2nI4O_.woff2","/play/assets/manrope-latin-400-normal-Dh-rS19J.woff","/play/assets/manrope-latin-600-normal-BIPwMcit.woff","/play/assets/manrope-latin-600-normal-BjJqhYQs.woff2","/play/assets/manrope-latin-700-normal-CFx_F9Gr.woff","/play/assets/manrope-latin-700-normal-Dm28137k.woff2","/play/assets/unbounded-cyrillic-700-normal-BKv7sql3.woff","/play/assets/unbounded-cyrillic-700-normal-BnWDpkfm.woff2","/play/assets/unbounded-latin-700-normal-CZtriu5h.woff","/play/assets/unbounded-latin-700-normal-CaoNriVp.woff2","/play/assets/web-CGvC0WJZ.js","/play/audio/bunker/ai.mp3","/play/audio/bunker/asteroid.mp3","/play/audio/bunker/drought.mp3","/play/audio/bunker/flare.mp3","/play/audio/bunker/flood.mp3","/play/audio/bunker/fog.mp3","/play/audio/bunker/ice.mp3","/play/audio/bunker/nuclear.mp3","/play/audio/bunker/pandemic.mp3","/play/audio/bunker/quake.mp3","/play/audio/bunker/volcano.mp3","/play/audio/bunker/zombie.mp3","/play/favicon.svg","/play/icon-180.png","/play/icon-192.png","/play/icon-512.png","/play/manifest.webmanifest"];
const INDEX="/play/index.html";
self.addEventListener("install",(event)=>{
  event.waitUntil(caches.open(CACHE).then((cache)=>cache.addAll(PRECACHE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",(event)=>{
  event.waitUntil(caches.keys().then((keys)=>Promise.all(keys.filter((key)=>key!==CACHE).map((key)=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",(event)=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  // Cross-origin requests (including Yandex Metrika on mc.yandex.ru) stay on the network.
  if(url.origin!==self.location.origin)return;
  if(req.mode==="navigate"){
    event.respondWith(caches.match(req).then((hit)=>hit||fetch(req).catch(()=>caches.match(INDEX))).then((hit)=>hit||caches.match(INDEX)));
    return;
  }
  event.respondWith(caches.match(req).then((hit)=>hit||fetch(req).then((res)=>{
    if(res.ok){
      const copy=res.clone();
      caches.open(CACHE).then((cache)=>cache.put(req,copy));
    }
    return res;
  }).catch(()=>caches.match(INDEX))));
});
