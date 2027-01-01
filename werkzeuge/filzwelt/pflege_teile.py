"""Katzenpflege: Sachen, Herz, Körbchen, Decke, Zotteln. Aufruf: python pflege_teile.py dinge | zotteln | <teil,teil>
Alles steht mit dem Fuß auf (0, 0); Zotteln gibt es in jeder Fellfarbe (pflege_z_<katze>)."""
import sys
from dinge import *
import laden as LA
WAS=sys.argv[1]
def ringe(hinten):
    a=np.linspace(0,np.pi,60) if hinten else np.linspace(np.pi,2*np.pi,60)
    for j in range(4):r_(np.stack([(.98+.03*j)*np.cos(a)*(1+.012*np.sin(a*22+j*math.pi)),(.42+.02*j)*np.sin(a),0*a+.07+j*.095],-1),.062,(HOLZ,'#cf9d66')[j%2])
def korb_h():ringe(True);s_([ell((0,-.02,.17),(.92,.38,.13))],ROSA,.02,.022)
def korb_v():ringe(False);herz(0,-.56,.24,.15,ROSA,.1)
def muster(V):
    c=np.tile(lin(BLAU),(len(V),1));return mix(c,lin(CREME),(np.sin(V[:,0]*13+1)*np.sin(V[:,2]*13+V[:,1]*9)-.35)*7)
def decke_an():s_([ell((0,0,.34),(.62,.36,.4)),ell((.2,-.05,.16),(.5,.4,.2)),ell((-.25,-.05,.14),(.42,.4,.18))],muster,.08,.02);a=np.linspace(-.6,.62,24);r_(np.stack([a,0*a-.42,.07+.025*np.sin(a*16)],-1),.05,CREME)
def decke():
    for i,(b,c) in enumerate(((1.0,muster),(.98,CREME),(.96,muster))):s_([cap((-b*.36,0,.1+i*.15),(b*.36,0,.1+i*.15),.095,.095),ell((0,.08,.1+i*.15),(b*.46,.24,.085))],c,.05,.018)
    herz(0,-.17,.4,.12,ROSA,.08)
def brause():
    r_(spl([(.42,.04,.02),(.3,.02,.16),(.16,0,.42),(.02,0,.62)],18),.062,CREME,14);b_((.42,.04,.03),(.09,.08,.09),ROSA,16)
    s_([ell((-.1,-.03,.68),(.27,.2,.13)),cap((-.02,0,.66),(.1,0,.52),.1,.07)],ROSA,.05,.015);b_((-.13,-.07,.6),(.23,.17,.07),BLAU,26);[b_((-.13+.13*math.cos(q)*r,-.2+.03*math.sin(q),.57+.05*math.sin(q)*r),.018,'#ffffff',8) for r in(1,) for q in np.arange(7)*.9]
def handtuch_():
    for i,c in enumerate((HONIG,CREME,HONIG)):s_([cap((-.36,0,.1+i*.14),(.36,0,.1+i*.14),.09,.09),ell((0,.08,.1+i*.14),(.43,.24,.08))],c,.05,.018)
    [s_([cap((x,-.1,.03),(x,-.1,.45),.022,.022)],ROSA,.01,.012) for x in(-.25,.25)]
def napf_(voll):
    l_([(.01,0),(.36,0),(.42,.06),(.37,.27),(.31,.27),(.29,.16),(.01,.12)],BLAU);s_([ell((-.06,-.4,.14),(.08,.02,.035)),cap((.01,-.4,.14),(.07,-.4,.17),.012,.024),cap((.01,-.4,.14),(.07,-.4,.11),.012,.024)],CREME,.01,.008)
    if voll:l_([(.01,.0),((.29,.33)[voll-1],0),(.01,.012)],'#ffffff',(0,0,(.19,.25)[voll-1]))
def matsch(n):
    r=np.random.default_rng(n+3);s_([ell((0,0,.2),(.15,.03,.12))]+[ell((d*math.cos(q),0,.2+d*.7*math.sin(q)),(r.uniform(.04,.1),.03,r.uniform(.035,.08))) for q,d in zip(np.sort(r.uniform(0,6.28,7)),r.uniform(.1,.24,7))],'#8a6242',.03,.01);b_((-.05,-.03,.25),(.045,.012,.025),'#a87f5a',10)
def schaum_():
    r=np.random.default_rng(4)
    for i in range(15):b_((r.uniform(-.2,.2),r.uniform(-.03,.03),.16+r.uniform(-.1,.12)),r.uniform(.06,.105),('#ffffff','#fbfdff','#eef7fb')[i%3],14)
    [b_((x,-.1,z),q,c,12) for x,z,q,c in((-.12,.2,.04,'#bfe3f0'),(.1,.12,.035,'#f6cfdd'),(.05,.26,.03,'#dccdf0'))]
def grossherz(c,c2):
    a=np.linspace(0,2*np.pi,90);x,z=16*np.sin(a)**3,13*np.cos(a)-5*np.cos(2*a)-2*np.cos(3*a)-np.cos(4*a);k=.027
    s_([ell((-.2,0,.6),(.235,.13,.2)),ell((.2,0,.6),(.235,.13,.2)),cap((-.22,0,.53),(0,0,.17),.17,.05),cap((.22,0,.53),(0,0,.17),.17,.05),ell((0,0,.44),(.2,.13,.2))],c,.05,.014);r_(np.stack([x*k*.8,0*a-.1,.5+z*k*.8],-1),.012,c2,6)
def leckerli():setz_(LA.fischkeks,1.55)
def setz_(f,s):alt=G.cur;g=group('u',(0,0,0),0,s);g.parent=alt;f();G.cur=alt
def badeschwamm():
    x_((0,0,.2),(.74,.34,.34),'#f2cf5c',.08);x_((0,0,.41),(.74,.34,.12),'#8fc07a',.04)
    for x,z,q in((-.24,.27,.045),(-.08,.13,.055),(.1,.27,.05),(.26,.15,.045),(-.27,.12,.03),(.2,.31,.025),(-.05,.3,.025),(.09,.11,.028)):b_((x,-.165,z),(q,.02,q),'#c99a2e',12)
def buerste():
    r_([(0,0,0),(0,0,.36)],.06,HONIG,14);b_((0,0,.0),(.075,.07,.06),ROSA,14);s_([ell((0,0,.62),(.2,.07,.27))],ROSA,.02,.013);b_((0,-.05,.62),(.15,.04,.215),CREME,22)
    [r_([(x,-.08,z),(x*1.05,-.17,z)],.015,'#c9857a',6) for x in(-.09,-.03,.03,.09) for z in(.48,.55,.62,.69,.76) if x*x/.0185+(z-.62)**2/.036<1.05]
def zottel(p):
    c=mix(lin(p['fell'])[None],lin(p['streifen']),.3)[0];r=np.random.default_rng(5)
    for q in(-1.15,-.6,-.1,.42,.95):
        h=r.uniform(.2,.27);P=spl([(0,0,.03),(.1*math.sin(q),-.03,h*.5),(.27*math.sin(q),-.04,h*.9),(.3*math.sin(q)+.05*(1 if q>0 else -1),-.05,h*.72)],14);V,Fa,_=sdf([cap(P[i],P[i+1],.05*(1-i/16),.05*(1-(i+1)/16)) for i in range(len(P)-1)],.012,.009);mesh(V,Fa,np.tile(c,(len(V),1)),F())
def tropfen_(c):s_([ell((0,0,.07),(.065,.05,.07)),cap((0,0,.1),(0,0,.2),.05,.008)],c,.02,.008)
def ablage():
    x_((0,.1,.1),(8.35,1.35,.16),HOLZ,.06);x_((0,.1,.2),(7.9,1.0,.05),CREME,.02);x_((0,-.58,.19),(8.45,.1,.34),'#cf9d66',.04);[herz(x,-.65,.19,.1,ROSA,.07) for x in np.linspace(-3.7,3.7,9)]
def pflegekorb():
    a=np.linspace(0,2*np.pi,80)
    for j in range(5):r_(np.stack([(.42+.025*j)*np.cos(a)*(1+.014*np.sin(a*16+j*math.pi)),(.3+.02*j)*np.sin(a),0*a+.07+j*.1],-1),.06,(HOLZ,'#cf9d66')[j%2])
    b_((0,0,.42),(.42,.27,.12),CREME,24);V,Fa,_,_=grid(24,90,lambda u,w:((.5+.045*np.cos(u))*np.cos(np.pi*w),.045*np.sin(u)+.05,.5+(.62+.045*np.cos(u))*np.sin(np.pi*w)));mesh(V,Fa,HOLZ,F())
    alt=G.cur
    for f,x,y,z,s,ro in((buerste,-.2,-.02,.3,.95,-.22),(LA.milchkanne,.22,.06,.38,.62,.1)):g=group('u',(x,y,z),0,s);g.parent=alt;g.rotation_euler=(0,ro,0);f()
    G.cur=alt;s_([cap((.3,-.3,.5),(.33,-.42,.2),.07,.09)],HONIG,.03,.015);herz(-.02,-.45,.3,.24,ROSA,.13)
K_=LA.koerbchen if hasattr(LA,'koerbchen') else koerbchen
DINGE={'korb_h':(korb_h,1),'korb_v':(korb_v,1),'decke_an':(decke_an,1),'decke':(decke,.82),'brause':(brause,1),'handtuch':(handtuch_,.88),'napf_0':(lambda:napf_(0),.8),'napf_1':(lambda:napf_(1),.8),'napf_2':(lambda:napf_(2),.8),
 **{f'matsch_{i}':((lambda i:lambda:matsch(i))(i),1) for i in range(3)},'schaum':(schaum_,1),'herz':(lambda:grossherz(ROT,'#f0a3b3'),1),'herz_leer':(lambda:grossherz('#f3ded6','#dcb9ae'),1),'leckerli':(leckerli,1),'kanne':(LA.milchkanne,1.05),'buerste':(buerste,.9),'schwamm':(badeschwamm,1),
 'milchtropfen':(lambda:tropfen_('#ffffff'),1),'wassertropfen':(lambda:tropfen_('#8ec3dd'),1),'kruemel':(lambda:b_((0,0,.05),.05,'#d79a58',10),1),'polster_0':(lambda:LA.polster(LILA),1.12),'polster_1':(lambda:LA.polster(SALBEI),1.12),'polster_2':(lambda:LA.polster(ROSA),1.12),'ablage':(ablage,1)}
if __name__=='__main__':
    if WAS=='zotteln':
        from tiere import KATZEN as K22
        for n,p in K22.items():
            if n!='tiger':teil(n);group(n);fein(1);zottel(p);ebene('pflege_z_'+n,[n],ref=(0,0,0))
    else:
        for n,(f,s) in DINGE.items():
            if WAS=='dinge' or n in WAS.split(','):teil(n);group(n,(0,0,0),0,s);fein(1);f();ebene('pflege_d_'+n,[n],ref=(0,0,0))
