// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-03-',V='../../../../previews/Y2-03/'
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
;(async()=>{
let wall=()=>S('wall.png').modulate({brightness:.73})
await layer('sky',[svg('<rect width="4096" height="2048" fill="#0b3648"/>'),await put(wall(),0,-44),await put(wall().flop(),2560,-44),await put(S('dome.png'),1161,0),svg('<defs><linearGradient id="m" x2="0" y2="1"><stop stop-color="#4096b6" stop-opacity="0"/><stop offset="1" stop-color="#346a8d"/></linearGradient></defs><rect y="690" width="4096" height="210" fill="url(#m)"/>')])
let f=await put(S('flower.png').resize(932).modulate({brightness:.91,saturation:.88}),1582,107)
let fog=await soft('<ellipse cx="2080" cy="850" rx="1290" ry="152" fill="#4dc2ff" opacity=".21"/>',82)
let gl=await soft('<ellipse cx="2048" cy="450" rx="394" ry="173" fill="#bf97ff" opacity=".5"/>',69)
let left=await put(S('left.png').modulate({brightness:.86}),96,395),right=await put(S('right.png').modulate({brightness:.88}),2746,344)
let slate=Buffer.alloc(W*H*4),seed=555
let reflect=await base().composite([left,right]).png().toBuffer()
reflect=await S(reflect).blur(8).raw().toBuffer()
const {sin,cos,exp,abs,floor}=Math
for(let y=840;y<H;y++)for(let x=0;x<W;x++){
 let u=x-2048,t=y-676,k=4*(y*W+x),d=u/t
 seed=seed*16807%2147483647
 let rand=seed/2147483647
 let wave=sin(y*.36+x*.022)+sin(y*.84+x*.031)+sin(y*.14+x*.016)
 let depth=2150/t,side=d*2.08,noise=sin(floor(depth)*178+floor(side)*88)
 let l=17*rand+6*noise+2.5*wave+sin(x*.011+y*.13)*3
 if(depth%1<.031||abs(side-Math.round(side))<.008)l-=23
 let edge=abs(u),j=4*(Math.max(0,Math.min(2047,floor(2*(997+(edge-700)*.56)-y+wave*6)))*W+Math.max(0,Math.min(4095,x+floor(9*wave))))
 let ref=reflect[j+3]/255*(.31+.084*wave),shine=exp(-(((u-148)/245)**2))*(18+wave*6+rand*21)
 for(let c=0;c<3;c++)slate[k+c]=Math.max(0,Math.min(255,[8,33,60][c]+l+shine*[.39,.86,1][c]+ref*reflect[j+c]))
 slate[k+3]=Math.round(255*Math.min(1,(y-840)/59))
}
let shade=await soft('<path fill="#001026" opacity=".9" d="M130 1330L1370 972L1440 1030L441 1600L110 1540ZM3990 1300L2710 972L2640 1050L3700 1560L3990 1510Z"/>',38)
await layer("far",[{input:slate,raw:{width:W,height:H,channels:4}},await soft(ellipse(2048,994,437,50,.89),17),gl,f,fog])
await layer("mid",[shade,left,right])
await layer('near',[await soft(ellipse(2048,1744,1060,190,.88),43),await put(S('leaf.png').modulate({brightness:.87}),944,1249),await put(S('vine.png'),-70,-27),await put(S('vine.png').flop(),3450,-119)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
