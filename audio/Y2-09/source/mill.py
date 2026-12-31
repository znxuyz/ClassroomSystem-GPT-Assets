import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp
from pathlib import Path
R=48000
rng=np.random.default_rng(9025)
pi=np.pi
def time(s):return np.arange(round(s*R))/R
def noise(t,f,band='lowpass'):return sig.sosfilt(sig.butter(2,f,band,fs=R,output='sos'),rng.normal(size=len(t)))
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
def room(b,g):
 for c in range(2):
  t=time(.72);ir=noise(t,5800)*np.exp(-8*t);ir[:830]=0;ir*=g/np.linalg.norm(ir)
  wet=sig.oaconvolve(b[:,c],ir)
  b[:,c]+=wet[:len(b)]
  if len(b)>R*10:b[:len(wet)-len(b),c]+=wet[len(b):]
 return b
from functools import lru_cache
@lru_cache(maxsize=120)
def ruins(k,m,d):
 t=time(d);f=440*2**((m-69)/12);p=2*pi*t*f
 if k in ('choir','horn'):
  form=[(730,99,1),(1110,125,.68),(2460,155,.25)] if k=='choir' else [(420,202,1),(1060,385,.67),(1870,470,.23)]
  p+=.11*np.sin(31*t)+.08*np.sin(28*t)+1.1*np.exp(-13*t)
  a=np.zeros_like(t)
  for j in range(1,min(36,int(3900/f))):
   wt=.16/j+sum(g*np.exp(-((j*f-c)/w)**2) for c,w,g in form)*j**(-.39)
   a+=wt*np.sin(j*p+.3*j)
  if k=='choir':
   a=sig.sosfilt(sig.butter(2,3100,fs=R,output='sos'),a+.058*noise(t,4600))
   a=.49*a+.26*np.interp(t*1.004,t,a)+.25*np.interp(t*.996,t,a)
  else:a=np.tanh(a*1.35)
  return a*np.sin(pi*t/d)**(.91 if k=='choir' else .51)*np.minimum(1,(d-t)*24)
 if k=='bell':
  a=sum(np.sin(p*n)*np.exp(-t*(5+n)/d)/n**.79 for n in [1,1.018,2.71,4.63,6.3,8.29])
 elif k=='stone':
  a=(np.sin(p)+.65*np.sin(p*3.83)+noise(t,7900))*np.exp(-t*8/d)
 else:
  p+=5.1*(1-np.exp(-34*t))
  a=(np.sin(p)+.33*np.sin(p*1.52)+.28*np.sin(p*2.08))*np.exp(-5.9*t/d)+noise(t,3000)*np.exp(-84*t)*.62
 return a*np.minimum(1,t*720)*np.minimum(1,(d-t)*48)
