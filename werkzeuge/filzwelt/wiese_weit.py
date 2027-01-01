"""Himmel und Hügel der ganzen Einhornwiese in einem Stück: python wiese_weit.py"""
import os;os.environ['BW']='8600'
from gemein import *
import haus as H_
from dinge import *
unschaerfe(1.0,12.6)
for l in [o for o in bpy.data.objects if o.type=='LIGHT']:                          # Lichter in einer Reihe wiederholen, damit es überall gleich hell ist
    l.data.energy*=.36
    for x in range(-72,73,12):
        if x:c=l.copy();c.location.x+=x;S.collection.objects.link(c)
teil('himmel');group('h');G.on=False;H_.F=lambda:mat('glow',emit=1);H_.flaeche_(-54,54,-3,13,14,lambda x,z:mix(lin('#fdeedd'),lin('#a9d3e6'),(z-1)/8),900,300);G.on=True;H_.F=F
r=np.random.default_rng(21);F1=('#a9c78e','#b9d3a0','#c3d9a8','#b2cd97')
for i,x in enumerate(np.arange(-48,49,6.4)):H_.huegel(x+r.uniform(-1.4,1.4),10+r.uniform(-.4,.6),r.uniform(5.6,8.4),r.uniform(2.2,3.6),F1[i*3%4])
for i,x in enumerate(np.arange(-45,46,9.4)):H_.huegel(x+r.uniform(-1.5,1.5),8.6+.1*(i%3),r.uniform(6,9),r.uniform(1.3,2.0),F1[(i+2)%4])
for x,z,s in((-31,1.5,.62),(-29.8,1.4,.45),(-17.5,1.3,.5),(-5.5,1.45,.6),(-4.3,1.3,.44),(9.5,1.3,.5),(20.5,1.4,.62),(21.8,1.2,.46),(33,1.3,.55),(-40,1.35,.5),(41,1.4,.6)):group('b',(x,8.3,z-.35),0,s);G.cur.rotation_euler.y=-.172*x/19.9;H_.baum(('#8fb573','#9cbf7c')[int(x)%2],False)
# Die Drehung gleicht aus, dass Senkrechte weit außen im Bild kippen
ebene('einhornwiese_wand',['himmel'],(),voll=True)
