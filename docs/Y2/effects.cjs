const palettes=['ffbd59 72ffde','ff9138 47ddff','ff82bc b8f45a','75eaff ffc34d','e877ff 67f4ff','ffbd46 ff7945','4cfbef ff437f','ff499b 45deff','ffc65b 87f4bd','ff8727 b571ff','ef4941 ffd450','8dfad1 c499ff']
const forms=['egg-2 egg-4','mixer-gear mixer-orange','petal-left petal-right','lightning-core weather-vane','point-3 point-4','bell qi-ring','skateboard skateboard-wheels','tube-1 tube-3','piece-1 piece-4','candy-0 candy-2','wheel0 windup-key','ice-crystal ice-crystal']
const names=['巢環裂殼','雙齒輪傳動','藤瓣繞生','雷雲折電','九稜折光','雙層鐘波','滑板雙軌','霓虹跑燈','石刻方環','南瓜糖旋','發條彈簧','極光波帷']
const {createCanvas,loadImage}=require('@napi-rs/canvas'),S=require('sharp'),fs=require('fs'),crypto=require('crypto'),cp=require('child_process')
const {PI,sin,cos,abs,pow}=Math,T=PI*2,hash=a=>crypto.createHash('sha256').update(a).digest('hex'),clamp=x=>Math.max(0,Math.min(1,x))
function orbit(m,a,t,i){
 let r=192+10*i,v=a+t*T*(i?-.6:.8),x=cos(v),y=sin(v),b=t*T
 switch(m){
 case 0:r+=9*sin(3*v+b);return [r*x,.94*r*y+7*sin(b)]
 case 1:r+=8*Math.tanh(5*cos(v*16));break
 case 2:r+=15*cos(5*v+b);break
 case 3:r+=8*sin(37*v+2*b)+9*cos(13*v-b);break
 case 4:r*=.96/cos((v+4*T+PI/9)% (T/9)-PI/9);break
 case 5:r=174+44*((t*2+.5*i)%1);break
 case 6:return [x*(188+15*i),Math.sign(y)*pow(abs(y),.61)*193+9*sin(4*v)]
 case 7:r+=7*sin(v*10-b*4);return [x*r,y*r*.94]
 case 8:return [Math.sign(x)*pow(abs(x),.42)*r,Math.sign(y)*pow(abs(y),.42)*r]
 case 9:r+=13*sin(6*v+2*b);break
 case 10:r+=14*cos(24*v+b);return [x*r-6*y*sin(24*v+b),y*r+6*x*sin(24*v+b)]
 case 11:r+=5+12*cos(v*3-b);return [x*r,y*r+5*sin(5*v)]
 }
 return [r*x,r*y]
}
async function render(m,loop){
 const y='Y2-'+String(m+1).padStart(2,'0'),effect=loop?'ambient':'rare',d='vfx/'+y+'/'+effect+'/',v='previews/'+y+'/'+effect
 fs.mkdirSync(d,{recursive:true})
 const N=loop?128:512,K=loop?4:8,count=K*K,fps=loop?12:24,atlas=createCanvas(N*K,N*K),ac=atlas.getContext('2d'),colors=palettes[m].split(' ').map(x=>'#'+x)
 let sprites=[]
 for(let f of forms[m].split(' ')){
 let p='cards/'+y+'/core/'+y+'-'+f+'.png'
 sprites.push(await loadImage(await S(p).trim({threshold:10}).resize(112,112,{fit:'inside'}).png().toBuffer()))
 }
 const proc=cp.spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',N*2+'x'+N,'-r',String(fps),'-i','-','-pix_fmt','yuv420p','-c:v','libx264','-threads','2','-crf','16',v+'.mp4'],{stdio:['pipe','inherit','inherit']})
 const done=new Promise((ok,no)=>proc.on('close',r=>r?no(Error('video')):ok()))
 let stats=[],review=createCanvas(N*2,N),q=review.getContext('2d')
 for(let f=0;f<count;f++){
 let frame=createCanvas(N,N),c=frame.getContext('2d'),t=f/(loop?count:63),strength=loop?1:Math.min(1,(f+1)/17,((63-f)/30)**1.4)
 c.translate(N/2,N/2);c.scale(N/512,N/512)
 function dot(x,y,r,col,o){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
 c.fillStyle=g;c.globalAlpha=clamp(o*strength);c.fillRect(x-r,y-r,r*2,r*2)
 }
 if(!loop)for(let i=0;i<2;i++){
 let a=colors[i],opacity=m===5?sin(PI*((t*2+.5*i)%1))**2:1
 for(let j=0;j<420;j++){
 let u=j/420,ang=u*T,[x,y]=orbit(m,ang,t,i),[X,Y]=orbit(m,ang+T/420,t,i),h=.52+.46*sin(ang*4)
 if(m===7||m===8)h*=j%21<4?.09:1
 dot(x,y,m===11?29:16,a,h*.12*opacity)
 c.strokeStyle=a;c.globalAlpha=h*strength*opacity;c.lineWidth=m===11?4+6*h:2+h*3;c.lineCap='round'
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 }
 for(let j=0;j<(loop?7:42);j++){
 let u=j*.61803399,a=T*(u+t*(loop?1:.69)),r=loop?100+65*cos(11*u):190+28*sin(j*82+t*5)
 let x=r*cos(a),yy=r*sin(a),k=.55+.45*cos(8*u+t*T*2)
 if(loop){x=146*cos(j*2.4)+35*sin(T*t+u);yy=148*sin(j*2.4)+34*cos(2*T*t+j);k*=.67}
 dot(x,yy,loop?26:13,colors[j%2],k)
 c.fillStyle='#fffcef';c.globalAlpha=k*strength
 for(let l=0;l<2;l++){c.save();c.translate(x,yy);c.rotate(l*PI/2+a);c.fillRect(-1.5,-7*k,3,14*k);c.restore()}
 }
 for(let j=0;j<(loop?2:8);j++){
 let a=T*(j/(loop?2:8)+t*(loop?1:.64)),[x,yy]=loop?[118*cos(j*3.14+.4*m)+42*cos(a),114*sin(j*3.14+.4*m)+49*sin(a)]:orbit(m===5?0:m,a-t*T*.8,t,0)
 const im=sprites[j%2],size=(loop?85:46)/Math.max(im.width,im.height)
 c.save();c.translate(x,yy);c.rotate(loop?j*2.2+sin(a)*.45:a+(m===1||m===10?t*T*2:0));c.scale(size,size);c.globalAlpha=strength*(loop?.65:.97)
 c.drawImage(im,-im.width/2,-im.height/2);c.restore()
 }
 let rgba=c.getImageData(0,0,N,N).data,total=0,edge=0,center=0
 for(let j=3;j<rgba.length;j+=4){
 let x=(j>>2)%N,y=(j>>2)/N|0;total+=rgba[j]
 if(!x||!y||x===N-1||y===N-1)edge=Math.max(edge,rgba[j])
 if(abs(x-256)<85&&abs(y-256)<120)center=Math.max(center,rgba[j])
 }
 stats.push([f+1,total,edge,center,hash(rgba)])
 ac.drawImage(frame,f%K*N,Math.floor(f/K)*N)
 for(let j=0;j<2;j++){q.fillStyle=j?'#efe5de':'#0f1631';q.fillRect(j*N,0,N,N);q.drawImage(frame,j*N,0)}
 if(!proc.stdin.write(Buffer.from(q.getImageData(0,0,N*2,N).data)))await new Promise(r=>proc.stdin.once('drain',r))
 }
 proc.stdin.end();await done
 const maximum=i=>Math.max(...stats.map(x=>x[i]))
 console.log(y,effect,maximum(2),maximum(3),stats.at(-1)[1],new Set(stats.map(x=>x[4])).size)
 if(maximum(2)||maximum(3)||(!loop&&stats.at(-1)[1])||new Set(stats.map(x=>x[4])).size!==count)throw Error('QA')
 let file=y+'-fx-'+effect+'.png',buf=atlas.toBuffer('image/png')
 fs.writeFileSync(d+file,buf);await S(buf).resize(loop?512:768).flatten({background:'#11203c'}).webp({quality:92}).toFile(v+'.webp')
 fs.writeFileSync(v+'.csv','frame,alphaSum,borderMax,safeZoneMax,rgbaSHA256\n'+stats.map(a=>a.join(',')).join('\n'))
 fs.writeFileSync(d+'manifest.json',JSON.stringify({themeId:y,effect,label:names[m],file,width:N*K,height:N*K,columns:K,rows:K,frames:count,frameWidth:N,frameHeight:N,fps,loop,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:stats.find(x=>x[1]===maximum(1))[0],sha256:hash(buf),use:loop?'background only, behind card':'around card, keep center 169x239 clear',source:'../../../docs/Y2/effects.cjs'},null,2))
}
;(async()=>{for(let m=+(process.argv[2]||1)-1;m<+(process.argv[3]||12);m++)for(let loop of process.argv[4]?[true]:[false,true])await render(m,loop)})()
