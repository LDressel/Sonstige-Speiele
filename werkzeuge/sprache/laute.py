"""Anlaute für die Filzschule: laut_<buchstabe>.mp3 aus den fertigen Wortaufnahmen (wort_<name>.mp3).

Dehnbare Laute werden lang gezogen (Mmmmaus), kurze Laute vorweg wiederholt (B, B, Ball). So klingt der Laut wie im Wort
und nicht wie der Name des Buchstabens. Aufruf im Hauptordner, nach erzeuge_ki.py:  python werkzeuge/sprache/laute.py filzwelt
"""
import json, os, re, sys
import numpy as np, pyworld, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from erzeuge_ki import mp3

DEHNBAR = 'AEIOUFLMNSWR'


def dehne(x, fs, von, bis, lang):
    """Den Abschnitt von..bis (Sekunden) auf die Länge lang ziehen, Tonhöhe und Klang bleiben."""
    f0, t = pyworld.harvest(x, fs, f0_floor=90, f0_ceil=700); sp = pyworld.cheaptrick(x, f0, t, fs); ap = pyworld.d4c(x, f0, t, fs)
    d = t[1] - t[0]; a, b = int(von / d), int(bis / d); idx = np.concatenate([np.arange(0, a), np.linspace(a, b, int(lang / d)), np.arange(b + 1, len(t))]).round().astype(int)
    y = pyworld.synthesize(f0[idx], sp[idx], ap[idx], fs); return y


def laut(b, x, fs):
    x = np.asarray(x, float); e = np.sqrt(np.convolve(x * x, np.ones(int(.01 * fs)) / int(.01 * fs), 'same')); an = np.argmax(e > .06 * e.max()) / fs
    if b in DEHNBAR:
        v = b in 'AEIOU'; y = dehne(x, fs, an + (.05 if v else .03), an + (.1 if v else .075), .5); pause = np.zeros(int(.4 * fs)); return np.concatenate([y, pause, x])
    n = int((an + .085) * fs); st = x[max(0, int((an - .03) * fs)):n].copy(); f = int(.03 * fs); st[-f:] *= np.linspace(1, 0, f) ** 2; pause = np.zeros(int(.3 * fs)); return np.concatenate([st, pause, st, pause, x])


def kurz(b, x, fs):
    """Nur der Laut allein, ohne das Wort: fürs Ordnen der Buchstaben."""
    x = laut(b, x, fs); e = np.sqrt(np.convolve(x * x, np.ones(int(.01 * fs)) / int(.01 * fs), 'same')); an = np.argmax(e > .06 * e.max()); n = an + int((.5 if b in DEHNBAR else .1) * fs); y = x[max(0, an - int(.03 * fs)):n].copy(); f = int((.12 if b in DEHNBAR else .03) * fs); y[-f:] *= np.linspace(1, 0, f); return np.concatenate([y, np.zeros(int(.1 * fs))])


def main(spiel):
    q = open(os.path.join(spiel, 'daten/woerter.js'), encoding='utf-8').read(); tab = dict(re.findall(r"([A-Z]): '(\w+)'", re.search(r'TABELLE = \{(.*?)\}', q, re.S)[1])); ton = os.path.join(spiel, 'ton')
    for b, n in tab.items(): x, fs = sf.read(f'{ton}/wort_{n}.mp3'); print(b, n, round(mp3(laut(b, x, fs), fs, f'{ton}/laut_{b.lower()}.mp3'), 2), round(mp3(kurz(b, x, fs), fs, f'{ton}/laut_kurz_{b.lower()}.mp3'), 2), 's')
    l = json.load(open(f'{ton}/liste.json')); json.dump(sorted({*l, *('laut_' + b.lower() for b in tab), *('laut_kurz_' + b.lower() for b in tab)}), open(f'{ton}/liste.json', 'w'))


if __name__ == '__main__': main(sys.argv[1])
