// Ablauf: Szenen wechseln, zeichnen, Finger, Hinweise, Anzeige
import { B, H, RAND, cv, ctx, sicht, zuBuehne, ladeBilder, entlade, ladeStimmen, male, PUNKTE, tonAn, sage, spricht, klang, stand, speichere, sprachlog, neustart } from './kern.js';
import { Puppe } from './figuren.js';
import { streue, maleTeilchen, raeumeAuf, klemme, zufall, beiMuenze, maleMuenzen, muenzenUnterwegs } from './effekte.js';
import { baueKinderzimmer } from './kinderzimmer.js';
import { baueRaum } from './raum.js';
import { baueHaus } from './haus.js';
import { baueAnziehen } from './ankleide.js';
import { baueZauber, pruefe } from './zauber.js';
import { RAEUME } from '../daten/raeume.js';

const IMMER = ['helena', 'lewin', 'lotte', 'kleidung', 'zimmer_klein', 'haus_himmel', 'haus_wiese', 'haus_rahmen', 'haus_dinge', 'haus_mini'];
const ATLAS = { kinderzimmer: ['zimmer_wand', 'zimmer_boden', 'zimmer_mitte', 'zimmer_vorne', 'zimmer_dinge', 'tiger'], haus: [], zauber: ['zauber_himmel', 'zauber_wiese', 'zauber_dinge', 'zauber_klein'] };
for (const r in RAEUME) ATLAS[r] = [r + '_wand', r + '_boden', r + '_vorne', r + '_dinge', 'zauber_klein', ...(RAEUME[r].katze ? ['tiger'] : [])];
ATLAS.kinderzimmer.push('zauber_klein'); ATLAS.haus.push('zauber_klein');

let helena, szene, zeit = 0, gestartet = false, kamera = 0, anziehen = null, wechsel = false, blende = 0, muenzbild;
const welt = {
  puppen: [], get helena() { return helena; }, get szene() { return szene; }, oeffne,
  tippHelena() { helena.winke(); helena.huepf(); klang.kichern(); streue('herz', helena.x, helena.kopf[1] - 110 * helena.mass, 6, { v: 230, hoch: 110, g: 120, dauer: 1.5 }); sage('helena_winkt', true); return 'helena'; },
};
const baue = n => n === 'haus' ? baueHaus(welt) : n === 'zauber' ? baueZauber(welt) : n === 'kinderzimmer' ? baueKinderzimmer(welt) : baueRaum(n, welt);
const istZimmer = n => n !== 'haus' && n !== 'zauber';
const warte = s => new Promise(f => setTimeout(f, s * 1000));

/** Szene wechseln. Aus dem Haus wird ins Zimmer hineingezoomt, zurück wieder heraus. */
async function oeffne(n) {
  if (n === 'anziehen') { if (!anziehen.an) { anziehen.zeige(); knoepfe(false); } return; }
  if (wechsel) return; wechsel = true; ruhe = 0; const von = szene?.name;
  try {
    if (anziehen.an) anziehen.schliesse();
    const da = ladeBilder(ATLAS[n]); let gezoomt = null;
    if (von === 'haus' && istZimmer(n)) gezoomt = new Promise(f => szene.fahre(n, true, f));
    else if (von) blendeZiel = 1;
    await Promise.all([da, gezoomt, von && !gezoomt ? warte(.28) : 0]); if (gezoomt) { blendeZiel = 1; await warte(.22); }
    setze(n); if (n === 'haus' && von && istZimmer(von)) szene.fahre(von, false); blendeZiel = 0;
    entlade(new Set([...IMMER, ...ATLAS[n], ...(n === 'haus' ? [] : [])])); if (gestartet) begruesse(n);
  } catch (e) { console.error(e); blendeZiel = 0; } finally { wechsel = false; }
}
let blendeZiel = 0;
function setze(n) {
  szene?.verlasse?.(); raeumeAuf(); if (istZimmer(n)) stand.ort = n; szene = baue(n); lichtOrt = null;
  if (istZimmer(n)) { const p = n === 'kinderzimmer' && stand.helena ? stand.helena : szene.start; [helena.x, helena.y] = aufBoden(...p); helena.ziel = null; helena.wende('vorn'); kamera = 0; }
  if (!muenzenUnterwegs()) zeigeMuenzen(); if (gestartet) szene.betritt?.(); speichere(); knoepfe(n === 'haus'); hinweisNr = 0; naechster = 8;
}
function begruesse(n) { if (n === 'haus') sage(stand.gesehen.haus ? 'haus_kurz' : 'haus'); else if (istZimmer(n)) sage('raum_' + n); if (!stand.gesehen[n]) { stand.gesehen[n] = 1; speichere(); } }

/* ---------- Lampenlicht: abendliche Stimmung mit warmem Kegel ---------- */
const licht = document.createElement('canvas'), schein = document.createElement('canvas'); let lichtOrt = null;
function maleLicht() {
  const a = szene.hell || 0; if (a < .02) return; if (!lichtOrt) {
    lichtOrt = szene.lichtOrt; const [lx, ly] = lichtOrt, q = 4; for (const c of [licht, schein]) { c.width = (B + 2 * RAND) / q; c.height = H / q; }
    const v = (c, st, r) => { const g = c.getContext('2d'), k = g.createRadialGradient((lx + RAND) / q, ly / q, 0, (lx + RAND) / q, ly / q, r / q); st.forEach(([p, f]) => k.addColorStop(p, f)); g.fillStyle = k; g.fillRect(0, 0, c.width, c.height); };
    v(licht, [[0, '#fff6e2'], [.25, '#fdebd2'], [.6, '#cdbdc9'], [1, '#a99fc4']], 1250); v(schein, [[0, 'rgba(255,196,110,.42)'], [.18, 'rgba(255,180,96,.24)'], [.5, 'rgba(255,160,80,.08)'], [1, 'rgba(255,150,70,0)']], 760);
  }
  ctx.globalAlpha = a; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(licht, -RAND, 0, B + 2 * RAND, H); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(schein, -RAND, 0, B + 2 * RAND, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
}

/* ---------- Bild ---------- */
function zeichne(dt) {
  const { s, ox, oy, dpr, breite } = sicht, k = s * dpr, frei = (B + 2 * RAND - breite) / 2, zimmer = !szene.eigen;
  kamera = zimmer ? kamera + (klemme((helena.x - B / 2) * .06, -Math.min(38, frei * .55), Math.min(38, frei * .55)) - kamera) * Math.min(1, dt * 2.5) : 0;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#e9cdbf'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.setTransform(k, 0, 0, k, ox * dpr, oy * dpr);
  ctx.save(); ctx.beginPath(); ctx.rect((B - breite) / 2, 0, breite, H); ctx.clip();
  if (zimmer) {
    const schicht = (f, g) => { ctx.save(); ctx.translate(-kamera * f, 0); g(); ctx.restore(); }, figuren = [[helena.y, helena]]; if (szene.gast && !(anziehen.offen && anziehen.wer === szene.gast.wer)) figuren.push([szene.gast.y, szene.gast]); if (szene.katze && szene.name !== 'kinderzimmer') figuren.push([szene.katze.y, szene.katze]);
    schicht(.55, () => szene.maleHinten()); schicht(1, () => { szene.maleDinge(figuren); if (!anziehen.offen) maleTeilchen(dt); }); schicht(1.9, () => male(szene.ebenen.vorne)); maleLicht();
    if (anziehen.offen) { anziehen.male(); maleTeilchen(dt); }
  } else szene.male(dt);
  maleMuenzen(dt, muenzbild); if (blende > .01) { ctx.globalAlpha = Math.min(1, blende); ctx.fillStyle = '#fbeadd'; ctx.fillRect(-RAND, 0, B + 2 * RAND, H); ctx.globalAlpha = 1; } ctx.restore();
}
let zuletzt = 0;
function lauf(t) {
  requestAnimationFrame(lauf);                                                       // zuerst: ein einzelner Fehler hält das Spiel nicht an
  const dt = Math.min(.034, (t - zuletzt) / 1000 || 0); zuletzt = t; zeit += dt; blende += klemme(blendeZiel - blende, -dt * 4, dt * 5);
  helena.tick(dt); szene.tick(dt); anziehen.tick(dt); hinweis(dt); zeichne(dt);
}

/* ---------- Hinweise, wenn 8 Sekunden nichts passiert ---------- */
let ruhe = 0, naechster = 8, hinweisNr = 0, glitzer = 0, glitzerOrt = null;
function hinweis(dt) {
  if (!gestartet || wechsel) return; if (spricht() || muenzenUnterwegs() || finger !== null) ruhe = 0; ruhe += dt;
  if (glitzer > 0) { glitzer -= dt; if (Math.random() < dt * 9) { const [x, y] = glitzerOrt; streue('stern', x + zufall(-60, 60), y + zufall(-60, 60), 1, { v: 20, hoch: 30, g: 20, gross: .6 }); } }
  if (ruhe < naechster) return; ruhe = 0; naechster = Math.min(24, naechster + 6);
  if (!szene.eigen && !anziehen.an && !stand.gesehen.laufen) { glitzerOrt = [klemme(helena.x + (helena.x > 800 ? -300 : 300), 300, 1300), 960]; glitzer = 3.5; klang.glitzer(); sage('laufen', true); stand.gesehen.laufen = 1; return; }
  if (szene.name === 'kinderzimmer' && !stand.gesehen.haus && hinweisNr % 2) { hinweisNr++; wackle(knopf[0]); klang.glitzer(); sage('hinweis_haus', true); return; }
  const h = (anziehen.an ? anziehen : szene).hinweis(hinweisNr++); if (!h) return; glitzerOrt = h.ort; glitzer = 3.5; klang.glitzer(); if (h.satz) sage(h.satz, true);
}

/* ---------- Finger ---------- */
function aufBoden(x, y) { const b = szene.boden; x = klemme(x, ...b.x); y = klemme(y, ...b.y); if (b.hindernis && x < b.hindernis.bisX) y = Math.max(y, b.hindernis.abY); return [x, y]; }
let finger = null, folgt = false, ab = [0, 0], gezogen = false;
export const getippt = [];                                                         // für Tests
cv.addEventListener('pointerdown', e => {
  tonAn(); if (!gestartet || wechsel || finger !== null) return; ruhe = 0; naechster = 8; glitzer = 0; finger = e.pointerId; folgt = false; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* Finger schon weg */ }
  let [x, y] = zuBuehne(e); if (anziehen.an) { getippt.push(anziehen.ab(x, y)); return; } if (szene.ab) { getippt.push(szene.ab(x, y)); return; }
  x += kamera; ab = [x, y]; gezogen = false; helena.blick = klemme((x - helena.x) / 500, -1, 1);
  const n = szene.tipp(x, y); getippt.push(n); if (n) { folgt = n === 'helena'; return; }
  if (!szene.eigen && y > 760) { stand.gesehen.laufen = 1; folgt = true; streue('punkt', x, y, 3, { v: 80, hoch: 60, gross: .6, dauer: .6 }); geh(x, y); } else { streue('punkt', x, y, 3, { v: 60, hoch: 40, gross: .5, dauer: .5 }); }
});
const geh = (x, y) => helena.geh(...aufBoden(x, y), () => { if (szene.name === 'kinderzimmer') { stand.helena = [Math.round(helena.x), Math.round(helena.y)]; speichere(); } helena.blick = 0; });
cv.addEventListener('pointermove', e => {
  if (e.pointerId !== finger) return; ruhe = 0; if (anziehen.an) return anziehen.zieh(...zuBuehne(e));
  if (szene.zieh) { for (const q of e.getCoalescedEvents?.() || []) szene.zieh(...zuBuehne(q)); return szene.zieh(...zuBuehne(e)); }
  if (!folgt || szene.eigen) return; const [x, y] = zuBuehne(e); gezogen ||= Math.hypot(x + kamera - ab[0], y - ab[1]) > 45; if (gezogen && Math.hypot(x + kamera - helena.x, y - helena.y) > 40) geh(x + kamera, y);
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId !== finger) return; finger = null; folgt = false; if (anziehen?.an) anziehen.los(...zuBuehne(e)); else szene?.los?.(...zuBuehne(e)); });
for (const n of ['touchend', 'touchstart', 'touchmove', 'gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(n, e => { if (n === 'touchend') tonAn(); if (e.cancelable && !(e.target.closest && e.target.closest('button'))) e.preventDefault(); }, { passive: false });

/* ---------- Anzeige und Start ---------- */
const $ = s => document.querySelector(s), knopf = [];
const wackle = k => { k.classList.remove('wackel'); void k.offsetWidth; k.classList.add('wackel'); };
function knoepfe(imHaus) { knopf[0]?.classList.toggle('an', imHaus); }
for (const [i, b] of ['house', 'dress', 'cat', 'cone', 'unicorn', 'sunflower'].entries()) {
  const k = document.createElement('button'); k.className = 'knopf'; k.innerHTML = `<img src="bilder/knopf_${b}.webp" alt="">`; knopf.push(k);
  k.addEventListener('pointerdown', () => { tonAn(); if (!gestartet || wechsel) return; ruhe = 0; wackle(k); klang.knopf(); if (i) sage('bald'); else if (szene.name !== 'haus') oeffne('haus'); else sage('haus_kurz'); }); $('#leiste').append(k);
}
let gezeigt = 0; const zeigeMuenzen = () => { $('#muenzen b').textContent = gezeigt = stand.muenzen; };
zeigeMuenzen(); $('#schluessel b').textContent = stand.schluessel;
beiMuenze(() => { gezeigt = Math.min(stand.muenzen, gezeigt + 1); $('#muenzen b').textContent = gezeigt; wackle($('#muenzen')); });
const los = $('#los'); los.disabled = true;
los.addEventListener('click', () => {
  if (gestartet) return; tonAn(); gestartet = true; $('#start').classList.add('weg'); $('#hud').hidden = false; helena.winke(3.4); szene.betritt?.();
  if (szene.name === 'kinderzimmer') { stand.gesehen.kinderzimmer = 1; sage(['hallo', 'laufen', 'entdecken']); } else begruesse(szene.name);
});
// Elternknopf: 3 Sekunden halten setzt das Spiel zurück
{ const k = $('#eltern'); let uhr = 0; const weg = () => { clearTimeout(uhr); k.classList.remove('haelt'); };
  k.addEventListener('pointerdown', () => { k.classList.add('haelt'); uhr = setTimeout(neustart, 3000); }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) k.addEventListener(n, weg); }

(async () => {
  const ort = ATLAS[stand.ort] && istZimmer(stand.ort) ? stand.ort : 'kinderzimmer';
  await Promise.all([ladeBilder(['helena', 'kleidung', 'zimmer_klein', ...ATLAS[ort]]), new Promise(f => { muenzbild = new Image(); muenzbild.onload = muenzbild.onerror = f; muenzbild.src = 'bilder/knopf_coin.webp'; }), RAEUME[ort]?.gast ? ladeBilder([RAEUME[ort].gast[0]]) : 0]);
  const p = PUNKTE.zimmer_punkte; for (const w of ['helena', 'lewin', 'lotte']) welt.puppen.push(new Puppe(w, 800, 930, p.horizont[1], p.fuss[1])); helena = welt.puppen[0]; helena.schritt = klang.schritt;
  anziehen = baueAnziehen(welt, () => { knoepfe(false); const g = szene.gast; if (g) [g.x, g.y] = [RAEUME[szene.name].gast[1], RAEUME[szene.name].gast[2]]; });
  setze(ort); requestAnimationFrame(lauf); FW.bereit = Math.round(performance.now());
  await Promise.all([ladeStimmen().catch(() => {}), ladeBilder(IMMER)]); los.disabled = false;
  if ('serviceWorker' in navigator && !['localhost', '127.0.0.1'].includes(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
self.FW = { get helena() { return helena; }, get szene() { return szene; }, get anziehen() { return anziehen; }, welt, stand, sprachlog, getippt, pruefe, oeffne, get kamera() { return kamera; }, get wechsel() { return wechsel; }, get finger() { return finger; } };   // zum Prüfen
