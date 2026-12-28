import bpy, numpy as np, math
from skimage.measure import marching_cubes
rng=np.random.default_rng(7)
def lin(h):
    h=h.lstrip('#'); c=np.array([int(h[i:i+2],16)/255 for i in (0,2,4)])
    return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def mix(a,b,t): t=np.clip(np.asarray(t),0,1)[...,None]; return a*(1-t)+b*t
class G: cur=None; dens=22000; L=.034; r=.00095; on=True; vd=np.array([0,1.,0]); tag=''; cap=110000
def group(name,loc=(0,0,0),rot=0,s=1):
    e=bpy.data.objects.new(name,None); bpy.context.collection.objects.link(e)
    e.location=loc; e.rotation_euler=(0,0,rot); e.scale=(s,)*3; G.cur=e; return e
def link(o):
    bpy.context.collection.objects.link(o); o.parent=G.cur; o['teil']=G.tag; return o
def mesh(V,F,col,mat,smooth=True,solid=0,bevel=0,sub=0):
    V=np.asarray(V,np.float32);F=np.asarray(F,np.int32);k=F.shape[1]
    m=bpy.data.meshes.new('m');m.vertices.add(len(V));m.vertices.foreach_set('co',V.ravel())
    m.loops.add(F.size);m.loops.foreach_set('vertex_index',F.ravel())
    m.polygons.add(len(F));m.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype=np.int32))
    m.update(calc_edges=True)
    m.polygons.foreach_set('use_smooth',np.full(len(F),smooth))
    if isinstance(col,str): col=lin(col)
    col=np.asarray(col,np.float32)
    if col.ndim==1: col=np.tile(col,(len(V),1))
    a=m.attributes.new('col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[col,np.ones(len(V))].astype(np.float32).ravel())
    m.materials.append(mat);o=link(bpy.data.objects.new('o',m))
    if mat.name in('felt','glow','skin') and G.on: wool(V,F,col,o,bevel>0,mat.name=='skin')
    if solid: x=o.modifiers.new('s','SOLIDIFY');x.thickness=solid
    if bevel: x=o.modifiers.new('b','BEVEL');x.width=bevel*1.3;x.segments=3
    return o
def wool(V,F,col,o,isbox,sk=False):
    V=V.astype(float);T=F if F.shape[1]==3 else np.r_[F[:,[0,1,2]],F[:,[0,2,3]]]
    A,B,C=V[T[:,0]],V[T[:,1]],V[T[:,2]];cr=np.cross(B-A,C-A);ar=np.linalg.norm(cr,axis=1);tot=ar.sum()/2
    if tot<=0:return
    n=int(min(tot*G.dens*.62,G.cap))
    if n<8:return
    i=rng.choice(len(T),n,p=ar/ar.sum());u=np.sqrt(rng.random(n));v=rng.random(n);w=np.stack([1-u,u*(1-v),u*v],1)
    P=(w[:,:,None]*np.stack([A[i],B[i],C[i]],1)).sum(1);N=cr[i]/ar[i][:,None]
    c=(w[:,:,None]*np.stack([col[T[i,0]],col[T[i,1]],col[T[i,2]]],1)).sum(1)
    ctr=(V.max(0)+V.min(0))/2;d=((P-ctr)*N).sum(1);sz=np.ptp(V,axis=0).max()
    if isbox:N=N*np.sign(d)[:,None]
    elif abs(d.mean())<.01*sz:N=N*np.where((N@G.vd)[:,None]>0,-1,1)
    elif d.mean()<0:N=-N
    vis=N@G.vd<.35;P=P[vis];N=N[vis];c=c[vis];n=len(P)
    if n<4:return
    Lm=min(G.L*(.6 if sk else 1),max(sz*.22,.012));L=Lm*rng.uniform(.5,1.4,n)[:,None]
    D=rng.normal(size=(n,3));D-=(D*N).sum(1)[:,None]*N;D=nrm(D);X=np.cross(N,D);fly=(rng.random(n)<(.03 if sk else .13))[:,None]
    k=rng.normal(0,.35,(n,1));h=np.where(fly,rng.uniform(.35,.9,(n,1)),.13);z0=np.array([-.05,.8,.8,-.1]);z1=np.array([-.05,.35,.7,1.])
    pts=[P+L*(D*(t-.5)+X*k*math.sin(t*5)+N*h*np.where(fly,z1[q],z0[q])) for q,t in enumerate((0,.33,.67,1))]
    c=np.clip(c*(rng.uniform(.93,1.05,(n,1)) if sk else rng.uniform(.72,1.22,(n,1))+rng.uniform(0,.035,(n,1))),0,.95)
    h=strands(np.stack(pts,1),c,G.r*(.7 if sk else 1.2),G.r*.5);h.parent=o
MATS={}
def mat(name,rough=.5,sss=0,sheen=0,coat=0,metal=0,bump=None,emit=0,trans=0):
    if name in MATS: return MATS[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links
    b=[x for x in n if x.type=='BSDF_PRINCIPLED'][0]
    a=n.new('ShaderNodeAttribute');a.attribute_name='col';l.new(a.outputs['Color'],b.inputs['Base Color'])
    S=b.inputs;S['Roughness'].default_value=rough;S['Metallic'].default_value=metal
    S['Subsurface Weight'].default_value=sss;S['Subsurface Radius'].default_value=(1,.35,.2);S['Subsurface Scale'].default_value=.06
    S['Sheen Weight'].default_value=sheen;S['Sheen Roughness'].default_value=.4;S['Coat Weight'].default_value=coat;S['Coat Roughness'].default_value=.05
    if emit: l.new(a.outputs['Color'],S['Emission Color']);S['Emission Strength'].default_value=emit
    if bump:
        kind,scale,st=bump;tc=n.new('ShaderNodeTexCoord');bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=st;bp.inputs['Distance'].default_value=.01
        if kind=='weave':
            hs=[]
            for d in('X','Z'):
                w=n.new('ShaderNodeTexWave');w.bands_direction=d;w.inputs['Scale'].default_value=scale;w.inputs['Distortion'].default_value=.6;l.new(tc.outputs['Object'],w.inputs['Vector']);hs.append(w)
            x=n.new('ShaderNodeMath');x.operation='MULTIPLY';l.new(hs[0].outputs['Fac'],x.inputs[0]);l.new(hs[1].outputs['Fac'],x.inputs[1]);l.new(x.outputs[0],bp.inputs['Height'])
        elif kind=='wood':
            mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,9);t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=6
            mp.inputs['Scale'].default_value=(.6,6,6)
            l.new(tc.outputs['Object'],mp.inputs['Vector']);l.new(mp.outputs[0],t.inputs['Vector']);l.new(t.outputs['Fac'],bp.inputs['Height'])
            r=n.new('ShaderNodeMix');r.data_type='RGBA';r.blend_type='MULTIPLY';r.inputs[0].default_value=.55
            cr=n.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.35;cr.color_ramp.elements[0].color=(.45,.3,.2,1);cr.color_ramp.elements[1].position=.6
            l.new(t.outputs['Fac'],cr.inputs[0]);l.new(a.outputs['Color'],r.inputs[6]);l.new(cr.outputs[0],r.inputs[7]);l.new(r.outputs[2],S['Base Color'])
        elif kind=='felt':
            q=None
            for sc,w in((7,1.6),(38,.7),(150,.35)):
                t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=sc;t.inputs['Detail'].default_value=4;t.inputs['Distortion'].default_value=1.5;l.new(tc.outputs['Object'],t.inputs['Vector'])
                x=n.new('ShaderNodeMath');x.operation='MULTIPLY_ADD';x.inputs[1].default_value=w
                l.new(t.outputs['Fac'],x.inputs[0])
                if q:l.new(q.outputs[0],x.inputs[2])
                q=x
            l.new(q.outputs[0],bp.inputs['Height']);bp.inputs['Distance'].default_value=.03
            r=n.new('ShaderNodeMix');r.data_type='RGBA';r.blend_type='MULTIPLY';r.inputs[0].default_value=1
            cr=n.new('ShaderNodeMapRange');cr.inputs[1].default_value=.8;cr.inputs[2].default_value=1.9;cr.inputs[3].default_value=.8;cr.inputs[4].default_value=1.1
            l.new(q.outputs[0],cr.inputs[0]);l.new(a.outputs['Color'],r.inputs[6]);l.new(cr.outputs[0],r.inputs[7]);l.new(r.outputs[2],S['Base Color'])
        else:
            t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=5;l.new(tc.outputs['Object'],t.inputs['Vector']);l.new(t.outputs['Fac'],bp.inputs['Height'])
        l.new(bp.outputs[0],S['Normal'])
    MATS[name]=m;return m
FM=lambda:mat('felt',1,sheen=.25,bump=('felt',30,.9))
VINYL=lambda:_mat('skin',1,sheen=.25,bump=('felt',30,.45))
CLOTH=FELT=WOOD=PAINT=GOLD=SHOE=CREAM=FM
GLASS=lambda:mat('eye',.08,coat=1)
_mat=mat
def mat(name,*a,**k):
    if name in('felt','eye','w'):return _mat(name,*a,**k)
    if k.get('emit'):return _mat('glow',1,sheen=.2,bump=('felt',30,.9),emit=.35)
    return FM()
def hairmat(name,shine):
    if name in MATS:return MATS[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links
    a=n.new('ShaderNodeAttribute');a.attribute_name='col'
    if shine:
        h=n.new('ShaderNodeBsdfHairPrincipled');l.new(a.outputs['Color'],h.inputs['Color']);h.inputs['Roughness'].default_value=.38;h.inputs['Radial Roughness'].default_value=.45
        o=[x for x in n if x.type=='OUTPUT_MATERIAL'][0];l.new(h.outputs[0],o.inputs['Surface'])
    else:
        b=[x for x in n if x.type=='BSDF_PRINCIPLED'][0];l.new(a.outputs['Color'],b.inputs['Base Color']);b.inputs['Roughness'].default_value=1;b.inputs['Specular IOR Level'].default_value=.1
    MATS[name]=m;return m
def strands(P,col,r0,r1=None,shine=False):
    N,K,_=P.shape;G.cnt=getattr(G,'cnt',0)+N*(K-1);G.by=getattr(G,'by',{});G.by[G.cur.name]=G.by.get(G.cur.name,0)+N*(K-1);c=bpy.data.hair_curves.new('h');c.add_curves([K]*N)
    c.points.foreach_set('position',P.astype(np.float32).ravel())
    r=np.linspace(r0,r1 if r1 is not None else r0*.3,K);c.points.foreach_set('radius',np.tile(r,N).astype(np.float32))
    col=np.asarray(col)
    if col.ndim==1: col=np.tile(col,(N,1))
    a=c.attributes.new('col','FLOAT_COLOR','CURVE');a.data.foreach_set('color',np.c_[col,np.ones(N)].astype(np.float32).ravel())
    c.materials.append(hairmat('hf',False));return link(bpy.data.objects.new('h',c))
# --- sdf
def cap(a,b,r1,r2): return('c',np.array(a,float),np.array(b,float),r1,r2)
def ell(c,r,rx=0): return('e',np.array(c,float),np.array(r,float),rx)
def ev(p,X):
    if p[0]=='c':
        _,a,b,r1,r2=p;ab=b-a;t=np.clip(((X-a)@ab)/max(ab@ab,1e-9),0,1);return np.linalg.norm(X-a-t[...,None]*ab,axis=-1)-(r1+(r2-r1)*t)
    _,c,r,rx=p;q=X-c;co,s=math.cos(rx),math.sin(rx);q=np.stack([q[...,0],co*q[...,1]+s*q[...,2],-s*q[...,1]+co*q[...,2]],-1)
    k0=np.linalg.norm(q/r,axis=-1);k1=np.linalg.norm(q/r**2,axis=-1);return k0*(k0-1)/np.maximum(k1,1e-6)
def field(ps,k,X):
    d=None
    for p in ps:
        e=ev(p,X)
        if d is None:d=e;continue
        h=np.clip(.5+.5*(e-d)/k,0,1);d=e*(1-h)*1+d*h-k*h*(1-h)
    return d
def sdf(ps,k,res):
    lo=np.full(3,9e9);hi=-lo
    for p in ps:
        if p[0]=='c':
            r=max(p[3],p[4]);lo=np.minimum(lo,np.minimum(p[1],p[2])-r);hi=np.maximum(hi,np.maximum(p[1],p[2])+r)
        else: r=p[2] if p[3]==0 else np.full(3,p[2].max());lo=np.minimum(lo,p[1]-r);hi=np.maximum(hi,p[1]+r)
    lo-=3*res+k*.3;hi+=3*res+k*.3
    ax=[np.arange(lo[i],hi[i],res) for i in range(3)]
    X=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32)
    v,f,n,_=marching_cubes(field(ps,k,X),0,spacing=(res,)*3);return v+lo,f[:,::-1],n
def fur(V,F,cf,n,L,r,comb=(0,0,-.5),jit=.35,mask=None):
    A,B,C=V[F[:,0]],V[F[:,1]],V[F[:,2]];cr=np.cross(B-A,C-A);ar=np.linalg.norm(cr,axis=1);N0=cr/np.maximum(ar,1e-12)[:,None]
    i=rng.choice(len(F),n,p=ar/ar.sum());u=np.sqrt(rng.random(n));v=rng.random(n)
    P=(1-u)[:,None]*A[i]+(u*(1-v))[:,None]*B[i]+(u*v)[:,None]*C[i];N=N0[i]
    if ((P-P.mean(0))*N).sum()<0:N=-N
    if mask is not None: q=mask(P);P=P[q];N=N[q]
    q=N@G.vd<.45;P=P[q];N=N[q]
    D=N+np.array(comb)+rng.normal(0,jit,P.shape);D/=np.linalg.norm(D,axis=1)[:,None]
    l=L*rng.uniform(.6,1.1,len(P))[:,None];M=P+N*l*.5+D*l*.1;E=P+(N*.35+D*.65)*l
    c=cf(P)*rng.uniform(.85,1.12,len(P))[:,None]
    strands(np.stack([P,M,E],1),c,r)
def grid(U,W,f,wrap=True):
    u=np.linspace(0,2*np.pi,U,endpoint=not wrap);w=np.linspace(0,1,W);u,w=np.meshgrid(u,w)
    V=np.stack(f(u,w),-1).reshape(-1,3);n=U if wrap else U-1
    i=np.arange(n);j=np.arange(W-1);i,j=np.meshgrid(i,j);i=i.ravel();j=j.ravel();i2=(i+1)%U
    return V,np.c_[j*U+i,j*U+i2,(j+1)*U+i2,(j+1)*U+i],u.ravel(),w.ravel()
def lathe(prof,col,m,c=(0,0,0),U=64,W=48,solid=0,fn=None):
    prof=np.array(prof,float);t=np.linspace(0,1,len(prof))
    def f(u,w):
        r=np.interp(w,t,prof[:,0]);z=np.interp(w,t,prof[:,1])
        if fn is not None:r=r*fn(u,w)
        return c[0]+r*np.cos(u),c[1]+r*np.sin(u),c[2]+z
    V,F,u,w=grid(U,W,f)
    return mesh(V,F,col(u,w) if callable(col) else col,m,solid=solid)
def ball(c,r,col,m,n=40):
    r=np.ones(3)*r
    V,F,u,w=grid(n*2,n,lambda u,w:(c[0]+r[0]*np.sin(w*np.pi)*np.cos(u),c[1]+r[1]*np.sin(w*np.pi)*np.sin(u),c[2]-r[2]*np.cos(w*np.pi)))
    return mesh(V,F,col,m)
def box(c,s,col,m,bevel=.03,rot=(0,0,0)):
    x,y,z=np.array(s)/2;V=np.array([[a,b,d] for a in(-x,x) for b in(-y,y) for d in(-z,z)])
    o=mesh(V,[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],col,m,bevel=bevel);o.location=c;o.rotation_euler=rot;return o
def tube(P,r,col,m,U=16):
    P=np.asarray(P,float);n=len(P);r=np.broadcast_to(r,(n,)) ;T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]
    ref=np.array([.13,.31,.94]) if abs(T[0]@np.array([.13,.31,.94]))<.9 else np.array([1.,0,0])
    A=np.cross(T,ref);A/=np.linalg.norm(A,axis=1)[:,None];B=np.cross(T,A);a=np.arange(U)*2*np.pi/U
    V=(P[:,None]+r[:,None,None]*(np.cos(a)[None,:,None]*A[:,None]+np.sin(a)[None,:,None]*B[:,None])).reshape(-1,3)
    F=[[j*U+i,j*U+(i+1)%U,(j+1)*U+(i+1)%U,(j+1)*U+i] for j in range(n-1) for i in range(U)]
    return mesh(V,F,col,m)
def spl(P,n=40):
    P=np.array(P,float);from scipy.interpolate import CubicSpline
    return CubicSpline(np.linspace(0,1,len(P)),P)(np.linspace(0,1,n))
def star(c,R,d,col,m,k=5,ratio=.5,rot=0):
    a=np.arange(2*k)*np.pi/k+np.pi/2+rot;r=np.where(np.arange(2*k)%2,R*ratio,R)
    V=[[c[0]+r[i]*math.cos(a[i]),c[1],c[2]+r[i]*math.sin(a[i])] for i in range(2*k)]+[[c[0],c[1]-d,c[2]],[c[0],c[1]+d,c[2]]]
    F=[[i,(i+1)%(2*k),2*k] for i in range(2*k)]+[[(i+1)%(2*k),i,2*k+1] for i in range(2*k)]
    return mesh(V,F,col,m,smooth=False,bevel=R*.06)
def nrm(v):v=np.asarray(v,float);return v/np.linalg.norm(v,axis=-1,keepdims=True)
