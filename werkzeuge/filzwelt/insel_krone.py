"""Südsee-Prinzessinneninsel: Schloss, Bambus-Boutique, Tanzplatz und Ball. Aufruf: python insel_krone.py flaechen | dinge | ball | <teil,teil>"""
import sys
from insel_strand import *
import insel_strand as IS
from insel_kleider import bluete as bl, blatt, BF, GR, PERLE
BB=(BAMBUS,'#cfae62','#e6cd8e');MUSCH=('#f3a996','#f6c6ba')
def rohr(x,y,z0,z1,r=.09,c=BAMBUS):
    r_([(x,y,z0),(x,y,(z0+z1)/2),(x,y,z1)],r,c,10);a=np.linspace(0,2*np.pi,18);[r_(np.stack([x+r*1.04*np.cos(a),y+r*1.04*np.sin(a),0*a+z],-1),r*.16,'#b08a4c',6) for z in np.arange(z0+.35,z1,.55)]
def wand(x0,x1,y,h,r=.09):n=int((x1-x0)/(r*1.9));[r_([(x0+(i+.5)*(x1-x0)/n,y,0),(x0+(i+.5)*(x1-x0)/n,y,h/2),(x0+(i+.5)*(x1-x0)/n,y,h+.05*(i%2))],r,BB[i%3],10) for i in range(n)]
def seil(x0,x1,y,z,c='#a9804a'):r_([(x0,y,z),((x0+x1)/2,y,z),(x1,y,z)],.04,c,8)
def bogen(x,y,z,r,n,c):[bl((x+r*math.cos(a),y,z+r*math.sin(a)),.11,c[i%len(c)]) for i,a in enumerate(np.linspace(-.35,math.pi+.35,n))]
def wimpel(x,y,z,c):r_([(x,y,z),(x,y,z+.35),(x,y,z+.7)],.025,HOLZ,6);mesh([[x+.02,y,z+.7],[x+.02,y,z+.38],[x+.45,y,z+.54]],[[0,1,2]],c,F(),solid=.04)
def dach(r,h,z):
    """Dach aus drei Lagen Palmblättern."""
    l_([(.01,h),(r*.5,h*.45),(r*.92,.02),(.01,0)],'#6f9c5a',(0,0,z))
    for k,(q,n) in enumerate(((1.0,20),(.72,15),(.42,10))):
        for i in range(n):a=(i+.5*(k%2))*2*math.pi/n;p=(r*q*.42*math.cos(a),r*q*.42*math.sin(a),z+h*(1-q*.62)+.05);e=(r*q*1.08*math.cos(a),r*q*1.08*math.sin(a),z+h*(1-q)-.1);blatt(p,np.array(e)-p,np.linalg.norm(np.array(e)-p),r*.17,GR[(i+k)%3])
def turm_(x,y,r,h,rd,hd,c):
    setz(lambda:turm(r,h,False),x,y);setz(lambda:dach(rd,hd,0),x,y,h-.05);wimpel(x,y,h+hd-.1,c)
def schloss():
    wand(-1.75,1.75,.35,1.35,.1);[seil(-1.75,1.75,.22,z) for z in(.25,1.15)]
    turm_(-1.85,.2,.48,1.9,.92,.85,KORALLE);turm_(1.85,.2,.48,1.9,.92,.85,TUERKIS);setz(lambda:turm(.85,2.55,False),0,.45);setz(krone,0,.45,2.6,1.28)
    x_((0,-.44,.5),(.86,.08,1.0),'#8a5a38',.03);kreis(0,-.44,1.0,.43,'#8a5a38',.04);[x_((q*.2,-.5,.55),(.035,.03,1.1),'#6f4527',.01) for q in(-1,0,1)];b_((.13,-.53,.6),.05,HONIG,10);bogen(0,-.5,.98,.53,11,(ROSA,CREME,KORALLE,HONIG))
    for x,z,y in((-1.85,1.3,-.32),(1.85,1.3,-.32),(0,2.0,-.46)):kreis(x,y,z,.19,'#8fd0cb',.03);setz(lambda:setz(muschel,0,0,0,.52),x,y-.08,z-.42)
    [setz(lambda i=i:muschel(MUSCH[i%2]),x,.16,1.36,.62) for i,x in enumerate((-1.2,-.98,.98,1.2))]
    for s in(-1,1):s_([ell((s*1.1,-.35,.16),(.42,.25,.22))],'#7fae72',.05,.02);[bl((s*1.1+q*.24,-.6,.2+.1*(i%2)),.1,BF[i%5]) for i,q in enumerate((-1.2,-.4,.4,1.2))]
def huette():
    wand(-1.3,1.3,.55,1.6);[rohr(s*1.4,y,0,1.75,.08) for s in(-1,1) for y in(-.35,.6)];x_((0,-.35,.4),(2.3,.45,.75),TUERKIS,.05);x_((0,-.36,.8),(2.6,.62,.09),HOLZ,.03);[setz(lambda i=i:muschel(MUSCH[i%2]),-.85+i*.425,-.62,.28,.55) for i in range(5)]
    for k in range(3):
        for i in range(14):blatt((-1.62+i*.25+.12*(k%2),.35-.3*k,2.45-.2*k),(.05*(i%3-1),-.62,-.5),.8,.2,GR[(i+k)%3],(0,-.63,.78))
    seil(-1.35,1.35,.1,1.62);z=1.55                                              # Kleider an der Stange
    for x,c,c2 in((-.85,KORALLE,CREME),(-.3,'#e3c27c','#c79a58'),(.28,TUERKIS,CREME),(.85,PALM,HONIG)):l_([(.09,.0),(.12,-.12),(.1,-.2),(.22,-.5),(.26,-.56)],c,(x,.1,z));l_([(.255,-.53),(.27,-.6)],c2,(x,.1,z),W=8,solid=.02)
    setz(krone,-.7,-.4,.86,.34);[b_((.45+q*.16,-.4,.9+.02*q),.075,c,12) for q,c in enumerate((KORALLE,CREME,TUERKIS))];x_((0,-.72,2.28),(.95,.09,.52),'#e6c795',.05);setz(lambda:l_([(.05,.36),(.1,.26),(.08,.2),(.2,.0)],KORALLE),0,-.82,2.08,1.05)
def scheibe(r,ring=26):
    fein(0);G.vd=np.array([0,.3,-1.]);V,Fa,u,w=grid(260,70,lambda u,w:(r*w*np.cos(u),r*w*np.sin(u),.05+.012*np.sin(w*40)));t=np.floor(u/(2*np.pi)*24)%2;mesh(V,Fa,np.where((w<.24)[:,None],lin(KORALLE),np.where((w<.3)[:,None],lin(CREME),np.where((t>0)[:,None],lin('#e6cd8e'),lin('#d3b06e')))),F());G.vd=np.array([0,1.,0]);fein(1)
    a=np.linspace(0,2*np.pi,80);r_(np.stack([r*np.cos(a),r*np.sin(a),0*a+.07],-1),.07,'#b08a4c',10);[bl((r*1.03*math.cos(q),r*1.03*math.sin(q),.13),.17,BF[i%5],(0,-.75,.65)) for i,q in enumerate(np.arange(ring)*2*math.pi/ring)]
    [bl((0,0,.09),r*.055,CREME,(0,-.4,1)) for q in(0,)]
def geschenk(c,s):
    x_((0,0,.3),(.72,.6,.56),c,.06);x_((0,0,.31),(.13,.63,.59),s,.03);x_((0,0,.31),(.75,.13,.59),s,.03);WT.schleife_gross(0,-.02,.62,.42,s);bl((0,-.12,.68),.12,CREME)
def papagei(auf):
    R,GR_='#e0675a','#5fae8a';s_([ell((0,0,.5),(.24,.22,.34)),ell((0,-.03,.92),(.2,.19,.19))],R,.07,.014);[s_([cap((q*.05,.1,.25),(q*.12,.14,-.22),.07,.03)],c,.02,.012) for q,c in((-1,'#5f9fd0'),(0,HONIG),(1,'#5f9fd0'))]
    for s in(-1,1):
        P=[((s*.2,.0,.62),(s*.62,.0,1.0)),((s*.2,.0,.56),(s*.66,.0,.74))] if auf else [((s*.23,-.02,.62),(s*.27,-.02,.28))]
        for i,(p,q) in enumerate(P):s_([cap(p,q,.11,.05)],(HONIG,GR_)[i] if auf else GR_,.03,.013)
        if not auf:s_([cap((s*.235,-.06,.6),(s*.25,-.06,.46),.075,.05)],HONIG,.02,.012)
        b_((s*.095,-.16,.96),.07,CREME,14);auge((s*.1,-.215,.96),.036);r_(spl([(s*.07,-.08,.18),(s*.08,-.12,.1),(s*.1,-.2,.08)],8),.022,HONIG,6)
    s_([cap((0,-.18,.9),(0,-.3,.83),.075,.03)],'#4c4650' if 0 else HONIG,.02,.012);[s_([cap((0,.0,1.08),(q*.09,.05,1.27),.04,.02)],c,.02,.01) for q,c in((-1,HONIG),(0,R),(1,GR_))]
def gruss_krebs():krebs();setz(lambda:[bl((q*.09,-.02,.45),.07,(ROSA,CREME,HONIG)[q+1]) for q in(-1,0,1)],0,0,0)
def kroete():
    for x in(-.32,.34):s_([cap((x,-.2,.2),(x,-.28,.05),.12,.12)],'#a9cf95',.02,.014)
    setz(schildkroete,0,0,.12);bl((-.7,-.15,.78),.1,KORALLE)
def fackel():rohr(0,0,0,1.55,.065);l_([(.08,1.45),(.2,1.72),(.18,1.78),(.05,1.74)],'#a9804a');a=np.linspace(0,2*np.pi,24);r_(np.stack([.14*np.cos(a),.14*np.sin(a),0*a+1.55],-1),.03,KORALLE,8);[bl((q*.13,-.16+.05*abs(q),1.6),.09,(ROSA,CREME,KORALLE)[q+1]) for q in(-1,0,1)]
def girlande():
    t=np.linspace(-1,1,40);r_(np.stack([t*1.05,0*t,-.42*(1-t**2)],-1),.028,'#6f9c5a',8)
    for i,q in enumerate(np.linspace(-.94,.94,11)):bl((q*1.05,-.06,-.42*(1-q*q)-.02),.135,BF[i%5]);blatt((q*1.05+.08,-.01,-.42*(1-q*q)-.03),(.3,-.1,-1),.22,.05,GR[i%3])
def haengelaterne(an):
    r_([(0,0,0),(0,0,-.1),(0,0,-.2)],.015,HOLZ,6);l_([(.05,-.18),(.17,-.24),(.17,-.28)],'#a9804a',W=14);l_([(.15,-.28),(.27,-.42),(.29,-.58),(.24,-.76),(.13,-.86)],lambda u,w:mix(np.tile(lin('#ffdc78' if an else '#f7dcc0'),(len(u),1)),lin('#f3a05f' if an else KORALLE),(np.sin(u*8)-.45)*4),U=160);l_([(.13,-.85),(.15,-.9),(.05,-.93)],'#a9804a',W=12);[r_([(q*.06,-.02,-.93),(q*.07,-.02,-1.03),(q*.06,-.02,-1.13-.04*(q==0))],.017,(ROSA,CREME,TUERKIS)[q+1],6) for q in(-1,0,1)]
def pfosten():
    rohr(0,0,0,2.9,.085)
    for i in range(9):a=i*2*math.pi/9;blatt((0,0,2.9),(math.cos(a),math.sin(a)*.7,.45-.25*(i%2)),.62,.12,GR[i%3])
    bl((0,-.12,2.9),.16,KORALLE)
def bodenbluete(an):
    for i in range(6):a=i*math.pi/3;V,Fa,_=sdf([cap((.12*math.cos(a),.12*math.sin(a),0),(.42*math.cos(a),.42*math.sin(a),0),.09,.18)],.02,.016);V[:,2]=.05+V[:,2]*.3;mesh(V,Fa,'#ffe08a' if an else '#f6c6ba',F())
    b_((0,0,.08),(.16,.16,.08),'#fff6d8' if an else KORALLE,16)
def ukulele():
    s_([ell((0,0,.36),(.36,.12,.34)),ell((0,0,.78),(.27,.12,.26))],'#d79a5c',.06,.014);kreis(0,-.115,.62,.12,'#7a4a2c',.03);x_((0,-.05,1.32),(.13,.09,.75),'#8a5a38',.02);x_((0,-.05,1.78),(.2,.09,.25),'#d79a5c',.03);[r_([(q*.03,-.13,.3),(q*.03,-.125,1.0),(q*.03,-.115,1.7)],.007,CREME,6) for q in(-1.5,-.5,.5,1.5)];x_((0,-.13,.28),(.24,.04,.05),'#8a5a38',.01);[b_((s*.13,-.05,z),.04,HONIG,10) for s in(-1,1) for z in(1.72,1.84)];bl((-.2,-.13,.2),.09,ROSA);bl((.2,-.13,.86),.07,CREME)
def trommel_():
    l_([(.01,0),(.3,0),(.24,.3),(.3,.62),(.42,.95),(.41,1.0),(.01,1.02)],lambda u,w:mix(np.tile(lin('#c98a55'),(len(u),1)),lin(KORALLE),(np.sin(u*7+w*9)-.55)*4));l_([(.43,.93),(.45,.98),(.36,1.04),(.01,1.05)],CREME);a=np.linspace(0,2*np.pi,30);r_(np.stack([.44*np.cos(a),.44*np.sin(a),0*a+.95],-1),.035,TUERKIS,8);[r_([(s*.1,-.1,1.1),(s*.34,-.2,1.3),(s*.55,-.3,1.48)],.03,HOLZ,8) for s in(-1,1)];[b_((s*.1,-.1,1.12),.07,ROSA,12) for s in(-1,1)]
def busch(k):
    s_([ell((-.25,0,.2),(.35,.25,.26)),ell((.25,.02,.24),(.38,.25,.3)),ell((0,-.05,.34),(.32,.25,.3))],'#7fae72',.08,.02);[blatt((q*.3,.05,.35),(q,-.1,.8),.5,.11,GR[int(q*2)%3]) for q in(-1,-.5,.5,1)];[bl((x,-.27,z),.13,BF[(i+k)%5]) for i,(x,z) in enumerate(((-.42,.2),(-.12,.4),(.2,.2),(.45,.38),(.14,.56)))]
def petale(c):s_([ell((0,0,0),(.12,.03,.08)),cap((.08,0,0),(.16,0,.01),.05,.03)],c,.03,.01)
def notenbild():r_([(.16,0,.15),(.16,0,.5),(.16,0,.86)],.035,KORALLE,8);b_((.04,0,.13),(.16,.1,.12),KORALLE,16);s_([cap((.16,0,.84),(.42,0,.62),.07,.04)],KORALLE,.02,.012)
def leihnacht():vollmond();setz(muschel,0,-.36,.1,.8)
def boden_weg():
    strand(0,2.5,14,8.5,.4);rng=np.random.default_rng(3);G.vd=np.array([0,.3,1.])
    P=spl([(-1.6,-6.5,0),(-.9,-3.4,0),(-.5,-1.6,0),(-1.6,.2,0),(-2.6,1.7,0),(-2.9,3.6,0)],60);Z=.37;W=np.linspace(.75,.42,60);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];N=np.stack([-T[:,1],T[:,0],0*T[:,0]],-1);U=11
    V=np.concatenate([P+N*W[:,None]*(j/(U-1)*2-1)+[0,0,Z+.06*(1-(j/(U-1)*2-1)**2)] for j in range(U)]);mesh(V,[[j*60+i,j*60+i+1,(j+1)*60+i+1,(j+1)*60+i] for j in range(U-1) for i in range(59)],'#f9ecd2',F());G.vd=np.array([0,1.,0])
    for s in(-1,1):
        for i in range(2,58,3):p=P[i]+N[i]*W[i]*s*1.08;bl((p[0],p[1],Z+.1),.13+.02*(i%2),BF[(i//3+(s>0))%5],(0,-.75,.65))
def innen():
    """Bambus-Boutique von innen."""
    n=64
    for i in range(n):x=-9+18*(i+.5)/n;r_([(x,4,-.2),(x,4,3),(x,4,7.2)],.145,BB[i%3],10)
    for z in(.35,3.0,5.6):r_([(-9,3.82,z),(0,3.82,z),(9,3.82,z)],.07,'#a9804a',8)
    fein(0);V,Fa,u,w=grid(300,120,lambda u,w:((u/(2*np.pi)-.5)*20,4-8.5*w,0*u),wrap=False);G.vd=np.array([0,.3,-1.]);a=np.floor(V[:,0]*2.2);b=np.floor(V[:,1]*2.2);mesh(V,Fa,np.where(((a+b)%2>0)[:,None],lin('#ecd6a4'),lin('#dfc489')),F());G.vd=np.array([0,1.,0]);setz(lambda:scheibe(2.1,24),0,.2,.02)
    def fenster(x,z,r):
        kreis(x,3.7,z,r,'#9fd6dc',.05);x_((x,3.62,z-r*.52),(r*1.66,.04,r*.5),TUERKIS,.02);a=np.linspace(0,2*np.pi,50);r_(np.stack([x+r*np.cos(a),0*a+3.55,z+r*np.sin(a)],-1),.1,'#a9804a',10);setz(lambda:palme(1.2,.35,2,.12),x-.25,3.5,z-r*.7,.75);[bl((x+r*1.02*math.cos(q),3.42,z+r*1.02*math.sin(q)),.17,BF[i%5]) for i,q in enumerate(np.linspace(-.3,math.pi+.3,11))]
    fenster(-2.6,3.3,.85);fenster(2.6,3.3,.85)
    for x in(-5.2,5.2):
        for z in(1.35,2.45,3.55):x_((x,3.4,z),(2.2,.75,.09),HOLZ,.03);[r_([(x+s*1.02,3.4,z-.02),(x+s*1.02,3.4,z+.6),(x+s*1.02,3.4,z+1.15)],.03,'#c79a58',6) for s in(-1,1)]
        setz(krone,x-.55,3.2,1.42,.4);setz(lambda:busch(1),x+.5,3.2,1.42,.6);setz(muschel,x-.6,3.15,2.52,.95);setz(seestern,x+.05,3.2,2.52,.75);setz(muschel,x+.65,3.15,2.52,.75);setz(lambda:kleiner_hut(ROSA),x-.5,3.2,3.62);setz(lambda:kleiner_hut(TUERKIS),x+.5,3.2,3.62)
    t=np.linspace(-1,1,60);r_(np.stack([t*8,0*t+3.3,5.0+.75*t**2],-1),.04,'#6f9c5a',8);[bl((q*8,3.2,5.0+.75*q*q-.05),.2,BF[i%5]) for i,q in enumerate(np.linspace(-.97,.97,37))]
    for x in(-1.25,0,1.25):setz(lambda:haengelaterne(True),x,3.0,5.1,1.0)
    for x in(-3.75,3.75):setz(lambda:busch(2),x,2.6,0,1.25)
def kleiner_hut(c):l_([(.42,.0),(.4,.04),(.24,.06),(.22,.2),(.1,.3),(.01,.31)],'#e8c98c');l_([(.25,.06),(.24,.13)],c,W=8,solid=.02)
D3={'krone_d_schloss':(schloss,.92),'krone_d_huette':(huette,.8),'krone_d_platz':(lambda:scheibe(1.55,18),.8),'krone_d_paket_0':(lambda:geschenk(ROSA,CREME),.72),'krone_d_paket_1':(lambda:geschenk(TUERKIS,HONIG),.72),'krone_d_paket_2':(lambda:geschenk('#a9cf95',KORALLE),.72),'krone_d_papagei_0':(lambda:papagei(False),.8),'krone_d_papagei_1':(lambda:papagei(True),.8),'krone_d_krebs':(gruss_krebs,.72),'krone_d_kroete':(kroete,.72),
 'krone_d_busch_0':(lambda:busch(0),.85),'krone_d_busch_1':(lambda:busch(2),.85),'krone_d_schild':(lambda:schild(krone),.75),'krone_d_schild_boot':(lambda:setz(palme,0,0),.3),
 'ball_d_platz':(lambda:scheibe(3.35,38),.6),'ball_d_pfosten':(pfosten,.95),'ball_d_fackel':(fackel,.85),'ball_d_flamme':(flammen,.62),'ball_d_girlande':(girlande,1),'ball_d_laterne_0':(lambda:haengelaterne(False),.95),'ball_d_laterne_1':(lambda:haengelaterne(True),.95),'ball_d_bluete_0':(lambda:bodenbluete(False),.8),'ball_d_bluete_1':(lambda:bodenbluete(True),.8),
 'ball_d_ukulele':(ukulele,.9),'ball_d_trommel':(trommel_,.9),'ball_d_mond':(leihnacht,.9),'ball_d_note':(notenbild,.9),'ball_d_petale_0':(lambda:petale(ROSA),1),'ball_d_petale_1':(lambda:petale(CREME),1),'ball_d_petale_2':(lambda:petale(KORALLE),1)}
del D3['krone_d_schild_boot']
if __name__=='__main__':
    was=sys.argv[1]
    if was in('flaechen','sand'):teil('ksand');group('s');boden_weg();ebene('krone_sand',['ksand'],voll=True)
    if was in('flaechen','innen'):
        for o in objs():bpy.data.objects.remove(o)
        teil('innen');group('i');innen();ebene('bambus_innen',['innen'],voll=True)
    if was not in('flaechen','sand','innen'):
        for n in [n for n in D3 if was=='dinge' or n.startswith(was) or n in was.split(',')]:f,s=D3[n];teil(n);g=group(n,(0,0,0),0,s);fein(1);f();ebene(n,[n],ref=(0,0,0))
