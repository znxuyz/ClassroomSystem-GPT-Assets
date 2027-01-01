from mill import *
N=round(256*60*R/76);mix=np.zeros((N,2))
C=dict(D=[38,45,54,57,62,64],A=[33,45,52,57,61,64],b=[35,47,54,59,62,66],G=[31,43,50,55,59,62],e=[40,47,52,55,59,66],f=[42,49,54,57,61,64])
for layer,gain in zip(['base','energy','reveal'],[.34,.17,.21]):
 b=np.zeros((N,2))
 for s,seq in enumerate(['DDbGGDeA','bfGDeGAA','GAbfeGDA','DAGGbeAD','bbGDeefA','GDbAeeGA','bfGGDAeA','DDeGbGAD']):
  for j,c in enumerate(seq):
   x=C[c]
   def hit(k,t,m,d,g,pan=0):place(b,frost(k,m,d),(s*64+j*8+t)*N/R/512,g,pan)
   if layer=='base':
    hit('piano',0,x[0],2.95,.37,-.17)
    for i in [2,3,4]:hit('pad',-.94,x[i],4.68,.118,(i-3)*.57)
    for i,t in enumerate([[1,4,7],[2,5],[0,3,4,6],[1]][j%4]):
     hit('piano',t,x[[3,5,4,2][(s+i)%4]]+12,2.6,.22+.045*np.cos(j),.23)
   elif layer=='energy':
    for i,t in enumerate([0,3,4,6] if j%2 else [0,2,5,7]):hit('pulse',t,x[[0,2,1,3][i]],1.28,.35-.034*i,.24*(-1)**i)
    hit('voice',-.41,x[5],3.87,.22,.39)
   else:
    for i in [2,4]:hit('voice',-.82,x[i]+12,4.46,.21,(i-3)*.38)
    for i,t in enumerate([[0,3,6],[1,5],[2,4,5,7],[0,4]][(s+j)%4]):
     hit('piano',t,x[[4,3,5,2][i]]+24,2.28,.27,-.29)
     hit('ice',t+.05,x[[4,3,5,2][i]]+12,1.62,.096,.37)
 room(b,.54);b*=gain/abs(b).max();mix+=b
 save('bgm/Y2-12-bgm-'+layer,b)
 if layer!='base':save('bgm/listen-'+layer,mix)
