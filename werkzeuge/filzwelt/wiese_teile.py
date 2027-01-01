"""Dinge der Einhornwiese und des Ostermarkts. Wird von raeume.py aufgerufen."""
from gemein import *
from dinge import *
import laden as LA
GOLDH='#e8bd62'
def schleife_gross(x,y,z,s,c=ROT):
    for d in(-1,1):s_([cap((x,y,z),(x+d*.42*s,y-.04,z+.2*s),.09*s,.2*s),cap((x+d*.42*s,y-.04,z+.2*s),(x+d*.42*s,y-.04,z-.14*s),.17*s,.15*s)],c,.05*s,.03);s_([cap((x+d*.05*s,y,z-.05*s),(x+d*.26*s,y-.02,z-.62*s),.08*s,.12*s)],c,.03,.025)
    b_((x,y-.1,z),.15*s,'#e58a99',16)
def stall(auf=False):
    w='#f3d9dd';x_((0,.5,.95),(3.3,1.0,1.9),w,.04);x_((0,-.02,.06),(3.4,.12,.14),'#cbb4a6')
    for i in range(14):x_((-1.54+i*.237,-.03,.98),(.215,.06,1.8),(w,'#fbeef0')[i%2],.02)
    H_=1.35;n=9
    for s in(-1,1):
        an=math.atan2(H_,1.95)
        for r in range(n):
            q=(r+.5)/n;x=s*(1-q)*1.95;z=1.82+q*H_
            for k in range(3):x_((x,-.2+k*.52,z),(math.hypot(1.95,H_)/n*1.4,.55,.13),('#8f7fbb','#a594cc','#7f6fae')[(r*2+k)%3],.03,(0,s*an,0))
    V=[[-1.65,0,1.88],[1.65,0,1.88],[0,0,3.0]];mesh(V,[[0,1,2]],'#fbeef0',F(),solid=.08);[b_((s*1.95*(1-q/9.),-.34,1.84+q/9.*H_-.07),(.12,.07,.12),CREME,12) for s in(-1,1) for q in range(9)]
    herz(0,-.12,2.32,.27,ROSA,.3);b_((0,-.3,3.24),.16,GOLDH,16)
    for s in(-1,1):
        x_((s*.78,-.07,.92),(1.2,.05,1.55),'#7a4f45' if auf else '#fff3e2',.02);r_([(s*.78-.6,-.12,.1),(s*.78-.6,-.12,1.68),(s*.78+.6,-.12,1.68),(s*.78+.6,-.12,.1)],.05,CREME)
        if auf:
            s_([ell((s*.78,-.16,.2),(.5,.16,.16)),ell((s*.78-.2,-.2,.3),(.24,.12,.14))],'#e9cf8a',.04,.03);x_((s*1.52,-.34,.9),(.08,.55,1.5),'#d98a90',.02,(0,0,s*-.35));r_([(s*.78-.55,-.12,1.5),(s*.78-.3,-.13,1.4),(s*.78,-.13,1.36),(s*.78+.3,-.13,1.4),(s*.78+.55,-.12,1.5)],.022,CREME);[b_((s*.78+dx,-.14,z),.07,c,10) for dx,z,c in((-.3,1.38,HONIG),(0,1.33,ROSA),(.3,1.38,BLAU))]
        else:
            x_((s*.78,-.12,.9),(1.08,.07,1.5),'#d98a90',.03);[r_([(s*.78-.45*d,-.18,.3),(s*.78+.45*d,-.18,1.45)],.04,CREME) for d in(-1,1)]
    if not auf:schleife_gross(0,-.28,1.02,1.5)
def huerde(farben=((ROSA,CREME),(BLAU,CREME),(LILA,CREME))):
    for s in(-1,1):x_((s*.85,0,.45),(.14,.2,.9),CREME,.03);b_((s*.85,0,.97),.12,HONIG,14)
    for i,z in enumerate((.3,.55,.78)):
        for k in range(6):r_([(-.8+k*.267,0,z),(-.8+(k+1)*.267,0,z)],.062,farben[i][k%2])
def trog():
    s_([cap((-.55,0,.3),(.55,0,.3),.3,.3)],HOLZ,.03,.03);x_((0,0,.55),(1.55,.6,.12),'#cf9d66',.04);s_([ell((0,-.02,.6),(.62,.2,.05))],'#8ec3dd',.02,.02);[x_((s*.5,-.05,.08),(.14,.5,.18),HOLZ) for s in(-1,1)]
def heu():
    s_([ell((0,0,.28),(.7,.45,.36)),ell((.05,0,.6),(.42,.34,.3)),ell((-.35,-.1,.2),(.4,.35,.25))],'#e9cf8a',.1,.03);r=np.random.default_rng(4);[r_([(a:=r.uniform(-.6,.6),-.4+.3*abs(a)*.5,b:=r.uniform(.1,.6)),(a+.12,-.5+.2*abs(a),b+.12),(a+.2,-.52,b+.2)],.014,('#f3dfa6','#d9b45f')[i%2]) for i in range(26)]
def karotte_(x,y,s=1):s_([cap((x,y,.05),(x,y,.24*s),.07,.1)],'#ee8f4a',.02,.02);[r_(spl([(x,y,.28*s),(x+d*.06,y,.4*s),(x+d*.15,y-.03,.52*s)],8),.024,'#7fa863') for d in(-1,0,1)]
def beet():
    s_([ell((0,0,.05),(1.0,.45,.14))],'#8a5a3c',.03,.03);[karotte_(x,y) for x,y in((-.7,.05),(-.35,-.12),(0,.08),(.35,-.12),(.7,.05))]
def buersten():
    x_((0,0,.42),(.7,.5,.84),'#a9c3a0',.05);x_((0,0,.87),(.84,.62,.08),HOLZ,.03);herz(0,-.28,.45,.15,CREME,.2)
    for x,c in((-.22,ROSA),(.2,BLAU)):s_([cap((x,-.02,.95),(x+.03,-.02,1.28),.045,.05),ell((x+.04,-.02,1.46),(.14,.08,.2))],c,.03,.018);[b_((x+.04+dx,-.1,1.4+dz),.024,CREME,8) for dx in(-.06,0,.06) for dz in(0,.1)]
def schmuckstand():
    x_((0,.1,.34),(1.5,.6,.68),'#fff3e2',.04);[x_((-.62+i*.248,-.21,.34),(.2,.04,.58),(LILA,CREME)[i%2],.02) for i in range(6)];x_((0,.06,.71),(1.66,.74,.08),HOLZ,.03)
    for s in(-1,1):r_([(s*.72,.25,.7),(s*.72,.25,1.85)],.045,HOLZ)
    r_([(-.78,.25,1.82),(0,.25,1.86),(.78,.25,1.82)],.05,HOLZ);[b_((s*.8,.25,1.84),.08,ROSA,12) for s in(-1,1)]
    for x,cs in((-.4,(ROSA,CREME,HONIG,LILA)),(.38,(HONIG,'#ffe08a',CREME))):
        a=np.arange(9)*2*np.pi/9;r_([(x+.21*math.cos(q),.2,1.45+.21*math.sin(q)) for q in np.linspace(0,2*np.pi,30)],.03,'#7fa863');[blume(x+.22*math.cos(q),.14,1.45+.22*math.sin(q),.065,cs[i%len(cs)]) for i,q in enumerate(a)]
    schleife_gross(-.45,-.1,.92,.42,ROT);schleife_gross(.0,-.1,.92,.42,BLAU);x_((.5,-.05,.85),(.42,.34,.2),ROSA,.06);x_((.5,-.05,.97),(.4,.32,.06),'#6f66ab',.03)
def album():
    [r_([(s*.34,-.1,0),(s*.2,.1,.95)],.05,HOLZ) for s in(-1,1)];r_([(0,.5,0),(0,.15,.95)],.05,HOLZ)
    for t in range(1):
        G.on=True;x_((0,0,1.16),(1.12,.13,.86),'#8f7fbb',.04,(-.22,0,0));x_((0,-.05,1.17),(1.02,.1,.78),CREME,.02,(-.22,0,0));x_((0,-.13,1.19),(1.06,.05,.84),'#a594cc',.03,(-.22,0,0));herz(0,-.2,1.2,.2,ROSA,.25);[b_((x,-.19-(z-1.19)*-.2,z),.04,HONIG,10) for x in(-.44,.44) for z in(.88,1.5)]
def teich():
    s_([ell((0,0,.02),(1.05,.6,.07))],'#8ec3dd',.02,.03);a=np.arange(17)*2*np.pi/17;[b_((1.1*math.cos(q),.64*math.sin(q),.07),(.15,.13,.11),('#d9cfc6','#c4b8b0','#e6ddd3')[i%3],12) for i,q in enumerate(a)];s_([ell((-.4,-.15,.1),(.22,.14,.025))],'#7fa863',.01,.016);s_([ell((.45,.15,.1),(.2,.12,.025))],'#8fb573',.01,.016);blume(-.42,-.2,.2,.11,ROSA)
def frosch():
    s_([ell((0,0,.2),(.24,.2,.2)),ell((-.2,-.06,.1),(.12,.16,.09)),ell((.2,-.06,.1),(.12,.16,.09)),ell((-.1,-.04,.4),(.075,.07,.08)),ell((.1,-.04,.4),(.075,.07,.08))],'#8fbf6a',.04,.016);[auge((s*.1,-.11,.42),.035) for s in(-1,1)];mund(-.2,.22,.1,'#4f7a3a',.011,.035);[b_((s*.16,-.16,.22),(.035,.02,.025),'#f0a58a',10) for s in(-1,1)]
def seepferd():
    s_([cap((0,0,.75),(.05,0,.5),.16,.17),cap((.05,0,.5),(.0,0,.22),.15,.09),cap((0,0,.22),(-.16,-.02,.1),.075,.05),cap((-.05,0,.86),(-.24,-.05,.8),.13,.065)],LILA,.05,.016);auge((-.1,-.13,.9),.032);LA_=lin('#f3c766');l_([(.055,0),(.004,.26)],'#f3c766',(-.0,0,.98),20,10);[b_((.17+.02*math.sin(i),0,.95-i*.1),(.07,.04,.07),(ROSA,HONIG,BLAU)[i%3],10) for i in range(6)]
def karottenkiste():pass
def gras():
    r=np.random.default_rng(8);G.L=.03
    for i in range(34):x=r.uniform(-.42,.42);h=r.uniform(.2,.46)*(1-.5*abs(x));r_(spl([(x,r.uniform(-.08,.08),0),(x+r.uniform(-.03,.03),-.02,h*.6),(x+r.uniform(-.13,.13),-.05,h)],7),np.linspace(.035,.008,7),('#8bb06f','#9fc07e','#79a05f')[i%3],6)
# ---- Ostermarkt
EIER={'rosa':('#ee9aac','#fff3e2','s'),'blau':('#8db9d9','#fff3e2','d'),'gelb':('#f4cf6a','#e58a99','z'),'lila':('#b99ad8','#f6dd7a','d'),'gruen':('#9cc58a','#fff3e2','s')}
def eifarbe(c,teil_=None):
    a,b,m=EIER[c]
    def f(P):
        x,y,z=P.T;an=np.arctan2(y,x);t=((np.sin(z*30)>.45)*1. if m=='s' else (.3-np.hypot((an*6/(2*np.pi)+.5*(np.floor(z*7)%2))%1-.5,(z*7)%1-.5))*9 if m=='d' else (np.abs(((z*4.5+.22*np.abs(((an*7/(2*np.pi))%1)-.5)*2)%1)-.5)<.15)*1.);return mix(np.tile(lin(a),(len(P),1)),lin(b),t)
    return f
def ei_(c,teil_='ganz'):
    w0,w1={'ganz':(0,1),'unten':(0,.5),'oben':(.5,1)}[teil_];f=eifarbe(c);zack=lambda u:.045*np.sign(np.sin(u*7))*np.abs(np.sin(u*7))**.6 if teil_!='ganz' else 0*u
    def fl(u,w):
        q=w0+(w1-w0)*w+(zack(u)*(w if teil_=='unten' else 1-w));q=np.clip(q,0,1)*np.pi;r=.26*np.sin(q)*(1+.13*np.cos(q));return r*np.cos(u),r*np.sin(u),.34-.34*np.cos(q)
    V,Fa,u,w=grid(90,50,fl);mesh(V,Fa,f(V),F(),**({} if teil_=='ganz' else dict(solid=.02)))
def kueken():
    s_([ell((0,0,.2),(.2,.2,.19)),ell((0,-.05,.43),(.16,.15,.15)),ell((-.19,.02,.22),(.05,.11,.08)),ell((.19,.02,.22),(.05,.11,.08))],'#f8d767',.04,.016);[auge((s*.07,-.18,.47),.028) for s in(-1,1)];s_([cap((0,-.18,.41),(0,-.27,.40),.04,.012)],'#ee9a4a',.01,.01);[r_([(s*.07,-.05,.05),(s*.07,-.12,.015),(s*.09,-.18,.015)],.018,'#ee9a4a') for s in(-1,1)];r_(spl([(0,-.03,.56),(.02,-.03,.63),(.06,-.03,.66)],5),.014,'#f8d767')
def huhn():
    import dinge as D
    a=np.linspace(0,2*np.pi,50);[r_(np.stack([(.5+.035*j)*np.cos(a),(.42+.03*j)*np.sin(a),0*a+.06+j*.09],-1),.06,(HOLZ,'#cf9d66')[j%2]) for j in range(4)]
    s_([ell((0,0,.55),(.42,.36,.33)),cap((-.2,-.08,.7),(-.3,-.14,1.02),.2,.17),cap((.3,.05,.65),(.5,.08,.95),.16,.1)],'#fff6ea',.08,.02);s_([ell((.1,-.33,.56),(.23,.07,.16))],'#f3dcc4',.03,.018);[b_((-.3+dx,-.14,1.2+dz),.065,ROT,10) for dx,dz in((-.07,0),(0,.04),(.07,0))];s_([cap((-.42,-.24,1.02),(-.53,-.3,1.0),.05,.014)],'#ee9a4a',.01,.012);b_((-.4,-.27,.92),(.04,.03,.07),ROT,10);auge((-.29,-.32,1.07),.032);auge((-.43,-.2,1.08),.024)
def drehorgel():
    x_((0,0,.72),(1.0,.6,.75),'#d9697c',.04);x_((0,0,1.12),(1.12,.7,.09),HONIG,.03);x_((0,0,.33),(1.08,.66,.08),HONIG,.03);[r_([(-.36+i*.12,-.33,.82-.02*abs(i-3)*0),(-.36+i*.12,-.33,1.02+.0*i)],.045,('#f6dd9a','#fff3e2')[i%2]) for i in range(7)];blume(0,-.34,.58,.14,CREME)
    r_([(.5,0,.75),(.68,0,.75),(.68,0,.95)],.035,GOLDH);b_((.72,0,.97),.07,ROSA,12);[D_rad(s*.36) for s in(-1,1)];r_([(-.5,.1,.45),(-.85,.1,.75),(-.95,.1,.8)],.04,HOLZ)
    x_((0,0,1.2),(.6,.4,.06),CREME,.02);[b_((x,-.05,1.27),(.07,.07,.09),c,12) for x,c in((-.2,'#ee9aac'),(0,'#8db9d9'),(.2,'#f4cf6a'))]
def D_rad(x):rad(x,-.28,.24,.24,.07,HOLZ)
def osterbaum():
    s_([cap((0,0,.12),(0,0,.42),.2,.25)],'#c9857a',.03,.02);r_(spl([(0,0,.4),(.03,0,1.1),(-.02,0,1.9)],12),np.linspace(.06,.035,12),BRAUN)
    A=[((0,0,1.0),(-.5,-.05,1.45)),((0,0,1.1),(.52,-.05,1.5)),((0,0,1.4),(-.42,0,1.95)),((0,0,1.45),(.4,0,2.05)),((0,0,1.8),(-.08,0,2.3)),((0,0,.85),(.45,-.1,1.05))]
    for i,(a,b) in enumerate(A):
        a,b=np.array(a),np.array(b);r_(spl([a,(a+b)/2+[0,0,-.03],b],8),.03,BRAUN);[b_(a+(b-a)*q+[0,-.04,.05],(.06,.03,.045),'#9cc58a',8) for q in(.5,.75,1.)];p=b+[0,-.03,-.24];r_([b,p+[0,0,.12]],.008,CREME);b_(p,(.1,.1,.135),list(EIER.values())[i%5][0],16)
def tulpen():
    x_((0,0,.14),(1.5,.5,.28),HOLZ,.04);s_([ell((0,0,.28),(.7,.2,.05))],'#8a5a3c',.01,.03)
    for i in range(7):
        x=-.6+i*.2;h=.62+.1*math.sin(i*2.1);c=(ROT,HONIG,ROSA,LILA)[i%4];r_([(x,0,.25),(x,-.02,h*.7),(x,0,h)],.024,'#7fa863');s_([ell((x,-.02,h+.09),(.085,.08,.11)),cap((x-.05,-.02,h+.12),(x-.07,-.02,h+.2),.03,.012),cap((x+.05,-.02,h+.12),(x+.07,-.02,h+.2),.03,.012),cap((x,-.04,h+.12),(x,-.05,h+.21),.03,.012)],c,.02,.014);s_([cap((x+.04,-.04,.3),(x+.11,-.06,.55),.04,.012)],'#8fb573',.01,.014)
def marktstand():
    x_((0,.1,.45),(2.3,.8,.9),'#fff3e2',.04);[x_((-1.03+i*.229,-.33,.45),(.2,.05,.82),('#9cc58a','#fff6ea')[i%2],.02) for i in range(10)];x_((0,.05,.94),(2.5,1.0,.1),HOLZ,.03)
    for s in(-1,1):r_([(s*1.12,-.3,.95),(s*1.12,-.3,2.25)],.05,CREME);r_([(s*1.12,.4,.95),(s*1.12,.4,2.6)],.05,CREME)
    alt=G.cur;g=group('m',(0,0,2.6),0,1);g.parent=alt;LA.markise(2.75,1.15,10,'#f0b45e');G.cur=alt
    a=np.linspace(0,2*np.pi,30)
    for k,(x,cs) in enumerate(((-.75,('rosa','blau','gelb')),(0,('lila','gruen','rosa')),(.75,('gelb','lila','blau')))):
        [r_(np.stack([x+(.26+.03*j)*np.cos(a),-.12+(.2+.02*j)*np.sin(a),0*a+1.03+j*.07],-1),.04,(HOLZ,'#cf9d66')[j%2]) for j in range(3)];[b_((x+dx,-.14+dy,1.27+dz),(.105,.1,.13),EIER[c][0],14) for (dx,dy,dz),c in zip(((-.13,0,0),(.13,0,0),(0,-.04,.08)),cs)]
def hasenkorb():
    a=np.linspace(0,2*np.pi,50);[r_(np.stack([(.46+.035*j)*np.cos(a),(.38+.03*j)*np.sin(a),0*a+.07+j*.11],-1),.068,(HOLZ,'#cf9d66')[j%2]) for j in range(5)];r_([(.58*math.cos(q),0,.5+.75*math.sin(q)) for q in np.linspace(0,np.pi,24)],.05,HOLZ);schleife_gross(.0,-.12,1.26,.42,ROSA);[b_((x,-.12,.62),(.13,.12,.16),c,14) for x,c in((-.24,'#8db9d9'),(.05,'#f4cf6a'),(.3,'#b99ad8'))]
def schubkarre():
    s_([cap((-.35,0,.55),(.35,0,.55),.3,.3)],'#8db9d9',.03,.03);x_((0,0,.78),(1.25,.66,.08),'#a9cbe0',.03);rad(-.75,-.1,.24,.24,.1,ROSA);[r_([(.4,y,.5),(.85,y,.62),(1.1,y,.66)],.04,HOLZ) for y in(-.25,.25)];r_([(.45,-.2,.45),(.5,-.2,.02)],.045,HOLZ);[blume(x,-.2,z,.13,c) for x,z,c in((-.42,.98,ROSA),(-.12,1.08,HONIG),(.18,.98,LILA),(.45,1.04,ROT),(.02,.88,CREME))]

# ---- Einhornwiese: vier Bereiche nebeneinander. Jeder wird für sich von vorn gerendert (raeume.py einhornwiese1 bis 4), der Himmel mit den Hügeln
# in einem Stück (wiese_weit.py). packe.py wiese setzt alles zusammen. Mitte des Bereichs = Bühnenpunkt 800 + VERSATZ.
VERSATZ=(-3150,-1050,1050,3150)
def wiesenboden(k):
    """Gras mit einem eigenen Fleck je Bereich, damit man sie auf einen Blick unterscheidet."""
    teil('boden');group('w');G.vd=np.array([0,.3,-1.]);G.cap=360000;G.dens,G.L,G.r=5200,.11,.0032;o=k*7.3
    V,Fa,u,w=grid(330,180,lambda u,w:((u/(2*np.pi)-.5)*27,-6+15*w,.03*np.sin(u*9+o)*np.sin(w*40+o)-.02),wrap=False);x,y=V[:,0],V[:,1]
    col=mix(np.tile(lin('#a5c583'),(len(V),1)),lin('#93b676'),.5+.5*np.sin(x*1.1+o+2*np.sin(y*.9+o)));rand=.07*np.sin(np.arctan2(y-1.5,x)*7+o)+.04*np.sin(np.arctan2(y-1.5,x)*13)
    f=lambda cx,cy,rx,ry,c,h=7:mix(col,lin(c),np.clip((1+rand-np.hypot((x-cx)/rx,(y-cy)/ry))*h,0,1))
    if k==1:col=f(0,1.75,2.9,1.35,'#8fae6c')
    if k==2:col=f(0,2.2,1.5,1.5,'#ecd9b0');col=f(0,.6,1.0,1.6,'#ecd9b0')
    if k==3:col=f(-1.3,2.5,2.6,.95,'#e6d08e')
    if k==4:col=f(.2,1.55,4.1,1.75,'#ecd3a4',9)
    mesh(V,Fa,col,F());G.vd=np.array([0,1.,0]);G.cap=110000
def teich_gross():
    s_([ell((0,0,.02),(1.75,.78,.07)),ell((-.8,.2,.02),(1.0,.6,.07)),ell((.95,-.15,.02),(.95,.55,.07))],'#8ec3dd',.05,.035)
    r=np.random.default_rng(5);a=np.linspace(0,2*np.pi,33)[:-1]
    for i,q in enumerate(a):
        c,s=math.cos(q),math.sin(q);b_(((1.9+.08*math.sin(3*q+1))*c,(.86+.05*math.sin(2*q))*s,.07),(.17+r.uniform(-.03,.04),.14,.11+r.uniform(-.02,.03)),('#d9cfc6','#c4b8b0','#e6ddd3')[i%3],12)
    for x,y,g in((-.95,-.1,.27),(-.5,.32,.2),(.75,.2,.24),(1.15,-.22,.2)):s_([ell((x,y,.1),(g,g*.62,.025))],'#7fa863',.01,.016)
    blume(-.95,-.2,.22,.14,ROSA);blume(.78,.1,.21,.12,CREME)
def schilf():
    r=np.random.default_rng(3)
    for i in range(11):
        x=-.5+i*.1;h=r.uniform(.8,1.45);b=x+r.uniform(-.1,.1);y=r.uniform(-.12,.12);r_(spl([(x,y,0),((x+b)/2,y,h*.55),(b,y,h)],8),.022,'#8bb06f',7)
        if i%2:s_([cap((b,y,h-.04),(b+.01,y,h+.24),.062,.055)],'#9a6a44',.02,.014)
    for i in range(12):x=r.uniform(-.55,.55);h=r.uniform(.5,1.0);r_(spl([(x,-.1,0),(x*1.1,-.14,h*.6),(x*1.35,-.2,h)],8),np.linspace(.045,.01,8),('#8bb06f','#9fc07e','#79a05f')[i%3],6)
def startbogen():
    """Eingang zum Einhornreiten: hoher Bogen mit Stern, Wimpeln und Blumen."""
    B=1.22;H=1.75;q=np.linspace(np.pi,0,25);P=[(-B,0,.1),(-B,0,.6),(-B,0,1.15)]+[(B*math.cos(a),0,H+B*.78*math.sin(a)) for a in q]+[(B,0,1.15),(B,0,.6),(B,0,.1)];P=np.array(spl(P,46))
    for i in range(len(P)-1):r_([P[i],P[i+1]],.145,(ROSA,CREME)[i//3%2],12)
    for s in(-1,1):
        x_((s*B,0,.09),(.6,.5,.18),HOLZ,.04)
        for x,y,c in((-.24,-.24,HONIG),(0,-.3,LILA),(.24,-.24,ROT)):blume(s*B+x,y,.3,.12,c)
        b_((s*B,-.12,H-.05),.17,HONIG,16)
    a=np.arange(5)*1.2566+np.pi/2;z=H+B*.78+.1;s_([cap((0,-.2,z),(.36*math.cos(t),-.2,z+.36*math.sin(t)),.17,.06) for t in a],'#f6cf6a',.05,.02);[auge((s*.1,-.37,z+.03),.034) for s in(-1,1)];mund(-.37,z-.05,.07)
    k=np.linspace(-B+.1,B-.1,15);zz=lambda x:H+.02-.34*(1-(x/B)**2);r_([(x,-.06,zz(x)) for x in k],.018,CREME,6)
    for i,x in enumerate(k[1:-1:2]):V=[[x-.12,-.08,zz(x)],[x+.12,-.08,zz(x)],[x,-.08,zz(x)-.3]];mesh(V,[[0,1,2]],(BLAU,HONIG,LILA,ROT)[i%4],F(),solid=.05)
def tonne():
    l_([(.01,0),(.27,0),(.33,.3),(.27,.62),(.24,.62),(.24,.5),(.01,.5)],HOLZ);[r_(np.stack([(.31)*np.cos(t:=np.linspace(0,2*np.pi,40)),.31*np.sin(t),0*t+z],-1),.03,HONIG,8) for z in(.14,.47)];[b_((x,y,.6),.12,c,14) for x,y,c in((-.1,-.08,ROT),(.11,-.06,'#a9c78e'),(0,.1,ROT))]
def bereich(name,d,H_):
    k=int(name[-1]);L=lambda f,*a:(lambda:f(*a));wiesenboden(k)
    if k==1:                                                                       # Teich
        d('wolke2',L(H_.wolke),-1.6,7,4.7,1.1);d('baum3',L(H_.baum,'#b7d09a',False),2.6,4.1,0,1.2);d('schilf',L(schilf),-2.35,2.75,0,1.0);d('pilz',L(H_.pilz,LILA),-2.95,1.5,0,1.1)
        d('teich',L(teich_gross),0,1.95,0,1.0);d('frosch',L(frosch),2.3,1.2,0,.95);d('blumen',L(H_.blumen,((-.25,.5,ROSA),(.0,.7,LILA),(.25,.45,HONIG))),2.95,1.9,0,.95);d('seepferd',L(seepferd),0,0,0)
    if k==2:                                                                       # Stall mit Bürsten, Schmuck und Album
        d('sonne',L(H_.sonne),3.4,7,4.75,.95);d('stall',[L(stall),L(stall,True)],-.15,3.4,0,.98)
        d('album',L(album),-3.25,2.7,0,1.0);d('buersten',L(buersten),-2.1,1.75,0,.95);d('schmuckstand',L(schmuckstand),2.55,2.35,0,1.0)
    if k==3:                                                                       # Futterplatz
        d('wolke',L(H_.wolke),1.7,7,4.85,.95);d('baum',L(H_.baum),-2.85,4.0,0,1.25);d('baum2',L(H_.baum,'#a9c78e'),2.8,4.1,0,1.2)
        d('heu',L(heu),-2.3,2.5,0,1.1);d('trog',L(trog),-.3,2.9,0,1.05);d('tonne',L(tonne),1.15,3.1,0,1.1);d('beet',L(beet),2.35,1.7,0,1.05)
    if k==4:                                                                       # Reitplatz mit dem Eingang zum Einhornreiten
        d('wolke3',L(H_.wolke),-.4,7,4.6,.8)
        for i,n in enumerate(('zaun','zaun2','zaun3')):d(n,L(H_.zaun),.0+i*1.65,4.15,0,1.0)
        d('startbogen',L(startbogen),-2.35,2.75,0,1.02);d('huerde',L(huerde),.35,1.75,0,1.0);d('huerde2',L(huerde,((HONIG,CREME),(ROT,CREME),(SALBEI,CREME))),2.35,2.3,0,1.0)
        d('blumen2',L(H_.blumen,((-.25,.5,CREME),(.0,.65,ROT),(.25,.42,BLAU))),3.15,1.6,0,.9)
