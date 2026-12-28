"""Katzen in Einzelteilen. Aufruf: python tiere.py tiger"""
from gemein import *
KATZEN={'tiger':dict(fell='#d9975a',streifen='#b56a34',augen='#7fb25a',halsband='#5f9aa8',gross=.98)}
def katze(p):
    base,dark=p['fell'],p['streifen'];wh=lin('#fff6ec')
    def cf(P):
        x,y,z=P.T;c=mix(np.tile(lin(base),(len(P),1)),lin(dark),(np.sin(z*42+4*np.abs(x)+y*8)*3-1)*.8)
        c=mix(c,wh,(1-np.hypot(x/.10,(z-.60)/.085))*8*(y<-.12));c=mix(c,wh,(1-np.hypot(x/.10,(z-.38)/.18))*6*(y<-.05)*(z<.55));return mix(c,wh,(.09-z)*40*(y<-.08))
    ey=[np.array([x*.088,-.245,.70]) for x in(-1,1)]
    def stueck(ps,n,f=cf,m=None):
        V,F,_=sdf(ps,.045,.01);G.on=False;mesh(V,F,f(V),FELT());G.on=True;fur(V,F,f,n,.026,.0009,(0,.1,-1.),.8,m)
    teil('koerper');ps=[ell((0,.08,.26),(.2,.23,.26)),ell((0,-.02,.42),(.14,.14,.17))]
    for x in(-1,1):ps+=[cap((x*.08,-.1,.32),(x*.085,-.16,.05),.06,.055),ell((x*.17,.02,.1),(.09,.17,.1)),ell((x*.085,-.2,.04),(.06,.07,.042))]
    stueck(ps,80000);a=np.linspace(0,2*np.pi,50);tube(np.stack([.145*np.cos(a),-.05+.14*np.sin(a),.535+.02*np.sin(a)],-1),.014,p['halsband'],CLOTH());ball((0,-.21,.505),.026,'#f2c14e',GOLD(),16)
    teil('schwanz');kr=lambda P:mix(mix(np.tile(lin(base),(len(P),1)),lin(dark),(np.sin(P[:,2]*30+P[:,0]*22)*3-1)*.8),wh,(P[:,2]-.47)*30)
    stueck([cap((.1,.22,.09),(.33,.16,.09),.05,.052),cap((.33,.16,.09),(.42,.12,.28),.052,.052),cap((.42,.12,.28),(.37,.1,.50),.052,.055)],30000,kr)
    for nm,zu in(('kopf_offen',0),('kopf_zu',1)):
        teil(nm);ps=[ell((0,-.09,.68),(.215,.185,.18)),ell((0,-.24,.625),(.09,.07,.06))]+[cap((x*.13,-.07,.78),(x*.175,-.06,.93),.065,.012) for x in(-1,1)]
        stueck(ps,70000,cf,None if zu else lambda P:np.min([np.linalg.norm(P-e,axis=1) for e in ey],0)>.043)
        for x,e in zip((-1,1),ey):
            if zu:
                a=np.linspace(-1,1,14);G.on=False;tube(np.stack([e[0]+.042*a,e[1]-.052+.02*a**2+0*a,e[2]+.012-.024*a**2],-1),.0065,'#3a2018',FELT(),8);G.on=True
            else:
                D,F2=ico(5);an=np.arccos(np.clip(D@nrm((x*.1,-1,.05)),-1,1));c=mix(np.tile(lin('#060505'),(len(D),1)),lin(p['augen']),(an-.5)*30);c=mix(c,lin('#1c120c'),(an-.95)*20);c=mix(c,np.array([3.,3,3]),(.2-np.arccos(np.clip(D@nrm((-.25,-1,.35)),-1,1)))*40);mesh(D*.043+e,F2,c,GLASS())
            t=np.linspace(0,1,6);strands(np.stack([np.stack([x*(.05+.2*t),-.30+.05*t,.615+(k-1)*.035*t-.03*t**2],-1) for k in range(3)]),lin('#ffffff'),.0016)
        ball((0,-.312,.652),(.02,.014,.014),'#e58a92',SHOE(),14)
        m=np.linspace(-1,1,20);G.on=False;tube(np.stack([m*.04,-.311+.02*m**2,.612+.018*np.abs(np.sin(m*np.pi))*-1+.006],-1),.0045,'#8a4a40',FELT(),8);G.on=True
if __name__=='__main__':
    wer=sys.argv[1];p=KATZEN[wer];rot=-.22;drehung(rot);g=group(wer,(0,0,0),rot,p['gross']);katze(p);bpy.context.view_layer.update();o=proj((0,0,0))
    json.dump({k:[round(a-b,1) for a,b in zip(proj(g.matrix_world@mathutils.Vector(v)),o)] for k,v in dict(hals=(0,-.03,.54),schwanz=(.16,.2,.1)).items()},open(f'{ROH}/{wer}_gelenke.json','w'))
    for t,s in(('schwanz',['koerper']),('koerper',['kopf_offen']),('kopf_offen',[]),('kopf_zu',[])):ebene(f'{wer}_{t}',t,s,ref=(0,0,0))
