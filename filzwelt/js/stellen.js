// Figuren hochheben und an Möbel oder andere Stellen setzen
import { istHeim } from './heim.js';
import { imRaum, klang, sage, stand, XL, XR } from './kern.js';
import { streue, steige, klemme, zufall } from './effekte.js';
import { STELLEN } from '../daten/stellen.js';
import { verzaubere } from './geraete.js';

const TASTEN = ['taste', 'xylo', 'kristall'];
/** raum: { name, nach, hz, fy, sachen?, freude } */
export function macheStellen(raum, welt) {
  const S = istHeim(raum.name) ? {} : STELLEN[raum.name] || {}, mz = t => (t - raum.hz) / (raum.fy - raum.hz), leute = () => [welt.helena, ...raum.gaeste];
  const kasten = n => { const s = S[n]; if (s.kasten) return s.kasten; const o = raum.nach[n]; if (!o || o.halter) return null; const k = raum.sachen ? raum.sachen.k(o) : 1, [a, b] = raum.sachen ? raum.sachen.fuss(o) : o.anker; return [a + (o.spiegel ? -o.l.x - o.l.w + o.anker[0] : o.l.x - o.anker[0]) * k, b + (o.l.y - o.anker[1]) * k, o.l.w * k, o.l.h * k]; };
  const tiefe = n => S[n].ort ? S[n].ort[2] : raum.sachen ? raum.sachen.tiefe(raum.nach[n]) : raum.nach[n].y;
  /** Setzt eine Figur an eine Stelle. */
  function setze(p, n, leise = false) {                                              // leise: von selbst, ohne Erzählerin und ohne Wünsche zu erfüllen
    const s = S[n], [x, y, w, h] = kasten(n), t = tiefe(n), px = x + w * (s.x ?? .5), py = y + h * (s.y ?? 1); for (const q of leute()) if (q !== p && q.an?.n === n) loese(q);
    p.ziel = null; p.hoehe = 0; p.vh = 0; p.an = { n, s, t: 0, klangT: s.immer || 0, i: 0, leise }; p.wende('vorn'); p.f.stauch.v = 3;
    if (s.pose === 'steh') { const ty = s.drauf ? t + .6 : Math.max(t + 26, 800); p.platz = { x: klemme(px, XL - 80, XR + 80), y: s.drauf ? y + h * .45 : ty, tiefe: ty, m: mz(Math.max(ty, 800)) }; }
    else if (s.pose === 'sitz') p.platz = { x: px, y: py, tiefe: t + (s.vor || .6), m: mz(Math.max(t, 790)) }; else if (s.pose === 'rein') { const q = s.auf ? kasten(s.auf) : null; p.platz = { x: q ? q[0] + q[2] * s.x : px, y: q ? q[1] + q[3] * s.y : py, tiefe: (s.auf ? tiefe(s.auf) : t) - .4, m: mz(Math.max(t, 790)) }; }
    else if (s.frei) p.platz = { x: px, y: py, tiefe: t + .6, m: mz(Math.max(t, 790)) * .8 }; else if (s.pose === 'liegt') p.platz = { x: s.ort[0], y: s.ort[1], tiefe: s.ort[2], m: mz(860) * .84 }; else p.platz = { x: px, y: y + h * .5, tiefe: 905, m: mz(850), flug: 1 };
    if (leise) { klang.plumps(.2); p.froh = 2; return; } klang[s.klang](TASTEN.includes(s.klang) ? 0 : .5); streue('stern', p.platz.x, p.platz.y - 60, 7); p.froh = s.pose === 'liegt' ? 0 : 3; if (n === 'kamin' || s.satz === 's_kamin') { const o = raum.nach[n]; if (o && !o.z) o.z = 1; } if (s.satz) sage(s.satz === 's_thron' && p.wer === 'lewin' ? 's_thron_lewin' : s.satz); welt.getan('ding', raum.name, n); if (s.pose === 'liegt') welt.getan('ding', raum.name, 'lampe'); if (s.nimmt && raum.sachen && !p.hand) imRaum(() => { if (p.an?.n === n && raum.sachen) raum.sachen.gib(raum.sachen.neuesDing(s.nimmt, p.platz.x, p.platz.y - 200), p); }, 1500);
  }
  const heim = a => { if (a?.s.pose === 'flug') { const o = raum.nach[a.n]; o.neu = null; o.f.v = 2; } };
  function loese(p) { const a = p.an; if (!a) return; heim(a); if (a.s.ende) klang[a.s.ende](); const y = klemme(Math.max(p.platz.tiefe + 40, 885), 870, 1000), x = klemme(p.platz.x, XL + 15, XR - 15); p.an = null; p.platz = null; p.x = x; p.y = y; p.f.stauch.v = 3; }
  function wo(x, y, p) { let best = null, wert = 9e9; for (const n in S) { const k = kasten(n); if (!k) continue; if (x > k[0] - 20 && x < k[0] + k[2] + 20 && y > k[1] - 30 && y < k[1] + k[3] + 30) { const w = Math.hypot((x - k[0] - k[2] / 2) / k[2], (y - k[1] - k[3] / 2) / k[3]) + k[2] * k[3] / 6e5; if (w < wert) { wert = w; best = n; } } } return best; }
  return {
    setze, loese, wo, S, kasten, tiefe,
    greif(p, x, y) {
      const zx = x, zy = y; let bewegt = false, letzte = null; return {
        get bewegt() { return bewegt; },
        zieh(x, y) { if (!bewegt) { if (Math.hypot(x - zx, y - zy) < 30) return; bewegt = true; if (p.an) { heim(p.an); p.an = null; p.platz = null; } p.ziel = null; p.winkt = 0; klang.kichern(); stand.gesehen.tragen = 1; } p.getragen = [x, y]; p.froh = .4; const n = wo(x, y + 60, p) || wo(x, y, p); if (n && n !== letzte) { klang.punkt(3); const k = kasten(n); streue('stern', k[0] + k[2] / 2, k[1] + k[3] / 2, 6); } letzte = n; if (n && Math.random() < .3) { const k = kasten(n); steige('stern', zufall(k[0], k[0] + k[2]), zufall(k[1], k[1] + k[3])); } },
        los(x, y) {
          if (!bewegt) return false; if (raum.einhorn?.aufsteigen(p, x, y)) { p.getragen = null; return 'reiten'; } const n = wo(x, y + 60, p) || wo(x, y, p), m = p.mass; p.getragen = null; if (n) { setze(p, n); return 'stelle_' + n; }
          p.x = klemme(x, XL, XR); const fuss = y + 330 * m; p.y = klemme(fuss, 868, 1005); p.hoehe = Math.max(0, p.y - fuss) / p.mass; p.vh = 0; if (p.hoehe <= 0) p.f.stauch.v = 3; return p.wer;
        },
      };
    },
    tick(dt) {
      for (const n in S) if (S[n].pose === 'flug' && raum.nach[n]?.neu?.tiefe === 904.5 && !leute().some(p => p.an?.n === n)) heim({ s: S[n], n });
      for (const p of leute()) { const a = p.an; if (!a) continue; a.t += dt; const s = a.s, [x, y] = [p.platz.x, p.platz.y]; if (s.immer && a.t < 24 && (!a.leise || TASTEN.includes(s.klang)) && (a.klangT -= dt) <= 0) { a.klangT = s.immer; klang[s.klang](TASTEN.includes(s.klang) ? [0, 2, 4, 5, 4, 2, 7, 4][a.i++ % 8] : .5); }
        if (s.teil && a.t < 24 && Math.random() < dt * (a.leise ? 2.2 : 5)) { const px = x + zufall(-70, 70), py = y - (s.pose === 'liegt' ? 90 : s.pose === 'sitz' ? 170 : 230) * p.mass + zufall(-60, 60); ['punkt'].includes(s.teil) ? streue(s.teil, px, py, 1, { gross: .5 }) : steige(s.teil, px, py); }
        if (s.rutscht && a.t > .7) { const [kx, ky, kw, kh] = kasten(a.n) || [x, y, 0, 0], q = Math.min(1, (a.t - .7) / .75), e = q * q * (3 - 2 * q), v = [kx + kw * s.x, ky + kh * s.y], z = [kx + kw * s.rutscht[0], ky + kh * s.rutscht[1]]; if (!a.los) { a.los = 1; klang.wusch(); } p.platz.x = v[0] + (z[0] - v[0]) * e; p.platz.y = v[1] + (z[1] - v[1]) * e; if (q >= 1) { loese(p); p.froh = 3; p.huepf(380); klang.kichern(); streue('stern', p.x, p.y - 60, 10); continue; } }
        if (s.mit) raum.spielzeug?.nimmMit(p, a, s); if (s.malt && a.t < 24 && (a.malT = (a.malT ?? 1.6) - dt) <= 0) { a.malT = 2.6; const o = raum.nach[a.n]; o.z = (o.z + 1) % o.zahl || 1; o.f.v = 1; streue('stern', ...o.ort, 6); } if (s.verzaubert && !a.fertig && a.t > .8) { a.fertig = 1; verzaubere(p, p.zauber ? 'glitzer' : ['gross', 'klein', 'schweben'][Math.floor(Math.random() * 3)]); }
        if (s.pose === 'flug') { const w = a.t * .9; p.platz.dx = Math.sin(w) * 420; p.platz.dy = -120 + Math.sin(w * 2) * 90; const o = raum.nach[a.n], sx = p.platz.x + p.platz.dx, sy = p.platz.y + p.platz.dy; o.neu = { x: sx, y: sy + 26, tiefe: 904.5 }; if (a.t > 14) loese(p); }
        if (s.tanz && a.t < 24 && p.hoehe <= 0 && Math.sin(a.t * 8) > .93) p.huepf(330); }
    },
    verlasse() { for (const p of welt.puppen) { p.an = null; p.platz = null; p.getragen = null; } },
  };
}
