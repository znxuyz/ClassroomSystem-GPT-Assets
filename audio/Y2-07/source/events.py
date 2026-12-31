from mill import *
tracks=[]
for key,d in zip(['open','gather','burst','form','reveal-ssr','reveal-ur']+['rank'+str(i) for i in range(1,6)],[.73,2.25,1.44,1.42,1.58,2]+[.52]*5):
 b=np.zeros((round(R*d),2));t=time(d)
 def hit(k,m,s,l,g=1,p=0):place(b,skate(k,m,min(l,d-s)),s,g,p)
 if key=='open':
  place(b,noise(t,[900,9800],'bandpass')*(.3+.7*np.cos(2*pi*(58*t-30*t*t))**8)*np.exp(-4*t),0,1,-.14)
  hit('snap',76,.39,.18,.43,.24)
 elif key=='gather' or key=='form':
  phase=2*pi*(7*t+16*t*t)
  for p in [-1,1]:
   a=noise(t,[240,3800],'bandpass')*(.21+.72*np.cos(phase+p*.47)**10)+.21*np.sin(phase*4)
   if key=='form':a+=.34*np.sin(2*pi*(180*t+295*t*t))*(.5+.5*np.sin(29*t+p))
   place(b,a*(.12+.88*t/d),0,.7,p)
 elif key=='burst':
  hit('kick',37,0,.38,.88)
  for i in range(4):hit('wood',54+i*5,i*.019,.19,.54,(-1)**i*.54)
  place(b,noise(t,[3700,12600],'bandpass')*np.minimum(1,t*11)*np.exp(-2.9*t),0,.74,.2)
 elif key.startswith('rank'):
  m=[64,67,71,74,76][int(key[-1])-1];hit('g',m-12,0,.32);hit('ping',m,.034,.45,.73)
 else:
  ur=key.endswith('ur')
  for i,m in enumerate([52,59,64,67,62,71,76] if ur else [55,62,59,67]):
   u=i*(.128 if ur else .194)
   hit('g',m,u,.42,.66,.26);hit('g',m-12,u+.012,.43,.49,-.26)
   hit('kick' if i%3==0 else 'snap',35 if i%3==0 else 56,u,.29,.66)
  hit('hat',0,u,d-u,.48)
 room(b,.21);b*=np.minimum(1,t[:,None]*1600)*np.minimum(1,(d-t[:,None])*9)
 b*=.45/abs(b).max()
 save('sfx/Y2-07-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
