# Blender 4.3, run from source folder
import bpy as B,math as M,sys,os,json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
B.ops.wm.read_factory_settings(use_empty=True)
s=B.context.scene;s.render.engine='CYCLES';s.cycles.samples=64;s.cycles.use_denoising=False
s.render.film_transparent=True;s.render.resolution_percentage=100
s.world=B.data.worlds.new('fill');s.world.color=(.5,.58,.72)
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
def mat(h,metal=0,rough=.32):
 m=B.data.materials.new(h);m.use_nodes=True
 n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=[(x/255)**2.2 for x in bytes.fromhex(h)]+[1]
 n.inputs['Metallic'].default_value=metal;n.inputs['Roughness'].default_value=rough
 return m
black=mat('111733',0,.72);wood=mat('fbb063');orange=mat('ff5400',.26);lime=mat('d5ff12');blue=mat('00bdec',.26);purple=mat('5115a0');steel=mat('b2cadf',.84,.19);rubber=mat('fff5cb')
N=black.node_tree;noise=N.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=540;bump=N.nodes.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.0018
N.links.new(noise.outputs['Fac'],bump.inputs['Height']);N.links.new(bump.outputs['Normal'],N.nodes.get('Principled BSDF').inputs['Normal'])
def empty(n,parent=None):
 o=B.data.objects.new(n,None);s.collection.objects.link(o);o.parent=parent;return o
root=empty('flip');board=empty('deck',root);trucks=empty('trucks',root)
def finish(m,parent,bevel=0):
 o=B.context.object;o.data.materials.append(m);o.parent=parent
 if bevel:
  b=o.modifiers.new('rounded','BEVEL');b.width=bevel;b.segments=4;o.modifiers.new('normals','WEIGHTED_NORMAL')
 return o
def box(p,d,m,parent=trucks):
 B.ops.mesh.primitive_cube_add(size=1,location=p);o=B.context.object;o.dimensions=d;B.ops.object.transform_apply(location=False,rotation=False,scale=True)
 return finish(m,parent,.024)
def cyl(p,r,l,m,parent=trucks,ax=True,bev=.009):
 B.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=l,location=p,rotation=(M.pi/2 if ax else 0,0,0))
 return finish(m,parent,bev)
def height(x,y):return .36*max(0,abs(x)-2.63)**1.55+.065*y*y
for z,depth,m in [(0,.097,wood),(.049,.016,black),(-.052,.012,purple)]:
 verts=[];faces=[];ids=[]
 for i in range(961):
  x=(i-480)/120;w=M.sqrt(max(.0001,1-max(0,abs(x)-3)**2))
  for j in range(121):
   y=w*(j-60)/60;verts.append((x,y,z+height(x,y)))
   if i*j:
    v=i*121+j;faces.append((v-122,v-1,v,v-121))
    u=(x-.63*y+.14*M.sin(5*y+2*x))%3.72
    ids.append((1 if u<.09 else 2 if u<.22 else 0) if z>0 else (3 if u<.52 else 2 if u<.58 else 4 if u<1.1 else 1 if u<1.23 else 0) if z<0 else 0)
 mesh=B.data.meshes.new('maple');mesh.from_pydata(verts,[],faces);o=B.data.objects.new('deck',mesh);s.collection.objects.link(o);o.parent=board
 for a in [m,lime,orange,blue,black]:mesh.materials.append(a)
 for f,i in zip(mesh.polygons,ids):f.material_index=i;f.use_smooth=True
 b=o.modifiers.new('ply','SOLIDIFY');b.thickness=depth;b.offset=0
wheels=[]
for x in [-2.34,2.34]:
 box((x,0,-.092),(.68,.51,.1),steel)
 box((x,0,-.233),(.35,.39,.23),orange)
 cyl((x,0,-.425),.114,1.53,steel)
 cyl((x,0,-.31),.185,.2,steel,trucks,False)
 for a in [-.236,.236]:
  for b in [-.166,.166]:cyl((x+a,b,.06),.047,.024,steel,board,False)
 for sign in [-1,1]:
  w=empty('wheel',root);w.location=(x,.814*sign,-.425);wheels.append(w)
  cyl((0,0,0),.273,.31,rubber,w,True,.047)
  for r,y,m in [(.201,.152,orange),(.16,.159,black),(.119,.166,steel),(.075,.179,blue)]:
   cyl((0,sign*y,0),r,.024,m,w)
  for k in range(5):cyl((.137*M.cos(k*1.257),.174*sign,.137*M.sin(k*1.257)),.012,.008,lime,w)
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
B.ops.object.camera_add(location=(4,-12,6));cam=B.context.object;s.camera=cam;aim(cam);cam.data.type='ORTHO';cam.data.ortho_scale=9.1
for p,e in [((-4,-4,7),1150),((5,4,3),930),((1,-3,-5),600)]:
 B.ops.object.light_add(type='AREA',location=p);o=B.context.object;o.data.energy=e;o.data.size=5;aim(o)
def render(name,n=2048):
 s.render.resolution_x=s.render.resolution_y=n;s.render.filepath=os.path.abspath('../Y2-07-'+name+'.png');B.ops.render.render(write_still=True)
if 'quick' in sys.argv:s.cycles.samples=4;render('test',720)
else:
 s.render.resolution_x=s.render.resolution_y=2048
 B.ops.wm.save_as_mainfile(compress=True,filepath=os.path.abspath('board.blend'))
 render('normal')
 def project(p):
  v=world_to_camera_view(s,cam,Vector(p));return [round(2048*v.x,2),round(2048*(1-v.y),2)]
 json.dump(dict(origin='top left',size=2048,scale=1,flipPivot=project([0,0,0]),axles=[project(w.location) for w in wheels],radius=.273,groundZ=-.698),open('../rig.json','w'),indent=2)
 for grp,n in [([board],'skateboard'),([trucks]+wheels,'skateboard-wheels')]:
  for g in [board,trucks]+wheels:
   for o in g.children:o.hide_render=g not in grp
  render(n)
 for o in root.children_recursive:o.hide_render=False
 root.rotation_euler.x=M.pi;render('underside')
 root.rotation_euler.x=0
 for m in [lime,orange,blue]:
  n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Emission Color'].default_value=n.inputs['Base Color'].default_value;n.inputs['Emission Strength'].default_value=3
 render('glow')
