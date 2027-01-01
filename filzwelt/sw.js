// Offline-Unterstützung: Dateien werden beim ersten Öffnen gespeichert, danach läuft das Spiel auch ohne Internet.
// Nach jeder Änderung die Zahl erhöhen.
const CACHE = 'filzwelt-v20';
const FILES = ['./', './index.html', './stil.css', './manifest.webmanifest', ...['kern', 'figuren', 'effekte', 'kinderzimmer', 'raum', 'haus', 'ankleide', 'zauber', 'kaufen', 'katzen', 'eis', 'backen', 'wuensche', 'saetze', 'sachen', 'stellen', 'leben', 'wo', 'geraete', 'spielzeug', 'heim', 'einrichten', 'einhorn', 'kaefig', 'album', 'ostern', 'fund', 'jahreszeit', 'jahr', 'boot', 'meer', 'beutel', 'strand', 'camp', 'kroneninsel', 'ball', 'musik', 'cafeinsel', 'kochen', 'reiten', 'pflege', 'aufgaben', 'lernen', 'schatz', 'spiel'].map(n => `./js/${n}.js`), ...['puppen', 'reiten', 'pflege', 'moebel', 'geraete', 'kleidung', 'kinderzimmer', 'raeume', 'formen', 'katzen', 'eis', 'wuensche', 'saetze', 'sachen', 'stellen', 'orte', 'backen', 'einhoerner', 'jahr', 'inseln', 'musik', 'ball', 'woerter', 'lernen', 'koch', 'schloss'].map(n => `./daten/${n}.js`), './lader_ball.webp', './lader_faden.webp', './dateien.json', './icon-180.png', './icon-192.png', './icon-512.png'];
// Bilder und Töne haben ihre Prüfsumme in der Adresse (?v=…): Gespeichertes ist deshalb immer richtig und kommt ohne Nachfrage aus dem Speicher.
// Code und JSON kommen zuerst aus dem Netz. Gespeichert wird nur beim Einrichten: So passt offline immer alles zusammen.
const KNOEPFE = ['coin', 'key', 'house', 'dress', 'cat', 'cone', 'unicorn', 'sunflower', 'besen', 'farbe', 'schein', 'schule', 'schloss', 'palme', 'stall'].map(n => `./bilder/knopf_${n}.webp`);
const warte = ms => new Promise(f => setTimeout(f, ms));
async function lade(u, art) {
  for (let v = 0; v < 6; v++) { try { const r = await fetch(u, { cache: art }); if (r.ok) return r; } catch (e) { /* gleich noch einmal */ } await warte(1000 * (v + 1)); }
  throw Error(u);
}
// In kleinen Portionen laden und Absagen wiederholen: zu viele Anfragen auf einmal lehnt GitHub ab.
async function jeder(l, f) { const rest = [...l]; await Promise.all([0, 1, 2, 3].map(async () => { while (rest.length) await f(rest.shift()); })); }
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE); await jeder([...FILES, ...KNOEPFE], async u => c.put(u, await lade(u, 'no-cache')));
    const d = await (await c.match('./dateien.json')).json();
    await jeder(Object.keys(d).filter(p => !p.includes('/knopf_')), async p => {
      const u = `./${p}?v=${d[p][1]}`; if (await c.match(u)) return; const alt = await caches.match(u); if (alt) return c.put(u, alt);     // schon da, auch aus der Fassung davor
      const r = await lade(u), b = await r.clone().arrayBuffer(); if (b.byteLength !== d[p][0]) throw Error('passt nicht: ' + p); await c.put(u, r);
    });
  })());
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('filzwelt') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
const speicher = async (q, frei) => (await caches.open(CACHE)).match(q, { ignoreSearch: frei });
const ohneNetz = new Set();                                                                  // Fenster, die ohne Netz geöffnet wurden, nehmen allen Code aus dem Speicher
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.(webp|png|mp3)$/.test(u.pathname) || u.searchParams.has('v')) { e.respondWith(speicher(q, false).then(a => a || fetch(q))); return; }
  const fenster = e.resultingClientId || e.clientId;
  e.respondWith((async () => {
    if (q.mode !== 'navigate' && ohneNetz.has(fenster)) { const a = await speicher(q, true); if (a) return a; }
    const netz = fetch(q).then(r => { if (!r.ok && r.status !== 304) throw Error(r.status); return r; });
    try { return q.mode === 'navigate' ? await Promise.race([netz, warte(5000).then(() => { throw Error('zu langsam'); })]) : await netz; }
    catch (f) { netz.catch(() => {}); const a = await speicher(q.mode === 'navigate' ? './index.html' : q, true); if (a) { if (q.mode === 'navigate') { ohneNetz.add(fenster); if (ohneNetz.size > 20) ohneNetz.delete(ohneNetz.values().next().value); } return a; } return netz; }
  })());
});
