"""Kleidung in Teilen, passt allen Puppen. Aufruf: python kleider.py alles | <stueck,stueck>
Neue Stücke hier eintragen und in filzwelt/daten/kleidung.js aufnehmen."""
from gemein import *
CREME,ROSA,SALBEI,HONIG,BLAU,ROT,LILA='#fff4e6','#efa3ae','#a9c3a0','#f2c879','#a9c6d6','#d9697c','#c9b3e0'
KZ=lambda v:np.asarray(v)
def karo(u,w):
    a=.5+.5*np.sign(np.sin(u*14));b=.5+.5*np.sign(np.sin(w*44));return mix(mix(lin('#a9c3a0'),lin('#7fa384'),a*.6+b*.6),lin('#fff3dc'),((np.abs(np.sin(u*7))<.06)|(np.abs(np.sin(w*22))<.1))*.7)
def bunt(u,w):
    c=np.array([lin(q) for q in(ROT,'#e8a05a','#f2d06a','#9cc08a','#8fb8d4',LILA)]);return c[np.clip(((w-.0)*9).astype(int)%6,0,5)]
def kleid(pat,trim,arm):
    teil('kleid');dress(0,pat,trim);teil('aermel');[puff((x*.215,0,1.17),.11,arm) for x in(-1,1)]
def hemd(f,arm,herz=False):
    teil('rumpf');lathe([(.11,1.28),(.185,1.24),(.205,1.1),(.21,.8)],f,CLOTH(),U=120,W=160,solid=.008)
    if herz:V,F,_=sdf([cap((q*.032,-.215,1.09),(0,-.215,1.0),.04,.006) for q in(-1,1)],.01,.006);mesh(V,F,ROT,CLOTH())
    teil('aermel');[puff((x*.215,0,1.16),.105,arm) for x in(-1,1)]
def fv(b,V):return b(np.arctan2(V[:,1],V[:,0]-np.sign(V[:,0])*.14*(V[:,2]<.72))+np.pi,V[:,2]*1.0) if callable(b) else b
def hose(b,saum,lang=.47,latz=False):
    teil('bund');V,F,_=sdf([ell((0,0,.80),(.232,.21,.19))],.05,.009);mesh(V,F,fv(b,V),CLOTH())
    for x,n in((-1,'l'),(1,'r')):
        teil('hose_'+n);V,F,_=sdf([ell((x*.10,0,.78),(.15,.19,.13)),cap((x*.145,0,.74),(x*.16,0,lang),.15,.142 if lang>.4 else .118)],.05,.009);V=V.copy();V[:,2]=np.maximum(V[:,2],lang-.03);mesh(V,F,fv(b,V),CLOTH());r=.155 if lang>.4 else .13
        lathe([(r-.005,lang-.04),(r+.005,lang-.02),(r+.005,lang+.02),(r-.005,lang+.04)],saum,CLOTH(),(x*.16,0,0),W=12,solid=.008)
    teil('bund')
    if latz:
        V,F,u,w=grid(40,30,lambda u,w:(.215*np.sin((u/6.283-.5)*1.5),-.222*np.cos((u/6.283-.5)*1.5),.9+.2*w),wrap=False);mesh(V,F,b,CLOTH(),solid=.014);box((0,-.232,1.0),(.13,.016,.09),saum,CLOTH(),.006)
        for x in(-1,1):tube(spl([(x*.125,-.225,1.09),(x*.14,-.17,1.225),(x*.13,0,1.285),(x*.1,.17,1.2)],24),.022,b,CLOTH());ball((x*.125,-.242,1.075),(.024,.012,.024),'#f2c14e',GOLD(),16)
    else:lathe([(.2,.99),(.232,.95),(.225,.9)],saum,CLOTH(),W=10,solid=.01);ball((0,-.232,.945),(.025,.012,.025),'#f2c14e',GOLD(),14)
def rock(c=LILA,s=CREME,k=HONIG):
    teil('bund');lathe([(.2,1.0),(.21,.96),(.30,.8),(.40,.60),(.42,.55)],lambda u,w:mix(mix(np.tile(lin(c),(len(u),1)),lin(s),((np.abs(w-.8)<.05))*1.),lin(k),(np.abs(w-.93)<.05)*1.),CLOTH(),U=420,W=120,solid=.01,fn=lambda u,w:1+np.clip(w*1.3-.2,0,1)*.08*np.sin(u*14))
def schuh(c,art='schuh',socke='#fffaf2'):
    for s,n in((-1,'l'),(1,'r')):
        teil('schuh_'+n)
        if art!='stiefel':lathe([(.082,.10),(.084,.17),(.092,.225),(.105,.235),(.108,.255),(.095,.262)],socke,CLOTH(),(s*.16,.008,0),solid=.006)
        k=.9 if art=='socke' else 1;V,F,_=sdf([ell((s*.165,-.09*k,.075),(.1*k,.15*k,.082*k)),ell((s*.16,.02,.085),(.088,.095,.085))],.05,.008);mesh(V,F,c,SHOE())
        if art=='schuh':a=np.linspace(-.2,np.pi+.2,24);tube(np.stack([s*.163+.093*np.cos(a),np.full(24,-.055),.09+.078*np.sin(a)],-1),.014,c,SHOE())
        if art=='stiefel':lathe([(.1,.1),(.105,.25),(.118,.38),(.124,.40),(.11,.405)],c,CLOTH(),(s*.158,.008,0),solid=.012);lathe([(.122,.35),(.13,.37),(.13,.40),(.122,.42)],ROT,CLOTH(),(s*.158,.008,0),W=10,solid=.01)
        if art!='socke':V,F,_=sdf([cap((s*.165,-.16,.012),(s*.16,.05,.012),.09,.085)],.01,.01);V[:,2]=.012+(V[:,2]-.012)*.18;mesh(V,F,'#fff6ea',PAINT())
def huete(art):
    teil('hut');e=bpy.data.objects.new('kipp',None);bpy.context.collection.objects.link(e);e.parent=G.cur;alt=G.cur;e.location=(0,.05,HZ+.27);e.rotation_euler=(-.2,0,0);G.cur=e
    if art=='stroh':
        lathe([(.70,-.03),(.66,.0),(.47,.03),(.455,.1),(.40,.27),(.25,.38),(.01,.42)],'#e8c98c',CLOTH(),U=180,W=90,solid=.012,fn=lambda u,w:1+.012*np.sin(u*30)*(w<.3));lathe([(.475,.04),(.465,.12)],ROSA,CLOTH(),solid=.02)
        for q in range(5):a=q*1.2566;ball((.25+.06*math.cos(a),-.42,.1+.06*math.sin(a)),(.048,.03,.048),CREME,FELT(),12)
        ball((.25,-.445,.1),.035,'#f2c14e',FELT(),12)
    if art=='krone':
        U=160;V,F,u,w=grid(U,24,lambda u,w:((.34+.05*w)*np.cos(u),(.34+.05*w)*np.sin(u),.1+w*(.17+.13*np.abs(np.cos(u*3.5))**.8)));mesh(V,F,'#f0c552',GOLD(),solid=.035);lathe([(.35,.08),(.365,.11),(.35,.15)],CREME,CLOTH(),solid=.03)
        for i in range(7):a=i*2*np.pi/7;ball((.40*math.cos(a),.40*math.sin(a),.43),.045,(ROT,BLAU,LILA)[i%3],GOLD(),12)
        [ball((.39*math.sin(a),-.39*math.cos(a),.21),.04,c,GOLD(),12) for a,c in((-.5,BLAU),(0,ROT),(.5,SALBEI))]
    if art=='muetze':
        lathe([(.50,-.10),(.525,-.05),(.525,.07),(.49,.09)],'#e58a90',CLOTH(),U=200,W=24,solid=.02,fn=lambda u,w:1+.012*np.sin(u*40));lathe([(.495,.05),(.47,.2),(.37,.36),(.2,.46),(.01,.49)],lambda u,w:mix(lin(ROT),lin('#c4505f'),np.sin(u*20)*.5+.2),CLOTH(),U=200,W=60,solid=.012);ball((0,0,.58),.14,CREME,FELT(),24)
    if art=='ohren':
        a=np.linspace(.12,np.pi-.12,40);tube(np.stack([.50*np.cos(a),0*a-.04,-.02+.40*np.sin(a)],-1),.03,'#6b5a66',CLOTH())
        for x in(-1,1):V,F,_=sdf([cap((x*.27,-.04,.32),(x*.36,-.04,.55),.12,.025)],.03,.01);mesh(V,F,'#6b5a66',FELT());V,F,_=sdf([cap((x*.275,-.13,.35),(x*.345,-.08,.50),.065,.015)],.02,.008);mesh(V,F,ROSA,FELT())
    if art=='kranz':
        a=np.linspace(0,2*np.pi,60);tube(np.stack([.49*np.cos(a),.46*np.sin(a),0*a+.05],-1),.035,'#8fb573',CLOTH())
        for i in range(12):
            q=i*np.pi/6+.26;p=np.array([.50*math.cos(q),.48*math.sin(q),.08]);c=(ROSA,CREME,LILA,HONIG)[i%4]
            for j in range(5):t=j*1.2566;ball(p+[.055*math.cos(t)*abs(math.sin(q))+.02*math.cos(q),-.04*(math.sin(q)<0)+.055*math.cos(t)*abs(math.cos(q))*.6,.055*math.sin(t)],.042,c,FELT(),10)
            ball(p+np.array([.04*math.cos(q),.05*math.sin(q),0]),.032,'#f2c14e' if c!=HONIG else ROT,FELT(),10)
    if art=='zauber':
        lathe([(.66,-.02),(.62,.01),(.44,.04),(.42,.1),(.3,.4),(.16,.7),(.01,.95)],'#6f62a0',CLOTH(),U=160,W=90,solid=.012);lathe([(.445,.05),(.415,.15)],HONIG,CLOTH(),solid=.025);[star((x,-.445+z*.55,z),.075,.03,HONIG,GOLD()) for x,z in((-.13,.28),(.14,.36),(-.02,.55))]
    G.cur=alt
def haar(art,c=BLAU):
    teil('hut')
    if art=='schleife':
        M=np.array([.0,-.12,HZ+.49])
        for q in(-1,1):V,F,_=sdf([cap(M,M+[q*.2,-.02,.1],.04,.1),cap(M,M+[q*.2,-.02,-.02],.04,.08)],.05,.01);mesh(V,F,c,CLOTH())
        ball(M+[0,-.07,.02],.06,CREME,CLOTH())
    C=np.array([.27,-.34,HZ+.36])
    if art=='blume':
        for q in range(5):a=q*1.2566;ball(C+[.06*math.cos(a),0,.06*math.sin(a)],(.05,.025,.05),CREME,FELT(),14)
        ball(C+[0,-.022,0],.034,'#f2c14e',FELT(),14)
    if art=='stern':star(C,.12,.045,'#ffce54',GOLD(),rot=.2);star(C+[-.17,-.03,.06],.07,.03,ROSA,GOLD(),rot=-.2)
# --- Muster ---
def streif(a,b,f=40,g=.1):return lambda u,w:mix(lin(a),lin(b),(np.sin(w*f)+g)*6)
def laengs(a,b,n=16):return lambda u,w:mix(lin(a),lin(b),np.sin(u*n)*6)
def karos(a,b,c,nu=9,nw=26):return lambda u,w:mix(mix(lin(a),lin(b),.5*(np.sin(u*nu)>0)+.5*(np.sin(w*nw)>0)),lin(c),((np.abs(np.sin(u*nu/2+.8))<.05)|(np.abs(np.sin(w*nw/2+.8))<.08))*.7)
def blueten(base,blatt,mitte,nu=13,nw=8,r=.3):
    def f(u,w):
        a=u/(2*np.pi)*nu;b=w*nw;a=a+.5*(np.floor(b)%2);x,y=a%1-.5,b%1-.5;d=np.hypot(x,y);k=mix(lin(base),lin(blatt),(r*(.72+.28*np.cos(5*np.arctan2(y,x)))-d)*16);return mix(k,lin(mitte),(r*.33-d)*20)
    return f
def saum(oben,unten,ab=.72):return lambda u,w:mix(lin(oben),lin(unten),(w-ab-.03*np.sin(u*15))*30)
def stufen(farben,trim,arm):
    kleid(lambda u,w:np.tile(lin(farben[0]),(len(u),1)),trim,arm);teil('kleid')
    for i,(z,r) in enumerate(((.84,.285),(.72,.365),(.60,.43))):lathe([(r-.05,z+.09),(r,z+.02),(r+.035,z-.06)],farben[i%len(farben)],CLOTH(),U=420,W=30,solid=.01,fn=lambda u,w,i=i:1+w*.07*np.sin(u*(17+3*i)+i))
def lang(pat,trim,arm,pelz=False):
    teil('kleid');dress(0,pat,trim,.33,.47);teil('aermel');[puff((x*.215,0,1.17),.11,arm) for x in(-1,1)]
    if pelz:
        teil('kleid')
        for i in range(34):a=i*2*np.pi/34;ball((.49*math.cos(a),.49*math.sin(a),.31),.055,CREME,FELT(),12)
        for i in range(18):a=i*2*np.pi/18;ball((.2*math.cos(a),.2*math.sin(a),1.235),.045,CREME,FELT(),10)
def bild(art,z=1.06):
    teil('rumpf');y=-.222
    if art=='katze':
        ball((0,y,z),(.075,.02,.065),'#6b5a66',FELT(),20)
        for q in(-1,1):V,F,_=sdf([cap((q*.045,y,z+.045),(q*.058,y,z+.09),.026,.008)],.01,.006);mesh(V,F,'#6b5a66',FELT());ball((q*.028,y-.02,z+.012),.011,'#fff4e6',GOLD(),10)
        ball((0,y-.022,z-.012),(.013,.008,.01),ROSA,FELT(),10)
    if art=='stern':star((0,y-.004,z),.09,.03,'#ffce54',GOLD(),rot=.1)
    if art=='blume':
        for q in range(6):a=q*1.0472;ball((.052*math.cos(a),y,z+.052*math.sin(a)),(.036,.016,.036),CREME,FELT(),12)
        ball((0,y-.014,z),.028,HONIG,FELT(),12)
    if art=='erdbeere':
        V,F,_=sdf([cap((0,y,z+.025),(0,y,z-.05),.062,.022)],.01,.006);mesh(V,F,ROT,FELT());[ball((q*.03,y-.055+abs(q)*.012,z+.02-.03*(i%2)),(.007,.006,.01),CREME,FELT(),8) for i,q in enumerate((-1,0,1))]
        [ball((.03*q,y-.02,z+.082),(.026,.014,.014),'#7fa36a',FELT(),10) for q in(-1,0,1)]
def hemdbild(f,arm,art):hemd(f,arm);bild(art)
def jacke(f,arm,rand):
    hemd(f,arm);teil('rumpf');box((0,-.214,1.02),(.018,.012,.40),rand,CLOTH(),.005);[ball((.035,-.222,z),(.02,.012,.02),HONIG,GOLD(),12) for z in(1.15,1.04,.93)]
    lathe([(.12,1.27),(.17,1.275),(.2,1.235)],rand,CLOTH(),U=120,W=14,solid=.012)
def hase(c):
    schuh(c,'socke')
    for s,n in((-1,'l'),(1,'r')):
        teil('schuh_'+n);x=s*.165
        for q in(-1,1):V,F,_=sdf([cap((x+q*.035,-.14,.13),(x+q*.05,-.10,.235),.03,.022)],.01,.006);mesh(V,F,c,FELT());ball((x+q*.03,-.222,.095),.011,'#5b4640',GOLD(),8)
        ball((x,-.235,.072),(.016,.01,.012),ROSA,FELT(),10)
def ballerina(c,d):
    schuh(c);[(teil('schuh_'+n),ball((s*.165,-.215,.115),(.03,.02,.03),d,GOLD(),12),[ball((s*.165+q*.045,-.205,.12),(.036,.018,.026),d,CLOTH(),12) for q in(-1,1)]) for s,n in((-1,'l'),(1,'r'))]
def turnschuh(c,d):
    schuh(c,'turn');[(teil('schuh_'+n),[tube(np.array([[s*.165-.05,-.17+q*.045,.135+q*.018],[s*.165,-.185+q*.045,.15+q*.018],[s*.165+.05,-.17+q*.045,.135+q*.018]]),.011,d,CLOTH()) for q in(0,1)]) for s,n in((-1,'l'),(1,'r'))]
def kopfputz(art):
    teil('hut');e=bpy.data.objects.new('kipp',None);bpy.context.collection.objects.link(e);e.parent=G.cur;alt=G.cur;e.location=(0,.05,HZ+.27);e.rotation_euler=(-.2,0,0);G.cur=e
    def reif(c):a=np.linspace(.12,np.pi-.12,40);tube(np.stack([.50*np.cos(a),0*a-.04,-.02+.40*np.sin(a)],-1),.03,c,CLOTH())
    if art=='hase':
        reif(CREME)
        for x in(-1,1):V,F,_=sdf([cap((x*.17,-.04,.38),(x*.24,-.02,.78),.085,.06)],.03,.01);mesh(V,F,CREME,FELT());V,F,_=sdf([cap((x*.175,-.115,.42),(x*.235,-.08,.75),.04,.028)],.02,.008);mesh(V,F,ROSA,FELT())
    if art=='baer':
        reif('#a9764a')
        for x in(-1,1):ball((x*.3,-.04,.40),(.14,.08,.14),'#a9764a',FELT(),24);ball((x*.3,-.105,.40),(.075,.035,.075),'#f0cfa6',FELT(),18)
    if art=='einhorn':
        reif(LILA);lathe([(.095,.36),(.06,.55),(.012,.76)],lambda u,w:mix(lin('#ffe9b0'),lin('#f0c04c'),np.sin(u+w*34)*3),GOLD(),(0,-.08,0),U=80,W=90,solid=.01)
        for i,c in enumerate((ROSA,CREME,BLAU,HONIG,ROSA)):x=(i-2)*.13;ball((x,-.13,.375-abs(i-2)*.03),(.06,.05,.06),c,FELT(),14)
    if art=='schirm':
        lathe([(.50,-.09),(.52,-.03),(.50,.1),(.42,.27),(.26,.40),(.01,.45)],laengs('#7fa6c6','#fff4e6',5),CLOTH(),U=300,W=70,solid=.012);V,F,_=sdf([ell((0,-.50,-.05),(.33,.24,.04))],.02,.01);mesh(V,F,ROT,CLOTH());ball((0,0,.46),.045,ROT,FELT(),14)
    if art=='koch':
        lathe([(.44,-.03),(.45,.02),(.45,.2)],'#fffaf0',CLOTH(),U=160,W=24,solid=.02);V,F,_=sdf([ell((.24*math.cos(a),.24*math.sin(a),.36),(.25,.25,.2)) for a in np.arange(7)*2*np.pi/7]+[ell((0,0,.42),(.33,.33,.2))],.05,.014);mesh(V,F,'#fffaf0',CLOTH())
    if art=='pirat':
        lathe([(.47,-.04),(.47,.12),(.36,.3),(.01,.38)],'#5d6f95',CLOTH(),U=160,W=60,solid=.012);V,F,_=sdf([ell((0,-.46,.13),(.50,.05,.2))],.04,.012);mesh(V,F,'#5d6f95',CLOTH());tube(np.stack([.5*np.cos(np.linspace(.0,np.pi,40)),0*np.linspace(0,1,40)-.49,.13+.2*np.sin(np.linspace(0,np.pi,40))],-1),.022,HONIG,CLOTH());star((0,-.525,.14),.10,.04,'#ffce54',GOLD())
    if art=='regen':
        lathe([(.70,-.12),(.62,-.05),(.49,.02),(.46,.12),(.38,.29),(.22,.39),(.01,.42)],'#f4cd5c',CLOTH(),U=160,W=80,solid=.014);lathe([(.485,.03),(.475,.1)],'#e5a93c',CLOTH(),solid=.016)
    if art=='baske':
        V,F,_=sdf([ell((.06,0,.16),(.56,.52,.17))],.05,.012);mesh(V,F,LILA,FELT());lathe([(.47,-.05),(.48,.03)],'#a98bc9',CLOTH(),solid=.02);ball((.06,0,.35),(.03,.03,.05),'#a98bc9',FELT(),12);[ball((-.3+.05*math.cos(a),-.47,.12+.05*math.sin(a)),(.036,.02,.036),CREME,FELT(),10) for a in np.arange(5)*1.2566];ball((-.3,-.49,.12),.026,HONIG,FELT(),10)
    if art=='erdbeer':
        lathe([(.51,-.09),(.52,-.02),(.49,.12),(.38,.32),(.2,.44),(.01,.5)],dots(ROT,'#fff0c8',18,8,.17),CLOTH(),U=300,W=100,solid=.012)
        for i in range(7):a=i*2*np.pi/7;V,F,_=sdf([cap((.05*math.cos(a),.05*math.sin(a),.50),(.25*math.cos(a),.25*math.sin(a),.40),.05,.02)],.01,.008);mesh(V,F,'#8fb573',FELT())
        V,F,_=sdf([cap((0,0,.5),(.03,0,.62),.03,.024)],.01,.008);mesh(V,F,'#7a9b60',FELT())
    G.cur=alt
def schulhut(art):
    """Kopfbedeckungen aus der Filzschule (gegen Scheine)"""
    teil('hut');e=bpy.data.objects.new('kipp',None);bpy.context.collection.objects.link(e);e.parent=G.cur;alt=G.cur;e.location=(0,.05,HZ+.27);e.rotation_euler=(-.2,0,0);G.cur=e
    def kappe(c,h=.45,r=.505):lathe([(r-.005,-.07),(r,.05),(r*.86,.26),(r*.42,.41),(.01,h)],c,FELT(),U=160,W=60,solid=.012);lathe([(r+.012,-.08),(r+.012,-.01)],c if isinstance(c,str) else CREME,FELT(),solid=.02)
    def auge_(x,y,z,r=.05):ball((x,y,z),r,'#120c10',GLASS(),16)
    if art=='schule':
        lathe([(.485,-.05),(.49,.1),(.42,.2)],'#5d6f95',CLOTH(),U=120,solid=.014);box((0,0,.27),(1.02,1.02,.07),'#5d6f95',FELT(),.03,(0,0,.785));ball((0,0,.33),(.07,.07,.04),HONIG,FELT(),12);tube(spl([(0,0,.34),(.3,-.28,.32),(.5,-.38,.22),(.52,-.4,.02)],24),.017,HONIG,FELT());V,F,_=sdf([cap((.52,-.4,.02),(.53,-.41,-.14),.03,.06)],.01,.01);mesh(V,F,HONIG,FELT())
    if art=='frosch':
        kappe('#8fbf7a')
        for x in(-1,1):ball((x*.23,-.2,.42),(.15,.14,.15),'#8fbf7a',FELT(),22);ball((x*.23,-.30,.44),(.09,.06,.09),'#ffffff',FELT(),16);auge_(x*.23,-.355,.44,.045)
        a=np.linspace(-1,1,20);tube(np.stack([a*.2,-.5+.06*a**2,.1+.05*a**2],-1),.014,'#5d8a4c',FELT(),8);[ball((x*.3,-.42,.13),(.05,.03,.04),ROSA,FELT(),10) for x in(-1,1)]
    if art=='kaefer':
        kappe(lambda u,w:mix(np.tile(lin(ROT),(len(u),1)),lin('#4a4148'),(.24-np.hypot((u/(2*np.pi)*7+.5*(np.floor(w*3)%2))%1-.5,((w*3)%1-.5)*.75))*30*(w<.92)))
        for x in(-1,1):tube(spl([(x*.1,0,.42),(x*.16,-.04,.6),(x*.27,-.06,.7)],12),.016,'#4a4148',FELT(),8);ball((x*.27,-.06,.72),.05,'#4a4148',FELT(),12)
    if art=='biene':
        kappe(lambda u,w:mix(np.tile(lin('#f4cd5c'),(len(u),1)),lin('#5a4640'),(np.sin(w*22)-.1)*8))
        for x in(-1,1):tube(spl([(x*.1,0,.42),(x*.15,-.04,.6),(x*.24,-.06,.72)],12),.016,'#5a4640',FELT(),8);ball((x*.24,-.06,.74),.05,HONIG,FELT(),12)
    if art=='fuchs':
        kappe('#e79a5a')
        for x in(-1,1):V,F,_=sdf([cap((x*.27,-.03,.3),(x*.34,-.02,.58),.13,.02)],.02,.011);mesh(V,F,'#e79a5a',FELT());V,F,_=sdf([cap((x*.27,-.13,.31),(x*.33,-.06,.5),.07,.012)],.01,.009);mesh(V,F,CREME,FELT())
        auge_(-.15,-.475,.14,.03);auge_(.15,-.475,.14,.03);ball((0,-.53,.05),(.05,.035,.035),'#4a4148',FELT(),12)
    if art=='drache':
        kappe('#a48fd0')
        for i,(y,z) in enumerate(((-.36,.24),(-.18,.39),(.04,.44),(.25,.36))):V,F,_=sdf([cap((0,y,z),(0,y+.03,z+.18),.09,.012)],.01,.011);mesh(V,F,HONIG,FELT())
        for x in(-1,1):V,F,_=sdf([cap((x*.3,-.08,.3),(x*.38,-.05,.5),.07,.02)],.01,.01);mesh(V,F,CREME,FELT());ball((x*.17,-.46,.14),(.06,.04,.06),'#ffffff',FELT(),12);auge_(x*.17,-.495,.14,.032)
    if art=='kapitaen':
        lathe([(.49,-.04),(.49,.08)],'#5f7fa4',CLOTH(),U=120,W=10,solid=.016);lathe([(.49,.07),(.6,.2),(.5,.3),(.01,.33)],'#fffaf2',CLOTH(),U=140,W=50,solid=.014);V,F,_=sdf([ell((0,-.47,-.04),(.32,.17,.03))],.02,.012);mesh(V,F,'#4a5a78',FELT())
        tube([(0,-.57,.08),(0,-.575,.14),(0,-.6,.23)],.014,HONIG,GOLD(),8);tube(spl([(-.07,-.57,.12),(0,-.575,.07),(.07,-.57,.12)],10),.014,HONIG,GOLD(),8);tube([(-.04,-.59,.19),(0,-.595,.19),(.04,-.59,.19)],.011,HONIG,GOLD(),8)
    if art=='blumentopf':
        lathe([(.5,-.08),(.5,.0),(.44,.02),(.38,.3),(.01,.32)],'#c9857a',FELT(),U=130,W=60,solid=.014)
        for x,y,h,c in((-.17,-.05,.62,ROSA),(.02,-.1,.76,HONIG),(.19,-.02,.6,LILA)):tube(spl([(x*.5,y,.3),(x,y,h-.05)] if 0 else [(x*.5,y,.3),(x*.8,y,.45),(x,y,h)],10),.02,'#7fa863',FELT(),8);[ball((x+.085*math.cos(a),y-.03,h+.085*math.sin(a)),(.06,.035,.06),c,FELT(),10) for a in np.arange(5)*1.2566];ball((x,y-.06,h),.04,'#f2c14e',FELT(),10)
    G.cur=alt
STUECKE={
 'kleid_punkte':lambda:kleid(dots('#efa3ae','#fff4e6'),CREME,'#efa3ae'),'kleid_karo':lambda:kleid(karo,CREME,'#8fb092'),'kleid_sonne':lambda:kleid(dots('#7fa6bf','#f6cf6a',14,9,.26),CREME,'#7fa6bf'),'kleid_bunt':lambda:kleid(bunt,CREME,LILA),
 'kleid_prinzessin':lambda:kleid(dots('#cdb6e6','#ffe08a',26,17,.17),HONIG,'#dccbf0'),'kleid_herz':lambda:kleid(dots('#fff3e2',ROT,16,11,.25),ROT,'#fff3e2'),'kleid_nacht':lambda:kleid(dots('#6478a6','#f8d97e',18,13,.17),CREME,'#6478a6'),
 'oben_punkte':lambda:hemd(dots('#a9c6d6','#fff4e6',18,9,.27),'#a9c6d6'),'oben_bunt':lambda:hemd(lambda u,w:bunt(u,w*.9),HONIG),
 'oben_ringel':lambda:hemd(lambda u,w:mix(lin('#fff6e6'),lin('#e0a83e'),(np.sin(w*62)+.1)*6),'#f0cf86'),'oben_herz':lambda:hemd('#f6d5d8','#efa3ae',True),'oben_gruen':lambda:hemd(lambda u,w:mix(lin(SALBEI),lin(CREME),(np.sin(w*30)-.5)*6),SALBEI),
 'unten_latz':lambda:hose('#6f9bb5','#a9c6d6',latz=True),'unten_lang':lambda:hose('#c98a94','#f0c4c6',.24),'unten_rock':rock,'unten_rot':lambda:hose(ROT,CREME),'unten_tuell':lambda:rock('#f3b1bf','#fbdde2',CREME),
 'schuhe_rot':lambda:schuh(ROT),'schuhe_lila':lambda:schuh('#7d6aa0'),'schuhe_braun':lambda:schuh('#c98b3f'),'schuhe_stiefel':lambda:schuh('#f0c552','stiefel'),'schuhe_regen':lambda:schuh('#7fa6c6','stiefel'),'schuhe_rosa':lambda:schuh('#f08fa8'),'schuhe_socken':lambda:schuh('#fffaf2','socke'),
 'hut_stroh':lambda:huete('stroh'),'hut_krone':lambda:huete('krone'),'hut_zauber':lambda:huete('zauber'),'hut_muetze':lambda:huete('muetze'),'hut_ohren':lambda:huete('ohren'),'hut_kranz':lambda:huete('kranz'),'haar_rot':lambda:haar('schleife',ROT),'haar_schleife':lambda:haar('schleife'),'haar_blume':lambda:haar('blume'),'haar_stern':lambda:haar('stern'),
 'kleid_blumen':lambda:kleid(blueten('#b9d8c4','#fff4e6',HONIG),CREME,'#b9d8c4'),'kleid_ringel':lambda:kleid(streif('#fff4e6','#7f9fc0',58),ROT,'#7f9fc0'),'kleid_erdbeer':lambda:kleid(dots(ROT,'#fff0c8',24,17,.15),'#8fb573','#8fb573'),
 'kleid_biene':lambda:kleid(streif('#f4cd5c','#7a5a48',30),CREME,'#f4cd5c'),'kleid_stufen':lambda:stufen(['#f3b1bf','#fbdde2','#efa3ae'],CREME,'#f3b1bf'),'kleid_regenbogen':lambda:stufen(['#efa3ae','#f2d06a','#a9c6d6'],LILA,LILA),
 'kleid_meer':lambda:lang(saum('#8ccfc8','#5f9fc0'),'#dff3ee','#8ccfc8'),'kleid_winter':lambda:lang(dots('#a9c6e6','#ffffff',20,14,.2),CREME,'#a9c6e6',True),'kleid_ball':lambda:lang(blueten('#efa3ae','#fbdde2',HONIG,15,11),HONIG,'#f7c9d0'),
 'oben_stern':lambda:hemdbild('#7f95c0','#9fb2d6','stern'),'oben_katze':lambda:hemdbild(HONIG,CREME,'katze'),'oben_erdbeere':lambda:hemdbild('#fff4e6',ROT,'erdbeere'),'oben_blume':lambda:hemdbild(LILA,'#dccbf0','blume'),
 'oben_marine':lambda:hemd(streif('#fff6e6','#5f86ae',54),'#5f86ae'),'oben_karo':lambda:hemd(karos('#e58a99','#c4505f',CREME,9,24),ROT),'oben_jacke':lambda:jacke('#8fb092','#8fb092',CREME),'oben_strick':lambda:jacke(lambda u,w:mix(lin('#f0b48a'),lin('#e09468'),np.sin(u*30)*np.sin(w*60)*.5+.4),'#f0b48a',CREME),
 'unten_kurz':lambda:hose(HONIG,CREME,.5),'unten_jeans':lambda:hose('#7f9fc0','#fff0d0',.24),'unten_blatt':lambda:hose('#8fb092',CREME,.24),'unten_latzrosa':lambda:hose('#efa3ae',CREME,latz=True),'unten_latzgruen':lambda:hose('#8fb092',HONIG,.24,latz=True),
 'unten_rockrot':lambda:rock('#d9697c',CREME,HONIG),'unten_rockblau':lambda:rock('#8fb8d4',CREME,ROSA),'unten_rockgelb':lambda:rock('#f2d06a',CREME,'#8fb573'),
 'schuhe_turn':lambda:turnschuh('#fffaf2',ROT),'schuhe_turnblau':lambda:turnschuh('#7f9fc0','#fffaf2'),'schuhe_gold':lambda:ballerina('#f0c552',ROT),'schuhe_mint':lambda:ballerina('#9fd0c0',CREME),'schuhe_hase':lambda:hase('#fff4ea'),'schuhe_stiefelrosa':lambda:schuh('#efa3ae','stiefel'),
 'hut_hase':lambda:kopfputz('hase'),'hut_baer':lambda:kopfputz('baer'),'hut_einhorn':lambda:kopfputz('einhorn'),'hut_schirm':lambda:kopfputz('schirm'),'hut_koch':lambda:kopfputz('koch'),'hut_pirat':lambda:kopfputz('pirat'),'hut_regen':lambda:kopfputz('regen'),'hut_baske':lambda:kopfputz('baske'),'hut_erdbeer':lambda:kopfputz('erdbeer'),
 'haar_lila':lambda:haar('schleife',LILA),'haar_gelb':lambda:haar('schleife',HONIG),
 # ab hier Filzschule: gegen Scheine (Atlas kleidung3)
 'kleid_melone':lambda:kleid(lambda u,w:np.where((w>.86)[:,None],lin('#8fb573'),dots('#e8808f','#5a4148',15,10,.13)(u,w)),'#8fb573','#e8808f'),'kleid_wolken':lambda:kleid(dots('#9fcbe0','#ffffff',9,6,.33),CREME,'#9fcbe0'),'kleid_kirsche':lambda:kleid(dots('#fff6ea','#d9697c',20,13,.2),'#7fa863','#fff6ea'),
 'kleid_konfetti':lambda:stufen(['#a9c6d6','#f3b1bf','#f2d06a'],CREME,'#a9c6d6'),'kleid_fee':lambda:lang(saum('#f3c6e0','#c9b3e0'),HONIG,'#f7dcec'),'kleid_lavendel':lambda:lang(blueten('#c9b3e0','#fff4e6',HONIG,15,11),CREME,'#d9c8ec'),'kleid_sterne':lambda:lang(dots('#5d6f9f','#f8d97e',22,16,.17),HONIG,'#7f90bf'),
 'oben_regenbogen':lambda:hemd(lambda u,w:np.array([lin(c) for c in('#e58a99','#eda55c','#f2d06a','#9cc99a','#8fb8d4','#c9b3e0')])[np.clip((w*12).astype(int)%6,0,5)],'#e58a99'),'oben_rosastern':lambda:hemdbild('#f3b1bf','#fbdde2','stern'),'oben_mintkatze':lambda:hemdbild('#9fd0c0','#d3ebe2','katze'),'oben_regenjacke':lambda:jacke('#f2d06a','#f2d06a','#fffaf2'),'oben_punktjacke':lambda:jacke(dots('#c9b3e0','#fffaf2',16,9,.24),'#c9b3e0',HONIG),
 'unten_karo':lambda:hose(karos('#a9c6d6','#7f9fc0',CREME,6,38),CREME,.24),'unten_sterne':lambda:hose(dots('#5d6f9f','#f8d97e',7,9,.2),HONIG,.24),'unten_latzherz':lambda:hose('#b79ad6','#f3b1bf',.24,latz=True),'unten_rocklila':lambda:rock('#a48fd0',HONIG,CREME),'unten_rockmint':lambda:rock('#9fd0c0','#fffaf2',ROT),
 'schuhe_baer':lambda:hase('#b98456'),'schuhe_turnlila':lambda:turnschuh('#c9b3e0','#f2d06a'),'schuhe_silber':lambda:ballerina('#c9d3dc','#8fb8d4'),'schuhe_frosch':lambda:schuh('#8fbf7a','stiefel'),
 'hut_schule':lambda:schulhut('schule'),'hut_frosch':lambda:schulhut('frosch'),'hut_kaefer':lambda:schulhut('kaefer'),'hut_biene':lambda:schulhut('biene'),'hut_fuchs':lambda:schulhut('fuchs'),'hut_drache':lambda:schulhut('drache'),'hut_kapitaen':lambda:schulhut('kapitaen'),'hut_blumentopf':lambda:schulhut('blumentopf'),'haar_mint':lambda:haar('schleife','#7fc4b0')}
if __name__=='__main__':
    for sicht in('vorn','seite'):
        for n,f in STUECKE.items():
            if sys.argv[1]!='alles' and n not in sys.argv[1].split(','):continue
            for o in objs():bpy.data.objects.remove(o)
            rot=0 if sicht=='vorn' else .78;drehung(rot);group(n,(0,0,0),rot,1.15);G.on=False;teil('KOPF');ball((0,0,HZ),(.33,.33,.36),'#ffffff',FELT(),30);teil('LEIB');lathe([(.01,1.26),(.17,1.24),(.195,1.1),(.2,.7)],'#ffffff',FELT(),solid=.004);G.on=True;f();t=sorted({o['teil'] for o in objs()}-{'KOPF','LEIB'})
            for k in t:ebene(f'k_{n}_{sicht}_{k}',k,[] if k=='hut' else ['KOPF'],['KOPF'] if k=='hut' and n.startswith('hut') else ['LEIB'] if k=='bund' else [],ref=(0,0,0))
