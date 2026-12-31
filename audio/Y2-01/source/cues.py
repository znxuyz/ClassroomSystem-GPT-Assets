from score import *
tracks=[]
for name,sec in [('open',.89),('gather',2),*[(f'rank{i}',.46+.06*i) for i in range(1,6)],('burst',1.5),('reveal-ssr',2.4),('reveal-ur',2.95),('form',1)]:
 b=np.zeros((round(sec*R),2))
 def put(a,start,g,pan=0):
  place(b,a[:int((sec-start)*R)],start,g,pan)
 def hit(k,n,start,d,g,pan=0):put(voice(k,n,d),start,g,pan)
 def snap(start,g,pan):
  t=time(.074)
  put((noise(t,[1750,9600],'bandpass')+np.sin(2*pi*rng.uniform(1260,2230)*t)) *np.exp(-t*109)*np.minimum(1,t*5000),start,g,pan)
 def air(d,f,g,start):
  t=time(d)
  put(noise(t,f,'bandpass' if isinstance(f,list) else 'lowpass')*np.sin(pi*t/d)**1.6,start,g)
 if name=='open':
  air(.38,[1100,10500],.22,0)
  for j in range(37):snap(j*.009+rng.uniform(0,.005),rng.uniform(.03,.21),j/27-.66)
  hit('clay',89,.31,.51,.46,.3);hit('clay',82,.4,.37,.28,-.2)
 elif name in ('gather','form'):
  t=time(sec);up=name=='form'
  p=2*pi*(147*t+(147 if up else 14)*t**2)
  put((np.sin(p)+.32*np.sin(2*p))*(.4+.6*np.sin(pi*t*(3+2*t))**2)*np.sin(pi*t/sec),0,.33)
  for j in range(11):
   start=sec*(1-.87**j)*.98
   snap(start,.07+j*.016,(-1)**j*.42)
  if up:
   for j,n in enumerate([74,81,86,90,97]):hit('bell',n,.12*j,.51,.21)
  else:air(1.8,900,.43,.19)
 elif name.startswith('rank'):
  j=int(name[-1])-1;m=[74,76,78,81,86][j]
  hit('wood',m,0,sec,.67)
  hit('clay',m+12,.019,.32,.16+.034*j,-.24)
  if j>=2:hit('bell',m+19,.076,.43,.11+j*.014,.26)
  if j==4:hit('wood',m+12,.135,.48,.22)
 elif name=='burst':
  hit('tap',0,0,.48,.85);air(.61,1900,.58,0)
  for j in range(51):snap(.65*(j/51)**2,.28*(1-j/58),rng.uniform(-.85,.85))
  for j,n in enumerate([81,86,90,93,97,100,102,105]):hit('bell',n,.065+j**1.4*.041,.87,.25-j*.019,(-1)**j*.64)
 else:
  rare=name.endswith('ur')
  notes=[66,74,81,78,83,85,90,88,93] if rare else [74,78,81,86,83,90]
  starts=[0,.11,.22,.45,.56,.68,.85,1.15,1.43] if rare else [0,.14,.28,.56,.84,1.12]
  for j,(n,s) in enumerate(zip(notes,starts)):
   hit('wood',n,s,.75,.32,.28*(-1)**j)
   hit('bell',n+12,s+.018,1.24,.145)
  for j,n in enumerate([43,59,66,71,74] if rare else [38,57,62,66]):
   hit('bow',n,.05*j,sec-.23,.19,.17*(j-2))
   hit('pluck',n,.04*j,1.43,.3)
  if rare:air(.74,5100,.075,.57)
 b[-2400:]*=np.linspace(1,0,2400)[:,None]
 b[:50]*=np.linspace(0,1,50)[:,None]
 b*=.45/abs(b).max()
 save('sfx/Y2-01-sfx-'+name,b)
 tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
