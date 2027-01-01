'use strict'
const q=s=>document.querySelector(s), $=id=>document.getElementById(id)
const video=q('video'),audio=q('audio'),tracks=$('tracks'),month=$('month'),low=$('low'),statusLine=q('output')
const layers=Array.from(document.querySelectorAll('#layers input'))
let active=0,loop=false,epoch=0,context,nodes=[],controller
low.checked=matchMedia('(prefers-reduced-motion: reduce)').matches
function silence(){
 epoch++;controller?.abort()
 nodes.forEach(({src,g})=>{src.stop();src.disconnect();g.disconnect()})
 nodes=[];statusLine.value='';$('mix').textContent='播放三層合奏'
}
function stop(){
 video.pause();audio.pause();if(audio.readyState)audio.currentTime=0;silence()
}
$('stop').onclick=stop
window.addEventListener('pagehide',stop)
audio.onplay=silence
audio.onerror=()=>{statusLine.value='無法播放此格式，請開啟原檔或改用支援 OGG 的瀏覽器。'}
layers.forEach((box,i)=>box.onchange=()=>nodes[i]?.g.gain.setTargetAtTime(box.checked ? 0.65 : 0,context.currentTime,.035))
$('mix').onclick=async()=>{
 if(nodes.length){silence();return}
 audio.pause();silence()
 const ticket=epoch
 controller=new AbortController()
 const signal=controller.signal
 try{
 statusLine.value='載入三個聲部…'
 context??=new AudioContext({sampleRate:48000})
 await context.resume()
 const decoded=await Promise.all(catalog[active].audio.map(async p=>{
 const r=await fetch(p,{signal});if(!r.ok)throw Error(p)
 return context.decodeAudioData(await r.arrayBuffer())
 }))
 if(ticket!==epoch)return
 const duration=Math.min(...decoded.map(b=>b.duration))
 nodes=decoded.map((buffer,i)=>{
 const src=context.createBufferSource(),g=context.createGain()
 src.buffer=buffer;src.loop=true;src.loopEnd=duration;g.gain.value=layers[i].checked ? 0.65 : 0
 src.connect(g);g.connect(context.destination);return {src,g}
 })
 const t=context.currentTime+.12
 nodes.forEach(({src})=>src.start(t))
 $('mix').textContent='停止合奏';statusLine.value='三層同步播放中'
 }catch(e){if(ticket===epoch){silence();statusLine.value='合奏載入失敗，請透過 HTTP 開啟並確認瀏覽器支援 OGG。'}}
}
function track(){
 audio.pause();silence();audio.src=$('listen').href=tracks.value
}
tracks.onchange=track
function pressed(b,state){b.setAttribute('aria-pressed',String(state))}
function screen(){
 stop()
 const item=catalog[active],url=loop?item.loop:item.story
 video.loop=loop;video.poster=$('still').src=item.poster
 video.hidden=low.checked;$('still').hidden=!low.checked
 if(low.checked)video.removeAttribute('src');else video.src=url
 video.load();$('movie').href=url
 $('spec').textContent=(loop?'8 秒 · 1920×960':'10 秒 · 1920×1080')+' · 24 fps'
 pressed($('loop'),loop);pressed($('story'),!loop)
 $('marks').replaceChildren()
 if(!loop&&!low.checked){
 const times=active<12?[.8,2.4,4,4.5,6.4,7.95,9.2]:[.4,2.25,3.92,4.38,6.29,7.3,9.08]
 ;['入場','穿越','落包','撕封','核心','爆發','揭曉'].forEach((n,k)=>{
 const b=document.createElement('button');b.textContent=n;b.onclick=()=>{video.pause();video.currentTime=times[k]};$('marks').append(b)
 })
 }
 history.replaceState(null,'','#'+item.id+(loop?'-loop':''))
}
function choose(i){
 stop();active=i
 const item=catalog[i],second=i>=12,start=second?12:0
 $('number').textContent=item.id+'　/　'+item.id.slice(-2)+' 月'
 q('h1').textContent=item.name;document.title=item.name+'｜星藏・卡牌典藏'
 pressed($('first'),!second);pressed($('second'),second)
 q('aside').replaceChildren();month.replaceChildren()
 catalog.slice(start,start+12).forEach((a,k)=>{
 const label=a.id.slice(-2)+' '+a.name
 month.add(new Option(label,start+k))
 const b=document.createElement('button'),img=new Image()
 img.src=a.poster;img.alt='';b.append(img,label);b.onclick=()=>choose(start+k);pressed(b,start+k===i);q('aside').append(b)
 })
 month.value=i
 for(const key of ['pack','title'])$(key).href=$(key).firstElementChild.src=item[key]
 $('assets').href='https://github.com/znxuyz/ClassroomSystem-GPT-Assets/tree/integration/y1-y2/cards/'+item.id
 $('review').hidden=!second
 if(second)$('review').href='docs/Y2/review.html#'+item.id
 else $('review').removeAttribute('href')
 tracks.replaceChildren()
 item.audio.forEach((p,j)=>tracks.add(new Option('配樂 · '+['基底','能量','揭曉'][j],p)))
 item.cues.forEach(p=>tracks.add(new Option('音效 · '+p.split('-sfx-').pop().slice(0,-4),p)))
 item.mix.forEach((p,j)=>tracks.add(new Option(['漸進合奏','循環接點','SSR 混音 · 13 秒','UR 混音 · 13 秒'][j],p)))
 track();screen()
}
$('first').onclick=()=>choose(active%12)
$('second').onclick=()=>choose(active%12+12)
month.onchange=()=>choose(+month.value)
$('story').onclick=()=>{loop=false;screen()}
$('loop').onclick=()=>{loop=true;screen()}
low.onchange=screen
function fromHash(){
 const match=location.hash.match(/^#(Y[12]-(?:0[1-9]|1[012]))(-loop)?$/)
 loop=!!match?.[2];choose(match?catalog.findIndex(a=>a.id===match[1]):0)
}
window.onhashchange=fromHash
fromHash()
