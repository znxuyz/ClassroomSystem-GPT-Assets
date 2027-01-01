"""Run in the integration root. Optional argument is the checked out Y1 repository."""
from pathlib import Path
import csv,json,hashlib,subprocess as sp,sys
root=Path('docs/integration')
def tree(d,ref):
 return {f:(mode,h) for l in sp.check_output(['git','ls-tree','-r',ref],cwd=d,text=True).splitlines() for mode,obj,h,f in [l.split(maxsplit=3)]}
base=tree('.','75ce299d4276b75d026c3d04eab52d630d6e3090')
joined=tree('.','8ba51e301765ab1084e2459baec7f921198a5539')
current=tree('.','HEAD')
imported={p:joined[p] for p in joined.keys()-base.keys()}
assert len(base)==1714 and len(imported)==1110 and {**base,**imported}==joined
if len(sys.argv)>1:
 assert imported==tree(sys.argv[1],'cf55dbaeb01fdf67bffa5e057e3c28868ead677e')
for p,v in joined.items():
 if p in ['index.html','README.md'] and current[p]!=v:p='docs/integration/original/'+p
 assert current[p]==v,p
with (root/'source.tsv').open('w') as out:
 print('year','mode','blob','path',sep='\t',file=out)
 for p,(mode,h) in sorted(joined.items()):print('Y1' if p in imported else 'Y2',mode,h,p,sep='\t',file=out)
catalog=json.loads(Path('catalog.js').read_text().split('=',1)[1])
assert len(catalog)==24
monthly=[];ledger=[]
for item in catalog:
 y=item['id'];year=y[:2]
 rows=json.load(open('cards/'+y+'/manifest.json'))
 assert len({r['path'] for r in rows})==len(rows)
 fx=[]
 for r in rows:
  p=r['path'];data=Path(p).read_bytes();size=len(data)
  sha=hashlib.sha256(data).hexdigest()
  blob=hashlib.sha1(b'blob %d\0'%size+data).hexdigest()
  assert current[p][1]==r['blob']==blob and r.get('bytes',size)==size and r.get('sha256',sha)==sha,p
  ledger.append([y,p,blob,size,sha])
  if '-fx-' in p and p.endswith('.png'):fx.append(Path(p).stem.split('-fx-')[1])
 assert len(item['audio'])==3 and len(fx)==(3 if year=='Y2' or y in ('Y1-01','Y1-02','Y1-04') else 1)
 assert len(set(item['cues']))==len(item['cues'])
 monthly.append([y,item['name'],len(rows),len(item['audio']),len(item['cues']),' / '.join(fx),item['loop'],item['story'],item['pack'],item['title'],'cards/'+y+'/manifest.json',' · '.join(p.split('-sfx-')[1][:-4] for p in item['cues'])])
assert len(ledger)==1136
for name,cols,arr in [('assets','id path blob bytes sha256',ledger),('months','月份 名稱 清單筆數 聲部 音效數 圖集 背景 分鏡 卡包 標題 清單 音效尾碼',monthly)]:
 with (root/(name+'.csv')).open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.writer(f,lineterminator='\n');w.writerow(cols.split());w.writerows(arr)
print('Verified',len(joined),'tree entries,',len(ledger),'manifest files')
