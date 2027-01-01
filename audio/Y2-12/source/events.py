from mill import *
tracks=[]
for key,d in zip(['open','gather','burst','form','reveal-ssr','reveal-ur']+['rank'+str(i) for i in range(1,6)],[.79,2.3,2.65,1.63,2.1,2.75]+[1.32]*5):
 b=np.zeros((round(R*d),2));t=time(d)
 def hit(k,m,s,l,g=1,p=0):place(b,frost(k,m,min(l,d-s)),s,g,p)
 if key=='open':
  for i in range(9):hit('snap',72+i,.005*i*i,.19,.66-i*.047,.4*np.cos(i))
  hit('ice',91,.052,.68,.26)
 elif key=='gather':
  hit('ice',50,0,1.55,.33)
  place(b,noise(t,[250,1240],'bandpass')*np.sin(pi*t/d)**2,0,.63,-.27)
  for i in range(3):hit('voice',[42,57,64][i],.12*i,2,.33,(i-1)*.5)
 elif key=='burst':
  hit('snap',57,0,.36,.91);hit('pulse',38,0,1.06,.71)
  for i in range(18):
   hit('snap',int(rng.integers(69,91)),.0038*i*i,.19,.37,.66*np.cos(i*5))
  for i,m in enumerate([57,62,69,76,81]):
   hit('ice',m,.073*i,1.68,.31,.64*np.sin(i));hit('voice',m,.091*i,2.16,.23,.43*np.cos(i))
 elif key=='form':
  for i,m in enumerate([62,69,76,78,83,88]):
   hit('snap',m,.18*i,.18,.27);hit('ice',m,.18*i,.72,.52,.48*np.cos(i))
 elif key.startswith('rank'):hit('ice',[74,76,78,81,86][int(key[-1])-1],0,d)
 else:
  ur=key.endswith('ur')
  for i,m in enumerate([59,66,74,76,81,78,86] if ur else [62,69,78,76]):
   u=[0,.24,.49,.89,1.08,1.28,1.52][i]
   hit('piano',m,u,1.33,.54,-.27);hit('ice',m+12,u,1.19,.24,.4)
  for i,m in enumerate([47,54,62,69] if ur else [50,57,64]):hit('voice',m,.07*i,d-.25,.28,.35*(-1)**i)
 room(b,.46);b*=np.minimum(1,t[:,None]*1600)*np.minimum(1,(d-t[:,None])*8)
 b*=.46/abs(b).max()
 save('sfx/Y2-12-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
