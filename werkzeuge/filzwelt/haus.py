"""Das Haus von außen (Übersicht) und die Zauberwerkstatt. Aufruf: python haus.py haus|zauber probe | alles | <teil,teil*>"""
from raeume import *
HY=.9;W=5.9;FH=1.36;Z0=.16;HD=1.42;WD=.13   # Hausfront: Lage, Breite, Stockwerkshöhe, Sockel, Dachhöhe
def flaeche_(x0,x1,z0,z1,y,f,U,W_):
    V,Fa,u,w=grid(U,W_,lambda u,w:(x0+(x1-x0)*u/(2*np.pi),0*u+y,z0+(z1-z0)*w),wrap=False);return mesh(V,Fa,f(V[:,0],V[:,2]),F())
STREU=[(a,b,r) for a,b,r in zip(np.random.default_rng(12).uniform(-11,11,60),np.random.default_rng(5).uniform(3.4,9.5,60),np.random.default_rng(9).uniform(.05,.12,60))]
def himmel(a,b,sterne_=False):
    teil('himmel');group('h');G.on=False;f_=globals()['F'];globals()['F']=lambda:mat('glow',emit=1);V_=flaeche_(-17,17,-3,13,14,lambda x,z:mix(mix(lin(b),lin(a),(z-1)/8),lin('#fff3d6'),sterne_*(.95-np.min([np.hypot(x-a,z-b)/r_ for a,b,r_ in STREU],0))*6),500,300);globals()['F']=f_;G.on=True
def huegel(cx,y,rx,h,c):
    G.dens,G.L,G.r=1800,.11,.004;n=90;x=np.linspace(-1,1,n);X,Q=np.meshgrid(x,np.linspace(0,1,40));V=np.stack([cx+X*rx,y-.6*np.sin(Q*1.5)*0+.8*Q,-1+(h+1)*np.sqrt(np.clip(1-X**2,0,1))*np.sin(Q*np.pi/2)],-1).reshape(-1,3);i=np.arange(39*n).reshape(39,n)[:,:-1].ravel();mesh(V,np.c_[i,i+1,i+n+1,i+n],c,F())
def wiese(c,c2,weg=None):
    teil('wiese');group('w');G.vd=np.array([0,.3,-1.]);G.cap=330000;G.dens,G.L,G.r=5200,.11,.0032
    V,Fa,u,w=grid(260,160,lambda u,w:((u/(2*np.pi)-.5)*22,-6+15*w,.03*np.sin(u*9)*np.sin(w*40)-.02),wrap=False);x,y=V[:,0],V[:,1];col=mix(np.tile(lin(c),(len(V),1)),lin(c2),.5+.5*np.sin(x*1.3+2*np.sin(y*.9)))
    if weg:col=mix(col,lin(weg),(.75+.12*(1.5-y)-np.abs(x-.25*np.sin(y*1.1)))*5*(y<HY+.2))
    mesh(V,Fa,col,F());G.vd=np.array([0,1.,0]);G.cap=110000
def baum(c='#8fb573',aepfel=True):
    r_(spl([(0,0,0),(.05,0,.7),(0,0,1.5)],12),np.linspace(.17,.11,12),BRAUN);s_([ell((0,0,2.15),(.8,.6,.72)),ell((-.45,0,1.75),(.5,.45,.42)),ell((.45,0,1.8),(.52,.45,.45)),ell((.1,0,2.7),(.5,.45,.42))],c,.12,.04)
    if aepfel:[b_((x,-.58+abs(x)*.3,z),.1,ROT,14) for x,z in((-.55,1.75),(-.1,1.95),(.45,2.1),(.6,1.65),(-.35,2.45),(.2,2.65))]
def wolke():s_([ell((0,0,0),(.6,.3,.36)),ell((-.55,0,-.1),(.42,.25,.25)),ell((.55,0,-.08),(.45,.25,.27)),ell((.2,0,.22),(.38,.25,.3))],'#ffffff',.08,.025)
def sonne():
    b_((0,0,0),(.5,.2,.5),'#f6cf6a',30);[r_([(.62*math.cos(a),0,.62*math.sin(a)),(.74*math.cos(a),0,.74*math.sin(a)),(.88*math.cos(a),0,.88*math.sin(a))],.06,HONIG) for a in np.arange(12)*math.pi/6];[auge((s*.16,-.19,.08),.045) for s in(-1,1)];[b_((s*.27,-.16,-.06),(.08,.03,.06),'#f0a58a',12) for s in(-1,1)];mund(-.21,-.12,.12,'#a8603a',.016,.06)
def briefkasten(auf=False):
    x_((0,0,.55),(.1,.1,1.1),HOLZ);s_([cap((0,-.22,1.25),(0,.22,1.25),.27,.27)],ROT,.02,.025);x_((0,0,1.08),(.54,.7,.16),ROT);x_((.3,-.05,1.5),(.05,.06,.35),HONIG,.01)
    if auf:kreis(0,-.42,1.22,.24,'#5a3a38',.03);x_((0,-.5,1.25),(.34,.06,.24),CREME,.01,(0,.2,0));herz(0,-.56,1.25,.07,ROT,.12)
    else:kreis(0,-.5,1.22,.25,'#e58a99',.03);herz(0,-.56,1.24,.1,CREME,.12)
def blumen(cs):
    for i,(x,h,c) in enumerate(cs):r_(spl([(x*.4,0,0),(x*.8,0,h/2),(x,0,h)],8),.022,'#7fa863');blume(x,-.03,h,.1,c);s_([ell((x*.55+.09*(-1)**i,0,h*.4),(.11,.03,.05))],'#7fa863',.01,.012)
def windrad():r_([(0,.05,0),(0,.05,.7),(0,.05,1.35)],.03,HOLZ)
def windfluegel():
    for q in range(4):a=q*math.pi/2;s_([cap((.09*math.cos(a),0,.09*math.sin(a)),(.33*math.cos(a+.25),0,.33*math.sin(a+.25)),.05,.13)],(ROSA,HONIG,BLAU,LILA)[q],.02,.014)
    b_((0,-.1,0),.07,CREME,14)
def falter():s_([cap((0,0,-.12),(0,0,.1),.035,.045)],BRAUN,.01,.01);[s_([ell((s*.15,.02,.07),(.13,.03,.12)),ell((s*.12,.02,-.09),(.1,.03,.09))],(ROSA,'#f6cf6a')[s>0] if 0 else '#c9b3e0',.03,.012) for s in(-1,1)]
def zaun():[(x_((x,0,.38),(.2,.08,.76),CREME,.04),b_((x,0,.78),(.1,.05,.1),CREME,12)) for x in np.arange(5)*.32-.64];[x_((0,.06,z),(1.6,.05,.09),CREME,.02) for z in(.25,.55)]
def pilz(c=ROT,s=1):l_([(.01,0),(.15,0),(.11,.2),(.12,.36),(.01,.4)],CREME);l_([(.10,.32),(.36,.32),(.38,.38),(.28,.55),(.01,.64)],c);[b_((x,y,z),(.06,.03,.05),'#ffffff',10) for x,y,z in((-.15,-.28,.47),(.08,-.31,.42),(.2,-.17,.53),(-.02,-.17,.6))]
def oeffnungen():
    """Fenster in die Zimmer: Name -> Rechteck in der Hausfront (x0,x1,z0,z1)"""
    O={};h=WD/2
    for i,n in enumerate(('kueche','esszimmer','wohnzimmer','katzenzimmer')):w=W/4;O[n]=(-W/2+i*w+h,-W/2+(i+1)*w-h,Z0+h,Z0+FH-h)
    for i,n in enumerate(('bad','kinderzimmer','ankleide')):w=W/3;O[n]=(-W/2+i*w+h,-W/2+(i+1)*w-h,Z0+FH+h,Z0+2*FH-h)
    O['dachboden']=(-1.55,1.55,Z0+2*FH+h,Z0+2*FH+HD);return O
def rahmen():
    teil('rahmen');group('r',(0,HY,0));fein(0);T=.42;t=T/2
    for z in range(3):x_((0,t,Z0+z*FH),(W+.3,T+.1,WD+.03),HOLZ,.03)
    x_((0,t,.04),(W+.5,T+.3,.18),'#cbb4a6',.04)
    for i in range(5):x_((-W/2+i*W/4,t,Z0+FH/2),(WD,T,FH),CREME,.02)
    for i in range(4):x_((-W/2+i*W/3,t,Z0+1.5*FH),(WD,T,FH),CREME,.02)
    zt=Z0+2*FH;L_=math.hypot(W/2+.4,HD*1.12);an=math.atan2(HD*1.12,W/2+.4)
    # Giebelwand mit Oeffnung
    G.on=True;o=1.55;zo=zt+1.4;f=lambda x:zt+HD*1.0*(1-abs(x)/(W/2))
    pol=[(-W/2,zt),(-o,zt),(-o,f(-o)-.0)];mesh([[x,.08,z] for x,z in pol],[[0,1,2]],'#f7dfe0',F(),solid=.1);mesh([[-x,.08,z] for x,z in pol],[[0,2,1]],'#f7dfe0',F(),solid=.1)
    for s in(-1,1):
        x_((s*(o+.02),t,zt+.34),(WD,T,.68),CREME,.02)
        for r in range(12):
            q=(r+.45)/12.;x=s*(1-q)*(W/2+.4);z=zt-.1+q*HD*1.12+.12
            for k in range(2):x_((x,-.12+k*.3,z),(L_/12*1.5,.32,.2),('#c9727c','#d98a90','#bf6672')[(r*3+k*2)%3],.025,(0,s*(an+.1),0))
        P=np.array([s*(W/2+.42),-.3,zt+.0]);Q=np.array([0,-.3,zt+HD*1.12+.05]);[b_(P+(Q-P)*(i+.3)/18.,(.12,.07,.12),'#fff6ea',14) for i in range(18)]
    x_((1.75,.35,zt+1.05),(.42,.42,.85),'#e9c7ae',.03);x_((1.75,.35,zt+1.5),(.54,.54,.12),'#d9a88e',.03)
def zauberwelt():
    himmel('#8d7fc0','#f0b9c8',True);teil('himmel');group('hh');huegel(-6,10,7,3.0,'#a78fc8');huegel(6,9,8,2.5,'#b99ad0');huegel(0,7.5,9,1.5,'#c9a6cf');wiese('#b9cfa6','#a5c2a8')
    teil('wiese');[(group('p',(x,y,0),0,s),pilz(c)) for x,y,s,c in((-4.6,2.6,1.5,ROT),(-3.9,3.0,1.0,LILA),(4.7,2.8,1.4,ROSA),(4.1,3.3,.9,HONIG))]
def star_():star((0,0,0),.3,.1,'#ffe08a',F());[auge((s*.07,-.1,.03),.024) for s in(-1,1)]
def tafel():l_([(.01,0),(1.42,0),(1.47,.04),(1.42,.09),(.01,.09)],lambda u,w:mix(np.tile(lin('#fff3e2'),(len(u),1)),lin(ROSA),((w>.32)&(w<.62))*1.),U=160)
if __name__=='__main__':
    wo,was=sys.argv[1:3];unschaerfe(1.4,12.6);E={};P={'_dach':[[round(q,1) for q in proj((x,HY+.1,Z0+2*FH+z))] for x,z in((-1.55,0),(-1.55,HD*(1-1.55/W*2)),(0,HD),(1.55,HD*(1-1.55/W*2)),(1.55,0))],'_horizont':proj((0,1e5,3.7)),'_fuss':proj((0,0,0))}
    def ding(n,f,x=0,y=0,z=0,s=1,*a):
        teil('d_'+n);G.cur=group(n,(x,y,z),0,s);fein(1);f(*a);frei=(x,y,z)==(0,0,0);E['d_'+n]=(['d_'+n],[],0,(0,0,0) if frei else None,not frei)
        if not frei:P[n]=[*[round(q,1) for q in proj((x,y,z))],round(proj((x,y,0))[1],1)]
    if wo=='haus':
        himmel('#a9d3e6','#fbeede');teil('himmel');group('hh');huegel(-7,10,7,3.4,'#b9d3a0');huegel(7,10,7,3.0,'#a9c78e');huegel(1,9,9,2.2,'#c3d9a8');wiese('#9fc07e','#8bb06f','#ecd6ae');rahmen()
        for n,(x0,x1,z0,z1) in oeffnungen().items():a=proj((x0,HY+.1,z1));b=proj((x1,HY+.1,z0));P['zimmer_'+n]=[round(q,1) for q in(*a,b[0]-a[0],b[1]-a[1])]
        ding('baum',baum,-4.0,1.9,0,1.15);ding('baum2',baum,4.25,2.6,0,1.1,'#e8b4b0',False);ding('sonne',sonne,-2.95,6,4.75,.95);ding('wolke',wolke,-2.75,7,5.0,.85);ding('wolke2',wolke,4.6,7,4.35,1.05);ding('post_0',briefkasten,3.55,.35,0,.85);ding('post_1',briefkasten,3.55,.35,.0001,.85,True)
        ding('blumen',blumen,-3.45,.1,0,.95,((-.25,.5,ROSA),(.0,.7,LILA),(.25,.45,HONIG)));ding('blumen2',blumen,2.75,-.25,0,.8,((-.25,.5,CREME),(.0,.65,ROT),(.25,.42,BLAU)));ding('zaun',zaun,-4.35,.75,0,.9);ding('rad',windrad,-2.85,.35,0,.8);ding('fluegel',windfluegel,-2.85,.3,1.08,.8);ding('igel',igel,-1.75,-.35,0,.95);ding('pilz',pilz,4.0,-.1,0,.8);ding('falter',falter);ding('vogel',vogel,-1.35,.75,3.93,.9);ding('regenbogen',regenbogen);ding('dampf',teilchen,0,0,0,1,'dampf')
    else:
        zauberwelt();ding('mond',mond,2.9,6,4.1,1.1);ding('stern',star_,-2.6,6,4.6,1.1);ding('pilz',pilz,-3.6,1.2,0,1.05,LILA);
        teil('d_tafel');g=group('tafel');g.rotation_euler=(math.pi/2,0,0);fein(1);G.vd=np.array([0,0,-1.]);tafel();G.vd=np.array([0,1.,0]);E['d_tafel']=(['d_tafel'],[],0,(0,0,0),False)
        for n,f in dict(wolke_0=gewitterwolke,wolke_1=zuckerwatte,spinne_0=spinne,spinne_1=schmetterling,dornen_0=dornen,dornen_1=rosen,geist_0=gespenst,geist_1=schneemann,matsch_0=matschpfuetze,matsch_1=regenbogen,stab=stab).items():ding(n,f)
        for t in('blase','tropfen','dampf','note','funke'):ding('p_'+t,teilchen,0,0,0,1,t)
    json.dump(P,open(f'{ROH}/{wo}_punkte.json','w'));da=[k for k,v in E.items() if v[4] and not k.endswith('_1')]
    j={'himmel':(['himmel'],[],1,None),'wiese':(['wiese'],['rahmen']+da,1,None)}
    if wo=='haus':j['rahmen']=(['rahmen'],[],0,None)
    j.update({k:v[:4] for k,v in E.items()})
    if was=='probe':ebene(f'{wo}_probe',['himmel','wiese','rahmen']+da,voll=True);sys.exit()
    for k in j:
        if was=='alles' or any(k==w or (w.endswith('*') and k.startswith(w[:-1])) for w in was.split(',')):z,sch,v,ref=j[k];ebene(f'{wo}_{k}',z,sch,['himmel'] if 0 else [],voll=bool(v),ref=ref)
