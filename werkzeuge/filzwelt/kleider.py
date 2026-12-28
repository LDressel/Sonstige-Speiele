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
def hose(b,saum,lang=.47,latz=False):
    teil('bund');V,F,_=sdf([ell((0,0,.80),(.232,.21,.19))],.05,.009);mesh(V,F,b,CLOTH())
    for x,n in((-1,'l'),(1,'r')):
        teil('hose_'+n);V,F,_=sdf([ell((x*.10,0,.78),(.15,.19,.13)),cap((x*.145,0,.74),(x*.16,0,lang),.15,.142 if lang>.4 else .118)],.05,.009);V=V.copy();V[:,2]=np.maximum(V[:,2],lang-.03);mesh(V,F,b,CLOTH());r=.155 if lang>.4 else .13
        lathe([(r-.005,lang-.04),(r+.005,lang-.02),(r+.005,lang+.02),(r-.005,lang+.04)],saum,CLOTH(),(x*.16,0,0),W=12,solid=.008)
    teil('bund')
    if latz:
        V,F,u,w=grid(40,30,lambda u,w:(.215*np.sin((u/6.283-.5)*1.5),-.222*np.cos((u/6.283-.5)*1.5),.9+.2*w),wrap=False);mesh(V,F,b,CLOTH(),solid=.014);box((0,-.232,1.0),(.13,.016,.09),saum,CLOTH(),.006)
        for x in(-1,1):tube(spl([(x*.125,-.225,1.09),(x*.14,-.17,1.225),(x*.13,0,1.285),(x*.1,.17,1.2)],24),.022,b,CLOTH());ball((x*.125,-.242,1.075),(.024,.012,.024),'#f2c14e',GOLD(),16)
    else:lathe([(.2,.99),(.232,.95),(.225,.9)],saum,CLOTH(),W=10,solid=.01);ball((0,-.232,.945),(.025,.012,.025),'#f2c14e',GOLD(),14)
def rock():
    teil('bund');lathe([(.2,1.0),(.21,.96),(.30,.8),(.40,.60),(.42,.55)],lambda u,w:mix(mix(np.tile(lin(LILA),(len(u),1)),lin(CREME),((np.abs(w-.8)<.05))*1.),lin(HONIG),(np.abs(w-.93)<.05)*1.),CLOTH(),U=420,W=120,solid=.01,fn=lambda u,w:1+np.clip(w*1.3-.2,0,1)*.08*np.sin(u*14))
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
    if art=='zauber':
        lathe([(.66,-.02),(.62,.01),(.44,.04),(.42,.1),(.3,.4),(.16,.7),(.01,.95)],'#6f62a0',CLOTH(),U=160,W=90,solid=.012);lathe([(.445,.05),(.415,.15)],HONIG,CLOTH(),solid=.025);[star((x,-.445+z*.55,z),.075,.03,HONIG,GOLD()) for x,z in((-.13,.28),(.14,.36),(-.02,.55))]
    G.cur=alt
def haar(art):
    teil('hut')
    if art=='schleife':
        M=np.array([.0,-.12,HZ+.49])
        for q in(-1,1):V,F,_=sdf([cap(M,M+[q*.2,-.02,.1],.04,.1),cap(M,M+[q*.2,-.02,-.02],.04,.08)],.05,.01);mesh(V,F,BLAU,CLOTH())
        ball(M+[0,-.07,.02],.06,CREME,CLOTH())
    C=np.array([.27,-.34,HZ+.36])
    if art=='blume':
        for q in range(5):a=q*1.2566;ball(C+[.06*math.cos(a),0,.06*math.sin(a)],(.05,.025,.05),CREME,FELT(),14)
        ball(C+[0,-.022,0],.034,'#f2c14e',FELT(),14)
    if art=='stern':star(C,.12,.045,'#ffce54',GOLD(),rot=.2);star(C+[-.17,-.03,.06],.07,.03,ROSA,GOLD(),rot=-.2)
STUECKE={
 'kleid_punkte':lambda:kleid(dots('#efa3ae','#fff4e6'),CREME,'#efa3ae'),'kleid_karo':lambda:kleid(karo,CREME,'#8fb092'),'kleid_sonne':lambda:kleid(dots('#7fa6bf','#f6cf6a',14,9,.26),CREME,'#7fa6bf'),'kleid_bunt':lambda:kleid(bunt,CREME,LILA),
 'oben_ringel':lambda:hemd(lambda u,w:mix(lin('#fff6e6'),lin('#e0a83e'),(np.sin(w*62)+.1)*6),'#f0cf86'),'oben_herz':lambda:hemd('#f6d5d8','#efa3ae',True),'oben_gruen':lambda:hemd(lambda u,w:mix(lin(SALBEI),lin(CREME),(np.sin(w*30)-.5)*6),SALBEI),
 'unten_latz':lambda:hose('#6f9bb5','#a9c6d6',latz=True),'unten_lang':lambda:hose('#c98a94','#f0c4c6',.24),'unten_rock':rock,
 'schuhe_rot':lambda:schuh(ROT),'schuhe_lila':lambda:schuh('#7d6aa0'),'schuhe_braun':lambda:schuh('#c98b3f'),'schuhe_stiefel':lambda:schuh('#f0c552','stiefel'),'schuhe_socken':lambda:schuh('#fffaf2','socke'),
 'hut_stroh':lambda:huete('stroh'),'hut_krone':lambda:huete('krone'),'hut_zauber':lambda:huete('zauber'),'haar_schleife':lambda:haar('schleife'),'haar_blume':lambda:haar('blume'),'haar_stern':lambda:haar('stern')}
if __name__=='__main__':
    for sicht in('vorn','seite'):
        for n,f in STUECKE.items():
            if sys.argv[1]!='alles' and n not in sys.argv[1].split(','):continue
            for o in objs():bpy.data.objects.remove(o)
            rot=0 if sicht=='vorn' else .78;drehung(rot);group(n,(0,0,0),rot,1.15);G.on=False;teil('KOPF');ball((0,0,HZ),(.33,.33,.36),'#ffffff',FELT(),30);teil('LEIB');lathe([(.01,1.26),(.17,1.24),(.195,1.1),(.2,.7)],'#ffffff',FELT(),solid=.004);G.on=True;f();t=sorted({o['teil'] for o in objs()}-{'KOPF','LEIB'})
            for k in t:ebene(f'k_{n}_{sicht}_{k}',k,[] if k=='hut' else ['KOPF'],['KOPF'] if k=='hut' and n.startswith('hut') else ['LEIB'] if k=='bund' else [],ref=(0,0,0))
