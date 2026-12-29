"""Gemeinsames: Kamera, Licht, Ebenen rendern. Bilder landen in roh/ (nicht im Repo), packe.py macht daraus WebP."""
import os,sys,json,math,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from assets import *
import mathutils
from bpy_extras.object_utils import world_to_camera_view as _wv
HIER=os.path.dirname(os.path.abspath(__file__));ROH=os.path.join(HIER,'roh');os.makedirs(ROH,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;S.render.engine='CYCLES';C=S.cycles
C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=6;C.transparent_max_bounces=6;C.caustics_reflective=False;C.caustics_refractive=False
C.use_auto_tile=True;C.tile_size=1024;C.sample_clamp_indirect=4;C.use_adaptive_sampling=True;C.adaptive_threshold=.05;C.denoising_prefilter='FAST';C.denoising_quality='BALANCED'
try:
    p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='METAL';p.get_devices()
    for d in p.devices:d.use=d.type=='METAL'
    if any(d.use for d in p.devices) and not os.environ.get('CPU'):C.device='GPU'   # CPU=1: Grafikkarte frei lassen
except Exception as e:print('ohne GPU',e)
S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=.3
S.render.film_transparent=True;S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA'
wd=bpy.data.worlds.new('w');S.world=wd;wd.use_nodes=True;bg=[n for n in wd.node_tree.nodes if n.type=='BACKGROUND'][0]
bg.inputs[0].default_value=(.72,.84,1,1);bg.inputs[1].default_value=.75
def area(p,t,e,size,c):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=size;l.color=c;o=bpy.data.objects.new('a',l);S.collection.objects.link(o);o.location=p
    o.rotation_euler=(mathutils.Vector(t)-mathutils.Vector(p)).to_track_quat('-Z','Y').to_euler();return o
area((-6,-8,9),(0,0,1.2),1150,3.2,(1,.92,.8));area((7,-5,5),(0,1,1),260,5,(.86,.93,1));area((3,3.4,8),(0,0,1.5),260,4,(1,.88,.74))
# Buehne: logisch 1600x1200, gerendert mit Rand 2000x1250 (Mitte = Buehne). K = Bildpunkte je logischem Punkt
BW,BH=int(os.environ.get('BW','2000')),1250;K=float(os.environ.get('K','1.5'));PROBE=int(os.environ.get('N','40'))
_c=bpy.data.cameras.new('c');_c.sensor_width=36;_c.lens=54*1600/BW;CAM=bpy.data.objects.new('c',_c);S.collection.objects.link(CAM)
CAM.location=(0,-11.6,3.7);CAM.rotation_euler=(mathutils.Vector((0,0,1.7))-CAM.location).to_track_quat('-Z','Y').to_euler();S.camera=CAM
def unschaerfe(f,fd):_c.dof.use_dof=True;_c.dof.aperture_fstop=f;_c.dof.focus_distance=fd
S.render.resolution_x=int(BW*K);S.render.resolution_y=int(BH*K);bpy.context.view_layer.update()
def proj(p):
    """Weltpunkt -> logische Buehnenkoordinaten"""
    v=_wv(S,CAM,mathutils.Vector(p));return v.x*BW-(BW-1600)/2,(1-v.y)*BH-(BH-1200)/2
def teil(name):G.tag=name
def objs():return [o for o in bpy.data.objects if o.type in('MESH','CURVES')]
def ebene(datei,zeig,schatten=(),loch=(),voll=False,ref=None,n=None):
    """Rendert nur die Teile `zeig`; `schatten` werfen nur Schatten, `loch` schneidet aus. ref: Weltpunkt, auf den sich x/y beziehen."""
    zeig=[zeig] if isinstance(zeig,str) else zeig;xs=[];ys=[];bpy.context.view_layer.update()
    for o in objs():
        t=o.get('teil','');z=t in zeig;l=t in loch
        s=(schatten=='alle' or t in schatten)
        o.hide_render=not(z or l or s);o.visible_camera=z or l;o.is_holdout=l
        if z and not voll:
            for b in o.bound_box:
                x,y=proj(o.matrix_world@mathutils.Vector(b));xs.append(x);ys.append(y)
    r=S.render
    if voll:r.use_border=False;x0,y0=0,0
    else:
        ox,oy=(BW-1600)/2,(BH-1200)/2;m=14;x0=max(0,min(xs)+ox-m);x1=min(BW,max(xs)+ox+m);y0=max(0,min(ys)+oy-m);y1=min(BH,max(ys)+oy+m)
        x0=math.floor(x0*K)/K;y0=math.floor(y0*K)/K;r.use_border=True;r.use_crop_to_border=True
        r.border_min_x=x0/BW;r.border_max_x=x1/BW;r.border_min_y=1-y1/BH;r.border_max_y=1-y0/BH
    C.samples=n or (min(PROBE,20) if voll else PROBE);r.filepath=os.path.join(ROH,datei+'.png');t=time.time();bpy.ops.render.render(write_still=True)
    px,py=proj(ref) if ref else (0,0)
    json.dump({'x':x0-(BW-1600)/2-px,'y':y0-(BH-1200)/2-py,'k':K},open(os.path.join(ROH,datei+'.json'),'w'))
    print('fertig',datei,round(time.time()-t,1),flush=True)
def drehung(rot):G.vd=np.array([math.sin(rot),math.cos(rot),0.])
