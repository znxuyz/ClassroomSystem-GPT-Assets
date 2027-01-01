// Run with Node + Playwright, passing a built Pages directory.
const fs=require('fs'),http=require('http'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require('playwright')
const root=fs.realpathSync(process.argv[2]),mime={html:'text/html;charset=utf-8',js:'text/javascript',css:'text/css',mp4:'video/mp4',wav:'audio/wav',ogg:'audio/ogg',png:'image/png',jpg:'image/jpeg',webp:'image/webp'}
const server=http.createServer((req,res)=>{
 const name=req.url.split('?')[0],p=path.resolve(root,'.'+(name==='/'?'/index.html':name))
 if(!p.startsWith(root+'/')||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404).end();return}
 const size=fs.statSync(p).size,range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/),start=+(range?.[1]||0),end=+(range?.[2]||size-1)
 if(range)res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
 res.writeHead(range?206:200,{'Content-Type':mime[p.split('.').pop()],'Content-Length':end-start+1,'Accept-Ranges':'bytes'})
 const stream=fs.createReadStream(p,{start,end});res.on('close',()=>stream.destroy());stream.pipe(res)
})
async function test(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
 try{
 const p=await browser.newPage({viewport:{width:1366,height:940}})
 p.setDefaultTimeout(90000)
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url())})
 const url='http://127.0.0.1:'+server.address().port+'/'
 await p.goto(url)
 const catalog=await p.evaluate(()=>window.eval('catalog'))
 assert.equal(catalog.length,24)
 const paths=new Set()
 for(const a of catalog){
 for(const k of ['poster','title','pack','audio','mix','cues','loop','story'])for(const f of [a[k]].flat()){
 assert(!paths.has(f),f);paths.add(f)
 while(!fs.existsSync(path.join(root,f))&&process.env.WAIT_RENDER&&f.endsWith('-story.mp4'))await new Promise(r=>setTimeout(r,4000))
 assert(fs.statSync(path.join(root,f)).size>0,f)
 }
 const i=catalog.indexOf(a)
 await p.evaluate(i=>{
 if(i===12)document.querySelector('#second').click()
 document.querySelectorAll('aside button')[i%12].click()
 },i)
 await p.waitForFunction(()=>document.querySelector('video').readyState>=2)
 const data=await p.evaluate(async()=>{
 await Promise.all([...document.querySelectorAll('img')].map(el=>el.decode()))
 const v=document.querySelector('video')
 await v.play()
 return [document.querySelector('h1').textContent,v.duration,document.querySelector('#tracks').length,document.querySelectorAll('#marks button').length]
 })
 assert.deepEqual(data,[a.name,10,3+a.cues.length+a.mix.length,7])
 await p.waitForFunction(()=>document.querySelector('video').currentTime>0)
 await p.evaluate(()=>document.querySelector('#marks button:last-child').click())
 await p.waitForFunction(()=>{const v=document.querySelector('video');return v.paused&&!v.seeking&&v.currentTime>9})
 await p.evaluate(()=>document.querySelector('#loop').click())
 await p.evaluate(()=>document.querySelector('video').play())
 await p.waitForFunction(()=>{const v=document.querySelector('video');return v.loop&&v.currentTime>0&&v.duration===8})
 await p.evaluate(()=>{const t=document.querySelector('#tracks');t.selectedIndex=3;t.onchange();return document.querySelector('audio').play()})
 await p.evaluate(()=>document.querySelector('#story').click())
 assert(await p.evaluate(()=>['audio','video'].every(k=>document.querySelector(k).paused)))
 console.log(a.id,'OK')
 }
 for(const width of [1366,375]){
 await p.setViewportSize({width,height:850})
 await p.evaluate(()=>document.querySelector('#first').click())
 if(width===375)await p.selectOption('#month','11')
 await p.evaluate(()=>document.querySelector('#second').click())
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.click('#mix')
 await p.waitForFunction(()=>document.querySelector('output').value.includes('同步播放'))
 await p.click('#layers input')
 await p.click('#low')
 assert(await p.evaluate(()=>document.querySelector('video').hidden&&!document.querySelector('output').value))
 await p.click('#low')
 await p.evaluate(()=>document.querySelector('video').play())
 await p.waitForFunction(()=>document.querySelector('video').currentTime>.1)
 await p.click('#stop')
 console.log(width,'OK')
 }
 await p.goto(url+'docs/Y2/review.html#Y2-01')
 for(let i=0;i<12;i++){
 await p.selectOption('#month',String(i))
 await p.selectOption('#rank',i%2?'SSR':'UR')
 await p.waitForFunction(()=>!document.querySelector('#play').disabled)
 await p.click('#play')
 await p.waitForFunction(()=>+document.querySelector('#seek').value>0)
 await p.click('#reduce')
 console.log('review',i+1,'OK')
 }
 assert.deepEqual(errors,[])
 console.log('PASS',paths.size,'catalog paths',browser.version())
 }finally{await browser.close()}
}
server.listen(0,'127.0.0.1',()=>test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close()))
