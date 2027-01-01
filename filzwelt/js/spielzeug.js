// Große Spielsachen in den Zimmern: Automaten, Instrumente, Schaukeln, Karussell, Rakete, Drachenei, Kamera, Seifenblasen, Eisenbahn
import { imRaum, ctx, male, lage, gibt, klang, sage, stand, speichere, aufLeinwand, merkeBild, XL, XR } from './kern.js';
import { schatten, Feder } from './figuren.js';
import { streue, steige, klemme, zufall } from './effekte.js';

/** raum: das Zimmer aus raum.js. Welche Dinge was können, steht in daten/raeume.js:
 *  gib: [lose Dinge] | tasten: Zahl der Tasten | puste: Zahl der Blasen | platzt: Tipps bis zum Bonbonregen | foto | schau | ei | futter
 *  art: wippe | schaukel | rad | karussell | rakete */
export function macheSpielzeug(raum, welt) {
  const pre = raum.name + '_d_', blasen = [], S = () => raum.sachen, leute = () => [welt.helena, ...raum.gaeste]; let zeit = 0, blitz = 0, fotos = 0;
  const z = o => o.spiel ||= { t: 0, v: 0, w: 0, a: 0, h: 0, n: 0 };
  /** Etwas Loses springt heraus und landet auf dem Boden. */
  function raus(o, n, bild) {
    const [mx, my] = o.ort, r = mx > XR - 260 ? -1 : mx < XL + 260 ? 1 : Math.random() < .5 ? -1 : 1, d = bild ? S().neuesDing(n, mx, my, bild) : S().neuesDing(n, mx, my); S().lege(d, klemme(mx + r * zufall(90, 230), XL, XR), zufall(935, 1000)); d.h = 190; d.vh = 420; return d;
  }
  function puste(x, y, n = 8) { for (let i = 0; i < n && blasen.length < 34; i++) blasen.push({ x: x + zufall(-30, 30), y: y + zufall(-20, 20), vx: zufall(-55, 55), vy: zufall(-95, -45), r: zufall(26, 52), t: -i * .13, d: zufall(6, 10), p: zufall(0, 6) }); }
  const platze = b => { blasen.splice(blasen.indexOf(b), 1); klang.plopp(); for (let i = 0; i < 5; i++) steige('tropfen', b.x + zufall(-b.r, b.r), b.y + zufall(-b.r, b.r)); for (const p of leute()) p.froh = Math.max(p.froh, .8); };
  const blase = (x, y) => blasen.find(b => b.t > 0 && Math.hypot(x - b.x, y - b.y) < b.r + 22);
  function foto(o) {
    klang.knips(); blitz = 1; for (const p of leute()) { p.froh = 2.5; if (!p.ziel && !p.an) p.winke(1.6); } if (raum.dinge.filter(d => d.n === 'foto').length > 3) { const alt = raum.dinge.find(d => d.n === 'foto' && !d.halter); if (alt) S().weg(alt); }
    imRaum(() => { if (welt.szene !== raum) return; const w = 640, h = 470, q = .62, nah = leute().filter(p => Math.abs(p.x - welt.helena.x) < 460), mitte = nah.reduce((a, p) => a + p.x, 0) / nah.length, x0 = mitte - w / 2, y0 = 470, r = 24, W = w + r * 2, H = h + r * 2 + 34, k = .3;
      const c = aufLeinwand(Math.ceil(W * q), Math.ceil(H * q), () => { ctx.scale(q, q); ctx.fillStyle = '#fffaf1'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(0, 0, W, H, 22) : ctx.rect(0, 0, W, H); ctx.fill(); ctx.beginPath(); ctx.rect(r, r, w, h); ctx.clip(); ctx.translate(r - x0, r - y0); raum.maleHinten(); raum.maleDinge(leute().filter(p => !p.getragen).map(p => [p.tiefe, p])); }), name = 'eigen_foto' + (fotos++ % 5);
      merkeBild(name, c, W * k, H * k); raus(o, 'foto', name); klang.glitzer(); }, 260);
  }
  return {
    blasen, puste, blase, platze, raus, get blitz() { return blitz; },
    /** Antippen. true, wenn das Ding ein Spielzeug ist und schon alles getan hat. */
    tipp(o, x, y) {
      const d = o.d, s = z(o), [mx, my] = o.ort; if (d.sagt && !stand.gesehen['sagt_' + d.sagt] && welt.passt(d.sagt)) { stand.gesehen['sagt_' + d.sagt] = 1; speichere(); sage(d.sagt); }
      if (d.tasten) { const l = o.l, [a] = S().fuss(o), k = S().k(o), i = klemme(Math.floor(((x - a) / k + o.anker[0] - l.x) / l.w * d.tasten), 0, d.tasten - 1); klang[d.klang](i); o.f.v = .8; steige(d.p || 'note', x, my - l.h * .4); s.n++; if (s.n % 8 === 0) raum.freude(1.4); return true; }
      if (d.gib) { o.f.v = 2.2; const n = d.gib[s.n++ % d.gib.length]; klang[d.klang || 'klimper'](); imRaum(() => { if (welt.szene === raum && raum.dinge.includes(o)) raus(o, n); }, 260); streue('stern', mx, my, 6, { gross: .6 }); raum.freude(.9); return true; }
      if (d.puste) { o.f.v = 2; klang.blubb(); puste(mx, my - o.l.h * .45, d.puste); raum.freude(1); return true; }
      if (d.platzt) { o.f.v = (Math.random() < .5 ? -1 : 1) * 4; klang.plumps(.7); streue('punkt', mx, my, 10); if (++s.n >= d.platzt) { s.n = 0; klang.fanfare(); sage('g_pinata', true); for (let i = 0; i < 5; i++) imRaum(() => { if (welt.szene === raum) raus(o, ['bonbon', 'bonbon2', 'lolli', 'schokolade', 'muffin'][i]).h = 420; }, i * 130); raum.freude(2.5); } return true; }
      if (d.foto) { o.f.v = 1.4; foto(o); return true; }
      if (d.schau) { if (s.t <= 0) { s.t = 7.5; klang.fanfare(); raum.freude(1.2); } else { klang.kichern(); s.v = 1; } o.f.v = .5; return true; }
      if (d.ei) { o.f.v = 2.4; if (o.z === 2) { klang.klopf(); if (++s.n > 2) { s.n = 0; o.z = 0; klang.zauber(); streue('stern', mx, my, 12); } return true; } s.n++; klang.knack(); streue('punkt', mx, my, 5); if (s.n === 2) o.z = 1; if (s.n >= 4) { s.n = 0; o.z = 2; klang.zauber(); streue('stern', mx, my, 18, { v: 280 }); raus(o, 'drache', pre + 'drache'); sage('ei_schluepft'); raum.freude(3); } return true; }
      if (d.futter) { o.f.v = 1.6; klang.klimper(); const f = raus(o, 'fischkeks'); imRaum(() => welt.szene === raum && S().zumFutter(f), 900); return true; }
      if (d.art === 'wippe' || d.art === 'schaukel') { s.a = Math.min(d.art === 'wippe' ? .2 : .55, s.a + (d.art === 'wippe' ? .14 : .32)); klang[d.klang](); raum.freude(.9); return true; }
      if (d.art === 'rad') { s.v = Math.min(11, s.v + 7); klang.wusch(); rein(o); raum.freude(1); return true; }
      if (d.art === 'karussell') { s.v = 1.5; s.t = 11; klang.lied(); raum.freude(1.5); return true; }
      if (d.art === 'rakete') { this.starte(o); return true; }
      return false;
    },
    starte(o) { const s = z(o); if (s.los) { o.f.v = 1; return; } s.los = .001; o.f.v = 1; klang.klick(1); sage(['zahl_3', 'zahl_2', 'zahl_1', 's_rakete']); },
    /** Wer auf dem Ding sitzt, bewegt sich mit. */
    nimmMit(p, a, s) {
      const o = raum.nach[a.n]; if (!o) return; const q = z(o), k = S().k(o), pl = p.platz, wx = pl.x, wy = pl.y, [fx, fy] = S().fuss(o);
      if (o.d.art === 'wippe') { q.a = Math.max(q.a, a.t < 20 ? .15 : .05); const w = q.w; pl.dx = (wx - fx) * (Math.cos(w) - 1) - (wy - fy) * Math.sin(w); pl.dy = (wx - fx) * Math.sin(w); }
      else if (o.d.art === 'schaukel') { q.a = Math.max(q.a, Math.min(.42, a.t * .2)); const w = q.w, ay = fy + (o.l.y - o.anker[1]) * k, L = wy - ay; pl.dx = -Math.sin(w) * L; pl.dy = (Math.cos(w) - 1) * L; }
      else if (o.d.art === 'karussell') { if (a.t < .1) { q.v = 1.5; q.t = 14; klang.lied(); } const [x, y] = this.tierOrt(o, 0); pl.dx = fx + (x - o.anker[0]) * k - wx; pl.dy = fy + (y - o.anker[1]) * k - wy - 62 * k; }
      else if (o.d.art === 'rakete') { if (a.t < .1 && !q.los) this.starte(o); pl.dy = -q.h; if (q.gelandet && a.t > 4) { q.gelandet = 0; raum.stellen.loese(p); p.froh = 3; p.huepf(420); } }
    },
    tierOrt(o, i) { const s = z(o), l = o.l, w = s.w + i * Math.PI / 2; return [o.anker[0] + Math.cos(w) * l.w * .31, o.anker[1] - l.h * .115 + Math.sin(w) * l.w * .075 - Math.abs(Math.sin(s.w * 2 + i * 1.57)) * 20, Math.sin(w)]; },
    tick(dt) {
      zeit += dt; blitz = Math.max(0, blitz - dt * 2.6);
      for (let i = blasen.length - 1; i >= 0; i--) { const b = blasen[i]; b.t += dt; if (b.t < 0) continue; b.x += (b.vx + Math.sin(b.t * 1.7 + b.p) * 30) * dt; b.y += b.vy * dt; b.vx *= 1 - dt * .3; if (b.t > b.d || b.y < 40) { blasen.splice(i, 1); steige('tropfen', b.x, b.y); } }
      for (const o of raum.dinge) {
        const s = o.spiel, d = o.d; if (!s) continue;
        if (d.art === 'wippe' || d.art === 'schaukel') { s.t += dt * (d.art === 'wippe' ? 5.2 : 2.6); s.a *= Math.exp(-dt * (d.art === 'wippe' ? .8 : .35)); if (s.a < .004) s.a = 0; s.w = Math.sin(s.t) * s.a; }
        else if (d.art === 'rad') { s.w += s.v * dt; s.v *= Math.exp(-dt * (s.katze ? .05 : .6)); if (s.katze) { s.t -= dt; const k = s.katze; k.f.stauch.v += Math.sin(zeit * 22) * .5; k.schlaf = 0; k.laune = 3; if (s.t <= 0 || k.getragen || !k.auf) { if (k.auf && !k.getragen) { k.runter(); streue('herz', k.x, k.y - 150, 6); klang.miau(); } s.katze = null; } } }
        else if (d.art === 'karussell') { s.t -= dt; const v = s.t > 0 ? 1.5 : 0; s.v += (v - s.v) * Math.min(1, dt * 1.2); s.w += s.v * dt; if (s.v > .5 && Math.random() < dt * 3) steige('note', o.ort[0] + zufall(-.4, .4) * o.l.w, o.ort[1]); }
        else if (d.art === 'rakete' && s.los) {
          const t = s.los += dt, start = 3.1; if (t < start) { o.f.v += Math.sin(t * 50) * t * .5; if (Math.random() < dt * 14) steige('dampf', o.ort[0] + zufall(-60, 60), S().fuss(o)[1] - 10); }
          else { if (!s.laut) { s.laut = 1; klang.rakete(); raum.freude(2.5); } const f = t - start; if (f < 2.6) s.h = 1450 * (f / 2.6) ** 2.2; else if (f < 3.4) s.h = 1450; else { const q = Math.min(1, (f - 3.4) / 2.6), e = 1 - (1 - q) ** 2.4; s.h = 1450 * (1 - e); if (q >= 1) { s.h = 0; s.los = 0; s.laut = 0; s.gelandet = 1; o.f.v = 3; klang.plumps(1); streue('stern', o.ort[0], S().fuss(o)[1] - 40, 14); imRaum(() => s.gelandet = 0, 500); } } if (s.h > 5 && Math.random() < dt * 26) steige('funke', o.ort[0] + zufall(-30, 30), S().fuss(o)[1] - s.h + 40); if (s.h < 400 && Math.random() < dt * 16) steige('dampf', o.ort[0] + zufall(-120, 120), S().fuss(o)[1] - 10); }
        } else if (d.schau && s.t > 0) { s.t -= dt; s.v = Math.max(0, (s.v || 0) - dt * 2); if (Math.random() < dt * 1.6) steige('note', o.ort[0] + zufall(-150, 150), o.ort[1] - o.l.h * .4); if (Math.random() < dt * 1.1) klang.kichern(); if (s.t <= 0) klang.fanfare(); }
      }
    },
    /** Zeichnet das Ding selbst (Nullpunkt wie im Zimmer). false: ganz normal zeichnen. */
    male(o) {
      const d = o.d, s = o.spiel, [ax, ay] = o.anker, l = o.l, b = o.bild(o.z);
      if (d.art === 'wippe') { ctx.translate(ax, ay); ctx.rotate(s?.w || 0); ctx.translate(-ax, -ay); male(b); return true; }
      if (d.art === 'schaukel') { ctx.translate(l.x + l.w / 2, l.y); ctx.rotate(s?.w || 0); ctx.translate(-l.x - l.w / 2, -l.y); male(b); return true; }
      if (d.art === 'rad') { const cx = l.x + l.w / 2, cy = l.y + l.h / 2; ctx.translate(cx, cy); ctx.rotate(s?.w || 0); ctx.translate(-cx, -cy); male(b); return true; }
      if (d.art === 'karussell') { z(o); male(b); const n = pre + 'karusselltier'; [0, 1, 2, 3].map(i => [i, this.tierOrt(o, i)]).sort((a, b) => a[1][2] - b[1][2]).forEach(([i, [x, y, t]]) => { const k = .84 + t * .09; ctx.save(); ctx.translate(x, y); ctx.scale(k * (t > 0 ? 1 : 1), k); male(n + (i % 2 ? '2' : '')); ctx.restore(); }); return true; }
      if (d.art === 'rakete') { const h = s?.h || 0; ctx.translate(0, -h); if (s?.los > 2.6 && gibt(pre + 'flamme')) { const f = 1 + Math.sin(zeit * 34) * .16; ctx.save(); ctx.translate(ax, ay - l.h * .1); ctx.scale(f, 1 + Math.sin(zeit * 27) * .24); male(pre + 'flamme'); ctx.restore(); } ctx.translate(ax, ay); ctx.scale(1 + o.f.w * .02, 1 - o.f.w * .02); ctx.translate(-ax, -ay); male(b); return true; }
      return false;
    },
    /** Was vor dem Ding zu sehen ist: Puppen im Theater. */
    maleDrauf(o) {
      const s = o.spiel, d = o.d, l = o.l; if (!d.schau || !(s?.t > 0)) return; const unten = l.y + l.h * .565; ctx.save(); ctx.beginPath(); ctx.rect(l.x + l.w * .1, l.y + l.h * .16, l.w * .8, unten - l.y - l.h * .16); ctx.clip();
      const auf = Math.min(1, s.t * 2, (7.5 - s.t) * 2); d.schau.forEach((n, i) => { const g = lage(pre + n), k = l.h * .27 / g.h, v = i ? -1 : 1, x = l.x + l.w * (.5 - v * (.17 + .05 * Math.sin(zeit * 2.2))); ctx.save(); ctx.translate(x, unten + 6 + (1 - auf) * 160 - Math.abs(Math.sin(zeit * 6 + i * 1.4)) * (16 + s.v * 26)); ctx.rotate(Math.sin(zeit * 5 + i * 2) * .16); ctx.scale(k * (n === 'igel' && i ? 1 : 1), k); ctx.translate(-g.x - g.w / 2, -g.y - g.h); male(pre + n); ctx.restore(); }); ctx.restore();
    },
    maleVorne() {
      for (const b of blasen) { if (b.t < 0) continue; const n = 'zauber_d_p_blase', l = lage(n), g = Math.min(1, b.t * 4) * (1 + Math.sin(b.t * 4 + b.p) * .04), k = b.r * 2 / l.w * g; ctx.save(); ctx.translate(b.x, b.y); ctx.scale(k, k * (1 + Math.sin(b.t * 3) * .04)); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(n); ctx.restore(); }
      if (blitz > 0) { ctx.save(); ctx.globalAlpha = blitz * .85; ctx.fillStyle = '#fffdf6'; ctx.fillRect(XL - 400, -10, XR - XL + 800, 1230); ctx.restore(); }
    },
  };
  /** Eine Katze springt ins Laufrad. */
  function rein(o) {
    const s = z(o), k = raum.katzen.find(k => !k.fest && k.runter && !k.getragen && !k.hops && !k.auf); if (s.katze || !k) return; k.schlaf = 0; k.wolle = null; const [fx, fy] = S().fuss(o), y = fy - o.l.h * .13;
    k.spring(fx, Math.max(885, fy + 30), () => { if (k.getragen || welt.szene !== raum) return; k.x = fx; k.y = y; k.hoehe = 0; k.auf = { n: o.n, tiefe: S().tiefe(o) + .2, m: (Math.max(S().tiefe(o), 800) - raum.hz) / (raum.fy - raum.hz) }; s.katze = k; s.t = 7; s.v = 8; klang.miau(); sage('rad_katze', true); });
  }
}
/** Holzeisenbahn: fährt nach dem Antippen quer durchs Zimmer, hin und zurück. */
export function macheBahn(pre, x0, y, hz, fy) {
  const f = new Feder(0, 190, 8), b = { x: x0, v: 0, ziel: 0, dir: -1, weg: 0, dt: 0, y,
    tipp() { b.ziel = b.ziel ? 0 : 250; f.v = 3; klang.tuut(); streue('stern', b.x, y - 90, 6); return true; },
    trifft: (x, q) => [0, 1, 2].some(i => Math.abs(x - b.ort(i)) < 78) && q > y - 150 && q < y + 24,
    ort: i => b.x - b.dir * i * 142,
    tick(dt) { f.tick(dt); b.v += (b.ziel - b.v) * Math.min(1, dt * 2); b.x += b.dir * b.v * dt; b.weg += b.v * dt; if (b.x < XL - 20 && b.dir < 0) { b.x = XL - 20 - 284; b.dir = 1; } if (b.x > XR + 20 && b.dir > 0) { b.x = XR + 20 + 284; b.dir = -1; } if (b.v > 60 && Math.random() < dt * 3.4) steige('dampf', b.x + b.dir * 34, y - 120); if (b.v > 60 && (b.dt -= dt) <= 0) { b.dt = .42; klang.schritt(); } },
    male() { const m = (y - hz) / (fy - hz); ['wagon2', 'wagon', 'lok'].forEach((n, q) => { const i = 2 - q, x = b.ort(i); schatten(x, y - 4, 74 * m, .36); ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(b.weg / 22 + i)) * (b.v > 20 ? 3 : 0)); ctx.scale(-b.dir * m * (1 + f.w * .03), m * (1 - f.w * .06)); ctx.rotate(b.v > 20 ? Math.sin(b.weg / 17 + i * 2) * .02 : 0); male(pre + n); ctx.restore(); }); } }; return b;
}
