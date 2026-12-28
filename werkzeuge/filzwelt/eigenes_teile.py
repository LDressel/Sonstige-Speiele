"""Möbel, die im eigenen Zimmer und in den anderen Zimmern stehen."""
from dinge import *
from laden import *
# ---- Neue Möbel ----
def himmelbett():
    x_((0,0,.42),(2.7,1.45,.3),CREME,.05)
    for x in(-1.3,1.3):
        for y in(-.68,.68):r_([(x,y,0),(x,y,2.65)],.06,CREME);b_((x,y,2.72),.1,HONIG,14)
        x_((x,0,.75),(.1,1.4,.75),CREME,.05)
    s_([cap((-1.15,0,.7),(1.15,0,.7),.2,.2),ell((0,-.3,.66),(1.28,.48,.2)),ell((0,.3,.66),(1.28,.45,.2))],'#fffaf2',.08,.03)
    s_([ell((.35,-.02,.8),(.95,.78,.22)),ell((.3,-.66,.6),(1.0,.15,.3))],lambda V:mix(np.tile(lin(LILA),(len(V),1)),lin(CREME),(.2-np.hypot((V[:,0]*2.4)%1-.5,((V[:,1]+V[:,2])*2.4)%1-.5))*14),.12,.022);s_([ell((-.9,0,.98),(.33,.52,.18))],ROSA,.06,.02)
    V,Fa,u,w=grid(160,30,lambda u,w:(1.42*np.cos(u)*(1+.0*w)*np.clip(1.25/np.maximum(np.abs(np.cos(u)),np.abs(np.sin(u))+1e-6),0,1.25)/1.25*1.15,.78*np.sin(u)*np.clip(1.25/np.maximum(np.abs(np.cos(u)),np.abs(np.sin(u))+1e-6),0,1.25)/1.25*1.15,2.75-.32*w+.05*np.sin(u*20)*w));mesh(V,Fa,mix(np.tile(lin(LILA),(len(V),1)),lin(CREME),(np.sin(u*10)>0)*.8),F(),solid=.02)
    x_((0,0,2.72),(2.8,1.5,.06),LILA,.03)
    for s in(-1,1):V,Fa,u,q=grid(90,60,lambda u,q:(s*(1.3-.34*(1-.45*np.exp(-((q-.4)/.2)**2))*u/(2*np.pi)),-.76+.04*np.sin(u*4),2.6-2.0*(1-q)),wrap=False);mesh(V,Fa,'#f6dfe8',F(),solid=.02)
def tipi():
    k=np.array([[-.95,-.55],[.95,-.55],[.95,.75],[-.95,.75]]);sp=np.array([0,.1,2.35])
    def fl(a,b,n,c,l=0.):
        V=[];Fa=[];N=110
        for i in range(N+1):
            for j in range(N+1):
                q=i/N;t=j/N;p=a+(b-a)*t;V.append([p[0]*(1-q*.93)+sp[0]*q*.93,p[1]*(1-q*.93)+sp[1]*q*.93,sp[2]*q*.93])
        for i in range(N):
            for j in range(N):
                m=(j+.5)/N;h=(i+.5)/N
                if l and abs(m-.5)<l*(1-h*1.55):continue
                o=i*(N+1)+j;Fa.append([o,o+1,o+N+2,o+N+1])
        V=np.array(V);mesh(V,np.array(Fa),mix(np.tile(lin(c),(len(V),1)),lin(ROSA),(np.sin(V[:,2]*9)>.55)*.85),F(),solid=.03)
    fl(k[1],k[2],0,CREME);fl(k[3],k[0],0,CREME);fl(k[2],k[3],0,'#ead7c0');fl(k[0],k[1],0,CREME,.34)
    for a in k:r_([(a[0]*1.04,a[1]*1.04,0),(a[0]*-.13,(a[1]-.1)*-.13+.1,2.72)],.045,HOLZ)
    herz(.0,-.13,1.82,.14,ROT,.2);b_((0,.1,.06),(.8,.5,.07),HONIG,24)
def rutsche():
    for x in(-1.25,-.75):
        for y in(-.35,.35):r_([(x,y,0),(x,y,2.1 if y>0 else 1.95)],.055,CREME)
    [r_([(-1.3-.0,-.35,z),(-1.3,.35,z)],.045,HONIG) for z in(.35,.7,1.05,1.4)];x_((-1.0,0,1.5),(.6,.8,.09),HOLZ,.03)
    P=spl([(-.8,0,1.52),(-.35,0,1.2),(.35,0,.55),(.95,0,.2),(1.45,0,.17)],50)
    V,Fa,u,w=grid(50,30,lambda u,w:(np.interp(u/(2*np.pi),np.linspace(0,1,50),P[:,0]),-.42+.84*w,np.interp(u/(2*np.pi),np.linspace(0,1,50),P[:,2])+.02+.16*np.abs(2*w-1)**6),wrap=False);mesh(V,Fa,ROSA,F(),solid=.05)
    for y in(-.42,.42):r_(P+np.array([0,y,.17]),.05,ROT)
    [b_((x,y,2.0 if y<0 else 2.15),.085,HONIG,14) for x in(-1.25,-.75) for y in(-.35,.35)];r_([(.95,-.3,0),(.95,-.3,.2)],.05,CREME);r_([(.95,.3,0),(.95,.3,.2)],.05,CREME)
def baellebad():
    l_([(.01,.02),(1.15,.02),(1.32,.12),(1.34,.55),(1.22,.68),(1.1,.6),(1.08,.4),(.01,.3)],BLAU,U=130,fn=lambda u,w:1+.012*np.sin(u*16));r=np.random.default_rng(4)
    for i in range(95):a=r.uniform(0,6.283);q=1.02*math.sqrt(r.uniform());b_((q*math.cos(a),q*math.sin(a),.5+.12*(1-q)+r.uniform(-.02,.05)),.125,(ROSA,HONIG,SALBEI,CREME,LILA,ROT)[i%6],14)
    [b_((1.35*math.cos(a),1.35*math.sin(a),.36),(.09,.09,.09),CREME,10) for a in np.arange(-2.9,0,.32)]
def girlande():
    P=lambda t:np.array([-1.7+3.4*t,0,.35-.45*math.sin(t*math.pi)]);r_([P(t) for t in np.linspace(0,1,24)],.02,CREME,8);[b_(P(t),.06,HOLZ,12) for t in(0,1)]
    for i in range(7):
        m=P((i+.5)/7.);c=(ROSA,HONIG,BLAU,SALBEI,LILA)[i%5];s_([cap(m+[-.13,-.03,-.06],m+[.13,-.03,-.06],.05,.05),cap(m+[0,-.03,-.1],m+[0,-.03,-.4],.12,.03)],c,.06,.012)
def wandsterne():
    for x,z,s,c in((-.75,.1,.3,HONIG),(-.1,.45,.2,CREME),(.05,-.3,.24,ROSA),(.7,.15,.3,BLAU),(.45,.62,.15,HONIG),(-.5,-.45,.16,LILA)):s_([cap((x,0,z),(x+s*math.sin(a),0,z+s*math.cos(a)),s*.42,s*.14) for a in np.arange(5)*1.2566],c,.03,.012)
def regenbogenbild():
    for i,c in enumerate((ROT,'#ee9a54',HONIG,SALBEI,BLAU,LILA)):a=np.linspace(0,np.pi,40);q=1.0-i*.13;r_(np.stack([q*np.cos(a),0*a,q*np.sin(a)-.3],-1),.068,c)
    [b_((s*.72+dx,-.06,-.32+dz),r,'#fffaf2',18) for s in(-1,1) for dx,dz,r in((-.2,0,.17),(.0,.07,.2),(.2,0,.17))]
def farbeimer():
    l_([(.01,0),(.3,0),(.36,.55),(.38,.57),(.34,.58),(.33,.5),(.01,.5)],BLAU);b_((0,0,.5),(.33,.33,.03),ROSA,30);r_(spl([(-.37,0,.5),(-.3,-.1,.85),(.3,-.1,.85),(.37,0,.5)],24),.022,HOLZ);s_([cap((-.12,-.35,.5),(-.12,-.38,.3),.07,.05),cap((.06,-.35,.5),(.06,-.37,.38),.06,.05)],ROSA,.05,.012)
    r_([(.12,-.02,.5),(.42,-.1,1.15)],.04,HOLZ);s_([cap((.08,0,.46),(.17,-.03,.66),.1,.09)],HONIG,.03,.012);herz(0,-.36,.16,.1,CREME,.12)
def drache():
    g='#9cc48a';s_([ell((0,0,.33),(.27,.23,.31)),ell((0,-.03,.82),(.29,.26,.25)),ell((0,-.24,.76),(.17,.13,.11)),cap((.2,.1,.12),(.55,.12,.2),.11,.06),cap((.55,.12,.2),(.66,.1,.42),.06,.02)]+[cap((x*.13,-.05,.1),(x*.16,-.25,.06),.1,.08) for x in(-1,1)]+[cap((x*.2,-.1,.45),(x*.33,-.24,.38),.07,.055) for x in(-1,1)],g,.05,.014)
    s_([ell((0,-.16,.32),(.17,.1,.23))],'#f7e6b8',.03,.012)
    for x in(-1,1):s_([cap((x*.2,.12,.5),(x*.55,.14,.78),.06,.03),ell((x*.42,.14,.6),(.19,.035,.14)),ell((x*.54,.14,.68),(.12,.03,.13))],LILA,.05,.012);auge((x*.12,-.27,.9),.036);b_((x*.2,-.24,.78),(.05,.03,.035),'#f0a3ad',10);b_((x*.055,-.365,.79),.015,'#5f7f55',8);s_([cap((x*.14,.0,1.02),(x*.19,.02,1.2),.05,.02)],HONIG,.02,.012)
    for i,z in enumerate((1.1,.98,.6,.42)):b_((0,.12+.05*(i>0)+.05*(i>1),z),(.035,.06,.075),HONIG,12)
def rundteppich(cs,herzig=False):
    fein();G.cap=200000;G.dens,G.L,G.r=15000,.085,.0022;R1,R2=1.75,1.0;G.vd=np.array([0,.3,-1.])
    if herzig:
        def f(u,w):x=16*np.sin(u)**3/16.5;y=(13*np.cos(u)-5*np.cos(2*u)-2*np.cos(3*u)-np.cos(4*u))/15.;return R1*.95*w*x,R2*1.15*w*(y+.1),.075-.05*w**14
    else:f=lambda u,w:(R1*w*np.cos(u),R2*w*np.sin(u),.075-.05*w**14)
    V,Fa,u,w=grid(220,80,f);c=np.array([lin(q) for q in cs])[np.clip((w*len(cs)).astype(int),0,len(cs)-1)];mesh(V,Fa,c,F());G.vd=np.array([0,1.,0]);G.dens,G.L,G.r=9000,.05,.0016
    for i,a in enumerate(np.arange(44)*2*np.pi/44):x,y,_=f(np.array(a),np.array(1.02));b_((float(x),float(y),.06),.07,cs[i%len(cs)],10)
