// Ablauf: Szenen wechseln, zeichnen, Finger, Hinweise, Anzeige
import { ladeEigene, B, H, RAND, WEIT, setzeWeite, XL, XR, cv, ctx, sicht, zuBuehne, ladeBilder, entlade, ladeStimmen, ladeStart, legeBereit, daBilder, stueckAtlas, fehlbilder, raumUhren, male, lage, PUNKTE, tonAn, sage, spricht, klang, stand, speichere, sprachlog, neustart, imRaum, raumEnde, schweige } from './kern.js';
import { Puppe, Feder } from './figuren.js';
import { streue, maleTeilchen, raeumeAuf, klemme, zufall, maleMittig, beiMuenze, maleMuenzen, muenzenUnterwegs, muenzenWeg } from './effekte.js';
import { baueKinderzimmer } from './kinderzimmer.js';
import { baueRaum } from './raum.js';
import { baueHaus } from './haus.js';
import { baueAnziehen, kreis } from './ankleide.js';
import { baueKauf } from './kaufen.js';
import { baueKaefig } from './kaefig.js';
import { baueAlbum } from './album.js';
import { baueJahr } from './jahr.js';
import { baueMeer } from './meer.js';
import { baueStrand } from './strand.js';
import { baueCamp } from './camp.js';
import { baueKroneninsel, baueBambus } from './kroneninsel.js';
import { baueCafeinsel } from './cafeinsel.js';
import { baueKochen } from './kochen.js';
import { baueBall } from './ball.js';
import { baueReiten } from './reiten.js';
import { bauePflege, pflegeKatzen } from './pflege.js';
import { baueBeutel, gleicheAus } from './beutel.js';
import { istJahr } from './jahreszeit.js';
import { kaefigIn, schluesselZahl } from './einhorn.js';
import { baueLernen } from './lernen.js';
import { baueSchatz } from './schatz.js';
import { baueEis } from './eis.js';
import { baueBacken } from './backen.js';
import { baueWuensche } from './wuensche.js';
import { baueSaetze } from './saetze.js';
import { schlossplatz, verteile, preisVon, fuerSchein } from './katzen.js';
import { baueEinrichten, fotografiere } from './einrichten.js';
import { IMHAUS } from './wo.js';
import { baueZauber, pruefe } from './zauber.js';
import { RAEUME } from '../daten/raeume.js';
import { KATZEN, zuKaufen } from '../daten/katzen.js';
import { heim, istHeim, istSchloss, istSchlosszimmer } from './heim.js';
import { WUENSCHE } from '../daten/wuensche.js';
import { PUPPEN as GARDEROBE } from '../daten/puppen.js';
import { SCHLOSSZIMMER } from '../daten/schloss.js';
import { ORTE } from '../daten/orte.js';
import { INSELWARE } from '../daten/kleidung.js';

const PUPPEN = ['helena', 'lewin', 'lotte', 'zimmer_klein'], IMMER = [...PUPPEN, 'sachen_dinge', 'symbole', 'wuensche', 'katzen_klein', 'katzen_schloss', 'einhorn_dinge', 'haus_dinge'];   // IMMER kommt nach dem Start im Hintergrund dazu und bleibt
const ATLAS = { haus: ['haus_himmel', 'haus_wiese', 'haus_rahmen', 'haus_dinge', 'haus_mini', 'boot_dinge'], zauber: ['zauber_himmel', 'zauber_wiese', 'zauber_dinge', 'zauber_klein'],
  eis: ['eisstand_wand', 'eisstand_boden', 'eis_dinge', 'eis_d_theke', 'eis_d_markise', 'zauber_klein'], backen: ['kueche_haus', 'back_dinge', 'eis_dinge', 'eis_d_theke', 'zauber_klein'] };
const INSELSTUECK = new Set(Object.values(INSELWARE).flat());
const EIGEN = ['haus', 'zauber', 'eis', 'backen', 'meer', 'palmeninsel', 'camp', 'kroneninsel', 'bambus', 'ball', 'cafeinsel', 'kochen', 'reiten', 'pflege'];
ATLAS.pflege = ['katzenkorb_wand', 'katzenkorb_boden', 'katzenkorb_dinge', 'pflege_dinge', 'katzen_klein', 'zauber_klein'];
ATLAS.reiten = [...[0, 1, 2, 3].map(i => 'einhornwiese_wand_' + i), 'reit_huegel', 'reit_boden_0', 'reit_boden_1', 'reit_dinge', 'zauber_klein'];
ATLAS.meer = ['meer_himmel', ...[0, 1, 2, 3, 4, 5, 6].map(i => 'meer_w' + i), 'meer_dinge', 'geld_dinge', 'zauber_klein'];
ATLAS.palmeninsel = [...ATLAS.meer.slice(0, 8), 'strand_sand', 'strand_dinge', 'zauber_klein']; ATLAS.camp = [...ATLAS.meer.slice(0, 9), 'camp_sand', 'camp_dinge', 'strand_dinge', 'zauber_klein'];
ATLAS.cafeinsel = [...ATLAS.meer.slice(0, 9), 'cafe_sand', 'cafe_dinge', 'krone_dinge', 'strand_dinge', 'zauber_klein']; ATLAS.kochen = ['koch_innen', 'koch_tisch', 'koch_geraete', 'koch_essen', 'cafe_dinge', 'krone_dinge', 'zauber_klein'];
ATLAS.kroneninsel = [...ATLAS.meer.slice(0, 9), 'krone_sand', 'krone_dinge', 'strand_dinge', 'zauber_klein']; ATLAS.bambus = ['bambus_innen', 'kleidung4', 'kleidung', 'krone_dinge', 'zauber_klein']; ATLAS.ball = ['kleidung4', ...ATLAS.meer.slice(0, 8), 'camp_sand', 'ball_dinge', 'krone_dinge', 'zauber_klein'];
for (const n of ['meer', 'palmeninsel', 'camp', 'cafeinsel', 'kroneninsel']) ATLAS[n] = [...ATLAS[n], 'boot_dinge'];
/** Bilder der Kleider: getragen, gewünscht und für den offenen Schrank */
const stoff = l => [...new Set(l.map(stueckAtlas).filter(Boolean))], getragen = () => stoff([...['helena', 'lewin', 'lotte'].flatMap(w => Object.values(stand.kleidung[w] || GARDEROBE[w].kleidung)), ...stand.wuensche.map(w => WUENSCHE[w.id]?.stueck)]);
const atlanten = n => [...ATLAS[n], ...getragen(), ...(n === 'einhornwiese' || n === 'reiten' ? stand.frei : [kaefigIn(n)].filter(Boolean)), ...(istHeim(n) ? ['eigenes_w_' + heim(n).w, 'eigenes_b_' + heim(n).b] : []), ...stand.katzen.filter(k => welt.katzenOrt[k] === n), ...zuKaufen(n, stand.katzen), ...(n === 'pflege' ? pflegeKatzen() : []), ...(helena?.hand?.herkunft || [])];
for (const r in RAEUME) ATLAS[r] = RAEUME[r].streifen ? [...[0, 1, 2, 3].flatMap(i => [r + '_wand_' + i, r + '_boden_' + i]), r + '_dinge', 'zauber_klein'] : [r + '_wand', r + '_boden', r + '_vorne', r + '_dinge', 'zauber_klein', ...(RAEUME[r].katze ? ['tiger'] : [])];
for (const r in SCHLOSSZIMMER) ATLAS[r] = ['eigenes_dinge', 'schloss_dinge', 'zauber_klein'];
ATLAS.eigenes = ['eigenes_dinge', 'eigenes_neu', 'zauber_klein']; ATLAS.kinderzimmer = ['zimmer_wand', 'zimmer_boden', 'zimmer_mitte', 'zimmer_vorne', 'zimmer_dinge', 'kinderzimmer_dinge', 'tiger', 'zauber_klein']; ATLAS.haus.push('zauber_klein');

let helena, szene, zeit = 0, gestartet = false, kamera = 0, blickZiel = 0, schiebt = null, anziehen = null, wechsel = false, blende = 0, muenzbild, scheinbild;
const welt = {
  puppen: [], get helena() { return helena; }, get szene() { return szene; }, get kamera() { return kamera; }, blicke, oeffne, katzenOrt: {}, get muenze() { return muenzbild; }, get schein() { return scheinbild; }, get wuensche() { return wuensche; }, get passt() { return passt; }, getan: (...a) => wuensche.getan(...a), still: false, ruhig: () => welt.still || wechsel || !gestartet || !!obere(),
  zahle(n, schein) { if (schein) { stand.scheine -= n; speichere(); welt.zeigeScheine(); klang.papier(); return; } stand.muenzen -= n; speichere(); zeigeMuenzen(); wackle($('#muenzen')); klang.muenze(2); },
  zeigeScheine() { $('#scheine b').textContent = stand.scheine; wackle($('#scheine')); }, leisteWeg(weg) { $('#leiste').hidden = weg || !!welt.richtetEin; ruhe = 0; }, kaufe: w => kauf.zeige(w), schatz: () => schatz.zeige(),
  gibSchmuck(n) { const o = szene.dinge?.find(o => o.n === 'schmuckstand'); if (!o) return; const x = klemme(o.ort[0] + 190, XL, XR), d = szene.sachen.neuesDing(n, x, o.ort[1]); szene.sachen.lege(d, x, 975); d.h = 190; d.vh = 430; klang.glitzer(); sage('schmuckstand'); },
  katzeKaufen(k) { kauf.zeige({ preis: preisVon(k.wer), schein: fuerSchein(k.wer), satz: ['n_' + k.wer], bild(z) { const l = lage('ganz_' + k.wer), s = 330 / l.h; ctx.rotate(Math.sin(z * 1.6) * .025); ctx.translate(0, 35); ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male('ganz_' + k.wer); }, kauf() { stand.katzen.push(k.wer); const S = KATZEN[k.wer].ort; welt.katzenOrt[k.wer] = S ? schlossplatz(welt.katzenOrt) : 'katzenzimmer'; speichere(); const l = szene.katzen, i = l.indexOf(k); if (i >= 0) l.splice(i, 1); sage(['n_' + k.wer, S ? 'katze_schloss' : 'katze_zuhause']); } }); },
  get album() { return album; }, get bambus() { return bambus; }, get anziehen() { return anziehen; }, get beutel() { return beutel; }, get kaefig() { return kaefig; }, schluesselNeu: () => { $('#schluessel b').textContent = schluesselZahl(); wackle($('#schluessel')); },
  tor(n) { if (stand.orte[n] && !ORTE[n].spiel) { szene.einhorn?.parade(); return; } if (stand.orte[n]) { oeffne(ORTE[n].spiel); return; } kauf.zeige({ preis: ORTE[n].preis, satz: ['n_' + n], bild() { maleMittig(ORTE[n].bild, 0, -150, 420); }, kauf() { stand.orte[n] = 1; speichere(); schloesser(); sage(n + '_auf'); if (istJahr(n)) imRaum(() => oeffne(n), 2300); } }); },
  tippHelena() { helena.winke(); helena.huepf(); klang.kichern(); streue('herz', helena.x, helena.kopf[1] - 110 * helena.mass, 6, { v: 230, hoch: 110, g: 120, dauer: 1.5 }); sage('helena_winkt', true); return 'helena'; },
};
const baue = n => n === 'haus' ? baueHaus(welt) : n === 'zauber' ? baueZauber(welt) : n === 'eis' ? baueEis(welt) : n === 'backen' ? baueBacken(welt) : n === 'meer' ? baueMeer(welt) : n === 'palmeninsel' ? baueStrand(welt) : n === 'camp' ? baueCamp(welt) : n === 'kroneninsel' ? baueKroneninsel(welt) : n === 'bambus' ? baueBambus(welt) : n === 'ball' ? baueBall(welt) : n === 'cafeinsel' ? baueCafeinsel(welt) : n === 'kochen' ? baueKochen(welt) : n === 'reiten' ? baueReiten(welt) : n === 'pflege' ? bauePflege(welt) : n === 'kinderzimmer' ? baueRaum(n, welt, baueKinderzimmer) : baueRaum(n, welt);
/** Spiele mit Zurück-Knopf: wohin er führt und welches Bild er zeigt. */
const ZURUECK = { reiten: ['einhornwiese', 'stall'], pflege: ['katzenkorb', 'cat'] };
const istZimmer = n => !EIGEN.includes(n);
let passt = () => true, lernen, schatz, laden, bambus, kauf, wuensche, einrichten, kaefig, album, jahr, beutel; const lagen = () => [einrichten, anziehen, laden, bambus, lernen, schatz, jahr, kauf, beutel, kaefig, album], obere = () => lagen().reverse().find(l => l.an);
const warte = s => new Promise(f => setTimeout(f, s * 1000));

/** Eine Karte erst zeigen, wenn ihre Bilder da sind. */
let holtBilder = false;
function mitBildern(l, f) {
  if (daBilder(l)) return f(); if (holtBilder || wechsel) return; holtBilder = true; LADE.warte(true); const sz = szene;
  ladeBilder(l).then(() => { if (szene === sz && !wechsel && !obere()) f(); }, e => console.error(e)).finally(() => { holtBilder = false; if (!wechsel) LADE.warte(false); });
}
/** Szene wechseln. Aus dem Haus wird ins Zimmer hineingezoomt, zurück wieder heraus. */
async function oeffne(n) {
  if (n.startsWith('laden')) { if (!laden.an) mitBildern(stoff(laden.stuecke), () => laden.zeige(n.slice(6))); return; }
  if (n.startsWith('lernen')) { if (!lernen.an && !wechsel && !obere()) lernen.zeige(n.slice(7)); return; }
  if (n === 'anziehen') { if (!anziehen.an) mitBildern(stoff(anziehen.stuecke), () => { anziehen.zeige(); knoepfe(false); }); return; }
  if (wechsel) return; wechsel = true; ruhe = 0; schweige(true); LADE.warte(true); const von = szene?.name; merkeHerkunft();
  try {
    if (anziehen.an) anziehen.schliesse(); if (laden.an) laden.schliesse(); if (bambus.an) bambus.schliesse(); einrichten.schliesse(); lernen.schliesse(); schatz.schliesse(); kauf.schliesse(); kaefig.schliesse(); album.schliesse(); jahr.schliesse(); beutel.schliesse(); if (n === 'haus') verteile(welt.katzenOrt);
    const da = ladeBilder(atlanten(n)); let gezoomt = null;
    if (von === 'haus' && IMHAUS.includes(n)) gezoomt = new Promise(f => szene.fahre(n, true, f));
    else if (von) blendeZiel = 1;
    await Promise.all([da, gezoomt, von && !gezoomt ? warte(.28) : 0]); if (gezoomt) { blendeZiel = 1; await warte(.22); }
    setze(n); if (n === 'haus' && IMHAUS.includes(von)) szene.fahre(von, false); blendeZiel = 0;
    entlade(new Set([...IMMER, ...atlanten(n), ...(lernen.offen ? ['worte', 'worte2', 'zeichen'] : []), ...[anziehen, laden, bambus].filter(l => l.offen).flatMap(l => stoff(l.stuecke))])); if (gestartet) begruesse(n);
  } catch (e) { console.error(e); blendeZiel = 0; szene?.abbruch?.(); } finally { wechsel = false; schweige(false); LADE.warte(false); }
}
let blendeZiel = 0;
/** Was Helena in der Hand hält, braucht sein Bild auch im nächsten Zimmer und im Haus. */
function merkeHerkunft() { const o = helena?.hand; if (o && !o.herkunft && szene && istZimmer(szene.name)) o.herkunft = ATLAS[szene.name].filter(a => a.endsWith('_dinge')); }
function setze(n) {
  if (szene?.name === 'eigenes') fotografiere(szene); szene?.verlasse?.(); raumEnde(); schweige(false); raeumeAuf(); muenzenWeg(); setzeWeite(RAEUME[n]?.weit); welt.von = szene?.name; if (istZimmer(n)) stand.ort = n; szene = baue(n); lichtOrt = null;
  if (istZimmer(n)) {  const p = n === 'kinderzimmer' && stand.helena ? stand.helena : szene.start; [helena.x, helena.y] = aufBoden(...p); helena.ziel = null; helena.wende('vorn'); kamera = blickZiel = szene.bereiche ? halte().sort((a, b) => Math.abs(a + B / 2 - helena.x) - Math.abs(b + B / 2 - helena.x))[0] : helena.x > 300 && helena.x < 1300 ? 0 : klemme(helena.x - B / 2, -weite(), weite()); schiebt = null; }
  zeigeMuenzen(); if (gestartet) szene.betritt?.(); speichere(); knoepfe(n === 'haus'); $('#besen').hidden = !istZimmer(n); $('#einrichten').hidden = !istHeim(n); $('#zurueck').hidden = !istSchloss(n) && !ZURUECK[n]; if (!$('#zurueck').hidden) $('#zurueck img').src = `bilder/knopf_${ZURUECK[n] ? ZURUECK[n][1] : n === 'schlosshalle' ? 'palme' : 'schloss'}.webp`; hinweisNr = 0; naechster = 8;
}
function begruesse(n) { if (n === 'haus') sage(stand.gesehen.haus ? 'haus_kurz' : 'haus'); else if (n === 'einhornwiese' && !stand.frei.length) sage('wiese_leer'); else if (istZimmer(n)) sage('raum_' + n); if (!stand.gesehen[n]) { stand.gesehen[n] = 1; speichere(); } }

/* ---------- Lampenlicht: abendliche Stimmung mit warmem Kegel ---------- */
const licht = document.createElement('canvas'), schein = document.createElement('canvas'); let lichtOrt = null;
function maleLicht() {
  const a = szene.hell || 0; if (a < .02) return; if (!lichtOrt || lichtOrt !== szene.lichtOrt && Math.hypot(lichtOrt[0] - szene.lichtOrt[0], lichtOrt[1] - szene.lichtOrt[1]) > 3) {
    lichtOrt = szene.lichtOrt; const [lx, ly] = lichtOrt, q = 5; for (const c of [licht, schein]) { c.width = (B + 2 * WEIT) / q; c.height = H / q; }
    const v = (c, st, r) => { const g = c.getContext('2d'), k = g.createRadialGradient((lx + WEIT) / q, ly / q, 0, (lx + WEIT) / q, ly / q, r / q); st.forEach(([p, f]) => k.addColorStop(p, f)); g.fillStyle = k; g.fillRect(0, 0, c.width, c.height); };
    v(licht, [[0, '#fff6e2'], [.25, '#fdebd2'], [.6, '#cdbdc9'], [1, '#a99fc4']], 1250); v(schein, [[0, 'rgba(255,196,110,.42)'], [.18, 'rgba(255,180,96,.24)'], [.5, 'rgba(255,160,80,.08)'], [1, 'rgba(255,150,70,0)']], 760);
  }
  ctx.globalAlpha = a; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(licht, -WEIT, 0, B + 2 * WEIT, H); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(schein, -WEIT, 0, B + 2 * WEIT, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
}

/* ---------- Blick durchs breite Zimmer: folgt Helena, dem Finger am Rand, dem Wischen und den Pfeilen ---------- */
const weite = () => Math.max(0, B / 2 + WEIT - sicht.breite / 2), breitesZimmer = () => szene && !szene.eigen && weite() > 5;
/** Große Räume haben Bereiche (Mitte je Bereich): Pfeil und schnelles Wischen gehen genau einen weiter. */
const halte = () => (szene.bereiche || []).map(x => klemme(x - B / 2, -weite(), weite())), weiter = (d, ab = blickZiel) => { const l = halte().filter(x => (x - ab) * d > 60); return l.length ? d * Math.min(...l.map(x => x * d)) : d * weite(); };
/** Einen Ort im Zimmer ins Bild holen. */
function blicke(x, rand = 260) { const h = sicht.breite / 2 - rand, m = x - B / 2; if (Math.abs(m - blickZiel) > h) blickZiel = klemme(m - Math.sign(m - blickZiel) * h * .4, -weite(), weite()); }
let fingerOrt = [800, 600];
function folge(dt) {
  if (!breitesZimmer()) { kamera = blickZiel = 0; return; } const zieht = ziehe?.bewegt || (obere() === einrichten && einrichten.zieht), halb = sicht.breite / 2;
  if (zieht && finger !== null) { const a = fingerOrt[0] - B / 2, r = Math.abs(a) - halb + 150; if (r > 0) { const v = blickZiel; blickZiel = klemme(kamera + Math.sign(a) * Math.min(1, r / 110) * 90, -weite(), weite()); if (v !== blickZiel || Math.abs(kamera - blickZiel) > 1) (obere() ? einrichten.zieh(...fingerOrt) : ziehe.zieh(fingerOrt[0] + kamera, fingerOrt[1])); } else blickZiel = kamera; }
  else if (helena.ziel && !schiebt?.los && !obere()) { const d = helena.x - B / 2 - blickZiel, t = 190; if (Math.abs(d) > t && (helena.ziel[0] - helena.x) * d > 0) blickZiel += (d - Math.sign(d) * t) * Math.min(1, dt * 6); }
  blickZiel = klemme(blickZiel, -weite(), weite()); kamera += (blickZiel - kamera) * Math.min(1, dt * (schiebt?.los ? 18 : 5));
}
const pfeilF = { '-1': new Feder(1, 260, 13), 1: new Feder(1, 260, 13) };
/** Runde Pfeile an den Seiten zeigen: Hier geht das Zimmer weiter. */
const pfeile = () => { const l = obere(); if (!breitesZimmer() || (l && l !== einrichten) || helena.getragen) return []; const h = sicht.breite / 2, ein = l === einrichten; return [-1, 1].filter(d => d * blickZiel < weite() - 40).map(d => ({ d, x: B / 2 + d * (h - (ein && d < 0 ? 206 : 76)), y: ein ? 560 : 640, r: 56 })); };
function malePfeile(dt) { for (const d of [-1, 1]) pfeilF[d].tick(dt); for (const p of pfeile()) { const s = pfeilF[p.d].w; ctx.save(); ctx.translate(p.x + Math.sin(zeit * 2.4) * 4 * p.d, p.y); ctx.scale(s * p.d, s); kreis(0, 0, p.r, { hell: .92 }); ctx.strokeStyle = '#d9697c'; ctx.lineWidth = 12; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-10, -22); ctx.lineTo(13, 0); ctx.lineTo(-10, 22); ctx.stroke(); ctx.restore(); } }
function tippPfeil(x, y) {
  const p = pfeile().find(p => Math.hypot(x - p.x, y - p.y) < p.r + 10); if (!p) return null; pfeilF[p.d].v = -6; klang.wusch(); blickZiel = szene.bereiche ? weiter(p.d) : klemme(blickZiel + p.d * Math.max(400, weite()), -weite(), weite()); stand.gesehen.pfeil = 1;
  if (!obere() && (!helena.an || helena.an.reitet) && !helena.tut) { const z = blickZiel + B / 2; if (Math.abs(helena.x - z) > sicht.breite / 2 - 330) { const y = helena.y; helena.geh(...aufBoden(z - p.d * 260, y < 870 ? 940 : y)); } } return p.d < 0 ? 'pfeil_links' : 'pfeil_rechts';
}

/* ---------- Bild ---------- */
function zeichne(dt) {
  { const b = $('#besen'), v = lagen().some(l => l.offen) ? 'hidden' : ''; if (b.style.visibility !== v) for (const e of [b, $('#einrichten'), $('#zurueck')]) e.style.visibility = v; }
  const { s, ox, oy, dpr, breite } = sicht, k = s * dpr, zimmer = !szene.eigen; folge(dt);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#e9cdbf'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.setTransform(k, 0, 0, k, ox * dpr, oy * dpr);
  ctx.save(); ctx.beginPath(); ctx.rect((B - breite) / 2, 0, breite, H); ctx.clip();
  if (zimmer) {
    const schicht = (f, g) => { ctx.save(); ctx.translate(-kamera * f, 0); g(); ctx.restore(); }, voll = [anziehen, laden].find(l => l.offen), figuren = helena.getragen ? [] : [[helena.tiefe, helena]]; for (const g of szene.gaeste || []) if (!g.getragen && !(voll && voll.wer === g.wer)) figuren.push([g.tiefe, g]);
    schicht(.976, () => szene.maleHinten()); schicht(1, () => { szene.maleDinge(figuren); for (const p of [helena, ...szene.gaeste]) if (p.getragen) p.male(); szene.maleVorneDinge?.(); if (!voll) for (const p of [helena, ...szene.gaeste]) if (!p.getragen) wuensche.maleBlase(p); if (!lagen().some(l => l.offen)) maleTeilchen(dt); }); if (szene.ebenen.vorne) schicht(1.22, () => male(szene.ebenen.vorne)); if (szene.vorne) for (const [n, x] of szene.vorne) if (Math.abs(x - kamera) < 2100) schicht(1.22, () => { ctx.translate(x * 1.22, 0); male(n); }); schicht(1, maleLicht); malePfeile(dt);
  } else szene.male(dt);
  { const l = lagen().filter(l => l.offen); if (!l.length) wuensche.male(); l.forEach(l => l.male()); if (l.length) maleTeilchen(dt); }
  maleMuenzen(dt, muenzbild); if (blende > .01) { ctx.globalAlpha = Math.min(1, blende); ctx.fillStyle = '#fbeadd'; ctx.fillRect(-RAND, 0, B + 2 * RAND, H); ctx.globalAlpha = 1; } ctx.restore();
}
let zuletzt = 0;
function lauf(t) {
  requestAnimationFrame(lauf); if (document.hidden) { zuletzt = t; return; }          // zuerst: ein einzelner Fehler hält das Spiel nicht an. Im Hintergrund steht alles still
  const dt = Math.min(.034, (t - zuletzt) / 1000 || 0); zuletzt = t; zeit += dt; blende += klemme(blendeZiel - blende, -dt * 4, dt * 5);
  helena.tick(dt); szene.tick(dt); anziehen.tick(dt); laden.tick(dt); bambus.tick(dt); einrichten.tick(dt); lernen.tick(dt); schatz.tick(dt); kauf.tick(dt); kaefig.tick(dt); album.tick(dt); jahr.tick(dt); beutel.tick(dt); wuensche.tick(dt, gestartet && !wechsel && !obere(), wechsel); hinweis(dt); zeichne(dt);
}

/* ---------- Hinweise, wenn 8 Sekunden nichts passiert ---------- */
let ruhe = 0, naechster = 8, hinweisNr = 0, glitzer = 0, glitzerOrt = null;
function hinweis(dt) {
  if (!gestartet || wechsel) return; if (spricht() || muenzenUnterwegs() || finger !== null) ruhe = 0; ruhe += dt;
  if (glitzer > 0) { glitzer -= dt; if (Math.random() < dt * 9) { const [x, y] = glitzerOrt; streue('stern', x + zufall(-60, 60), y + zufall(-60, 60), 1, { v: 20, hoch: 30, g: 20, gross: .6 }); } }
  if (ruhe < naechster) return; ruhe = 0; naechster = Math.min(24, naechster + 6);
  if (!szene.eigen && !obere() && !stand.gesehen.laufen) { glitzerOrt = [klemme(helena.x + (helena.x > kamera + 800 ? -300 : 300), kamera + 300, kamera + 1300), 960]; glitzer = 3.5; klang.glitzer(); sage('laufen', true); stand.gesehen.laufen = 1; return; }
  if (!szene.eigen && !obere() && hinweisNr % 3 === 1) for (const [g, s] of [['tragen', 'tragen_tipp'], ['ziehen', 'ziehen_tipp']]) if (!stand.gesehen[g]) { stand.gesehen[g] = 1; hinweisNr++; glitzerOrt = helena.kopf; glitzer = 3.5; klang.glitzer(); sage(s, true); return; }
  if (szene.name === 'kinderzimmer' && !stand.gesehen.haus && hinweisNr % 2) { hinweisNr++; wackle(knopf[0]); klang.glitzer(); sage('hinweis_haus', true); return; }
  if (!szene.eigen && !obere() && !stand.gesehen.pfeil && hinweisNr % 3 === 2 && pfeile().length) { hinweisNr++; stand.gesehen.pfeil = 1; const p = pfeile().pop(); pfeilF[p.d].v = 7; glitzerOrt = [p.x + kamera, p.y]; glitzer = 3.5; klang.glitzer(); sage('pfeil_tipp', true); return; }
  const h = (obere() || szene).hinweis(hinweisNr++); if (!h) return; glitzerOrt = h.knopf ? [h.ort[0] + kamera, h.ort[1]] : h.ort; if (!szene.eigen && !obere() && !h.knopf) blicke(h.ort[0]); glitzer = 3.5; klang.glitzer(); if (h.satz) sage(h.satz, true); if (h.knopf) wackle($('#einrichten'));
}

/* ---------- Finger ---------- */
function aufBoden(x, y) { const b = szene.boden; x = klemme(x, ...b.x); y = klemme(y, ...b.y); if (b.hindernis && x < b.hindernis.bisX) y = Math.max(y, b.hindernis.abY); return [x, y]; }
let finger = null, folgt = false, ab = [0, 0], gezogen = false;
export const getippt = [];                                                         // für Tests
cv.addEventListener('pointerdown', e => {
  tonAn(); if (finger !== null && gestartet && !wechsel && szene.jederFinger && !obere()) { szene.ab(...zuBuehne(e)); return; } if (!gestartet || wechsel || finger !== null) return; ruhe = 0; naechster = 8; glitzer = 0; finger = e.pointerId; folgt = false; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* Finger schon weg */ }
  let [x, y] = zuBuehne(e); fingerOrt = [x, y]; schiebt = null; { const p = tippPfeil(x, y); if (p) { getippt.push(p); return; } } const lg = obere(); if (lg) { const n = lg.ab(x, y); getippt.push(n); if (n === null && lg === einrichten) schiebt = { x, k: kamera }; return; } { const w = wuensche.tipp(x, y, szene.eigen ? 0 : kamera); if (w) { getippt.push(w); return; } } if (szene.ab) { getippt.push(szene.ab(x, y)); return; }
  x += kamera; ab = [x, y]; gezogen = false; helena.blick = klemme((x - helena.x) / 500, -1, 1);
  ziehe = szene.greif?.(x, y) || null; if (ziehe) return; tippe(x, y); if (!folgt && !szene.eigen) schiebt = { x: x - kamera, k: kamera };
});
let ziehe = null;
function tippe(x, y) {
  const n = szene.tipp(x, y); getippt.push(n); if (n) { if (n === 'katze') welt.getan('katze'); else welt.getan('ding', szene.name, n); return; }
  if (!szene.eigen && y > 760) { stand.gesehen.laufen = 1; folgt = true; streue('punkt', x, y, 3, { v: 80, hoch: 60, gross: .6, dauer: .6 }); geh(x, y); } else { streue('punkt', x, y, 3, { v: 60, hoch: 40, gross: .5, dauer: .5 }); }
}
const geh = (x, y) => helena.geh(...aufBoden(x, y), () => { if (szene.name === 'kinderzimmer') { stand.helena = [Math.round(helena.x), Math.round(helena.y)]; speichere(); } helena.blick = 0; });
cv.addEventListener('pointermove', e => {
  if (e.pointerId !== finger) return; ruhe = 0; fingerOrt = zuBuehne(e); if (schiebt) { const d = fingerOrt[0] - schiebt.x; if (schiebt.los || Math.abs(d) > 32) { if (!schiebt.los) { schiebt.los = true; schiebt.x += Math.sign(d) * 32; stand.gesehen.pfeil = 1; } { const t = performance.now(), dt = t - (schiebt.t || t - 16); if (dt > 4) { schiebt.v = (schiebt.v || 0) * .4 + .6 * (fingerOrt[0] - (schiebt.vx ?? fingerOrt[0])) / dt; schiebt.vx = fingerOrt[0]; schiebt.t = t; } } blickZiel = klemme(schiebt.k - (fingerOrt[0] - schiebt.x), -weite(), weite()); } return; } { const lg = obere(); if (lg) return lg.zieh(...zuBuehne(e)); } if (ziehe) { const [x, y] = zuBuehne(e); return ziehe.zieh(x + kamera, y); }
  if (szene.zieh) { for (const q of e.getCoalescedEvents?.() || []) szene.zieh(...zuBuehne(q)); return szene.zieh(...zuBuehne(e)); }
  if (!folgt || szene.eigen) return; const [x, y] = zuBuehne(e); gezogen ||= Math.hypot(x + kamera - ab[0], y - ab[1]) > 45; if (gezogen && Math.hypot(x + kamera - helena.x, y - helena.y) > 40) geh(x + kamera, y);
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId !== finger) return; finger = null; folgt = false; if (schiebt) { if (szene.bereiche && !obere() && schiebt.los && Math.abs(schiebt.v || 0) > .55 && performance.now() - schiebt.t < 90) blickZiel = weiter(-Math.sign(schiebt.v), Math.abs(blickZiel - schiebt.k) > 900 ? blickZiel : schiebt.k); schiebt = null; if (!obere()) return; } if (ziehe) { const z = ziehe, [x, y] = zuBuehne(e); ziehe = null; if (z.bewegt) { const n = z.los(x + kamera, y); getippt.push(n); if (String(n).startsWith('stelle_')) welt.getan('ding', szene.name, n.slice(7)); } else tippe(...ab); return; } const lg = anziehen && obere(); if (lg) lg.los(...zuBuehne(e)); else szene?.los?.(...zuBuehne(e)); });
for (const n of ['touchend', 'touchstart', 'touchmove', 'gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(n, e => { if (n === 'touchend') tonAn(); if (e.cancelable && !(e.target.closest && e.target.closest('button'))) e.preventDefault(); }, { passive: false });

/* ---------- Anzeige und Start ---------- */
const $ = s => document.querySelector(s), knopf = [];
const wackle = k => { k.classList.remove('wackel'); void k.offsetWidth; k.classList.add('wackel'); };
function knoepfe(imHaus) { knopf[0]?.classList.toggle('an', imHaus); }
for (const [i, b] of ['house', 'dress', 'cat', 'cone', 'unicorn', 'sunflower', 'schule'].entries()) {
  const k = document.createElement('button'); k.className = 'knopf'; k.innerHTML = `<img src="bilder/knopf_${b}.webp" alt="">`; knopf.push(k);
  k.addEventListener('pointerdown', () => { tonAn(); if (!gestartet || wechsel) return; ruhe = 0; wackle(k); klang.knopf(); if (i) { const z = ['', 'boutique', 'katzenkorb', 'eisstand', 'einhornwiese', 'fruehling', 'schule'][i]; if (i === 5) { if (jahr.an) { jahr.schliesse(); return; } if (anziehen.an) anziehen.schliesse(); if (laden.an) laden.schliesse(); einrichten.schliesse(); kauf.schliesse(); kaefig.schliesse(); album.schliesse(); jahr.zeige(); } else if (szene.name !== z) oeffne(z); else if (i === 4) { if (!album.an) album.zeige(); } else sage('raum_' + z); } else if (szene.name !== 'haus') oeffne('haus'); else sage('haus_kurz'); }); $('#leiste').append(k);
}
const schloesser = () => { for (const [n, i] of [['eisstand', 3], ['einhornwiese', 4]]) { let s = knopf[i].querySelector('i'); if (!stand.orte[n] && !s) { s = document.createElement('i'); s.innerHTML = `<img src="bilder/knopf_coin.webp" alt="">${ORTE[n].preis}`; knopf[i].append(s); knopf[i].classList.add('zu'); } if (stand.orte[n] && s) { s.remove(); knopf[i].classList.remove('zu'); } } }; schloesser();
$('#einrichten').addEventListener('pointerdown', () => { tonAn(); if (!gestartet || wechsel || obere() || !istHeim(szene.name)) return; ruhe = 0; stand.gesehen.einrichten = 1; wackle($('#einrichten')); einrichten.zeige(); });
$('#zurueck').addEventListener('pointerdown', () => { tonAn(); if (!gestartet || wechsel || obere()) return; ruhe = 0; wackle($('#zurueck')); klang.tuer(false); oeffne(ZURUECK[szene.name] ? ZURUECK[szene.name][0] : istSchlosszimmer(szene.name) ? 'schlosshalle' : 'kroneninsel'); });
// Besen: festhalten räumt das Zimmer auf
{ const k = $('#besen'); let uhr = 0; const weg = () => { clearTimeout(uhr); k.classList.remove('haelt'); };
  k.addEventListener('pointerdown', () => { tonAn(); if (!gestartet || wechsel || obere()) return; ruhe = 0; k.classList.add('haelt'); klang.stoff(); sage('aufraeumen_halten'); uhr = setTimeout(async () => { weg(); if (wechsel || obere()) return; klang.wusch(); const n = szene.name; szene.raeumeAuf?.(); szene.sachen?.raeumeAuf(); await oeffne(n); klang.glitzer(); for (let i = 0; i < 8; i++) streue('stern', kamera + zufall(200, 1400), zufall(300, 950), 4); sage('aufgeraeumt'); }, 1600); });
  for (const n of ['pointerup', 'pointerleave', 'pointercancel']) k.addEventListener(n, weg); }
let gezeigt = 0; const zeigeMuenzen = () => { $('#muenzen b').textContent = gezeigt = stand.muenzen; };
zeigeMuenzen(); $('#scheine b').textContent = stand.scheine; $('#schluessel b').textContent = schluesselZahl();
beiMuenze(() => { gezeigt = Math.min(stand.muenzen, gezeigt + 1); $('#muenzen b').textContent = gezeigt; wackle($('#muenzen')); });
const los = $('#los'); los.disabled = true; LADE.teil('code', 1);
los.addEventListener('click', () => {
  if (gestartet) return; tonAn(); gestartet = true; $('#start').classList.add('weg'); $('#hud').hidden = false; helena.winke(3.4); szene.betritt?.();
  if (szene.name === 'kinderzimmer') { stand.gesehen.kinderzimmer = 1; sage(['hallo', 'laufen', 'entdecken']); } else begruesse(szene.name);
});
// Elternknopf: 3 Sekunden halten setzt das Spiel zurück
{ const k = $('#eltern'); let uhr = 0; const weg = () => { clearTimeout(uhr); k.classList.remove('haelt'); };
  k.addEventListener('pointerdown', () => { k.classList.add('haelt'); uhr = setTimeout(neustart, 3000); }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) k.addEventListener(n, weg); }

addEventListener('error', () => LADE.fehler());
(async () => {
  const ort = ATLAS[stand.ort] && istZimmer(stand.ort) ? stand.ort : 'kinderzimmer';
  verteile(welt.katzenOrt); muenzbild = new Image(); muenzbild.src = 'bilder/knopf_coin.webp'; scheinbild = new Image(); scheinbild.src = 'bilder/knopf_schein.webp';
  await ladeStart(() => [...PUPPEN, ...atlanten(ort), 'sachen_dinge', ...(kaefigIn(ort) || stand.frei.length ? ['einhorn_dinge'] : []), ...(stand.wuensche.length ? ['wuensche', 'symbole'] : [])], p => LADE.teil('bilder', p));
  await ladeEigene(); const p = PUNKTE.zimmer_punkte; for (const w of ['helena', 'lewin', 'lotte']) welt.puppen.push(new Puppe(w, 800, 930, p.horizont[1], p.fuss[1])); helena = welt.puppen[0]; helena.schritt = klang.schritt;
  anziehen = baueAnziehen(welt, () => knoepfe(false));
  laden = baueAnziehen(welt, () => {}, true); bambus = baueAnziehen(welt, ziel => oeffne(ziel || 'kroneninsel'), 'insel'); lernen = baueLernen(welt); schatz = baueSchatz(welt); kauf = baueKauf(welt); kaefig = baueKaefig(welt); album = baueAlbum(welt); jahr = baueJahr(welt); beutel = baueBeutel(welt); einrichten = baueEinrichten(welt, auf => { $('#leiste').hidden = auf; welt.richtetEin = auf; ruhe = 0; }); wuensche = baueWuensche(welt); passt = baueSaetze(welt); verteile(welt.katzenOrt);
  LADE.teil('aufbau', .4); await Promise.all([muenzbild, scheinbild].map(b => b.decode().catch(() => {}))); setze(ort); requestAnimationFrame(lauf); FW.bereit = Math.round(performance.now());
  await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))); LADE.los = () => { los.disabled = false; }; LADE.teil('aufbau', 1);
  // Ab hier im Hintergrund: Man kann schon spielen
  const stimmen = ladeStimmen(['raum_' + ort, 'hallo', 'laufen', 'entdecken', 'haus', 'haus_kurz']); await ladeBilder(IMMER).catch(() => {}); await legeBereit([...ATLAS.haus.filter(a => !IMMER.includes(a)), 'kleidung']); await stimmen; FW.allesDa = Math.round(performance.now());
  if ('serviceWorker' in navigator && (location.search === '?sw' || !['localhost', '127.0.0.1'].includes(location.hostname))) navigator.serviceWorker.register('sw.js').catch(() => {});
})().catch(e => { console.error(e); LADE.fehler(); });
self.FW = { get helena() { return helena; }, get szene() { return szene; }, get anziehen() { return anziehen; }, get laden() { return laden; }, get bambus() { return bambus; }, get einrichten() { return einrichten; }, get kauf() { return kauf; }, get kaefig() { return kaefig; }, get album() { return album; }, get jahr() { return jahr; }, get beutel() { return beutel; }, get lernen() { return lernen; }, get schatz() { return schatz; }, welt, stand, sprachlog, getippt, pruefe, oeffne, get kamera() { return kamera; }, get wechsel() { return wechsel; }, get finger() { return finger; }, fehlbilder, raumUhren };   // zum Prüfen
