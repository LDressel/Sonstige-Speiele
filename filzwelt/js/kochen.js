// Kochspiel im Strandcafé: Wunsch ansehen, Gericht wählen, Schritt für Schritt zubereiten, servieren, zusammen essen.
// Alle Gerichte laufen durch dieselbe Logik, ihre Schritte und Zutaten stehen in daten/koch.js. Nichts kann anbrennen.
import { WUENSCHE } from '../daten/wuensche.js';
import { ctx, aufLeinwand, male, lage, klang, sage, stand, speichere } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, klemme, zufall, glatt, verdiene, gibMuenzen, muenzenUnterwegs } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { malePuppe } from './boot.js';
import { GERICHTE, ZUTATEN, GAESTE_JE_RUNDE, speisekarte, pruefe, kochLohn } from '../daten/koch.js';

const E = .8, RAHMEN = 760;                              // Maßstab der Arbeitsfläche, Kantenlänge der fertigen Bilder
const pre = 'koch_d_', M = [800, 780], KANTE = 520, GLOCKE = [1455, 800], RAUS = [1500, 262], BLASE = [335, 152, 830, 292], SCHALE = 1078, WAHLY = 790, WAHL = Object.keys(GERICHTE), GAST = [188, 0], TELLER = [210, 603, 997, 1390];
const mische = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
const artVon = (n, g) => GERICHTE[g].art === 'stapel' ? 'stueck' : GERICHTE[g].streut?.includes(n) ? 'streu' : ZUTATEN[n].art || 'stueck';
const bild = (n, x = 0, y = 0, s = 1, dreh = 0, sy = s) => { ctx.save(); ctx.translate(x, y); ctx.rotate(dreh); ctx.scale(s, sy); male(pre + n); ctx.restore(); };
const zutatBild = (n, v = 0) => ZUTATEN[n].bilder ? n + '_' + v % ZUTATEN[n].bilder : n;
const form = (n, f) => n.replace('{f}', f);

// ---------- Ein Gericht zeichnen, Mitte auf (0, 0)
export function maleBelag(b) { const Z = ZUTATEN[b.n]; if (b.p) { for (const [x, y] of b.p) bild('klecks_' + b.n, x, y, 1.15); return; } bild(zutatBild(b.n, b.v || 0), b.x, b.y, Z.gross || 1, b.r || 0); }
const STAPEL = 150;                                          // so weit unter der Mitte steht das untere Brötchen
export function stapelHoehe(d, bis = d.belag.length) { const h = GERICHTE[d.g].hoehe; return h.boden + d.belag.slice(0, bis).reduce((s, b) => s + h[b.n], 0); }
export function maleGericht(d, { teller = true } = {}) {
  const G = GERICHTE[d.g];
  if (G.art === 'stapel') { if (teller) bild('teller', 0, STAPEL - 12, .95, 0, .34); bild('b_unten', 0, STAPEL); d.belag.forEach((b, i) => bild('b_' + b.n, b.x, STAPEL - stapelHoehe(d, i))); if (d.zu) bild('b_oben', d.belag.length ? d.belag[d.belag.length - 1].x * .5 : 0, STAPEL - stapelHoehe(d) - (1 - Math.min(1, d.zu)) * 260); return; }
  const boden = (d.gebacken && G.gebacken || G.boden).filter(n => teller || !['teller', 'brett'].includes(n)); if (G.art === 'falte') { for (const n of boden) bild(n); bild(form(G.hinten, d.f), 0, TIEF - 48); d.belag.forEach(maleBelag); bild(form(G.vorn, d.f), 0, TIEF); return; }
  const oben = () => { boden.filter(n => !['teller', 'brett'].includes(n)).forEach(n => bild(form(n, d.f))); d.belag.forEach(maleBelag); };
  boden.filter(n => ['teller', 'brett'].includes(n)).forEach(n => bild(n)); const s = d.schnitte || []; if (s.length < 3) { oben(); ctx.save(); ctx.strokeStyle = 'rgba(122,66,38,.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const a of s) { ctx.beginPath(); ctx.moveTo(-Math.cos(a) * 232, -Math.sin(a) * 232); ctx.lineTo(Math.cos(a) * 232, Math.sin(a) * 232); ctx.stroke(); } ctx.restore(); return; }
  const w = Math.min(...s); for (let i = 0; i < 6; i++) { const a = w + i * Math.PI / 3, m = a + Math.PI / 6; ctx.save(); ctx.translate(Math.cos(m) * 11, Math.sin(m) * 11); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 330, a, a + Math.PI / 3); ctx.closePath(); ctx.clip(); oben(); ctx.restore(); }
}
/** Freier Platz für das i-te Stück, damit auch Antippen statt Ziehen klappt. */
function platz(g, i) { const G = GERICHTE[g]; if (G.art === 'stapel') return [0, 0]; const [a, b] = G.flaeche, w = i * 2.4 + .6, r = .28 + .6 * ((i * .618) % 1); return G.art === 'falte' ? [((i * .382 + .5) % 1 - .5) * 1.5 * a, klemmeFalte(((i * .382 + .5) % 1 - .5) * 1.5 * a, -90)] : [Math.cos(w) * a * r, Math.sin(w) * b * r]; }
/** Im Taco liegt alles in der Öffnung: x frei, y folgt dem Rand der Schale. */
const TIEF = 120, klemmeFalte = (x, y) => { const rand = TIEF - 188 * Math.sqrt(Math.max(0, 1 - (x / 272) ** 2)); return klemme(y, rand - 62, rand - 16); };
const strich = (g, i = 0) => { const G = GERICHTE[g], [a, b] = G.flaeche || [0, 0]; return Array.from({ length: 46 }, (_, k) => { const t = k / 45 * 2 - 1, x = t * a * .92; return G.art === 'falte' ? [x * .85, klemmeFalte(x * .85, -90 + Math.sin(k * .9) * 14 + 20)] : [x, Math.sin(k * .75 + i * 2) * b * (.5 - .22 * t * t) + (i ? 14 : -6)]; }); };
/** Muster für Sprechblase und Auswahl: das fertige Essen, wie es der Gast sich vorstellt. */
function muster(w) {
  const d = { g: w.g, f: w.f, belag: [], zu: 1, gebacken: true }; let i = 0; for (const [k, q] of w.z.entries()) { const art = artVon(q.n, w.g); if (art === 'sosse') d.belag.push({ n: q.n, p: strich(w.g, k) }); else { const n = GERICHTE[w.g].art === 'stapel' ? 1 : q.m || (art === 'streu' ? 16 : q.n === 'eis' ? 1 : 3); for (let j = 0; j < n; j++) { const [x, y] = platz(w.g, i++); d.belag.push({ n: q.n, x, y, v: j, r: art === 'streu' ? j * 1.3 : 0 }); } } } if (GERICHTE[w.g].art !== 'stapel') { const unten = b => b.p || artVon(b.n, w.g) === 'streu' ? 1 : 0; d.belag.sort((a, b) => unten(b) - unten(a)); }; return d;
}
const TYPISCH = { waffel: { g: 'waffel', f: 'herz', z: [{ n: 'sahne', m: 1 }, { n: 'erdbeere', m: 3 }] }, hotdog: { g: 'hotdog', f: null, z: [{ n: 'senf' }] }, burger: { g: 'burger', f: null, z: ['salat', 'bratling', 'kaese', 'tomate'].map(n => ({ n })) }, pizza: { g: 'pizza', f: null, z: [{ n: 'kaese' }, { n: 'salami', m: 4 }, { n: 'basilikum', m: 2 }] }, taco: { g: 'taco', f: 'hart', z: ['hack', 'salat', 'tomate'].map(n => ({ n, m: 2 })) } };
const foto = (d, g = 300, o) => aufLeinwand(g * 1.5, g * 1.5, () => { ctx.scale(g * 1.5 / RAHMEN, g * 1.5 / RAHMEN); ctx.translate(RAHMEN / 2, RAHMEN / 2); maleGericht(d, o); });

export function baueKochen(welt) {
  const k = stand.koch ||= { runden: 0 }, wunschVon = stand.wuensche.find(w => WUENSCHE[w.id]?.art === 'essen'), karten = speisekarte(k.runden || 0, wunschVon && WUENSCHE[wunschVon.id]), h = welt.helena, f = {}, feder = n => f[n] ||= new Feder(0, 170, 8), typ = {}, fotos = new Map();
  const leute = mische(['lewin', 'lotte', ...mische(stand.katzen).slice(0, 2).map(n => 'ganz_' + n), ...mische(stand.frei).slice(0, 2).map(n => 'ganz_' + n), 'krone_d_papagei_0', 'krone_d_krebs', 'krone_d_kroete']).slice(0, GAESTE_JE_RUNDE); if (wunschVon && wunschVon.wer !== 'helena') { const i = leute.indexOf(wunschVon.wer); if (i >= 0) leute.splice(i, 1); else leute.pop(); leute.unshift(wunschVon.wer); }
  let zeit = 0, t = 0, nr = -1, phase = 'gruss', schritt = 0, w = null, d = null, karte = null, zug = null, fehler = null, versucht = false, gut = 0, lohn = 0, laeuft = true, da = 0, tube = null, bak = null, neu = true, dreht = 0, wurf = 0, rollt = 0, decke = null, satz = null, fertigs = [], bisse = [], schieb = 0, brutzel = 0;
  const G = () => GERICHTE[d.g], S = () => G().schritte[schritt], wechsle = p => { phase = p; t = 0; }, gast = () => leute[nr], puppe = n => welt.puppen.find(p => p.wer === n);
  const wunschSaetze = () => [`will_${w.g}${w.f ? '_' + w.f : ''}`, w.reihe ? 'will_reihe' : 'will_dazu', ...w.z.flatMap(q => q.m ? ['zahl_' + q.m, 'z_' + q.n] : ['z_' + q.n])];
  const spaeter = (s, g) => { const n = nr, p = phase; setTimeout(() => { if (laeuft && nr === n && phase === p) g(); }, s * 1000); };
  function naechster() { nr++; if (nr >= karten.length) return tafeln(); w = karten[nr]; karte = foto(muster(w)); d = null; fehler = null; versucht = false; tube = null; da = 0; wechsle('kommt'); klang.ring(); const n = nr; sage([nr ? 'koch_gast' : 'koch_start', ...wunschSaetze(), 'koch_wahl']); spaeter(1, () => { if (n === nr) wechsle('wahl'); }); }
  function waehle(g) { if (g !== w.g) { feder('w_' + g).v = 4; klang.fluester(); feder('blase').v = 5; sage('koch_anderes'); return; } klang.zauber(); h.froh = 2; streue('stern', WAHL.indexOf(g) * 300 + 200, WAHLY, 14); d = { g, f: null, belag: [], schnitte: [], gebacken: false, zu: 0 }; bak = null; neu = true; beginne(0); }
  /** Schritt i anfangen. */
  function beginne(i) { schritt = i; wechsle('koch'); zug = null; dreht = 0; rollt = 0; wurf = 0; decke = null; neu = true; feder('arbeit').v = 2; const s = S(); if (s.art === 'streichen') decke = { c: aufLeinwand(300, 300, () => {}), n: new Set() }; satz = s.satz || null; if (s.satz) sage(s.satz); }
  const weiter = () => { if (schritt + 1 < G().schritte.length) beginne(schritt + 1); };
  function geschafft(s = .6) { const j = schritt; klang.glitzer(); streue('stern', M[0], M[1] - 60, 12, { v: 260 }); h.froh = 1.5; wechsle('kurz'); spaeter(s, () => { if (schritt === j) weiter(); }); }
  // ---------- Belegen
  const imKreis = (x, y, rand = 1) => { const [a, b] = G().flaeche || [230, 230]; return (x / a) ** 2 + (y / b) ** 2 <= rand; }, lok = (x, y) => [(x - M[0]) / E, (y - M[1]) / E];
  const drauf = (x, y) => { const g = G(); if (g.art === 'stapel') return Math.abs(x) < 290 && y > -330 && y < 215; if (g.art === 'falte') return Math.abs(x) < 290 && y > -230 && y < 160; return imKreis(x, y, 1.45); };
  function rein(x, y) { const g = G(); if (g.art === 'stapel') return [klemme(x, -45, 45), 0]; if (g.art === 'falte') { const a = klemme(x, -185, 185); return [a, klemmeFalte(a, y)]; } const q = Math.sqrt((x / g.flaeche[0]) ** 2 + (y / g.flaeche[1]) ** 2); return q > 1 ? [x / q, y / q] : [x, y]; }
  const zahl = n => d.belag.filter(b => b.n === n).length;
  function lege(n, x, y, leise) { if (d.belag.length >= 90) return; [x, y] = rein(x, y); const art = artVon(n, d.g); d.belag.push({ n, x, y, v: Math.floor(Math.random() * 4), r: art === 'streu' ? zufall(0, 6) : G().art === 'stapel' ? 0 : zufall(-.35, .35) }); neu = true; if (fehler) { fehler = null; } if (leise) return; feder('arbeit').v = 2.2; klang.plumps(.5); klang.punkt(Math.min(9, zahl(n))); streue('stern', M[0] + x * E, M[1] + y * E - (G().art === 'stapel' ? (stapelHoehe(d) - STAPEL) * E : 0), 5, { gross: .5 }); if (w.z.find(q => q.n === n)?.m && zahl(n) <= 10) sage('zahl_' + zahl(n), true); }
  function tippZutat(n) { const art = artVon(n, d.g); if (art === 'sosse') { tube = tube === n ? null : n; klang.knopf(); return; } if (art === 'streu') { for (let i = 0; i < 9; i++) { const a = zufall(0, 6.28), r = Math.sqrt(Math.random()); lege(n, Math.cos(a) * r * G().flaeche[0] * .95, Math.sin(a) * r * G().flaeche[1] * .95, true); } klang.klimper(); feder('arbeit').v = 2; return; } lege(n, ...platz(d.g, d.belag.filter(b => !b.p).length)); }
  /** Was liegt unter dem Finger? Oberstes zuerst. */
  function treffer(x, y) {
    if (G().art === 'stapel') { let i = -1; d.belag.forEach((b, k) => { const u = STAPEL - stapelHoehe(d, k), o = u - G().hoehe[b.n]; if (y > o - 26 && y < u + 18 && Math.abs(x) < 220) i = k; }); return i; }
    for (let i = d.belag.length - 1; i >= 0; i--) { const b = d.belag[i]; if (b.p ? b.p.some(([a, c]) => Math.hypot(a - x, c - y) < 24) : Math.hypot(b.x - x, b.y - y) < (b.n === 'eis' ? 80 : artVon(b.n, d.g) === 'streu' ? 26 : 48)) return i; } return -1;
  }
  const kannWeiter = () => d.belag.length > 0;
  function serviere() { zug = null; tube = null; if (G().art === 'stapel') d.zu = .01; neu = true; klang.ring(); feder('glocke').v = 5; wechsle('servier'); }
  function urteil() {
    const u = pruefe(d, w); if (!u) { if (!versucht) gut++; welt.getan('essen', w.g, w.f); fertigs.push({ gast: gast(), c: foto(d, 380, { teller: false }) }); wechsle('danke'); klang.fanfare(); h.froh = 3; feder('gast').v = 7; const p = puppe(gast()); if (p) { p.froh = 4; p.huepf(520); } streue('herz', 230, 380, 14, { v: 280 }); const n = nr; sage('koch_danke_' + (1 + nr % 3)).then(() => setTimeout(() => { if (laeuft && nr === n) naechster(); }, 500)); return; }
    versucht = true; fehler = u; feder('blase').v = 5; klang.fluester(); d.zu = 0; neu = true;
    if (u.art === 'form') { beginne(G().schritte.findIndex(s => s.art === 'form')); fehler = u; sage([G().falscheForm, S().satz]); return; }
    schritt = G().schritte.length - 1; wechsle('koch'); sage(u.art === 'fehlt' ? ['koch_fehlt', 'z_' + u.n] : u.art === 'zuviel' ? ['koch_zuviel', 'z_' + u.n, 'koch_weg'] : u.art === 'menge' ? ['koch_menge', 'zahl_' + u.m, 'z_' + u.n, ...(u.viel ? ['koch_weg'] : [])] : 'koch_reihe');
  }
  // ---------- Gemeinsames Essen
  function tafeln() { wechsle('essen'); bisse = [0, 0, 0, 0]; const l = [fertigs[0], { gast: 'helena', c: fertigs[0].c }, fertigs[1], fertigs[2]]; fertigs = l.map(q => ({ ...q, f: new Feder(0, 170, 8), bild: q.c })); klang.fanfare(); for (const q of fertigs) { const p = puppe(q.gast); if (p) p.froh = 3; } sage('koch_essen'); }
  function beisse(i) {
    if (bisse[i] >= 4) { fertigs[i].f.v = 4; klang.kichern(); return; } const n = ++bisse[i], q = fertigs[i], alt = q.c, G = alt.width, r = G * .13; klang.mampf(); q.f.v = 4; streue('punkt', TELLER[i], 740, 8, { v: 150, gross: .45 }); const p = puppe(q.gast); if (p) { p.froh = 2; p.huepf(260); }
    q.bild = aufLeinwand(G, G, () => { if (n > 3) return; ctx.drawImage(alt, 0, 0); ctx.globalCompositeOperation = 'destination-out'; const x = G * (.86 - n * .19); ctx.fillRect(x + r * .5, 0, G, G); for (let y = -r * .3; y < G + r; y += r * 1.35) { ctx.beginPath(); ctx.arc(x + r * .62, y, r, 0, 7); ctx.fill(); } });
    if (n === 4) { streue('herz', TELLER[i], 420, 9); klang.glitzer(); if (bisse.every(b => b >= 4)) ende(); }
  }
  function ende() { wechsle('ende'); k.runden = (k.runden || 0) + 1; lohn = kochLohn(gut); verdiene(lohn); speichere(); klang.fanfare(); for (const q of fertigs) { q.f.v = 6; const p = puppe(q.gast); if (p) p.froh = 6; } sage('koch_ende').then(() => { if (!laeuft) return; gibMuenzen(lohn, 800, 420); setTimeout(() => { if (laeuft && phase === 'ende') { wechsle('nochmal'); sage('koch_nochmal'); } }, lohn * 1100 + 1500); }); }

  const schalen = () => { const z = G().zutaten, a = 1600 / z.length; return z.map((n, i) => ({ n, x: a * (i + .5), y: SCHALE, b: Math.min(100, a / 2) })); };
  const sz = {
    name: 'kochen', eigen: true, get mittendrin() { return phase !== 'nochmal'; }, orte: { M, GLOCKE, RAUS, BLASE, WAHLY, TELLER }, karten, leute, get phase() { return phase; }, get schritt() { return d && phase === 'koch' ? S().art : null; }, get w() { return w; }, get d() { return d; }, get fehler() { return fehler; }, get gut() { return gut; }, get lohn() { return lohn; }, get nr() { return nr; }, get tube() { return tube; }, get bisse() { return bisse; }, get dreht() { return dreht; }, get deckt() { return decke?.n.size; }, schalen: () => schalen(), WAHL,
    betritt() { stand.gesehen.kochen = 1; welt.leisteWeg(true); for (const g of WAHL) typ[g] = foto(muster(TYPISCH[g]), 260); naechster(); }, verlasse() { laeuft = false; welt.leisteWeg(false); fotos.clear(); speichere(); },
    tick(dt) {
      zeit += dt; t += dt; for (const n in f) f[n].tick(dt); for (const q of fertigs) q.f?.tick(dt); for (const p of welt.puppen) if (p !== h) p.tick(dt); da = Math.min(1, da + dt * 1.3); schieb += ((phase === 'koch' && S().art === 'belegen' ? 1 : 0) - schieb) * Math.min(1, dt * 9);
      if (phase === 'servier') { if (d.zu && d.zu < 1) { d.zu = Math.min(1, d.zu + dt * 2.6); neu = true; if (d.zu === 1) { klang.plumps(.6); feder('arbeit').v = 3; } } if (t > 1.7) urteil(); }
      if (phase !== 'koch') return; const s = S();
      if (s.art === 'warten') { if (Math.random() < dt * 5) steige('dampf', M[0] + zufall(-120, 120), M[1] - 120); brutzel -= dt; if (brutzel < 0) { brutzel = s.brutzelt ? .55 : 1; s.brutzelt ? klang.dampf() : klang.ticktack(); feder('arbeit').v = .8; } if (t > s.dauer) { if (s.art === 'warten' && !s.brutzelt) klang.ring(); weiter(); } }
      if (s.art === 'wenden' && wurf) { wurf += dt; if (wurf > .75) { wurf = 0; klang.plumps(.7); klang.dampf(); feder('arbeit').v = 4; streue('stern', M[0], M[1], 10); weiter(); } }
      if (s.dampf && Math.random() < dt * 3) steige('dampf', M[0] + zufall(-100, 100), M[1] - 130);
    },
    male(dt) {
      male('koch_innen'); const tafelt = ['essen', 'ende', 'nochmal'].includes(phase);
      if (!tafelt) { if (nr >= 0) { const weg = phase === 'danke' ? 0 : (1 - glatt(da)) * -420; maleGast(gast(), GAST[0] + weg, 1); } malePuppe(h, 1300, 690, .95, true); } else fertigs.forEach((q, i) => maleGast(q.gast, TELLER[i], .92, q.f.w));
      male('koch_tisch'); if (!tafelt && w) maleBlase(); if (phase === 'wahl') WAHL.forEach((g, i) => { const x = 200 + i * 300, q = 1 + feder('w_' + g).w * .06 + Math.sin(zeit * 2.6 + i) * .015, a = glatt(klemme(t * 3 - i * .25, 0, 1)); ctx.save(); ctx.translate(x, WAHLY); ctx.scale(q * a, q * a); kreis(0, 0, 138); ctx.drawImage(typ[g], -132, -132, 264, 264); ctx.restore(); });
      if (d && ['koch', 'kurz', 'servier', 'danke'].includes(phase)) maleArbeit();
      if (schieb > .02 && d) maleSchalen(); if (tafelt) fertigs.forEach((q, i) => { const x = TELLER[i], s = .82 + q.f.w * .02; schatten(x, 840, 150, .25); bild('teller', x, 770, s * .74); ctx.drawImage(q.bild, x - 206, 770 - 206, 412, 412); });
      if (phase === 'nochmal') { const p = 1 + Math.sin(zeit * 3) * .04; ctx.save(); ctx.translate(800, 1035); ctx.scale(p, p); kreis(0, 0, 118, { an: true }); maleMittig(pre + 'muetze', 0, -4, 165); ctx.restore(); }
      { ctx.save(); ctx.translate(...RAUS); const q = 1 + feder('raus').w * .06; ctx.scale(q, q); kreis(0, 0, 70); maleMittig('cafe_d_tisch', 0, 0, 98); ctx.restore(); }
      if (zug?.n && zug.los && phase === 'koch') maleZug(); maleTeilchen(dt);
    },
    ab(x, y) {
      if (Math.hypot(x - RAUS[0], y - RAUS[1]) < 84) { feder('raus').v = 4; klang.knopf(); welt.oeffne('cafeinsel'); return 'raus'; }
      if (['essen', 'ende', 'nochmal'].includes(phase)) { if (phase === 'nochmal' && Math.hypot(x - 800, y - 1035) < 135) { klang.knopf(); welt.oeffne('kochen'); return 'nochmal'; } const i = TELLER.findIndex(q => Math.abs(x - q) < 195 && y > 300 && y < 960); if (i >= 0) { beisse(i); return 'biss'; } return null; }
      if (w && x > BLASE[0] && x < BLASE[0] + BLASE[2] && y > BLASE[1] && y < BLASE[1] + BLASE[3]) { feder('blase').v = 3; klang.knopf(); sage(wunschSaetze()); return 'blase'; }
      if (x < 330 && y < KANTE) { feder('gast').v = 5; const p = puppe(gast()); if (p) { p.huepf(400); p.froh = 1.5; } klang.kichern(); if (phase !== 'servier') sage(wunschSaetze(), true); return 'gast'; }
      if (Math.abs(x - 1300) < 110 && y > 200 && y < KANTE) { h.huepf(400); h.froh = 2; klang.kichern(); streue('herz', 1300, 260, 5); return 'helena'; }
      if (phase === 'wahl') { const i = WAHL.findIndex((g, i) => Math.hypot(x - 200 - i * 300, y - WAHLY) < 150); if (i >= 0) { waehle(WAHL[i]); return WAHL[i]; } return null; }
      if (phase !== 'koch') { klang.glitzer(); streue('stern', x, y, 4, { gross: .5 }); return null; } const s = S(), [a, b] = lok(x, y), nah = Math.hypot(a, b) < 430;
      if (s.art === 'kreisen' && nah) { zug = { kreis: true, w: Math.atan2(b, a), x, y }; klang.wusch(); return 'ruehren'; }
      if (s.art === 'form') { const i = G().form.findIndex((_, i) => Math.hypot(x - 560 - i * 480, y - M[1]) < 230); if (i >= 0) { d.f = G().form[i]; fehler = null; feder('f_' + d.f).v = 5; klang.zauber(); streue('stern', x, y, 12); neu = true; const j = schritt; wechsle('kurz'); sage([]); spaeter(.6, () => schritt === j && weiter()); return d.f; } }
      if (s.art === 'tippen' && nah) { klang[s.ton]?.(.6); feder('arbeit').v = 5; if (s.gebacken) { d.gebacken = true; neu = true; } geschafft(.45); return 'tippen'; }
      if (s.art === 'ziehen') { const [u, v] = dingOrt(); if (Math.hypot(x - u, y - v) < 210) { zug = { n: 'ding', x, y, sx: x, sy: y }; klang.stoff(); return 'ding'; } }
      if (s.art === 'wenden' && nah && !wurf) { zug = { wende: true, x, y, sy: y }; return 'wenden'; }
      if (s.art === 'rollen' && nah) { zug = { roll: true, x, y }; klang.stoff(); return 'rollen'; }
      if (s.art === 'streichen' && nah) { zug = { streich: true, x, y }; streiche(a, b); return 'streichen'; }
      if (s.art === 'schneiden') { zug = { schnitt: true, x, y, sx: x, sy: y }; return 'schneiden'; }
      if (s.art === 'belegen') {
        if (Math.hypot(x - GLOCKE[0], y - GLOCKE[1]) < 120) { if (!kannWeiter()) { feder('glocke').v = 3; klang.fluester(); sage(s.satz); return 'zufrueh'; } if (s.weiter) { klang.tuer(false); feder('glocke').v = 4; tube = null; weiter(); } else serviere(); return 'glocke'; }
        if (y > 965) { const q = schalen().find(q => Math.abs(x - q.x) < q.b); if (q) { feder('s_' + q.n).v = 3; zug = { n: q.n, zutat: true, x, y, sx: x, sy: y, frisch: [] }; klang.huepf(.8); return 'z_' + q.n; } }
        if (tube && drauf(a, b)) { zug = { n: tube, zutat: true, male: true, los: true, x, y, sx: x, sy: y, frisch: [] }; klang.blubb(); faehrt(x, y); return 'male_' + tube; }
        const i = treffer(a, b); if (i >= 0) { zug = { n: d.belag[i].n, alt: i, x, y, sx: x, sy: y }; klang.stoff(); return 'belag_' + zug.n; }
      }
      feder('arbeit').v = 1.5; klang.glitzer(); streue('stern', x, y, 4, { gross: .5 }); return null;
    },
    zieh(x, y) {
      const z = zug; if (!z) return; const vx = x - z.x, vy = y - z.y; z.x = x; z.y = y; const [a, b] = lok(x, y);
      if (z.kreis) { let q = Math.atan2(b, a) - z.w; q = Math.atan2(Math.sin(q), Math.cos(q)); z.w = Math.atan2(b, a); if (Math.abs(q) > 1.6) return; const vor = Math.floor(dreht); dreht += Math.abs(q) / 6.283; if (Math.floor(dreht) > vor) { klang.punkt(Math.floor(dreht)); feder('arbeit').v = 1.4; streue('punkt', M[0], M[1], 5, { gross: .5 }); } if (dreht >= S().mal) { zug = null; geschafft(.8); } return; }
      if (z.wende) { if (z.sy - y > 80) { zug = null; wurf = .001; klang.wusch(); h.froh = 1.5; } return; }
      if (z.roll) { if (Math.hypot(a, b) > 430) return; const vor = Math.floor(rollt * 8); rollt = Math.min(1, rollt + Math.hypot(vx, vy) / S().weg); if (Math.floor(rollt * 8) > vor) { klang.stoff(); feder('arbeit').v = 1; } if (rollt >= 1) { zug = null; geschafft(.7); } return; }
      if (z.streich) { const n = Math.max(1, Math.ceil(Math.hypot(vx, vy) / 25)); for (let i = 1; i <= n; i++) streiche(a - vx * (1 - i / n), b - vy * (1 - i / n)); return; }
      if (z.schnitt) return;
      if (!z.los) { if (Math.hypot(x - z.sx, y - z.sy) < 20) return; z.los = true; if (z.alt !== undefined) { const b0 = d.belag[z.alt], alle = artVon(b0.n, d.g) === 'streu'; z.stueck = b0; d.belag = d.belag.filter((q, i) => alle ? q.n !== b0.n : i !== z.alt); neu = true; } }
      if (z.zutat) faehrt(x, y);
    },
    los(x, y) {
      const z = zug; zug = null; if (!z || phase !== 'koch') return; const [a, b] = lok(x, y);
      if (z.schnitt) { const L = Math.hypot(x - z.sx, y - z.sy); if (L < 220) { klang.huepf(.5); return; } const w0 = Math.atan2(y - z.sy, x - z.sx), frei = [0, 1, 2].map(i => .26 + i * Math.PI / 3).filter(q => !d.schnitte.includes(q)), weg = q => Math.abs(Math.sin(q - w0)); d.schnitte.push(frei.sort((p, q) => weg(p) - weg(q))[0]); neu = true; klang.wusch(); klang.punkt(d.schnitte.length + 2); feder('arbeit').v = 3; streue('punkt', M[0], M[1], 9, { gross: .5 }); if (d.schnitte.length >= S().mal) geschafft(.7); return; }
      if (z.n === 'ding') { if (!z.los) { klang.huepf(.6); feder('ding').v = 3; return; } if (Math.hypot(a, b) < 270) { klang[S().ton]?.(.6); feder('arbeit').v = 4; geschafft(.35); } else klang.huepf(.5); return; }
      if (z.alt !== undefined) { if (!z.los) { feder('arbeit').v = 1.5; return; } const q = z.stueck; if (drauf(a, b) && artVon(q.n, d.g) !== 'streu' && !q.p) { [q.x, q.y] = rein(a, b); d.belag.push(q); neu = true; klang.plumps(.4); } else if (drauf(a, b) && Math.hypot(x - z.sx, y - z.sy) < 70 && q.p) { d.belag.push(q); neu = true; } else { klang.plopp(); streue('punkt', x, y, 6, { gross: .5 }); if (fehler) { const u = pruefe(d, w); if (!u || u.art !== fehler.art || u.n !== fehler.n) fehler = null; } } return; }
      if (z.zutat) { if (!z.los) { tippZutat(z.n); return; } const art = artVon(z.n, d.g); if (z.frisch.length) { if (art === 'sosse') { if (z.frisch.length > 3) d.belag.push({ n: z.n, p: z.frisch }); } else d.belag.push(...z.frisch); neu = true; fehler = null; h.froh = 1; klang.glitzer(); return; } if (art === 'stueck' && drauf(a, b)) lege(z.n, a, b); else klang.huepf(.5); }
    },
    hinweis(n) {
      if (phase === 'wahl') return { ort: n % 2 ? [750, 300] : [200 + WAHL.indexOf(w.g) * 300, WAHLY], satz: 'koch_wahl' }; if (phase === 'essen') { const i = bisse.findIndex(b => b < 4); return i < 0 ? null : { ort: [TELLER[i], 770], satz: 'koch_essen' }; } if (phase === 'nochmal') return { ort: [800, 1035], satz: 'koch_nochmal' }; if (phase !== 'koch') return null;
      const s = S(); if (s.art === 'form') return { ort: [560 + G().form.indexOf(w.f) * 480, M[1]], satz: s.satz }; if (s.art === 'ziehen') return { ort: dingOrt(), satz: s.satz }; if (s.art === 'warten') return null; if (s.art !== 'belegen') return { ort: M, satz: s.satz };
      const u = pruefe(d, w), q = u && (u.art === 'fehlt' || u.art === 'menge' && !u.viel) && schalen().find(q => q.n === u.n); if (q) return { ort: [q.x, 1040], satz: s.weiter ? 'koch_pizza' : G().art === 'stapel' ? 'koch_stapeln' : G().art === 'falte' ? 'koch_fuellen' : 'koch_belegen' }; if (u) return { ort: M, satz: u.art === 'reihe' ? 'koch_reihe' : 'koch_weg' }; return { ort: GLOCKE, satz: s.weiterSatz || 'koch_glocke' };
    },
  };
  const dingOrt = () => S().ding === 'gericht' ? [330, 790] : S().aus ? [265, 790] : [310, 790];
  /** Soße läuft oder Streusel fallen, während der Finger über das Essen fährt. */
  function faehrt(x, y) {
    const z = zug, art = artVon(z.n, d.g); if (art === 'stueck') return; const [a, b] = lok(x, y); if (!drauf(a, b)) { z.vor = null; return; } const [p, q] = rein(a, b), vor = z.vor, weg = vor ? Math.hypot(p - vor[0], q - vor[1]) : 99, schr = art === 'sosse' ? 10 : 24; if (weg < schr) return; if (z.frisch.length > (art === 'sosse' ? 150 : 34)) return;
    const m = vor ? Math.max(1, Math.round(weg / schr)) : 1; for (let i = 1; i <= m; i++) { const u = vor ? vor[0] + (p - vor[0]) * i / m : p, v = vor ? vor[1] + (q - vor[1]) * i / m : q; if (art === 'sosse') z.frisch.push([u, v]); else { const [c, e] = rein(u + zufall(-22, 22), v + zufall(-22, 22)); z.frisch.push({ n: z.n, x: c, y: e, v: Math.floor(Math.random() * 4), r: zufall(0, 6) }); } } z.vor = [p, q]; if (Math.random() < .25) art === 'sosse' ? klang.blubb() : klang.klimper();
  }
  function streiche(x, y) {
    if (!decke || Math.hypot(x, y) > 270) return; const alt = decke.n.size, c = decke.c.getContext('2d'); c.fillStyle = '#000'; c.beginPath(); c.arc(150 + x * .6, 150 + y * .6, 42, 0, 7); c.fill(); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const a = -189 + i * 54, b = -189 + j * 54; if (Math.hypot(a, b) < 212 && Math.hypot(a - x, b - y) < 72) decke.n.add(i * 8 + j); } decke.bild = null; if (decke.n.size > alt && Math.random() < .3) klang.blubb(); if (decke.n.size >= 40) { zug = null; decke.voll = true; geschafft(.6); }
  }
  function maleGast(n, x, g, ex = 0) {
    const w = feder('gast').w * (ex ? 0 : 1) + ex, a = Math.sin(zeit * 2.2 + x) * .012; const p = puppe(n); if (p) { malePuppe(p, x, 655, .95 * g, true); return; } const l = lage(n), tier = n.startsWith('krone'), pf = l.h > l.w * 1.05 && !tier, zielH = tier ? 215 : stand.katzen.includes(n.slice(5)) ? 330 : 470, s = Math.min(zielH / l.h, 330 / l.w) * g, fuss = tier || stand.katzen.includes(n.slice(5)) ? KANTE - 12 : KANTE + 95;
    ctx.save(); ctx.translate(x, fuss - Math.max(0, w) * 20); ctx.rotate(a); ctx.scale(s * (1 + w * .03), s * (1 - w * .04)); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male(n); ctx.restore();
  }
  /** Bild einer Zutat für Sprechblase und Schale. */
  function icon(n, x, y, g) { const st = G0() === 'stapel', art = artVon(n, w.g); if (!st && art === 'sosse') return maleMittig(pre + 'flasche_' + n, x, y, g * 1.12); maleMittig(pre + (st ? 'b_' + n : ZUTATEN[n].bilder ? n + '_0' : n), x, y, st ? g * 1.15 : g * (n === 'olive' || n === 'blaubeere' ? .72 : .92)); if (n === 'streusel') [1, 2, 3].forEach(i => maleMittig(pre + 'streusel_' + i, x + [0, -30, 28, 6][i], y + [0, 20, 18, -30][i], g * .55)); }
  const G0 = () => GERICHTE[w.g].art;
  function maleBlase() {
    const [x, y, b, hh] = BLASE, s = glatt(klemme(da * 2 - .8, 0, 1)); if (s <= 0) return; ctx.save(); ctx.translate(x, y + hh * .7); ctx.scale(s * (1 + feder('blase').w * .015), s * (1 + feder('blase').w * .03)); ctx.translate(-x, -y - hh * .7);
    ctx.save(); ctx.fillStyle = '#fff8ee'; ctx.shadowColor = 'rgba(94,56,40,.25)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; ctx.beginPath(); ctx.moveTo(x + 20, y + 175); ctx.lineTo(x - 52, y + 205); ctx.lineTo(x + 20, y + 230); ctx.fill(); ctx.restore(); papier(x, y, b, hh, 46);
    ctx.drawImage(karte, x + 16, y + 12, hh - 24, hh - 24); const n = w.z.length, a = Math.min(178, (b - hh - 30) / n), x0 = x + hh + (b - hh - 20 - a * n) / 2 + a / 2; w.z.forEach((q, i) => {
      const cx = x0 + i * a, cy = y + hh / 2 - (q.m ? 34 : 0), f1 = fehler && fehler.n === q.n && fehler.art !== 'zuviel' || fehler?.art === 'reihe', r = Math.min(76, a / 2 - (w.reihe ? 13 : 3)), p = f1 ? 1 + Math.sin(zeit * 7) * .07 : 1; ctx.save(); ctx.translate(cx, cy); ctx.scale(p, p); ctx.fillStyle = f1 ? '#fbdc9c' : '#f7e7d4'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); if (f1) { ctx.strokeStyle = '#e8826e'; ctx.lineWidth = 6; ctx.stroke(); } icon(q.n, 0, 0, r * 1.55); ctx.restore();
      if (q.m) { ctx.fillStyle = '#6d4036'; ctx.font = '900 66px ui-rounded, "Arial Rounded MT Bold", system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(q.m, cx, y + hh - 62); } if (w.reihe && i < n - 1) { ctx.fillStyle = '#d79a4c'; ctx.beginPath(); ctx.moveTo(cx + a / 2 - 10, cy - 17); ctx.lineTo(cx + a / 2 + 12, cy); ctx.lineTo(cx + a / 2 - 10, cy + 17); ctx.fill(); }
    });
    if (fehler?.art === 'zuviel') { ctx.save(); ctx.translate(x + b - 10, y + hh - 8); const p = 1 + Math.sin(zeit * 6) * .06; ctx.scale(p, p); kreis(0, 0, 62); icon(fehler.n, 0, 0, 78); ctx.strokeStyle = '#d9594a'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-36, 36); ctx.lineTo(36, -36); ctx.stroke(); ctx.restore(); } ctx.restore();
  }
  function maleDing(x, y, s = 1) { const n = S().ding; if (n === 'gericht') { ctx.drawImage(bak || (bak = foto(d, 400)), x - 304 * s, y - 304 * s, 608 * s, 608 * s); return; } bild(form(n, d.f), x, y, s * E); }
  /** Die Arbeitsfläche mit dem, was gerade zubereitet wird. */
  function maleArbeit() {
    const s = S(), v = feder('arbeit').w, letzt = phase === 'kurz'; ctx.save(); ctx.translate(...M); ctx.scale(E * (1 + v * .012), E * (1 - v * .016));
    if (phase === 'servier' || phase === 'danke' || s.art === 'belegen' || s.art === 'schneiden') { const q = phase === 'servier' ? glatt(klemme((t - .8) / .8, 0, 1)) : phase === 'danke' ? 1 : 0; ctx.translate(-540 * q / E, -245 * q / E); ctx.scale(1 - q * .52, 1 - q * .52); if (neu || !bak) { bak = foto(d, 400); neu = false; } ctx.drawImage(bak, -RAHMEN / 2, -RAHMEN / 2, RAHMEN, RAHMEN); if (zug?.frisch) for (const b of artVon(zug.n, d.g) === 'sosse' ? [{ n: zug.n, p: zug.frisch }] : zug.frisch) maleBelag(b); ctx.restore(); if (s.art === 'schneiden' && phase === 'koch') { if (zug) { ctx.save(); ctx.strokeStyle = 'rgba(255,248,238,.85)'; ctx.lineWidth = 8; ctx.setLineDash([18, 12]); ctx.beginPath(); ctx.moveTo(zug.sx, zug.sy); ctx.lineTo(zug.x, zug.y); ctx.stroke(); ctx.restore(); } const a = zeit % 2.6 / 2.6, [x, y] = zug ? [zug.x, zug.y] : [M[0] - 290 + a * 580, M[1] - 78 + a * 156]; bild('schneider', x, y, .8); } return; }
    if (s.art === 'form') { ctx.restore(); G().form.forEach((n, i) => { const q = 1 + feder('f_' + n).w * .05 + Math.sin(zeit * 2.8 + i) * .015; ctx.save(); ctx.translate(560 + i * 480, M[1]); ctx.scale(q, q); kreis(0, 0, 205, { an: d.f === n && letzt }); ctx.scale(.6, .6); if (G().art === 'falte') { bild(form(G().hinten, n), 0, 100); bild('hack', -90, -58, 1.3); bild('salat', 0, -78, 1.2); bild('tomate', 90, -58, 1.2); bild(form(G().vorn, n), 0, TIEF); } else bild(form(s.bild, n)); ctx.restore(); }); return; }
    if (s.offen) { bild(form(s.offen, d.f), 0, -205, .98, 0, letzt && s.art === 'tippen' ? .98 : .3); }
    const u = s.art === 'kreisen' && (dreht > s.mal * .55 || letzt) ? s.danach : s.unter; ctx.globalAlpha = 1; const ofen = u[0].startsWith('ofen'); for (const n of u) ofen ? bild(n, 0, 175) : bild(form(n, d.f), 0, 0);
    if (s.art === 'kreisen' && !letzt) { const a = zug ? zug.w : zeit * 1.7; bild(s.werkzeug, Math.cos(a) * 95, 40 + Math.sin(a) * 85, .95, Math.cos(a) * .2); }
    if (s.art === 'wenden' && !letzt) { const q = wurf / .75, c = Math.cos(q * Math.PI); ctx.save(); ctx.translate(0, -Math.sin(q * Math.PI) * 260); ctx.scale(1, Math.max(.12, Math.abs(c))); bild(q > .5 ? s.danach : s.ding); ctx.restore(); if (!wurf) { const a = zeit % 1.6 / 1.6; ctx.globalAlpha = 1 - a; ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-34, -70 - a * 90); ctx.lineTo(0, -108 - a * 90); ctx.lineTo(34, -70 - a * 90); ctx.stroke(); } }
    if (s.art === 'rollen') { const q = letzt ? 1 : rollt; if (q < .12) bild(s.ding, 0, 0, 1 + q * 2); else bild(s.danach, 0, 0, .4 + .6 * q); if (!letzt) { const [x, y] = zug ? lok(zug.x, zug.y) : [0, Math.sin(zeit * 2.2) * 120]; bild(s.werkzeug, klemme(x, -120, 120), klemme(y, -230, 230) + 30, 1.05); } }
    if (s.art === 'streichen') { if (decke.voll) bild(s.ding); else { if (!decke.bild) decke.bild = aufLeinwand(300, 300, () => { ctx.drawImage(decke.c, 0, 0); ctx.globalCompositeOperation = 'source-in'; ctx.translate(150, 150); ctx.scale(.6, .6); male(pre + s.ding); }); ctx.drawImage(decke.bild, -250, -250, 500, 500); const [x, y] = zug ? lok(zug.x, zug.y) : [Math.cos(zeit * 1.8) * 110, Math.sin(zeit * 1.8) * 90]; bild('klecks_ketchup', x, y, 2.6); } }
    if (s.art === 'ziehen' && letzt) { if (s.ding !== 'gericht') s.ding === 'kelle' ? bild(form(G().schritte[schritt + 1].unter[0], d.f)) : bild(s.ding); else bild('ofen_1', 0, 175); }
    ctx.restore(); if (s.art === 'ziehen' && !letzt) { const [x, y] = dingOrt(); if (s.aus) bild(s.aus, x, y, .62); if (!zug?.los) { const q = Math.max(0, Math.sin(zeit * 3.2)) * 10; maleDing(x + q, y, s.ding === 'gericht' ? .8 : s.aus ? .78 : 1); } }
  }
  function maleZug() {
    const z = zug; if (z.n === 'ding') { maleDing(z.x, z.y - 10, S().ding === 'gericht' ? .8 : 1); return; } if (z.stueck) { const q = z.stueck; ctx.save(); if (q.p) { const m = q.p[q.p.length >> 1]; ctx.translate(z.x, z.y); ctx.scale(E, E); ctx.translate(-m[0], -m[1]); maleBelag(q); } else if (G().art === 'stapel') bild('b_' + q.n, z.x, z.y + 20, E); else { ctx.translate(z.x, z.y); ctx.scale(E, E); ctx.translate(-q.x, -q.y); maleBelag(q); } ctx.restore(); return; }
    const art = artVon(z.n, d.g); if (art === 'sosse') { const l = lage(pre + 'flasche_' + z.n); ctx.save(); ctx.translate(z.x, z.y); ctx.rotate(Math.PI - .5); ctx.translate(-l.x - l.w / 2, -l.y + 4); male(pre + 'flasche_' + z.n); ctx.restore(); } else if (G().art === 'stapel') bild('b_' + z.n, z.x, z.y + 20, E); else if (art === 'streu') { for (let i = 0; i < 4; i++) bild(zutatBild(z.n, i), z.x + [-18, 16, 4, -6][i], z.y - 40 + [0, 6, -18, 16][i], ZUTATEN[z.n].gross, i * 1.4); } else maleBelag({ n: z.n, x: z.x, y: z.y - 14, v: 0 });
  }
  function maleSchalen() {
    const s = S(); ctx.save(); ctx.translate(0, (1 - schieb) * 260); for (const q of schalen()) {
      const art = artVon(q.n, d.g), w0 = feder('s_' + q.n).w, stapel = G().art === 'stapel', an = tube === q.n, zu = fehler?.n === q.n && fehler.art === 'fehlt'; ctx.save(); ctx.translate(q.x, q.y); ctx.scale(1 + w0 * .04, 1 - w0 * .05); if (an || zu) { ctx.fillStyle = 'rgba(255,240,190,.85)'; ctx.beginPath(); ctx.arc(0, -8, 100 + Math.sin(zeit * 5) * 4, 0, 7); ctx.fill(); }
      if (art === 'sosse') { schatten(0, 76, 60, .3); bild('flasche_' + q.n, 0, 78 - (an ? 10 : 0), .95); } else if (stapel) { schatten(0, 40, 100, .25); bild('teller', 0, 22, .41, 0, .19); if (q.n === 'sosse') maleMittig(pre + 'b_sosse', 0, 0, 150); else [1, 0].forEach(i => maleMittig(pre + 'b_' + q.n, 0, 6 - i * -14 - 14, 176)); } else { schatten(0, 84, 90, .3); const g = Math.min(1.15, q.b / 88); for (let i = 0; i < (q.n === 'streusel' ? 16 : 5); i++) maleMittig(pre + zutatBild(q.n, i), [-44, 42, 0, -22, 24][i % 5] + (i > 4 ? (i * 7) % 25 - 12 : 0), [-4, -6, -30, 6, 8][i % 5] - (i > 4 ? (i * 5) % 17 : 0), ({ eis: 104, sahne: 92, streusel: 46, olive: 56, blaubeere: 62 }[q.n] || 80), [-.4, .5, .1, .3, -.3][i % 5] * (i > 4 ? 3 : 1)); bild('schale', 0, 86, g); }
      ctx.restore();
    }
    ctx.restore(); const an = d.belag.length > 0, q = 1 + feder('glocke').w * .05 + (an && !pruefe(d, w) ? Math.sin(zeit * 4) * .04 : 0); ctx.save(); ctx.globalAlpha = Math.min(1, schieb) * (an ? 1 : .6); ctx.translate(...GLOCKE); ctx.scale(q, q); kreis(0, 0, 104, { an }); maleMittig(pre + (s.weiter || 'glocke'), 0, s.weiter ? 0 : -6, 140); ctx.restore();
  }
  return sz;
}
