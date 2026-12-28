// Das Kinderzimmer: Schrank mit Überraschungen, Spieluhr, klingende Sterne, Ball und Katze
import { ctx, male, lage, PUNKTE, sage, spricht, klang, stand, speichere } from './kern.js';
import { Katze, Feder, schatten } from './figuren.js';
import { streue, steige, mitFeder, kasten, mitte, klemme, zufall } from './effekte.js';
import Z from '../daten/kinderzimmer.js';

export function baueKinderzimmer(welt) {
  const helena = welt.helena, hz = PUNKTE.zimmer_punkte.horizont[1], fy = PUNKTE.zimmer_punkte.fuss[1], katze = new Katze('tiger', ...Z.start.katze, hz, fy); let zeit = 0;
  const freu = t => { helena.froh = Math.max(helena.froh, t); if (!helena.ziel) helena.huepf(430); };
  const lampe = { an: stand.licht, wackel: new Feder(0, 160, 7), hell: stand.licht ? 1 : 0, ort: mitte('zimmer_lampe_an'), trifft: kasten('zimmer_lampe_aus'),
    tipp() { this.an = !this.an; stand.licht = this.an; speichere(); this.wackel.v = 1.1; klang.klick(this.an); if (this.an) streue('punkt', this.ort[0], this.ort[1] - 40, 5); sage(this.an ? 'licht_an' : 'licht_aus', true); },
    tick(dt) { this.wackel.tick(dt); this.hell += ((this.an ? 1 : 0) - this.hell) * Math.min(1, dt * 7); },
    male() { const l = lage('zimmer_lampe_aus'); mitFeder(l.x + l.w * .45, l.y + l.h, 0, this.wackel.w * .06, () => { male('zimmer_lampe_aus'); if (this.hell > .02) { ctx.globalAlpha = this.hell; male('zimmer_lampe_an'); ctx.globalAlpha = 1; } }); } };

  const L = lage('zimmer_schrank');
  const gast = { art: null, x: 0, y: 0, z: 0, zustand: 'weg', t: 0, stauch: new Feder(0, 240, 9), nr: 0 };   // die Überraschung
  const drin = [L.x + L.w / 2, L.y + L.h * .86], draussen = [L.x + L.w / 2, L.y + L.h + 70];
  const schrank = { tuer: 0, zielTuer: 0, wackel: new Feder(0, 200, 8), ort: [L.x + L.w / 2, L.y + L.h / 2], trifft: kasten('zimmer_schrank'),
    tipp() {
      this.wackel.v = .5;
      if (this.zielTuer) return this.zumachen();
      this.zielTuer = 3; klang.tuer(false); gast.art = Z.ueberraschungen[gast.nr++ % Z.ueberraschungen.length]; gast.zustand = 'wartet'; gast.t = 0; [gast.x, gast.y] = drin;
    },
    zumachen() { if (gast.zustand === 'da') { gast.zustand = 'heim'; gast.t = 0; klang.huepf(.9); } else if (gast.zustand === 'weg') { this.zielTuer = 0; klang.tuer(true); } },
    tick(dt) {
      this.wackel.tick(dt); this.tuer += klemme(this.zielTuer - this.tuer, -dt * 9, dt * 9); gast.stauch.tick(dt); gast.t += dt;
      const sprung = (a, b) => { const p = Math.min(1, gast.t / .62), hoch = gast.art === 'ballon' ? 60 : 190; gast.x = a[0] + (b[0] - a[0]) * p; gast.y = a[1] + (b[1] - a[1]) * p; gast.z = Math.sin(p * Math.PI) * hoch; return p >= 1; };
      if (gast.zustand === 'wartet' && gast.t > .45) { gast.zustand = 'raus'; gast.t = 0; klang.huepf(); }
      else if (gast.zustand === 'raus') { if (sprung(drin, draussen)) { gast.zustand = 'da'; gast.t = 0; gast.z = 0; gast.stauch.v = 3; klang[{ ente: 'quak', ballon: 'ballon', blume: 'blume' }[gast.art]](); streue('stern', gast.x, gast.y - 90, 7); sage(gast.art); freu(1.6); } }
      else if (gast.zustand === 'da' && gast.t > 14) this.zumachen();
      else if (gast.zustand === 'heim' && sprung(draussen, drin)) { gast.zustand = 'weg'; gast.z = 0; this.zielTuer = 0; klang.tuer(true); }
    },
    male() {
      mitFeder(L.x + L.w / 2, L.y + L.h, this.wackel.w * .06, 0, () => { male('zimmer_schrank'); if (gast.zustand !== 'weg' && !gast.vorn()) gast.male(); male('zimmer_tuer_' + Math.round(this.tuer)); });
    } };
  gast.vorn = () => gast.zustand === 'da' || (gast.zustand === 'raus' && gast.t >= .2) || (gast.zustand === 'heim' && gast.t < .2);
  gast.trifft = (x, y) => gast.zustand === 'da' && Math.abs(x - gast.x) < 85 && y < gast.y + 15 && y > gast.y - (gast.art === 'ente' ? 180 : 300);
  gast.tipp = () => { gast.t = 0; gast.stauch.v = 3.4; klang[{ ente: 'quak', ballon: 'ballon', blume: 'blume' }[gast.art]](); streue(gast.art === 'ballon' ? 'herz' : 'stern', gast.x, gast.y - 130, 6); };
  gast.male = () => {
    const m = helena.horizont, s = (gast.y - m) / (helena.fussY - m) * (gast.zustand === 'wartet' ? .8 : 1), wieg = gast.art === 'ente' ? 0 : Math.sin(zeit * 1.8) * .05, schweb = gast.art === 'ballon' ? 14 + Math.sin(zeit * 1.6) * 8 : 0;
    if (gast.vorn()) schatten(gast.x, gast.y - 4, 80 * s * (gast.art === 'ente' ? 1 : .6), .3 * (1 - gast.z / 300));
    ctx.save(); ctx.translate(gast.x, gast.y - gast.z - schweb); ctx.scale(s * (1 + gast.stauch.w * .5), s * (1 - gast.stauch.w * .5)); ctx.rotate(wieg); male('zimmer_' + gast.art); ctx.restore();
  };

  const uhr = { bis: 0, bild: 0, wackel: new Feder(0, 200, 8), ort: mitte('zimmer_uhr_kasten'), trifft: (x, y) => kasten('zimmer_uhr_kasten', 14)(x, y),
    tipp() { this.wackel.v = 1; if (zeit < this.bis) { klang.kichern(); streue('herz', this.ort[0], this.ort[1] - 60, 5); return; } this.bis = zeit + klang.lied(); },
    tick(dt) { this.wackel.tick(dt); if (zeit < this.bis) { this.bild += dt * 7; if (Math.random() < dt * 1.6) steige(Math.random() < .5 ? 'stern' : 'note', this.ort[0] + zufall(-60, 60), this.ort[1] - 40); } },
    male() { const l = lage('zimmer_uhr_kasten'); mitFeder(l.x + l.w / 2, l.y + l.h, this.wackel.w * .1, 0, () => { male('zimmer_uhr_kasten'); male('zimmer_uhr_figur_' + (Math.floor(this.bild) % 12), 0, zeit < this.bis ? -Math.abs(Math.sin(this.bild * 1.2)) * 4 : 0); }); } };

  const sterne = Z.sterntoene.map((t, i) => { const n = 'zimmer_stern_' + i, l = lage(n), auf = PUNKTE.zimmer_punkte.sterne[i], my = l.y + l.h - 48;
    return { n, l, auf, t, f: new Feder(0, 26, 1.1), gross: new Feder(0, 220, 9), ort: [l.x + l.w / 2, my], trifft: (x, y) => Math.hypot(x - l.x - l.w / 2, y - my) < 56, tipp() { this.f.v = (Math.random() < .5 ? -1 : 1) * .55; this.gross.v = 3; klang.stern(t); streue('stern', ...this.ort, 4, { gross: .5 }); geweckt.add(i); if (geweckt.size === 5) { geweckt.clear(); setTimeout(sternlied, 700); } } }; });
  const geweckt = new Set();
  const sternlied = () => { sage('sterne_lied'); [0, 1, 2, 3, 4, 3, 2, 4, 3, 1, 0].forEach((i, k) => setTimeout(() => { const s = sterne[i]; s.f.v += .3; s.gross.v = 3; klang.stern(s.t); streue('stern', ...s.ort, 3, { gross: .55, dauer: 1.8 }); }, 2600 + k * 270)); freu(5); };

  const ball = { x: Z.start.ball[0], y: Z.start.ball[1], z: 0, vx: 0, vy: 0, vz: 0, roll: 0, spiele: 0, get ort() { return [this.x, this.y - 60]; }, trifft(x, y) { return Math.hypot(x - this.x, y - (this.y - 58 - this.z)) < 74; },
    stoss(dir, k = 1) { this.vx = dir * zufall(330, 430) * k; this.vy = zufall(-60, 40); this.vz = 560 * k; klang.huepf(.8); },
    tipp() { this.stoss(this.x > 1000 ? -1 : this.x < 700 ? 1 : (Math.random() < .5 ? -1 : 1)); this.spiele = 1; katze.zu = 0; },
    tick(dt) {
      this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt; this.vz -= 1700 * dt; this.roll += this.vx * dt;
      if (this.z <= 0) { this.z = 0; if (this.vz < -90) { klang.plumps(Math.min(1, -this.vz / 600)); this.vz *= -.52; } else this.vz = 0; const r = Math.exp(-dt * 1.5); this.vx *= r; this.vy *= r; }
      if (this.x < 560 || this.x > 1480) { this.vx = Math.abs(this.vx) * (this.x < 560 ? 1 : -1) * .7; this.x = klemme(this.x, 560, 1480); } this.y = klemme(this.y, 850, 985);
      if (this.spiele && Math.abs(this.vx) < 45 && !this.z && !katze.hops) { const d = Math.sign(this.x - katze.x) || 1, zweite = this.spiele === 1; this.spiele = 0; katze.spring(this.x - d * 120, klemme(this.y - 12, 850, 970), () => { klang.miau(); if (zweite) { this.stoss(this.x > 1300 ? -1 : this.x < 720 ? 1 : d, .55); this.spiele = 0; } }); }
    },
    male() { const m = (this.y - helena.horizont) / (helena.fussY - helena.horizont), n = 8, u = 2 * Math.PI * 58; schatten(this.x, this.y - 6, 72 * m, .38 * (1 - Math.min(.8, this.z / 220))); ctx.save(); ctx.translate(this.x, this.y - this.z); ctx.scale(m, m); const w = this.roll / u * n, k = Math.round(w), rest = (w - k) / n * 6.283; ctx.translate(0, -58); ctx.rotate(rest); ctx.translate(0, 58); male('zimmer_ball_' + ((k % n) + n) % n); ctx.restore(); } };

  const tk = { trifft: (x, y) => katze.trifft(x, y), get ort() { return [katze.x, katze.y - 110]; }, tipp() { katze.streicheln(); klang.schnurren(); if (Math.random() < .35) setTimeout(klang.miau, 900); streue('herz', katze.x, katze.y - 190, 6, { v: 90, hoch: 130, g: 40, dauer: 1.7 }); if (!stand.gesehen.schnurren && !spricht()) { stand.gesehen.schnurren = 1; speichere(); sage('schnurren', true); } } };
  const th = { trifft: (x, y) => helena.trifft(x, y), get ort() { return helena.kopf; }, tipp() { welt.tippHelena(); } };
  const wackler = (n, art, tippe) => { const l = lage('zimmer_' + n), f = new Feder(0, art === 'bild' ? 60 : 190, art === 'bild' ? 2.6 : 7); return { ort: mitte('zimmer_' + n), f, trifft: kasten('zimmer_' + n), tipp() { f.v = 1.8; tippe(this); }, male() { art === 'bild' ? mitFeder(l.x + l.w / 2, l.y, 0, f.w * .13, () => male('zimmer_' + n)) : mitFeder(l.x + l.w / 2, l.y + l.h, f.w * .09, 0, () => male('zimmer_' + n)); } }; };
  const bild0 = wackler('bild_0', 'bild', o => { klang.klopf(); streue('herz', ...o.ort, 6); }), bild1 = wackler('bild_1', 'bild', o => { klang.miau(); streue('punkt', ...o.ort, 6); }), teddy = wackler('teddy', 'teddy', o => { klang.quietsch(); streue('herz', ...o.ort, 7); });
  const szene = { lampe, schrank, gast, uhr, sterne, ball, katze: tk, helena: th, bild0, bild1, teddy };
  // vorderstes zuerst
  szene.reihe = [['gast', gast], ['ball', ball], ['katze', tk], ['helena', th], ['uhr', uhr], ['teddy', teddy], ['bild0', bild0], ['bild1', bild1], ...sterne.map(s => ['sterne', s]), ['lampe', lampe], ['schrank', schrank]];
  return {
    name: 'kinderzimmer', start: Z.start.helena, boden: Z.boden, teile: szene, katze, ebenen: { hinten: 'zimmer_wand', vorne: 'zimmer_vorne' }, lichtOrt: lampe.ort, get hell() { return lampe.hell; }, freude: freu,
    tick(dt) {
      zeit += dt; katze.tick(dt); for (const n of ['lampe', 'schrank', 'uhr', 'ball']) szene[n].tick(dt); for (const s of sterne) { s.f.tick(dt); s.gross.tick(dt); } for (const w of [bild0, bild1, teddy]) w.f.tick(dt);
      katze.schau = (helena.x - katze.x) / 400; if (ball.spiele) katze.schau = Math.sign(ball.x - katze.x);
    },
    maleHinten() { male('zimmer_wand'); bild0.male(); bild1.male(); },
    maleDinge(figuren) {
      male('zimmer_boden'); schrank.male(); lampe.male(); male('zimmer_mitte'); teddy.male(); uhr.male();
      for (const st of sterne) { ctx.save(); ctx.translate(...st.auf); ctx.rotate(st.f.w + Math.sin(zeit * .8 + st.auf[0]) * .006); ctx.translate(-st.auf[0], -st.auf[1]); const g = 1 + st.gross.w * .12; ctx.translate(...st.ort); ctx.scale(g, 1 + (g - 1) * .3); ctx.translate(-st.ort[0], -st.ort[1]); male(st.n); ctx.restore(); }
      const f = [...figuren, [katze.y, katze], [ball.y, ball]]; if (gast.vorn()) f.push([gast.y, gast]); f.sort((a, b) => a[0] - b[0]).forEach(q => q[1].male());
    },
    tipp(x, y) { for (const [n, d] of szene.reihe) if (d.trifft(x, y)) { d.tipp(); if (!stand.gesehen[n]) { stand.gesehen[n] = 1; speichere(); } if (n !== 'helena') helena.froh = Math.max(helena.froh, .9); return n; } return null; },
    hinweis(nr) { const neu = Z.hinweise.filter(n => !stand.gesehen[n]), l = neu.length ? neu : Z.hinweise, n = l[nr % l.length]; return { ort: n === 'sterne' ? sterne[2].ort : szene[n].ort, satz: 'hinweis_' + n }; },
  };
}
