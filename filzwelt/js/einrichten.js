// Helenas eigenes Zimmer: Möbel als Dinge im Raum und die Auswahl zum Einrichten (Regal unten, Bilder links)
import { ctx, male, lage, gibt, geladen, ladeBilder, PUNKTE, klang, sage, stand, speichere, sicht, aufLeinwand, behalteBild, B, H, WEIT, stille } from './kern.js';
import { Feder } from './figuren.js';
import { streue, klemme, zufall } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { maleSchild } from './kaufen.js';
import { MOEBEL, ALS, SCHEINPREIS } from '../daten/moebel.js';
import { heim, istHeim, istSchlosszimmer, regalIn } from './heim.js';

export const P0 = 'eigenes_d_', HOECHSTENS = 45; let lfd = 0;
const hab = n => !SCHEINPREIS[n] || stand.besitz.includes('m_' + n), bildVon = (n, z = 0) => gibt(P0 + n) ? P0 + n : P0 + n + '_' + z;
/** Ein aufgestelltes Möbelstück e = { n, x, y, d, g } als Ding für raum.js. */
export function baueMoebel(e, raum, nach) {
  const T = MOEBEL[e.n], P = PUNKTE.eigenes_punkte, ort = T.ort || 'boden', y0 = ort === 'boden' ? P.boden[1] : 700, basis = ALS[e.n] || e.n; let n = basis; while (nach[n]) n = basis + '#' + ++lfd;
  let zahl = 0; while (gibt(P0 + e.n + '_' + zahl)) zahl++; const bild = z => bildVon(e.n, z || 0);
  const o = { n, moebel: e, heim: raum.name, ort_: ort, id: raum.name + '/' + n, d: { ...T.d, flach: ort !== 'boden' }, zug: T.zug || null, l: lage(bild(0)), bild, zahl: Math.max(1, zahl), z: 0, y: y0, m0: (y0 - raum.hz) / (raum.fy - raum.hz), gross: e.g || 1, spiegel: e.d === -1, tipps: 0, f: new Feder(0, 190, 7), h: 0, vh: 0, strom: 0, weg: null, zugW: 0, zugZiel: 0, anker: [0, 0], fuss: [0, 0], inhalt: null, neu: null };
  setzeHin(o); return o;
}
/** Tiefe: Wand ganz hinten, dann Teppiche, sonst nach der Höhe auf dem Boden. */
export function setzeHin(o) { const e = o.moebel; o.neu = { x: e.x, y: e.y, tiefe: e.t ?? (o.ort_ === 'wand' ? 700 + (e.y / 1e4) : o.ort_ === 'decke' ? 702 : o.ort_ === 'teppich' ? 701 + e.y / 1e4 : e.y) }; }
const hat = o => MOEBEL[o.moebel.n].platte;
/** Ablagen auf Tischen, Kommoden und Regalbrettern. */
export const ablagen = (raum, ausser) => raum.dinge.filter(o => o.moebel && o !== ausser && !o.amFinger && hat(o) !== undefined).map(o => { const [x, y] = [o.neu.x, o.neu.y], k = raum.sachen.k(o); return { o, x0: x + o.l.x * k + 15, x1: x + (o.l.x + o.l.w) * k - 15, y: y + (o.l.y + o.l.h * hat(o)) * k, tiefe: o.neu.tiefe }; });
export function sichere(raum) { const h = heim(raum.name), meins = o => o?.moebel && o.heim === raum.name; h.m = raum.dinge.filter(meins).map(o => o.moebel); for (const p of raum.leute()) if (meins(p.hand) && !h.m.includes(p.hand.moebel)) h.m.push(p.hand.moebel); speichere(); }
export function merke(o, raum) { if (!o.neu) return; const e = o.moebel; e.x = Math.round(o.neu.x); e.y = Math.round(o.neu.y); if (o.ort_ === 'boden' && Math.abs(o.neu.tiefe - o.neu.y) > 1) e.t = o.neu.tiefe; else delete e.t; if (raum.name === o.heim) sichere(raum); }
/** Kleines Bild des Zimmers fürs Baumhaus in der Hausansicht. */
export function fotografiere(raum) {
  const w = 480, h = 360, s = w / B, c = aufLeinwand(w, h, () => { ctx.scale(s, s); raum.maleHinten(); raum.maleDinge([], true); }); stand.eigen.zimmer = { l: [B, H] }; behalteBild('zimmer', c, B, H); speichere();
}

export function baueEinrichten(welt, zu) {
  let auf = 0, zeit = 0, fach = 2, blatt = 0, wahl = null, zug = null, gesagt = {}; const druck = {}, feder = k => druck[k] ||= new Feder(1, 260, 14), raum = () => welt.szene, regal = () => regalIn(raum()?.name);
  const links = () => Math.max(84, (B - sicht.breite) / 2 + 84), rechts = () => Math.min(1516, (B + sicht.breite) / 2 - 84), SEITE = 7;
  const inhalt = () => regal()[Math.min(fach, regal().length - 1)][2], seiten = () => Math.ceil(inhalt().length / SEITE), seite = () => inhalt().slice(blatt * SEITE, blatt * SEITE + SEITE);
  const kasten = o => { const k = raum().sachen.k(o), [x, y] = raum().sachen.fuss(o), l = o.l, lx = o.spiegel ? -l.x - l.w : l.x; return [x + lx * k, y + l.y * k, l.w * k, l.h * k]; };
  const griffe = () => { if (!wahl || zug) return []; const [x, y, w] = kasten(wahl), m = klemme(x + w / 2 - welt.kamera, 330, 1330), oben = klemme(y - 66, 190, 860); return [['dreh', m - 118], ['gross', m], ['weg', m + 118]].map(([k, x]) => ({ k, x, y: oben, r: 50 })); };
  const orte = () => [...griffe(), ...regal().map((f, i) => ({ k: 'f' + i, fach: i, x: links(), y: 190 + i * 94, r: 45 })), ...seite().map((n, i) => ({ k: n, stueck: n, x: 262 + i * 152, y: 1098, r: 72 })), ...(seiten() > 1 ? [{ k: 'blatt', x: 262 + 7 * 152 - 18, y: 1098, r: 52 }] : []), { k: 'fertig', x: rechts() - 14, y: 1098, r: 70 }];
  const flaeche = n => n[1] === '_' && (n[0] === 'w' || n[0] === 'b');
  function bild(n, gross) { if (flaeche(n)) { const b = 'eigenes_t_' + n, l = lage(b), s = gross / l.w; ctx.save(); ctx.beginPath(); ctx.arc(0, 0, gross / 2 - 3, 0, 7); ctx.clip(); ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(b); ctx.restore(); return; } const b = gibt(P0 + n) ? P0 + n : bildVon(n), l = lage(b), s = gross * .8 / Math.max(l.w, l.h); ctx.save(); ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(b); ctx.restore(); }
  async function streiche(n) {
    const art = n[0], id = 'eigenes_' + n; klang.stoff(); if (!geladen(id)) await ladeBilder([id]); if (!istHeim(raum().name)) return; heim(raum().name)[art] = n.slice(2); speichere(); klang.glitzer(); for (let i = 0; i < 7; i++) streue('stern', welt.kamera + zufall(200, 1400), art === 'w' ? zufall(150, 650) : zufall(820, 960), 4);
  }
  function neu(n, x, y) { const r = raum(), T = MOEBEL[n], ort = T.ort || 'boden', e = { n, x, y, d: 1, g: 1 }; if (r.dinge.filter(o => o.moebel).length >= HOECHSTENS) { klang.huepf(.5); sage('eig_voll'); return null; } if (ort === 'decke') e.y = PUNKTE.eigenes_punkte.decke[1]; const o = baueMoebel(e, r, r.nach); r.nimmAuf(o); return o; }
  /** Gültiger Platz für ein Stück, je nach Wand, Decke oder Boden. */
  function platziere(o, x, y) {
    const e = o.moebel, r = raum(); delete e.t; const k = o.gross;
    if (o.ort_ === 'wand') { e.x = klemme(x, 60 - WEIT, 1540 + WEIT); e.y = klemme(y, 40 - o.l.y * k, 690 - (o.l.y + o.l.h) * k); } else if (o.ort_ === 'decke') { e.x = klemme(x, 90 - WEIT, 1510 + WEIT); e.y = PUNKTE.eigenes_punkte.decke[1]; } else if (o.ort_ === 'teppich') { e.x = klemme(x, 180 - WEIT, 1420 + WEIT); e.y = klemme(y, 850, 960); }
    else {
      e.x = klemme(x, 100 - WEIT, 1500 + WEIT); e.y = klemme(y, 795, 985); if (o.zug) { const kn = r.sachen.k(o), a = ablagen(r, o).filter(f => x > f.x0 && x < f.x1 && y > f.y - 200 && y < f.y + 60 + o.l.h * kn * .5).sort((a, b) => Math.abs(a.y - y) - Math.abs(b.y - y))[0]; if (a) { e.y = a.y; e.t = a.tiefe + .3; } }
    } setzeHin(o);
  }
  const mitfahrer = o => hat(o) === undefined ? [] : raum().dinge.filter(q => q !== o && q.neu && !q.halter && Math.abs(q.neu.tiefe - o.neu.tiefe - .3) < .05 && Math.abs(q.neu.x - o.neu.x) < o.l.w * raum().sachen.k(o) * .55).map(q => ({ q, dx: q.neu.x - o.neu.x, dy: q.neu.y - o.neu.y }));
  function lasse(o, mit = []) { const r = raum(); o.amFinger = false; o.f.v = 3; for (const m of mit) { m.q.neu = { x: o.neu.x + m.dx, y: o.neu.y + m.dy, tiefe: o.neu.tiefe + .3 }; if (m.q.moebel) merke(m.q, r); } klang.plumps(.4); const [x, y, w, h] = kasten(o); streue('stern', x + w / 2, o.ort_ === 'boden' ? y + h : y + h / 2, 8, { gross: .7 }); r.belege(); sichere(r); wahl = o; }
  function weg(o) { const r = raum(), [x, y, w, h] = kasten(o); klang.wusch(); streue('punkt', x + w / 2, y + h / 2, 10); r.gibAb(o); if (wahl === o) wahl = null; sichere(r); }
  function finde(x, y) { return raum().dinge.filter(o => o.moebel && !o.halter).filter(o => { const [a, b, w, h] = kasten(o), r = Math.max(4, (84 - Math.min(w, h)) / 2); return x > a - r && x < a + w + r && y > b - r && y < b + h + r; }).sort((a, b) => (b.neu.tiefe - a.neu.tiefe) + (Math.abs(b.neu.tiefe - a.neu.tiefe) < 90 ? (a.l.w * a.l.h - b.l.w * b.l.h) / 2e3 : 0))[0]; }
  return {
    an: false, get zieht() { return !!zug?.weit; }, get offen() { return auf > .02; }, orte, get wahl() { return wahl; }, get fach() { return fach; }, finde, kasten,
    zeige() { const S = istSchlosszimmer(raum().name); this.an = true; auf = .03; wahl = null; zug = null; fach = 2; blatt = 0; for (const p of raum().leute()) if (p.an) raum().stellen.loese(p); for (const k of raum().katzen) k.runter?.(); klang.fanfare(); sage(S && !stand.gesehen.schlosseinrichten ? ['eig_schloss', 'eig_ziehen'] : heim(raum().name).m.length ? 'eig_weiter' : ['eig_start', 'eig_ziehen']); if (S) stand.gesehen.schlosseinrichten = 1; zu(true); },
    schliesse() { if (!this.an) return; this.an = false; stille(); if (zug?.o) { if (zug.neu) raum().gibAb(zug.o); else zug.o.amFinger = false; } zug = null; wahl = null; if (raum().name === 'eigenes') fotografiere(raum()); zu(false); },
    tick(dt) { zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); for (const k in druck) druck[k].tick(dt); },
    male() {
      ctx.save(); ctx.globalAlpha = auf; const tief = (1 - auf) * 240, L = (B - sicht.breite) / 2;
      if (wahl && !zug) { const [x, y, w, h] = kasten(wahl), k = welt.kamera; ctx.save(); ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.setLineDash([16, 15]); ctx.lineDashOffset = -zeit * 24; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - k - 10, y - 10, w + 20, h + 20, 34) : ctx.rect(x - k - 10, y - 10, w + 20, h + 20); ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.translate(0, tief); papier(L + 14, 1008, sicht.breite - 28, 230, 60); ctx.restore();
      for (const o of orte()) {
        const s = feder(o.k).w, an = o.fach === fach || (o.stueck && flaeche(o.stueck) && heim(raum().name)[o.stueck[0]] === o.stueck.slice(2)); ctx.save(); ctx.translate(o.x, o.y + (o.stueck || o.k === 'blatt' || o.k === 'fertig' ? tief : 0)); ctx.scale(s, s); kreis(0, 0, o.r, { an });
        if (o.fach !== undefined) { bild(regal()[o.fach][1], 80); if (regal()[o.fach][0] === 'schatz') ctx.drawImage(welt.schein, 6, 6, 46, 46); } else if (o.stueck) { if (!(zug?.n === o.stueck && zug.o)) bild(o.stueck, 128); if (!hab(o.stueck)) maleSchild(welt, 0, -o.r + 4, SCHEINPREIS[o.stueck], .82, true); }
        else if (o.k === 'fertig') { const e = lage('zimmer_p_herz'), q = 80 / e.w * (1 + Math.sin(zeit * 3) * .05); ctx.scale(q, q); ctx.translate(-e.x - e.w / 2, -e.y - e.h / 2); male('zimmer_p_herz'); }
        else zeichen(o.k); ctx.restore();
      } ctx.restore();
    },
    ab(x, y) {
      const o = orte().find(o => Math.hypot(x - o.x, y - o.y) < o.r + 7); if (o) {
        feder(o.k).v = -5; if (o.fach !== undefined) { fach = o.fach; blatt = 0; wahl = null; klang.punkt(o.fach); const s = 'eig_' + regal()[fach][0]; if (!gesagt[s]) { gesagt[s] = 1; sage(s); } return s; }
        if (o.k === 'blatt') { blatt = (blatt + 1) % seiten(); klang.papier(); return 'blatt'; } if (o.k === 'fertig') { klang.fanfare(); this.schliesse(); for (const p of raum().leute()) { p.froh = 3; p.huepf(480); } streue('herz', 800, 500, 22, { v: 420 }); sage('eig_fertig_' + (1 + Math.floor(Math.random() * 2))); return 'fertig'; }
        if (o.stueck && !hab(o.stueck)) { const n = o.stueck; welt.kaufe({ preis: SCHEINPREIS[n], schein: true, satz: [], bild() { ctx.translate(0, -80); bild(n, 420); }, kauf() { stand.besitz.push('m_' + n); speichere(); sage('gekauft'); } }); return 'kauf_' + n; }
        if (o.stueck) { klang.huepf(.8); zug = { n: o.stueck, x0: x, y0: y, neu: true }; return 'nimm_' + o.stueck; }
        if (o.k === 'dreh') { wahl.spiegel = !wahl.spiegel; wahl.moebel.d = wahl.spiegel ? -1 : 1; wahl.f.v = 3; klang.wusch(); } else if (o.k === 'gross') { const g = wahl.moebel.g || 1; wahl.moebel.g = wahl.gross = g > 1.1 ? .75 : g < .9 ? 1 : 1.3; wahl.f.v = 4; klang.huepf(wahl.gross); const w = wahl; platziere(w, w.neu.x, w.neu.y); } else if (o.k === 'weg') { weg(wahl); return 'weg'; }
        sichere(raum()); return o.k;
      }
      if (y > 1005) return 'regal'; const m = finde(x + welt.kamera, y); if (!m) { wahl = null; return null; } wahl = m; klang.punkt(2); zug = { o: m, n: m.moebel.n, x0: x, y0: y, dx: m.neu.x - x - welt.kamera, dy: m.neu.y - y, mit: mitfahrer(m), alt: { ...m.neu } }; return 'greif_' + m.moebel.n;
    },
    zieh(x, y) {
      if (!zug || flaeche(zug.n) && zug.neu) return; const wx = x + welt.kamera; if (!zug.weit) { if (Math.hypot(x - zug.x0, y - zug.y0) < 20) return; zug.weit = true; if (zug.neu) { zug.o = neu(zug.n, wx, y); if (!zug.o) { zug = null; return; } const o = zug.o; zug.dx = 0; zug.dy = -(o.l.y + o.l.h / 2) * .9; zug.mit = []; } zug.o.amFinger = true; klang.huepf(.8); }
      const o = zug.o, zx = wx + zug.dx, zy = y + zug.dy; if (o.ort_ === 'boden' || o.ort_ === 'teppich') { platziere(o, zx, zy); if (y > 1000) o.neu.y = zy; } else { platziere(o, zx, zy); if (y > 1000) o.neu.y = y + zug.dy; }
      for (const m of zug.mit) m.q.neu = { x: o.neu.x + m.dx, y: o.neu.y + m.dy, tiefe: o.neu.tiefe + .3 };
    },
    los(x, y) {
      const z = zug; zug = null; if (!z) return null; if (z.neu && flaeche(z.n)) { streiche(z.n); return z.n; }
      if (!z.weit) { if (!z.neu) return 'wahl'; const T = MOEBEL[z.n], ort = T.ort || 'boden', o = neu(z.n, welt.kamera + zufall(420, 1180), ort === 'wand' ? 380 : ort === 'teppich' ? 905 : zufall(870, 960)); if (!o) return null; platziere(o, o.moebel.x, o.moebel.y); lasse(o); return 'stell_' + z.n; }
      if (y > 1012) { for (const m of z.mit) raum().sachen.lege(m.q, m.q.neu.x, 900); weg(z.o); return 'weg'; } platziere(z.o, x + welt.kamera + z.dx, y + z.dy); lasse(z.o, z.mit); if (z.neu && !gesagt.lob) { gesagt.lob = 1; sage('eig_lob'); } return 'stell_' + z.n;
    },
    hinweis(nr) { const o = orte(), m = raum().dinge.some(q => q.moebel); if (m && nr % 2) { const f = o.find(o => o.k === 'fertig'); return { ort: [f.x, f.y], satz: 'eig_fertig_tipp' }; } const s = o.find(o => o.stueck); return { ort: [s.x, s.y], satz: 'eig_ziehen' }; },
  };
  function zeichen(k) {
    ctx.strokeStyle = '#d9697c'; ctx.lineWidth = 10; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath();
    if (k === 'blatt') { ctx.moveTo(-9, -20); ctx.lineTo(12, 0); ctx.lineTo(-9, 20); } else if (k === 'dreh') { ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.moveTo(-13, -12); ctx.lineTo(-25, 0); ctx.lineTo(-13, 12); ctx.moveTo(13, -12); ctx.lineTo(25, 0); ctx.lineTo(13, 12); }
    else if (k === 'gross') { ctx.moveTo(-19, 19); ctx.lineTo(19, -19); ctx.moveTo(3, -20); ctx.lineTo(20, -20); ctx.lineTo(20, -3); ctx.moveTo(-3, 20); ctx.lineTo(-20, 20); ctx.lineTo(-20, 3); } else { ctx.moveTo(-20, -11); ctx.lineTo(-15, 22); ctx.lineTo(15, 22); ctx.lineTo(20, -11); ctx.moveTo(-26, -13); ctx.lineTo(26, -13); ctx.moveTo(-8, -23); ctx.lineTo(8, -23); } ctx.stroke();
  }
}
