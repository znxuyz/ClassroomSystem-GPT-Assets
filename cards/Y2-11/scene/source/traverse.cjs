const S=require('sharp'),P='../Y2-11-traverse',V='../../../../previews/Y2-11/'
;(async()=>{
const w=2560,h=1440,a=await S('interior.png').removeAlpha().raw().toBuffer(),b=Buffer.alloc(w*h*3)
function coord(x,extra,edge){
 if(x>edge+extra)return x-extra
 const t=x/(edge+extra)
 return edge===130?edge*t:edge*Math.pow(t,(edge+extra)/edge)
}
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const u=x<1280?coord(x,393,130):1773-coord(w-1-x,393,130)
 let v=y<700?coord(y,253,290):886-coord(h-1-y,300,132)
 const i=(Math.floor(v)*1774+Math.floor(u))*3,k=(y*w+x)*3,f=u%1,g=v%1
 for(let j=0;j<3;j++){
 let q=i+j
 b[k+j]=Number.isInteger(u)&&Number.isInteger(v)?a[q]:Math.round((1-g)*((1-f)*a[q]+f*(a[q+3]||0))+g*((1-f)*(a[q+5322]||0)+f*(a[q+5325]||0)))
 }
}
const raw={width:w,height:h,channels:3},im=S(b,{raw})
const blurred=await im.clone().blur(10).raw().toBuffer()
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let t=Math.max(0,1-Math.min(x/540,(2559-x)/540,y/505,(1439-y)/400))
 for(let j=0;j<3;j++){let k=(w*y+x)*3+j;b[k]=Math.round((1-t*.45)*(t*blurred[k]+(1-t)*b[k]))}
}
await S(b,{raw}).png().toFile(P+'.png')
await S(P+'.png').webp({quality:96}).toFile(P+'.webp')
await S(P+'.webp').resize(910).webp().toFile(V+'traverse.webp')
const crop=async(src,left,top)=>S(src).extract({left,top,width:1480,height:450}).raw().toBuffer()
if(!(await crop('interior.png',147,300)).equals(await crop(P+'.png',540,553)))throw Error('detail')
})()
