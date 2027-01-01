# Bilder für „Helenas Filzwelt“ erzeugen

Alle Grafiken werden mit Blender (`bpy`) vorgerendert. `lib.py` und `assets.py` stammen aus der Vorlage
(`filzwelt_vorlage/blender/`) und sind hier um Einzelteile, Gesichter und Ebenen erweitert.

## Einmalig einrichten (Python 3.13)
```
python3.13 -m venv ~/.venvs/filzwelt && source ~/.venvs/filzwelt/bin/activate
pip install bpy scikit-image scipy pillow
```

## Rendern (in diesem Ordner)
```
K=1.6 python puppen.py helena vorn     # Puppe in Einzelteilen, von vorn
K=1.6 python puppen.py helena seite    # dieselben Teile fürs Laufen (nach links wird gespiegelt)
K=1.6 python tiere.py tiger
python zimmer.py probe                 # ganzes Zimmer als ein Bild, zum Beurteilen
python zimmer.py alles                 # alle Ebenen und Dinge einzeln
python zimmer.py 'schrank,tuer*'       # nur bestimmte
python raeume.py kueche probe          # ebenso bad wohnzimmer esszimmer katzenzimmer dachboden ankleide
python raeume.py kueche alles          # oder 'wand,d_*'; danach: haus (kleines Bild fürs Haus) und punkte
python kleider.py alles                # Kleidung, passt allen drei Puppen; auch einzeln: kleid_bunt
python haus.py haus alles              # offenes Haus; 'haus.py zauber alles' = Zauberwerkstatt
python raeume.py bad neu               # nur Gegenstände, von denen es noch kein Bild gibt
python eigenes.py moebel               # Möbel fürs eigene Zimmer; 'eigenes.py w_creme', 'b_hell' = Tapete, Boden
python einhorn.py alle                 # zwölf Einhörner in Einzelteilen; 'einhorn.py luna' = nur eins, TEILE=bein1 = nur ein Teil
python einhorn.py kaefig               # Käfig, Schlösser, Schlüssel, Tücher; 'einhorn.py schmuck' = Kränze, Schleifen, Decken
python wortbilder.py neu               # Bilder, Buchstaben und Zahlen für die Lernspiele; einzeln: 'kuh,z_A'
python einhorn.py schmuck2             # Einhornschmuck für Scheine
python packe.py                        # roh/*.png -> filzwelt/bilder/*.webp und bilder.json
```
- `K` = Bildpunkte je Bühnenpunkt, `N` = Qualität (Vorschau: `K=.8 N=16`).
- `CPU=1` davor rechnet ohne Grafikkarte (langsamer, stört aber keine Sprachaufnahme).
- Immer nur **einen** Lauf gleichzeitig starten, sonst reicht der Grafikspeicher (16 GB) nicht.
- Danach in `filzwelt/sw.js` die Zahl bei `CACHE` erhöhen.

## Wo ändere ich was?
- Aussehen von Helena, Lewin und Lotte: `PUPPEN` in `puppen.py`
- Katzen: `KATZEN` in `tiere.py`
- Zimmer: `zimmer.py`, je Gegenstand eine Funktion
- Andere Zimmer: Einrichtung in `raeume.py`, Gegenstände in `dinge.py`, Verhalten beim Antippen in `filzwelt/daten/raeume.js`
- Die beiden Seitenteile jedes Zimmers (links und rechts vom ursprünglichen Bild) und lose Sachen wie Pizza oder Bausteine: `fluegel.py`. Wände sind 2800 Bühnenpunkte breit, von -600 bis 2200.
- Große Spielsachen (Karussell, Rakete, Kamera, Automaten): `filzwelt/js/spielzeug.js`, eingeschaltet in `daten/raeume.js`
- Eigenes Zimmer: Möbel in `eigenes_teile.py`, Regal und Verhalten in `filzwelt/daten/moebel.js`
- Pizzaofen, Popcorn, Mixer, Waschmaschine: `filzwelt/daten/geraete.js`; Tortengeschmack und -formen: `backen.js`
- Kleidung: `STUECKE` in `kleider.py` und `filzwelt/daten/kleidung.js`
- Läden, Eis, Backsachen, Füllungen: Gegenstände in `laden.py`, aufgestellt in `raeume.py` (`boutique katzenkorb eisstand eis back sachen`)
- Einhörner: Farben in `einhorn.py`, Verstecke und Schlösser in `filzwelt/daten/einhoerner.js`
- Ostermarkt: Gegenstände in `wiese_teile.py`, aufgestellt in `raeume.py` (`fruehling`); Eiersuche: `filzwelt/js/ostern.js`
- Einhornwiese: vier Bereiche (1 Teich, 2 Stall, 3 Futterplatz, 4 Reitplatz), Gegenstände und Aufstellung in `wiese_teile.py` (`bereich`, Abstand der Bereiche: `VERSATZ`). Ablauf, nacheinander: `K=1.5 python raeume.py einhornwiese1 'd_*'`, `K=1.25 python raeume.py einhornwiese1 boden` (ebenso 2 bis 4), Himmel und Hügel in einem Stück: `K=1.1 python wiese_weit.py`, dann `python packe.py wiese` (setzt die Böden ohne Naht zusammen und schneidet Boden und Hintergrund in je vier Streifen)
- Breite eines Raums: `weit` in `filzwelt/daten/raeume.js` (ohne Angabe 600, also 2800 breit). `bereiche`: Bildmitte je Pfeiltipp. `streifen: 1`: Hintergrund und Boden liegen in Streifen. `vorne`: Dinge ganz vorn mit dem Kamerastand, bei dem sie an ihrem Platz stehen
- Plätze der Einhörner: `wieseFrei`, `platzNah`, `verteilung` in `filzwelt/js/einhorn.js`. Neue Gegenstände werden von selbst freigehalten; es müssen aber genug freie Lücken für 12 Einhörner bleiben
- Einhornreiten: Bilder in `reit_teile.py`, nacheinander: `K=1.5 python reit_teile.py dinge`, `K=1.25 python reit_teile.py boden`, `K=1.1 python reit_teile.py huegel`, danach `python packe.py reiten` (braucht auch die Rohbilder der Einhornwiese für den Wegrand). Ablauf und Steuerung: `filzwelt/js/reiten.js`
- Schwierigkeit, Hindernisse, Sprunghöhe, Hilfe und Münzen beim Reiten: `filzwelt/daten/reiten.js` (`STUFEN`: eine Zeile je Runde, die letzte bleibt; `HILFE`: wird nach zwei Berührungen leichter)
- Katzenpflege: Bilder in `pflege_teile.py`: `K=1.5 python pflege_teile.py dinge`, `K=1.5 python pflege_teile.py zotteln` (Fellbüschel in jeder Katzenfarbe; nach einer neuen Katze wiederholen), Eingang: `BW=2800 python raeume.py katzenkorb d_pflegekorb`, danach `python packe.py pflege`. Ablauf und Steuerung: `filzwelt/js/pflege.js`
- Bedürfnisse, Reihenfolge der Schritte, Runden, Hilfe und Münzen der Katzenpflege: `filzwelt/daten/pflege.js`
- Spiele mit Zurück-Knopf oben: `ZURUECK` in `filzwelt/js/spiel.js`; Startplatz nach der Rückkehr: `startVon` in `filzwelt/daten/raeume.js`
- Bootsfahrt: Meer, Inseln, Boot und Geldbeutel in `insel_karte.py` (`wellen`, `dinge` oder einzelne Teile), Bausteine in `insel_teile.py`; danach reicht `python packe.py inseln`. Spiel: `filzwelt/js/meer.js` (Seekarte), `boot.js`, `beutel.js` (Bezahlen, Wechseln); Preise und Plätze: `daten/inseln.js`. `stand.muenzen` ist immer der Gesamtbetrag, `stand.geld` nur die Stückelung. Palmeninsel: Teile in `insel_strand.py` (`flaechen`, `strand`, `camp`), Spiel in `strand.js` (Klettern, Springen, Angeln) und `camp.js` (Aufbauen, Abend), Fänge, Palmen und Campteile als Daten in `daten/inseln.js`; das Camp steht in `stand.camp`.
- Prinzessinneninsel: Kleidung in `insel_kleider.py` (`alles` oder einzelne Stücke; neue Teile `bast`, `umhang`, `kette`, `spange`, `band_l/r`), Schloss, Boutique und Ball in `insel_krone.py` (`sand`, `innen`, `dinge` oder einzelne Teile, große Flächen nacheinander rechnen), danach `python packe.py inseln`. Spiel: `js/kroneninsel.js`, `js/ball.js`, `js/musik.js`; Preise und Geschenke in `daten/kleidung.js` (`INSELPREISE`, `GESCHENKE`), Schmuckstellen, Tanzschritte und Belohnung in `daten/ball.js`, Tanzstücke als Noten in `daten/musik.js`.
- Café-Insel: alles in `insel_cafe.py` (`sand`, `innen`, `tisch`, `dinge` oder einzelne Teile), Essen wird liegend gebaut und mit `kipp()` zur Kamera gedreht; danach `python packe.py inseln`. Spiel: `js/cafeinsel.js` (Strand) und `js/kochen.js` (Küche). Ein Gericht besteht nur aus Daten in `daten/koch.js`: Schritte (`kreisen`, `form`, `ziehen`, `tippen`, `warten`, `wenden`, `rollen`, `streichen`, `schneiden`, `belegen`), Zutaten, Schwierigkeit (`STUFEN`) und Belohnung. Sätze dazu heißen `koch_…`, `will_…` und `z_…`.
- Schloss von innen: Halle, Wände, Böden und Möbel in `insel_schloss.py` (`moebel`, `w_saal`, `b_marmor` …; Halle: `python raeume.py schlosshalle alles`), Schlosskatzen mit `schmuck` in `tiere.py`, danach `python packe.py inseln`. Spiel: `daten/schloss.js` (Möbel, Regal, Startausstattung, Halle), `js/heim.js` (welches Zimmer eingerichtet wird; Spielstand `stand.schloss`), Preise und Kissen der Katzen in `daten/katzen.js` (`ort: 'schlosshalle'`)
- Große Bilder, Möbel und Stimmaufnahmen immer **nacheinander** rechnen: Mehrere zugleich füllen den Arbeitsspeicher und bringen den Mac zum Absturz
- Sommer, Herbst, Winter: Gegenstände und Aufstellung in `jahr_teile.py` (`python raeume.py sommer alles`); Spiele: `filzwelt/js/jahreszeit.js`, Drehrad: `jahr.js`, Funde (auch für Ostern): `fund.js`, Plätze und Inhalte: `filzwelt/daten/jahr.js`
- Filzschule: Wörter, Silben, Reime und Anlaute in `filzwelt/daten/woerter.js`, Spiele je Station und Stempelzahl in `daten/lernen.js`, Aufgaben in `js/aufgaben.js`, Bedienung in `js/lernen.js`. Neues Wort: Zeile in `woerter.js`, Bild in `wortbilder.py` oder `WORTE` (`packe.py`), Text `wort_<name>` in `texte.json`
- Preise in Scheinen: `SCHULWARE` (`kleidung.js`), `SCHEINPREIS` (`moebel.js`), `EISNEU` (`eis.js`), `SCHMUCKPREISE` (`einhoerner.js`), `schein: 1` (`katzen.js`)
- Preise: `filzwelt/daten/kleidung.js`, `katzen.js`, `orte.js`; Wünsche: `wuensche.js` (`insel:` = erst nach dem Freikauf dieser Insel; Essenswünsche kommen in der Strandküche als erster Gast; Bilder dafür: `wunschbilder()` in `packe.py`, Atlas `wuensche`); Eis-Stufen: `eis.js`; Backen: `backen.js`
- Wann ein Satz passt: `filzwelt/daten/saetze.js` (`PASST`: welche Dinge, Figuren, Katzen oder Einhörner da sein müssen, `sonst` = Ersatzsatz). Geprüft wird vor jedem Sprechen in `js/saetze.js`; neue Sätze, die etwas voraussetzen, dort eintragen
- Ladebalken: Aussehen in `filzwelt/stil.css` (`#lader`, `#knaeuel`, `#neu`), Ablauf als kleines Skript direkt in `filzwelt/index.html` (`LADE.teil`, `LADE.warte`), Wollfaden und Knäuel aus `lader.py` (`rendern`, dann `packen`)
- Laden: `python dateien.py` schreibt `filzwelt/dateien.json` (Größe und Prüfsumme aller Bilder und Töne) und die Vorlade-Zeilen in `index.html`. `packe.py` und `erzeuge_ki.py filzwelt` rufen es selbst auf; **nach neuen oder gelöschten js- und daten-Dateien und nach `laute.py` von Hand starten**. Es meldet auch, was in `sw.js` fehlt
- Welche Bilder ein Raum braucht: `ATLAS` in `filzwelt/js/spiel.js`. Steht in der Konsole „nachgeladen …“, fehlt dort ein Eintrag. Verlassene Räume bleiben im Speicher, solange `PLATZ_BILDER` (`js/kern.js`) reicht
- Service Worker am Mac testen: `http://localhost:8767/filzwelt/?sw`
- Verzögertes in Räumen und Spielen immer mit `imRaum(f, ms)` aus `js/kern.js` statt `setTimeout`: Beim Raumwechsel verfällt es, und laufende Sätze enden
- Neue Spiele brauchen `mittendrin` (true, solange gespielt wird): Dann ruhen Wünsche, Wunsch-Stimme und Blasen, und ein erfüllter Wunsch wird erst danach am Rand gefeiert (`feier` in `js/wuensche.js`)
- Was man ziehen, füllen, essen und kombinieren kann: `filzwelt/daten/sachen.js`; wo sich Figuren hinsetzen: `filzwelt/daten/stellen.js`
- Formen und Verwandlungen der Zauberwerkstatt: `filzwelt/daten/formen.js`
- Kinderzimmer (Tippflächen, Startplätze, Hinweise): `filzwelt/daten/kinderzimmer.js`
