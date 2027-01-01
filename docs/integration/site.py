"""Run from repo root. Pass a dedicated empty staging directory outside the repo for Pages."""
import json,csv,subprocess as sp,shutil,sys,re
from pathlib import Path
site=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else None
if site:
 assert not site.is_relative_to(Path.cwd())
 site.mkdir(exist_ok=True,parents=True)
def copy(p):
 if site:
  dst=site/p
  dst.parent.mkdir(exist_ok=True,parents=True)
  shutil.copyfile(p,dst)
 return str(p)
names='生肖瑞獸 煙火龍族 春櫻花精 糖果王國 機甲獸戰隊 天空浮島 夏日海洋樂園 星際寵物 月光森林 幽光鬼屋 魔法學院使魔 冰雪聖誕'.split()+[r[1] for r in list(csv.reader(open('docs/Y2/progress.csv',encoding='utf-8-sig')))[1:]]
items=[]
for j,name in enumerate(names):
 year=f'Y{1+j//12}'
 y=f'{year}-{j%12+1:02}'
 paths=[r['path'] for r in json.load(open(f'cards/{y}/manifest.json'))]
 def get(end):
  p,=[x for x in paths if x.endswith(end)]
  return copy(p)
 base=f'videos/{year}/{y}'
 poster=base+'.jpg' if year=='Y1' else base+'-poster.jpg'
 if year=='Y2' and not Path(poster).exists() and Path(base+'-loop.mp4').exists():
  sp.run(['ffmpeg','-v','error','-threads','1','-i',base+'-loop.mp4','-filter_threads','1','-vf','scale=960:480','-frames:v','1','-q:v','2',poster],check=True)
 audio=[get('-bgm-'+k+'.ogg') for k in ['base','energy','reveal']]
 cues=[copy(p) for p in paths if '/sfx/' in p and p.endswith('.wav') and '-sfx-' in p]
 assert len(cues)==(11 if j==0 or j>=12 else 9),y
 mix=[]
 if year=='Y2':
  mix=[copy(f'previews/{y}/audio/{k}.ogg') for k in ('progressive','loop-joint','mix-ssr','mix-ur')]
  for p in [f'previews/{y}/scene.webp',f'cards/{y}/scene/{y}-traverse.webp',f'vfx/{y}/ambient/{y}-fx-ambient.png']:copy(p)
 items.append(dict(id=y,name=name,poster=copy(poster),pack=get('-pack.png'),title=get('-title.png'),story=copy(base+'-story.mp4'),loop=copy(base+'-loop.mp4'),audio=audio,cues=cues,mix=mix))
Path('catalog.js').write_text('const catalog='+json.dumps(items,ensure_ascii=False,indent=2)+'\n')
if site:
 for p in ['index.html','catalog.js','gallery.css','gallery.js']:copy(p)
 (site/'.nojekyll').touch()
 sp.run(['node','docs/integration/web.cjs',site],check=True)
 s=Path('docs/Y2/review.html').read_text().replace('離線分鏡測試','網頁縮圖測試')
 s=s[:s.index(' for(const [title,url]')]+""" const a=document.createElement('a');a.href='../../#'+y;a.textContent='返回兩年放映室';link.append(a)
 try{
 const paths={scene:prev+'scene.webp',gate:base+'scene/'+y+'-traverse.webp',title:base+'title/'+y+'-title.png',pack:base+'pack/'+y+'-pack.png',ambient:fx+'ambient/'+y+'-fx-ambient.png'}
 for(const k of ['top','body','core','burst','rare'])paths[k]='../../screen/'+y+'-'+k+'.webp'
 """+s[s.index('let next={}'):].replace('\nload()','\n$("month").value=Number(location.hash.slice(-2)||1)-1;load()')
 (site/'docs/Y2').mkdir(exist_ok=True,parents=True)
 (site/'docs/Y2/review.html').write_text(s)
 files=[p for p in site.rglob('*') if p.is_file() and '.git' not in p.parts]
 total=sum(p.stat().st_size for p in files)
 print(len(files),total)
 assert total<1000000000
