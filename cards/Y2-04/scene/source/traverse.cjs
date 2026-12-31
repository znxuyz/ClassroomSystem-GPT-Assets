// Run from source with sharp 0.34+ 
const S=require('sharp'),W=2560,H=1440,P='../Y2-04-',V='../../../../previews/Y2-04/'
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
const d='traverse',cloud=()=>S('cloud.png').modulate({brightness:.76})
let buf=Buffer.alloc(W*H*4),src=await cloud().ensureAlpha().raw().toBuffer()
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
let u=x-1280,v=y-700,r=Math.hypot(u,v),theta=Math.atan2(v,u)+r*.00062,offset=theta*3000/Math.PI,fx=((offset%3000)+3000)%3000,fy=Math.max(0,Math.min(886,Math.floor((r-441)*1.04+76*Math.sin(3*theta)+26*Math.cos(7*theta))))
let a=Math.floor(fx%1500),w=Math.min(1,a/245),p=4*(1774*fy+a),q=4*(1774*fy+a+1500)
if(fy>=886)fy=886-Math.floor(Math.abs((r-441)*1.04+76*Math.sin(3*theta)+26*Math.cos(7*theta)-886));for(let j=0;j<4;j++)buf[(y*W+x)*4+j]=Math.round(src[p+j]*w+(1-w)*(src[q+j]||0))}
await layer(d+"-back",[{input:buf,raw:{width:W,height:H,channels:4}},await feather(S("tunnel.png"),653,93,(x,y)=>(624-Math.hypot(x-626,y-622))/200)])
let seed=45,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<2;i++){
let a=require('@napi-rs/canvas').createCanvas(W,H),g=a.getContext('2d')
for(let n=0;n<(i?470:3700);n++){
let x=W*rnd(),y=H*rnd(),l=(.3+rnd())*(i?152:41)
g.globalAlpha=(.08+rnd()*.32)*Math.min(1,Math.hypot(x-1280,y-680)/880)
g.lineWidth=i?2.4:1;g.strokeStyle='#bfedff';g.beginPath();g.moveTo(x,y);g.lineTo(x+.315*l,y+l);g.stroke()}
await S(a.toBuffer('image/png')).blur(i?1.6:.5).png().toFile(P+d+(i?'-near':'-mist')+'.png')
}
await layer(d,['-back','-mist','-near'].map(s=>({input:P+d+s+'.png'})))
await S(P+d+'.png').webp({quality:95}).toFile(P+d+'.webp')
await S(P+d+'.png').resize(920).webp().toFile(V+d+'.webp')
})()
