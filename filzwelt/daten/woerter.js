// Wortschatz der Filzschule. Bilder: wo_<name> (werkzeuge/filzwelt/packe.py, WORTE), Ton: wort_<name>.mp3
// Aufbau: 'Sil-ben | Anlaut | Reimgruppe'   Anlaut leer: das Wort beginnt mit Sch, St, Ei, Au … und kommt in Anlautspielen nicht vor
const ROH = `
haus Haus H aus|maus Maus M aus|hase Ha-se H ase|nase Na-se N ase|vase Va-se W ase|tisch Tisch T isch|fisch Fisch F isch|kanne Kan-ne K anne|wanne Wan-ne W anne|tanne Tan-ne T anne
tasse Tas-se T asse|kasse Kas-se K asse|flasche Fla-sche F asche|tasche Ta-sche T asche|topf Topf T opf|knopf Knopf K opf|hose Ho-se H ose|dose Do-se D ose|rose Ro-se R ose|sonne Son-ne S onne|tonne Ton-ne T onne
katze Kat-ze K atze|tatze Tat-ze T atze|schuh Schuh - uh|kuh Kuh K uh|baum Baum B aum|schaum Schaum - aum|schnecke Schne-cke - ecke|decke De-cke D ecke|socke So-cke S ocke|glocke Glo-cke G ocke
brot Brot B ot|boot Boot B ot|bett Bett B ett|brett Brett B ett|turm Turm T urm|wurm Wurm W urm|stein Stein - ein|schwein Schwein - ein|hund Hund H und|mund Mund M und|zange Zan-ge Z ange|schlange Schlan-ge - ange
seife Sei-fe S eife|schleife Schlei-fe - eife|affe Af-fe A affe|giraffe Gi-raf-fe G affe|ziege Zie-ge Z iege|fliege Flie-ge F iege|nuss Nuss N us|bus Bus B us|kamm Kamm K amm|schwamm Schwamm - amm
krone Kro-ne K one|zitrone Zi-tro-ne Z one|melone Me-lo-ne M one|banane Ba-na-ne B ane|fahne Fah-ne F ane|bank Bank B ank|schrank Schrank - ank|igel I-gel I igel|spiegel Spie-gel - igel|biene Bie-ne B iene|schiene Schie-ne - iene
ball Ball B all|stall Stall - all|zaun Zaun Z aun|clown Clown K aun|taube Tau-be T aube|traube Trau-be T aube|buch Buch B uch|tuch Tuch T uch
schaf Schaf - -|loewe Lö-we L -|tiger Ti-ger T -|zebra Ze-bra Z -|baer Bär B -|esel E-sel E -|elefant E-le-fant E -|raupe Rau-pe R -|kaefer Kä-fer K -|krake Kra-ke K -|dino Di-no D -
klee Klee K -|auto Au-to - -|gabel Ga-bel G -|loeffel Löf-fel L -|zahn Zahn Z -|ring Ring R -|nest Nest N -|ufo U-fo U -|ananas A-na-nas A -|wurst Wurst W -|tuer Tür T -|leiter Lei-ter L -|insel In-sel I -|hut Hut H -|jacke Ja-cke J -|jojo Jo-jo J -|anker An-ker A -|ampel Am-pel A -
korb Korb K -|brille Bril-le B -|muschel Mu-schel M -|stiefel Stie-fel - -|puppe Pup-pe P -|muetze Müt-ze M -|rakete Ra-ke-te R -|eule Eu-le - -|apfel Ap-fel A -|birne Bir-ne B -|orange O-ran-ge O -|kiwi Ki-wi K -|erdbeere Erd-bee-re E -|tomate To-ma-te T -|karotte Ka-rot-te K -
mais Mais M -|kaese Kä-se K -|pizza Piz-za P -|keks Keks K -|lolli Lol-li L -|honig Ho-nig H -|kuchen Ku-chen K -|torte Tor-te T -|schokolade Scho-ko-la-de - -|eis Eis - -|bonbon Bon-bon B -|pilz Pilz P -|blume Blu-me B -|regenbogen Re-gen-bo-gen R -|wolke Wol-ke W -|mond Mond M -|stern Stern - -|herz Herz H -
besen Be-sen B -|kessel Kes-sel K -|globus Glo-bus G -|klavier Kla-vier K -|gitarre Gi-tar-re G -|trommel Trom-mel T -|uhr Uhr U -|sofa So-fa S -|stuhl Stuhl - -|lampe Lam-pe L -|kerze Ker-ze K -|koffer Kof-fer K -|geschenk Ge-schenk G -|ente En-te E -|pinguin Pin-gu-in P -|frosch Frosch F -|huhn Huhn H -
kueken Kü-ken K -|vogel Vo-gel F -|fledermaus Fle-der-maus F -|spinne Spin-ne - -|drache Dra-che D -|einhorn Ein-horn - -|schneemann Schnee-mann - -|ballon Bal-lon B -|schluessel Schlüs-sel - -|kamera Ka-me-ra K -|rutsche Rut-sche R -|regenschirm Re-gen-schirm R -|zahnbuerste Zahn-bürs-te Z -
teddy Ted-dy T -|kissen Kis-sen K -|fenster Fens-ter F -|teppich Tep-pich T -|ofen O-fen O -|eimer Ei-mer - -|zelt Zelt Z -|kiste Kis-te K -|karussell Ka-rus-sell K -|schaukelpferd Schau-kel-pferd - -
`;
/** name -> { n, wort, s: Silben, a: Anlaut, r: Reimgruppe, leicht: beginnt mit nur einem Mitlaut oder Selbstlaut } */
export const WOERTER = {};
for (const z of ROH.trim().split(/[\n|]/)) { const [n, sil, a, r] = z.split(' '); if (sil === '-') continue; const wort = sil.replaceAll('-', ''); WOERTER[n] = { n, wort, s: sil.split('-').length, a: a === '-' ? '' : a, r: r === '-' ? '' : r, leicht: /^[AEIOUÄÖÜ]/.test(wort) || /^.[aeiouäöüy]/.test(wort) }; }
// Aufnahme klingt noch nicht deutlich: diese Wörter kommen erst wieder vor, wenn sie neu gesprochen sind. Dann hier streichen.
const PAUSE = ['korb', 'eule'];
for (const n of PAUSE) delete WOERTER[n];
for (const w of Object.values(WOERTER)) if (w.r && !Object.values(WOERTER).some(v => v !== w && v.r === w.r)) w.r = '';   // reimt sich gerade auf nichts
// Einzeln gesprochen undeutlich, deshalb mit Artikel aufgenommen („Ein Turm“). Nicht zum Silbenschwingen und nicht für Anlaute.
export const MIT_ARTIKEL = ['turm', 'kamm', 'birne'];
export const REIME = {}; for (const w of Object.values(WOERTER)) if (w.r) (REIME[w.r] ||= []).push(w.n);
export const ANLAUTE = {}; for (const w of Object.values(WOERTER)) if (w.a && !MIT_ARTIKEL.includes(w.n)) (ANLAUTE[w.a] ||= []).push(w.n);
// Vogel, Vase, Clown: Laut und Buchstabe passen nicht zusammen. Fürs Hören richtig, aber nicht für Buchstabenspiele.
export const NUR_HOEREN = ['vogel', 'vase', 'clown'];
// Zu jedem Buchstaben ein festes Bild, wie in der Anlauttabelle. Ton: laut_<buchstabe klein>
export const TABELLE = { A: 'affe', B: 'ball', D: 'dino', E: 'esel', F: 'fisch', G: 'gabel', H: 'hase', I: 'igel', J: 'jacke', K: 'katze', L: 'loewe', M: 'maus', N: 'nase', O: 'ofen', P: 'puppe', R: 'ring', S: 'sonne', T: 'tiger', U: 'ufo', W: 'wolke', Z: 'zebra' };
// Klingt ähnlich: kommt erst in der schwersten Stufe zusammen vor
export const AEHNLICH = ['BP', 'DT', 'GK', 'SZ', 'MN', 'FW', 'EI', 'OU', 'BD', 'PT', 'KT'];
// Zum Zählen und Rechnen
export const ZAEHLBAR = ['apfel', 'fisch', 'ente', 'maus', 'stern', 'herz', 'keks', 'pilz', 'erdbeere', 'biene', 'kaefer', 'schnecke', 'blume', 'ballon', 'kueken', 'frosch', 'muschel', 'bonbon', 'katze', 'igel', 'birne', 'zitrone', 'lolli', 'knopf', 'schluessel'].filter(n => WOERTER[n]);
