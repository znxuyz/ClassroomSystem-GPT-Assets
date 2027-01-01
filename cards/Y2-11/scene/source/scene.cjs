// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-11-',V='../../../../previews/Y2-11/'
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
let wall=S('window.png').extend({left:1161,right:1161,bottom:1161,extendWith:'mirror'})
let floor=S('floor.png').extend({left:1161,right:1161,bottom:530,extendWith:'mirror'}).modulate({brightness:.82})
await layer('sky',[await put(wall,0,0),await put(S('window.png').extract({left:899,top:80,width:173,height:236}).flop(),4023,80),await put(floor,0,675),await soft(ellipse(2048,674,3500,35,.77),21)])
await layer('far',[await soft(ellipse(2048,816,505,48,.9),25),await put(S('chest.png').resize(1110),1493,109)])
let track=''
const y=x=>1120+66*(1+Math.cos(Math.PI*Math.min(1,Math.abs(x-2048)/625)))
for(let x=0;x<4140;x+=54){
let v=y(x)
track+='<g transform="translate('+x+' '+v+')"><rect width="27" height="96" rx="5" y="-64" fill="#502015"/><rect width="27" height="86" rx="5" y="-64" fill="#da8941" stroke="#4a1e19" stroke-width="3"/></g>'
}
for(let [dy,w,col] of [[12,21,'#321319'],[5,17,'#815044'],[0,13,'#b4a193'],[-4,4,'#fff4cc']])for(let k of [-47,0]){
let line=''
for(let x=-20;x<4120;x+=8)line+=(line?'L':'M')+x+' '+(y(x)+k+dy)
track+='<path d="'+line+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>'
}
let city=S('castle.png').modulate({brightness:.79})
await layer('mid',[await soft(ellipse(630,922,789,54,.92)+ellipse(3500,911,781,57,.89),26),await put(city.clone().resize(1640),-190,127),await put(city.clone().resize(1450).flop(),2690,214),await soft(ellipse(3420,1104,730,45,.87),19),svg(track),await put(S('train.png').resize(1390),2650,686)])
await layer('near',[await soft(ellipse(2048,1880,846,113,.93)+ellipse(540,1875,435,57,.92)+ellipse(3542,1844,214,44,.97),32),await put(S('drum.png'),962,1300),await put(S('toys.png').extract({left:0,top:0,width:887,height:887}),118,1048),await put(S('toys.png').extract({left:887,top:0,width:887,height:887}),3127,1046)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
