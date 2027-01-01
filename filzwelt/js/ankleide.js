// Anziehen: links Bilder für die Kleidungsart, rechts die Stücke, oben die drei Puppen
import { aufLeinwand, ctx, male, lage, gibt, klang, sage, stand, speichere, sicht, B, H } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, klemme, mitFeder, maleMittig } from './effekte.js';
import { geld, malePreis, maleSchild, maleKnopf, sagFehlt } from './kaufen.js';
import { KLEIDUNG, SORTIMENT, PREISE, SCHULWARE, INSELWARE, PLAETZE, TEILE, platzVon } from '../daten/kleidung.js';

const BUEHNE = [800, 1000];
/** Papierformen mit weichem Schatten sind teuer: beim zweiten Mal als Bild merken. */
const VORLAGEN = new Map(), GESEHEN = new Set(); let vorlagenK = 0;
function vorgezeichnet(id, x, y, w, h, f) {
  const k = Math.max(.5, sicht.s * sicht.dpr), rand = 44 / k; if (k !== vorlagenK) { VORLAGEN.clear(); GESEHEN.clear(); vorlagenK = k; }
  let b = VORLAGEN.get(id); if (!b) { if (!GESEHEN.has(id)) { if (GESEHEN.size > 300) GESEHEN.clear(); GESEHEN.add(id); return f(x, y); } b = aufLeinwand(Math.ceil((w + rand * 2) * k), Math.ceil((h + rand * 2) * k), () => { ctx.scale(k, k); f(rand, rand); }); }
  VORLAGEN.delete(id); VORLAGEN.set(id, b); let n = 0; for (const v of VORLAGEN.values()) n += v.width * v.height; for (const [i, v] of VORLAGEN) { if (n < 9e6) break; n -= v.width * v.height; VORLAGEN.delete(i); }
  ctx.drawImage(b, x - rand, y - rand, b.width / k, b.height / k);
}
export function kreis(x, y, r, { an = false, hell = 1 } = {}) { const v = ctx.globalAlpha; ctx.globalAlpha = v * hell; vorgezeichnet(`k${r}|${an ? 1 : 0}`, x - r, y - r, r * 2, r * 2, (a, b) => kreisNeu(a + r, b + r, r, an)); ctx.globalAlpha = v; }
function kreisNeu(x, y, r, an) {                         // wie die runden Knöpfe unten: Filzpapier mit Naht
  ctx.save(); ctx.shadowColor = 'rgba(94,56,40,.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; ctx.fillStyle = an ? '#fbdc9c' : '#fff8ee'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = an ? '#d79a4c' : '#e3b3a8'; ctx.lineWidth = 3; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.arc(x, y, r - 8, 0, 7); ctx.stroke(); ctx.restore();
}
/** Ein ganzes Kleidungsstück als Bild, passend in einen Kreis. */
export function maleStueck(st, x, y, gross) {
  const t = TEILE.map(k => `k_${st}_vorn_${k}`).filter(gibt), L = t.map(lage), x0 = Math.min(...L.map(l => l.x)), y0 = Math.min(...L.map(l => l.y)), x1 = Math.max(...L.map(l => l.x + l.w)), y1 = Math.max(...L.map(l => l.y + l.h)), s = gross / Math.max(x1 - x0, y1 - y0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-(x0 + x1) / 2, -(y0 + y1) / 2); t.forEach(n => male(n)); ctx.restore();
}
/** Filzkarte mit Naht, z. B. für Sprechblasen und Preise. */
export function papier(x, y, w, h, r) { if (w < 1 || h < 1) return; vorgezeichnet(`p${w}|${h}|${r}`, x, y, w, h, (a, b) => papierNeu(a, b, w, h, r)); }
function papierNeu(x, y, w, h, r) {
  const rund = (a, b, c, d, q) => { ctx.beginPath(); ctx.moveTo(a + q, b); ctx.arcTo(a + c, b, a + c, b + d, q); ctx.arcTo(a + c, b + d, a, b + d, q); ctx.arcTo(a, b + d, a, b, q); ctx.arcTo(a, b, a + c, b, q); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(94,56,40,.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; ctx.fillStyle = '#fff8ee'; rund(x, y, w, h, r); ctx.fill(); ctx.shadowColor = 'transparent'; if (h > 80) { ctx.strokeStyle = '#e3b3a8'; ctx.lineWidth = 3; ctx.setLineDash([10, 7]); rund(x + 9, y + 9, w - 18, h - 18, r - 8); ctx.stroke(); } ctx.restore();
}
/** Kopf einer Puppe rund ausgeschnitten. */
export function maleKopf(wer, x, y, r) {
  ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip(); const l = lage(wer + '_vorn_kopf_offen'), q = r * 2.15 / l.h; ctx.scale(q, q); ctx.translate(-l.x - l.w / 2, -l.y - l.h * .42); for (const t of ['zopf_l', 'zopf_r', 'kopf_offen', 'haar', 'schleife_l', 'schleife_r']) if (gibt(`${wer}_vorn_${t}`)) male(`${wer}_vorn_${t}`); ctx.restore();
}
/** laden: false = Ankleide (nur eigene Sachen), true = Boutique (anprobieren und kaufen), 'insel' = Bambus-Boutique */
export function baueAnziehen(welt, zu, laden = false) {
  let wahl = null, hilfe = false; const mein = s => !PREISE[s] || stand.besitz.includes(s), insel = laden === 'insel', liste = p => insel ? INSELWARE[p] : laden ? SORTIMENT[p] : [...KLEIDUNG[p] || [], ...(SORTIMENT[p] || []).filter(mein), ...INSELWARE[p].filter(mein)];
  const faecher = () => insel || (!laden && INSELWARE.schmuck.some(mein)) ? [...PLAETZE, 'schmuck'] : PLAETZE, BILDER = insel ? { kleid: 'kleid_koralle', oben: 'oben_blueten', unten: 'unten_bast', schuhe: 'schuhe_sandblume', kopf: 'hut_perlen', schmuck: 'kette_blumen' } : { kleid: 'kleid_punkte', oben: 'oben_ringel', unten: 'unten_latz', schuhe: 'schuhe_rot', kopf: 'hut_stroh', schmuck: 'kette_blumen' };
  const SEITE = 12, blatt = {}; const seiten = () => Math.ceil(liste(platz).length / SEITE), seite = () => Math.min(blatt[platz] || 0, seiten() - 1);                     // höchstens zwölf Stücke auf einmal, Pfeil blättert weiter
  let platz = 'kleid', wer = 'helena', auf = 0, zugs = null, gesagt = 0, zeit = 0, lob = 0; const druck = {};
  const links = () => Math.max(100, (B - sicht.breite) / 2 + 100), rechts = () => Math.min(1500, (B + sicht.breite) / 2 - 100);
  const feder = k => druck[k] ||= new Feder(1, 260, 14);
  const orte = () => {
    const o = faecher().map((p, i, l) => ({ k: 'p_' + p, platz: p, x: links(), y: l.length > 5 ? 222 + i * 138 : 250 + i * 152, r: l.length > 5 ? 63 : 68 })), alle = liste(platz), st = alle.slice(seite() * SEITE, seite() * SEITE + SEITE), zwei = alle.length > 4, drei = alle.length > 8;
    if (seiten() > 1) o.push({ k: 'blatt', blatt: 1, x: rechts() - 81, y: 948, r: 62 });
    if (drei) st.forEach((s, i) => o.push({ k: s, stueck: s, x: rechts() - (2 - i % 3) * 162, y: 290 + (i / 3 | 0) * 168, r: 76 })); else st.forEach((s, i) => o.push({ k: s, stueck: s, x: rechts() - (zwei ? (1 - i % 2) * 186 : 0) - (zwei ? 0 : 20), y: (zwei ? 330 + (i >> 1) * 196 : 270 + i * 190), r: zwei ? 88 : 90 }));
    ['lewin', 'helena', 'lotte'].forEach((w, i) => o.push({ k: 'w_' + w, wer: w, x: 640 + i * 160, y: 104, r: 66 })); if (wahl && !mein(wahl)) { o.push({ k: 'kaufen', x: 415, y: 868, r: 80 }); if (hilfe && insel) o.push({ k: 'ball', x: 415, y: 490, r: 76 }); else if (hilfe && SCHULWARE[wahl]) o.push({ k: 'schule', x: 415, y: 500, r: 66 }); else if (hilfe) { o.push({ k: 'zauber', x: stand.orte.eisstand ? 335 : 415, y: 500, r: 60 }); if (stand.orte.eisstand) o.push({ k: 'eis', x: 495, y: 500, r: 60 }); } } o.push({ k: 'fertig', fertig: 1, x: 1070, y: 935, r: 70 }); return o;
  };
  const puppe = () => welt.puppen.find(p => p.wer === wer);
  return {
    get stuecke() { return [...PLAETZE, 'schmuck'].flatMap(p => liste(p) || []).concat(Object.values(BILDER)); }, get offen() { return auf > .02; }, zeige(p) { this.vor = welt.puppen.map(p => { const v = { p, x: p.x, y: p.y, an: p.an, platz: p.platz, sicht: p.sicht, dreh: p.dreh }; if (p.wer === 'helena' && p.an) welt.szene.stellen?.loese(p); p.an = null; p.platz = null; p.ziel = null; return v; }); this.an = true; auf = .03; gesagt = 0; wahl = null; if (p) platz = p; sage(insel ? ['bambus', 'anziehen_wer', 'bambus_mehr'] : laden ? ['laden', 'anziehen_wer'] : ['anziehen', 'anziehen_wer', 'anziehen_mehr']); this.stelle(); }, an: false,
    stelle() { const p = puppe(); p.ziel = null; this.alt = 1; if (wer !== 'helena') Object.assign(welt.helena, { x: laden ? 1040 : 430, y: 900, ziel: null }); p.x = BUEHNE[0]; p.y = BUEHNE[1]; p.sicht = 'vorn'; p.dreh = 1; p.f.kipp.w = .7; },
    schliesse(ziel) { this.an = false; wahl = null; for (const p of welt.puppen) p.probe = null; zugs = null; if (this.alt) { [welt.helena.x, welt.helena.y] = [620, 960]; this.alt = null; for (const { p, ...v } of this.vor || []) if (p.wer !== 'helena') Object.assign(p, v.x < 150 || v.x > 1450 ? { ...v, x: 430, y: 915 } : v); this.vor = null; } klang.tuer(true); zu?.(ziel); },
    get wer() { return wer; }, orte,
    tick(dt) { zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); if (wer !== 'helena') puppe().tick(dt); for (const k in druck) druck[k].tick(dt); lob -= dt; },
    /** false = nichts gezeichnet */
    male() {
      ctx.save(); ctx.globalAlpha = auf; ctx.fillStyle = `rgba(255,240,230,${insel ? .16 : .5})`; ctx.fillRect(-400, 0, B + 800, H);
      const p = puppe(); schatten(800, 1000, 190, .3); p.male(); const k = p.kleidung;
      if (wahl && !mein(wahl)) { papier(238, 575, 354, 400, 46); const n = PREISE[wahl]; malePreis(welt, 415, 690 - (Math.ceil(n / 5) - 1) * 32, n, SCHULWARE[wahl] ? 50 : 56, !!SCHULWARE[wahl]); }
      for (const o of orte()) {
        const s = feder(o.k).w, an = o.platz ? o.platz === platz : o.stueck ? k[platzVon(o.stueck)] === o.stueck : o.wer === wer; ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); kreis(0, 0, o.r, { an });
        if (o.platz) maleStueck(BILDER[o.platz], 0, 0, 94); if (o.k === 'ball') maleMittig('krone_d_platz', 0, 0, 122);
        if (o.stueck && zugs?.o.k !== o.k) maleStueck(o.stueck, 0, laden ? -8 : 0, liste(platz).length > 8 ? 108 : 126);
        if (o.stueck && laden) { if (mein(o.stueck)) { ctx.save(); ctx.translate(62, 58); const e = lage('zimmer_p_herz'), q = 46 / e.w; ctx.scale(q, q); ctx.translate(-e.x - e.w / 2, -e.y - e.h / 2); male('zimmer_p_herz'); ctx.restore(); } else maleSchild(welt, 0, o.r - 4, PREISE[o.stueck], .9, !!SCHULWARE[o.stueck]); }
        if (['kaufen', 'zauber', 'eis', 'schule'].includes(o.k)) maleKnopf(o.k);
        if (o.blatt) { ctx.strokeStyle = '#d9697c'; ctx.lineWidth = 15; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-9, -22 ); ctx.lineTo(13, 0); ctx.lineTo(-9, 22); ctx.stroke(); }
        if (o.wer) maleKopf(o.wer, 0, 0, o.r - 11);
        if (o.fertig) { const e = lage('zimmer_p_herz'), q = 80 / e.w * (1 + Math.sin(zeit * 3) * .05); ctx.scale(q, q); ctx.translate(-e.x - e.w / 2, -e.y - e.h / 2); male('zimmer_p_herz'); }
        ctx.restore();
      }
      if (zugs) maleStueck(zugs.o.stueck, zugs.x, zugs.y, 230); ctx.restore();
    },
    ab(x, y) {
      const o = orte().find(o => Math.hypot(x - o.x, y - o.y) < o.r + 6); if (!o) { if (puppe().trifft(x, y)) { puppe().winke(1.6); puppe().huepf(); klang.kichern(); streue('herz', 800, 560, 6); return 'puppe'; } return null; }
      feder(o.k).v = -3.5; if (o.platz) { platz = o.platz; klang.knopf(); } if (o.wer) { if (o.wer !== wer) { wer = o.wer; this.stelle(); klang.wusch(); if (wer !== 'helena') sage(wer + '_winkt', true); } puppe().winke(1.4); }
      if (o.blatt) { blatt[platz] = (seite() + 1) % seiten(); klang.wusch(); orte().forEach(q => { if (q.stueck) feder(q.k).v = 2.5; }); }
      if (o.wer || o.platz) wahl = null; if (o.k === 'kaufen') this.kaufe(); if (o.k === 'zauber' || o.k === 'eis' || o.k === 'schule') { this.schliesse(); welt.oeffne(o.k); } if (o.k === 'ball') this.schliesse('ball'); if (o.fertig) this.schliesse(); if (o.stueck) zugs = { o, x, y, x0: x, y0: y }; return o.k;
    },
    kaufe() {
      const n = PREISE[wahl], p = puppe(), s = wahl; const sch = !!SCHULWARE[s]; if (geld(sch) < n) { hilfe = true; if (insel) { klang.huepf(.6); return sage(['fehlt_' + (n - stand.muenzen), 'bambus_geld']); } return sagFehlt(n, sch); } const ort = platzVon(s);
      stand.besitz.push(s); welt.zahle(n, sch); p.probe = null; if (p.kleidung[ort] !== s) p.zieheAn(ort, s); wahl = null; hilfe = false; p.froh = 3; p.huepf(480); klang.fanfare(); streue('stern', 800, 700, 18, { v: 360 }); streue('herz', 800, 700, 10, { v: 260 }); sage('gekauft'); welt.getan('kleid', s, wer);
    },
    zieh(x, y) { if (zugs) { zugs.x = x; zugs.y = y; } },
    los(x, y) {
      if (!zugs) return; const { o, x0, y0 } = zugs; zugs = null; const kurz = Math.hypot(x - x0, y - y0) < 40, p = puppe(); if (!kurz && Math.abs(x - 800) > 260) { feder(o.k).v = 3; klang.huepf(.7); return; }
      const ort = platzVon(o.stueck), war = p.kleidung[ort] === o.stueck; if (war && !kurz) return; if (laden) p.probe ||= { ...p.kleidung }; const an = p.zieheAn(ort, o.stueck); klang.stoff(); if (laden) { hilfe = false; if (!an) { wahl = null; } else if (mein(o.stueck)) { p.probe = null; if (p.kleidung[ort] !== o.stueck) p.zieheAn(ort, o.stueck); wahl = null; } else { wahl = o.stueck; lob = 9; sage((SCHULWARE[wahl] ? 'skostet_' : 'kostet_') + PREISE[wahl]); } } if (an && (!laden || !wahl)) welt.getan('kleid', o.stueck, wer); if (an) { klang.glitzer(); p.froh = 1.6; p.huepf(330); const m = p.mass; streue('stern', 800, 1000 - { kopf: 440, schuhe: 40, unten: 150, oben: 230, kleid: 200, schmuck: 230 }[platz] * m, 9, { v: 240 }); if (lob <= 0) { lob = 7; sage('schick_' + (1 + gesagt++ % 3), true); } }
    },
    hinweis(nr) { const l = orte(), z = nr % 2 ? l.find(o => o.platz && o.platz !== platz) : l.find(o => o.stueck); return { ort: [z.x, z.y], satz: nr % 2 ? (insel ? 'bambus_mehr' : 'anziehen_mehr') : insel ? 'bambus' : laden ? 'laden' : 'anziehen' }; },
  };
}
