"""Bootsfahrt zu den drei Inseln: Meer aus Filzwolle, Boot, Palmen und Strandtiere.
Stilprobe: python insel_teile.py probe   (legt roh/stil_*.png an)"""
import sys
from gemein import *
from dinge import *
import haus as H_,wiese_teile as WT
TUERKIS,KORALLE,SAND,TIEF,SCHAUM,PALM='#6fbfbd','#e8826e','#efd6a0','#4a9da6','#fbf8f2','#7fa863'
def glatt(t):t=np.clip(t,0,1);return t*t*(3-2*t)
# ---------- Meer
def welle(y,tiefe,h,k,ph,c,c2,x=15.):
    """Ein Wollstreifen: hinten flach, vorn eine runde Welle mit Schaumkrone."""
    G.vd=np.array([.2,-.4,1.]);G.cap=120000;G.dens,G.L,G.r=2600,.1,.0036
    hoehe=lambda X:h*(.62+.38*np.sin(X*k+ph)+.12*np.sin(X*k*2.3+ph*2));kante=lambda X:y-.22*np.sin(X*k+ph+.8)
    def f(u,w):
        X=(u/(2*np.pi)-.5)*2*x;H=hoehe(X);t=w;Y=kante(X)+tiefe*(1-t);Z=np.where(t<.8,H*glatt(t/.8)**1.6,H-(H+.35)*((t-.8)/.2)**1.7);return X,Y,Z
    V,Fa,u,w=grid(520,60,f,wrap=False);r=np.random.default_rng(int(y*10)+93);n=np.interp(V[:,0],np.linspace(-x,x,240),r.uniform(-1,1,240))
    col=mix(np.tile(lin(c),(len(V),1)),lin(c2),glatt(w/.8)*.75+.12*n);mesh(V,Fa,col,F())
    X=np.linspace(-x,x,900);n2=np.convolve(np.random.default_rng(int(y*7)+91).uniform(0,1,900),np.ones(9)/9,'same');G.dens,G.L,G.r=7000,.075,.0019;P=np.stack([X,kante(X)+tiefe*.2-.02,hoehe(X)+.0],-1);tube(P,h*(.1+.34*np.clip(n2*2.4-.75,0,1)),SCHAUM,F(),10);G.vd=np.array([0,1.,0]);G.cap=110000;G.dens,G.L,G.r=22000,.034,.00095
def meer():
    teil('meer');group('m');G.on=True
    for y,t,h,k,ph,c,c2,x in((21,5,.26,1.1,0,'#8fcdd0','#b6dedb',24),(16.2,5.2,.3,1.25,1.2,'#7cc3c6','#a5d6d3',21),(11.6,5,.34,1.45,2.6,TUERKIS,'#97cfcb',18),(7.6,4.4,.36,1.7,.6,'#62b4b5','#8ac8c4',15),(4.3,3.7,.38,1.95,3.1,'#56a9ad','#7fc2bf',13)):welle(y,t,h,k,ph,c,c2,x)
def vorne_wellen():
    teil('welle1');group('w1');welle(1.0,2.6,.4,2.1,1.9,'#4fa2a8','#79bdbb',11)
    teil('welle2');group('w2');welle(-1.7,2.7,.4,2.3,.4,TIEF,'#70b7b6',10);welle(-4.0,2.5,.3,2.6,2.2,'#438f9a','#5fa9ac',8)
# ---------- Insel
def insel(cx=4.9,cy=2.0,rx=4.5,ry=3.7,z=.62):
    G.vd=np.array([0,.3,1.]);G.cap=260000;G.dens,G.L,G.r=5200,.06,.003;x0,x1,y0,y1=cx-rx*1.25,cx+rx*1.15,cy-ry*1.3,cy+ry*1.2
    def f(u,w):
        X=x0+(x1-x0)*u/(2*np.pi);Y=y0+(y1-y0)*w;a=np.arctan2(Y-cy,X-cx);d=np.hypot((X-cx)/rx,(Y-cy)/ry)*(1+.045*np.sin(a*5+1)+.03*np.sin(a*9));return X,Y,z*glatt((1.12-d)/.5)-.12-3*np.clip(d-1.1,0,1)+.02*np.sin(X*5+Y*3)
    V,Fa,u,w=grid(300,220,f,wrap=False);Z=V[:,2];col=mix(mix(np.tile(lin(SAND),(len(V),1)),lin('#f7e7c0'),.5+.5*np.sin(V[:,0]*1.7+2*np.sin(V[:,1]))),lin('#cfae78'),glatt((.13-Z)/.12)*.8);col=mix(col,lin(SCHAUM),glatt(1-np.abs(Z-.03)/.05));mesh(V,Fa,col,F());G.vd=np.array([0,1.,0]);G.cap=110000;G.dens,G.L,G.r=22000,.034,.00095
def palme(h=3,neig=-.7,nuesse=3,s0=.19):
    P=spl([(0,0,-.1),(neig*.12,0,h*.33),(neig*.45,0,h*.7),(neig,0,h)],44);r=np.linspace(s0,s0*.62,44)*(1+.1*(np.arange(44)%4==0));tube(P,r,lambda *a:None,F(),16) if 0 else r_(P,r,'#b98a5c',16)
    for i in range(3,43,4):a=np.linspace(0,2*np.pi,26);R=r[i]*1.06;r_(np.stack([P[i][0]+R*np.cos(a),R*np.sin(a),P[i][2]+0*a],-1),.022,'#96693f',6)
    k=P[-1]
    for i,(a,l,hg) in enumerate(((.12,1.25,.35),(.8,1.2,.62),(1.57,.8,.75),(2.35,1.2,.62),(3.02,1.3,.35),(3.5,1.15,.1),(5.9,1.15,.1),(4.3,.85,.25),(5.2,.85,.22))):
        d=np.array([math.cos(a),(-.55 if a>3.2 else .4)*abs(math.sin(a)),0]);t=np.linspace(0,1,26);Q=k+d*l*t[:,None]+np.stack([0*t,0*t,hg*1.5*t-(hg*1.5+.85)*t**2.1],-1);c=(PALM,'#94bd70','#6f9c5a')[i%3];r_(Q,np.linspace(.05,.015,26),'#6b8f4e',8)
        W=.34*np.sin(np.pi*np.clip(t*.93+.05,0,1))**.7*(1-.34*(np.arange(26)%3==2));T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];N=np.cross(T,[0,-1,.25]);N/=np.linalg.norm(N,axis=1)[:,None]
        V=np.concatenate([Q+[0,-.02,.02],Q+N*W[:,None]-[0,0,.07],Q-N*W[:,None]-[0,0,.07]]);mesh(V,[[j,26+j,27+j,j+1] for j in range(25)]+[[j,j+1,53+j,52+j] for j in range(25)],c,F(),solid=.045)
    for i in range(nuesse):b_(k+[(-.17,.16,.0)[i],-.2,(-.14,-.16,-.27)[i]],.155,'#8a5a38',18)
def krebs():
    s_([ell((0,0,.24),(.34,.24,.2))],KORALLE,.04,.016);[r_(spl([(s*.24,-.05,.2),(s*(.42+.05*i),-.1+.1*i,.22),(s*(.5+.05*i),-.12+.12*i,.02)],8),.035,'#d56f5d',8) for s in(-1,1) for i in range(3)]
    for s in(-1,1):r_(spl([(s*.26,-.1,.3),(s*.46,-.14,.4),(s*.48,-.15,.52)],8),.05,KORALLE,8);s_([ell((s*.48,-.15,.62),(.13,.09,.12))],KORALLE,.02,.014);r_([(s*.1,-.08,.4),(s*.12,-.1,.55)],.025,KORALLE,8);b_((s*.12,-.11,.59),.075,CREME,14);auge((s*.12,-.175,.6),.034)
    mund(-.25,.24,.11,'#8a3a38',.016,.05)
def seestern(c='#f0a860'):
    A=np.arange(5)*2*math.pi/5+math.pi/2;s_([cap((0,0,.36),(.34*math.cos(a),0,.36+.34*math.sin(a)),.15,.055) for a in A],c,.07,.016);[auge((s*.065,-.165,.4),.03) for s in(-1,1)];mund(-.175,.32,.06,'#a8603a',.012,.03);[b_((.23*math.cos(a),-.095,.36+.23*math.sin(a)),.024,CREME,8) for a in A]
def muschel(c='#f2b9ae'):
    [s_([cap((0,0,.05),(.3*math.sin(a),0,.05+.32*math.cos(a)),.045,.065)],c if i%2 else '#f9e2d2',.02,.012) for i,a in enumerate(np.linspace(-1.1,1.1,7))];s_([ell((0,0,.04),(.12,.07,.06))],c,.02,.012)
def eimer():
    l_([(.01,0),(.24,0),(.32,.46),(.29,.47),(.01,.4)],BLAU);l_([(.01,.4),(.28,.405),(.01,.43)],'#9ed3d2');r_(spl([(-.3,0,.45),(0,-.05,.78),(.3,0,.45)],14),.022,HONIG,8);herz(0,-.29,.27,.1,CREME,.25)
def angel():
    r_([(0,0,0),(-.35,0,1.1),(-.72,0,2.15)],[.045,.035,.018],HOLZ);b_((-.08,-.05,.32),(.09,.06,.09),ROT,12);r_(spl([(-.72,0,2.15),(-.98,-.03,1.6),(-1.02,-.05,1.05)],14),.01,CREME,6);b_((-1.02,-.05,.98),.075,ROT,14);b_((-1.02,-.05,1.05),.055,CREME,12)
def delfin():
    c=lambda V:mix(np.tile(lin('#7fa9c6'),(len(V),1)),lin('#f4f3ee'),glatt((.7-V[:,2]-.95*V[:,0]**2)*8));s_([cap((-.55,0,.5),(-.15,0,.78),.17,.26),cap((-.15,0,.78),(.3,0,.68),.26,.2),cap((.3,0,.68),(.66,0,.3),.18,.07),cap((-.6,0,.44),(-.86,0,.33),.09,.055)],c,.07,.016);s_([cap((0,.02,1.0),(.17,.02,1.22),.1,.02)],'#7398b6',.03,.014);[s_([cap((.68,0,.28),(.86,s*.16,.1+.06*s),.055,.03)],'#7398b6',.03,.014) for s in(-1,1)];s_([cap((-.18,-.22,.62),(-.05,-.36,.36),.075,.025)],'#7398b6',.03,.014);auge((-.52,-.15,.58),.032);b_((-.42,-.2,.48),(.05,.02,.035),ROSA,10)
def moewe():
    s_([ell((0,0,0),(.26,.13,.13)),ell((-.24,-.02,.1),(.11,.1,.1))],SCHAUM,.05,.014);s_([cap((-.33,-.03,.09),(-.45,-.03,.06),.03,.01)],HONIG,.01,.01);auge((-.28,-.1,.13),.018);[s_([cap((0,s*.05,.05),(.05+.02*s,.05*s,.38),.1,.06),cap((.05,.05*s,.38),(.3,.05*s,.5),.06,.02)],('#c9d3da','#dbe2e6')[s>0],.03,.014) for s in(-1,1)]
def nebel():
    r=np.random.default_rng(4);s_([ell((x,0,.3+.1*math.sin(x*4)),(.62,.35,.36)) for x in np.linspace(-1.5,1.5,7)]+[ell((x,-.1,.62),(.42,.3,.26)) for x in(-1.0,-.1,.85)],'#f3f0f4',.16,.035)
def krone():
    l_([(.62,0),(.66,.05),(.66,.3),(.6,.32)],HONIG,solid=.07);[s_([cap((.62*math.cos(a),.62*math.sin(a),.25),(.68*math.cos(a),.68*math.sin(a),.82),.17,.03)],HONIG,.03,.018) for a in np.arange(7)*2*math.pi/7-.35];[b_((.7*math.cos(a),.7*math.sin(a),.86),.085,(KORALLE,TUERKIS,ROSA)[i%3],14) for i,a in enumerate(np.arange(7)*2*math.pi/7-.35)];[b_((x,-.68+abs(x)*.25,.17),.075,c,12) for x,c in((-.36,TUERKIS),(0,KORALLE),(.36,ROSA))]
def waffel():
    s_([cap((q*.3,0,.95),(0,0,.28),.36,.06) for q in(-1,1)],'#dca45c',.06,.022);[r_([(-.62+i*.21,-.3,1.22-.05*i),(-.2+i*.2,-.3,.45)],.03,'#bd7f3d',8) for i in range(4)];[r_([(.62-i*.21,-.3,1.22-.05*i),(.2-i*.2,-.3,.45)],.03,'#bd7f3d',8) for i in range(4)];b_((0,-.2,1.32),.17,ROT,16)
# ---------- Boot
LB,BB,TB=2.55,.72,.78
def bord(u):return .74+.42*np.abs(u)**2.6
def rumpf(vorn):
    halb=lambda u:BB*np.clip(1-np.abs(u)**2.7,0,1)**.62
    def f(a,w):
        u=np.clip((a/(2*np.pi)-.5)*2,-1,1);v=w*np.pi/2;z=bord(u);return u*LB*(1-.1*(1-np.cos(v))*0-.13*np.sin(v)),(-1 if vorn else 1)*halb(u)*np.cos(v)**.75,z-(TB+.42*np.abs(u)**2.6*.85)*np.sin(v)
    V,Fa,u,w=grid(260,70,f,wrap=False);c=np.where(((w>.14)&(w<.3))[:,None],lin(SCHAUM),np.where((w>.3)[:,None],lin(KORALLE),lin('#d96f5e')));mesh(V,Fa,c,F(),solid=.07)
    t=np.linspace(-1,1,120);r_(np.stack([t*LB,(-1 if vorn else 1)*halb(t),bord(t)+.02],-1),.075,HONIG,12)
    if vorn:
        [b_((x*LB,-halb(x)-.05,bord(x)-.26),.085,c,14) for x,c in zip((-.72,-.48,-.24,.24,.48,.72),(HONIG,TUERKIS,ROSA)*2)];herz(0,-halb(0)-.05,bord(0)-.4,.22,CREME,.3)
def mast():
    r_([(0,.3,.1),(0,.3,2.2),(0,.3,4.15)],.07,HOLZ);x=np.linspace(0,1,40)
    def f(u,w):t=u/(2*np.pi);return .12+t*(2.1*(1-w)**.85),.3-.4*np.sin(t*np.pi)*np.sin((w*.8+.1)*np.pi),1.75+2.15*w
    V,Fa,u,w=grid(90,90,f,wrap=False);mesh(V,Fa,np.where((np.floor(w*7)%2>0)[:,None],lin(TUERKIS),lin(SCHAUM)),F(),solid=.05)
    def g(u,w):t=u/(2*np.pi);return -.12-t*(1.35*(1-w)**.9),.3-.25*np.sin(t*np.pi)*np.sin((w*.8+.1)*np.pi),1.75+1.8*w
    V,Fa,u,w=grid(70,70,g,wrap=False);mesh(V,Fa,'#f6d489',F(),solid=.05);r_([(-1.5,.3,1.72),(0,.3,1.72),(2.25,.3,1.72)],.05,HOLZ);b_((0,.3,4.2),.11,HONIG,14)
    mesh([[.05,.3,4.12],[.05,.3,3.86],[.62,.3,3.97]],[[0,1,2]],KORALLE,F(),solid=.05)
    for i,(xx,z) in enumerate(((.72,2.45),)):herz(xx,-.1,z,.24,KORALLE,.25)
def himmel_weit(a,b):
    teil('himmel');group('h');G.on=False;f=lambda:mat('glow',emit=1);V,Fa,u,w=grid(300,200,lambda u,w:((u/(2*np.pi)-.5)*60,0*u+27,-4+22*w),wrap=False);mesh(V,Fa,mix(lin(b),lin(a),np.clip((V[:,2]-1.5)/9,0,1)),f());G.on=True
def szene():
    area((-2,10.5,7),(-3,17,1.2),620,5,(1,.95,.88));himmel_weit('#8ecbe0','#fdeede');meer();vorne_wellen()
    def d(n,f,x,y,z=0,s=1,rot=0):teil(n);group(n,(x,y,z),rot,s);drehung(rot);f();drehung(0)
    teil('insel');group('i');insel()
    d('sonne',H_.sonne,-8.4,20,5.75,1.35);d('wolke',H_.wolke,-1.6,20,5.75,1.1);d('wolke2',H_.wolke,7.2,20,5.9,1.05)
    d('fern1',krone,-7.6,15.6,.75,1.35);d('fern1n',nebel,-7.6,14.9,.2,1.05);d('fern2',waffel,1.0,15.6,.5,1.2);d('fern2n',nebel,1.0,14.9,.2,.85)
    d('palme1',lambda:palme(3.9,-.9),3.2,3.6,.4,1.0);d('palme2',lambda:palme(2.9,.45),4.45,3.3,.45,1.0);d('palme3',lambda:palme(2.0,-.75,2),2.35,1.7,.35,.9)
    d('delfin',delfin,-.15,-.55,.05,.95);d('moewe',moewe,.55,5,4.1,1.05);d('krebs',krebs,3.2,-.1,.38,.95);d('seestern',seestern,2.45,-.45,.3,.95);d('muschel',muschel,1.95,.1,.2,.85);d('eimer',eimer,2.72,.8,.42,.85);d('angel',angel,3.75,2.0,.45,.95)
    for n,f in(('boot_hinten',lambda:rumpf(False)),('mast',mast),('boot_vorn',lambda:rumpf(True))):d(n,f,BX,BY,BZ,BS)
BX,BY,BZ,BS=-2.15,2.0,.02,.93
if __name__=='__main__' and 'insel_teile.py' in sys.argv[0]:
    szene();hint=['himmel','meer','insel','sonne','wolke','wolke2','fern1','fern1n','fern2','fern2n','palme1','palme2','palme3','delfin','moewe','krebs','seestern','muschel','eimer','angel','boot_hinten','mast'];was=sys.argv[1]
    if was=='probe':ebene('stil_alles',hint+['welle1','welle2','boot_vorn'],voll=True)
    else:
        ebene('stil_alles',hint+['welle1','welle2','boot_vorn'],voll=True,n=48);ebene('stil_boot',['boot_vorn'],['mast'],['welle1','welle2','delfin'],voll=True,n=48)
        print('ORT',proj((BX,BY,BZ+.74*BS)),proj((BX-LB*BS,BY,1)),proj((BX+LB*BS,BY,1)))
