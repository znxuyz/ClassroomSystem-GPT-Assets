from mill import *
N=round(R*256*60/82);mix=np.zeros((N,2))
C=dict(d=[38,45,50,53,57,62],B=[34,41,46,53,58,62],F=[41,48,53,57,60,65],C=[36,43,48,52,55,60],g=[31,38,46,50,55,62],a=[33,40,45,52,57,60])
seq=['ddBFgCdC','dFBBCagd','gBdFCagC','BdFCgCBd','ddggaaBC','BBFdgaCC','gCdBaBFC','dBCgBCdd']
for layer,gain in zip(['base','energy','reveal'],[.33,.22,.18]):
 b=np.zeros((N,2))
 for bar in range(64):
  j=bar%8;s=bar//8;x=C[seq[s][j]]
  def play(k,t,m,d,g,pan=0):place(b,ruins(k,m,d),(16*bar+t)*N/R/1024,g,pan)
  foridx=[0,6,12] if j%2==0 else [0,4,7,10,14]
  if layer=='base':
   for t in foridx:play('drum',t,29 if not t else 36+t%5,1.14,.84 if not t else .49)
   for t in [3,11]:play('stone',t,63,.19,.19,-.4)
   for i in [1,2,3]:play('choir',i*.14,x[i],3.36,.32,.37*(i-2))
   if j%4!=3:
    for i,t in enumerate([[0,10],[2,6,12],[0],[4]][j%4]):play('horn',t,x[[0,1,2,3][(i+s+j)%4]],1.68 if i==0 else .83,.29,-.15)
   else:play('bell',9,x[3]+12,2.4,.19,.5)
  elif layer=='energy':
   for i,t in enumerate([2,5,8,9,13,15] if j!=7 else [1,3,5,7,9,11,12,13,14,15]):
    play('drum',t,39+i,.47,.44+.034*i,.35*(-1)**i)
   for i,t in enumerate([0,6,11]):play('horn',t,x[i],.92,.26,.38)
  else:
   for i in [3,4,5]:play('choir',i-3,x[i],2.93,.43,.42*(i-4))
   for i,t in enumerate([0,3,9] if j%2==0 else [4,10,12]):play('bell',t,x[[4,5,3][i]]+12,1.88,.31,.48*(1-i))
 room(b,.48);b*=gain/abs(b).max();mix+=b
 save('bgm/Y2-09-bgm-'+layer,b)
 if layer!='base':save('bgm/listen-'+layer,mix)
