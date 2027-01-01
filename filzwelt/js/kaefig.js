// Käfig von Nahem: passenden Schlüssel ins Schloss ziehen, drehen, Einhorn befreien
import { ctx, klang, sage, stand, speichere, male, PUNKTE, B, H, stille } from './kern.js';
import { Feder } from './figuren.js';
import { streue, klemme } from './effekte.js';
import { kreis } from './ankleide.js';
import { maleKnopf } from './kaufen.js';
import { maleMittig } from './effekte.js';
import { maleEinhorn, maleKaefig } from './einhorn.js';
import { EINHOERNER, FORMEN_S } from '../daten/einhoerner.js';

export function baueKaefig(welt) {
  const S = 1.24, CX = 760, CY = 975, R = 82, AN = 2.45; let wer = null, auf = 0, zeit = 0, phase = 'zu', t = 0, zug = null, w = 0, letzter = 0, fehl = 0; const f = { kaefig: new Feder(0, 90, 5), schloss: new Feder(0, 200, 7) }, druck = {}, feder = k => druck[k] ||= new Feder(1, 260, 14);
  const form = () => EINHOERNER[wer].form, loch = () => { const [x, y] = PUNKTE.kaefig_gelenke.schloss; return [CX + x * S, CY + y * S]; }, da = n => stand.bund[n] || 0, haken = i => [1285, 285 + i * 185];
  const orte = () => phase === 'auf' ? [] : [{ k: 'zu', x: 285, y: 930, r: 66 }, ...(da(form()) || phase === 'steckt' ? [] : [{ k: 'ei', x: 285, y: 730, r: 88 }])];
  function auftun() { phase = 'auf'; t = 0; stand.bund[form()]--; stand.frei.push(wer); speichere(); welt.schluesselNeu(); klang.klick(1); klang.fanfare(); streue('stern', ...loch(), 20, { v: 330 }); sage(['eh_' + wer, 'eh_frei']); }
  return {
    an: false, get offen() { return auf > .02; }, get phase() { return phase; }, get wer() { return wer; }, loch, haken,
    zeige(n) { wer = n; this.an = true; phase = 'zu'; t = 0; zug = null; w = 0; fehl = 0; auf = Math.max(auf, .03); sage(da(form()) ? 'kaefig_ziehen' : ['schloss_' + form(), 'kaefig_fehlt']); },
    schliesse() { if (this.an && phase !== 'auf') stille(); this.an = false; zug = null; },
    tick(dt) { zeit += dt; t += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); f.kaefig.tick(dt); f.schloss.tick(dt); for (const k in druck) druck[k].tick(dt); if (phase === 'auf' && t > 3.4 && this.an) { this.an = false; if (welt.szene.einhorn?.wer === wer) welt.szene.einhorn.befreit(); } },
    male() {
      ctx.save(); ctx.globalAlpha = Math.min(1, auf); ctx.fillStyle = 'rgba(255,240,230,.8)'; ctx.fillRect(-400, 0, B + 800, H); { const g = ctx.createRadialGradient(CX, 640, 60, CX, 640, 640); g.addColorStop(0, 'rgba(255,236,190,.95)'); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, B, H); }
      const [lx, ly] = loch(), a = phase === 'auf', tuer = a ? klemme((t - .5) * 1.7, 0, 1) : 0, raus = a ? klemme((t - 1.1) * 1.2, 0, 1) : 0, huepf = Math.abs(Math.sin(t * 6)) * 40; ctx.save(); ctx.translate(CX, CY); ctx.rotate(f.kaefig.w * .03); ctx.scale(S, S);
      const tier = () => { ctx.save(); ctx.translate(18 - raus * 90, PUNKTE.kaefig_gelenke.boden[1] + 32 + raus * 62 - (a && t > .8 ? huepf : 0)); const s = .84 + raus * .22; ctx.scale(s, s); maleEinhorn(wer, { kopf: Math.sin(zeit * 1.3) * .06 + (a ? Math.sin(t * 9) * .1 : 0), schweif: Math.sin(zeit * (a ? 7 : 2)) * .16, zu: a || Math.sin(zeit * .8) > .97 }); ctx.restore(); };
      maleKaefig(form(), { tuer, schloss: a ? klemme(t * 1.6, 0, 1) : 0, innen: raus > .05 ? null : tier }); if (raus > .05) tier(); ctx.restore();
      FORMEN_S.forEach((n, i) => { const [x, y] = haken(i), z = da(n) - (zug?.n === n || (phase === 'steckt' && n === form()) ? 1 : 0), passt = n === form() && !a; ctx.save(); ctx.translate(x, y); const p = passt && z > 0 && phase === 'zu' ? 1 + Math.sin(zeit * 4) * .04 : 1; ctx.scale(p, p); kreis(0, 0, R, { an: passt && z > 0 }); if (z <= 0) ctx.globalAlpha *= .22; maleMittig('einhorn_d_schluessel_' + n, 0, 0, 122, .5); ctx.restore(); if (z > 1) { ctx.save(); ctx.translate(x + 62, y + 52); kreis(0, 0, 27); ctx.fillStyle = '#6b4336'; ctx.font = '800 32px ui-rounded,"SF Pro Rounded",system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(z, 0, 2); ctx.restore(); } });
      if (phase === 'steckt' || (a && t < .5)) { ctx.save(); ctx.translate(lx, ly + 4); ctx.rotate(AN + w); ctx.scale(1.55, 1.55); ctx.translate(0, -50); male('einhorn_d_schluessel_' + form()); ctx.restore(); if (!a) { const q = zeit * 2.2 % 6.28; ctx.save(); ctx.translate(lx, ly); ctx.strokeStyle = '#d9697c'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.globalAlpha *= .55 + .35 * Math.sin(q); ctx.beginPath(); ctx.arc(0, 0, 205, AN - 1.75, AN - .75); ctx.stroke(); const e = AN - .75, ex = Math.cos(e) * 205, ey = Math.sin(e) * 205; ctx.translate(ex, ey); ctx.rotate(e + Math.PI / 2); ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(4, 0); ctx.lineTo(-26, 24); ctx.stroke(); ctx.restore(); } }
      if (zug) { ctx.save(); ctx.translate(zug.x, zug.y); ctx.rotate(.4 + Math.sin(zeit * 7) * .05); ctx.scale(1.55, 1.55); male('einhorn_d_schluessel_' + zug.n); ctx.restore(); }
      for (const o of orte()) { const s = feder(o.k).w * (o.k === 'ei' ? 1 + Math.sin(zeit * 4) * .035 : 1); ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); kreis(0, 0, o.r, { an: o.k === 'ei' }); if (o.k === 'ei') maleMittig('symbol_ei', 0, 0, 118); else maleKnopf('zu'); ctx.restore(); } ctx.restore();
    },
    ab(x, y) {
      const o = orte().find(o => Math.hypot(x - o.x, y - o.y) < o.r + 8); if (o) { feder(o.k).v = -3.5; klang.knopf(); this.schliesse(); if (o.k === 'ei') welt.oeffne('fruehling'); return 'kaefig_' + o.k; } if (phase === 'auf') return 'kaefig';
      const [lx, ly] = loch(); if (phase === 'steckt') { letzter = Math.atan2(y - ly, x - lx); if (Math.hypot(x - lx, y - ly) < 330) this.drehe(.42); return 'kaefig_dreh'; }
      const i = FORMEN_S.findIndex((n, i) => Math.hypot(x - haken(i)[0], y - haken(i)[1]) < R + 10); if (i >= 0) { const n = FORMEN_S[i]; if (da(n)) { zug = { n, x, y, x0: x, y0: y }; klang.klimper(); return 'schluessel_' + n; } klang.huepf(.6); sage(n === form() ? 'kaefig_fehlt' : 'schluessel_leer'); return 'leer'; }
      if (Math.abs(x - CX) < 300 && y > 230 && y < 1030) { f.kaefig.v = 3; klang.wiehern(); streue('herz', x, y, 5); return 'kaefig'; } this.schliesse(); return 'neben';
    },
    drehe(d) { if (phase !== 'steckt') return; w = Math.min(1.5, w + Math.abs(d)); if (Math.floor(w * 5) !== Math.floor((w - Math.abs(d)) * 5)) klang.klick(1); f.schloss.v = 1; f.kaefig.v += .3; if (w >= 1.45) auftun(); },
    zieh(x, y) { if (zug) { zug.x = x; zug.y = y; return; } if (phase === 'steckt') { const [lx, ly] = loch(), a = Math.atan2(y - ly, x - lx); let d = a - letzter; if (d > Math.PI) d -= 6.283; if (d < -Math.PI) d += 6.283; letzter = a; if (Math.hypot(x - lx, y - ly) > 40) this.drehe(Math.min(.3, Math.abs(d))); } },
    los() {
      if (!zug) return; const [lx, ly] = loch(), z = zug, nah = Math.hypot(z.x - lx, z.y - ly) < 190 || Math.hypot(z.x - 20 - lx, z.y + 75 - ly) < 170; zug = null; if (!nah) { klang.plumps(.2); if (Math.hypot(z.x - z.x0, z.y - z.y0) < 30) sage('kaefig_ziehen'); return; }
      if (z.n !== form()) { f.schloss.v = 6; f.kaefig.v = 4; klang.huepf(.5); fehl++; sage('kaefig_falsch'); return; } phase = 'steckt'; w = 0; klang.klick(1); klang.klimper(); streue('stern', lx, ly, 10); sage('kaefig_drehen');
    },
    hinweis() { if (phase === 'steckt') return { ort: loch(), satz: 'kaefig_drehen' }; if (phase !== 'zu') return null; return da(form()) ? { ort: haken(FORMEN_S.indexOf(form())), satz: 'kaefig_ziehen' } : { ort: [285, 730], satz: 'kaefig_fehlt' }; },
  };
}
