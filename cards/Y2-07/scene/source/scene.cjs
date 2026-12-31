// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-07-',V='../../../../previews/Y2-07/'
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
await layer('sky',[svg('<rect width="4096" height="2048" fill="#007ac0"/>'),await put(S('bay.png'),0,-84),await put(S('bay.png').flop(),2322,-84),await feather(S('bay.png'),1161,-84,x=>Math.min(x,1773-x)/480)])
await layer('far',[await put(S('pipe.png').resize(1540),1278,42)])
let floor=Buffer.alloc(W*H*4),src=await S('floor.png').ensureAlpha().raw().toBuffer()
function mirror(u,w){return Math.floor(w-Math.abs(u%(2*w)-w))}
for(let y=708;y<H;y++){
let s=.31+.69*(y-708)/1340,row=mirror(16000+3500*Math.log(s),1023)
for(let x=0;x<W;x++){
let col=mirror((x-2048)/s+16018,1535),p=4*(1536*row+col),q=4*(y*W+x)
for(let i=0;i<3;i++)floor[q+i]=Math.min(255,src[p+i]*(.83+.18*Math.exp(-(((x-2060)/1170)**2))))
floor[q+3]=255}}
let deco=''
for(let i of [0,1]){
deco+='<g transform="translate('+(i?4096:0)+' 0) scale('+(i?-1:1)+' 1)" opacity=".84">'
for(let [x,w,col] of [[1280,72,'#532ca7'],[1362,19,'#ccff23'],[1389,7,'#fff']])deco+='<path fill="'+col+'" d="M'+x+' 710h'+w+'L'+(x*3-4096+3*w)+' 2048h-'+3*w+'Z"/>'
deco+='</g>'}
let a=[{input:floor,raw:{width:W,height:H,channels:4}},svg(deco),await soft(ellipse(2048,714,770,9,.44),13)]
for(let i=0;i<2;i++)a.push(await put(S('sport.png').extract({left:0,top:i?650:0,width:1254,height:i?604:642}),i?2878:-26,i?435:362))
async function ground(o){let buf=await S(o.input).linear([0,0,0,.58],[18,23,59,0]).extend({top:50,bottom:50,left:50,right:50,background:'#0000'}).blur(15).png().toBuffer();return put(S(buf),o.left-48,o.top-29)}
a.splice(3,0,await ground(a[3]),await ground(a[4]))
await layer('mid',a)
let sh=ellipse(2048,1553,766,186,.68)
for(let x of [1021,3071])sh+=ellipse(x,1655,68,17,.66)
let L=await put(S('left.png').resize(1110),-265,1200),R=await put(S('right.png').resize(1110),3250,1260)
await layer('near',[await soft(sh,14),await ground(L),await ground(R),L,R,await put(S('tray.png'),963,1111)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
