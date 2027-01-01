"""Ladebalken: Wollfaden (kachelbar) und rollendes Knäuel -> filzwelt/lader_faden.webp, lader_ball.webp
Aufruf: python lader.py rendern | python lader.py packen   (das Knäuel kommt aus zimmer.py: ball_0 bis ball_7)"""
import os,sys,json
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));R=H+'/roh/';Z=H+'/../../filzwelt/'
P=1.2                                                                 # Länge einer Wiederholung
if sys.argv[1]=='rendern':
    from insel_teile import *
    teil('lader_faden');group('lader_faden',(0,0,0),0,1);G.dens,G.L,G.r=16000,.05,.0013;x=np.linspace(-2.4,2.4,260)
    for i,c in enumerate(('#d9697c','#e27f90','#cf5f74')):a=x/P*2*np.pi+i*2*np.pi/3;r_(np.stack([x,.075*np.cos(a),.075*np.sin(a)],-1),.088,c,14)
    ebene('lader_faden',['lader_faden'],ref=(0,0,0))
else:
    from PIL import Image
    a=Image.open(R+'lader_faden.png').convert('RGBA');A=np.array(a).astype(float);z=np.where(A[...,3].max(1)>8)[0];A=A[z[0]:z[-1]+1];xs=np.where(A[...,3].max(0)>8)[0];m=(xs[0]+xs[-1])//2
    # Wiederholung im Bild suchen, dann den Rand weich überblenden
    voll=(xs[-1]-xs[0])*P/4.98;kern=A[:,m-int(voll):m+int(voll)];best=min(range(int(voll*.85),int(voll*1.15)),key=lambda p:np.abs(A[:,m-p:m]-A[:,m:m+p]).mean());b=best//5;t=A[:,m-best//2:m-best//2+best].copy();w=np.linspace(0,1,b)[None,:,None]
    t[:,-b:]=t[:,-b:]*(1-w)+A[:,m-best//2-b:m-best//2]*w;f=Image.fromarray(t.clip(0,255).astype('uint8'));f=f.resize((round(f.width*64/f.height),64),Image.LANCZOS);f.save(Z+'lader_faden.webp',quality=86,method=6);print(f.size,best,voll)
    g=128;s=Image.new('RGBA',(g*8,g))
    for k in range(8):
        q=Image.open(R+f'zimmer_ball_{k}.png').convert('RGBA');al=np.array(q)[...,3]>40;y=np.where(al.any(1))[0];x=np.where(al.any(0))[0];c=((x[0]+x[-1])/2,(y[0]+y[-1])/2);r=max(x[-1]-x[0],y[-1]-y[0])/2*1.04;s.alpha_composite(q.crop([round(v) for v in(c[0]-r,c[1]-r,c[0]+r,c[1]+r)]).resize((g,g),Image.LANCZOS),(g*k,0))
    s.save(Z+'lader_ball.webp',quality=66,method=6);print(os.path.getsize(Z+'lader_ball.webp'),os.path.getsize(Z+'lader_faden.webp'))
    v=Image.new('RGBA',(1100,240),'#fff8ee');[v.alpha_composite(f,(i*f.width,20)) for i in range(1100//f.width) if (i+1)*f.width<1100];v.alpha_composite(s.crop((0,0,1100,140)),(0,100));v.save(R+'lader_probe.png')
