"""Schloss von innen: Eingangshalle, Wände und Böden der drei Schlosszimmer, Schlossmöbel zum Einrichten.
Aufruf: python insel_schloss.py moebel [name,name*] | w_<wand> | b_<boden> | namen        Halle: python raeume.py schlosshalle alles
Verhalten im Spiel: filzwelt/daten/schloss.js (Möbel, Regal, Räume, Halle)"""
import os,sys
os.environ.setdefault('BW','2800')
from eigenes import *
import raeume as R,insel_krone as IK
from insel_karte import setz
TUERKIS,KORALLE,PALM=IK.TUERKIS,IK.KORALLE,IK.PALM;GO,PERL,SAMT,NACHT='#eac06a','#fbe9e4','#c25e74','#8f80c4';BF=IK.BF;bl=IK.bl;schal=lambda c=PERL,x=0,y=0,z=0,s=1:setz(lambda:IK.muschel(c),x,y,z,s)
def halb(b,h):                                                                   # Umriss eines Rundbogens
    a=np.linspace(math.pi,0,28);r=b/2;return np.array([(-r,0),(-r,(h-r)/2)]+[(r*math.cos(q),h-r+r*math.sin(q)) for q in a]+[(r,(h-r)/2),(r,0)])
def bogenflaeche(b,h,y,f):
    r=b/2-.01
    def g(u,w):x=r*(u/np.pi-1);return x,0*u+y,w*(h-b/2+np.sqrt(np.maximum(r*r-x*x,0)))
    V,Fa,u,w=grid(90,90,g,wrap=False);return mesh(V,Fa,f(V[:,0],V[:,2]) if callable(f) else f,F())
def bogenrahmen(b,h,y,d,c):P=halb(b,h);r_(np.stack([P[:,0],0*P[:,0]+y,P[:,1]],-1),d,c,12)
def meerblick(x,z,h=2.6):
    c=mix(np.tile(lin('#f7e7c0'),(len(x),1)),lin('#6fbfbd'),(z-h*.2-.05*np.sin(x*5))*30);c=mix(c,lin('#fbf8f2'),(.03-np.abs(z-h*.2-.05*np.sin(x*5)))*60);c=mix(c,lin('#8fd3d4'),(np.sin(z*26+np.sin(x*6))-.5)*1.5*(z>h*.24)*(z<h*.46));return mix(c,lin('#bfe3ea'),(z-h*.46)*40)
def faecher(r,n,c1,c2,y=0,w=1.35):
    for i,a in enumerate(np.linspace(-w,w,n)):s_([cap((0,y,.1*r),(r*math.sin(a),y+.04*(i%2),.1*r+r*math.cos(a)),.05*r,.62*r*w/n*1.35)],(c1,c2)[i%2],.02,.022)
    b_((0,y-.04,.1*r),(.2*r,.12,.16*r),c1,16)
def kronchen(x,y,z,s=.3):setz(IK.krone,x,y,z,s)
def fuss(x,y,h=.25,r=.08):l_([(.01,0),(r*.7,0),(r,h*.3),(r*.55,h*.7),(r*.9,h)],GO,(x,y,0),24,10)
def mondsichel(x,y,z,r,c=GO):a=np.linspace(.75,5.53,26);r_(np.stack([x+r*np.cos(a),0*a+y,z+r*np.sin(a)],-1),r*.42*np.sin(np.linspace(.12,math.pi-.12,26))+.01,c,12)
def pfote(x,y,z,s,c):b_((x,y,z),(.26*s,.07,.21*s),c,16);[b_((x+q*.21*s,y,z+(.33-.11*abs(q)*.8)*s),(.095*s,.06,.115*s),c,12) for q in(-1.35,-.45,.45,1.35)]
# ---------- Möbel
def perlthron():
    faecher(1.35,9,PERL,'#f3b9ae',.42,1.15);x_((0,.05,.62),(1.5,1.1,.26),GO,.07);s_([ell((0,-.02,.82),(.68,.5,.2))],SAMT,.05,.02);[fuss(x,y,.5,.12) for x in(-.62,.62) for y in(-.4,.45)]
    for s in(-1,1):s_([cap((s*.78,.35,.98),(s*.78,-.42,.98),.13,.13)],SAMT,.02,.02);r_([(s*.78,-.4,.6),(s*.78,-.42,.78),(s*.78,-.42,.92)],.07,GO);b_((s*.78,-.53,.98),.12,GO,14)
    kronchen(0,.3,1.42,.42);[b_((1.42*math.sin(a),.32,.14+1.42*math.cos(a)),.085,CREME,12) for a in np.linspace(-1.15,1.15,9)];x_((0,-.2,.07),(2.0,1.7,.14),'#f3d9d0',.05)
def muschelbett():
    faecher(1.5,9,LILA,PERL,.78,1.2);x_((0,0,.42),(2.5,1.7,.34),GO,.08);[fuss(x,-.72,.28,.13) for x in(-1.1,1.1)]
    s_([ell((0,0,.68),(1.2,.86,.2)),cap((-.95,0,.66),(.95,0,.66),.2,.2)],'#fffaf2',.08,.03);s_([ell((0,-.3,.82),(1.22,.62,.2)),ell((0,-.82,.6),(1.14,.16,.3))],lambda V:mix(np.tile(lin('#b9a5dc'),(len(V),1)),lin('#fff1c9'),(.16-np.hypot((V[:,0]*2.1)%1-.5,((V[:,1]+V[:,2])*2.1)%1-.5))*16),.12,.024)
    [s_([ell((x,.45,1.0),(.42,.24,.22))],c,.05,.02) for x,c in((-.5,PERL),(.5,'#f3b9ae'))];kronchen(0,.6,1.75,.4)
def prinzessinnenbett():
    himmelbett();[b_((x,-.8,2.55+.05*math.cos(x*8)),.07,CREME,10) for x in np.linspace(-1.35,1.35,15)];kronchen(0,-.2,2.8,.6)
def samtsofa():
    s_([ell((-.2,.35,.95),(1.35,.2,.5)),cap((-1.2,.1,1.0),(-1.2,-.3,.9),.25,.25)],SAMT,.14,.028);s_([cap((-1.05,-.05,.62),(1.25,-.05,.62),.24,.24),ell((.1,-.1,.7),(1.35,.55,.2))],'#d67d90',.08,.028);x_((0,0,.4),(2.6,1.05,.16),GO,.06);[fuss(x,y,.34,.11) for x in(-1.15,1.15) for y in(-.4,.4)]
    s_([cap((-.75,-.32,1.0),(-.95,-.1,1.12),.15,.15)],GO,.03,.02);[b_((x,.17,z),.045,GO,10) for x,z in((-.7,1.1),(-.1,1.16),(.5,1.06))]
def samthocker():s_([ell((0,0,.6),(.55,.45,.19))],TUERKIS,.04,.02);a=np.linspace(0,2*np.pi,50);r_(np.stack([.52*np.cos(a),.42*np.sin(a),0*a+.5],-1),.05,GO);[fuss(x,y,.48,.1) for x in(-.34,.34) for y in(-.25,.25)];[b_((x,-.33,.36),.05,GO,8) for x in(-.2,0,.2)]
def festtafel():
    x_((0,0,.98),(3.3,1.25,.1),CREME,.04);x_((0,-.63,.78),(3.3,.05,.45),CREME,.02);[bl((x,-.68,.64),.11,BF[i%5]) for i,x in enumerate(np.linspace(-1.45,1.45,9))];r_([(-1.62,-.67,.57),(0,-.67,.57),(1.62,-.67,.57)],.035,GO);[fuss(x,y,.95,.14) for x in(-1.4,1.4) for y in(-.4,.4)];x_((0,0,1.04),(3.2,.42,.03),TUERKIS,.01)
def schminktisch():
    x_((0,0,.92),(1.9,.75,.12),PERL,.05);x_((0,-.05,.72),(1.7,.6,.3),'#f3b9ae',.04);[b_((x,-.38,.72),.06,GO,12) for x in(-.45,.45)];[fuss(x,y,.6,.11) for x in(-.75,.75) for y in(-.22,.22)]
    setz(lambda:faecher(.95,9,'#f3b9ae',PERL,.1,1.45),0,.12,.95);kreis(0,.1,1.62,.5,'#cfe6ee',.05);rad(0,.02,1.62,.53,.06,GO);[b_((x,-.1,1.05),(.08,.08,.11),c,12) for x,c in((-.75,TUERKIS),(-.55,LILA),(.62,HONIG))];schal(KORALLE,.8,-.1,.97,.4)
def goldkommode():kommode(1.8,1.05,.75,PERL,GO,2,TUERKIS);[schal(PERL,(j-.5)*.85,-.44,.2+i*.48,.42) for i in(0,1) for j in(0,1)]
def schatztruhe(auf):
    truhe(auf);[x_((s*.45,-.42,.32),(.1,.05,.6),GO,.02) for s in(-1,1)]
    if auf:r=np.random.default_rng(3);[b_((r.uniform(-.55,.55),r.uniform(-.28,.12),.74+r.uniform(0,.14)),(.1,.1,.05) if i%3 else .09,(GO,GO,ROSA,TUERKIS,GO,CREME)[i%6],12) for i in range(30)];kronchen(.1,-.05,.92,.3)
def kerzenstaender(an):
    l_([(.01,0),(.34,0),(.3,.08),(.08,.16),(.06,.8),(.1,.95),(.05,1.1),(.05,1.9)],GO)
    for x,z in((-.5,1.75),(0,2.0),(.5,1.75)):
        if x:r_(spl([(0,0,1.35),(x*.6,0,1.3),(x,0,z-.12)],16),.045,GO)
        l_([(.01,-.14),(.13,-.08),(.15,0),(.01,.0)],GO,(x,0,z));l_([(.01,0),(.075,0),(.075,.38),(.01,.4)],CREME,(x,0,z),24,8)
        if an:s_([cap((x,0,z+.46),(x,0,z+.68),.085,.02)],'#ffc760',.02,.012);b_((x,-.05,z+.5),(.04,.04,.07),'#fff3c0',10)
def perlenleuchter(an):
    r_([(0,0,0),(0,0,-.3),(0,0,-.6)],.03,GO);a=np.linspace(0,2*np.pi,60);r_(np.stack([.95*np.cos(a),.4*np.sin(a),0*a-1.0],-1),.06,GO);kronchen(0,0,-.75,.5)
    for i,q in enumerate(np.arange(8)*2*math.pi/8+.2):
        x,y=.95*math.cos(q),.4*math.sin(q);r_(spl([(0,0,-.55),(x*.6,y*.6,-.7),(x,y,-1)],12),.02,CREME,6);l_([(.01,0),(.06,0),(.06,.2),(.01,.2)],CREME,(x,y,-.96),16,8);[b_((x*.92,y*.92,-1.12-j*.11),.05,(PERL,'#cfe6ee')[j%2],10) for j in range(3-i%2)]
        if an:s_([cap((x,y,-.68),(x,y,-.52),.07,.02)],'#ffc760',.02,.012)
    [b_((x,-.42,-1.2-.18*math.cos(x*1.9)),.055,PERL,10) for x in np.linspace(-.75,.75,11)]
def wandfackel(an):
    schal(PERL,0,.0,-.55,.9);l_([(.02,-.45),(.09,-.3),(.12,.05),(.2,.18),(.14,.2),(.01,.18)],GO,(0,-.16,0));[r_(np.stack([.11*np.cos(a),-.16+.11*np.sin(a),0*a+z],-1),.03,SAMT) for a in(np.linspace(0,2*np.pi,24),) for z in(-.2,-.05)]
    if an:s_([cap((0,-.16,.32),(0,-.16,.75),.17,.02),cap((-.09,-.16,.3),(-.12,-.16,.55),.09,.01),cap((.09,-.16,.3),(.13,-.16,.52),.09,.01)],'#f49a4e',.05,.014);s_([cap((0,-.28,.3),(0,-.28,.5),.09,.02)],'#ffe28a',.03,.012)
    else:s_([ell((0,-.16,.22),(.14,.13,.07))],'#8a5a38',.02,.014)
def buntglas():
    def f(x,z):
        an=np.arctan2(z-1.35,x);k=np.floor((an+math.pi)/(math.pi/5)).astype(int)%5;d=np.hypot(x,z-1.35);c=np.array([lin(q) for q in('#f3a9b4','#f6d27a','#9fd6cf','#c6b2e6','#a9d0ea')])[(k+(d>.55)*2+(d>.95)*1)%5];c=mix(c,lin('#fff3c9'),(.2-d)*40);g=np.minimum(np.abs((an+math.pi)%(math.pi/5)-math.pi/10)*0+1,np.minimum(np.abs(d-.55),np.abs(d-.95)));return mix(c,lin(GO),(.03-g)*70)
    bogenflaeche(1.7,2.5,0,f);[r_([(.18*math.cos(a),-.03,1.35+.18*math.sin(a)),(.55*math.cos(a),-.03,1.35+.55*math.sin(a)),(.82*math.cos(a),-.03,min(1.35+.82*math.sin(a),2.4))],.022,GO,6) for a in np.arange(10)*math.pi/5];herz(0,-.06,1.35,.16,SAMT,.2);bogenrahmen(1.75,2.52,-.03,.09,PERL);x_((0,-.12,-.05),(2.1,.32,.13),GO,.04)
buntglas_=lambda:setz(buntglas,0,0,-1.25)
def seefenster():
    def g():bogenflaeche(1.9,2.6,0,lambda x,z:meerblick(x,z));setz(lambda:IK.palme(1.5,.2,2,.13),-.3,-.03,.35,.6);b_((.45,-.03,1.95),(.17,.04,.17),'#f6d27a',18);bogenrahmen(1.95,2.62,-.05,.1,GO);[bl((.98*math.cos(q),-.18,1.63+.98*math.sin(q)),.13,BF[i%5]) for i,q in enumerate(np.linspace(-.15,math.pi+.15,11))];x_((0,-.16,-.05),(2.3,.4,.13),PERL,.04)
    setz(g,0,0,-1.3)
def goldspiegel():
    b_((0,0,0),(.62,.05,.82),'#cfe6ee',36);a=np.linspace(0,2*np.pi,70);r_(np.stack([.66*np.cos(a),0*a-.04,.86*np.sin(a)],-1),.08,GO,12);r_([(-.3,-.06,.1),(-.12,-.06,.38),(.05,-.06,.6)],.03,'#ffffff',8);[b_((.75*math.cos(q),-.06,.96*math.sin(q)),.06,PERL,10) for q in np.arange(16)*math.pi/8];kronchen(0,-.02,.95,.36);[schal(KORALLE,s*.5,-.1,-.98,.42) for s in(-1,1)]
def katzenbild():
    x_((0,0,0),(1.35,.12,1.65),GO,.07);x_((0,-.05,0),(1.1,.1,1.4),NACHT,.02);s_([ell((0,-.14,-.42),(.36,.08,.3)),ell((0,-.18,.02),(.31,.1,.26))]+[cap((s*.18,-.16,.18),(s*.25,-.16,.4),.1,.02) for s in(-1,1)],'#fbf3e8',.05,.016)
    for s in(-1,1):auge((s*.12,-.28,.05),.04);r_([(s*.07,-.29,-.06),(s*.2,-.29,-.05),(s*.34,-.27,-.03)],.007,'#c9a88a',6)
    b_((0,-.3,-.04),(.03,.02,.022),'#e58a92',10);kronchen(0,-.16,.24,.23);r_(spl([(-.25,-.2,-.24),(0,-.26,-.3),(.25,-.2,-.24)],14),.04,SAMT,8)
def wappen():
    s_([ell((0,0,.18),(.6,.06,.42)),cap((-.32,0,.25),(0,0,-.55),.27,.05),cap((.32,0,.25),(0,0,-.55),.27,.05)],GO,.06,.02);s_([ell((0,-.05,.17),(.5,.05,.34)),cap((-.25,-.05,.22),(0,-.05,-.45),.22,.04),cap((.25,-.05,.22),(0,-.05,-.45),.22,.04)],TUERKIS,.06,.02);pfote(0,-.2,.0,.95,CREME);kronchen(0,-.02,.62,.4);[r_([(s*.75,.05,-.5),(0,.05,.05),(-s*.75,.05,.62)],.035,HOLZ,8) for s in(-1,1)]
def banner(c=SAMT):
    r_([(-.62,0,1.05),(0,0,1.05),(.62,0,1.05)],.05,GO);[b_((s*.66,0,1.05),.09,GO,12) for s in(-1,1)]
    V,Fa,u,w=grid(80,80,lambda u,w:(-.5+u/(2*np.pi),-.03+.04*np.sin(u*2+w*3),1.0-w*(1.75-.35*np.abs(2*(u/(2*np.pi))-1)*-1-.35)),wrap=False);mesh(V,Fa,mix(np.tile(lin(c),(len(V),1)),lin(GO),(np.abs(V[:,0])-.41)*40),F(),solid=.03);kronchen(0,-.1,.2,.33);herz(0,-.12,-.18,.14,CREME,.2)
def ritter():
    g,d='#c3cdd6','#9aa8b5';[s_([cap((s*.18,0,.55),(s*.2,0,.15),.14,.12),ell((s*.21,-.1,.09),(.13,.23,.09))],g,.03,.018) for s in(-1,1)];[b_((s*.19,-.13,.42),(.1,.06,.09),d,12) for s in(-1,1)]
    s_([ell((0,0,1.0),(.4,.28,.42)),ell((0,0,1.25),(.42,.26,.2))],g,.05,.02);x_((0,-.02,.68),(.66,.5,.12),GO,.04);herz(0,-.29,1.1,.15,SAMT,.2)
    for s in(-1,1):b_((s*.47,0,1.34),(.2,.2,.16),d,16);s_([cap((s*.5,-.02,1.25),(s*.58,-.16,.88),.11,.1),ell((s*.58,-.2,.8),(.11,.11,.11))],g,.03,.018)
    s_([ell((0,0,1.72),(.27,.26,.29))],g,.03,.018);x_((0,-.24,1.7),(.4,.08,.09),'#4a5560',.03);[b_((s*.09,-.29,1.7),.03,'#fff3c0',10) for s in(-1,1)];[x_((q*.09,-.25,1.56),(.03,.05,.12),d,.01) for q in(-1,0,1)]
    s_([cap((0,.0,2.0),(.04,.08,2.3),.05,.1),cap((.04,.08,2.3),(.2,.18,2.38),.1,.07),cap((.2,.18,2.38),(.36,.22,2.2),.07,.03)],KORALLE,.06,.016);r_([(.6,-.27,.05),(.6,-.27,1.2),(.6,-.27,2.35)],.035,HOLZ);s_([cap((.6,-.27,2.35),(.6,-.27,2.6),.09,.01)],GO,.01,.012);mesh([[.62,-.27,2.25],[.62,-.27,1.85],[1.1,-.27,2.05]],[[0,1,2]],TUERKIS,F(),solid=.03)
def blumensaeule():
    l_([(.01,0),(.42,0),(.42,.12),(.3,.2),(.26,.3),(.24,1.3),(.3,1.4),(.42,1.48),(.42,1.58),(.01,1.58)],PERL,fn=lambda u,w:1+.035*np.sin(u*12)*(w>.25)*(w<.75));l_([(.01,1.58),(.2,1.6),(.32,1.95),(.27,1.97),(.01,1.9)],GO);s_([ell((0,0,2.15),(.42,.36,.27))],'#7fae72',.05,.02);r=np.random.default_rng(5)
    for i in range(13):a=r.uniform(-2.9,-.25);q=r.uniform(.25,1);bl((.46*math.cos(a)*q,-.38*q,2.12+.32*r.uniform(-.7,1)),.13,BF[i%5])
    for s in(-1,1):r_(spl([(s*.25,-.2,2.0),(s*.42,-.25,1.8),(s*.38,-.25,1.45)],12),.02,'#6f9c5a',6)
def rosenbogen():
    b,h=2.1,2.9;[(bogenrahmen(b,h,y,.045,GO)) for y in(-.2,.2)];P=halb(b,h);r=np.random.default_rng(7);l=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];Q=np.stack([np.interp(np.linspace(0,l[-1],50),l,P[:,i]) for i in(0,1)],-1)
    s_([ell((x,0,z),(.13,.2,.13)) for x,z in Q[::1]],'#7fae72',.07,.032);[bl((x*1.02+r.uniform(-.06,.06),-.24,z+r.uniform(-.06,.06)),.125+.03*(i%2),(ROSA,CREME,SAMT,ROSA,'#f6c6ba')[i%5]) for i,(x,z) in enumerate(Q[1::2])]
def springbrunnen():
    l_([(.01,0),(1.15,0),(1.25,.12),(1.2,.42),(1.32,.5),(1.28,.58),(1.1,.55),(1.08,.4),(.01,.4)],PERL,U=110,fn=lambda u,w:1+.02*np.sin(u*14));l_([(.01,.44),(1.1,.44)],'#8fd3d4');[schal(('#f3b9ae',KORALLE)[i%2],1.28*math.cos(q),1.28*math.sin(q),.08,.5) for i,q in enumerate(np.linspace(-2.7,-.44,6))]
    l_([(.16,.4),(.1,.7),(.14,.95),(.6,1.12),(.64,1.2),(.5,1.18),(.01,1.12)],PERL);l_([(.01,1.16),(.52,1.17)],'#8fd3d4');l_([(.08,1.1),(.06,1.4),(.3,1.52),(.32,1.58),(.01,1.55)],PERL);s_([cap((0,0,1.55),(0,0,1.9),.09,.05),ell((0,0,1.95),(.14,.14,.09))],'#bfe8e8',.04,.016)
    for q in np.linspace(-2.9,-.24,6):x,y=math.cos(q),math.sin(q);r_(spl([(x*.28,y*.28,1.56),(x*.45,y*.45,1.62),(x*.58,y*.58,1.2)],10),.03,'#d8f2f0',6);r_(spl([(x*.6,y*.6,1.2),(x*.85,y*.85,1.15),(x*.98,y*.98,.48)],12),.04,'#d8f2f0',6)
def harfe():
    r_(spl([(-.55,0,.25),(-.62,0,1.2),(-.55,0,2.35)],20),.09,GO,12);r_(spl([(-.55,0,2.35),(-.1,0,2.5),(.25,0,2.05),(.75,0,2.1)],26),.085,GO,12);s_([cap((-.5,0,.3),(.72,0,2.08),.17,.1)],'#d79a5c',.03,.02);x_((-.35,0,.1),(1.0,.6,.2),GO,.06);[r_([(-.42+i*.12,-.04,.52+i*.19),(-.42+i*.12,-.04,1.3),(-.42+i*.12,-.04,2.33-.02*i-(.12 if i>3 else 0))],.011,CREME,6) for i in range(8)];schal(PERL,-.56,-.1,2.35,.6);bl((-.55,-.12,1.2),.14,ROSA)
def kutsche():
    s_([ell((x,0,1.35),(.42,.72,.72)) for x in(-.62,-.32,0,.32,.62)],PERL,.05,.03);kreis(0,-.72,1.38,.42,'#7a6aa8',.04);rad(0,-.76,1.38,.45,.06,GO);[s_([cap((s*.4,-.78,1.78),(s*.3,-.78,1.15),.12,.05)],ROSA,.03,.016) for s in(-1,1)];x_((0,0,.62),(1.7,.9,.14),GO,.05)
    for x,q in((-.85,.42),(.85,.42)):
        rad(x,-.62,q,.4,.065,SAMT);[r_([(x,-.62,q),(x+.2*math.cos(a),-.62,q+.2*math.sin(a)),(x+.38*math.cos(a),-.62,q+.38*math.sin(a))],.028,GO,6) for a in np.arange(8)*math.pi/4];b_((x,-.66,q),.09,GO,12);rad(x,.55,q,.4,.06,SAMT)
    kronchen(0,0,2.0,.5);[b_((x,-.6+.1*abs(x),2.0-.3*abs(x)**1.6),.06,GO,10) for x in np.linspace(-.8,.8,9)];r_(spl([(.9,-.1,.62),(1.35,-.1,.6),(1.6,-.1,.95)],14),.05,GO)
def katzenschloss():
    seil=lambda V:mix(np.tile(lin('#ecd6b0'),(len(V),1)),lin('#c9a06a'),np.sin(V[:,2]*60)*2);x_((0,0,.08),(2.5,1.3,.16),PERL,.06)
    for x,h,c in((-.85,1.5,TUERKIS),(.85,2.1,KORALLE)):s_([cap((x,0,.2),(x,0,h),.2,.2)],seil,.01,.032);l_([(.01,h),(.52,h),(.52,h+.1),(.01,h+.1)],PERL,(x,0,0));l_([(.36,h+.1),(.38,h+.75),(.01,h+.75)],PERL,(x,0,0));kreis(x,-.38,h+.4,.2,'#6b5a80',.03);l_([(.52,h+.72),(.3,h+1.05),(.01,h+1.45)],c,(x,0,0));b_((x,0,h+1.47),.07,GO,12)
    x_((0,0,1.0),(1.5,.95,.12),ROSA,.05);s_([ell((0,0,.55),(.5,.46,.4))],'#b9a5dc',.02,.03);kreis(0,-.44,.52,.24,'#5a4a68',.03);pfote(0,-.52,1.0,.28,CREME);a=np.linspace(0,2*np.pi,40);r_(np.stack([.48*np.cos(a),.34*np.sin(a),0*a+1.12],-1),.09,CREME);r_([(.45,-.42,2.1),(.42,-.44,1.8),(.45,-.44,1.6)],.012,CREME,6);b_((.45,-.44,1.52),.09,SAMT,12)
def katzenbett():
    s_([ell((0,0,.2),(.85,.6,.2))],SAMT,.03,.024);b_((0,-.04,.33),(.6,.4,.12),PERL,24);[b_((.84*math.cos(a),.6*math.sin(a),.2),.07,GO,10) for a in np.linspace(math.pi,2*math.pi,13)];[r_([(s*.72,.3,.2),(s*.72,.3,.9),(s*.6,.3,1.3)],.045,GO) for s in(-1,1)];V,Fa,u,w=grid(80,30,lambda u,w:(-.78+1.56*u/(2*np.pi),.34-.0*w,1.62-.22*np.abs(u/np.pi-1)**2-w*(.35+.35*np.abs(u/np.pi-1))+.03*np.sin(u*8)*w),wrap=False);mesh(V,Fa,'#f3b9ae',F(),solid=.03);kronchen(0,.3,1.55,.34)
def goldnapf():l_([(.01,0),(.3,0),(.36,.06),(.3,.26),(.25,.26),(.01,.17)],GO);r=np.random.default_rng(3);[b_((r.uniform(-.16,.16),r.uniform(-.14,.14),.25+r.uniform(0,.05)),.055,('#b07a4a','#c98b4e')[i%2],8) for i in range(16)];pfote(0,-.34,.1,.3,SAMT)
def kronenkissen():s_([ell((0,0,.13),(.42,.34,.13))]+[cap((s*.3,t*.22,.13),(s*.42,t*.3,.13),.07,.04) for s in(-1,1) for t in(-1,1)],SAMT,.06,.016);[b_((s*.45,-.32,.12),.05,GO,10) for s in(-1,1)];kronchen(0,0,.24,.4)
def drachenei():s_([ell((0,0,.42),(.32,.3,.4)),ell((0,0,.56),(.24,.23,.32))],lambda V:mix(np.tile(lin('#9fd6cf'),(len(V),1)),lin('#6fbfbd'),(np.sin(V[:,0]*18)*np.sin(V[:,2]*18)-.2)*4),.06,.016);l_([(.2,0),(.38,.03),(.42,.16),(.34,.2),(.2,.1)],GO);[b_((x,-.29+abs(x)*.2,z),.045,GO,10) for x,z in((-.12,.6),(.1,.46),(.02,.75))]
def laeufer():
    fein();G.cap=200000;G.dens,G.L,G.r=15000,.085,.0022;G.vd=np.array([0,.3,-1.]);V,Fa,u,w=grid(200,90,lambda u,w:((u/np.pi-1)*2.1,-.85+1.7*w,0*u+.06),wrap=False);d=np.minimum(2.1-np.abs(V[:,0]),.85-np.abs(V[:,1]));mesh(V,Fa,mix(np.tile(lin(SAMT),(len(V),1)),lin(GO),np.minimum(d-.1,.2-d)*60),F());G.vd=np.array([0,1.,0]);G.dens,G.L,G.r=9000,.05,.0016;[r_([(s*2.1,y,.06),(s*2.2,y,.05),(s*2.3,y,.04)],.025,GO,6) for s in(-1,1) for y in np.linspace(-.8,.8,15)]
def pfotenteppich():
    fein();G.cap=200000;G.dens,G.L,G.r=15000,.085,.0022;G.vd=np.array([0,.3,-1.])
    for x,y,a,b,c in((0,-.4,1.05,.6,'#b9a5dc'),(-1.42,.2,.42,.36,'#b9a5dc'),(-.52,.72,.44,.38,'#b9a5dc'),(.52,.72,.44,.38,'#b9a5dc'),(1.42,.2,.42,.36,'#b9a5dc')):V,Fa,u,w=grid(120,40,lambda u,w:(x+a*w*np.cos(u),y+b*w*np.sin(u),.075-.05*w**14));mesh(V,Fa,c,F())
    G.vd=np.array([0,1.,0])
def muschelteppich():
    fein();G.cap=200000;G.dens,G.L,G.r=15000,.085,.0022;G.vd=np.array([0,.3,-1.]);V,Fa,u,w=grid(260,90,lambda u,w:(1.9*w*np.cos(u)*(1+.04*np.abs(np.sin(u*8))),1.05*w*np.sin(u)*(1+.04*np.abs(np.sin(u*8))),.075-.05*w**14));k=(np.floor(u/(2*np.pi)*16)%2)>0;c=np.where(k[:,None],lin('#9fd6cf'),lin(PERL));c=np.where((w<.3)[:,None],lin('#f3b9ae'),c);mesh(V,Fa,c,F());G.vd=np.array([0,1.,0])
MS={'perlthron':([perlthron],'b',.95),'muschelbett':([muschelbett],'b'),'prinzessinnenbett':([prinzessinnenbett],'b',.95),'samtsofa':([samtsofa],'b'),'samthocker':([samthocker],'b'),'katzenbett':([katzenbett],'b',.95),
 'festtafel':([festtafel],'b'),'schminktisch':([schminktisch],'b'),'goldkommode':([goldkommode],'b'),'schatztruhe':([L(schatztruhe,False),L(schatztruhe,True)],'b'),
 'kerzenstaender':([L(kerzenstaender,False),L(kerzenstaender,True)],'b'),'perlenleuchter':([L(perlenleuchter,False),L(perlenleuchter,True)],'d',.9),'wandfackel':([L(wandfackel,False),L(wandfackel,True)],'w'),
 'buntglas':([buntglas_],'w'),'seefenster':([seefenster],'w'),'goldspiegel':([goldspiegel],'w'),'katzenbild':([katzenbild],'w'),'wappen':([wappen],'w'),'banner_rot':([banner],'w'),'banner_blau':([L(banner,'#5f9fb8')],'w'),
 'ritter':([ritter],'b'),'blumensaeule':([blumensaeule],'b'),'rosenbogen':([rosenbogen],'b'),'springbrunnen':([springbrunnen],'b',.95),'harfe':([harfe],'b'),'kutsche':([kutsche],'b'),'katzenschloss':([katzenschloss],'b',.95),
 'goldnapf':([goldnapf],'b'),'kronenkissen':([kronenkissen],'b'),'drachenei':([drachenei],'b'),'laeufer':([laeufer],'t'),'pfotenteppich':([pfotenteppich],'t'),'muschelteppich':([muschelteppich],'t')}
# ---------- Wände und Böden der Schlosszimmer
_f2=R.farbe
def farbe3(a,b,art):
    if art not in('c','p','m'):return _f2(a,b,art)
    def f(x,z):
        A=np.tile(lin(a),(len(x),1));q=z*1.25;p=x*1.25+.5*(np.floor(q)%2);u=(p%1-.5)/1.25;v=(q%1-.5)/1.25
        if art=='c':h=-.02+.13*np.abs(((u/.16+1)*1.5)%1-.5)*2;return mix(A,lin(b),np.minimum(np.minimum(.17-np.abs(u),v+.12),h-v)*60)
        if art=='p':d=np.minimum.reduce([np.hypot(u/1.2,v+.05)-.085]+[np.hypot(u-i*.075,v-.1+.03*abs(i))-.036 for i in(-1.45,-.5,.5,1.45)]);return mix(A,lin(b),-d*60)
        k=np.floor(p)%2;d=np.where(k>0,np.maximum(np.hypot(u,v)-.14,.12-np.hypot(u-.07,v-.04)),np.hypot(u,v)-.16*(.55+.45*np.cos(5*(np.arctan2(v,u)-1.57))));return mix(A,lin(b),-d*60)
    return f
R.farbe=farbe3
WS=dict(saal=('#fdeedd','#f0cf8c','c','#8fd0cb',KORALLE,PERL),mond=('#a99cd6','#f6e2a0','m','#c9bdea','#f6e2a0','#e6dcf6'),katzen=('#d3ead9','#a9d1b8','p','#f6d3c9',GO,'#fbf3e4'))
BS=dict(marmor=('fliesen','#fdf5ee','#f4cfc8'),lagune=('fliesen','#fbf5ec','#9fd6cf'),bambus=('dielen','#ecd6a4','#dcc083'))
def pfeiler(xs,c,band):
    teil('wand');group('pf');fein(1)
    for x in xs:l_([(.36,.0),(.36,.35),(.26,.5),(.24,4.1),(.32,4.3),(.4,4.45),(.4,4.6),(.01,4.6)],c,(x,YW-.16,0),40,50,fn=lambda u,w:1+.04*np.sin(u*12)*(w>.2)*(w<.8));setz(lambda:faecher(.55,7,c,band,-.1,1.2),x,YW-.5,3.95);r_(np.stack([x+.3*np.cos(q),YW-.16+.3*np.sin(q),0*q+3.95],-1),.05,GO) if (q:=np.linspace(0,2*np.pi,30)) is not None else 0
def bordüre(z,c1,c2,n=46):
    teil('wand');group('bo');fein(1);t=np.linspace(-10.5,10.5,240);r_(np.stack([t,0*t+YW-.14,z-.22*np.abs(np.sin(t*np.pi/3.3))**.8],-1),.045,c1,8);[b_((x,YW-.2,z-.22*abs(math.sin(x*math.pi/3.3))**.8-.02),.09,(c2,PERL)[i%2],12) for i,x in enumerate(np.linspace(-10.4,10.4,n*2))]
def wand_(n):a,b,art,l,c,p=WS[n];R.zimmer(a,b,art,l,'fliesen','#fdf5ee','#f4cfc8');pfeiler((-9.9,-6.6,-3.3,3.3,6.6,9.9),p,c);bordüre(4.75,GO,c)
# ---------- Eingangshalle
def tor(c,c2,zeichen_):
    b,h=2.0,3.1;bogenflaeche(b,h,-.02,lambda x,z:mix(np.tile(lin(c),(len(x),1)),lin(c2),((np.abs(np.abs(x)-.5)>.3)|(np.abs((z*1.05)%1-.5)>.42))*.8));r_([(0,-.08,0),(0,-.08,h/2),(0,-.08,h-.05)],.03,GO,8);[b_((s*.17,-.16,1.25),.085,GO,14) for s in(-1,1)];[x_((s*.72,-.07,z),(.5,.05,.1),GO,.02) for s in(-1,1) for z in(.55,2.0)]
    bogenrahmen(b+.12,h+.06,-.1,.13,PERL);bogenrahmen(b+.42,h+.21,-.04,.07,GO);[bl(((b/2+.14)*math.cos(q),-.28,h-b/2+(b/2+.14)*math.sin(q)),.15,BF[i%5]) for i,q in enumerate(np.linspace(.1,math.pi-.1,11))];kreis(0,-.14,h+.3,.36,CREME,.07);rad(0,-.2,h+.3,.37,.05,GO);setz(zeichen_,0,-.26,h+.3)
def zeichen_krone():setz(IK.krone,0,.0,-.17,.36)
def zeichen_mond():mondsichel(.03,0,0,.2,'#8f80c4');s_([cap((.13,-.02,.03),(.13+.08*math.sin(a),-.02,.03+.08*math.cos(a)),.035,.012) for a in np.arange(5)*1.2566],GO,.01,.01)
def zeichen_pfote():pfote(0,0,-.06,.62,SAMT)
def strandtor():
    b,h=2.3,3.3;bogenflaeche(b,h,0,lambda x,z:meerblick(x,z,3.3));setz(lambda:IK.palme(1.9,.45,3,.13),-.75,-.05,.25,.9);b_((.5,-.03,2.5),(.2,.04,.2),'#f6d27a',18);setz(IK.seestern,.55,-.08,.12,.4);bogenrahmen(b+.12,h+.06,-.1,.13,IK.BAMBUS);[bl(((b/2+.1)*math.cos(q),-.28,h-b/2+(b/2+.1)*math.sin(q)),.16,BF[i%5]) for i,q in enumerate(np.linspace(-.1,math.pi+.1,13))]
def sockel():l_([(.01,0),(.46,0),(.46,.1),(.33,.18),(.29,.28),(.29,.5),(.36,.58),(.46,.62),(.46,.7),(.01,.7)],PERL,fn=lambda u,w:1+.035*np.sin(u*12)*(w>.3)*(w<.65));a=np.linspace(0,2*np.pi,40);r_(np.stack([.31*np.cos(a),.31*np.sin(a),0*a+.52],-1),.035,GO);schal(KORALLE,0,-.33,.2,.4)
def samtkissen(c):s_([ell((0,0,.12),(.5,.42,.12))]+[cap((s*.36,t*.28,.12),(s*.5,t*.38,.12),.08,.04) for s in(-1,1) for t in(-1,1)],c,.07,.02);[b_((s*.54,-.4,.11),.055,GO,10) for s in(-1,1)]
SITZE=[(-1.75,3.0),(1.75,3.0),(-3.0,1.35),(3.0,1.35),(-6.5,2.9),(-6.2,.9),(-7.9,1.5),(6.5,2.9),(6.2,.9),(7.9,1.5)]
def halle(d):
    wand_('saal');teil('boden');group('lf',(0,-1.2,0));setz(lambda:(laeufer(),None),0,1.6,0,1.35)
    d('torsaal',L(tor,'#d98a94','#e8a9ae',zeichen_krone),0,4.0);d('tormond',L(tor,'#9d90cf','#b7abe0',zeichen_mond),-5.0,4.0,0,.92);d('torkatzen',L(tor,'#79bfa8','#9fd3bd',zeichen_pfote),5.0,4.0,0,.92);d('strandtor',strandtor,-8.3,4.0)
    d('fenster',buntglas,8.3,4.05,1.5);d('ritter',ritter,3.15,3.3,0,.92);d('maus',L(maus),0,0,0);d('saeule',blumensaeule,-3.2,3.3,0,.95);d('leuchter',[L(perlenleuchter),L(perlenleuchter,True)] if 0 else [L(perlenleuchter,False),L(perlenleuchter,True)],0,1.5,4.98,.78);d('banner',banner,-2.05,4.05,3.1,.8);d('banner2',L(banner,'#5f9fb8'),2.05,4.05,3.1,.8)
    for i,(x,y) in enumerate(SITZE):d(f'sockel{i+1}',sockel,x,y);d(f'kissen{i+1}',L(samtkissen,(SAMT,TUERKIS,LILA,KORALLE,HONIG)[i%5]),x,y-.02,.7,1,0,f'sockel{i+1}')
    return [(lambda:blumensaeule(),(),-3.9,-3.3,-1.2,1.0),(lambda:blumensaeule(),(),3.9,-3.3,-1.2,1.0)]
if __name__=='__main__':
    was=sys.argv[1];unschaerfe(1.6,12.6)
    if was=='namen':print(' '.join(MS));sys.exit()
    if was=='moebel':
        nur=sys.argv[2].split(',') if len(sys.argv)>2 else ['*']
        for n,v in MS.items():
            if not any(n==q or q.endswith('*') and n.startswith(q[:-1]) for q in nur):continue
            fs,art=v[0],v[1];s=v[2] if len(v)>2 else 1;ort={'b':(0,YB,0),'w':(0,YWD,3.0),'d':(0,2.6,4.05),'t':(0,0,0)}[art]
            for i,f in enumerate(fs):
                t=f'd_{n}'+(f'_{i}' if len(fs)>1 else '');teil(t);group(n,ort,0,s);fein(1);f();ebene('schloss_'+t,[t],[],[],False,ort)
                for o in objs():bpy.data.objects.remove(o,do_unlink=True)
    elif was[:2]=='w_':wand_(was[2:]);ebene('schloss_'+was,['wand'],['boden'],[],True)
    elif was[:2]=='b_':R.zimmer('#fbf0dc','#fbf0dc','','#fbf0dc',*BS[was[2:]]);ebene('schloss_'+was,['boden'],[],['wand'],True)
