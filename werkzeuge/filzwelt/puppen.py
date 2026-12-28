"""Puppen in Einzelteilen. Aufruf: python puppen.py helena vorn|seite [teil,teil]
Aussehen aller Puppen steht hier an einer Stelle. Alle haben denselben Körper (1.15), damit die Kleidung aus kleider.py jeder passt;
wie groß eine Puppe im Spiel wirkt, steht in filzwelt/daten/puppen.js."""
from gemein import *
PUPPEN={
 'helena':dict(haut='#ffe3cf',augen='#4f8fc4',brauen='#b98a4e',haar='#f7c566',frisur='zoepfe',schleife='#e58a99',gross=1.15),
 'lewin': dict(haut='#ffdcc2',augen='#7a5230',brauen='#a57a46',haar='#e0b777',frisur='kurz',schleife=None,gross=1.15),
 'lotte': dict(haut='#fcd6b8',augen='#5b9474',brauen='#96693c',haar='#d8b083',frisur='bob',schleife=None,gross=1.15),
}
def arm(s,posen,p):
    sh,el,ha=[np.array(v,float)*[s,1,1] for v in posen];sk=p['haut'];n='l' if s<0 else 'r'
    teil('oberarm_'+n);V,F,_=sdf([cap(sh,el,.088,.083)],.01,.0075);mesh(V,F,lin(sk),VINYL())
    teil('unterarm_'+n);f=nrm(ha-el);side=nrm(np.cross(f,[0,-1,.01]));th=-s
    ps=[cap(el,ha,.084,.057),ell(ha+f*.055,(.07,.062,.07))]
    for i in range(4):
        o=side*(i-1.5)*.034;ps.append(cap(ha+f*.09+o,ha+f*.15+o*1.15+np.array([0,-.02,0]),.0225,.019))
    ps.append(cap(ha+f*.04+side*.055*th,ha+f*.1+side*.105*th,.025,.02));V,F,_=sdf(ps,.022,.0075)
    mesh(V,F,mix(lin(sk),lin('#e8868a'),.35*np.exp(-(np.linalg.norm(V-(ha+f*.15),axis=1)/.06)**2)),VINYL())
    return sh,el
def bein(s,p):
    n='l' if s<0 else 'r';sk=p['haut'];teil('bein_'+n)
    V,F,_=sdf([cap((s*.15,0,.72),(s*.155,-.01,.40),.12,.10),cap((s*.155,-.01,.38),(s*.16,.01,.14),.102,.068)],.02,.009)
    mesh(V,F,mix(lin(sk),lin('#e8868a'),.3*np.exp(-((V[:,2]-.4)/.05)**2)*(V[:,1]<-.05)),VINYL())
def zoepfe(p):
    c=p['haar'];teil('haar');cap_under(c);d=roots(17000);s=np.sign(d[:,0]+.02*np.sin(d[:,1]*20));T=nrm(np.stack([s*.97,np.full(len(d),.16),np.full(len(d),.12)],-1))
    t=np.linspace(0,1,14)[None,:,None];rr=(1.02+.05*rng.random(len(d)))[:,None,None]+.03*np.sin(t*np.pi)
    strands(toW(slerp(d,T+rng.normal(0,.03,d.shape),t)*rr),hc(len(d),c),.0025,.002,True);fringe(4200,c)
    for s in(-1,1):
        nm='l' if s<0 else 'r';teil('zopf_'+nm);n=7000;t=np.linspace(0,1,30);ca=rng.integers(0,9,n)*2*np.pi/9
        path=np.stack([s*(1.0+.42*np.sin(t*2.2)),.14-.12*t,.14+.12*np.sin(t*3)-1.25*t**1.3],-1);rad=np.interp(t,[0,.12,.4,.8,1],[.05,.13,.24,.19,.07]);an=rng.random(n)*6.28;q=np.sqrt(rng.random(n))
        ph=ca[:,None]+t*9*s;o=np.stack([np.cos(ca[:,None])*rad*.75+.075*np.cos(ph)*np.minimum(t*4,1),np.sin(ca[:,None])*rad*.75+.075*np.sin(ph)*np.minimum(t*4,1),.02*np.sin(ph)],-1)
        strands(toW(path[None]+o+np.stack([np.cos(an)*q,np.sin(an)*q,0*q],-1)[:,None]*(rad*.36)[None,:,None]),hc(n,c),.0025,.001,True)
        teil('schleife_'+nm);M=toW(np.array([s*1.08,.08,.2]))
        for q2 in(-1,1):
            V,F=sdf([cap(M,M+np.array([q2*.13,-.03,.07]),.03,.075),cap(M,M+np.array([q2*.13,-.03,-.03]),.03,.065)],.05,.008)[:2];mesh(V,F,p['schleife'],CLOTH())
        ball(M+np.array([0,-.05,0]),.042,p['schleife'],CLOTH())
if __name__=='__main__':
    wer,sicht=sys.argv[1:3];nur=sys.argv[3].split(',') if len(sys.argv)>3 else None;p=PUPPEN[wer]
    rot=0 if sicht=='vorn' else .78;drehung(rot);g=group(wer,(0,0,0),rot,p['gross'])
    koepfe={'kopf_offen':{},'kopf_halb':dict(zu=.5),'kopf_zu':dict(zu=1),'kopf_froh':dict(froh=True),'kopf_mund':dict(mund='auf'),'kopf_kau':dict(mund='kau')}
    for k,a in koepfe.items():teil(k);head(p['haut'],p['augen'],p['brauen'],**a)
    
    if p['frisur']=='zoepfe':zoepfe(p)
    else:teil('haar');(short if p['frisur']=='kurz' else bob)(p['haar'])
    teil('koerper');neck(p['haut']);lathe([(.10,1.25),(.155,1.2),(.17,1.05),(.17,.9),(.2,.76),(.17,.62),(.05,.58)],'#fff4e6',CLOTH())
    gel={}
    for s in(-1,1):
        n='l' if s<0 else 'r';bein(s,p)
        a=arm(s,[(.23,0,1.15),(.375,-.04,.97),(.47,-.13,.77)] if sicht=='vorn' else [(.215,0,1.14),(.25,.02,.92),(.255,-.05,.71)],p)
        gel['schulter_'+n],gel['ellbogen_'+n]=a;gel['huefte_'+n]=(s*.15,0,.70);gel['zopf_'+n]=toW(np.array([s*1.04,.08,.18]))
    gel['hals']=(0,0,1.27);gel['taille']=(0,0,.98);bpy.context.view_layer.update();o=proj((0,0,0))
    json.dump({k:[round(a-b,1) for a,b in zip(proj(g.matrix_world@mathutils.Vector([float(q) for q in v])),o)] for k,v in gel.items()},open(f'{ROH}/{wer}_{sicht}_gelenke.json','w'))
    ob=['kopf_offen','haar']
    T={'koerper':ob,'haar':[],**{k:['haar'] for k in koepfe}}
    for n in'lr':T.update({'bein_'+n:[],'oberarm_'+n:[],'unterarm_'+n:[]});p['frisur']=='zoepfe' and T.update({'zopf_'+n:['haar'],'schleife_'+n:[]})
    for t,sch in T.items():
        if nur and t not in nur:continue
        loch=['kopf_offen'] if t=='haar' else ['kopf_offen','haar'] if t.startswith('schleife') else []
        ebene(f'{wer}_{sicht}_{t}',t,sch,loch,ref=(0,0,0))
