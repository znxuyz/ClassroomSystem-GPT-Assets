from mill import *
tracks=[]
for key,d in zip(['open','gather','burst','form','reveal-ssr','reveal-ur']+['rank'+str(i) for i in range(1,6)],[.65,2.1,2.6,1.64,1.8,2.4]+[.87]*5):
 b=np.zeros((round(R*d),2))
 def hit(k,m,t,l,g=1,p=0):place(b,dojo(k,m,min(l,d-t)),t,g,p)
 t=time(d)
 if key=='open':
  place(b,noise(t,[1800,9000],'bandpass')*np.exp(-14*t)*(.5+.5*np.cos(290*t)),0,.74,-.2)
  for i in range(3):hit('knock',71-i*7,.074+i*.043,.22,.64,.35)
 elif key.startswith('rank'):hit('bell',[74,76,78,81,83][int(key[-1])-1],0,d)
 elif key.startswith('reveal'):
  hit('gu',36,0,.84)
  for i,m in enumerate([69,74,76,71,78] if key.endswith('ssr') else [62,66,71,69,76,78,81]):
   hit('di',m,i*.157,.18 if i*.157<(.62 if key.endswith('ssr') else .94) else .73,.56,.23)
   if i%2==0:hit('gu',41,i*.157,.42,.53,-.25)
   hit('pa',m-12,i*.157,.67,.54,-.36)
 else:
  rise=key!='burst'
  for s in [-1,1]:
   place(b,noise(t,[600,5900],'bandpass')*(.09+t/d if rise else np.exp(-2*t))*(.76+.24*np.cos(t*23)),0,.54,s)
  if key=='burst':
   hit('bell',43,0,d);hit('gu',32,.006,.8,.79)
   for i in range(20):place(b,noise(time(.1),5800)*np.hanning(4800),.12+i*.044,.098,(-1)**i*.7)
  elif key=='gather':hit('bell',50,0,d,.35);hit('bell',57,.88,1.2,.42)
  else:
   for i,m in enumerate([54,57,62,66,69,74]):hit('pa',m,i*.145,.7,.53,i*.23-.6)
 room(b,.2);b*=np.minimum(1,t[:,None]*1500)*np.minimum(1,(d-t[:,None])*9)
 b*=.46/abs(b).max()
 save('sfx/Y2-06-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
