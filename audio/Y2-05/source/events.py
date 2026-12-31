from mill import *
tracks=[]
for key,d in [('open',.78),('gather',2),*[(f'rank{i+1}',.6+i*.05) for i in range(5)],('burst',1.5),('reveal-ssr',2.42),('reveal-ur',2.86),('form',1)]:
 b=np.zeros((round(R*d),2))
 def add(a,s,g,p=0):place(b,a[:round((d-s)*R)],s,g,p)
 def hit(k,m,s,l,g,p=0,w=0):add(synth(k,m,l,w),s,g,p)
 def chip(s,g,p):
  t=time(.085)
  add(noise(t,[1300,11000],'bandpass')*np.exp(-87*t),s,g,p)
 def glint(s,m,g,p=0):add(prism('metal',m,min(1.18,d-s)),s,g,p)
 if key=='open':
  for i in range(22):
   chip(.34*(i/22)**.78,.48 if i%5==0 else .17,i/17-.64)
  for i in range(6):glint(.25+i*.043,83+2*i,.08,np.sin(i))
  hit('pluck',74,.018,.42,.25,-.12)
 elif key=='gather':
  for j,m in enumerate([35,47,54,62,66]):
   add(prism('bow',m,1.9-j*.14),j*.14,.18,j*.34-.68)
  for j in range(16):glint((j/16)**.68*1.87,59+j*2,.026+j*.006,.64*np.sin(j))
 elif key.startswith('rank'):
  i=int(key[-1])-1;m=[71,74,78,81,83][i]
  glint(0,m,.5)
  add(prism('cel',m-12,.52),.012,.23)
  for j in range(i):glint(.062+j*.034,m+[7,12,14,16][j],.118,.4*(-1)**j)
 elif key=='burst':
  chip(0,.78,0);hit('knock',43,0,.4,.58)
  for j in range(48):
   s=(j/48)**1.8*1.26;p=rng.uniform(-.89,.89)
   chip(s,.23*np.exp(-s*2),p)
   glint(s,rng.choice([71,74,78,83,86,90,95])+rng.uniform(-.6,.6),.125*np.exp(-1.8*s),p)
 elif key=='form':
  for i,m in enumerate([47,54,59,62,66,71,74,78,83]):
   hit('chime',m,i*.078,.36,.19,i*.16-.68,-.21)
   glint(.02+i*.078,m+12,.156)
 else:
  rare=key.endswith('ur')
  seq=[47,54,62,66,71,78,74,83,90] if rare else [59,66,62,71,78,83]
  clock=[0,.163,.326,.49,.816,.98,1.143,1.47,1.63] if rare else [0,.245,.408,.65,.816,1.14]
  for i,(m,s) in enumerate(zip(seq,clock)):
   add(prism('cel',m,1.18),s,.32,-.28)
   glint(s+.027,m+7,.155,.27)
  for m in ([35,54,59,62,66] if rare else [47,54,62]):add(prism('bow',m,d-.48),.29,.082)
 b[:55]*=np.linspace(0,1,55)[:,None];b[-1440:]*=np.linspace(1,0,1440)[:,None]
 b*=.43/abs(b).max()
 save('sfx/Y2-05-sfx-'+key,b);tracks.extend([b,np.zeros((12000,2))])
save('sfx/listen-all',np.vstack(tracks))
