const S=require('sharp'),P='../Y2-12-traverse',V='../../../../previews/Y2-12/'
;(async()=>{
const width=2560,height=1440,raw={width,height,channels:3}
let buf=Buffer.alloc(width*height*3),a=await S('overhead.png').removeAlpha().raw().toBuffer()
let white=0
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
 let dx=x-1280,dy=y-720,r=Math.hypot(dx,dy*1.778),s=Math.max(0,r-380),k=1/(1+.00061*s*s/(s+150)),angle=(1-k)*.72
 let u=836+k*(dx*Math.cos(angle)-1.778*dy*Math.sin(angle)),v=470+k*(dy*Math.cos(angle)+dx*Math.sin(angle)/1.778)
 function fold(q,n){let d=q-n/2,h=n*.36;return Math.abs(d)<h?q:n/2+Math.sign(d)*(h+n*.14*Math.tanh((Math.abs(d)-h)/(n*.14)))}
 u=fold(u,1670);v=fold(v,939)
 let i=(Math.floor(v)*1672+Math.floor(u))*3,f=u%1,g=v%1,j=(y*width+x)*3
 for(let c=0;c<3;c++,i++)buf[j+c]=Math.round((1-.28*(1-k))*((1-g)*((1-f)*a[i]+f*a[i+3])+g*((1-f)*a[i+5016]+f*a[i+5019])))
 if(Math.min(...buf.subarray(j,j+3))>250)white++
}
console.log('near white pixels',white)
await S(buf,{raw}).png().toFile(P+'.png')
await S(P+'.png').webp({quality:96}).toFile(P+'.webp')
await S(P+'.webp').resize(900).webp().toFile(V+'traverse.webp')
})()
