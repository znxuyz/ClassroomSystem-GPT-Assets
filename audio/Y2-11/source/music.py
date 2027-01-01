from mill import *
N=7372800;mix=np.zeros((N,2))
C=dict(G=[43,50,59,62,67,69],D=[38,45,57,62,66,69],e=[40,47,59,64,67,71],a=[45,52,60,64,69,72],B=[47,54,59,63,66,69],C=[48,55,60,64,67,71],b=[47,54,59,62,66,69])
for layer,gain in zip(['base','energy','reveal'],[.33,.2,.21]):
 b=np.zeros((N,2))
 for s,phrase in enumerate(['GGeDCGaD','GbCGaDDG','eBeCaGeD','CGbaCaDG','GDeCGCaD','bCeBaCGD','eCGeCaDD','GCaDGCDG']):
  for j,c in enumerate(phrase):
   x=C[c]
   def play(k,t,m,d,g,p=0):place(b,toy(k,m,d),.15*(128*s+16*j+t),g,p)
   if layer=='base':
    for t in [0,8]:play('drum',t,44 if not t else 52,.46,.27)
    for i,t in enumerate([0,6,8,12]):play('block',t,x[i%2]+12,.29,.39,-.28)
    phraseNotes=[[2,4,3,2,5],[4,3,5,4],[3,2,4,5,4],[4,3,2]][(j+s)%4]
    for i,n in enumerate(phraseNotes):
     t=[[0,3,6,8,12],[2,4,7,10],[0,2,4,10,14],[0,6,8]][(j+s)%4][i]
     play('comb',t,x[n]+12,.98,.42-.035*i,.28)
    if j%2:play('bar',12,x[2]+12,1.26,.19,-.32)
   elif layer=='energy':
    for i,t in enumerate([0,1,3,4,6,8,9,11,12,14,15]):play('ratchet',t,70+i%3,.12,.35,.37*(-1)**i)
    for t in ([2,6,10,12,13,14,15] if j==7 else [2,7,10,14]):play('drum',t,57,.26,.33)
    for i,t in enumerate([0,5,8]):play('block',t,x[i]+19,.22,.39,.24)
   else:
    for i in range(3):play('string',0,x[i+1],2.48,.17,.4*(i-1))
    for i,t in enumerate([0,4,6,12] if j%2 else [2,8,10]):
     play('comb',t,x[[3,2,4,3][i]]+24,1.1,.21,-.31)
     play('bar',t,x[[3,2,4,3][i]],1.31,.26,.33)
 room(b,.29);b*=gain/abs(b).max();mix+=b
 save('bgm/Y2-11-bgm-'+layer,b)
 if layer!='base':save('bgm/listen-'+layer,mix)
