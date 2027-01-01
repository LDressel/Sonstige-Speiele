"""Macht aus roh/*.png die WebP-Bilder des Spiels und bilder.json (Name -> Atlas, Ausschnitt, Lage).
Aufruf: python packe.py (alles) | python packe.py inseln"""
import re,json,glob,os,sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));R=H+'/roh/';Z=H+'/../../filzwelt/bilder/';os.makedirs(Z,exist_ok=True);T={}
RAEUME='kueche bad wohnzimmer esszimmer katzenzimmer dachboden ankleide'.split();ORTE='boutique katzenkorb eisstand einhornwiese fruehling sommer herbst winter schule'.split();EINHORN='rosalie minze flocke goldi zimt klee luna perle veilchen stella pfirsich regenbogen'.split();KATZEN='schnee mohrle woelkchen karamell kruemel watte zimtstern minka himmelblau pistazie sternchen'.split();POOL=ThreadPoolExecutor(5);JOBS=[]
def sichere(im,pfad,**k):JOBS.append(POOL.submit(lambda:(im.save(pfad,method=6,**k),print(os.path.basename(pfad),im.size,os.path.getsize(pfad)//1024,'KB'))))
da=lambda n:os.path.exists(R+n+'.png')
def lies(n):return Image.open(R+n+'.png').convert('RGBA'),json.load(open(R+n+'.json'))
def zu(a,m):
    al=np.array(a)[...,3]>5;ys=np.where(al.any(1))[0];xs=np.where(al.any(0))[0];b=(int(xs[0]),int(ys[0]),int(xs[-1])+1,int(ys[-1])+1);return a.crop(b),dict(m,x=m['x']+b[0]/m['k'],y=m['y']+b[1]/m['k'])
def eintrag(n,at,x,y,a,m):T[n]=[at,x,y,a.width,a.height,round(m['x'],2),round(m['y'],2),round(a.width/m['k'],2),round(a.height/m['k'],2)]
def kleiner(a,m,f):return (a,m) if f==1 else (a.resize((max(1,round(a.width*f)),max(1,round(a.height*f))),Image.LANCZOS),dict(m,k=m['k']*f))
def atlas(name,liste,q=84,breite=2048,f=1):
    L=sorted([(n,*kleiner(a,m,f)) for n,a,m in liste],key=lambda t:-t[1].height);x=y=h=0;pos=[];breite=min(breite,max(max(a.width for _,a,_ in L)+3,breite))
    for n,a,m in L:
        if x+a.width+3>breite:x=0;y+=h;h=0
        pos.append((x,y));x+=a.width+3;h=max(h,a.height+3)
    im=Image.new('RGBA',(breite,y+h))
    for (n,a,m),(x,y) in zip(L,pos):im.paste(a,(x,y));eintrag(n,name,x,y,a,m)
    sichere(im,Z+name+'.webp',quality=q,alpha_quality=90)
def gras_heilen(a):
    """Schwarze Löcher in der Wiese (Schatten unter dem, was im Boden steckt) mit Gras von weiter unten zudecken."""
    import numpy as np
    from scipy import ndimage as nd
    v=np.array(a).astype(float);d=(v[...,:3].max(-1)<60)&(v[...,3]>200);w=nd.gaussian_filter(nd.binary_dilation(nd.binary_opening(d,iterations=2),iterations=14).astype(float),5)[...,None]
    h=130;u=np.concatenate([v[h:],v[-h:]]);v[...,:3]=v[...,:3]*(1-w)+u[...,:3]*w;return Image.fromarray(v.round().astype('uint8'))
def flaeche(n,q=78,deckend=False,grund='#b08a60',als=None):
    if not da(n):return print('FEHLT',n)
    a,m=lies(n);a,m=zu(gras_heilen(a) if n in('einhornwiese_boden','fruehling_boden','sommer_boden','herbst_boden','winter_boden') else a,m);a=Image.alpha_composite(Image.new('RGBA',a.size,grund),a).convert('RGB') if deckend else a;als=als or n;sichere(a,Z+als+'.webp',quality=q,alpha_quality=88);eintrag(als,als,0,0,a,m)
namen=lambda p:sorted(os.path.basename(f)[:-4] for f in glob.glob(R+p+'*.png'));stuecke=lambda L:[(n,*zu(*lies(n))) for n in L]
def ganz(k):
    T_=[lies(f'{k}_{t}') for t in('schwanz','koerper','kopf_offen')];q=T_[0][1]['k'];x=min(m['x'] for _,m in T_);y=min(m['y'] for _,m in T_);im=Image.new('RGBA',(max(round((m['x']-x)*q)+a.width for a,m in T_),max(round((m['y']-y)*q)+a.height for a,m in T_)))
    for a,m in T_:
        s=Image.new('RGBA',im.size);s.paste(a,(round((m['x']-x)*q),round((m['y']-y)*q)));im=Image.alpha_composite(im,s)
    return ('ganz_'+k,*zu(im,dict(T_[0][1],x=x,y=y)))
def ganzes(k):
    T_=[lies(f'{k}_e_{t}') for t in('schweif','bein0','bein2','koerper','bein3','bein1','kopf_offen')];q=T_[0][1]['k'];x=min(m['x'] for _,m in T_);y=min(m['y'] for _,m in T_);im=Image.new('RGBA',(max(round((m['x']-x)*q)+a.width for a,m in T_),max(round((m['y']-y)*q)+a.height for a,m in T_)))
    for a,m in T_:s=Image.new('RGBA',im.size);s.paste(a,(round((m['x']-x)*q),round((m['y']-y)*q)));im=Image.alpha_composite(im,s)
    return ('ganz_'+k,*kleiner(*zu(im,dict(T_[0][1],x=x,y=y)),.52))
def geldschein(n,wert,tier,f):
    """Leerer Filzschein + Filztier + große Zahl."""
    a,m=zu(*lies(n));a=a.copy()
    for (b,_),x,h in(((tier[1],0),.3,.74),((zu(*lies(f'wort_d_z_{wert}'))),.69,.62)):q=min(a.height*h/b.height,a.width*.4/b.width);b=b.resize((round(b.width*q),round(b.height*q)),Image.LANCZOS);a.alpha_composite(b,(round(a.width*x-b.width/2),round(a.height*.5-b.height/2)))
    return ('geld_'+str(wert),*kleiner(a,dict(m,x=-a.width/2/m['k'],y=-a.height/2/m['k']),f))
INSELK=re.findall(r"'((?:kleid|oben|unten|umhang|schuhe|kette|arm|hut)_\w+)':lambda|'((?:unten|schuhe|oben)_\w+)':\w",open('insel_kleider.py').read());INSELK={'_'.join(x) .strip('_') for x in INSELK}   # Südsee-Kleidung
inselk=lambda n:'_'.join(n.split('_')[1:3]) in INSELK
def inseln():
    """Bootsfahrt: Meer in Schichten, Inseln und Tiere, Boot (auch am Haus), Geldbeutel."""
    flaeche('meer_himmel',78,True,'#8fcdd0');[flaeche(f'meer_w{i}',76) for i in range(7)]
    am_haus=('meer_d_steg',);atlas('meer_dinge',stuecke([n for n in namen('meer_d_') if n not in am_haus]));atlas('boot_dinge',stuecke(namen('boot_d_')+list(am_haus)),84,1024)
    for r in('strand','camp'):flaeche(r+'_sand',76);atlas(r+'_dinge',stuecke([n for n in namen(r+'_d_') if n!='camp_d_schild_strand' or r=='camp']),84,2048)
    flaeche('krone_sand',76);flaeche('bambus_innen',78);[atlas(r+'_dinge',stuecke(namen(r+'_d_')),84,2048) for r in('krone','ball')];atlas('kleidung4',stuecke([n for n in namen('k_') if inselk(n)]),84,3000)
    flaeche('cafe_sand',76);flaeche('koch_innen',78,True,'#f3dcbc');flaeche('koch_tisch',55);atlas('cafe_dinge',stuecke(namen('cafe_d_')));KG=('_eisen','_deckel','_schuessel','_pfanne','_ofen','_kelle','_besen','_nudel','_teigkugel','_brett');koch=namen('koch_d_');atlas('koch_geraete',stuecke([n for n in koch if any('koch_d'+g in n for g in KG)]),78);atlas('koch_essen',stuecke([n for n in koch if not any('koch_d'+g in n for g in KG)]),80)
    atlas('geld_dinge',stuecke([n for n in namen('geld_d_') if '_note' not in n])+[geldschein('geld_d_note5',5,ganz('tiger'),1),geldschein('geld_d_note10',10,ganzes('rosalie'),1)],84,2048)
def bildchen(lagen,g=200):
    """Kleines Bild aus mehreren Teilen: (Name, x, y, Größe, Drehung), Mitte und Größe in Pixeln, Größe = längste Seite."""
    o=Image.new('RGBA',(g*3,g*3))
    for n,x,y,s,w in lagen:
        a,_=zu(*lies(n));q=s/max(a.size);a=a.resize((max(1,round(a.width*q)),max(1,round(a.height*q))),Image.LANCZOS).rotate(w,Image.BICUBIC,expand=True);o.alpha_composite(a,(round(1.5*g+x-a.width/2),round(1.5*g+y-a.height/2)))
    a=o.crop(o.getbbox());a.thumbnail((g,g),Image.LANCZOS);return a,dict(x=-a.width/2,y=-a.height/2,k=1.)
def boot():
    T_=[lies('boot_d_'+t) for t in('hinten','mast','vorn')];q=T_[0][1]['k'];x=min(m['x'] for _,m in T_);y=min(m['y'] for _,m in T_);im=Image.new('RGBA',(max(round((m['x']-x)*q)+a.width for a,m in T_),max(round((m['y']-y)*q)+a.height for a,m in T_)))
    for a,m in T_:s=Image.new('RGBA',im.size);s.paste(a,(round((m['x']-x)*q),round((m['y']-y)*q)));im=Image.alpha_composite(im,s)
    a=im.crop(im.getbbox());a.thumbnail((200,200),Image.LANCZOS);return a,dict(x=-a.width/2,y=-a.height/2,k=1.)
def wunschbilder():
    """Bilder für die Sprechblasen, immer geladen (daten/wuensche.js)."""
    K='koch_d_';B=dict(
     springen=[('strand_d_palme3',-55,-30,250,0),('strand_d_platsch',50,55,190,0)],angeln=[('strand_d_rute',-25,0,265,-38),('strand_d_fisch_orange',62,48,150,-12)],marsh=[('camp_d_flammen',0,-15,170,0),('camp_d_feuer_0',0,72,215,0),('camp_d_marsh_0',62,-68,82,12)],tanzen=[('ball_d_ukulele',-15,10,220,0),('ball_d_note',75,-60,90,0)],
     waffel=[(K+'waffel_herz',0,0,230,0),(K+'sahne',0,8,95,0),(K+'erdbeere',-50,-32,66,-15),(K+'erdbeere',50,-32,66,15),(K+'erdbeere',0,62,66,0)],hotdog=[(K+'brot',0,0,260,0),(K+'wurst_1',0,0,235,0),(K+'gurke',-55,0,50,0),(K+'gurke',0,2,50,0),(K+'gurke',55,0,50,0)],
     burger=[(K+'b_unten',0,72,215,0),(K+'b_bratling',0,45,215,0),(K+'b_kaese',0,26,225,0),(K+'b_tomate',0,10,205,0),(K+'b_salat',0,-6,235,0),(K+'b_oben',0,-48,220,0)],
     pizza=[(K+'p_boden',0,0,240,0),(K+'p_sosse',0,0,205,0)]+[(K+'salami',x,y,58,0) for x,y in((-48,-38),(42,-48),(58,30),(-8,12),(-52,48))]+[(K+'basilikum',x,y,42,w) for x,y,w in((0,-55,0),(20,62,40))],
     taco=[(K+'taco_hart_hinten',0,-14,230,0)]+[(K+n,x,-52-10*(1-abs(x)/70),70,0) for x,n in((-62,'salat'),(-25,'tomate'),(12,'hack'),(50,'salat'))]+[(K+'taco_hart_vorn',0,14,230,0)],thron=[('schloss_d_perlthron',0,0,200,0)])
    atlas('wuensche',[('wunsch_'+n,*bildchen(l)) for n,l in B.items()]+[('wunsch_boot',*boot())],84,1024)
SCHLOSSKATZEN='kroenchen graf roeschen bernstein saphir koralle mondschein rubina samtpfote smaragd'.split()
def knopf(n,als):
    a,_=zu(*lies(n));a.thumbnail((190,190),Image.LANCZOS);o=Image.new('RGBA',(200,200));o.alpha_composite(a,((200-a.width)//2,(200-a.height)//2));o.save(Z+'knopf_'+als+'.webp',quality=88,method=6)
def schloss():
    """Schloss von innen: Halle, Zimmer (heißen im Spiel eigenes_w_/b_/d_, wie im Baumhaus), Katzen."""
    [flaeche('schlosshalle_'+n,76,n=='wand') for n in('wand','boden','vorne')];atlas('schlosshalle_dinge',stuecke(namen('schlosshalle_d_')),82);mu=[]
    for n in namen('schloss_w_')+namen('schloss_b_'):
        art=n[8];flaeche(n,76,art=='w',als='eigenes_'+n[8:]);a,m=lies(n);k=m['k'];x,y,g=(1100,300,300) if art=='w' else (1250,960,280);mu.append(('eigenes_t_'+n[8:],a.crop([round(v*k) for v in(x,y,x+g,y+g)]).resize((190,190),Image.LANCZOS),dict(x=0,y=0,k=1.)))
    atlas('schloss_dinge',[('eigenes_'+n[8:],a,m) for n,a,m in stuecke(namen('schloss_d_'))]+mu,82,2048);[atlas(k,stuecke(namen(k+'_')),breite=1024) for k in SCHLOSSKATZEN];atlas('katzen_schloss',[ganz(k) for k in SCHLOSSKATZEN],breite=1024)
    wunschbilder();knopf('krone_d_schloss','schloss');knopf('strand_d_palme3','palme')
def wiese():
    """Einhornwiese: vier Bereiche nebeneinander zu einer langen Wiese ohne Naht."""
    from scipy import ndimage as nd
    V=eval(re.search(r'^VERSATZ=(.*)$',open('wiese_teile.py').read(),re.M)[1]);X0,X1=800+V[0]-960,800+V[3]+960;P={'_auf':[]};L=[]
    for n in [n for n in T if n.startswith('einhornwiese_')]:del T[n]
    for k,v in enumerate(V):
        q=json.load(open(f'{R}einhornwiese{k+1}_punkte.json'));P.update({n:[round(p[0]+v,1),*p[1:]] for n,p in q.items() if n[0]!='_'});P.update({n:q[n] for n in('_fuss','_horizont')})
        for n in namen(f'einhornwiese{k+1}_d_'):a,m=zu(*lies(n));d=n.split('_d_')[1];L.append(('einhornwiese_d_'+d,a,dict(m,x=m['x']+(v if re.sub(r'_\d$','',d) in q else 0))))
    P['_folge']=sorted([n for n in P if n[0]!='_'],key=lambda n:P[n][2]);a,m=lies('einhornwiese_vorne')
    for n,c,o in(('pilz',(0,0,a.width//2,a.height),0),('blumen',(a.width//2,0,a.width,a.height),a.width//2)):L.append(('einhornwiese_vorne_'+n,*zu(a.crop(c),dict(m,x=m['x']+o/m['k']))))
    atlas('einhornwiese_dinge',L,82);B=[]
    for k in range(4):a,m=lies(f'einhornwiese{k+1}_boden');B.append(np.array(gras_heilen(a)).astype('float32'))
    q=m['k'];oben=int(np.where((B[0][...,3]>5).any(1))[0][0])-6;B=[b[oben:] for b in B];h,w=B[0].shape[:2]
    lic=np.median([nd.gaussian_filter(b[...,:3].mean(-1),(25,90)) for b in B],0);aus=np.clip(np.where(lic>25,np.median(lic,1,keepdims=True)/np.maximum(lic,1),1),.75,1.35);aus=nd.gaussian_filter(aus,(30,60))[...,None]   # gleichmäßiges Licht
    W=round((X1-X0)*q);G_=np.zeros((h,W,4),'float32');r=np.random.default_rng(1);korn=nd.gaussian_filter(r.standard_normal((h,W)),(2.5,1.5));korn/=korn.std();gross_=nd.gaussian_filter(r.standard_normal((h,W)),30);gross_/=gross_.std();xs=np.arange(W)/q+X0
    for k,v in enumerate(V):
        b=B[k].copy();b[...,:3]=np.clip(b[...,:3]*aus,0,255);s=round((v+m['x']-X0)*q);a0,a1=max(0,s),min(W,s+w);teil_=b[:,a0-s:a1-s]
        if k:g=(V[k-1]+v)/2+800;f=np.clip(((xs[None,a0:a1]-g)/150+.45*korn[:,a0:a1]+.5*gross_[:,a0:a1])*1.2+.5,0,1)[...,None];G_[:,a0:a1]=G_[:,a0:a1]*(1-f)+teil_*f
        else:G_[:,a0:a1]=teil_
    def streifen(name,im,x,y,k_,n=4,rgb=False,q_=76):
        for i in range(n):
            a0,a1=round(im.width*i/n),min(im.width,round(im.width*(i+1)/n)+3);c=im.crop((a0,0,a1,im.height));c=c.convert('RGB') if rgb else c;sichere(c,Z+f'{name}_{i}.webp',quality=q_,alpha_quality=88);eintrag(f'{name}_{i}',f'{name}_{i}',0,0,c,dict(x=x+a0/k_,y=y,k=k_))
    streifen('einhornwiese_boden',Image.fromarray(G_.round().astype('uint8')),X0,m['y']+oben/q,q);a,m=lies('einhornwiese_wand');a=a.crop((0,0,a.width,round((720-m['y'])*m['k'])));streifen('einhornwiese_wand',a,m['x'],m['y'],m['k'],rgb=True,q_=78);return P
def reiten():
    """Einhornreiten: Reitweg, Hügelband, Hindernisse, dazu Bilder der Wiese für den Wegrand (Fuß auf 0, 0)."""
    from scipy import ndimage as nd
    a,m=lies('reit_boden');v=np.array(a).astype('float32');oben=int(np.where((v[...,3]>250).mean(1)>.5)[0][0]);v=v[oben:];g=nd.gaussian_filter1d(v[...,:3].mean(-1).mean(0),160);v[...,:3]=np.clip(v[...,:3]*(np.median(g)/g)[None,:,None],0,255)   # überall gleich hell
    a=Image.fromarray(v.round().astype('uint8'));y=m['y']+oben/m['k'];h_=round(a.width/2)
    for i,(x0,x1) in enumerate(((0,h_+2),(h_,a.width))):c=a.crop((x0,0,x1,a.height));n=f'reit_boden_{i}';sichere(c,Z+n+'.webp',quality=76,alpha_quality=88);eintrag(n,n,0,0,c,dict(x=m['x']+x0/m['k'],y=y,k=m['k']))
    a,m=lies('reit_huegel');a=a.crop((0,0,a.width,round((640-m['y'])*m['k'])));b=a.getbbox()[1];a=a.crop((0,b,a.width,a.height));sichere(a,Z+'reit_huegel.webp',quality=76,alpha_quality=88);eintrag('reit_huegel','reit_huegel',0,0,a,dict(m,y=m['y']+b/m['k']))
    L=stuecke(namen('reit_d_'))
    for k,ns in((1,'baum3 schilf pilz blumen'),(3,'baum baum2 heu'),(4,'zaun blumen2 startbogen')):
        P_=json.load(open(f'{R}einhornwiese{k}_punkte.json'))
        for n in ns.split():a,m=zu(*lies(f'einhornwiese{k}_d_{n}'));L.append(('reit_d_'+n,*kleiner(a,dict(m,x=m['x']-P_[n][0],y=m['y']-P_[n][1]),1 if n=='startbogen' else .75)))
    a,m=lies('einhornwiese_vorne')
    for n,c in(('pilz',(0,0,a.width//2,a.height)),('blumen',(a.width//2,0,a.width,a.height))):b,q=zu(a.crop(c),m);L.append(('reit_d_vorn_'+n,b,dict(q,x=-b.width/2/q['k'],y=-b.height/q['k'])))
    atlas('reit_dinge',L,84,2048);knopf('einhornwiese2_d_stall_1','stall')
def knaeuel_(n,hoch):
    """Das rote Wollknäuel, Fuß auf (0, 0), hoch Bühnenpunkte groß."""
    a,m=zu(*lies('zimmer_ball_0'));k=a.height/hoch;return (n,a,dict(m,k=k,x=-a.width/2/k,y=-hoch))
def katzen_klein():atlas('katzen_klein',[ganz(k) for k in ['tiger']+KATZEN]+[knaeuel_('spiel_wolle',84)],breite=1024)
def pflege():
    """Katzenpflege: Sachen, Zotteln in jeder Fellfarbe, dazu Hand, Knäuel und Nochmal-Pfeil aus anderen Spielen."""
    katzen_klein()
    atlas('pflege_dinge',stuecke([n for n in namen('pflege_d_') if n!='pflege_d_ablage'])+[('pflege_d_ablage',*kleiner(*zu(*lies('pflege_d_ablage')),.72))]+[('pflege_z_'+n[9:],*zu(*lies(n))) for n in namen('pflege_z_')]+[knaeuel_('pflege_d_wolle',120)]+[('pflege_d_'+n,*zu(*lies('reit_d_'+n))) for n in('hand','nochmal')],84,2048)
if sys.argv[1:]==['pflege']:                                                     # nur die Katzenpflege und ihren Eingang neu packen
    J=json.load(open(Z+'bilder.json'));T.update(J['bilder']);pflege();atlas('katzenkorb_dinge',stuecke(namen('katzenkorb_d_')));J['punkte']['katzenkorb_punkte']=json.load(open(R+'katzenkorb_punkte.json'));[j.result() for j in JOBS];J['bilder']=T;json.dump(J,open(Z+'bilder.json','w'),separators=(',',':'));import dateien;dateien.main();sys.exit()
if sys.argv[1:]==['reiten']:                                                     # nur das Reitspiel neu packen
    J=json.load(open(Z+'bilder.json'));T.update(J['bilder']);reiten();[j.result() for j in JOBS];J['bilder']=T;json.dump(J,open(Z+'bilder.json','w'),separators=(',',':'));import dateien;dateien.main();sys.exit()
if sys.argv[1:]==['wiese']:                                                      # nur die Einhornwiese neu packen
    J=json.load(open(Z+'bilder.json'));T.update(J['bilder']);J['punkte']['einhornwiese_punkte']=wiese();[j.result() for j in JOBS];J['bilder']=T;json.dump(J,open(Z+'bilder.json','w'),separators=(',',':'));import dateien;dateien.main();sys.exit()
if sys.argv[1:]==['inseln']:                                                     # nur die Inselbilder neu packen
    J=json.load(open(Z+'bilder.json'));T.update(J['bilder']);inseln();schloss();J['punkte'].update({n:json.load(open(R+n+'.json')) for n in['schlosshalle_punkte']+[k+'_gelenke' for k in SCHLOSSKATZEN]});[j.result() for j in JOBS];J['bilder']=T;json.dump(J,open(Z+'bilder.json','w'),separators=(',',':'));sys.exit()
inseln();schloss();WIESE=wiese();reiten();pflege()
for n in('wand','boden','mitte','vorne'):flaeche('zimmer_'+n,80,n=='wand')
for r in [r for r in RAEUME+ORTE if r!='einhornwiese']:
    for n in('wand','boden','vorne'):flaeche(f'{r}_{n}',78,n=='wand')
    atlas(r+'_dinge',stuecke(namen(r+'_d_')))
flaeche('haus_himmel',74,True,'#cfe3ea');flaeche('haus_wiese',76);flaeche('haus_rahmen',82);atlas('haus_dinge',stuecke(namen('haus_d_')))
flaeche('zauber_himmel',76,True,'#8d7fc0');flaeche('zauber_wiese',76);kl=[n for n in namen('zauber_d_p_')];atlas('zauber_dinge',stuecke([n for n in namen('zauber_d_') if n not in kl]));atlas('zauber_klein',stuecke(kl),breite=512)
gross=('zimmer_wand','zimmer_boden','zimmer_mitte','zimmer_vorne','zimmer_probe');P3=('zimmer_p_herz','zimmer_p_stern','zimmer_p_punkt')
atlas('zimmer_dinge',stuecke([n for n in namen('zimmer_') if n not in gross+P3]));atlas('zimmer_klein',stuecke(P3),breite=512)
for w in('helena','lewin','lotte'):atlas(w,stuecke([n for n in namen(w+'_') if not any(n.endswith(e) for e in('_kleid','_aermel','_schuh_l','_schuh_r'))]))
for k in ['tiger']+KATZEN:atlas(k,stuecke(namen(k+'_')),breite=1024)
flaeche('kueche_haus',74,True)
atlas('eis_dinge',stuecke([n for n in namen('eis_d_') if n not in('eis_d_theke','eis_d_markise')]));[flaeche('eis_d_'+n,80) for n in('theke','markise')]
# kleine Bilder für Wünsche: name -> Bild aus einem Zimmer
# Einhörner: Einzelteile je Atlas, dazu ganze kleine Bilder fürs Album; Käfig, Schlösser, Schlüssel, Schmuck. einhorn_l_* = loser Schmuck, steht auf (0, 0)
def lose(n,q,f=1):a,m=zu(*lies(q));a,m=kleiner(a,m,f);return (n,a,dict(m,x=-a.width/2/m['k'],y=-a.height/m['k']))
for k in EINHORN:atlas(k,stuecke(namen(k+'_e_')),breite=1024)
atlas('einhorn_dinge',stuecke(namen('einhorn_d_')+namen('einhorn_s_'))+[lose(n,{'einhorn_l_sattel':'wort_d_sattel','einhorn_l_fluegel':'wort_d_fluegel'}.get(n,n)) for n in namen('einhorn_l_')]+[lose('einhorn_l_buerste','ankleide_d_haarbuerste')]+[ganzes(k) for k in EINHORN],84,2048)
katzen_klein()
L=[('se_'+n[6:],*kleiner(a,m,.4)) for n,a,m in stuecke([n for n in namen('eis_d_') if n[6:].startswith(('kugel','sosse','waffel','becher','streusel','kirsche','gummi'))])]
for n,q in dict(tasche='boutique_d_tasche',stab='dachboden_d_stab',besen='dachboden_d_besen',eis='eisstand_d_schild',wagen='eisstand_d_wagen_1',stall='einhornwiese_d_stall_1',ei='fruehling_d_ei_rosa_0',sommer='sommer_d_blume_2',herbst='herbst_d_blatt_rot',winter='winter_d_flocke',baden='bad_d_wanne',kuchen='esszimmer_d_kuchen_0',musik='wohnzimmer_d_platte',schlafen='dachboden_d_mond_1',schaum='bad_d_schaum',ente='bad_d_ente',schule='wort_d_schulhaus').items():a,m=zu(*lies(q));L.append(('symbol_'+n,*kleiner(a,m,min(1,(520 if n in('wagen','stall') else 240)/max(a.size)))))
atlas('symbole',L,breite=1024);kl=[n for n in namen('k_') if not inselk(n)];ALLE=open('kleider.py').read();teile=lambda q:[n for n in kl if f"'{'_'.join(n.split('_')[1:3])}':" in q];drei=teile(ALLE[ALLE.index('# ab hier Filzschule'):]);zwei=[n for n in teile(ALLE[ALLE.index(" 'kleid_blumen'"):]) if n not in drei];atlas('kleidung',stuecke([n for n in kl if n not in zwei+drei]));atlas('kleidung2',stuecke(zwei),breite=3000);atlas('kleidung3',stuecke(drei),breite=3000)
for r in('back','sachen'):atlas(r+'_dinge',stuecke(namen(r+'_d_')))
# eigenes Zimmer: Möbel verkleinert, Tapeten und Böden einzeln (nur die gewählten werden geladen), dazu runde Muster fürs Regal
W_=[n[10:] for n in namen('eigenes_w_')];B_=[n[10:] for n in namen('eigenes_b_')];mu=[]
for a_,L_ in(('w',W_),('b',B_)):
    for n in L_:
        q=f'eigenes_{a_}_{n}';flaeche(q,76,a_=='w');a,m=lies(q);k=m['k'];x,y,g=(1100,300,300) if a_=='w' else (1250,960,280);a=a.crop([round(v*k) for v in(x,y,x+g,y+g)]).resize((190,190),Image.LANCZOS);mu.append((f'eigenes_t_{a_}_{n}',a,dict(x=0,y=0,k=1.)))
import re
NEUE={'thron','muschelsofa','pilzhocker','schulbank','tafel','wolkenlampe_0','wolkenlampe_1','sternlampe_0','sternlampe_1','pilzlampe_0','pilzlampe_1','wimpel','burg','puppenhaus','feentanne','schaukelpferd','theater','trommel','xylophon','karussell','rakete','staffelei','popcornmaschine','kaugummi','zuckerstand','dino','elefant','puppe','boot','auto','ufo','teppich_regenbogen','teppich_lila'}
mo=namen('eigenes_d_');atlas('eigenes_dinge',[(n,*kleiner(a,m,.62)) for n,a,m in stuecke([n for n in mo if n[10:] not in NEUE])]+mu,82,3000);atlas('eigenes_neu',[(n,*kleiner(a,m,.62)) for n,a,m in stuecke([n for n in mo if n[10:] in NEUE])],82,3000)
# Filzschule: Wortbilder (wo_<wort>, höchstens 300 px, Mitte bei 0,0), Buchstaben und Zahlen
WORTE=dict(kasse='boutique_d_kasse',tasche='boutique_d_tasche',topf='kueche_d_topf',glocke='ankleide_d_glocke',bett='eigenes_d_bett',seife='bad_d_seife',schleife='einhorn_l_schleife',schrank='eigenes_d_schrank',igel='haus_d_igel',spiegel='bad_d_spiegel',ball='katzenkorb_d_ball',stall='einhornwiese_d_stall_1',zaun='haus_d_zaun',rakete='dachboden_d_rakete',eule='dachboden_d_eule_1',honig='back_d_honig',kuchen='esszimmer_d_kuchen_0',torte='back_d_torte',eis='eisstand_d_schild',regenbogen='haus_d_regenbogen',mond='zauber_d_mond',stern='zimmer_p_stern',herz='zimmer_p_herz',besen='dachboden_d_besen',kessel='dachboden_d_kessel',globus='wohnzimmer_d_globus',klavier='wohnzimmer_d_klavier',gitarre='wohnzimmer_d_gitarre',trommel='wohnzimmer_d_trommel',uhr='kueche_d_uhr',sofa='wohnzimmer_d_sofa',stuhl='eigenes_d_stuhl_rosa',lampe='eigenes_d_lampe_1',kerze='esszimmer_d_kerze_1',koffer='ankleide_d_koffer_0',geschenk='eigenes_d_geschenk',ente='bad_d_ente',pinguin='eisstand_d_pinguin',frosch='einhornwiese_d_frosch',huhn='fruehling_d_huhn',kueken='fruehling_d_kueken2',vogel='haus_d_vogel',fledermaus='dachboden_d_fledermaus',spinne='dachboden_d_spinne',drache='eigenes_d_drache',schneemann='eigenes_d_schneemann',schluessel='einhorn_d_schluessel_herz',kamera='ankleide_d_kamera',rutsche='eigenes_d_rutsche',teddy='eigenes_d_teddy',kissen='eigenes_d_kissen_rosa',fenster='eigenes_d_fenster',teppich='eigenes_d_teppich_bunt',ofen='back_d_ofen_0',eimer='sachen_d_eimerchen',zelt='eigenes_d_tipi',kiste='kinderzimmer_d_kiste',karussell='eisstand_d_karussell',schaukelpferd='wohnzimmer_d_schaukelpferd',maus='kueche_d_maus',haus='wort_d_schulhaus',hase='boutique_d_hase',vase='boutique_d_vase',tisch='kueche_d_tisch',fisch='wohnzimmer_d_fisch',kanne='esszimmer_d_teekanne',wanne='bad_d_wanne',tasse='kueche_d_tasse',sonne='haus_d_sonne',baum='haus_d_baum',lok='schule_d_lok',wagon='schule_d_wagon',schein='wort_d_schein',perle='wort_d_perle',perle2='wort_d_perle2',herz_a='wort_d_herz_a',herz_b='wort_d_herz_b',herz_c='wort_d_herz_c')
wq=open(H+'/../../filzwelt/daten/woerter.js').read();wq=wq[wq.index('`')+1:];wq=wq[:wq.index('`')];alle_w=[z.split()[0] for z in re.split(r'[|\n]',wq) if z.strip()]
def wo(n,a,m,g=300):f=min(1,g/max(a.size));a=a if f==1 else a.resize((max(1,round(a.width*f)),max(1,round(a.height*f))),Image.LANCZOS);return ('wo_'+n,a,dict(x=-a.width/2,y=-a.height/2,k=1.))
def wortbild(n):
    if n=='katze':return wo(n,*ganz('tiger')[1:])
    if n=='einhorn':return wo(n,*ganzes('rosalie')[1:])
    q=WORTE.get(n) or ('wort_d_' if da('wort_d_'+n) else 'sachen_d_')+n;return wo(n,*zu(*lies(q)),460 if n in('schein','lok','wagon') else 300)
wl=[wortbild(n) for n in sorted(set(alle_w+['lok','wagon','schein','perle','perle2','herz_a','herz_b','herz_c']))];wl.sort(key=lambda t:-t[1].height)
atlas('worte',wl[::2],82,2048);atlas('worte2',wl[1::2],82,2048);atlas('zeichen',[wo(n[7:],*zu(*lies(n)),230) for n in namen('wort_d_z_')],84,2048)
# kleine Zimmerbilder für das offene Haus: Ausschnitt im Seitenverhältnis der Fenster
hp=json.load(open(R+'haus_punkte.json'));L=[]
for r in RAEUME+['kinderzimmer']:
    a,m=lies(r+'_haus');k=m['k'];_,_,w,h=hp['zimmer_'+r];hh=1080 if r!='dachboden' else 1000;ww=min(1960,hh*w/h);x0=(2000-ww)/2;y0=25 if r!='dachboden' else 60;c=a.crop([round(q*k) for q in(x0,y0,x0+ww,y0+hh)]);L.append(('mini_'+r,c,{'x':x0-200,'y':y0-25,'k':k}))
a,m=lies('eigenes_w_creme');b,mb=lies('eigenes_b_hell');k=m['k'];a=Image.alpha_composite(a,b) if a.size==b.size else a;c=a.crop([round(q*k) for q in(600,25,2200,1225)]);L.append(('mini_eigenes',*kleiner(c,{'x':0,'y':0,'k':k},.25)))
def szene(r):
    k=.45;im=Image.new('RGBA',(round(1800*k),round(1150*k)));P_=json.load(open(R+r+'_punkte.json'))
    for n in [r+'_wand',r+'_boden']+[f'{r}_d_{n}'+('_0' if da(f'{r}_d_{n}_0') else '') for n in P_['_folge']]:
        if not da(n):continue
        a,m=lies(n);a=a.resize((max(1,round(a.width/m['k']*k)),max(1,round(a.height/m['k']*k))),Image.LANCZOS);s=Image.new('RGBA',im.size);s.paste(a,(round((m['x']+100)*k),round(m['y']*k)));im=Image.alpha_composite(im,s)
    return ('mini_'+r,im,{'x':0,'y':0,'k':k})
L+=[szene(r) for r in ORTE if r!='einhornwiese']
atlas('haus_mini',L,80,2048);atlas('kinderzimmer_dinge',stuecke(namen('kinderzimmer_d_')))
V=H+'/../../filzwelt_vorlage/sprites/'
for n in('coin','key','house','dress','cat','cone','unicorn','sunflower'):
    a,_=zu(Image.open(V+n+'.png').convert('RGBA'),{'x':0,'y':0,'k':1});a.thumbnail((190,190),Image.LANCZOS);o=Image.new('RGBA',(200,200));o.alpha_composite(a,((200-a.width)//2,(200-a.height)//2));o.save(Z+'knopf_'+n+'.webp',quality=88,method=6)
a,_=zu(*lies('dachboden_d_besen'));a=a.rotate(-52,expand=True,resample=Image.BICUBIC);a=a.crop(a.getbbox());a.thumbnail((196,196),Image.LANCZOS);o=Image.new('RGBA',(200,200));o.alpha_composite(a,((200-a.width)//2,(200-a.height)//2));o.save(Z+'knopf_besen.webp',quality=88,method=6)
a,_=zu(*lies('eigenes_d_farbeimer'));a.thumbnail((196,196),Image.LANCZOS);o=Image.new('RGBA',(200,200));o.alpha_composite(a,((200-a.width)//2,(200-a.height)//2));o.save(Z+'knopf_farbe.webp',quality=88,method=6)
P={os.path.basename(f)[:-5]:json.load(open(f)) for f in glob.glob(R+'*_gelenke.json')+glob.glob(R+'*_punkte.json')}
P={n:q for n,q in P.items() if not re.match(r'einhornwiese\d',n)};P['einhornwiese_punkte']=WIESE
P['haus_punkte']['zimmer_eigenes']=json.load(open(R+'baumhaus_fenster.json'))
for j in JOBS:j.result()
for n in('schein','schulhaus'):
    a,_=zu(*lies('wort_d_'+n));a.thumbnail((196,196),Image.LANCZOS);o=Image.new('RGBA',(200,200));o.alpha_composite(a,((200-a.width)//2,(200-a.height)//2));o.save(Z+'knopf_'+dict(schulhaus='schule').get(n,n)+'.webp',quality=88,method=6)
json.dump({'bilder':T,'punkte':P},open(Z+'bilder.json','w'),separators=(',',':'));print('gesamt',sum(os.path.getsize(f) for f in glob.glob(Z+'*'))//1024,'KB')
import dateien;dateien.main()
