const CACHE='ba13-pro-dz-v4';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./', './index.html', './manifest.webmanifest', './services/01.svg', './services/02.svg', './services/03.svg', './services/04.svg', './services/05.svg', './services/06.svg', './services/07.svg', './services/08.svg', './services/09.svg', './services/10.svg', './services/11.svg', './services/12.svg', './services/13.svg', './services/14.svg', './services/15.svg', './services/16.svg']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
