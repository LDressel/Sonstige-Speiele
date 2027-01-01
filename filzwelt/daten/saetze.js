// Wann ein Satz passt. Geprüft wird vor jedem Sprechen (js/saetze.js), ohne Eintrag passt ein Satz immer.
// da: diese Dinge liegen wirklich im Raum | zu: dieses Ding ist noch zu, aus oder schläft (Bild 0) | wer: diese Figur ist da
// katze: 'da' irgendeine | 'frei' eine, die laufen kann | 'kauf' eine, die ein Zuhause sucht     einhorn: 1 = mindestens eines ist befreit und hier
// eine: eines dieser Dinge reicht | offen: dieser Ort ist freigekauft | drinnen: nicht im Freien | rest: hier ist noch etwas zu gießen, zu wischen, zu finden
// sonst: dieser Satz kommt stattdessen (ohne: still bleiben)
export const DRAUSSEN = ['einhornwiese', 'eisstand', 'fruehling', 'sommer', 'herbst', 'winter'];
export const PASST = {
  h_kueche_mixer: { da: ['mixer', 'obst'] }, h_kueche_keks: { da: ['keksdose'], wer: 'lotte' }, h_kueche_kuehlschrank: { zu: 'kuehlschrank' }, h_kueche_herd: { zu: 'herd' },
  h_bad_ente: { da: ['ente'] }, h_wohnzimmer_kamin: { zu: 'kamin' },
  h_esszimmer_tee: { da: ['teekanne', 'tasse'] }, h_esszimmer_geschenk: { zu: 'geschenk' }, h_esszimmer_kerze: { zu: 'kerze' },
  h_dachboden_stab: { da: ['stab'] }, h_dachboden_kessel: { da: ['kessel', 'truhe'] }, h_dachboden_truhe: { zu: 'truhe' }, h_dachboden_eule: { zu: 'eule' },
  h_ankleide_naehen: { da: ['garn', 'naehmaschine'] }, h_ankleide_koffer: { zu: 'koffer' }, h_ankleide_schmuck: { zu: 'schmuck' },
  h_herbst_laterne: { zu: 'laterne' }, h_winter_baum: { zu: 'baum' },
  raum_katzenkorb: { katze: 'kauf', sonst: 'raum_katzenkorb_leer' }, h_katzenkorb_katze: { katze: 'kauf' }, h_schlosshalle_katze: { katze: 'kauf' }, h_katzenkorb_glas: { katze: 'da' }, buerste: { katze: 'da' }, futter: { katze: 'frei' }, k_napf: { katze: 'frei' },
  h_einhornwiese_heu: { einhorn: 1 }, h_einhornwiese_bogen: { einhorn: 1 }, h_einhornwiese_huerde: { einhorn: 1 }, buersten: { einhorn: 1 }, schmuckstand: { einhorn: 1 }, beet: { einhorn: 1 }, einhornwiese_auf: { einhorn: 1, sonst: 'wiese_leer' },
  tasse_leer: { eine: ['teekanne', 'kessel', 'kanne', 'kuehlschrank', 'hahn', 'spuele', 'waschbecken', 'dusche', 'brunnen', 'topf'] },
  hinweis_teddy: { da: ['teddy'], platz: 'teddy' },
  s_kochen: { da: ['topf'], sonst: 's_ofen' }, s_eis: { zuOrt: 'eisstand', sonst: 's_eis_auf' }, s_schatten: { offen: 'eisstand', sonst: 's_schatten_kuehl' },
  raum_schlosssaal: { moebel: 'perlthron', sonst: 'raum_schlosssaal_ohne' },
  so_kanne: { rest: 1, sonst: 'sommer_alle' }, sommer_alle: { rest: 0 }, herbst_alle: { rest: 0 }, winter_alle: { rest: 0 }, eier_alle: { rest: 0 },
  raum_fruehling: { rest: 1, sonst: 'eier_alle' }, raum_sommer: { rest: 1, sonst: 'sommer_alle' }, raum_herbst: { rest: 1, sonst: 'herbst_alle' }, raum_winter: { rest: 1, sonst: 'winter_alle' }, schatz_kurz: { einhorn: 1, sonst: 'schatz' },
  pfeil_tipp: { drinnen: 1, sonst: 'pfeil_tipp_draussen' }, aufraeumen_halten: { drinnen: 1, sonst: 'aufraeumen_draussen' },
};
PASST.becher_leer = PASST.tasse_leer;
