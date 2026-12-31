from mill import *
tracks=[]
for key,d in zip(['open','gather','burst','form','reveal-ssr','reveal-ur']+['rank'+str(i) for i in range(1,6)],[.79,2.3,2.65,1.63,2.1,2.75]+[1.06]*5):
 b=np.zeros((round(R*d),2));t=time(d)
 def hit(k,m,s,l,g=1,p=0):place(b,ruins(k,m,min(l,d-s)),s,g,p)
 if key=='open':
  place(b,noise(t,[2100,9000],'bandpass')*(.53+.33*np.cos(107*t))*np.exp(-5*t),0,.84,-.15)
  for i in range(6):hit('stone',71-3*i,i*.047,.12,.24,.27)
 elif key=='gather':
  hit('stone',47,0,.43,.25);hit('horn',29,.015,2.28,.61)
  for i in range(15):
   u=i/15;hit('stone',40+i,.12+1.88*(2*u-u*u),.16,.25,.6*np.sin(12*u))
  place(b,noise(t,860)*np.sin(pi*t/d),0,.7,.29)
 elif key=='burst':
  hit('drum',28,0,1.46,.88);hit('stone',51,.002,.51,1.05)
  for i in range(42):hit('stone',int(rng.integers(42,85)),rng.random()**2*1.44,.125,.24,rng.uniform(-.91,.91))
  hit('bell',62,.14,2.44,.55)
  place(b,noise(t,[320,4500],'bandpass')*np.exp(-2.7*t),0,.85,-.14)
 elif key=='form':
  for i,m in enumerate([45,50,57,62,65,69]):
   hit('stone',m,i*.168,.21,.44);hit('bell',m,i*.168+.041,.78,.53,.45*(-1)**i)
 elif key.startswith('rank'):hit('bell',[52,55,58,62,65][int(key[-1])-1],0,d)
 else:
  ur=key.endswith('ur')
  for i,m in enumerate([34,41,46,50,53,58] if ur else [38,45,41,50]):
   u=i*(.266 if ur else .323);hit('drum',31+i*2,u,.78,.71);hit('horn',m,u,.92,.64,.31*(-1)**i)
  if ur:hit('choir',65,.64,2.01,.62,.17)
 room(b,.41);b*=np.minimum(1,t[:,None]*1600)*np.minimum(1,(d-t[:,None])*8)
 b*=.46/abs(b).max()
 save('sfx/Y2-09-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
