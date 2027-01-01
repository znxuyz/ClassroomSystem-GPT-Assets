from mill import *
tracks=[]
for key,d in zip(['open','gather','burst','form','reveal-ssr','reveal-ur']+['rank'+str(i) for i in range(1,6)],[.79,2.3,2.65,1.63,2.1,2.75]+[1.06]*5):
 b=np.zeros((round(R*d),2));t=time(d)
 def hit(k,m,s,l,g=1,p=0):place(b,toy(k,m,min(l,d-s)),s,g,p)
 if key=='open':
  place(b,noise(t,[390,3700],'bandpass')*np.exp(-7*t),0,.76,-.18)
  hit('ratchet',77,.125,.1);hit('bar',88,.15,.54,.28,.36);hit('block',48,.31,.31,.41)
 elif key in ['form','gather']:
  n=18 if key=='gather' else 12
  for i in range(n):
   u=i/n;st=(d-.34)*(1-(1-u)**1.44)
   hit('ratchet',62+i,st,.117,.7,.42*np.sin(11*u))
   hit('block',55+i,st+.026,.17,.21)
  if key=='form':
   hit('drum',48,d-.38,.35,.61);hit('comb',84,d-.36,.35,.6)
  else:place(b,noise(t,2400)*np.sin(pi*t/d),0,.34,.05)
 elif key=='burst':
  hit('drum',47,0,.53,.9)
  place(b,noise(t,[1900,8000],'bandpass')*np.exp(-3*t),0,.52,.04)
  for i in range(14):
   hit('block',int(rng.integers(53,82)),.04+i*.11,.27,.74-i*.036,rng.uniform(-.81,.81))
   hit('ratchet',65,.07+i*.121,.14,.19)
  hit('bar',81,.18,1.56,.36)
 elif key.startswith('rank'):hit('comb',[72,76,79,83,86][int(key[-1])-1],0,d)
 else:
  ur=key.endswith('ur')
  for i,m in enumerate([67,74,71,79,83,81,86] if ur else [64,67,74,72,79]):
   u=[0,.15,.45,.6,.9,1.2,1.35][i]
   hit('comb',m,u,.92,.63,.36*(-1)**i);hit('bar',m-12,u,1.2,.36)
   if i%2==0:hit('drum',53,u,.37,.38)
  if ur:hit('string',55,.19,2.23,.29)
 room(b,.24);b*=np.minimum(1,t[:,None]*1600)*np.minimum(1,(d-t[:,None])*8)
 b*=.46/abs(b).max()
 save('sfx/Y2-11-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
