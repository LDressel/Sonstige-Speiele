// Ein Zimmer aus daten/raeume.js: jedes Ding hat eigene Bewegung und eigenen Klang
import { ctx, male, lage, gibt, PUNKTE, klang, sage, stand, speichere, spricht } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, mitFeder, kasten, klemme, zufall, gibMuenzen, verdiene } from './effekte.js';
import { RAEUME } from '../daten/raeume.js';
import { KATZEN } from '../daten/katzen.js';
import { macheSachen, maleInhalt } from './sachen.js';
import { Heimkatze, Kaufkatze, plaetze, greifKatze } from './katzen.js';
import { macheStellen } from './stellen.js';
import { macheLeben } from './leben.js';
import { gaesteIn, merkeOrte } from './wo.js';
import { maleSchild } from './kaufen.js';

export const BODEN = { x: [200, 1420], y: [860, 1005] };
export function baueRaum(name, welt) {
  const R = RAEUME[name], P = PUNKTE[name + '_punkte'], pre = name + '_d_', hz = P._horizont[1], fy = P._fuss[1], dinge = [], nach = {};
  let zeit = 0, tanz = 0, taste = 0; const schwarm = [];                        // schwarm: herausgesprungene Dinge
  for (const n of P._folge) {
    const d = R.dinge[n]; if (!d) continue; const mehr = gibt(pre + n + '_0'); let zahl = 0; while (gibt(pre + n + '_' + zahl)) zahl++;
    const bild = i => pre + n + (mehr ? '_' + i : ''), l = lage(bild(0)), oben = d.haengt || d.art === 'pendel' || d.art === 'faden';
    const o = { n, d, l, y: P[n][2], fuss: P[n], gross: 1, inhalt: null, neu: null, z: d.art === 'tor' && stand.orte[name] ? 1 : 0, zahl, bild, tipps: 0, f: new Feder(0, oben ? 60 : 190, oben ? 2.6 : 7), h: 0, vh: 0, strom: 0, weg: null, zugW: 0, zugZiel: 0,
      anker: oben ? [l.x + l.w / 2, l.y] : [l.x + l.w / 2, l.y + l.h],
      kasten(x, y) { const k = lage(bild(o.z)), r = Math.max(6, (84 - Math.min(k.w, k.h)) / 2); const oy = d.haengt || d.art === 'faden' ? Math.max(k.y, -60) : k.y; return x > k.x - r && x < k.x + k.w + r && y > oy - r && y < k.y + k.h + r; } };
    dinge.push(o); nach[n] = o;
  }
  let sachen = null, stellen = null;
  const lok = (o, x, y) => { const [a, b] = sachen.fuss(o), k = sachen.k(o); return [o.anker[0] + (x - a) / k, o.anker[1] + (y - b) / k]; }, welts = (o, x, y) => { if (!sachen) return [x, y]; const [a, b] = sachen.fuss(o), k = sachen.k(o); return [a + (x - o.anker[0]) * k, b + (y - o.anker[1]) * k]; };
  const ausstatten = o => { o.kasten ||= (x, y) => { const l = o.l, r = Math.max(8, (84 - Math.min(l.w, l.h)) / 2); return x > l.x - r && x < l.x + l.w + r && y > l.y - r && y < l.y + l.h + r; }; o.trifft = (x, y) => !o.halter && o.kasten(...lok(o, x, y)); o.z ||= 0; o.weg = o.weg || null; o.zug_ = 0; Object.defineProperty(o, 'ort', { configurable: true, get: () => welts(o, o.l.x + o.l.w / 2, o.l.y + o.l.h / 2) }); };
  const punktIn = (o, x, y) => welts(o, o.l.x + o.l.w * x, o.l.y + o.l.h * y);
  function wirf(o, [b, x, y, hoch], geheim) {
    if (schwarm.some(s => s.b === b)) return; const [px, py] = punktIn(o, x, y), m = (o.y - hz) / (fy - hz);
    schwarm.push({ b, x: px, y: py, m, hoch: geheim ? 0 : hoch, t: 0, dauer: geheim ? 4.2 : b === 'kuckuck' ? 1.6 : 1.15, geheim, dir: Math.random() < .5 ? -1 : 1, o, grund: o.y, stauch: new Feder(0, 220, 8) });
  }
  function tipp(o) {
    const d = o.d; if (d.art === 'still' && !d.klang) return false; if (sachen.geraete.tipp(o)) return true;
    if (d.art === 'tor') { o.f.v = 1.6; klang.klopf(); welt.tor(name); return true; }
    const alt = o.z; o.tipps++; if (o.d.fuer) { nach[o.d.fuer].tipps++; }
    if (d.art === 'schalter') { o.z = (o.z + 1) % o.zahl; o.f.v = d.haengt ? .9 : .8; }
    else if (d.art === 'huepf') { if (o.h <= 0) o.vh = d.hoch ? 780 : 430; o.f.v = -2; }
    else if (d.art === 'pendel') o.f.v = (Math.random() < .5 ? -1 : 1) * 1.7;
    else if (d.art === 'flug') { if (!o.weg) o.weg = { t: 0 }; }
    else if (d.art === 'faden') { o.f.v = .4; o.vh = o.h > 0 ? 0 : 1; o.weg = { t: 0 }; }
    else if (d.art === 'zieh') o.zugZiel = o.zugZiel ? 0 : 1;
    else if (d.art === 'dreh') o.f.v = 5.5; else o.f.v = 1.9;
    const k = Array.isArray(d.klang) ? d.klang[o.z] : d.klang; if (k) klang[k](k === 'taste' ? taste++ : k === 'plumps' ? .6 : k === 'klick' ? o.z : undefined);
    if (d.p && !(d.art === 'schalter' && !o.z && o.zahl === 2)) streue(d.p, ...o.ort, 6, { gross: .65 });
    if (d.strom) o.strom = d.strom[3]; if (d.tanz) { tanz = d.tanz; raum.freude(d.tanz); }
    const s = Array.isArray(d.satz) ? d.satz[o.z] : d.satz; if (s && alt !== o.z) sage(s);
    const g = d.geheim || (d.fuer && nach[d.fuer].d.geheim), wo = d.fuer ? nach[d.fuer] : o;
    if (g && wo.tipps >= g[3]) { wo.tipps = 0; geheimnis(wo, g); } else if (d.wirf) wirf(o, d.wirf);
    if (d.szene) setTimeout(() => welt.oeffne(d.szene), 420); else raum.freude(.9);
    return true;
  }
  function geheimnis(o, g) {
    if (schwarm.some(s => s.b === g[0])) return; wirf(o, [g[0], g[1], g[2], 0], true); klang[g[4]](); const neu = !stand.geheim[name]; stand.geheim[name] = 1; if (neu) verdiene(1);
    sage(neu ? ['g_' + name, 'muenze_gefunden'] : 'g_' + name).then(() => { if (neu && welt.szene === raum) gibMuenzen(1, 800, 520, { zaehlen: false }); }); raum.freude(3);
  }
  const gaeste = gaesteIn(name, welt, R.gast && [R.gast[1], R.gast[2]]), alle = () => [welt.helena, ...gaeste];
  const steht = new Set(P._auf || []), katzen = [];
  { const da = [[R.start[0], R.start[1]], ...gaeste.map(g => [g.x, g.y]), ...(R.katze ? [R.katze] : [])], mein = stand.katzen.filter(k => welt.katzenOrt[k] === name), pl = plaetze(mein.length, da); mein.forEach((k, i) => pl[i] && katzen.push(new Heimkatze(k, ...pl[i], hz, fy))); }
  if (R.verkauf) for (const k in KATZEN) if (!stand.katzen.includes(k)) katzen.push(new Kaufkatze(k, P[KATZEN[k].platz], hz, fy));
  const licht = nach.lampe || nach.leuchter || nach.mond, tiger = R.katze && new Heimkatze('tiger', ...R.katze, hz, fy); if (tiger) { tiger.schlaf = 0; katzen.push(tiger); }
  const raum = {
    name, start: R.start, boden: BODEN, dinge, nach, gaeste, get gast() { return gaeste[0]; }, katzen, hz, fy, steht, ausstatten, get tanzt() { return tanz > 0; }, get sachen() { return sachen; }, get stellen() { return stellen; }, imKasten: (o, x, y, r = 0) => { const [a, b] = lok(o, x, y), l = o.l; return a > l.x - r && a < l.x + l.w + r && b > l.y - r && b < l.y + l.h + r; }, get leben() { return leben; }, verlasse() { merkeOrte(raum); sachen.verlasse(); stellen.verlasse(); }, hell: 0, lichtOrt: licht && [licht.l.x + licht.l.w / 2, licht.l.y + licht.l.h / 2 + 30],
    ebenen: { vorne: name + '_vorne' },
    freude(t) { const h = welt.helena; h.froh = Math.max(h.froh, t); if (t > 1.2) { if (!h.ziel) h.huepf(430); for (const g of gaeste) { g.froh = t; if (!g.ziel) g.huepf(430); } } },
    tick(dt) {
      zeit += dt; tanz -= dt; if (licht) raum.hell += (licht.z - raum.hell) * Math.min(1, dt * 7); if (tanz > 0) for (const p of alle()) if (!p.ziel && !p.an && Math.sin(zeit * 9 + (p === welt.helena ? 0 : 1.5)) > .95) p.huepf(330);
      for (const g of gaeste) g.tick(dt); sachen.tick(dt); stellen.tick(dt); for (const k of katzen) { k.tick(dt); k.schau = (welt.helena.x - k.x) / 400; } leben.tick(dt); const tor = dinge.find(o => o.d.art === 'tor'); if (tor && stand.orte[name] && !tor.z) { tor.z = 1; tor.f.v = 3; }
      for (const o of dinge) {
        const d = o.d; o.f.tick(dt); if (!o.faellt && !o.amFinger && (o.vh || o.h > 0) && d.art !== 'faden') { o.h += o.vh * dt; o.vh -= 1900 * dt; if (o.h <= 0) { o.h = 0; o.vh = 0; o.f.v = 2.2; klang.plumps(.2); } }
        if (d.immer && d.art === 'pendel' && Math.abs(o.f.w) < .3) o.f.w = Math.sin(zeit * 2.4) * d.immer;
        if (o.weg) { o.weg.t += dt / (d.art === 'faden' ? 2.2 : 3.6); if (o.weg.t >= 1) o.weg = null; }
        o.zugW += klemme(o.zugZiel - o.zugW, -dt * 2.2, dt * 2.2);
        if (o.strom > 0) { o.strom -= dt; if (Math.random() < dt * (d.strom[0] === 'tropfen' ? 22 : 7)) { const [x, y] = punktIn(o, d.strom[1], d.strom[2]); steige(d.strom[0], x + zufall(-.12, .12) * (d.strom[0] === 'tropfen' ? 60 : o.l.w * .9), y); } }
        if (d.dauer && o.z === d.dauer[3] && Math.random() < dt * 2.2) { const [x, y] = punktIn(o, d.dauer[1], d.dauer[2]); steige(d.dauer[0], x + zufall(-40, 40), y); }
        if (d.lockt && Math.random() < dt * 1.3) steige('stern', o.ort[0] + zufall(-.4, .4) * o.l.w, o.ort[1] + zufall(-.3, .2) * o.l.h);
      }
      for (let i = schwarm.length - 1; i >= 0; i--) { const s = schwarm[i]; s.t += dt; s.stauch.tick(dt); if (s.t > s.dauer) schwarm.splice(i, 1); }
    },
    maleHinten() { male(name + '_wand'); },
    maleDinge(vorDinge) {                                                       // vorDinge: Figuren mit [y, objekt], werden nach Tiefe einsortiert
      male(name + '_boden'); const f = [...vorDinge, ...katzen.map(k => [k.tiefe ?? k.y, k])], alle = [...dinge.filter(o => !o.halter && !o.amFinger).map((o, i) => [sachen.tiefe(o), { male: () => this.maleDing(o) }]), ...f]; alle.sort((a, b) => a[0] - b[0]).forEach(q => q[1].male());
      if (R.verkauf) for (const k of katzen) if (k.fest) maleSchild(welt, k.x, k.y + 34, KATZEN[k.wer].preis, .82);
    },
    maleVorneDinge() { leben.male(); for (const o of dinge) if (o.amFinger) this.maleDing(o); },
    maleDing(o) {
      if (o.neu || o.gross !== 1 || o.kipp || o.faellt) { const [a, b] = sachen.fuss(o), k = sachen.k(o); if (!o.amFinger && !o.kipp) schatten(a, b - 4, o.l.w * k * .5, .34 * (1 - Math.min(.8, o.h / 300))); ctx.save(); ctx.translate(a, b - (o.d.art === 'huepf' && !o.faellt ? 0 : o.h)); if (o.kipp) ctx.rotate(o.kipp); ctx.scale(k, k); if (o.dreh) { ctx.translate(0, -o.l.h / 2); ctx.rotate(o.dreh); ctx.translate(0, o.l.h / 2); } ctx.translate(-o.anker[0], -o.anker[1]); this.maleDing2(o, true); ctx.restore(); } else this.maleDing2(o, false);
    },
    maleDing2(o, neu) {
      const d = o.d; for (const s of schwarm) if (s.o === o && d.hinten) maleSchwarm(s); const [ax, ay] = o.anker;
      if (!neu && (steht.has(o.n) || (d.art === 'huepf' && name !== 'esszimmer')) && !d.fuer && !d.imWasser) schatten(ax, ay - 5, o.l.w * .56 * (1 - Math.min(.6, o.h / 260)), .42 * (1 - Math.min(.8, o.h / 200)));
      ctx.save();
      if (o.h > 0 && d.art === 'huepf' && !o.faellt) ctx.translate(0, -o.h);
      if (d.art === 'pendel' || d.haengt) mitFeder(ax, d.haengt ? ay - 200 : ay, 0, o.f.w * (d.haengt ? .1 : d.immer ? .5 : .13), () => male(o.bild(o.z)));
      else if (d.art === 'dreh') mitFeder(ax, ay, -Math.abs(o.f.w) * .05, o.f.w * .25, () => male(o.bild(o.z)));
      else if (d.art === 'flug') { const t = o.weg ? o.weg.t : 0, w = t * 6.283, e = Math.sin(Math.min(1, t * 1) * Math.PI), x = -Math.sin(w) * 430 * e, y = -Math.sin(w * .5) * 260 * e + Math.sin(zeit * 3) * (d.immer ? 9 : 4); ctx.translate(ax + x, ay + y); ctx.rotate(Math.cos(w) * .3 * e); ctx.scale(d.immer ? 1 : 1, d.immer ? 1 + Math.sin(zeit * (o.weg ? 20 : 6)) * .07 : 1); ctx.translate(-ax, -ay); male(o.bild(o.z)); if (o.weg && Math.random() < .25) steige('stern', ax + x, ay + y - o.l.h / 2); }
      else if (d.art === 'faden') { const t = o.weg ? Math.sin(o.weg.t * Math.PI) : 0; ctx.translate(Math.sin(zeit * 1.3) * 4, t * 260 + Math.sin(zeit * 2) * 5); mitFeder(ax, ay - 300, 0, o.f.w * .1, () => { if (t > 0) { ctx.fillStyle = '#fff3e2'; ctx.fillRect(ax - 1.5 - (ax - o.l.x - o.l.w / 2), o.l.y - 270, 3, 275); } male(o.bild(0)); }); }
      else if (d.art === 'zieh') { const k = 1 - .62 * (o.zugW * o.zugW * (3 - 2 * o.zugW)); ctx.translate(o.l.x + o.l.w, 0); ctx.scale(k + Math.sin(zeit * 1.4) * .004, 1); ctx.translate(-o.l.x - o.l.w, 0); male(o.bild(0)); }
      else mitFeder(ax, ay, o.f.w * .07, 0, () => { male(o.bild(o.z)); maleInhalt(o); if (!o.frei) sachen.geraete.male(o); });
      ctx.restore();
      if (d.schwimmt) d.schwimmt.forEach((b, i) => { const p = zeit * (.5 + i * .13) + i * 2.2, x = o.l.x + o.l.w * (.5 + .25 * Math.sin(p)), y = o.l.y + o.l.h * (.42 + i * .2 + .05 * Math.sin(p * 2.3)), v = Math.cos(p) > 0 ? -1 : 1; ctx.save(); ctx.translate(x, y); ctx.scale(v * .62, .62); male(pre + b); ctx.restore(); });
      for (const s of schwarm) if (s.o === o && !d.hinten) maleSchwarm(s);
    },
    maleVorn(dt) { maleTeilchen(dt); },
    tipp(x, y) {
      if (leben.tipp(x, y)) return 'falter';
      for (const p of alle()) if (p.an) { const [a, b] = p.kopf; if (Math.abs(x - a) < 105 * p.mass && Math.abs(y - b) < 105 * p.mass) { p.froh = 2; p.huepf(260); klang.kichern(); streue('herz', a, b - 60, 6); return p.wer; } }
      { const o = oben(x, y); if (o && (o.neu || o.d.art === 'tor')) { if (o.frei) { if (sachen.antippen(o)) return o.n; o.f.v = 2; o.vh = 430; klang.huepf(.7); streue('herz', ...o.ort, 4); return o.n; } if (tipp(o)) return o.n; } }
      for (const k of [...katzen].sort((a, b) => (b.tiefe ?? b.y) - (a.tiefe ?? a.y))) if (k.trifft(x, y)) { if (k.fest) { k.streicheln(); klang.miau(); welt.katzeKaufen(k); return 'kaufkatze'; } k.tipp(); return 'katze'; }
      for (const g of gaeste) if (g.trifft(x, y) && g.y >= welt.helena.y) return gruss(g);
      if (welt.helena.trifft(x, y)) { if (sachen.benutze(welt.helena)) return 'helena'; return welt.tippHelena(); } for (const g of gaeste) if (g.trifft(x, y)) return gruss(g);
      for (const s of schwarm) if (Math.hypot(x - s.x, y - s.y + 50) < 80) { s.stauch.v = 3; klang.kichern(); streue('herz', s.x, s.y - 80, 5); return s.b; }
      const best = oben(x, y); if (best && tipp(best)) return best.n; return null;
    },
    /** Ziehen beginnen, falls dort etwas Bewegliches liegt. */
    greif(x, y) {
      for (const p of alle()) if (p.hand) { const m = p.mass; if (Math.hypot(x - (p.x + 150 * m), y - (p.y - 215 * m)) < 85 * m) return sachen.greif(p.hand, x, y); }
      for (const p of alle()) if (p.an) { const [a, b] = p.kopf; if (Math.abs(x - a) < 105 * p.mass && Math.abs(y - b) < 105 * p.mass) return stellen.greif(p, x, y); }
      const o = oben(x, y), vor = [...alle(), ...katzen].filter(p => p.trifft(x, y) && (!o || (p.tiefe ?? p.y) > sachen.tiefe(o))).sort((a, b) => (b.tiefe ?? b.y) - (a.tiefe ?? a.y))[0]; if (vor) return vor instanceof Heimkatze ? greifKatze(vor, raum, welt, x, y) : vor.fest ? null : stellen.greif(vor, x, y); return o ? sachen.greif(o, x, y) : null;
    },
    hinweis(nr) { const l = Object.entries(R.hinweise), neu = l.filter(([k]) => !stand.gesehen[name + '_' + k]), [k, ziel] = (neu.length ? neu : l)[nr % (neu.length || l.length)]; stand.gesehen[name + '_' + k] = 1; return { ort: nach[ziel].ort, satz: `h_${name}_${k}` }; },
  };
  function oben(x, y) {                                                          // vorderstes zuerst, kleine Dinge vor großen
    let best = null, wert = 9e9; for (let i = dinge.length - 1; i >= 0; i--) { const o = dinge[i]; if (o.halter || (o.d.art === 'still' && !o.d.klang)) continue; if (o.d.unter && nach[o.d.unter].h <= 0) continue; if (!o.trifft(x, y)) continue; const k = o.l, q = sachen.k(o) ** 2, [lx, ly] = lok(o, x, y), w = k.w * k.h * q * (o.neu ? .5 : 1) * (1 + (lx < k.x || lx > k.x + k.w || ly < k.y || ly > k.y + k.h ? 3 : 0)); if (w < wert) { wert = w; best = o; } }
    return best;
  }
  dinge.forEach(ausstatten); sachen = macheSachen(raum, welt); stellen = macheStellen(raum, welt); const leben = macheLeben(raum, welt, stellen); welt.helena.hand && ausstatten(welt.helena.hand);
  function gruss(gast) { if (sachen.benutze(gast)) return gast.wer; gast.winke(); gast.huepf(); klang.kichern(); streue('herz', gast.x, gast.kopf[1] - 100, 6, { v: 200, hoch: 110, g: 120, dauer: 1.5 }); sage(gast.wer + '_winkt', true); return gast.wer; }
  function maleSchwarm(s) {
    const p = s.t / s.dauer; let dy = 0, dx = 0, k = 1;
    if (s.geheim) { const e = Math.min(1, s.t / .35, (s.dauer - s.t) / .35), h = lage(pre + (gibt(pre + s.b) ? s.b : s.b + '_0')).h * s.m; dy = (1 - e) * h * .95 - Math.abs(Math.sin(s.t * 5)) * 8; ctx.save(); const [, sy] = punktIn(s.o, 0, s.o.d.schnitt ?? 0); if (s.o.d.schnitt || s.y < s.o.l.y + s.o.l.h * .5) { ctx.beginPath(); ctx.rect(s.x - 400, sy - 900 + (s.o.d.schnitt ? 0 : s.y - s.o.l.y), 800, 900); ctx.clip(); } else { ctx.beginPath(); ctx.rect(s.x - 400, s.y - 700, 800, 702); ctx.clip(); } }
    else if (s.b === 'kuckuck') { const e = Math.min(1, s.t / .15, (s.dauer - s.t) / .15); k = .3 + .7 * e; dy = -Math.abs(Math.sin(s.t * 7)) * 10; ctx.save(); }
    else { dy = -Math.sin(p * Math.PI) * s.hoch; dx = s.dir * Math.sin(p * Math.PI) * 26; k = Math.min(1, p * 8, (1 - p) * 8); ctx.save(); }
    const m = s.m * k; ctx.translate(s.x + dx, s.y + dy); ctx.rotate(s.geheim ? Math.sin(s.t * 6) * .05 : s.b === 'kuckuck' ? 0 : s.dir * p * .8 * (s.hoch > 100 ? 1 : 0)); ctx.scale(m * (1 + s.stauch.w * .4), m * (1 - s.stauch.w * .4)); male(pre + s.b); ctx.restore();
  }
  return raum;
}
