from mill import *
N=round(R*256*60/110);mix=np.zeros((N,2))
ch=dict(a=[45,52,60,64,69,71],E=[40,47,59,62,68,71],F=[41,48,60,65,69,72],d=[38,45,57,62,65,69],C=[48,55,60,64,67,72],G=[43,50,59,62,67,69])
for layer,gain in zip(['base','energy','reveal'],[.34,.23,.19]):
 b=np.zeros((N,2))
 for s,phrase in enumerate(['aaFdEaEE','aCGCFdEa','dGaFdGCE','aaCdFEEa','FCEadGCE','dGaadFEE','aECGFdEa','aFdEaEdE']):
  for j,c in enumerate(phrase):
   x=ch[c]
   def play(k,t,m,d,g,p=0):place(b,party(k,m,d),(s*96+j*12+t)*N/R/768,g,p)
   if layer=='base':
    for i,t in enumerate([0,5,6,9] if j%2 else [0,3,6,11]):
     play('reed',t,x[[0,1,0,2][i]],.16 if t%3 else .37,.65 if i%2==0 else .39,-.13)
    for t in [3,9]:
     for i in (2,3,4):play('quill',t+.04*(i-2),x[i],.42,.29,.24)
    for i,t in enumerate([[2,3,8,9],[0,2,5],[0,5,6,8,11],[3,6]][(j+s)%4]):
     play('quill',t,x[2+(i+[1,3,0,2][s%4]+j)%4]+12,.45,.44,-.32)
    for t in (0,6):play('kick',t,0,.38,.25)
    for t in (3,8,9):play('brush',t,0,.21,.15,.48)
   elif layer=='energy':
    for i,t in enumerate([0,2,3,5,6,8,9,10,11] if j%4==3 else [0,2,5,6,9,11]):
     play('brush' if t%3 else 'shell',t,57+i,.18,.31,.39*(-1)**i)
    for t in (0,5,6):play('kick',t,0,.38,.45)
    for t in [2,8]:play('quill',t,x[1]+12,.25,.54,.43)
   else:
    for i,t in enumerate([[0,2,3,6],[3,5,6,8,9],[0,5,6],[2,3,5,6,9]][j%4]):
     m=x[2+[0,2,1,3,2][i]]+12
     play('pearl',t,m,.66,.32,.27*(-1)**i)
     play('reed',t,m-24,.15 if t%3 else .29,.34,.22)
 room(b,.22);b*=gain/abs(b).max();mix+=b
 save('bgm/Y2-10-bgm-'+layer,b)
 if layer!='base':save('bgm/listen-'+layer,mix)
