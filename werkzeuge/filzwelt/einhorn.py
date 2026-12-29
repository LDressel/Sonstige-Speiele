"""Die zwölf Einhörner in Einzelteilen, Schmuck, Käfig, Schlösser und Schlüssel.
Aufruf: python einhorn.py <name|alle|kaefig|schmuck> [probe]      Namen und Verstecke im Spiel: filzwelt/daten/einhoerner.js"""
from gemein import *
import dinge as D
from dinge import *
# fell, mähne (4 Farben), akzent (Hufe, Ohren, Schnauze)
EINHOERNER={
 'rosalie':('#f6c3cd',('#d9697c','#f7dfe0','#e58a99','#fff3e2'),'#d9778a'),
 'luna':('#cfc6ea',('#6f66ab','#a7b6e0','#8f7fbb','#efe6f8'),'#8f7fbb'),
 'flocke':('#fdfbf8',('#bfe0ee','#ffffff','#9fcbe0','#dfeef4'),'#a9cfe0'),
 'minze':('#c6e6d3',('#6fb795','#f3f7e8','#9fd3b6','#f6dd9a'),'#7fbf9f'),
 'goldi':('#f8dfa0',('#e39a3a','#fff3d0','#f2c14e','#f0b27a'),'#e0a04a'),
 'veilchen':('#dcb9e6',('#8d5fb0','#f3c3dd','#b088d0','#fbeaf6'),'#a06cc0'),
 'zimt':('#d3a27c',('#7a4a30','#f3e2c6','#a56b45','#fbf0dc'),'#8a5a3c'),
 'perle':('#fbf1e2',('#f0bfae','#e6cfa6','#fbe3da','#d9b88a'),'#eab6a4'),
 'klee':('#cfdfa6',('#6f9a58','#f7f0c8','#9dbb6c','#f3b9c4'),'#86a860'),
 'stella':('#a9c4e0',('#3f5f96','#f6dd7a','#6f8fc4','#dfeaf6'),'#5f7fb4'),
 'pfirsich':('#fbcba6',('#ee8a66','#fff0d6','#f6ab84','#f7b9bf'),'#ee9474'),
 'regenbogen':('#fffaf4',('#e8697c','#f4c04e','#6fbf8f','#6fa9dc'),'#c39ae0')}
ROT_=-1.02
def einhorn(body,mane,acc):
    g=lambda ps,c,n,res=.014,m=None:_fell(ps,c,n,res,m);L_=lin(body);A_=lin(acc)
    def cf(P):
        c=np.tile(L_,(len(P),1));c=mix(c,A_,(.17-P[:,2])*60);c=mix(c,mix(L_,lin('#fff1ea'),np.array(.62)),(-.565-P[:,1])*40*(P[:,2]>1.1));return mix(c,A_,((P[:,2]>1.72)&(P[:,1]<-.30)&(np.abs(np.abs(P[:,0])-.2)<.04))*1.)
    def _fell(ps,c,n,res,m):V,F,_=sdf(ps,.09,res);G.on=False;mesh(V,F,cf(V),FELT());G.on=True;fur(V,F,cf,n,.030,.0011,(0,.25,-.9),.9,m)
    teil('koerper');g([ell((0,.28,.78),(.34,.48,.33)),cap((0,-.05,.95),(0,-.24,1.28),.24,.19)],0,80000)
    for i,(x,y) in enumerate(((-1,-.07),(1,-.07),(-1,.57),(1,.57))):
        teil(f'bein{i}');v=i<2;g([cap((x*(.17),y,.78),(x*(.205),y-.01,.14),.14,.125),ell((x*.205,y-.01,.1),(.135,.14,.1))],0,26000)
    teil('schweif')
    for i in range(18):
        x=rng.uniform(-.05,.05);y=rng.uniform(-.03,.03);P=spl([(x,.66+y,.90),(x*2,.90+y,1.0),(x*4,1.08+y,.72),(x*5,1.04+y*2,.32)],30);tube(P,.030,mane[i%4],mat('yarn',1,sheen=.6,bump=('weave',60,1)),10)
    eyes=[np.array([x*.235,-.55,1.53]) for x in(-1,1)]
    for nm,zu in(('kopf_offen',0),('kopf_zu',1)):
        teil(nm);rg=np.random.default_rng(7)
        g([cap((0,-.17,1.16),(0,-.27,1.34),.20,.2),ell((0,-.36,1.5),(.29,.29,.27)),ell((0,-.60,1.38),(.175,.16,.145))]+[ell((x*.2,-.28,1.8),(.065,.045,.13)) for x in(-1,1)],0,90000,.013,None if zu else lambda P:np.min([np.linalg.norm(P-e,axis=1) for e in eyes],0)>.062)
        for x,e in zip((-1,1),eyes):
            if zu:
                a=np.linspace(-1,1,14);G.on=False;tube(np.stack([e[0]+x*.012*(1-a**2)+.0*a,e[1]-.028+.055*a,e[2]-.012-.03*(1-a**2)],-1),.0095,'#3a2430',CLOTH(),8);[tube([(e[0]+x*.014,e[1]-.028+.04*q,e[2]-.03),(e[0]+x*.045,e[1]-.04+.06*q,e[2]-.062)],.0045,'#3a2430',CLOTH(),6) for q in(-1,0,1)];G.on=True
            else:
                ball(e,(.052,.046,.062),'#120c10',GLASS(),28);ball(e+[x*.012-.012,-.043,.022],.0135,'#ffffff',mat('w',.3,emit=1.5),10)
                for k in range(4):a=np.array(e)+[x*(.0+.02*k),-.022+.012*k,.055-.012*k];tube(spl([a,a+[x*.025,-.03,.025],a+[x*.05,-.03,.055]],8),.0045,'#3a2430',CLOTH(),6)
            ball((x*.065,-.772,1.41),(.018,.012,.022),'#b8697c',FELT(),10);ball((x*.2,-.62,1.40),(.035,.05,.03),mix(lin(body),lin('#ef8fa0'),np.array(.55)),FELT(),12)
        m=np.linspace(-1,1,20);tube(np.stack([m*.075,-.777+.03*m**2,1.325+.03*m**2],-1),.009,'#a65468',CLOTH(),8)
        V2,F2,u,w=grid(48,120,lambda u,w:((.062*(1-w)+.004)*(1+.16*np.sin(u+w*38))*np.cos(u),(.062*(1-w)+.004)*(1+.16*np.sin(u+w*38))*np.sin(u),w*.42));V2=V2@np.array([[1,0,0],[0,.94,.34],[0,-.34,.94]]).T+[0,-.47,1.72];mesh(V2,F2,'#f3c766',mat('glit',.28,metal=.85,bump=('noise',120,1)))
        for i in range(46):
            q=i/45;x=rg.uniform(-.07,.07);sd=1 if i%3 else -1
            if q<.25:p0=np.array([x,-.44+.1*rg.random(),1.755]);L=.20;out=np.array([sd*.10+x,-.09,0])
            else:k=(q-.25)/.75;p0=np.array([x*.6,-.30+.36*k,1.76-.56*k]);L=.40;out=np.array([sd*.27,.10,0])
            P=spl([p0,p0+out*.6+[0,0,.05],p0+out+[0,0,-L*.45],p0+out*1.1+[.03*math.sin(i*2),0,-L]],36);T=np.linspace(0,1,36)*30;P=P+np.stack([.008*np.sin(T),.008*np.cos(T),0*T],-1);tube(P,.027,mane[i%4],mat('yarn',1,sheen=.6,bump=('weave',60,1)),10)
def schmuck():
    """Kranz, Schleife und Decke liegen am selben Körper wie alle Einhörner"""
    cs=(ROSA,CREME,HONIG,LILA,BLAU)
    for n,fs in(('kranz',cs),('kranz2',(HONIG,'#ffe08a',CREME))):
        teil(n);a=np.arange(12)*2*np.pi/12;r_(np.stack([.27*np.cos(np.append(a,0)),-.33+.25*np.sin(np.append(a,0)),1.72+.05*np.sin(np.append(a,0))],-1),.03,'#7fa863');[blume(.29*math.cos(q),-.36+.27*math.sin(q),1.74+.05*math.sin(q),.085,fs[i%len(fs)]) for i,q in enumerate(a)]
    for n,c in(('schleife',ROT),('schleife2',BLAU)):
        teil(n);[s_([cap((0,-.40,1.12),(s*.2,-.42,1.2),.05,.1),cap((s*.2,-.42,1.2),(s*.2,-.42,1.05),.08,.07)],c,.03,.014) for s in(-1,1)];b_((0,-.46,1.12),.07,CREME,14);[r_(spl([(s*.02,-.42,1.08),(s*.08,-.45,.95),(s*.13,-.42,.84)],8),.035,c) for s in(-1,1)]
    for n,c,c2 in(('decke',ROSA,HONIG),('decke2','#6f66ab','#f6dd7a')):
        teil(n);V,F_,u,w=grid(80,50,lambda u,w:(.385*np.cos(u/2)*(1+.0*w),.02+.52*w,.80+.375*np.sin(u/2)-.10*np.abs(np.cos(u/2))**6),wrap=False);p=u/(2*np.pi)*6;q=w*4;mesh(V,F_,mix(mix(lin(c),lin(c2),((w<.09)|(w>.91))*1.),lin(CREME),(.24-np.hypot(p%1-.5,q%1-.5))*14*((w>.12)&(w<.88))),F(),solid=.02);[b_((s*.395,.02+.52*i/5,.70),.036,c2,10) for s in(-1,1) for i in range(6)]
def schmuck2():
    """Schmuck aus der Filzschule (gegen Scheine)"""
    teil('krone');V,Fa,u,w=grid(140,24,lambda u,w:((.17+.05*w)*np.cos(u),-.30+(.17+.05*w)*np.sin(u),1.76+w*(.1+.15*np.abs(np.cos(u*2.5))**.8)));mesh(V,Fa,'#f0c552',GOLD(),solid=.028);[b_((.225*math.cos(a),-.30+.225*math.sin(a),2.03),.035,(ROT,BLAU,LILA)[i%3],10) for i,a in enumerate(np.arange(5)*1.2566)]
    teil('blumenkette');a=np.linspace(0,2*np.pi,13)[:-1];r_(np.stack([.25*np.cos(np.append(a,0)),-.36+.16*np.sin(np.append(a,0)),1.16+.07*np.sin(np.append(a,0))],-1),.03,'#7fa863');[blume(.27*math.cos(q),-.39+.18*math.sin(q),1.16+.07*math.sin(q),.075,(CREME,LILA,HONIG)[i%3]) for i,q in enumerate(a)]
    teil('gloeckchen');a=np.linspace(0,2*np.pi,40);r_(np.stack([.245*np.cos(a),-.34+.17*np.sin(a),1.18+.07*np.sin(a)],-1),.045,BLAU);l_([(.13,0),(.12,.05),(.09,.15),(.03,.21),(.01,.21)],'#f0c04c',(0,-.55,.9),solid=.01);b_((0,-.55,.89),.04,'#b98a2f',10)
    teil('schal');r_(np.stack([.245*np.cos(a),-.34+.17*np.sin(a),1.17+.07*np.sin(a)],-1),.085,ROT);s_([cap((.12,-.52,1.1),(.17,-.55,.78),.08,.09)],lambda V:mix(np.tile(lin(ROT),(len(V),1)),lin(CREME),(np.sin(V[:,2]*48)-.2)*6),.02,.013)
    for n,cs in(('decke3',(ROT,'#e8a05a','#f6d06a','#9cc08a','#8fb8d4','#b9a0d2')),):
        teil(n);V,F_,u,w=grid(80,60,lambda u,w:(.385*np.cos(u/2)*(1+.0*w),.02+.52*w,.80+.375*np.sin(u/2)-.10*np.abs(np.cos(u/2))**6),wrap=False);mesh(V,F_,np.array([lin(c) for c in cs])[np.clip((w*6).astype(int),0,5)],F(),solid=.02);[b_((s*.395,.02+.52*i/5,.70),.036,CREME,10) for s in(-1,1) for i in range(6)]
    teil('fluegel')
    for s in(-1,1):
        for i in range(5):t=i/4;s_([cap((s*.3,.28,1.08),(s*(.62+.34*(1-t)),.32+.03*i,1.72-.62*t),.05,.1-.012*i)],(CREME,'#fbdde2')[i%2],.02,.014)
        b_((s*.3,.25,1.08),.09,HONIG,14)
    teil('sattel');s_([ell((0,.24,1.19),(.27,.25,.07)),cap((-.15,.46,1.22),(.15,.46,1.22),.07,.07),cap((0,.02,1.2),(0,-.02,1.3),.06,.05)],'#c9857a',.05,.015);[s_([cap((s*.36,.24,1.05),(s*.41,.24,.8),.07,.09)],'#b56f66',.02,.014) for s in(-1,1)];[rad(s*.45,.2,.68,.06,.02,HONIG) for s in(-1,1)];herz(0,-.02,1.33,.07,HONIG,.4)
GOLD_='#e8bd62'
def kaefig():
    R=.95;W_=.62                                                                   # W_: halbe Türbreite als Winkel
    vorn=lambda a:math.sin(a)<-.02;tuer=lambda a:abs((a+math.pi/2+math.pi)%(2*math.pi)-math.pi)<W_-.02
    teil('hinten');lathe([(.01,0),(R*1.08,0),(R*1.1,.05),(R*1.06,.12),(.01,.13)],'#e9d6c4',WOOD());G.dens,G.L,G.r=16000,.05,.0018
    s_([ell((0,.1,.15),(.75,.6,.05))],'#e9cf8a',.02,.03)
    t=np.linspace(0,np.pi/2,20)
    for i in range(16):
        a=(i+.5)*2*np.pi/16;teil('vorne' if vorn(a) else 'hinten');dom=[(R*math.cos(q)*math.cos(a),R*math.cos(q)*math.sin(a),1.9+.7*math.sin(q)) for q in t]
        if tuer(a):r_(dom,.026,GOLD_);teil('tuer');r_([(R*math.cos(a),R*math.sin(a)-.02,z) for z in(.2,1.0,1.86)],.026,GOLD_)
        else:r_([(R*math.cos(a),R*math.sin(a),.1),(R*math.cos(a),R*math.sin(a),1.0)]+dom,.026,GOLD_)
    bogen=lambda a0,a1,z,r=.036:r_([(R*math.cos(a),R*math.sin(a),z) for a in np.linspace(a0,a1,40)],r,GOLD_)
    p=math.pi/2
    for z in(.16,1.0,1.92):teil('hinten');bogen(0,math.pi,z)
    teil('vorne');bogen(math.pi,2*math.pi,1.92)
    for z in(.16,1.0):bogen(math.pi,2*math.pi if z<.5 else 1.5*math.pi-W_,z);z>.5 and bogen(1.5*math.pi+W_,2*math.pi,z)
    for s in(-1,1):r_([(R*math.cos(-p+s*W_),R*math.sin(-p+s*W_),z) for z in(.12,1.0,1.92)],.036,GOLD_)
    b_((0,0,2.68),.11,GOLD_);blume(0,-.12,2.68,.09,ROSA)
    teil('tuer')
    for z in(.22,1.0,1.84):r_([(R*math.cos(a)*.98,R*math.sin(a)-.02,z) for a in np.linspace(-p-W_+.05,-p+W_-.05,20)],.03,GOLD_)
    for s in(-1,1):r_([(R*math.cos(-p+s*(W_-.06)),R*math.sin(-p+s*(W_-.06))-.02,z) for z in(.22,1.0,1.84)],.03,GOLD_)
def tuch(c,c2,m):
    def fl(u,w):
        q=np.minimum(w/.45,1)*np.pi/2;r=np.where(w<.45,1.06*np.sin(q),1.06+.10*(w-.45)/.55);fa=1+(.055*np.sin(u*13)+.02*np.sin(u*5+1))*np.clip((w-.25)/.5,0,1);z=np.where(w<.45,1.93+.84*np.cos(q),1.93-1.72*(w-.45)/.55+.05*np.sin(u*13+1.5)*(w-.45));return r*fa*np.cos(u),r*fa*np.sin(u),z
    V,F_,u,w=grid(260,110,fl);p=u/(2*np.pi)*11+.5*(np.floor(w*8)%2);q=w*8;a=p%1-.5;b=q%1-.5;an=np.arctan2(-b,a);t=(.2*(.62+.38*np.cos(5*(an-1.57)))*1.5-np.hypot(a,b))*16 if m=='stern' else (.2-np.hypot(a,b))*14 if m=='punkt' else -((( a*4)**2+(-b*4+.1)**2-1)**3-(a*4)**2*(-b*4+.1)**3)*3
    mesh(V,F_,mix(mix(lin(c),lin(c2),np.clip(t,0,1)*(w>.12)),lin(c2),(w>.95)*1.),F(),solid=.02);b_((0,0,2.8),.13,c2,16);[b_((1.2*math.cos(x),1.2*math.sin(x),.2),.07,c2,10) for x in np.arange(20)*2*np.pi/20 if math.sin(x)<.2]
def form(art,r,c,y=0,d=.05):
    """Flache Filzform um (0,y,0): Herz, Stern, Blume oder Schneeflocke"""
    if art=='herz':herz(0,y,0,r*.92,c,d/r*2.2)
    elif art=='blume':s_([ell((r*.52*math.cos(a),y,r*.52*math.sin(a)),(r*.46,d,r*.46)) for a in np.arange(5)*2*np.pi/5+np.pi/2]+[ell((0,y,0),(r*.5,d,r*.5))],c,.03,.016)
    elif art=='stern':s_([cap((0,y,0),(r*.86*math.cos(a),y,r*.86*math.sin(a)),r*.36,r*.13) for a in np.arange(5)*2*np.pi/5+np.pi/2],c,.03,.016)
    else:s_([cap((-r*.95*math.cos(a),y,-r*.95*math.sin(a)),(r*.95*math.cos(a),y,r*.95*math.sin(a)),r*.13,r*.13) for a in np.arange(3)*np.pi/3+np.pi/2]+[cap((r*.55*math.cos(a),y,r*.55*math.sin(a)),(r*.82*math.cos(a+s*.42),y,r*.82*math.sin(a+s*.42)),r*.1,r*.1) for a in np.arange(6)*np.pi/3+np.pi/2 for s in(-1,1)]+[ell((0,y,0),(r*.27,d,r*.27))],c,.015,.012)
FORM={'herz':'#d9697c','stern':'#e7a93f','blume':'#a583cf','flocke':'#6fa9d3'}
def schloss(art):
    r_([(.13*math.cos(a),.02,.2+.16*math.sin(a)) for a in np.linspace(0,np.pi,16)],.034,GOLD_);form(art,.3,FORM[art],0,.085);v={'stern':-.155,'flocke':-.12}.get(art,-.10);b_((0,v,.02),(.04,.02,.04),'#3a1c22',14);x_((0,v,-.05),(.035,.02,.1),'#3a1c22',.01)
def schluessel(art):
    group('kf',(0,0,.36));form(art,.27,FORM[art],0,.07);group('ks',(0,0,0));r_([(0,0,.2),(0,0,-.1),(0,0,-.36)],.045,'#f0bf4c');b_((0,0,.1),(.08,.075,.045),'#f0bf4c');x_((.1,0,-.3),(.17,.06,.075),'#f0bf4c',.015);x_((.085,0,-.17),(.14,.06,.065),'#f0bf4c',.015);b_((0,0,-.37),.055,'#f0bf4c',14)
if __name__=='__main__':
    wer=sys.argv[1];probe='probe' in sys.argv
    def render(pre,teile,ref=(0,0,0),sch=None,loch=()):
        for t in teile:ebene(f'{pre}{t}',t,(sch or {}).get(t,()),loch,ref=ref)
    if wer=='kaefig':
        fein(1);group('k',(0,0,0));kaefig();render('einhorn_d_kaefig_',('hinten','vorne','tuer'),sch={'hinten':('vorne','tuer')})
        for n,a in(('tuch_0',('#8fa9cf','#f6e3a0','stern')),('tuch_1',('#d98a9c','#fff3e2','herz')),('tuch_2',('#a5bf98','#fff3e2','punkt'))):teil(n);tuch(*a);ebene('einhorn_d_'+n,n,ref=(0,0,0))
        P={'tuer':proj((-.95*math.sin(.62),-.95*math.cos(.62),1)),'tuer2':proj((.95*math.sin(.62),-.95*math.cos(.62),1)),'schloss':proj((0,-1.0,1.0)),'boden':proj((0,-.1,.16)),'o':proj((0,0,0))};json.dump({k:[round(a-b,1) for a,b in zip(v,P['o'])] for k,v in P.items()},open(f'{ROH}/kaefig_gelenke.json','w'))
        for a in FORM:
            for n,f in(('schloss_',schloss),('schluessel_',schluessel)):teil(n+a);group('s',(0,0,0));fein(1);f(a);ebene(f'einhorn_d_{n}{a}',n+a,ref=(0,0,0))
        sys.exit()
    drehung(ROT_);liste=[n for n in EINHOERNER if not os.path.exists(f'{ROH}/{n}_e_kopf_zu.png') or os.environ.get('TEILE')] if wer=='alle' else [] if wer in('schmuck','schmuck2') else [wer]
    TEILE=('schweif','bein0','bein1','bein2','bein3','koerper','kopf_offen','kopf_zu')
    if wer=='schmuck2':N2=('krone','blumenkette','gloeckchen','schal');R2=('decke3','fluegel','sattel');g=group('s',(0,0,0),ROT_,1);fein(1);schmuck2();G.cur=g;einhorn(*EINHOERNER['perle']);render('einhorn_s_',N2,loch=('kopf_offen',));render('einhorn_s_',R2,loch=('koerper',));render('einhorn_l_',N2+R2);liste=[]
    if wer=='schmuck':g=group('s',(0,0,0),ROT_,1);fein(1);schmuck();G.cur=g;einhorn(*EINHOERNER['perle']);render('einhorn_s_',('kranz','kranz2','schleife','schleife2'),loch=('kopf_offen',));render('einhorn_s_',('decke','decke2'),loch=('koerper',));render('einhorn_l_',('kranz','kranz2','schleife','schleife2','decke','decke2'));liste=[]
    nur=os.environ.get('TEILE','').split(',') if os.environ.get('TEILE') else TEILE
    for n in liste:
        for o in list(bpy.data.objects):
            if o.type in('MESH','CURVES','EMPTY'):bpy.data.objects.remove(o)
        g=group(n,(0,0,0),ROT_,1);einhorn(*EINHOERNER[n]);bpy.context.view_layer.update();o=proj((0,0,0));w=lambda v:[round(a-b,1) for a,b in zip(proj(g.matrix_world@mathutils.Vector(v)),o)]
        json.dump({k:w(v) for k,v in dict(hals=(0,-.14,1.12),schweif=(0,.68,.88),bein0=(-.17,-.07,.8),bein1=(.17,-.07,.8),bein2=(-.17,.57,.8),bein3=(.17,.57,.8),ruecken=(0,.26,1.1),maul=(0,-.76,1.34),oben=(0,-.4,1.75)).items()},open(f'{ROH}/einhorn_gelenke.json','w'))
        if probe:ebene(f'{n}_probe',[t for t in TEILE if t!='kopf_zu'],(),ref=(0,0,0));continue
        render(n+'_e_',[t for t in TEILE if t in nur],sch={})
