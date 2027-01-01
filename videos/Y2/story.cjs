const fs=require('fs'),{sin,cos,PI}=Math
function ease(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
module.exports=async({c,m,id,asset,atlas,glow,alpha,read})=>{
 const bg=await asset('scene','full'),title=await asset('title','title',1000),top=await asset('pack','pack-top',500),body=await asset('pack','pack-body',500)
 const door=[3,9].includes(m),gate=await asset('scene',door?'traverse-back':'traverse')
 let left,right,frame
 if(door){
 left=await asset(m===3?'scene':'core',m===3?'traverse-left':'door-left')
 right=await asset(m===3?'scene':'core',m===3?'traverse-right':'door-right')
 if(m===9)frame=await asset('scene','traverse-frame')
 }
 const fx=await atlas(fs.readdirSync('vfx/'+id).find(n=>!['rare','ambient'].includes(n)&&fs.existsSync('vfx/'+id+'/'+n+'/manifest.json'))),rare=await atlas('rare')
 const dir='cards/'+id+'/core/',names=fs.readdirSync(dir),rig=JSON.parse(fs.readFileSync(dir+names.find(n=>n.endsWith('.json'))))
 const im={},pivots=Object.fromEntries((rig.layers||[]).map(l=>[l.n,l.pivot]))
 for(const n of names.filter(n=>n.endsWith('.png')))im[n.slice(6,-4)]=await read(dir+n,960)
 const skate=[]
 if(m===7)for(let j=1;j<=49;j++)skate.push(await read('/tmp/skate/'+String(j).padStart(4,'0')+'.png'))
 function part(n,a=1,dx=0,dy=0,r=0,s=1,[x,y]=pivots[n]||[1024,1024]){
 if(a<=0||s<=0)return
 c.save();c.globalAlpha*=a;c.translate(x+dx,y+dy);c.rotate(r);c.scale(s,s);c.drawImage(im[n],-x,-y,2048,2048);c.restore()
 }
 function action(f){
 const e=(a,b)=>ease((f-a)/(b-a)),lit=e(137,155),bang=e(155,176)
 switch(m){
 case 1:
 if(f<156){let r=.052*sin(f*.64)*(1-e(149,156));part('egg',1,0,0,r,1,rig.pivot);part('egg-cracks',lit,0,0,r,1,rig.pivot)}
 else rig.offsets.forEach(([x,y],i)=>part('egg-'+(i+1),1,x*bang*5,y*bang*5+480*bang**2,(i-2)*bang*.4,1,rig.impact))
 break
 case 2:
 part('mixer');part('mixer-glow',lit);part('mixer-rotor',1,0,0,.012*(f-110)**2,1,rig.pivot)
 ;['orange','pencil','gear'].forEach((n,i)=>{let v=e(112+i*9,130+i*9);part('mixer-'+n,sin(v*PI)**.35,(i-1)*510*(1-v),-1010+606*v,v*4,.26)})
 part('mixer-lip');break
 case 3:
 part('vine');part('petal-left',1,0,0,-1.012*e(124,153));part('petal-right',1,0,0,1.012*e(124,153));part('bud');part('pollen-glow',lit);break
 case 4:
 for(const k of [-1,1])part('bank-'+(k<0?'left':'right'),1,k*55*(1-e(115,140)))
 part('stormcloud');part('weather-vane');part('branches',e(143,150));part('lightning-core',e(146,151));part('contact',e(150,155));break
 case 5:
 part('bedrock');for(let i=0;i<7;i++)part('point-'+i,1,0,0,0,e(114+i*3,135+i*3));part('facet-glow',lit);break
 case 6:{
 let theta=.14*(1-e(130,149)+e(149,168)),dx=999*sin(theta),dy=999*(cos(theta)-1)
 part('stand');part('bell',1,0,0,.0698*sin(PI*e(149,173)))
 for(const x of rig.ropeAnchors){
 for(const [w,col] of [[19,'#592b0c'],[10,'#e89b40'],[3,'#ffe49c']]){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,249);c.lineTo(x+dx,1248+dy);c.stroke()}}
 c.save();c.beginPath();c.rect(0,1195+dy,2048,850);c.clip();part('bell-striker',1,dx,dy);c.restore()
 part('pin');part('qi-ring',e(149,152),0,0,0,e(149,162));break}
 case 7:c.drawImage(skate[Math.min(48,Math.max(0,f-114))],0,0,2048,2048);break
 case 8:
 part('neon-sign');part('steamer');for(let i=1;i<=3;i++)part('tube-'+i,e(115+i*7,120+i*7))
 part('steam',lit,0,-180*bang);break
 case 9:
 for(const l of rig.layers.filter(l=>l.offset)){let q=1-e(115,143)+bang*3;part(l.n,1,l.offset[0]*q,l.offset[1]*q)}
 part('fracture',lit*(1-bang));part('rune-light',lit*(1-bang));break
 case 10:{
 part('pumpkin');part('light-left',e(119,126));part('light-right',e(126,133));part('light-mouth',e(133,141))
 for(let j=0;j<2;j++){
 for(let i=0;i<4;i++){let v=e(136+i*4,161+i*4);if((v>.14)===!!j)part('candy-'+i,e(136+i*4,141+i*4),-4+(i-1.5)*740*v,180-900*sin(v*2.3)+460*v*v,6*v,.18+.43*v)}
 if(!j)part('rim')}
 break}
 case 11:
 for(const l of rig.layers.filter(l=>l.phase)){let v=e(110+l.phase*3,121+l.phase*3);part(l.n,v,0,(l.phase>5?440:-520)*(1-v))}
 part('spindle',e(140,145));for(const n of ['tenon','windup-key'])part(n,e(141,146),0,0,e(145,158)*PI);break
 case 12:
 part('root');part('ribbon-back',e(128,152));part('cold-light',lit);part('ice-crystal',1,0,0,0,e(116,147));part('ribbon-front',e(132,155));break
 }
 }
 return f=>{
 const e=(a,b)=>ease((f-a)/(b-a)),push=e(14,56),land=e(55,80),z=1+2.6*push-2.53*land
 let fy=m===1?.19:.22,y=Math.min(0,540-1080*z*(.5+(fy-.5)*push+(.5-fy)*land))
 c.drawImage(bg,960-1080*z,y,2160*z,1080*z)
 if(f>36&&f<76){
 let g=.75+.63*e(40,77),v=e(44,63)
 c.save();alpha(e(36,50)*(1-e(62,76)));c.translate(960,540);c.scale(g,g);c.translate(-1280,-720)
 c.drawImage(gate,0,0)
 if(m===3){c.drawImage(left,-724*v,0);c.drawImage(right,1836+724*v,0)}
 if(m===9){c.save();c.beginPath();c.rect(1002,384,556,645);c.clip();c.drawImage(left,1002-278*v,384);c.drawImage(right,1280+278*v,384);c.restore();c.drawImage(frame,0,0)}
 c.restore()
 }
 glow(960,510,1250,.86*sin(PI*e(55,81)))
 let dim=.44*e(69,89)+.14*(1-e(18,36))
 c.fillStyle='rgba(9,12,36,'+dim+')';c.fillRect(0,0,1920,1080)
 if(f<35){alpha(1-e(16,35));c.drawImage(title,460,660-60*e(0,34));alpha(1)}
 if(f>=70&&f<126){
 let d=e(70,91),tear=e(98,114),exit=e(108,126)
 c.save();c.translate(960,-500+d*1000-37*sin(PI*e(91,98)));c.rotate((1-d)*-.27)
 glow(0,-264,480,tear*(1-exit))
 alpha(1-exit);c.drawImage(body,-250,-274+750*exit)
 c.save();alpha(1-tear);c.translate(755*tear,-470*tear);c.rotate(1.4*tear);c.drawImage(top,-250,-370);c.restore();c.restore()
 }
 let enter=e(107,124),leave=e(159,179),show=e(177,199)
 if(f>=107){
 const s=[0,800,875,770,720,790,800,1040,862,895,880,880,799][m]/2048
 let cy=m===7?445:510
 glow(960,cy,660,enter*(1-leave)*.65)
 if(f<179){
 c.save();alpha(enter*(1-leave));c.translate(960,cy+230*(1-enter));c.scale(s*(.56+.44*enter),s*(.56+.44*enter));c.translate(-1024,-1024);action(f);c.restore()
 }
 for(let i=0;i<44;i++){let u=((f-107)/46+i*.618)%1,a=i*2.4+u*.9,r=140+420*u
 glow(960+r*cos(a),cy+r*sin(a)*.76,5+12*(i%3),.8*sin(PI*u)*enter)}
 const [x,y0]=({1:[1052,1231],2:[1019,1130],3:[1024,1278],4:[1024,1192],6:[1095,1286],10:[1020,1220],11:[1416,1090]})[m]||[1024,1024]
 if(m===8)fx(f-156,1004,328,800)
 else fx(f-156,960+(x-1024)*s,m===7?645:cy+(y0-1024)*s,1110)
 if(f>=177){
 glow(960,530,710,.6*show)
 c.save();alpha(show);c.translate(960,536+8*sin((f-199)/13));let a=.68+.32*show;c.scale(a,a)
 c.fillStyle='#152044';c.strokeStyle='#ffdda4';c.lineWidth=7;c.beginPath();c.roundRect(-263,-391,526,782,28);c.fill();c.stroke()
 c.clip();c.drawImage(bg,-782,-391,1564,782);c.fillStyle='#11163480';c.fillRect(-263,-391,526,782)
 c.drawImage(im['egg mixer charged charged charged impact normal lit rune-tablet lit assembled assembled'.split(' ')[m-1]],-280,-337,560,560)
 c.drawImage(title,-247,195,494,148);c.restore()
 rare(f-176,960,540,1130)
 }
 }
 }
}
