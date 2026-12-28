// Offline-Unterstützung: Dateien werden beim ersten Öffnen gespeichert, danach läuft das Spiel auch ohne Internet.
// Nach jeder Änderung die Zahl erhöhen.
const CACHE = 'filzwelt-v8';
const FILES = ['./', './index.html', './stil.css', './manifest.webmanifest', ...['kern', 'figuren', 'effekte', 'kinderzimmer', 'raum', 'haus', 'ankleide', 'zauber', 'kaufen', 'katzen', 'eis', 'backen', 'wuensche', 'sachen', 'stellen', 'leben', 'wo', 'geraete', 'spielzeug', 'einrichten', 'einhorn', 'kaefig', 'album', 'ostern', 'spiel'].map(n => `./js/${n}.js`), ...['puppen', 'moebel', 'geraete', 'kleidung', 'kinderzimmer', 'raeume', 'formen', 'katzen', 'eis', 'wuensche', 'sachen', 'stellen', 'orte', 'backen', 'einhoerner'].map(n => `./daten/${n}.js`), './bilder/bilder.json', './ton/liste.json', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES);
    const t = await (await fetch('./bilder/bilder.json')).json(), at = [...new Set(Object.values(t.bilder).map(b => b[0]))];
    await c.addAll([...at, ...['coin', 'key', 'house', 'dress', 'cat', 'cone', 'unicorn', 'sunflower', 'besen', 'farbe'].map(n => 'knopf_' + n)].map(n => `./bilder/${n}.webp`));
    await c.addAll((await (await fetch('./ton/liste.json')).json()).map(n => `./ton/${n}.mp3`));
  }));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('filzwelt') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
