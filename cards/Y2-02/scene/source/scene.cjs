// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-02-',V='../../../../previews/Y2-02/'
const base=(color='#0000')=>S({create:{width:W,height:H,channels:4,background:color}})
const svg=d=>({input:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="4096" height="2048">'+d+'</svg>')})
async function put(im,x,y){
 let input=await im.png().toBuffer(),{width,height}=await S(input).metadata()
 if(x<0||y<0||x+width>W||y+height>H)input=await S(input).extract({left:Math.max(0,-x),top:Math.max(0,-y),width:Math.min(width,W-x)+Math.min(x,0),height:Math.min(height,H-y)+Math.min(y,0)}).png().toBuffer()
 return {input,left:Math.max(x,0),top:Math.max(y,0)}
}
const layer=async(n,a)=>base().composite(a).png().toFile(P+n+'.png')
async function soft(d,r){return {input:await S(svg(d).input).blur(r).png().toBuffer()}}
const ellipse=(x,y,w,h,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="#321124" opacity="'+o+'"/>'
;(async()=>{
let hall=S('hall.png')
let backdrop=await put(hall,1219,0)
await layer('sky',[svg('<rect width="4096" height="2048" fill="#eabf96"/>'),await put(S('wall.png'),-268,-150),backdrop,await put(S('wall.png'),2827,-150)])
let support=[]
for(let x of [1230,2866]){
 support.push(await put(S('post.png').resize(415),x-207,-285))
}
let beam='<defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#ffd778"/><stop offset=".1" stop-color="#966028"/><stop offset=".2" stop-color="#228486"/><stop offset=".85" stop-color="#093640"/><stop offset="1" stop-color="#bf8847"/></linearGradient></defs>'
for(let y of [48,198])beam+='<rect y="'+y+'" width="4096" height="94" fill="url(#b)"/>'
await layer('far',[svg(beam),...support,await put(S('inlet.png').resize(1640),1228,-18)])
let raw=await hall.removeAlpha().raw().toBuffer(),floor=Buffer.alloc(W*H*4)
let seed=501
for(let y=836;y<H;y++)for(let x=0;x<W;x++){
 let u=x-2048,t=y-718,d=u/t,k=(y*W+x)*4
 seed=seed*16807%2147483647
 let z=Math.max(0,Math.min(1,(y-870)*.016)),sun=Math.max(0,Math.sin(4800/t)*9)*Math.max(0,Math.sin((u+t*.96)/t*10)*8)
 let l=(seed/2147483647-.5)*8+sun*.61-26*Math.min(1,Math.abs(d)*.36)-t/80+10*Math.cos(u*.007)
 if(Math.abs(Math.sin(3190/t))<.014||Math.abs(Math.sin(d*2.44))<.009)l-=23
 let idx=3*(Math.min(947,y)*1659+Math.min(1658,Math.abs(829+u%1659)))
 for(let c=0;c<3;c++){
 let value=[222,186,155][c]+l
 if(Math.abs(Math.abs(d)-1.256)<.011||Math.abs(Math.abs(d)-1.31)<.004)value=[179,116,46][c]+l+48*Math.sin(d*289)
 floor[k+c]=Math.max(0,Math.min(255,raw[idx+c]*(1-z)+z*value))
 }
 floor[k+3]=255
}
let shade='<path fill="#361827" opacity=".52" d="M170 1060L1370 1040L1420 1080L450 1500H170ZM3910 1100L2730 1000L2650 1045L3660 1570H3900Z"/>'
await layer('mid',[{input:floor,raw:{width:W,height:H,channels:4}},await soft(shade,36),await put(S('fruit.png'),156,232),await put(S('pencil.png'),2686,304)])
let feet=ellipse(2048,1738,724,176,.76)
for(let x of [1424,2672])feet+=ellipse(x,1912,134,32,.85)
for(let x of [1293,2803])feet+=ellipse(x,1719,90,29,.8)
await layer('near',[await soft(ellipse(1990,1796,906,181,.44)+ellipse(120,1895,423,104,.8)+ellipse(3976,1895,423,104,.8),51),await soft(feet,14),await put(S('bench.png').resize(1700),1198,1318),await put(S('post.png'),-154,-236),await put(S('post.png').flop(),3526,-236)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
