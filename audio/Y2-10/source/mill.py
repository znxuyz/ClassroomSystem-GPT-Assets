import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp
from pathlib import Path
R=48000
rng=np.random.default_rng(10291)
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
def party(k,m,d):
 t=time(d);f=440*2**((m-69)/12);p=2*pi*f*t
 if k=='reed':
  p+=.09*np.sin(32*t)
  a=sum(np.sin(h*p)*(.32+np.exp(-((h*f-490)/244)**2))/h**.54 for h in range(1,12))*(1-np.exp(-105*t))*np.exp(-1.8*t)
 elif k=='quill':
  a=sum(np.sin(h*p*(1+.00001*h*h))*np.sin(.69*h)*np.exp(-(4+h)*t)/h**.74 for h in range(1,16) if h*f<19500)
  a+=.14*noise(t,5600)*np.exp(-165*t)
 elif k=='pearl':a=(np.sin(p)+.35*np.sin(2.63*p)*np.exp(-11*t))*np.exp(-6*t)
 elif k=='brush':a=noise(t,[4000,11500],'bandpass')*np.exp(-21*t)
 elif k=='shell':a=(np.sin(p)+.6*np.sin(p*1.61)+noise(t,1700))*np.exp(-25*t)
 else:a=np.sin(2*pi*61*t+5*(1-np.exp(-64*t)))*np.exp(-11*t)
 return a*np.minimum(1,t*1250)*np.minimum(1,(d-t)*40)
