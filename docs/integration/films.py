"""Run from integration root. Verify video streams, decode every frame, produce QA contacts."""
from pathlib import Path
import json,hashlib,subprocess as sp,numpy as np,time,sys
ref={x['file']:x for x in json.load(open('videos/Y1/checks.json'))}
def run(*args):return sp.check_output(args)
def check(p):
    story='story' in p.name
    n,h=(240,1080) if story else (192,960)
    v,=json.loads(run('ffprobe','-v','error','-show_streams','-of','json',p))['streams']
    assert [v[k] for k in 'codec_type codec_name pix_fmt width height avg_frame_rate r_frame_rate nb_frames'.split()]==['video','h264','yuv420p',1920,h,'24/1','24/1',str(n)],p
    assert float(v['duration'])==n/24
    digest=hashlib.sha256(p.read_bytes()).hexdigest()
    if p.name in ref:assert digest==ref[p.name]['sha256']
    a=np.frombuffer(run('ffmpeg','-v','error','-xerror','-threads','2','-i',p,'-filter_threads','1','-vf',f'scale=192:{h//10}:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'),np.uint8).reshape(n,-1).astype('int16')
    assert a.mean(1).min()>3 and a.mean(1).max()<252
    d=np.abs(np.diff(a,axis=0)).mean(1)
    wrap=float(abs(a[-1]-a[0]).mean())
    if not story:assert 0<wrap<max(1.5,d.max()*2) and d.mean()>0,p
    print(p,round(wrap,3),round(d.max(),3),flush=True)
    return dict(file=p.name,bytes=p.stat().st_size,sha256=digest,frames=n,width=1920,height=h,seconds=n//24,codec='h264',fps=24,pixel_format='yuv420p',audio=False,mean_change=round(float(d.mean()),5),max_change=round(float(d.max()),5),wrap=round(wrap,5) if not story else None)
cache={}
if '--resume' in sys.argv:
    cache={r['file']:r for r in json.load(open('docs/integration/films.json'))}
out=[]
for year in [1,2]:
    root=Path('videos')/f'Y{year}'
    rows=[]
    for kind in ['loop','story']:
        for i in ([*range(1,7),*range(8,13),7] if year==2 else range(1,13)):
            p=root/f'Y{year}-{i:02}-{kind}.mp4'
            while '--wait' in sys.argv and not p.exists():time.sleep(4)
            old=cache.get(p.name)
            if old and old['sha256']==hashlib.sha256(p.read_bytes()).hexdigest() and (kind!='story' or (root/(p.name[:5]+'.jpg')).is_file()):
                rows.append(old)
                continue
            item=check(p);rows.append(item)
            if year==2 and kind=='story':
                sel='+'.join(f'eq(n\\,{j})' for j in [9,54,94,105,151,175,218])
                run('ffmpeg','-v','error','-y','-threads','2','-i',p,'-filter_threads','1','-vf',f'select={sel},scale=320:180,tile=7x1','-frames:v','1','-q:v','2',root/(p.name[:5]+'.jpg'))
    out+=rows
    if year==2:
        (root/'checks.json').write_text(json.dumps(rows,indent=2)+'\n')
        run('montage',*sorted(root.glob('Y2-??.jpg')),'-tile','1x12','-geometry','+0+0','-quality','94',root/'shots.jpg')
Path('docs/integration/films.json').write_text(json.dumps(out,indent=2)+'\n')
