# blender -b board.blend -P motion.py. One unit = 10 cm. Tracking camera.
import bpy as B,math as M,os,csv
s=B.context.scene;root=B.data.objects['flip'];w=[o for o in root.children if o.name.startswith('wheel')]
assert len(w)==4
s.render.fps=24;s.frame_start=1;s.frame_end=49
s.camera.data.ortho_scale=11.1
s.camera.location.z+=2.7
rows=[]
for f in range(49):
 u=max(0,min(1,(f-6)/36))
 # Slow motion 0.7 s over 36 frames, projectile motion in SI.
 t=(f-6)*.7/36
 h=49.05*.7**2*u*(1-u)
 theta=2*M.pi*u
 root.location=(48*t,0,h);root.rotation_euler.x=theta
 # Track travel, retain vertical lift, no 2D reflections.
 s.camera.location.x=4+48*t
 for o,k in [(root,'location'),(root,'rotation_euler'),(s.camera,'location')]:o.keyframe_insert(k,frame=f+1)
 for o in w:
  o.rotation_euler.y=48*t/.273;o.keyframe_insert('rotation_euler',frame=f+1)
 # lower bound for rotating wheel cylinders against landing plane
 clearance=min(h+o.location.y*M.sin(theta)-.425*M.cos(theta)-.156*abs(M.sin(theta))-.273*abs(M.cos(theta))+.698 for o in w)
 assert clearance>=-1e-5
 rows.append([f+1,t,48*t,h,theta,clearance])
for o in [root,s.camera]+w:
 for c in o.animation_data.action.fcurves:
  for k in c.keyframe_points:k.interpolation='LINEAR'
with open('../flight.csv','w') as out:
 a=csv.writer(out);a.writerow(['frame','physical_seconds','x_dm','rise_dm','flip_rad','min_wheel_clearance_dm']);a.writerows(rows)
s.frame_set(1)
# Lights follow shot
for o in s.objects:
 if o.type=='LIGHT':
  x=o.location.x
  for f in [0,48]:o.location.x=x+48*(f-6)*.7/36;o.keyframe_insert('location',frame=f+1)
  for c in o.animation_data.action.fcurves:
   for k in c.keyframe_points:k.interpolation='LINEAR'
s.frame_set(1)
B.ops.wm.save_as_mainfile(compress=True,filepath=os.path.abspath('flip.blend'))
s.cycles.samples=8;s.render.resolution_x=560;s.render.resolution_y=560
for f in [1,16,25,34,49]:
 s.frame_set(f);s.render.filepath=os.path.abspath('/tmp/skate%02d.png'%f);B.ops.render.render(write_still=True)
