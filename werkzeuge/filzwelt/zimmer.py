"""Kinderzimmer (Stilprobe). Aufruf: python zimmer.py probe | alles | <ebene,ebene>"""
import os,sys
if 'zimmer.py' in sys.argv[0] and sys.argv[1]!='haus':os.environ.setdefault('BW','2800')
from gemein import *
unschaerfe(1.0,11.3)
CREME,ROSA,SALBEI,HONIG,BLAU,HOLZ='#fff3e2','#efa3ae','#a9c3a0','#f2c879','#a9c6d6','#d7a873'
YW=4.2
def dichte(d,L,r):G.dens,G.L,G.r=d,L,r
FEIN=(24000,.034,.00095);MITTEL=(9000,.05,.0015);GROB=(3200,.08,.0028)
def T(x,y,z=0,rot=0,s=1,name='g'):return group(name,(x,y,z),rot,s)
def flaeche(x0,x1,z0,z1,y,f,U=400,W=300):
    V,F,u,w=grid(U,W,lambda u,w:(x0+(x1-x0)*u/(2*np.pi),0*u+y,z0+(z1-z0)*w),wrap=False);return mesh(V,F,f(V[:,0],V[:,2]),FELT())
def herz(x,y,z,s,c,dick=.4):
    V,F,_=sdf([cap((q*.47*s,0,.34*s),(0,0,-.72*s),.46*s,.05*s) for q in(-1,1)],.10*s,s*.05);V[:,1]*=dick/.46;return mesh(V+[x,y,z],F,c,CLOTH())
def bluemchen(x,z,cs=(ROSA,'#c9b3e0',HONIG)):
    c=np.tile(lin('#fbe6d8'),(len(x),1));p=x*1.35;q=z*1.35;rei=np.floor(q);p=p+.5*(rei%2);sp=np.floor(p);p=p%1-.5;q=q%1-.5;an=np.arctan2(q,p);r=np.hypot(p,q)
    k=((sp+2*rei)%3).astype(int);cc=np.array([lin(a) for a in cs])[k];c=c*(1-(t:=np.clip((.17*(1+.33*np.cos(5*an))-r)*22,0,1)*.8)[:,None])+cc*t[:,None];return mix(c,lin('#fff3d6'),(.05-r)*40)
def wand():
    teil('wand');G.cap=330000;dichte(3400,.075,.0026);T(0,0);flaeche(-10.5,10.5,.9,6.2,YW,bluemchen,1200,420)
    for i in range(43):box((-10.5+i*.5,YW-.03,.45),(.47,.07,.98),'#cfdcc6',PAINT(),.03)
    box((0,YW-.07,.98),(21,.14,.13),CREME,PAINT(),.03);box((0,YW-.08,.09),(21,.16,.2),CREME,PAINT(),.03)
    G.cap=110000
def fenster():
    teil('wand');T(-.75,YW);w,z0,z1=1.15,2.0,4.3;G.on=False
    flaeche(-w,w,z0,z1,-.06,lambda x,z:mix(lin('#fbe9d6'),lin('#9fcbe0'),(z-2.5)/1.5),60,60)
    G.on=True;dichte(9000,.05,.0018)
    def huegel(cx,rx,h,c,y):
        n=60;x=np.linspace(max(-w,cx-rx),min(w,cx+rx),n);t=z0+h*np.sqrt(np.clip(1-((x-cx)/rx)**2,0,1));W=np.linspace(0,1,24);X,Q=np.meshgrid(x,W);Z=z0+(t-z0)*Q;V=np.stack([X,y-.05*np.sin(Q*np.pi/2+1.5),Z],-1).reshape(-1,3);i=np.arange(23*n).reshape(23,n)[:,:-1].ravel();mesh(V,np.c_[i,i+1,i+n+1,i+n],c,FELT())
    huegel(-.7,1.1,.85,'#a9c78e',-.09);huegel(.75,1.1,.65,'#8fb573',-.12)
    for x,s in((.72,.33),(.95,.24)):V,F,_=sdf([ell((x,-.15,z0+.75),(s*.8,.05,s)),ell((x-.1,-.15,z0+.62),(s*.7,.05,s*.7))],.05,.02);mesh(V,F,'#7fa878',FELT());box((x,-.14,z0+.4),(.06,.04,.3),'#a87a50',WOOD(),.01)
    for x,z,b,h in((0,z1+.07,2*w+.4,.17),(0,z0-.07,2*w+.4,.17),(-w-.07,3.15,.17,2.4),(w+.07,3.15,.17,2.4)):box((x,-.12,z),(b,.2,h),CREME,PAINT(),.04)
    box((0,-.15,3.15),(.09,.1,2.3),CREME,PAINT(),.03);box((0,-.15,3.35),(2*w,.1,.09),CREME,PAINT(),.03);box((0,-.24,z0-.16),(2*w+.7,.42,.12),HOLZ,WOOD(),.04)
    G.vd=np.array([0,1.,0]);V,F,_=sdf([ell((-.55,-.12,3.85),(.26,.05,.11)),ell((-.68,-.12,3.8),(.2,.05,.08)),ell((-.42,-.13,3.8),(.2,.05,.08)),ell((-.5,-.13,3.93),(.13,.05,.1))],.04,.014);mesh(V,F,'#ffffff',FELT())
    # Vorhaenge, Stange
    tube([(-1.95,-.38,4.62),(0,-.38,4.62),(1.95,-.38,4.62)],.045,HOLZ,WOOD());[ball((s*2.0,-.38,4.62),.11,HOLZ,WOOD()) for s in(-1,1)]
    for s in(-1,1):
        def f(u,q):
            t=u/(2*np.pi);eng=1-.42*np.exp(-((q-.36)/.2)**2);b=.78*eng;x=s*(1.72-b*t);return x,-.36+.07*np.sin(t*np.pi*11)*(.6+.4*eng),4.6-2.75*(1-q)
        V,F,u,q=grid(260,120,f,wrap=False);p=u/(2*np.pi)*5;r=q*15;p=p+.5*(np.floor(r)%2);mesh(V,F,mix(lin('#efa9b3'),lin(CREME),(.2-np.hypot(p%1-.5,r%1-.5))*14),CLOTH(),solid=.02)
        tube([(s*1.78,-.36,2.84),(s*1.5,-.48,2.80),(s*1.22,-.40,2.84)],.05,HONIG,CLOTH())
    # Blumentopf
    lathe([(.01,0),(.12,0),(.16,.2),(.18,.21),(.18,.26),(.15,.26),(.01,.24)],'#c9857a',CLOTH(),(.72,-.28,1.9))
    for i in range(7):
        a=i*.9;x,y=.72+.13*math.cos(a),-.3+.08*math.sin(a);h=.42+.08*math.sin(i*4);tube(spl([(.72,-.28,2.12),((x+.72)/2,y,2.25),(x*1.0,y,1.9+h)],8),.014,'#7fa863',FELT(),6)
        for q in range(5):b=q*1.2566;ball((x+.05*math.cos(b),y-.02,1.9+h+.05*math.sin(b)),(.038,.02,.038),(ROSA,'#c9b3e0',CREME)[i%3],FELT(),8)
        ball((x,y-.045,1.9+h),.026,'#f2c14e',FELT(),8)
def bilder():
    teil('wand');dichte(9000,.045,.0016);T(0,YW)
    for x,z,c,m in((-4.75,2.75,HONIG,0),(-3.45,2.95,BLAU,1)):
        teil(f'bild_{m}')
        box((x,-.07,z),(.92,.1,.92),HOLZ,WOOD(),.04);box((x,-.1,z),(.74,.1,.74),CREME,PAINT(),.02)
        if m==0:
            herz(x,-.17,z+.03,.27,'#d9697c',.2)
        else:
            V,F,_=sdf([ell((x,-.16,z-.05),(.2,.05,.17)),cap((x-.13,-.16,z+.05),(x-.17,-.16,z+.2),.05,.01),cap((x+.13,-.16,z+.05),(x+.17,-.16,z+.2),.05,.01)],.03,.01);mesh(V,F,'#8d9dab',CLOTH());[ball((x+q*.075,-.215,z-.02),.022,'#120c10',GLASS(),14) for q in(-1,1)];ball((x,-.22,z-.08),(.02,.012,.015),ROSA,FELT(),10)
    teil('wand');P=lambda t:np.array([-6.9+4.55*t,-.12,4.35-.62*math.sin(t*math.pi)]);tube([P(t) for t in np.linspace(0,1,24)],.018,CREME,CLOTH(),8)
    for i in range(10):
        a=P((i+.12)/10.);b=P((i+.88)/10.);m=(a+b)/2+np.array([0,0,-.42]);V=[a,b,m];V,F=np.array(V),[[0,2,1]]
        for _ in range(4):
            n=len(V);E=[];nF=[]
            for t in F:q=[(V[t[k]]+V[t[(k+1)%3]])/2 for k in range(3)];s=n+len(E);E+=q;nF+=[[t[0],s,s+2],[s,t[1],s+1],[s+2,s+1,t[2]],[s,s+1,s+2]]
            V=np.r_[V,E];F=nF
        mesh(V-[0,.03,0],F,(ROSA,CREME,SALBEI,HONIG,BLAU)[i%5],CLOTH(),solid=.025)
def boden():
    teil('boden');dichte(3600,.07,.0022);T(0,0);G.cap=60000
    cs=['#e8cda4','#e2c397','#ecd6b2','#dfbd8f'];r=np.random.default_rng(3)
    for j in range(17):
        x=-12+r.uniform(0,2)
        while x<12:b=r.uniform(2.2,4);box((x+b/2,YW-.27-j*.54,-.05),(b-.03,.515,.1),cs[r.integers(4)],WOOD(),.03);x+=b
    G.cap=230000;dichte(15000,.085,.0022);T(.15,.35);R1,R2=2.75,1.75
    V,F,u,w=grid(240,90,lambda u,w:(R1*w*np.cos(u)*(1+.006*np.sin(u*9)),R2*w*np.sin(u),.075-.05*w**14));rg=w*5.2;c=np.array([lin(q) for q in(CREME,ROSA,CREME,SALBEI,CREME,ROSA)])[np.clip(np.floor(rg+.05*np.sin(u*13)),0,5).astype(int)]
    G.vd=np.array([0,.3,-1.]);mesh(V,F,c,FELT());dichte(9000,.05,.0016)
    for i in range(64):a=i*2*np.pi/64;ball((R1*1.02*math.cos(a),R2*1.02*math.sin(a),.07),.085,(HONIG,BLAU,ROSA,CREME)[i%4],CLOTH(),12)
    G.vd=np.array([0,1.,0]);G.cap=110000
def bett():
    teil('mitte');dichte(*MITTEL);T(-3.72,3.05,s=.92);w='#fff3e2'
    box((0,0,.42),(3.3,1.55,.3),w,WOOD(),.05)
    for x,h in((-1.68,1.75),(1.68,1.15)):
        box((x,0,h/2),(.14,1.65,h),w,WOOD(),.06);tube([(x,-.8,h),(x,0,h+.12),(x,.8,h)],.1,w,WOOD());[box((x,y,.2),(.17,.17,.4),HOLZ,WOOD(),.04) for y in(-.75,.75)]
        for y in(-.78,.78):ball((x,y,h+.08),.13,ROSA,WOOD())
    V,F,_=sdf([cap((-1.5,0,.72),(1.5,0,.72),.2,.2),ell((0,-.3,.68),(1.6,.52,.2)),ell((0,.35,.68),(1.6,.5,.2))],.08,.03);mesh(V,F,'#fffaf2',CLOTH())
    V,F,_=sdf([ell((.45,-.05,.82),(1.18,.86,.24)),ell((.3,-.72,.62),(1.25,.17,.33)),ell((.9,-.7,.6),(.65,.18,.36))],.12,.022)
    cs=np.array([lin(q) for q in(ROSA,'#c9b3e0',CREME,SALBEI,HONIG,BLAU)])
    def fl(P):
        a=P[:,0]*2.6;b=np.where(P[:,1]<-.62,P[:,2]*2.6-3.6,P[:,1]*2.6);i,j=np.floor(a).astype(int),np.floor(b).astype(int);n=np.minimum(np.abs(a%1-.5),9);n=np.maximum(np.abs(a%1-.5),np.abs(b%1-.5));return mix(cs[(i*2+j*3)%6],lin('#fff8ee'),(n-.44)*30)
    mesh(V,F,fl(V),CLOTH());V,F,_=sdf([ell((-1.05,0,1.0),(.42,.62,.2)),ell((-1.05,-.3,.98),(.36,.3,.17))],.08,.02);mesh(V,F,'#c9b3e0',CLOTH())
    teil('teddy');teddy((-.62,-.35,.98),.62)
def teddy(loc,s,c='#b98455'):
    g=G.cur;l=np.array(loc);hell='#e3bd92'
    def q(ps,c,k=.03):V,F,_=sdf(ps,k,.02);mesh(V*s+l,F,c,FELT())
    q([ell((0,0,.35),(.3,.25,.34))],c);q([ell((0,-.2,.34),(.2,.1,.22))],hell);q([ell((0,-.04,.9),(.32,.28,.28))]+[ell((x*.25,0,1.13),(.12,.08,.12)) for x in(-1,1)],c);q([ell((0,-.27,.82),(.15,.11,.11))],hell)
    for x in(-1,1):q([cap((x*.26,-.05,.52),(x*.42,-.22,.3),.1,.09)],c);q([cap((x*.17,-.12,.1),(x*.27,-.5,.09),.12,.12)],c);q([ell((x*.27,-.6,.1),(.085,.04,.085))],hell);ball(l+s*np.array([x*.12,-.29,.95]),.035*s,'#120c10',GLASS(),20)
    ball(l+s*np.array([0,-.375,.87]),(.05*s,.03*s,.035*s),'#5a3a28',FELT(),14)
    for x in(-1,1):q([cap((0,-.27,.62),(x*.15,-.29,.66),.03,.07)],'#d9697c')
def lampe():
    dichte(*MITTEL)
    for nm in('lampe_aus','lampe_an'):
        teil(nm);T(1.32,3.3);lathe([(.01,0),(.34,0),(.36,.05),(.3,.1),(.06,.13),(.01,.13)],HOLZ,WOOD());tube([(0,0,.1),(0,0,1.2),(0,0,2.3)],.05,HOLZ,WOOD());[ball((0,0,z),.085,CREME,WOOD(),20) for z in(.9,1.55)]
        c='#ffe2a0' if nm=='lampe_an' else '#f3d9a4';m=mat('glow',emit=1) if nm=='lampe_an' else CLOTH()
        lathe([(.52,2.02),(.50,2.1),(.40,2.5),(.29,2.86),(.27,2.88)],lambda u,w:mix(lin(c),lin('#f6b9a0' if nm=='lampe_an' else ROSA),(np.sin(u*12)>.6)*.75),m,U=160,solid=.02,fn=lambda u,w:1+.015*np.sin(u*24))
        for i in range(26):a=i*2*np.pi/26;ball((.52*math.cos(a),.52*math.sin(a),1.99),.05,CREME,CLOTH(),10)
        tube([(.28,-.42,2.0),(.28,-.44,1.8),(.28,-.44,1.62)],.012,CREME,CLOTH(),6);ball((.28,-.44,1.57),.07,HONIG,CLOTH(),14)
def schrank():
    dichte(*MITTEL);B,H_,TI=2.15,2.8,.85;X,Y=3.45,3.25
    teil('schrank');T(X,Y);box((0,TI/2-.05,H_/2+.18),(B,.08,H_),'#e7cfd0',PAINT(),.02)
    for s in(-1,1):box((s*(B/2-.05),0,H_/2+.18),(.12,TI,H_),CREME,PAINT(),.04);[ball((s*(B/2-.16),y,.1),.13,HOLZ,WOOD(),16) for y in(-.28,.28)]
    for z in(.24,H_+.15):box((0,0,z),(B+.1,TI+.06,.15),CREME,PAINT(),.05)
    V,F,_=sdf([cap((-.85,0,H_+.28),(.85,0,H_+.28),.09,.09),ell((0,0,H_+.34),(.5,.12,.2))],.12,.02);mesh(V,F,CREME,PAINT());herz(0,-.13,H_+.37,.17,'#d9697c',.3)
    tube([(-.95,0,2.47),(0,0,2.45),(.95,0,2.47)],.035,HOLZ,WOOD())
    for i,(x,c) in enumerate(zip((-.72,-.36,.36,.72),(BLAU,HONIG,SALBEI,'#c9b3e0'))):
        V,F,u,w=grid(90,50,lambda u,w:(x+(.09+.17*w)*np.cos(u)*(1+.09*np.sin(u*7)*w),(.07+.1*w)*np.sin(u),2.27-.95*w));mesh(V,F,mix(np.tile(lin(c),(len(u),1)),lin(CREME),(np.sin(w*34)-.6)*4*(i%2)),CLOTH())
        tube([(x-.14,0,2.25),(x,0,2.37),(x+.14,0,2.25)],.02,HOLZ,WOOD(),8);tube([(x,0,2.35),(x,0,2.47)],.012,HOLZ,WOOD(),6)
    # Tueren in 4 Stellungen
    for k,w in enumerate((0,38,78,112)):
        teil(f'tuer_{k}')
        for s in(-1,1):
            e=group('tuer',(X+s*(B/2-.03),Y-TI/2-.03,0),s*math.radians(w));L=B/2-.045;box((-s*L/2,0,H_/2+.18),(L,.09,H_-.2),'#efb3b8',PAINT(),.04)
            for z,h in((H_*.72+.05,1.15),(H_*.27+.1,1.15)):box((-s*L/2,-.05,z),(L-.26,.05,h),'#f7cfcf',PAINT(),.03)
            ball((-s*(L-.1),-.11,H_/2+.12),.075,'#e8bd62',GOLD(),16)
def tisch():
    teil('mitte');dichte(*MITTEL);T(-2.72,.95);lathe([(.01,.78),(.62,.78),(.66,.82),(.66,.87),(.62,.9),(.01,.9)],HOLZ,WOOD());tube([(0,0,.1),(0,0,.45),(0,0,.8)],.08,CREME,WOOD());lathe([(.01,0),(.36,0),(.38,.05),(.3,.1),(.05,.16)],CREME,WOOD())
    lathe([(.01,.915),(.5,.915),(.57,.9),(.69,.88),(.705,.72),(.71,.68)],lambda u,w:mix(np.tile(lin(CREME),(len(u),1)),lin(ROSA),((w>.72)&(np.sin(u*15)>.0))*.9),CLOTH(),U=300,W=80,solid=.012,fn=lambda u,w:1+.03*w*np.sin(u*15))
ORT_UHR=(-2.72,.9,.92)
def spieluhr():
    dichte(16000,.04,.0012);teil('uhr_kasten');T(*ORT_UHR)
    box((0,0,.17),(.72,.56,.32),'#8fb0c4',WOOD(),.05);box((0,0,.335),(.76,.6,.04),CREME,WOOD(),.02);box((0,.27,.66),(.74,.06,.62),'#8fb0c4',WOOD(),.04);box((0,.23,.66),(.6,.03,.48),'#f7d7da',CLOTH(),.02)
    for x in(-.24,0,.24):star((x,-.29,.17),.075,.03,HONIG,GOLD())
    lathe([(.01,.35),(.2,.35),(.21,.37),(.19,.39),(.01,.39)],HONIG,GOLD());tube([(.37,0,.17),(.47,0,.17),(.47,0,.28)],.02,'#e8bd62',GOLD(),8);ball((.47,0,.30),.045,'#d9697c',GOLD(),14)
    for k in range(12):
        teil(f'uhr_figur_{k}');dichte(26000,.03,.0009);r=-.6+k*2*np.pi/12;drehung(r);unicorn((ORT_UHR[0]+.27*.25*math.sin(r),ORT_UHR[1]-.07-.27*.25*math.cos(r),ORT_UHR[2]+.38),r,.27,den=.35);[o.__setitem__('teil',G.tag) for o in objs() if o.parent==G.cur]
    drehung(0)
STERNE=[(.98,.62),(1.5,1.12),(2.02,.55),(2.54,1.0),(3.06,.45)]
def sterne():
    dichte(16000,.045,.0013)
    for i,(x,l) in enumerate(STERNE):
        teil(f'stern_{i}');T(x,2.2,5.05);tube([(0,0,.4),(0,0,-l/2),(0,0,-l)],.013,CREME,CLOTH(),6);ball((0,0,-l+.02),.055,(ROSA,SALBEI,BLAU,ROSA,SALBEI)[i],CLOTH(),14)
        t=star((0,0,-l-.27),.27,.09,('#f6cf6a','#f3b9c0','#f6cf6a','#b9d3dc','#f6cf6a')[i],GOLD(),rot=.1*(-1)**i)
def knaeuel():
    dichte(14000,.05,.0013)
    for k in range(8):
        teil(f'ball_{k}');g=T(0,0,.30);a0=k*2*np.pi/8;r=np.random.default_rng(5);G.on=False;ball((0,0,0),.262,'#a84a60',CLOTH(),30);G.on=True;R_=mathutils.Matrix.Rotation(a0,3,'Y')
        for i in range(26):
            n=nrm(r.normal(size=3));a=nrm(np.cross(n,r.normal(size=3)));b=np.cross(n,a);t=np.linspace(0,2*np.pi,50);o=r.uniform(-.13,.13);P=(np.sqrt(.283**2-o*o)*(np.cos(t)[:,None]*a+np.sin(t)[:,None]*b)+o*n);tube(P@np.array(R_).T,.024,('#d9697c','#e27f90','#cf5f74')[i%3],CLOTH(),8)
def ueberraschung():
    dichte(16000,.04,.0012);teil('ente');T(0,0);V,F,_=sdf([ell((0,0,.3),(.38,.3,.28)),cap((-.28,0,.4),(-.46,0,.58),.12,.03)],.1,.014);mesh(V,F,'#f6d06a',FELT());V,F,_=sdf([ell((.24,-.04,.76),(.25,.23,.23)),ell((.2,0,.52),(.15,.15,.15))],.08,.014);mesh(V,F,'#f6d06a',FELT())
    V,F,_=sdf([ell((.45,-.16,.70),(.13,.1,.045)),ell((.44,-.15,.67),(.1,.08,.035))],.02,.009);mesh(V,F,'#e8904a',FELT());V,F,_=sdf([ell((-.08,-.28,.33),(.21,.06,.13))],.02,.012);mesh(V,F,'#edbd4e',FELT())
    ball((.27,-.255,.82),.042,'#120c10',GLASS(),20);[tube(spl([(.2,-.02,.97),(.2+q*.04,-.02,1.05),(.2+q*.1,-.02,1.1)],8),.016,'#f6d06a',FELT(),6) for q in(-1,0,1)]
    teil('ballon');T(0,0);herz(0,0,1.38,.52,'#e58a99',.36);ball((0,0,.93),(.05,.04,.04),'#d9697c',FELT(),12);tube(spl([(0,0,.92),(.05,0,.6),(-.04,0,.3),(.02,0,0)],24),.013,CREME,CLOTH(),6)
    teil('blume');T(0,0);sunflower((0,0,0),1.0,.32)
    teil('p_herz');T(0,0);herz(0,0,.03,.17,'#e58a99',.4)
    teil('p_stern');T(0,0);star((0,0,0),.15,.05,'#f6cf6a',GOLD());teil('p_punkt');T(0,0);ball((0,0,0),.07,CREME,FELT(),16)
EINZEL=('ente','ballon','blume','p_herz','p_stern','p_punkt')
def vorne():
    teil('vorne');dichte(12000,.05,.0014);T(-2.98,-3.45);G.vd=np.array([0,1.,0])
    # Wollkorb links
    for j in range(7):
        z=.08+j*.115;a=np.linspace(0,2*np.pi,90);r=.62+.035*j+.02*np.sin(a*14+j*math.pi);tube(np.stack([r*np.cos(a),r*np.sin(a),0*a+z],-1),.075,('#d7a873','#cf9d66')[j%2],WOOD(),10)
    rr=np.random.default_rng(8)
    for x,y,z,R,c in((-.32,-.1,.98,.34,BLAU),(.33,-.12,.95,.33,HONIG),(.02,.25,1.18,.34,SALBEI),(.05,-.35,.98,.28,'#e58a99')):
        ball((x,y,z),R*.93,mix(lin(c),lin('#000000'),np.array(.25)),CLOTH(),20)
        for i in range(20):
            n=nrm(rr.normal(size=3));a=nrm(np.cross(n,rr.normal(size=3)));b=np.cross(n,a);t=np.linspace(0,2*np.pi,40);o=rr.uniform(-.4,.4)*R;tube(np.sqrt(R*R-o*o)*(np.cos(t)[:,None]*a+np.sin(t)[:,None]*b)+o*n+[x,y,z],.03,c,CLOTH(),7)
    # Bausteine rechts
    T(2.95,-3.4)
    for x,y,z,s,c,r in((-.2,0,.25,.5,SALBEI,.3),(.38,.12,.25,.5,HONIG,-.2),(.1,.02,.74,.46,ROSA,.12)):o=box((x,y,z),(s,s,s),c,PAINT(),.06,(0,0,r))
    star((-.23,-.27,.25),.15,.03,CREME,PAINT());herz(.105,-.23,.76,.13,'#d9697c',.25);ball((.1,0,1.13),(.2,.2,.17),BLAU,PAINT())
if __name__=='__main__':
    was=sys.argv[1]
    wand();fenster();bilder();boden();bett();tisch();lampe();schrank();sterne();vorne();spieluhr();knaeuel();ueberraschung()
    FEST=['teddy','bild_0','bild_1','lampe_aus','schrank','tuer_0','mitte','uhr_kasten','uhr_figur_0','boden','wand'];O=lambda *a:[t for t in FEST if t not in a]
    j={'wand':(['wand'],O('wand'),1),'boden':(['boden'],O('boden')+['fuss'],1),'mitte':(['mitte'],O('mitte','boden'),0),'vorne':(['vorne'],[],0),'lampe_aus':(['lampe_aus'],[],0),'lampe_an':(['lampe_an'],[],0),'schrank':(['schrank'],[],0)}
    for k in('teddy','bild_0','bild_1'):j[k]=([k],[],0)
    for k in range(4):j[f'tuer_{k}']=([f'tuer_{k}'],['schrank'],0)
    j['uhr_kasten']=(['uhr_kasten'],['uhr_figur_0'],0)
    for k in range(12):j[f'uhr_figur_{k}']=([f'uhr_figur_{k}'],['uhr_kasten'],0)
    for k in range(5):j[f'stern_{k}']=([f'stern_{k}'],[],0)
    for k in range(8):j[f'ball_{k}']=([f'ball_{k}'],[],0)
    for k in EINZEL:j[k]=([k],[],0)
    if was=='haus':ebene('kinderzimmer_haus',FEST+[f'stern_{k}' for k in range(5)],voll=True)
    elif was=='probe':
        # alles auf einmal, zur Beurteilung der Szene
        ebene('zimmer_probe',['wand','boden','mitte','vorne','lampe_aus','schrank','tuer_0','uhr_kasten','uhr_figur_0']+[f'stern_{k}' for k in range(5)],voll=True)
    else:
        mein=list(j) if was=='alles' else [k for k in j if any(k==w or (w.endswith('*') and k.startswith(w[:-1])) for w in was.split(','))]
        for k in mein:z,sch,v=j[k];ebene('zimmer_'+k,z,sch,['wand'] if k=='boden' else [],voll=bool(v),ref=(0,0,0) if k.startswith('ball') or k in EINZEL else None)
    json.dump({'uhr':proj((ORT_UHR[0],ORT_UHR[1],1.5)),'sterne':[proj((x,2.2,6.2)) for x,l in STERNE],'fuss':proj((0,0,0)),'horizont':proj((0,1e5,3.7)),'schrank':proj((3.45,2.6,0)),'lampe':proj((1.32,3.3,2.4))},open(f'{ROH}/zimmer_punkte.json','w'))
