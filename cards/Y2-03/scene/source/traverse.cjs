const S=require('sharp'),base='../Y2-03-traverse',preview='../../../../previews/Y2-03/'
const blank=()=>S({create:{width:2560,height:1440,channels:4,background:'#513495'}})
async function tile(im,left,top,mask=()=>1){
 let {data,info:{width,height}}=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true})
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
 let a=Math.max(0,Math.min(1,mask(x,y)))
 data[4*(y*width+x)+3]*=a*a*(3-2*a)}
 return {input:data,raw:{width,height,channels:4},left,top}
}
;(async()=>{
let petals=[await tile(S('petal.png').rotate(90),512,0),await tile(S('petal.png').rotate(270),512,416,(x,y)=>y/400)]
for(let i=0;i<2;i++)petals.push(await tile(S('petal.png').flop(!!i).extract({left:0,top:i*96,width:1024,height:1440}),1536*i,0,x=>(i?x:1024-x)/300))
petals.push(await tile(S('throat.png'),653,165,(x,y)=>Math.min(x/131,(1253-x)/131,y/164,(1253-y)/185)))
await blank().composite(petals).png().toFile(base+'-back.png')
let front=[]
for(let i=0;i<2;i++){
 let path=base+(i?'-right':'-left')+'.png'
 await S('vine.png').flop(!!i).extract({left:0,top:i?470:15,width:724,height:1440}).blur(1.2).png().toFile(path)
 front.push({input:path,left:i*1836,top:0})
}
await S(base+'-back.png').composite(front).png().toFile(base+'.png')
for(let suffix of ['','-back']){
let im=S(base+suffix+'.png');await im.webp({quality:95}).toFile(base+suffix+'.webp')
await im.resize(800).webp().toFile(preview+'traverse'+suffix+'.webp')}
})()
