const S=require('sharp')
;(async()=>{
for(let [n,x,y] of [['weather-vane',1024,1194],['lightning-core',1024,1192],['lightning-core',1024,658],['stormcloud',1024,658]]){
let a=await S('../Y2-04-'+n+'.png').extract({left:x-2,top:y-2,width:5,height:5}).raw().toBuffer()
let max=Math.max(...a.filter((v,i)=>i%4==3));console.log(n,x,y,max);if(max<160)throw Error(n)}
await S('../Y2-04-normal.png').composite([{input:'../Y2-04-lightning-core.png'}]).png().toBuffer().then(a=>S(a).extract({left:734,top:548,width:580,height:750}).flatten({background:'#14233b'}).png().toFile('../../../../previews/Y2-04/strike.png'))
})()
