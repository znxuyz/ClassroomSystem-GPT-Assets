// Run from source with sharp 0.34+ 
const S=require('sharp'),W=4096,H=2048,P='../Y2-01-',V='../../../../previews/Y2-01/'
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
let clouds=await Promise.all(['dawn.png','sky.png'].map(n=>S(n).removeAlpha().raw().toBuffer()))
let air=Buffer.alloc(W*H*3)
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let f=Math.max(0,Math.min(1,(x-1700)/660)),h=Math.min(y,886),a=(h*1774+Math.min(x,1773))*3,b=(h*1774+Math.max(x-2322,0))*3
 let q=Math.min(1,Math.max(0,(y-735)/152)),p=Math.min(1,Math.max(0,(y-887)/1161))
 for(let c=0;c<3;c++)air[(y*W+x)*3+c]=(1-q)*(clouds[0][a+c]*(1-f)+clouds[1][b+c]*f)+q*([242,186,173][c]-p*90)
}
await layer('sky',[{input:air,raw:{width:W,height:H,channels:3}}])
let arch=''
for(let x of [372,1140,2956,3724]){
let path='M-380 888V370A380 380 0 0 1 380 370V888M0 888V0M-190 888V370Q-190 215 0 110Q190 215 190 370V888M-380 370H380M-272 105Q0 174 0 370Q0 174 272 105'
arch+='<g transform="translate('+x+' 0)"><path fill="#51403b" d="M-400 888V0H400V888H380V370A380 380 0 0 0 -380 370V888Z"/>'
for(let [k,w] of [['#432037',16],['#ab632f',12],['#ffc775',5],['#fff4cb',1]])arch+='<path fill="none" stroke="'+k+'" stroke-width="'+w+'" d="'+path+'"/>'
arch+='</g>'}
arch+='<rect y="839" width="4096" height="70" fill="#684138"/><rect y="846" width="4096" height="8" fill="#ffcb80"/>'
await layer('far',[svg(arch),await put(S('door.png').resize(1030),1533,-106)])
let floor=Buffer.alloc(W*H*4),seed=979
for(let y=900;y<H;y++)for(let x=0;x<W;x++){
 const u=x-2048,v=y-900,t=v+290,dx=Math.abs(u),j=(y*W+x)*4
 seed=seed*16807%2147483647
 const d=dx/t,light=Math.exp(-((u/t)**2)*1.7),z=Math.min(1,v/36)
 let l=42*light+22*Math.cos(u*.004)+Math.sin(y*.19+Math.sin(x*.011))*3+9*(seed/2147483647-.5)-v*.033-50*(1-z)
 l+=Math.exp(-(((u+v*.8-820)/460)**2))*42
 if(Math.abs(Math.sin(4000/t))<.012||Math.abs(Math.sin(d*2.3))<.007)l-=20
 if(Math.abs(d-1.07)<.013||Math.abs(d-1.12)<.004){l+=Math.sin(d*243)*32; l-=28}
 ;[192,145,122].forEach((c,i)=>floor[j+i]=Math.min(255,Math.max(0,c+l+(i==2?v*.022:0))))
 floor[j+3]=255
}
const reflection=await S(P+'far.png').flip().resize(4096,1150).blur(13).ensureAlpha().raw().toBuffer()
for(let y=900;y<H;y++)for(let x=0;x<W;x++){
let j=(y*W+x)*4,k=((y-900+640)*W+x)*4
if(k<reflection.length)for(let c=0;c<3;c++)floor[j+c]+=(reflection[k+c]-floor[j+c])*.35*Math.min(1,(1410-y)/260)*reflection[k+3]/255
}
let shade='<path fill="#301023" opacity=".65" d="M0 920H1280L320 1610H0ZM4096 920H2816L3750 1630H4096Z"/>'
await layer('mid',[{input:floor,raw:{width:W,height:H,channels:4}},await soft(shade,34),await put(S('left.png'),0,306),svg('<path d="M3035 781V0M3210 604V0M3596 382V0" stroke="#74422b" stroke-width="6"/>'),await put(S('right.png'),2842,306)])
await layer('near',[await soft(ellipse(2000,1816,987,183,.58)+ellipse(145,1860,450,149,.8)+ellipse(3951,1860,450,149,.8),48),await soft(ellipse(2048,1794,893,161,.9),14),await put(S('nest.png').resize(1840),1140,1266),await put(S('pod.png'),-194,-148),await put(S('pod.png').flop(),3566,-148)])
let layers=['sky','far','mid','near'].map(n=>({input:P+n+'.png'}))
await layer('full',layers)
await S(P+'full.png').resize(1024).webp({quality:94}).toFile(V+'scene.webp')
})()
