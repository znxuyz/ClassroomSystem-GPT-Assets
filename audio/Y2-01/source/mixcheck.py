from score import *
b=Path('../bgm')
mix=sum(wav.read(b/f'Y2-01-bgm-{n}.wav')[1].astype(float)/32768 for n in ('base','energy','reveal'))
ref=wav.read(b/'listen-reveal.wav')[1]/32768
print('mix deviation in 16-bit steps',np.max(abs(mix-ref))*32768)
assert abs(mix-ref).max()<=2/32768
for p in sorted(Path('../sfx').glob('Y*.wav')):
 r,a=wav.read(p)
 x=np.flatnonzero(abs(a).max(1)>328)
 print(p.name,'onset_ms',round(x[0]/48,3))
 assert x[0]<960
