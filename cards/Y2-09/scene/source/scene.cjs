// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-09-',V='../../../../previews/Y2-09/'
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
let sky=await S('jungle.png').extend({left:1161,right:1161,bottom:1161,extendWith:'mirror'}).png().toBuffer()
await layer('sky',[{input:sky}])
await layer('far',[await put(S('gate.png').resize(1096),1500,12)])
let floor=Buffer.alloc(W*H*4),src=await S('floor.png').ensureAlpha().raw().toBuffer()
function mirror(u,w){return Math.floor(w-Math.abs(u%(2*w)-w))}
for(let y=840;y<H;y++){
let s=.31+.69*(y-840)/1208,row=mirror(16000+3500*Math.log(s),1023)
for(let x=0;x<W;x++){
let col=mirror((x-2048)/s+16018,1535),p=4*(1536*row+col),q=4*(y*W+x)
for(let i=0;i<3;i++)floor[q+i]=Math.min(255,src[p+i]*(.83+.18*Math.exp(-(((x-2060)/1170)**2))))
floor[q+3]=255}}
let a=[{input:floor,raw:{width:W,height:H,channels:4}},await soft(ellipse(2048,1277,1071,39,.61)+ellipse(590,1208,646,65,.74)+ellipse(3506,1208,646,65,.74),22)]
for(let i of [0,1]){
 a.push(await put(S('pillars.png').resize(897).flop(!!i).modulate({brightness:.81}),i?2560:639,101))
 a.push(await put(S('pillars.png').flop(!!i),i?2860:-18,0))}
a.push(await put(S('stairs.png'),962,581))
await layer('mid',a)
let edges=[]
for(let i of [0,1])edges.push(await put(S('leaf.png').extract({left:i*887,top:0,width:887,height:887}).modulate({brightness:.79}),i?3209:0,1210))
await layer('near',[await soft(ellipse(2048,1632,1060,196,.81),22),await put(S('tray.png'),962,1184),...edges])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
