from mill import *
tracks=[]
for key,d in zip(['open','gather','burst','form','reveal-ssr','reveal-ur']+['rank'+str(i) for i in range(1,6)],[.61,2.18,1.82,1.23,1.74,2.16]+[.65]*5):
 b=np.zeros((round(R*d),2));t=time(d)
 def hit(k,m,s,l,g=1,p=0):place(b,stall(k,m,min(l,d-s)),s,g,p)
 if key=='open':
  for i in range(12):
   a=time(.079);place(b,noise(a,[850,8700],'bandpass')*np.exp(-52*a),i*.025,.54,(-1)**i*.4)
  hit('block',81,.308,.051,.6);hit('block',87,.332,.063,.5)
 elif key=='gather':
  hit('block',68,0,.09,.45)
  for p in [-1,1]:
   hum=.27*np.tanh(2*np.sin(t*pi*120))*(.64+.36*np.cos(90*t+p))
   place(b,(hum+noise(t,[3400,7600],'bandpass'))*(.11+t/d),0,.73,.46*p)
  for t0 in [.07,.17,.84]:hit('neon',71,t0,.19,.27)
 elif key=='form':
  for i,m in enumerate([65,72,77,79,84,89]):
   hit('neon',m,i*.124,.55,.58,-.65+i*.26);hit('block',m+7,i*.124,.11,.43)
 elif key=='burst':
  for p in [-1,1]:
   place(b,noise(t,[900,10900],'bandpass')*(1+.23*np.sin(24*t))*np.exp(-2.8*t),0,.54,p)
  hit('drum',45,0,.39,.76);hit('gong',72,.025,1.42,.46);hit('neon',89,.08,.66,.44)
 elif key.startswith('rank'):
  m=[72,74,77,81,84][int(key[-1])-1];hit('neon',m,0,d,.73);hit('block',m-5,0,.12,.34)
 else:
  ur=key.endswith('ur')
  for i,m in enumerate([65,69,72,77,74,81,84,89] if ur else [72,77,74,69,77]):
   u=i*(.132 if ur else .179)
   hit('drum',49+3*(i%3),u,.23,.46);hit('neon',m,u,.61,.62,.34*(-1)**i)
   if i%2:hit('block',m+5,u+.056,.12,.29)
  hit('gong',77 if ur else 65,u,d-u,.49)
 room(b,.24);b*=np.minimum(1,t[:,None]*1800)*np.minimum(1,(d-t[:,None])*9)
 b*=.46/abs(b).max()
 save('sfx/Y2-08-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
