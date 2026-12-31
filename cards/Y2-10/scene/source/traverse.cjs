// Run from source with sharp 0.34+ 
const S=require('sharp'),W=2560,H=1440,P='../Y2-10-',V='../../../../previews/Y2-10/'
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
const data=Buffer.alloc(W*H*3)
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 const i=(y*W+x)*3,r=Math.hypot((x-1280)*.64,y-630),k=Math.cos(.023*r+.3*Math.sin(.025*x)),s=Math.sin(.27*r+Math.cos(.013*y)*4)*3+3*Math.sin(r*.88)
 let a=Math.min(1,Math.max(0,(r-510)/540))
 data[i]=196-120*a+k*31+s;data[i+1]=37-22*a+k*11;data[i+2]=16+a*48+k*12
}
await layer('-back',[await put(S(data,{raw:{width:W,height:H,channels:3}}),0,0)])
await layer('-frame',[await feather(S('mouth.png').extract({left:0,top:0,width:1672,height:22}).flip().resize(1672,216,{fit:'fill'}).blur(4),444,0,(x,y)=>Math.min(x/76,(1671-x)/76,(216-y)/16)),await feather(S('mouth.png'),444,180,(x,y)=>Math.min(x/76,(1671-x)/76,y/28,(940-y)/55)),await feather(S('mouth.png').extract({left:0,top:880,width:1672,height:61}).resize(1672,408,{fit:'fill'}).blur(9),444,1032,(x,y)=>Math.min(y/82,x/380,(1671-x)/380))])
const eyes=[800,1760].map(x=>'<path fill="#fffcbd" transform="translate('+x+' -58)" d="M0 -238 L90 -103 240 -85 136 33 155 176 0 115 -155 176 -136 33 -240 -85 -90 -103Z"/>').join('')
await layer('-front',[await soft(eyes,48),await soft(eyes,10),svg(eyes),await put(S('vine.png').resize(1540).blur(3),-766,998),await put(S('vine.png').resize(1720).blur(4),1760,968)])
await layer('',['back','frame','front'].map(n=>({input:P+'traverse-'+n+'.png'})))
await S(P+'traverse.png').webp({quality:95}).toFile(P+'traverse.webp')
await S(P+'traverse.webp').resize(900).webp().toFile(V+'traverse.webp')
const parts=['back','frame','front'].map(n=>({input:P+'traverse-'+n+'.png'}))
const raw=await S(parts[0].input).composite(parts.slice(1)).raw().toBuffer()
if(!raw.equals(await S(P+'traverse.png').raw().toBuffer())||raw.length!==W*H*4)throw Error('assembly')
console.log('2560x1440 identical')
})()
