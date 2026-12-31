// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-08-',V='../../../../previews/Y2-08/'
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
await layer('sky',[svg('<rect width="4096" height="2048" fill="#15213d"/>'),await put(S('night.png'),0,-120),await put(S('night.png').flop(),2322,-120),await feather(S('night.png'),1161,-120,(x,y)=>Math.min(x,1773-x)/(55+405*Math.max(0,1-y/380)))])
let street=async(y,w,bright)=>{
 let h=Math.round(w*2/3),tile=await S('stone.png').resize(w).modulate({brightness:bright}).extend({left:(4096-w)/2,right:(4096-w)/2,extendWith:'mirror'}).png().toBuffer()
 return put(S(tile),0,y)}
await layer('far',[await street(638,748,.37),await feather(S('alley.png').resize(1070),1513,-44,(x,y)=>Math.min((274-Math.hypot(x-535,Math.min(0,y-513)))/6,(801-y)/158)),svg(require('./lights.cjs')()),await put(S('arch.png').resize(744),1676,14)])
let row=[],sh=''
for(let i of [0,1]){
 row.push(await put(S('row.png').resize(i?1352:1512).flop(!!i).modulate({brightness:i?.69:.77}),i?2440:190,i?326:288))
 sh+='<path fill="#070821" opacity=".85" d="M190 1008 L1700 838V880L190 1070Z M3906 1008L2394 838V880L3906 1070Z"/>'}
await layer('mid',[await street(760,850,.54),await street(1024,1536,.64),await soft(sh,14),...row])
let z=ellipse(2048,1745,916,176,.94)
for(let i of [0,1])z+='<g transform="translate('+(i?4096:0)+' 0) scale('+(i?-1:1)+' 1)"><path fill="#030819" opacity=".92" d="M0 1470L885 1320L920 1410L242 1666L0 1600Z"/></g>'
await layer('near',[await soft(z,18),await put(S('tray.png').resize(1792).modulate({brightness:.87}),1152,1302),await put(S('bao.png'),-178,368),await put(S('squid.png'),3020,368)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
