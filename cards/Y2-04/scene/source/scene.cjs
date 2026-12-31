// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-04-',V='../../../../previews/Y2-04/'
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
let clouds=[],ridges=[],road=[]
for(let i=0;i<3;i++){
let center=i===2,x=[0,2322,1161][i],tile=n=>i===1?S(n+'.png').flop():S(n+'.png')
let edge=u=>center?Math.min(u,1773-u)/404:(i?u:1773-u)/185
clouds.push(await feather(tile('cloud').modulate({brightness:i==1?.75:.94}),x,0,(u,v)=>Math.min(edge(u),(886-v)/205)))
ridges.push(await feather(tile(center?'valley':'ridge').modulate({brightness:.79}),x,center?625:559,(u,v)=>Math.min(edge(u),(v-24)/220)))
road.push(await feather(tile('road').modulate({brightness:.59}),x,1384,(u,v)=>Math.min(edge(u),v/18)))
}
let bow=['#ff6461','#ffb253','#fff97d','#6dffab','#48e0ff','#8b6aff','#c760fc'].map((c,i)=>'<path d="M 2670 '+(940+i*10)+' Q 3180 '+(370+i*10)+' 3870 '+(492+i*10)+'" fill="none" stroke="'+c+'" stroke-width="15" opacity=".38"/>').join('')
await layer('sky',[svg('<rect width="4096" height="2048" fill="#5476ac"/>'),...clouds,await soft(bow,14)])
await layer('far',[await feather(S('eye.png'),1161,0,(u,v)=>Math.min(u/318,(1773-u)/318,(886-v)/225)),...ridges])
let seed=123,rnd=()=>((seed=seed*16807%2147483647)/2147483647),rain=require('@napi-rs/canvas').createCanvas(W,H),g=rain.getContext('2d')
for(let i=0;i<4900;i++){
let x=rnd()*4096,y=rnd()*1450,h=22+65*rnd()
g.strokeStyle='#c2f1ff';g.globalAlpha=.25*rnd()*(Math.abs(x-2048)<735?.32:1);g.beginPath();g.moveTo(x,y);g.lineTo(x+h*.315,y+h);g.stroke()}
let meters=[],flags=[],sh='',sf=''
for(let i=0;i<2;i++){
let x=i?3350:746
meters.push(await put(S('cup.png').resize(760).modulate({brightness:.83}),x-380,860))
flags.push(await put(S('mast.png').modulate({brightness:.88}),i?3178:30,125))
sh+=ellipse(x,1553,345,53,.82)
sf+=ellipse(i?3586:438,1854,289,56,.92)}
await layer('mid',[...road,await soft(sh,18),...meters,{input:rain.toBuffer('image/png')}])
await layer('near',[await soft(sf+ellipse(2048,1668,1106,224,.96),26),...flags,await put(S('dais.png').modulate({brightness:.88}),962,1214)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
