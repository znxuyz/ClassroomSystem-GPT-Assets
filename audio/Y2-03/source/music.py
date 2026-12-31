# Night Pollination, E dorian
from mill import *
C={'e':[40,55,59,62,66],'A':[33,52,59,61,64],'D':[38,54,57,61,64],'G':[31,54,59,62,69],'b':[35,54,57,62,66],'f':[42,52,57,61,68],'a':[33,55,60,64,67],'B':[35,54,57,63,66]}
seq='eeAAGDbA'+'eDGAbfAe'+'GGDDAAbf'+'eAfGeDaB'+'abGeafBB'+'eAeADDGb'+'GAfbeDAB'+'eeGDbAAe'
N=round(R*256*60/88)
mix=np.zeros((N,2),np.float32)
assert len(seq)==64
for layer,gain in [('base',.335),('energy',.194),('reveal',.211)]:
 b=np.zeros_like(mix)
 for i,k in enumerate(seq):
  x=C[k];s,j=divmod(i,8)
  def note(sound,t,m,d,g,p=0,slide=0):
   start=(16*i+t)*60/352
   place(b,bloom(m,d) if sound=='pad' else synth(sound,m,d,slide),start,g*rng.uniform(.91,1.03),p)
  if layer=='base':
   for n in range(1,5):note('pad',-3+n*.3,x[n],3.98,.058,(n-2.5)*.36)
   note('pad',-2,x[0],3.52,.14)
   gesture=['103024','230410','402130','321014','132043','041302','420310','310000'][(j+[0,1,4,2,6,3,0,0][s])%8]
   for t,n in zip([0,3,5,8,10,14],map(int,gesture)):
    if n:
     m=x[n]+12*(n<3 or s in (2,5,6))
     note('bar',t,m,1.25,.32 if t%4==0 else .23,-.21)
     note('bar',t+3,m,.87,.066,.48)
  elif layer=='energy':
   for t in ([0,3,7,10,12] if i%2 else [0,6,8,13]):
    note('bar',t,x[0]+(12 if t%4 else 0),.65,.36,0,.088)
    note('knock',t,34,.18,.21,0,.62)
   for t in [2,5,9,14]:note('brush',t,0,.25,.066,.33*np.sin(i+t))
   note('pad',5,x[1],1.15,.092,-.36)
  else:
   for t,n in zip([0,5,9,12,14],([3,1,4,2,3] if j%2 else [1,4,2,3,4])):
    if j in [1,6] and t>5:break
    note('chime',t,x[n]+24,1.74,.185 if t<10 else .11,.47*np.cos(t))
   for n in [2,4]:note('pad',2*n,x[n]+12,2.8,.065,.4 if n==2 else -.4)
 room(b,.31);b*=gain/abs(b).max()
 save('bgm/Y2-03-bgm-'+layer,b);mix+=b
 if layer!='base':save('bgm/listen-'+layer,mix)
