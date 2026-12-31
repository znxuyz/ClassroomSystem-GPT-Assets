# Windward Pass, D minor
from mill import *
C=dict(d=[38,45,53,57,62],B=[34,46,53,58,62],g=[31,46,50,55,62],F=[41,48,53,57,60],A=[33,45,52,55,61],C=[36,43,52,55,60],a=[33,45,52,57,60],E=[39,46,51,55,62])
seq='ddBBggaA'+'ddCFBgAA'+'gCBFEdgA'+'dFBCgaBd'+'BBECddgA'+'gBdACFBA'+'dBCFdgCA'+'BBgCdaAd'
N=round(R*256*60/104)
mix=np.zeros((N,2),np.float32)
assert len(seq)==64
for layer,gain in [('base',.31),('energy',.21),('reveal',.21)]:
 b=np.zeros_like(mix)
 for i,k in enumerate(seq):
  x=C[k];s,j=divmod(i,8)
  def note(sound,t,m,d,g,p=0):
   y=timp(m,d) if sound=='T' else trem(m,d) if sound=='S' else synth('horn',m,d,-.011)
   place(b,y,(16*i+t)*60/416,g*rng.uniform(.92,1.04),p)
  if layer=='base':
   note('T',0,x[0],2.18,.22)
   for v in [1,2]:note('S',-3,x[v],3.29,.074,.33*(-1)**v)
   if j not in [3,7]:
    for t,n,d in [[(0,3,9),(11,2,4)],[(2,4,5),(8,3,7)],[(0,2,14)],[(6,3,3),(9,4,6)]][(s+j)%4]:
     note('H',t,x[n],d*.142,.09,-.21)
  elif layer=='energy':
   for t in ([0,6,9,12] if j%2==0 else [0,3,7,10,14]):
    note('T',t,x[0]+(7 if t in [6,7,14] else 0),.88,.29 if t==0 else .17)
   for t in range(0,16,4):note('S',t,x[3+(t//4+s)%2],.69,.13,.47*(-1)**(t//4))
   if j==7:
    for t in range(9,16):note('T',t,x[0]+12,.4,.013*(t-5))
  else:
   motif=[[(0,1,3),(3,2,1),(4,3,6),(12,4,4)],[(0,4,10),(10,3,3),(13,2,3)],[(0,3,4),(6,4,3),(9,3,7)],[(0,2,12)]][(j+2*(s%2))%4]
   for t,n,d in motif:
    note('H',t,x[n]+12,.143*d,.16,.18)
    note('H',t+.09,x[max(1,n-1)],.137*d,.104,-.4)
   note('S',2,x[4]+12,2.44,.059,.52)
 room(b,.29);b*=gain/abs(b).max()
 save('bgm/Y2-04-bgm-'+layer,b);mix+=b
 if layer!='base':save('bgm/listen-'+layer,mix)
