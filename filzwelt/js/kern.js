// Bühne, Bilder, Ton, Speichern
export const B = 1600, H = 1200, RAND = 200;          // logische Bühne, zusätzlicher Bildrand links/rechts
export const WEIT = 600, XL = -390, XR = 1990;          // Zimmer sind breiter als die Bühne: so weit reicht das Bild nach links und rechts, so weit der Boden
export const cv = document.getElementById('buehne');
export let ctx = cv.getContext('2d', { alpha: false });
/** Zeichnet f auf eine eigene kleine Leinwand statt auf die Bühne. */
export function aufLeinwand(w, h, f) { const c = document.createElement('canvas'), alt = ctx; c.width = w; c.height = h; ctx = c.getContext('2d'); try { f(); } finally { ctx = alt; } return c; }
export const sicht = { s: 1, ox: 0, oy: 0, dpr: 1, breite: B };
export function anpassen() {
  const w = innerWidth, h = innerHeight, s = Math.min(h / H, w / B);
  const dpr = Math.min(devicePixelRatio || 1, 1.6 / s);  // mehr Auflösung als die Bilder haben bringt nichts
  Object.assign(sicht, { s, dpr, ox: (w - B * s) / 2, oy: (h - H * s) / 2, breite: Math.min(w / s, B + 2 * RAND) });
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  document.documentElement.style.setProperty('--e', s + 'px');
}
addEventListener('resize', anpassen); anpassen(); ctx.fillStyle = '#e9cdbf'; ctx.fillRect(0, 0, cv.width, cv.height);
export const zuBuehne = e => [(e.clientX - sicht.ox) / sicht.s, (e.clientY - sicht.oy) / sicht.s];

/* ---------- Bilder ---------- */
const BILD = {}; export let PUNKTE = {};
let TAFEL = null;
/** JSON laden und bei schlechtem Netz bis zu fünfmal wiederholen. */
async function ladeJson(u) { for (let v = 0; ; v++) try { const r = await fetch(u); if (!r.ok) throw Error(u); return await r.json(); } catch (e) { if (v > 3) throw e; await new Promise(f => setTimeout(f, 500 * (v + 1))); } }
export async function ladeBilder(atlanten) {
  if (!TAFEL) { const j = await ladeJson('bilder/bilder.json'); TAFEL = j.bilder; PUNKTE = j.punkte; }
  await Promise.all(atlanten.map(async a => {
    if (BILD[a]) return;
    const url = `bilder/${a}.webp`;
    for (let v = 0; ; v++) {                                                         // Funkloch: noch viermal versuchen
      try { const r = await fetch(url); if (!r.ok) throw Error(url); BILD[a] = await createImageBitmap(await r.blob()); return; }
      catch (e) { try { const im = new Image(); await new Promise((ja, nein) => { im.onload = ja; im.onerror = () => nein(Error(url)); im.src = url; }); BILD[a] = im; return; } catch (e2) { if (v > 3) throw e2; await new Promise(f => setTimeout(f, 500 * (v + 1))); } }
    }
  }));
}
/** Bilder einer verlassenen Szene freigeben (iPads haben wenig Speicher). */
export function entlade(behalten) { for (const a in BILD) if (!behalten.has(a) && !a.startsWith('eigen_')) { BILD[a].close?.(); delete BILD[a]; } }
/** Selbst Gemachtes (Torte, Eis) wie ein gerendertes Bild benutzen. Steht mit den Füßen auf (0, 0). */
export function merkeBild(name, bild, w, h) { BILD[name] = bild; TAFEL[name] = [name, 0, 0, bild.width, bild.height, -w / 2, -h, w, h]; }
export function behalteBild(art, leinwand, w, h) { merkeBild('eigen_' + art, leinwand, w, h); try { localStorage.setItem(PLATZ + '_bild_' + art, leinwand.toDataURL('image/png')); } catch (e) { /* kein Platz: nur bis zum Schließen */ } }
export async function ladeEigene() { for (const art in stand.eigen) { const u = localStorage.getItem(PLATZ + '_bild_' + art), im = new Image(); if (!u || !await new Promise(f => { im.onload = () => f(true); im.onerror = () => f(false); im.src = u; })) { delete stand.eigen[art]; continue; } merkeBild('eigen_' + art, im, ...stand.eigen[art].l); } }
export const gibt = name => !!TAFEL?.[name];
export const geladen = name => !!(TAFEL?.[name] && BILD[TAFEL[name][0]]);
const holt = new Set();
/** Fehlt ein Bild doch einmal, bleibt die Stelle kurz leer und es wird nachgeladen, statt dass das Spiel stehen bleibt. */
function ladeNach(a) { if (holt.has(a) || a.startsWith('eigen_')) return; holt.add(a); console.warn('nachgeladen', a); ladeBilder([a]).catch(() => {}).finally(() => setTimeout(() => holt.delete(a), 1500)); }
/** Zeichnet ein Bild an seiner gerenderten Lage (relativ zum aktuellen Nullpunkt). */
export function male(name, dx = 0, dy = 0) {
  const t = TAFEL[name]; if (!t) return; if (!BILD[t[0]]) return ladeNach(t[0]); ctx.drawImage(BILD[t[0]], t[1], t[2], t[3], t[4], t[5] + dx, t[6] + dy, t[7], t[8]);
}
export const lage = name => { const t = TAFEL[name]; return { x: t[5], y: t[6], w: t[7], h: t[8] }; };

/* ---------- Ton ---------- */
export const AC = new (window.AudioContext || window.webkitAudioContext)();
export const haupt = AC.createGain(); haupt.gain.value = .9; haupt.connect(AC.destination);
const PUFFER = {}; let stimme = null, sprechNr = 0;
export const sprachlog = [];                            // für Tests: was wurde wirklich abgespielt
export function tonAn() { if (AC.state !== 'running') AC.resume().catch(() => {}); }
document.addEventListener('visibilitychange', () => { document.hidden ? AC.suspend() : AC.resume().catch(() => {}); });
const hole = id => PUFFER[id] ||= fetch(`ton/${id}.mp3`).then(r => { if (!r.ok) throw Error(id); return r.arrayBuffer(); }).then(b => new Promise((ja, nein) => AC.decodeAudioData(b, ja, nein))).catch(e => { delete PUFFER[id]; throw e; });
export const ladeStimmen = async () => { const l = (await ladeJson('ton/liste.json')).filter(id => !/^(wort|laut)_/.test(id)); await Promise.all(Array.from({ length: 12 }, async () => { while (l.length) await hole(l.shift()).catch(() => {}); })); };   // Wörter der Filzschule kommen erst, wenn sie gebraucht werden
export const ladeStimme = ids => Promise.all(ids.map(id => hole(id).catch(() => {})));
export const spricht = () => !!stimme;
/** Spricht einen oder mehrere Sätze. leise=true: nur, wenn gerade niemand spricht. */
export async function sage(ids, leise = false) {
  if (leise && stimme) return false;
  const nr = ++sprechNr; if (stimme) { const alt = stimme; stimme = null; alt.onended = null; alt.stop(); alt.fertig(); }   // unterbrochen: wer darauf wartet, macht trotzdem weiter
  for (const id of [].concat(ids)) {
    const buf = await hole(id).catch(() => null); if (!buf || nr !== sprechNr) return false;
    await new Promise(fertig => { const q = AC.createBufferSource(); q.buffer = buf; q.connect(haupt); const w = setTimeout(fertig, buf.duration * 1000 + 1500);   // Notausgang: Ist der Ton gestört, meldet sich das Ende nie
      q.onended = q.fertig = () => { clearTimeout(w); fertig(); }; q.start(); stimme = q; sprachlog.push(id); });
    if (nr !== sprechNr) return false; stimme = null;
  }
  return true;
}
function ton(f, t, dauer, { art = 'sine', laut = .2, bis = f, an = .005 } = {}) {
  const o = AC.createOscillator(), g = AC.createGain(), z = AC.currentTime + t; o.type = art; o.frequency.setValueAtTime(f, z); o.frequency.exponentialRampToValueAtTime(bis, z + dauer);
  g.gain.setValueAtTime(0.0001, z); g.gain.exponentialRampToValueAtTime(laut, z + an); g.gain.exponentialRampToValueAtTime(.0001, z + dauer); o.connect(g).connect(haupt); o.start(z); o.stop(z + dauer + .05);
}
let RAUSCH;
function rauschen(t, dauer, { f = 800, q = 1, laut = .15, art = 'lowpass', bis = f, trem = 0 } = {}) {
  if (!RAUSCH) { RAUSCH = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = RAUSCH.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(), z = AC.currentTime + t; s.buffer = RAUSCH; s.loop = true; b.type = art; b.Q.value = q;
  b.frequency.setValueAtTime(f, z); b.frequency.exponentialRampToValueAtTime(bis, z + dauer); g.gain.setValueAtTime(.0001, z); g.gain.linearRampToValueAtTime(laut, z + dauer * .15); g.gain.exponentialRampToValueAtTime(.0001, z + dauer);
  if (trem) { const o = AC.createOscillator(), h = AC.createGain(), m = AC.createGain(); o.frequency.value = trem; h.gain.value = .5; m.gain.value = .5; o.connect(h).connect(m.gain); s.connect(b).connect(m).connect(g); o.start(z); o.stop(z + dauer); } else s.connect(b).connect(g);
  g.connect(haupt); s.start(z); s.stop(z + dauer + .05);
}
const glocke = (f, t = 0, laut = .2) => { ton(f, t, 1.6, { laut }); ton(f * 2.76, t, .7, { laut: laut * .28 }); ton(f * 5.4, t, .25, { laut: laut * .12 }); };
// „Schlaf, Kindlein, schlaf“ (Volkslied): [Halbton über C5, Schläge]
const LIED = [[4, 1.5], [2, .5], [2, .5], [2, .5], [0, 2], [4, .5], [4, .5], [2, .5], [2, .5], [0, 2], [2, .5], [2, .5], [7, .5], [7, .5], [4, .5], [4, .5], [7, 1], [2, .5], [2, .5], [7, .5], [7, .5], [4, .5], [4, .5], [7, 1], [4, 1.5], [2, .5], [2, .5], [2, .5], [0, 2]];
export const klang = {
  schritt: () => rauschen(0, .09, { f: 420, laut: .10 }),
  klick: an => { ton(an ? 900 : 620, 0, .05, { art: 'triangle', laut: .2 }); if (an) glocke(660, .06, .07); },
  tuer: zu => { for (let i = 0; i < 5; i++) ton(210 + i * (zu ? -14 : 18), i * .06, .07, { art: 'triangle', laut: .07 }); rauschen(zu ? .28 : 0, .12, { f: 300, laut: .25 }); },
  stern: f => { glocke(f, 0, .22); glocke(f * 2, .09, .07); },
  huepf: (h = 1) => ton(260 * h, 0, .22, { bis: 560 * h, laut: .16 }),
  plumps: l => rauschen(0, .12, { f: 260, laut: .12 + .25 * l }),
  miau: () => { ton(520, 0, .16, { art: 'triangle', bis: 820, laut: .13, an: .04 }); ton(820, .15, .38, { art: 'triangle', bis: 430, laut: .13, an: .02 }); },
  schnurren: () => rauschen(0, 2.4, { f: 190, laut: .55, trem: 23 }),
  quak: () => { for (const t of [0, .2]) { ton(420, t, .14, { art: 'sawtooth', bis: 300, laut: .08 }); rauschen(t, .13, { art: 'bandpass', f: 1100, q: 4, laut: .16 }); } },
  ballon: () => { ton(300, 0, .5, { bis: 900, laut: .1 }); glocke(1046, .4, .08); },
  blume: () => [523, 659, 784].forEach((f, i) => glocke(f, i * .11, .13)),
  kichern: () => [0, .12, .24, .38].forEach((t, i) => ton(880 - i * 40, t, .09, { art: 'triangle', bis: 1100 - i * 50, laut: .08, an: .02 })),
  glitzer: () => [1568, 2093, 2637].forEach((f, i) => glocke(f, i * .07, .035)),
  knopf: () => ton(480, 0, .12, { bis: 620, laut: .13 }),
  dampf: () => rauschen(0, .9, { f: 2600, bis: 1200, laut: .09, art: 'highpass' }),
  wasser: () => { rauschen(0, 2.2, { f: 1500, q: .7, laut: .16, art: 'bandpass' }); for (let i = 0; i < 7; i++) ton(500 + Math.random() * 500, i * .27, .09, { bis: 900 + Math.random() * 500, laut: .05 }); },
  platsch: () => { rauschen(0, .5, { f: 900, bis: 300, laut: .3 }); for (let i = 0; i < 4; i++) ton(400 + i * 130, .1 + i * .07, .1, { bis: 800 + i * 150, laut: .07 }); },
  mixer: () => { rauschen(0, 2.2, { f: 700, bis: 1500, q: 1.2, laut: .2, art: 'bandpass', trem: 31 }); ton(120, 0, 2.2, { art: 'triangle', bis: 260, laut: .09, an: .1 }); },
  blubb: () => [0, .13, .22, .38].forEach((t, i) => ton(180 + i * 60, t, .12, { bis: 420 + i * 90, laut: .14 })),
  feuer: () => { for (let i = 0; i < 9; i++) rauschen(i * .13 + Math.random() * .06, .05, { f: 1800, q: 2, laut: .22, art: 'bandpass' }); rauschen(0, 1.4, { f: 240, laut: .2 }); },
  klopf: () => [0, .16].forEach(t => { ton(190, t, .08, { bis: 120, laut: .3 }); rauschen(t, .05, { f: 700, laut: .2 }); }),
  klimper: () => [0, .05, .11, .18].forEach((t, i) => glocke(1200 + i * 230, t, .07)),
  ticktack: () => [0, .32, .64, .96].forEach((t, i) => ton(i % 2 ? 900 : 1250, t, .035, { art: 'square', laut: .05 })),
  gong: () => { glocke(196, 0, .28); glocke(196, 1.1, .2); },
  kuckuck: () => [0, .8].forEach(t => { ton(784, t, .24, { laut: .16, an: .03 }); ton(622, t + .3, .34, { laut: .16, an: .03 }); }),
  ring: () => { for (let i = 0; i < 8; i++) glocke(1318, i * .07, .06); },
  gackern: () => [0, .12, .22, .36].forEach((t, i) => ton(i === 3 ? 640 : 430, t, i === 3 ? .22 : .07, { art: 'triangle', bis: i === 3 ? 820 : 520, laut: .13 })),
  piep: () => [0, .13, .26].forEach(t => ton(1900, t, .08, { bis: 2500, laut: .07 })),
  vogel: () => [0, .12, .3, .4, .5].forEach((t, i) => ton(2100 + (i % 3) * 300, t, .1, { bis: 2900 - (i % 2) * 500, laut: .07 })),
  eule: () => [0, .5].forEach(t => ton(330, t, .38, { bis: 300, laut: .2, an: .08 })),
  quietsch: () => ton(700, 0, .22, { art: 'triangle', bis: 1300, laut: .1, an: .03 }),
  wiehern: () => { const h = 1 + Math.random() * .25; for (let i = 0; i < 7; i++) ton((1150 - i * 75) * h, i * .075, .1, { art: 'triangle', bis: (1010 - i * 80) * h, laut: .09 - i * .008 }); rauschen(.52, .16, { f: 900, bis: 400, laut: .07 }); },
  galopp: () => { for (let i = 0; i < 6; i++) [0, .09, .18].forEach((t, k) => ton(170 + k * 25, i * .34 + t, .06, { bis: 90, laut: .22 })); },
  papier: () => [0, .09, .17].forEach(t => rauschen(t, .08, { f: 3200, laut: .13, art: 'highpass' })),
  stoff: () => rauschen(0, .28, { f: 1400, bis: 500, laut: .12 }),
  wusch: () => rauschen(0, .7, { f: 400, bis: 2200, q: 1.4, laut: .25, art: 'bandpass' }),
  naehen: () => { for (let i = 0; i < 16; i++) ton(150, i * .055, .03, { art: 'square', laut: .05 }); },
  fluester: () => rauschen(0, 1, { f: 900, bis: 500, laut: .06 }),
  mampf: () => [0, .22, .44].forEach(t => rauschen(t, .11, { f: 1300, bis: 400, q: 1.5, laut: .24, art: 'bandpass' })),
  zauber: () => { [523, 659, 784, 1046, 1318, 1568, 2093].forEach((f, i) => glocke(f, i * .07, .1)); rauschen(0, .9, { f: 2000, bis: 6000, laut: .05, art: 'highpass' }); },
  punkt: i => glocke(660 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16][i % 8] / 12), 0, .07),
  muenze: i => { const f = 988 * 2 ** ([0, 2, 4, 5, 7, 9][i % 6] / 12); glocke(f, 0, .14); glocke(f * 1.5, .07, .12); },
  taste: i => { const f = 392 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14][i % 9] / 12); ton(f, 0, .9, { art: 'triangle', laut: .2 }); ton(f * 2, 0, .5, { laut: .07 }); },
  tanz: () => { const n = [0, 4, 7, 4, 5, 9, 12, 9, 7, 11, 14, 11, 12, 7, 4, 0]; n.forEach((k, i) => { ton(523 * 2 ** (k / 12), i * .2, .24, { art: 'triangle', laut: .1 }); if (!(i % 2)) ton(131 * 2 ** ([0, 5, 7, 0][i >> 2] / 12), i * .2, .2, { laut: .16 }); }); },
  fanfare: () => [[523, 0], [659, .13], [784, .26], [1046, .4], [784, .6], [1046, .74]].forEach(([f, t]) => { ton(f, t, .4, { art: 'triangle', laut: .13 }); glocke(f, t, .08); }),
  bumm: () => { ton(150, 0, .28, { bis: 55, laut: .5 }); rauschen(0, .09, { f: 900, laut: .2 }); },
  xylo: i => { const f = 523 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12][i % 8] / 12); ton(f, 0, .5, { laut: .24 }); ton(f * 4, 0, .12, { laut: .08 }); },
  kristall: (i = Math.random() * 5 | 0) => glocke(784 * 2 ** ([0, 2, 4, 7, 9][i % 5] / 12), 0, .2),
  gitarre: () => { const k = [[196, 247, 294, 392, 494], [220, 262, 330, 440, 523], [262, 330, 392, 523, 659]][Math.floor(Math.random() * 3)]; k.forEach((f, i) => { ton(f, i * .035, 1.1, { art: 'triangle', laut: .13 }); ton(f * 2, i * .035, .4, { laut: .04 }); }); },
  rassel: () => [0, .12, .24, .36].forEach(t => rauschen(t, .07, { f: 5200, laut: .16, art: 'highpass' })),
  tuut: () => [0, .42].forEach(t => { ton(392, t, .3, { art: 'triangle', laut: .13, an: .03 }); ton(494, t, .3, { art: 'triangle', laut: .1, an: .03 }); }),
  popp: () => { for (let i = 0; i < 11; i++) ton(300 + Math.random() * 500, i * .11 + Math.random() * .06, .05, { bis: 900 + Math.random() * 400, laut: .13 }); },
  plopp: () => { ton(620, 0, .07, { bis: 1500, laut: .15 }); rauschen(0, .04, { f: 4000, laut: .06, art: 'highpass' }); },
  rakete: () => { rauschen(0, 3.2, { f: 180, bis: 1400, laut: .4 }); ton(70, 0, 3, { art: 'triangle', bis: 260, laut: .15, an: .2 }); },
  knips: () => { rauschen(0, .05, { f: 5000, laut: .25, art: 'highpass' }); rauschen(.09, .06, { f: 3000, laut: .2, art: 'highpass' }); glocke(1568, .12, .06); },
  knack: () => [0, .07, .16].forEach(t => rauschen(t, .05, { f: 2400, q: 3, laut: .3, art: 'bandpass' })),
  lied: () => { let t = 0; for (const [n, d] of LIED) { glocke(1046.5 * 2 ** (n / 12), t, .11); t += d * .42; } return t; },
};

/* ---------- Speichern ---------- */
const PLATZ = 'filzwelt', VERSION = 2;
export const stand = { v: VERSION, muenzen: 0, scheine: 0, schule: { stufe: {}, stempel: {}, gut: {}, zuletzt: [], runden: 0 }, schluessel: 0, licht: false, helena: null, gesehen: {}, ort: 'kinderzimmer', kleidung: {}, zauber: 0, geheim: {}, besitz: [], katzen: [], orte: {}, wuensche: [], eis: 0, torten: 0, torte: null, zimmer: {}, wo: {}, eigen: {}, frei: [], entdeckt: {}, bund: {}, schmuck: {}, funde: 1, inseln: {}, geld: null, camp: { m: [], p: {} }, krone: { geschenk: {} }, koch: { runden: 0 }, ball: { girlande: [], laterne: [], fackel: [], tanz: 0 }, eigenes: { w: 'creme', b: 'hell', m: [] }, schloss: {} };
try { const g = JSON.parse(localStorage.getItem(PLATZ)); if (g && g.v >= 1 && g.v <= VERSION) Object.assign(stand, g, { v: VERSION });   /* 1 -> 2: Inseln und Geldbeutel kommen dazu, alles andere bleibt */ } catch (e) { /* ohne Speicher spielen */ }
let gesperrt = false;
export function neustart() { gesperrt = true; try { for (const k of Object.keys(localStorage)) if (k === PLATZ || k.startsWith(PLATZ + '_bild_')) localStorage.removeItem(k); } catch (e) { /* egal */ } location.reload(); }
export function speichere() { if (gesperrt) return; try { localStorage.setItem(PLATZ, JSON.stringify(stand)); } catch (e) { /* privat oder voll */ } }
