// Run from source with sharp 0.34+ 
const S=require('sharp'),W=2560,H=1440,P='../Y2-05-',V='../../../../previews/Y2-05/'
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
const n='traverse',p=P+n
await layer(n,[await put(S('refraction.png'),-102,0),await put(S('refraction.png').rotate(180).modulate({hue:-31}),1640,-90),await feather(S('prism.png').modulate({brightness:.88}),768,0,x=>Math.min(x,1023-x)/150)])
await S(p+'.png').webp({quality:96}).toFile(p+'.webp')
await S(p+'.png').resize(960).webp().toFile(V+n+'.webp')
await S(p+'.png').extract({left:1040,top:590,width:480,height:270}).png().toFile(V+'focus.png')
})()
