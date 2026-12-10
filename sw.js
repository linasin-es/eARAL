/* e-ARAL Hub: offline cache for GitHub Pages (PWA v20 — encrypted teacher offline support). */
const EARAL_CACHE = 'e-aral-hub-pwa-v25-historical-practice-20261211';
const EARAL_FILES = [
  "./",
  "./index.html",
  "./practice.html",
  "./practice.css",
  "./practice-bank.js",
  "./practice.js",
  "./practice-coordinator.html",
  "./practice-coordinator.js",
  "./reading-learner.html",
  "./teacher.html",
  "./teacher-portal.js",
  "./teacher-content.enc.json",
  "./gst-tablet.html",
  "./gst-tablet.js",
  "./gst-content.enc.json",
  "./rma-tablet.html",
  "./rma-tablet.js",
  "./rma-tablet-content.enc.json",
  "./school-summary.html",
  "./school-summary.js",
  "./school-summary.json",
  "./manifest.webmanifest",
  "./earal-icon-192.png",
  "./earal-icon-512.png",
  "./style.css",
  "./linasin-es-logo.png",
  "./lessons.js",
  "./bank.js",
  "./app.js",
  "./print.html",
  "./window-print.html",
  "./window1.html",
  "./window2.html",
  "./window-data.js",
  "./window-app.js",
  "./grade0.html",
  "./grade1.html",
  "./grade2.html",
  "./grade3.html",
  "./grade4.html",
  "./grade5.html",
  "./grade6.html",
  "./images/aso.png",
  "./images/bola.png",
  "./images/mata.png",
  "./images/pusa.png",
  "./images/saging.png",
  "./images/ibon.png",
  "./images/lapis.png",
  "./images/isda.png",
  "./images/puno.png",
  "./images/araw.png",
  "./images/baso.png"
];
self.addEventListener('install', event => {
 event.waitUntil(caches.open(EARAL_CACHE).then(cache => cache.addAll(EARAL_FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('e-aral-hub-') && k !== EARAL_CACHE).map(k => caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
 const request = event.request;
 if(request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
 event.respondWith(fetch(request).then(response => {
   if(response.ok){
     const copy=response.clone();
     event.waitUntil(caches.open(EARAL_CACHE).then(cache => cache.put(request,copy)).catch(()=>{}));
   }
   return response;
 }).catch(() => caches.match(request).then(cached => cached || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
