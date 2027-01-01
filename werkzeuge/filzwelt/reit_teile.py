"""Einhornreiten: Reitweg, Hügelband, Hindernisse, Stern, Hand. Aufruf: python reit_teile.py boden | huegel | dinge | <teil,teil>
Boden und Hügel sind Streifen, die das Spiel abwechselnd richtig und gespiegelt aneinandersetzt: So gibt es nie eine Naht.
Hindernisse liegen schräg in die Tiefe (SCHRAEG), damit sie quer zum Weg stehen, wenn das Einhorn von links kommt."""
import os,sys
WAS=sys.argv[1]
if WAS in('boden','huegel'):os.environ['BW']='3400'
from insel_strand import *
import haus as H_,wiese_teile as WT
from dinge import *
SCHRAEG=1.02
def quer(f,s=1):setz(f,0,0,0,s,SCHRAEG)
def liegend(prof,c,z,U=90,x=0):
    """Drehkörper mit waagrechter Achse (entlang x), Mitte auf Höhe z."""
    alt=G.cur;g=group('l',(x,0,z));g.parent=alt;g.rotation_euler=(0,math.pi/2,0);l_(prof,c,U=U);G.cur=alt
def huerde():
    for s in(-1,1):x_((s*.72,0,.31),(.13,.17,.62),CREME,.03);b_((s*.72,0,.68),.1,HONIG,14)
    for z,c in((.2,(ROSA,CREME)),(.38,(BLAU,CREME)),(.55,(LILA,CREME))):[r_([(-.68+k*.227,0,z),(-.68+(k+1)*.227,0,z)],.055,c[k%2]) for k in range(6)]
def stamm_():
    rinde=lambda V:mix(np.tile(lin('#a87b50'),(len(V),1)),lin('#7d5636'),(np.sin(np.arctan2(V[:,1],V[:,2]-.27)*11+np.sin(V[:,0]*5))-.2)*1.6)
    s_([cap((-.72,0,.27),(.72,0,.27),.27,.27)],rinde,.02,.02)
    for r,c in((.235,'#ecd2a4'),(.17,'#d3ad78'),(.125,'#ecd2a4'),(.07,'#d3ad78')):b_((-.93,0,.27),(.075+(.235-r)*.18,r,r),c,26)
    s_([cap((.2,-.1,.45),(.28,-.16,.74),.075,.055)],'#a87b50',.02,.015);[WT.H_blatt(x,z) for x,z in((.3,.8),)] if hasattr(WT,'H_blatt') else None
    s_([ell((.36,-.17,.8),(.12,.06,.07)),ell((.2,-.16,.83),(.1,.06,.06))],'#8fb573',.02,.014);s_([ell((-.3,-.02,.52),(.26,.17,.06))],'#9fc07e',.02,.018)
def ballen():
    st=lambda u,w:mix(np.tile(lin('#e9cf8a'),(len(u),1)),lin('#d3ae57'),(np.sin(u*14+np.sin(w*30))-.1)*.9)
    liegend([(.01,-.5),(.3,-.5),(.4,-.47),(.42,-.4),(.42,0),(.42,.4),(.4,.47),(.3,.5),(.01,.5)],st,.42)
    t=np.linspace(0,5.6*np.pi,120);q=.03+.33*t/t[-1];r_(np.stack([0*t-.53,q*np.cos(t),.42+q*np.sin(t)],-1),.022,'#c99f45',8)
    a=np.linspace(0,2*np.pi,50);[r_(np.stack([0*a+x,.435*np.cos(a),.42+.435*np.sin(a)],-1),.024,ROSA,8) for x in(-.22,.22)]
def pfuetze():
    s_([ell((-.25,0,.0),(.62,.42,.035)),ell((.3,.08,.0),(.6,.38,.035)),ell((.12,-.2,.0),(.55,.3,.035))],'#d2b27c',.08,.03)
    s_([ell((-.25,0,.03),(.52,.33,.035)),ell((.3,.08,.03),(.5,.29,.035)),ell((.12,-.19,.03),(.45,.22,.035))],'#8ec3dd',.08,.024)
    s_([ell((-.32,.08,.065),(.2,.07,.012))],'#c5e4ef',.01,.014);s_([ell((.28,-.1,.065),(.14,.045,.012))],'#c5e4ef',.01,.014)
def hecke():
    r=np.random.default_rng(7);x_((0,0,.27),(1.4,.42,.5),'#7fa863',.13);s_([ell((x,0,.5+.02*(i%2)),(.2,.22,.13)) for i,x in enumerate(np.linspace(-.58,.58,6))],'#8fb573',.07,.022)
    F_=(ROSA,CREME,HONIG,LILA,ROT)
    for i in range(12):blume(-.6+(i%6)*.24+.05*(i//6),-.27,.2+.2*(i//6)+r.uniform(-.03,.03),.09,F_[(i*3+i//6)%5])
    for i,(y,z) in enumerate(((-.1,.2),(.08,.38))):setz(lambda:blume(0,0,0,.085,F_[i]),-.74,y,z,1,-math.pi/2)
    for i in range(5):blume(-.5+i*.25,-.17,.65,.075,F_[(i+2)%5])
def bach():
    """Kleiner Bach quer durch die Wiese, vom Hügel bis nach vorn."""
    m=lambda y:.33*y+.22*np.sin(y*.75)
    def fl(b,z,c,U=60,V_=230):
        V,Fa,u,w=grid(U,V_,lambda u,w:(m(-4.2+13*w)+(u/(2*np.pi)-.5)*2*b*(1+.12*np.sin(w*37)),-4.2+13*w,0*u+z),wrap=False);mesh(V,Fa,c(V,u,w) if callable(c) else c,F())
    G.vd=np.array([.25,1.,0]);G.cap=200000;fl(.62,.0,'#c9a873');fl(.5,.03,lambda V,u,w:mix(np.tile(lin('#86bfdc'),(len(V),1)),lin('#c5e4ef'),(np.sin(u*3.2+np.sin(w*60)*1.3+w*20)-.55)*2));G.vd=np.array([0,1.,0]);G.cap=110000
    r=np.random.default_rng(2)
    for y in np.arange(-3.4,8.4,.42):
        for s in(-1,1):b_((m(y)+s*(.6+r.uniform(-.04,.07)),y+r.uniform(-.12,.12),.05),(.13+r.uniform(-.03,.05),.12,.09),('#d9cfc6','#c4b8b0','#e6ddd3')[int(r.integers(3))],10)
def stern_():
    a=np.arange(5)*1.2566+np.pi/2;s_([cap((0,0,0),(.33*math.cos(t),0,.33*math.sin(t)),.16,.06) for t in a],'#f7cf62',.05,.014);[auge((s*.09,-.155,.04),.032) for s in(-1,1)];mund(-.155,-.04,.065);[b_((s*.17,-.14,-.03),(.04,.02,.03),'#f0a58a',12) for s in(-1,1)]
def hand():
    """Zeigende Hand, Fingerspitze oben auf (0, 0)."""
    H1='#f5c9a8';s_([cap((0,0,-.1),(.02,0,-.55),.085,.1)],H1,.02,.013);s_([ell((.13,0,-.8),(.27,.13,.27)),cap((-.1,0,-.75),(-.24,-.03,-.55),.09,.07)],H1,.06,.015)
    s_([cap((.17,-.1,-.62),(.17,-.13,-.78),.078,.075),cap((.29,-.09,-.65),(.29,-.12,-.8),.074,.07)],'#f0bd99',.015,.013);s_([ell((0,-.07,-.09),(.05,.03,.06))],'#fbe3d2',.01,.01)
    l_([(.2,-1.16),(.27,-1.13),(.27,-1.02),(.2,-.99)],CREME,(.14,0,0));l_([(.21,-1.5),(.25,-1.47),(.24,-1.14),(.05,-1.12)],ROSA,(.14,0,0))
def nochmal():
    a=np.linspace(math.radians(60),math.radians(350),60);r_(np.stack([.5*np.cos(a),0*a,.5*np.sin(a)],-1),.115,ROSA,12);e=a[0];p=np.array([.5*math.cos(e),0,.5*math.sin(e)]);t=np.array([math.sin(e),0,-math.cos(e)]);n=np.array([math.cos(e),0,math.sin(e)])
    s_([cap(p-n*.24-t*.05,p+n*.24-t*.05,.07,.07),cap(p-n*.24-t*.05,p+t*.36,.07,.05),cap(p+n*.24-t*.05,p+t*.36,.07,.05),cap(p,p+t*.25,.16,.07)],ROSA,.05,.014)
def regenbogen():
    for i,c in enumerate((ROT,'#ee9a54',HONIG,'#8fb573','#7fb4dc',LILA)):R_=4.1-i*.4;V,Fa,u,w=grid(40,200,lambda u,w:((R_+.225*np.cos(u))*np.cos(np.pi*w),.225*np.sin(u)+i*.02,(R_+.225*np.cos(u))*.93*np.sin(np.pi*w)+.2));mesh(V,Fa,c,F())
    for s in(-1,1):s_([ell((s*3.1,-.3,.3),(1.15,.45,.5)),ell((s*3.75,-.3,.25),(.65,.4,.38)),ell((s*2.4,-.3,.25),(.6,.4,.36)),ell((s*3.0,-.3,.65),(.6,.4,.42))],'#ffffff',.1,.04)
DINGE={'regenbogen':(regenbogen,.97),'huerde':(lambda:quer(huerde),1),'stamm':(lambda:quer(stamm_),1),'ballen':(lambda:quer(ballen),.82),'pfuetze':(pfuetze,1),'hecke':(lambda:quer(hecke),1),'bach':(bach,1),'stern':(stern_,.85),'hand':(hand,1),'nochmal':(nochmal,1)}
def lichter():
    for l in [o for o in bpy.data.objects if o.type=='LIGHT']:
        l.data.energy*=.36
        for x in range(-36,37,12):
            if x:c=l.copy();c.location.x+=x;S.collection.objects.link(c)
if WAS=='boden':
    lichter();teil('boden');group('w');G.vd=np.array([0,.3,-1.]);G.cap=420000;G.dens,G.L,G.r=5200,.11,.0032
    V,Fa,u,w=grid(330,200,lambda u,w:((u/(2*np.pi)-.5)*36,-6+15*w,.03*np.sin(u*9)*np.sin(w*40)-.02),wrap=False);x,y=V[:,0],V[:,1]
    col=mix(np.tile(lin('#a5c583'),(len(V),1)),lin('#93b676'),.5+.5*np.sin(x*1.1+2*np.sin(y*.9)))
    k=.1*np.sin(x*1.3)+.06*np.sin(x*3.1+1);col=mix(col,lin('#ecd3a4'),np.clip(np.minimum(1.45+k-y,y+1.55+k)*6,0,1));col=mix(col,lin('#dfc08a'),np.clip(np.sin(x*2.3+3*np.sin(y*3))-.35,0,1)*.6*np.clip(np.minimum(1.35+k-y,y+1.45+k)*6,0,1))
    mesh(V,Fa,col,F());ebene('reit_boden',['boden'],voll=True)
elif WAS=='huegel':
    lichter();teil('huegel');group('h');r=np.random.default_rng(12);F1=('#9cc383','#a9cd8f','#b6d49b','#93bb7b')
    for i,x in enumerate(np.arange(-17,18,4.3)):H_.huegel(x+r.uniform(-.7,.7),10.2+.2*(i%2),r.uniform(3.6,5.2),r.uniform(1.0,1.75),F1[i%4])
    ebene('reit_huegel',['huegel'],voll=True)
else:
    for n,(f,s) in DINGE.items():
        if WAS=='dinge' or n in WAS.split(','):teil(n);g=group(n,(0,0,0),0,s);fein(1);f();ebene('reit_d_'+n,[n],ref=(0,0,0))
