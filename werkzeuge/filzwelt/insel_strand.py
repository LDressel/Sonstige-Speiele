"""Palmeninsel: Strand (Klettern, Springen, Angeln) und Camp. Aufruf: python insel_strand.py flaechen | dinge | <teil,teil>"""
import sys
from insel_karte import *
import jahr_teile as JT
def strand(cx,cy,rx,ry,z,rand=.1):
    """Sandfläche, an der Wasserlinie abgeschnitten, mit Schaumrand."""
    G.vd=np.array([0,.3,1.]);G.cap=260000;G.dens,G.L,G.r=5200,.06,.003;x0,x1,y0,y1=cx-rx*1.1,cx+rx*1.1,cy-ry*1.1,cy+ry*1.1;wb=lambda a:1+.045*np.sin(a*5+1)+.03*np.sin(a*9)
    def f(u,w):X=x0+(x1-x0)*u/(2*np.pi);Y=y0+(y1-y0)*w;d=np.hypot((X-cx)/rx,(Y-cy)/ry)*wb(np.arctan2(Y-cy,X-cx));return X,Y,z*glatt((1.0-d)/.4)+.015*np.sin(X*5+Y*3)*(d<.95)
    V,Fa,u,w=grid(380,280,f,wrap=False);d=np.hypot((V[:,0]-cx)/rx,(V[:,1]-cy)/ry)*wb(np.arctan2(V[:,1]-cy,V[:,0]-cx));Fa=np.asarray(Fa);Fa=Fa[(d[Fa]<1.0).all(1)]
    col=mix(mix(np.tile(lin(SAND),(len(V),1)),lin('#f7e7c0'),.5+.5*np.sin(V[:,0]*1.7+2*np.sin(V[:,1]))),lin('#cfae78'),glatt((d-.86)/.1)*.75);mesh(V,Fa,col,F());G.vd=np.array([0,1.,0]);G.cap=110000
    a=np.linspace(0,2*np.pi,900);r=.995/wb(a);n=np.convolve(np.random.default_rng(4).uniform(0,1,908),np.ones(9)/9,'valid');G.dens,G.L,G.r=7000,.075,.0019
    tube(np.stack([cx+rx*r*np.cos(a),cy+ry*r*np.sin(a),0*a+.02],-1),rand*(.6+1.6*np.clip(n*2.4-.75,0,1)),SCHAUM,F(),10);fein(1)
def baum_(h,neig):palme(h,neig,3,.2)
def angelrute():r_([(0,0,0),(0,0,1.1),(0,0,2.3)],[.05,.036,.02],HOLZ);l_([(.01,0),(.075,0),(.075,.42),(.01,.42)],KORALLE);b_((.09,-.03,.55),(.09,.06,.09),TUERKIS,14);b_((0,0,2.32),.035,HONIG,10)
def schwimmer():b_((0,0,.02),.13,ROT,18);b_((0,0,.1),.105,CREME,18);r_([(0,0,.18),(0,0,.26),(0,0,.32)],.022,HOLZ)
def fisch_(c,c2=CREME):
    s_([ell((0,0,.3),(.4,.16,.27)),cap((.32,0,.3),(.6,0,.5),.06,.11),cap((.32,0,.3),(.6,0,.1),.06,.11)],lambda V:mix(np.tile(lin(c),(len(V),1)),lin(c2),(np.sin(V[:,0]*15)-.45)*5),.05,.014);s_([cap((-.08,0,.55),(.12,0,.62),.05,.04)],c,.02,.012);auge((-.24,-.14,.36),.042);b_((-.17,-.16,.24),(.05,.02,.035),ROSA,10)
def kugelfisch():
    s_([ell((0,0,.36),(.36,.3,.33)),cap((.3,0,.36),(.5,0,.36),.05,.1)],lambda V:mix(np.tile(lin('#f3cf6b'),(len(V),1)),lin(CREME),glatt((.32-V[:,2])*7)),.04,.014);[s_([cap((.33*math.cos(a)*math.cos(b)*1.02,-.27*math.cos(b)*1.0,.36+.31*math.sin(a)*math.cos(b)),(.45*math.cos(a)*math.cos(b),-.3*math.cos(b),.36+.43*math.sin(a)*math.cos(b)),.03,.008)],HONIG,.01,.01) for a in np.arange(9)*2*math.pi/9 for b in(.25,)];[auge((s*.13-.04,-.28,.42),.045) for s in(-1,1)];mund(-.31,.29,.07,'#a8603a',.014,.03)
def stiefel():
    s_([cap((.05,0,.75),(.05,0,.2),.21,.19),cap((.05,0,.17),(-.38,0,.15),.18,.16)],'#8a6a4e',.06,.016);l_([(.2,0),(.26,0),(.26,.1),(.2,.1)],'#a9845f',(.05,0,.86));x_((-.14,0,.03),(.78,.36,.09),'#5f4838',.04);[r_([(-.1,-.19,z),(.05,-.24,z+.02),(.2,-.18,z)],.02,CREME,6) for z in(.4,.52,.64)];b_((.2,-.17,.3),(.07,.03,.07),'#7fae72',10)
def schatzkiste(auf):
    truhe(auf)
    if auf:[b_((x,y,z),.11,c,14) for x,y,z,c in((-.35,-.12,.78,CREME),(-.1,-.18,.82,'#f4dbe2'),(.15,-.12,.82,CREME),(.38,-.16,.78,'#dbe9ec'),(.02,.05,.92,'#f4dbe2'))]
def sandburg():
    for x,y,r,h in((-.42,.1,.24,.6),(.42,.1,.24,.6),(0,-.05,.3,.85)):l_([(.01,0),(r*1.15,0),(r,h),(r*1.12,h+.04),(r*1.1,h+.12),(.01,h+.1)],'#e6c284',(x,y,0));[x_((x+r*.85*math.cos(a),y+r*.85*math.sin(a),h+.16),(.1,.1,.12),'#e6c284',.02) for a in np.arange(6)*math.pi/3]
    s_([ell((0,0,0),(.85,.5,.16))],SAND,.02,.02);r_([(0,-.05,.95),(0,-.05,1.2),(0,-.05,1.42)],.018,HOLZ,6);mesh([[.02,-.05,1.42],[.02,-.05,1.2],[.3,-.05,1.31]],[[0,1,2]],KORALLE,F(),solid=.03);setz(muschel,0,-.42,.3,.42)
def wasserball():V,Fa,u,w=grid(80,50,lambda u,w:(.4*np.sin(w*np.pi)*np.cos(u),.4*np.sin(w*np.pi)*np.sin(u),.4-.4*np.cos(w*np.pi)));mesh(V,Fa,np.array([lin(q) for q in(KORALLE,CREME,TUERKIS,CREME,HONIG,CREME)])[(np.floor(u/(2*np.pi)*6)%6).astype(int)],F())
def schild(f):
    r_([(0,.1,0),(0,.1,.7),(0,.1,1.5)],.07,HOLZ);x_((0,0,1.12),(1.2,.1,.8),'#e6c795',.05);setz(f,0,-.12,.78,.34)
def zelt(c):
    c2=mix(lin(c),lin('#ffffff'),np.array(.45));B_,H1=1.2,1.75
    for s in(-1,1):
        def f(u,w):t=u/(2*np.pi);return s*(B_*w+.04*np.sin(w*np.pi)),-.62+1.6*t,H1*(1-w)-.05*np.sin(t*np.pi)*(1-w)
        V,Fa,u,w=grid(70,60,f,wrap=False);mesh(V,Fa,np.where((np.floor(w*6)%2>0)[:,None],lin(c),c2),F(),solid=.05)
        def g(u,w):t=u/(2*np.pi);e=.42+.0*t;return s*(B_*w*(e+(1-e)*t)+.02),-.68-.05*np.sin(t*3),H1*(1-w)*.985
        V,Fa,u,w=grid(40,60,g,wrap=False);mesh(V,Fa,np.where((np.floor(w*6)%2>0)[:,None],lin(c),c2),F(),solid=.05)
        r_([(s*.5,-.76,0),(s*.25,-.76,H1*.5),(0,-.76,H1)],.03,CREME,8);r_([(0,-.62,H1+.02),(s*.02,.2,H1),(0,.98,H1)],.05,HOLZ)
    mesh([[-.52,-.5,0],[.52,-.5,0],[0,-.5,H1*.98]],[[0,1,2]],'#6b4a58',F(),solid=.03);herz(0,-.8,H1-.05,.16,ROT if c!=KORALLE else CREME,.2)
def feuer():
    [b_((.52*math.cos(a),.36*math.sin(a),.07),(.13,.11,.1),('#b9aeb0','#a89da0','#c9c0c0')[i%3],14) for i,a in enumerate(np.arange(11)*2*math.pi/11)];[s_([cap((.34*math.cos(a),.22*math.sin(a),.1),(-.05*math.cos(a),0,.5),.075,.06)],('#9a6b42','#b07c4e')[i%2],.01,.014) for i,a in enumerate(np.arange(5)*2*math.pi/5+.3)]
def flammen():
    for x,h,w in((-.17,.55,.13),(.17,.6,.13),(0,.95,.19)):s_([ell((x,0,.22),(w*1.1,w,.2)),cap((x,0,.25),(x*.7,0,h),w*.8,.02)],'#ef8a4a',.07,.016)
    s_([ell((0,-.14,.2),(.14,.09,.15)),cap((0,-.14,.22),(0,-.12,.6),.11,.02)],'#ffd66e',.05,.014)
def stamm():s_([cap((-.8,0,.24),(.8,0,.24),.24,.24)],lambda V:mix(np.tile(lin('#a87b50'),(len(V),1)),lin('#8a6240'),(np.sin(V[:,1]*30+V[:,2]*26)-.3)*2),.02,.018);[(b_((s*.98,0,.24),(.06,.2,.2),'#e6c795',16),r_(np.stack([0*np.linspace(0,6.3,24)+s*1.04,.11*np.cos(np.linspace(0,6.3,24)),.24+.11*np.sin(np.linspace(0,6.3,24))],-1),.012,'#b98a5c',6)) for s in(-1,1)];s_([ell((-.3,-.12,.46),(.22,.12,.05))],'#7fae72',.02,.014)
def tuch(z0,vorn):
    def f(u,w):t=u/(2*np.pi)*2-1;q=(w if vorn else -w)*.42;return t*1.35,-q*np.cos(t*1.45),z0+.55*t**2+.22*(w**2)*np.cos(t*1.5)
    V,Fa,u,w=grid(110,30,f,wrap=False);c=[lin(q) for q in(KORALLE,CREME,TUERKIS,CREME)];mesh(V,Fa,np.array(c)[(np.floor(u/(2*np.pi)*12)%4).astype(int)],F(),solid=.05)
def matte(vorn):
    if vorn:tuch(.55,True);t=np.linspace(-1,1,40);r_(np.stack([t*1.35,-.42*np.cos(t*1.45),.77+.33*t**2],-1),.035,CREME,8)
    else:
        tuch(.55,False)
        for s in(-1,1):r_([(s*1.85,.1,0),(s*1.8,.1,.9),(s*1.75,.1,1.75)],.09,HOLZ);b_((s*1.75,.1,1.78),.13,HONIG,14);[r_([(s*1.35,y,1.1),(s*1.55,.05,1.3),(s*1.76,.08,1.5)],.018,CREME,6) for y in(-.15,0,.15)]
def lichterkette():
    for s in(-1,1):r_([(s*1.7,0,0),(s*1.7,0,1),(s*1.7,0,2.05)],.055,HOLZ);b_((s*1.7,0,2.08),.1,KORALLE,14)
    t=np.linspace(-1,1,40);r_(np.stack([t*1.7,0*t-.05,1.5+.5*t**2],-1),.018,'#7a5a48',6);[b_((q*1.7,-.07,1.38+.5*q*q),(.085,.085,.11),(HONIG,ROSA,TUERKIS)[i%3],14) for i,q in enumerate(np.linspace(-.84,.84,9))]
def fahne(k):
    r_([(0,0,0),(0,0,1.1),(0,0,2.2)],.05,HOLZ);b_((0,0,2.24),.1,HONIG,14);c=(KORALLE,'#7fb4dc','#8fc7a4','#a78bd0')[k]
    V,Fa,u,w=grid(70,40,lambda u,w:(.06+u/(2*np.pi)*1.15,.06*np.sin(u*1.6),1.35+.78*w),wrap=False);mesh(V,Fa,c,F(),solid=.05)
    if k==0:herz(.62,-.12,1.74,.3,CREME,.2)
    if k==1:g=group('st',(0,0,0)) if 0 else 0;star((.62,-.12,1.74),.27,.07,'#ffe08a',F())
    if k==2:setz(lambda:fisch_('#ee9a54'),.62,-.14,1.5,.75)
    if k==3:setz(krone,.62,-.14,1.5,.42)
def camplaterne(an=False):
    """Türkise Henkellaterne mit runder Glaskugel."""
    T='#4fb3ae';l_([(.01,0),(.3,0),(.3,.1),(.22,.16),(.01,.16)],T);b_((0,0,.42),(.23,.23,.28),'#ffe27a' if an else '#f6ecd0',26);l_([(.24,.64),(.27,.68),(.2,.78),(.07,.88),(.01,.9)],T)
    [r_([(x,y,.12),(x*1.12,y*1.12,.42),(x,y,.7)],.022,T,6) for x,y in((-.23,-.1),(.23,-.1))];a=np.linspace(0,np.pi,14);r_([(.24*np.cos(q),0,.8+.3*np.sin(q)) for q in a],.024,HOLZ,8);herz(0,-.27,.08,.13,CREME,.08)
def platsch():
    """Wasserkrone: Wollzungen, die sich nach außen biegen, mit Tropfen an der Spitze."""
    rng=np.random.default_rng(5)
    for reihe,(n,h,y,c) in enumerate(((7,1.5,.12,'#a9dcdc'),(6,1.05,-.1,SCHAUM))):
        for i in range(n):
            q=(i-(n-1)/2)/((n-1)/2);H=h*(1-.35*q*q)*rng.uniform(.85,1.1);X=q*.62;t=np.linspace(0,1,7);P=[(X+q*.75*k*k,y,H*(k*1.25-.3*k*k)) for k in t];r_(P,list(.17*(1-t)+.05),c);b_((P[-1][0]+q*.06,y,P[-1][2]+.06),.085,SCHAUM if reihe else c,14)
    for i in range(9):q=(i-4)/4;b_((q*.95,-.2,.06),.17,SCHAUM,16)
def decke():
    V,Fa,u,w=grid(90,50,lambda u,w:((u/(2*np.pi)-.5)*2.1+.25*(w-.5),(w-.5)*1.1,.05+.03*np.sin(u*3)*np.sin(w*7)),wrap=False);G.vd=np.array([0,.3,-1.]);mesh(V,Fa,np.array([lin(q) for q in(ROSA,CREME,TUERKIS,CREME)])[(np.floor(u/(2*np.pi)*12)%4).astype(int)],F(),solid=.05);G.vd=np.array([0,1.,0]);[r_([(s*(1.05)+.25*(w-.5),(w-.5)*1.1,.05),(s*1.12+.25*(w-.5),(w-.5)*1.1-.01,.03),(s*1.2+.25*(w-.5),(w-.5)*1.1-.02,.01)],.018,CREME,6) for s in(-1,1) for w in np.linspace(.05,.95,9)]
def marsh(c):l_([(.01,-.1),(.1,-.1),(.115,-.05),(.115,.05),(.1,.1),(.01,.1)],c)
def vollmond():
    b_((0,0,.8),(.75,.3,.75),'#fbe6a4',40);[b_((x,-.27,z),(r,.05,r),'#f1d488',14) for x,z,r in((-.4,1.15,.11),(.42,.6,.09),(.35,1.2,.07))];[auge((s*.2,-.31,.86),.05) for s in(-1,1)];[b_((s*.36,-.29,.68),(.1,.03,.07),'#f0b7a0',12) for s in(-1,1)];mund(-.32,.68,.15,'#a8703a',.018,.06)
def campkiste():
    x_((0,0,.3),(1.25,.75,.56),TUERKIS,.05);x_((0,0,.63),(1.32,.82,.14),HOLZ,.05);[x_((s*.42,-.39,.3),(.09,.04,.56),HOLZ,.02) for s in(-1,1)];herz(0,-.42,.32,.2,CREME,.2);setz(lambda:kissen(ROSA,CREME),-.2,.05,.66,.5);r_([(.25,.05,.6),(.35,.02,.95),(.42,0,1.25)],.03,HOLZ);mesh([[.42,0,1.27],[.36,0,1.0],[.78,0,1.12]],[[0,1,2]],KORALLE,F(),solid=.04)
F4=dict(rot=KORALLE,blau='#7fb4dc',gelb='#f1c968',lila='#b7a3d6')
D2={'strand_d_palme1':(lambda:baum_(3.9,1.15),.8),'strand_d_palme2':(lambda:baum_(3.0,1.0),.8),'strand_d_palme3':(lambda:baum_(2.1,.8),.8),'strand_d_rute':(angelrute,.7),'strand_d_schwimmer':(schwimmer,1),'strand_d_eimer':(eimer,.85),
 'strand_d_fisch_orange':(lambda:fisch_('#ee9a54'),.55),'strand_d_fisch_blau':(lambda:fisch_('#7fb4dc'),.55),'strand_d_fisch_rosa':(lambda:fisch_('#e58fae','#f8d9e2'),.55),'strand_d_kugelfisch':(kugelfisch,.55),'strand_d_krebs':(krebs,.55),'strand_d_seestern':(seestern,.62),'strand_d_stiefel':(stiefel,.5),'strand_d_muschel':(muschel,.62),'strand_d_kiste_0':(lambda:schatzkiste(False),.32),'strand_d_kiste_1':(lambda:schatzkiste(True),.32),
 'strand_d_platsch':(platsch,.8),'strand_d_burg':(sandburg,.62),'strand_d_ball':(wasserball,.5),'strand_d_nuss':(lambda:b_((0,0,.17),.17,'#8a5a38',18),.8),'strand_d_schild_camp':(lambda:schild(lambda:zelt(KORALLE)),.62),'camp_d_schild_strand':(lambda:schild(lambda:setz(lambda:palme(1.9,-.3),.1,0,0,.95)),.62),
 **{f'camp_d_zelt_{i}':((lambda c:lambda:zelt(c))(c),.95) for i,c in enumerate(F4.values())},'camp_d_feuer_0':(feuer,.8),'camp_d_flammen':(flammen,.8),'camp_d_stamm_0':(stamm,.75),'camp_d_haengematte_0':(lambda:matte(False),.75),'camp_d_haengematte_v':(lambda:matte(True),.75),'camp_d_lichterkette_0':(lichterkette,.85),**{f'camp_d_fahne_{i}':((lambda k:lambda:fahne(k))(i),.75) for i in range(4)},
 'camp_d_laterne_0':(lambda:camplaterne(False),.75),'camp_d_laterne_1':(lambda:camplaterne(True),.75),'camp_d_kissen_0':(lambda:kissen(ROSA,CREME),.7),'camp_d_kissen_1':(lambda:kissen(TUERKIS,CREME),.7),'camp_d_kissen_2':(lambda:kissen(HONIG,ROT),.7),'camp_d_decke_0':(decke,.75),'camp_d_marsh_0':(lambda:marsh(SCHAUM),1),'camp_d_marsh_1':(lambda:marsh('#e0a45c'),1),'camp_d_mond':(vollmond,.55),'camp_d_kiste':(campkiste,.72)}
if __name__=='__main__':
    was=sys.argv[1]
    if was=='flaechen':
        teil('sand');group('s');strand(-3.7,2.4,5.0,5.2,.5);ebene('strand_sand',['sand'],voll=True)
        teil('csand');group('s2');strand(0,2.5,14,8.5,.4);ebene('camp_sand',['csand'],voll=True)
    else:
        for n in [n for n in D2 if was in('dinge','strand','camp') and (was=='dinge' or n.startswith(was)) or any(w in n for w in was.split(',') if was not in('strand','camp','dinge'))]:f,s=D2[n];teil(n);g=group(n,(0,0,0),0,s);fein(1);f();ebene(n,[n],ref=(0,0,0))
