"""Café-Insel: Strandcafé, Küche, Geräte und alle Zutaten. Aufruf: python insel_cafe.py sand | innen | tisch | dinge | <teil,teil>
Essen wird liegend gebaut (x rechts, y im Bild nach oben, z zum Betrachter) und mit kipp() zur Kamera gedreht."""
import sys
from insel_krone import *
import laden as LA
fleck=lambda x,y:np.clip(.5+.35*np.sin(x*7.3+1.3*np.sin(y*5.1))*np.sin(y*8.7+1.7*np.sin(x*4.3))+.3*np.sin(x*15.1+2*np.sin(y*9.7))*np.sin(y*17.3+x*3.1),0,1)
KIPP=math.radians(81);DUNKEL,KRUSTE,GOLD='#6a666e','#c98a45','#e2a95a'
def kipp(f,x=0,y=0,z=0,s=1):
    alt,vd=G.cur,G.vd;g=group('k',(x,y,z),0,s);g.parent=alt;g.rotation_euler=(KIPP,0,0);G.vd=np.array([0,.2,-1.]);f();G.cur=alt;G.vd=vd
def kr(r):return lambda u:(r*np.cos(u),r*np.sin(u))
def hz(r):return lambda u:(r*np.sin(u)**3,r*(13*np.cos(u)-5*np.cos(2*u)-2*np.cos(3*u)-np.cos(4*u)+1.5)/15.5)
def st(r):return lambda u:(r*(.8+.2*np.cos(5*u))*np.sin(u),r*(.8+.2*np.cos(5*u))*np.cos(u))
def kissen(p,h,c,U=150,W=36,e=5,z=None,c0=(0,0),z0=0):
    """Flaches Kissen mit dem Umriss p(u), Höhe h; c: Farbe oder f(x,y,w)."""
    def f(u,w):
        a,b=p(u);X,Y=a*w,b*w;Z=z0+h*np.clip(1-w**e,0,1)**.5;return X+c0[0],Y+c0[1],Z+(z(X,Y,w) if z else 0)
    V,Fa,u,w=grid(U,W,f);return mesh(V,Fa,c(V[:,0]-c0[0],V[:,1]-c0[1],w) if callable(c) else c,F())
def ton(c,c2,t):return mix(np.tile(lin(c),(len(t),1)),lin(c2),t)
def reif(r,z,d,c,x=0,y=0):a=np.linspace(0,2*np.pi,70);r_(np.stack([x+r*np.cos(a),y+r*np.sin(a),0*a+z],-1),d,c)
# ---------- Waffeln
UM={'herz':hz(1.12),'stern':st(1.25)}
def gitter(x,y):q=np.minimum(np.abs(np.sin(np.pi*x/.36)),np.abs(np.sin(np.pi*(y+.1)/.36)));return glatt((q-.25)/.3)
def waffel_(f):fein(2);kissen(UM[f],.3,lambda x,y,w:ton('#dda158','#f8d595',np.where(w<.93,gitter(x,y)*.9,.15)),420,110,8,lambda x,y,w:-.13*gitter(x,y)*(w<.92));fein(1)
def eisen(f,voll):
    kissen(kr(1.42),.16,TUERKIS,z0=-.2);kissen(kr(1.32),.12,DUNKEL,z0=-.05);kissen(lambda u:tuple(q*1.07 for q in UM[f](u)),.05,'#4e4a53',c0=(0,0),z0=.06)
    if voll:kissen(UM[f],.12,lambda x,y,w:ton('#f6dca0','#fdf0c8',.5+.5*np.sin(x*4+np.sin(y*5))),z0=.08)
    else:kissen(UM[f],.05,lambda x,y,w:ton('#7b7781','#56525b',gitter(x,y)),320,80,8,z0=.1)
    s_([cap((0,-1.4,0),(0,-1.85,0),.13,.15)],HOLZ,.03,.02)
def deckel(f):kissen(kr(1.42),.3,TUERKIS,W=50);reif(1.3,.14,.05,CREME);kissen(lambda u:tuple(q*.55 for q in UM[f](u)),.12,GOLD,z0=.28);s_([cap((0,-1.35,.1),(0,-1.85,.1),.13,.15)],HOLZ,.03,.02)
def schuessel_(stufe):
    kissen(kr(1.3),.1,BLAU,z0=-.1);reif(1.24,.1,.13,'#bcd6e0');kissen(kr(1.12),.05,'#8fb3c2')
    if stufe:kissen(kr(1.06),.1,'#f4d48e' if stufe==2 else '#f8e3b4',z0=.03)
    if stufe==1:s_([ell((-.3,.2,.12),(.5,.42,.16)),ell((-.05,.4,.14),(.3,.26,.14))],'#fffaf0',.1,.025);[(b_((x,y,.16),(.26,.26,.08),'#fffdf6',18),b_((x,y,.24),(.13,.13,.07),'#f2b43c',14)) for x,y in((.45,-.15),(.05,-.5))];x_((.42,.42,.2),(.34,.26,.18),'#fbdf83',.04)
    if stufe==2:t=np.linspace(.6,14,90);r_(np.stack([.065*t*np.cos(t),.065*t*np.sin(t),0*t+.15],-1),.035,'#fdeec0',8)
def kelle():kissen(kr(.5),.12,'#b9c4ca');reif(.47,.1,.07,'#d3dce0');kissen(kr(.42),.1,'#f4d48e',z0=.05);s_([cap((.35,.35,.05),(1.15,1.2,.1),.07,.09)],HOLZ,.02,.02)
# ---------- Pfanne, Wurst, Brötchen, Burger
def pfanne():kissen(kr(1.45),.1,'#57535c',z0=-.1);reif(1.38,.08,.12,DUNKEL);kissen(kr(1.25),.04,'#7a7680');s_([cap((1.45,0,.05),(2.3,.0,.05),.14,.17)],HOLZ,.03,.022)
def wurst(g):
    q=np.linspace(-1,1,9);s_([cap((a*.88,.1*a*a-.05,0),(b*.88,.1*b*b-.05,0),.22,.22) for a,b in zip(q[:-1],q[1:])],('#eda594','#b8623c')[g],.08,.02)
    if g:[s_([cap((x-.06,.12+.1*x*x-.05,.17),(x+.06,-.1+.1*x*x-.05,.17),.04,.04)],'#7d3d25',.01,.012) for x in np.linspace(-.7,.7,6)]
def hd_brot():
    fein(2)
    for y,c in((.3,GOLD),(-.32,'#e6b066')):s_([cap((-1.05,y,0),(1.05,y,0),.36,.36)],lambda V:ton(c,'#f6dcae',np.clip((V[:,2]-.2)*2,0,.5)),.1,.026)
    s_([cap((-1.0,0,.12),(1.0,0,.12),.24,.24)],'#fbeccb',.06,.024);fein(1)
def bratling(g):kissen(lambda u:tuple(q*(1+.012*np.sin(u*7)+.01*np.sin(u*11)) for q in kr(.72)(u)),.22,lambda x,y,w:ton(('#dc8f80','#87502f')[g],('#eeb0a2','#a86b42')[g],fleck(x*1.6,y*1.6)),260,60)
def bun_unten():l_([(.01,0),(.92,0),(1.06,.12),(1.05,.3),(.98,.36),(.01,.37)],lambda u,w:ton(GOLD,'#fbeccb',(w>.8)*1.),U=120)
def bun_oben():
    l_([(.01,.02),(1.0,.02),(1.1,.1),(1.08,.3),(.85,.58),(.45,.75),(.01,.8)],lambda u,w:ton('#dd9f4f','#eebf7a',.5+.5*np.sin(u*3)),U=120)
    r=np.random.default_rng(2);[b_((q*math.cos(a),q*math.sin(a),.83-.3*q**2.6),(.045,.03,.03),'#fff3d6',8) for q,a in zip(r.uniform(.1,.85,34),r.uniform(3.2,6.2,34))]
def lage(r,h,c,wel=0,n=9,hang=0):
    def f(u,w):R=r*w*(1+wel*.6*np.sin(u*n)*w**4);return R*np.cos(u),R*np.sin(u),h*np.clip(1-w**9,0,1)**.5+wel*np.sin(u*n+1)*w**5-hang*w**8
    V,Fa,u,w=grid(260,40,f);mesh(V,Fa,c(u,w) if callable(c) else c,F(),solid=.05)
def bu_kaese():
    n=40;q=np.linspace(-1,1,n);X,Y=np.meshgrid(q,q);a=.78;d=np.hypot(X*.95,Y*.95);x=(X-Y)*a;y=(X+Y)*a;Z=.06-.34*np.clip(np.hypot(x,y)-.98,0,1);V=np.stack([x,y,Z],-1).reshape(-1,3);mesh(V,[[i*n+j,i*n+j+1,(i+1)*n+j+1,(i+1)*n+j] for i in range(n-1) for j in range(n-1)],'#f6c64c',F(),solid=.07)
def bu_gurke():[l_([(.01,0),(.33,0),(.35,.05),(.33,.1),(.01,.1)],lambda u,w:ton('#c6dd9a','#6f9c5a',((w>.25)&(w<.75))*1.),(x,y,.0+.02*i)) for i,(x,y) in enumerate(((-.62,-.35),(0,-.55),(.62,-.35),(-.3,.3),(.35,.3)))]
def bu_tomate():[l_([(.01,0),(.55,0),(.58,.06),(.55,.13),(.01,.13)],'#df5b4d',(x,y,.03*i)) for i,(x,y) in enumerate(((0,.3),(-.45,-.3),(.45,-.3)))]
def bu_sosse():lage(.9,.09,KORALLE,0);[s_([cap((.88*math.cos(a),.88*math.sin(a),.04),(.96*math.cos(a),.96*math.sin(a),-.1-.12*(i%3)),.08,.06)],KORALLE,.03,.018) for i,a in enumerate(np.linspace(3.3,6.1,8))]
# ---------- Pizza
def pz_teig(g):kissen(lambda u:tuple(q*(1+.012*np.sin(u*9)) for q in kr(1.42)(u)),.12,lambda x,y,w:ton(('#f8e8c6','#e8b46a')[g],('#fdf4de','#c47f3a')[g],glatt((w-.86)/.08)*(.6+.4*np.sin(np.arctan2(y,x)*13))),260,70,9,lambda x,y,w:.16*np.exp(-((w-.92)/.06)**2))
def pz_sosse():kissen(lambda u:tuple(q*(1+.02*np.sin(u*8)) for q in kr(1.2)(u)),.06,lambda x,y,w:ton('#d9583f','#e87d5c',fleck(x,y)),260,60,z0=.12)
def teigkugel():kissen(kr(.55),.4,lambda x,y,w:ton('#f8e8c6','#fdf4de',.5+.5*np.sin(x*6+y*4)),W=44,e=2)
def nudelholz():s_([cap((-.95,0,.2),(.95,0,.2),.24,.24)],'#e0b07a',.02,.024);[s_([cap((s*1.2,0,.2),(s*1.55,0,.2),.09,.12)],KORALLE,.02,.018) for s in(-1,1)]
def schneider():kissen(kr(.5),.1,'#ccd6db');reif(.46,.09,.03,'#eef3f5');b_((0,0,.14),(.1,.1,.06),HONIG,12);s_([cap((.1,.1,.18),(.95,1.0,.18),.07,.12)],KORALLE,.02,.02)
# ---------- Tacos (stehend, Falz unten)
def halb(rx,ry):
    def p(u):
        a=np.pi*(u/(2*np.pi))/.7;t=u/(2*np.pi);oben=t<.7;x=np.where(oben,rx*np.cos(a),rx*(-1+2*(t-.7)/.3));y=np.where(oben,ry*np.sin(np.clip(a,0,np.pi)),-.1*np.sin(np.clip((t-.7)/.3,0,1)*np.pi));return x,y-.35*ry
    return p
def taco(weich,vorn):
    ry=1.05 if vorn else 1.42;c,c2=(('#efb64c','#d08f35'),('#f7e6c4','#d9a766'))[weich];fein(2)
    kissen(lambda u:tuple(q*(1+(.03 if weich else .008)*np.sin(u*11)) for q in halb(1.42,ry)(u)),.14,lambda x,y,w:ton(c,c2,(np.sin(x*7.3+2)*np.sin(y*8.1+x*3)>(.72 if weich else .8))*.7+.25*(w>.95)),260,60,c0=(0,.35*ry),z0=.3 if vorn else -.3);fein(1)
# ---------- Beläge
def erdbeer():kissen(lambda u:(.21*np.sin(u)*(1+.12*np.cos(u)),.25*np.cos(u)-.02),.1,lambda x,y,w:ton('#d94f55','#f6b5a9',glatt((.5-w)/.3)),80,24);[b_((.15*math.cos(a),-.02+.17*math.sin(a),.09),.016,'#ffe29a',6) for a in np.arange(8)*.785+.3];[s_([cap((0,.22,.06),(.12*math.sin(a),.24+.07*math.cos(a),.09),.03,.014)],'#7fa863',.02,.012) for a in(-1.4,-.5,.5,1.4)]
def banan():kissen(kr(.2),.1,lambda x,y,w:ton('#fbeab0','#f0cf6a',(w>.86)*1.),70,24);[b_((.06*math.cos(a),.06*math.sin(a),.1),.017,'#a9804a',6) for a in np.arange(3)*2.09]
def blau():b_((0,0,.1),.135,'#6573bd',18);[b_((.045*math.cos(a),.045*math.sin(a),.225),.022,'#454f8c',6) for a in np.arange(5)*1.257]
def streu(c,a):s_([cap((-.07*math.cos(a),-.07*math.sin(a),.03),(.07*math.cos(a),.07*math.sin(a),.03),.034,.034)],c,.01,.01)
def eiskugel():s_([ell((0,0,.2),(.36,.36,.32))]+[ell((.34*math.cos(a),.34*math.sin(a),.06),(.12,.12,.09)) for a in np.arange(9)*.698],'#f6b3bf',.07,.018)
def gurk():kissen(kr(.21),.07,lambda x,y,w:ton('#cfe3a2','#6f9c5a',(w>.84)*1.),70,24);[b_((.095*math.cos(a),.095*math.sin(a),.07),.016,'#f3f0c4',6) for a in np.arange(6)*1.047]
def ringel(r,d,c,wel=0):a=np.linspace(0,2*np.pi,50);q=r*(1+wel*np.sin(a*3));r_(np.stack([q*np.cos(a),q*np.sin(a),0*a+d],-1),d,c,10)
def roest():
    for i,(x,y,a,b) in enumerate(((-.1,.05,.3,4.2),(.1,.07,2,6),(.0,-.09,3.6,7.6),(.15,-.08,.5,3.6),(-.15,-.07,1.6,4.8))):t=np.linspace(a,b,20);r_(np.stack([x+.085*np.cos(t),y+.075*np.sin(t),0*t+.04+.015*i],-1),.03,('#cf8f3c','#b9772c','#dca24c')[i%3],8)
def salami():kissen(kr(.25),.07,'#c4504a',80,24);[b_((x,y,.065),(.03,.03,.012),'#f3c5b4',8) for x,y in((.1,.08),(-.08,.12),(-.12,-.07),(.05,-.13),(.0,.0),(.16,-.05),(-.02,.19))]
def pilz_():s_([ell((0,.08,.03),(.23,.14,.05)),ell((-.14,.0,.03),(.08,.07,.045)),ell((.14,.0,.03),(.08,.07,.045)),cap((0,.05,.03),(0,-.17,.03),.065,.075)],lambda V:ton('#f6ead6','#b88f68',(V[:,1]>.13)*1.),.03,.013)
def olive_():ringel(.085,.045,'#5d6b3a');
def ananas_():kissen(lambda u:(.2*np.sin(u)*(1-.45*np.cos(u)),.2*np.cos(u)),.1,lambda x,y,w:ton('#f8d64e','#fbe88e',.5+.5*np.sin(x*40)),80,24)
def basil():s_([ell((0,0,.03),(.13,.2,.03)),cap((0,.15,.03),(0,.24,.03),.05,.015)],'#6fa257',.03,.013);r_([(0,-.24,.05),(0,0,.075),(0,.18,.06)],.014,'#4f8243',6)
def kaes(k):r=np.random.default_rng(5+k);[s_([cap((x,y,.03+.015*i),(x+.15*math.cos(a),y+.15*math.sin(a),.03+.015*i),.026,.026)],('#f9d055','#fbe08a')[i%2],.01,.011) for i,(x,y,a) in enumerate(zip(r.uniform(-.17,.12,7),r.uniform(-.14,.1,7),r.uniform(0,3,7)))]
def salat_():kissen(lambda u:tuple(q*(1+.1*np.sin(u*9)) for q in kr(.27)(u)),.06,lambda x,y,w:ton('#d3e6a0','#7fb35c',w**2),160,30,z=lambda x,y,w:.05*np.sin(np.arctan2(y,x)*9)*w**3)
def tomat():kissen(kr(.23),.08,lambda x,y,w:ton('#dd5145','#f29a80',((w<.8)&(np.abs(np.sin(np.arctan2(y,x)*2))>.3))*.9),100,30);[b_((.11*math.cos(a),.11*math.sin(a),.075),.018,'#ffe29a',6) for a in np.arange(4)*1.571+.785]
def hack_():r=np.random.default_rng(1);[b_((x,y,.07),(.09,.08,.07),('#8f5836','#a86c45','#774528')[i%3],12) for i,(x,y) in enumerate(zip(r.uniform(-.2,.2,11),r.uniform(-.13,.13,11)))]
def bohnen_():[s_([cap((x-.05*math.cos(a),y-.05*math.sin(a),.07),(x+.05*math.cos(a),y+.05*math.sin(a),.07),.065,.065)],c,.03,.013) for x,y,a,c in((-.14,.02,.5,'#8a3f3a'),(.08,.1,2.6,'#a35249'),(.13,-.08,.2,'#8a3f3a'),(-.04,-.12,1.4,'#a35249'))]
def mais_():[b_((x,y,.06),(.058,.05,.05),('#f8d043','#f2bd35')[i%2],10) for i,(x,y) in enumerate(((-.17,.04),(-.06,.1),(.06,.03),(.17,.08),(-.1,-.08),(.03,-.1),(.15,-.06)))]
SO={'schoko':'#6d4430','ketchup':'#d94a3c','senf':'#efb832','sosse':'#f3b69a'}
def flasche(c):l_([(.01,0),(.2,0),(.23,.05),(.23,.5),(.17,.62),(.09,.66),(.075,.72),(.03,.95),(.01,.95)],c);l_([(.235,.18),(.24,.2),(.24,.4),(.235,.42)],CREME,W=10,solid=.012);herz(0,-.25,.3,.08,c,.15)
def schale_():l_([(.01,0),(.24,0),(.42,.24),(.45,.3),(.42,.33),(.36,.27),(.01,.12)],TUERKIS);[b_((.45*math.cos(a),.45*math.sin(a),.28),.03,CREME,8) for a in np.linspace(3.3,6.1,9)]
def teller():kissen(kr(1.62),.1,'#fbf3e4',z0=-.1);reif(1.5,.02,.05,TUERKIS);reif(1.15,0,.025,'#ecdcc4')
def brett_():kissen(lambda u:(1.75*np.sign(np.cos(u))*np.abs(np.cos(u))**.45,1.2*np.sign(np.sin(u))*np.abs(np.sin(u))**.45),.1,lambda x,y,w:ton('#d9a86c','#e8c190',.5+.5*np.sin(y*14+.6*np.sin(x*2))),200,40,9,z0=-.12)
def glocke_():l_([(.01,0),(.42,0),(.44,.06),(.4,.1),(.01,.1)],HOLZ);l_([(.38,.1),(.37,.2),(.28,.36),(.1,.44),(.01,.45)],HONIG);l_([(.05,.44),(.05,.52),(.01,.55)],KORALLE);b_((0,0,.54),.075,KORALLE,14)
def muetze():l_([(.4,0),(.42,.3),(.4,.32)],CREME,solid=.05);s_([ell((x,y,.55),(.3,.28,.26)) for x,y in((-.28,0),(.28,0),(0,-.15),(0,.1))]+[ell((0,-.05,.72),(.3,.26,.2))],'#fffaf2',.1,.024);herz(0,-.45,.15,.1,KORALLE,.2)
# ---------- draußen
def cafe():
    x_((0,.6,1.15),(3.6,.1,2.3),'#f7e2c8');[x_((-1.65+i*.3,.53,1.15),(.03,.03,2.2),'#e6c9a4',.01) for i in range(12)]
    for z in(1.25,1.8):x_((0,.42,z),(2.9,.36,.07),HOLZ,.02)
    for i,x in enumerate(np.linspace(-1.25,1.25,8)):
        l_([(.01,0),(.1,0),(.13,.2),(.11,.21),(.01,.1)],(TUERKIS,CREME,KORALLE,HONIG)[i%4],(x,.35,1.29))
        if i%2:s_([ell((x,.35,1.98),(.14,.12,.13))],(ROSA,'#fff3d8',LILA,HONIG)[i//2],.03,.02)
        else:l_([(.01,0),(.13,0),(.13,.26),(.09,.32),(.01,.32)],('#dfeceb','#f4d9c0')[i//2%2],(x,.35,1.84))
    for s in(-1,1):rohr(s*1.85,-.55,0,2.5,.075);rohr(s*1.85,.6,0,2.5,.075)
    x_((0,-.42,.5),(3.5,.5,1.0),TUERKIS,.05);x_((0,-.46,1.03),(3.8,.72,.1),HOLZ,.03);[x_((-1.5+i*.5,-.69,.5),(.22,.04,.92),SCHAUM,.02) for i in range(7)];setz(lambda:waffel(),0,-.74,.22,.42)
    n=13
    for i in range(n):
        x=-2.1+(i+.5)*4.2/n;c=(KORALLE,SCHAUM)[i%2];x_((x,-.2,2.62),(4.2/n+.01,1.75,.08),c,.03,(.36,0,0));b_((x,-1.02,2.29),(2.1/n,.05,.17),c,16)
    setz(waffel,0,-.1,2.7,1.0)
    for i,(x,c) in enumerate(((-1.35,ROSA),(-1.0,CREME),(-.65,HONIG))):l_([(.01,0),(.1,0),(.13,.2),(.11,.2),(.01,.18)],BLAU,(x,-.55,1.08));b_((x,-.55,1.34),.11,c,14)
    for i in range(3):kipp(lambda:kissen(hz(.22),.07,GOLD,80,20),.75+.16*i,-.62,1.32-.03*i)
    l_([(.01,0),(.3,0),(.33,.04),(.01,.04)],CREME,(.92,-.55,1.08));t=np.linspace(-1,1,40);r_(np.stack([t*1.85,0*t-.95,2.12-.2*(1-t**2)],-1),.012,HOLZ,6);[b_((q*1.85,-.96,2.09-.2*(1-q*q)),.07,'#ffe7a3',12) for q in np.linspace(-.9,.9,9)]
def tisch_():
    r_([(0,0,0),(0,0,1.5),(0,0,2.9)],.055,HOLZ);n=10
    for i in range(n):
        a0,a1=i*2*math.pi/n,(i+1)*2*math.pi/n;V=[];q=np.linspace(0,1,10)
        for a in(a0,(a0+a1)/2,a1):V+=[(1.45*t*math.cos(a),1.45*t*math.sin(a),2.95-.75*t**1.4) for t in q]
        mesh(V,[[k*10+j,k*10+j+1,(k+1)*10+j+1,(k+1)*10+j] for k in range(2) for j in range(9)],(TUERKIS,CREME)[i%2],F(),solid=.05);b_((1.45*math.cos((a0+a1)/2),1.45*math.sin((a0+a1)/2),2.14),.1,(TUERKIS,CREME)[i%2],10)
    b_((0,0,2.98),.09,KORALLE,14);l_([(.01,.78),(.85,.78),(.9,.84),(.85,.9),(.01,.9)],'#e9cfa2');l_([(.01,0),(.4,0),(.34,.06),(.01,.1)],HOLZ)
    for s in(-1,1):l_([(.01,.5),(.32,.5),(.34,.58),(.01,.62)],KORALLE,(s*1.15,-.1,0));[r_([(s*1.15+.2*math.cos(a),-.1+.2*math.sin(a),.52),(s*1.15+.23*math.cos(a),-.1+.23*math.sin(a),.25),(s*1.15+.27*math.cos(a),-.1+.27*math.sin(a),0)],.035,HOLZ,8) for a in(.8,2.4,4,5.5)]
    l_([(.01,0),(.1,0),(.13,.28),(.01,.28)],ROSA,(-.35,-.4,.9));r_([(-.33,-.4,1.1),(-.28,-.4,1.3),(-.25,-.4,1.42)],.018,TUERKIS,6);l_([(.01,0),(.1,0),(.07,.12),(.09,.2),(.01,.2)],BLAU,(.32,-.4,.9));bl((.32,-.45,1.2),.12,KORALLE)
def tafel():
    for s in(-1,1):r_([(s*.5,-.1,0),(s*.44,0,.8),(s*.38,.1,1.5)],.05,HOLZ)
    x_((0,-.02,.85),(.95,.08,1.05),HOLZ,.03);x_((0,-.08,.85),(.8,.05,.9),'#4f6b63',.02)
    kipp(lambda:kissen(hz(.2),.06,GOLD,80,20),-.18,-.14,1.08);kipp(lambda:(kissen(kr(.17),.05,'#e8b46a',70,20),kissen(kr(.13),.03,'#d9583f',70,20,z0=.05)),.2,-.14,1.06);kipp(lambda:wurst(1),0,-.14,.62,.3)
def boje():ringel_=np.linspace(0,2*np.pi,60);a=ringel_;r_(np.stack([.4*np.cos(a),0*a,.5+.4*np.sin(a)],-1),.13,KORALLE,14);[r_(np.stack([.4*np.cos(q),0*q-.005,.5+.4*np.sin(q)],-1),.137,SCHAUM,14) for q in(np.linspace(w-.3,w+.3,12) for w in(.785,2.356,3.927,5.498))]
def boden_cafe():
    strand(0,2.5,14,8.5,.4);r=np.random.default_rng(6);P=spl([(1.2,-6.5,0),(.7,-3.4,0),(.2,-1.6,0),(-.5,.2,0),(-.9,1.6,0)],26)
    for i,p in enumerate(P):
        if p[1]<-5.2:continue
        x_((p[0],p[1],.42),(1.75-.03*i,.22+.03*max(0,-p[1])*.4,.07),('#d9b27c','#e6c896','#cfa36c')[i%3],.02,(0,0,r.uniform(-.05,.05)))
def koch_innen():
    fein(0)
    for i in range(26):x_((-9+18*(i+.5)/26,4,3.4),(.68,.1,7.6),('#f7e6cd','#f3dcbc')[i%2],.02)
    x_((0,3.9,3.55),(8.0,.1,3.5),HOLZ,.05);V,Fa,u,w=grid(160,60,lambda u,w:((u/(2*np.pi)-.5)*7.6,0*u+3.78,1.98+3.15*w),wrap=False);G.vd=np.array([0,1.,0]);Z=V[:,2]
    mesh(V,Fa,np.where((Z<2.7)[:,None],ton('#6fbfbd','#a5d6d3',.5+.5*np.sin(Z*24+np.sin(V[:,0]*2))),ton('#bfe3ea','#eef6f0',(Z-2.7)/2)),F());fein(1)
    r_([(-3.8,3.72,2.72),(0,3.72,2.7),(3.8,3.72,2.72)],.05,SCHAUM);setz(lambda:palme(1.9,.5,2,.14),-3.0,3.6,1.85,1.0);setz(lambda:palme(1.5,-.45,2,.13),3.1,3.6,1.85,1.0);[s_([ell((x+q*.3,3.7,z+.05*(q==0)),(.3,.06,.16)) for q in(-1,0,1)],SCHAUM,.08,.03) for x,z in((-.9,3.95),(1.3,3.6))]
    x_((0,3.5,1.8),(8.2,.7,.14),'#e0b984',.03)
    for i in range(13):x=-4.2+(i+.5)*8.4/13;c=(KORALLE,SCHAUM)[i%2];x_((x,3.35,4.98),(8.4/13+.01,.9,.09),c,.02,(.5,0,0));b_((x,2.95,4.7),(4.2/13,.06,.22),c,16)
    for x in(-5.55,5.55):
        for z in(2.0,3.0,4.0):x_((x,3.6,z),(2.0,.6,.09),HOLZ,.03)
        for j,z in enumerate((2.05,3.05,4.05)):
            for i in range(4):
                p=(x-.72+i*.48,3.45,z);k=(i+j)%4
                if k==0:l_([(.01,0),(.15,0),(.2,.3),(.17,.31),(.01,.15)],(TUERKIS,KORALLE,HONIG)[j],p)
                if k==1:l_([(.01,0),(.17,0),(.18,.4),(.1,.46),(.01,.46)],('#f4d9c0','#dfeceb','#f6c6ba')[j],p);b_((p[0],p[1],z+.5),.1,HOLZ,10)
                if k==2:kipp(lambda:kissen(kr(.24),.05,(CREME,'#d3ebe8',CREME)[j],70,20),p[0],p[1],z+.27)
                if k==3:setz(lambda:busch(j),p[0],p[1],z,.32)
def platte():
    """Arbeitsplatte von oben: füllt das untere Bild."""
    fein(0);r=np.random.default_rng(3);kipp(lambda:[x_((q,y,-.12),(7.02,.62,.2),('#ecd3a6','#e5c793','#f0dab2')[(i+j)%3],.03) for i,y in enumerate(np.arange(-3.6,.2,.63)) for j,q in enumerate((-7-(i%2)*2,.0-(i%2)*2,7-(i%2)*2))],0,0,1.72);kipp(lambda:x_((0,.42,.0),(16,.26,.4),TUERKIS,.06),0,0,1.72);kipp(lambda:[b_((q,.42,.2),(.09,.09,.05),SCHAUM,10) for q in np.arange(-7,7.1,.5)],0,0,1.72);fein(1)
def liegend(g):g.liegt=True;return g
HOCH=1.6                                                                      # Liegendes schwebt vor der Bildmitte, damit nichts angeschnitten wird
k_=lambda f,*a:liegend(lambda:kipp(lambda:f(*a),0,0,HOCH))
D4={'cafe_d_haus':(cafe,.95),'cafe_d_tisch':(tisch_,.85),'cafe_d_tafel':(tafel,.8),'cafe_d_boje':(boje,.8),
 **{f'koch_d_waffel_{f}':(k_(waffel_,f),1) for f in UM},**{f'koch_d_eisen_{f}_{v}':(k_(eisen,f,v),1) for f in UM for v in(0,1)},**{f'koch_d_deckel_{f}':(k_(deckel,f),1) for f in UM},**{f'koch_d_schuessel_{i}':(k_(schuessel_,i),1) for i in(1,2)},'koch_d_kelle':(k_(kelle),.9),'koch_d_besen':(LA.schneebesen,.95),
 'koch_d_pfanne':(k_(pfanne),1),**{f'koch_d_wurst_{i}':(k_(wurst,i),1) for i in(0,1)},'koch_d_brot':(k_(hd_brot),1),**{f'koch_d_brat_{i}':(k_(bratling,i),1) for i in(0,1)},
 'koch_d_b_unten':(bun_unten,1),'koch_d_b_oben':(bun_oben,1),'koch_d_b_bratling':(lambda:l_([(.01,0),(.95,0),(1.05,.08),(1.04,.22),(.95,.28),(.01,.28)],lambda u,w:ton('#87502f','#a86b42',.5+.5*np.sin(u*23+np.sin(w*31)*2)),U=160),1),'koch_d_b_salat':(lambda:lage(1.12,.08,lambda u,w:ton('#cfe49a','#7fb35c',w**3),.07,10,.05),1),'koch_d_b_tomate':(bu_tomate,1),'koch_d_b_kaese':(bu_kaese,1),'koch_d_b_gurke':(bu_gurke,1),'koch_d_b_sosse':(bu_sosse,1),
 'koch_d_p_teig':(k_(pz_teig,0),1),'koch_d_p_boden':(k_(pz_teig,1),1),'koch_d_p_sosse':(k_(pz_sosse),1),'koch_d_teigkugel':(k_(teigkugel),1),'koch_d_nudelholz':(k_(nudelholz),1),'koch_d_schneider':(k_(schneider),1),**{f'koch_d_ofen_{i}':((lambda i=i:LA.ofen(i)),.75) for i in(0,1,2)},
 **{f'koch_d_taco_{n}_{t}':(k_(taco,i,j),1) for i,n in enumerate(('hart','weich')) for j,t in enumerate(('hinten','vorn'))},
 'koch_d_sahne':(k_(lambda:setz(LA.sahne,0,0,0,1.25)),1),'koch_d_erdbeere':(k_(erdbeer),1),'koch_d_banane':(k_(banan),1),'koch_d_blaubeere':(k_(blau),1),'koch_d_eis':(k_(eiskugel),1),**{f'koch_d_streusel_{i}':(k_(streu,c,a),1) for i,(c,a) in enumerate(((KORALLE,.4),(TUERKIS,1.7),(HONIG,2.6),(LILA,1.0)))},
 'koch_d_gurke':(k_(gurk),1),'koch_d_zwiebel':(k_(roest),1),'koch_d_salami':(k_(salami),1),'koch_d_pilz':(k_(pilz_),1),'koch_d_paprika':(k_(ringel,.16,.04,'#ee8a3c',.18),1),'koch_d_olive':(k_(olive_),1),'koch_d_ananas':(k_(ananas_),1),'koch_d_basilikum':(k_(basil),1),**{f'koch_d_kaese_{i}':(k_(kaes,i),1) for i in(0,1)},'koch_d_salat':(k_(salat_),1),'koch_d_tomate':(k_(tomat),1),'koch_d_hack':(k_(hack_),1),'koch_d_bohnen':(k_(bohnen_),1),'koch_d_mais':(k_(mais_),1),
 **{f'koch_d_klecks_{n}':(k_(b_,(0,0,.04),(.095,.095,.06),c,14),1) for n,c in SO.items()},**{f'koch_d_flasche_{n}':((lambda c=c:flasche(c)),.95) for n,c in SO.items()},
 'koch_d_schale':(schale_,.95),'koch_d_teller':(k_(teller),1),'koch_d_brett':(k_(brett_),1),'koch_d_glocke':(glocke_,.95),'koch_d_muetze':(muetze,.95)}
if __name__=='__main__':
    was=sys.argv[1];FL={'sand':(boden_cafe,'cafe_sand'),'innen':(koch_innen,'koch_innen'),'tisch':(platte,'koch_tisch')}
    if was in FL:teil(was);group('f');FL[was][0]();ebene(FL[was][1],[was],voll=True)
    else:
        for n in [n for n in D4 if was=='dinge' or n.startswith(was) or n in was.split(',')]:f,s=D4[n];teil(n);g=group(n,(0,0,0),0,s);fein(1);f();ebene(n,[n],ref=(0,0,HOCH*s if getattr(f,'liegt',0) else 0))
