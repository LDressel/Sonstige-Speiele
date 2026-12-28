// Geräte: etwas hineinziehen, antippen, etwas Neues kommt heraus.
// nimmt: was hineinpasst ('*' = alles Lose und die Sachen in `auch`) | aus: was herauskommt | fuerAlle: für jede Figur im Zimmer eins | satz: [hineingelegt, leer angetippt, fertig]
export const OBST = ['apfel', 'erdbeere', 'banane', 'orange', 'kiwi', 'birne', 'blaubeere'];
export const FARBE = { apfel: '#e58a78', erdbeere: '#f0808d', banane: '#f7dc84', orange: '#f5a653', kiwi: '#a9cf6d', birne: '#d5dc85', blaubeere: '#9490d6', keks: '#c99a63', toast: '#dcae72', stueck: '#eeb6bf', fischkeks: '#d9a869', blume: '#f0a3bd', pilz: '#ee7f74', sternchen: '#f7d873', federchen: '#ab9fe0', kugel: '#8fc6e8', buch: '#b58fd8', kerze: '#f3e1b4', garn: '#8fbbe0' };
// an: Bild 1, solange es läuft | leer: läuft auch ohne Zutaten | roh: das Ergebnis hat keine eigene Farbe | zurueck: gibt dieselben Sachen wieder heraus | puste: Seifenblasen am Ende
export const GERAETE = {
  kueche: {
    pizzaofen: { nimmt: ['tomate', 'kaese', 'mais', 'karotte', 'brot', 'spiegelei', 'pilz', 'rohei', 'fischkeks'], max: 4, klang: 'feuer', teil: 'dampf', dauer: 3, an: 1, roh: 1, aus: ['pizza'], fuerAlle: 1, satz: ['pizza_rein', 'pizza_leer', 'pizza_fertig'] },
    popcornmaschine: { nimmt: ['mais'], max: 3, klang: 'popp', teil: 'punkt', dauer: 2.6, leer: 1, roh: 1, aus: ['popcorn'], fuerAlle: 1, satz: ['popcorn_rein', null, 'popcorn_fertig'] },
    pfanne: { nimmt: ['rohei', 'tomate', 'kaese', 'mais', 'karotte'], max: 3, klang: 'dampf', teil: 'dampf', dauer: 2.2, roh: 1, aus: ['spiegelei'], satz: ['pfanne_rein', 'pfanne_leer', 'pfanne_fertig'] },
    mixer: { nimmt: [...OBST, 'keks', 'stueck', 'toast'], max: 5, klang: 'mixer', dauer: 2.3, aus: ['smoothie'], fuerAlle: 1, satz: ['mix_rein', 'mix_leer', null] },
    topf: { nimmt: [...OBST, 'keks', 'fischkeks', 'pilz'], max: 5, klang: 'blubb', teil: 'dampf', dauer: 2.6, aus: ['suppe'], fuerAlle: 1, satz: ['topf_rein', null, 'topf_fertig'] },
  },
  bad: { waschmaschine: { nimmt: ['socke', 'muetze'], max: 4, klang: 'wasser', teil: 'blase', dauer: 3.2, an: 1, leer: 1, roh: 1, zurueck: 1, puste: 8, ende: 'ring', aus: [], satz: ['wasch_rein', null, 'wasch_fertig'] } },
  dachboden: { kessel: { nimmt: '*', auch: ['kugel', 'buch'], max: 4, klang: 'zauber', teil: 'blase', dauer: 2.4, aus: ['trank'], satz: ['kessel_rein', 'h_dachboden_kessel', 'kessel_fertig'] } },
  ankleide: { naehmaschine: { nimmt: ['garn', 'blume', 'sternchen', 'federchen'], max: 3, klang: 'naehen', teil: 'punkt', dauer: 2, aus: ['plueschhase', 'plueschbaer', 'plueschfisch'], satz: ['naeh_rein', 'h_ankleide_naehen', 'naeh_fertig'] } },
};
// Was der Zaubertrank bewirkt, hängt von der ersten Zutat ab.
export const TRANK = { pilz: 'gross', birne: 'gross', apfel: 'gross', kugel: 'gross', blaubeere: 'klein', erdbeere: 'klein', keks: 'klein', fischkeks: 'klein', federchen: 'schweben', banane: 'schweben', buch: 'schweben', kiwi: 'schweben' };
