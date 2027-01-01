import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp
from pathlib import Path
R=48000
rng=np.random.default_rng(11773)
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
def toy(k,m,d):
 t=time(d);f=440*2**((m-69)/12);p=2*pi*f*t
 if k=='comb':
  a=(np.sin(p)+.35*np.sin(2.001*p)*np.exp(-7*t)+.26*np.sin(5.19*p)*np.exp(-17*t))*np.exp(-4.1*t)+noise(t,7500)*.16*np.exp(-133*t)
 elif k=='bar':a=(np.sin(p)+.38*np.sin(p*2.76)*np.exp(-5*t)+.16*np.sin(p*5.4)*np.exp(-11*t))*np.exp(-2.8*t)
 elif k=='string':
  p+=.13*np.sin(30*t)
  a=sum(np.sin(h*p)/h**1.4 for h in range(1,10))*(1-np.exp(-6*t))*np.minimum(1,4*(d-t))
 elif k=='ratchet':a=(noise(t,[2100,7500],'bandpass')+np.sin(4.5*p)*.45)*np.exp(-100*t)
 elif k=='block':a=(np.sin(p)+.54*np.sin(2.2*p)+noise(t,4600)*.54)*np.exp(-28*t)
 else:a=(np.sin(p+3*(1-np.exp(-68*t)))+.26*np.sin(1.49*p)+noise(t,3100)*.58)*np.exp(-13*t)
 return a*np.minimum(1,t*1600)*np.minimum(1,(d-t)*34)
