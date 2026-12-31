// Offline-Unterstützung: Dateien werden beim ersten Öffnen gespeichert, danach läuft das Spiel auch ohne Internet.
// Nach jeder Änderung die Zahl erhöhen.
const CACHE = 'filzwelt-v16';
const FILES = ['./', './index.html', './stil.css', './manifest.webmanifest', ...['kern', 'figuren', 'effekte', 'kinderzimmer', 'raum', 'haus', 'ankleide', 'zauber', 'kaufen', 'katzen', 'eis', 'backen', 'wuensche', 'sachen', 'stellen', 'leben', 'wo', 'geraete', 'spielzeug', 'heim', 'einrichten', 'einhorn', 'kaefig', 'album', 'ostern', 'fund', 'jahreszeit', 'jahr', 'boot', 'meer', 'beutel', 'strand', 'camp', 'kroneninsel', 'ball', 'musik', 'cafeinsel', 'kochen', 'aufgaben', 'lernen', 'schatz', 'spiel'].map(n => `./js/${n}.js`), ...['puppen', 'moebel', 'geraete', 'kleidung', 'kinderzimmer', 'raeume', 'formen', 'katzen', 'eis', 'wuensche', 'sachen', 'stellen', 'orte', 'backen', 'einhoerner', 'jahr', 'inseln', 'musik', 'ball', 'woerter', 'lernen', 'koch', 'schloss'].map(n => `./daten/${n}.js`), './bilder/bilder.json', './ton/liste.json', './icon-180.png', './icon-192.png', './icon-512.png'];
// In kleinen Portionen laden und Absagen wiederholen: zu viele Anfragen auf einmal lehnt GitHub ab.
const warte = ms => new Promise(f => setTimeout(f, ms));
async function lade(u) {
  for (let v = 0; v < 5; v++) { try { const r = await fetch(u); if (r.ok) return r; } catch (e) { /* gleich noch einmal */ } await warte(1000 * (v + 1)); }
  return null;
}
async function hole(c, urls, muss = false) {
  const rest = [...urls];
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { while (rest.length) { const u = rest.shift(), r = await lade(u); if (r) await c.put(u, r); else if (muss) throw Error(u); } }));
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await hole(c, FILES, true);
    const t = await (await lade('./bilder/bilder.json')).json(), at = [...new Set(Object.values(t.bilder).map(b => b[0]))];
    await hole(c, [...at, ...['coin', 'key', 'house', 'dress', 'cat', 'cone', 'unicorn', 'sunflower', 'besen', 'farbe', 'schein', 'schule', 'schloss', 'palme'].map(n => 'knopf_' + n)].map(n => `./bilder/${n}.webp`));
    await hole(c, (await (await lade('./ton/liste.json')).json()).map(n => `./ton/${n}.mp3`));   // was dann noch fehlt, kommt beim ersten Benutzen dazu
  }));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('filzwelt') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r; } return caches.match(e.request, { ignoreSearch: true }).then(a => a || r); })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
