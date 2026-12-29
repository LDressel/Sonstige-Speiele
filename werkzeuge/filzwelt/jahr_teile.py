"""Sommer, Herbst und Winter der Jahreszeitenwelt. Wird von raeume.py aufgerufen (Frühling: wiese_teile.py)."""
from gemein import *
from dinge import *
import laden as LA,fluegel as FL,wiese_teile as WT,assets as AS
ORANGE,GRUEN,WEISS,EIS='#e8964a','#7fa863','#f6f8fc','#a9d3ea'
L=lambda f,*a,**k:(lambda:f(*a,**k))
# ---------- Sommer
def reihe(hs=(1.5,1.85,1.6)):[AS.sunflower((-.62+i*.62,.1*(-1)**i,0),h,.36) for i,h in enumerate(hs)]
def knospe(st):
    """0 = schlapp und zu, 1 = halb offen, 2 = blüht"""
    s_([ell((0,0,.02),(.3,.2,.07))],'#8a5a3c',.03,.02)
    if st==0:
        r_(spl([(0,0,.03),(.02,0,.35),(-.06,0,.56),(-.2,-.02,.5)],14),.04,'#9aa863');s_([ell((-.25,-.03,.42),(.12,.11,.15))],GRUEN,.03,.015);s_([cap((-.25,-.05,.32),(-.26,-.05,.27),.05,.02)],HONIG,.01,.012)
    elif st==1:
        r_(spl([(0,0,.03),(.03,0,.4),(0,0,.8)],12),.045,GRUEN);[s_([cap((.13*math.cos(a),-.02,.93+.0*a),(.24*math.cos(a),-.04,.98+.2*math.sin(a)),.06,.02)],HONIG,.02,.012) for a in np.linspace(.1,3.04,6)];s_([ell((0,0,.9),(.17,.15,.15))],'#8fb573',.03,.014)
    else:AS.sunflower((0,0,.02),.95,.36);[auge((s*.07,-.17,1.09),.028) for s in(-1,1)];mund(-.17,1.02,.06,'#ffe0a8',.012,.035)
    for s in(-1,1):s_([ell((s*.17,-.02,.22),(.15,.03,.07))],GRUEN if st else '#9aa863',.01,.012)
def giesskanne():
    l_([(.01,0),(.27,0),(.3,.06),(.27,.5),(.24,.52),(.01,.5)],BLAU);r_(spl([(-.24,0,.16),(-.44,0,.34),(-.6,0,.62)],12),np.linspace(.075,.05,12),BLAU);b_((-.63,0,.66),(.13,.12,.07),HONIG,16)
    r_(spl([(.24,0,.42),(.5,0,.42),(.46,0,.16),(.26,0,.12)],18),.04,HONIG);r_(spl([(-.18,0,.5),(0,0,.74),(.18,0,.5)],14),.04,HONIG);herz(0,-.29,.27,.1,CREME,.25)
def vogelscheuche():
    r_([(0,0,0),(0,0,1.0),(0,0,2.0)],.06,HOLZ);r_([(-.85,0,1.45),(0,0,1.45),(.85,0,1.45)],.05,HOLZ);s_([cap((0,0,.85),(0,0,1.4),.36,.22),cap((-.1,0,1.45),(-.62,0,1.45),.15,.13),cap((.1,0,1.45),(.62,0,1.45),.15,.13)],'#8db0cf',.05,.02)
    x_((.16,-.33,1.05),(.2,.04,.2),ROSA,.02,(0,.2,0));x_((-.14,-.3,1.3),(.16,.04,.16),HONIG,.02,(0,-.2,0));[r_([(s*.72,0,1.45),(s*(.9+.03*i),-.02,1.38+.05*i)],.018,'#e9cf8a') for s in(-1,1) for i in range(5)]
    b_((0,-.02,1.82),(.27,.25,.26),'#ecd3a4',24);[auge((s*.1,-.255,1.87),.035) for s in(-1,1)];b_((0,-.28,1.79),.035,ORANGE,10);mund(-.265,1.71,.09,'#8a4a40',.013,.04);[b_((s*.17,-.21,1.75),(.045,.02,.03),ROSA,10) for s in(-1,1)]
    l_([(.46,2.0),(.46,2.04),(.24,2.08),(.17,2.4),(.01,2.44)],'#d9b05a');r_([(.24*math.cos(a),.24*math.sin(a),2.1) for a in np.linspace(0,6.283,30)],.035,ROT);AS.sunflower((.2,-.24,2.1),.02,.13)
def muehle():
    l_([(.01,0),(.62,0),(.6,.1),(.4,1.75),(.01,1.76)],CREME);l_([(.5,1.72),(.5,1.8),(.02,2.35)],ROT);x_((0,-.56,.32),(.34,.12,.62),HOLZ,.04);x_((0,-.48,1.1),(.26,.08,.28),'#bfe0ea',.04);r_([(0,-.3,1.72),(0,-.6,1.72)],.06,HOLZ)
def muehlrad():
    for q in range(4):
        a=q*math.pi/2+.4;u=np.array([math.cos(a),0,math.sin(a)]);v=np.array([-math.sin(a),0,math.cos(a)]);r_([u*.05,u*.5,u*1.0],.035,HOLZ);P=[u*.3+v*.03,u*.98+v*.03,u*.98+v*.3,u*.3+v*.3];mesh([list(p) for p in P],[[0,1,2,3]],(ROSA,HONIG,BLAU,LILA)[q],F(),solid=.04)
    b_((0,-.05,0),.1,ROT,14)
def bienenstock():
    x_((0,0,.42),(.95,.6,.09),HOLZ,.03);[r_([(s*.36,y,.4),(s*.4,y,0)],.045,HOLZ) for s in(-1,1) for y in(-.18,.18)]
    a=np.linspace(0,2*np.pi,40);[r_(np.stack([R*np.cos(a),R*.9*np.sin(a),0*a+.54+i*.13],-1),.085,('#eebf5e','#e0a945')[i%2]) for i,R in enumerate((.36,.38,.36,.31,.23,.12))];s_([ell((0,0,.8),(.34,.3,.38))],'#e0a945',.03,.03);kreis(0,-.42,.66,.1,'#6b4030',.05)
def biene():
    s_([ell((0,0,.2),(.2,.15,.15))],lambda V:mix(np.tile(lin('#f3c14e'),(len(V),1)),lin('#5a4030'),(np.sin(V[:,0]*32)>.25)*1.),.03,.012);auge((-.15,-.09,.24),.026);[s_([ell((.02+.08*s,.0,.41),(.09,.03,.14))],'#eaf3f8',.02,.012) for s in(-1,1)];r_(spl([(-.14,-.04,.31),(-.19,-.05,.4),(-.25,-.05,.42)],6),.012,'#5a4030')
def huegelchen():s_([ell((0,0,.08),(.62,.4,.22)),ell((-.3,-.12,.05),(.25,.2,.13)),ell((.33,-.08,.05),(.25,.2,.13))],'#8a5f42',.09,.025);[b_((x,y,z),.05,'#a57a58',10) for x,y,z in((-.3,-.3,.13),(.2,-.36,.12),(.42,-.22,.12))]
def maulwurf():
    s_([ell((0,0,.3),(.26,.22,.32)),ell((0,-.04,.55),(.2,.19,.17)),cap((0,-.18,.52),(0,-.3,.51),.08,.045)],'#6d6274',.06,.015);b_((0,-.35,.52),.05,ROSA,12);[auge((s*.09,-.2,.63),.022) for s in(-1,1)];[s_([ell((s*.27,-.15,.34),(.09,.06,.11))],'#e9b0a8',.02,.012) for s in(-1,1)];l_([(.21,.68),(.21,.72),(.13,.75),(.12,.84),(.01,.85)],HONIG)
def obststand():
    x_((0,.1,.45),(2.2,.8,.9),'#fff3e2',.04);[x_((-.98+i*.218,-.33,.45),(.19,.05,.82),(HONIG,'#fff6ea')[i%2],.02) for i in range(10)];x_((0,.05,.94),(2.4,1.0,.1),HOLZ,.03)
    for s in(-1,1):r_([(s*1.08,-.3,.95),(s*1.08,-.3,2.2)],.05,CREME);r_([(s*1.08,.4,.95),(s*1.08,.4,2.5)],.05,CREME)
    alt=G.cur;g=group('m',(0,0,2.5),0,1);g.parent=alt;LA.markise(2.65,1.15,10,'#8db9d9');G.cur=alt
    for x,c in((-.75,ORANGE),(0,'#e0576a'),(.75,'#f2d04e')):x_((x,-.1,1.05),(.62,.6,.14),HOLZ,.03);[b_((x+dx,-.12+dy,1.18+dz),.12,c,14) for dx,dy,dz in((-.17,0,0),(.0,-.12,0),(.17,0,0),(-.08,-.02,.15),(.09,-.02,.15))]
# ---------- Herbst
LAUB=('#e39a4e','#cf6f5a','#e8bd5a','#b9684a')
def blattform(c,s=.3):
    t=np.linspace(0,1,25);b=s*.62*np.sin(np.pi*t**.8)**.85*(1+.16*np.sin(t*np.pi*11));z=s*(-.95+2.05*t);V=[[0,-.03,q] for q in z]+[[w,.012,q+.05*s] for w,q in zip(b,z)]+[[-w,.012,q+.05*s] for w,q in zip(b,z)]
    mesh(V,[[k,25+k,26+k,k+1] for k in range(24)]+[[k,k+1,51+k,50+k] for k in range(24)],c,F(),solid=.035);r_([(0,-.035,s*.85),(0,-.05,0),(.02,-.03,-s*1.4)],.017,'#a0613c',8);[r_([(0,-.05,q*s),(d*.3*s,-.045,(q+.24)*s)],.011,'#a0613c',6) for q in(-.45,-.05,.35) for d in(-1,1)]
def laub(gross=True):
    r=np.random.default_rng(3);k=1 if gross else .58;s_([ell((0,0,.13*k),(.6*k,.36*k,.3*k)),ell((-.28*k,-.05,.08),(.36*k,.28*k,.2*k)),ell((.3*k,-.04,.08),(.34*k,.28*k,.2*k))],'#c9824a',.1,.025);alt=G.cur
    for i in range(46 if gross else 22):
        a=r.uniform(0,2*np.pi);q=r.uniform(.1,1);x=.72*k*q*math.cos(a);y=-.38*k*abs(math.sin(a))*q-.08;z=max(.04,.42*k*(1-q*q)+r.uniform(-.02,.05));g=group('b',(x,y,z),0,r.uniform(.42,.62));g.rotation_euler=(r.uniform(-.9,.2),r.uniform(-3,3),r.uniform(-.5,.5));g.parent=alt;blattform(LAUB[i%4])
    G.cur=alt
def kuerbis_(x,y,r,c=ORANGE):
    V,Fa,u,w=grid(120,36,lambda u,w:(x+r*(1+.09*np.abs(np.cos(u*4)))*np.sin(w*np.pi)*np.cos(u),y+r*(1+.09*np.abs(np.cos(u*4)))*np.sin(w*np.pi)*np.sin(u),r*.8-r*.8*np.cos(w*np.pi)));mesh(V,Fa,mix(np.tile(lin(c),(len(V),1)),lin('#c9703a'),(1-np.abs(np.cos(u*4)))*.7),F());r_(spl([(x,y,r*1.5),(x+.02,y,r*1.72),(x+.09,y,r*1.86)],8),.05*r/.4,'#7f8f4a')
def kuerbisse():kuerbis_(-.4,.1,.42);kuerbis_(.42,.05,.34,'#edb052');kuerbis_(.05,-.32,.25,'#e07f45')
def laterne(an=False):
    kuerbis_(0,0,.46);m='#ffe07a' if an else '#7a4632'
    for s in(-1,1):b_((s*.17,-.46,.48),(.075,.05,.085),m,12)
    b_((0,-.5,.37),(.04,.03,.045),m,10);r_(spl([(-.2,-.46,.26),(0,-.51,.19),(.2,-.46,.26)],14),.034,m)
    if an:[b_((s*.17,-.5,.48),(.04,.03,.05),'#fff6c8',10) for s in(-1,1)]
def stumpf():
    l_([(.01,0),(.62,0),(.52,.12),(.46,.62),(.44,.66),(.01,.66)],BRAUN);l_([(.01,.66),(.42,.665),(.01,.69)],'#e3bd8c');a=np.linspace(0,2*np.pi,40);[r_(np.stack([R*np.cos(a),R*np.sin(a),0*a+.69],-1),.012,'#b9854f') for R in(.14,.27)];alt=G.cur;g=group('p',(.55,-.35,0),0,.6);g.parent=alt;import haus as H_;H_.pilz();G.cur=alt
def eichhoernchen():
    c='#c9713f';s_([ell((0,0,.26),(.2,.18,.26)),ell((-.03,-.05,.6),(.18,.17,.16)),cap((-.12,-.03,.7),(-.15,-.03,.84),.045,.015),cap((.07,-.03,.7),(.1,-.03,.84),.045,.015),ell((-.1,-.12,.05),(.09,.13,.05)),ell((.1,-.12,.05),(.09,.13,.05))],c,.05,.014);s_([cap((.2,.08,.12),(.4,.1,.35),.1,.16),cap((.4,.1,.35),(.36,.1,.72),.17,.17),cap((.36,.1,.72),(.2,.1,.86),.15,.09)],'#d98a50',.08,.018);b_((-.02,-.13,.28),(.12,.08,.17),CREME,14);[auge((x,-.2,.64),.027) for x in(-.1,.05)];b_((-.03,-.23,.57),.025,'#5a3528',8);b_((-.02,-.25,.33),(.075,.07,.085),'#8a5a36',14);b_((-.02,-.25,.4),(.08,.075,.04),'#6b4530',14);[s_([cap((s*.16-.01,-.1,.4),(s*.07-.02,-.24,.34),.045,.035)],c,.02,.012) for s in(-1,1)]
def stamm():
    s_([cap((-.75,0,.36),(.75,0,.36),.36,.36)],BRAUN,.02,.025);[s_([ell((x,-.12,.66),(.22,.16,.06))],GRUEN,.02,.018) for x in(-.3,.35)];b_((0,-.33,.36),(.27,.06,.25),'#4f3426',22);a=np.linspace(0,2*np.pi,30);r_(np.stack([.27*np.cos(a),0*a-.35,.36+.25*np.sin(a)],-1),.04,'#c08a58')
def fuchs():
    c='#e08a4a';s_([ell((0,0,.26),(.24,.2,.28)),ell((0,-.04,.6),(.23,.2,.19)),cap((0,-.16,.54),(0,-.32,.5),.1,.035)]+[cap((s*.13,0,.72),(s*.18,0,.92),.075,.012) for s in(-1,1)],c,.05,.014);b_((0,-.15,.3),(.13,.09,.18),CREME,14);[s_([ell((s*.12,-.17,.53),(.08,.06,.07))],CREME,.02,.012) for s in(-1,1)];b_((0,-.36,.51),.035,'#3a2018',10);[auge((s*.09,-.22,.65),.026) for s in(-1,1)]
def drachen():
    V=[(0,0,2.75),(.55,0,2.1),(0,0,1.15),(-.55,0,2.1),(0,-.03,2.1)];[mesh([V[a],V[b],V[4]],[[0,1,2]],c,F(),solid=.05) for a,b,c in((0,1,ROT),(1,2,HONIG),(2,3,BLAU),(3,0,LILA))];[auge((s*.13,-.08,2.2),.035) for s in(-1,1)];mund(-.08,2.02,.1,'#fff3e2',.016,.05);P=spl([(0,0,1.15),(.15,0,.85),(-.08,0,.55),(.0,0,.1)],24);r_(P,.016,CREME,6)
    for i,c in((6,ROSA),(12,HONIG),(18,BLAU)):[s_([cap(P[i],P[i]+[s*.13,0,.04],.02,.05)],c,.01,.012) for s in(-1,1)]
    x_((0,0,.06),(.3,.2,.12),HOLZ,.03)
def apfelkorb():
    a=np.linspace(0,2*np.pi,50);[r_(np.stack([(.42+.035*j)*np.cos(a),(.36+.03*j)*np.sin(a),0*a+.07+j*.11],-1),.068,(HOLZ,'#cf9d66')[j%2]) for j in range(5)];[b_((x,y,z),.16,c,16) for x,y,z,c in((-.28,-.12,.62,ROT),(.05,-.2,.64,'#e6b84a'),(.33,-.08,.62,ROT),(-.1,.12,.7,'#a9bf5f'),(.18,.1,.72,ROT),(.02,-.05,.8,'#d9605a'))]
def holzstapel():
    for x,z in((-.5,.2),(0,.2),(.5,.2),(-.25,.55),(.25,.55),(0,.9)):s_([cap((x,-.35,z),(x,.35,z),.21,.21)],BRAUN,.01,.02);b_((x,-.52,z),(.19,.045,.19),'#e3bd8c',18);r_([(x+.09*math.cos(t),-.575,z+.09*math.sin(t)) for t in np.linspace(0,6.283,20)],.012,'#b9854f',6)
def vogelhaus():
    r_([(0,.1,0),(0,.1,1.5)],.06,HOLZ);x_((0,0,1.72),(.62,.5,.55),'#e9cfa0',.04);[x_((s*.2,-.02,2.1),(.62,.66,.08),ROT,.03,(0,s*.72,0)) for s in(-1,1)];b_((0,-.25,1.74),(.12,.04,.12),'#5a3a2a',16);r_([(0,-.24,1.56),(0,-.42,1.56)],.025,HOLZ,8)
def kastanien():
    l_([(.01,0),(.3,0),(.5,.26),(.47,.29),(.01,.16)],SALBEI);[b_((x,y,z),.11,'#8a4b2c',14) for x,y,z in((-.24,-.1,.3),(0,-.18,.3),(.24,-.08,.3),(-.1,.08,.36),(.14,.08,.36),(.02,-.05,.43))]
def kuerbiskarre():
    s_([cap((-.35,0,.55),(.35,0,.55),.3,.3)],'#a9c3a0',.03,.03);x_((0,0,.78),(1.2,.66,.08),'#bcd2b2',.03);WT.rad(-.7,-.1,.24,.24,.1,HOLZ);r_([(.45,-.2,.45),(.5,-.2,.02)],.045,HOLZ);[r_([(.4,y,.5),(.8,y,.62)],.04,HOLZ) for y in(-.25,.25)];alt=G.cur
    for x,z,s,c in((-.3,.78,.72,ORANGE),(.28,.78,.62,'#edb052'),(0,1.18,.5,'#e07f45')):g=group('k',(x,-.05,z),0,s);g.parent=alt;kuerbis_(0,0,.4,c)
    G.cur=alt
# ---------- Winter
def schnee_(x,y,z,s):s_([ell((x,y,z),(s,s*.7,s*.32)),ell((x-s*.5,y,z-.04*s),(s*.5,s*.5,s*.22)),ell((x+s*.5,y,z-.03*s),(s*.55,s*.5,s*.22))],WEISS,.05,.022)
def tanne(lichter=None,c='#6f9a78'):
    r_([(0,0,0),(0,0,.4)],.14,BRAUN)
    for i,(z,R,h) in enumerate(((.3,.95,1.0),(.85,.76,.9),(1.38,.55,.85))):
        l_([(.01,z),(R,z),(R*1.02,z+.07),(R*.5,z+h*.55),(.02,z+h)],c);
        if lichter is None:l_([(R*.62,z+h*.4),(R*.52,z+h*.56),(R*.3,z+h*.78),(.02,z+h+.05)],WEISS)
    if lichter is None:return
    r=[ROT,HONIG,BLAU,ROSA]
    for i,(z,R) in enumerate(((.42,.93),(.97,.74),(1.5,.53))):
        for k in range(6 if i<2 else 4):
            n=6 if i<2 else 4;a=-math.pi*(k+.5)/n;x,y=R*math.cos(a)*1.02,R*math.sin(a)*1.02;b_((x,y,z+.02),.075 if not lichter else .085,r[(k+i)%4],14)
            if lichter:b_((x*.86,y*.9-.04,z+.24),.06,'#fff2a8',12)
            else:b_((x*.86,y*.9-.04,z+.24),.045,'#b9b08a',10)
    AS.star((0,0,2.42),.24,.08,'#ffe58a' if lichter else '#e2bd62',F())
def lebkuchenhaus():
    c='#b9764a';x_((0,.1,.65),(1.7,1.0,1.3),c,.05);V=[[-.85,-.42,1.28],[.85,-.42,1.28],[0,-.42,2.1]];mesh(V,[[0,1,2]],c,F(),solid=.08)
    for s in(-1,1):
        an=math.atan2(.85,.95)
        for q in range(4):p=(q+.5)/4;x_((s*(1-p)*1.05,.05,1.24+p*.95),(.4,1.3,.13),(WEISS,'#f3c9cf')[q%2],.05,(0,s*an,0))
        x_((s*.55,-.42,.72),(.34,.06,.36),'#ffe08a',.04);r_([(s*.55-.2,-.46,.52),(s*.55+.2,-.46,.52),(s*.55+.2,-.46,.92),(s*.55-.2,-.46,.92),(s*.55-.2,-.46,.52)],.03,WEISS)
    x_((0,-.44,.4),(.42,.1,.78),'#7a4630',.05);b_((.12,-.52,.42),.04,HONIG,10);herz(0,-.5,1.55,.17,ROT,.25);[b_((x,-.46,1.2),.06,c_,12) for x,c_ in((-.7,ROSA),(-.42,BLAU),(-.14,HONIG),(.14,ROSA),(.42,BLAU),(.7,HONIG))];x_((.55,.2,2.05),(.26,.26,.6),'#c9857a',.03);b_((.55,.2,2.38),(.2,.18,.09),WEISS,14)
    for s in(-1,1):zuckerstange_(s*1.02,-.4,.75)
def zuckerstange_(x,y,s):P=spl([(x,y,0),(x,y,.6*s),(x,y,1.1*s),(x+.14*s,y,1.34*s),(x+.3*s,y,1.12*s)],40);[r_(P[i*4:i*4+5],.07*s,(ROT,WEISS)[i%2]) for i in range(10) if len(P[i*4:i*4+5])>1]
def zuckerstangen():zuckerstange_(-.2,0,1.2);zuckerstange_(.2,-.1,.95);WT.schleife_gross(0,-.2,.5,.5,'#7fa863')
def weihnachtsstand():
    x_((0,.1,.45),(2.3,.8,.9),'#fff3e2',.04);[x_((-1.03+i*.229,-.33,.45),(.2,.05,.82),('#c9505f','#fff6ea')[i%2],.02) for i in range(10)];x_((0,.05,.94),(2.5,1.0,.1),HOLZ,.03)
    for s in(-1,1):r_([(s*1.12,-.3,.95),(s*1.12,-.3,2.25)],.05,HOLZ);r_([(s*1.12,.4,.95),(s*1.12,.4,2.6)],.05,HOLZ)
    alt=G.cur;g=group('m',(0,0,2.6),0,1);g.parent=alt;LA.markise(2.75,1.15,10,'#c9505f');G.cur=alt;P=spl([(-1.1,-.38,2.1),(-.55,-.4,1.88),(0,-.4,2.05),(.55,-.4,1.88),(1.1,-.38,2.1)],40);r_(P,.014,'#6b7a5a',6);[b_(P[i]+[0,-.02,-.07],.055,('#ffe58a',ROT,'#8db9d9')[k%3],12) for k,i in enumerate(range(2,40,4))]
    for x in(-.75,0,.75):x_((x,-.1,1.04),(.6,.55,.12),HOLZ,.03)
    [herz(-.75+dx,-.28,1.24,.13,'#b9764a',.3) for dx in(-.16,.16)];[b_((dx,-.12,1.2+dz),.11,c,12) for dx,dz,c in((-.16,0,ROT),(.16,0,ROT),(0,.13,'#d9605a'))];[AS.star((.75+dx,-.2,1.24),.15,.05,HONIG,F()) for dx in(-.16,.16)]
def glockenbogen():
    [r_([(s*.75,0,0),(s*.75,0,1.0),(s*.75,0,1.7)],.08,HOLZ) for s in(-1,1)];r_([(-.9,0,1.72),(0,0,1.8),(.9,0,1.72)],.08,HOLZ)
    for x,s in((-.4,.62),(.02,.85),(.44,.62)):r_([(x,-.02,1.75),(x,-.02,1.0+.5*s)],.02,CREME,6);l_([(.3*s,0),(.28*s,.05*s),(.19*s,.18*s),(.15*s,.4*s),(.07*s,.5*s),(.01,.51*s)],HONIG,(x,-.02,1.0),solid=.02);b_((x,-.02,.98),.065*s+.01,BRAUN,12)
    [schnee_(x,0,1.86,.26) for x in(-.55,.55)];WT.schleife_gross(0,-.12,1.82,.5,ROT)
def schlitten():
    [r_(spl([(-.95,y,.45),(-.9,y,.12),(-.5,y,.05),(.3,y,.05),(.8,y,.06)],24),.045,HONIG) for y in(-.28,.28)];[r_([(x,y,.05),(x,y,.36)],.035,HONIG) for x in(-.45,.35) for y in(-.28,.28)];[x_((.0,y,.4),(1.5,.17,.07),ROT,.03) for y in(-.24,0,.24)]
    for x,z,b,h,c,d in((-.35,.44,.5,.42,BLAU,CREME),(.25,.44,.55,.55,'#7fa863',ROT),(-.1,.98,.4,.32,ROSA,HONIG)):x_((x,-.02,z+h/2),(b,.45,h),c,.04);x_((x,-.03,z+h/2),(.09,.47,h+.02),d,.01);WT.schleife_gross(x,-.08,z+h+.04,.32,d)
def iglu():
    V,Fa,u,w=grid(160,40,lambda u,w:(.95*np.cos(w*np.pi/2)*np.cos(u),.7*np.cos(w*np.pi/2)*np.sin(u),.95*np.sin(w*np.pi/2)));q=np.floor(w*5);mesh(V,Fa,mix(np.tile(lin('#e9f1f9'),(len(V),1)),lin('#b4cde2'),((w*5%1<.09)|((u/(2*np.pi)*14+.5*(q%2))%1<.07))*.9),F());s_([cap((0,-.55,.02),(0,-.85,.02),.42,.42)],'#dce8f4',.02,.025);b_((0,-1.24,.12),(.3,.05,.3),'#5f7796',22)
def strassenlaterne(an=False):
    l_([(.01,0),(.24,0),(.2,.1),(.07,.18),(.055,1.9),(.01,1.9)],'#5f6b86');x_((0,0,2.14),(.34,.34,.46),'#ffe58a' if an else '#cfd8e2',.05);[r_([(sx*.17,sy*.17,1.9),(sx*.17,sy*.17,2.38)],.022,'#5f6b86',6) for sx in(-1,1) for sy in(-1,1)];l_([(.32,2.36),(.3,2.42),(.05,2.62),(.01,2.66)],'#5f6b86');schnee_(0,-.02,2.56,.2);WT.schleife_gross(0,-.1,1.6,.42,ROT)
def eisblock(st):
    """0 = heil bis 3 = voller Risse"""
    s_([ell((0,0,.48),(.5,.36,.48)),cap((-.28,0,.2),(-.24,0,.75),.24,.2),cap((.28,0,.2),(.22,0,.7),.24,.2)],EIS,.1,.022);b_((-.24,-.33,.78),(.07,.03,.13),WEISS,10)
    R=([(-.05,.9),(.03,.72),(-.08,.58),(.02,.42)],[(.02,.42),(.2,.36),(.24,.2),(.38,.12)],[(-.08,.58),(-.26,.5),(-.32,.32),(-.44,.26)],[(.03,.72),(.2,.68),(.34,.56)],[(.02,.42),(-.06,.26),(.02,.08)])
    for k in range((0,1,3,5)[st]):r_([(x,-.375+.32*(x*x)+.12*(z-.48)**2-.03,z) for x,z in R[k]],.02+.006*st,WEISS,6)
def scherbe():V=[(-.14,0,0),(.12,-.02,-.05),(.06,0,.2),(0,-.09,.05)];mesh(V,[[0,1,3],[1,2,3],[2,0,3],[0,2,1]],EIS,F(),solid=.02)
def flocke():
    for k in range(3):a=k*math.pi/3;u=np.array([math.cos(a),0,math.sin(a)]);r_([-u*.3,u*0,u*.3],.035,WEISS);[r_([u*s*.18,u*s*.18+np.array([math.cos(a+d*.9),0,math.sin(a+d*.9)])*s*.12],.026,WEISS) for s in(-1,1) for d in(-1,1)]
# ---------- Aufbau
def baue(name,d,H_):
    him,hg,ws={'sommer':(('#9fd0ec','#fdf0cf'),('#c5d083','#aac37a','#d9d488','#a4c27e','#dcd98e'),('#a9c672','#97b965')),'herbst':(('#c3d5de','#fbe3c4'),('#dfae66','#d6a26c','#e5bf77','#d59270','#e2bd7a'),('#c9b46c','#bd9f5c')),'winter':(('#8fa9d3','#f6dce0'),('#dbe5f1','#cbd9ea','#e4ebf4','#d0ddec','#e9eef6'),('#e6ecf5','#d6e0ee'))}[name]
    H_.himmel(*him);teil('himmel');group('hh')
    for q,c in zip(((-13,9,7.5,2.6),(-5,10,7,3.0),(5,10,8,2.7),(14,9,7.5,2.8),(0,8.5,9,1.7)),hg):H_.huegel(*q,c)
    H_.wiese(*ws,{'sommer':'#ead9a6','herbst':'#e0c08a','winter':'#c9d6e6'}[name])
    for o in objs():o['teil']={'himmel':'wand','wiese':'boden'}.get(o['teil'],o['teil'])
    if name=='sommer':
        d('sonne',L(H_.sonne),1.9,7,4.4,1.0);d('wolke',L(H_.wolke),-3.6,7,4.85,.85);d('wolke2',L(H_.wolke),7.4,7,4.6,1.0)
        d('reihe',L(reihe),-5.2,3.9,0,1.1);d('reihe2',L(reihe,(1.7,1.4,1.8)),2.2,4.0,0,1.05);d('reihe3',L(reihe,(1.45,1.8,1.5)),-2.55,4.0,0,1.05);d('zaun',L(H_.zaun),4.1,4.2,0,1.0);d('baum',L(H_.baum),-7.5,4.0,0,1.3)
        d('muehle',L(muehle),6.7,3.9,0,1.25);d('fluegel',L(muehlrad),6.7,3.05,2.15,1.25);d('scheuche',L(vogelscheuche),0,2.9,.0001,1.0);d('stand',L(obststand),-3.6,2.8,0,.98);d('bienen',L(bienenstock),4.6,2.8,0,1.05);d('schirm',L(LA.sonnenschirm),2.55,2.6,0,.85)
        d('teich',L(WT.teich),-6.2,1.6,0,.95);d('frosch',L(WT.frosch),-4.95,1.05,0,.95);d('huegel',L(huegelchen),6.3,1.5,0,1.0);d('maulwurf',L(maulwurf),0,0,0);d('heu',L(WT.heu),-7.6,2.7,0,.8);d('biene',L(biene),3.9,2.2,1.75,1.0);d('biene2',L(biene),5.4,2.3,2.1,.9)
        d('blumen',L(H_.blumen,((-.25,.5,ROT),(.0,.7,CREME),(.25,.45,ROT))),-1.6,2.6,0,.9);d('kanne',L(giesskanne),0,0,0);[d('biene3',L(biene),0,0,0)]
        d('blume',[L(knospe,i) for i in range(3)],0,0,0);return [(reihe,((.55,.8,.5),),-3.3,-3.4,-.6,1.0),(H_.blumen,(((-.25,.5,ROT),(.0,.7,CREME),(.25,.45,LILA)),),3.2,-3.4,-.3,1.8)]
    if name=='herbst':
        d('sonne',L(H_.sonne),-2.2,7,4.4,.95);d('wolke',L(H_.wolke),2.6,7,4.9,.95);d('wolke2',L(H_.wolke),-7.3,7,4.7,1.0)
        d('baum',L(H_.baum,'#e39a4e',False),-4.9,4.0,0,1.35);d('baum2',L(H_.baum,'#cf6f5a',False),2.4,4.2,0,1.3);d('baum3',L(H_.baum,'#e8bd5a',False),7.3,4.0,0,1.3);d('zaun',L(H_.zaun),-2.2,4.2,0,1.0);d('zaun2',L(H_.zaun),4.8,4.3,0,1.0)
        d('drachen',L(drachen),-.5,3.6,0,1.15);d('vogelhaus',L(vogelhaus),-7.1,3.1,0,1.05);d('vogel',L(vogel),-7.1,2.85,2.4,.85);d('holz',L(holzstapel),4.35,3.0,0,1.0);d('karre',L(kuerbiskarre),-2.9,2.7,0,1.0);d('stamm',L(stamm),-5.2,2.0,0,1.0);d('fuchs',L(fuchs),0,0,0)
        d('stumpf',L(stumpf),1.35,2.6,0,1.05);d('hoernchen',L(eichhoernchen),1.35,2.55,.72,1.05,0,'stumpf');d('korb',L(apfelkorb),2.95,2.1,0,.9);d('laterne',[L(laterne),L(laterne,True)],5.75,1.8,0,1.05);d('kuerbisse',L(kuerbisse),7.25,2.4,0,.95);d('kastanien',L(kastanien),-6.6,1.1,0,.95);d('pilz',L(H_.pilz),-3.7,1.2,0,1.0);d('pilz2',L(H_.pilz,'#d9a05a'),4.3,1.3,0,.9)
        d('igel',L(igel),0,0,0);d('laub',[L(laub),L(laub,False)],0,0,0);[d('blatt_'+n,L(blattform,c),0,0,0) for n,c in zip(('orange','rot','gelb'),LAUB)]
        return [(kuerbisse,(),-3.2,-3.4,-.35,1.0),(H_.pilz,(ROT,),3.2,-3.4,-.2,1.6)]
    d('mond',L(mond_),-2.4,7,4.45,.95);d('wolke',L(H_.wolke),2.6,7,4.8,.95);d('wolke2',L(H_.wolke),-7.4,7,4.6,1.0)
    d('tanne',L(tanne),-7.4,4.0,0,1.3);d('tanne2',L(tanne),2.75,4.2,0,1.15);d('tanne3',L(tanne),7.9,4.3,0,1.1);d('baum',[L(tanne,False,'#5f9068'),L(tanne,True,'#5f9068')],0,3.2,.0001,1.25)
    d('haus',L(lebkuchenhaus),-5.3,3.2,0,1.05);d('stand',L(weihnachtsstand),-2.45,2.9,0,.95);d('glocken',L(glockenbogen),2.35,2.7,0,1.05);d('karussell',L(FL.karussell),5.6,3.1,0,1.0);d('karusselltier',L(FL.karusselltier),0,0,0);d('karusselltier2',L(FL.karusselltier,HONIG),0,0,0)
    d('schneemann',L(schneemann),-7.05,1.9,0,1.0);d('schlitten',L(schlitten),4.0,1.9,0,.9);d('iglu',L(iglu),6.9,1.75,0,.95);d('pinguin',L(LA.pinguin),0,0,0);d('laterne',[L(strassenlaterne),L(strassenlaterne,True)],-3.85,2.0,0,1.0);d('stangen',L(zuckerstangen),1.2,2.1,0,.75)
    d('voegelchen',L(vogel,ROT),-1.1,1.9,0,1.0)
    d('eis',[L(eisblock,i) for i in range(4)],0,0,0);d('scherbe',L(scherbe),0,0,0);d('flocke',L(flocke),0,0,0);d('in_ente',L(quietscheente),0,0,0);d('in_ball',L(glockenball),0,0,0);d('in_baer',L(LA.plueschbaer),0,0,0);d('in_geschenk',L(geschenk),0,0,0)
    return [(tanne,(),-3.4,-3.4,-1.25,.85),(zuckerstangen,(),3.2,-3.4,-.6,1.2)]
def mond_():
    t=np.linspace(-1.9,1.9,60);P=np.stack([-.55*np.cos(t),0*t,.6*np.sin(t)],-1);AS.tube(P,.21*np.sqrt(np.clip(1-(t/1.95)**2,.01,1))+.015,'#f7dd92',F(),20);auge((-.42,-.2,.1),.03);b_((-.35,-.2,-.03),.045,ROSA,10)
