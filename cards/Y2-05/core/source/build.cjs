const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-05/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-05-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
const root=await loadImage('base.png'),im=await loadImage('gems.png')
const pieces=[[0,797,1300,-24,.91],[2,1234,1301,26,.88],[1,1024,1327,0,1],[1,752,1358,-51,.62],[0,1252,1358,52,.58],[2,870,1390,-17,.48],[0,1150,1395,18,.51]]
let base=canvas(),light=canvas(),foot=[1024,1794],pivot=[1024,1344]
base.getContext('2d').drawImage(root,137,1050);save(base,'bedrock',foot)
function grow(g,p){
let [i,x,y,r,s]=p;g.save();g.beginPath();g.rect(0,0,2048,y-16);g.clip();g.translate(x,y+75);g.rotate(r*Math.PI/180);g.scale(s,s)
g.drawImage(im,512*i,0,512,1024,-256,-1014,512,1024);g.restore()}
const px=p=>Math.round(p[1]+91*Math.tan(p[3]*Math.PI/180));let group=canvas(),gl=light.getContext('2d')
for(let [i,p] of pieces.entries()){
let c=canvas(),[type,x,y,r,s]=p;grow(c.getContext('2d'),p);save(c,'point-'+i,[px(p),y-16])
meta.layers.at(-1).bakedAngle=r;meta.layers.at(-1).sourceCell=type
group.getContext('2d').drawImage(c,0,0)
let h=(type==1?982:908)*s,u=x+h*Math.sin(r*Math.PI/180),v=y+75-h*Math.cos(r*Math.PI/180)
for(let [X,Y,R,col] of [[u,v,121,'#cafcff'],[x,y-62,154,'#17ffff']]){
let f=gl.createRadialGradient(X,Y,0,X,Y,R);f.addColorStop(0,col+(X==x?'66':'ba'));f.addColorStop(1,col+'00');gl.fillStyle=f;gl.fillRect(X-R,Y-R,R*2,R*2)}
gl.save();gl.translate(u,v);gl.rotate(.25);gl.fillStyle='#ffffffda'
for(let j=0;j<4;j++){gl.rotate(Math.PI/2);gl.beginPath();gl.moveTo(-6,0);gl.lineTo(0,102*s);gl.lineTo(6,0);gl.fill()}gl.restore()}
save(light,'facet-glow',pivot)
save(group,'crystal-shards',pivot)
for(let k=0;k<3;k++){
let a=canvas(),g=a.getContext('2d');g.drawImage(base,0,0)
if(k==0)pieces.forEach((p,i)=>{let s=.34+.12*(i%3);g.save();g.translate(px(p),p[2]-16);g.scale(s,s);g.translate(-px(p),16-p[2]);grow(g,p);g.restore()})
else g.drawImage(group,0,0)
if(k===2)g.drawImage(light,0,0)
save(a,['growth','crystal-cluster','charged'][k],foot)
q.fillStyle=['#192134','#e6e1df','#191934'][k];q.fillRect(k*400,0,400,400);q.drawImage(a,k*400,0,400,400)}
meta.references=meta.layers.splice(9);meta.sourceCellSize=[512,1024];meta.growth='Scale each point about its pivot from 0 to 1. Angles baked. crystal-shards replaces all seven points.'
fs.writeFileSync('../rig.json',JSON.stringify(meta,null,2));fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'))
})()
