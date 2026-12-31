from mill import *
N=round(R*256*60/108)
mix=np.zeros((N,2))
scale=[50,52,54,57,59,62,64,66,69,71,74,76,78,81]
phrases=[[5,7,8,6,5],[3,4,6,5,3],[4,7,9,8,6],[8,7,5,4,3],[7,6,5,8,10],[9,8,6,4,5],[6,8,9,11,8],[7,6,4,3,5]]
for layer,gain in zip(['base','energy','reveal'],[.345,.25,.21]):
 b=np.zeros_like(mix)
 for bar in range(64):
  j=bar%8;s=bar//8;r=[0,3,4,3,0,4,1,0][(j+2*(s%2))%8]
  line=phrases[(j+[0,2,4,1,3,6,4,0][s])%8]
  def hit(k,t,m,d,g,pan=0):place(b,dojo(k,m,d),(bar*16+t)*N/R/1024,g,pan)
  if layer=='base':
   for t in ([0,6,12] if j%2 else [0,10]):hit('gu',t,35+t%4,.94,.68 if t==0 else .39)
   for i,t in enumerate([0,3,4,8,11,14]):
    hit('pa',t,scale[[r,r+3,r+5,r+2,r+5,r+3][i]],.83,.54,-.36)
   if j not in [3,7] or s in [3,6]:
    for t,m,u in zip([0,3,4,9,12],line,[2.9,1,4.7,2.8,3.85]):hit('di',t,scale[m]+(12 if s in [2,5] else 0),u*.139,.205,.21)
   else:
    for i in range(10):hit('pa',6+i*.62,scale[line[-1]+3],.49,.32-i*.017,.33)
  elif layer=='energy':
   for t in ([2,5,6,9,12,14,15] if j%4==3 else [3,6,8,11,14]):
    hit('gu',t,44 if t%2 else 39,.49,.41,.2*(-1)**t)
    hit('pa',t,scale[r+5+t%3],.46,.47,.43)
   for t in [4,12]:hit('knock',t,74,.13,.33,-.56)
  else:
   for i,t in enumerate([0,2,3,6] if j%2==0 else [7,9,10,12]):
    hit('di',t,scale[line[3-i]+2],.23 if i!=3 else .79,.19,-.3)
   hit('bell',0,scale[r+5],2.64,.22,.4)
 room(b,.29);b*=gain/abs(b).max();mix+=b
 save('bgm/Y2-06-bgm-'+layer,b)
 if layer!='base':save('bgm/listen-'+layer,mix)
