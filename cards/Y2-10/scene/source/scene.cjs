// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-10-',V='../../../../previews/Y2-10/'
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
const moon='<path fill="#fffde1" d="M900 68 A109 109 0 1 0 1030 210 A102 102 0 0 1 900 68"/>'
await layer('sky',[await put(S('sky.png').extend({left:1161,right:1161,bottom:1161,extendWith:'mirror'}),0,0),await soft(moon,40),await soft(moon,10),svg(moon)])
await layer('far',[await put(S('gate.png').resize(1050),1523,4)])
let grass=await S('grass.png').modulate({brightness:.74}).extend({left:968,top:376,extendWith:'mirror'}).png().toBuffer()
let row=S('field.png').modulate({brightness:.8})
await layer('mid',[await feather(S(grass),0,580,(x,y)=>y/180),await feather(S(grass).flop(),1874,580,(x,y)=>y/180),await feather(S('path.png'),1536,620,(x,y)=>Math.min(y/65,x/150,(1024-x)/150)),await soft(ellipse(700,1110,910,148,.86)+ellipse(3400,1110,890,145,.85),45),await put(row.clone(),-90,400),await put(row.clone().flop().resize(1660),2436,405),await soft(ellipse(500,1670,480,90,.92)+ellipse(3620,1630,450,88,.92),36),await put(S('bowls.png').extract({left:0,top:0,width:887,height:887}),48,850),await put(S('bowls.png').extract({left:887,top:0,width:887,height:887}),3165,790)])
await layer('near',[await soft(ellipse(2048,1890,990,133,.94),50),await put(S('stage.png').resize(2060),1018,1316),await put(S('vine.png').resize(1640),-706,1580),await put(S('vine.png').resize(1810),3160,1550)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
