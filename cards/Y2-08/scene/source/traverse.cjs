// Run from source with sharp 0.34+ 
const S=require('sharp'),W=2560,H=1440,P='../Y2-08-',V='../../../../previews/Y2-08/'
const base=(color='#0000')=>S({create:{width:W,height:H,channels:4,background:color}})
const svg=d=>({input:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="1440">'+d+'</svg>')})
async function put(im,x,y){
 let input=await im.png().toBuffer(),{width,height}=await S(input).metadata()
 if(x<0||y<0||x+width>W||y+height>H)input=await S(input).extract({left:Math.max(0,-x),top:Math.max(0,-y),width:Math.min(width,W-x)+Math.min(x,0),height:Math.min(height,H-y)+Math.min(y,0)}).png().toBuffer()
 return {input,left:Math.max(x,0),top:Math.max(y,0)}
}
async function soft(d,r){return {input:await S(svg(d).input).blur(r).png().toBuffer()}}
const ellipse=(x,y,w,h,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="#001128" opacity="'+o+'"/>'
async function feather(im,left,top,fn){
let {data,info:{width,height}}=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true})
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
let a=Math.max(0,Math.min(1,fn(x,y)))
data[(width*y+x)*4+3]=Math.round(255*a*a*(3-2*a))}
return put(S(data,{raw:{width,height,channels:4}}),left,top)
}
const layer=async(n,a)=>base().composite(a).png().toFile(P+n+'.png')
;(async()=>{
let a=[svg('<rect width="2560" height="1440" fill="#0b1632"/>'),await put(S('night.png'),0,0),await feather(S('night.png').flop(),786,0,x=>x/635),await put(S('stone.png').extend({left:512,right:512,extendWith:'mirror'}),0,760),await feather(S('alley.png'),653,40,(x,y)=>Math.min((459-Math.hypot(x-627,Math.min(0,y-770)))/10,(1254-y)/212)),await put(S('row.png').resize(700),92,562),await put(S('row.png').resize(700).flop(),1768,562),await soft(ellipse(820,1293,125,27,.86)+ellipse(1740,1293,125,27,.86),15),await put(S('arch.png'),653,54)]
for(let i of [0,1])a.push(await put(S(i?'squid.png':'bao.png'),i?1860:-554,114))
await layer('traverse',a)
await S(P+'traverse.png').webp({quality:95}).toFile(P+'traverse.webp')
await S(P+'traverse.webp').resize(900).webp().toFile(V+'traverse.webp')
})()
