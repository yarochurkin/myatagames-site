const CACHE="myata-play-test-v1.1.0-5451c594b5";
const PREFIX="myata-play-test-v";
const BASE="/play-test/";
const PRECACHE=["/play-test/","/play-test/index.html","/play-test/assets/golos-text-cyrillic-400-normal-BwL4n7Pb.woff","/play-test/assets/golos-text-cyrillic-400-normal-C7us6pn1.woff2","/play-test/assets/golos-text-cyrillic-500-normal-BSLQUuP1.woff2","/play-test/assets/golos-text-cyrillic-500-normal-hXinzVVQ.woff","/play-test/assets/golos-text-cyrillic-600-normal-BgvEFMNR.woff","/play-test/assets/golos-text-cyrillic-600-normal-lpQ9rVRR.woff2","/play-test/assets/golos-text-cyrillic-700-normal-BKmY45Ip.woff2","/play-test/assets/golos-text-cyrillic-700-normal-ClsrbE7_.woff","/play-test/assets/golos-text-latin-400-normal-Coi1FYaD.woff2","/play-test/assets/golos-text-latin-400-normal-DOuJOmdK.woff","/play-test/assets/golos-text-latin-500-normal-BQo4s7Kn.woff","/play-test/assets/golos-text-latin-500-normal-BznAvurO.woff2","/play-test/assets/golos-text-latin-600-normal-B_o32mE8.woff","/play-test/assets/golos-text-latin-600-normal-Bhk8uV1U.woff2","/play-test/assets/golos-text-latin-700-normal-CxmN_Nfd.woff2","/play-test/assets/golos-text-latin-700-normal-DAuVRgMH.woff","/play-test/assets/index-DEP9yUa_.js","/play-test/assets/index-S5ozYy6W.css","/play-test/assets/manrope-cyrillic-400-normal-BEg3i1Ia.woff","/play-test/assets/manrope-cyrillic-400-normal-BZUOmJok.woff2","/play-test/assets/manrope-cyrillic-600-normal-Dd5Po4KR.woff","/play-test/assets/manrope-cyrillic-600-normal-bN2wPbiF.woff2","/play-test/assets/manrope-cyrillic-700-normal-4mLii7EA.woff","/play-test/assets/manrope-cyrillic-700-normal-xxA9VfpE.woff2","/play-test/assets/manrope-latin-400-normal-BA2nI4O_.woff2","/play-test/assets/manrope-latin-400-normal-Dh-rS19J.woff","/play-test/assets/manrope-latin-600-normal-BIPwMcit.woff","/play-test/assets/manrope-latin-600-normal-BjJqhYQs.woff2","/play-test/assets/manrope-latin-700-normal-CFx_F9Gr.woff","/play-test/assets/manrope-latin-700-normal-Dm28137k.woff2","/play-test/assets/unbounded-cyrillic-700-normal-BKv7sql3.woff","/play-test/assets/unbounded-cyrillic-700-normal-BnWDpkfm.woff2","/play-test/assets/unbounded-latin-700-normal-CZtriu5h.woff","/play-test/assets/unbounded-latin-700-normal-CaoNriVp.woff2","/play-test/assets/web-9QXYHW4y.js","/play-test/assets/web-CAi_elcd.js","/play-test/audio/bunker/ai.mp3","/play-test/audio/bunker/asteroid.mp3","/play-test/audio/bunker/drought.mp3","/play-test/audio/bunker/flare.mp3","/play-test/audio/bunker/flood.mp3","/play-test/audio/bunker/fog.mp3","/play-test/audio/bunker/ice.mp3","/play-test/audio/bunker/nuclear.mp3","/play-test/audio/bunker/pandemic.mp3","/play-test/audio/bunker/quake.mp3","/play-test/audio/bunker/volcano.mp3","/play-test/audio/bunker/zombie.mp3","/play-test/favicon.svg","/play-test/icon-180.png","/play-test/icon-192.png","/play-test/icon-512.png","/play-test/manifest.webmanifest"];
const INDEX="/play-test/index.html";
function inBase(pathname){
  const root=BASE.endsWith("/")?BASE.slice(0,-1):BASE;
  return pathname===root||pathname.startsWith(root+"/");
}
self.addEventListener("install",(event)=>{
  event.waitUntil(caches.open(CACHE).then((cache)=>cache.addAll(PRECACHE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",(event)=>{
  event.waitUntil(caches.keys().then((keys)=>Promise.all(keys.filter((key)=>key.startsWith(PREFIX)&&key!==CACHE).map((key)=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",(event)=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  if(!inBase(url.pathname))return;
  if(req.mode==="navigate"){
    event.respondWith(fetch(req).then((res)=>res).catch(()=>caches.match(INDEX)).then((hit)=>hit||caches.match(INDEX)));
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
