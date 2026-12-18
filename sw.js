/* 스마트 성경공부: 홈 화면 설치용 서비스 워커. 화면은 늘 새로 받고, 사진·잠긴 음성은 한 번 받으면 휴대폰에 저장해 다음부터 빠르게 엽니다. */
const C='smart-bible-v5';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin&&/\/(audio|img|icons|bible|bgm|video)\//.test(u.pathname)){
  e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 if(u.origin===location.origin&&/\/app\.yb$/.test(u.pathname)){
  e.respondWith(caches.open(C).then(c=>fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>c.match(r,{ignoreSearch:true}))));return}
 e.respondWith(fetch(r).catch(()=>caches.match(r)));});
