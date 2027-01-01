// Sachen ziehen, ablegen, kombinieren und den Figuren in die Hand geben. Arbeitet für jedes Zimmer gleich.
import { imRaum, ctx, male, lage, gibt, klang, sage, stand, speichere, spricht, XL, XR } from './kern.js';
import { Feder, schatten, BISS0, BISS } from './figuren.js';
import { streue, steige, klemme, zufall } from './effekte.js';
import { macheGeraete, verzaubere } from './geraete.js';
import { merke, setzeHin } from './einrichten.js';
import { SACHEN, QUELLEN, LOSES, KOMBI, TUN } from '../daten/sachen.js';

let lfd = 0;
/** Selbst Gemachtes: Torte oder Eis als Ding, das man überall hin mitnehmen kann. */
export function baueEigenes(art) {
  const b = 'eigen_' + art, e = stand.eigen[art]; return { n: art, id: 'eigen/' + art, frei: true, eigen: art, d: { art: 'huepf', klang: 'huepf', p: 'herz' }, zug: LOSES[art], z: 0, zahl: 1, bild: () => b, l: lage(b), y: 930, m0: 1, gross: art === 'torte' ? .62 + .38 * e.n / 8 : 1, tipps: 0, f: new Feder(0, 190, 7), h: 0, vh: 0, strom: 0, zugZiel: 0, zugW: 0, anker: [0, 0], fuss: [0, 0], neu: e.p ? { x: e.p[0], y: e.p[1], tiefe: e.p[2] } : { x: 800, y: 960, tiefe: 960 }, inhalt: null };
}
/** raum: { name, dinge, nach, gast, katzen, hz, fy, auf:[[x,y,tiefe,name]] } */
export function macheSachen(raum, welt) {
  const { name, dinge, nach, hz, fy } = raum, mz = t => (t - hz) / (fy - hz), merk = () => stand.zimmer[name] ||= {}, zug = SACHEN[name] || {}, quellen = QUELLEN[name] || {}, giess = [], timer = new Set();
  const spaeter = (s, f) => { const t = imRaum(() => { timer.delete(t); f(); }, s * 1000); timer.add(t); };
  const flaechen = []; for (const o of dinge) { if (!raum.steht.has(o.n)) continue; const [x, y] = o.fuss; let best = null; for (const s of dinge) if (s !== o && !raum.steht.has(s.n) && !s.d.haengt && s.d.art !== 'pendel' && x > s.l.x && x < s.l.x + s.l.w && y > s.l.y - 12 && y < s.l.y + s.l.h && (!best || s.l.w * s.l.h < best.l.w * best.l.h)) best = s; if (best) flaechen.push({ x0: best.l.x + 18, x1: best.l.x + best.l.w - 18, y, tiefe: o.y }); }
  for (const o of dinge) {                                                       // Lage von letztem Mal
    o.m0 = mz(o.y); if (!o.moebel) o.zug = zug[o.n] || null; const g = stand.zimmer[name]?.[o.n]; if (o.zug && g) { if (g.p) o.neu = { x: g.p[0], y: g.p[1], tiefe: g.p[2] }; o.inhalt = g.i || null; o.gross = g.g || 1; }
    for (const p of welt.puppen) if (p.hand?.id === name + '/' + o.n) o.weg2 = true;                             // liegt gerade in einer Hand aus diesem Zimmer
  }
  for (let i = dinge.length - 1; i >= 0; i--) if (dinge[i].weg2) dinge.splice(i, 1);
  for (const p of welt.puppen) if (p.hand) { if (p !== welt.helena && !raum.gaeste.includes(p)) p.hand = null; else { dinge.push(p.hand); p.hand.gastDing = !(p.hand.moebel && name === p.hand.heim); if (!p.hand.gastDing) raum.nach[p.hand.n] = p.hand; } }
  const behalte = o => { if (o.moebel) { if (name === o.heim && o.neu && !o.halter) merke(o, raum); return; } if (o.eigen) { const e = stand.eigen[o.eigen]; if (e && o.neu && !o.halter) { e.o = name; e.p = [Math.round(o.neu.x), Math.round(o.neu.y), Math.round(o.neu.tiefe)]; speichere(); } return; } if (o.frei || o.gastDing || !o.zug) return; const e = merk()[o.n] = {}; if (o.neu) e.p = [Math.round(o.neu.x), Math.round(o.neu.y), Math.round(o.neu.tiefe)]; if (o.inhalt) e.i = o.inhalt; if (o.gross !== 1) e.g = o.gross; speichere(); };
  const tiefe = o => o.neu ? o.neu.tiefe : o.y, k = o => o.gross * (o.neu ? mz(o.neu.tiefe) / o.m0 : 1), fuss = o => o.neu ? [o.neu.x, o.neu.y] : o.anker;
  const mitte = o => { const [x, y] = fuss(o), s = k(o); return [x + (o.l.x + o.l.w / 2 - o.anker[0]) * s * (o.spiegel ? -1 : 1), y + (o.l.y + o.l.h / 2 - o.anker[1]) * s]; };
  function neuesDing(n, x, y, b = (gibt('sachen_d_' + n) ? 'sachen_d_' : 'einhorn_l_') + n) {                                                  // etwas Loses, z. B. ein Keks aus der Dose
    const alt = dinge.filter(o => o.frei && !o.eigen && !o.halter); if (alt.length > 13) dinge.splice(dinge.indexOf(alt[0]), 1);
    const o = { n, id: 'frei/' + ++lfd, frei: true, d: { art: 'huepf', klang: 'huepf', p: 'herz' }, zug: LOSES[n], z: 0, zahl: 1, bild: () => b, l: lage(b), y: fy, m0: 1, gross: 1, tipps: 0, f: new Feder(0, 190, 7), h: 0, vh: 0, strom: 0, zugZiel: 0, zugW: 0, anker: [0, 0], fuss: [0, 0], neu: { x, y, tiefe: 880 }, inhalt: null };
    raum.ausstatten(o); dinge.push(o); return o;
  }
  const entferne = o => { const i = dinge.indexOf(o); if (i >= 0) dinge.splice(i, 1); if (o.halter) { o.halter.hand = null; o.halter = null; } };
  /** Verbraucht: Loses verschwindet, Zimmersachen gehen an ihren Platz zurück. */
  for (const art in stand.eigen) if (stand.eigen[art].o === name && !welt.puppen.some(p => p.hand?.eigen === art)) { const o = baueEigenes(art); raum.ausstatten(o); dinge.push(o); }
  const weg = o => { if (o.eigen) delete stand.eigen[o.eigen]; if (o.frei) return entferne(o); if (o.gastDing) return entferne(o); if (o.halter) { o.halter.hand = null; o.halter = null; } if (o.moebel) setzeHin(o); else o.neu = null; o.inhalt = null; o.f.v = 2; behalte(o); };
  function lege(o, x, y) {                                                       // y = Fuß
    let z = null; for (const f of raum.ablagen ? raum.ablagen(o) : flaechen) if (x > f.x0 && x < f.x1 && y <= f.y + 80 + o.l.h * k(o) * .5 && y < 862 && (!z || f.y < z.y)) z = f;
    const ziel = z ? { x, y: z.y, tiefe: z.tiefe + .3 } : { x: klemme(x, XL - 100, XR + 100), y: klemme(y, 878, 1012), tiefe: 0 }; if (!z) ziel.tiefe = ziel.y; o.neu = ziel; o.h = Math.max(0, ziel.y - y) + 1; o.vh = 0; o.faellt = true; behalte(o);
  }
  /** Passt a auf b? */
  const kombi = (a, b) => geraete.nimmt(a, b) ? { tu: 'geraet', a: [], b: [] } : KOMBI.find(q => (q.a === '*' ? a.frei && !a.eigen && a.n !== 'foto' : q.a.includes(a.n)) && a.auf !== b && !(q.tu === 'stapeln' && dinge.some(o => o.auf === b)) && (q.b === '*' ? b !== a : q.b.includes(b.n)) && !(q.tu === 'leeren' && !a.inhalt) && !(q.tu === 'fuellen' && a.inhalt) && !(q.voll && !b.inhalt));
  const satz = (s, leise) => s && sage(s, leise);
  /** Der Satz zu dem, was wirklich zusammenkommt: Becher statt Tasse, Baum statt Blume, Tee gießt keine Blumen. */
  const wort = (s, a, b) => s === 'k_blume' ? (a.inhalt !== 'wasser' ? null : /^baum/.test(b.n) ? 'k_baum' : b.n.startsWith('pflanze') ? 'k_pflanze' : s) : s === 'k_tunken' && b.inhalt === 'wasser' ? null : { k_tee: 'k_tee_becher', k_wasser: 'k_wasser_becher' }[s] && (a.n === 'becher' || b.n === 'becher') ? s + '_becher' : s;
  function verbinde(a, b, q, start) {
    if (q.tu === 'geraet') { geraete.rein(a, b); weg(a); return; } const text = wort(q.satz, a, b);
    const [bx, by] = mitte(b), heim = () => { if (start && (start.neu || !a.moebel)) { a.neu = start.neu; a.h = 0; a.faellt = false; } else if (a.neu) lege(a, a.neu.x, a.neu.y); behalte(a); a.f.v = 2; }; b.f.v = 2.2; raum.freude(1.6);
    if (q.tu === 'giessen') { giess.push({ a, b, t: 0, da() { b.inhalt = q.inhalt; behalte(b); heim(); klang.glitzer(); satz(text); } }); klang.wasser(); return; }
    if (q.tu === 'fuellen') { klang.wasser(); a.inhalt = q.inhalt; for (let i = 0; i < 8; i++) steige('tropfen', bx + zufall(-20, 20), by - 20); heim(); behalte(a); satz(text); return; }
    if (q.tu === 'leeren') { klang[q.klang || 'wasser'](); for (let i = 0; i < 12; i++) steige(q.teil || 'tropfen', bx + zufall(-30, 30), by - 40); a.inhalt = null; heim(); if (!q.klang) { b.gross = Math.min(1.36, b.gross + .12); behalte(b); spaeter(.6, () => { klang.blume(); streue('herz', bx, by - 40, 8); }); } satz(text); return; }
    if (q.tu === 'zauber') { klang.zauber(); streue('stern', bx, by, 16, { v: 260 }); b.f.v = 5; b.gross = b.gross >= 1.3 ? .7 : b.gross < 1 ? 1 : 1.4; behalte(b); if (b.d.art === 'huepf') b.vh = 520; else if (b.d.art === 'schalter') b.z = (b.z + 1) % b.zahl; heim(); satz(text, true); return; }
    if (q.tu === 'stapeln') { a.auf = b; a.neu = { x: bx + zufall(-5, 5), y: fuss(b)[1] - b.l.h * k(b) * .8, tiefe: tiefe(b) + .1 }; a.h = 0; a.faellt = false; a.f.v = 2; klang.klopf(); let n = 1, u = b; while ((u = u.auf)) n++; streue('stern', bx, a.neu.y - 60, 4 + n * 2); if (n > 1) { sage('turm', true); raum.freude(1 + n * .4); } return; }
    if (q.tu === 'belegen') { b.inhalt = a.n; weg(a); klang.plumps(.3); streue('stern', bx, by - 20, 7); satz(text); return; }
    if (q.tu === 'blasen') { klang.blubb(); raum.spielzeug.puste(bx, by - b.l.h * .4, 12); a.f.v = 3; lege(a, bx + 130, 960); satz('tu_pusten', true); return; }
    if (q.tu === 'doppeln') { klang.zauber(); streue('stern', bx, by, 18, { v: 260 }); lege(a, bx - 130, 960); a.h = 60; const c = neuesDing(a.n, bx, by, a.bild()); if (a.farbe) c.farbe = a.farbe; if (a.trank) c.trank = a.trank; c.inhalt = a.inhalt; lege(c, bx - 260, 985); c.h = 120; satz(text); return; }
    klang[q.klang || 'plumps'](q.klang === 'taste' ? Math.floor(Math.random() * 8) : .5); streue(['punkt', 'stern', 'herz'].includes(q.teil) ? q.teil : 'stern', bx, by - 30, 7); if (q.teil && !['punkt', 'stern', 'herz'].includes(q.teil)) for (let i = 0; i < 12; i++) spaeter(i * .12, () => steige(q.teil, bx + zufall(-40, 40), by - 40));
    if (q.tu === 'rein') { weg(a); if (q.wieder) spaeter(1.3, () => { klang.ring(); const t = neuesDing(q.wieder, bx, by); lege(t, bx + 90, by - 60); }); if (q.futter) spaeter(.5, () => locke(b)); }
    else if (q.tu === 'auf') { b.inhalt = q.inhalt; weg(a); } else if (q.tu === 'drauf') { a.neu = { x: bx + zufall(-14, 14), y: b.neu ? b.neu.y - b.l.h * k(b) * .4 : b.l.y + b.l.h * .55, tiefe: tiefe(b) - .2 }; a.h = 0; }
    else { a.f.v = 3; if (q.heim) heim(); else lege(a, bx + 90, by); if (q.klang === 'lied') raum.freude(4); } satz(text);
  }
  /** Eine Katze kommt und frisst, was auf dem Boden liegt. */
  function zumFutter(o) { const c = raum.katzen.filter(c => !c.fest && !c.getragen && c.spring).sort((a, b) => Math.abs(a.x - o.neu?.x) - Math.abs(b.x - o.neu?.x))[0]; if (!c || !o.neu || o.halter || o.amFinger) return; c.schlaf = 0; c.wolle = null; c.spring(klemme(o.neu.x + (c.x > o.neu.x ? 70 : -70), XL, XR), klemme(o.neu.y - 3, 880, 1000), () => { if (!dinge.includes(o) || o.halter || o.amFinger) return; klang.mampf(); streue('herz', c.x, c.y - 150, 6); c.zu = 2; weg(o); }); }
  function locke(napf) { const c = raum.katzen.find(c => !c.fest); if (!c || !c.spring) return; const [x, y] = fuss(napf); c.schlaf = 0; c.wolle = null; c.spring(klemme(x + (c.x > x ? 110 : -110), XL, XR), klemme(y, 880, 1000), () => { klang.mampf(); streue('herz', c.x, c.y - 150, 6); c.zu = 2; }); }
  /** Einer Puppe oder Katze geben. */
  function gib(o, wer) {
    const z = o.zug || {}; if (wer.wer in { helena: 1, lewin: 1, lotte: 1 }) {
      if (wer.hand && wer.hand !== o) { const alt = wer.hand; alt.halter = null; wer.hand = null; if (alt.gastDing && !alt.frei) entferne(alt); else lege(alt, wer.x + 120, wer.y - 60); }
      o.id ||= name + '/' + o.n; o.halter = wer; wer.hand = o; o.neu = null; wer.ziel = null; wer.wende('vorn'); wer.f.stauch.v = 2; klang.glitzer(); wer.froh = 1.2; if (!o.frei) { o.inhalt ||= null; } spaeter(.55, () => { if (wer.hand === o) benutze(wer); }); return;
    }
    if (o.n === 'haarbuerste') { const alt = o.gastDing ? null : o; wer.schlaf = 0; wer.streicheln(); klang.schnurren(); for (let i = 0; i < 5; i++) spaeter(i * .25, () => { klang.stoff(); streue('stern', wer.x + zufall(-50, 50), wer.y - zufall(60, 190), 3, { gross: .5 }); }); streue('herz', wer.x, wer.y - 170, 8); satz('katze_buerste'); alt ? weg(o) : lege(o, wer.x + 140, wer.y); return; }
    if (z.iss) { o.neu = { x: wer.x + 60, y: wer.y + 2, tiefe: (wer.tiefe ?? wer.y) + 1 }; wer.schlaf = 0; klang.mampf(); streue('punkt', wer.x + 40, wer.y - 60, 6, { gross: .5 }); wer.streicheln(); spaeter(.7, () => { weg(o); streue('herz', wer.x, wer.y - 170, 8); klang.schnurren(); satz('katze_mag'); }); return; }
    lege(o, wer.x + (wer.x > 800 ? -150 : 150), wer.y); if (o.inhalt === 'milch') { o.inhalt = null; klang.schnurren(); wer.streicheln(); satz('katze_mag'); behalte(o); return; } klang.miau(); wer.schlaf = 0; o.vh = 420; if (wer.fest) wer.streicheln(); else { const x = o.neu.x + (o.neu.x > wer.x ? -70 : 70); wer.spring(klemme(x, XL, XR), wer.y, () => { o.vh = 380; klang.huepf(.6); streue('herz', wer.x, wer.y - 150, 5); }); }
  }
  /** Die Puppe tut etwas mit dem, was sie in der Hand hat. */
  function benutze(p) {
    const o = p.hand, z = o?.zug; if (!z || p.tut) return false;
    if (z.iss) { p.tut = { art: 'essen', t: 0, n: 0, von: z.iss }; return true; }
    if (z.trink) { if (o.inhalt) { p.tut = { art: 'trinken', t: 0, n: 0, von: 3 }; return true; } if (!spricht()) sage(o.n === 'becher' ? 'becher_leer' : 'tasse_leer', true); p.tut = { art: 'zeigen', t: 0, dauer: 1.3 }; klang.klimper(); return true; }
    if (z.tut === 'pusten') raum.spielzeug?.puste(p.x + 120 * p.mass, p.kopf[1] + 60, 9); if (z.tut === 'spielen') raum.freude(3);
    const [kl, teil, dauer, s] = TUN[z.tut || 'winken']; p.tut = { art: z.tut || 'winken', t: 0, dauer, teil }; klang[kl](); p.froh = dauer; satz(s, true); if (z.tut === 'winken' || z.tut === 'musik') p.huepf(420); return true;
  }
  raum.benutze = benutze; const geraete = macheGeraete(raum, welt, { mitte: o => mitte(o), neuesDing, lege });
  return {
    /** Antippen von Losem. Aus der Torte springt ein Stück. */
    antippen(o) {
      if (o.n === 'baustein' || o.n === 'baustein2' || o.n === 'baustein3') { const oben = dinge.filter(q => { let u = q; while ((u = u.auf)) if (u === o) return true; return false; }); if (!oben.length) return false; klang.plumps(1); raum.freude(2); for (const q of oben) { q.auf = null; const x = q.neu.x + zufall(-190, 190), h = 985 - q.neu.y; lege(q, x, zufall(940, 1000)); q.h = Math.max(30, h); q.vh = zufall(0, 260); } o.f.v = 3; return true; }
      if (o.n === 'drache') { o.f.v = 3; o.vh = 380; klang.feuer(); for (let i = 0; i < 9; i++) spaeter(i * .06, () => { const [x, y] = mitte(o); steige('funke', x - 50, y - 30); }); return true; }
      if (o.eigen !== 'torte') return false; const e = stand.eigen.torte, [x, y] = fuss(o); if (!e) return false; e.n--; o.f.v = 3; o.gross = .62 + .38 * e.n / 8; klang.stoff(); const s = neuesDing('stueck', x, y - 40, e.stueck && stand.eigen.stueck ? 'eigen_stueck' : undefined), r = x > XR - 220 ? -1 : 1; lege(s, x + r * 190, Math.max(y - 60, 850)); streue('punkt', x, y - 90, 6, { gross: .4 }); welt.helena.froh = 1.5; if (!stand.gesehen.stueck) { stand.gesehen.stueck = 1; sage('torte_stueck'); }
      if (e.n <= 0) { weg(o); streue('stern', x, y - 80, 12); } speichere(); return true;
    },
    geraete, flaechen, neuesDing, weg, zumFutter, gib, verbinde, kombi, mitte, tiefe, k, fuss, benutze, lege,
    /** Beginnt das Ziehen. Liefert null, wenn dort nichts Bewegliches ist. */
    greif(o, x, y) {
      let neu = null; const start = { neu: o.neu && { ...o.neu } }, q = !o.frei && quellen[o.n]; if (!o.zug && !q) return null; const zx = x, zy = y; let bewegt = false, ding = q ? null : o;
      return {
        get bewegt() { return bewegt; }, get ding() { return ding; },
        zieh(x, y) {
          if (!bewegt) { if (Math.hypot(x - zx, y - zy) < 26) return; bewegt = true; if (q) { { const i = o.quelle = ((o.quelle ?? Math.floor(Math.random() * q.length)) + 1) % q.length; ding = neuesDing(q[i], x, y); } o.f.v = 2; neu = true; } if (ding.halter) { ding.halter.hand = null; ding.halter.tut = null; ding.halter = null; } klang.huepf(.8); ding.amFinger = true; ding.auf = null; stand.gesehen.ziehen = 1; }
          ding.h = 0; ding.vh = 0; ding.faellt = false; const s = ding.gross * mz(930) / ding.m0; ding.neu = { x: klemme(x, XL - 330, XR + 330) - (ding.l.x + ding.l.w / 2 - ding.anker[0]) * s, y: y - 18 - (ding.l.y + ding.l.h / 2 - ding.anker[1]) * s, tiefe: 930 };
          raum.einhorn?.streich(ding, x, y); if (Math.random() < .12) steige('stern', x, y); for (const p of [welt.helena, ...raum.gaeste]) if (p && Math.abs(x - p.x) < 160 && y > p.y - 540 * p.mass) p.froh = Math.max(p.froh, .3);
        },
        los(x, y) {
          if (!bewegt) return false; ding.amFinger = false; if (raum.einhorn?.nimm(ding, x, y)) return 'einhorn'; const [mx, my] = mitte(ding), trifft = (b, r) => b !== ding && !b.halter && raum.imKasten(b, mx, my, r);
          let best = null, wert = 9e9; for (const b of dinge) if (trifft(b, 24)) { const q = kombi(ding, b); if (!q) continue; const w = b.l.w * b.l.h * (q.b === '*' ? 1.5 : 1); if (w < wert) { wert = w; best = [b, q]; } }
          const wer = [welt.helena, ...raum.gaeste, ...raum.katzen].filter(p => p && p.trifft(mx, my)).sort((a, b) => (b.tiefe ?? b.y) - (a.tiefe ?? a.y))[0];
          if (best && !(wer && best[1].b === '*')) { verbinde(ding, best[0], best[1], neu || ding.gastDing ? null : start); return best[0].n; }
          if (wer) { gib(ding, wer); return wer.wer; } lege(ding, ding.neu.x, ding.neu.y); return ding.n;
        },
      };
    },
    tick(dt) {
      for (const g of [...giess]) { g.t += dt; const [bx, by] = mitte(g.b), s = g.a.gross * mz(tiefe(g.b)) / g.a.m0; g.a.kipp = -.85 * Math.min(1, g.t * 3, (1.7 - g.t) * 4); g.a.neu = { x: bx + g.a.l.w * s * .62, y: by - g.b.l.h * k(g.b) * .55 - 12, tiefe: tiefe(g.b) + .5 }; if (g.t > .3 && g.t < 1.45) steige('tropfen', bx + zufall(-6, 6), by - g.b.l.h * .8); if (g.t > 1.7) { g.a.kipp = 0; giess.splice(giess.indexOf(g), 1); g.da(); } }
      geraete.tick(dt); for (const o of dinge) { if (o.auf && (!dinge.includes(o.auf) || o.auf.amFinger || o.auf.halter)) { o.auf = null; const h = Math.max(0, 975 - o.neu.y); lege(o, o.neu.x + zufall(-60, 60), 975); o.h = h; } if (o.faellt) { o.h += o.vh * dt; o.vh -= 2100 * dt; if (o.h <= 0) { o.h = 0; if (o.vh < -260) { o.vh *= -.32; klang.plumps(.3); } else { o.faellt = false; o.vh = 0; } o.f.v = 2; } } if (o.inhalt && o.inhalt !== 'wasser' && o.inhalt !== 'milch' && !['marmelade', 'smoothie', 'trank', 'kaese', 'tomate', 'spiegelei'].includes(o.inhalt) && !o.halter && Math.random() < dt * 1.6) { const [x, y] = mitte(o); steige('dampf', x, y - o.l.h * k(o) * .5); } }
      for (const p of new Set([welt.helena, ...raum.gaeste])) if (p?.tut) nutze(p, dt);
    },
    verlasse() { timer.forEach(clearTimeout); for (const p of welt.puppen) { p.tut = null; if (p.hand && p !== welt.helena) { p.hand.halter = null; p.hand = null; } } },
    /** Alles im Zimmer wieder an seinen Platz. */
    raeumeAuf() { delete stand.zimmer[name]; for (const p of [welt.helena, ...raum.gaeste]) if (p?.hand) { p.hand.halter = null; p.hand = null; p.tut = null; } speichere(); },
  };
  function nutze(p, dt) {
    const t = p.tut, o = p.hand; if (!o) { p.tut = null; return; } t.t += dt; const [hx, hy] = p.kopf;
    if (t.von) { const n = Math.floor((t.t - BISS0) / BISS) + 1; if (n > t.n && t.t > BISS0) { t.n = n; if (n > t.von) { p.tut = null; p.froh = 2; p.huepf(380); streue('herz', hx, hy - 60, 8); if (t.art === 'essen') { weg(o); sage('lecker_' + (1 + Math.floor(Math.random() * 3)), true); } else if (o.frei) { const z = o.trank; weg(o); z ? verzaubere(p, z) : sage('lecker_' + (1 + Math.floor(Math.random() * 3)), true); } else { o.inhalt = null; behalte(o); sage('trinken', true); } } else { klang[t.art === 'essen' ? 'mampf' : 'blubb'](); if (t.art === 'essen') streue('punkt', hx, hy + 78 * p.mass, 5, { v: 90, gross: .3 }); p.f.stauch.v = 1.2; } } return; }
    if (t.teil && Math.random() < dt * 9) { const x = p.x + zufall(-90, 90), y = p.y - zufall(180, 420) * p.mass; ['blase', 'note', 'stern', 'herz'].includes(t.teil) ? steige(t.teil, x, y) : streue(t.teil, x, y, 1); } if (t.t > t.dauer) p.tut = null;
  }
}
/** Beim Essen und Trinken: von oben her abgebissen, die Bissstelle liegt am Mund (Nullpunkt). */
export function maleAmMund(o, p) {
  const l = o.l, z = o.zug || {}, t = p.tut, gr = (z.gr || 100) * 1.02, s = gr / Math.max(l.w, l.h), w = l.w * s, h = l.h * s; ctx.save();
  if (t.art === 'trinken' || z.schale) { const k = Math.min(1, t.n / t.von + .25); if (t.art === 'trinken') { ctx.translate(-w * .28, 2); ctx.rotate(.25 + k * .45); } ctx.scale(s, s); ctx.translate(-l.x - l.w * (t.art === 'trinken' ? .25 : .5), -l.y - l.h * (z.schale ? .12 : .06)); male(o.bild(o.z)); maleInhalt(o); ctx.restore(); return; }
  const ab = Math.min(1, t.n / t.von), y = ab * h * .94, b = Math.max(3, Math.round(w / 26)), r = w / b / 2; ctx.translate(0, -y);
  if (t.n) { ctx.beginPath(); ctx.moveTo(-w / 2 - 9, h + 12); ctx.lineTo(-w / 2 - 9, y); ctx.lineTo(-w / 2, y); for (let i = 0; i < b; i++) ctx.arc(-w / 2 + r * (2 * i + 1), y, r, Math.PI, 0, true); ctx.lineTo(w / 2 + 9, y); ctx.lineTo(w / 2 + 9, h + 12); ctx.closePath(); ctx.clip(); }
  ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y); male(o.bild(o.z)); maleInhalt(o); ctx.restore();
}
/** Zeichnet das Gehaltene in der Hand: Aufruf im Puppen-Koordinatensystem am Handpunkt. */
export function maleInHand(o, p) {
  const l = o.l, gr = o.zug?.gr || 100, s = gr / Math.max(l.w, l.h); ctx.scale(s, s); if (p.tut && !p.tut.von) ctx.rotate(Math.sin(p.tut.t * 13) * .16); ctx.translate(-l.x - l.w / 2, -l.y - l.h * (l.h > l.w * 1.7 ? .82 : .55)); male(o.bild(o.z)); maleInhalt(o);
}
export function maleInhalt(o) { const q = o.zug?.offen; if (!o.inhalt || !q) return; const b = 'sachen_d_' + o.inhalt, i = lage(b), s = o.l.w * q[2] / i.w; ctx.save(); ctx.translate(o.l.x + o.l.w * q[0], o.l.y + o.l.h * q[1]); ctx.scale(s, s); ctx.translate(-i.x - i.w / 2, -i.y - i.h / 2); male(b); ctx.restore(); }
