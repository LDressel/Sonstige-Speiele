// Übersicht: das offene Puppenhaus. Ein Zimmer antippen = hineinzoomen.
import { ctx, male, lage, gibt, geladen, PUNKTE, klang, sage, stand, speichere, B, H } from './kern.js';
import { Feder } from './figuren.js';
import { maleBoot } from './boot.js';
import { woIst, setzeWo, IMHAUS } from './wo.js';
import { streue, steige, maleTeilchen, mitFeder, zufall, glatt, gibMuenzen, verdiene } from './effekte.js';

export function baueHaus(welt) {
  const P = PUNKTE.haus_punkte, zimmer = Object.keys(P).filter(k => k.startsWith('zimmer_')).map(k => k.slice(7)), pre = 'haus_d_';
  let zeit = 0, fahrt = null, geklopft = null, klopfT = 0, bogen = 0, rauch = 0, gesamt = new Set();
  const boot = { f: new Feder(0, 120, 5), ort: [78, 1040] }, falter = { x: 1010, y: 985, t: 0, flucht: 0 }, ding = {};
  const D = {                                                                    // [Bewegung, Klang, Teilchen]
    sonne: ['dreh', 'glitzer', 'stern'], wolke: ['huepf', 'wasser', 'tropfen'], wolke2: ['huepf', 'wasser', 'tropfen'], baum: ['wackel', 'fluester', 'punkt'], baum2: ['wackel', 'vogel', 'herz'], vogel: ['huepf', 'vogel', 'herz'],
    post: ['wackel', 'tuer', 'herz'], blumen: ['wackel', 'blume', 'punkt'], blumen2: ['wackel', 'blume', 'herz'], zaun: ['wackel', 'klimper', 'punkt'], rad: ['kreisel', 'wusch', 'stern'], igel: ['huepf', 'piep', 'herz'], pilz: ['huepf', 'huepf', 'punkt'] };
  for (const n in D) { const b = pre + n + (n === 'post' ? '_0' : ''), l = lage(b); ding[n] = { n, l, f: new Feder(0, 150, 6), h: 0, vh: 0, z: 0, dreh: 0, vd: 0, y: P[n === 'post' ? 'post_0' : n][2], ort: [l.x + l.w / 2, l.y + l.h / 2] }; }
  const fl = lage(pre + 'fluegel'), nabe = [fl.x + fl.w / 2, fl.y + fl.h / 2];
  const rechteck = n => P['zimmer_' + n];
  const puppen = { helena: () => zimmer.includes(stand.ort) ? stand.ort : 'kinderzimmer', lotte: () => woIst('lotte'), lewin: () => woIst('lewin') };
  const herde = {}; let traegt = null; const kisten = [];                                        // traegt: { wer, x, y, ziel }
  const haus = {
    name: 'haus', eigen: true, klopf: n => { geklopft = n; klopfT = .5; },
    /** Kamerafahrt: rein=true zoomt ins Zimmer, sonst heraus. */
    fahre(n, rein, da) { fahrt = { n, rein, t: 0, da }; },
    /** Zimmer ließ sich nicht laden: wieder herauszoomen statt hängen bleiben. */
    abbruch() { if (fahrt?.rein) fahrt = { n: fahrt.n, rein: false, t: 0 }; },
    kamera() {
      if (!fahrt) return [B / 2, H / 2, 1]; const [x, y, w, h] = rechteck(fahrt.n), e = glatt(Math.min(1, fahrt.t)), q = fahrt.rein ? e : 1 - e, ziel = Math.max(B / w, H / h), s = Math.exp(Math.log(ziel) * q);
      const f = (1 - 1 / s) / (1 - 1 / ziel || 1); return [B / 2 + (x + w / 2 - B / 2) * f, H / 2 + (y + h / 2 - H / 2) * f, s];
    },
    tick(dt) {
      zeit += dt; klopfT -= dt; bogen -= dt; if (fahrt) { fahrt.t += dt / .85; if (fahrt.t >= 1) { const f = fahrt; if (!f.rein) fahrt = null; if (f.da) { f.da(); f.da = null; } } }
      for (const n in ding) { const o = ding[n]; o.f.tick(dt); if (o.vh || o.h > 0) { o.h += o.vh * dt; o.vh -= 1700 * dt; if (o.h <= 0) { o.h = 0; o.vh = 0; o.f.v = 2; } } o.dreh += o.vd * dt; o.vd *= 1 - dt * .55; }
      ding.rad.vd = Math.max(ding.rad.vd, .9); boot.f.tick(dt); falter.t += dt; falter.flucht -= dt; rauch -= dt; if (rauch < 0) { rauch = .55; steige('dampf', 1163, 108); }
    },
    male(dt) {
      const [kx, ky, ks] = haus.kamera(), wo = f => { ctx.save(); ctx.translate(B / 2, H / 2); const s = 1 + (ks - 1) * f; ctx.scale(s, s); ctx.translate(-B / 2 - (kx - B / 2) * f, -H / 2 - (ky - H / 2) * f); };
      kisten.length = 0; wo(.5); male('haus_himmel'); maleDing('sonne'); for (const [n, v] of [['wolke', 1], ['wolke2', -1]]) { ctx.save(); ctx.translate(Math.sin(zeit * .11 * v) * 60, 0); maleDing(n); ctx.restore(); }
      if (bogen > 0) { const l = lage(pre + 'regenbogen'); ctx.save(); ctx.globalAlpha = Math.min(1, bogen, (7 - bogen)); ctx.translate(800, 560); ctx.scale(1100 / l.w, 760 / l.h); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male(pre + 'regenbogen'); ctx.restore(); } ctx.restore();
      wo(1); male('haus_wiese'); maleDing('baum'); maleDing('baum2'); male(pre + 'baumhaus');
      ctx.save(); for (const n of zimmer) {
        const [x, y, w, h] = rechteck(n); ctx.save(); ctx.beginPath(); if (n === 'dachboden') P._dach.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); else ctx.rect(x - 3, y - 3, w + 6, h + 6); ctx.clip();
        const mb = n === 'eigenes' && geladen('eigen_zimmer') ? 'eigen_zimmer' : 'mini_' + n, l0 = lage(mb), l = mb === 'eigen_zimmer' ? { x: 0, y: 0, w: B, h: H } : l0, s = Math.max((w + 6) / l.w, (h + 6) / l.h); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); if (mb === 'eigen_zimmer') male(mb, B / 2, H); else male(mb);
        const pos = (px, py) => [x + w / 2 + s * (px - l.x - l.w / 2), y + h / 2 + s * (py - l.y - l.h / 2)];
        const da = welt.puppen.filter(p => puppen[p.wer]() === n && traegt?.wer !== p.wer), plz = da.length === 3 ? [600, 830, 1060] : [760, 1010];
        for (const p of da) { const px = plz[da.indexOf(p)]; { const [a, b] = pos(px, 1010); kisten.push({ wer: p.wer, x: a, y: b - 230 * s, r: Math.max(44, 210 * s) }); } ctx.save(); const m = .62, q = { x: p.x, y: p.y, s: p.sicht, d: p.dreh }; const v = { an: p.an, platz: p.platz, hand: p.hand }; Object.assign(p, { x: px, y: 1010, sicht: 'vorn', dreh: 1, an: null, platz: null }); p.male(); welt.wuensche.maleBlase(p, 1.25); Object.assign(p, { x: q.x, y: q.y, sicht: q.s, dreh: q.d, ...v }); ctx.restore(); }
        stand.katzen.filter(k => welt.katzenOrt[k] === n && traegt?.wer !== k).forEach((k, i) => { const kx = [400, 1290, 560, 1160, 270, 1410][i % 6]; { const [a, b] = pos(kx, 1015); kisten.push({ wer: k, katze: true, x: a, y: b - 90 * s, r: Math.max(38, 110 * s) }); } ctx.save(); ctx.translate(kx, 1015 - Math.max(0, Math.sin(zeit * 1.7 + i * 2 + x)) * 14); ctx.scale(1.15, 1.15); male('ganz_' + k); ctx.restore(); });
        ctx.restore(); if (traegt && traegt.ziel === n) { ctx.fillStyle = `rgba(255,232,170,${.42 + Math.sin(zeit * 6) * .12})`; ctx.fillRect(x, y, w, h); } if (n === geklopft && klopfT > 0) { ctx.fillStyle = `rgba(255,236,180,${klopfT * .8})`; ctx.fillRect(x, y, w, h); }
      } ctx.restore();
      male('haus_rahmen'); for (const o of Object.values(ding).filter(o => !['sonne', 'wolke', 'wolke2', 'baum', 'baum2'].includes(o.n)).sort((a, b) => a.y - b.y)) maleDing(o.n);
      ctx.save(); ctx.translate(20, 1190); ctx.scale(1.12, 1); male('boot_d_see'); ctx.restore(); ctx.save(); ctx.translate(-55, 1082); ctx.scale(.5, .5); male('meer_d_steg'); ctx.restore();
      ctx.save(); ctx.translate(92, 1142 + Math.sin(zeit * 1.6) * 3); ctx.rotate(Math.sin(zeit * 1.1) * .025 + boot.f.w * .06); ctx.scale(.6, .6); maleBoot(); ctx.restore();
      if (!stand.orte.einhornwiese) stand.frei.forEach((w, i) => { const o = herde[w] ||= { f: new Feder(0, 200, 7), h: 0, vh: 0 }, n = stand.frei.length, x = 800 + (i - (n - 1) / 2) * Math.min(150, 1150 / n), y = 1010 + (i % 2) * 34, l = lage('ganz_' + w), s = 128 / l.h; o.f.tick(dt); if (o.vh || o.h > 0) { o.h += o.vh * dt; o.vh -= 1500 * dt; if (o.h <= 0) { o.h = 0; o.vh = 0; o.f.v = 2; } } o.ort = [x, y - 60]; ctx.save(); ctx.translate(x, y - o.h + Math.sin(zeit * 1.8 + i * 2) * 2); ctx.scale(s * (1 + o.f.w * .2), s * (1 - o.f.w * .2)); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male('ganz_' + w); ctx.restore(); });
      const fx = falter.x + Math.sin(falter.t * .7) * 170, fy = falter.y + Math.sin(falter.t * 1.3) * 28 - (falter.flucht > 0 ? Math.sin(falter.flucht / 2 * Math.PI) * 220 : 0); falter.ort = [fx, fy]; ctx.save(); ctx.translate(fx, fy); ctx.rotate(Math.sin(falter.t * 2) * .25); ctx.scale(.35 + .65 * Math.abs(Math.sin(falter.t * (falter.flucht > 0 ? 16 : 8))), 1); male(pre + 'falter'); ctx.restore();
      if (traegt) { const p = welt.puppen.find(p => p.wer === traegt.wer); ctx.save(); ctx.translate(traegt.x, traegt.y); ctx.rotate(Math.sin(zeit * 6) * .08); if (p) { const q = { x: p.x, y: p.y, s: p.sicht, d: p.dreh, an: p.an, platz: p.platz }; const m = .42; ctx.scale(m, m); Object.assign(p, { x: 0, y: 1010, sicht: 'vorn', dreh: 1, an: null, platz: null }); ctx.translate(0, -1010 + 300); p.male(); Object.assign(p, { x: q.x, y: q.y, sicht: q.s, dreh: q.d, an: q.an, platz: q.platz }); } else { ctx.scale(.62, .62); ctx.translate(0, 110); male('ganz_' + traegt.wer); } ctx.restore(); }
      maleTeilchen(dt); ctx.restore();
    },
    get kisten() { return kisten; },
    /** Figur oder Katze nehmen und in ein anderes Zimmer setzen. */
    greif(x, y) {
      if (fahrt) return null; const k = kisten.filter(k => Math.hypot(x - k.x, y - k.y) < k.r).sort((a, b) => Math.hypot(x - a.x, y - a.y) - Math.hypot(x - b.x, y - b.y))[0]; if (!k) return null; const zx = x, zy = y; let bewegt = false; return {
        get bewegt() { return bewegt; },
        zieh(x, y) { if (!bewegt) { if (Math.hypot(x - zx, y - zy) < 24) return; bewegt = true; k.katze ? klang.miau() : klang.kichern(); stand.gesehen.umziehen = 1; } const n = zimmerBei(x, y) || null; if (n && n !== traegt?.ziel) klang.punkt(3); traegt = { wer: k.wer, x, y, ziel: n }; },
        los(x, y) {
          if (!bewegt) return false; const n = zimmerBei(x, y); traegt = null; if (!n || !IMHAUS.includes(n)) { klang.huepf(.5); return 'umzug_nichts'; } streue('herz', x, y, 9); klang.plumps(.4);
          if (k.wer === 'helena') { haus.klopf(n); welt.oeffne(n); return 'umzug_helena'; } if (k.katze) { welt.katzenOrt[k.wer] = n; klang.schnurren(); } else { const p = welt.puppen.find(p => p.wer === k.wer); p.froh = 3; p.huepf(420); klang.kichern(); } setzeWo(k.wer, n, {}, true); haus.klopf(n); return 'umzug_' + k.wer + '_' + n;
        },
      };
    },
    tipp(x, y) {
      if (fahrt?.rein) return null;
      if (fahrt) { const [kx, ky, ks] = haus.kamera(); x = kx + (x - B / 2) / ks; y = ky + (y - H / 2) / ks; if (fahrt.t > .4) fahrt = null; else return null; }   // schon beim Herauszoomen antippbar
      if (x < 238 && y > 1130 - 250 && Math.hypot((x - 92) / 150, (y - 1060) / 150) < 1) { boot.f.v = 4; klang.tuut(); klang.platsch(); welt.oeffne('meer'); return 'boot'; }
      if (falter.ort && Math.hypot(x - falter.ort[0], y - falter.ort[1]) < 60) { falter.flucht = 2; klang.glitzer(); streue('punkt', ...falter.ort, 6, { gross: .5 }); return merke('falter'); }
      if (!stand.orte.einhornwiese) for (const w of [...stand.frei].reverse()) { const o = herde[w]; if (o?.ort && Math.abs(x - o.ort[0]) < 62 && Math.abs(y - o.ort[1]) < 78) { o.vh = 380; klang.wiehern(); streue('herz', ...o.ort, 5); sage('eh_' + w); return 'einhorn'; } }
      for (const o of Object.values(ding).reverse()) { const l = o.l, r = Math.max(4, (84 - Math.min(l.w, l.h)) / 2); if (['wolke', 'wolke2', 'sonne', 'baum', 'baum2'].includes(o.n) && zimmerBei(x, y)) continue; if (x > l.x - r && x < l.x + l.w + r && y > l.y - r && y < l.y + l.h + r) return tippe(o); }
      const n = zimmerBei(x, y); if (n) { haus.klopf(n); klang.tuer(false); streue('stern', x, y, 7); welt.oeffne(n); return n; }
      if (Math.abs(x - 1163) < 60 && y < 220) { klang.dampf(); for (let i = 0; i < 5; i++) steige('dampf', 1163 + zufall(-20, 20), 105); return merke('kamin'); } return null;
    },
    hinweis(nr) { const l = [['haus_kurz', 'kueche'], ['umziehen_tipp', woIst('lewin')], ['h_haus_baumhaus', 'eigenes'], ['h_haus_dach', 'dachboden'], ['h_haus_kleider', 'ankleide'], ['h_haus_post', 'post'], ['h_haus_boot', 'boot']], [satz, z] = l[nr % l.length]; if (z === 'boot') { boot.f.v = 4; return { ort: boot.ort, satz }; } if (z === 'post') return { ort: ding.post.ort, satz }; if (!zimmer.includes(z)) return null; const r = rechteck(z); haus.klopf(z); return { ort: [r[0] + r[2] / 2, r[1] + r[3] / 2], satz }; },
  };
  const zimmerBei = (x, y) => zimmer.find(n => { if (n === 'eigenes') { const [a, b, w, h] = rechteck(n); return x < a + w + 34 && y > b - 74 && y < b + h + 210; } const [a, b, w, h] = rechteck(n); return x > a && x < a + w && y > b && y < b + h && (n !== 'dachboden' || y > b + h * .15); });
  function tippe(o) {
    const [art, k, p] = D[o.n]; klang[k](); if (art === 'huepf') { if (!o.h) o.vh = o.n.startsWith('wolke') ? 240 : 430; } else if (art === 'dreh') o.vd = 3; else if (art === 'kreisel') o.vd = 16; o.f.v = 1.8;
    if (o.n === 'post') { o.z = 1 - o.z; if (!o.z) p === 0; } if (p === 'tropfen') for (let i = 0; i < 10; i++) steige('tropfen', o.ort[0] + zufall(-90, 90), o.ort[1] + 40); else streue(p, ...o.ort, 7, { gross: .7 }); return merke(o.n);
  }
  function merke(n) {                                                            // Geheimnis: Sonne und danach eine Regenwolke antippen
    gesamt.add(n); if (gesamt.has('sonne') && n.startsWith('wolke') && bogen <= 0) { gesamt.clear(); bogen = 7; klang.zauber(); const neu = !stand.geheim.haus; stand.geheim.haus = 1; if (neu) verdiene(1); sage(neu ? ['regenbogen', 'muenze_gefunden'] : 'regenbogen').then(() => { if (neu && welt.szene === haus) gibMuenzen(1, 800, 520, { zaehlen: false }); }); } return n;
  }
  function maleDing(n) {
    const o = ding[n], l = o.l, a = D[n][0]; ctx.save(); ctx.translate(0, -o.h);
    if (a === 'dreh') mitFeder(...o.ort, 0, Math.sin(zeit * .5) * .06 + o.f.w * .25, () => male(pre + n)); else mitFeder(l.x + l.w / 2, l.y + l.h, o.f.w * .06, (n.startsWith('b') ? Math.sin(zeit * .9 + l.x) * .008 : 0), () => male(pre + (n === 'post' ? 'post_' + o.z : n)));
    if (n === 'rad') mitFeder(...nabe, 0, o.dreh, () => male(pre + 'fluegel')); ctx.restore();
  }
  return haus;
}
