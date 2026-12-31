// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-06-',V='../../../../previews/Y2-06/'
const base=(color='#0000')=>S({create:{width:W,height:H,channels:4,background:color}})
const svg=d=>({input:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="4096" height="2048">'+d+'</svg>')})
async function put(im,x,y){
 let input=await im.png().toBuffer(),{width,height}=await S(input).metadata()
 if(x<0||y<0||x+width>W||y+height>H)input=await S(input).extract({left:Math.max(0,-x),top:Math.max(0,-y),width:Math.min(width,W-x)+Math.min(x,0),height:Math.min(height,H-y)+Math.min(y,0)}).png().toBuffer()
 return {input,left:Math.max(x,0),top:Math.max(y,0)}
}
const layer=async(n,a)=>base().composite(a).png().toFile(P+n+'.png')
async function soft(d,r){return {input:await S(svg(d).input).blur(r).png().toBuffer()}}
const ellipse=(x,y,w,h,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="#001128" opacity="'+o+'"/>'
async function feather(im,left,top,fn){
let {data,info:{width,height}}=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true})
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
let a=Math.max(0,Math.min(1,fn(x,y)))
data[(width*y+x)*4+3]=Math.round(255*a*a*(3-2*a))}
return put(S(data,{raw:{width,height,channels:4}}),left,top)
}
;(async()=>{
await layer('sky',[svg('<rect width="4096" height="2048" fill="#ffdfca"/>'),await put(S('mount.png'),0,0),await put(S('mount.png').flop(),2322,0),await feather(S('mount.png'),1161,0,x=>Math.min(x,1773-x)/525)])
let gate=await put(S('gate.png').resize(1140),1478,26)
let supports=[];for(let i=0;i<2;i++){let brick=S(gate.input).extract({left:105,top:666,width:50,height:45});supports.push(await put(brick.flip().modulate({brightness:.81}),i?2463:1583,735))};await layer('far',[...supports,gate])
let floor=Buffer.alloc(W*H*4),src=await S('floor.png').ensureAlpha().raw().toBuffer()
function mirror(u,w){return Math.floor(w-Math.abs(u%(2*w)-w))}
for(let y=776;y<H;y++){
let s=.31+.69*(y-776)/1272,row=mirror(16000+3500*Math.log(s),1023)
for(let x=0;x<W;x++){
let col=mirror((x-2048)/s+16018,1535),p=4*(1536*row+col),q=4*(y*W+x)
for(let i=0;i<3;i++)floor[q+i]=Math.min(255,src[p+i]*(.83+.18*Math.exp(-(((x-2060)/1170)**2))))
floor[q+3]=255}}
let a=[{input:floor,raw:{width:W,height:H,channels:4}}],sh=ellipse(2048,785,461,15,.45)
for(let i=0;i<2;i++){
let tree=await put(S('tree.png').flop(!!i).modulate({saturation:.79}),i?2570:-10,0)
a.push(tree);sh+=ellipse(i?3338:758,975,702,42,.56)}
let props=[]
for(let i=0;i<2;i++){
let x=i?3530:425
props.push(await put(S('training.png').extract({left:0,top:0,width:635,height:1254}).resize(535),x-143,78))
sh+=ellipse(x,1105,93,22,.66)
for(let [u,y,h] of [[1280,1087,403],[1034,1227,505],[680,1422,660]]){
let v=i?4096-u:u
let d=await S('training.png').extract({left:641,top:0,width:613,height:1254}).resize({height:h}).png().toBuffer()
props.push(await put(S(d).flop(!i),v-Math.round(.244*h),y-h))
sh+=ellipse(v,y-.035*h,h*.25,.037*h,.67)+ellipse(v-h*.16,y,h*.38,h*.054,.27)}}
a.splice(1,0,await soft(sh.replaceAll('#001128','#4b2625'),12))
await layer('mid',[...a,...props])
await layer('near',[await soft(ellipse(2048,1606,1072,214,.62).replace('#001128','#432323'),25),await put(S('ring.png'),962,1170),await put(S('post.png'),-263,-125),await put(S('post.png').flop(),3635,-125)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
