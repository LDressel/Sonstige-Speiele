"""Schreibt filzwelt/dateien.json (Größe und Prüfsumme aller Bilder und Töne) und die Vorlade-Zeilen in index.html.
Läuft am Ende von packe.py und nach Sprachaufnahmen von selbst; sonst: python3 dateien.py"""
import glob,hashlib,json,os,re
Z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','filzwelt')
def main():
    p=[*sorted(glob.glob(Z+'/bilder/*.webp')),Z+'/bilder/bilder.json',*sorted(glob.glob(Z+'/ton/*.mp3'))]
    d={os.path.relpath(f,Z):[os.path.getsize(f),hashlib.sha1(open(f,'rb').read()).hexdigest()[:8]] for f in p}
    json.dump(d,open(Z+'/dateien.json','w'),separators=(',',':'))
    m=[os.path.relpath(f,Z) for f in sorted(glob.glob(Z+'/js/*.js')+glob.glob(Z+'/daten/*.js'))]
    h=open(Z+'/index.html').read();h=re.sub(r'<!-- code -->.*?<!-- /code -->','<!-- code -->'+''.join(f'<link rel="modulepreload" href="{f}">' for f in m)+'<!-- /code -->',h,flags=re.S);open(Z+'/index.html','w').write(h)
    s=open(Z+'/sw.js').read();f=[n for n in m if f"'{os.path.basename(n)[:-3]}'" not in s]
    print(len(d),'Dateien,',len(m),'Module'+(' | fehlt in sw.js: '+', '.join(f) if f else ''))
if __name__=='__main__':main()
