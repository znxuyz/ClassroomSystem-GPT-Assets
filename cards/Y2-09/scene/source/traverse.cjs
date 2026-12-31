// Run from source with sharp 0.34+ 
const S=require('sharp'),W=2560,H=1440,P='../Y2-09-',V='../../../../previews/Y2-09/'
const base=(color='#0000')=>S({create:{width:W,height:H,channels:4,background:color}})
const svg=d=>({input:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="1440">'+d+'</svg>')})
async function put(im,x,y){
 let input=await im.png().toBuffer(),{width,height}=await S(input).metadata()
 if(x<0||y<0||x+width>W||y+height>H)input=await S(input).extract({left:Math.max(0,-x),top:Math.max(0,-y),width:Math.min(width,W-x)+Math.min(x,0),height:Math.min(height,H-y)+Math.min(y,0)}).png().toBuffer()
 return {input,left:Math.max(x,0),top:Math.max(y,0)}
}
async function soft(d,r){return {input:await S(svg(d).input).blur(r).png().toBuffer()}}
async function feather(im,left,top,fn){
let {data,info:{width,height}}=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true})
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
let a=Math.max(0,Math.min(1,fn(x,y)))
data[(width*y+x)*4+3]=Math.round(255*a*a*(3-2*a))}
return put(S(data,{raw:{width,height,channels:4}}),left,top)
}
const layer=async(n,a)=>base().composite(a).png().toFile(P+'traverse'+n+'.png')
;(async()=>{
await layer('-back',[await put(S('jungle.png').extend({bottom:553,left:393,right:393,extendWith:'mirror'}),0,0),await feather(S('jungle.png'),393,367,(x,y)=>Math.min(x/600,(1773-x)/600,y/30)),await put(S('floor.png').extend({left:512,right:512,extendWith:'mirror'}),0,1110)])
await layer('-frame',[await put(S('gate.png'),512,30)])
await layer('-front',[await put(S('pillars.png'),-545,138),await put(S('pillars.png').flop(),1851,138),await put(S('stairs.png'),194,886),await put(S('leaf.png').extract({left:0,top:0,width:887,height:887}).resize(500),0,1040),await put(S('leaf.png').extract({left:887,top:0,width:887,height:887}).resize(500),2060,1040)])
await layer('',['back','frame','front'].map(n=>({input:P+'traverse-'+n+'.png'})))
await S(P+'traverse.png').webp({quality:95}).toFile(P+'traverse.webp')
await S(P+'traverse.webp').resize(900).webp().toFile(V+'traverse.webp')
})()
