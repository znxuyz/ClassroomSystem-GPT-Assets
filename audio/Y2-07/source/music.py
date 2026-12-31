from mill import *
N=round(R*256*60/124)
mix=np.zeros((N,2))
for layer,gain in zip(['base','energy','reveal'],[.35,.21,.19]):
 b=np.zeros_like(mix)
 for bar in range(64):
  j=bar%8;s=bar//8
  r=[[40,43,45,48,40,38,43,45],[48,47,43,38,45,48,38,38],[40,40,45,43,48,45,38,47]][[0,0,1,2,0,1,2,0][s]][j]
  def play(k,t,m,d,g,pan=0):place(b,skate(k,m,d),(16*bar+t+.105*(t%2))*N/R/1024,g,pan)
  if layer=='base':
   for t in [0,6,10] if j%2==0 else [0,3,9,14]:play('kick',t,32,.41,.79)
   for t in [4,12]:play('snap',t,55,.31,.61,.1)
   for t in range(0,16,2):play('hat',t,0,.085 if t!=14 else .23,.19 if t%4 else .12,-.33)
   for t in [0,6,9,14]:play('bass',t,r-12+(7 if t==14 else 0),.46,.45)
   if s!=3 or j>=4:
    for t,n in zip([0,3,6,8,11,14] if j%2==0 else [1,4,7,10,12,15],[[0,7,12,7,10,7],[12,7,0,0,7,10],[0,0,7,14,12,7]][(s+j)%3]):
     play('g',t,r+n,.35 if t%2 else .21,.33,-.32)
  elif layer=='energy':
   for t in [2,7,11,15]:play('kick',t,39,.19,.64)
   for t in [1,3,5,7,11,13,15]:play('hat',t,0,.084,.27,.38)
   for t in [3,7,10,14]:
    for n in [0,7]:play('g',t,r+n,.16,.38,.5)
   if j in [3,7]:
    for t in [12,13,14,15,15.5]:play('snap',t,52+t,.15,.48)
  else:
   for t in [0,6,11]:
    for i,n in enumerate([12,15 if r in [40,45,47] else 16,19]):play('g',t+i*.08,r+n,.59,.23,.39*(i-1))
   for i,n in enumerate([76,79,83,81] if j%2 else [71,74,76,79]):play('ping',7+2*i,n,.36,.22,.23)
   if j%4==0:play('hat',0,0,1.6,.38,-.35)
 room(b,.19);b*=gain/abs(b).max();mix+=b
 save('bgm/Y2-07-bgm-'+layer,b)
 if layer!='base':save('bgm/listen-'+layer,mix)
