"""Dawn on the Glazing Bench | original 64 bars D major, 96 bpm."""
import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp
from pathlib import Path
R=48000
rng=np.random.default_rng(916)
pi=np.pi
def time(s):return np.arange(round(s*R))/R
def noise(t,f,band='lowpass'):return sig.sosfilt(sig.butter(2,f,band,fs=R,output='sos'),rng.normal(size=len(t)))
def voice(k,m,sec):
 t=time(sec); f=440*2**((m-69)/12)*rng.uniform(.999,1.001)
 p=2*pi*f*t
 if k in ['wood','bell','clay']:
  ratios={'wood':[1,3.94,9.21,13.2],'bell':[1,2.01,2.74,5.37],'clay':[1,1.51,2.28,4.13]}[k]
  a=sum(v*np.sin(p*j)*np.exp(-t*(4+i*3)/sec) for i,(j,v) in enumerate(zip(ratios,[1,.31,.14,.065])) if f*j<19500)
  a+=noise(t,4400)*.31*np.exp(-190*t)
 elif k=='bow':
  a=sum(np.sin(p*d+.32*np.sin(2*pi*(4.1+d)*t+d*53)*t)*np.exp(-.8*(d-1))/d for d in [1,.996,1.004,2,2.005,3,4,5])*.28
  a*=np.sin(pi*t/sec)**1.3
 elif k=='pluck':
  a=sum(np.sin(p*j*(1+j*j*.00009)+.1*j)*np.sin(.71*j)/j*np.exp(-t*(3+j*.6)/sec) for j in range(1,13) if j*f<19000)
  a+=noise(t,2300)*.33*np.exp(-110*t)
 elif k=='brush':a=noise(t,[4200,11700],'bandpass')*np.exp(-t*7/sec)
 elif k=='tap':a=(np.sin(2*pi*(103*t-1.2*np.exp(-55*t)))+.28*noise(t,3000))*np.exp(-t*6/sec)
 return a*np.minimum(1,t/.002)*np.minimum(1,(sec-t)/.018)
def place(buf,a,start,g,pan):
 i=round(start*R)%len(buf);n=min(len(a),len(buf)-i)
 a=a[:,None]*g*np.sqrt([.5-pan*.5,.5+pan*.5])
 buf[i:i+n]+=a[:n]
 if n<len(a):buf[:len(a)-n]+=a[n:]
def save(name,a):
 p=Path('../'+name+'.wav')
 assert np.max(abs(a))<.8
 wav.write(p,R,np.rint(a*32767).astype('int16'))
 sp.run(['ffmpeg','-loglevel','error','-y','-i',str(p),'-c:a','libvorbis','-q:a','7',str(p.with_suffix('.ogg'))],check=True)
ch={'D':[38,57,62,66,69],'G':[43,59,62,66,71],'A':[45,57,61,64,71],'b':[35,57,62,66,71],'e':[40,55,59,62,66],'f':[42,57,61,64,69],'s':[45,57,62,64,69],'C':[37,57,61,64,69]}
changes='DCbfGesA'+'DGbfGeAD'+'ebGfGesA'+'DCbGfesA'+'GfebeGsA'+'bGDAbeGA'+'DGbfGeAD'+'GfbeGsAD'
# Eight gestures, answered across 8-bar sections. Notes are MIDI numbers.
motifs=[
[(0,78),(.75,81),(1.5,83),(2,81),(3.5,76)],
[(.5,73),(1,76),(2.5,81),(3,73)],
[(0,74),(1,78),(1.5,76),(2.5,74)],
[(0,73),(2,69),(2.75,73),(3,76)],
[(0,71),(.5,74),(1.5,81),(2,79),(3,78)],
[(.5,76),(1.5,71),(2,74),(3.5,79)],
[(0,76),(1,81),(1.75,83),(2.5,85)],
[(0,86),(1,81),(2,78)]]
def bgm():
 assert len(changes)==64
 mix=np.zeros((R*160,2),np.float32)
 for layer in ['base','energy','reveal']:
  b=np.zeros_like(mix)
  for i,key in enumerate(changes):
   chord=ch[key];s,j=divmod(i,8)
   def play(k,beat,m,dur,g,pan=0):
    start=(4*i+beat)*.625+(rng.uniform(-.009,.009) if beat else 0)
    place(b,voice(k,m,dur),start,g*rng.uniform(.91,1.06),pan)
   if layer=='base':
    play('pluck',0,chord[0],1.7,.41,-.08)
    if j!=7:play('pluck',2.5 if i%2 else 2,chord[1]-12,1,.23,.1)
    for n,beat in enumerate([.5,1.52,2.03,3.52] if i%3 else [.51,1.02,2.52]):
     play('pluck',beat,chord[1+(n+s)%4],.76,.15,(-1)**n*.47)
    if s!=4 and not(j==7 and s in [0,2,5]):
     for beat,m in motifs[(j+[0,0,4,2,5,6,0,4][s])%8]:
      if s in [2,3,5,7]:m=min([x+o for x in chord[1:] for o in (0,12,24)],key=lambda x:abs(m-x))
      if s==1 and beat>2:m-=12
      play('wood',beat,m,.92,.16 if beat%1 else .21,-.2)
    for n in chord[1:4]:play('bow',0,n,2.84,.07,.29)
   elif layer=='energy':
    for beat in ([0,1.53,2.5,3.53] if i%2 else [0,.77,2,2.78]):
     play('tap',beat,0,.29,.18 if beat%1 else .25)
    for n in range(8):
     if (n+j)%5:play('brush',n*.5+.028*(n%2),0,.19,.045 if n%2 else .024,.46)
    for n,beat in enumerate([.51,1.26,2.52,3.28] if j<7 else [1,1.5,2.5,2.75,3]):
     play('wood',beat,chord[1+n%3],.33,.14,.33)
    play('pluck',1,chord[0]+12,.43,.22)
   else:
    for h,n in enumerate(chord[1:]):play('bow',h*.045,n+12,2.7,.105,(-1)**h*.6)
    for h,beat in enumerate([[0,1.51,2,3.52],[.51,1,2.52],[0,2.51,3,3.52],[0,1.5]][j%4]):
     m=chord[1+([2,3,1,0] if s%2 else [1,0,3,2])[h]]+12
     play('bell' if h==0 else 'wood',beat,m+12 if h==0 else m,1.9 if h==0 else .68,.106,.24)
    if j in [3,7]:
     for h in range(4):play('pluck',2.5+h*.25,chord[h+1]+12,.66,.13,-.4+h*.23)
  # Stereo room response, wrap convolution tails into the next cycle.
  for c in range(2):
   t=time(1.62);ir=noise(t,6100)*np.exp(-4.5*t);ir[:1100]=0;ir*=.21/np.linalg.norm(ir)
   wet=sig.oaconvolve(b[:,c],ir)
   b[:,c]+=wet[:len(b)];b[:len(wet)-len(b),c]+=wet[len(b):]
  b*={'base':.36,'energy':.24,'reveal':.17}[layer]/np.abs(b).max()
  save('bgm/Y2-01-bgm-'+layer,b)
  mix+=b
  if layer!='base':save('bgm/listen-'+layer,mix)
if __name__=='__main__':bgm()
