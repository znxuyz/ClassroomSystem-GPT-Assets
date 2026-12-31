// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-05-',V='../../../../previews/Y2-05/'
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
let wall=()=>S('wall.png').modulate({brightness:.74})
await layer('sky',[svg('<rect width="4096" height="2048" fill="#205276"/>'),await put(wall(),1280,0),await feather(wall(),0,0,x=>(1535-x)/240),await feather(wall().flop(),2560,0,x=>x/240)])
await layer('far',[await feather(S('arch.png').modulate({brightness:.89}),1280,0,(x,y)=>Math.min(x/202,(1535-x)/202,(1023-y)/105))])
const {createCanvas}=require('@napi-rs/canvas'),a=createCanvas(W,H),g=a.getContext('2d')
let seed=304,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
function rail(y,i){
 let t=y-1382
 return i?893-2.02*t+.00073*Math.max(0,t)**2:733-2.4*(y-1373)+.00094*Math.max(0,t)**2}
for(let side of [1,-1]){
g.save();if(side<0){g.translate(W,0);g.scale(-1,1)}
for(let y=964;y<1960;y+=Math.max(5,(y-846)*.088)){
 let s=(y-846)/536,x=rail(y,0),w=rail(y,1)-x
 g.save();g.translate(x,y+12*s);g.transform(1,.055,-2,1,0,0)
 for(let [c,dy] of [['#100e13',8],['#4f3832',0],['#98705a',-2]]){
 g.fillStyle=c;g.fillRect(-w*.28,dy*s,w*1.56,c=='#98705a'?1.6*s:15*s)}
 for(let j=0;j<14;j++){g.fillStyle=j%2?'#1108137d':'#d8b98e48';g.fillRect(w*(rnd()-.27),rnd()*14*s,rnd()*.54*w,.8*s)}
 for(let u of [-12,w+12]){g.fillStyle='#211c23';g.fillRect(u-5*s,1,9*s,7*s);g.fillStyle='#ffe0ac';g.fillRect(u-5*s,1,6*s,2*s)}
 g.restore()}
for(let i of [0,1])for(let [dy,width,c] of [[14,22,'#0c0e1c'],[9,18,'#744a39'],[5,14,'#342e36'],[0,19,'#be8f72'],[0,13,'#554a4b'],[-1,5,'#c3d3df']]){
g.beginPath()
for(let j of [1,-1])for(let l=0;l<=1100;l+=4){
 let y=j==1?964+l:2064-l,s=(y-846)/536
 g.lineTo(rail(y,i)+j*s*width*.5,y+dy*s)}
g.fillStyle=c;g.fill()}
g.restore()}
g.fillStyle='#0b0d17';g.beginPath();g.ellipse(856,1284,28,39,0,0,Math.PI*2);g.fill()
let road=[]
for(let i of [0,1,2]){
let floor=()=>i==1?S('floor.png').flop():S('floor.png')
for(let j of [0,1])road.push(await feather(floor().modulate({brightness:j?.82:.65}),[0,2322,1161][i],j?1161:944,(x,y)=>Math.min(i==2?Math.min(x,1773-x)/385:1,y/(j?369:60))))}
let fog=await soft('<ellipse cx="2048" cy="967" rx="1270" ry="48" opacity=".73" fill="#659fc5"/>',42)
await layer('mid',[...road,{input:a.toBuffer('image/png')},fog,await soft(ellipse(655,1124,580,44,.85)+ellipse(3462,1157,540,42,.87),15),await put(S('ore.png').resize(1170).modulate({brightness:.88}),53,666),await put(S('ore.png').flop().resize(1080).modulate({brightness:.87}),2911,735),await soft(ellipse(846,1360,221,36,.8),14),await put(S('cart.png').resize(416),650,994)])
await layer('near',[await soft(ellipse(2048,1715,1100,139,.96),30),await put(S('stage.png').modulate({brightness:.81}),962,1204),await put(S('column.png'),-350,-45),await put(S('column.png').flop(),3722,-87)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
