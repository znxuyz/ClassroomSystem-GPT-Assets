// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-12-',V='../../../../previews/Y2-12/'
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
let a=await S('light.png').ensureAlpha().raw().toBuffer()
for(let i=0;i<a.length;i+=4){
 let v=Math.max(a[i],a[i+1],a[i+2]),x=(i/4)%1774,y=Math.floor(i/7096)
 a[i+3]=Math.max(0,v-2)*Math.min(1,x/90,(1773-x)/90,y/68,(886-y)/68)
 for(let j=0;j<3;j++)a[i+j]=Math.round(a[i+j]*255/Math.max(1,v))
}
await layer('sky',[await put(S('stars.png').extend({left:1161,right:1161,bottom:1161,extendWith:'mirror'}),0,0),await soft('<ellipse cx="2048" cy="1050" rx="3100" ry="265" fill="#849be1"/>',190)])
await layer('aurora',[await put(S(a,{raw:{width:1774,height:887,channels:4}}),1161,6)])
let ridge=await S('cliff.png').raw().toBuffer();for(let i=3;i<ridge.length;i+=4){let x=(i>>2)%2172;ridge[i]*=Math.min(1,x/220,(2171-x)/220)}
const mountain=()=>S(ridge,{raw:{width:2172,height:724,channels:4}})
const peak=()=>S('peaks.png').modulate({brightness:.84})
await layer('ridge',[await put(peak(),-678,559),await put(peak().resize(1930),2850,614),await put(mountain(),962,546)])
await layer('far',[{input:P+'aurora.png'},{input:P+'ridge.png'}])
const pile=(k,w)=>S('prisms.png').extract({left:k*887,top:0,width:887,height:887}).resize(w)
await layer('mid',[await feather(S('ice.png').extend({left:1280,right:1280,extendWith:'mirror'}),0,1024,(x,y)=>y/64),await put(pile(1,374).flop(),540,812),await put(pile(0,603),2967,606)])
await layer('near',[await soft(ellipse(2048,1680,1051,180,.59),40),await put(S('stage.png'),962,1203),await put(pile(0,887),-26,1250),await put(pile(1,865),3290,1280)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
