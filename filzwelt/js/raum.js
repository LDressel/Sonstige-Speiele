// Ein Zimmer aus daten/raeume.js: jedes Ding hat eigene Bewegung und eigenen Klang
import { sicht, imRaum, ctx, male, lage, gibt, PUNKTE, klang, sage, stand, speichere, spricht, XL, XR } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, mitFeder, kasten, klemme, zufall, gibMuenzen, verdiene } from './effekte.js';
import { RAEUME } from '../daten/raeume.js';
import { KATZEN } from '../daten/katzen.js';
import { macheSachen, maleInhalt } from './sachen.js';
import { Heimkatze, Kaufkatze, plaetze, greifKatze } from './katzen.js';
import { macheStellen } from './stellen.js';
import { macheLeben } from './leben.js';
import { macheSpielzeug } from './spielzeug.js';
import { gaesteIn, merkeOrte } from './wo.js';
import { maleSchild } from './kaufen.js';
import { baueMoebel, ablagen, setzeHin } from './einrichten.js';
import { MOEBEL } from '../daten/moebel.js';
import { zuKaufen } from '../daten/katzen.js';
import { SCHLOSSPLAETZE, SCHLOSSZIMMER } from '../daten/schloss.js';
import { heim, istHeim, istSchlosszimmer } from './heim.js';
import { macheEinhorn } from './einhorn.js';
import { macheOstern } from './ostern.js';
import { macheJahreszeit, istJahr } from './jahreszeit.js';

/** zusatz(welt, raum): eigene Teile eines Zimmers, siehe kinderzimmer.js */
export function baueRaum(name, welt, zusatz = null) {
  const mein = istHeim(name), ich = mein && heim(name), R = mein ? { dinge: {}, hinweise: {}, start: SCHLOSSZIMMER[name]?.start || [800, 950] } : RAEUME[name], P = PUNKTE[(mein ? 'eigenes' : name) + '_punkte'], pre = name + '_d_', hz = P._horizont[1], fy = P._fuss[1], dinge = [], nach = {};
  let zeit = 0, tanz = 0, taste = 0; const schwarm = [];                        // schwarm: herausgesprungene Dinge
  for (const n of [...P._folge, ...Object.keys(R.dinge).filter(n => R.dinge[n].bild)]) {
    const d = R.dinge[n]; if (!d) continue; if (d.bild) P[n] = [lage(d.bild).x + lage(d.bild).w / 2, lage(d.bild).y + lage(d.bild).h, d.y]; const mehr = gibt(pre + n + '_0'); let zahl = 0; while (gibt(pre + n + '_' + zahl)) zahl++;
    const bild = d.bild ? () => d.bild : i => pre + n + (mehr ? '_' + i : ''), l = lage(bild(0)), oben = d.haengt || d.art === 'pendel' || d.art === 'faden';
    const o = { n, d, l, y: P[n][2], fuss: P[n], gross: 1, inhalt: null, neu: null, z: d.art === 'tor' && stand.orte[name] ? 1 : 0, zahl, bild, tipps: 0, f: new Feder(0, oben ? 60 : 190, oben ? 2.6 : 7), h: 0, vh: 0, strom: 0, weg: null, zugW: 0, zugZiel: 0,
      anker: oben ? [l.x + l.w / 2, l.y] : [l.x + l.w / 2, l.y + l.h],
      kasten(x, y) { const k = lage(bild(o.z)), r = Math.max(6, (84 - Math.min(k.w, k.h)) / 2); const oy = d.haengt || d.art === 'faden' ? Math.max(k.y, -60) : k.y; return x > k.x - r && x < k.x + k.w + r && y > oy - r && y < k.y + k.h + r; } };
    dinge.push(o); nach[n] = o;
  }
  if (mein) for (const e of ich.m) { if (!MOEBEL[e.n] || welt.helena.hand?.moebel === e) continue; const o = baueMoebel(e, { hz, fy, name }, nach); dinge.push(o); nach[o.n] = o; }
  let sachen = null, stellen = null, drache = null, zus = null; const boden = zusatz ? R.boden : { x: [XL, XR], y: [860, 1005] };
  /** Lange Hintergründe liegen in Streifen: nur die sichtbaren malen. */
  const breit = (n, f) => { if (!gibt(n + '_0')) return male(n); const a = 800 + welt.kamera * f - sicht.breite / 2 - 20, b = a + sicht.breite + 40; for (let i = 0; gibt(n + '_' + i); i++) { const l = lage(n + '_' + i); if (l.x < b && l.x + l.w > a) male(n + '_' + i); } };
  const lok = (o, x, y) => { const [a, b] = sachen.fuss(o), k = sachen.k(o); return [o.anker[0] + (x - a) / k * (o.spiegel ? -1 : 1), o.anker[1] + (y - b) / k]; }, welts = (o, x, y) => { if (!sachen) return [x, y]; const [a, b] = sachen.fuss(o), k = sachen.k(o); return [a + (x - o.anker[0]) * k * (o.spiegel ? -1 : 1), b + (y - o.anker[1]) * k]; };
  const ausstatten = o => { o.kasten ||= (x, y) => { const l = o.l, r = Math.max(8, (84 - Math.min(l.w, l.h)) / 2); return x > l.x - r && x < l.x + l.w + r && y > l.y - r && y < l.y + l.h + r; }; o.trifft = (x, y) => !o.halter && o.kasten(...lok(o, x, y)); o.z ||= 0; o.weg = o.weg || null; o.zug_ = 0; Object.defineProperty(o, 'ort', { configurable: true, get: () => welts(o, o.l.x + o.l.w / 2, o.l.y + o.l.h / 2) }); };
  const punktIn = (o, x, y) => welts(o, o.l.x + o.l.w * x, o.l.y + o.l.h * y);
  function wirf(o, [b, x, y, hoch], geheim) {
    if (schwarm.some(s => s.b === b)) return; const [px, py] = punktIn(o, x, y), m = (o.y - hz) / (fy - hz);
    schwarm.push({ b, x: px, y: py, m, hoch: geheim ? 0 : hoch, t: 0, dauer: geheim ? 4.2 : b === 'kuckuck' ? 1.6 : 1.15, geheim, dir: Math.random() < .5 ? -1 : 1, o, grund: o.y, stauch: new Feder(0, 220, 8) });
  }
  function tipp(o, x = o.ort[0], y = o.ort[1]) {
    const d = o.d; if (d.art === 'still' && !d.klang) return false; if (d.braucht && !stand.orte[name]) { o.f.v = 1.6; welt.tor(name); return true; } if (d.schmuck) { o.f.v = 1.6; welt.schatz(); return true; } if (d.album) { o.f.v = 1.6; welt.album.zeige(); return true; } if (d.huhn && ostern?.huhn()) { o.f.v = 2; o.vh = 380; return true; } einhorn.ruf(o.n); if (sachen.geraete.tipp(o)) return true; if (spielzeug.tipp(o, x, y)) return true;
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
    if (o.moebel && o.tipps >= 5) { o.tipps = 0; geheimerDrache(o); }
    if (d.szene) imRaum(() => welt.oeffne(d.szene), 420); else raum.freude(.9);
    return true;
  }
  /** Geheimnis im eigenen Zimmer: Hinter jedem Möbel, das man oft antippt, wohnt der kleine Filzdrache. */
  function geheimerDrache(o) {
    if (drache) return; const [x, y, w] = [...o.ort, o.l.w], oben = o.ort[1] - o.l.h * sachen.k(o) / 2; drache = { x, y: klemme(oben + 70, 260, 930), tiefe: sachen.tiefe(o) - .5, t: 0, f: new Feder(0, 220, 8) }; klang.zauber(); const neu = !stand.geheim.eigenes; stand.geheim.eigenes = 1; if (neu) verdiene(1);
    sage(neu ? ['g_eigenes', 'muenze_gefunden'] : 'g_eigenes').then(() => { if (neu && welt.szene === raum) gibMuenzen(1, 800, 520, { zaehlen: false }); }); raum.freude(3);
  }
  function geheimnis(o, g) {
    if (schwarm.some(s => s.b === g[0])) return; wirf(o, [g[0], g[1], g[2], 0], true); klang[g[4]](); const neu = !stand.geheim[name]; stand.geheim[name] = 1; if (neu) verdiene(1);
    sage(neu ? ['g_' + name, 'muenze_gefunden'] : 'g_' + name).then(() => { if (neu && welt.szene === raum) gibMuenzen(1, 800, 520, { zaehlen: false }); }); raum.freude(3);
  }
  const gaeste = gaesteIn(name, welt, R.gast && [R.gast[1], R.gast[2]]), alle = () => [welt.helena, ...gaeste];
  const steht = new Set(P._auf || []), katzen = [];
  { const da = [[R.start[0], R.start[1]], ...gaeste.map(g => [g.x, g.y]), ...(R.katze ? [R.katze] : [])], mein = stand.katzen.filter(k => welt.katzenOrt[k] === name), pl = plaetze(mein.length, da, istSchlosszimmer(name) ? SCHLOSSPLAETZE : undefined); mein.forEach((k, i) => pl[i] && katzen.push(new Heimkatze(k, ...pl[i], hz, fy))); }
  if (R.verkauf) for (const k of zuKaufen(name, stand.katzen)) katzen.push(new Kaufkatze(k, P[KATZEN[k].platz], hz, fy));
  let licht = mein || zusatz ? null : nach.lampe || nach.leuchter || nach.mond; const tiger = R.katze && new Heimkatze('tiger', ...R.katze, hz, fy); if (tiger) { tiger.schlaf = 0; katzen.push(tiger); }
  const satzVon = k => k.startsWith('schule_') ? k : `h_${name}_${k}`;
  const raum = {
    name, start: R.startVon?.[welt.von] || R.start, boden, ...(boden.hindernis && { rein: (x, y) => [klemme(x, ...boden.x), Math.max(y, x < boden.hindernis.bisX ? boden.hindernis.abY : boden.y[0])] }), dinge, nach, gaeste, get gast() { return gaeste[0]; }, katzen, hz, fy, steht, ausstatten, get tanzt() { return tanz > 0; }, get sachen() { return sachen; }, get stellen() { return stellen; }, imKasten: (o, x, y, r = 0) => { const [a, b] = lok(o, x, y), l = o.l; return a > l.x - r && a < l.x + l.w + r && b > l.y - r && b < l.y + l.h + r; }, get leben() { return leben; }, verlasse() { merkeOrte(raum); sachen.verlasse(); stellen.verlasse(); }, hell: 0, lichtOrt: licht && [licht.l.x + licht.l.w / 2, licht.l.y + licht.l.h / 2 + 30],
    get spielzeug() { return spielzeug; }, get einhorn() { return einhorn; }, get ostern() { return ostern; }, get teile() { return zus?.teile; }, get katze() { return zus?.katze; }, bereiche: R.bereiche, vorne: R.vorne, ebenen: { vorne: mein || R.vorne ? null : zusatz ? R.pre + '_vorne' : name + '_vorne' }, leute: alle, get drache() { return drache; },
    ...(mein && {
      ablagen: o => ablagen(raum, o),
      nimmAuf(o) { ausstatten(o); o.m0 = (o.y - hz) / (fy - hz); dinge.push(o); nach[o.n] = o; },
      gibAb(o) { const auf = ablagen(raum).find(a => a.o === o), drauf = auf ? dinge.filter(q => q !== o && q.neu && Math.abs(q.neu.tiefe - auf.tiefe - .3) < .05 && q.neu.x > auf.x0 - 20 && q.neu.x < auf.x1 + 20) : []; for (const p of alle()) if (p.an?.n === o.n) stellen.loese(p); dinge.splice(dinge.indexOf(o), 1); delete nach[o.n]; for (const q of drauf) sachen.lege(q, q.neu.x, q.neu.y); raum.belege(); },
      belege() { const S = stellen.S; for (const n in S) delete S[n]; for (const o of dinge) { const s = o.moebel && MOEBEL[o.moebel.n].stelle; if (s) S[o.n] = o.spiegel ? { ...s, x: 1 - (s.x ?? .5), flip: 1, ...(s.rutscht && { rutscht: [1 - s.rutscht[0], s.rutscht[1]] }) } : s; } },
    }),
    freude(t) { const h = welt.helena; h.froh = Math.max(h.froh, t); if (t > 1.2) { if (!h.ziel) h.huepf(430); for (const g of gaeste) { g.froh = t; if (!g.ziel) g.huepf(430); } } },
    tick(dt) {
      zeit += dt; tanz -= dt; spielzeug.tick(dt); if (zus) { zus.tick(dt); raum.hell = zus.hell; raum.lichtOrt = zus.lichtOrt; } if (mein) { const l = dinge.find(o => o.d.licht && o.z && !o.halter); if (l) { raum.lichtOrt = [l.ort[0], l.ort[1] - l.l.h * .2]; } raum.hell += ((l && !welt.richtetEin ? 1 : 0) - raum.hell) * Math.min(1, dt * 7); if (drache) { drache.t += dt; drache.f.tick(dt); if (drache.t > 5) drache = null; } }
      if (licht) raum.hell += (licht.z - raum.hell) * Math.min(1, dt * 7); if (tanz > 0) for (const p of alle()) if (!p.ziel && !p.an && Math.sin(zeit * 9 + (p === welt.helena ? 0 : 1.5)) > .95) p.huepf(330);
      for (const g of gaeste) g.tick(dt); sachen.tick(dt); stellen.tick(dt); for (const k of katzen) { k.tick(dt); k.schau = (welt.helena.x - k.x) / 400; } leben.tick(dt); einhorn.tick(dt); ostern?.tick(dt); zus?.danach?.(); const tor = dinge.find(o => o.d.art === 'tor'); if (tor && stand.orte[name] && !tor.z) { tor.z = 1; tor.f.v = 3; }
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
    maleHinten() { breit(mein ? 'eigenes_w_' + ich.w : (R.pre || name) + '_wand', .976); zus?.maleHinten(); einhorn.maleHinten(); },
    maleDinge(vorDinge, foto) {                                                       // vorDinge: Figuren mit [y, objekt], werden nach Tiefe einsortiert
      breit(mein ? 'eigenes_b_' + ich.b : (R.pre || name) + '_boden', 1); zus?.maleFest(); const f = foto ? [] : [...vorDinge, ...katzen.map(k => [k.tiefe ?? k.y, k]), ...(zus?.figuren() || []), ...(foto ? [] : einhorn.figuren()), ...(ostern?.figuren() || [])]; if (drache && !foto) f.push([drache.tiefe, { male: maleDrache }]); const mx = 800 + welt.kamera, halb = sicht.breite / 2 + 60, imBild = o => { if (foto || o.weg || o.strom > 0 || o.d.art === 'flug') return true; const w = o.l.w * (o.neu ? sachen.k(o) : 1) / 2 + (o.d.art === 'dreh' ? 300 : 130), x = o.neu ? sachen.fuss(o)[0] : o.l.x + o.l.w / 2; return Math.abs(x - mx) < halb + w; };
      const alle = [...dinge.filter(o => !o.halter && !o.amFinger && imBild(o)).map((o, i) => [sachen.tiefe(o), { male: () => this.maleDing(o) }]), ...f.filter(q => foto || !(Math.abs(q[1].x - mx) > halb + 420))]; alle.sort((a, b) => a[0] - b[0]).forEach(q => q[1].male());
      if (R.verkauf) for (const k of katzen) if (k.fest) maleSchild(welt, k.x, k.y + 34, KATZEN[k.wer].preis, .82, KATZEN[k.wer].schein);
    },
    maleVorneDinge() { leben.male(); ostern?.maleVorn(); for (const o of dinge) if (o.amFinger) this.maleDing(o); spielzeug.maleVorne(); },
    maleDing(o) {
      if (o.neu || o.gross !== 1 || o.kipp || o.faellt) { const [a, b] = sachen.fuss(o), k = sachen.k(o); if (!o.amFinger && !o.kipp && !o.d.flach) schatten(a, b - 4, o.l.w * k * .5, .34 * (1 - Math.min(.8, o.h / 300))); ctx.save(); ctx.translate(a, b - (o.d.art === 'huepf' && !o.faellt ? 0 : o.h)); if (o.kipp) ctx.rotate(o.kipp); ctx.scale(o.spiegel ? -k : k, k); if (o.dreh) { ctx.translate(0, -o.l.h / 2); ctx.rotate(o.dreh); ctx.translate(0, o.l.h / 2); } ctx.translate(-o.anker[0], -o.anker[1]); this.maleDing2(o, true); ctx.restore(); } else this.maleDing2(o, false);
    },
    maleDing2(o, neu) {
      const d = o.d; for (const s of schwarm) if (s.o === o && d.hinten) maleSchwarm(s); const [ax, ay] = o.anker;
      if (!neu && (steht.has(o.n) || (zusatz && !d.bild && d.art !== 'pendel' && !d.haengt) || (d.art === 'huepf' && name !== 'esszimmer')) && !d.fuer && !d.imWasser) schatten(ax, ay - 5, o.l.w * .56 * (1 - Math.min(.6, o.h / 260)), .42 * (1 - Math.min(.8, o.h / 200)));
      ctx.save();
      if (o.h > 0 && d.art === 'huepf' && !o.faellt) ctx.translate(0, -o.h);
      if (spielzeug.male(o)) { /* gezeichnet */ } else if (d.art === 'pendel' || d.haengt) mitFeder(ax, d.haengt ? ay - 200 : ay, 0, o.f.w * (d.haengt ? .1 : d.immer ? .5 : .13), () => male(o.bild(o.z)));
      else if (d.art === 'dreh') mitFeder(ax, ay, -Math.abs(o.f.w) * .05, o.f.w * .25, () => male(o.bild(o.z)));
      else if (d.art === 'flug') { const t = o.weg ? o.weg.t : 0, w = t * 6.283, e = Math.sin(Math.min(1, t * 1) * Math.PI), x = -Math.sin(w) * 430 * e, y = -Math.sin(w * .5) * 260 * e + Math.sin(zeit * 3) * (d.immer ? 9 : 4); ctx.translate(ax + x, ay + y); ctx.rotate(Math.cos(w) * .3 * e); ctx.scale(d.immer ? 1 : 1, d.immer ? 1 + Math.sin(zeit * (o.weg ? 20 : 6)) * .07 : 1); ctx.translate(-ax, -ay); male(o.bild(o.z)); if (o.weg && Math.random() < .25) steige('stern', ax + x, ay + y - o.l.h / 2); }
      else if (d.art === 'faden') { const t = o.weg ? Math.sin(o.weg.t * Math.PI) : 0; ctx.translate(Math.sin(zeit * 1.3) * 4, t * 260 + Math.sin(zeit * 2) * 5); mitFeder(ax, ay - 300, 0, o.f.w * .1, () => { if (t > 0) { ctx.fillStyle = '#fff3e2'; ctx.fillRect(ax - 1.5 - (ax - o.l.x - o.l.w / 2), o.l.y - 270, 3, 275); } male(o.bild(0)); }); }
      else if (d.art === 'zieh') { const k = 1 - .62 * (o.zugW * o.zugW * (3 - 2 * o.zugW)); ctx.translate(o.l.x + o.l.w, 0); ctx.scale(k + Math.sin(zeit * 1.4) * .004, 1); ctx.translate(-o.l.x - o.l.w, 0); male(o.bild(0)); }
      else mitFeder(ax, ay, o.f.w * .07, 0, () => { male(o.bild(o.z)); maleInhalt(o); if (!o.frei) sachen.geraete.male(o); });
      spielzeug.maleDrauf(o); ctx.restore();
      if (d.schwimmt) d.schwimmt.forEach((b, i) => { const p = zeit * (.5 + i * .13) + i * 2.2, x = o.l.x + o.l.w * (.5 + .25 * Math.sin(p)), y = o.l.y + o.l.h * (.42 + i * .2 + .05 * Math.sin(p * 2.3)), v = Math.cos(p) > 0 ? -1 : 1; ctx.save(); ctx.translate(x, y); ctx.scale(v * .62, .62); male(pre + b); ctx.restore(); });
      for (const s of schwarm) if (s.o === o && !d.hinten) maleSchwarm(s);
    },
    maleVorn(dt) { maleTeilchen(dt); },
    tipp(x, y) {
      if (leben.tipp(x, y)) return 'falter'; { const b = spielzeug.blase(x, y); if (b) { spielzeug.platze?.(b); return 'blase'; } }
      { const z = zus?.tippVorn(x, y); if (z) return z; }
      { const z = ostern?.tipp(x, y) || ostern?.tippKanne?.(x, y); if (z) return z; }
      for (const p of alle()) if (p.an) { const [a, b] = p.kopf; if (Math.abs(x - a) < 105 * p.mass && Math.abs(y - b) < 105 * p.mass) { p.froh = 2; p.huepf(260); klang.kichern(); streue('herz', a, b - 60, 6); return p.wer; } }
      { const o = oben(x, y); if (drache && Math.abs(x - drache.x) < 90 && y > drache.y - 220 && y < drache.y) { drache.f.v = 4; drache.t = Math.min(drache.t, 2); klang.kichern(); streue('herz', drache.x, drache.y - 160, 6); return 'drache'; } if (o && (o.neu && !(o.moebel && !o.zug) || o.d.art === 'tor')) { if (o.frei) { if (sachen.antippen(o)) return o.n; o.f.v = 2; o.vh = 430; klang.huepf(.7); streue('herz', ...o.ort, 4); return o.n; } if (tipp(o, x, y)) return o.n; } }
      for (const k of [...katzen].sort((a, b) => (b.tiefe ?? b.y) - (a.tiefe ?? a.y))) if (k.trifft(x, y)) { if (k.fest) { k.streicheln(); klang.miau(); welt.katzeKaufen(k); return 'kaufkatze'; } k.tipp(); return 'katze'; }
      for (const g of gaeste) if (g.trifft(x, y) && g.y >= welt.helena.y) return gruss(g);
      if (welt.helena.trifft(x, y)) { if (sachen.benutze(welt.helena)) return 'helena'; return welt.tippHelena(); } for (const g of gaeste) if (g.trifft(x, y)) return gruss(g);
      for (const s of schwarm) if (Math.hypot(x - s.x, y - s.y + 50) < 80) { s.stauch.v = 3; klang.kichern(); streue('herz', s.x, s.y - 80, 5); return s.b; }
      { const v = R.weit && oben(x, y), z = einhorn.tipp(x, y, v ? sachen.tiefe(v) : 0); if (z) return z; }
      const best = oben(x, y); if (best && tipp(best, x, y)) return best.n; return zus?.tipp(x, y) || null;
    },
    /** Ziehen beginnen, falls dort etwas Bewegliches liegt. */
    greif(x, y) {
      if (spielzeug.blase(x, y) || zus?.meins(x, y)) return null; { const g = ostern?.greif?.(x, y); if (g) return g; }
      for (const p of alle()) if (p.hand) { const m = p.mass; if (Math.hypot(x - (p.x + 150 * m), y - (p.y - 215 * m)) < 85 * m) return sachen.greif(p.hand, x, y); }
      for (const p of alle()) if (p.an) { const [a, b] = p.kopf; if (Math.abs(x - a) < 105 * p.mass && Math.abs(y - b) < 105 * p.mass) return stellen.greif(p, x, y); }
      const o = oben(x, y), vor = [...alle(), ...katzen].filter(p => p.trifft(x, y) && (!o || (p.tiefe ?? p.y) > sachen.tiefe(o))).sort((a, b) => (b.tiefe ?? b.y) - (a.tiefe ?? a.y))[0]; if (vor) return vor instanceof Heimkatze ? greifKatze(vor, raum, welt, x, y) : vor.fest ? null : stellen.greif(vor, x, y); { const e = einhorn.greif(x, y); if (e && !(o?.neu && o.neu.tiefe > 860)) return e; } if (o?.d.braucht && !stand.orte[name]) return null; return o ? sachen.greif(o, x, y) : null;
    },
    hinweis(nr) { { const h = einhorn.hinweis(nr) || (nr % 2 === 0 && ostern?.hinweis(nr >> 1)); if (h) return h; } if (mein) { const o = dinge.filter(o => o.moebel && MOEBEL[o.moebel.n].stelle && !o.halter); if (nr % 2 && o.length) return { ort: o[nr % o.length].ort, satz: 'h_eigenes_setzen' }; return { ort: [1496, 346], satz: 'h_eigenes_knopf', knopf: 1 }; } if (zus && nr % 2 === 0) return zus.hinweis(nr >> 1);
      const ziele = Object.entries(R.hinweise).map(([k, z]) => [k, k === 'katze' && R.verkauf ? katzen.find(c => c.fest && c.y > 0) : dinge.find(o => o.n === z && !o.halter && !o.amFinger)]).filter(([k, z]) => z && welt.passt(satzVon(k))), neu = ziele.filter(([k]) => !stand.gesehen[name + '_' + k]), nah = R.weit ? (neu.length ? neu : ziele).filter(([, z]) => Math.abs(z.ort[0] - 800 - welt.kamera) < 900) : [], l = nah.length ? nah : neu.length ? neu : ziele; if (!l.length) return null;
      const [k, z] = l[nr % l.length]; stand.gesehen[name + '_' + k] = 1; return { ort: z.ort || [z.x, z.y - 90], satz: satzVon(k) };
    },
  };
  function oben(x, y) {                                                          // vorderstes zuerst, kleine Dinge vor großen
    let best = null, wert = 9e9; for (let i = dinge.length - 1; i >= 0; i--) { const o = dinge[i]; if (o.halter || (o.d.art === 'still' && !o.d.klang)) continue; if (o.d.unter && nach[o.d.unter].h <= 0) continue; if (!o.trifft(x, y)) continue; const k = o.l, q = sachen.k(o) ** 2, [lx, ly] = lok(o, x, y), w = k.w * k.h * q * (o.neu ? .5 : o.d.album || o.d.art === 'rad' ? .1 : 1) * (1 + (lx < k.x || lx > k.x + k.w || ly < k.y || ly > k.y + k.h ? 3 : 0)); if (w < wert) { wert = w; best = o; } }
    return best;
  }
  function maleDrache() { const l = lage('eigenes_d_drache'), e = Math.min(1, drache.t / .4, (5 - drache.t) / .4), s = 190 / l.h; ctx.save(); ctx.translate(drache.x, drache.y + (1 - e) * 150 - Math.abs(Math.sin(drache.t * 5)) * 9); ctx.rotate(Math.sin(drache.t * 4) * .06); ctx.scale(s * (1 + drache.f.w * .3), s * (1 - drache.f.w * .3) * e); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male('eigenes_d_drache'); ctx.restore(); }
  const einhorn = macheEinhorn(raum, welt), ostern = name === 'fruehling' ? macheOstern(raum, welt) : istJahr(name) ? macheJahreszeit(raum, welt) : null, spielzeug = macheSpielzeug(raum, welt); dinge.forEach(ausstatten); if (zusatz) { zus = zusatz(welt, raum); if (R.start && stand.helena) raum.start = stand.helena; } sachen = macheSachen(raum, welt); stellen = macheStellen(raum, welt); raum.belege?.(); const leben = macheLeben(raum, welt, stellen); welt.helena.hand && ausstatten(welt.helena.hand);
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
