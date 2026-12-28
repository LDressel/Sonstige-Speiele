// Haut, Haare und Augen der Puppen: werkzeuge/filzwelt/puppen.py (PUPPEN). Hier stehen Größe, Tempo und die erste Kleidung.
export const PUPPEN = {
  helena: { gross: 1, tempo: 330, kleidung: { kleid: 'kleid_punkte', schuhe: 'schuhe_rot' } },
  lewin: { gross: .95, tempo: 330, kleidung: { oben: 'oben_ringel', unten: 'unten_latz', schuhe: 'schuhe_braun' } },
  lotte: { gross: .905, tempo: 330, kleidung: { kleid: 'kleid_karo', schuhe: 'schuhe_lila', kopf: 'haar_blume' } },
};

// Reihenfolge der Teile von hinten nach vorn. 'kopf' wird durch das passende Gesicht ersetzt, k: = Kleidungsteil.
export const EBENEN = {
  vorn: ['zopf_l', 'zopf_r', 'koerper', 'bein_l', 'bein_r', 'k:schuh_l', 'k:schuh_r', 'k:hose_l', 'k:hose_r', 'k:rumpf', 'k:bund', 'k:kleid', 'oberarm_l', 'oberarm_r', 'k:aermel', 'unterarm_l', 'unterarm_r', 'kopf', 'haar', 'schleife_l', 'schleife_r', 'k:hut'],
  seite: ['zopf_r', 'oberarm_r', 'unterarm_r', 'koerper', 'bein_r', 'k:schuh_r', 'k:hose_r', 'bein_l', 'k:schuh_l', 'k:hose_l', 'k:rumpf', 'k:bund', 'k:kleid', 'oberarm_l', 'k:aermel', 'unterarm_l', 'schleife_r', 'kopf', 'haar', 'zopf_l', 'schleife_l', 'k:hut'],
};
