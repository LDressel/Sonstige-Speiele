// Preise als einzeln abzählbare Münzen, Kaufkarte für Katzen und neue Orte
import { ctx, male, klang, sage, stand, B, H, stille } from './kern.js';
import { Feder } from './figuren.js';
import { streue, maleMittig } from './effekte.js';
import { kreis, papier } from './ankleide.js';

/** Zweite Währung: Scheine aus der Filzschule. */
export const geld = schein => schein ? stand.scheine : stand.muenzen;
function rahmen(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
/** Münzen in Fünferreihen. Vorhandene sind golden, fehlende leere Kreise. Scheine genauso, in Viererreihen. */
export function malePreis(welt, x, y, preis, gross = 54, schein = false) {
  if (schein) { const b = gross * 1.5, h = b * .56, je = 4; for (let i = 0; i < preis; i++) { const z = i / je | 0, n = Math.min(je, preis - z * je), px = x + (i % je - (n - 1) / 2) * b * 1.08, py = y + z * h * 1.2; if (i < stand.scheine) ctx.drawImage(welt.schein, px - b / 2, py - b / 2, b, b); else { ctx.save(); ctx.fillStyle = 'rgba(150,190,140,.2)'; ctx.strokeStyle = '#a9c79c'; ctx.lineWidth = 3; ctx.setLineDash([7, 6]); rahmen(px - b / 2 + 5, py - h / 2 + 3, b - 10, h - 6, 9); ctx.fill(); ctx.stroke(); ctx.restore(); } } return; }
  for (let i = 0; i < preis; i++) {
    const n = Math.min(5, preis - (i / 5 | 0) * 5), px = x + (i % 5 - (n - 1) / 2) * gross * 1.12, py = y + (i / 5 | 0) * gross * 1.12, r = gross / 2;
    if (i < stand.muenzen) ctx.drawImage(welt.muenze, px - r, py - r, r * 2, r * 2);
    else { ctx.save(); ctx.fillStyle = 'rgba(214,176,140,.22)'; ctx.strokeStyle = '#d9b59a'; ctx.lineWidth = 3; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.arc(px, py, r - 5, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  }
}
/** Kleines Schild: Münze und Zahl. */
export function maleSchild(welt, x, y, preis, g = 1, schein = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(g, g); ctx.font = '800 34px ui-rounded,"SF Pro Rounded","Arial Rounded MT Bold",system-ui,sans-serif'; ctx.textBaseline = 'middle'; const b = ctx.measureText(preis).width, m = schein ? 54 : 38, w = b + 36 + m;
  papier(-w / 2, -26, w, 52, 26); ctx.drawImage(schein ? welt.schein : welt.muenze, -w / 2 + 10, -m / 2, m, m); ctx.fillStyle = '#6b4336'; ctx.fillText(preis, -w / 2 + 18 + m, 2); ctx.restore();
}
/** Freundlich sagen, wie viele Münzen fehlen, und einen Vorschlag machen. */
export function sagFehlt(preis, schein = false) { klang.huepf(.6); if (schein) return sage(['sfehlt_' + (preis - stand.scheine), 'sfehlt_tipp']); sage(['fehlt_' + (preis - stand.muenzen), stand.orte.eisstand ? 'fehlt_tipp_eis' : 'fehlt_tipp']); }

export function baueKauf(welt) {
  let w = null, auf = 0, zeit = 0, fertig = 0, hilfe = false; const druck = {}, feder = k => druck[k] ||= new Feder(1, 260, 14);
  const orte = () => {
    const o = [{ k: 'zu', x: 560, y: 880, r: 66 }]; if (fertig) return []; o.push({ k: 'kaufen', x: 1030, y: 875, r: 82 });
    if (hilfe && w.schein) o.push({ k: 'schule', x: 795, y: 880, r: 72 }); else if (hilfe) { o.push({ k: 'zauber', x: stand.orte.eisstand ? 725 : 795, y: 880, r: 66 }); if (stand.orte.eisstand) o.push({ k: 'eis', x: 875, y: 880, r: 66 }); } return o;
  };
  return {
    an: false, get offen() { return auf > .02; }, orte,
    /** w: { bild(): zeichnet um (0,0), preis, satz: [..], kauf() } */
    zeige(neu) { w = neu; this.an = true; fertig = 0; hilfe = !!w.hilfe; auf = Math.max(auf, .03); sage(hilfe ? [...w.satz, 'fehlt_' + (w.preis - stand.muenzen), stand.orte.eisstand ? 'fehlt_tipp_eis' : 'fehlt_tipp'] : [...w.satz, (w.schein ? 'skostet_' : 'kostet_') + w.preis]); },
    schliesse() { if (this.an && !fertig) stille(); this.an = false; },
    tick(dt) { zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); for (const k in druck) druck[k].tick(dt); if (fertig > 0 && (fertig -= dt) <= 0) { this.an = false; } },
    male() {
      ctx.save(); ctx.globalAlpha = Math.min(1, auf); ctx.fillStyle = 'rgba(255,240,230,.55)'; ctx.fillRect(-400, 0, B + 800, H); const s = .85 + .15 * auf; ctx.translate(800, 560); ctx.scale(s, s); ctx.translate(-800, -560);
      papier(420, 150, 760, 850, 60); ctx.save(); ctx.translate(800, 545); const q = 1 + Math.sin(zeit * 2.4) * .012 + (fertig > 0 ? Math.abs(Math.sin(fertig * 6)) * .06 : 0); ctx.scale(q, q); w.bild(zeit); ctx.restore();
      if (!fertig) malePreis(welt, 800, w.schein ? 770 - (Math.ceil(w.preis / 4) - 1) * 30 : 800 - (Math.ceil(w.preis / 5) - 1) * 60, w.preis, 54, w.schein);
      for (const o of orte()) { const f = feder(o.k).w; ctx.save(); ctx.translate(o.x, o.y); ctx.scale(f, f); const reich = geld(w.schein) >= w.preis; if (o.k === 'kaufen' && reich) { const p = 1 + Math.sin(zeit * 4) * .035; ctx.scale(p, p); } kreis(0, 0, o.r, { an: o.k === 'kaufen' && reich }); maleKnopf(o.k); ctx.restore(); }
      ctx.restore();
    },
    ab(x, y) {
      const o = orte().find(o => Math.hypot(x - o.x, y - o.y) < o.r + 8);
      if (!o) { if (x < 420 || x > 1180 || y < 150 || y > 1000) { if (!fertig) { klang.knopf(); this.schliesse(); } return 'neben'; } klang.glitzer(); streue('herz', x, y, 4); return 'karte'; }
      feder(o.k).v = -3.5; if (o.k === 'zu') { klang.knopf(); this.schliesse(); } else if (o.k !== 'kaufen') { this.schliesse(); klang.knopf(); welt.oeffne(o.k); }
      else if (geld(w.schein) < w.preis) { hilfe = true; sagFehlt(w.preis, w.schein); }
      else { fertig = 2.2; welt.zahle(w.preis, w.schein); klang.fanfare(); streue('stern', 800, 450, 18, { v: 380 }); streue('herz', 800, 450, 12, { v: 300 }); w.kauf(); }
      return o.k;
    },
    zieh() {}, los() {},
    hinweis() { const o = orte().find(o => o.k === (geld(w.schein) >= w.preis ? 'kaufen' : 'zauber')) || orte()[1]; return o ? { ort: [o.x, o.y], satz: (w.schein ? 's' : '') + (geld(w.schein) >= w.preis ? 'kaufen_tipp' : 'fehlt_tipp') } : null; },
  };
}
export function maleKnopf(k) {
  if (k === 'schule') return maleMittig('symbol_schule', 0, -4, 108);
  if (k === 'kaufen') return maleMittig('symbol_tasche', 0, -4, 112); if (k === 'zauber') return maleMittig('symbol_stab', 0, 0, 92); if (k === 'eis') return maleMittig('symbol_eis', 0, 0, 96);
  if (k === 'zu') { ctx.save(); ctx.lineCap = 'round'; for (const [f, b] of [['#b9606f', 20], ['#e58a99', 13]]) { ctx.strokeStyle = f; ctx.lineWidth = b; ctx.beginPath(); ctx.moveTo(-20, -20); ctx.lineTo(20, 20); ctx.moveTo(20, -20); ctx.lineTo(-20, 20); ctx.stroke(); } ctx.restore(); }
}
