from mill import *
tracks=[]
for key,d in [('open',.78),('gather',2),*[(f'rank{i+1}',.6+i*.05) for i in range(5)],('burst',1.5),('reveal-ssr',2.42),('reveal-ur',2.86),('form',1)]:
 b=np.zeros((round(R*d),2))
 def add(a,s,g,p=0):place(b,a[:round((d-s)*R)],s,g,p)
 def hit(k,m,s,l,g,p=0,w=0):add(synth(k,m,l,w),s,g,p)
 def fibre(s,p,g):
  t=time(.16)
  add(noise(t,[1500,9900],'bandpass')*np.exp(-48*t),s,g,p)
 if key=='open':
  for i in range(37):fibre(.48*(i/37)**.72,i/30-.6,.47 if i%7==0 else .21)
  hit('pluck',65,0,.38,.36,-.2,-.3)
  hit('bar',83,.441,.33,.18,.45,.34)
 elif key=='gather':
  t=time(d)
  add(np.sin(2*pi*(61*t+24*t*t))*(.46+.36*np.cos(2*pi*(2*t+t*t)))*np.sin(pi*t/d)**.55,0,.48)
  for i in range(22):
   s=1.87*(i/22)**.66;p=.59*np.sin(i)
   fibre(s,p,.21);hit('bar',52+1.52*i,s,.24,.19,p,-.58)
 elif key.startswith('rank'):
  i=int(key[-1])-1;m=[64,67,69,71,74][i]
  hit('bar',m,0,.56,.54)
  for j in range(i+1):hit('chime',m+[12,19,24,26,31][j],.035+j*.034,.55,.19/(1+j*.27),.37*(-1)**j)
 elif key=='burst':
  hit('bar',43,0,1,.6,0,1.3)
  for i in range(95):
   s=i*.012;p=rng.uniform(-.86,.86)
   fibre(s,p,.32*np.exp(-s*2))
   if i%7==0:hit('chime',rng.choice([76,79,83,86,90]),s,.7,.11,p,-.042)
  add(bloom(64,1.47),0,.18)
 elif key=='form':
  for i,m in enumerate([52,59,64,67,71,78,81,88]):
   hit('bar',m,i*.079,.37,.32,i*.12-.4,-.34)
   fibre(i*.079,i*.12-.4,.14)
 else:
  rare=key.endswith('ur')
  phrase=[52,59,66,69,74,73,78,83,88] if rare else [64,71,67,74,76]
  clocks=[0,.12,.24,.48,.66,.84,1.21,1.32,1.55] if rare else [0,.24,.42,.84,1.12]
  for j,(m,s) in enumerate(zip(phrase,clocks)):
   hit('bar',m,s,1,.29,.23)
   hit('chime',m+12,s+.025,1.37,.15,-.4)
   add(bloom(m-12,1.21),s,.15,.32)
  if rare:
   for j in range(30):fibre(1.45+j*.028,np.sin(j),.044)
 b[:55]*=np.linspace(0,1,55)[:,None];b[-1440:]*=np.linspace(1,0,1440)[:,None]
 b*=.43/abs(b).max()
 save('sfx/Y2-03-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
