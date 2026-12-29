// Die Jahreszeitenwelt. Reihenfolge wie auf dem Drehrad, im Uhrzeigersinn. Preise: daten/orte.js
export const JAHR = [
  { n: 'fruehling', bild: 'symbol_ei', farbe: '#cfe3a4' }, { n: 'sommer', bild: 'symbol_sommer', farbe: '#fbdc8a' },
  { n: 'herbst', bild: 'symbol_herbst', farbe: '#f0b684' }, { n: 'winter', bild: 'symbol_winter', farbe: '#b9d3ea' },
];
// Wo Blumen, Laubhaufen und Eisblöcke stehen können: x, y (Boden). Jedes Mal werden sieben ausgelost.
export const PLAETZE_J = [[-300, 925], [30, 988], [185, 905], [345, 990], [530, 900], [1085, 965], [1275, 895], [1440, 988], [1610, 908], [1775, 988]];
// neu: Wer neue versteckt, wenn alles gefunden ist
export const SPIELE_J = {
  sommer: { neu: 'scheuche', fund: { tier: 'sommer_d_biene3', tierKlang: 'vogel', tierGross: .9, fliegt: 1, dinge: ['blume', 'erdbeere', 'orange'], satz: { muenze: 'so_muenze', tier: 'so_tier', ding: 'so_ding' } } },
  herbst: { neu: 'hoernchen', fund: { tier: 'herbst_d_igel', tierKlang: 'piep', tierGross: 1, dinge: ['nuss', 'apfel', 'pilz'], satz: { muenze: 'he_muenze', tier: 'he_tier', ding: 'he_ding' } } },
  winter: { neu: 'schneemann', fund: { satz: { muenze: 'wi_muenze', ding: 'wi_ding' } } },
};
// Das steckt im Eis (lose Sachen, daten/sachen.js)
export const IM_EIS = ['apfel', 'lolli', 'muetze', 'rassel', 'baustein', 'eimerchen', 'orange', 'sternchen', 'socke', 'baustein3'];
