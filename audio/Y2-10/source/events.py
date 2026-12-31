from mill import *
tracks=[]
for key,d in zip(['open','gather','burst','form','reveal-ssr','reveal-ur']+['rank'+str(i) for i in range(1,6)],[.79,2.3,2.65,1.63,2.1,2.75]+[1.06]*5):
 b=np.zeros((round(R*d),2));t=time(d)
 def hit(k,m,s,l,g=1,p=0):place(b,party(k,m,min(l,d-s)),s,g,p)
 if key=='open':
  paper=noise(t,[2900,11100],'bandpass')*(.57+.4*np.sin(158*t))*np.exp(-5*t)
  place(b,paper,0,.89,.15)
  for i in range(3):hit('shell',55+i*4,.08+i*.15,.24,.47,-.23)
 elif key=='gather':
  hit('kick',0,0,.31,.55)
  place(b,noise(t,1800)*np.sin(pi*t/d)**2*(.6+.36*np.cos(18*t)),0,.58,.18)
  for i in range(11):hit('shell',51+i,.1+1.98*(1-(1-i/11)**2),.19,.2,.64*np.sin(i))
 elif key=='burst':
  hit('kick',0,0,.57,.9)
  place(b,noise(t,2300)*np.exp(-6*t),0,1.8,.09)
  for i in range(28):
   u=i/28;hit('pearl',int(rng.integers(76,100)),.06+1.84*u*u,.51,.29-.2*u,rng.uniform(-.85,.85))
   hit('brush',0,.07+1.84*u*u,.19,.17)
 elif key=='form':
  for i,m in enumerate([52,57,60,64,69,76,81]):
   hit('quill',m,i*.144,.5,.6);hit('pearl',m+12,i*.144,.61,.38,.45*(-1)**i)
 elif key.startswith('rank'):
  m=[64,67,69,72,76][int(key[-1])-1]
  hit('quill',m,0,.59);hit('pearl',m+12,.094,.91,.52)
 else:
  ur=key.endswith('ur')
  for i,m in enumerate([57,64,72,71,76,81,84] if ur else [60,64,69,67,72]):
   u=[0,.23,.35,.69,.92,1.05,1.39][i]
   hit('quill',m,u,.65,.64);hit('reed',m-24,u,.31,.6)
   hit('pearl',m+12,u+.02,.81,.3,.38*(-1)**i)
 room(b,.24);b*=np.minimum(1,t[:,None]*1600)*np.minimum(1,(d-t[:,None])*8)
 b*=.46/abs(b).max()
 save('sfx/Y2-10-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
