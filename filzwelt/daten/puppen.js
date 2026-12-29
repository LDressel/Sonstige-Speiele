// Haut, Haare und Augen der Puppen: werkzeuge/filzwelt/puppen.py (PUPPEN). Hier stehen Größe, Tempo und die erste Kleidung.
export const PUPPEN = {
  helena: { gross: 1, tempo: 330, kleidung: { kleid: 'kleid_punkte', schuhe: 'schuhe_rot' } },
  lewin: { gross: .95, tempo: 330, kleidung: { oben: 'oben_ringel', unten: 'unten_latz', schuhe: 'schuhe_braun' } },
  lotte: { gross: .905, tempo: 330, kleidung: { kleid: 'kleid_karo', schuhe: 'schuhe_lila', kopf: 'haar_blume' } },
};

// Haarreifen und Schleifen sitzen je nach Frisur etwas tiefer (Punkte nach unten)
export const REIFEN = ['hut_ohren', 'hut_baer', 'hut_hase', 'hut_einhorn'], SCHLEIFEN = ['haar_schleife', 'haar_rot', 'haar_lila', 'haar_gelb'];
export const SITZ = { helena: { reif: 56, schleife: 14 }, lewin: { reif: 14, schleife: 4 }, lotte: { reif: 24, schleife: 6 } };

// Reihenfolge der Teile von hinten nach vorn. 'kopf' wird durch das passende Gesicht ersetzt, k: = Kleidungsteil.
export const EBENEN = {
  vorn: ['k:umhang', 'zopf_l', 'zopf_r', 'koerper', 'bein_l', 'bein_r', 'k:schuh_l', 'k:schuh_r', 'k:hose_l', 'k:hose_r', 'k:rumpf', 'k:bast', 'k:bund', 'k:kleid', 'oberarm_l', 'oberarm_r', 'k:aermel', 'k:spange', 'k:kette', 'unterarm_l', 'k:band_l', 'unterarm_r', 'k:band_r', 'kopf', 'haar', 'schleife_l', 'schleife_r', 'k:hut'],
  seite: ['k:umhang', 'zopf_r', 'oberarm_r', 'unterarm_r', 'k:band_r', 'koerper', 'bein_r', 'k:schuh_r', 'k:hose_r', 'bein_l', 'k:schuh_l', 'k:hose_l', 'k:rumpf', 'k:bast', 'k:bund', 'k:kleid', 'k:spange', 'k:kette', 'oberarm_l', 'k:aermel', 'unterarm_l', 'k:band_l', 'schleife_r', 'kopf', 'haar', 'zopf_l', 'schleife_l', 'k:hut'],
};
