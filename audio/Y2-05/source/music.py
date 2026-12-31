# Beryl galleries, B minor
from mill import *
C=dict(b=[35,47,54,59,62,66],G=[31,47,50,55,59,66],A=[33,45,52,57,61,64],D=[38,45,54,57,62,64],e=[40,47,52,55,59,66],F=[30,42,49,58,61,64],C=[37,49,52,55,59,64],f=[42,49,52,57,61,66])
seq='bGbeDAGF'+'bAGeGDfb'+'GGDDeACF'+'bfbAGeFF'+'eGDAefbG'+'DeAGbACF'+'bbGDAeGF'+'eDAfGeFb'
N=round(R*256*60/92)
assert len(seq)==64
mix=np.zeros((N,2),np.float32)
phrase=[[(0,4),(6,2),(9,3),(14,5)],[(3,4),(5,5),(8,3)],[(0,2),(2,4),(5,3),(11,5)],[(1,4),(8,2)],[(0,3),(7,4),(10,5),(13,3)],[(0,5),(4,4),(9,3)],[(2,3),(6,4),(12,2),(15,3)],[(0,4),(5,3)]]
for layer,gain in [('base',.31),('energy',.19),('reveal',.204)]:
 b=np.zeros_like(mix)
 for i,k in enumerate(seq):
  x=C[k];s,j=divmod(i,8)
  def play(k,t,m,d,g,p=0):
   place(b,prism(k,m,d) if k in ('bow','cel','metal') else synth(k,m,d), (i*16+t)*60/368,g,p)
  if layer=='base':
   play('bow',-3,x[0],3.8,.151,-.09)
   play('bow',0,x[2],2.68,.064,.26)
   for t,n in phrase[(j+[0,3,5,1,6,4,2,0][s])%8]:
    m=x[n]+12
    play('cel',t,m,1.95,.27 if t<8 else .18,-.22)
    play('cel',t+4,m,1.24,.046,.54)
   if j%4==0:play('metal',12,x[5]+24,2.2,.07,.46)
  elif layer=='energy':
   for t in [0,3,6,10,13] if j<7 else [0,2,4,7,10,11,14]:
    play('pluck',t,x[0]+(12 if t%2 else 0),.63,.46)
    play('knock',t,68 if t%2 else 47,.148,.165,.35*(-1)**t)
   for t in (5,11):play('metal',t,x[1]+12,.48,.113,-.47)
  else:
   for t,n in enumerate(([2,3,4,5,4,3] if (j+s)%2 else [3,5,4,3,2,4])):
    play('metal',t*2+j%3,x[n]+24,1.36,.16-.012*t,-.53+t*.19)
   for n in [3,4]:play('bow',n,x[n]+(12 if j>3 else 0),2.36,.082,.3*(-1)**n)
 room(b,.35);b*=gain/abs(b).max()
 save('bgm/Y2-05-bgm-'+layer,b);mix+=b
 if layer!='base':save('bgm/listen-'+layer,mix)
