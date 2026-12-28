"""App-Symbol aus Zimmer und Helena. Aufruf: python symbol.py"""
import json
from PIL import Image
R='roh/';Z='../../filzwelt/'
w=Image.open(R+'zimmer_wand.png').convert('RGBA');o=Image.alpha_composite(Image.new('RGBA',w.size,'#b08a60'),w);b=Image.open(R+'zimmer_boden.png').convert('RGBA');o.alpha_composite(b)
l=json.load(open(R+'zimmer_lampe_aus.json'));o.alpha_composite(Image.open(R+'zimmer_lampe_aus.png').convert('RGBA'),(round((l['x']+200)*1.5),round((l['y']+25)*1.5)))
fx,fy=1130*1.5,960*1.5   # Fußpunkt im 2000x1250-Bild
for t in ['zopf_l','zopf_r','koerper','bein_l','bein_r','schuh_l','schuh_r','kleid','oberarm_l','oberarm_r','aermel','unterarm_l','unterarm_r','kopf_offen','haar','schleife_l','schleife_r']:
    a=Image.open(f'{R}helena_vorn_{t}.png').convert('RGBA');m=json.load(open(f'{R}helena_vorn_{t}.json'));f=1.5/m['k'];o.alpha_composite(a.resize((round(a.width*f),round(a.height*f)),Image.LANCZOS),(round(fx+m['x']*1.5),round(fy+m['y']*1.5)))
s=660;x,y=int(fx-s/2),int(fy-815);o=o.crop((x,y,x+s,y+s)).convert('RGB')
for g in(180,192,512):o.resize((g,g),Image.LANCZOS).save(f'{Z}icon-{g}.png',optimize=True)
