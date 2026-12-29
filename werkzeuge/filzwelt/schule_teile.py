"""Gegenstände der Filzschule, Filzbuchstaben und -ziffern, dazu die neuen Möbel fürs eigene Zimmer (gegen Scheine)."""
from laden import *
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as nd
from skimage.measure import marching_cubes
SCHRIFT='/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf'
def glyph(t,x=0,y=0,z=0,h=1.,c=ROT,dick=.13):
    """Zeichen als weiches Filzkissen, Mitte unten auf (x, y, z), Höhe h der Großbuchstaben"""
    f=ImageFont.truetype(SCHRIFT,100);b=f.getbbox(t);w=b[2]-b[0]+24;im=Image.new('L',(w,124),0);ImageDraw.Draw(im).text((12-b[0],110-f.getbbox('H')[3]),t,font=f,fill=255)
    f1=ImageFont.truetype(SCHRIFT,100).getbbox('H');gh=f1[3]-f1[1];q=gh/50;m=im.resize((round(w/q),round(124/q)),Image.LANCZOS);a=np.array(m)/255.;d=nd.distance_transform_edt(np.pad(a>.5,3))[3:-3,3:-3]/50.
    d=nd.gaussian_filter(d,.6);H_=dick*np.sqrt(np.clip(1-(1-np.clip(d/.075,0,1))**2,0,1));n=13;Y=np.linspace(-dick*1.4,dick*1.4,n);vol=H_[None]-np.abs(Y)[:,None,None]-.012;vol=np.pad(vol,2,constant_values=-.1)
    V,Fa,_,_=marching_cubes(vol,0);dy=Y[1]-Y[0];W_=a.shape[1];un=110/q;P=np.stack([(V[:,2]-2-W_/2)/50,(V[:,0]-2)*dy+Y[0],(un-(V[:,1]-2))/50],-1)*h+[x,y,z];return mesh(P,Fa,c,F())
def text(t,x,y,z,h,cs,ab=.95):[glyph(k,x+(i-(len(t)-1)/2)*h*ab,y,z,h,cs[i%len(cs)],.1) for i,k in enumerate(t)]
# ---------- Schule
def tafel():
    x_((0,0,.95),(3.1,.12,1.75),HOLZ,.05);x_((0,-.05,.95),(2.85,.1,1.5),'#6f9a80',.02);x_((0,-.2,.06),(2.6,.3,.08),HOLZ,.02);text('ABC',-.0,-.14,1.02,.48,('#fff3e2','#f3b1bf','#f2d06a'),1.05);text('123',0,-.14,.34,.4,('#a9d0e0','#fff3e2','#f3b1bf'),1.05)
    [r_([(-.9+i*.2,-.25,.13),(-.83+i*.2,-.25,.13),(-.76+i*.2,-.25,.13)],.035,c) for i,c in enumerate(('#ffffff',ROSA,HONIG))];x_((.8,-.24,.16),(.34,.14,.12),BLAU,.03)
def rechenschieber():
    [x_((s*.95,0,.85),(.12,.3,1.7),HOLZ,.04) for s in(-1,1)];x_((0,0,.08),(2.1,.55,.14),HOLZ,.04);x_((0,0,1.7),(2.1,.2,.12),HOLZ,.04)
    for j,c in enumerate((ROT,'#e8a05a',HONIG,'#8fb573',BLAU)):
        z=.36+j*.27;r_([(-.92,0,z),(0,0,z),(.92,0,z)],.02,CREME);n=(4,6,2,7,5)[j];[b_((-.8+i*.145 if i<n else .8-(9-i)*.145,0,z),(.072,.11,.12),c,14) for i in range(10)]
def herzbaum():
    s_([cap((0,0,.05),(0,0,1.1),.14,.09),cap((0,0,.75),(-.5,0,1.45),.08,.05),cap((0,0,.8),(.52,0,1.5),.08,.05),cap((0,0,1.0),(.05,0,1.95),.08,.05)]+[cap((0,0,.08),(s*.35,-.1,.02),.1,.04) for s in(-1,1)],HOLZ,.06,.02)
    [s_([ell((x,.05,z),(r,.24,r*.85))],c,.02,.03) for x,z,r,c in((-.55,1.7,.42,'#c3dcae'),(.58,1.75,.42,'#c3dcae'),(0,2.15,.5,'#b3d09c'),(0,1.6,.4,'#b3d09c'))]
    for x,z,c in((-.7,1.62,ROT),(-.32,1.95,ROSA),(.1,2.4,ROT),(.35,2.0,HONIG),(.75,1.65,ROSA),(0,1.6,LILA)):herz(x,-.27,z,.14,c,.35)
def schultuete():
    V,Fa,u,w=grid(100,60,lambda u,w:((.03+.36*w)*np.cos(u),(.03+.36*w)*np.sin(u),.02+1.25*w));V=V@np.array([[math.cos(.12),0,-math.sin(.12)],[0,1,0],[math.sin(.12),0,math.cos(.12)]]);mesh(V,Fa,mix(np.tile(lin(BLAU),(len(u),1)),lin(HONIG),(.2-np.hypot((u/6.283*6+.5*(np.floor(w*6)%2))%1-.5,(w*6)%1-.5))*18),F(),solid=.02)
    s_([cap((.15+.3*math.cos(a),.3*math.sin(a),1.28),(.17+.1*math.cos(a),.1*math.sin(a),1.62),.13,.05) for a in np.arange(6)*1.047],'#fbdde2',.06,.02);r_(np.stack([.18+.13*np.cos(np.linspace(0,6.283,30)),.13*np.sin(np.linspace(0,6.283,30)),0*np.linspace(0,1,30)+1.62],-1),.035,ROT);[s_([cap((.18+s*.03,-.14,1.62),(.18+s*.2,-.16,1.68),.03,.08)],ROT,.02,.014) for s in(-1,1)];herz(.06,-.33,.85,.17,ROT,.3)
def ranzen():
    x_((0,0,.45),(.85,.4,.8),ROT,.12);x_((0,-.2,.6),(.8,.08,.5),'#c4505f',.08);x_((0,-.24,.22),(.6,.1,.28),HONIG,.05);[b_((s*.25,-.27,.42),.055,HONIG,12) for s in(-1,1)];r_(spl([(-.14,0,.84),(0,0,.98),(.14,0,.84)],10),.04,'#c4505f');herz(0,-.25,.62,.11,CREME,.3)
def schulbank():
    x_((0,0,.86),(1.5,.8,.1),HOLZ,.03);x_((0,.05,.68),(1.35,.6,.22),'#e6c394',.03);[x_((s*.62,y,.34),(.1,.1,.7),'#8fb092',.03) for s in(-1,1) for y in(-.28,.3)]
    x_((-.35,-.05,.94),(.5,.38,.05),CREME,.01);x_((-.35,-.05,.965),(.04,.38,.03),ROT,.005);r_([(.05,-.2,.95),(.2,-.05,.95),(.32,.08,.95)],.03,ROSA);b_((.5,.05,1.03),(.11,.1,.11),ROT,16);r_([(.5,.05,1.12),(.51,.05,1.17),(.53,.05,1.21)],.012,'#7fa863')
def stempelheft():
    [x_((s*.36,0,.06),(.7,.95,.09),CREME,.02,(0,s*-.05,0)) for s in(-1,1)];x_((0,0,.02),(1.5,1.02,.05),ROT,.02)
    [star((x,y,.13),.1,.03,(HONIG,ROSA)[(i+j)%2],F()) if 0 else b_((x,y,.13),(.09,.09,.03),(HONIG,ROSA,BLAU)[(i+j)%3],12) for i,x in enumerate((-.55,-.2,.2,.55)) for j,y in enumerate((-.28,.02,.3))]
def schulhaus():
    x_((0,0,.55),(1.35,.8,1.1),'#fbe6c8',.05);[x_((s*.38,-.0,1.32),(1.02,1.0,.1),ROT,.03,(0,s*.62,0)) for s in(-1,1)];V=np.array([[-.66,-.4,1.08],[.66,-.4,1.08],[0,-.4,1.55]]);mesh(np.vstack([V,V+[0,.8,0]]),[[0,1,2],[5,4,3]],'#fbe6c8',F())
    x_((0,0,1.75),(.4,.4,.42),CREME,.03);l_([(.36,0),(.15,.24),(.01,.42)],ROT,(0,0,1.95),U=60);b_((0,-.2,1.74),(.09,.05,.1),HONIG,14);s_([cap((0,-.4,.05),(0,-.4,.38),.17,.17)],HOLZ,.01,.016);b_((.08,-.57,.28),.03,HONIG,8)
    [(x_((s*.45,-.41,.62),(.3,.05,.34),'#bfe0ea',.02),x_((s*.45,-.43,.62),(.03,.05,.34),CREME,.005),x_((s*.45,-.43,.62),(.3,.05,.03),CREME,.005),x_((s*.45,-.46,.42),(.38,.1,.06),HOLZ,.02)) for s in(-1,1)];herz(0,-.43,1.22,.13,ROT,.3)
def buntstifte():l_([(.01,0),(.2,0),(.22,.4),(.19,.4),(.01,.34)],LILA);[(r_([(x,y,.3),(x*1.15,y,.5),(x*1.3,y,.66)],.04,c),s_([cap((x*1.3,y,.66),(x*1.38,y,.76),.038,.008)],CREME,.005,.008)) for x,y,c in((-.12,0,ROT),(-.03,-.06,HONIG),(.06,.03,BLAU),(.13,-.03,'#8fb573'))]
# ---------- neue Möbel
def thron():
    s_([cap((-.32,.3,.6),(-.32,.3,1.75),.16,.13),cap((.32,.3,.6),(.32,.3,1.75),.16,.13),ell((0,.3,1.25),(.45,.16,.75))],ROT,.08,.025);x_((0,-.05,.5),(1.1,.9,.32),ROT,.1);[(s_([cap((s*.6,-.4,.85),(s*.6,.3,.9),.11,.11)],'#e8bd62',.02,.018),x_((s*.6,-.05,.45),(.14,.85,.8),'#e8bd62',.05),b_((s*.6,-.45,.85),.13,HONIG,16)) for s in(-1,1)]
    for x,z in((-.4,1.95),(0,2.12),(.4,1.95)):b_((x,.28,z),.11,HONIG,16)
    r_(spl([(-.48,.2,1.75),(-.25,.17,1.98),(0,.16,2.02),(.25,.17,1.98),(.48,.2,1.75)],24),.06,'#e8bd62');herz(0,.1,1.4,.2,HONIG,.25);[b_((x,-.5,.36),.06,HONIG,10) for x in(-.4,-.13,.13,.4)]
def muschelsofa():
    [s_([cap((0,.25,.45),(1.05*math.sin(a),.32,.5+1.05*math.cos(a)),.12,.2)],(ROSA,'#fbdde2')[i%2],.02,.026) for i,a in enumerate(np.linspace(-1.3,1.3,9))];s_([ell((0,-.1,.36),(1.0,.55,.3))],'#fbdde2',.04,.03);b_((-.45,-.5,.62),.15,'#fffdf6',20);[b_((x,-.6,.14),.08,'#e58a99',10) for x in np.linspace(-.6,.6,6)]
def pilzhocker():l_([(.01,0),(.26,0),(.2,.25),(.24,.5),(.01,.5)],CREME);s_([ell((0,0,.6),(.52,.5,.24))],ROT,.02,.02);[b_((x,y,z),(.1,.08,.06),CREME,12) for x,y,z in((-.22,-.3,.72),(.12,-.36,.7),(.32,-.12,.76),(-.02,-.05,.84),(-.38,-.02,.72))]
def wolkenlampe(an=False):
    r_([(0,0,2.6),(0,0,1.5),(0,0,.4)],.018,CREME);m=mat('glow',emit=.75) if an else F();c='#fff0c8' if an else '#fbf7f2'
    for x,z,r in((-.36,.08,.26),(0,.18,.36),(.36,.08,.28),(0,-.02,.3)):ball((x,0,z),(r,r*.7,r*.85),c,m,26)
    for i,x in enumerate((-.4,-.13,.14,.41)):l=.35+.15*(i%2);r_([(x,-.02,-.15),(x,-.02,-.3),(x,-.02,-.15-l)],.01,CREME);(star((x,-.02,-.22-l),.1,.03,HONIG,GOLD()) if i%2 else s_([cap((x,-.02,-.24-l),(x,-.02,-.1-l),.06,.01)],BLAU,.01,.01))
def sternlampe(an=False):
    r_([(0,0,2.6),(0,0,1.4),(0,0,.45)],.018,CREME);star((0,0,0),.55,.24,'#ffe39a' if an else '#f2c879',mat('glow',emit=.8) if an else F(),ratio=.55);on=G.on;[auge((s*.13,-.25,.05),.035) for s in(-1,1)];mund(-.25,-.12,.09);[b_((s*.24,-.22,-.06),(.05,.02,.04),'#f3a0a8',8) for s in(-1,1)]
def pilzlampe(an=False):
    l_([(.01,0),(.24,0),(.17,.3),(.2,.75),(.01,.75)],CREME);m=mat('glow',emit=.7) if an else F();V,Fa,_=sdf([ell((0,0,.95),(.6,.55,.34))],.02,.024);V[:,2]=np.maximum(V[:,2],.8);mesh(V,Fa,'#ff9a94' if an else ROT,m);[ball((x,y,z),(.11,.07,.08),'#fff6d8' if an else CREME,m,14) for x,y,z in((-.28,-.36,1.05),(.12,-.45,1.02),(.36,-.18,1.12),(0,-.2,1.23))];[auge((s*.07,-.185,.5),.028) for s in(-1,1)];mund(-.19,.38,.05)
def burg():
    st=lambda V:mix(np.tile(lin('#e6d5cc'),(len(V),1)),lin('#cdb8ae'),((np.sin(V[:,2]*21)>.95)|(np.sin(V[:,0]*15+np.floor(V[:,2]*3.35)*1.57)>.97))*1.)
    V=x_((0,.1,.5),(1.7,.7,1.0),'#e6d5cc',.03);[x_((x,-.22,1.06),(.18,.14,.16),'#e6d5cc',.02) for x in(-.55,-.28,0,.28,.55)]
    for s in(-1,1):l_([(.01,0),(.33,0),(.3,1.35),(.36,1.42),(.36,1.55),(.01,1.55)],lambda u,w:mix(np.tile(lin('#e6d5cc'),(len(u),1)),lin('#cbb5ab'),((np.sin(w*70)>.93))*1.),(s*.95,0,0),U=100);l_([(.42,0),(.2,.4),(.01,.8)],(ROSA,BLAU)[s>0],(s*.95,0,1.55));s_([cap((s*.95,0,2.36),(s*.95+.2,0,2.3),.05,.01)],HONIG,.01,.01);s_([cap((s*.95,-.31,.8),(s*.95,-.31,.92),.07,.07)],'#5f7284',.01,.014)
    s_([cap((0,-.26,.05),(0,-.26,.45),.24,.24)],'#a9764a',.01,.018);herz(0,-.27,.84,.12,ROT,.3)
def feentanne():
    r_([(0,0,0),(0,0,.15),(0,0,.3)],.11,HOLZ)
    for j,(r,z,h) in enumerate(((.72,.22,.85),(.58,.72,.78),(.4,1.18,.7))):
        l_([(r,z),(r*.55,z+h*.5),(.02,z+h)],('#6f9a68','#7fa878','#8fb586')[j],(0,0,0),U=100,fn=lambda u,w:1+.07*np.sin(u*9)*(1-w));[b_((r*.93*math.sin(a),-r*.93*math.cos(a),z+.04),.075,(ROT,HONIG,BLAU,ROSA)[(i+j)%4],12) for i,a in enumerate(np.linspace(-1.2,1.2,5-j))]
    star((0,0,2.0),.2,.07,'#ffce54',GOLD())
def puppenhaus():
    x_((0,.25,.95),(1.7,.08,1.5),CREME,.02);[x_((x,0,.95),(.08,.6,1.5),ROSA,.03) for x in(-.85,.85)];x_((.02,.02,.95),(.06,.5,1.5),CREME,.02);[x_((0,0,z),(1.75,.6,.08),HOLZ,.02) for z in(.2,.95,1.7)];[x_((s*.48,0,2.05),(1.2,.75,.1),'#c4505f',.03,(0,s*.62,0)) for s in(-1,1)]
    x_((-.45,.2,.55),(.7,.04,.62),'#cfe3ea',.01);x_((.45,.2,.55),(.7,.04,.62),'#fbe6b8',.01);x_((-.45,.2,1.32),(.7,.04,.62),'#e4d5f0',.01);x_((.45,.2,1.32),(.7,.04,.62),'#dbe8cc',.01)
    x_((-.45,-.02,.36),(.45,.3,.14),BLAU,.04);x_((-.45,.1,.5),(.45,.1,.3),BLAU,.04);l_([(.18,.24),(.18,.28)],HOLZ,(.45,-.02,.25));b_((.45,-.02,.6),.07,ROT,10);r_([(.45,-.02,.25),(.45,-.02,.4),(.45,-.02,.5)],.04,HOLZ);x_((-.45,0,1.1),(.55,.32,.14),ROSA,.04);b_((-.63,0,1.22),(.1,.12,.06),CREME,12);l_([(.12,.0),(.14,.2)],HONIG,(.35,0,1.0));s_([ell((.35,0,1.34),(.15,.12,.18))],'#8fb573',.01,.014);herz(0,-.38,2.12,.12,HONIG,.3)
def wimpel():
    a=np.linspace(-1,1,30);r_(np.stack([a*1.6,0*a,.28*a**2],-1),.02,CREME)
    for i,x in enumerate(np.linspace(-1.35,1.35,7)):
        z=.28*(x/1.6)**2;V=np.array([[x-.17,-.02,z],[x+.17,-.02,z],[x,-.02,z-.38]]);mesh(np.vstack([V,V+[0,.03,0]]),[[0,2,1],[3,4,5]],(ROT,HONIG,'#8fb573',BLAU,LILA,ROSA,'#e8a05a')[i],F(),solid=.02);b_((x,-.06,z-.12),.045,CREME,8)
