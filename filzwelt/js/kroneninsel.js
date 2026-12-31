// Prinzessinneninsel: Bambusschloss, Geschenke, Weg zur Bambus-Boutique und zum Tanzplatz.
import { ctx, male, klang, sage, stand, speichere } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, maleTeilchen, maleMittig, mitFeder, klemme } from './effekte.js';
import { maleBoot, malePuppe, maleWellen } from './boot.js';
import { GESCHENKE, platzVon } from '../daten/kleidung.js';

const pre = 'krone_d_', BOOT = [905, 588], G = .6, Y = [790, 1000];
const DINGE = { schloss: [345, 705, .74], huette: [1292, 752, 1], platz: [1085, 945, .9] }, GAESTE = { papagei: [1010, 722, .62], kroete: [1452, 948, .95], krebs: [168, 968, .95] };
const PAKETE = [['lewin', 2, 470, 1003], ['helena', 0, 645, 1018], ['lotte', 1, 815, 1003]], START = { lewin: [470, 880], helena: [645, 900], lotte: [815, 880] };
export function baueKroneninsel(welt) {
  stand.krone ||= { geschenk: {} }; const gab = stand.krone.geschenk ||= {}; let zeit = 0, fluegel = 0;
  const f = {}, feder = n => f[n] ||= new Feder(0, 160, 7), auf = {}, leute = ['lewin', 'helena', 'lotte'].map(w => ({ wer: w, p: welt.puppen.find(p => p.wer === w), x: START[w][0], y: START[w][1], ziel: null, da: null }));
  const alle = () => PAKETE.every(([w]) => gab[w]), geh = (l, x, y, da) => { l.ziel = [klemme(x, 60, 1540), klemme(y, ...Y)]; l.da = da; };
  function schenke(w) {
    if (gab[w]) return; gab[w] = 1; auf[w] = .001; const p = leute.find(l => l.wer === w).p; for (const s of GESCHENKE[w]) { if (!stand.besitz.includes(s)) stand.besitz.push(s); if (p.kleidung[platzVon(s)] !== s) p.zieheAn(platzVon(s), s); } speichere();
    const [, , x, y] = PAKETE.find(q => q[0] === w); klang.fanfare(); klang.stoff(); streue('stern', x, y - 80, 14, { v: 320 }); streue('herz', x, y - 200, 8, { v: 240 }); p.froh = 4; p.huepf(480); sage(alle() ? ['geschenk_' + w, 'krone_fertig'] : 'geschenk_' + w); if (alle()) { feder('platz').v = 3; stand.gesehen.kroneball = 1; }
  }
  const sz = {
    name: 'kroneninsel', eigen: true, leute, orte: { BOOT, DINGE, GAESTE, PAKETE }, alle,
    betritt() { stand.gesehen.kroneninsel = 1; sage(alle() ? 'krone_kurz' : 'krone_hallo'); }, verlasse() { speichere(); },
    tick(dt) {
      zeit += dt; fluegel -= dt; for (const k in f) f[k].tick(dt); for (const w in auf) auf[w] += dt;
      for (const l of leute) { if (l.p !== welt.helena) l.p.tick(dt); if (l.ziel) { l.p.f.schwung.v += Math.sin(zeit * 11) * dt * 9; const dx = l.ziel[0] - l.x, dy = l.ziel[1] - l.y, d = Math.hypot(dx, dy), s = 380 * dt; if (d <= s) { [l.x, l.y] = l.ziel; l.ziel = null; const da = l.da; l.da = null; da?.(); } else { l.x += dx / d * s; l.y += dy / d * s; if (Math.floor(zeit * 5.5) !== Math.floor((zeit - dt) * 5.5)) klang.schritt(); } } }
    },
    male(dt) {
      maleWellen(zeit, () => { maleMittig('meer_d_sonne', 1130, 185, 190, Math.sin(zeit * .5) * .06); for (const [x, y, g] of [[760, 120, 230], [1440, 235, 260]]) maleMittig('meer_d_wolke', x + Math.sin(zeit * .1 + y) * 50, y, g); });
      ctx.save(); ctx.translate(BOOT[0], BOOT[1] + Math.sin(zeit * 1.6) * 4); ctx.rotate(Math.sin(zeit * 1.1) * .02 + feder('boot').w * .06); ctx.scale(.5, .5); maleBoot(); ctx.restore(); male('krone_sand');
      ctx.save(); ctx.translate(1690, 800); ctx.scale(-.92, .92); ctx.rotate(Math.sin(zeit * .8) * .008); male('strand_d_palme2'); ctx.restore();
      const ding = (n, x, y, g, w = 0, dreh = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(g, g); mitFeder(0, 0, w * .05, dreh, () => male(pre + n)); ctx.restore(); };
      { const [x, y, g] = DINGE.platz, p = alle() ? 1 + Math.sin(zeit * 3) * .012 : 1; ding('platz', x, y, g * p, feder('platz').w * .4); }
      const l = []; for (const n of ['schloss', 'huette']) { const [x, y, g] = DINGE[n]; l.push([y, () => { schatten(x, y, n === 'schloss' ? 420 : 300, .3); ding(n, x, y, g, feder(n).w * .5); }]); }
      for (const [n, x, y, g] of [['busch_0', 60, 768, .95], ['busch_1', 1010, 735, .7], ['busch_0', 1500, 1035, .8]]) l.push([y, () => { schatten(x, y, 110 * g, .25); ding(n, x, y, g, 0, Math.sin(zeit * .9 + x) * .008); }]);
      for (const n in GAESTE) { const [x, y, g] = GAESTE[n], w = feder(n).w; l.push([y + (n === 'papagei' ? 14 : 0), () => { if (n !== 'papagei') schatten(x, y, 95 * g, .28); ding(n === 'papagei' ? 'papagei_' + (fluegel > 0 && Math.sin(zeit * 18) > -.3 ? 1 : 0) : n, x, y - (n === 'papagei' ? 60 : 0) - Math.max(0, w) * 22, g, w + Math.sin(zeit * 2 + x) * .03, Math.sin(zeit * (n === 'krebs' ? 2.6 : 1.2) + x) * .025); }]); }
      for (const q of leute) l.push([q.y, () => { const b = q.ziel ? Math.abs(Math.sin(zeit * 11)) * 14 : 0; ctx.save(); ctx.translate(q.x, q.y - b); ctx.rotate(q.ziel ? Math.sin(zeit * 11) * .05 : 0); malePuppe(q.p, 0, 0, G); ctx.restore(); }]);
      for (const [w, i, x, y] of PAKETE) if (!gab[w] || auf[w] < .45) l.push([y, () => { const a = auf[w] || 0, h = a ? 0 : Math.max(0, Math.sin(zeit * 3 + i * 2)) * 9; ctx.save(); ctx.globalAlpha = 1 - a / .45; schatten(x, y, 80, .3); ding('paket_' + i, x, y - h - a * 160, 1.05 + a, 0, h * .004 * (i % 2 ? 1 : -1)); ctx.restore(); }]);
      l.sort((a, b) => a[0] - b[0]).forEach(e => e[1]()); maleTeilchen(dt);
    },
    ab(x, y) {
      for (const [w, , a, b] of PAKETE) if (!gab[w] && Math.abs(x - a) < 82 && y > b - 150 && y < b + 30) { schenke(w); return 'paket_' + w; }
      const l = [...leute].sort((a, b) => b.y - a.y).find(l => Math.abs(x - l.x) < 75 && y > l.y - 305 && y < l.y + 8); if (l) { l.p.huepf(480); l.p.froh = 2; klang.kichern(); streue('herz', l.x, l.y - 240, 5); return l.wer; }
      for (const n in GAESTE) { const [a, b, g] = GAESTE[n]; if (Math.abs(x - a) < 105 * Math.max(.8, g) && y > b - 240 * g && y < b + 20) { feder(n).v = 5; if (n === 'papagei') { fluegel = 1.4; klang.vogel(); } else if (n === 'krebs') klang.klopf(); else klang.quietsch(); sage('krone_' + n); return n; } }
      if (Math.abs(x - BOOT[0]) < 140 && y > BOOT[1] - 230 && y < BOOT[1] + 20) { feder('boot').v = 4; klang.tuut(); welt.oeffne('meer'); return 'boot'; }
      { const [a, b] = DINGE.huette; if (Math.abs(x - a) < 290 && y > b - 415 && y < b + 30) { feder('huette').v = 4; klang.tuer(false); welt.oeffne('bambus'); return 'huette'; } }
      { const [a, b, g] = DINGE.platz; if (((x - a) / (285 * g)) ** 2 + ((y - b) / (112 * g)) ** 2 < 1) { feder('platz').v = 4; klang.fanfare(); welt.oeffne('ball'); return 'platz'; } }
      { const [a, b] = DINGE.schloss; if (Math.abs(x - a) < 395 && y > b - 530 && y < b + 10) { feder('schloss').v = 4; klang.tuer(false); klang.glitzer(); streue('stern', x, y, 8); welt.oeffne('schlosshalle'); return 'schloss'; } }
      if (y > 760) { geh(leute[1], x, y); streue('punkt', x, y, 3, { gross: .5 }); return 'sand'; } klang.glitzer(); streue('punkt', x, y, 4); return 'himmel';
    },
    zieh() {}, los() {},
    hinweis(nr) { const o = PAKETE.find(([w]) => !gab[w]); if (o) return { ort: [o[2], o[3] - 70], satz: 'krone_geschenk' }; const l = [[[DINGE.platz[0], DINGE.platz[1]], 'h_ball'], [[DINGE.schloss[0], DINGE.schloss[1] - 130], 'h_schloss'], [[DINGE.huette[0], DINGE.huette[1] - 180], 'h_bambus'], [[BOOT[0], BOOT[1] - 70], 'h_strandboot']], [ort, satz] = l[nr % 4]; return { ort, satz }; },
  };
  return sz;
}
/** Bambus-Boutique von innen: Anprobieren und Kaufen übernimmt die gewohnte Ankleide. */
export function baueBambus(welt) {
  let zeit = 0; return { name: 'bambus', eigen: true, betritt() { welt.bambus.zeige(); }, verlasse() {}, tick(dt) { zeit += dt; }, male(dt) { male('bambus_innen'); if (!welt.bambus.offen) maleTeilchen(dt); }, ab() { return null; }, hinweis: () => null };
}
