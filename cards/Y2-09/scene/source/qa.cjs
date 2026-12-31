const S=require('sharp'),P='../Y2-09-',V='../../../../previews/Y2-09/',names=['sky','far','mid','near','full']
;(async()=>{
const layers=names.map(n=>({input:P+n+'.png'}))
const thumbs=[]
for(const [i,{input}] of layers.entries()){
 const a=S(input),m=await a.metadata(),s=await a.stats(),c=s.channels[3]
 console.log(input,m.width,m.height,m.space,c.min,c.max)
 if(m.width!==4096||m.height!==2048||c.max!==255||c.min!==([0,4].includes(i)?255:0))throw Error(input)
 await a.webp({quality:94,alphaQuality:100}).toFile(input.replace('.png','.webp'))
 if(i<4)thumbs.push({input:await a.resize(480).png().toBuffer(),top:240*(i>>1),left:i%2*480})
}
await S({create:{width:960,height:480,channels:3,background:'#333349'}}).composite(thumbs).png().toFile(V+'layers.png')
const rebuilt=await S(layers[0].input).composite(layers.slice(1,4)).raw().toBuffer()
if(!rebuilt.equals(await S(layers[4].input).raw().toBuffer()))throw Error('rebuild')
console.log('identical')
for(const [n,left,top,width,height,f] of [['gate',1740,366,180,110,3],['stairs',1750,880,600,390,1],['tray',1820,1550,450,225,1]])await S(layers[4].input).extract({left,top,width,height}).resize({width:width*f,kernel:'nearest'}).png().toFile(V+n+'.png')
})()
