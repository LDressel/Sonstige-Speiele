"""Sprachdateien mit der KI-Frauenstimme (Qwen3-TTS, Apache 2.0, läuft lokal auf Apple-Chips).

Aufruf (im Hauptordner des Repos):   python werkzeuge/sprache/erzeuge_ki.py filzwelt
Einrichten:  python3.13 -m venv ~/.venvs/stimme && source ~/.venvs/stimme/bin/activate
             pip install mlx-audio mlx-whisper soundfile pyworld 'setuptools<81'      (Modelle laden sich beim ersten Mal, etwa 5 GB)

Klangvorlage ist stimme_filzwelt.wav (selbst entworfene Stimme, keine echte Person). Jeder Satz wird mehrmals
gesprochen, eine Spracherkennung schreibt mit, und die verständlichste Fassung wird genommen.
"""
import difflib, hashlib, json, os, re, subprocess, sys, tempfile
import mlx.core as mx, numpy as np, soundfile as sf

HIER = os.path.dirname(os.path.abspath(__file__))
MODELL, PRUEFER = 'mlx-community/Qwen3-TTS-12Hz-1.7B-Base-8bit', 'mlx-community/whisper-large-v3-turbo'
VORLAGE, VORLAGE_TEXT = os.path.join(HIER, 'stimme_filzwelt.wav'), 'Hallo! Schön, dass du da bist! Was ist wohl im Schrank?'
# So geschrieben, wie es gesprochen werden soll (nur für die Stimme, nicht in texte.json)
AUSSPRACHE = [(r'\bHelena', 'Hellena')]   # vorn betont, kurzes e (so gewünscht)
FASSUNGEN = 6
HOEHE = 345   # angestrebte mittlere Tonhöhe in Hz, damit alle Sätze nach derselben Person klingen
_m = None


def lautschrift(t):
    for a, b in AUSSPRACHE: t = re.sub(a, b, t)
    return t


def sprich(text, zufall=1):
    """Text -> (Ton, Abtastrate)"""
    global _m
    if _m is None:
        from mlx_audio.tts.utils import load_model
        _m = load_model(MODELL)
    mx.random.seed(zufall)
    r = list(_m.generate(text=text, ref_audio=VORLAGE, ref_text=VORLAGE_TEXT, lang_code='german', temperature=.7, max_tokens=60 + len(text) * 3))
    return np.concatenate([np.array(x.audio) for x in r]), r[0].sample_rate


def mp3(ton, fs, ziel):
    laut = np.where(np.abs(ton) > .012)[0]   # Stille vorn und hinten kürzen
    ton = ton[max(0, laut[0] - int(.04 * fs)):laut[-1] + int(.16 * fs)]
    with tempfile.TemporaryDirectory() as td:
        sf.write(td + '/a.wav', ton, fs)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', td + '/a.wav', '-af', 'loudnorm=I=-16:TP=-1.5,afade=t=in:d=0.02', '-ar', '24000', '-ac', '1', '-b:a', '64k', ziel], check=True)
    return len(ton) / fs


def tonhoehe(ton, fs):
    import pyworld
    p, t = pyworld.harvest(np.asarray(ton, float), fs, f0_floor=90, f0_ceil=700); return p, t


def anfangsbetont(ton, fs, von, bis):
    """Liegt der Tonhöhengipfel des Wortes in der ersten Hälfte? (HELL-ena statt He-LE-na)"""
    p, t = tonhoehe(ton, fs); w = (t >= von + .06) & (t <= bis) & (p > 0)
    return bool(w.any()) and (t[w][np.argmax(p[w])] - von) / (bis - von) < .5


def verstanden(datei):
    import mlx_whisper
    r = mlx_whisper.transcribe(datei, path_or_hf_repo=PRUEFER, language='de', word_timestamps=True)
    return r['text'].strip(), [(w['word'].strip(), float(w['start']), float(w['end'])) for s in r['segments'] for w in s['words']]


norm = lambda t: re.sub(r'[^a-zäöüß ]', '', t.lower()).split()
treffer = lambda soll, ist: difflib.SequenceMatcher(None, ' '.join(norm(soll)), ' '.join(norm(ist))).ratio()


def main(spiel, nur=()):
    ordner = os.path.join(os.getcwd(), spiel); tonord = os.path.join(ordner, 'ton'); os.makedirs(tonord, exist_ok=True)
    alle = json.load(open(os.path.join(ordner, 'texte.json'), encoding='utf-8'))['erzaehler']
    sd = os.path.join(tonord, '.stand.json'); stand = json.load(open(sd)) if os.path.exists(sd) else {}
    for name, text in alle.items():
        ziel = os.path.join(tonord, name + '.mp3'); key = hashlib.md5(f'{lautschrift(text)}|ki-b1'.encode()).hexdigest()
        if nur and name not in nur or not nur and stand.get(name) == key and os.path.exists(ziel): continue
        beste = None
        for z in range(1, FASSUNGEN + 1):
            probe = os.path.join(tempfile.gettempdir(), f'probe_{z}.mp3'); d = mp3(*sprich(lautschrift(text), z), probe); v, woerter = verstanden(probe)
            tempo = len(text) / d; g = treffer(text, v) - (.1 if not 7 < tempo < 22 else 0)   # viel zu schnell oder zu langsam: abwerten
            x, fs = sf.read(probe); p, _ = tonhoehe(x, fs); g0 = g; g -= .25 * abs(np.log2(np.median(p[p > 0]) / HOEHE))
            for w, a, b in woerter:
                if w.startswith('Helena') and not anfangsbetont(x, fs, a, b): g -= .15
            if beste is None or g > beste[0] + .001: beste = (g, v, d, open(probe, 'rb').read(), g0, round(float(np.median(p[p > 0]))))
            if z > 1 and beste[4] > .985 and beste[0] > .96: break   # gut genug: weitere Fassungen sparen
        open(ziel, 'wb').write(beste[3]); stand[name] = key; json.dump(stand, open(sd, 'w'), indent=0, sort_keys=True)
        print(('✓' if beste[4] > .97 and beste[0] > .87 else '? bitte anhören:'), name, f'{beste[2]:.1f}s {beste[5]}Hz {beste[0]:.2f}', '|', beste[1], flush=True)
    for f in os.listdir(tonord):
        if f.endswith('.mp3') and f[:-4] not in alle and not f.startswith('laut_'):   # Anlaute macht laute.py
            os.remove(os.path.join(tonord, f)); stand.pop(f[:-4], None)
    json.dump(stand, open(sd, 'w'), indent=0, sort_keys=True); json.dump(sorted([*alle, *(f[:-4] for f in os.listdir(tonord) if f.startswith('laut_'))]), open(os.path.join(tonord, 'liste.json'), 'w'))


if __name__ == '__main__': main(sys.argv[1], sys.argv[2:])
if __name__ == '__main__' and sys.argv[1].rstrip('/').endswith('filzwelt'): import subprocess; subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'filzwelt', 'dateien.py')])
