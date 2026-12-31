const {createCanvas,loadImage}=require('@napi-rs/canvas')
;(async()=>{for(let p of require('../rig.json').layers.slice(1,3)){
let im=await loadImage('../Y2-03-'+p.n+'.png'),g=createCanvas(2048,2048).getContext('2d')
g.drawImage(im,0,0);let a=g.getImageData(0,0,2048,2048).data,min=2048
for(let k=0;k<=58;k++){
let angle=Math.sign(p.clockwiseDegrees)*k*Math.PI/180,s=Math.sin(angle),c=Math.cos(angle)
for(let i=3;i<a.length;i+=4)if(a[i]){
let x=((i>>2)%2048)-1024,y=(i>>13)-1278,u=x*c-y*s+1024,v=x*s+y*c+1278
min=Math.min(min,u,v,2047-u,2047-v)
}}
if(min<2)throw Error(p.n)
console.log(p.n,min)}
})()
