from mill import *
N=round(R*256*60/112)
mix=np.zeros((N,2))
tones=[53,55,57,60,62,65,67,69,72,74,77,79,81,84]
motifs=[[3,6,5,4,3,1],[5,3,4,6,7,5],[4,3,1,0,3,4],[6,7,8,7,4,6],[7,6,4,3,4,5],[8,5,6,3,5,4],[4,5,1,3,6,7],[6,4,3,1,3,0]]
for layer,gain in zip(['base','energy','reveal'],[.337,.204,.198]):
 b=np.zeros_like(mix)
 for bar in range(64):
  j=bar%8;s=bar//8;r=[0,4,1,3,0,1,4,3][(j+[0,0,3,4,0,2,4,0][s])%8]
  def play(k,t,m,d,g,pan=0):place(b,stall(k,m,d),(16*bar+t)*N/R/1024,g,pan)
  if layer=='base':
   for t in [0,4,8,12]:play('drum',t,33,.42,.72 if not t else .55)
   for t in [2,5,7,10,14]:play('block',t,74+t%5,.117,.23,.42)
   for t in [2,6,10,14]:play('bass',t,tones[r]-12,.256,.48)
   for i in [0,3,6]:play('pad',i*.14,tones[r+i],2.23,.128,-.4+i*.11)
   if s!=3 or j%2:
    for t,n in zip(([0,2,5,8,11,14] if j%2==0 else [1,3,6,7,10,12]),motifs[(j+s*2)%8]):
     play('neon',t,tones[n]+(12 if s in [1,4,5] else 0),.73,.32,-.26)
   if j in (0,4):play('gong',0,68,1.12,.154,.54)
  elif layer=='energy':
   for t in ([0,3,4,7,9,11,14,15] if j%4==3 else [0,3,6,9,11,14]):
    play('drum',t,51+t%7,.31,.54,.28*(-1)**t)
    if t%2:play('bass',t,tones[r+3]-12,.125,.42)
   for t in [2,6,10,14]:play('tin',t,78,.22,.29,-.32)
  else:
   for t,n in enumerate([0,3,5,6,8,6,5,3] if j%2==0 else [5,3,0,5,3,6,8,5]):
    play('neon',2*t+.5,tones[r+n]+12,.52,.35,.53*np.sin(t))
   for t in [0,7,12]:play('gong',t,tones[r+5],.63,.24,.18)
 room(b,.28);b*=gain/abs(b).max();mix+=b
 save('bgm/Y2-08-bgm-'+layer,b)
 if layer!='base':save('bgm/listen-'+layer,mix)
