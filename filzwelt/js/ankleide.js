// Anziehen: links Bilder für die Kleidungsart, rechts die Stücke, oben die drei Puppen
import { ctx, male, lage, gibt, klang, sage, stand, speichere, sicht, B, H } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, klemme, mitFeder } from './effekte.js';
import { KLEIDUNG, PLAETZE, TEILE } from '../daten/kleidung.js';

const BUEHNE = [800, 1000];
function kreis(x, y, r, { an = false, hell = 1 } = {}) {                         // wie die runden Knöpfe unten: Filzpapier mit Naht
  ctx.save(); ctx.globalAlpha *= hell; ctx.shadowColor = 'rgba(94,56,40,.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; ctx.fillStyle = an ? '#fbdc9c' : '#fff8ee'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = an ? '#d79a4c' : '#e3b3a8'; ctx.lineWidth = 3; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.arc(x, y, r - 8, 0, 7); ctx.stroke(); ctx.restore();
}
/** Ein ganzes Kleidungsstück als Bild, passend in einen Kreis. */
export function maleStueck(st, x, y, gross) {
  const t = TEILE.map(k => `k_${st}_vorn_${k}`).filter(gibt), L = t.map(lage), x0 = Math.min(...L.map(l => l.x)), y0 = Math.min(...L.map(l => l.y)), x1 = Math.max(...L.map(l => l.x + l.w)), y1 = Math.max(...L.map(l => l.y + l.h)), s = gross / Math.max(x1 - x0, y1 - y0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-(x0 + x1) / 2, -(y0 + y1) / 2); t.forEach(n => male(n)); ctx.restore();
}
export function baueAnziehen(welt, zu) {
  let platz = 'kleid', wer = 'helena', auf = 0, zugs = null, gesagt = 0, zeit = 0, lob = 0; const druck = {};
  const links = () => Math.max(100, (B - sicht.breite) / 2 + 100), rechts = () => Math.min(1500, (B + sicht.breite) / 2 - 100);
  const feder = k => druck[k] ||= new Feder(1, 260, 14);
  const orte = () => {
    const o = PLAETZE.map((p, i) => ({ k: 'p_' + p, platz: p, x: links(), y: 250 + i * 152, r: 68 })), st = KLEIDUNG[platz], zwei = st.length > 4;
    st.forEach((s, i) => o.push({ k: s, stueck: s, x: rechts() - (zwei ? (1 - i % 2) * 186 : 0) - (zwei ? 0 : 20), y: (zwei ? 330 + (i >> 1) * 196 : 270 + i * 190), r: zwei ? 88 : 90 }));
    ['lewin', 'helena', 'lotte'].forEach((w, i) => o.push({ k: 'w_' + w, wer: w, x: 640 + i * 160, y: 104, r: 66 })); o.push({ k: 'fertig', fertig: 1, x: 1110, y: 930, r: 70 }); return o;
  };
  const puppe = () => welt.puppen.find(p => p.wer === wer);
  return {
    get offen() { return auf > .02; }, zeige() { this.an = true; auf = .03; gesagt = 0; sage(['anziehen', 'anziehen_wer', 'anziehen_mehr']); this.stelle(); }, an: false,
    stelle() { const p = puppe(); p.ziel = null; this.alt = 1; if (wer !== 'helena') Object.assign(welt.helena, { x: 430, y: 900, ziel: null }); p.x = BUEHNE[0]; p.y = BUEHNE[1]; p.sicht = 'vorn'; p.dreh = 1; p.f.kipp.w = .7; },
    schliesse() { this.an = false; zugs = null; if (this.alt) { [welt.helena.x, welt.helena.y] = [620, 960]; this.alt = null; } klang.tuer(true); zu?.(); },
    get wer() { return wer; }, orte,
    tick(dt) { zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); if (wer !== 'helena') puppe().tick(dt); for (const k in druck) druck[k].tick(dt); lob -= dt; },
    /** false = nichts gezeichnet */
    male() {
      ctx.save(); ctx.globalAlpha = auf; ctx.fillStyle = 'rgba(255,240,230,.5)'; ctx.fillRect(-400, 0, B + 800, H);
      const p = puppe(); schatten(800, 1000, 190, .3); p.male(); const k = p.kleidung;
      for (const o of orte()) {
        const s = feder(o.k).w, an = o.platz ? o.platz === platz : o.stueck ? k[platz] === o.stueck : o.wer === wer; ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); kreis(0, 0, o.r, { an });
        if (o.platz) maleStueck({ kleid: 'kleid_punkte', oben: 'oben_ringel', unten: 'unten_latz', schuhe: 'schuhe_rot', kopf: 'hut_stroh' }[o.platz], 0, 0, 94);
        if (o.stueck && zugs?.o.k !== o.k) maleStueck(o.stueck, 0, 0, 130);
        if (o.wer) { ctx.beginPath(); ctx.arc(0, 0, o.r - 11, 0, 7); ctx.clip(); const l = lage(o.wer + '_vorn_kopf_offen'), q = 118 / l.h; ctx.scale(q, q); ctx.translate(-l.x - l.w / 2, -l.y - l.h * .42); for (const t of ['zopf_l', 'zopf_r', 'kopf_offen', 'haar', 'schleife_l', 'schleife_r']) if (gibt(`${o.wer}_vorn_${t}`)) male(`${o.wer}_vorn_${t}`); }
        if (o.fertig) { const e = lage('zimmer_p_herz'), q = 80 / e.w * (1 + Math.sin(zeit * 3) * .05); ctx.scale(q, q); ctx.translate(-e.x - e.w / 2, -e.y - e.h / 2); male('zimmer_p_herz'); }
        ctx.restore();
      }
      if (zugs) maleStueck(zugs.o.stueck, zugs.x, zugs.y, 230); ctx.restore();
    },
    ab(x, y) {
      const o = orte().find(o => Math.hypot(x - o.x, y - o.y) < o.r + 6); if (!o) { if (puppe().trifft(x, y)) { puppe().winke(1.6); puppe().huepf(); klang.kichern(); streue('herz', 800, 560, 6); return 'puppe'; } return null; }
      feder(o.k).v = -3.5; if (o.platz) { platz = o.platz; klang.knopf(); } if (o.wer) { if (o.wer !== wer) { wer = o.wer; this.stelle(); klang.wusch(); if (wer !== 'helena') sage(wer + '_winkt', true); } puppe().winke(1.4); }
      if (o.fertig) this.schliesse(); if (o.stueck) zugs = { o, x, y, x0: x, y0: y }; return o.k;
    },
    zieh(x, y) { if (zugs) { zugs.x = x; zugs.y = y; } },
    los(x, y) {
      if (!zugs) return; const { o, x0, y0 } = zugs; zugs = null; const kurz = Math.hypot(x - x0, y - y0) < 40, p = puppe(); if (!kurz && Math.abs(x - 800) > 260) { feder(o.k).v = 3; klang.huepf(.7); return; }
      const war = p.kleidung[platz] === o.stueck; if (war && !kurz) return; const an = p.zieheAn(platz, o.stueck); klang.stoff(); if (an) { klang.glitzer(); p.froh = 1.6; p.huepf(330); const m = p.mass; streue('stern', 800, 1000 - { kopf: 440, schuhe: 40, unten: 150, oben: 230, kleid: 200 }[platz] * m, 9, { v: 240 }); if (lob <= 0) { lob = 7; sage('schick_' + (1 + gesagt++ % 3), true); } }
    },
    hinweis(nr) { const l = orte(), z = nr % 2 ? l.find(o => o.platz && o.platz !== platz) : l.find(o => o.stueck); return { ort: [z.x, z.y], satz: nr % 2 ? 'anziehen_mehr' : 'anziehen' }; },
  };
}
