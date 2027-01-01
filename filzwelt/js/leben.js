// Eigenleben: Figuren, Katzen und Dinge reagieren aufeinander und tun auch von selbst etwas. Spricht nie ungefragt, damit die Erzählerin frei bleibt.
import { ctx, male, lage, klang, WEIT, XL, XR } from './kern.js';
import { streue, steige, klemme, zufall } from './effekte.js';
import { woIst, setzeWo, darfWeg, IMHAUS } from './wo.js';

const ROLLT = ['ball', 'wolle', 'apfel', 'maus'], LOCKT = ['maus', 'wolle', 'ball', 'fischkeks', 'angel', 'glas'], WASSER = ['wanne', 'dusche', 'brunnen'], TROCKEN = ['handtuch', 'foehn', 'kamin'];
const wahl = l => l[Math.floor(Math.random() * l.length)];

/** raum: { name, dinge, gaeste, katzen, sachen, tanzt? }   welt.ruhig(): true, solange eine Karte offen ist */
export function macheLeben(raum, welt, stellen) {
  const helena = welt.helena, leute = () => [helena, ...raum.gaeste], tiere = () => raum.katzen.filter(k => !k.fest && !k.getragen), Z = new Map(), z = { get(p) { if (!Z.has(p)) Z.set(p, { nass: 0, an: p.an?.n || null, tut: null, war: false, plan: zufall(4, 9), bis: 8 }); return Z.get(p); } };
  const draussen = !IMHAUS.includes(raum.name); let besuch = draussen ? zufall(2.5, 4) : zufall(11, 18);
  let zeit = 0, helenaPlan = zufall(9, 14), katzenPlan = zufall(7, 12), jagd = 0, tanzT = 0, still = false; const neben = new Set();
  const falter = { da: false, t: 0, plan: zufall(16, 28), x: 0, y: 0, tx: 0, ty: 0, sitzt: 0, runden: 0, dir: 1 };
  const frei = p => p && !p.getragen && !p.tut && !p.an && !p.ziel && p.hoehe <= 0, stehtDa = p => p.x > XL - 60 && p.x < XR + 60, wach = k => !(k.schlaf > 0) && !k.hops && !k.wolle;
  const zu = (p, x, y, da) => p.geh(...(raum.rein ? raum.rein(x, y) : [klemme(x, XL + 15, XR - 15), klemme(y, 872, 1000)]), da), abstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  /* ---------- Was tut der Besuch von selbst? ---------- */
  const nah = x => WEIT <= 600 || Math.abs(x - helena.x) < 1000;                // auf der großen Wiese bleibt der Besuch bei Helena
  function gastTut(gast) {
    if (!stehtDa(gast) || !nah(gast.x)) { zu(gast, helena.x + (helena.x > 760 ? -1 : 1) * zufall(260, 420), 915, () => { gast.winke(1.8); helena.froh = 2; klang.kichern(); }); return; }
    const plaetze = Object.keys(stellen.S).filter(n => ['steh', 'sitz'].includes(stellen.S[n].pose) && !stellen.S[n].nimmt && n !== 'klo' && stellen.kasten(n) && nah(stellen.kasten(n)[0]) && !leute().some(q => q.an?.n === n)), tier = tiere().filter(wach), r = Math.random();
    if (r < .55 && plaetze.length) { const n = wahl(plaetze), k = stellen.kasten(n); zu(gast, k[0] + k[2] * (stellen.S[n].x ?? .5), 885, () => { if (!gast.getragen && stellen.kasten(n) && !leute().some(q => q.an?.n === n)) { stellen.setze(gast, n, true); z.get(gast).bis = zufall(6, 10); } }); }
    else if (r < .7 && tier.length) { const k = wahl(tier); zu(gast, k.x + (k.x > 800 ? -125 : 125), k.y - 4, () => streichle(gast, k)); }
    else if (r < .85 && frei(helena)) zu(gast, helena.x + (helena.x > 800 ? -215 : 215), helena.y - 6, () => freunde(gast));
    else { const l = raum.dinge.filter(o => ['huepf', 'dreh', 'pendel', 'wackel'].includes(o.d.art) && !o.d.szene && !o.d.geheim && !o.d.fuer && !o.d.tanz && !o.halter && !o.amFinger && o.ort[1] > 330 && nah(o.ort[0])); if (l.length) { const o = wahl(l); zu(gast, o.ort[0] + (o.ort[0] > 800 ? -90 : 90), 885, () => { if (o.halter) return; gast.winke(.7); o.f.v = 2.4; if (o.d.art === 'huepf' && o.h <= 0) o.vh = 380; klang.huepf(.6); streue('stern', ...o.ort, 5); }); } }
  }
  function streichle(p, k) { if (abstand(p, k) > 230 || k.schlaf > 0) return; k.streicheln(); p.froh = 2.2; klang.schnurren(); streue('herz', k.x, k.y - 150, 5, { v: 90, hoch: 130, g: 40, dauer: 1.7 }); }
  function freunde(gast) { if (!frei(helena) || !frei(gast) || Math.abs(helena.x - gast.x) > 330) return; for (const p of [helena, gast]) { p.froh = 2.6; p.wende('vorn'); } gast.winke(1.4); helena.huepf(330); klang.kichern(); streue('herz', (helena.x + gast.x) / 2, helena.y - 330, 7, { v: 90, hoch: 130, g: 40, dauer: 1.7 }); }
  function helenaTut() { const k = tiere().filter(k => wach(k) && abstand(k, helena) < 250)[0], r = Math.random(); if (k && r < .5) streichle(helena, k); else if (r < .7) helena.winke(1.5); else { helena.froh = 1.5; helena.huepf(300); } }

  /** Besuch: Im Haus kommt jemand vorbei, wenn Helena allein ist. Draußen und im Laden gehen alle mit. */
  function kommt() {
    const da = welt.puppen.filter(p => p !== helena && !raum.gaeste.includes(p) && (draussen || darfWeg(p.wer))); if (!da.length || raum.name === 'katzenkorb' || raum.name === 'schlosshalle' || (!draussen && raum.gaeste.length)) return; const p = wahl(da), links = helena.x > 760;
    Object.assign(p, { x: helena.x + (links ? -1150 : 1150), y: 915, ziel: null, an: null, platz: null, getragen: null, hand: null, tut: null, hoehe: 0, sicht: 'seite' }); raum.gaeste.push(p); if (!draussen) setzeWo(p.wer, raum.name); z.get(p).plan = 9; if (draussen) besuch = 5; p.schritt = () => {};
    const [x, y] = raum.rein ? raum.rein(helena.x + (links ? -1 : 1) * zufall(260, 420), 925) : [klemme(helena.x + (links ? -1 : 1) * zufall(260, 420), XL, XR), 925]; p.geh(x, y, () => { p.winke(1.8); helena.froh = 2; klang.kichern(); });
  }

  /* ---------- Katzen ---------- */
  function lauf(k, x, y, da) { k.spring(klemme(x, XL, XR), klemme(y, 878, 1000), da); }
  function katzeTut() {
    const k = wahl(tiere().filter(wach)), p = wahl(leute().filter(p => stehtDa(p) && !p.getragen && !p.ziel)); if (!k || !p || z.get(p).nass > 0) return;
    lauf(k, p.fussort[0] + (k.x > p.x ? 118 : -118), p.y + 8, () => { if (p.getragen || Math.abs(k.x - p.fussort[0]) > 200) return; k.zu = 2.6; k.f.stauch.v = 2; p.froh = Math.max(p.froh, 1.6); p.blick = Math.sign(k.x - p.x); klang.schnurren(); streue('herz', k.x, k.y - 160, 4, { v: 70, hoch: 120, g: 40, dauer: 1.7 }); });
  }

  /* ---------- Folgen ---------- */
  function folgen(p, dt) {
    const s = z.get(p), anderer = leute().filter(q => q !== p).sort((a, b) => abstand(a, p) - abstand(b, p))[0];
    if (p.an?.n !== s.an) {                                                      // hingesetzt oder aufgestanden
      if (WASSER.includes(s.an)) { s.nass = 9; s.schuettel = 4.5; }
      s.an = p.an?.n || null; if (TROCKEN.includes(s.an) && s.nass > 0) { s.nass = 0; klang.glitzer(); streue('stern', p.x, p.y - 260, 12); p.froh = 3; }
      if (s.an && !p.an.leise && frei(anderer) && stehtDa(anderer)) { anderer.froh = Math.max(anderer.froh, 2); anderer.winke(1.1); }
    }
    if (s.nass > 0 && !p.an && !p.getragen) {
      s.nass -= dt; const [x, y] = p.fussort; if (Math.random() < dt * 9) steige('tropfen', x + zufall(-80, 80), y - zufall(120, 330) * p.mass);
      if (s.schuettel > 0 && (s.schuettel -= dt) <= 0) { p.f.neig.v = 3; p.f.kopf.v = 9; p.f.zopf.v = 14; p.huepf(300); klang.platsch(); for (let i = 0; i < 16; i++) steige('tropfen', x + zufall(-150, 150), y - zufall(180, 420) * p.mass); klang.kichern(); if (anderer && abstand(anderer, p) < 420) { anderer.froh = 2.5; if (frei(anderer)) anderer.huepf(360); } }
      for (const k of tiere()) if (!k.hops && Math.abs(k.x - x) < 210) { k.schlaf = 0; k.wolle = null; klang.miau(); lauf(k, k.x < x ? k.x - 300 : k.x + 300, k.y); }          // Katzen mögen kein Wasser
    }
    const tut = p.tut?.art || null; if (tut !== s.tut) {
      if (s.tut === 'essen') { const [x, y] = p.fussort, k = tiere().filter(k => !k.hops).sort((a, b) => abstand(a, p) - abstand(b, p))[0]; streue('punkt', x + 40, y - 20, 5, { v: 60, hoch: 20, gross: .35, dauer: 2 }); if (k) { k.schlaf = 0; k.wolle = null; lauf(k, x + (k.x > x ? 100 : -100), y + 4, () => { klang.mampf(); k.f.stauch.v = 2; streue('herz', k.x, k.y - 150, 4); }); } if (frei(anderer)) { anderer.froh = 2; anderer.huepf(420); } }
      s.tut = tut; if (tut === 'musik') tanzT = 3;
    }
    if (p.getragen) s.war = Math.abs(p.getragen[1]) < 520; else if (s.war) { s.war = false; for (const k of tiere()) if (!k.hops && Math.abs(k.x - p.x) < 230) { k.schlaf = 0; k.f.stauch.v = 3; lauf(k, k.x + (k.x < p.x ? -150 : 150), k.y); } }
    if (p.geht) for (const o of raum.dinge) {                                     // im Vorbeigehen wackelt es, Bälle rollen weg
      if (!o.d || o.halter || o.amFinger || o.d.art === 'still' || o.l.w > 280) continue; const [ox] = o.ort, nah = Math.abs(ox - p.x) < 62, key = p.wer + o.n; if (!nah) { neben.delete(key); continue; } if (neben.has(key)) continue; neben.add(key);
      const [fx, fy] = raum.sachen.fuss(o); if (ROLLT.includes(o.n) && fy > 865 && Math.abs(fy - p.y) < 75 && !o.faellt) schiebe(o, p.dreh || 1); else if (o.n !== 'falter') o.f.v += ['pendel', 'dreh'].includes(o.d.art) || o.d.haengt ? .3 : .55;
    }
  }
  function schiebe(o, dir, k = 1) { const [x, y] = raum.sachen.fuss(o); o.neu ||= { x, y, tiefe: y }; o.schub = dir * 460 * k; o.vh = 260 * k; o.stupse = o.stupse || 0; klang.plumps(.4); }
  function rolle(o, dt) {
    if (o.amFinger || o.halter || !o.neu) { o.schub = 0; return; } o.neu.x += o.schub * dt; o.dreh = (o.dreh || 0) + o.schub * dt / 45; if (o.neu.x < XL - 60 || o.neu.x > XR + 60) { o.schub *= -.7; o.neu.x = klemme(o.neu.x, XL - 60, XR + 60); } o.schub *= Math.exp(-dt * 1.7);
    if (Math.abs(o.schub) > 25) return; o.schub = 0; const k = tiere().filter(wach).sort((a, b) => abstand(a, o.neu) - abstand(b, o.neu))[0];
    if (k && (o.stupse = (o.stupse || 0) + 1) <= 3) { const d = Math.sign(o.neu.x - k.x) || 1; lauf(k, o.neu.x - d * 100, o.neu.y, () => { if (o.neu && !o.amFinger && !o.halter && Math.abs(o.neu.x - k.x) < 170) schiebe(o, o.neu.x > XR - 120 ? -1 : o.neu.x < XL + 120 ? 1 : d, .75); }); } else o.stupse = 0;
  }

  /* ---------- Schmetterling ---------- */
  function flieg(dt) {
    const f = falter; if (!f.da) { if ((f.plan -= dt) > 0) return; f.da = true; f.t = 0; f.runden = 0; f.sitzt = 0; f.dir = Math.random() < .5 ? 1 : -1; f.x = welt.kamera + (f.dir > 0 ? -80 : 1680); f.y = 300; ziel(); }
    f.t += dt; const blume = raum.dinge.find(o => o.n === 'blume' && o.amFinger), hand = leute().find(p => p.hand?.n === 'blume' && !p.getragen);
    if (blume) { [f.tx, f.ty] = blume.ort; f.ty -= 40; f.sitzt = 0; } else if (hand) { f.tx = hand.fussort[0] + 150 * hand.mass; f.ty = hand.fussort[1] - 270 * hand.mass; }
    if (f.sitzt > 0) { f.sitzt -= dt; const p = f.auf; if (p && (p.getragen || p.geht)) f.sitzt = 0; else if (p) { [f.x, f.y] = p.kopf; f.y -= 118 * p.mass + p.hoehe * p.mass; p.froh = Math.max(p.froh, .3); } if (f.sitzt <= 0) ziel(); return; }
    const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy) || 1, v = Math.min(d, 230 * dt * (d > 500 ? 1.5 : 1)); f.x += dx / d * v + Math.sin(f.t * 3.1) * 55 * dt; f.y += dy / d * v + Math.cos(f.t * 4.3) * 70 * dt; if (Math.abs(dx) > 20) f.dir = Math.sign(dx);
    if (d < 34 && !blume && !hand) { if (f.weg) { f.da = f.weg = false; f.plan = zufall(35, 60); } else if (f.auf) { f.sitzt = 4.5; f.auf.wende('vorn'); f.auf.froh = 2.5; klang.glitzer(); streue('herz', f.x, f.y - 20, 4); } else ziel(); }
  }
  function ziel() { const f = falter; f.auf = null; if (++f.runden > 5) { f.weg = true; f.tx = welt.kamera + (f.dir > 0 ? 1800 : -200); f.ty = 260; return; } const p = f.runden === 3 && wahl(leute().filter(p => stehtDa(p) && !p.getragen && !p.geht && p.an?.s.pose !== 'liegt')); if (p) { f.auf = p; f.tx = p.kopf[0]; f.ty = p.kopf[1] - 118 * p.mass; } else { f.tx = welt.kamera + zufall(260, 1340); f.ty = zufall(240, 640); } }

  return {
    falter, zustand: p => z.get(p), schiebe, gastTut, katzeTut, kommt, get plan() { return besuch; }, set plan(v) { besuch = v; },
    /** Hört sofort auf, was von selbst begonnen wurde (z. B. wenn die Ankleide aufgeht). */
    tick(dt) {
      zeit += dt; for (const o of raum.dinge) if (o.schub) rolle(o, dt);
      if (welt.ruhig()) { if (!still) { still = true; falter.da = false; falter.plan = zufall(12, 25); } return; } still = false;
      const L = leute(); for (const p of L) folgen(p, dt); flieg(dt);
      // Blicke: zuerst zum Finger, dann zu dem, der gerade etwas tut
      const ding = raum.dinge.find(o => o.amFinger), getragen = L.find(p => p.getragen) || raum.katzen.find(k => k.getragen), tut = L.find(p => p.tut || p.an && !p.an.leise), hin = ding ? ding.ort : getragen ? getragen.getragen : falter.da && falter.sitzt <= 0 ? [falter.x, falter.y] : tut ? tut.fussort : null;
      for (const p of L) { const b = hin && tut !== p ? hin[0] : p !== helena ? helena.fussort[0] : null; if (b !== null && !p.geht) p.blick += (klemme((b - p.fussort[0]) / 420, -1, 1) - p.blick) * Math.min(1, dt * 5); }
      if (hin) for (const k of raum.katzen) k.schau = klemme((hin[0] - k.x) / 300, -1, 1);
      if (ding && LOCKT.includes(ding.n) && (jagd -= dt) <= 0) { jagd = 1.15; const [x, y] = ding.ort; for (const k of tiere()) { if (k.hops) continue; k.schlaf = 0; k.wolle = null; if (Math.abs(k.x - x) > 170) lauf(k, x + (k.x > x ? 105 : -105), klemme(y + 90, 890, 985), () => { k.f.stauch.v = 3; }); else { k.f.stauch.v = -3; if (Math.random() < .3) klang.miau(); } } }
      // Musik steckt an
      tanzT -= dt; const spielt = L.find(p => p.an && !p.an.leise && p.an.t < 20 && (p.an.s.tanz || p.an.n === 'klavier')); if (spielt || raum.tanzt || tanzT > 0) { const takt = Math.sin(zeit * 8); for (const p of L) if (p !== spielt && frei(p) && stehtDa(p) && takt > .93) { p.huepf(300); p.froh = Math.max(p.froh, 1); if (Math.random() < .4) steige('note', p.x + zufall(-60, 60), p.y - 420 * p.mass); } for (const k of tiere()) if (wach(k) && takt < -.96) { k.f.stauch.v = 2.6; } }
      for (const g of raum.gaeste) {
        const s = z.get(g); if (g.an) { if (g.an.t > (g.an.leise ? s.bis : 32)) { stellen.loese(g); s.plan = zufall(3, 6); } }
        else if (frei(g) && !g.hand && !ding && !getragen) { if ((s.plan -= dt) <= 0) { s.plan = zufall(7, 13); gastTut(g); } } else if (g.hand && !g.tut) s.plan = Math.max(s.plan, 4);
      }
      if (!ding && !getragen && (besuch -= dt) <= 0) { besuch = zufall(20, 35); kommt(); }
      if (frei(helena) && !ding) { if ((helenaPlan -= dt) <= 0) { helenaPlan = zufall(9, 15); if (!helena.hand) helenaTut(); } } else helenaPlan = Math.max(helenaPlan, 7);
      if ((katzenPlan -= dt) <= 0) { katzenPlan = zufall(9, 16); if (!ding) katzeTut(); }
      if (raum.hell > .5 && Math.random() < dt * 1.2) streue('stern', welt.kamera + zufall(300, 1300), zufall(250, 800), 1, { v: 14, hoch: 12, g: 4, gross: .3, dauer: 2.6 });            // Glitzerstaub im Lampenlicht
    },
    male() { const f = falter; if (!f.da) return; const n = 'haus_d_falter', l = lage(n), g = 105 / Math.max(l.w, l.h), schlag = f.sitzt > 0 ? .75 + Math.sin(f.t * 3) * .25 : .35 + Math.abs(Math.sin(f.t * 13)) * .65; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.sitzt > 0 ? 0 : f.dir * .16 + Math.sin(f.t * 4) * .1); ctx.scale(g * schlag, g); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(n); ctx.restore(); },
    tipp(x, y) { const f = falter; if (!f.da || Math.hypot(x - f.x, y - f.y) > 72) return false; f.sitzt = 0; f.auf = null; klang.glitzer(); streue('herz', f.x, f.y, 8); f.tx = klemme(f.x + zufall(-420, 420), welt.kamera + 200, welt.kamera + 1400); f.ty = zufall(220, 480); for (const p of leute()) p.froh = Math.max(p.froh, 1.6); return true; },
  };
}
