// Mixer, Topf, Zauberkessel, Nähmaschine: hineinlegen, antippen, etwas Neues kommt heraus.
import { ctx, male, lage, gibt, klang, sage, stand, speichere, aufLeinwand, merkeBild, XL, XR } from './kern.js';
import { streue, steige, zufall, klemme } from './effekte.js';
import { GERAETE, OBST, FARBE, TRANK } from '../daten/geraete.js';

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
export const mische = namen => { const l = namen.map(n => rgb(FARBE[n] || '#f0b9c8')); return frisch([0, 1, 2].map(i => l.reduce((s, c) => s + c[i], 0) / l.length)); };
/** Gemischte Farben werden schnell bräunlich: Sättigung und Helligkeit auf fröhliche Werte heben. */
function frisch([r, g, b]) {
  const hoch = Math.max(r, g, b), tief = Math.min(r, g, b), d = hoch - tief || 1, h = hoch === r ? ((g - b) / d + 6) % 6 : hoch === g ? (b - r) / d + 2 : (r - g) / d + 4, s = Math.max(.96, d / (255 - Math.abs(hoch + tief - 255) || 1)), l = klemme((hoch + tief) / 510, .7, .77), c = (1 - Math.abs(2 * l - 1)) * Math.min(1, s);
  return hex([0, 8, 4].map(n => { const k = (n + h * 2) % 12; return 255 * (l - c / 2 * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }));
}
const WOLLE = ['#f2a3b8', '#8fbbe0', '#f5cf74', '#a9cf8d', '#b9a5e0', '#f3b183'];
/** Weißen Filz einfärben. */
function gefaerbt(name, farbe, q) {
  const l = lage(name); return aufLeinwand(Math.ceil(l.w * q), Math.ceil(l.h * q), () => { const m = () => { ctx.save(); ctx.scale(q, q); ctx.translate(-l.x, -l.y); male(name); ctx.restore(); }; m(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = farbe; ctx.fillRect(0, 0, 9999, 9999); ctx.globalCompositeOperation = 'destination-in'; m(); });
}
const saefte = new Map(), saft = (name, farbe) => { const k = name + farbe; if (!saefte.has(k)) { if (saefte.size > 12) saefte.delete(saefte.keys().next().value); saefte.set(k, gefaerbt(name, farbe, 1.6)); } return saefte.get(k); };
/** Fertiges Bild, z. B. ein Glas mit Smoothie in der Farbe des Obstes. */
function bildFuer(n, farbe) {
  const name = `eigen_${n}_${farbe.slice(1)}`; if (gibt(name)) return name; const a = 'sachen_d_' + n, b = a + 'saft', l = lage(a), s = lage(b), x0 = Math.min(l.x, s.x), y0 = Math.min(l.y, s.y), w = Math.max(l.x + l.w, s.x + s.w) - x0, h = Math.max(l.y + l.h, s.y + s.h) - y0, q = 1.6, plusch = n.startsWith('pluesch');
  const farbig = gefaerbt(b, farbe, q); const c = aufLeinwand(Math.ceil(w * q), Math.ceil(h * q), () => { ctx.scale(q, q); ctx.translate(-x0, -y0); if (!plusch) male(a); ctx.drawImage(farbig, s.x, s.y, s.w, s.h); if (plusch) male(a); else { ctx.globalAlpha = .2; male(a); } }); merkeBild(name, c, w, h); return name;
}
export function macheGeraete(raum, welt, S) {
  const G = GERAETE[raum.name] || {}, R = {}, merk = () => { (stand.zimmer[raum.name] ||= {})._geraete = Object.fromEntries(Object.entries(R).map(([n, r]) => [n, r.rein])); speichere(); }; let wahl = Math.floor(Math.random() * 3), trankNr = 0, zeit = 0;
  for (const n in G) if (raum.nach[n]) R[n] = { rein: [...(stand.zimmer[raum.name]?._geraete?.[n] || [])], t: 0, plumps: 0 };
  function fertig(n, r) {
    const g = G[n], o = raum.nach[n]; if (g.an) o.z = 0; if (g.roh) return fertigRoh(n, r, g, o); const farbe = n === 'naehmaschine' ? WOLLE[(wahl + Math.floor(wahl / 3)) % WOLLE.length] : mische(r.rein), art = g.aus[wahl++ % g.aus.length], zahl = g.fuerAlle ? Math.min(3, 1 + raum.gaeste.length) : 1, [mx, my] = S.mitte(o), gleich = r.rein.every(q => q === r.rein[0]), erste = r.rein.find(q => TRANK[q]);
    for (let i = 0; i < zahl; i++) {
      const d = S.neuesDing(art, mx, my, bildFuer(art, farbe)); d.farbe = farbe; if (d.zug.trink) d.inhalt = art; if (art === 'trank') d.trank = TRANK[r.rein[0]] || (erste && Math.random() < .5 ? TRANK[erste] : ['glitzer', 'gross', 'schweben', 'klein'][trankNr++ % 4]);
      const kueche = raum.name === 'kueche', x = kueche ? mx + 25 + i * 115 : mx + (mx > 800 ? -210 : 210); S.lege(d, klemme(x, XL, XR), kueche ? 990 : 960); d.h = 180; d.vh = 420;
    }
    streue('stern', mx, my - 40, 14, { v: 260 }); klang.fanfare(); raum.freude(2); sage(n === 'mixer' ? (gleich && OBST.includes(r.rein[0]) ? 'mix_' + r.rein[0] : 'mix_bunt') : g.satz[2]); r.rein = []; merk(); welt.getan?.(raum.name, n);
  }
  /** Fertige Dinge ohne eigene Farbe: Pizza, Popcorn, Spiegelei, frische Wäsche. */
  function fertigRoh(n, r, g, o) {
    const [mx, my] = S.mitte(o), l = g.zurueck ? [...r.rein] : Array(g.fuerAlle ? Math.min(3, 1 + raum.gaeste.length) : 1).fill(g.aus[0]), dir = mx > 800 ? -1 : 1;
    l.forEach((q, i) => { const d = S.neuesDing(q, mx, my); S.lege(d, klemme(mx + dir * (120 + i * 115), XL, XR), 975 + (i % 2) * 18); d.h = 190; d.vh = 430; });
    streue('stern', mx, my - 40, 14, { v: 260 }); klang[g.ende || 'fanfare'](); if (g.puste) raum.spielzeug.puste(mx, my - 120, g.puste); raum.freude(2); if (l.length || !g.zurueck) sage(g.satz[2]); r.rein = []; merk(); welt.getan?.(raum.name, n);
  }
  return {
    R,
    /** Passt das Ding in das Gerät? */
    nimmt(a, b) { const g = G[b.n], r = R[b.n]; if (!g || !r || r.t > 0 || r.rein.length >= g.max || a === b || a.eigen || a.trank || a.farbe) return false; return g.nimmt === '*' ? (a.frei && !a.n.startsWith('ballon')) || g.auch.includes(a.n) : g.nimmt.includes(a.n); },
    rein(a, b) { const r = R[b.n], g = G[b.n], [x, y] = S.mitte(b); r.rein.push(a.n); r.plumps = 1; b.f.v = 2.4; klang.plumps(.4); klang.blubb(); streue('punkt', x, y - b.l.h * .3, 6, { gross: .5 }); merk(); if (r.rein.length === 1) sage(g.satz[0]); },
    /** Antippen: startet, wenn etwas drin ist. */
    tipp(o) {
      const r = R[o.n], g = G[o.n]; if (!r) return false; if (r.t > 0) return true; if (!r.rein.length && !g.leer) { if (g.satz[1] && (o.n === 'mixer' || !stand.gesehen['leer_' + o.n])) { stand.gesehen['leer_' + o.n] = 1; sage(g.satz[1]); } return false; }
      r.t = g.dauer; if (g.an) o.z = 1; klang[g.klang](); return true;
    },
    lockt: () => Object.keys(R).find(n => R[n].rein.length && !R[n].t),
    tick(dt) {
      zeit += dt; for (const n in R) { const r = R[n], g = G[n], o = raum.nach[n]; r.plumps = Math.max(0, r.plumps - dt * 2); if (r.t <= 0) continue; r.t -= dt; o.f.v += Math.sin(r.t * 46) * 2.6; const [x, y] = S.mitte(o); if (g.teil && Math.random() < dt * 14) steige(g.teil, x + zufall(-50, 50), y - o.l.h * .4); if (n !== 'mixer' && Math.random() < dt * 2.2) klang[g.klang === 'zauber' ? 'blubb' : g.klang](); if (r.t <= 0) { r.t = 0; fertig(n, r); } }
    },
    /** Zeichnet, was drin ist: im Mixer sichtbar, sonst als kleine Bilder darüber. */
    male(o) {
      const r = R[o.n]; if (!r) return; const l = o.l, an = r.t > 0;
      if (o.n === 'mixer') {
        if (r.rein.length) {
          const s = lage('kueche_d_mixersaft'), p = an ? 1 - r.t / G.mixer.dauer : 0, voll = .3 + .14 * r.rein.length; ctx.save(); ctx.beginPath(); ctx.rect(s.x, s.y, s.w, s.h); ctx.clip();
          if (an) { ctx.save(); ctx.globalAlpha = Math.min(1, p * 2.2); ctx.beginPath(); ctx.moveTo(s.x, s.y + s.h); for (let i = 0; i <= 10; i++) ctx.lineTo(s.x + s.w * i / 10, s.y + s.h * (1 - Math.min(1, voll)) + Math.sin(zeit * 26 + i * 1.3) * 7); ctx.lineTo(s.x + s.w, s.y + s.h); ctx.clip(); ctx.drawImage(saft('kueche_d_mixersaft', mische(r.rein)), s.x, s.y, s.w, s.h); ctx.restore(); }
          r.rein.forEach((n, i) => { const b = 'sachen_d_' + n, q = lage(b), k = 46 / Math.max(q.w, q.h) * (1 - p * .55); let x = s.x + s.w * (.5 + (i % 2 ? .19 : -.19) * (i === 4 ? 0 : 1)), y = s.y + s.h - 24 - Math.floor(i / 2) * 36 - (i === r.rein.length - 1 ? r.plumps * 60 : 0), w = i * 1.7; if (an) { const a = zeit * 17 + i * 1.4; x = s.x + s.w * (.5 + .3 * Math.cos(a)); y = s.y + s.h * (.62 + .26 * Math.sin(a * .7 + i)); w = a; } ctx.save(); ctx.globalAlpha = 1 - Math.max(0, p - .55) / .45; ctx.translate(x, y); ctx.rotate(w); ctx.scale(k, k); ctx.translate(-q.x - q.w / 2, -q.y - q.h / 2); male(b); ctx.restore(); });
          ctx.restore(); ctx.save(); ctx.globalAlpha = .16; male('kueche_d_mixer'); ctx.restore();
        } male('kueche_d_mixervorn'); return;
      }
      r.rein.forEach((n, i) => { const b = gibt('sachen_d_' + n) ? 'sachen_d_' + n : `${raum.name}_d_${n}` + (gibt(`${raum.name}_d_${n}`) ? '' : '_0'), q = lage(b), k = 48 / Math.max(q.w, q.h) * (an ? r.t / G[o.n].dauer : 1), a = zeit * (an ? 7 : 1.2) + i * 6.28 / r.rein.length, m = r.rein.length > 1 ? 1 : 0; ctx.save(); ctx.translate(l.x + l.w / 2 + Math.cos(a) * 46 * m, l.y - 26 + Math.sin(a) * 13 * m + Math.sin(zeit * 3 + i) * 4); ctx.scale(k, k); ctx.translate(-q.x - q.w / 2, -q.y - q.h / 2); male(b); ctx.restore(); });
    },
  };
}
/** Zaubertrank getrunken: groß, klein, schweben oder glitzern. */
export function verzaubere(p, art) { p.zauber = { art, t: 20 }; klang.zauber(); const [x, y] = p.kopf; streue('stern', x, y, 18, { v: 280 }); p.froh = 4; sage('trank_' + art); }
