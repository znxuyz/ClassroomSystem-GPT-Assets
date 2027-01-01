"""Run from repository root with python3 docs/Y2/audit.py."""
import csv, json, re, struct, wave, hashlib, subprocess
from pathlib import Path
doc=Path("docs/Y2")
def dims(f):
    with f.open('rb') as stream:
        a=stream.read(24)
    assert a.startswith(b'\x89PNG'), f
    return struct.unpack('>II',a[16:])
files=set()
for f in sorted(doc.glob('*.sha256')):
    for line in f.read_text().splitlines():
        digest,name=line.split('  ',1)
        assert hashlib.sha256(Path(name).read_bytes()).hexdigest()==digest,name
        files.add(name)
tracked=set(subprocess.check_output(['git','ls-files','cards/Y2-*','audio/Y2-*','previews/Y2-*','vfx/Y2-*'],text=True).splitlines())
assert files==tracked,sorted(files^tracked)[:20]
print(len(files),'verified files')
rows=list(csv.reader((doc/'progress.csv').read_text(encoding='utf-8-sig').splitlines()))
assert len(rows)==13
for i,row in enumerate(rows[1:],1):
    y=row[0]
    assert y==f'Y2-{i:02}' and len(row)==20
    root=Path('cards')/y
    for d in ['scene','pack','core','title']:
        assert any((root/d/'source').iterdir())
    for d,size,items in [('scene',(4096,2048),'full sky far mid near'),('scene',(2560,1440),'traverse'),('pack',(1000,1480),'pack'),('pack',(1000,192),'pack-top'),('pack',(1000,1288),'pack-body'),('title',(1600,480),'title')]:
        for n in items.split():
            f=root/d/(y+'-'+n+'.png')
            assert dims(f)==size,f
    assert any(dims(p)==(2048,2048) for p in (root/'core').glob('*.png'))
    assert list((root/'core').glob('*.json'))
    effects=set()
    for manifest in (Path('vfx')/y).glob('*/manifest.json'):
        m=json.loads(manifest.read_text())
        atlas=manifest.parent/m['file']
        ambient=m['effect']=='ambient'
        category=m['effect'] if m['effect'] in ('rare','ambient') else 'burst'
        assert category not in effects
        effects.add(category)
        size=512 if ambient else 4096
        assert dims(atlas)==(size,size) and m['frames']==(16 if ambient else 64) and m['fps']==(12 if ambient else 24) and m['loop']==ambient
        assert hashlib.sha256(atlas.read_bytes()).hexdigest()==m['sha256']
        if category=='burst':assert any((manifest.parent/'source').iterdir())
        else:assert (manifest.parent/m['source']).is_file()
        f=Path('previews')/y/(('frames' if category=='burst' else category)+'.csv')
        data=list(csv.reader(f.read_text().splitlines()))[1:]
        assert len(data)==len({r[-1] for r in data})==m['frames'] and all(int(r[2])==0 for r in data),f
        if not ambient:assert int(data[-1][1])==0
        if category=='rare':assert all(int(r[3])==0 for r in data)
    assert effects=={'burst','rare','ambient'}
    sound=Path('audio')/y
    assert any((sound/'source').iterdir())
    for d,num in [('bgm',3),('sfx',11)]:
        sizes=set()
        paths=list((sound/d).glob(y+'*.wav'))
        assert len(paths)==num
        for f in paths:
            with wave.open(str(f)) as w:
                assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(48000,2,2)
                sizes.add(w.getnframes())
            assert f.with_suffix('.ogg').is_file()
        if d=='bgm':assert len(sizes)==1
    print(y,'OK')
for f in doc.glob('*.md'):
    for link in re.findall(r'\]\(([^)]+)\)',f.read_text()):
        if not link.startswith(('https:','#')):
            assert (doc/link.split('#')[0]).exists(),(f,link)
print('local links OK')
