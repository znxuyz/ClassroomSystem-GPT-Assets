# Clementine Assembly Line, Bb major, 108 BPM
from mill import *
C={'B':[34,50,53,58,62],'F':[41,48,51,57,60],'g':[43,50,55,58,62],'E':[39,51,55,58,63],'c':[36,51,55,60,62],'D':[38,48,54,57,62],'A':[45,51,55,60,63],'f':[41,48,53,58,62]}
seq='BBEFgEcF'+'BgcFBFBB'+'gDgDcEFf'+'EBcFgDEF'+'cFADEgFF'+'gEBDcEfF'+'BEgFcFBF'+'EBgDcFFB'
N=round(48000*256*60/108)
mix=np.zeros((N,2),np.float32)
# Hand-scored onset, chord voice, length in sixteenths
gestures=[
 [(0,1,3),(3,2,1),(4,3,2),(7,4,1),(10,2,3)],
 [(2,3,2),(5,4,2),(8,3,1),(9,2,1),(12,1,2)],
 [(0,2,5),(7,1,1),(8,2,2),(11,3,2),(14,4,1)],
 [(1,4,1),(4,3,2),(7,2,2),(12,1,3)],
 [(0,4,2),(3,4,1),(6,3,2),(8,1,3),(13,2,2)],
 [(0,1,1),(2,2,1),(5,3,1),(7,4,2),(11,2,3)],
 [(0,3,4),(6,2,1),(9,1,5)],
 [(0,1,2),(3,2,1),(6,3,1),(8,4,4)]]
assert len(seq)==64
for layer,gain in [('base',.33),('energy',.19),('reveal',.205)]:
 b=np.zeros_like(mix)
 for i,k in enumerate(seq):
  x=C[k];s,j=divmod(i,8)
  def note(sound,t,m,d,g,p=0,slide=0):
   start=(16*i+t+.065*(t%2))*60/(108*4)
   place(b,synth(sound,m,d,slide),start,g*rng.uniform(.91,1.03),p)
  if layer=='base':
   for t in ([0,6,10] if i%2==0 else [0,8]):
    note('pluck',t,x[0]+(7 if t==6 else 0),.63,.5)
   for t in ([4,12] if j!=7 else [4]):
    for v in [1,2,3]:note('pluck',t+.038*v,x[v]+12,.43,.15,v*.28-.62)
   for t,n,d in gestures[(j+[0,2,4,0,5,3,0,6][s])%8]:
    if j==7 and t>8:continue
    if s in (1,4) and j%2:note('bar',t,x[n]+24,.39,.21,.33)
    else:note('reed',t,x[n]+(12 if s==3 and n<3 else 0),d*.128,.17,-.23,-.033 if d>2 else -.006)
  elif layer=='energy':
   for t in [0,7,10] if j%2==0 else [0,6,8,11]:
    note('knock',t,38,.2,.46,0,1.45)
   for t in range(0,16,2):
    note('brush',t,0,.14,.085 if t%4 else .04,.47)
   for t in ([3,4,9,12,14] if j<7 else [2,5,8,10,12,13,14,15]):
    note('knock',t,76 if t%3 else 68,.12,.14,-.54 if t%2 else .29)
   for t in [4,12]:note('spring',t,x[1]+12,.28,.076,.18,-.21)
  else:
   for t,n in enumerate([2,4,3,1] if j%2 else [1,2,3,4]):
    note('bar',t*3+1,x[n]+24,.53,.21,-.4+.27*t)
   for t in ([0,6,12] if j%2 else [2,10]):
    for n in [1,3]:note('horn',t,x[n]+12,.31 if t!=12 else .44,.115,.18*n,-.022)
   if j in (3,7):note('chime',8,x[4]+24,1.45,.18,-.41)
 room(b,.15);b*=gain/abs(b).max()
 save('bgm/Y2-02-bgm-'+layer,b);mix+=b
 if layer!='base':save('bgm/listen-'+layer,mix)
