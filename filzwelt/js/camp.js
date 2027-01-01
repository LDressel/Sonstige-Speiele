// Palmeninsel, Camp: frei aufbauen (bleibt gespeichert), abends Feuer, Marshmallows, Sternschnuppen, schlafen, Morgen.
import { ctx, male, lage, klang, sage, stand, speichere, B, H } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, mitFeder, klemme, zufall, glatt } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { malePuppe, maleWellen } from './boot.js';
import { CAMP } from '../daten/inseln.js';

const pre = 'camp_d_', ARTEN = Object.keys(CAMP), KISTE = [1475, 985], SCHILD = [104, 1000], MOND = [1190, 185], SONNE = [470, 205], HAKEN = [1475, 800], Y = [705, 1000], gross = y => .74 + .26 * (y - Y[0]) / (Y[1] - Y[0]);
const STERNE = Array.from({ length: 34 }, (_, i) => [(i * 0.618034 % 1) * 1900 - 150, 30 + (i * i * 0.3719 % 1) * 350, .35 + (i % 4) * .16, i]);
export function baueCamp(welt) {
  if (!Array.isArray(stand.camp?.m)) stand.camp = { m: [], p: {} }; stand.camp.p ||= {}; const m = stand.camp.m, federn = new Map(), feder = o => { if (!federn.has(o)) federn.set(o, new Feder(0, 160, 7)); return federn.get(o); };
  const START = { lewin: [560, 930], helena: [780, 960], lotte: [990, 930] }, leute = ['lewin', 'helena', 'lotte'].map(w => { const [x, y] = stand.camp.p[w] || START[w]; return { p: welt.puppen.find(p => p.wer === w), wer: w, x, y, sitz: null, marsh: null, ziel: null, weg: false }; });
  let zeit = 0, offen = false, regal = 0, zug = null, phase = 'tag', t = 0, dunkel = 0, feuer = false, flamme = 0, mond = 0; const schnuppen = [], f = { mond: new Feder(0, 160, 7), kiste: new Feder(0, 160, 7), schild: new Feder(0, 160, 7), haken: new Feder(1, 260, 12) };
  const von = a => m.filter(o => o.a === a), bereit = () => von('zelt').length > 0 && von('feuer').length > 0, abends = () => phase === 'abend', bild = o => o.a + '_' + (o.a === 'laterne' ? (dunkel > .3 ? 1 : 0) : CAMP[o.a].farben ? o.c || 0 : 0), fachX = i => 165 + i * 158.5;
  const auf = o => { if (o.sitz) { o.sitz = null; } }, geh = (l, x, y, da) => { auf(l); l.ziel = [x, y]; l.da = da; };
  /** Füße, Größe und Schnittlinie einer Puppe: frei, auf dem Baumstamm oder in der Hängematte. */
  const platz = l => { const o = l.sitz; if (!o) return { x: l.x, y: l.y, g: .56 * gross(l.y) }; const g = gross(o.y), [fu, sch] = CAMP[o.a].sitz, i = leute.filter(q => q.sitz === o).indexOf(l), n = leute.filter(q => q.sitz === o).length; return { x: o.x + (i - (n - 1) / 2) * 105 * g + (o.a === 'haengematte' ? Math.sin(zeit * 1.7) * 12 : 0), y: o.y + fu * g, g: .56 * g, schnitt: o.y + sch * g }; };
  const kasten = o => { const b = lage(pre + bild(o)), g = gross(o.y); return [o.x + b.x * g, o.y + b.y * g, b.w * g, b.h * g]; }, trifft = (o, x, y) => { const [a, b, w, h] = kasten(o), r = Math.max(0, (90 - Math.min(w, h)) / 2); if (o.a === 'lichterkette' || o.a === 'haengematte') return x > a && x < a + w && y > b - 5 && y < b + h * (o.a === 'lichterkette' ? .5 : 1); return x > a - r && x < a + w + r && y > b - r && y < b + h + r; };
  const oben = (x, y) => (abends() && ['feuer', 'zelt'].flatMap(von).find(o => trifft(o, x, y))) || [...m].sort((p, q) => (CAMP[q.a].flach ? 0 : q.y) - (CAMP[p.a].flach ? 0 : p.y)).find(o => trifft(o, x, y));
  function tagSatz() { if (bereit()) sage('camp_mond', true); }
  function abend() { if (!bereit()) { f.mond.v = 4; sage('camp_brauchen'); return 'mond_zu'; } phase = 'abend'; t = 0; f.mond.v = 6; klang.zauber(); schliesse(); sage('camp_abend'); return 'mond'; }
  function schlafen(z) { if (phase !== 'abend') return; phase = 'schlaf'; t = 0; feder(z).v = 3; sage('camp_nacht'); for (const [i, l] of leute.entries()) { l.marsh = null; geh(l, z.x + (i - 1) * 24, z.y + 4, () => { l.weg = true; klang.stoff(); }); } }
  function morgen() { phase = 'tag'; t = 0; feuer = false; klang.vogel(); klang.fanfare(); sage('camp_morgen'); const z = von('zelt')[0]; for (const [i, l] of leute.entries()) { l.weg = false; l.x = z ? z.x : 800; l.y = z ? z.y + 6 : 950; geh(l, ...START[l.wer]); l.p.froh = 4; } }
  const oeffneKiste = () => { offen = true; welt.leisteWeg(true); f.kiste.v = 4; klang.tuer(false); sage(stand.gesehen.campkiste ? 'camp_farbe' : 'camp_kiste'); stand.gesehen.campkiste = 1; }, schliesse = () => { if (!offen) return; offen = false; welt.leisteWeg(false); f.kiste.v = -3; klang.tuer(true); };
  /** Nächster Platz neben dem Feuer, an dem noch niemand steht oder hingeht. */
  const amFeuer = (l, u) => { const s = l.x < u.x ? -1 : 1, frei = x => x > 70 && x < 1400 && leute.every(q => q === l || q.weg || Math.abs((q.ziel ? q.ziel[0] : platz(q).x) - x) > 115); return [190, -190, 320, -320, 450, -450].map(d => u.x + d * s).find(frei) ?? klemme(u.x + 190 * s, 70, 1400); };
  /** Puppe zum Feuer schicken und ihr einen Marshmallow geben, ein zweiter Tipp isst ihn auf. */
  function marsh(l) {
    if (!l.marsh) { const u = von('feuer')[0], i = leute.indexOf(l), nah = Math.hypot(platz(l).x - u.x, platz(l).y - u.y) < 340 && Math.abs(platz(l).x - u.x) > 110; const los = () => { l.marsh = { t: 0 }; klang.plopp(); }; if (nah) los(); else { geh(l, amFeuer(l, u), klemme(u.y + [6, 10, -18][i], ...Y), los); } l.p.froh = 2; return 'marsh_' + l.wer; }
    if (l.marsh.t < 2.6) { klang.feuer(); return 'roestet'; } l.marsh = null; klang.mampf(); l.p.froh = 4; const q = platz(l); streue('herz', q.x, q.y - 230 * q.g / .56, 8); l.satt = (l.satt || 0) + 1; welt.getan('marsh'); if (leute.every(q => q.satt)) sage('camp_muede', true); return 'mampf_' + l.wer;
  }
  const sz = {
    name: 'camp', eigen: true, get mittendrin() { return offen || phase !== 'tag'; }, m, leute, orte: { KISTE, SCHILD, MOND, HAKEN }, fachX, get phase() { return phase; }, get offen() { return offen; }, get feuer() { return feuer; }, get dunkel() { return dunkel; }, platz,
    betritt() { const neu = !stand.gesehen.camp; stand.gesehen.camp = 1; sage(m.length ? (bereit() ? ['camp_kurz', 'camp_mond'] : 'camp_kurz') : 'camp_hallo'); if (neu) f.kiste.v = 6; },
    verlasse() { if (offen) welt.leisteWeg(false); speichere(); },
    tick(dt) {
      zeit += dt; t += dt; for (const k in f) f[k].tick(dt); federn.forEach(q => q.tick(dt)); regal += ((offen ? 1 : 0) - regal) * Math.min(1, dt * 9); dunkel += klemme((phase === 'abend' ? 1 : phase === 'schlaf' ? 1.3 : 0) - dunkel, -dt * .55, dt * .45); flamme += ((feuer ? 1 : 0) - flamme) * Math.min(1, dt * 4); mond += ((bereit() ? 1 : 0) - mond) * Math.min(1, dt * 3);
      for (const l of leute) {
        if (l.p !== welt.helena) l.p.tick(dt); if (l.marsh) { const v = l.marsh.t; l.marsh.t += dt; if (v < 2.6 && l.marsh.t >= 2.6) { klang.glitzer(); sage('camp_gold', true); } }
        if (l.ziel) { const dx = l.ziel[0] - l.x, dy = l.ziel[1] - l.y, d = Math.hypot(dx, dy), s = 380 * dt; if (d <= s) { [l.x, l.y] = l.ziel; l.ziel = null; const da = l.da; l.da = null; da?.(); } else { l.x += dx / d * s; l.y += dy / d * s; if (Math.floor(zeit * 5.5) !== Math.floor((zeit - dt) * 5.5)) klang.schritt(); } }
      }
      const brand = von('feuer')[0]; if (brand && zug?.o !== brand && phase !== 'schlaf') for (const l of leute) if (!l.ziel && !l.sitz && l !== zug?.l && Math.abs(l.x - brand.x) < 120 && Math.abs(l.y - brand.y) < 75) geh(l, amFeuer(l, brand), l.y);   // niemand steht im Feuer
      if (feuer && Math.random() < dt * 5) { const u = von('feuer')[0]; if (u) steige('funke', u.x + zufall(-20, 20), u.y - 110 * gross(u.y)); } if (feuer && Math.random() < dt * .35) klang.feuer();
      if (phase === 'abend' && dunkel > .8 && Math.random() < dt * .07) schnuppe(zufall(200, 1000), zufall(60, 220)); for (let i = schnuppen.length - 1; i >= 0; i--) if ((schnuppen[i].t += dt) > 1.1) schnuppen.splice(i, 1);
      if (phase === 'schlaf') { if (!sz.lied && leute.every(l => l.weg)) { sz.lied = 1; feuer = false; klang.lied(); t = 0; } if (sz.lied && Math.random() < dt * 1.2) { const z = von('zelt')[0]; steige('note', z.x, z.y - 230); } if (sz.lied && t > 12.5) { sz.lied = 0; morgen(); } }
    },
    male(dt) {
      const n = Math.min(1, dunkel);
      maleWellen(zeit, () => { ctx.globalAlpha = 1 - n; maleMittig('meer_d_sonne', SONNE[0], SONNE[1] + n * 260, 190, Math.sin(zeit * .5) * .06); ctx.globalAlpha = 1; for (const [x, y, g] of [[760, 130, 230], [1430, 250, 260]]) maleMittig('meer_d_wolke', x + Math.sin(zeit * .1 + y) * 50, y, g); }); male('camp_sand');
      for (const [x, y, d] of [[-45, 770, 1], [1660, 790, -1]]) { ctx.save(); ctx.translate(x, y); ctx.scale(d * .92, .92); ctx.rotate(Math.sin(zeit * .8 + x) * .008); male('strand_d_palme2'); ctx.restore(); }
      const l = [[SCHILD[1], () => { ctx.save(); ctx.translate(...SCHILD); mitFeder(0, 0, 0, f.schild.w * .1, () => male(pre + 'schild_strand')); ctx.restore(); }], [KISTE[1], () => { schatten(...KISTE, 100, .28); ctx.save(); ctx.translate(...KISTE); mitFeder(0, 0, f.kiste.w * .1 + (m.length ? 0 : Math.sin(zeit * 5) * .02), 0, () => male(pre + 'kiste')); ctx.restore(); }]];
      for (const o of m) if (o !== zug?.o) l.push([CAMP[o.a].flach ? o.y - 1000 : o.y, () => maleDing(o)]);
      for (const q of leute) if (!q.weg && q !== zug?.l && !q.sitz) l.push([q.y, () => malePerson(q)]);
      l.sort((a, b) => a[0] - b[0]).forEach(e => e[1]()); for (const q of leute) if (q.marsh) maleStock(q);
      if (n > .01) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = Math.min(1, dunkel * .85); ctx.fillStyle = phase === 'schlaf' ? '#4a4c8c' : '#6f6cae'; ctx.fillRect(-400, 0, B + 800, H); ctx.restore(); maleLichter(n); }
      if (n > .1) for (const [x, y, g, i] of STERNE) { ctx.save(); ctx.globalAlpha = n * (.65 + .35 * Math.sin(zeit * 2 + i)); ctx.translate(x, y); ctx.scale(g, g); male('zimmer_p_stern'); ctx.restore(); }
      if (mond > .02) { const p = phase === 'tag' ? 1 + Math.sin(zeit * 3) * .03 : 1; ctx.save(); ctx.globalAlpha = Math.min(1, mond); if (n > .1) { const q = ctx.createRadialGradient(...MOND, 40, ...MOND, 260); q.addColorStop(0, `rgba(255,240,190,${.45 * n})`); q.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = q; ctx.fillRect(MOND[0] - 260, 0, 520, 460); } maleMittig(pre + 'mond', MOND[0], MOND[1], 190 * p, f.mond.w * .15); ctx.restore(); }
      for (const s of schnuppen) { const e = s.t / 1.1, x = s.x + e * 520, y = s.y + e * 190; ctx.save(); ctx.globalAlpha = Math.sin(Math.min(1, e) * Math.PI); const q = ctx.createLinearGradient(x, y, x - 250, y - 92); q.addColorStop(0, 'rgba(255,246,205,.95)'); q.addColorStop(1, 'rgba(255,246,205,0)'); ctx.strokeStyle = q; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 250, y - 92); ctx.stroke(); ctx.translate(x, y); ctx.rotate(e * 5); ctx.scale(1.7, 1.7); male('zimmer_p_stern'); ctx.restore(); }
      maleTeilchen(dt); if (regal > .02) maleRegal();
      if (zug?.o && zug.los) maleDing(zug.o, 1.08); if (zug?.l && zug.los) malePerson(zug.l);
    },
    ab(x, y) {
      if (phase === 'schlaf') { schnuppe(klemme(x - 200, 100, 1000), klemme(y - 80, 50, 260)); return 'pst'; }
      if (offen) {
        if (Math.hypot(x - HAKEN[0], y - HAKEN[1]) < 85 || (Math.abs(x - KISTE[0]) < 105 && y > 850 && y < 1000)) { f.haken.v = -3; schliesse(); speichere(); tagSatz(); return 'fertig'; }
        if (y > 1005) { const i = Math.round((x - 165) / 158.5), a = ARTEN[i]; if (!a) return 'regal'; if (von(a).length >= CAMP[a].max) { klang.fluester(); sage('camp_voll'); return 'voll_' + a; } const o = { a, x, y: Y[1], c: CAMP[a].farben ? von(a).length % CAMP[a].farben : 0 }; zug = { o, neu: true, sx: x, sy: y, dx: 0, dy: 0 }; klang.stoff(); return 'nimm_' + a; }
      }
      if (Math.hypot(x - SCHILD[0], y - SCHILD[1] + 125) < 95) { f.schild.v = 4; klang.knopf(); welt.oeffne('palmeninsel'); return 'strand'; }
      if (!offen && Math.abs(x - KISTE[0]) < 110 && y > KISTE[1] - 215 && y < KISTE[1] + 20) { if (abends()) { f.kiste.v = 3; klang.klopf(); return 'kiste_zu'; } oeffneKiste(); return 'kiste'; }
      if (mond > .5 && Math.hypot(x - MOND[0], y - MOND[1]) < 115) { if (phase === 'tag') return abend(); f.mond.v = 5; klang.glitzer(); return 'mond'; }
      const l = [...leute].sort((a, b) => b.y - a.y).find(l => { const q = platz(l), k = q.g / .56; return !l.weg && Math.abs(x - q.x) < 75 * k && y > q.y - 285 * k && y < q.y + 8; }), o = oben(x, y);
      if (l && !(offen && o && o.y > l.y)) { zug = { l, sx: x, sy: y, dx: l.x - x, dy: l.y - y }; return l.wer; }
      if (o) { zug = { o, sx: x, sy: y, dx: o.x - x, dy: o.y - y }; return o.a; }
      if (y < 560) { if (abends()) { schnuppe(x - 60, y - 20); sage('camp_stern', true); return 'schnuppe'; } klang.glitzer(); streue('punkt', x, y, 4); return 'himmel'; }
      if (y > 660) { const h = leute[1]; h.marsh = null; geh(h, klemme(x, 60, 1540), klemme(y, ...Y)); streue('punkt', x, y, 3, { gross: .5 }); return 'sand'; } return null;
    },
    zieh(x, y) {
      if (!zug) return; if (!zug.los) { if (Math.hypot(x - zug.sx, y - zug.sy) < 20 || (zug.o && !offen)) return; zug.los = true; klang.stoff(); if (zug.l) { auf(zug.l); zug.l.marsh = null; zug.l.ziel = null; zug.dx = 0; zug.dy = 120; } if (zug.neu) zug.dy = 70; }
      const q = zug.o || zug.l; q.x = klemme(x + zug.dx, 40, 1560); q.y = zug.o ? y + zug.dy : klemme(y + zug.dy, ...Y); zug.finger = y;
    },
    los(x, y) {
      if (!zug) return; const z = zug; zug = null;
      if (z.l) { if (z.los) { klang.plumps(.4); z.l.p.froh = 2; stand.camp.p[z.l.wer] = [Math.round(z.l.x), Math.round(z.l.y)]; speichere(); return; } if (abends() && feuer) { marsh(z.l); return; } if (z.l.sitz) { const o = z.l.sitz; z.l.x = o.x; z.l.y = klemme(o.y + 26, ...Y); auf(z.l); klang.huepf(1); return; } z.l.p.huepf(480); z.l.p.froh = 2; klang.kichern(); streue('herz', z.l.x, z.l.y - 230, 5); return; }
      const o = z.o; if (z.neu) { if (!z.los) { o.x = klemme(400 + (m.length * 277) % 850, 200, 1300); o.y = klemme(800 + (m.length * 83) % 180, ...Y); } else if (z.finger > 1015) { klang.wusch(); return; } o.y = klemme(o.y, ...Y); o.x = Math.round(o.x); o.y = Math.round(o.y); m.push(o); feder(o).v = 5; klang.plumps(.6); streue('punkt', o.x, o.y, 6); speichere(); if (bereit() && !stand.gesehen.campmond) { stand.gesehen.campmond = 1; sage('camp_mond'); } return; }
      if (z.los) { if (z.finger > 1015) { m.splice(m.indexOf(o), 1); for (const l of leute) if (l.sitz === o) { l.x = klemme(o.x, 100, 1500); l.y = 960; l.sitz = null; } klang.wusch(); if (o.a === 'feuer') feuer = false; } else { o.x = Math.round(o.x); o.y = Math.round(klemme(o.y, ...Y)); feder(o).v = 5; klang.plumps(.6); streue('punkt', o.x, o.y, 5); } speichere(); return; }
      tippe(o);
    },
    hinweis(nr) {
      if (phase === 'schlaf') return null; if (offen) return nr % 2 && von('zelt').length ? { ort: [von('zelt')[0].x, von('zelt')[0].y - 90], satz: 'camp_farbe' } : { ort: [fachX(nr % 9), 1100], satz: 'camp_kiste' };
      if (abends()) { const u = von('feuer')[0], z = von('zelt')[0]; if (!feuer) return { ort: [u.x, u.y - 60], satz: 'camp_abend' }; return nr % 2 ? { ort: [z.x, z.y - 110], satz: 'camp_muede' } : { ort: [platz(leute[1]).x, platz(leute[1]).y - 150], satz: 'camp_marsh' }; }
      if (bereit()) return { ort: MOND, satz: 'camp_mond' }; return { ort: [KISTE[0], KISTE[1] - 90], satz: m.length ? 'camp_brauchen' : 'camp_hallo' };
    },
  };
  function schnuppe(x, y) { schnuppen.push({ x, y, t: 0 }); klang.glitzer(); }
  function tippe(o) {
    feder(o).v = 5; if (offen && CAMP[o.a].farben) { o.c = ((o.c || 0) + 1) % CAMP[o.a].farben; klang.stoff(); klang.glitzer(); streue('stern', o.x, o.y - 100, 6); speichere(); return; }
    if (CAMP[o.a].sitz && !offen) { const voll = leute.filter(l => l.sitz === o), n = o.a === 'stamm' ? 2 : 1; if (voll.length >= n) { for (const l of voll) { l.sitz = null; l.x = o.x + (voll.indexOf(l) - .5) * 90; l.y = klemme(o.y + 24, ...Y); } klang.huepf(1); return; } const l = leute.filter(l => !l.sitz && !l.ziel).sort((a, b) => Math.hypot(a.x - o.x, a.y - o.y) - Math.hypot(b.x - o.x, b.y - o.y))[0]; if (l) { l.marsh = null; geh(l, o.x, klemme(o.y - 6, ...Y), () => { l.sitz = o; l.p.froh = 3; klang.quietsch(); feder(o).v = 3; }); } return; }
    if (o.a === 'feuer') { if (!abends()) { klang.knack(); if (!offen) tagSatz(); return; } if (!feuer) { feuer = true; klang.feuer(); klang.zauber(); streue('funke', o.x, o.y - 80, 10); sage('camp_marsh'); } else klang.feuer(); return; }
    if (o.a === 'zelt') { if (abends()) { schlafen(o); return; } klang.stoff(); klang.kichern(); return; } if (CAMP[o.a].licht) { klang.klimper(); streue('stern', o.x, o.y - 140, 6); return; } klang[o.a === 'fahne' ? 'fluester' : 'stoff'](); streue('punkt', o.x, o.y - 60, 4);
  }
  function malePerson(l, y0 = 0) { const q = platz(l), g = !!l.ziel, b = g ? Math.abs(Math.sin(zeit * 11)) * 15 : 0; ctx.save(); if (q.schnitt) { ctx.beginPath(); ctx.rect(q.x - 300, q.schnitt - 700, 600, 700); ctx.clip(); } ctx.translate(q.x, q.y - b); ctx.rotate(g ? Math.sin(zeit * 11) * .05 : 0); malePuppe(l.p, 0, 0, q.g); ctx.restore(); }
  function maleDing(o, mal = 1) {
    const g = gross(klemme(o.y, ...Y)) * mal, w = feder(o).w, matte = o.a === 'haengematte', dr = matte ? 0 : o.a === 'fahne' ? w * .06 : w * .03; if (!CAMP[o.a].flach && o !== zug?.o) schatten(o.x, o.y, (o.a === 'zelt' ? 210 : o.a === 'lichterkette' || matte ? 30 : o.a === 'stamm' ? 150 : 90) * g, .26);
    const mal1 = n => { ctx.save(); ctx.translate(o.x, o.y); ctx.scale(g, g); mitFeder(0, 0, matte ? 0 : w * .07, dr, () => male(pre + n)); ctx.restore(); }, sitzer = leute.filter(l => l.sitz === o && !l.weg);
    mal1(bild(o)); if (sitzer.length) { sitzer.forEach(l => malePerson(l)); } if (matte) mal1('haengematte_v'); if (o.a === 'feuer' && flamme > .02) { const s = flamme * (1 + Math.sin(zeit * 13) * .05), q = 1 + Math.sin(zeit * 9 + 1) * .07; ctx.save(); ctx.translate(o.x, o.y - 14 * g); ctx.scale(g * s * q, g * s * (2 - q)); ctx.transform(1, 0, Math.sin(zeit * 6) * .06, 1, 0, 0); male(pre + 'flammen'); ctx.restore(); }
  }
  function maleStock(l) {
    const u = von('feuer')[0]; if (!u || l.ziel) return; const q = platz(l), k = q.g / .56, s = Math.sign(u.x - q.x) || 1, x0 = q.x + s * 40 * k, y0 = q.y - 112 * k, i = leute.indexOf(l), zx = u.x - s * (62 + i * 8), zy = u.y - (88 + i * 34) * gross(u.y), d = Math.hypot(zx - x0, zy - y0), e = Math.min(1, 260 / d), x1 = x0 + (zx - x0) * e, y1 = y0 + (zy - y0) * e + Math.sin(zeit * 2 + q.x) * 4, r = klemme(l.marsh.t / 2.6, 0, 1);
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#96693f'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.translate(x1, y1); ctx.rotate(Math.sin(zeit * 1.5) * .2 + s * .9); const g = .62 + (r >= 1 ? Math.sin(zeit * 6) * .06 : 0); ctx.scale(g, g); male(pre + 'marsh_0'); ctx.globalAlpha = r; male(pre + 'marsh_1'); ctx.restore();
  }
  function maleLichter(n) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const licht = (x, y, r, a, c = '255,176,92') => { const q = ctx.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .42})`); q.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = q; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
    for (const o of m) { const g = gross(o.y); if (o.a === 'feuer' && flamme > .02) licht(o.x, o.y - 90 * g, (520 + Math.sin(zeit * 9) * 18) * g, .48 * n * flamme); if (o.a === 'laterne') licht(o.x, o.y - 75 * g, 230 * g, .6 * n, '255,206,120'); if (o.a === 'lichterkette') for (let i = 0; i < 9; i++) { const q = -.84 + i * .21, x = o.x + q * 1.7 * 170 * g, y = o.y - (1.38 + .5 * q * q) * 170 * g; licht(x, y, 72 * g, (.5 + .2 * Math.sin(zeit * 3 + i * 2)) * n, ['255,205,110', '255,150,190', '130,225,225'][i % 3]); } }
    ctx.restore();
  }
  function maleRegal() {
    ctx.save(); ctx.translate(0, (1 - regal) * 220); papier(70, 1010, 1460, 178, 40);
    ARTEN.forEach((a, i) => { const n = von(a).length + (zug?.neu && zug.o.a === a ? 1 : 0), voll = n >= CAMP[a].max; ctx.save(); ctx.globalAlpha = voll ? .35 : 1; maleMittig(pre + a + '_0', fachX(i), 1098, 128); if (a === 'haengematte') { const b = lage(pre + 'haengematte_0'), s = 128 / Math.max(b.w, b.h); ctx.translate(fachX(i), 1098); ctx.scale(s, s); ctx.translate(-b.x - b.w / 2, -b.y - b.h / 2); male(pre + 'haengematte_v'); } ctx.restore(); });
    ctx.restore(); ctx.save(); ctx.globalAlpha = regal; ctx.translate(...HAKEN); const q = f.haken.w; ctx.scale(q, q); kreis(0, 0, 64, { an: true }); ctx.strokeStyle = '#5f9c6a'; ctx.lineWidth = 17; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-26, 2); ctx.lineTo(-7, 23); ctx.lineTo(28, -20); ctx.stroke(); ctx.restore();
  }
  return sz;
}
