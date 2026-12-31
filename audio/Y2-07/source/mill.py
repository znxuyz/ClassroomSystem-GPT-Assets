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
def skate(k,m,d):
 t=time(d);p=2*pi*440*2**((m-69)/12)*t
 if k=='g':
  a=sum(np.sin(j*p*(1+.00004*j*j)+.1*j)*np.sin(.68*j)*np.exp(-t*(1+j*.3)/d)/j**.83 for j in range(1,10))
  a=sig.sosfilt(sig.butter(3,[105,4800],fs=R,btype='bandpass',output='sos'),np.tanh(3*a+.17*noise(t,6000)*np.exp(-90*t)))*np.exp(-1.4*t/d)
 elif k=='bass':a=np.tanh(1.6*np.sin(p)+.29*np.sin(2*p))*np.exp(-2*t/d)
 elif k=='kick':a=(np.sin(p+8*(1-np.exp(-46*t)))+.37*noise(t,4900)*np.exp(-164*t))*np.exp(-6*t/d)
 elif k=='snap':a=(noise(t,[920,10500],'bandpass')+.52*np.sin(p)*np.exp(-23*t))*np.exp(-6*t/d)
 elif k=='hat':a=noise(t,[5700,14800],'bandpass')*np.exp(-7*t/d)
 elif k=='wood':a=(np.sin(p)+.7*np.sin(2.73*p)+noise(t,7600))*np.exp(-45*t)
 else:a=(np.sin(p)+.23*np.sin(3*p))*np.exp(-4*t/d)
 return a*np.minimum(1,t*1600)*np.minimum(1,(d-t)*68)
