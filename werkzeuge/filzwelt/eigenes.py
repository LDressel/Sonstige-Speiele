"""Helenas eigenes Zimmer: Tapeten, Böden, Möbel zum Aufstellen und das Baumhaus.
Aufruf: python eigenes.py moebel [name,name*] | w_<tapete> | b_<boden> | baumhaus | namen      Liste und Verhalten im Spiel: filzwelt/daten/moebel.js"""
import sys
import raeume as R
from raeume import *
YB=2.6;YWD=4.1;LILA_=LILA
from eigenes_teile import *
import schule_teile as ST,wortbilder as WB,wiese_teile as WT
import zimmer as Z                                                # zuletzt, sonst überschreibt eine Zahl namens H das Haus
import haus as H
def fenster_():
    alt=R.teil,R.group;R.teil=lambda n:None;o=G.cur;R.group=lambda *a:o;R.fensterwand(0,0,.95,.95,ROSA);R.teil,R.group=alt
def aus_zimmer(f,merk=None):
    def g():
        o=G.cur;alt=Z.T,Z.teil;Z.T=lambda *a,**k:setattr(G,'cur',o);t0=G.tag;akt=[True]
        def teil_(n):akt[0]=merk is None or n==merk;G.tag=t0 if akt[0] else 'weg'
        Z.teil=teil_;f();Z.T,Z.teil=alt;G.tag=t0
    return g
# name -> (Zustände, Ort: b Boden, w Wand, d Decke, t Teppich, Größe)
M={
 'sofa_blau':([L(sofa)],'b'),'sofa_rosa':([L(sofa,'#e2a0ac')],'b'),'sofa_salbei':([L(sofa,'#a5bf98')],'b'),'bett':([aus_zimmer(Z.bett)],'b',.92),'himmelbett':([himmelbett],'b'),'stuhl_rosa':([L(stuhl)],'b'),'stuhl_blau':([L(stuhl,BLAU)],'b'),'hocker':([L(hocker)],'b'),'sitzkissen':([L(polster,LILA)],'b',.9),'koerbchen':([L(koerbchen)],'b'),
 'tisch':([L(tischrund,.75,.95)],'b'),'esstisch':([L(esstisch,2.6)],'b'),'kommode_rosa':([L(kommode,1.8,1.1,.8,CREME,HONIG,2,ROSA)],'b'),'kommode_blau':([L(kommode,1.8,1.1,.8,CREME,HONIG,2,BLAU)],'b'),'buecherregal':([L(buecherregal)],'b'),'schrank':([aus_zimmer(Z.schrank,'schrank')],'b'),'truhe':([L(truhe),L(truhe,True)],'b'),'standspiegel':([L(standspiegel)],'b'),
 'lampe':([aus_zimmer(Z.lampe,'lampe_aus'),aus_zimmer(Z.lampe,'lampe_an')],'b'),'haenge_rosa':([L(haengelampe,ROSA),L(haengelampe,ROSA,True)],'d'),'haenge_blau':([L(haengelampe,BLAU),L(haengelampe,BLAU,True)],'d'),'leuchter':([L(kronleuchter),L(kronleuchter,True)],'d',.8),'mond':([L(mond),L(mond,True)],'d',.8),
 'fenster':([fenster_],'w'),'rundfenster':([rundfenster],'w'),'bild_herz':([L(bild,'herz')],'w'),'bild_sonne':([L(bild,'sonne')],'w'),'bild_blume':([L(bild,'blume')],'w'),'bild_fisch':([L(bild,'fisch')],'w'),'kuckucksuhr':([L(kuckucksuhr)],'w'),'spiegel':([L(spiegel)],'w'),'regalbrett':([L(wandregal,1.9)],'w'),'girlande':([girlande],'w'),'wandsterne':([wandsterne],'w'),'regenbogen':([regenbogenbild],'w'),
 'pflanze':([L(pflanze,'#8fb573','#c9857a')],'b',.9),'pflanze_lila':([L(pflanze,'#7fa863',LILA)],'b',.9),'vase':([L(vase)],'b'),'globus':([L(globus)],'b'),'aquarium':([L(aquarium)],'b'),'kamin':([L(kamin),L(kamin,True)],'b'),'standuhr':([L(standuhr)],'b'),'klavier':([L(klavier)],'b'),'plattenspieler':([L(plattenspieler)],'b'),'teleskop':([L(teleskop)],'b'),'brunnen':([L(brunnen)],'b',.9),'baum':([L(H.baum)],'b',.8),'schneemann':([L(H.schneemann)] if hasattr(H,'schneemann') else [L(schneemann)],'b'),
 'teddy':([lambda:Z.teddy((0,0,0),1.0)],'b'),'ball':([L(glockenball)],'b'),'kissen_honig':([L(kissen,HONIG,ROT)],'b'),'kissen_rosa':([L(kissen,ROSA,CREME)],'b'),'tipi':([tipi],'b'),'rutsche':([rutsche],'b'),'baellebad':([baellebad],'b'),'karton':([L(karton)],'b'),'tunnel':([L(tunnel)],'b'),'kratzbaum':([L(kratzbaum)],'b'),'geschenk':([L(geschenk)],'b'),'podest':([L(podest)],'b'),
 'drache':([drache],'b'),'fisch':([L(fisch)],'b'),'fisch2':([L(fisch,ROSA)],'b'),
 'teppich_bunt':([L(rundteppich,(BLAU,CREME,HONIG,CREME,ROSA,CREME))],'t'),'teppich_rosa':([L(rundteppich,(CREME,ROSA,CREME,ROSA))],'t'),'teppich_blau':([L(rundteppich,(BLAU,CREME,BLAU))],'t'),'teppich_salbei':([L(rundteppich,(SALBEI,CREME,SALBEI,HONIG))],'t'),'teppich_herz':([L(rundteppich,(CREME,ROT,ROSA),True)],'t'),
 'farbeimer':([farbeimer],'b'),
 # ab hier Filzschule: gegen Scheine (Atlas eigenes_neu)
 'thron':([ST.thron],'b',.95),'muschelsofa':([ST.muschelsofa],'b'),'pilzhocker':([ST.pilzhocker],'b'),'schulbank':([ST.schulbank],'b'),'tafel':([ST.tafel],'w',.8),
 'wolkenlampe':([ST.wolkenlampe,L(ST.wolkenlampe,True)],'d',.9),'sternlampe':([ST.sternlampe,L(ST.sternlampe,True)],'d',.85),'pilzlampe':([ST.pilzlampe,L(ST.pilzlampe,True)],'b',1.0),'wimpel':([ST.wimpel],'w'),
 'burg':([ST.burg],'b',.95),'puppenhaus':([ST.puppenhaus],'b',.9),'feentanne':([ST.feentanne],'b',1.0),'schaukelpferd':([FL.schaukelpferd],'b',.95),'theater':([FL.theater],'b',.95),'trommel':([FL.trommel],'b',1.0),'xylophon':([FL.xylophon],'b',.9),'karussell':([FL.karussell],'b',.8),'rakete':([FL.rakete],'b',1.0),'staffelei':([L(FL.staffelei,2)],'b',.95),'popcornmaschine':([FL.popcornmaschine],'b',.95),'kaugummi':([FL.kaugummi],'b',1.0),'zuckerstand':([FL.zuckerstand],'b',.85),
 'dino':([WB.dino],'b',.95),'elefant':([WB.elefant],'b',.8),'puppe':([WB.puppe],'b',.8),'boot':([WB.boot],'b',.8),'auto':([WB.auto],'b',.85),'ufo':([WB.ufo],'d',.9),
 'teppich_regenbogen':([L(rundteppich,(ROT,'#e8a05a','#f6d06a','#9cc08a','#8fb8d4','#b9a0d2'))],'t'),'teppich_lila':([L(rundteppich,(LILA,CREME,LILA,ROSA),True)],'t'),
}
# ---- Tapeten und Böden ----
W=dict(creme=('#fbf0dc','#fbf0dc','','#efe0c6'),herzen=('#fae3e4','#eeb0ba','h','#fbeee4'),streifen=('#e3eef0','#b6d0da','s','#fbf0dc'),punkte=('#e4eddb','#b3cba2','d','#fbf0dc'),sterne=('#c5b8de','#f2d98c','t','#a89ac6'),blumen=('#fdf1da','#eda7a7','b','#cfdcc6'),wolken=('#bcdcea','#ffffff','w','#eef4f3'),sonne=('#fbe3a4','#f2b968','k','#fbf0dc'),mint=('#cfe6da','#f6e2a0','t','#fbf0dc'),beere=('#dccbf0','#fff6ea','h','#fbf0dc'))
BO=dict(hell=('dielen','#e8cda4','#dfbd8f'),dunkel=('dielen','#b17f54','#c08d5f'),rosa=('fliesen','#fbefe2','#e8a9ae'),blau=('fliesen','#fbf3ea','#a9c6d6'),lila=('dielen','#cbbbe0','#d9cdea'),wiese=('wiese','#a9c78e','#93b877'))
_f=R.farbe
def farbe2(a,b,art):
    if art in'sdhktt' and art:return _f(a,b,art)
    def f(x,z):
        A=np.tile(lin(a),(len(x),1))
        if not art:return A
        if art=='b':
            q=z*1.35;p=x*1.35+.5*(np.floor(q)%2);u=p%1-.5;v=q%1-.5;r=np.hypot(u,v);an=np.arctan2(v,u);A=mix(A,lin(b),(.2*(.72+.28*np.cos(5*an))-r)*30);return mix(A,lin('#f2c14e'),(.055-r)*40)
        q=z*.85;p=x*.62+.5*(np.floor(q)%2);u=(p%1-.5)/.62;v=(q%1-.5)/.85;d=np.minimum.reduce([np.hypot(u-cx,(v-cz))-r for cx,cz,r in((-.24,-.02,.15),(0,.06,.21),(.24,-.02,.15),(0,-.05,.16))]);return mix(A,lin(b),-d*26)
    return f
R.farbe=farbe2
# ---- Baumhaus: steht im linken Baum der Hausansicht ----
def baumhaus(x,z,b,h):                                                          # Öffnung b x h, Mitte (0,0)
    for s in(-1,1):x_((s*(b/2+.055),0,0),(.11,.7,h+.1),HOLZ,.03)
    x_((0,.36,0),(b,.05,h),'#8a6a50',.01);x_((0,-.06,-h/2-.07),(b+.5,.95,.13),HOLZ,.04);x_((0,0,h/2+.05),(b+.24,.75,.1),HOLZ,.03)
    for s in(-1,1):x_((s*(b/4+.05),-.02,h/2+.32),(b*.78,.95,.09),ROSA,.03,(0,s*.62,0))
    s_([ell((0,.05,h/2+.22),(b*.36,.2,.18))],CREME,.02,.02);herz(0,-.2,h/2+.24,.1,ROT,.2);[b_((s*(b/2+.2),-.4,h/2+.05),.05,CREME,10) for s in(-1,1)]
    for y in(-.05,):[r_([(q,-.5,-h/2-.1),(q,-.5,-h/2-1.45)],.032,HOLZ) for q in(.12,.42)];[r_([(.12,-.5,-h/2-.3-i*.24),(.42,-.5,-h/2-.3-i*.24)],.028,HONIG) for i in range(5)]
if __name__=='__main__':
    was=sys.argv[1];unschaerfe(1.6,12.6)
    if was=='namen':print(' '.join(M));sys.exit()
    if was=='moebel':
        nur=sys.argv[2].split(',') if len(sys.argv)>2 else ['*'];P={'_horizont':proj((0,1e5,3.7)),'_fuss':proj((0,0,0)),'_folge':[],'_auf':[],'boden':proj((0,YB,0)),'decke':proj((0,2.6,4.05)),'wandfuss':proj((0,R.YW,0))};json.dump(P,open(f'{ROH}/eigenes_punkte.json','w'))
        for n,v in M.items():
            if not any(n==q or q.endswith('*') and n.startswith(q[:-1]) for q in nur):continue
            fs,art=v[0],v[1];s=v[2] if len(v)>2 else 1;ort={'b':(0,YB,0),'w':(0,YWD,3.0),'d':(0,2.6,4.05),'t':(0,0,0)}[art]
            for i,f in enumerate(fs):
                t=f'd_{n}'+(f'_{i}' if len(fs)>1 else '');teil(t);g=group(n,ort,0,s);fein(1);f();ebene('eigenes_'+t,[t],[],0,voll=False,ref=ort) if 0 else ebene('eigenes_'+t,[t],[],[],False,ort)
                for o in [o for o in objs()]:bpy.data.objects.remove(o,do_unlink=True)
    elif was[:2]=='w_':a,b,art,l=W[was[2:]];zimmer(a,b,art,l,'dielen','#e8cda4','#dfbd8f');ebene('eigenes_'+was,['wand'],['boden'],[],True)
    elif was[:2]=='b_':
        art,a,b=BO[was[2:]];zimmer('#fbf0dc','#fbf0dc','','#fbf0dc','fliesen' if art=='wiese' else art,a,b)
        if art=='wiese':
            for o in [o for o in objs() if o.get('teil')=='boden']:bpy.data.objects.remove(o,do_unlink=True)
            teil('boden');group('g');G.cap=260000;G.dens,G.L,G.r=9000,.13,.003;G.vd=np.array([0,.4,-1.]);V,Fa,u,w=grid(300,200,lambda u,w:(-8.5+17*u/(2*np.pi),YW-.1-9.*w,0*u+.03*np.sin(u*9)*np.sin(w*17)),wrap=False);mesh(V,Fa,mix(np.tile(lin(a),(len(V),1)),lin(b),np.sin(V[:,0]*1.7)*np.sin(V[:,1]*2.1)*2+.5),F());r=np.random.default_rng(2);G.vd=np.array([0,1.,0])
            for i in range(46):x,y=r.uniform(-6,6),r.uniform(-4,3.8);c=(ROSA,CREME,LILA,HONIG)[i%4];[b_((x+.07*math.cos(q),y+.05*math.sin(q),.13),(.05,.04,.03),c,8) for q in np.arange(5)*1.2566];b_((x,y,.15),.03,'#f2c14e',8)
        ebene('eigenes_'+was,['boden'],[],['wand'],True)
    elif was=='baumhaus':
        x,y,z,b,h=-3.62,1.05,2.3,.84,.64;teil('d_baumhaus');group('bh',(x,y,z));fein(1);baumhaus(x,z,b,h);ebene('haus_d_baumhaus',['d_baumhaus'],[],[],False,None)
        a=proj((x-b/2,y-.36,z+h/2));c=proj((x+b/2,y-.36,z-h/2));json.dump([round(q,1) for q in(*a,c[0]-a[0],c[1]-a[1])],open(f'{ROH}/baumhaus_fenster.json','w'));print('Fenster',a,c)
