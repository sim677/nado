// 새 판이 있으면 그걸 받고, 인터넷이 없으면 저장해 둔 걸로 연다.
const C='nado-17',FILES=['./','index.html','manifest.webmanifest','hero.jpg','fonts/Jua.ttf','icons/icon-192.png','icons/icon-512.png','privacy.html','art/accordion.jpg','art/ballad.jpg','art/box.jpg','art/cello.jpg','art/dance.jpg','art/flute.jpg','art/guitar.jpg','art/kids.jpg','art/koto.jpg','art/lead.jpg','art/marimba.jpg','art/organ.jpg','art/piano.jpg','art/night.jpg','art/rock.jpg','art/sax.jpg','art/synth.jpg','art/trot.jpg','art/trumpet.jpg','art/violin.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
