"""Südsee-Kleidung der Bambus-Boutique. Aufruf: python insel_kleider.py alles | <stueck,stueck> [vorn|seite]
Teile wie in kleider.py, dazu umhang (hinter der Puppe), bast und fransen (schwingen mit), kette, spange, band_l, band_r."""
import sys
from kleider import *
import insel_karte as IK, dinge as D
TUE,KOR,SANDG,PALMG,BAST,PERLE='#5fb9b4','#e8826e','#efd6a0','#7fa863','#e3c27c','#fbf3ea'
GR=(PALMG,'#94bd70','#6f9c5a');BF=(ROSA,CREME,KOR,HONIG,LILA)
def bluete(p,r,c,n=None,m='#f2c14e'):
    """Fünf Blütenblätter flach auf der Oberfläche; n = Richtung nach außen."""
    p=np.array(p,float);n=np.array(n if n is not None else (0,-1,0),float);n/=np.linalg.norm(n);a=np.cross(n,(0,0,1.));a=a/np.linalg.norm(a) if np.linalg.norm(a)>.05 else np.array([1.,0,0]);b=np.cross(a,n)
    for i in range(5):t=i*1.2566+.3;V,F,_=sdf([cap(p+(a*math.cos(t)+b*math.sin(t))*r*.25,p+(a*math.cos(t)+b*math.sin(t))*r*.78,r*.17,r*.33)],.01,r*.13);mesh(V,F,c,FELT())
    ball(p+n*r*.28,r*.27,m,FELT(),10)
def muschel(p,r,c='#f6c6ba',c2=PERLE):
    x,y,z=p
    for i,a in enumerate(np.linspace(-1.05,1.05,7)):V,F,_=sdf([cap((x,y,z),(x+r*math.sin(a),y+.01*abs(i-3),z+r*math.cos(a)),r*.12,r*.2)],.01,r*.12);mesh(V,F,c if i%2 else c2,FELT())
    ball((x,y-r*.1,z),(r*.3,r*.2,r*.2),c,FELT(),10)
def perle(p,r=.024,c=PERLE):ball(p,r,c,GOLD() if c!=PERLE else VINYL(),12)
rund=lambda a,r,z:(r*math.sin(a),-r*math.cos(a),z);aussen=lambda a:(math.sin(a),-math.cos(a),0)
def ring(z,r,n,f,von=0,bis=2*np.pi):[f(rund(a,r,z),i,aussen(a)) for i,a in enumerate(np.linspace(von,bis,n,endpoint=bis-von<6.2))]
def blatt(p,d,l,b,c,o=None):
    """Palmblatt vom Punkt p in Richtung d, mit gezacktem Rand."""
    p=np.array(p,float);d=np.array(d,float);d/=np.linalg.norm(d);u=o;o=np.array([p[0],p[1],0]);o=o/np.linalg.norm(o) if np.linalg.norm(o)>1e-3 and np.linalg.norm(np.cross(d,o))>1e-3 else np.array([0,-.5,.87]);o=np.array(u,float) if u is not None else o;q=np.cross(d,o);q/=np.linalg.norm(q);N=16;t=np.linspace(0,1,N);Q=p+d*l*t[:,None]+o*(.035*np.sin(t*np.pi))[:,None];W=b*np.sin(np.pi*np.clip(t*.9+.08,0,1))**.7*(1-.3*(np.arange(N)%3==2))
    V=np.concatenate([Q+o*.012,Q+q*W[:,None],Q-q*W[:,None]]);mesh(V,[[j,N+j,N+1+j,j+1] for j in range(N-1)]+[[j,j+1,2*N+1+j,2*N+j] for j in range(N-1)],c,FELT(),solid=.012);tube(Q+o*.016,.009,'#5f8a4a',CLOTH(),6)
def bast_(farben,z0=.97,z1=.53,r0=.215,r1=.40,n=54,lagen=2,palm=False):
    teil('bast');lathe([(.05,z0-.02),(r0-.01,z0-.02),((r0+r1)/2-.035,(z0+z1)/2),(r1-.04,z1+.05)],mix(lin(farben[0]),lin('#8a6a3a'),np.array(.25)) if not palm else '#5f8a4a',CLOTH(),U=120,W=30,solid=.01)
    rng=np.random.default_rng(7)
    for lage in range(lagen):
        for i in range(n):
            a=(i+.5*lage)*2*np.pi/n;k=rng.uniform(-.03,.03);R0,R1=r0+.012*lage,r1+.012*lage+rng.uniform(-.012,.02);z=z1+(.06 if lage else 0)+rng.uniform(-.03,.03);c=farben[(i+lage)%len(farben)]
            if palm:blatt(rund(a,R0,z0),np.array(rund(a+k,R1,z))-np.array(rund(a,R0,z0)),math.hypot(R1-R0,z0-z),.062,c)
            else:tube(spl([rund(a,R0,z0),rund(a+k*.4,(R0*1.1+R1)/2,(z0+z)/2+.03),rund(a+k,R1,z)],10),np.linspace(.0145,.012,10),c,CLOTH(),7)
    teil('bund');lathe([(r0-.015,z0-.03),(r0+.022,z0-.01),(r0+.012,z0+.035),(r0-.02,z0+.04)],farben[0] if palm else '#c79a58',CLOTH(),W=12,solid=.012)
def guertel(art,z=.975,r=.245,n=13):
    teil('bund');ring(z,r,n,(lambda p,i,o:bluete(p,.05,BF[i%5],o)) if art=='bluete' else (lambda p,i,o:perle(p,.026,(PERLE,TUE,KOR)[i%3])))
def umhang(c,innen,rand,deko):
    teil('umhang')
    def f(u,w):t=(u/(2*np.pi)-.5)*2;br=.2+.36*w**.8;return t*br*1.02,.16+.13*np.cos(t*1.3)+.05*w+.022*np.sin(t*13)*w,1.235-.93*w+.05*t*t*w
    V,F,u,w=grid(200,90,f,wrap=False);mesh(V,F,(lambda u,w:np.where((w>.9)[:,None],lin(rand),mix(np.tile(lin(c),(len(u),1)),lin(innen),glatt_(w)*.45)))(u,w),CLOTH(),solid=.016)
    for i,t in enumerate(np.linspace(-.92,.92,11)):
        x,y,z=f(np.array((t/2+.5)*2*np.pi),np.array(.94));(bluete((x,y-.03,z),.05,BF[i%5]) if deko=='bluete' else muschel((x,y-.04,z-.02),.055,(KOR,'#f6c6ba')[i%2]) if i%2==0 else perle((x,y-.04,z+.01),.022))
    teil('spange');lathe([(.14,1.265),(.205,1.235),(.225,1.19),(.2,1.18)],c,CLOTH(),U=140,W=16,solid=.014);muschel((0,-.225,1.15),.062) if deko!='bluete' else bluete((0,-.225,1.18),.066,KOR)
    for s in(-1,1):perle((s*.075,-.21,1.195),.022,HONIG)
glatt_=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
def kleid_deko(pat,trim,arm,f,lang_=True):(lang if lang_ else kleid)(pat,trim,arm);teil('kleid');f()
RK=lambda z:float(np.interp(z,[.33,.70,.86,.97],[.47,.35,.26,.185]))*(1+.075*min(1,max(0,(.95-z)*2)))+.012   # Rocksaum außen, über den Falten
def d_muschel():
    ring(.99,.225,11,lambda p,i,o:perle(p,.022));muschel((0,-.245,.95),.07);[muschel(rund(a,RK(.43),.43),.066,(KOR,'#f6c6ba')[i%2]) for i,a in enumerate(np.linspace(-1.15,1.15,7))]
def d_bluete():
    ring(1.0,.222,9,lambda p,i,o:bluete(p,.042,(CREME,HONIG)[i%2],o));[bluete(rund(a,RK(z),z),r,c,aussen(a)) for a,z,r,c in((-.75,.62,.07,ROSA),(-.35,.45,.08,CREME),(.1,.62,.06,KOR),(.45,.42,.085,ROSA),(.85,.6,.07,CREME),(-1.1,.42,.07,HONIG),(1.2,.4,.06,KOR))]
def d_koralle():
    for s in(-1,0,1):
        a0=s*.62;P=lambda da,z:rund(a0+da,RK(z),z);[tube(spl([P(*q) for q in L],14),.017,KOR,CLOTH(),8) for L in([(0,.40),(.02,.55),(-.02,.7)],[(.01,.5),(.1,.58),(.13,.66)],[(0,.55),(-.1,.62),(-.12,.71)])];[perle(P(*q),.024,PERLE) for q in((-.02,.73),(.14,.68),(-.13,.74))]
    ring(.99,.225,13,lambda p,i,o:perle(p,.021,(PERLE,HONIG)[i%2]))
def weste(f,rand,deko):
    hemd('#fffaf0','#fffaf0');teil('rumpf')
    for s in(-1,1):V,F,u,w=grid(40,50,lambda u,w,s=s:((.222-.02*(1-w))*np.sin(s*(.22+.0*w+(u/(2*np.pi))*2.6)),-(.226-.02*(1-w))*np.cos(s*(.22+(u/(2*np.pi))*2.6)),.83+.40*w),wrap=False);mesh(V,F,f(u,w) if callable(f) else f,CLOTH(),solid=.02);tube(np.stack([(.232-.02*(1-t))*np.sin(s*.2) for t in np.linspace(0,1,10)]).reshape(-1,1)*[1,0,0]+np.stack([[0,-(.24-.02*(1-t)),.83+.4*t] for t in np.linspace(0,1,10)]),.016,rand,CLOTH(),8)
    deko()
def w_prinz():[perle((s*.075,-.245,z),.02,HONIG) for s in(-1,1) for z in(1.12,1.02,.92)];bluete((-.125,-.235,1.12),.05,KOR);[tube(spl([(-.07,-.245,z),(0,-.255,z-.02),(.07,-.245,z)],8),.008,HONIG,GOLD(),6) for z in(1.12,1.02,.92)]
def w_koralle():muschel((-.125,-.235,1.08),.05,KOR);muschel((.125,-.235,1.08),.05,KOR);[perle((s*.075,-.245,z),.02) for s in(-1,1) for z in(1.0,.92)]
def palmweste():
    hemd('#fff1d2','#fff1d2');teil('rumpf')
    for reihe,(z,r) in enumerate(((1.0,.225),(1.12,.215),(1.235,.185))):
        for i in range(15):
            a=.34+(i+.5*(reihe%2))*(2*np.pi-.68)/15
            if a<2*np.pi-.3:blatt(rund(a,r,z),np.array(rund(a,r+.05,z-.2))-np.array(rund(a,r,z)),.2,.05,GR[(i+reihe)%3])
    [perle(rund(s*.3,.235,z),.022,KOR) for s in(-1,1) for z in(1.13,1.0,.88)]
def palmhose():
    hose('#a3bd74','#6f9c5a',.42)
    for x,n in((-1,'l'),(1,'r')):
        teil('hose_'+n)
        for z,r,m in((.58,.158,13),(.70,.15,12)):[blatt((x*.158+r*math.sin(a),-r*math.cos(a),z),(.05*math.sin(a),-.05*math.cos(a),-.2),.17,.045,GR[(i+int(z*10))%3]) for i,a in enumerate(np.arange(m)*2*np.pi/m)]
    teil('bund');ring(.95,.24,12,lambda p,i,o:perle(p,.022,(KOR,PERLE)[i%2]))
def prinzhose():
    hose('#f3e2bd',TUE,.24)
    for x,n in((-1,'l'),(1,'r')):teil('hose_'+n);[perle((x*(.16+.148),-.045,z),.019,TUE) for z in(.62,.5,.38)]
    teil('bund');lathe([(.222,.90),(.246,.93),(.24,.985),(.21,.99)],TUE,CLOTH(),W=12,solid=.012);muschel((0,-.262,.915),.055)
def bluetentop():
    hemd('#8ccfc8','#8ccfc8');teil('rumpf')
    for z,r,m,o in((1.12,.215,13,0),(1.0,.222,13,.24)):[bluete(rund(a+o,r,z),.055,BF[(i+int(o*5))%5],aussen(a+o)) for i,a in enumerate(np.arange(m)*2*np.pi/m)]
def muscheltop():
    hemd('#f6d9c4','#f3b9a6');teil('rumpf');[muschel((s*.085,-.232,1.03),.08,(KOR,'#f3a996')[s>0]) for s in(-1,1)];ring(.93,.225,13,lambda p,i,o:perle(p,.02))
def kette(art):
    teil('kette');n=15 if art=='bluete' else 17
    for i in range(n):
        t=(i/(n-1)-.5)*2;a=t*2.2;tief=max(0,math.cos(a/1.4));p=(.195*math.sin(a)*(1+.1*tief),-.12*math.cos(a)-.135*tief,1.235-.19*tief**1.5);o=(math.sin(a)*.6,-1,.25)
        if art=='bluete':bluete(p,.062,BF[i%5],o)
        elif abs(t)<.02:muschel((p[0],p[1]-.02,p[2]-.06),.072,KOR)
        elif abs(i-n//2) in(2,4):muschel((p[0],p[1]-.015,p[2]-.03),.045)
        else:perle(p,.025,(PERLE,TUE,PERLE,KOR)[i%4])
def baender(art,sicht):
    el,ha=((.375,-.04,.97),(.47,-.13,.77)) if sicht=='vorn' else ((.25,.02,.92),(.255,-.05,.71))
    for s,n in((-1,'l'),(1,'r')):
        teil('band_'+n);E_,H=np.array(el)*[s,1,1],np.array(ha)*[s,1,1];f=(H-E_)/np.linalg.norm(H-E_);q=np.cross(f,(0,1,0));q/=np.linalg.norm(q);b=np.cross(f,q);m=E_+(H-E_)*.62
        for i,a in enumerate(np.arange(8)*2*np.pi/8):
            o=q*math.cos(a)+b*math.sin(a);p=m+o*.077;bluete(p,.046,BF[i%5],o) if art=='bluete' else perle(p,.026,(PERLE,TUE,KOR)[i%3])
        if art!='bluete':[perle(m-f*.05+(q*math.cos(a)+b*math.sin(a))*.08,.021,HONIG) for a in np.arange(9)*2*np.pi/9]
def sandale(c,deko):
    for s,n in((-1,'l'),(1,'r')):
        teil('schuh_'+n);x=s*.163;V,F,_=sdf([cap((x,-.16,.02),(x,.05,.02),.095,.088)],.01,.01);V[:,2]=.02+(V[:,2]-.02)*.3;mesh(V,F,'#d9ae6c',CLOTH());V,F,_=sdf([ell((x,-.09,.07),(.078,.13,.06)),ell((x,.02,.085),(.075,.085,.08))],.05,.008);mesh(V,F,'#f7d9c4',VINYL())
        for y in(-.13,-.04):a=np.linspace(-.15,np.pi+.15,20);tube(np.stack([x+.092*np.cos(a),0*a+y,.035+.098*np.sin(a)],-1),.018,c,CLOTH(),8)
        a=np.linspace(0,2*np.pi,24);tube(np.stack([x+.09*np.cos(a),.02+.09*np.sin(a),0*a+.165],-1),.016,c,CLOTH(),8);bluete((x,-.16,.14),.06,deko,(0,-1,.7)) if deko!='muschel' else muschel((x,-.185,.105),.055,KOR)
def muschelschuh():
    schuh(TUE);[(teil('schuh_'+n),muschel((s*.165,-.225,.105),.055,'#f6c6ba')) for s,n in((-1,'l'),(1,'r'))]
def kopfschmuck(art):
    teil('hut');e=bpy.data.objects.new('kipp',None);bpy.context.collection.objects.link(e);e.parent=G.cur;alt=G.cur;e.location=(0,.05,HZ+.27);e.rotation_euler=(-.2,0,0);G.cur=e
    a=np.linspace(0,2*np.pi,60);reif=lambda c,r=.035,z=.05:tube(np.stack([.49*np.cos(a),.46*np.sin(a),0*a+z],-1),r,c,CLOTH());O=lambda q,z,k=1:(.5*k*math.sin(q),-.47*k*math.cos(q),z);vorn=lambda n,w=1.5:np.linspace(-w,w,n)
    if art=='muschel':
        reif(HONIG,.04);reif('#f6d489',.028,.11)
        for i,q in enumerate(vorn(7,1.45)):k=1-abs(i-3)/5;muschel(O(q,.12),.13+.10*k,(KOR,'#f3a996')[i%2])
        [perle(O(q,.06,1.05),.035) for q in vorn(10,1.5)]
    if art=='perlen':
        reif(PERLE,.035)
        for i,q in enumerate(vorn(9,1.5)):h=.17+.17*(1-abs(i-4)/4);p=np.array(O(q,.08));tube([p,p+[0,0,h*.5],p+[0,0,h]],.018,HONIG,GOLD(),8);perle(p+[0,0,h+.03],.052,(PERLE,TUE)[i%2])
        [perle(O(q,.06,1.05),.032,(PERLE,'#f4dbe2')[i%2]) for i,q in enumerate(vorn(15,1.55))]
    if art=='korallen':
        reif(KOR,.04)
        for i,q in enumerate(vorn(5,1.25)):
            h=.36-.07*abs(i-2);p=np.array(O(q,.08));tube(spl([p,p+[.01,0,h*.5],p+[-.01,0,h]],10),np.linspace(.04,.024,10),KOR,FELT(),8)
            for s,z in((-1,.45),(1,.6)):tube(spl([p+[0,0,h*z],p+[s*.07,0,h*z+.05],p+[s*.09,0,h*z+.13]],8),np.linspace(.028,.018,8),KOR,FELT(),8);perle(p+[s*.09,0,h*z+.15],.03)
            perle(p+[-.01,0,h+.03],.04)
        [perle(O(q,.06,1.05),.032,(PERLE,HONIG)[i%2]) for i,q in enumerate(vorn(11,1.45))]
    if art=='blueten':
        reif('#8fb573')
        for i,q in enumerate(vorn(7,1.4)):k=1-abs(i-3)/4;bluete(O(q,.10+.11*k,1.02),.10+.055*k,(ROSA,CREME,KOR,HONIG)[i%4],(math.sin(q),-math.cos(q),.1))
        [bluete(O(q,.05,1.03),.07,(CREME,LILA)[i%2],(math.sin(q),-math.cos(q),0)) for i,q in enumerate(np.linspace(1.75,4.53,8))];[perle(O(q,.30-.05*abs(q),1.0),.03) for q in(-.62,-.2,.2,.62)]
    if art=='hibiskus':
        reif('#8fb573');[blatt(O(q,.06,1.0),(math.cos(q)*.9*(1 if i%2 else -1),math.sin(q)*.9*(1 if i%2 else -1),.45),.2,.06,GR[i%3]) for i,q in enumerate(np.arange(12)*np.pi/6+.2)];[bluete(O(q,.07,1.05),.115,(KOR,'#f3a08e')[i%2],(math.sin(q),-math.cos(q),.1)) for i,q in enumerate(np.arange(9)*2*np.pi/9)]
    if art=='palmkranz':
        reif('#6f9c5a');[blatt(O(q,.05,1.0),(math.sin(q)*.35,-math.cos(q)*.2,1),.34-.05*abs(((q+np.pi)%(2*np.pi))-np.pi)/1.6,.075,GR[i%3]) for i,q in enumerate(np.arange(17)*2*np.pi/17)];[perle(O(q,.06,1.06),.036,(KOR,HONIG)[i%2]) for i,q in enumerate(np.arange(16)*np.pi/8)]
    if art=='prinz':
        lathe([(.47,.0),(.485,.05),(.485,.15),(.465,.16)],TUE,CLOTH(),U=160,W=20,solid=.03);[blatt(O(q,.13,.98),(math.sin(q)*.3,0,1),.22+.12*(1-abs(q)),.07,GR[i%3]) for i,q in enumerate(vorn(5,.8))];muschel(O(0,.08,1.1),.12,KOR);[perle(O(q,.08,1.08),.03,HONIG) for q in(-1.2,-.9,-.6,.6,.9,1.2)]
    G.cur=alt
STUECKE={
 # Prinzessinnen- und Prinzenstil
 'kleid_muschel':lambda:kleid_deko(saum('#f3a996','#f7dcc0',.62),PERLE,'#f3a996',d_muschel),'kleid_suedsee':lambda:kleid_deko(saum('#6cc0bb','#3f9da3',.6),CREME,'#8ccfc8',d_bluete),'kleid_koralle':lambda:kleid_deko(saum('#fdf3e4','#f6d9b8',.7),HONIG,'#fdf3e4',d_koralle),
 'oben_prinz':lambda:weste(TUE,HONIG,w_prinz),'oben_koralle':lambda:weste(KOR,PERLE,w_koralle),'unten_prinz':prinzhose,
 'umhang_meer':lambda:umhang(TUE,'#3f9da3',PERLE,'muschel'),'umhang_bluete':lambda:umhang(KOR,'#d56f5d',HONIG,'bluete'),'schuhe_muschel':muschelschuh,
 # Palmen und Bast
 'unten_bast':lambda:(bast_(('#e3c27c','#eed59c','#d6b066')),guertel('bluete')),'unten_palmrock':lambda:(bast_(GR,n=17,palm=True,z1=.55),guertel('perle')),'unten_bastbunt':lambda:(bast_(('#e8826e','#f2c879','#5fb9b4','#efa3ae')),guertel('perle')),
 'unten_palmhose':palmhose,'oben_blueten':bluetentop,'oben_muschel':muscheltop,'oben_palmweste':palmweste,
 'kette_blumen':lambda:kette('bluete'),'kette_muschel':lambda:kette('muschel'),'arm_blumen':lambda:baender('bluete',SICHT),'arm_perlen':lambda:baender('perle',SICHT),'schuhe_sandale':lambda:sandale('#c79a58','muschel'),'schuhe_sandblume':lambda:sandale(PALMG,ROSA),
 # Kronen und Kränze
 'hut_muschel':lambda:kopfschmuck('muschel'),'hut_perlen':lambda:kopfschmuck('perlen'),'hut_korallen':lambda:kopfschmuck('korallen'),'hut_blueten':lambda:kopfschmuck('blueten'),'hut_hibiskus':lambda:kopfschmuck('hibiskus'),'hut_palmkranz':lambda:kopfschmuck('palmkranz'),'hut_prinz':lambda:kopfschmuck('prinz')}
if __name__=='__main__':
    for SICHT in sys.argv[2:] or('vorn','seite'):
        for n,f in STUECKE.items():
            if sys.argv[1]!='alles' and n not in sys.argv[1].split(','):continue
            for o in objs():bpy.data.objects.remove(o)
            rot=0 if SICHT=='vorn' else .78;drehung(rot);group(n,(0,0,0),rot,1.15);G.on=False;teil('KOPF');ball((0,0,HZ),(.33,.33,.36),'#ffffff',FELT(),30);teil('LEIB');lathe([(.01,1.26),(.17,1.24),(.195,1.1),(.2,.7)],'#ffffff',FELT(),solid=.004);G.on=True;f();t=sorted({o['teil'] for o in objs()}-{'KOPF','LEIB'})
            for k in t:ebene(f'k_{n}_{SICHT}_{k}',k,[] if k in('hut','umhang') else ['KOPF'],['KOPF'] if k=='hut' else ['LEIB'] if k in('bund','bast','spange','kette') else [],ref=(0,0,0))
