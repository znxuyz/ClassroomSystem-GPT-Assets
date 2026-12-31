const S=require('sharp'),P='../Y2-06-traverse',V='../../../../previews/Y2-06/'
;(async()=>{
const parts=[]
for(let i=-3;i<=3;i++){
let width=i?218:1254,left=i<0?653+i*218:i?1907+(i-1)*218:653
const tile=await S('doors.png').extract({left:i>0?1036:0,top:0,width,height:1254}).extend({top:164,bottom:22,extendWith:'mirror'}).png().toBuffer()
parts.push({input:await S(tile).flop(!!(i%2)).png().toBuffer(),left,top:0})}
for(const i of [0,1])parts.push({input:await S('post.png').extract({left:0,top:360,width:724,height:1440}).flop(!!i).png().toBuffer(),left:i?1836:0,top:0})
await S({create:{width:2562,height:1440,channels:3,background:'#431e0e'}}).composite(parts).png().toBuffer().then(b=>S(b).extract({left:1,top:0,width:2560,height:1440}).removeAlpha().png().toFile(P+'.png'))
await S(P+'.png').webp({quality:95}).toFile(P+'.webp')
await S(P+'.webp').resize(900).webp().toFile(V+'traverse.webp')
})()
