// Katzenpflege im Katzenkorb: Drei Katzen zeigen in Blasen, was sie brauchen. Das passende Ding hinziehen, dann füllt sich ihr Herz. Falsches hüpft einfach zurück.
import { PUNKTE, imRaum, ctx, male, lage, klang, sage, spricht, stand, speichere } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, klemme, zufall, glatt, verdiene, gibMuenzen } from './effekte.js';
import { kreis } from './ankleide.js';
import { KATZEN } from '../daten/katzen.js';
import { BEDUERFNISSE, STUFEN, LANG, HILFE, pflegeLohn } from '../daten/pflege.js';

const pre = 'pflege_d_', PLAETZE = [372, 800, 1228], BODEN = 850, M = 1.7, ABLAGE = 1132, NOCHMAL = [960, 1040], ZURUECK = [640, 1040], KNOPF = 112;
const mische = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
/** Drei Katzen: eigene und solche, die noch ein Zuhause suchen. Möglichst andere als beim letzten Mal. */
function waehle(alt) {
  const neu = l => mische(l).sort((a, b) => alt.includes(a) - alt.includes(b)), mein = neu(stand.katzen.filter(k => KATZEN[k])), frei = neu(Object.keys(KATZEN).filter(k => !stand.katzen.includes(k))), n = Math.min(mein.length, frei.length ? 1 + (Math.random() < .5) : 3), l = [...mein.slice(0, n), ...frei.slice(0, 3 - n)];
  return mische([...l, ...mein.slice(n)].slice(0, 3));
}
let jetzt = [], dann = null;
/** Bilder, die gebraucht werden: die Katzen dieser Runde und schon die der nächsten. */
export const pflegeKatzen = () => { dann ||= waehle(jetzt); return [...new Set([...jetzt, ...dann])]; };
/** Sechs Bedürfnisse, je Katze zwei verschiedene. Müde kommt immer zuletzt. */
function verteile(arten) {
  const kurz = arten.filter(a => !LANG.includes(a));
  for (;;) { const l = [...arten]; while (l.length < 6) l.push(kurz[Math.random() * kurz.length | 0]); const m = mische(l), p = [0, 1, 2].map(i => m.slice(i * 2, i * 2 + 2)); if (p.every(([a, b]) => a !== b)) return p.map(q => q[0] === 'muede' ? [q[1], q[0]] : q); }
}
const ZOTTEL = [[-24, -166, -.5], [20, -168, .5], [-49, -122, -1.4], [40, -120, 1.4], [-46, -52, -1.3], [48, -50, 1.3], [2, -72, .2]], DRECK = [[-27, -146, 0, 1], [24, -70, 1, 1.1], [-26, -38, 2, 1.05], [28, -118, 1, .75], [12, -20, 0, .8], [-40, -78, 1, .8]];

export function bauePflege(welt) {
  jetzt = dann || waehle([]); dann = waehle(jetzt); const s = stand.pflege ||= { runde: 0, kann: {} }, h = welt.helena, f = {}, feder = k => f[k] ||= new Feder(0, 170, 8), plan = verteile(STUFEN[Math.min(s.runde, STUFEN.length - 1)]);
  let phase = 'spiel', t = 0, zeit = 0, zug = null, ruhe = 0, falsch = 0, falschHier = 0, gesagt = null, lohn = 0, reibTon = 0, lob = 0, schluss = 0; const flug = [];
  const katzen = jetzt.map((wer, i) => ({ wer, i, heim: PLAETZE[i], x: PLAETZE[i], y: BODEN, hoehe: 0, noete: plan[i], nr: 0, schritt: 0, fort: 0, herz: 0, zeigt: 0, pause: .6 + i * .5, uhr: zufall(0, 9), zu: 0, blinzelIn: zufall(1, 4), nein: 0, nick: 0, zottel: 1, dreck: 1, schaum: 0, nass: 0, napf: 0, trinkt: 0, kaut: 0, korb: 0, decke: 0, schlaeft: false, jagd: null, fertig: false, kopf: new Feder(0, 90, 10), stauch: new Feder(0, 240, 11), wippt: new Feder(0, 120, 7) }));
  const not = k => k.noete[k.nr], schritt = k => k.fertig || k.pause > 0 || k.jagd || k.kaut > 0 || k.trinkt > 0 ? null : BEDUERFNISSE[not(k)]?.[k.schritt], hat = (k, n) => k.noete.includes(n), offen = (k, n) => { const i = k.noete.indexOf(n); return i >= 0 && k.nr <= i; };
  const dinge = mische([...new Set(plan.flat().flatMap(n => BEDUERFNISSE[n].map(q => q.ding)))].filter(d => d !== 'hand')), weite = Math.min(210, 1400 / dinge.length), slot = i => [800 + (i - (dinge.length - 1) / 2) * weite, ABLAGE ];
  const mund = k => [k.x - 13 * M, k.y - 103 * M], napfOrt = k => [k.x - 128, k.y + 46], wechsle = p => { phase = p; t = 0; welt.leisteWeg(true); };
  /** Die Katze, der gerade am ehesten geholfen werden soll. */
  const naechste = () => katzen.find(k => schritt(k) && k.fort > 0) || katzen.find(schritt);
  /* ---------- Ein Schritt ist geschafft ---------- */
  function geschafft(k) {
    const n = not(k), alle = BEDUERFNISSE[n], q = alle[k.schritt]; s.kann[q.ding] = 1; ruhe = 0; falschHier = 0; k.fort = 0; k.schritt++; k.zeigt = 0; klang.punkt(k.schritt + k.nr * 3); streue('stern', k.x, k.y - 210, 8);
    if (k.schritt < alle.length) { k.pause = q.ding === 'korb' || q.ding === 'decke' ? .8 : .5; return; }
    k.schritt = 0; k.nr++; k.zu = 2; k.stauch.v = 2.4; klang.schnurren(); streue('herz', k.x, k.y - 260, 10, { v: 130, hoch: 150, g: 40, dauer: 1.7 }); k.wippt.v = 6; if (k.nr >= 2) { k.fertig = true; klang.fanfare(); } else k.pause = 1.7;
    if (!spricht()) sage(n === 'muede' ? 'pf_schlaeft' : n === 'hunger' ? 'pf_lecker' : n === 'schmutz' || n === 'zottel' ? 'pf_glanz' : ['pf_lob_1', 'pf_lob_2'][lob++ % 2]); speichere(); if (katzen.every(k => k.fertig)) schluss = 1.9;
  }
  function ziel() {
    if (phase !== 'spiel') return; wechsle('ziel'); zug = null; lohn = pflegeLohn(falsch); s.runde++; verdiene(lohn); for (const k of katzen) { k.schlaeft = false; k.decke = k.korb = 0; k.stauch.v = 3; } klang.tanz(); klang.schnurren(); imRaum(() => klang.schnurren(), 2300); h.froh = 6;
    sage('pf_ziel').then(() => { if (welt.szene !== sz) return; gibMuenzen(lohn, 800, 380); imRaum(() => { if (phase === 'ziel') { wechsle('ende'); sage('pf_nochmal'); } }, lohn * 1100 + 1300); });
  }
  /** Das Ding war nicht das Richtige: Kopf schütteln, zurückhüpfen, fertig. */
  function nein(k) { k.nein = 1; falsch++; falschHier++; klang.huepf(.6); if (!spricht()) sage(stand.gesehen.pf_nein ? 'pf_hm' : 'pf_nein'); stand.gesehen.pf_nein = 1; }
  const zurueck = z => { flug.push({ n: z.n, x: z.x, y: z.y, t: 0 }); klang.huepf(.8); };
  const nah = (x, y) => katzen.filter(k => !k.jagd && Math.abs(x - k.x) < 185 && y > 400 && y < 930).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  /** Das Ding hat gewirkt und verschwindet: Es liegt gleich wieder auf der Ablage. */
  const verbraucht = () => { const n = zug.n; zug = null; feder('d_' + n).w = -1; };
  function wirf(k, x, y, vx) { const r = Math.abs(vx) > 120 ? Math.sign(vx) : k.i === 2 ? -1 : k.i === 0 ? 1 : Math.random() < .5 ? -1 : 1, a = klemme(k.heim + r * zufall(260, 400), 170, 1400), b = klemme(k.heim - r * zufall(180, 330), 170, 1400); k.jagd = { t: 0, x0: x, y0: y, orte: [a, b], w: 0, n: 0 }; k.zeigt = 0; klang.wusch(); klang.miau(); }
  /** Ball und Katze: hin, zupacken, zurück. */
  function jage(k, dt) {
    const j = k.jagd, vor = 925, [a, b] = j.orte; j.t += dt; const T = j.t, teil = (p, q) => klemme((T - p) / (q - p), 0, 1), bogen = (p, hoch) => Math.sin(p * Math.PI) * hoch;
    if (T < 1.5) { const p = teil(0, .8); j.x = j.x0 + (a - j.x0) * p; j.y = j.y0 + (vor - j.y0) * p - bogen(p, 170); } else { const p = teil(1.5, 2.3); j.x = a + (b - a) * p; j.y = vor - bogen(p, 150); } if (T > 3.2) j.y = vor; j.w += (T < .8 || T > 1.5 && T < 2.3 ? 9 : 0) * dt;
    const lauf = (p, x0, y0, x1, y1) => { k.x = x0 + (x1 - x0) * p; k.y = y0 + (y1 - y0) * p; const n = Math.max(1, Math.round(Math.abs(x1 - x0) / 170)); k.hoehe = p > 0 && p < 1 ? Math.abs(Math.sin(p * n * Math.PI)) * 70 : 0; };
    if (T < 1.5) lauf(teil(.35, 1.45), k.heim, BODEN, a + 60, vor); else if (T < 3) lauf(teil(1.75, 2.75), a + 60, vor, b + 60, vor); else lauf(teil(3.3, 4.3), b + 60, vor, k.heim, BODEN);
    for (const [i, z] of [1.45, 2.8].entries()) if (T > z && j.n === i) { j.n++; k.stauch.v = 3; k.wippt.v = 5; klang.quietsch(); streue('stern', j.x, vor - 40, 7); }
    if (T >= 4.35) { k.x = k.heim; k.y = BODEN; k.hoehe = 0; flug.push({ n: 'wolle', x: b, y: vor, t: 0 }); k.jagd = null; geschafft(k); }
  }
  const sz = {
    name: 'pflege', eigen: true, dinge: [], get mittendrin() { return phase === 'ziel' || phase === 'spiel'; }, get phase() { return phase; }, get lohn() { return lohn; }, get falsch() { return falsch; }, get zug() { return zug; }, katzen, ablage: dinge, slot, schritt, mund, napfOrt, plan, orte: { NOCHMAL, ZURUECK },
    betritt() { wechsle('spiel'); klang.miau(); sage(stand.gesehen.pflege ? 'pf_start_kurz' : 'pf_start'); stand.gesehen.pflege = 1; },
    verlasse() { zug = null; welt.leisteWeg(false); speichere(); },
    tick(dt) {
      zeit += dt; t += dt; for (const k in f) f[k].tick(dt); reibTon -= dt; for (let i = flug.length - 1; i >= 0; i--) if ((flug[i].t += dt / .5) >= 1) { feder('d_' + flug[i].n).v = 4; klang.plumps(.2); flug.splice(i, 1); }
      for (const k of katzen) katzeTick(k, dt); if (phase !== 'spiel') { if (phase === 'ziel' && Math.random() < dt * 8) streue(['herz', 'stern', 'punkt'][Math.random() * 3 | 0], zufall(150, 1450), zufall(150, 600), 3); return; }
      if (schluss > 0 && (schluss -= dt) <= 0) { ziel(); return; } if (zug) wirkt(dt); else ruhe += dt;
      const k = naechste(), q = k && schritt(k); if (q && k.zeigt > .8 && !s.kann[q.ding] && gesagt !== q.ding && !spricht()) { gesagt = q.ding; sage('pf_' + q.ding); }
      if (q && ruhe > HILFE.leuchten && gesagt !== 'warten' && s.kann[q.ding] && !spricht()) { gesagt = 'warten'; klang.glitzer(); }
    },
    male(dt) {
      kulisse(); for (const k of [...katzen].sort((a, b) => a.y - b.y)) maleKatze(k); for (const k of katzen) if (k.jagd) ball(k.jagd); for (const k of katzen) blase(k); maleTeilchen(dt);
      if (phase === 'ende') { knoepfe(); return; } ctx.save(); ctx.translate(800, 1178); male(pre + 'ablage'); ctx.restore(); ablage();
      if (zug && zug.n !== 'hand') { const [x, y] = zeigOrt(zug); maleDing(zug.n, x, y, 1.18, zug.dreh); } for (const q of flug) { const [a, b] = slot(dinge.indexOf(q.n)), e = glatt(Math.min(1, q.t)); maleDing(q.n, q.x + (a - q.x) * e, q.y + (b - 60 - q.y) * e - Math.sin(e * Math.PI) * 130, 1.15 - e * .15, Math.sin(e * 6) * .2); } hilfeHand();
    },
    ab(x, y) {
      ruhe = 0; if (phase === 'ende') { for (const [k, o] of [['nochmal', NOCHMAL], ['zurueck', ZURUECK]]) if (Math.hypot(x - o[0], y - o[1]) < KNOPF + 16) { feder('k_' + k).v = -5; klang.knopf(); welt.oeffne(k === 'zurueck' ? 'katzenkorb' : 'pflege'); return k; } }
      if (phase === 'spiel') { let best = null, d = 130; dinge.forEach((n, i) => { const [a, b] = slot(i), e = Math.hypot(x - a, (y - b + 55) * .8); if (e < d && !weg(n)) { d = e; best = n; } }); if (best) { zug = { n: best, x, y: y - 70, weg: 0, dreh: 0, vx: 0 }; feder('d_' + best).w = 0; klang.stoff(); return best; } }
      const k = katzen.find(k => !k.jagd && Math.abs(x - k.x) < 170 && y > k.y - 350 && y < k.y + 40); if (k) { zug = phase === 'spiel' ? { n: 'hand', x, y, weg: 0, k } : null; if (schritt(k)?.ding !== 'hand') { k.zu = 1.4; k.stauch.v = 2; klang.schnurren(); streue('herz', x, y - 40, 4, { v: 90, hoch: 130, g: 40, dauer: 1.5 }); } return 'katze'; }
      streue('punkt', x, y, 4); return null;
    },
    zieh(x, y) { if (!zug) return; const n = zug.n === 'hand' ? 0 : 70, d = Math.hypot(x - zug.x, y - n - zug.y); zug.vx = zug.vx * .7 + (x - zug.x) * 18; zug.x = x; zug.y = y - n; zug.weg += d; ruhe = 0; },
    los() {
      if (!zug) return; const z = zug; zug = null; if (z.n === 'hand') return; if (z.n === 'wolle') { const l = katzen.filter(k => schritt(k)?.ding === 'wolle').sort((a, b) => Math.abs(a.x - z.x) - Math.abs(b.x - z.x)); if (l.length && z.y < 900) { wirf(l[0], z.x, z.y, z.vx); return; } }
      const k = nah(z.x, z.y); if (k && !z.half && k.pause <= 0 && !k.fertig && schritt(k)?.ding !== z.n) nein(k); zurueck(z);
    },
    hinweis() { if (phase === 'ende') return { ort: NOCHMAL, satz: 'pf_nochmal' }; return null; },
  };
  const weg = n => zug?.n === n || flug.some(q => q.n === n) || n === 'wolle' && katzen.some(k => k.jagd) || n === 'korb' && katzen.some(k => k.korb);
  /** Was das Ding gerade bewirkt. Hin und her streichen zählt den Weg, bloßes Daraufhalten hilft auch, nur langsamer. */
  function wirkt(dt) {
    const z = zug, w = z.weg; z.weg = 0; z.dreh *= 1 - Math.min(1, dt * 10); const k = z.n === 'hand' ? katzen.find(k => Math.abs(z.x - k.x) < 190 && z.y > 480 && z.y < 930) : z.n === 'kanne' ? katzen.find(k => schritt(k)?.ding === 'kanne' && Math.abs(z.x - napfOrt(k)[0]) < 190 && z.y > 420) || nah(z.x, z.y) : nah(z.x, z.y); z.k = k; if (!k) return; const q = schritt(k); if (!q || q.ding !== z.n) return;
    z.half = 1; if (q.art === 'gib') { const [a, b] = z.n === 'leckerli' ? mund(k) : [k.x, k.y - 90]; if (Math.hypot(z.x - a, z.y - b) > (z.n === 'leckerli' ? 105 : 170)) return; verbraucht(); if (q.ding === 'leckerli') { k.kaut = 1.7; k.pause = 1.7; klang.mampf(); imRaum(() => klang.mampf(), 700); } else { if (q.ding === 'korb') { k.korb = .01; klang.plumps(.4); } else { k.decke = .01; klang.stoff(); } geschafft(k); } return; }
    if (q.art === 'giess') { z.dreh = -.95; k.fort += dt / q.dauer; k.napf = Math.max(k.napf, k.fort); const [a, b] = napfOrt(k); if (Math.random() < dt * 40) steige(pre + 'milchtropfen', a + zufall(-14, 14), b - 150); if (reibTon < 0) { reibTon = .5; klang.blubb(); } if (k.fort >= 1) { zurueck(z); zug = null; k.trinkt = 1.8; k.pause = 1.9; klang.mampf(); imRaum(() => klang.mampf(), 800); } return; }
    if (q.art === 'dusch') { k.fort += dt / q.dauer; for (let i = 0; i < 2; i++) if (Math.random() < dt * 45) steige('tropfen', k.x + zufall(-90, 90), k.y - zufall(180, 330)); k.schaum = Math.min(k.schaum, 1 - k.fort); k.dreck = Math.min(k.dreck, 1 - k.fort * 1.4); k.nass = 1; if (reibTon < 0) { reibTon = .7; klang.fluester(); klang.blubb(); } }
    if (q.art === 'reib') { k.fort += Math.min(w, 90) / q.weg + dt * .07; if (w > 4) { k.wippt.v += klemme(z.vx / 900, -.6, .6); if (reibTon < 0) { reibTon = .34; z.n === 'hand' ? klang.schnurren() : klang.stoff(); if (z.n === 'hand') reibTon = 1.8; } if (Math.random() < dt * 9) steige(z.n === 'schwamm' ? 'blase' : z.n === 'hand' ? 'herz' : 'stern', z.x + zufall(-50, 50), z.y); } if (z.n === 'buerste') k.zottel = Math.min(k.zottel, 1 - k.fort); if (z.n === 'schwamm') k.schaum = Math.max(k.schaum, k.fort); if (z.n === 'handtuch') k.nass = Math.min(k.nass, 1 - k.fort); if (z.n === 'hand' || k.fort > .5) k.zu = Math.max(k.zu, .4); }
    if (k.fort >= 1) { if (z.n === 'buerste') { k.zottel = 0; for (let i = 0; i < 3; i++) imRaum(() => streue('stern', k.x + zufall(-90, 90), k.y - zufall(80, 300), 6), i * 180); klang.glitzer(); } if (z.n === 'schwamm') k.schaum = 1; if (z.n === 'brause') k.schaum = k.dreck = 0; if (z.n === 'handtuch') k.nass = 0; if (z.n === 'hand') { k.schlaeft = true; klang.fluester(); } else zurueck(z); zug = null; geschafft(k); }
  }
  function katzeTick(k, dt) {
    k.uhr += dt; k.pause -= dt; k.zu -= dt; k.nein = Math.max(0, k.nein - dt * 1.1); const isst = k.kaut > 0 || k.trinkt > 0; k.kaut = Math.max(0, k.kaut - dt); k.trinkt = Math.max(0, k.trinkt - dt); if (isst && !k.kaut && !k.trinkt) geschafft(k); if (k.trinkt > 0) k.napf = Math.max(0, k.trinkt / 1.8); if (k.korb) k.korb = Math.min(1, k.korb + dt * 3); if (k.decke) k.decke = Math.min(1, k.decke + dt * 3);
    k.zeigt += ((schritt(k) && phase === 'spiel' && !(zug?.half && zug.k === k) ? 1 : 0) - k.zeigt) * Math.min(1, dt * 7); k.herz += (Math.min(2, k.nr) / 2 - k.herz) * Math.min(1, dt * 3); if (k.jagd) jage(k, dt); if (k.nass > .1 && Math.random() < dt * 5 * k.nass) steige('tropfen', k.x + zufall(-80, 80), k.y - zufall(90, 260));
    if (k.schlaeft && Math.random() < dt * 1.1) steige('herz', k.x - 60, k.y - 130); k.blinzelIn -= dt; if (k.blinzelIn < -.15) k.blinzelIn = zufall(2.4, 6);
    const blick = zug ? klemme((zug.x - k.x) / 420, -1, 1) * .13 : Math.sin(k.uhr * .7) * .04; k.kopf.ziel = k.nein > 0 ? Math.sin(k.uhr * 17) * .24 * k.nein : k.kaut > 0 ? Math.sin(k.uhr * 15) * .07 : k.trinkt > 0 ? -.34 + Math.sin(k.uhr * 13) * .05 : k.zu > 0 ? .1 : blick; if (k.nein > 0) k.kopf.w = k.kopf.ziel;
    if (phase === 'ziel') { const p = zeit * 5.2 + k.i * 1.1; k.hoehe = Math.abs(Math.sin(p)) * 46; k.wippt.ziel = Math.sin(p) * .5; k.zu = .3; } else { k.wippt.ziel = 0; if (!k.jagd) k.hoehe = 0; }
    k.stauch.ziel = Math.sin(k.uhr * 1.8) * .012 + (k.zu > 0 ? .02 : 0); for (const q of [k.kopf, k.stauch, k.wippt]) q.tick(dt);
  }
  /* ---------- Zeichnen ---------- */
  function kulisse() { male('katzenkorb_wand'); male('katzenkorb_boden'); for (const n of ['bild', 'regal', 'uhr', 'glas', 'kanne', 'kratzbaum', 'laufrad', 'laufradfuss', 'bank', 'polster1', 'polster2', 'polster3', 'korb', 'tipi', 'polster7', 'polster8', 'polster9']) male('katzenkorb_d_' + n); }
  const an = (n, x, y, g = 1, w = 0) => { if (g <= .01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(w); ctx.scale(g, g); male(n); ctx.restore(); };
  function maleKatze(k) {
    const P = PUNKTE[k.wer + '_gelenke'], st = k.stauch.w * .5, zu = k.schlaeft || k.zu > 0 || k.kaut > 0 || k.blinzelIn < 0 || k.trinkt > 0 || not(k) === 'muede' && !k.fertig && Math.sin(k.uhr * 1.6) > -.1, liegt = k.decke > 0 && (k.korb > 0); schatten(k.heim, BODEN + 26, 190, .4); an(pre + 'polster_' + k.i, k.heim, BODEN + 36);
    if (k.korb) { const g = .6 + .3 * glatt(k.korb); an(pre + 'korb_h', k.x, k.y + 22, g); } if (k.jagd) schatten(k.x, k.y - 4, 165 * (1 - k.hoehe / 260), .45);
    ctx.save(); ctx.translate(k.x, k.y - k.hoehe * 1.4 + (k.korb ? -4 : 0)); ctx.rotate(k.wippt.w * .13);
    if (liegt) { const a = Math.sin(k.uhr * 1.7) * .018 + st; ctx.translate(-10, -14); ctx.scale(1.5 * (1 - a * .4), 1.5 * (1 + a)); male(k.wer + '_schlaf'); ctx.save(); ctx.translate(46, 30 - (1 - glatt(k.decke)) * 60); ctx.globalAlpha *= Math.min(1, k.decke * 2); ctx.scale(.72, .7 * (1 + Math.sin(k.uhr * 1.7) * .02)); male(pre + 'decke_an'); ctx.restore(); }
    else {
      ctx.scale(M * (1 + st), M * (1 - st)); const dreh = ([x, y], w) => { ctx.translate(x, y); ctx.rotate(w); ctx.translate(-x, -y); }; ctx.save(); dreh(P.schwanz, Math.sin(k.uhr * (k.zu > 0 ? 3.2 : 1.5)) * .16); male(k.wer + '_schwanz'); ctx.restore(); male(k.wer + '_koerper'); ueber(k, false); ctx.save(); if (k.trinkt > 0) ctx.translate(-10, 16); dreh(P.hals, k.kopf.w); male(k.wer + (zu ? '_kopf_zu' : '_kopf_offen')); ueber(k, true); ctx.restore();
    }
    ctx.restore(); if (k.korb) an(pre + 'korb_v', k.x, k.y + 22, .6 + .3 * glatt(k.korb));
    if (not(k) === 'durst' && k.pause < .8 && !k.fertig || k.trinkt > 0) { const [a, b] = napfOrt(k); schatten(a, b - 2, 80, .4); an(pre + 'napf_0', a, b); for (const [n, v] of [['napf_1', k.napf * 2.2], ['napf_2', k.napf * 2 - 1]]) if (v > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, v); an(pre + n, a, b); ctx.restore(); } }
    if (k.kaut > .1 && Math.random() < .12) { const [a, b] = mund(k); steige(pre + 'kruemel', a + zufall(-20, 20), b + 14); } if (k.kaut > .8) { const [a, b] = mund(k); maleMittig(pre + 'leckerli', a - 8, b + 12, 110 * (k.kaut - .7)); }
  }
  /** Zotteln, Dreck und Schaum auf dem Fell, getrennt für Kopf (oberhalb des Halses) und Körper. */
  function ueber(k, oben) {
    const teil = l => l.map((q, i) => [q, i]).filter(([q]) => q[1] < -100 === oben);
    if (hat(k, 'zottel') && offen(k, 'zottel')) for (const [[x, y, w], i] of teil(ZOTTEL)) an('pflege_z_' + k.wer, x, y + 4, .62 * klemme(k.zottel * ZOTTEL.length - i, 0, 1), w + Math.sin(k.uhr * 2 + i) * .06);
    if (hat(k, 'schmutz') && offen(k, 'schmutz')) { for (const [[x, y, n, g], i] of teil(DRECK)) if (k.dreck > 0) { ctx.save(); ctx.globalAlpha *= klemme(k.dreck * 1.3, 0, 1); an(pre + 'matsch_' + n, x, y + 18, .5 * g, i); ctx.restore(); } for (const [[x, y], i] of teil([...DRECK, ...ZOTTEL])) an(pre + 'schaum', x, y + 20, .62 * klemme(k.schaum * 13 - (i * 5) % 13, 0, 1)); }
  }
  function blase(k) {
    const oben = 330 + Math.sin(k.uhr * 1.7) * 5, hx = k.heim - 98, hell = naechste() === k && ruhe > HILFE.leuchten ? 1 + Math.sin(zeit * 6) * .05 : 1;
    if (phase !== 'ende') { const g = 134 * (1 + k.wippt.w * .04 + (k.fertig ? Math.sin(zeit * 4) * .04 : 0)); ctx.save(); ctx.translate(hx, oben + 10); const l = lage(pre + 'herz_leer'), q = g / l.w; ctx.scale(q, q); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(pre + 'herz_leer'); const v = lage(pre + 'herz'); if (k.herz > .01) { ctx.beginPath(); ctx.rect(v.x - 9, v.y + v.h * (1 - k.herz) - 2, v.w + 18, v.h * k.herz + 9); ctx.clip(); male(pre + 'herz'); } ctx.restore(); }
    if (k.zeigt < .03 || phase !== 'spiel') return; const q = schritt(k) || BEDUERFNISSE[not(k)]?.[k.schritt]; if (!q) return; const x = k.heim + 62, g = k.zeigt * hell; ctx.save(); ctx.translate(x, oben); ctx.scale(g, g); kreis(-34, 128, 11, {}); kreis(-22, 104, 17, {}); kreis(0, 0, 88, {}); bildchen(q.ding, 0, 0, 118); ctx.restore();
  }
  /** Bild eines Dings, passend in einen Kreis oder auf die Ablage. */
  function bildchen(n, x, y, g, w = 0) { if (n === 'korb') { ctx.save(); ctx.translate(x, y + g * .2); ctx.rotate(w); const m = g / 470; ctx.scale(m, m); male(pre + 'korb_h'); male(pre + 'korb_v'); ctx.restore(); return; } maleMittig(pre + n, x, y, g, w); }
  const GROSS = { leckerli: 138, kanne: 150, buerste: 160, schwamm: 140, brause: 160, handtuch: 140, wolle: 128, korb: 186, decke: 148 };
  const maleDing = (n, x, y, g = 1, w = 0) => bildchen(n, x, y, GROSS[n] * g, w), zeigOrt = z => { if (z.k && z.half && z.n === 'kanne' && z.dreh < -.5) { const [a, b] = napfOrt(z.k); return [a + 66, b - 205]; } if (z.k && z.n === 'brause' && z.half) return [klemme(z.x, z.k.x - 60, z.k.x + 110) + 20, Math.min(z.y, z.k.y - 330)]; return [z.x, z.y]; };
  const hoch = n => { if (n === 'korb') return 74; const l = lage(pre + n); return GROSS[n] * Math.min(1, l.h / l.w); };
  function ablage() {
    const k = naechste(), q = k && schritt(k), hilft = q && !zug && (ruhe > HILFE.leuchten || falschHier >= HILFE.falsch || !s.kann[q.ding] && k.zeigt > .8) ? q.ding : null;
    dinge.forEach((n, i) => { if (weg(n)) return; const [x, y] = slot(i), d = feder('d_' + n).w, hups = n === hilft ? Math.abs(Math.sin(zeit * 4)) * 14 : 0; schatten(x, y - 2, 74, .4); if (n === hilft) { ctx.save(); ctx.globalAlpha *= .55 + Math.sin(zeit * 6) * .25; kreis(x, y - 60, 92, { an: true }); ctx.restore(); if (Math.random() < .07) steige('stern', x + zufall(-60, 60), y - 90); } maleDing(n, x, y - hoch(n) / 2 - hups, klemme(1 + d * .5, .05, 1.3)); });
  }
  /** Eine Hand macht vor, was zu tun ist: bei jeder neuen Sache und nach langem Warten. */
  function hilfeHand() {
    const k = naechste(), q = k && schritt(k); if (!q || zug || k.zeigt < .8 || phase !== 'spiel' || !(ruhe > HILFE.hand || !s.kann[q.ding] && ruhe > 1.2)) return; const p = (zeit * .45) % 1, streich = q.art === 'reib', i = dinge.indexOf(q.ding), von = i < 0 ? [k.x + 40, k.y - 40] : slot(i), bis = q.ding === 'leckerli' ? mund(k) : q.ding === 'kanne' ? [napfOrt(k)[0] + 60, napfOrt(k)[1] - 170] : q.ding === 'wolle' ? [k.x + (k.i === 2 ? -170 : 170), 700] : [k.x, k.y - 150], e = glatt(klemme(p * 1.7, 0, 1)), rub = p > .58 && streich ? Math.sin((p - .58) * 30) * 75 : 0;
    const x = von[0] + (bis[0] - von[0]) * e + rub, y = von[1] - 40 + (bis[1] - von[1] + 40) * e; ctx.save(); ctx.globalAlpha = klemme(Math.min(p * 8, (1 - p) * 8), 0, 1); if (i >= 0) { ctx.save(); ctx.globalAlpha *= .75; maleDing(q.ding, x, y - 40, .95); ctx.restore(); } ctx.translate(x, y); ctx.rotate(-.2); male(pre + 'hand'); ctx.restore();
  }
  function ball(j) { schatten(j.x, 928, 62, .35); ctx.save(); ctx.translate(j.x, j.y - 40); ctx.rotate(j.w); maleMittig(pre + 'wolle', 0, 0, 118); ctx.restore(); }
  function knoepfe() { for (const [k, [x, y]] of [['nochmal', NOCHMAL], ['zurueck', ZURUECK]]) { const g = Math.min(1, t * 4) * (1 + feder('k_' + k).w * .06 + (k === 'nochmal' ? Math.sin(zeit * 4) * .03 : 0)); ctx.save(); ctx.translate(x, y); ctx.scale(g, g); kreis(0, 0, KNOPF, { an: k === 'nochmal' }); maleMittig(k === 'nochmal' ? pre + 'nochmal' : 'ganz_tiger', 0, -2, k === 'nochmal' ? 132 : 158); ctx.restore(); } }
  return sz;
}
