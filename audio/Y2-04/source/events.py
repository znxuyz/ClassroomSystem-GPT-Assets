from mill import *
tracks=[]
for key,d in [('open',.78),('gather',2),*[(f'rank{i+1}',.6+i*.05) for i in range(5)],('burst',1.5),('reveal-ssr',2.42),('reveal-ur',2.86),('form',1)]:
 b=np.zeros((round(R*d),2))
 def add(a,s,g,p=0):place(b,a[:round((d-s)*R)],s,g,p)
 def hit(k,m,s,l,g,p=0,w=0):add(synth(k,m,l,w),s,g,p)
 def rain(n,end):
  for i in range(n):
   s=rng.uniform(0,end)
   hit('bar',rng.uniform(80,98),s,.082,.065,rng.uniform(-1,1),-.44)
 def arc(s,g,p):
  t=time(.16);add(noise(t,[730,7000],'bandpass')*np.exp(-34*t)*(1+.5*np.sin(830*t)),s,g,p)
 def roll(g):
  t=time(d)
  for p in [-.6,.6]:
   add(noise(t,[35,163],'bandpass')*np.exp(-2.9*t)*(1+.52*np.sin(32*t+p)),0,g,p)
 if key=='open':
  arc(0,.54,-.5);arc(.21,.49,.4)
  t=time(.38);add(noise(t,5400)*np.sin(pi*t/.38)**.65*(.78+.33*np.cos(2*pi*(80*t+110*t*t))),.022,.42)
  rain(24,.7)
 elif key=='gather':
  t=time(d);roll(.51)
  add(noise(t,[155,1450],'bandpass')*(.1+t**2)*(.74+.16*np.sin(18*t))*np.minimum(1,(d-t)*7),0,.29)
  for i in range(12):add(timp(32+i*.6,.45),1.81*(i/12)**.62,.04+.014*i)
 elif key.startswith('rank'):
  i=int(key[-1])-1;m=[62,65,69,72,74][i]
  arc(0,.13,-.3);hit('horn',m,0,.25+i*.05,.23)
  hit('chime',m+12,.02,.57,.4,.23)
  if i>1:hit('chime',m+19,.082,.47,.18,-.18)
  if i==4:hit('horn',m+7,.17,.45,.19)
 elif key=='burst':
  arc(0,.41,.26);arc(.064,.44,-.3);roll(3.4);add(timp(35,1.42),.02,.41)
  rain(71,1.42)
 elif key=='form':
  for i in range(9):
   arc(.077*i,.18,np.sin(i))
   hit('chime',58+4*i,i*.077,.31,.28,np.sin(i),-.37)
 else:
  rare=key.endswith('ur');roll(1.24)
  phrase=[50,57,62,65,69,67,72,76,77] if rare else [57,62,65,64,69]
  times=[0,.144,.288,.576,.72,1,1.29,1.435,1.58] if rare else [0,.288,.432,.72,1.16]
  for j,(m,s) in enumerate(zip(phrase,times)):
   hit('horn',m,s,.33 if j<len(phrase)-1 else .88,.24,-.21)
   hit('chime',m+12,s,.71,.2,.33)
   if j%3==0:add(timp(m-17,.71),s,.21)
  rain(34,d-.12)
 b[:55]*=np.linspace(0,1,55)[:,None];b[-1440:]*=np.linspace(1,0,1440)[:,None]
 b*=.43/abs(b).max()
 save('sfx/Y2-04-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
