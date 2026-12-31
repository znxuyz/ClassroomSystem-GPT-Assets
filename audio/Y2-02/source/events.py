from mill import *
tracks=[]
for key,d in [('open',.78),('gather',2),*[(f'rank{i+1}',.6+i*.05) for i in range(5)],('burst',1.5),('reveal-ssr',2.42),('reveal-ur',2.86),('form',1)]:
 b=np.zeros((round(R*d),2))
 def add(a,s,g,p=0):place(b,a[:round((d-s)*R)],s,g,p)
 def hit(k,m,s,l,g,p=0,w=0):add(synth(k,m,l,w),s,g,p)
 def lever(s,p):
  hit('knock',75,s,.2,.46,p,1.1)
  hit('chime',91,s+.012,.27,.23,p,-.06)
  hit('knock',56,s+.051,.18,.39,p,-.5)
 if key=='open':
  lever(0,-.2)
  t=time(.38)
  add(noise(t,[1900,8900],'bandpass')*(1+.36*np.sin(2*pi*(120*t+47*t*t)))*np.sin(pi*t/.38),.059,.22)
  lever(.376,.38)
 elif key=='gather':
  t=time(d);phase=2*pi*(27*t+12*t*t+7*t**3)
  add((np.sin(phase)+.4*np.sin(3*phase)+noise(t,3400)*.46)*(.65+.35*np.sin(phase*.17))*np.sin(pi*t/d)**.6,0,.24)
  for i in range(25):hit('knock',64+i*.57,1.89*(i/25)**.57,.06,.24,np.sin(i*.8)*.52)
  lever(1.84,.12)
 elif key.startswith('rank'):
  i=int(key[-1])-1;m=[70,74,77,79,82][i]
  hit('bar',m,0,.51,.5)
  hit('spring',m+12,.035,.48,.22,.27,-.42+.07*i)
  if i>=2:hit('chime',m+7,.09,.57,.16,-.25)
  if i>=3:hit('bar',m+12,.146,.6,.14,.24)
 elif key=='burst':
  t=time(.85)
  add((noise(t,2500)*2+np.sin(2*pi*(62*t-2*np.exp(-64*t))))*np.exp(-6*t),0,.65)
  for i in range(18):
   start=.036+i*.041+rng.uniform(0,.027)
   hit('spring' if i%3 else 'chime',rng.integers(65,97),start,.56,.17*(1-i/24),rng.uniform(-.8,.8),rng.uniform(-.44,.3))
 elif key=='form':
  lever(0,0)
  for i in range(6):hit('knock',60+i*3,.09+i*.049,.124,.25,.4*(-1)**i)
  hit('spring',82,.23,.72,.5,0,-.81)
  hit('bar',94,.47,.48,.26)
 else:
  rare=key.endswith('ur')
  phrase=[53,58,62,65,70,69,74,79,77,82] if rare else [58,65,62,70,74,77]
  clocks=[0,.124,.246,.375,.62,.75,.875,1.125,1.375,1.63] if rare else [0,.17,.34,.67,.84,1.18]
  for j,(m,s) in enumerate(zip(phrase,clocks)):
   hit('reed' if j<3 else 'horn',m,s,.15 if j<3 else .33,.22,-.24,-.08)
   hit('bar',m+12,s+.02,.63,.29,.28)
  for j,m in enumerate([46,53,58,62,65]):
   hit('pluck',m,clocks[-1]+j*.043,1,.28,-.47+j*.2)
  if rare:hit('chime',94,1.67,1.14,.27)
 b[:55]*=np.linspace(0,1,55)[:,None];b[-1440:]*=np.linspace(1,0,1440)[:,None]
 b*=.43/abs(b).max()
 save('sfx/Y2-02-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
