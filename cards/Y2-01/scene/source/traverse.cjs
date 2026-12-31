const S=require('sharp')
;(async()=>{
const width=2560,height=1440,out=Buffer.alloc(width*height*3)
const sides=await Promise.all(['latch','hinge'].map(n=>S(n+'.png').removeAlpha().raw().toBuffer()))
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
let u=x-1280,v=y-720,r=Math.hypot(u,v),a=Math.atan2(v,u),w=Math.max(0,Math.min(1,(Math.abs(u)-256)/216))
w=w*w*(3-2*w)
let i=((y+6)*1024+(u<0?x:x-1536))*3
let light= Math.min(1,Math.hypot(u,v-140)/905),rays=Math.sin(37*a+Math.cos(19*a))*Math.sin(17*a)*2+Math.sin(.45*r+a*8)*.8
for(let c=0;c<3;c++){
let glass=Math.min(255,255-light**1.6*([0,50,109][c]-rays))
out[(width*y+x)*3+c]=Math.round(glass*(1-w)+(w?sides[+(u>=0)][i+c]*w:0))
}}
const pic=S(out,{raw:{width,height,channels:3}})
await pic.png().toFile('../Y2-01-traverse.png')
await pic.webp({quality:95}).toFile('../Y2-01-traverse.webp')
await pic.resize(800).png().toFile('../../../../previews/Y2-01/traverse.png')
})()
