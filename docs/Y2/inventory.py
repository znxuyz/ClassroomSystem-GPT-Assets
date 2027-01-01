"""Build using --write after staging assets. Default compares to a committed tree."""
import subprocess,hashlib,json,sys,csv
from pathlib import Path
from PIL import Image
def git(*cmd):return subprocess.check_output(['git',*cmd],text=True)
write='--write' in sys.argv
tree=git('write-tree').strip() if write else (sys.argv[1] if len(sys.argv)>1 else 'HEAD')
blobs={line.split('\t')[1]:line.split()[2] for line in git('ls-tree','-r',tree,'cards','audio','vfx').splitlines()}
total=0
for n in range(1,13):
    y=f'Y2-{n:02}'
    root=Path('cards')/y
    entries=[]
    for name,blob in sorted(blobs.items()):
        p=Path(name)
        if p.parts[1]!=y or len(p.parts)!=4:continue
        if not (p.name.startswith(y+'-') or p.suffix=='.json'):continue
        data=p.read_bytes()
        assert hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()==blob,p
        item=dict(path=name,bytes=len(data),sha256=hashlib.sha256(data).hexdigest(),blob=blob)
        if p.suffix in ('.webp','.png'):
            with Image.open(p) as im:item.update(size=list(im.size),mode=im.mode)
        elif p.suffix in ('.ogg','.wav'):
            records=list(csv.DictReader((p.parent/'levels.txt').read_text().splitlines(),delimiter=' '))
            row=next(r for r in records if r['file']==p.name)
            assert row['sha256']==item['sha256'],p
            item.update(codec=row['codec'],sample_rate=row['rate'],channels=int(row['channels']),duration_ts=int(row['frames']),dBTP=float(row['true_dBTP']))
        entries.append(item)
    path=root/'manifest.json'
    if write:path.write_text(json.dumps(entries,indent=2,ensure_ascii=False)+'\n')
    else:
        assert entries==json.loads(path.read_text())
        assert git('hash-object',str(path)).strip()==blobs[str(path)]
    total+=len(entries)
    print(y,len(entries))
print('Total',total)
