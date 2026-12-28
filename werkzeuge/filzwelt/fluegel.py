"""Die breiteren Zimmer: neue Dinge links und rechts vom alten Zimmer (x von etwa -8.3 bis 8.3).
Aufgerufen aus raeume.py und zimmer.py. Verhalten im Spiel: filzwelt/daten/fluegel.js (gleiche Namen)."""
from dinge import *
from laden import *
import dinge as D
GRUEN='#7fa863';SILBER='#c9d3d8'
# ---- Essen ----
def karotte():s_([cap((0,0,.42),(0,0,.02),.11,.03)],'#ee9a54',.02,.01);[r_(spl([(0,0,.44),(q*.06,0,.56),(q*.13,0,.64)],8),.026,GRUEN,8) for q in(-1,0,1)];[r_([(-.05,-.095,z),(0,-.105,z),(.04,-.1,z)],.008,'#d67f3a',6) for z in(.36,.27,.19)]
def tomate():s_([ell((0,0,.16),(.19,.18,.155)),ell((-.09,-.05,.17),(.11,.12,.13)),ell((.09,-.05,.17),(.11,.12,.13))],'#e2574f',.04,.012);[s_([cap((0,0,.32),(.13*math.cos(a),.11*math.sin(a),.31),.026,.012)],GRUEN,.02,.01) for a in np.arange(5)*1.257]
def kaese():
    V=np.array([(-.26,-.12,0),(.26,-.12,0),(.26,.2,0),(-.26,-.12,.1),(.26,-.12,.32),(.26,.2,.32)],float);s_([cap((-.24,-.08,.05),(.22,-.08,.05),.05,.05),cap((-.2,-.08,.09),(.22,-.08,.24),.05,.06),cap((.22,-.08,.05),(.22,.1,.24),.06,.06),cap((-.05,-.05,.08),(.2,0,.15),.08,.1)],'#f4cf62',.05,.012);[b_((x,-.155,z),r,'#d9a93c',12) for x,z,r in((.05,.1,.035),(.17,.2,.03),(.18,.07,.025))]
def mais():s_([cap((0,0,.12),(0,0,.42),.11,.06)],'#f6cf55',.02,.01);[b_((.09*math.sin(a),-.1*math.cos(a),z),.03,'#fbe08a',8) for z in(.2,.27,.34,.41) for a in(-.7,0,.7)];[s_([cap((q*.06,-.02,.02),(q*.15,-.05,.24),.06,.02)],GRUEN,.02,.012) for q in(-1,1)]
def brot():s_([cap((-.2,0,.13),(.2,0,.13),.14,.14)],'#c98f4e',.03,.012);[r_(spl([(x-.05,-.09,.2),(x,-.03,.275),(x+.05,.06,.24)],8),.02,'#f0d6a4',8) for x in(-.18,0,.18)]
def spiegelei():s_([ell((0,0,.04),(.27,.2,.035)),ell((-.16,-.06,.04),(.13,.1,.03)),ell((.15,.05,.04),(.14,.1,.03))],'#fffdf6',.05,.012);b_((.01,-.02,.09),(.1,.09,.06),'#f4b83e',18)
def pizza():
    l_([(.01,.02),(.36,.02),(.41,.06),(.39,.1),(.35,.08),(.01,.07)],'#dca75f',U=110);l_([(.01,.08),(.34,.085),(.34,.07)],'#e2604f',U=100);s_([ell((.13*math.cos(a)*(1+i%2),.13*math.sin(a)*(1+i%2),.09),(.1,.09,.02)) for i,a in enumerate(np.arange(7)*.9)],'#f9dc7c',.04,.012)
    for i,(x,y) in enumerate(((-.16,-.1),(.13,-.17),(.2,.08),(-.05,.16),(0,-.02))):b_((x,y,.115),(.055,.05,.02),(ROT,'#e2574f')[i%2],12)
    [b_((x,y,.12),(.035,.03,.02),GRUEN,8) for x,y in((-.05,-.2),(.07,.07),(-.22,.05))]
def popcorn():
    l_([(.01,0),(.16,0),(.22,.36),(.2,.37),(.01,.3)],lambda u,w:mix(np.tile(lin('#fffdf6'),(len(u),1)),lin(ROT),(np.sin(u*8)>0)*1.),U=120);r=np.random.default_rng(3)
    for i in range(16):a=r.uniform(0,6.28);q=.17*math.sqrt(r.uniform());s_([ell((q*math.cos(a),q*math.sin(a),.39+r.uniform(0,.1)),(.055,.05,.05)),ell((q*math.cos(a)+.04,q*math.sin(a),.42+r.uniform(0,.1)),(.04,.04,.04))],('#fff6d8','#fdeab0')[i%2],.02,.014)
def muffin():l_([(.01,0),(.14,0),(.19,.17),(.01,.17)],lambda u,w:mix(np.tile(lin(ROSA),(len(u),1)),lin(CREME),np.sin(u*14)*3),U=110);s_([ell((0,0,.22),(.21,.19,.11)),ell((0,0,.31),(.13,.12,.09))],'#a56d43',.05,.012);[b_((.12*math.sin(a),-.13*math.cos(a),.27+.04*(i%2)),.02,(HONIG,BLAU,CREME)[i%3],8) for i,a in enumerate((-.9,-.45,0,.45,.9))];b_((0,0,.42),.05,ROT,12)
def lolli():
    r_([(0,0,0),(0,0,.4)],.018,CREME,8);t=np.linspace(0,1,70);b_((0,0,.55),(.18,.05,.18),'#fbe3ea',26);r_(np.stack([.155*t*np.cos(t*17),0*t-.045,.55+.155*t*np.sin(t*17)],-1),.02,ROT,8)
def bonbon(c=ROSA):b_((0,0,.09),(.11,.09,.085),c,16);[s_([cap((q*.1,0,.09),(q*.2,0,.09),.02,.065)],CREME,.02,.012) for q in(-1,1)];r_([(-.03,-.085,.04),(0,-.092,.09),(.03,-.085,.14)],.012,CREME,6)
def schokolade():
    x_((0,0,.2),(.34,.07,.4),'#7a4a30',.02);[x_((x,-.04,z),(.13,.04,.1),'#8d5a3b',.015) for x in(-.08,.08) for z in(.26,.36)];x_((0,-.005,.1),(.37,.1,.2),ROT,.02);herz(0,-.06,.1,.05,CREME,.05)
def nuss():s_([ell((0,0,.17),(.15,.14,.16)),ell((0,0,.3),(.06,.06,.07))],'#b67c47',.06,.01);l_([(.01,.0),(.12,.0),(.165,.1),(.15,.14)],'#8c5a34');r_([(0,-.14,.16),(0,-.12,.25),(0,-.05,.33)],.008,'#7c4e2a',6)
def zitrone():s_([ell((0,0,.16),(.2,.15,.15)),cap((-.18,0,.16),(-.25,0,.16),.05,.03),cap((.18,0,.16),(.25,0,.16),.05,.03)],'#f7dd5a',.05,.01)
def honig():l_([(.01,0),(.19,0),(.24,.08),(.24,.25),(.18,.34),(.01,.34)],HONIG);l_([(.17,.33),(.2,.35),(.2,.42),(.01,.46)],CREME);herz(0,-.245,.17,.09,CREME,.08);r_([(.02,.02,.42),(.16,-.02,.68)],.025,HOLZ,8);b_((.17,-.02,.71),.05,HOLZ,10)
# ---- Kleines zum Mitnehmen ----
def socke():s_([cap((0,0,.38),(0,0,.12),.085,.09),cap((0,0,.09),(.16,-.02,.07),.09,.08)],lambda V:mix(np.tile(lin(BLAU),(len(V),1)),lin(CREME),np.sin(V[:,2]*36)*3),.04,.012);l_([(.1,.38),(.105,.42),(.1,.46),(.07,.46)],ROT,W=8)
def muetze():l_([(.24,.03),(.26,.06),(.25,.12),(.2,.14)],CREME);s_([ell((0,0,.15),(.23,.2,.2))],ROSA,.02,.012);b_((0,0,.4),.075,CREME,16)
def zahnbuerste():r_([(0,0,0),(0,0,.25),(.0,0,.5)],.028,BLAU,10);x_((-.035,0,.53),(.07,.05,.14),CREME,.015);r_([(0,0,.46),(0,0,.6)],.026,BLAU,10)
def haarbuerste():r_([(0,0,0),(0,0,.28)],.035,ROSA,10);b_((0,0,.42),(.12,.05,.17),ROSA,20);[r_([(x,-.04,z),(x,-.1,z)],.01,CREME,6) for x in(-.06,0,.06) for z in(.32,.39,.46,.52)]
def baustein(c=ROT):x_((0,0,.17),(.34,.34,.34),c,.05);herz(0,-.18,.17,.09,CREME,.06)
def schirm(c=ROSA):
    V,Fa,u,w=grid(160,30,lambda u,w:(.42*np.sin(w*1.5)*np.cos(u),.36*np.sin(w*1.5)*np.sin(u),.62+.32*np.cos(w*1.5)));mesh(V,Fa,np.where((np.floor(u/(2*np.pi)*7.99)%2)[:,None]>0,lin(c),lin(CREME)),F(),solid=.02);r_([(0,0,.12),(0,0,.98)],.018,HOLZ,8);r_(spl([(0,0,.12),(0,0,.03),(.06,0,0),(.11,0,.05)],10),.02,ROT,8)
def rassel():r_([(0,0,0),(0,0,.3)],.03,HOLZ,10);s_([ell((0,0,.42),(.15,.14,.16))],HONIG,.02,.012);[b_((.12*math.sin(a),-.125*math.cos(a),.42+.05*(i%2)),.025,ROT,8) for i,a in enumerate((-.8,-.3,.3,.8))]
def seifenring():r_([(0,0,0),(0,0,.26)],.02,ROSA,8);a=np.linspace(0,2*np.pi,40);r_(np.stack([.12*np.cos(a),0*a,.38+.12*np.sin(a)],-1),.022,ROSA,8)
# ---- Große Dinge ----
def vorrat():
    x_((0,.25,1.2),(1.9,.06,2.4),'#f3dcd9',.02);[x_((s*.95,0,1.2),(.1,.62,2.4),HOLZ,.03) for s in(-1,1)];[x_((0,0,z),(2.0,.64,.09),HOLZ,.03) for z in(.12,.85,1.6,2.4)]
    alt=G.cur
    for f,x,z,s in((brot,-.55,.9,1.3),(kaese,.15,.9,1.25),(mais,.65,.9,1.1),(tomate,-.6,1.65,1.15),(karotte,-.12,1.65,1.2),(ei,.3,1.65,1.1),(ei,.62,1.65,1.1)):g=group('v',(x,-.05,z),0,s);g.parent=alt;f()
    G.cur=alt
    for x in(-.5,.5):l_([(.01,.17),(.3,.17),(.36,.6),(.33,.62),(.01,.5)],(HONIG,ROSA)[x>0],(x,0,0));[b_((x+.15*math.cos(a),.12*math.sin(a),.62),.14,(CREME,'#c98f4e')[x>0],12) for a in np.arange(5)*1.257]
def pizzaofen(an=False):
    x_((0,0,.4),(1.7,1.0,.8),'#d8b4a2',.06);V,Fa,u,w=grid(120,50,lambda u,w:(.95*np.sin(w*1.571)*np.cos(u),.6*np.sin(w*1.571)*np.sin(u),.8+1.0*np.cos(w*1.571)));mesh(V,Fa,'#e6cfc0',F());x_((0,-.52,.82),(1.8,.3,.1),HOLZ,.03)
    s_([ell((0,-.5,1.02),(.42,.14,.3))],'#f39a4b' if an else '#5b4238',.02,.014);a=np.linspace(0,np.pi,30);r_(np.stack([.5*np.cos(a),0*a-.57,.9+.42*np.sin(a)],-1),.07,'#c9856f');r_([(.35,.1,1.6),(.35,.1,2.0),(.35,.1,2.35)],.13,'#c9856f');[x_((x,-.52,z),(.36,.03,.16),'#e9cdbf',.02) for x,z in((-.55,.25),(-.1,.25),(.4,.25),(-.35,.52),(.15,.52),(.6,.52))]
def popcornmaschine():
    x_((0,0,.45),(1.1,.75,.9),ROT,.06);[x_((x,-.39,.45),(.14,.03,.75),CREME,.02) for x in(-.3,0,.3)];x_((0,0,1.35),(1.0,.65,.9),GLASIG,.05);[r_([(s*.5,-.33,.9),(s*.5,-.33,1.8)],.04,HONIG) for s in(-1,1)];x_((0,0,1.86),(1.2,.8,.14),ROT,.05);s_([cap((-.35,0,2.0),(.35,0,2.0),.1,.12)],CREME,.05,.02);r=np.random.default_rng(2)
    for i in range(46):b_((r.uniform(-.42,.42),-.33,.96+.33*r.uniform()**1.4),.065,('#fff6d8','#fdeab0')[i%2],10)
    l_([(.01,1.55),(.2,1.55),(.22,1.7),(.01,1.7)],SILBER,(0,-.28,0));herz(0,-.13,2.0,.08,ROT,.1);[rad(x,-.42,.14,.14,.05,HOLZ) for x in(-.38,.38)]
def pfannenherd(an=False):
    x_((0,0,.5),(1.15,.8,1.0),SALBEI,.07);x_((0,-.42,.42),(.8,.05,.5),CREME,.03);[b_((x,-.44,.85),.05,ROT,12) for x in(-.3,0,.3)];l_([(.01,1.02),(.36,1.02),(.42,1.12),(.38,1.13),(.01,1.07)],'#5f6b7a');r_([(.4,-.05,1.1),(.7,-.15,1.14),(.95,-.22,1.16)],.045,HOLZ)
def waschmaschine(an=False):
    x_((0,0,.75),(1.3,.95,1.5),'#fbf6ee',.08);x_((0,-.5,1.32),(1.15,.04,.2),BLAU,.03);[b_((x,-.54,1.32),.05,c,12) for x,c in((-.4,ROT),(-.22,HONIG),(.38,CREME))];a=np.linspace(0,2*np.pi,60);r_(np.stack([.43*np.cos(a),0*a-.52,.66+.43*np.sin(a)],-1),.07,SILBER);b_((0,-.47,.66),(.4,.07,.4),'#a9d3e0',30)
    if an:[b_((.24*math.cos(q),-.53,.62+.2*math.sin(q)),.13,c,14) for q,c in zip(np.arange(5)*1.257,(ROSA,HONIG,LILA,CREME,ROT))]
    else:b_((-.12,-.53,.78),(.12,.03,.08),'#e3f1f4',12)
def waeschekorb():
    D.wollkorb_(()) if 0 else None;a=np.linspace(0,2*np.pi,60);[r_(np.stack([(.5+.03*j)*np.cos(a),(.4+.03*j)*np.sin(a),0*a+.07+j*.11],-1),.065,(HOLZ,'#cf9d66')[j%2]) for j in range(6)];[s_([cap((x-.16,y,z),(x+.16,y,z+.05),.12,.13)],c,.04,.02) for x,y,z,c in((-.22,-.1,.72,BLAU),(.22,-.08,.72,ROSA),(0,.05,.86,HONIG))]
def blasenmaschine():
    x_((0,0,.45),(.9,.6,.9),LILA,.12);auge((-.14,-.32,.6),.05);auge((.14,-.32,.6),.05);mund(-.32,.42,.12);l_([(.01,.86),(.16,.86),(.3,1.12),(.27,1.13),(.01,1.0)],HONIG);[b_((s*.34,-.31,.45),(.06,.03,.05),ROSA,10) for s in(-1,1)];[b_((x,-.1,z),r,'#dff0f4',14) for x,z,r in((-.1,1.22,.09),(.1,1.28,.12),(.02,1.45,.07))]
def trommel():
    l_([(.01,.1),(.52,.1),(.52,.62),(.01,.62)],ROT,U=120);[l_([(.5,z),(.57,z),(.57,z+.09),(.5,z+.09)],HONIG,W=10) for z in(.08,.56)];l_([(.01,.64),(.5,.645)],CREME);[r_([(.55*math.sin(a),-.55*math.cos(a),.62),(.55*math.sin(a+.2),-.55*math.cos(a+.2),.14)],.016,CREME,6) for a in np.arange(-1.5,1.4,.4)]
    [(r_([(x,-.2,.7),(x*2.6,.05,.98)],.028,HOLZ,8),b_((x,-.2,.7),.06,CREME,12)) for x in(-.14,.14)]
XYL=('#e58a99','#ee9a54','#f2c14e','#9cc08a','#8fb8d4','#a895d6','#d9697c')
def xylophon():
    for y,l in((-.2,1.0),(.2,1.0)):x_((0,y,.42),(2.0,.09,.1),HOLZ,.02)
    for i,c in enumerate(XYL):x_((-.84+i*.28,0,.52),(.23,.95-.07*i,.08),c,.03)
    [r_([(x,y,0),(x*.95,y*.8,.4)],.05,HOLZ) for x in(-.85,.85) for y in(-.25,.25)];r_([(.35,-.35,.62),(.85,-.5,.8)],.025,HOLZ,8);b_((.33,-.34,.62),.07,ROT,12)
def gitarre():
    s_([ell((0,0,.3),(.29,.1,.26)),ell((0,0,.62),(.21,.09,.2))],'#d99a50',.09,.014);b_((0,-.09,.45),(.09,.02,.09),'#5b4238',18);x_((0,-.07,1.0),(.09,.06,.75),HOLZ,.02);x_((0,-.06,1.42),(.16,.06,.18),ROT,.03);G.on=False;[r_([(x,-.125,.2),(x,-.125,.8),(x,-.115,1.38)],.006,CREME,5) for x in(-.03,0,.03)];G.on=True
def theater():
    x_((0,0,.55),(1.9,.5,1.1),ROT,.05);[x_((-.72+i*.36,-.27,.55),(.16,.03,.85),HONIG,.02) for i in range(5)];x_((0,-.05,1.13),(2.05,.65,.1),HOLZ,.03);[x_((s*.95,0,1.75),(.13,.3,1.25),HOLZ,.03) for s in(-1,1)];x_((0,0,2.42),(2.1,.36,.2),LILA,.05);s_([cap((-.5,0,2.6),(.5,0,2.6),.08,.1),ell((0,0,2.68),(.3,.1,.16))],LILA,.08,.02);star((0,-.14,2.68),.13,.04,HONIG,F())
    for s in(-1,1):V,Fa,u,q=grid(90,50,lambda u,q:(s*(.9-.42*(1-.4*np.exp(-((q-.35)/.2)**2))*u/(2*np.pi)),-.1+.04*np.sin(u*4),2.36-1.18*(1-q)),wrap=False);mesh(V,Fa,ROSA,F(),solid=.02)
def kiste():
    x_((0,.3,.35),(1.2,.07,.7),HOLZ,.03);[x_((s*.6,0,.35),(.07,.66,.7),HOLZ,.03) for s in(-1,1)];x_((0,-.3,.35),(1.25,.07,.7),BLAU,.03);x_((0,0,.05),(1.2,.6,.08),HOLZ,.02);herz(0,-.35,.35,.15,CREME,.1);[x_((x,y,z),(.3,.3,.3),c,.045,(0,.2*(i%3-1),.3*i)) for i,(x,y,z,c) in enumerate(((-.38,0,.66,ROT),(0,.05,.7,HONIG),(.38,-.02,.66,SALBEI),(-.17,0,.9,LILA),(.2,.03,.93,BLAU)))]
def schaukelpferd():
    [r_(spl([(-.85,y,.2),(-.4,y,.06),(.4,y,.06),(.85,y,.22)],24),.06,HOLZ) for y in(-.26,.26)];[r_([(x,y,.1),(x*.8,y*.7,.6)],.075,CREME) for x in(-.4,.4) for y in(-.26,.26)]
    s_([ell((0,0,.8),(.55,.27,.27)),cap((-.4,0,.9),(-.62,0,1.3),.16,.13),ell((-.74,0,1.35),(.24,.15,.15)),cap((-.55,-.08,1.45),(-.55,-.1,1.6),.04,.02),cap((-.55,.08,1.45),(-.55,.1,1.6),.04,.02)],CREME,.09,.02);auge((-.72,-.145,1.42),.035);[s_([cap((-.36+.0*i-.05*i,0,1.0+.12*i),(-.28-.05*i,0,1.02+.13*i),.08,.05)],ROT,.03,.018) for i in range(5)];s_([cap((.5,0,.88),(.72,0,.6),.07,.1)],ROT,.03,.02);s_([ell((.02,0,1.02),(.27,.25,.09))],ROSA,.04,.018);r_([(-.52,-.24,1.18),(-.52,.24,1.18)],.035,HOLZ,8)
def pinata():
    r_([(0,0,1.5),(0,0,.6)],.016,CREME,6);f=lambda V:np.array([lin(c) for c in(ROSA,HONIG,BLAU,SALBEI,LILA)])[np.clip(((V[:,2]+.6)*9).astype(int)%5,0,4)]
    s_([ell((0,0,0),(.5,.26,.28)),cap((-.38,0,.12),(-.55,0,.45),.15,.13),ell((-.66,0,.48),(.2,.13,.13)),cap((-.5,-.05,.55),(-.48,-.06,.8),.045,.03),cap((-.5,.05,.55),(-.44,.06,.8),.045,.03)]+[cap((x,y,-.1),(x,y,-.52),.09,.08) for x in(-.3,.3) for y in(-.1,.1)],f,.05,.018);auge((-.66,-.125,.53),.035);s_([cap((.47,0,.08),(.62,0,-.15),.05,.03)],ROT,.02,.016)
def teewagen():
    [x_((0,0,z),(1.4,.75,.07),HOLZ,.03) for z in(.35,1.0)];[r_([(x,y,.15),(x,y,1.0),(x,y,1.12)],.035,CREME) for x in(-.65,.65) for y in(-.32,.32)];[rad(x,-.36,.13,.13,.05,HONIG) for x in(-.65,.65)];r_(spl([(.68,-.3,1.1),(.88,-.3,1.3),(.88,.3,1.3),(.68,.3,1.1)],16),.035,HOLZ);alt=G.cur
    for f,x,z,s in((muffin,-.42,1.04,1.2),(muffin,.0,1.04,1.2),(muffin,.42,1.04,1.2),(brot,-.3,.39,1.1),(lolli,.3,.39,.8)):g=group('v',(x,-.05,z),0,s);g.parent=alt;f()
    G.cur=alt
def lolliglas():l_([(.01,0),(.27,0),(.32,.08),(.32,.42),(.25,.52),(.27,.56),(.22,.57),(.01,.5)],GLASIG);[(r_([(x*.5,0,.35),(x,-.05,.72)],.016,CREME,6),b_((x,-.05,.8),(.12,.04,.12),c,16)) for x,c in((-.24,ROT),(0,HONIG),(.24,BLAU))];s_([cap((-.2,-.24,.5),(.2,-.24,.5),.03,.03)],ROSA,.02,.016)
def futterautomat():
    x_((0,0,.4),(.85,.7,.8),BLAU,.1);l_([(.01,.8),(.36,.8),(.4,1.0),(.34,1.45),(.01,1.5)],GLASIG);[b_((.33*math.sin(a),-.33*math.cos(a),z),.06,'#d79a58',8) for z in(.9,1.0,1.1) for a in np.arange(-1.2,1.3,.35)];l_([(.36,1.44),(.38,1.5),(.3,1.62),(.01,1.66)],ROSA);x_((0,-.38,.32),(.4,.08,.3),'#4f6f86',.03);l_([(.01,0),(.3,0),(.34,.12),(.3,.12),(.01,.06)],ROSA,(0,-.65,0));s_([ell((-.04,-.38,.64),(.12,.03,.07)),cap((.07,-.38,.64),(.15,-.38,.7),.01,.03),cap((.07,-.38,.64),(.15,-.38,.58),.01,.03)],CREME,.01,.01)
def laufrad():
    a=np.linspace(0,2*np.pi,90)
    for y in(-.28,.28):r_(np.stack([.95*np.cos(a),0*a+y,1.05+.95*np.sin(a)],-1),.06,(ROSA,CREME)[y>0])
    [x_((.93*math.cos(q),0,1.05+.93*math.sin(q)),(.05,.56,.2),(HOLZ,HONIG)[i%2],.02,(0,-q,0)) for i,q in enumerate(np.arange(26)*2*np.pi/26)];[r_([(-.95*math.cos(q),.28,1.05-.95*math.sin(q)),(.95*math.cos(q),.28,1.05+.95*math.sin(q))],.03,HOLZ,8) for q in(0,1.05,2.09)];b_((0,.24,1.05),.12,ROT,16)
def laufradfuss():[r_([(s*.75,-.38,0),(s*.4,-.36,.5),(0,-.34,1.05)],.065,HOLZ) for s in(-1,1)];b_((0,-.38,1.05),.1,HONIG,14)
def nest():a=np.linspace(0,2*np.pi,60);[r_(np.stack([(.5+.04*j)*np.cos(a+j)*(1+.03*np.sin(a*9+j)),(.36+.03*j)*np.sin(a+j),0*a+.08+.08*j],-1),.07,('#c9a274','#b98a5a')[j%2]) for j in range(4)]
def drachenei(st=0):
    nest();f=lambda V:mix(np.tile(lin('#b7d8a6'),(len(V),1)),lin(LILA),(.2-np.hypot((V[:,0]*4)%1-.5,(V[:,2]*4)%1-.5))*14);s_([ell((0,0,.62),(.36,.32,.42)),ell((0,0,.8),(.27,.25,.32))],f,.08,.014)
    if st:r_([(-.3,-.17,.72),(-.18,-.27,.82),(-.1,-.28,.68),(.02,-.3,.84),(.12,-.28,.7),(.22,-.23,.82),(.3,-.15,.74)],.02,'#4f6b48',6)
def eierschale():
    nest();f=lambda V:mix(np.tile(lin('#b7d8a6'),(len(V),1)),lin(LILA),(.2-np.hypot((V[:,0]*4)%1-.5,(V[:,2]*4)%1-.5))*14);l_([(.01,.2),(.2,.24),(.34,.45),(.36,.62),(.33,.62),(.3,.45),(.01,.3)],lambda u,w:mix(np.tile(lin('#b7d8a6'),(len(u),1)),lin(LILA),np.sin(u*7)*np.sin(w*18)*4-2),U=110,fn=lambda u,w:1+0*w)
def rakete():
    l_([(.01,.35),(.4,.35),(.56,.8),(.58,1.4),(.44,2.0),(.2,2.45),(.01,2.6)],lambda u,w:mix(np.tile(lin(CREME),(len(u),1)),lin(ROT),(w>.72)*1.),U=130);b_((0,-.52,1.45),(.24,.1,.24),SILBER,26);b_((0,-.59,1.45),(.18,.06,.18),'#9fcbe0',22);[s_([cap((s*.45,0,.9),(s*.85,0,.25),.2,.08),cap((s*.45,0,.55),(s*.85,0,.1),.12,.08)],ROT,.06,.022) for s in(-1,1)];s_([cap((0,-.45,.8),(0,-.62,.2),.1,.07)],ROT,.04,.02);l_([(.3,.38),(.36,.2),(.3,.2),(.01,.3)],SILBER);star((0,-.6,.98),.12,.03,HONIG,F())
def flamme():s_([ell((0,0,-.2),(.24,.18,.24)),cap((0,0,-.25),(0,0,-.75),.18,.03)],'#f39a4b',.06,.02);s_([ell((0,-.12,-.18),(.13,.1,.15)),cap((0,-.12,-.2),(0,-.12,-.5),.1,.02)],'#ffe08a',.04,.018)
def kristalle():
    s_([ell((0,0,.08),(.95,.4,.1))],'#8f7fa8',.05,.025)
    for i,(x,h,c) in enumerate(zip((-.72,-.38,0,.4,.74),(.7,1.0,1.4,1.1,.75),XYL)):s_([cap((x,0,.1),(x*1.12,0,h),.13,.1),cap((x*1.12,0,h),(x*1.14,0,h+.17),.1,.015)],c,.02,.014)
def staender():
    l_([(.01,0),(.3,0),(.36,.75),(.32,.77),(.01,.6)],SALBEI);[(r_([(x*.5,y,.4),(x,y,1.15)],.02,HOLZ,8),s_([cap((x*.6,y,.55),(x*.95,y,1.05),.1,.035)],c,.03,.016),r_(spl([(x,y,1.12),(x*1.06,y,1.3),(x*1.4,y,1.33),(x*1.45,y,1.22)],10),.025,ROT,8)) for x,y,c in((-.2,0,ROSA),(.05,.1,HONIG),(.22,-.05,BLAU))]
def kamera():
    [r_([(0,0,1.25),(x,y,.6),(x*1.7,y*1.7,0)],.045,HOLZ) for x,y in((-.3,-.2),(.3,-.2),(0,.3))];x_((0,0,1.5),(.75,.45,.52),'#6f7f8e',.06);x_((0,0,1.5),(.78,.4,.2),ROSA,.03);l_([(.01,0),(.2,0),(.22,.12),(.18,.24),(.01,.2)],SILBER) if 0 else None;b_((0,-.27,1.5),(.21,.12,.21),SILBER,26);b_((0,-.36,1.5),(.14,.06,.14),'#3f4f66',20);b_((-.04,-.415,1.55),(.035,.015,.035),'#ffffff',8);x_((.2,0,1.82),(.24,.24,.16),'#ffe9a8',.04);b_((-.24,0,1.8),.06,ROT,12)
def staffelei(st=0):
    [r_([(s*.2,.05,2.2),(s*.5,-.02,1.1),(s*.75,-.1,0)],.05,HOLZ) for s in(-1,1)];r_([(0,.2,2.1),(0,.6,0)],.05,HOLZ);x_((0,-.12,.75),(1.35,.2,.08),HOLZ,.02);x_((0,-.08,1.42),(1.25,.06,1.2),'#fffdf6',.02)
    if st==1:b_((.3,-.12,1.75),(.15,.03,.15),HONIG,16);s_([ell((-.1,-.12,.98),(.5,.03,.14))],SALBEI,.02,.014);s_([cap((-.25,-.13,1.1),(-.25,-.13,1.35),.03,.03)],HOLZ,.02,.012);b_((-.25,-.13,1.5),(.18,.03,.18),GRUEN,16)
    if st==2:
        for i,c in enumerate((ROT,'#ee9a54',HONIG,SALBEI,BLAU)):a=np.linspace(0,np.pi,24);q=.48-.07*i;r_(np.stack([q*np.cos(a),0*a-.13,1.1+q*np.sin(a)*1.2],-1),.036,c,8)
    if st==3:b_((0,-.13,1.4),(.32,.03,.28),'#8d9dab',22);[s_([cap((s*.18,-.13,1.6),(s*.25,-.13,1.78),.08,.02)],'#8d9dab',.02,.012) for s in(-1,1)];[auge((s*.11,-.17,1.45),.035) for s in(-1,1)];b_((0,-.17,1.36),.03,ROSA,8)
def lok():
    x_((0,0,.3),(.95,.42,.14),ROT,.04);l_([(.01,0),(.2,0),(.2,.55),(.01,.56)],BLAU) if 0 else s_([cap((-.35,0,.52),(.1,0,.52),.2,.2)],BLAU,.03,.014);x_((.3,0,.62),(.36,.42,.55),ROT,.04);x_((.3,0,.93),(.48,.52,.07),HONIG,.03);x_((.3,-.22,.7),(.2,.02,.2),'#bfe0ea',.02);l_([(.07,.68),(.07,.85),(.12,.95),(.08,.95),(.01,.85)],HONIG,(-.3,0,0));[rad(x,-.24,.15,.15,.05,HONIG) for x in(-.32,.02,.34)];auge((-.5,-.12,.58),.03)
def wagon(c=SALBEI):x_((0,0,.4),(.75,.44,.4),c,.05);[rad(x,-.24,.15,.15,.05,HONIG) for x in(-.22,.22)];[b_((x,0,.62),.11,q,12) for x,q in((-.2,ROSA),(.02,HONIG),(.22,LILA))]
def kaugummi():
    l_([(.01,0),(.32,0),(.34,.08),(.12,.14),(.1,.7),(.01,.7)],ROT);x_((0,0,.88),(.5,.45,.4),ROT,.06);x_((0,-.24,.84),(.2,.05,.18),'#7a4a50',.02);b_((.14,-.25,1.0),.05,HONIG,10);b_((0,0,1.42),.4,GLASIG,30);r=np.random.default_rng(6)
    for i in range(46):d=nrm(r.normal(size=3)*[1,.4,1]+[0,-1.0,-.35]);b_(np.array([0,0,1.42])+d*.375,.062,(XYL)[i%7],10)
    l_([(.2,1.76),(.24,1.8),(.16,1.92),(.01,1.95)],ROT)
def schaukelgestell():
    [r_([(s*1.05,0,2.7),(s*1.25,y*.5,1.3),(s*1.4,y,0)],.075,HOLZ) for s in(-1,1) for y in(-.55,.55)];r_([(-1.15,0,2.7),(0,0,2.7),(1.15,0,2.7)],.085,HOLZ);[b_((s*1.17,0,2.7),.11,ROT,14) for s in(-1,1)]
def schaukelbrett():[r_([(s*.36,0,2.1),(s*.36,0,1.0),(s*.36,0,.05)],.022,CREME,8) for s in(-1,1)];x_((0,0,0),(.95,.42,.09),ROSA,.03)
def sandkasten():
    x_((0,.62,.2),(2.3,.16,.4),HONIG,.04);[x_((s*1.12,0,.2),(.16,1.3,.4),ROSA,.04) for s in(-1,1)];s_([ell((0,0,.2),(1.05,.6,.13)),ell((-.35,.1,.34),(.42,.32,.2)),ell((.45,.0,.28),(.3,.25,.12))],'#ecd09a',.12,.03);x_((0,-.62,.2),(2.3,.16,.4),HONIG,.04);l_([(.01,.0),(.13,0),(.19,.3),(.16,.31),(.01,.25)],BLAU,(.62,-.25,.3));r_(spl([(.44,-.25,.58),(.62,-.25,.8),(.8,-.25,.58)],12),.018,ROT,8);r_([(-.72,-.3,.32),(-.62,-.32,.75)],.03,ROT,8);[l_([(.01,0),(.13,0),(.1,.17),(.01,.17)],'#e3c284',(x,-.3,.32)) for x in(-.25,.08)]
def karussell():
    l_([(.01,.05),(1.35,.05),(1.4,.14),(1.35,.22),(.01,.22)],lambda u,w:mix(np.tile(lin(ROSA),(len(u),1)),lin(CREME),np.sin(u*10)*5),U=170);r_([(0,0,.2),(0,0,2.4)],.12,HONIG);V,Fa,u,w=grid(200,30,lambda u,w:(1.5*w*np.cos(u),1.1*w*np.sin(u),2.95-.7*w**1.3));mesh(V,Fa,np.where((np.floor(u/(2*np.pi)*11.99)%2)[:,None]>0,lin(ROT),lin(CREME)),F(),solid=.03);[b_((1.5*math.cos(a),1.1*math.sin(a),2.22),.07,HONIG,10) for a in np.arange(-3.1,0,.35)];b_((0,0,3.05),.13,HONIG,16)
def karusselltier(c=LILA):r_([(0,0,1.9),(0,0,.8),(0,0,-.2)],.03,HONIG,8);s_([ell((0,0,.5),(.38,.17,.18)),cap((-.28,0,.58),(-.42,0,.88),.11,.09),ell((-.5,0,.92),(.17,.1,.1))]+[cap((x,y,.4),(x+.06,y,.05),.055,.05) for x in(-.24,.24) for y in(-.08,.08)],c,.06,.015);auge((-.5,-.1,.96),.025);s_([ell((0,0,.68),(.18,.17,.05))],ROT,.02,.014)
def zuckerstand():
    l_([(.01,0),(.55,0),(.6,.1),(.5,.8),(.75,.95),(.8,1.15),(.72,1.15),(.01,1.0)],BLAU,U=130);alt=G.cur
    for x,z,s in((-.3,1.1,.62),(.3,1.1,.62),(0,1.15,.75)):g=group('z',(x,0,z),0,s);g.parent=alt;zuckerwatte()
    G.cur=alt
def zuckerwatte2():r_([(0,0,0),(0,0,.4)],.03,CREME,8);s_([ell((0,0,.6),(.24,.18,.2)),ell((-.13,0,.7),(.15,.13,.14)),ell((.13,0,.71),(.15,.13,.14)),ell((0,0,.82),(.14,.12,.12))],'#f7bfd0',.06,.02)
def regalbrett_(b=1.4):x_((0,0,0),(b,.45,.09),HOLZ,.03);[x_((s*b*.35,.05,-.14),(.08,.3,.2),HOLZ,.02) for s in(-1,1)]
def eimerchen():l_([(.01,0),(.17,0),(.22,.36),(.19,.37),(.01,.3)],LILA);r_(spl([(-.21,0,.34),(0,0,.58),(.21,0,.34)],14),.018,ROT,8)
FREI=dict(karotte=karotte,tomate=tomate,kaese=kaese,mais=mais,brot=brot,rohei=ei,spiegelei=spiegelei,pizza=pizza,popcorn=popcorn,muffin=muffin,lolli=lolli,bonbon=bonbon,bonbon2=lambda:bonbon(HONIG),schokolade=schokolade,nuss=nuss,zitrone=zitrone,socke=socke,muetze=muetze,zahnbuerste=zahnbuerste,haarbuerste=haarbuerste,baustein=lambda:baustein(ROT),baustein2=lambda:baustein(HONIG),baustein3=lambda:baustein(BLAU),regenschirm=schirm,regenschirm2=lambda:schirm(BLAU),rassel=rassel,seifenring=seifenring,zuckerwatte=zuckerwatte2,eimerchen=eimerchen)
L=lambda f,*a,**k:(lambda:f(*a,**k))
import eigenes_teile as ET
def plus(name,d):
    """d(name, Bauplan(e), x, y, z, größe, drehung, liegt_auf)"""
    if name=='kueche':
        d('vorrat',L(vorrat),-6.5,3.6,0,1.0);d('pfanne',[L(pfannenherd),L(pfannenherd,True)],-6.7,1.5,0,.95);d('hocker',L(hocker,HONIG),6.5,1.3,0,.95)
        d('pizzaofen',[L(pizzaofen),L(pizzaofen,True)],5.95,3.5,0,1.05);d('popcornmaschine',L(popcornmaschine),7.75,3.4,0,1.05);d('bild2',L(bild,'sonne'),7.0,4.1,3.75,.9);d('teppich_',L(ET.rundteppich,(CREME,ROSA,CREME)),6.3,.9,0,.6) if 0 else None
    if name=='bad':
        d('waschmaschine',[L(waschmaschine),L(waschmaschine,True)],6.0,3.4,0,1.1);d('waeschekorb',L(waeschekorb),7.5,3.0,0,1.05);d('bord',L(regalbrett_,1.6),7.0,4.0,2.9);d('muetze_',L(muetze),7.4,3.9,2.95,.9,0,'bord');d('zahnbuerste',L(zahnbuerste),6.65,3.9,2.95,1.0,0,'bord')
        d('blasen',L(blasenmaschine),-6.1,2.8,0,1.05);d('haarbuerste',L(haarbuerste),-7.75,3.35,1.13,1.0,0,'schraenkchen');d('schraenkchen',L(kommode,1.5,1.1,.8,CREME,HONIG,2,LILA),-7.75,3.5);d('rundspiegel',L(spiegel),-7.75,4.1,3.0);d('brunnen_',L(brunnen),6.4,1.2,0,.62) if 0 else None;d('eimer',L(eimerchen),-5.7,1.3,0,1.1);d('hocker',L(hocker,BLAU),5.6,1.2,0,.95)
    if name=='wohnzimmer':
        d('hase',L(hase),0,0,0);d('theater',L(theater),-6.7,3.3,0,1.05);d('kiste',L(kiste),-4.75,1.0,0,.85);d('trommel',L(trommel),5.75,2.8,0,1.05);d('xylophon',L(xylophon),6.1,1.15,0,.95);d('gitarre',L(gitarre),7.6,3.6,0,1.25);d('schaukelpferd',L(schaukelpferd),-6.45,1.1,0,.85);d('lampe2',[L(haengelampe,ROSA),L(haengelampe,ROSA,True)],6.4,2.8,4.1)
    if name=='esszimmer':
        d('teewagen',L(teewagen),-6.2,2.9,0,1.1);d('pinata',L(pinata),-6.5,2.6,3.1,1.05);d('bord',L(regalbrett_,1.6),6.0,4.0,2.9);d('lolliglas',L(lolliglas),6.0,3.9,2.95,1.0,0,'bord');d('trommel',L(trommel),-6.75,1.2,0,.85)
        d('kaugummi',L(kaugummi),6.1,3.2,0,1.1);d('ballons',L(ballons),7.6,2.8,0,.95);d('platte',L(plattenspieler),7.5,3.5,0,.01) if 0 else None;d('tipi',L(ET.tipi),7.0,1.6,0,.95) if 0 else None;d('schaukelpferd',L(schaukelpferd),6.3,1.2,0,.85)
    if name=='katzenzimmer':
        d('laufrad',L(laufrad),-6.3,3.2,0,1.05);d('laufradfuss',L(laufradfuss),-6.3,3.2,.0001,1.05,0);d('futter',L(futterautomat),-7.5,2.2,0,.95);d('tipi',L(ET.tipi),6.4,3.0,0,1.0);d('haarbuerste',L(haarbuerste),7.6,3.35,1.13,1.0,0,'schrank_');d('schrank_',L(kommode,1.4,1.1,.8,CREME,HONIG,2,BLAU),7.85,3.5);d('kissen2',L(kissen,ROSA,CREME),-5.7,1.2,0,1.0)
    if name=='dachboden':
        d('rakete',L(rakete),6.2,3.0,0,1.05);d('flamme',L(flamme),0,0,0);d('kristalle',L(kristalle),-6.3,2.8,0,1.0);d('ei',[L(drachenei),L(drachenei,1),L(eierschale)],-6.6,1.2,0,1.0);d('drache',L(ET.drache),0,0,0);d('zauberspiegel',L(standspiegel),7.85,3.0,0,.9);d('kiste',L(kiste),5.7,1.2,0,.85);d('bild',L(bild,'sonne',LILA),-6.6,4.1,3.3,.95)
    if name=='ankleide':
        d('kamera',L(kamera),6.0,2.4,0,1.1);d('staender',L(staender),-6.0,3.2,0,1.1);d('hutstaender',L(hutstaender),7.7,3.2,0,1.0);d('haarbuerste',L(haarbuerste),-7.35,3.35,1.13,1.0,0,'tischchen');d('muetze_',L(muetze),-7.9,3.35,1.13,.9,0,'tischchen');d('tischchen',L(kommode,1.6,1.1,.8,CREME,HONIG,2,ROSA),-7.6,3.5);d('spiegel2',L(spiegel),-7.6,4.1,3.0);d('sofa',L(sofa,'#e2a0ac'),7.0,.9,0,.62) if 0 else None;d('baellebad',L(ET.baellebad),-6.2,1.2,0,.82)
    if name=='kinderzimmer':
        d('rutsche',L(ET.rutsche),6.7,3.0,0,1.0);d('baellebad',L(ET.baellebad),6.5,1.35,0,.9);d('staffelei',[L(staffelei,i) for i in range(4)],-6.2,3.0,0,1.0);d('tipi',L(ET.tipi),-7.7,2.6,0,1.0);d('kiste',L(kiste),-6.3,1.2,0,.9);d('lok',L(lok),0,0,0);d('wagon',L(wagon),0,0,0);d('wagon2',L(wagon,HONIG),0,0,0);d('trommel',L(trommel),5.05,1.0,0,.75)
    if name=='boutique':
        d('kaugummi',L(kaugummi),-6.1,3.2,0,1.05);d('kamera',L(kamera),-7.4,2.2,0,1.05);d('staender',L(staender),6.0,3.2,0,1.05);d('sofa',L(sofa,'#e2a0ac'),7.15,2.5,0,.64);d('teewagen',L(teewagen),-5.45,1.3,0,.78);d('muetze_',L(muetze),7.0,3.9,2.45,1.0,0,'bord');d('bord',L(regalbrett_,1.6),7.4,4.0,2.4)
    if name=='katzenkorb':
        d('laufrad',L(laufrad),6.4,3.2,0,1.0);d('laufradfuss',L(laufradfuss),6.4,3.2,.0001,1.0);d('futter',L(futterautomat),7.8,2.5,0,.95);d('tipi',L(ET.tipi),-6.2,3.0,0,1.0);d('aquarium',L(aquarium),-7.8,3.3,1.12,.9,0,'schrank_');d('schrank_',L(kommode,1.5,1.1,.8,CREME,HONIG,2,SALBEI),-7.8,3.5);d('fisch',L(fisch),0,0,0);d('fisch2',L(fisch,ROSA),0,0,0);d('haarbuerste',L(haarbuerste),6.3,1.2,0,1.05)
    if name=='eisstand':
        d('gestell',L(schaukelgestell),-7.0,3.2,0,1.0);d('schaukel',L(schaukelbrett),-7.0,3.1,.62,1.0);d('sandkasten',L(sandkasten),-6.3,1.0,0,.85);d('karussell',L(karussell),7.0,3.0,0,1.0);d('karusselltier',L(karusselltier),0,0,0);d('karusselltier2',L(karusselltier,HONIG),0,0,0);d('zuckerstand',L(zuckerstand),5.55,1.0,0,.8);d('blasen',L(blasenmaschine),6.85,.8,0,.8)
