// Café-Insel: Strand mit Café, Tisch und Sonnenschirm. Das Café führt in die Küche.
import { ctx, male, klang, sage, stand, speichere } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, mitFeder, klemme } from './effekte.js';
import { maleBoot, malePuppe, maleWellen } from './boot.js';
import { CAFE } from '../daten/koch.js';

const BOOT = [1130, 588], G = .6, Y = [850, 1000], TIERE = { papagei: [1405, 742, .62], krebs: [1440, 985, .9], kroete: [95, 1000, .85] }, START = { lewin: [500, 945], helena: [700, 975], lotte: [890, 940] };
export function baueCafeinsel(welt) {
  let zeit = 0, fluegel = 0; const f = {}, feder = n => f[n] ||= new Feder(0, 160, 7), leute = ['lewin', 'helena', 'lotte'].map(w => ({ wer: w, p: welt.puppen.find(p => p.wer === w), x: START[w][0], y: START[w][1], ziel: null }));
  const hinein = () => { feder('haus').v = 4; klang.tuer(false); klang.ring(); welt.oeffne('kochen'); return 'haus'; };
  return {
    name: 'cafeinsel', eigen: true, leute, orte: { BOOT, CAFE, TIERE },
    betritt() { const neu = !stand.gesehen.cafeinsel; stand.gesehen.cafeinsel = 1; sage(neu ? 'cafe_hallo' : 'cafe_kurz'); }, verlasse() { speichere(); },
    tick(dt) { zeit += dt; fluegel -= dt; for (const k in f) f[k].tick(dt); if (Math.random() < dt * .9) steige('dampf', 720, 420); for (const l of leute) { if (l.p !== welt.helena) l.p.tick(dt); if (l.ziel) { const dx = l.ziel[0] - l.x, dy = l.ziel[1] - l.y, d = Math.hypot(dx, dy), s = 380 * dt; l.p.f.schwung.v += Math.sin(zeit * 11) * dt * 9; if (d <= s) { [l.x, l.y] = l.ziel; l.ziel = null; } else { l.x += dx / d * s; l.y += dy / d * s; if (Math.floor(zeit * 5.5) !== Math.floor((zeit - dt) * 5.5)) klang.schritt(); } } } },
    male(dt) {
      maleWellen(zeit, () => { maleMittig('meer_d_sonne', 1180, 180, 190, Math.sin(zeit * .5) * .06); for (const [x, y, g] of [[880, 150, 220], [1440, 330, 240]]) maleMittig('meer_d_wolke', x + Math.sin(zeit * .1 + y) * 50, y, g); });
      ctx.save(); ctx.translate(BOOT[0], BOOT[1] + Math.sin(zeit * 1.6) * 4); ctx.rotate(Math.sin(zeit * 1.1) * .02 + feder('boot').w * .06); ctx.scale(.5, .5); maleBoot(); ctx.restore(); male('cafe_sand');
      for (const [x, y, s] of [[1660, 830, -.92], [-40, 800, .85]]) { ctx.save(); ctx.translate(x, y); ctx.scale(s, Math.abs(s)); ctx.rotate(Math.sin(zeit * .8 + x) * .008); male('strand_d_palme2'); ctx.restore(); }
      const ding = (n, x, y, g, w = 0, dreh = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(g, g); mitFeder(0, 0, w * .05, dreh, () => male(n)); ctx.restore(); }, l = [];
      for (const n in CAFE) { const [x, y, g] = CAFE[n]; l.push([y, () => { schatten(x, y, { haus: 400, tisch: 260, tafel: 105, boje: 70 }[n], .28); ding('cafe_d_' + n, x, y, g, feder(n).w * .5, n === 'boje' ? feder(n).w * .05 : 0); }]); }
      for (const n in TIERE) { const [x, y, g] = TIERE[n], w = feder(n).w, p = n === 'papagei'; l.push([y + (p ? 60 : 0), () => { if (!p) schatten(x, y, 95 * g, .28); ding('krone_d_' + n + (p ? '_' + (fluegel > 0 && Math.sin(zeit * 18) > -.3 ? 1 : 0) : ''), x, y - Math.max(0, w) * 22 - (p ? 36 : 0), g, w + Math.sin(zeit * 2 + x) * .03, Math.sin(zeit * 1.6 + x) * .025); }]); }
      for (const q of leute) l.push([q.y, () => { const b = q.ziel ? Math.abs(Math.sin(zeit * 11)) * 14 : 0; ctx.save(); ctx.translate(q.x, q.y - b); ctx.rotate(q.ziel ? Math.sin(zeit * 11) * .05 : 0); malePuppe(q.p, 0, 0, G); ctx.restore(); }]);
      l.sort((a, b) => a[0] - b[0]).forEach(e => e[1]()); maleTeilchen(dt);
    },
    ab(x, y) {
      const l = [...leute].sort((a, b) => b.y - a.y).find(l => Math.abs(x - l.x) < 72 && y > l.y - 300 && y < l.y + 8); if (l) { l.p.huepf(480); l.p.froh = 2; klang.kichern(); streue('herz', l.x, l.y - 240, 5); return l.wer; }
      for (const n in TIERE) { const [a, b, g] = TIERE[n]; if (Math.abs(x - a) < 95 * g + 10 && y > b - 230 * g && y < b + 20) { feder(n).v = 5; if (n === 'papagei') { fluegel = 1.4; klang.vogel(); } else n === 'krebs' ? klang.klopf() : klang.quietsch(); sage('krone_' + n); return n; } }
      if (Math.abs(x - BOOT[0]) < 140 && y > BOOT[1] - 230 && y < BOOT[1] + 10) { feder('boot').v = 4; klang.tuut(); welt.oeffne('meer'); return 'boot'; }
      { const [a, b] = CAFE.tafel; if (Math.abs(x - a) < 95 && y > b - 280 && y < b + 15) { feder('tafel').v = 4; return hinein(); } } { const [a, b] = CAFE.tisch; if (Math.abs(x - a) < 230 && y > b - 470 && y < b + 15) { feder('tisch').v = 4; klang.klimper(); streue('stern', x, y, 6); sage('cafe_tisch'); return 'tisch'; } } { const [a, b] = CAFE.boje; if (Math.abs(x - a) < 85 && y > b - 150 && y < b + 10) { feder('boje').v = 6; klang.quietsch(); return 'boje'; } }
      { const [a, b] = CAFE.haus; if (Math.abs(x - a) < 390 && y > b - 640 && y < b + 10) return hinein(); }
      if (y > 780) { leute[1].ziel = [klemme(x, 60, 1540), klemme(y, ...Y)]; streue('punkt', x, y, 3, { gross: .5 }); return 'sand'; } klang.glitzer(); streue('punkt', x, y, 4); return 'himmel';
    },
    zieh() {}, los() {}, hinweis: nr => nr % 3 === 2 ? { ort: [BOOT[0], BOOT[1] - 70], satz: 'h_strandboot' } : { ort: [CAFE.haus[0], CAFE.haus[1] - 200], satz: 'h_cafe' },
  };
}
