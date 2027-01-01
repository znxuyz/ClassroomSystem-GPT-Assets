import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp
from pathlib import Path
R=48000
rng=np.random.default_rng(12813)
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
@lru_cache(maxsize=144)
def frost(k,m,d):
 t=time(d);f=440*2**((m-69)/12);p=2*pi*f*t
 if k=='piano':
  a=sum(np.sin(h*p*(1+.000094*h*h))*np.exp(-(1.07+.38*h)*t)/h**1.42 for h in range(1,9))
  a+=.25*np.sin(1.0014*p)*np.exp(-1.6*t)+noise(t,950)*.55*np.exp(-95*t)
 elif k=='ice':a=(np.sin(p)+.28*np.sin(p*2.57)*np.exp(-3*t)+.16*np.sin(p*4.02)*np.exp(-13*t))*np.exp(-3.7*t)
 elif k=='snap':a=(noise(t,[2700,12500],'bandpass')+.23*np.sin(3*p))*np.exp(-51*t)
 elif k=='pulse':a=np.sin(p+.2*np.sin(7*t))*np.exp(-3*t)*(1-np.exp(-55*t))
 else:
  p+=.16*np.sin(28*t+.12*m)
  a=sum(np.sin(p*j)*(1/j**1.6 if k=='pad' else (.21+np.exp(-((j*f-590)/230)**2)+.39*np.exp(-((j*f-1120)/200)**2))/j**.76) for j in range(1,10))
  a=(a+.33*np.sin(.996*p)+.21*np.sin(1.007*p))*np.sin(pi*t/d)**1.32
 return a*np.minimum(1,t*850)*np.minimum(1,(d-t)*12)
