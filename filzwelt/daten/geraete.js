// Geräte: etwas hineinziehen, antippen, etwas Neues kommt heraus.
// nimmt: was hineinpasst ('*' = alles Lose und die Sachen in `auch`) | aus: was herauskommt | fuerAlle: für jede Figur im Zimmer eins | satz: [hineingelegt, leer angetippt, fertig]
export const OBST = ['apfel', 'erdbeere', 'banane', 'orange', 'kiwi', 'birne', 'blaubeere'];
export const FARBE = { apfel: '#e58a78', erdbeere: '#f0808d', banane: '#f7dc84', orange: '#f5a653', kiwi: '#a9cf6d', birne: '#d5dc85', blaubeere: '#9490d6', keks: '#c99a63', toast: '#dcae72', stueck: '#eeb6bf', fischkeks: '#d9a869', blume: '#f0a3bd', pilz: '#ee7f74', sternchen: '#f7d873', federchen: '#ab9fe0', kugel: '#8fc6e8', buch: '#b58fd8', kerze: '#f3e1b4', garn: '#8fbbe0' };
export const GERAETE = {
  kueche: {
    mixer: { nimmt: [...OBST, 'keks', 'stueck', 'toast'], max: 5, klang: 'mixer', dauer: 2.3, aus: ['smoothie'], fuerAlle: 1, satz: ['mix_rein', 'mix_leer', null] },
    topf: { nimmt: [...OBST, 'keks', 'fischkeks', 'pilz'], max: 5, klang: 'blubb', teil: 'dampf', dauer: 2.6, aus: ['suppe'], fuerAlle: 1, satz: ['topf_rein', null, 'topf_fertig'] },
  },
  dachboden: { kessel: { nimmt: '*', auch: ['kugel', 'buch'], max: 4, klang: 'zauber', teil: 'blase', dauer: 2.4, aus: ['trank'], satz: ['kessel_rein', 'h_dachboden_kessel', 'kessel_fertig'] } },
  ankleide: { naehmaschine: { nimmt: ['garn', 'blume', 'sternchen', 'federchen'], max: 3, klang: 'naehen', teil: 'punkt', dauer: 2, aus: ['plueschhase', 'plueschbaer', 'plueschfisch'], satz: ['naeh_rein', 'h_ankleide_naehen', 'naeh_fertig'] } },
};
// Was der Zaubertrank bewirkt, hängt von der ersten Zutat ab.
export const TRANK = { pilz: 'gross', birne: 'gross', apfel: 'gross', kugel: 'gross', blaubeere: 'klein', erdbeere: 'klein', keks: 'klein', fischkeks: 'klein', federchen: 'schweben', banane: 'schweben', buch: 'schweben', kiwi: 'schweben' };
