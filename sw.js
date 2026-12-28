// مصاريفي v30 — أحدث نسخة من النت (بحد أقصى 3 ثواني) وإلا من النسخة المحفوظة، والخطوط محفوظة للأوفلاين
const C='masarefy-v30';
const F=['./','./index.html','./manifest.json','./icon-any-192.png','./asas-logo.png','./icon-any-512.png','./icon-mask-192.png','./icon-mask-512.png'];
const FONT=/fonts\.(googleapis|gstatic)\.com$/;
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))));
  self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='masarefy-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(FONT.test(u.hostname)){
    e.respondWith(caches.open('masarefy-fonts').then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{c.put(req,res.clone());return res}))));
    return;
  }
  if(u.origin!==location.origin||u.searchParams.has('vcheck'))return;
  e.respondWith(new Promise(resolve=>{
    let done=false;const fin=r=>{if(!done&&r){done=true;resolve(r)}};
    const fromCache=()=>caches.match(req).then(r=>r||caches.match('./index.html'));
    const timer=setTimeout(()=>fromCache().then(fin),3000);
    fetch(req,{cache:'no-cache'}).then(res=>{
      if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(req,cp))}
      clearTimeout(timer);fin(res);
    }).catch(()=>{clearTimeout(timer);fromCache().then(r=>{fin(r||Response.error())})});
  }));
});
