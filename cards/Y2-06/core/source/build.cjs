const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-06/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-06-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
let im=await loadImage('cast.png'),post=await loadImage('../../scene/source/post.png')
let frame=canvas(),bell=canvas(),log=canvas(),pin=canvas(),qi=canvas(),g=frame.getContext('2d')
for(let x of [281,1740])g.drawImage(post,x-270,221,540,1620)
g.save();g.translate(63,420);g.rotate(-Math.PI/2);g.drawImage(post,0,270,724,1500,0,0,400,960);g.translate(0,1920);g.scale(1,-1);g.drawImage(post,0,270,724,1500,0,0,400,960);g.restore()
g=bell.getContext('2d');g.drawImage(im,0,0,980,1240,229,338,980,1240)
g=pin.getContext('2d')
for(let x of [723,1269,1584]){
 let w=x==723?58:35
 let grad=g.createLinearGradient(x-w/2,0,x+w/2,0)
 ;['#461f0b','#ce8a37','#ffeda3','#bb6527','#562b18'].forEach((c,j)=>grad.addColorStop(j/4,c))
 g.fillStyle=grad;g.beginPath();g.roundRect(x-w/2,206,w,x==723?258:100,w/2);g.fill()
 for(let y of x==723?[225,439]:[249]){
 let h=g.createRadialGradient(x-9,y-10,1,x,y,w*.67)
 h.addColorStop(0,'#fff9aa');h.addColorStop(.5,'#dc8a2c');h.addColorStop(1,'#532209')
 g.fillStyle=h;g.beginPath();g.arc(x,y,w*.67,0,7);g.fill()}
}
g=log.getContext('2d');g.translate(1500,1286);g.rotate(Math.PI/2);g.drawImage(im,985,0,269,1240,-73,-336,145,670)
function edge(c,right){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,rows=[]
 for(let y=1200;y<1360;y++){
 let xs=[];for(let x=0;x<N;x++)if(a[(x+y*N)*4+3]>127)xs.push(x)
 rows.push(right?Math.max(...xs):Math.min(...xs))}
 return rows}
let r=edge(bell,true),l=edge(log,false),dx=Math.max(...r.map((v,i)=>v-l[i]))+1,j=r.findIndex((v,i)=>v-l[i]+1==dx),hit=[r[j],1200+j]
console.log(dx,hit)
let striker=canvas();g=striker.getContext('2d');g.drawImage(log,dx,0)
let anchors=[1500+dx-147,1500+dx+168]
for(let x of anchors){
 for(let [w,c] of [[16,'#462415'],[12,'#b57630'],[5,'#ffcf7d']]){
 g.beginPath();g.moveTo(x,247);g.lineTo(x,1246);g.lineWidth=w;g.strokeStyle=c;g.setLineDash(w==5?[5,4]:[]);g.stroke()}}
g=qi.getContext('2d')
for(let i=0;i<15;i++){
 g.strokeStyle=['#ffe386','#78ffba','#fcffdf'][i%3];g.shadowColor=g.strokeStyle;g.shadowBlur=24;g.lineWidth=9-i*.5;g.beginPath();g.arc(...hit,425+i*16,i*2,i*2+(i?1.75:6.3));g.stroke()}
for(let [c,n,p] of [[frame,'stand',[1024,1840]],[bell,'bell',[723,439]],[pin,'pin',[723,439]],[striker,'bell-striker',[1500+dx,247]],[qi,'qi-ring',hit]])save(c,n,p)
meta.hit=hit;meta.ropeAnchors=anchors;meta.motion='Translate striker (999 sin(a),999 (cos(a)-1)), maintain horizontal log, redraw ropes to fixed anchors. Approach from +0.14 rad to zero then withdraw. Bell clockwise +4 deg after contact. Scale ring at hit.'
for(let i=0;i<3;i++){
 let c=canvas();g=c.getContext('2d');g.drawImage(frame,0,0);g.save();g.translate(723,439);g.rotate(i==2?.07:0);g.drawImage(bell,-723,-439);g.restore()
 let a=[.14,0,.088][i],x=999*Math.sin(a),y=999*(Math.cos(a)-1)
 g.drawImage(striker,0,1218,N,830,x,1218+y,N,830)
 for(let u of anchors){g.beginPath();g.moveTo(u,247);g.lineTo(u+x,1246+y);g.strokeStyle='#ac753c';g.lineWidth=14;g.stroke()}
 g.drawImage(pin,0,0)
 if(i){g.translate(...hit);g.scale(i==1?.26:1,i==1?.26:1);g.drawImage(qi,-hit[0],-hit[1])}
 save(c,['normal','impact','glow'][i],hit)
 q.fillStyle=['#212839','#f6ebdc','#232431'][i];q.fillRect(i*400,0,400,400);q.drawImage(c,i*400,0,400,400)}
fs.writeFileSync('../assembly.json',JSON.stringify(meta,null,2));fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'))
})()
