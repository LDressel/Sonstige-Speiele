from lib import *
H=.44; HZ=1.66
def ico(n):
    import bmesh;b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=n,radius=1);V=np.array([v.co for v in b.verts]);F=np.array([[v.index for v in f.verts] for f in b.faces]);b.free();return V,F
ICO=None;ICO6=ico(6)
def gs(d,c,s): return np.exp(-((d-nrm(c))**2).sum(-1)/(2*s*s))
def head(skin,eye,brow,lip='#d2606c',tilt=0,zu=0,froh=False,mund=None):
    # zu: 0 offen, .5 halb, 1 zu | froh: lachende Augen und offener Mund
    global ICO
    if ICO is None: ICO=ico(7)
    d,F=ICO;x,y,z=d.T;front=y<0
    r=np.ones(len(d))
    for s in(-1,1):
        r+=.085*gs(d,(s*.52,-.78,-.42),.27)-.055*gs(d,(s*.36,-.9,-.03),.17)+.02*gs(d,(s*.36,-.9,.3),.15)
        r+=.028*gs(d,(s*.055,-.96,-.235),.032)
    r+=.115*gs(d,(0,-.96,-.21),.052)+.03*gs(d,(0,-.98,-.1),.06)+.06*gs(d,(0,-.74,-.66),.15)+.03*gs(d,(0,-.88,-.44),.13)
    my=-.45+1.7*x**2;w=np.clip(1-(np.abs(x)/.165)**2,0,1)*front
    up=np.exp(-((z-my-.032+.02*np.exp(-(x/.02)**2))/.022)**2)*w;lo=np.exp(-((z-my+.036)/.026)**2)*w**1.2;gr=np.exp(-((z-my)/.011)**2)*np.clip(1-(np.abs(x)/.2)**4,0,1)*front
    r+=.012*lo
    V=d*r[:,None]*np.array([1.02,.98,1.0]);V[:,2]-=.02
    c=np.tile(lin(skin),(len(d),1));bl=lin('#e8868a')
    for s in(-1,1): c=mix(c,bl,.42*gs(d,(s*.58,-.74,-.36),.17))
    c=mix(c,bl,.35*gs(d,(0,-.96,-.21),.05)+.3*gs(d,(0,-.74,-.66),.09))
    
    ax=np.abs(x);bz=.375-1.1*(ax-.36)**2+.16*(ax-.36);bw=.021*np.clip(1-((ax-.37)/.17)**2,0,1)**.6+1e-4
    c=mix(c,lin(brow),0*np.exp(-((z-bz)/bw)**4)*(np.abs(ax-.37)<.17)*front)
    if froh:
        top=-.40+.5*x**2;bot=top-.17*np.clip(1-(x/.21)**2,0,1);inn=np.clip((top-z)*70,0,1)*np.clip((z-bot)*70,0,1)*(np.abs(x)<.21)*front
        c=mix(c,lin('#8c3040'),inn);c=mix(c,lin('#e8808a'),inn*np.clip((-.475-z+.6*x**2)*40,0,1))
    if mund=='auf':                                                             # weit offen, zum Abbeißen
        rr_=np.hypot(x/.155,(z+.50)/.15);inn=np.clip((1-rr_)*14,0,1)*front;c=mix(c,lin('#b8485c'),np.clip((1.13-rr_)*14,0,1)*front);c=mix(c,lin('#7a2636'),inn);c=mix(c,lin('#ec8d96'),inn*np.clip((-.53-z)*22,0,1));c=mix(c,lin('#ffffff'),inn*np.clip((z+.405)*50,0,1))
    if mund=='kau':                                                             # dicke Backen
        for s in(-1,1):V=V+d*(.13*gs(d,(s*.5,-.78,-.42),.2))[:,None]
    P=lambda V:V*H+np.array([0,0,HZ])
    mesh(P(V),F,c,VINYL())
    def on(xs,zs,rad,cc):
        q=nrm(np.stack([xs,-np.sqrt(1-xs**2-zs**2),zs],-1));ii=np.argmax(q@d.T,1);tube(P(q*(np.linalg.norm(V[ii],axis=1)+.004)[:,None]),rad,cc,FELT(),8)
    G.on=False;t=np.linspace(-1,1,26);(on(t*.21,-.40+.5*(t*.21)**2,.011*(1-.4*t**4),'#b8485c'),on(t*.21,-.40+.5*(t*.21)**2-.17*(1-t**2),.011*(1-.4*t**4),'#b8485c')) if froh else None if mund=='auf' else on(t*.1,-.49+.035*t**2,.0135*(1-.4*t**4),'#b8485c') if mund=='kau' else on(t*.175,-.475+.075*t**2,.0125*(1-.55*t**4),'#b8485c')
    for s in(-1,1): on(s*(.36+.12*t),.345-.05*t**2+.012*t,.0095*(1-.7*t**4),brow)
    G.on=True
    for s in(-1,1):
        e=nrm((s*.365,-.9,-.045));ec=e*.735;R=.275
        D,F2=ICO6;g=nrm((s*.30,-1,.0))
        if zu==1 or froh:
            mesh(P(D*R*1.03+ec),F2,mix(np.tile(lin(skin),(len(D),1)),bl,.16*np.ones(len(D))),VINYL())
            az=np.linspace(-.85,.85,26);el=(.12-.42*(az/.85)**2 if froh else -.34+.30*(az/.85)**2);az=az+s*.28;G.on=False
            tube(P(ec+R*1.055*np.stack([np.cos(el)*np.sin(az),-np.cos(el)*np.cos(az),np.sin(el)],-1)),.0115*(1-.6*np.linspace(-1,1,26)**4),'#6b4530',FELT(),8);G.on=True
            ball(P(np.array([s*1.0,.06,-.12])),(.055,.085,.105),skin,VINYL());ball(P(np.array([s*1.06,-.03,-.12])),(.03,.045,.065),mix(lin(skin),bl,.35),VINYL());continue
        an=np.arccos(np.clip(D@g,-1,1));t1=an/.74;rad=np.arctan2(D[:,2],D[:,0])
        ic=lin(eye);cc=mix(ic*.35,ic*1.5,(t1-.4)*1.6)*(1+.22*np.sin(rad*46+3*np.sin(rad*7)))[:,None]
        cc=mix(cc,ic*.12,(t1-.86)*9);cc=mix(cc,lin('#f7f4f0'),(an-.735)*45);cc=mix(lin('#050406')[None]*np.ones((len(D),1)),cc,(an-.33)*40)
        ps=nrm(g+np.array([-.24,0,.27]));cc=mix(cc,np.array([4,4,4.]),(.115-np.arccos(np.clip(D@ps,-1,1)))*60)
        ps=nrm(g+np.array([.2,0,-.2]));cc=mix(cc,np.array([1.6,1.6,1.7]),(.055-np.arccos(np.clip(D@ps,-1,1)))*60)
        mesh(P(D*R+ec),F2,cc,GLASS())
        # Oberlid
        def lid(u,w):
            az=(u/(2*np.pi)-.5)*np.pi*1.02; el0=.80-zu*1.5-.42*(1-zu*1.6)*(az/1.5)**2-.05*s*az; el=el0+(1.5-el0)*w
            RR=R*1.045
            return ec[0]+RR*np.cos(el)*np.sin(az)+0*w,ec[1]-RR*np.cos(el)*np.cos(az),ec[2]+RR*np.sin(el)
        V2,F3,u,w=grid(60,24,lid,wrap=False);mesh(P(V2),F3,mix(lin(skin),lin('#d88f86'),.55*np.exp(-w*5)),VINYL(),solid=.004)
        n=30;az=np.linspace(-1.0,1.0,n);el=.80-.42*(az/1.5)**2-.05*s*az;b=np.stack([np.cos(el)*np.sin(az),-np.cos(el)*np.cos(az),np.sin(el)],-1)
        t=np.linspace(0,1,6)[None,:,None];o=np.stack([np.sin(az)*.9,-np.ones(n)*.45,np.full(n,.25)],-1)[:,None];L=.085*(1+.35*np.abs(az)/1.2)[:,None,None]
        S=b[:,None]*R*1.06+ec+o*L*t+np.array([0,0,1.])*L*.9*t**2;pass
        ball(P(np.array([s*1.0,.06,-.12])),(.055,.085,.105),skin,VINYL())
        ball(P(np.array([s*1.06,-.03,-.12])),(.03,.045,.065),mix(lin(skin),bl,.35),VINYL())
def hairline(az): return np.interp(np.abs(az),[0,.6,1.1,1.6,2.2,3.2],[.62,.55,.25,-.08,-.5,-.62])
def roots(n):
    d=nrm(rng.normal(size=(n*3,3)));az=np.arctan2(d[:,0],-d[:,1]);d=d[d[:,2]>hairline(az)];return d[:n]
def hc(n,c,root=None):
    v=rng.normal(0,.13,n)
    v=np.where(rng.random(n)<.12,v+.3,v);return np.clip(lin(c)*(1+v)[:,None],0,.95)
def toW(P): return P*H*np.array([1.02,1,1.0])+np.array([0,0,HZ])
def slerp(a,b,t):
    om=np.arccos(np.clip((a*b).sum(-1),-1,1))[:,None,None];a=a[:,None];b=b[:,None];return (np.sin((1-t)*om)*a+np.sin(t*om)*b)/np.maximum(np.sin(om),1e-4)
def cap_under(c):
    d,F=ico(6);az=np.arctan2(d[:,0],-d[:,1]);k=d[:,2]>hairline(az)+.03;f=F[k[F].all(1)];mesh(toW(d*1.012),f,lin(c)*.6,CLOTH())
def fringe(n,c,zend=.47,spread=.75):
    x=rng.uniform(-1,1,n)+rng.normal(0,.1,n);a=nrm(np.stack([x*.35,np.full(n,-.45),np.full(n,.95)],-1)+rng.normal(0,.05,(n,3)))
    ze=zend-.10*x**2+rng.normal(0,.03,n)+.03*np.sin(x*17);b=nrm(np.stack([x*spread+.03*np.sin(x*23),-np.sqrt(np.maximum(1-(x*spread)**2,.1)),ze],-1))
    t=np.linspace(0,1,12)[None,:,None];rr=(1.03+.05*rng.random(n))[:,None,None]+.05*np.sin(t*np.pi);strands(toW(slerp(a,b,t)*rr),hc(n,c),.0024,.0008,True)
def pigtails(c,bow):
    cap_under(c);d=roots(17000);s=np.sign(d[:,0]+.02*np.sin(d[:,1]*20));T=nrm(np.stack([s*.97,np.full(len(d),.16),np.full(len(d),.12)],-1))
    t=np.linspace(0,1,14)[None,:,None];rr=(1.02+.05*rng.random(len(d)))[:,None,None]+.03*np.sin(t*np.pi)
    P=slerp(d,T+rng.normal(0,.03,d.shape),t)*rr;strands(toW(P),hc(len(d),c),.0025,.002,True)
    for s in(-1,1):
        n=7000;t=np.linspace(0,1,30);cl=rng.integers(0,9,n);ca=cl*2*np.pi/9
        path=np.stack([s*(1.0+.42*np.sin(t*2.2)),.14-.12*t,.14+.12*np.sin(t*3)-1.25*t**1.3],-1)
        rad=np.interp(t,[0,.12,.4,.8,1],[.05,.13,.24,.19,.07]);an=rng.random(n)*6.28;q=np.sqrt(rng.random(n))
        ph=ca[:,None]+t*9*s;o=np.stack([np.cos(ca[:,None])*rad*.75+.075*np.cos(ph)*np.minimum(t*4,1),np.sin(ca[:,None])*rad*.75+.075*np.sin(ph)*np.minimum(t*4,1),.02*np.sin(ph)],-1)
        o2=np.stack([np.cos(an)*q,np.sin(an)*q,0*q],-1)[:,None]*(rad*.36)[None,:,None]
        strands(toW(path[None]+o+o2),hc(n,c),.0025,.001,True)
        C=toW(np.array([s*1.08,.08,.2]))
        for q2 in(-1,1):
            V,F=sdf([cap(C,C+np.array([q2*.13,-.03,.07]),.03,.075),cap(C,C+np.array([q2*.13,-.03,-.03]),.03,.065)],.05,.008)[:2];mesh(V,F,bow,CLOTH())
        ball(C+np.array([0,-.05,0]),.042,bow,CLOTH())
    fringe(4200,c)
def bob(c):
    cap_under(c);n=20000;az=rng.uniform(.72,2*np.pi-.72,n);ph0=np.arccos(rng.uniform(.0,1,n))*.8;t=np.linspace(0,1,24)
    L=(1.02+.05*rng.normal(size=n)*.5+.03*np.sin(az*30));end=np.pi/2+L;ph=ph0[:,None]+(end-ph0)[:,None]*t
    rr=(1.03+.10*rng.random(n))[:,None];over=np.maximum(ph-np.pi/2,0);R=np.where(over>0,1,np.sin(ph))*rr*(1+.13*np.sin(np.minimum(over*2.4,np.pi))-.12*np.maximum(over-.7,0)*2)
    z=np.where(over>0,-over,np.cos(ph))*np.where(over>0,1,rr);a2=az[:,None]+.02*np.sin(az*40)[:,None]*t
    strands(toW(np.stack([np.sin(a2)*R,-np.cos(a2)*R,z],-1)),hc(n,c),.0025,.0012,True);fringe(5500,c,.47,.80)
def short(c):
    cap_under(c);d=roots(19000);cr=nrm((.2,.35,.9));t=np.linspace(0,1,9)[None,:,None]
    f=d-cr;f=f-(f*d).sum(1)[:,None]*d;f=nrm(f);sw=np.stack([np.ones(len(d))*.9,-.2*np.ones(len(d)),0*d[:,0]],-1)*np.clip(d[:,2]*1.2-.2,0,1)[:,None]
    cl=nrm(np.round(d*7)+.01);nz=np.stack([np.sin(cl[:,1]*31+cl[:,2]*17),np.sin(cl[:,0]*29),np.sin(cl[:,2]*37+cl[:,0]*11)],-1)
    f=nrm(f+sw+.4*nz);L=(.42+.1*rng.random(len(d)))[:,None,None];P=nrm(d[:,None]+f[:,None]*L*t)*(1.025+.05*rng.random(len(d))[:,None,None]+.15*np.sin(t*2.4)*np.clip(d[:,2],.15,1)[:,None,None])
    strands(toW(P),hc(len(d),c),.0028,.001,True)
def limb(sh,el,ha,s,skin,thumb=1):
    sh,el,ha=map(lambda v:np.array(v,float),(sh,el,ha));f=nrm(ha-el);side=nrm(np.cross(f,[0,-1,0.01]));
    ps=[cap(sh,el,.088,.083),cap(el,ha,.086,.057),ell(ha+f*.055,(.07,.062,.07))]
    for i in range(4):
        o=side*(i-1.5)*.034;ps.append(cap(ha+f*.09+o,ha+f*.15+o*1.15+np.array([0,-.02,0]),.0225,.019))
    ps.append(cap(ha+f*.04+side*.055*thumb,ha+f*.1+side*.105*thumb,.025,.02))
    V,F,_=sdf(ps,.022,.0075);d=np.linalg.norm(V-(ha+f*.15),axis=1);mesh(V,F,mix(lin(skin),lin('#e8868a'),.4*np.exp(-(d/.06)**2)+.25*np.exp(-(np.linalg.norm(V-el,axis=1)/.07)**2)),VINYL());return ha+f*.1
def legs(skin,shoe,sock,pants=None):
    for s in(-1,1):
        V,F,_=sdf([cap((s*.15,0,.72),(s*.155,-.01,.40),.12,.10),cap((s*.155,-.01,.38),(s*.16,.01,.14),.102,.068)],.02,.009);mesh(V,F,mix(lin(skin),lin('#e8868a'),.3*np.exp(-((V[:,2]-.4)/.05)**2)*(V[:,1]<-.05)),VINYL())
        lathe([(.082,.10),(.084,.17),(.092,.225),(.105,.235),(.108,.255),(.095,.262)],lambda u,w:np.tile(lin(sock),(len(u),1)),CLOTH(),(s*.16,.008,0),solid=.006)
        V,F,_=sdf([ell((s*.165,-.09,.075),(.1,.15,.082)),ell((s*.16,.02,.085),(.088,.095,.085))],.05,.008);mesh(V,F,shoe,SHOE())
        a=np.linspace(-.2,np.pi+.2,24);tube(np.stack([s*.163+.093*np.cos(a),np.full(24,-.055),.09+.078*np.sin(a)],-1),.014,shoe,SHOE())
        V,F,_=sdf([cap((s*.165,-.16,.012),(s*.16,.05,.012),.09,.085)],.01,.01);V[:,2]=.012+(V[:,2]-.012)*.18;mesh(V,F,'#fff6ea',PAINT())
def puff(c,r,col):
    for s in(-1,1): pass
    V,F,u,w=grid(96,40,lambda u,w:(c[0]+r*np.sin(w*np.pi)*np.cos(u)*(1+.05*np.sin(u*14)),c[1]+r*np.sin(w*np.pi)*np.sin(u)*(1+.05*np.sin(u*14)),c[2]-r*.85*np.cos(w*np.pi)));mesh(V,F,col,CLOTH())
def dress(base,pat,trim,hem=.52,flare=.43):
    pr=[(.12,1.27),(.17,1.23),(.19,1.12),(.18,1.0),(.185,.97),(.26,.86),(.35,.70),(flare,hem)]
    lathe(pr,lambda u,w:pat(u,w),CLOTH(),U=420,W=150,solid=.01,fn=lambda u,w:1+np.clip((w-.55)*2.2,0,1)*.075*np.sin(u*15+.7*np.sin(u*3)))
    lathe([(flare*.98,hem+.03),(flare*1.05,hem),(flare*1.1,hem-.05)],trim,CLOTH(),U=420,W=16,solid=.008,fn=lambda u,w:1+.075*np.sin(u*15+.7*np.sin(u*3))+w*.05*np.sin(u*48))
    lathe([(.193,1.0),(.2,.985),(.193,.965)],trim,CLOTH(),W=10,solid=.008)
    lathe([(.1,1.28),(.18,1.265),(.235,1.215)],trim,CLOTH(),U=300,W=16,solid=.008,fn=lambda u,w:1+w*.06*np.sin(u*22))
    for z in(1.17,1.10): ball((0,-.205,z),(.02,.012,.02),'#fff3d6',SHOE(),16)
def dots(base,dot,nu=22,nw=15,r=.3):
    def f(u,w):
        a=u/(2*np.pi)*nu;b=w*nw;a=a+.5*(np.floor(b)%2);return mix(lin(base),lin(dot),(r-np.hypot(a%1-.5,(b%1-.5)))*14)
    return f
def neck(skin): lathe([(.085,1.2),(.08,1.3),(.1,1.36)],skin,VINYL())
def helena(loc,rot=0,s=1):
    g=group('helena',loc,rot,s);sk='#ffe3cf';head(sk,'#4f8fc4','#b98a4e');pigtails('#f7c566','#e58a99');neck(sk);legs(sk,'#d9697c','#fffaf2')
    dress(0,dots('#efa3ae','#fff4e6'),'#fff4e6')
    for x in(-1,1): puff((x*.215,0,1.17),.11,'#efa3ae')
    h=limb((.23,0,1.15),(.41,-.07,1.0),(.60,-.16,1.17),1,sk,-1);limb((-.23,0,1.15),(-.40,-.08,.98),(-.50,-.22,.85),-1,sk,1)
    a=h+np.array([-.02,-.03,-.13]);b=h+np.array([.13,-.05,.40]);tube(np.linspace(a,b,8),.014,'#fff4e6',PAINT());star(b+np.array([.02,0,.08]),.135,.04,'#ffce54',mat('star',.25,metal=.3,emit=.6))
    g['star']=list(b);return g
def lewin(loc,rot=0,s=1):
    g=group('lewin',loc,rot,s);sk='#ffdcc2';head(sk,'#7a5230','#7c5230');short('#a5713f');neck(sk);legs(sk,'#c98b3f','#fffaf2')
    st=lambda u,w:mix(lin('#fff6e6'),lin('#e0a83e'),(np.sin(w*62)+.1)*6)
    lathe([(.11,1.28),(.18,1.24),(.2,1.1),(.2,.8)],st,CLOTH(),U=120,W=160,solid=.008)
    V,F,_=sdf([ell((0,0,.80),(.225,.205,.19)),cap((-.145,0,.74),(-.16,0,.47),.145,.14),cap((.145,0,.74),(.16,0,.47),.145,.14)],.05,.009);V=V.copy();V[:,2]=np.maximum(V[:,2],.44);b='#6f9bb5';mesh(V,F,b,CLOTH())
    for x in(-1,1): lathe([(.15,.43),(.158,.45),(.158,.49),(.15,.51)],'#a9c6d6',CLOTH(),(x*.16,0,0),W=12,solid=.008)
    V,F,u,w=grid(40,30,lambda u,w:(.21*np.sin((u/6.283-.5)*1.5),-.213*np.cos((u/6.283-.5)*1.5),.9+.2*w),wrap=False);mesh(V,F,b,CLOTH(),solid=.014)
    box((0,-.222,1.0),(.13,.016,.09),'#a9c6d6',CLOTH(),.006)
    for x in(-1,1):
        tube(spl([(x*.125,-.215,1.09),(x*.14,-.16,1.225),(x*.13,0,1.275),(x*.1,.16,1.2)],24),.022,b,CLOTH());ball((x*.125,-.232,1.075),(.024,.012,.024),'#f2c14e',GOLD(),16)
        puff((x*.215,0,1.16),.1,'#f0cf86')
    limb((-.23,0,1.14),(-.42,-.06,1.12),(-.55,-.12,1.34),-1,sk,1);h=limb((.23,0,1.14),(.36,-.14,.96),(.22,-.32,1.02),1,sk,1)
    icecream(np.array([.17,-.41,.96]),.55);return g
def icecream(c,s=1,cols=('#f7b3bf','#fff0cf','#a9d8c0')):
    c=np.array(c,float)
    lathe([(.004,-.34*s),(.13*s,0),(.142*s,.02*s),(.142*s,.05*s),(.12*s,.05*s)],lambda u,w:mix(lin('#e0a45c'),lin('#b97834'),np.maximum(np.sin(u*8+w*26),np.sin(u*8-w*26))*3-2.2),mat('waffle',.7),c,U=160,W=100)
    for i,(o,cc) in enumerate(zip([(-.055,0,.12),(.06,.02,.13),(0,-.01,.25)],cols)):
        V,F,u,w=grid(80,40,lambda u,w:tuple(c[k]+s*(o[k]+.105*(1+.035*np.sin(u*9+w*8)*np.sin(w*13)+(.09*np.sin(u*11)*np.exp(-((w-.28)/.1)**2)))*q) for k,q in enumerate((np.sin(w*np.pi)*np.cos(u),np.sin(w*np.pi)*np.sin(u),-np.cos(w*np.pi)))));mesh(V,F,cc,CREAM())
    ball(c+np.array([0,-.01,.375])*s,.036*s,'#d3324a',SHOE(),20)
    for i in range(26):
        d=nrm(rng.normal(size=3)*[1,1,.6]+[0,-.5,.5]);p=c+s*(np.array([0,-.01,.25])+d*.108);t=rng.normal(size=3)*.012*s;tube([p-t,p,p+t],.005*s,['#ef6f8a','#5fb3c9','#ffd257','#7cc48f'][i%4],SHOE(),6)
def lotte(loc,rot=0,s=1):
    g=group('lotte',loc,rot,s);sk='#fcd6b8';head(sk,'#5b9474','#6b4326');bob('#8a5430');neck(sk);legs(sk,'#7d6aa0','#fffaf2')
    def pl(u,w):
        a=.5+.5*np.sign(np.sin(u*14));b=.5+.5*np.sign(np.sin(w*44));return mix(mix(lin('#a9c3a0'),lin('#7fa384'),a*.6+b*.6),lin('#fff3dc'),((np.abs(np.sin(u*7))<.06)|(np.abs(np.sin(w*22))<.1))*.7)
    dress(0,pl,'#fff4e6');
    for x in(-1,1): puff((x*.215,0,1.17),.11,'#8fb092')
    limb((-.23,0,1.15),(-.38,-.12,.98),(-.24,-.33,1.0),-1,sk,-1);limb((.23,0,1.15),(.42,-.06,1.06),(.62,-.14,1.12),1,sk,-1)
    sunflower((-.2,-.42,.62),.62,.16)
    C=np.array([.27,-.32,HZ+.36])
    for q in range(5): a=q*1.2566;ball(C+np.array([.045*math.cos(a),0,.045*math.sin(a)]),(.036,.018,.036),'#fff4e6',FELT(),16)
    ball(C+np.array([0,-.015,0]),.026,'#f2c14e',FELT(),16);return g
def sunflower(b,h,R):
    b=np.array(b,float);tube(spl([b,b+[.02,0,h*.5],b+[0,0,h]],16),.05*R/.35+.006,'#6f9a58',FELT());c=b+np.array([0,-.04,h+R*.2])
    for L in(0,1):
        for i in range(15):
            a=(i+.5*L)*2*np.pi/15;u=np.array([math.cos(a),0,math.sin(a)]);v=np.array([-math.sin(a),0,math.cos(a)]);U,W=np.meshgrid(np.linspace(0,1,9),np.linspace(-1,1,7))
            wd=.17*R*np.sin(np.pi*np.clip(U,.02,.97)**.75);r=R*(.4+.62*U);P=c+u*r[...,None]+v*(W*wd)[...,None]+np.array([0,1,0])*(-.08*R*np.sin(U*3)+.05*L*R+.1*R*W**2*U)[...,None]
            F=[[j*9+k,j*9+k+1,j*9+k+10,j*9+k+9] for j in range(6) for k in range(8)];mesh(P.reshape(-1,3),F,mix(lin('#e79a2b'),lin('#ffcf4a'),U.ravel()*1.5),FELT(),solid=.012*R/.2)
    ball(c+[0,-.02*R,0],(R*.45,R*.2,R*.45),'#6b4023',FELT(),30)
    for i in range(110): r=R*.43*math.sqrt(i/110);a=i*2.39996;ball(c+[r*math.cos(a),-.02*R-R*.2*math.sqrt(max(0,1-(r/R/.45)**2)),r*math.sin(a)],R*.026,'#8f5a2c' if i>50 else '#4e2d18',FELT(),6)
    if h>.7:
        for s in(-1,1):
            V,F,_=sdf([ell((0,0,0),(.2,.025,.09))],.01,.012);a=s*.5;V=V@np.array([[math.cos(a),0,math.sin(a)],[0,1,0],[-math.sin(a),0,math.cos(a)]]);mesh(V+b+[s*.18,0,h*.4+.06],F,'#7fa863',FELT())
def unicorn(loc,rot=0,s=1,body='#fbf3ee',mane=('#f2a7b8','#c9b3e0','#a8d3d8','#f7dca0'),acc='#f2b6c0',den=1.):
    g=group('unicorn',loc,rot,s) # blickt nach -y, leicht gedrehter Kopf
    ps=[ell((0,.28,.78),(.34,.48,.33)),cap((0,-.05,.95),(0,-.26,1.32),.24,.2),ell((0,-.36,1.5),(.29,.29,.27)),ell((0,-.60,1.38),(.175,.16,.145))]
    for x in(-1,1):
        ps+=[cap((x*.19,-.06,.7),(x*.21,-.08,.14),.135,.125),cap((x*.2,.56,.7),(x*.22,.58,.14),.145,.125),ell((x*.2,-.28,1.8),(.065,.045,.13))]
    V,F,_=sdf(ps,.09,.014)
    def cf(P):
        c=np.tile(lin(body),(len(P),1));c=mix(c,lin(acc),(.17-P[:,2])*60);c=mix(c,lin('#fbd9d6'),(-.565-P[:,1])*40*(P[:,2]>1.1))
        return mix(c,lin(acc),((P[:,2]>1.72)&(P[:,1]<-.30)&(np.abs(np.abs(P[:,0])-.2)<.04))*1.)
    G.on=False;mesh(V,F,cf(V),FELT());G.on=True;eyes=[np.array([x*.235,-.55,1.53]) for x in(-1,1)]
    fur(V,F,cf,int(170000*den),.030,.0011,(0,.25,-.9),.9,lambda P:np.min([np.linalg.norm(P-e,axis=1) for e in eyes],0)>.062)
    for x,e in zip((-1,1),eyes):
        ball(e,(.05,.042,.058),'#120c10',GLASS(),28);ball(e+[-.014,-.041,.02],.012,'#ffffff',mat('w',.3,emit=1.5),10)
        for k in range(4): a=np.array(e)+[x*(.0+.02*k),-.022+.012*k,.055-.012*k];tube(spl([a,a+[x*.025,-.03,.025],a+[x*.05,-.03,.055]],8),.0045,'#3a2430',CLOTH(),6)
        ball((x*.065,-.772,1.41),(.018,.012,.022),'#b8697c',FELT(),10)
    m=np.linspace(-1,1,20);tube(np.stack([m*.075,-.777+.03*m**2,1.325+.03*m**2],-1),.009,'#a65468',CLOTH(),8)
    # Naht Bauch/Hals
    for t in np.linspace(.15,.95,16):
        p=np.array([0,-.32-.0*t,0]);z=.66+t*.5;yy=-.17-.10*t*1.0
        X=np.linspace(-.6,.2,200);q=np.stack([0*X,X,0*X+z],-1);d=field(ps,.09,q);y=X[np.argmax(d<0)];tube([(-.028,y-.012,z+.012),(0,y-.022,z),(.028,y-.012,z-.012)],.006,'#d98a9b',CLOTH(),6)
    V2,F2,u,w=grid(48,120,lambda u,w:((.062*(1-w)+.004)*(1+.16*np.sin(u+w*38))*np.cos(u),(.062*(1-w)+.004)*(1+.16*np.sin(u+w*38))*np.sin(u),w*.42));V2=V2@np.array([[1,0,0],[0,.94,.34],[0,-.34,.94]]).T@np.eye(3);V2=V2*[1,1,1]+[0,-.47,1.72]
    mesh(V2,F2,'#f3c766',mat('glit',.28,metal=.85,bump=('noise',120,1)))
    M=[]
    for i in range(46):
        q=i/45;x=rng.uniform(-.07,.07);sd=1 if i%4 else -1
        if q<.25: p0=np.array([x,-.44+.1*rng.random(),1.755]);L=.22;out=np.array([sd*.10+x,-.10,0])
        else: k=(q-.25)/.75;p0=np.array([x*.6,-.30+.42*k,1.76-.62*k]);L=.42;out=np.array([sd*.27,.10,0])
        P=spl([p0,p0+out*.6+[0,0,.05],p0+out+[0,0,-L*.45],p0+out*1.1+[.03*math.sin(i*2),0,-L]],36);T=np.linspace(0,1,36)*30;P=P+np.stack([.008*np.sin(T),.008*np.cos(T),0*T],-1);tube(P,.026,mane[i%4],mat('yarn',1,sheen=.6,bump=('weave',60,1)),10)
    for i in range(16):
        x=rng.uniform(-.05,.05);y=rng.uniform(-.03,.03);P=spl([(x,.72+y,.92),(x*2,.92+y,.98),(x*4,1.0+y,.7),(x*5,.98+y*2,.35)],30);tube(P,.028,mane[i%4],mat('yarn'),10)
    a=np.linspace(0,2*np.pi,60);return g
def cat(loc,rot=0,s=1,base='#d9975a',dark='#b56a34'):
    g=group('cat',loc,rot,s);ps=[ell((0,.08,.26),(.2,.23,.26)),ell((0,-.02,.42),(.14,.14,.17)),ell((0,-.09,.68),(.215,.185,.18)),ell((0,-.24,.625),(.09,.07,.06))]
    for x in(-1,1): ps+=[cap((x*.08,-.1,.32),(x*.085,-.16,.05),.06,.055),ell((x*.17,.02,.1),(.09,.17,.1)),cap((x*.13,-.07,.78),(x*.175,-.06,.93),.065,.012),ell((x*.085,-.2,.04),(.06,.07,.042))]
    ps+=[cap((.1,.25,.08),(.34,.1,.06),.05,.05),cap((.34,.1,.06),(.36,-.14,.07),.05,.04)]
    V,F,_=sdf(ps,.045,.01)
    def cf(P):
        x,y,z=P.T;c=mix(np.tile(lin(base),(len(P),1)),lin(dark),(np.sin(z*42+4*np.abs(x)+y*8)*3-1)*.8);wh=lin('#fff6ec')
        c=mix(c,wh,(1-np.hypot(x/.10,(z-.60)/.085))*8*(y<-.12));c=mix(c,wh,(1-np.hypot(x/.10,(z-.38)/.18))*6*(y<-.05));c=mix(c,wh,(.09-z)*40*(y<-.08));return mix(c,wh,(np.hypot(x-.36,y+.17)<.07)*1.)
    G.on=False;mesh(V,F,cf(V),FELT());G.on=True;ey=[np.array([x*.088,-.245,.70]) for x in(-1,1)]
    fur(V,F,cf,130000,.026,.0009,(0,.1,-1.),.8,lambda P:np.min([np.linalg.norm(P-e,axis=1) for e in ey],0)>.043)
    for x,e in zip((-1,1),ey):
        D,F2=ico(5);an=np.arccos(np.clip(D@nrm((x*.1,-1,.05)),-1,1));c=mix(np.tile(lin('#060505'),(len(D),1)),lin('#7fb25a'),(an-.5)*30);c=mix(c,lin('#1c120c'),(an-.95)*20);c=mix(c,np.array([3.,3,3]),(.2-np.arccos(np.clip(D@nrm((-.25,-1,.35)),-1,1)))*40);mesh(D*.043+e,F2,c,GLASS())
        t=np.linspace(0,1,6)
        W=np.stack([np.stack([x*(.05+.2*t),-.30+.05*t,.615+(k-1)*.035*t-.03*t**2],-1) for k in range(3)]);strands(W,lin('#ffffff'),.0016)
    ball((0,-.312,.652),(.02,.014,.014),'#e58a92',SHOE(),14)
    a=np.linspace(0,2*np.pi,50);tube(np.stack([.145*np.cos(a),-.05+.14*np.sin(a),.535+.02*np.sin(a)],-1),.014,'#5f9aa8',CLOTH());ball((0,-.21,.505),.026,'#f2c14e',GOLD(),16);return g
def key(loc,rot=0,s=1,col='#f0bf4c',tilt=0):
    g=group('key',loc,rot,s);g.rotation_euler=(0,tilt,rot);t=np.linspace(0,2*np.pi,80);x=16*np.sin(t)**3;z=13*np.cos(t)-5*np.cos(2*t)-2*np.cos(3*t)-np.cos(4*t)
    tube(np.stack([x*.0135,0*t,z*.0135+.6],-1),.035,col,GOLD());tube([(0,0,.40),(0,0,.2),(0,0,-.1)],.035,col,GOLD());ball((0,0,.38),(.06,.06,.035),col,GOLD(),20)
    box((.08,0,-.02),(.14,.04,.06),col,GOLD(),.012);box((.07,0,.08),(.11,.04,.05),col,GOLD(),.012);ball((0,0,-.11),.045,col,GOLD(),16);return g
def coin(loc):
    g=group('coin',loc);lathe([(.001,-.05),(.34,-.05),(.36,-.03),(.36,.03),(.34,.05),(.3,.05),(.29,.03),(.001,.03)],'#f3b93c',GOLD(),U=96,W=120);g.rotation_euler=(math.pi/2,0,.35)
    o=star((0,0,0),.2,.05,'#ffd977',GOLD());o.rotation_euler=(-math.pi/2,0,0);o.location=(0,0,.04);return g
def cage(loc,rot=0,s=1):
    g=group('cage',loc,rot,s);R=.95
    lathe([(.01,0),(R*1.08,0),(R*1.1,.05),(R*1.06,.12),(.01,.13)],'#e9d6c4',WOOD())
    for i in range(16):
        a=i*2*np.pi/16
        if i==11 or i==12: pass
        t=np.linspace(0,np.pi/2,20);P=[(R*math.cos(a),R*math.sin(a),.1),(R*math.cos(a),R*math.sin(a),1.0),(R*math.cos(a),R*math.sin(a),1.9)]+[(R*math.cos(q)*math.cos(a),R*math.cos(q)*math.sin(a),1.9+.7*math.sin(q)) for q in t[1:]]
        tube(P,.024,'#e8bd62',GOLD(),10)
    a=np.linspace(0,2*np.pi,80)
    for z in(.16,1.0,1.9): tube(np.stack([R*np.cos(a),R*np.sin(a),0*a+z],-1),.034,'#e8bd62',GOLD(),10)
    ball((0,0,2.68),.1,'#e8bd62',GOLD());V,F,_=sdf([ell((-.075,-R-.06,1.03),(.11,.06,.1)),ell((.075,-R-.06,1.03),(.11,.06,.1)),ell((0,-R-.06,.93),(.10,.055,.12))],.05,.01);mesh(V,F,'#d9697c',SHOE());ball((0,-R-.12,1.0),(.025,.02,.025),'#3a1c22',PAINT(),12);ball((0,-R-.115,.965),(.012,.02,.035),'#3a1c22',PAINT(),12)
    t=np.linspace(0,np.pi,20);tube(np.stack([.08*np.cos(t),0*t-R-.05,1.1+.13*np.sin(t)],-1),.02,'#e8bd62',GOLD());return g
def stand(loc,rot=0,s=1):
    g=group('stand',loc,rot,s);w='#f7ead8'
    box((0,0,.62),(1.9,.85,.95),w,WOOD(),.04)
    for i in range(8): box((-.83+i*.237,-.435,.62),(.19,.03,.8),'#f3b8c0' if i%2 else '#fff6ea',WOOD(),.012)
    box((0,-.03,1.13),(2.1,1.05,.08),'#c79261',WOOD(),.03)
    for x in(-.95,.95):
        tube([(x,.3,1.1),(x,.3,1.8),(x,.3,2.6)],.035,'#fff6ea',PAINT());tube([(x,-.42,1.15),(x,-.42,1.8),(x,-.42,2.35)],.03,'#fff6ea',PAINT())
    def aw(u,w):
        x=(u/(2*np.pi)-.5)*2.3;q=np.minimum(w/.8,1);d=np.maximum(w-.8,0)/.2;return x,.42-1.1*q,2.72-.36*q-.05*np.sin(q*3.1)-d*.2*np.abs(np.sin((x/2.3+.5)*np.pi*10))**.5
    V,F,u,w=grid(400,60,aw,wrap=False);mesh(V,F,np.where((np.floor(u/(2*np.pi)*9.999)%2)[:,None]>0,lin('#ef9fac'),lin('#fff6ea')),CLOTH(),solid=.015)
    for i,c in enumerate(['#f7b3bf','#fff0cf','#a9d8c0','#8a5a3c','#b9a6dc']):
        x=-.72+i*.36;lathe([(.01,0),(.13,0),(.155,.13),(.165,.135),(.15,.14),(.14,.1),(.01,.1)],'#dfe7ea',GOLD(),(x,-.2,1.17));V,F,u,w2=grid(70,36,lambda u,w:(x+.14*np.sin(w*np.pi)*np.cos(u)*(1+.06*np.sin(u*7+w*9)),-.2+.14*np.sin(w*np.pi)*np.sin(u),1.31-.11*np.cos(w*np.pi)*(1+.05*np.sin(u*5))));mesh(V,F,c,CREAM())
    for x in(-.62,0,.62):
        pass
    icecream((0,-.55,2.98),1.35)
    for x in(-1,1):
        yc=-.44;lathe([(.25,-.03),(.3,-.03),(.3,.03),(.25,.03),(.25,-.03)],'#c79261',WOOD(),W=20).matrix_local=__import__('mathutils').Matrix.Translation((x*.62,-.5,.3))@__import__('mathutils').Matrix.Rotation(math.pi/2,4,'X')
        for k in range(4): a=k*math.pi/4;tube([(x*.62-.27*math.cos(a),-.5,.3-.27*math.sin(a)),(x*.62,-.5,.3),(x*.62+.27*math.cos(a),-.5,.3+.27*math.sin(a))],.017,'#c79261',WOOD(),8)
    return g
def wall(x0,x1,z0,z1,y,pat):
    V,F,u,w=grid(260,200,lambda u,w:(x0+(x1-x0)*u/(2*np.pi),0*u+y,z0+(z1-z0)*w),wrap=False);mesh(V,F,pat(u/(2*np.pi)*(x1-x0),w*(z1-z0)),mat('paper',.85))
def wp(a,b,k):
    def f(x,z):
        A,B=lin(a),lin(b)
        if k=='s': t=(np.sin(x*24)>.2)*.6
        elif k=='d': p=x*4.5;q=z*4.5;p=p+.5*(np.floor(q)%2);t=(.22-np.hypot(p%1-.5,q%1-.5))*14
        elif k=='f': p=(x*3.2+.5*(np.floor(z*3.2)%2))%1-.5;q=(z*3.2)%1-.5;an=np.arctan2(q,p);t=(.2*(1+.35*np.cos(5*an))-np.hypot(p,q))*14
        else: t=((x*3)%1<.05)|((z*3)%1<.05)
        c=mix(np.tile(A,(len(x),1)),B,t*1.);return mix(c,lin('#fff8ee'),(z<.28)*1.)
    return f
def lampL(p,e,c=(1,.72,.42),r=.12):
    l=bpy.data.lights.new('l','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r;o=link(bpy.data.objects.new('l',l));o.location=p
def bed(x,z,c1,c2):
    box((x,.35,z+.2),(1.2,.7,.18),'#fff6ea',WOOD(),.03);box((x-.62,.35,z+.42),(.07,.76,.8),'#c79261',WOOD(),.03);box((x+.62,.35,z+.3),(.07,.76,.5),'#c79261',WOOD(),.03)
    V,F,_=sdf([cap((x-.1,.35,z+.36),(x+.5,.35,z+.36),.13,.13),ell((x+.2,.35,z+.34),(.42,.38,.13))],.1,.02);mesh(V,F,c1,CLOTH());ball((x-.42,.35,z+.42),(.15,.26,.1),c2,CLOTH())
def house(loc,rot=0,s=1):
    g=group('house',loc,rot,s);W=6.3;fh=1.75;cw=W/3;D=1.7;wood='#d7a873'
    pats=[[wp('#f7dfd3','#e9a9a5','f'),wp('#dbe7e2','#a9c6bd','s'),wp('#fbeecb','#eec67a','d')],[wp('#e6dcef','#bfa8d6','d'),wp('#fbe3e4','#f0b3bb','s'),wp('#d9e8ee','#9fc3d2','f')]]
    for f in range(2):
        for c in range(3): x0=-W/2+c*cw;wall(x0,x0+cw,f*fh+.1,(f+1)*fh+.1,D,pats[f][c]);lampL((x0+cw/2,.5,f*fh+1.5),16)
    for f in range(3): box((0,D/2,f*fh+.05),(W+.25,D+.1,.12),wood if f<2 else '#c08a55',WOOD(),.03)
    for c in range(4): box((-W/2+c*cw,D/2,fh+.05),(.11,D,2*fh),'#fff3e2',PAINT(),.02)
    # Dach
    H2=1.9;V=[[-W/2,D,2*fh+.1],[W/2,D,2*fh+.1],[0,D,2*fh+.1+H2]];mesh(V,[[0,1,2]],'#f3e6f2',mat('paper'));lampL((0,.5,2*fh+1.0),20)
    L=math.hypot(W/2+.35,H2*1.11);an=math.atan2(H2*1.11,W/2+.35);cols=['#c9727c','#d98a90','#bf6672']
    for sd in(-1,1):
        for r in range(11):
            for k in range(7):
                t=(r+.4)/11.;x=sd*(1-t)*(W/2+.35);z=2*fh-.05+t*(H2*1.11)+.1;o=box((x,-.1+k*(D+.3)/6.4,z),(L/11*1.55,.29,.05),cols[(r*3+k*2)%3],PAINT(),.022,(0,sd*(an+.10),0))
        P=np.array([sd*(W/2+.35),-.24,2*fh+.05]);Q=np.array([0,-.24,2*fh+.14+H2*1.11]);
        for i in range(17): p=P+(Q-P)*(i+.3)/17.;ball(p,(.11,.05,.11),'#fff6ea',PAINT(),14)
    box((1.9,1.0,5.05),(.42,.42,1.0),'#e9c7ae',PAINT(),.03)
    for zz in range(0): pass
    # Moebel: EG
    x=-2.1;box((x-.35,1.3,.55),(1.1,.55,.85),'#a9c6bd',PAINT(),.03);box((x-.35,1.28,1.0),(1.2,.62,.06),wood,WOOD(),.02);box((x+.55,1.3,.85),(.55,.55,1.45),'#fff3e2',PAINT(),.05);ball((x-.5,1.2,1.12),(.13,.13,.1),'#d9697c',SHOE())
    for i in range(3): box((x-.7+.35*i,1.0,.55),(.28,.02,.6),'#c3d9d2',PAINT(),.01)
    lathe([(.02,0),(.05,.02),(.04,.4),(.42,.42),(.42,.47),(.01,.47)],'#fff3e2',PAINT(),(0,.55,.11));lathe([(.12,0),(.1,.02),(.12,.06),(.08,.1)],'#7fa8c0',SHOE(),(0,.5,.58))
    for sx in(-1,1): box((sx*.62,.55,.32),(.34,.34,.05),'#e59aa5',PAINT(),.02);box((sx*.78,.55,.5),(.05,.34,.75),'#e59aa5',PAINT(),.02);[box((sx*.62+a,.55+b,.2),(.04,.04,.24),'#e59aa5',PAINT(),.01) for a in(-.13,.13) for b in(-.13,.13)]
    x=2.1;V,F,_=sdf([ell((x,1.1,.42),(.75,.36,.2)),ell((x,1.35,.68),(.72,.17,.36)),cap((x-.72,.9,.5),(x-.72,1.3,.5),.15,.15),cap((x+.72,.9,.5),(x+.72,1.3,.5),.15,.15)],.05,.022);mesh(V,F,'#7fa8b8',CLOTH());ball((x-.35,.98,.72),(.18,.09,.18),'#f2c879',CLOTH());ball((x+.32,.98,.72),(.18,.09,.18),'#efa3ae',CLOTH())
    for q,(xx,zz) in enumerate([(2.1,1.35),(-.35,1.3),(.35,1.35)]): box((xx,1.67,zz),(.42,.04,.34),wood,WOOD(),.02);box((xx,1.645,zz),(.33,.03,.25),['#a9c6bd','#f2c879','#e59aa5'][q],PAINT(),.01)
    z=fh+.1;bed(-2.1,z,'#b9a0d2','#fff6ea');V,F,_=sdf([ell((0,.85,z+.38),(.68,.4,.3))],.05,.03);mesh(V,F,'#fffaf5',SHOE());[ball((-.45+.13*i,.75+.1*math.sin(i*3),z+.66+.05*math.sin(i*5)),.12+.03*math.sin(i*7),'#ffffff',mat('foam',.3,sss=.5)) for i in range(8)]
    x=2.1;box((x,1.3,z+.62),(1.0,.45,1.2),'#fff3e2',PAINT(),.04);[box((x+q*.25,1.06,z+.62),(.44,.03,1.02),'#efc3c4',PAINT(),.02) for q in(-1,1)];[ball((x+q*.05,1.03,z+.62),.03,'#e8bd62',GOLD(),12) for q in(-1,1)]
    lathe([(.18,0),(.02,.04),(.02,.7),(.22,.72),(.12,1.0)],'#f7d9a0',CLOTH(),(-1.25,1.1,z))
    # Dachboden: Truhe, Sterne
    z=2*fh+.12;box((-.55,.7,z+.22),(.8,.45,.42),'#a9764a',WOOD(),.05);box((-.55,.7,z+.47),(.84,.5,.1),'#8d5f3a',WOOD(),.04);lathe([(.05,0),(.2,.02),(.26,.18),(.18,.3),(.24,.34)],'#5b4b78',SHOE(),(.55,.6,z));[ball((.55+.1*math.cos(i*2.1),.6+.08*math.sin(i*2.1),z+.34+.02*i),.07-.004*i,'#b88fe0',mat('mag',.2,emit=1.2),14) for i in range(6)]
    for i in range(7): x=-1.2+i*.4;zt=z+1.75-abs(x)*.62-.35-.12*(i%2);star((x,.5,zt),.085,.025,'#ffd873',mat('star2',.3,emit=1.6));tube([(x,.5,zt+.08),(x,.5,zt+.2),(x,.5,z+1.8-abs(x)*.62)],.006,'#fff6ea',PAINT(),6)
    return g
def tree(loc,s,c):
    group('tree',loc,0,s);tube(spl([(0,0,0),(.03,0,.7),(0,0,1.5)],12),np.linspace(.13,.08,12),'#a87a50',WOOD())
    V,F,_=sdf([ell((0,0,2.0),(.75,.7,.7)),ell((-.45,.05,1.65),(.5,.5,.42)),ell((.45,-.05,1.7),(.52,.5,.45)),ell((.1,-.1,2.55),(.48,.48,.42))],.12,.035);mesh(V,F,c,FELT());fur(V,F,lambda P:mix(np.tile(lin(c),(len(P),1)),lin('#dfe8b0'),(P[:,2]-1.6)*.35),45000,.06,.004,jit=.7)
def cloud(loc,s):
    group('cloud',loc,0,s);V,F,_=sdf([ell((0,0,0),(.6,.35,.38)),ell((-.55,0,-.1),(.42,.3,.26)),ell((.55,0,-.08),(.45,.3,.28)),ell((.2,0,.24),(.38,.3,.3))],.08,.03);n=.03*np.sin(V[:,0]*19)*np.sin(V[:,2]*23+V[:,1]*9);mesh(V+n[:,None],F,'#ffffff',mat('glow',emit=1));fur(V,F,lambda P:np.ones((len(P),3))*.8,30000,.09,.002,(0,0,0),1.)
