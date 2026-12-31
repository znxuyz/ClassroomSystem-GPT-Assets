const S=require('sharp'),P='../Y2-07-traverse',V='../../../../previews/Y2-07/'
;(async()=>{
let a=await S('low.png').raw().toBuffer(),b=Buffer.alloc(2560*860*4)
for(let x=0;x<2560;x++)for(let y=0;y<860;y++){
 let d=Math.max(194-x,x-2365,0),u=d?Math.min(47,d%94,94-d%94):0
 let s=d?(x<194?u:2171-u):x-194,t=y-136+Math.round((d+u)*.55*Math.min(1,(860-y)/510))
 if(t>=0)a.copy(b,(y*2560+x)*4,(t*2172+s)*4,(t*2172+s+1)*4)}
const low=await S(b,{raw:{width:2560,height:860,channels:4}}).png().toBuffer()
const sky=await S('bay.png').extend({left:393,right:393,top:553,extendWith:'mirror'}).png().toBuffer()
let top=await S('clouds.png').ensureAlpha().raw().toBuffer()
const items=[]
for(let left of [0,786]){
for(let y=0;y<887;y++)for(let x=0;x<1774;x++){
let z=Math.min(1,(887-y)/275,left?Math.max(0,x-450)/80:Math.max(0,1370-x)/40)
top[(1774*y+x)*4+3]=Math.round(z*z*(3-2*z)*255)}
items.push({input:await S(top,{raw:{width:1774,height:887,channels:4}}).png().toBuffer(),left,top:0})}
await S(sky).composite([...items,{input:low,left:0,top:580}]).png().toFile(P+'.png')
await S(P+'.png').webp({quality:95}).toFile(P+'.webp')
await S(P+'.webp').resize(850).webp().toFile(V+'traverse.webp')
})()
