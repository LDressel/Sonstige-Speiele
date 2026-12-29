// Spielt die Tanzstücke aus daten/musik.js: gezupfte Saiten, Trommeln und Rassel, immer ein kleines Stück im Voraus geplant.
import { AC, haupt, spricht } from './kern.js';
import { AKKORDE, STUECKE } from '../daten/musik.js';

const SAITE = new Map(); let RAUSCH = null;
/** Gezupfte Saite (Karplus-Strong): ein kurzes Rauschen, das im Kreis läuft und dabei weicher wird. */
function saite(midi) {
  if (SAITE.has(midi)) return SAITE.get(midi); const r = 22050, n = Math.max(2, Math.round(r / (440 * 2 ** ((midi - 69) / 12)))), b = AC.createBuffer(1, r * 1.3, r), d = b.getChannelData(0); let v = 0;
  for (let i = 0; i < n; i++) { v += ((Math.random() * 2 - 1) - v) * .55; d[i] = v; } for (let i = n; i < d.length; i++) d[i] = (d[i - n] + (i > n ? d[i - n - 1] : 0)) * .4975;
  let m = 0; for (let i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < d.length; i++) d[i] *= Math.min(1, (d.length - i) / 2000) / m; SAITE.set(midi, b); return b;
}
/** Alle Töne eines Stücks mit Zeitpunkt in Sekunden. */
export function noten(st) {
  const s = 60 / st.tempo, l = []; let z = 0;
  for (const teil of st.form) st[teil].melodie.forEach((takt, i) => {
    let q = 0; for (const [n, d] of takt) { l.push({ z: (z + q) * s, was: 'saite', midi: 72 + n, laut: .5 }); q += d; }
    [...st.zupf].forEach((c, k) => { if (c !== '.') (c === 'd' ? AKKORDE[st[teil].akkorde[i]] : [...AKKORDE[st[teil].akkorde[i]]].reverse()).forEach((m, j) => l.push({ z: (z + k / 2) * s + j * .013, was: 'saite', midi: m, laut: c === 'd' ? .17 : .11 })); });
    [...st.schlag].forEach((c, k) => { if (c !== '.') l.push({ z: (z + k / 2) * s, was: c, laut: (st.laut || 1) * (k ? .8 : 1) }); }); z += st.takt;
  });
  AKKORDE[st.A.akkorde[0]].forEach((m, j) => l.push({ z: z * s + j * .05, was: 'saite', midi: m, laut: .3 })); l.push({ z: z * s, was: 'b', laut: 1 }); return { l: l.sort((a, b) => a.z - b.z), dauer: z * s };
}
export function spieleStueck(name) {
  const st = STUECKE[name], { l, dauer } = noten(st), g = AC.createGain(); g.gain.value = .75; g.connect(haupt); let i = 0, zeit = -.25, null_ = AC.currentTime + .25, aus = false, uhr = -1, steht = 0;
  const spiel = (n, z) => {
    if (n.was === 'saite') { const q = AC.createBufferSource(), h = AC.createGain(); q.buffer = saite(n.midi); h.gain.value = n.laut; q.connect(h).connect(g); q.start(z); return; }
    const h = AC.createGain(); h.connect(g);
    if (n.was === 'r') { if (!RAUSCH) { RAUSCH = AC.createBuffer(1, AC.sampleRate * .1, AC.sampleRate); const d = RAUSCH.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1; } const q = AC.createBufferSource(), f = AC.createBiquadFilter(); q.buffer = RAUSCH; f.type = 'highpass'; f.frequency.value = 5200; h.gain.setValueAtTime(.09 * n.laut, z); h.gain.exponentialRampToValueAtTime(.0001, z + .08); q.connect(f).connect(h); q.start(z); return; }
    const o = AC.createOscillator(), tief = n.was === 'b'; o.frequency.setValueAtTime(tief ? 150 : 330, z); o.frequency.exponentialRampToValueAtTime(tief ? 58 : 190, z + .16); h.gain.setValueAtTime((tief ? .5 : .24) * n.laut, z); h.gain.exponentialRampToValueAtTime(.0001, z + (tief ? .32 : .17)); o.connect(h); o.start(z); o.stop(z + .35);
  };
  return {
    name, dauer, get zeit() { return zeit; }, /** Schläge seit dem Anfang */ get schlag() { return Math.max(0, zeit) * st.tempo / 60; },
    tick(dt) {
      if (aus) return; zeit += dt; steht = AC.currentTime === uhr ? steht + dt : 0; uhr = AC.currentTime; const laeuft = AC.state === 'running' && steht < .2; if (laeuft) { const w = AC.currentTime - null_ - zeit; if (w > .3 && w < 1.5) zeit += w; else if (Math.abs(w) > .3) null_ += w; else zeit += Math.max(-dt * .4, Math.min(dt * .4, w * .1)); } else null_ = AC.currentTime - zeit;   /* Tonuhr und Bilduhr laufen zusammen, auch wenn der Ton kurz schläft */
      while (i < l.length && l[i].z < zeit + .22) { const z = null_ + l[i].z; if (laeuft && z > AC.currentTime - .05) spiel(l[i], Math.max(z, AC.currentTime)); i++; }
      g.gain.setTargetAtTime(spricht() ? .3 : .75, AC.currentTime, .12);                /* beim Sprechen leiser */
    },
    stopp() { if (aus) return; aus = true; g.gain.cancelScheduledValues(AC.currentTime); g.gain.setTargetAtTime(0, AC.currentTime, .08); setTimeout(() => g.disconnect(), 700); },
  };
}
