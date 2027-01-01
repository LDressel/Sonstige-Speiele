// Sammelalbum aus Filz: befreite Einhörner in Farbe, die anderen als Schatten. Schatten antippen zeigt das Versteck.
import { ctx, klang, sage, stand, lage, male, geladen, aufLeinwand, B, H, stille } from './kern.js';
import { Feder } from './figuren.js';
import { streue, maleMittig } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { maleKnopf } from './kaufen.js';
import { EINHOERNER } from '../daten/einhoerner.js';

const LISTE = Object.keys(EINHOERNER);
export function baueAlbum(welt) {
  let auf = 0, zeit = 0, wahl = null, karte = 0; const druck = {}, feder = k => druck[k] ||= new Feder(1, 260, 12), schatten = {}, platz = i => [392 + (i % 4) * 272, 268 + (i >> 2) * 262];
  const bild = w => 'ganz_' + w, dunkel = w => { if (!schatten[w] && geladen(bild(w))) { const l = lage(bild(w)); schatten[w] = aufLeinwand(Math.ceil(l.w * .5), Math.ceil(l.h * .5), () => { ctx.scale(.5, .5); ctx.translate(-l.x, -l.y); male(bild(w)); ctx.globalCompositeOperation = 'source-in'; ctx.fillStyle = '#c9b3bd'; ctx.fillRect(l.x, l.y, l.w, l.h); }); } return schatten[w]; };
  return {
    an: false, get offen() { return auf > .02; }, get wahl() { return wahl; }, platz: w => platz(LISTE.indexOf(w)),
    zeige() { this.an = true; wahl = null; karte = 0; auf = Math.max(auf, .03); klang.papier(); const n = stand.frei.length; sage(n === 12 ? 'album_voll' : n ? ['album_' + n, 'album_tipp'] : 'album_leer'); },
    schliesse() { if (this.an) stille(); this.an = false; wahl = null; },
    tick(dt) { zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); karte += ((wahl ? 1 : 0) - karte) * Math.min(1, dt * 10); for (const k in druck) druck[k].tick(dt); },
    male() {
      ctx.save(); ctx.globalAlpha = Math.min(1, auf); ctx.fillStyle = 'rgba(255,240,230,.6)'; ctx.fillRect(-400, 0, B + 800, H); const s = .88 + .12 * auf; ctx.translate(800, 560); ctx.scale(s, s); ctx.translate(-800, -560); papier(232, 118, 1136, 814, 60);
      LISTE.forEach((w, i) => { const [x, y] = platz(i), da = stand.frei.includes(w), q = feder(w).w, l = lage(bild(w)), g = 178 / Math.max(l.w, l.h); ctx.save(); ctx.translate(x, y); ctx.scale(q, q); kreis(0, 0, 112, { an: da }); if (da) { ctx.rotate(Math.sin(zeit * 1.6 + i) * .035); maleMittig(bild(w), 0, 0, 178); } else { const d = dunkel(w); if (d) ctx.drawImage(d, -l.w * g / 2, -l.h * g / 2, l.w * g, l.h * g); } ctx.restore(); });
      if (karte > .02 && wahl) { const E = EINHOERNER[wahl], e = .85 + .15 * karte; ctx.globalAlpha *= karte; ctx.fillStyle = 'rgba(255,244,236,.72)'; ctx.fillRect(-400, 0, B + 800, H); ctx.translate(800, 520); ctx.scale(e, e); papier(-400, -330, 800, 690, 60); ctx.save(); ctx.beginPath(); ctx.roundRect(-340, -275, 680, 510, 40); ctx.clip(); const m = 'mini_' + E.o, l = lage(m), g = Math.max(680 / l.w, 510 / l.h); ctx.translate(0, -20); ctx.scale(g, g); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(m); ctx.restore();
        ctx.save(); ctx.translate(Math.max(-255, Math.min(255, (E.x - 800) * .38)), (E.haengt ? 0 : 205) + Math.sin(zeit * 3) * 6); ctx.scale(.32, .32); ctx.rotate(Math.sin(zeit * 2.2) * .04); male('einhorn_d_tuch_' + E.tuch); ctx.restore(); ctx.save(); ctx.translate(-250, 262); kreis(0, 0, 72); maleMittig('einhorn_d_schloss_' + E.form, 0, 0, 104); ctx.restore(); }
      ctx.restore(); if (auf > .02) { ctx.save(); ctx.globalAlpha = auf; ctx.translate(250, 940); const f = feder('zu').w; ctx.scale(f, f); kreis(0, 0, 66); maleKnopf('zu'); ctx.restore(); }
    },
    ab(x, y) {
      if (Math.hypot(x - 250, y - 940) < 76) { feder('zu').v = -3; klang.knopf(); if (wahl) wahl = null; else this.schliesse(); return 'zu'; }
      if (wahl) { if (Math.abs(x - 800) < 400 && y > 190 && y < 880) { const o = EINHOERNER[wahl].o; klang.tuer?.(false); this.schliesse(); if (welt.szene.name !== o) welt.oeffne(o); return 'hin_' + o; } wahl = null; klang.knopf(); return 'zurueck'; }
      const w = LISTE.find((w, i) => Math.hypot(x - platz(i)[0], y - platz(i)[1]) < 120); if (!w) { if (x < 232 || x > 1368 || y < 118 || y > 932) { this.schliesse(); return 'neben'; } return 'album'; }
      feder(w).v = 3; if (stand.frei.includes(w)) { klang.wiehern(); streue('herz', x, y, 7); sage('eh_' + w); } else { wahl = w; klang.glitzer(); sage('wo_' + EINHOERNER[w].o); } return 'album_' + w;
    },
    zieh() {}, los() {}, hinweis(nr) { if (wahl) return { ort: [800, 480], satz: 'album_hin' }; const l = LISTE.filter(w => !stand.frei.includes(w)); return l.length ? { ort: platz(LISTE.indexOf(l[nr % l.length])), satz: 'album_tipp' } : null; },
  };
}
