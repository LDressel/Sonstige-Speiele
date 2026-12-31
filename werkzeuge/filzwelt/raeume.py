"""Die sieben weiteren Zimmer. Aufruf: python raeume.py <raum> probe | alles | <teil,teil*>
Ein Ding = (name, [Zustaende], x, y, z, groesse, drehung, liegt_auf). Verhalten im Spiel: filzwelt/daten/raeume.js"""
import os,sys
if 'raeume.py' in sys.argv[0] and sys.argv[1] not in('eis','back','sachen') and sys.argv[2]!='haus' or 'eigenes.py' in sys.argv[0]:os.environ.setdefault('BW','2800')   # breite Zimmer
from gemein import *
import dinge as D
from dinge import *
from laden import *
import fluegel as FL
import schule_teile as ST,dinge as ET_
YW=4.2
def farbe(a,b,art):
    def f(x,z):
        n=len(x);A=np.tile(lin(a),(n,1))
        if art=='s':t=(np.sin(x*6.5)>.35)*.55
        elif art=='d':q=z*2.1;p=x*2.1+.5*(np.floor(q)%2);t=(.16-np.hypot(p%1-.5,q%1-.5))*22
        elif art=='h':q=z*1.4;p=x*1.4+.5*(np.floor(q)%2);u=(p%1-.5)*5;v=(q%1-.5)*5+.1;t=-((u*u+v*v-1)**3-u*u*v**3)*2
        elif art=='k':t=((x*1.6%1<.06)|(z*1.6%1<.06))*.8
        elif art=='t':q=z*1.5;p=x*1.5+.5*(np.floor(q)%2);u=p%1-.5;v=q%1-.5;an=np.arctan2(v,u);t=(.2*(.62+.38*np.cos(5*(an-1.57)))-np.hypot(u,v))*26
        return mix(A,lin(b),t)
    return f
def flaeche(x0,x1,z0,z1,y,f,U=400,W=300):
    V,Fa,u,w=grid(U,W,lambda u,w:(x0+(x1-x0)*u/(2*np.pi),0*u+y,z0+(z1-z0)*w),wrap=False);return mesh(V,Fa,f(V[:,0],V[:,2]),F())
def zimmer(a,b,art,leiste,boden,c1,c2,teppich=None):
    teil('wand');group('w');G.cap=330000;G.dens,G.L,G.r=3400,.075,.0026;flaeche(-10.5,10.5,.9,6.2,YW,farbe(a,b,art),1200,420)
    for i in range(43):x_((-10.5+i*.5,YW-.03,.45),(.47,.07,.98),leiste)
    x_((0,YW-.07,.98),(21,.14,.13),CREME);x_((0,YW-.08,.09),(21,.16,.2),CREME);G.cap=110000
    teil('boden');group('b');G.dens,G.L,G.r=3600,.07,.0022;G.cap=60000;r=np.random.default_rng(3)
    if boden=='dielen':
        for j in range(17):
            x=-12+r.uniform(0,2)
            while x<12:br=r.uniform(2.2,4);x_((x+br/2,YW-.27-j*.54,-.05),(br-.03,.515,.1),mix(lin(c1),lin(c2),np.array(r.random())));x+=br
    else:
        for j in range(10):
            for i in range(25):x_((-11.4+i*.95,YW-.5-j*.95,-.05),(.92,.92,.1),(c1,c2)[(i+j)%2])
    if teppich:
        G.cap=230000;G.dens,G.L,G.r=15000,.085,.0022;group('t',(0,.1,0));R1,R2=2.6,1.45;V,Fa,u,w=grid(240,90,lambda u,w:(R1*w*np.cos(u),R2*w*np.sin(u),.075-.05*w**14));c=np.array([lin(q) for q in teppich])[np.clip((w*len(teppich)).astype(int),0,len(teppich)-1)]
        G.vd=np.array([0,.3,-1.]);mesh(V,Fa,c,F());G.vd=np.array([0,1.,0]);a_=np.arange(60)*2*np.pi/60;G.dens,G.L,G.r=9000,.05,.0016;[b_((R1*1.02*math.cos(q),R2*1.02*math.sin(q),.06),.08,teppich[i%len(teppich)],10) for i,q in enumerate(a_)]
    G.cap=110000
def fensterwand(x,z,w=1.0,h=1.1,vor=ROSA,abend=False):
    teil('wand');group('f',(x,YW,z));fein();G.on=False;o=flaeche(-w,w,-h,h,-.05,lambda a,b:mix(lin('#fbe9d6'),lin('#9fcbe0'),b*.6+.4),40,40);G.on=True
    V,Fa,_=sdf([ell((-.3,-.06,-h),(w*.7,.05,.6)),ell((.5,-.06,-h),(w*.5,.05,.45))],.05,.03);V[:,2]=np.maximum(V[:,2],-h);mesh(V,Fa,'#a9c78e',F())
    V=G.cur
    for p,s in(((0,-.12,h+.06),(2*w+.35,.2,.16)),((0,-.12,-h-.06),(2*w+.35,.2,.16)),((-w-.06,-.12,0),(.16,.2,2*h)),((w+.06,-.12,0),(.16,.2,2*h)),((0,-.13,0),(.08,.1,2*h)),((0,-.13,.1),(2*w,.1,.08))):x_(p,s,CREME)
    x_((0,-.24,-h-.17),(2*w+.6,.42,.11),HOLZ)
    if vor:
        r_([(-w-.6,-.36,h+.32),(0,-.36,h+.32),(w+.6,-.36,h+.32)],.045,HOLZ);[b_((s*(w+.65),-.36,h+.32),.1,HOLZ,14) for s in(-1,1)]
        for s in(-1,1):
            V,Fa,u,q=grid(200,90,lambda u,q:(s*(w+.45-.62*(1-.4*np.exp(-((q-.36)/.2)**2))*u/(2*np.pi)),-.34+.06*np.sin(u*4.5),h+.3-(2*h+.6)*(1-q)),wrap=False);p=u/(2*np.pi)*4;k=q*13;p=p+.5*(np.floor(k)%2);mesh(V,Fa,mix(lin(vor),lin(CREME),(.2-np.hypot(p%1-.5,k%1-.5))*14),F(),solid=.02)
def balken():
    teil('wand');group('d');G.dens,G.L,G.r=5000,.06,.002
    for s in(-1,1):x_((s*8.0,YW-.3,4.75),(4.6,.4,.3),HOLZ,.05,(0,s*.62,0));x_((s*9.25,YW-.12,5.0),(4.5,.1,2.2),'#a8596a',.05,(0,s*.62,0))
    x_((0,YW-.2,1.02),(21,.3,.16),HOLZ,.04)
# Was hüpft, fliegt oder weggezogen wird, wirft keinen eingebrannten Schatten (den malt das Spiel). Hängendes wirft ihn etwas kleiner.
LOS={'schlosshalle':('leuchter',),'kinderzimmer':(),'kueche':(),'bad':('waage','ente','schwamm'),'wohnzimmer':(),'esszimmer':(),'katzenzimmer':('napf','napf2','maus','kissen','vorhang'),'dachboden':('stab','besen','fledermaus'),'ankleide':('hocker',),'boutique':('hocker','tasche','lampe'),'katzenkorb':('lampe','maus','ball','napf','napf2'),'eisstand':('igel','ballons'),'einhornwiese':('frosch',),'fruehling':('kueken','kueken2','ballons'),'sommer':('wolke','wolke2','sonne','frosch','biene','biene2','fluegel'),'herbst':('wolke','wolke2','sonne','vogel','hoernchen'),'winter':('wolke','wolke2','mond','voegelchen'),'schule':('ranzen','tuete','ball'),'eis':(),'back':(),'sachen':()}
HAENGT=('pinata','rundspiegel','spiegel2','lampe2','bild','bild2','spiegel','handtuch','glocke','schulglocke')
L=lambda f,*a,**k:(lambda:f(*a,**k))
def raum(name):
    R=[];d=lambda n,f,x,y,z=0,s=1,rot=0,auf=None:R.append((n,f if isinstance(f,list) else [f],x,y,z,s,rot,auf));vor=[]
    if name=='kueche':
        zimmer('#fbeecb','#f3d08c','d','#cfdcc6','fliesen','#f7ead2','#e9b9b4');fensterwand(.35,3.2,.95,.9,SALBEI)
        d('bild',L(bild,'kirsche'),-2.55,4.1,3.3,.85);d('kuehlschrank',[L(kuehlschrank),L(kuehlschrank,True)],-4.05,3.45,0,.95);d('herd',[L(herd,i) for i in range(3)],-2.45,3.45);d('topf',L(topf),-2.85,3.35,1.42,.95,0,'herd');d('kessel',L(kessel),-2.0,3.35,1.42,.85,0,'herd')
        d('spuele',L(spuele),.15,3.55);d('hahn',L(hahn),.5,3.85,1.33,.95,0,'spuele');d('toaster',L(toaster),-.7,3.5,1.33,.85,0,'spuele');d('toast',L(toast),-.7,3.52,1.45,.85);d('mixer',L(mixer),1.13,3.3,1.33,1.05,0,'spuele');d('mixersaft',L(mixersaft),1.13,3.3,1.33,1.05);d('mixervorn',L(mixer,True),1.13,3.3,1.33,1.05)
        d('regal',L(wandregal,2.4),2.85,4.1,2.55);d('keksdose',L(keksdose),2.2,3.9,2.6,.95,0,'regal');d('tasse',L(tasse,BLAU),2.95,3.88,2.6,1.05,0,'regal');d('tasse2',L(tasse,ROSA),3.55,3.88,2.6,1.05,0,'regal');d('keks',L(keks),0,0,0)
        d('uhr',L(kuckucksuhr),2.9,4.1,4.05,.95);d('kuckuck',L(kuckuck),0,0,0);d('loch',L(mauseloch),2.1,4.0,0,1.25);d('maus',L(maus),0,0,0)
        d('tisch',L(tischrund,.75,.95),3.65,1.9);d('obst',L(schale),3.2,1.9,.95,1,0,'tisch');d('apfel',L(apfel),0,0,0);d('schuessel',L(schuesselbig,2),4.0,1.75,.95,.42,0,'tisch');d('lampe',[L(haengelampe,ROSA),L(haengelampe,ROSA,True)],-1.35,2.6,4.05)
        vor=[(pflanze,('#8fb573','#c9857a'),-3.1,-3.4,-.2,1.25),(tischrund,(.8,.7,HONIG),3.35,-3.5,-.25,1.1)]
    if name=='bad':
        zimmer('#dcebe8','#a9cbd0','k','#f6dfe0','fliesen','#fbf3ea','#a9c6d6',(CREME,ROSA,CREME));teil('wand');group('rf',(-2.6,YW-.1,3.55));fein();rundfenster()
        d('dusche',L(dusche),-4.35,3.7,1.2,1.05);d('wanne',L(wanne),-2.95,2.75,0,1.0);d('schaum',L(schaum),-2.95,2.75,1.1,1,0);d('ente',L(quietscheente),-2.1,2.4,1.25,1.1,0);d('wal',L(wal),0,0,0);d('schwamm',L(schwamm),-3.75,2.15,1.22,.95)
        d('spiegel',L(spiegel),.55,4.1,3.15);d('waschbecken',L(waschbecken),.55,3.5,0,1.15);d('becher',L(becher),.98,3.4,1.53,1,0,'waschbecken');d('seife',L(seife),.08,3.4,1.53,.95,0,'waschbecken')
        d('handtuch',L(handtuch),2.35,4.0,3.0,1.15);d('klo',[L(klo),L(klo,True)],3.95,3.1,0,1.1);d('waage',L(waage),2.25,2.5,0,1.1);d('pflanze',L(pflanze,'#8fb573',LILA),-.85,3.5,0,.9);d('foehn',L(foehn),4.1,4.0,3.35,1.1);d('haken',L(wandregal,1.3),4.1,4.1,3.2)
        vor=[(handtuchkorb,(),-3.05,-3.4,-.2,1),(quietscheente,(),3.3,-3.6,.0,2.4)]
    if name=='wohnzimmer':
        zimmer('#f3dcd2','#e8b9ae','s','#b9cfd8','dielen','#d8ab78','#e6c394',('#8fb0c4',CREME,HONIG,CREME));d('bild',L(bild,'sonne'),-3.6,4.1,3.45,1.05);d('bild2',L(bild,'blume'),-2.2,4.1,3.6,.85)
        d('sofa',L(sofa),-3.0,3.0);d('kissen',L(kissen,HONIG,ROT),-3.85,2.8,.82,.95,.15,'sofa');d('kissen2',L(kissen,ROSA,CREME),-2.15,2.8,.82,.95,-.15,'sofa');d('igel',L(igel),0,0,0)
        d('kamin',[L(kamin),L(kamin,True)],.35,3.55);d('globus',L(globus),-.35,3.45,1.98,.95,0,'kamin');d('vase',L(vase),1.1,3.45,1.98,.9,0,'kamin');d('spiegel',L(bild,'herz',HONIG),.38,4.1,3.45,1.05)
        d('standuhr',L(standuhr),2.35,3.7,0,1.05);d('pendel',L(pendel),2.35,3.4,2.02,1.0);d('klavier',L(klavier),4.05,3.3);d('aquarium',L(aquarium),4.05,3.4,2.05,.95,0,'klavier');d('fisch',L(fisch),0,0,0);d('fisch2',L(fisch,ROSA),0,0,0)
        d('tisch',L(tischrund,.72,.85,HONIG),-3.45,1.1);d('platte',L(plattenspieler),-3.45,1.1,.86,.95,0,'tisch');d('lampe',[L(haengelampe,SALBEI),L(haengelampe,SALBEI,True)],-1.25,2.4,4.1)
        vor=[(buch_stapel,(),-3.05,-3.3,-.1,1.2),(pflanze,('#7fa878',BLAU),3.2,-3.4,-.35,1.2)]
    if name=='esszimmer':
        zimmer('#e3ecd9','#b5cda4','h','#f4d9d3','dielen','#cf9f70','#ddb589');fensterwand(2.25,3.1,.95,1.0,HONIG);d('bild',L(bild,'fisch'),-1.7,4.1,3.5,.95)
        d('vitrine',L(vitrine),-3.95,3.55,0,1.05);d('kommode',L(kommode,1.9,1.15,.8,CREME,HONIG,2,SALBEI),3.75,3.5);d('pudding',L(pudding),3.75,3.4,1.32,1.0);d('glocke',L(servierglocke),3.75,3.4,1.3,1.0);d('bild2',L(bild,'herz'),4.6,4.1,3.45,.85)
        d('stuhl',L(stuhl,ROSA),-1.15,3.15,0,1.05);d('stuhl2',L(stuhl,BLAU),1.15,3.15,0,1.05);d('esstisch',L(esstisch,3.6),0,2.1);d('kuchen',[L(kuchen,i) for i in range(5)],0,2.0,1.18,1.0,0,'esstisch');d('kerze',[L(kerze),L(D.kerze,True)],-.85,2.05,1.18,1,0,'esstisch');d('kerze2',[L(D.kerze,False,ROSA),L(D.kerze,True,ROSA)],.85,2.05,1.18,1,0,'esstisch');d('teekanne',L(teekanne),-1.4,2.0,1.18,.9,0,'esstisch');d('tasse',L(tasse,SALBEI),1.4,1.95,1.18,1,0,'esstisch')
        d('leuchter',[L(kronleuchter),L(kronleuchter,True)],0,2.4,4.2,1.1);d('geschenk',[L(geschenk),L(geschenk,True)],3.35,1.55,0,1.05);d('vogel',L(vogel),0,0,0);d('vase',L(vase),2.75,3.92,2.06,.75)
        vor=[(stuhlrueck,(),-3.05,-3.3,-.5,1.3),(schale,(ROSA,),3.2,-3.4,.55,1.5)]
    if name=='katzenzimmer':
        zimmer('#dfe6ee','#b4c6d8','t','#f2dcb4','dielen','#e4c69c','#d8b17e',(ROSA,CREME,BLAU,CREME));fensterwand(.4,3.15,1.1,1.0,None);d('vorhang',L(vorhangkatze),1.75,3.85,4.65,.95)
        d('bild',L(bild,'fisch'),-1.7,4.1,3.45,.95);d('kratzbaum',L(kratzbaum),-3.75,3.0,0,1.05);d('kissen',L(kissen,HONIG,ROT),-.35,3.5,0,1.05);d('tunnel',L(tunnel),-1.0,3.0,0,.95);d('korb',L(koerbchen),1.9,2.75,0,1.1)
        d('regal',L(wandregal,1.9),3.8,4.1,2.6);d('wolle',L(D.wollkorb),3.35,3.9,2.65,.8,0,'regal');d('glas',L(keksdose,BLAU),4.2,3.88,2.65,.9,0,'regal');d('bild2',L(bild,'herz'),-3.05,4.1,3.9,.8)
        d('karton',L(karton),3.85,2.6,0,1.05);d('kaetzchen',[L(katzenkopf)],0,0,0);d('napf',L(napf,ROT),-3.6,1.35,0,.95);d('napf2',L(napf,BLAU,'milch'),-2.75,1.2,0,.95);d('maus',L(spielmaus),3.1,1.35,0,1.05);d('angel',L(federangel),3.05,3.7,.1,1.2);d('ball',L(glockenball),0,0,0)
        vor=[(D.wollkorb,(),-3.05,-3.4,-.2,1.3),(koerbchen,(),3.3,-3.4,-.35,1.2)]
    if name=='dachboden':
        zimmer('#cdbfe0','#f2d98c','t','#a98a9c','dielen','#a9764a','#bf8c5c',('#8f7fbb',HONIG,'#8f7fbb',CREME));balken();teil('wand');group('rf',(0,YW-.1,3.75));fein();rundfenster()
        d('eule',[L(eule,True),L(eule)],-3.05,3.6,2.72,.95,0);d('brett',L(wandregal,1.5),-3.05,4.05,2.65);d('truhe',[L(truhe),L(truhe,True)],-3.65,2.95,0,1.0);d('kessel',L(hexenkessel),-1.35,3.0,0,1.05);d('besen',L(besen),.45,3.7,.75,.95,0)
        d('tisch',L(tischrund,.85,.95,LILA),2.0,3.0);d('buch',[L(zauberbuch),L(zauberbuch,True)],1.75,2.85,.96,.75,0,'tisch');d('kugel',L(kristallkugel),2.5,3.0,.96,.8,0,'tisch')
        d('teleskop',L(teleskop),4.05,2.9,0,1.25);d('mond',[L(mond),L(mond,True)],1.95,2.7,3.98,.8);d('fledermaus',L(fledermaus),3.05,3.3,3.55,.95);d('spinne',L(spinnchen),-1.65,2.9,4.1,.95);d('hase',L(hase),0,0,0);d('hut',L(zauberhut),3.6,1.6,0,.95);d('stab',L(zauberstab),-3.35,1.45,0,1.15)
        vor=[(kerzen,(),-3.1,-3.4,-.1,1.4),(hutschachtel,(LILA,HONIG,.6),3.3,-3.4,-.2,1.3)]
    if name=='ankleide':
        zimmer('#fae3e4','#f0b9c0','h','#e6dcef','dielen','#e2c397','#ecd6b2',(CREME,LILA,CREME,ROSA))
        d('regal',L(kleiderregal),-3.25,3.6,0,1.02);d('schachtel',L(hutschachtel,ROSA,CREME,.36),-4.35,3.5,2.62,1,0,'regal');d('schachtel2',L(hutschachtel,BLAU,CREME,.36),-3.25,3.5,2.62,1,0,'regal');d('schachtel3',L(hutschachtel,HONIG,ROT,.36),-2.15,3.5,2.62,1,0,'regal')
        d('spiegel',L(standspiegel),-.35,3.3,0,1.05);d('glocke',L(glocke),1.0,3.4,4.0,1);d('bueste',L(bueste),1.35,3.45,0,1.15);d('kommode',L(kommode,2.2,1.1,.8,CREME,HONIG,2,LILA),3.65,3.5);d('naehmaschine',L(naehmaschine),3.25,3.45,1.24,1,0,'kommode');d('garn',L(garnrolle,BLAU),4.0,3.35,1.24,.75,0,'kommode');d('schmuck',[L(schmuckkasten),L(schmuckkasten,True)],4.5,3.4,1.24,.7,0,'kommode')
        d('bild',L(bild,'kleid'),2.65,4.1,3.55,1.0);d('bild2',L(bild,'blume'),4.05,4.1,3.55,1.0);d('koffer',[L(koffer),L(koffer,True)],3.75,1.7,0,1.05);d('hocker',L(hocker),-3.7,1.4,0,1.0);d('podest',L(podest,ROSA),0,.75,0,1.15);d('maus',L(maus),0,0,0)
        vor=[(hutschachtel,(SALBEI,CREME,.6),-3.1,-3.4,-.2,1.3),(garnrolle,(ROSA,),3.35,-3.4,-.1,2)]
    if name=='boutique':
        zimmer('#efe6f3','#d9c6e6','s','#f4d9d3','dielen','#e2c397','#ecd6b2',(CREME,ROSA,CREME,LILA));d('stange',L(kleiderstange),-3.35,3.2,0,1.0);d('bild',L(bild,'kleid'),-3.3,4.1,3.75,.9)
        d('spiegel',L(standspiegel),-1.2,3.35,0,1.0);d('bueste',L(bueste),-.05,3.4,0,1.15);d('regal',L(regalvoll),3.0,3.65,0,.82);d('schachtel',L(hutschachtel,ROSA,CREME,.36),2.2,3.5,3.1,.85,0,'regal');d('schachtel2',L(hutschachtel,SALBEI,CREME,.36),3.75,3.5,3.1,.85,0,'regal')
        d('hutstaender',L(hutstaender),1.02,3.0,0,1.0);d('schuhregal',L(schuhregal),-3.75,1.55,0,.72);d('theke',L(kommode,2.2,1.05,.85,CREME,HONIG,2,ROSA),3.6,1.55,0,.95);d('kasse',L(kasse),3.35,1.45,1.13,.9,0,'theke');d('vase',L(vase),4.25,1.45,1.13,.75,0,'theke')
        d('lampe',[L(haengelampe,LILA),L(haengelampe,LILA,True)],-1.2,2.5,4.1);d('glocke',L(glocke),1.0,3.4,4.05,.9);d('tasche',L(einkaufstasche),2.0,1.25,0,.95);d('hocker',L(hocker,SALBEI),-2.15,1.75,0,.85);d('hase',L(hase),0,0,0)
        vor=[(hutschachtel,(LILA,HONIG,.6),-3.15,-3.4,-.25,1.25),(einkaufstasche,(HONIG,),3.3,-3.4,-.2,1.25)]
    if name=='katzenkorb':
        zimmer('#e6eddc','#c3d3b0','t','#f4e3c4','dielen','#dcb583','#e9cb9e',(CREME,SALBEI,CREME,HONIG));fensterwand(0,3.45,1.05,.8,ROSA)
        d('bank',L(bank,5.6,.85),0,3.1);[d(f'polster{i+1}',L(polster,c),x,3.0,.85,.9,0,'bank') for i,(x,c) in enumerate(((-1.85,ROSA),(0,BLAU),(1.85,HONIG)))];[d(f'polster{i+4}',L(polster,c),x,1.15,0,1.0) for i,(x,c) in enumerate(((-2.35,LILA),(0,SALBEI),(2.35,ROSA)))];[d(f'polster{i+7}',L(polster,c),x,y,0,1.0) for i,(x,y,c) in enumerate(((-7.3,1.45,HONIG),(-5.75,.75,SALBEI),(5.0,1.3,BLAU),(6.55,.5,HONIG),(8.05,1.0,LILA)))]
        d('kratzbaum',L(kratzbaum),-4.05,3.2,0,.95);d('bild',L(bild,'fisch'),-2.4,4.1,3.6,.9);d('regal',L(wandregal,1.9),3.0,4.1,3.0);d('glas',L(leckerliglas),2.6,3.9,3.05,.8,0,'regal');d('kanne',L(milchkanne),3.4,3.9,3.05,.8,0,'regal')
        d('korb',L(D.wollkorb),4.1,3.0,0,1.15);d('igel',L(igel),0,0,0);d('uhr',L(kuckucksuhr),4.35,4.1,3.7,.8);d('kuckuck',L(kuckuck),0,0,0);d('napf',L(napf,ROT),-4.0,1.5,0,.9);d('napf2',L(napf,BLAU,'milch'),-3.75,.75,0,.9);d('maus',L(spielmaus),3.95,1.6,0,1.0);d('ball',L(glockenball),3.75,.7,0,1.0);d('lampe',[L(haengelampe,HONIG),L(haengelampe,HONIG,True)],-3.55,2.5,4.15)
        vor=[(koerbchen,(),-3.2,-3.4,-.35,1.2),(D.wollkorb,(),3.2,-3.4,-.3,1.25)]
    if name=='eisstand':
        import haus as H_;H_.himmel('#a9d3e6','#fdeedd');teil('himmel');group('hh');H_.huegel(-6,10,7,3.0,'#b9d3a0');H_.huegel(-15,9,7.5,2.6,'#a9c78e');H_.huegel(16,9,7.5,2.6,'#b9d3a0');H_.huegel(7,10,8,2.6,'#a9c78e');H_.huegel(0,8.5,9,1.8,'#c3d9a8');H_.wiese('#a5c583','#93b676','#ecd6ae')
        for o in objs():o['teil']={'himmel':'wand','wiese':'boden'}.get(o['teil'],o['teil'])
        d('sonne',L(H_.sonne),-2.9,7,4.75,.95);d('wolke',L(H_.wolke),1.9,7,4.85,.95);d('baum',L(H_.baum),-4.15,3.6,0,1.35);d('baum2',L(H_.baum,'#e8b4b0',False),4.75,4.2,0,1.3);d('zaun',L(H_.zaun),3.0,4.0,0,1.0)
        d('wagen',[L(eiswagen,True),L(eiswagen)],-.2,2.6,0,1.08);d('schild',L(riesenwaffel),-2.35,2.3,0,.95);d('schirm',L(sonnenschirm),3.05,1.9,0,.95);d('brunnen',L(brunnen),-3.95,1.5,0,.8);d('ballons',L(ballons),1.75,2.0,0,.95);d('blumen',L(H_.blumen,((-.25,.5,ROSA),(.0,.7,LILA),(.25,.45,HONIG))),-2.65,.95,0,.9);d('blumen2',L(H_.blumen,((-.25,.5,CREME),(.0,.65,ROT),(.25,.42,BLAU))),4.35,1.1,0,.9)
        d('igel',L(igel),2.15,.75,0,.9);d('vogel',L(vogel),3.4,3.9,.85,.8,0,'zaun');d('pinguin',L(pinguin),0,0,0)
        vor=[(H_.pilz,(ROT,),-3.15,-3.4,-.2,1.7),(pflanze,('#8fb573','#c9857a'),3.25,-3.4,-.35,1.2)]
    if name=='schule':
        zimmer('#fdf0d2','#c9dcc0','k','#e9c3a5','dielen','#dcb583','#e9cb9e',(CREME,ROT,CREME,BLAU,CREME,HONIG));fensterwand(-5.6,3.2,1.05,1.0,SALBEI);group('w2');fensterwand(5.3,3.2,1.05,1.0,SALBEI)
        d('tafel',L(ST.tafel),0,4.05,1.55,1.08);d('uhr',L(kuckucksuhr),2.75,4.1,3.9,.9);d('kuckuck',L(kuckuck),0,0,0);d('bild',L(bild,'sonne'),-2.75,4.1,3.7,.95);d('schulglocke',L(glocke),-3.9,3.5,4.05,.95)
        d('lok',L(FL.lok),-2.3,3.35,0,1.25);d('wagon',L(FL.wagon),-1.1,3.35,0,1.15);d('wagon2',L(FL.wagon,HONIG),-.05,3.35,0,1.15)
        d('schieber',L(ST.rechenschieber),2.35,3.3,0,1.0);d('herzbaum',L(ST.herzbaum),4.35,3.1,0,1.0)
        d('theater',L(FL.theater),-4.35,3.1,0,1.0);d('regal',L(ET_.buecherregal),7.75,3.6,0,1.0) if hasattr(ET_,'buecherregal') else d('regal',L(FL.kiste),7.75,3.5,0,1.0)
        d('pult',L(kommode,1.9,1.05,.85,CREME,HONIG,2,BLAU),-6.9,3.3);d('globus',L(globus),-7.4,3.2,1.2,1.0,0,'pult');d('stifte',L(ST.buntstifte),-6.35,3.2,1.2,.95,0,'pult')
        d('bank1',L(ST.schulbank),-6.1,1.35,0,1.0);d('hocker',L(hocker,ROT),-7.45,1.1,0,.95);d('bank2',L(ST.schulbank),6.0,1.5,0,1.0);d('hocker2',L(hocker,BLAU),7.4,1.2,0,.95);d('heft',L(ST.stempelheft),5.95,1.4,.93,.62,0,'bank2')
        d('ranzen',L(ST.ranzen),-3.75,1.35,0,.95);d('tuete',L(ST.schultuete),-4.8,.95,0,.9);d('eule',[L(eule,True),L(eule)],6.35,3.55,1.38,.8,0,'staender_');d('staender_',L(tischrund,.55,1.3,LILA),6.35,3.6);d('ball',L(glockenball),-2.7,.8,0,1.0);d('maus',L(maus),0,0,0)
        vor=[(ST.ranzen,(),-3.1,-3.4,-.2,1.3),(ST.buntstifte,(),3.25,-3.4,-.2,2.0)]
    if name in('einhornwiese','fruehling'):
        import haus as H_,wiese_teile as WT;fr=name=='fruehling';H_.himmel('#b9dcea' if fr else '#a9d3e6','#fdeedd');teil('himmel');group('hh')
        for q in((-13,9,7.5,2.6,'#c9dca0'),(-5,10,7,3.0,'#b9d3a0'),(5,10,8,2.7,'#d6dfa6'),(14,9,7.5,2.8,'#b9d3a0'),(0,8.5,9,1.7,'#dbe6ae')) if fr else((-14,9,8,3.1,'#a9c78e'),(-5,10,8,2.5,'#b9d3a0'),(5,10,7,3.2,'#a9c78e'),(14,9,8,2.5,'#c3d9a8'),(1,8.5,9,1.7,'#c3d9a8')):H_.huegel(*q)
        H_.wiese('#b3cd86' if fr else '#a5c583','#a2c078' if fr else '#93b676',None if not fr else '#efdcb4')
        for o in objs():o['teil']={'himmel':'wand','wiese':'boden'}.get(o['teil'],o['teil'])
        d('sonne',L(H_.sonne),-2.3 if fr else 3.2,7,4.75,.95);d('wolke',L(H_.wolke),2.4 if fr else -2.4,7,4.85,.95);d('wolke2',L(H_.wolke),-7.6,7,4.6,1.1)
        if fr:
            d('baum',L(H_.baum,'#f3c0cc',False),-4.6,4.0,0,1.35);d('baum2',L(H_.baum,'#cfe0a0',False),8.0,4.2,0,1.3);d('zaun',L(H_.zaun),2.6,4.1,0,1.0);d('zaun2',L(H_.zaun),-6.6,4.1,0,1.0)
            d('stand',L(WT.marktstand),-.3,3.0,0,1.05);d('osterbaum',L(WT.osterbaum),-2.55,2.9,0,1.05);d('orgel',L(WT.drehorgel),2.75,2.7,0,1.1);d('korb',L(WT.hasenkorb),-4.25,2.0,0,.95);d('hase',L(hase),0,0,0);d('huhn',L(WT.huhn),4.55,2.0,0,.95);d('ballons',L(ballons),6.0,2.6,0,1.0)
            d('tulpen',L(WT.tulpen),-6.3,2.6,0,1.05);d('karre',L(WT.schubkarre),7.3,1.7,0,.95);d('blumen',L(H_.blumen,((-.25,.5,HONIG),(.0,.7,CREME),(.25,.45,HONIG))),-2.9,1.05,0,.9);d('blumen2',L(H_.blumen,((-.25,.5,LILA),(.0,.65,ROSA),(.25,.42,LILA))),3.55,.95,0,.9);d('kueken',L(WT.kueken),-7.5,1.2,0,1.0);d('kueken2',L(WT.kueken),5.7,.95,0,1.0);d('gras',L(WT.gras),0,0,0)
            for c in WT.EIER:d('ei_'+c,[L(WT.ei_,c),L(WT.ei_,c,'unten'),L(WT.ei_,c,'oben')],0,0,0)
            vor=[(WT.tulpen,(),-3.3,-3.4,-.5,1.3),(H_.pilz,(ROT,),3.2,-3.4,-.2,1.6)]
        else:
            d('stall',[L(WT.stall),L(WT.stall,True)],-.2,3.4,0,1.12);d('baum',L(H_.baum),-3.6,4.0,0,1.35);d('baum2',L(H_.baum,'#a9c78e'),8.1,4.2,0,1.3);d('zaun',L(H_.zaun),3.1,4.2,0,1.0);d('zaun2',L(H_.zaun),4.75,4.2,0,1.0);d('zaun3',L(H_.zaun),-6.4,4.2,0,1.0);d('zaun4',L(H_.zaun),-8.05,4.2,0,1.0)
            d('album',L(WT.album),2.75,2.7,0,1.0);d('trog',L(WT.trog),4.5,2.9,0,.95);d('schmuckstand',L(WT.schmuckstand),-2.75,2.6,0,.95);d('buersten',L(WT.buersten),-4.35,2.3,0,.9);d('heu',L(WT.heu),6.2,2.9,0,1.0);d('beet',L(WT.beet),7.5,1.7,0,.95);d('teich',L(WT.teich),-6.9,1.9,0,1.05);d('frosch',L(WT.frosch),-5.65,1.3,0,.95);d('seepferd',L(WT.seepferd),0,0,0);d('huerde',L(WT.huerde),5.4,1.0,0,.95)
            d('blumen',L(H_.blumen,((-.25,.5,ROSA),(.0,.7,LILA),(.25,.45,HONIG))),-3.3,1.0,0,.9);d('blumen2',L(H_.blumen,((-.25,.5,CREME),(.0,.65,ROT),(.25,.42,BLAU))),3.6,1.2,0,.9);d('pilz',L(H_.pilz,LILA),-7.9,3.3,0,1.1)
            vor=[(H_.pilz,(ROT,),-3.15,-3.4,-.2,1.7),(H_.blumen,(((-.25,.5,ROSA),(.0,.7,CREME),(.25,.45,LILA)),),3.2,-3.4,-.3,1.8)]
    if name in('sommer','herbst','winter'):
        import haus as H_,jahr_teile as JT;vor=JT.baue(name,d,H_)
    if name=='eis':
        teil('wand');teil('boden');d('theke',L(theke),0,0,.0001);d('markise',L(markise,12,1.2,26),0,-2.2,4.45,1)
        for s in EIS:d('kugel_'+s,L(kugel,s),0,0,0);d('wanne_'+s,L(eiswanne,s),0,0,0)
        for n,f in dict(waffel=L(waffel),becher=L(eisbecher),sosse_rot=L(sosse,ROT),sosse_schoko=L(sosse,'#7a4a30'),streusel=L(streusel),kirsche=L(kirsche),flasche_rot=L(flasche,ROT),flasche_schoko=L(flasche,'#8a5a3c'),dose=L(streudose),sosse_karamell=L(sosse,'#d9944a'),sosse_blau=L(sosse,'#7fb4dc'),flasche_karamell=L(flasche,'#d9944a'),flasche_blau=L(flasche,'#7fb4dc'),gummi=L(gummi),dose_gummi=L(gummidose),kunde_hase=L(hase),kunde_igel=L(igel),kunde_pinguin=L(pinguin),kunde_eule=L(eule)).items():d(n,f,0,0,0)
    if name=='back':
        teil('wand');teil('boden');D_=dict(schneebesen=L(schneebesen),mehl=L(mehl),ei=L(ei),butter=L(butter),milch=L(milchkanne),torte=L(torte),sahne=L(sahne),erdbeere=L(erdbeere),blaubeere=L(blaubeere),herz=L(tortenherz),stern=L(tortenstern),blume=L(zuckerblume),blume2=L(zuckerblume,ROSA),kerze=L(kerze),linse=L(linse),linse2=L(linse,SALBEI),keks=L(keks),kirsche=L(kirsche))
        for n,f in D_.items():d(n,f,0,0,0)
        d('schuessel',[L(schuesselbig,i) for i in range(4)],0,0,0);d('form',[L(backform,i) for i in range(3)],0,0,0);d('ofen',[L(ofen,i) for i in range(3)],0,0,0)
        for c in('erdbeer','schoko','vanille','himmel'):d('guss_'+c,L(tortenguss,c),0,0,0);d('stueck_'+c,L(tortenstueck,c),0,0,0)
    if name=='sachen':
        teil('wand');teil('boden')
        for n,f in dict(tee=L(fuellung,'#b9783f'),wasser=L(fuellung,'#8ec3dd'),milch=L(fuellung,'#fffaf2'),kakao=L(fuellung,'#7a4a30'),marmelade=L(fuellung,ROT),erdbeere=L(erdbeere),stueck=L(tortenstueck),fischkeks=L(fischkeks),ballon=L(ballon),ballon2=L(ballon,BLAU),blume=L(handblume),apfel=L(apfel),keks=L(keks),toast=L(toast)).items():d(n,f,0,0,0)
        for n in 'banane orange kiwi birne blaubeere smoothie smoothiesaft suppe suppesaft trank tranksaft plueschhase plueschhasesaft plueschbaer plueschbaersaft plueschfisch plueschfischsaft pilz sternchen federchen'.split():d(n,L(globals()[n]),0,0,0)
        for n,f in FL.FREI.items():d(n,f,0,0,0)
    if name=='back':
        for n in('schokolade','nuss','zitrone','karotte'):d(n,FL.FREI[n],0,0,0)
        d('honig',L(FL.honig),0,0,0);d('banane',L(banane),0,0,0)
        for a in('rund','herz','hoch'):
            for t in('platte','creme','boden','guss'):d(f'{a}_{t}',L(torte2,a,t),0,0,0)
        for t in('creme','boden','guss'):d(f'keil_{t}',L(keil2,t),0,0,0)
        for t in(2,3,4,5):d(f'teig_{t}',L(teigweiss,t),0,0,0)
    if name=='schlosshalle':import insel_schloss as SL;return R,SL.halle(d)
    if 'sys' and os.environ.get('BW')=='2800':FL.plus(name,d)
    return R,vor
def wollkorb():
    a=np.linspace(0,2*np.pi,60)
    for j in range(5):r_(np.stack([(.42+.03*j)*np.cos(a),(.42+.03*j)*np.sin(a),0*a+.07+j*.1],-1),.06,(HOLZ,'#cf9d66')[j%2])
    [b_((x,y,.62),.26,c,18) for x,y,c in((-.2,-.1,BLAU),(.22,-.05,HONIG),(0,.2,ROSA))]
D.wollkorb=wollkorb
def handtuchkorb():wollkorb_(( ROSA,CREME,BLAU))
def wollkorb_(cs):
    a=np.linspace(0,2*np.pi,60)
    for j in range(6):r_(np.stack([(.62+.03*j)*np.cos(a),(.62+.03*j)*np.sin(a),0*a+.08+j*.12],-1),.075,(HOLZ,'#cf9d66')[j%2])
    [s_([cap((x-.25,y,.8+i*.2),(x+.25,y,.85+i*.2),.17,.17)],cs[i],.02,.02) for i,(x,y) in enumerate(((-.2,-.1),(.2,-.1),(0,.05)))]
def buch_stapel():[x_((.04*(-1)**i,0,.12+i*.24),(1.1-.1*i,.8,.22),c,.04,(0,0,.1*(-1)**i)) for i,c in enumerate((ROT,BLAU,HONIG,SALBEI))]
def stuhlrueck():stuhl(ROSA)
def kerzen():[lathe([(.01,0),(.2,0),(.2,h),(.01,h+.03)],c,F(),(x,y,0)) for x,y,h,c in((-.3,0,.9,CREME),(.15,-.15,.6,LILA),(.4,.15,1.15,ROSA))]
if __name__=='__main__':
    name,was=sys.argv[1:3];unschaerfe(1.0,12.6);R,vor=raum(name);erst=[];auf={}
    for n,fs,x,y,z,s,rot,a in R:
        frei=(x,y,z)==(0,0,0)
        for i,f in enumerate(fs):
            t=f'd_{n}'+(f'_{i}' if len(fs)>1 else '');teil(t);drehung(rot);g=group(n,(x,y,z),rot,s);fein(1 if s<1.6 and n not in('lampe','leuchter') else 0);f();G.cur=g
            if not i and not frei:erst.append(t)
        if a:auf.setdefault(a,[]).append(f'd_{n}'+('_0' if len(fs)>1 else ''))
    drehung(0);teil('vorne')
    for f,a,x,y,z,s in vor:group('v',(x,y,z),0,s);G.dens,G.L,G.r=9000,.055,.0016;f(*a)
    P={n:[*[round(q,1) for q in proj((x,y,z))],round(proj((x,y,0))[1],1)] for n,fs,x,y,z,s,rot,a in R if (x,y,z)!=(0,0,0)};P['_fuss']=proj((0,0,0));P['_horizont']=proj((0,1e5,3.7));B_={n:P[n][2] for n in P if n[0]!='_'}
    P['_auf']=[n for n,*_,a in R if a]
    P['_folge']=[n for n,*_ in sorted(((n,(B_[a]+.5 if a else B_[n])) for n,fs,x,y,z,s,rot,a in R if n in B_),key=lambda t:t[1])]
    json.dump(P,open(f'{ROH}/{name}_punkte.json','w'))
    if was=='punkte':sys.exit()
    if was=='probe':ebene(f'{name}_probe',['wand','boden','vorne']+erst,voll=True)
    elif was=='haus':ebene(f'{name}_haus',['wand','boden']+erst,voll=True)
    else:
        j={'wand':(['wand'],erst+['boden'],1,None),'boden':(['boden'],erst,1,None),'vorne':(['vorne'],[],0,None)}
        for n,fs,x,y,z,s,rot,a in R:
            for i in range(len(fs)):t=f'd_{n}'+(f'_{i}' if len(fs)>1 else '');j[t]=([t],[],0,(0,0,0) if (x,y,z)==(0,0,0) else None)
        j['wand']=(['wand'],[t for t in erst if t[2:].removesuffix('_0') not in LOS[name]+('haarbuerste','zahnbuerste','muetze_','gitarre','kissen2','eimer','hocker','schaukel','laufrad','schaukelpferd')]+['boden'],1,None);j['boden']=(['boden'],[t for t in erst if t[2:].removesuffix('_0') not in LOS[name]+('haarbuerste','zahnbuerste','muetze_','gitarre','kissen2','eimer','hocker','schaukel','laufrad','schaukelpferd')],1,None)
        for k in j:
            klein=[(g_,g_.scale.copy()) for g_ in bpy.data.objects if k=='wand' and name!='ankleide' and g_.type=='EMPTY' and g_.name.split('.')[0] in HAENGT]
            klein+=[(g_,g_.scale.copy()) for g_ in bpy.data.objects if k=='wand' and name=='ankleide' and g_.type=='EMPTY' and g_.name.split('.')[0] in('bild','bild2','glocke')]
            for g_,sc in klein:g_.scale=sc*.86
            if was=='alles' or (was=='neu' and k.startswith('d_') and not os.path.exists(f'{ROH}/{name}_{k}.png')) or any(k==w or (w.endswith('*') and k.startswith(w[:-1])) for w in was.split(',')):z,sch,v,ref=j[k];ebene(f'{name}_{k}',z,sch,['wand'] if k=='boden' else ['d_wanne'] if k=='d_schaum' else [k.replace('creme','boden')] if name=='back' and k.endswith('_creme') else ['d_schuessel_0'] if k in('d_teig_2','d_teig_3') else ['d_form_0'] if k in('d_teig_4','d_teig_5') else [],voll=bool(v),ref=ref)
            for g_,sc in klein:g_.scale=sc
