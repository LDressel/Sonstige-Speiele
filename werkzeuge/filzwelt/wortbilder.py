"""Bilder für die Lernspiele der Filzschule (Reimen, Silben, Anlaute) und die Gegenstände der Schule.
Aufruf: python wortbilder.py alles | neu | probe | name,name      Wörter, Silben und Reime: filzwelt/daten/woerter.js
Vorhandene Bilder aus den Zimmern werden mitbenutzt, die Zuordnung steht in packe.py (WORTE)."""
from raeume import *
import fluegel as FL, eigenes_teile as ET, schule_teile as ST
W,S_='#ffffff','#4a4148'
GRUEN,ORANGE='#8fb573','#e8a05a'
def mm(x,y,z,b,c='#8a4a40',r=.009,h=.03):
    on=G.on;G.on=False;m=np.linspace(-1,1,16);tube(np.stack([x+m*b,0*m+y,z+h*m**2],-1),r,c,F(),8);G.on=on
uni=lambda c:(lambda V:np.tile(lin(c),(len(V),1)))
def oh(x,z,c,innen=None,art='rund'):
    for s in(-1,1):
        if art=='rund':b_((s*x,0,z),(.12,.07,.12),c,16);b_((s*x,-.055,z),(.07,.03,.07),innen or c,12)
        if art=='spitz':s_([cap((s*x,0,z-.06),(s*(x+.05),0,z+.13),.09,.015)],c,.02,.012);s_([cap((s*x,-.07,z-.04),(s*(x+.04),-.04,z+.08),.045,.01)],innen or c,.01,.01)
        if art=='haenge':s_([cap((s*x,-.02,z),(s*(x+.13),-.05,z-.2),.08,.09)],c,.02,.014)
        if art=='seit':s_([cap((s*x,0,z),(s*(x+.2),-.01,z+.03),.05,.08)],c,.02,.014);s_([cap((s*(x+.04),-.06,z),(s*(x+.17),-.06,z+.025),.02,.045)],innen or c,.01,.01)
        if art=='lang':s_([cap((s*x*.7,0,z),(s*x,0,z+.32),.065,.05)],c,.02,.014);s_([cap((s*x*.72,-.05,z+.04),(s*x*.98,-.045,z+.29),.03,.025)],innen or c,.01,.01)
def tier(c,bauch=None,ohr='rund',innen=ROSA,schnauze=None,nase='#e58a92',cf=None,kopf=.29,nuester=False,wange=True):
    """Sitzendes Kuscheltier von vorn"""
    f=cf or uni(c)
    s_([ell((0,.02,.33),(.27,.24,.33))]+[ell((s*.17,-.14,.07),(.11,.17,.08)) for s in(-1,1)]+[cap((s*.2,-.08,.48),(s*.2,-.22,.26),.075,.075) for s in(-1,1)],f,.05,.015)
    if bauch:b_((0,-.15,.34),(.17,.11,.21),bauch,20)
    s_([ell((0,-.03,.86),(kopf,kopf*.9,kopf*.92))],f,.03,.015);oh(kopf*.78,.86+kopf*.72 if ohr in('rund','spitz','lang') else .92,c,innen,ohr)
    if schnauze:b_((0,-.26,.78),(.16,.1,.105),schnauze,20)
    [auge((s*.115,-kopf*.93,.9),.032) for s in(-1,1)]
    y=-.36 if schnauze else -kopf*.94-.02
    if nuester:[b_((s*.055,y,.8),.022,'#8a4a50',8) for s in(-1,1)]
    else:b_((0,y,.82),(.04,.025,.028),nase,12)
    mund(y+.012,.74,.05)
    if wange:[b_((s*.2,-kopf*.8,.79),(.045,.02,.035),'#f3b1bf',10) for s in(-1,1)]
def flecken(a,b,f=7,s=0):return lambda V:mix(np.tile(lin(a),(len(V),1)),lin(b),(np.sin(V[:,0]*f+1.3+s)+np.sin(V[:,2]*f*.9+V[:,1]*5+s)-.55)*7)
def streifen(a,b,f=26):return lambda V:mix(np.tile(lin(a),(len(V),1)),lin(b),(np.sin(V[:,2]*f+np.abs(V[:,0])*8)-.2)*5)
def kuh():tier('#fbf3e8',None,'seit',ROSA,'#f3b9c0',cf=flecken('#fbf3e8','#6b5148'),nuester=True);[s_([cap((s*.13,0,1.1),(s*.17,0,1.22),.035,.015)],'#e8c98c',.01,.01) for s in(-1,1)]
def schwein():tier('#f3b1bf','#f9cfd6','spitz','#e58a99','#ee97a8',nuester=True)
def hund():tier('#d8a870','#fbeedb','haenge',None,'#fbeedb',nase=S_)
def schaf():
    tier('#f3dcc8',None,'seit',ROSA,None,nase='#c98a7c',cf=uni('#fbf5ea'));r=np.random.default_rng(3)
    for i in range(46):a=r.uniform(0,6.28);z=r.uniform(.12,.62);q=.27*math.sqrt(max(.1,1-((z-.33)/.36)**2));b_((q*math.cos(a),q*.95*math.sin(a),z),.085,'#fffaf2',10)
    [b_((.2*math.cos(a),-.02+.15*math.sin(a),1.09+.05*math.cos(a*3)),.1,'#fffaf2',10) for a in np.arange(9)*.698];b_((0,-.05,1.15),.12,'#fffaf2',12);b_((0,-.2,.84),(.2,.12,.19),'#f3dcc8',18);[auge((s*.09,-.31,.88),.028) for s in(-1,1)];b_((0,-.325,.8),(.035,.02,.022),'#c98a7c',10);mund(-.315,.74,.045)
def affe():tier('#a9764a','#f0cfa6','rund','#f0cfa6',None,cf=uni('#a9764a'));[b_((s*.09,-.21,.92),(.12,.07,.12),'#f0cfa6',16) for s in(-1,1)];b_((0,-.24,.79),(.17,.09,.11),'#f0cfa6',18);[auge((s*.09,-.285,.93),.032) for s in(-1,1)];b_((0,-.335,.83),(.03,.02,.02),'#7a5236',10);mund(-.325,.75,.07);[b_((s*.36,-.02,.88),(.09,.06,.1),'#f0cfa6',12) for s in(-1,1)]
def loewe():
    [b_((.36*math.cos(a),.05,.86+.36*math.sin(a)),(.13,.1,.13),'#c9803f' if i%2 else '#d99550',14) for i,a in enumerate(np.arange(14)*.4488)];tier('#f0c06a','#fbe3b0','rund','#fbe3b0','#fff0d0',nase='#8a5a4a')
def tiger_():tier('#eda55c','#fff4e6','rund','#fff0dc','#fff4e6',cf=streifen('#eda55c','#5a4038'))
def zebra():tier('#fffaf2',None,'lang',ROSA,'#6b6068',cf=streifen('#fffaf2','#5a5058',24),nuester=False,nase='#4a4148');[b_((0,.02-.05*i,1.16-.02*i),.07,'#5a5058',10) for i in range(4)]
def baer():tier('#b98456','#f0cfa6','rund','#f0cfa6','#f5dcb8',nase=S_)
def esel():tier('#b0a9ae','#ece4e2','lang','#efc9cb','#ece4e2',nase='#6b6068',nuester=True)
def ziege():
    tier('#fbf3e8',None,'seit','#efc9cb','#ffffff',nase='#c98a7c');[r_(spl([(s*.1,0,1.08),(s*.15,.03,1.26),(s*.27,.06,1.32)],10),[.045,.043,.04,.037,.034,.03,.026,.022,.016,.01],'#c9a274') for s in(-1,1)];s_([cap((0,-.28,.7),(0,-.3,.52),.05,.012)],'#fbf3e8',.01,.01)
def elefant():
    tier('#a9b7c6','#c6d0da','rund',None,None,wange=True,nase='#a9b7c6');[b_((s*.36,.03,.9),(.2,.05,.24),'#a9b7c6',22) for s in(-1,1)];[b_((s*.36,-.02,.89),(.13,.03,.17),'#efc3cc',18) for s in(-1,1)];r_(spl([(0,-.22,.84),(0,-.4,.7),(.02,-.44,.5),(.14,-.46,.42)],16),np.linspace(.09,.045,16),'#a9b7c6',14);[s_([cap((s*.1,-.26,.74),(s*.13,-.38,.64),.028,.012)],CREME,.01,.01) for s in(-1,1)]
def giraffe():
    f=flecken('#f4d080','#b97f48',15);s_([ell((0,.05,.32),(.25,.23,.32)),cap((0,.02,.5),(0,0,1.35),.13,.1)]+[ell((s*.15,-.14,.07),(.1,.15,.08)) for s in(-1,1)],f,.06,.015);s_([ell((0,-.05,1.5),(.17,.18,.16)),ell((0,-.2,1.43),(.12,.12,.09))],uni('#f4d080'),.04,.012);[r_([(s*.07,0,1.62),(s*.08,0,1.7),(s*.08,0,1.78)],.02,'#b97f48') for s in(-1,1)];[b_((s*.08,0,1.81),.038,'#8a5a3c',10) for s in(-1,1)];[auge((s*.1,-.195,1.54),.026) for s in(-1,1)];[b_((s*.04,-.315,1.45),.014,'#8a5a4a',8) for s in(-1,1)];oh(.17,1.56,'#f4d080',ROSA,'seit');mund(-.31,1.385,.04)
def schlange():
    P=spl([(.5,.1,.08),(.1,-.1,.08),(-.35,.05,.09),(-.1,.25,.1),(.25,.12,.2),(.12,-.05,.42),(-.02,-.1,.68)],70);s_([cap(P[i],P[i+1],.02+.075*min(1,i/12),.02+.075*min(1,(i+1)/12)) for i in range(69)],lambda V:mix(np.tile(lin('#8fc07a'),(len(V),1)),lin('#f2d06a'),(np.sin(V[:,0]*22+V[:,1]*9+V[:,2]*22)-.35)*5),.02,.015);s_([ell((-.03,-.17,.74),(.13,.16,.11))],'#8fc07a',.02,.012);[auge((-.03+s*.07,-.27,.79),.026) for s in(-1,1)];r_([(-.03,-.32,.72),(-.03,-.4,.7),(-.03,-.45,.69)],.012,ROT);mm(-.03,-.33,.7,.05)
def schnecke():
    s_([cap((-.42,0,.08),(.4,0,.08),.09,.05),cap((-.42,0,.08),(-.52,-.02,.42),.09,.085)],'#f0d2a8',.05,.014);t=np.linspace(0,4.6*np.pi,140);R=.3-.27*t/t[-1];r_(np.stack([.08+R*np.cos(t),0*t-.05*t/t[-1],.42+R*np.sin(t)],-1),.075-.03*t/t[-1],'#e58a99',14);b_((.08,.02,.42),(.3,.14,.3),'#f3b1bf',26);[r_([(-.55+s*.05,-.02,.48),(-.57+s*.07,-.03,.58),(-.58+s*.09,-.03,.66)],.016,'#f0d2a8') for s in(-1,1)];[auge((-.58+s*.09,-.035,.68),.034) for s in(-1,1)];mm(-.53,-.115,.4,.035)
def wurm():
    P=spl([(.5,0,.09),(.25,0,.3),(0,0,.1),(-.25,0,.14),(-.38,0,.5)],46);s_([cap(P[i],P[i+1],.09,.09) for i in range(45)],streifen('#f0a3b3','#e58a99',40),.02,.015);b_((-.39,-.01,.58),(.13,.12,.13),'#f0a3b3',18);[auge((-.39+s*.055,-.115,.61),.026) for s in(-1,1)];mm(-.39,-.13,.54,.04)
def raupe():
    for i in range(6):b_((.55-i*.2,0,.16+.05*(i%2)),.15,(GRUEN,'#c9dd8f')[i%2],20);[b_((.55-i*.2+s*.05,-.1,.03),.035,HONIG,8) for s in(-1,1)]
    b_((-.6,-.02,.36),.2,ROT,24);[auge((-.6+s*.08,-.19,.4),.03) for s in(-1,1)];mm(-.6,-.215,.3,.06);[r_([(-.6+s*.07,0,.54),(-.6+s*.1,0,.63),(-.6+s*.13,0,.7)],.014,S_) for s in(-1,1)];[b_((-.6+s*.13,0,.72),.035,HONIG,10) for s in(-1,1)]
def summer(c1,c2,fl,aug=None):
    s_([ell((.1,0,.42),(.3,.2,.21))],lambda V:mix(np.tile(lin(c1),(len(V),1)),lin(c2),(np.sin(V[:,0]*21+1)-.1)*6),.02,.013);b_((-.27,-.02,.44),.18,c2 if aug else c1,22);[s_([ell((.1+s*.09,.06+.03*s,.72),(.12,.03,.2))],fl,.01,.014) for s in(-1,1)]
    if aug:[ball((-.32+s*.1,-.12,.5),.1,aug,GLASS(),16) for s in(-1,1)]
    else:[auge((-.32+s*.07,-.18,.48),.03) for s in(-1,1)]
    mm(-.29,-.21,.38,.045,c2 if not aug else '#e6d0d0');[r_([(-.3+s*.05,-.03,.6),(-.35+s*.07,-.04,.69),(-.4+s*.09,-.05,.74)],.013,S_) for s in(-1,1)];[b_((-.4+s*.09,-.05,.75),.03,S_,8) for s in(-1,1)]
def biene():summer('#f4cd5c','#5a4640','#e6f1f6')
def fliege():summer('#7f95a6','#5f7284','#e6f1f6','#c4505f')
def kaefer():
    s_([ell((0,0,.3),(.42,.32,.3))],ROT,.02,.016);r_([(0,-.31,.32),(0,-.2,.53),(0,0,.61)],.014,S_);[b_((x,y,z),(.07,.05,.07),S_,12) for x,y,z in((-.2,-.255,.36),(.2,-.255,.36),(-.27,-.16,.46),(.27,-.16,.46),(-.12,-.2,.5),(.12,-.2,.5))];b_((0,-.29,.22),(.2,.14,.17),S_,20);[ball((s*.08,-.4,.28),.045,'#ffffff',GLASS(),12) for s in(-1,1)];[auge((s*.08,-.435,.28),.024) for s in(-1,1)];[r_([(s*.06,-.3,.38),(s*.1,-.34,.48),(s*.15,-.36,.55)],.012,S_) for s in(-1,1)]
def krake():
    s_([ell((0,0,.62),(.32,.29,.32))]+[cap((.24*math.cos(a),.2*math.sin(a),.38),(.42*math.cos(a),.36*math.sin(a),.08),.085,.06) for a in np.arange(8)*.785+.39]+[cap((.42*math.cos(a),.36*math.sin(a),.08),(.55*math.cos(a+.25),.45*math.sin(a+.25),.12),.06,.035) for a in np.arange(8)*.785+.39],'#b79ad6',.05,.016);[ball((s*.11,-.27,.66),.07,'#ffffff',GLASS(),14) for s in(-1,1)];[auge((s*.11,-.325,.66),.038) for s in(-1,1)];mund(-.3,.5,.07);[b_((s*.21,-.24,.54),(.045,.02,.035),'#f3b1bf',10) for s in(-1,1)]
def dino():
    s_([ell((.05,0,.4),(.32,.24,.3)),cap((-.12,0,.5),(-.32,0,.95),.15,.11),ell((-.42,-.02,1.02),(.2,.15,.14)),cap((.28,0,.3),(.72,0,.12),.15,.03)]+[cap((x,y,.25),(x,y,.05),.09,.095) for x in(-.1,.22) for y in(-.12,.12)],'#9cc99a',.06,.017);[s_([cap((x,0,z),(x+.04,0,z+.13),.06,.012)],HONIG,.01,.01) for x,z in((-.16,.98),(-.1,.8),(.02,.69),(.18,.69),(.33,.56),(.47,.38))];[auge((-.45+s*0,-.15,1.06),.03) for s in(0,)];mm(-.47,-.175,.97,.05);b_((-.33,-.15,.97),(.04,.02,.03),'#f3b1bf',8)
def clown():
    b_((0,0,.55),.36,'#fbe0cb',30);[b_((s*.38+.03*math.cos(i*2.1),.03,.62+.11*math.sin(i*2.1)),.13,ORANGE,12) for s in(-1,1) for i in range(4)];b_((0,-.38,.53),.085,ROT,16);[auge((s*.13,-.32,.66),.035) for s in(-1,1)];mund(-.345,.36,.14,ROT,.02,.06);[b_((s*.23,-.28,.47),(.06,.03,.05),'#f3b1bf',10) for s in(-1,1)];l_([(.24,0),(.16,.2),(.01,.45)],lambda u,w:mix(np.tile(lin(BLAU),(len(u),1)),lin(CREME),(np.sin(w*24))*5),(0,0,.86));b_((0,0,1.34),.07,ROT,12);[b_((.3*math.cos(a),-.05+.24*math.sin(a),.16),.1,(HONIG,BLAU,ROSA)[i%3],10) for i,a in enumerate(np.arange(11)*.571)]
# ---------- Dinge
def dose():l_([(.01,0),(.3,0),(.32,.03),(.31,.08),(.31,.72),(.32,.77),(.3,.8),(.01,.8)],lambda u,w:mix(np.tile(lin('#cfd8dc'),(len(u),1)),lin(ROT),((w>.32)&(w<.72))*1.),U=90);herz(0,-.32,.42,.12,CREME,.15);r_(spl([(-.05,-.05,.83),(.05,-.1,.9),(.12,-.02,.83)],8),.02,'#cfd8dc')
def rose():
    r_(spl([(0,0,0),(.03,0,.35),(0,0,.72)],12),.03,'#7fa863');[s_([ell((s*.14,-.02,.3+.1*s),(.13,.03,.06))],'#7fa863',.01,.012) for s in(-1,1)];t=np.linspace(0,5.2*np.pi,120);R=.04+.2*t/t[-1];V=np.stack([R*np.cos(t),R*np.sin(t),.98-.16*t/t[-1]],-1);r_(V,.06,ROT,12);b_((0,0,.84),(.24,.24,.16),'#c4505f',22);[b_((.23*math.cos(a),.23*math.sin(a),.86),(.12,.12,.14),ROT,14) for a in np.arange(6)*1.047]
def hose():s_([cap((-.18,0,.85),(.18,0,.85),.13,.13)]+[cap((s*.14,0,.78),(s*.2,0,.14),.15,.135) for s in(-1,1)],'#7f9fc0',.03,.016);[l_([(.15,0),(.155,.05),(.14,.09)],CREME,(s*.205,0,.02),solid=.015) for s in(-1,1)];x_((0,-.01,.95),(.56,.27,.08),'#5f7fa4',.03);b_((0,-.15,.95),.035,HONIG,10);[r_([(s*.1,-.145,.84),(s*.18,-.15,.78),(s*.25,-.13,.8)],.009,HONIG) for s in(-1,1)]
def tanne():r_([(0,0,0),(0,0,.12),(0,0,.25)],.08,HOLZ);[l_([(r,z),(r*.55,z+h*.5),(.02,z+h)],c,(0,0,0),U=90,fn=lambda u,w:1+.08*np.sin(u*9)*(1-w)) for r,z,h,c in((.48,.18,.6,'#6f9a68'),(.38,.5,.55,'#7fa878'),(.27,.82,.5,'#8fb586'))]
def knopf():s_([ell((0,0,.42),(.4,.1,.4))],ROSA,.01,.016);rad(0,-.07,.42,.33,.045,'#d9697c');[b_((x,-.1,.42+z),(.05,.03,.05),'#8a4a50',12) for x in(-.09,.09) for z in(-.09,.09)];r_([(-.09,-.13,.33),(0,-.14,.42),(.09,-.13,.51)],.018,CREME);r_([(.09,-.13,.33),(0,-.14,.42),(-.09,-.13,.51)],.018,CREME)
def tonne():l_([(.01,0),(.3,0),(.36,.2),(.38,.42),(.36,.64),(.3,.84),(.01,.84)],lambda u,w:mix(np.tile(lin(HOLZ),(len(u),1)),lin('#b98a56'),(np.sin(u*14)-.8)*9),U=140);[ring(r,z,.03,'#8d9aa3') for r,z in((.35,.17),(.35,.67))]
def schuh_():s_([ell((-.18,0,.16),(.26,.15,.15)),ell((.16,0,.2),(.2,.15,.18)),cap((.18,0,.2),(.2,0,.36),.13,.13)],ROT,.06,.015);s_([cap((-.32,0,.03),(.26,0,.03),.12,.12)],CREME,.01,.016);[r_([(-.14+i*.09,-.1,.29+i*.04),(-.12+i*.09,0,.33+i*.04),(-.14+i*.09,.1,.29+i*.04)],.016,CREME) for i in range(3)];l_([(.14,0),(.155,.03),(.14,.06)],CREME,(.2,0,.42),solid=.02)
def klee():
    r_(spl([(.08,0,0),(.0,0,.25),(0,0,.5)],10),.03,'#6f9a68')
    for a in(0,1,2,3):t=a*1.571+.785;[b_((.2*math.cos(t)+.09*math.cos(t+s),0,.68+.2*math.sin(t)+.09*math.sin(t+s)),(.13,.05,.13),GRUEN,16) for s in(-.9,.9)];b_((.12*math.cos(t),-.01,.68+.12*math.sin(t)),(.1,.045,.1),GRUEN,12)
def decke_():
    for i,c in enumerate((BLAU,CREME,ROSA,CREME)):s_([cap((-.36,0,.09+i*.15),(.36,0,.09+i*.15),.09,.09),cap((-.36,.22,.09+i*.15),(.36,.22,.09+i*.15),.09,.09)],c,.08,.018)
    [b_((-.42+.105*i,-.1,.02),.035,HONIG,8) for i in range(9)]
def boot():
    V,Fa,_=sdf([cap((-.4,0,.18),(.4,0,.18),.2,.2),ell((0,0,.16),(.62,.2,.17))],.05,.018);V[:,2]=np.minimum(V[:,2],.26);mesh(V,Fa,ROT,F());x_((0,0,.27),(1.05,.36,.05),CREME,.02);r_([(0,0,.25),(0,0,.7),(0,0,1.2)],.03,HOLZ)
    for s,c,w_,h in((1,CREME,.42,.8),(-1,HONIG,.3,.62)):V=np.array([[s*.05,0,.4],[s*(.05+w_),0,.4],[s*.05,0,.4+h]]);mesh(np.vstack([V,V+[0,.03,0]]),[[0,1,2],[5,4,3],[0,3,4],[0,4,1],[1,4,5],[1,5,2],[2,5,3],[2,3,0]],c,F())
    s_([cap((0,0,1.22),(.18,0,1.17),.05,.01)],BLAU,.01,.01)
def brett_():x_((0,0,.24),(1.15,.1,.36),'#e0b57f',.04,(0,.12,0));[r_([(-.5,-.06,.24+z-.06),(0,-.06,.24+z),(.5,-.06,.24+z+.06)],.01,'#b98a56') for z in(-.09,.02,.1)];[b_((s*.46,-.06,.24-s*.055),.03,'#8d9aa3',8) for s in(-1,1)]
def turm():
    l_([(.01,0),(.34,0),(.3,.9),(.36,.95),(.36,1.1),(.01,1.1)],lambda u,w:mix(np.tile(lin('#e6d5cc'),(len(u),1)),lin('#cbb5ab'),((np.sin(w*70)>.93)|(np.sin(u*8+np.floor(w*11)*1.57)>.97))*1.),U=140);[x_((.33*math.cos(a),.33*math.sin(a),1.16),(.13,.13,.14),'#e6d5cc',.02,(0,0,a)) for a in np.arange(8)*.785];l_([(.3,1.15),(.16,1.42),(.01,1.75)],ROT);s_([cap((0,-.33,.02),(0,-.33,.26),.11,.11)],'#8a5a3c',.01,.014);s_([cap((0,-.31,.62),(0,-.31,.7),.06,.06)],'#5f7284',.01,.012);s_([cap((0,0,1.78),(.2,0,1.72),.05,.01)],HONIG,.01,.01)
def stein():s_([ell((0,0,.24),(.42,.32,.26)),ell((-.18,-.05,.16),(.28,.28,.18)),ell((.22,.02,.18),(.26,.26,.17))],flecken('#b8b3b6','#a39ea3',11),.08,.018)
def mund_():[s_([ell((s*.12,-.0,.4),(.2,.1,.1)),ell((s*.24,0,.36),(.16,.08,.07))],ROT,.05,.013) for s in(-1,1)];s_([ell((0,0,.24),(.3,.11,.11))],ROT,.03,.013);s_([ell((0,-.06,.32),(.27,.07,.055))],'#8a3a48',.01,.012);x_((0,-.1,.355),(.3,.05,.05),W,.015)
def nase_():s_([cap((0,.05,.85),(0,-.12,.4),.08,.14),ell((0,-.17,.32),(.17,.17,.14))]+[ell((s*.16,-.08,.28),(.11,.11,.1)) for s in(-1,1)],'#f3cdb2',.07,.014);[b_((s*.1,-.17,.19),(.05,.05,.025),'#c98a7c',10) for s in(-1,1)]
def zange():[r_(spl([(s*.24,0,.0),(s*.26,0,.25),(-s*.03,0,.55)],14),.065,ROT) for s in(-1,1)];b_((0,-.05,.55),(.09,.07,.09),'#8d9aa3',14);[r_(spl([(s*.03,0,.55),(s*.17,0,.75),(s*.03,0,.98)],12),.05,'#aab5bc') for s in(-1,1)]
def bus():
    x_((0,0,.46),(1.3,.5,.62),'#f0c04c',.09);x_((0,-.01,.2),(1.32,.52,.08),ROT,.03);[x_((-.45+.3*i,-.26,.57),(.23,.03,.25),'#cfe6ee',.03) for i in range(4)];x_((.5,-.26,.42),(.17,.03,.44),'#cfe6ee',.03) if 0 else None;[(rad(x,-.26,.15,.1,.05,S_),b_((x,-.27,.15),.06,CREME,10)) for x in(-.38,.38)];b_((-.65,-.15,.3),.05,CREME,10)
def auto():
    s_([cap((-.45,0,.28),(.45,0,.28),.17,.17),cap((-.45,.18,.28),(.45,.18,.28),.17,.17),cap((-.45,-.1,.28),(.45,-.1,.28),.17,.17),cap((-.18,0,.5),(.18,0,.5),.2,.2)],BLAU,.08,.018);[x_((s*.14,-.19,.55),(.22,.04,.2),'#eef6f8',.04) for s in(-1,1)];[(rad(x,-.27,.14,.1,.05,S_),b_((x,-.28,.14),.06,CREME,10)) for x in(-.34,.34)];b_((-.61,-.12,.32),.05,HONIG,10)
def kamm():x_((0,0,.62),(1.0,.1,.18),LILA,.05);[x_((-.45+i*.082,0,.36),(.04,.07,.42),LILA,.012) for i in range(12)];herz(0,-.07,.63,.07,CREME,.2)
def fahne():
    r_([(-.35,0,0),(-.35,0,.7),(-.35,0,1.35)],.035,HOLZ);b_((-.35,0,1.38),.06,HONIG,12);V,Fa,u,w=grid(80,40,lambda u,w:(-.32+u/6.283*.9,.05*np.sin(u*1.6),.72+w*.56),wrap=False);mesh(V,Fa,np.where((w<.33)[:,None],lin(HONIG),np.where((w<.67)[:,None],lin(CREME),lin(ROT))),F(),solid=.02)
def flasche_():l_([(.01,0),(.22,0),(.24,.04),(.24,.55),(.1,.78),(.09,.95),(.01,.95)],GRUEN);l_([(.11,.92),(.11,1.03),(.01,1.04)],ROT);l_([(.246,.18),(.25,.3),(.246,.45)],CREME,W=10,solid=.01);b_((0,-.26,.31),(.07,.03,.07),ROT,12)
def bank_():[x_((0,-.12+.12*i,.42),(1.3,.1,.07),HOLZ,.02) for i in range(3)];[x_((0,.22,.6+.17*i),(1.3,.06,.12),HOLZ,.02) for i in range(3)];[(x_((s*.5,0,.2),(.08,.42,.4),'#8fb092',.02),x_((s*.5,.24,.6),(.08,.07,.75),'#8fb092',.02)) for s in(-1,1)]
def gabel():r_([(0,0,0),(0,0,.4),(0,0,.72)],.045,'#b9c6cc');s_([cap((-.12,0,.76),(.12,0,.76),.05,.05)],'#b9c6cc',.03,.012);[r_([(x,0,.76),(x,0,.95),(x,0,1.15)],.03,'#b9c6cc') for x in(-.13,0,.13)];b_((0,-.045,.08),(.06,.03,.1),ROSA,10)
def loeffel():r_([(0,0,0),(0,0,.4),(0,0,.76)],.045,'#b9c6cc');s_([ell((0,0,.95),(.18,.05,.24))],'#c9d3d8',.01,.013);b_((0,-.045,.95),(.12,.03,.17),'#a9b7bf',16);b_((0,-.045,.08),(.06,.03,.1),BLAU,10)
def zahn():s_([ell((s*.13,0,.52),(.18,.17,.2)) for s in(-1,1)]+[cap((s*.13,0,.42),(s*.17,0,.08),.13,.06) for s in(-1,1)],'#fffdf6',.07,.015);[auge((s*.1,-.17,.54),.03) for s in(-1,1)];mund(-.185,.42,.06);[b_((s*.2,-.15,.46),(.04,.02,.03),'#f3b1bf',10) for s in(-1,1)]
def schiene():
    [x_((0,.04-i*.0,.06+.14*i),(.95-.09*i,.12,.07),HOLZ,.02,(-.5,0,0)) for i in range(6)];[r_([(s*.36,-.07,.02),(s*.29,-.05,.44),(s*.21,-.03,.86)],.035,'#8d9aa3') for s in(-1,1)]
def ring_w():rad(0,0,.34,.28,.055,'#f0c04c');s_([cap((0,0,.66),(0,0,.82),.13,.05),cap((0,0,.72),(0,0,.76),.15,.15)],'#e58a99',.02,.012);b_((-.05,-.13,.8),.025,W,8)
def nest_():
    r=np.random.default_rng(5);G.on=True;l_([(.01,.02),(.3,0),(.48,.18),(.5,.32),(.4,.34),(.34,.2),(.01,.14)],'#b98a56',U=90)
    for i in range(34):a=r.uniform(0,6.28);z=r.uniform(.06,.33);q=.36+.14*z/.33;r_([(q*math.cos(a+t),q*math.sin(a+t),z+.05*t*r.uniform(-1,1)) for t in(-.35,0,.35)],.017,('#a9764a','#cf9d66','#d9b078')[i%3],6)
    [b_((x,y,.33),(.11,.11,.15),c,16) for x,y,c in((-.16,-.05,BLAU),(.14,-.08,CREME),(0,.12,ROSA))]
def ufo():s_([ell((0,0,.34),(.6,.5,.13))],'#b9c6d6',.02,.02);ball((0,0,.44),(.27,.25,.25),'#bfe6da',GLASS(),30);b_((0,-.05,.5),(.12,.1,.13),GRUEN,16);[auge((s*.05,-.15,.53),.022) for s in(-1,1)];[b_((.52*math.cos(a),.43*math.sin(a),.34),.055,(ROT,HONIG,LILA)[i%3],10) for i,a in enumerate(np.arange(12)*.5236)];l_([(.15,.12),(.22,.24)],HONIG,solid=.02)
def ananas():l_([(.01,0),(.2,.02),(.29,.25),(.27,.5),(.16,.68),(.01,.7)],lambda u,w:mix(np.tile(lin('#f0b84c'),(len(u),1)),lin('#c98a3f'),((np.abs(np.sin(u*4+w*13))<.16)|(np.abs(np.sin(u*4-w*13))<.16))*1.),U=160,W=100);[s_([cap((0,0,.66),(.3*math.cos(a)*q,.2*math.sin(a)*q,.98+.14*(1-q)),.06,.012)],'#7fa863',.01,.012) for q in(.95,.45) for a in np.arange(7)*.8976+q]
def traube():[b_((x*.17+(z%2)*.085-.17*(3-z*.5)/2+.085*0,.06*math.sin(x*3+z),.72-z*.14),.115,('#9a7cc4','#ab8fd2')[(x+z)%2],16) for z in range(5) for x in range(max(1,4-z*3//4))];r_([(0,0,.78),(.02,0,.9),(.06,0,.97)],.028,'#8a6a48');s_([ell((.17,-.02,.9),(.15,.04,.09))],GRUEN,.01,.013)
def wurst():s_([cap((-.38,0,.22),(0,0,.14),.13,.13),cap((0,0,.14),(.38,0,.22),.13,.13)],'#c9705a',.05,.015);[r_([(-.28+.14*i,-.13,.12+.05*abs(i-2)),(-.24+.14*i,-.145,.19+.04*abs(i-2)),(-.2+.14*i,-.12,.26+.04*abs(i-2))],.012,'#a04f42') for i in range(5)];[b_((s*.52,0,.26),.04,'#a04f42',8) for s in(-1,1)]
def tuer():x_((0,.03,.72),(.88,.1,1.44),CREME,.03);x_((0,-.03,.7),(.7,.1,1.32),ROSA,.03);[x_((0,-.09,z),(.46,.03,.42),'#f7c9d0',.02) for z in(.38,.98)];b_((.27,-.11,.7),.05,HONIG,14)
def leiter():[r_([(s*.26,0,0),(s*.22,0,.7),(s*.18,0,1.4)],.045,HOLZ) for s in(-1,1)];[r_([(-.25+.012*i,0,.18+.24*i),(0,0,.18+.24*i),(.25-.012*i,0,.18+.24*i)],.035,HONIG) for i in range(5)]
def insel():s_([ell((0,0,.08),(.62,.45,.1))],'#9fcbe0',.02,.02);s_([ell((0,0,.16),(.42,.3,.14))],'#f0d9a0',.02,.018);r_(spl([(.02,0,.24),(.1,0,.55),(0,0,.95)],14),.045,'#b98a56');[s_([cap((0,0,.98),(.2*math.cos(a),.14*math.sin(a),1.08),.05,.05),cap((.2*math.cos(a),.14*math.sin(a),1.08),(.42*math.cos(a),.3*math.sin(a),.88),.05,.015)],'#7fa863',.03,.013) for a in np.arange(6)*1.047+.3];[b_((x,-.05,.92),.05,'#8a5a3c',10) for x in(-.05,.05)]
def hut_():l_([(.5,0),(.52,.02),(.28,.05),(.27,.4),(.2,.5),(.01,.5)],'#7f95c0',U=100,solid=.02);l_([(.285,.07),(.285,.17)],HONIG,W=8,solid=.02)
def jacke_():s_([cap((-.12,0,.78),(.12,0,.78),.14,.14),cap((-.13,0,.7),(-.15,0,.16),.17,.18),cap((.13,0,.7),(.15,0,.16),.17,.18)]+[cap((s*.24,0,.8),(s*.45,-.02,.32),.11,.1) for s in(-1,1)],GRUEN,.05,.016);x_((0,-.18,.45),(.025,.03,.75),HONIG,.01);[b_((.07,-.19,z),.035,CREME,10) for z in(.7,.48,.26)];[l_([(.1,0),(.11,.04)],CREME,(s*.45,-.02,.24),W=6,solid=.03) for s in(-1,1)];l_([(.13,0),(.17,.08)],CREME,(0,0,.88),W=10,solid=.03)
def jojo():[s_([ell((0,s*.07,.28),(.27,.07,.27))],ROT,.01,.014) for s in(-1,1)];herz(0,-.15,.3,.12,CREME,.2);r_(spl([(0,0,.54),(.05,0,.8),(-.03,0,1.05)],14),.014,CREME);rad(-.03,0,1.12,.07,.018,CREME)
def anker():rad(0,0,1.0,.09,.04,'#7f95a6');r_([(0,0,.92),(0,0,.5),(0,0,.1)],.055,'#7f95a6');r_([(-.22,0,.76),(0,0,.76),(.22,0,.76)],.045,'#7f95a6');r_(spl([(-.42,0,.38),(-.3,0,.12),(0,0,.04),(.3,0,.12),(.42,0,.38)],24),.06,'#7f95a6');[s_([cap((s*.42,0,.36),(s*.46,0,.52),.09,.01)],'#7f95a6',.01,.012) for s in(-1,1)]
def ampel():r_([(0,.06,0),(0,.06,.3),(0,.06,.5)],.05,'#8d9aa3');x_((0,0,.86),(.4,.26,.96),'#5f6b76',.06);[b_((0,-.14,.86+(1-i)*.29),(.12,.05,.12),c,20) for i,c in enumerate((ROT,'#f2c14e','#7fb56a'))]
def krone():
    V,Fa,u,w=grid(160,24,lambda u,w:((.36+.05*w)*np.cos(u),(.36+.05*w)*np.sin(u),.05+w*(.2+.24*np.abs(np.cos(u*2.5))**.8)));mesh(V,Fa,'#f0c552',GOLD(),solid=.035);[b_((.41*math.cos(a),.41*math.sin(a),.52),.05,(ROT,BLAU,LILA)[i%3],12) for i,a in enumerate(np.arange(5)*1.2566)];[b_((.39*math.sin(a),-.39*math.cos(a),.15),.045,c,12) for a,c in((-.6,BLAU),(0,ROT),(.6,GRUEN))]
def korb_():
    for i in range(6):ring(.28+.025*i,.05+i*.075,.05,('#c9925a','#d9a86e')[i%2])
    l_([(.01,.02),(.28,.02)],'#b98a56');r_(spl([(-.4,0,.42),(-.3,0,.85),(0,0,1.0),(.3,0,.85),(.4,0,.42)],24),.04,'#b98a56')
def tatze():s_([ell((0,0,.3),(.27,.12,.22))],'#d9975a',.02,.014);b_((0,-.1,.27),(.16,.05,.13),ROSA,18);[(b_((x,0,z),(.105,.1,.13),'#d9975a',16),b_((x,-.09,z),(.055,.03,.07),ROSA,12)) for x,z in((-.29,.52),(-.11,.67),(.11,.67),(.29,.52))]
def melone():
    a=np.linspace(np.pi,2*np.pi,40);V=[];s_([cap((.42*math.cos(q),0,.5+.42*math.sin(q)),(.42*math.cos(q+.08),0,.5+.42*math.sin(q+.08)),.075,.075) for q in np.linspace(np.pi,2*np.pi-.08,38)],'#7fa863',.02,.016);n=44;P=np.array([[0,-.05,.5]]+[[.41*math.cos(q),-.05,.5+.41*math.sin(q)] for q in np.linspace(np.pi,2*np.pi,n)]);mesh(np.vstack([P,P+[0,.1,0]]),[[0,i,i+1] for i in range(1,n)]+[[n+1,n+1+i+1,n+1+i] for i in range(1,n)]+[[0,n+1,n+2],[0,n+2,1],[0,n,2*n+1],[0,2*n+1,n+1]],ROT,F());[b_((x,-.065,z),(.022,.015,.035),S_,8) for x,z in((-.22,.4),(-.08,.36),(.08,.36),(.22,.4),(-.12,.22),(.03,.2),(.16,.25))]
def brille():[rad(s*.25,0,.3,.19,.045,'#6f66ab') for s in(-1,1)];[b_((s*.25,.01,.3),(.17,.02,.17),'#d8edf3',18) for s in(-1,1)];r_(spl([(-.07,0,.34),(0,0,.4),(.07,0,.34)],8),.035,'#6f66ab');[r_([(s*.44,0,.34),(s*.5,.1,.36),(s*.5,.35,.36)],.03,'#6f66ab') for s in(-1,1)]
def muschel():
    [s_([cap((0,0,.06),(.42*math.sin(a),-.04,.06+.5*math.cos(a)),.05,.085)],('#f3b1bf','#fbdde2')[i%2],.02,.013) for i,a in enumerate(np.linspace(-1.15,1.15,9))];s_([cap((-.12,0,.05),(.12,0,.05),.06,.06)],'#e58a99',.01,.013)
def stiefel():s_([ell((-.16,0,.12),(.26,.14,.12)),cap((.1,0,.14),(.12,0,.62),.15,.15)],'#f0c04c',.05,.015);l_([(.16,0),(.175,.05),(.16,.1)],ROT,(.12,0,.66),solid=.025);s_([cap((-.3,0,.02),(.18,0,.02),.12,.12)],'#c98a3f',.01,.02)
def taube():vogel('#b3bfd0')
def tuch_():V,Fa,u,w=grid(90,60,lambda u,w:((u/6.283-.5)*.95,.06*np.sin(u*2)*w,.95-.9*w),wrap=False);mesh(V,Fa,dots(BLAU,CREME,5,5,.24)(u,w) if 0 else mix(mix(lin(BLAU),lin(CREME),(.22-np.hypot((u/6.283*5)%1-.5,(w*5)%1-.5))*16),lin(ROT),((np.abs(u/6.283-.5)>.46)|(w<.04)|(w>.96))*1.),F(),solid=.02);[b_((s*.46,-.02,.96),.05,HOLZ,8) for s in(-1,1)]
def puppe():b_((0,0,.95),.25,'#f8d8c0',26);s_([ell((0,.05,1.0),(.29,.25,.26)),cap((-.27,.02,.98),(-.34,0,.68),.1,.07),cap((.27,.02,.98),(.34,0,.68),.1,.07)],'#b9683f',.03,.015);b_((0,-.07,.94),(.215,.2,.2),'#f8d8c0',22);[auge((s*.08,-.265,.96),.026) for s in(-1,1)];mund(-.27,.87,.05);[b_((s*.13,-.24,.9),(.04,.02,.03),'#f3b1bf',10) for s in(-1,1)];l_([(.1,.74),(.17,.6),(.33,.2),(.35,.16)],LILA,U=90,fn=lambda u,w:1+.06*np.sin(u*9)*w,solid=.02);[r_([(s*.13,-.02,.68),(s*.27,-.06,.55),(s*.33,-.12,.44)],.05,'#f8d8c0') for s in(-1,1)];[r_([(s*.09,0,.18),(s*.09,0,.1),(s*.09,0,.04)],.055,'#f8d8c0') for s in(-1,1)];[b_((s*.09,-.04,.04),(.08,.11,.05),ROT,12) for s in(-1,1)]
NEU=dict(kuh=kuh,schwein=schwein,hund=hund,schaf=schaf,affe=affe,loewe=loewe,tiger=tiger_,zebra=zebra,baer=baer,esel=esel,ziege=ziege,elefant=elefant,giraffe=giraffe,schlange=schlange,schnecke=schnecke,wurm=wurm,raupe=raupe,biene=biene,fliege=fliege,kaefer=kaefer,krake=krake,dino=dino,clown=clown,
 dose=dose,rose=rose,hose=hose,tanne=tanne,knopf=knopf,tonne=tonne,schuh=schuh_,klee=klee,decke=decke_,boot=boot,brett=brett_,turm=turm,stein=stein,mund=mund_,nase=nase_,zange=zange,bus=bus,auto=auto,kamm=kamm,fahne=fahne,flasche=flasche_,bank=bank_,gabel=gabel,loeffel=loeffel,zahn=zahn,schiene=schiene,ring=ring_w,nest=nest_,ufo=ufo,ananas=ananas,traube=traube,wurst=wurst,tuer=tuer,leiter=leiter,insel=insel,hut=hut_,jacke=jacke_,jojo=jojo,anker=anker,ampel=ampel,krone=krone,korb=korb_,tatze=tatze,melone=melone,brille=brille,muschel=muschel,stiefel=stiefel,taube=taube,tuch=tuch_,puppe=puppe)
# ---------- Schein, Schatzregal
def schein():
    x_((0,0,.36),(1.25,.05,.7),'#a9cfa4',.05);x_((0,-.02,.36),(1.1,.05,.55),'#c6e0bd',.04);herz(0,-.07,.38,.17,ROT,.2);[star((s*.4,-.06,.36),.09,.03,HONIG,GOLD()) for s in(-1,1)]
    P=[(-.53,-.055,.1),(.53,-.055,.1),(.53,-.055,.62),(-.53,-.055,.62),(-.53,-.055,.1)]
    for a,b in zip(P,P[1:]):[r_([np.array(a)+(np.array(b)-np.array(a))*t for t in(q/9+.02,q/9+.045,q/9+.07)],.01,'#6f9a68',6) for q in range(9)]
VOK='AEIOU';FARBE=(ROT,'#e8a05a','#e0b13c','#7fb56a','#6fa8cc','#a48fd0','#e58a99','#5fb0a0','#c98a5c','#d9697c','#6f8fc4')
ZEICHEN={'z_'+c:L(ST.glyph,c,0,0,0,1.,ROT if c in VOK else '#6f9fc4') for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'}
ZEICHEN.update({f'z_{i}':L(ST.glyph,str(i),0,0,0,1.,FARBE[i]) for i in range(11)});ZEICHEN.update(z_plus=L(ST.glyph,'+',0,0,0,1.,'#a9764a'),z_minus=L(ST.glyph,'–',0,0,0,1.,'#a9764a'),z_gleich=L(ST.glyph,'=',0,0,0,1.,'#a9764a'),z_frage=L(ST.glyph,'?',0,0,0,1.,HONIG))
def kissenherz(c):V,Fa,_=sdf([cap((q*.47,0,.34),(0,0,-.72),.46,.05) for q in(-1,1)],.10,.045);V[:,1]*=.75;mesh(V+[0,0,.8],Fa,c,F())
def buch():
    box((0,.02,.42),(0.68,0.14,0.84),'#fff4e6',FELT(),.02);[box((0,y,.42),(0.76,0.044,0.92),'#5f8fc4',FELT(),.02) for y in(-.075,.115)];box((-.375,.02,.42),(0.06,0.23,0.92),'#4d7ab0',FELT(),.02);herz(.03,-.11,.5,.17,HONIG,.4);box((.02,-.1,.17),(0.4,0.024,0.06),'#fff4e6',FELT(),.008)
def schwamm():
    box((0,0,.3),(0.92,0.4,0.48),'#f2cf5c',FELT(),.09);box((0,0,.52),(0.92,0.4,0.11),'#7fae6a',FELT(),.04);r=np.random.RandomState(4)
    [b_((x,-.195,z),(q,.02,q),'#c99a2e',14) for x,z,q in((-.3,.36,.05),(-.12,.2,.065),(.1,.37,.055),(.3,.22,.05),(-.33,.16,.035),(.24,.4,.03),(-.05,.4,.03),(.1,.15,.03))]
def schaum():
    for x,y,z,q in((-.36,0,.17,.19),(0,-.05,.19,.23),(.36,0,.17,.19),(-.2,.02,.4,.2),(.2,.02,.4,.2),(0,.03,.6,.18)):b_((x,y,z),q,'#fbfdff',30)
    [b_((x,-.28,z),q,c,22) for x,z,q,c in((-.24,.3,.085,'#bfe3f0'),(.14,.42,.07,'#f6cfdd'),(.3,.16,.075,'#bfe3f0'),(-.02,.12,.055,'#dccdf0'),(.42,.6,.06,'#bfe3f0'),(-.38,.62,.05,'#f6cfdd'))]
def wolke():
    s_([ell((x,0,z),(q,q*.6,q)) for x,z,q in((-.38,.24,.2),(-.12,.4,.27),(.2,.34,.25),(.42,.22,.18),(0,.2,.24))],'#cfe3f2',.07,.015);[auge((s*.11,-.17,.32),.03) for s in(-1,1)];mund(-.17,.2,.05) if 0 else None;[b_((s*.22,-.15,.24),(.05,.02,.035),'#f3b1bf',10) for s in(-1,1)]
def sattel():
    s_([ell((0,0,.62),(.42,.2,.13)),ell((-.34,0,.74),(.1,.17,.12)),cap((.33,0,.68),(.37,0,.9),.08,.06)],'#c9857a',.07,.015);s_([cap((0,-.17,.55),(0,-.2,.24),.13,.15)],'#b56f66',.03,.014);a=np.linspace(0,2*np.pi,40);tube(np.stack([.1*np.cos(a),0*a-.22,.06+.1*np.sin(a)],-1),.028,HONIG,F());herz(0,-.36,.32,.1,HONIG,.4)
def fluegel():
    for s in(-1,1):
        for i in range(5):t=i/4;s_([cap((s*.1,0,.4),(s*(.3+.32*(1-t)),.02*i,.9-.75*t),.05,.105-.01*i)],('#fffaf0','#f6c6d4')[i%2],.02,.013)
    herz(0,-.12,.38,.16,HONIG,.4)
EXTRA=dict(buch=buch,schwamm=schwamm,schaum=schaum,wolke=wolke,sattel=sattel,fluegel=fluegel,schein=schein,schulhaus=ST.schulhaus,herz_a=L(kissenherz,'#f3b1bf'),herz_b=L(kissenherz,'#f7d9a0'),herz_c=L(kissenherz,'#b9d8e6'),perle=lambda:ball((0,0,.3),(.3,.3,.3),'#e58a99',FELT(),44),perle2=lambda:ball((0,0,.3),(.3,.3,.3),'#8fb8d4',FELT(),44))
if __name__=='__main__':
    was=sys.argv[1];unschaerfe(8,12.6);alle=dict(NEU,**EXTRA,**ZEICHEN)
    if was=='probe':
        nur=sys.argv[2].split(',') if len(sys.argv)>2 else list(alle);teil('p');fein(2)
        for i,n in enumerate(nur):group('g',(-5.6+(i%14)*.86*1.0,1.0,3.9-(i//14)*.98+0),0,.62);alle[n]()
        ebene('wort_probe',['p'],voll=True);sys.exit()
    for n,f in alle.items():
        if not(was=='alles' or was=='neu' and not os.path.exists(f'{ROH}/wort_d_{n}.png') or n in was.split(',')):continue
        teil('w');group('g',(0,0,0));fein(1);f();ebene('wort_d_'+n,['w'],ref=(0,0,0))
        for o in list(objs()):bpy.data.objects.remove(o,do_unlink=True)
