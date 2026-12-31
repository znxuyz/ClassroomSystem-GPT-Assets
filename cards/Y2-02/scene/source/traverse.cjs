// Procedural axial view just inside the funnel rim, sRGB channels
const sharp=require('sharp'),width=2560,height=1440,b=Buffer.alloc(width*height*3),{sin,cos,PI,hypot,atan2,exp,pow}=Math
let seed=43791,rand=()=>((seed=seed*16807%2147483647)/2147483647)
const g=x=>exp(-x*x),sat=x=>Math.min(1,Math.max(0,x))
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
let X=(x-1280)/1340,Y=(y-706)/770,r=hypot(X,Y),a=atan2(Y,X),k=(width*y+x)*3
let curve=a+1.9*(1-r)+.16*sin(3*a+6*r)*(1-r)
let phase=((curve/(2*PI)+2)%1)*8,stops=[.74,.53,.15,.075,-.09,-.16,-.02,-.18,-.26]; let h=stops[phase|0]+(stops[(phase|0)+1]-stops[phase|0])*(phase%1)
let lines=sin(62*curve+13*r)+.33*sin(139*curve+14*r)+.15*sin(380*curve-12*r)
let brush=(rand()-.5)*(.14+.09*r)
let gloss=pow(Math.max(0,cos(curve*7+2.2*r+.45*sin(9*curve))),24)*.28
let v=.99-.38*g((r-.94)/.14)-.35*g((r-.12)/.17)+.08*lines+brush
let tint= .32*g((r-.28)/.17)+gloss+.6*g((r-.982)/.009)+.32*g((r-.957)/.006)
let throat=sat((r-.07)/.13),flare=g((r-.13)/.024)*.51
let metal=.72+.19*sin(9*a+.4)+.15*cos(22*a)+.16*cos(r*80)+.14*brush+.6*g((r-1.002)/.006)+.34*g((r-1.11)/.004)
let u=(a*20/PI/2),n=Math.round(u),d=hypot((u-n)*.34,r-1.06)
if(d<.032)metal=d>.026?.24:.44+g((d-.021)/.004)*.42+.7*g((d-.01)/.01)*(.5+.5*sin(atan2(r-1.06,(u-n)*.34)+a))
for(let j=0;j<3;j++){
let chroma=sat(Math.abs(6*((h+3-j/3)%1)-3)-1)
let c=r<.993?(v*(.087+chroma*.9)+tint)*throat+.06+flare*[1,.75,.19][j]:metal*[1,.66,.26][j]+.68*Math.max(0,metal-.9)
b[k+j]=Math.round(255*sat(c))
}}
let sparks=''
for(let i=0;i<360;i++){
 let a=rand()*6.283,r=.14+.8*rand(),t=rand()*.045
 const at=q=>[1280+1340*(r+q)*cos(a+1.9*q),706+770*(r+q)*sin(a+1.9*q)]
 sparks+='<path d="M'+at(0)+' Q'+at(t*.5)+' '+at(t)+'" stroke="white" stroke-opacity="'+rand()+'" stroke-width="'+(.3+rand()*3)+'" stroke-linecap="round" fill="none"/>'
}
;(async()=>{
let im=await sharp(b,{raw:{width,height,channels:3}}).composite([{input:Buffer.from('<svg width="2560" height="1440">'+sparks+'</svg>')}]).png().toBuffer()
require('fs').writeFileSync('../Y2-02-traverse.png',im)
await sharp(im).webp({quality:96}).toFile('../Y2-02-traverse.webp')
await sharp(im).resize(800).png().toFile('../../../../previews/Y2-02/traverse.png')
})()
