"""Seekarte, Steg und Geldbeutel. Aufruf: python insel_karte.py wellen | dinge | <teil,teil> | probe"""
import os,sys
from insel_teile import *
import dinge as D
BAMBUS,BLATT='#dcbf78','#8fb56a'
def schaumring(rx,ry,z=0,d=.1,vorn=False,seed=1):
    a=np.linspace(np.pi*(1 if vorn else 0),2*np.pi,160);r=np.random.default_rng(seed);n=np.convolve(r.uniform(0,1,176),np.ones(9)/9,'same')[8:168]
    G.dens,G.L,G.r=9000,.06,.0017;tube(np.stack([rx*np.cos(a),ry*np.sin(a),0*a+z],-1),d*(.55+1.1*np.clip(n*2-.5,0,1))*(np.sin(np.linspace(0,np.pi,160))**.35 if vorn else 1),SCHAUM,F(),10);fein(1)
def sandinsel(rx=2.3,ry=1.25,h=.42):
    def f(u,w):k=1+.05*np.sin(u*3+1)+.03*np.sin(u*7);return rx*w*k*np.cos(u),ry*w*k*np.sin(u),h*(1-w**2.6)+.012*np.sin(u*9)*w
    G.vd=np.array([0,.3,-1.]);V,Fa,u,w=grid(180,60,f);mesh(V,Fa,mix(mix(np.tile(lin(SAND),(len(V),1)),lin('#f7e7c0'),.5+.5*np.sin(V[:,0]*3+2*np.sin(V[:,1]*4))),lin('#cfae78'),glatt((w-.8)/.2)*.7),F());G.vd=np.array([0,1.,0]);schaumring(rx*1.02,ry*1.03,.0,.12)
def setz(f,x,y,z=0,s=1,rot=0):
    alt=G.cur;g=group('u',(x,y,z),rot,s);g.parent=alt;f();G.cur=alt
def insel_palme():
    sandinsel(1.9,1.05);setz(lambda:palme(2.9,-.55),.1,.3,.35);setz(lambda:palme(2.0,.6),.85,.1,.3,.85);setz(lambda:palme(1.5,-.5,2),-.75,-.05,.3,.8);setz(krebs,.15,-.62,.3,.62);setz(muschel,1.05,-.5,.26,.6);setz(seestern,-1.15,-.45,.24,.55)
def blattdach(r,h,z):
    for k in range(3):l_([(.01,h*(1-k*.18)),(r*(.55+.24*k),h*(.42-.21*k)),(r*(.52+.24*k),h*(.38-.21*k)),(.01,h*.3)],(PALM,'#94bd70','#6f9c5a')[k],(0,0,z))
def turm(r,h,dach=True):
    n=int(r*22);[r_([(r*math.cos(a),r*math.sin(a),0),(r*math.cos(a),r*math.sin(a),h/2),(r*math.cos(a),r*math.sin(a),h)],r*3.0/n,(BAMBUS,'#cfae62','#e6cd8e')[i%3],10) for i,a in enumerate(np.arange(n)*2*math.pi/n)]
    a=np.linspace(0,2*np.pi,40);[r_(np.stack([r*1.08*np.cos(a),r*1.08*np.sin(a),0*a+z],-1),.035,'#a9804a',8) for z in(h*.12,h*.88)]
    if dach:blattdach(r*1.75,r*2.0,h-.05);b_((0,0,h+r*2.0),.08,KORALLE,14)
def insel_krone():
    sandinsel(2.1,1.15);setz(lambda:turm(.36,1.15),-1.05,.35,.35);setz(lambda:turm(.36,1.15),1.05,.35,.35);setz(lambda:turm(.62,1.45,False),0,.3,.35);setz(krone,0,.3,1.78,.98)
    kreis(0,-.36,.95,.3,'#8a5a38',.03);x_((0,-.36,.65),(.6,.06,.6),'#8a5a38',.02);[b_((.36*math.cos(a),-.42,.95+.36*math.sin(a)),.075,(ROSA,CREME,KORALLE)[i%3],12) for i,a in enumerate(np.linspace(-.2,math.pi+.2,9))]
    for x,c in((-1.05,KORALLE),(1.05,TUERKIS)):kreis(x,-.03,.95,.11,c,.03)
    for i,(x,y,c) in enumerate(((-.5,-.55,ROSA),(.5,-.55,HONIG),(-.75,-.75,CREME),(.75,-.75,KORALLE),(-1.4,-.4,LILA),(1.45,-.4,ROSA))):blume(x,y,.42,.13,c)
def insel_waffel():
    sandinsel(2.1,1.15);
    for s in(-1,1):r_([(s*.95,-.15,.3),(s*.95,-.15,1.1),(s*.95,-.15,1.75)],.06,BAMBUS);r_([(s*.95,.65,.3),(s*.95,.65,1.1),(s*.95,.65,1.9)],.06,BAMBUS)
    x_((0,.62,1.05),(1.9,.08,1.5),'#f7e2c8');x_((0,-.1,.62),(2.0,.42,.66),TUERKIS,.05);x_((0,-.14,.98),(2.2,.58,.09),HOLZ,.03);[x_((-.75+i*.5,-.33,.62),(.2,.03,.6),SCHAUM,.02) for i in range(4)]
    for i in range(8):x_((-1.02+i*.29,-.05,1.93),(.3,1.35,.07),(KORALLE,SCHAUM)[i%2],.03,(.32,0,0));b_((-1.02+i*.29,-.69,1.7),(.15,.05,.12),(KORALLE,SCHAUM)[i%2],14)
    setz(waffel,0,.05,1.95,.82);b_((-.55,-.2,1.12),.12,ROSA,14);b_((-.55,-.2,1.26),.09,CREME,12);l_([(.01,0),(.13,0),(.16,.2),(.01,.2)],BLAU,(.5,-.2,1.03))
    setz(lambda:palme(1.7,.45,2),1.55,.3,.28,.85)
    r_([(-1.5,-.35,.25),(-1.5,-.35,.7),(-1.5,-.35,1.25)],.035,HOLZ);l_([(.01,.28),(.42,.02),(.4,0),(.01,.2)],ROSA,(-1.5,-.35,1.15));l_([(.01,.0),(.27,0),(.27,.05),(.01,.05)],CREME,(-1.5,-.35,.62))
def boot_hinten():rumpf(False)
def boot_vorn():rumpf(True)
def gischt():schaumring(2.5,.8,0,.2,True,5)
def wal():
    c=lambda V:mix(np.tile(lin('#6d9bc0'),(len(V),1)),lin('#eef1f0'),glatt((.36-V[:,2]-.12*V[:,0]**2)*7));s_([ell((-.15,0,.5),(.95,.55,.55)),cap((.5,0,.45),(1.15,0,.75),.32,.1)],c,.16,.02);[s_([cap((1.12,0,.75),(1.35,s*.05,1.05+.0*s),.1,.04),cap((1.12,0,.75),(1.5,s*.25,.95),.1,.05)],'#5f8db3',.04,.016) for s in(-1,1)]
    s_([cap((-.1,-.48,.35),(.12,-.72,.12),.1,.04)],'#5f8db3',.03,.014);auge((-.72,-.38,.55),.05);b_((-.58,-.47,.4),(.09,.03,.06),ROSA,12);r_(spl([(-1.02,-.18,.34),(-.85,-.4,.28),(-.6,-.52,.32)],12),.017,'#3e5f7c',6);b_((-.2,0,1.05),(.12,.09,.04),'#4d7796',12)
def schildkroete():
    c=lambda V:mix(np.tile(lin('#7fae72'),(len(V),1)),lin('#5f8f5c'),glatt((np.sin(V[:,0]*9)*np.sin(V[:,1]*9+V[:,2]*6)-.15)*4));s_([ell((0,0,.3),(.58,.45,.34))],c,.04,.016);a=np.linspace(0,2*np.pi,50);r_(np.stack([.6*np.cos(a),.46*np.sin(a),0*a+.2],-1),.06,HONIG,8)
    s_([ell((-.72,-.08,.42),(.22,.2,.2))],'#a9cf95',.02,.014);auge((-.8,-.25,.48),.035);b_((-.68,-.27,.37),(.05,.02,.035),ROSA,10);mund(-.29,.33,.06,'#5a7a4c',.012,.03) if 0 else 0;[s_([cap((x,-.35,.15),(x-.12,-.68,.05),.1,.07)],'#a9cf95',.02,.014) for x in(-.3,.35)]
def flasche():
    l_([(.01,0),(.2,0),(.22,.08),(.22,.5),(.09,.68),(.08,.86),(.11,.88),(.11,.92),(.01,.92)],'#a9d8cf');l_([(.01,0),(.075,0),(.085,.14),(.01,.14)],HOLZ,(0,0,.9));x_((0,-.215,.3),(.24,.03,.3),CREME,.02);herz(0,-.24,.3,.08,ROT,.12)
def fontaene():
    for a,h in((-.5,.75),(-.2,1.0),(.2,1.0),(.5,.75)):t=np.linspace(0,1,24);r_(np.stack([a*t*1.1,0*t,h*(2.1*t-1.35*t**2)],-1),np.linspace(.07,.045,24),'#bfe3e6',8);b_((a*1.1,0,h*.72),.1,SCHAUM,14)
def steg():
    for i in range(9):x_((-1.9+i*.42,0,.42+.01*(i%2)),(.39,1.15,.1),(HOLZ,'#cf9d66','#b98a5c')[i%3],.03,(0,0,.02*(-1)**i))
    for x in(-1.7,-.2,1.35):
        for y in(-.5,.5):l_([(.01,-.3),(.1,-.3),(.1,.75),(.01,.78)],'#a5794c',(x,y,0));b_((x,y,.78),.12,CREME,14)
    r_(spl([(-1.7,-.5,.7),(-.95,-.55,.42),(-.2,-.5,.7),(.55,-.55,.42),(1.35,-.5,.7)],40),.03,KORALLE,8)
def wegweiser():
    r_([(0,.1,0),(0,.1,.9),(0,.1,1.7)],.07,HOLZ);x_((0,0,1.25),(1.15,.1,.75),'#e6c795',.05);x_((0,-.09,1.12),(.42,.05,.32),CREME,.02);x_((0,-.13,1.06),(.12,.04,.2),TUERKIS,.02);mesh([[-.32,-.1,1.28],[.32,-.1,1.28],[0,-.1,1.55]],[[0,1,2]],KORALLE,F(),solid=.05);herz(.2,-.12,.98,.0001,ROT,.1)
def see():
    """Uferwasser unten links vor dem Haus."""
    G.vd=np.array([0,.3,-1.]);rx,ry=2.25,1.75;V,Fa,u,w=grid(200,60,lambda u,w:(rx*w*(1+.05*np.sin(u*4))*np.cos(u),ry*w*(1+.05*np.sin(u*4))*np.sin(u),.03+.015*np.sin(w*22+u)));mesh(V,Fa,mix(np.tile(lin('#5fb3b4'),(len(V),1)),lin('#9ad3cf'),glatt(.5+.6*np.sin(w*19+np.sin(u*3)))*.7),F());G.vd=np.array([0,1.,0])
    a=np.linspace(0,2*np.pi,160);k=1+.05*np.sin(a*4);tube(np.stack([rx*k*np.cos(a),ry*k*np.sin(a),0*a+.02],-1),.13,SAND,F(),10);tube(np.stack([rx*.95*k*np.cos(a),ry*.94*k*np.sin(a),0*a+.06],-1),.05*(1+.6*np.sin(a*17)),SCHAUM,F(),8)
# ---------- Geld
def note(c,c2):
    x_((0,0,.45),(1.7,.07,.9),c,.05);x_((0,-.045,.45),(1.52,.03,.72),c2,.04);[b_((sx*.68,-.07,.45+sz*.27),.045,HONIG,10) for sx in(-1,1) for sz in(-1,1)]
def beutel(teil_='hinten'):
    """Offener Bügel-Geldbeutel: hinten Futter, vorn die Tasche, dazwischen liegt das Geld."""
    if teil_=='hinten':s_([ell((0,.2,.85),(1.75,.2,.95))],'#b94f6b',.05,.03);t=np.linspace(0,np.pi,50);r_(np.stack([1.72*np.cos(t),0*t+.12,.95+.95*np.sin(t)],-1),.07,HONIG,10);[b_((s*.16,.1,2.0),.13,HONIG,16) for s in(-1,1)]
    else:s_([ell((0,-.1,.5),(1.85,.28,.52))],'#d9697c',.05,.03);t=np.linspace(0,1,50);r_(np.stack([-1.78+3.56*t,0*t-.42+.2*np.abs(2*t-1)**2,.98-.1*np.sin(t*np.pi)],-1),.07,HONIG,10);herz(0,-.42,.55,.26,CREME,.2);[b_((x,-.36+.05*abs(x),.3),.06,c,12) for x,c in((-1.1,TUERKIS),(-.7,CREME),(.7,CREME),(1.1,TUERKIS))]
def tablett():
    x_((0,0,.06),(5.2,1.7,.1),'#d9ab74',.05);[x_((0,s*.85,.15),(5.3,.12,.2),HOLZ,.05) for s in(-1,1)];[x_((s*2.6,0,.15),(.12,1.7,.2),HOLZ,.05) for s in(-1,1)];[r_(spl([(s*2.65,-.35,.2),(s*2.95,0,.42),(s*2.65,.35,.2)],14),.06,KORALLE,8) for s in(-1,1)]
def klingel():l_([(.01,0),(.5,0),(.5,.08),(.01,.09)],HOLZ);l_([(.42,.1),(.4,.3),(.24,.48),(.01,.52)],HONIG);b_((0,0,.6),.09,ROT,14)
def wechselkasse():
    x_((0,0,.4),(1.7,.9,.75),TUERKIS,.06);x_((0,.25,.95),(1.5,.35,.4),'#8fd0cb',.06);x_((0,-.47,.3),(1.4,.05,.36),CREME,.03);b_((0,-.52,.3),.07,HONIG,12)
    for s in(-1,1):t=np.linspace(0,1,14);z=.98+s*.07;r_(np.stack([-.32+.64*t,0*t+.05,0*t+z],-1),.028,ROT,8);mesh([[s*.32,.04,z+.09],[s*.32,.04,z-.09],[s*.46,.04,z]],[[0,1,2]],ROT,F(),solid=.03)
TEILE={'meer_d_insel_palmeninsel':(insel_palme,.5),'meer_d_insel_kroneninsel':(insel_krone,.5),'meer_d_insel_cafeinsel':(insel_waffel,.5),'meer_d_nebel':(nebel,.8),'meer_d_delfin':(delfin,.55),'meer_d_wal':(wal,.62),'meer_d_fontaene':(fontaene,.5),'meer_d_schildkroete':(schildkroete,.55),'meer_d_flasche':(flasche,.55),'meer_d_moewe':(moewe,.6),'meer_d_fisch':(lambda:D.fisch(),.55),'meer_d_fisch2':(lambda:D.fisch(ROSA),.55),'meer_d_steg':(steg,.62),'meer_d_wegweiser':(wegweiser,.62),
 'meer_d_sonne':(lambda:setz(H_.sonne,0,0,1),.62),'meer_d_wolke':(lambda:setz(H_.wolke,0,0,.6),.95),
 'boot_d_hinten':(boot_hinten,.42),'boot_d_mast':(mast,.42),'boot_d_vorn':(boot_vorn,.42),'boot_d_gischt':(gischt,.42),'boot_d_see':(see,.62),
 'geld_d_note5':(lambda:note('#7f9fbe','#b9cfe0'),.8),'geld_d_note10':(lambda:note(KORALLE,'#f7c7b8'),.8),'geld_d_beutel_hinten':(lambda:beutel('hinten'),.95),'geld_d_beutel_vorn':(lambda:beutel('vorn'),.95),'geld_d_tablett':(tablett,.9),'geld_d_klingel':(klingel,.75),'geld_d_wechselkasse':(wechselkasse,.75)}
WELLEN=((16.2,5.6,.3,1.25,1.2,'#7cc3c6','#a5d6d3',21),(11.6,5,.34,1.45,2.6,TUERKIS,'#97cfcb',18),(7.6,4.6,.36,1.7,.6,'#62b4b5','#8ac8c4',15),(4.3,3.9,.38,1.95,3.1,'#56a9ad','#7fc2bf',13),(1.0,3.8,.4,2.1,1.9,'#4fa2a8','#79bdbb',11),(-1.7,3.2,.4,2.3,.4,TIEF,'#70b7b6',10),(-4.0,2.9,.3,2.6,2.2,'#438f9a','#5fa9ac',8))
if __name__=='__main__':
    was=sys.argv[1]
    if was=='wellen':
        himmel_weit('#8ecbe0','#fdeede');teil('himmel');group('m');G.on=True;welle(21,8,.26,1.1,0,'#8fcdd0','#b6dedb',24)
        for i,q in enumerate(WELLEN):teil(f'w{i}');group(f'w{i}');welle(*q)
        ebene('meer_himmel',['himmel'],voll=True);[ebene(f'meer_w{i}',[f'w{i}'],voll=True) for i in range(len(WELLEN))]
    else:
        L_=[n for n in TEILE if was=='dinge' or any(n.endswith('_'+w) for w in was.split(','))]
        for n in L_:
            f,s=TEILE[n];teil(n);g=group(n,(0,0,0),0,s);fein(1)
            if n=='geld_d_tablett':g.rotation_euler=(.62,0,0)
            if n=='boot_d_see' or n=='geld_d_tablett':fein(0)
            f();ebene(n,[n],ref=(0,0,0))
