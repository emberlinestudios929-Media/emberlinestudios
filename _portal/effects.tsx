'use client'
import {useEffect,useRef,useState} from 'react'
import {pic} from './catalog'
export function Particles(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const c=ref.current!,ctx=c.getContext('2d')!
  if(!ctx||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  let id=0,t0=0;const fit=()=>{c.width=innerWidth;c.height=innerHeight}
  fit();window.addEventListener('resize',fit)
  const dust=Array.from({length:88},()=>[Math.random(),Math.random(),Math.random()**3*1.75+.35,Math.random()*7])
  function animate(t:number){
   id=requestAnimationFrame(animate);if(t-t0<32)return;t0=t;const w=c.width,h=c.height;ctx.clearRect(0,0,w,h)
   for(const [a,b,r,s] of dust){
    const x=(a*w+t*.009*r+Math.sin(t*.00065+s)*25+w)%w,y=h*(1-((b+t*.00004*r+scrollY*.00007*r)%1))
    ctx.globalAlpha=(.46+.4*Math.sin(t*.0015+s))*Math.sin(Math.PI*y/h)*(x>w*.6?.36:1)
    ctx.shadowColor='#ff5100';ctx.shadowBlur=r*4;ctx.fillStyle=s>2?'#ffa438':'#ffe8b4'
    ctx.beginPath();ctx.ellipse(x,y,r*.6,r*1.36,.67,0,Math.PI*2);ctx.fill()
   }
  }
  id=requestAnimationFrame(animate)
  return()=>{cancelAnimationFrame(id);window.removeEventListener('resize',fit)}
 },[])
 return <canvas ref={ref} className="particles" aria-hidden/>
}
export function Sound(){
 const ctx=useRef<AudioContext|null>(null),[on,set]=useState(false)
 useEffect(()=>()=>{ctx.current?.close()},[])
 function change(){
  if(ctx.current){const a=ctx.current;a.close();ctx.current=null;set(false);return}
  const audio=ctx.current=new AudioContext(),master=audio.createGain()
  master.gain.value=0;master.gain.linearRampToValueAtTime(.14,audio.currentTime+2);master.connect(audio.destination)
  ;[55,82.4,110,110.35,164.8,220,277.18,329.63].forEach((f,i)=>{
   const voice=audio.createOscillator(),vol=audio.createGain(),lfo=audio.createOscillator(),amp=audio.createGain()
   voice.frequency.value=f;vol.gain.value=.26/(1+i*.53);lfo.frequency.value=.037+i*.0067;amp.gain.value=.9*vol.gain.value;lfo.connect(amp).connect(vol.gain);voice.connect(vol).connect(master);voice.start();lfo.start()
  })
  set(true)
 }
 return <button className={'sound micro '+(on?'playing':'')} aria-pressed={on} aria-label={on?'Mute ambience':'Play ambience'} onClick={change}><span className="waves">{[0,1,2,3,4].map(i=><i key={i} style={{animationDelay:-i*.23+'s'}}/>)}</span><span>Sound {on?'on':'off'}</span></button>
}
export function Pencil({full}:{full:boolean}){
 const art=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const node=art.current!,host=node.parentElement!
  let raf=0,timer=0,x=0,y=0,dx=0,dy=0
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  function draw(){
   const a=reduce?1:.16;x+=(dx-x)*a;y+=(dy-y)*a
   const b=node.getBoundingClientRect()
   node.style.setProperty('--rx',x-b.left+'px');node.style.setProperty('--ry',y-b.top+'px')
   raf=Math.hypot(dx-x,dy-y)>.15?requestAnimationFrame(draw):0
  }
  function move(e:PointerEvent){
   if((e.target as Element)?.closest('button,a')){hide();return}
   dx=e.clientX;dy=e.clientY
   if(!node.classList.contains('tracing')){x=dx;y=dy;node.classList.add('tracing')}
   if(!raf)raf=requestAnimationFrame(draw)
   clearTimeout(timer);timer=window.setTimeout(hide,1700)
  }
  function hide(){node.classList.remove('tracing')}
  host.addEventListener('pointermove',move);host.addEventListener('pointerdown',move);host.addEventListener('pointerleave',hide)
  return()=>{clearTimeout(timer);cancelAnimationFrame(raf);host.removeEventListener('pointermove',move);host.removeEventListener('pointerdown',move);host.removeEventListener('pointerleave',hide)}
 },[])
 return <div className="clawArt" ref={art}><img src={pic('escaping-original')} alt="A giant claw grips the glass tower above Lusaka"/><div className={'pencils '+(full?'all':'')}><img src={pic('escaping-pencil')} alt="Graphite study of the tower"/></div></div>
}
export function Clock(){
 const [time,set]=useState('')
 useEffect(()=>{const update=()=>set(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Lusaka'}).format(new Date()));update();const id=setInterval(update,10000);return()=>clearInterval(id)},[])
 return <div className="clock micro"><i/> Lusaka, Zambia <span>{time} CAT</span></div>
}
export function Globe(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const canvas=ref.current!,ctx=canvas.getContext('2d')!
 const africa=[[-17,15],[-16,21],[-13,26],[-8,28],[-6,35],[0,36],[10,37],[11,34],[17,31],[20,32],[25,31],[32,31],[36,23],[39,18],[43,12],[51,12],[48,6],[43,1],[40,-4],[39,-11],[41,-15],[35,-20],[33,-25],[29,-32],[20,-35],[18,-33],[15,-26],[12,-17],[13,-9],[9,-1],[10,4],[6,4],[1,6],[-7,4],[-12,7],[-17,15]]
 const geo=[africa,[[49,-12],[50,-16],[47,-25],[44,-25],[43,-22],[44,-17],[49,-12]],[[35,30],[40,19],[44,13],[52,16],[58,20],[60,24],[54,25],[50,30],[43,34],[35,30]],[[-9,37],[-10,44],[-1,44],[-5,49],[6,52],[10,56],[14,54],[24,54],[34,60],[55,66],[92,70],[106,57],[92,29],[80,7],[71,23],[57,26],[48,31],[43,37],[37,36],[27,35],[29,41],[34,44],[26,45],[23,40],[22,36],[18,40],[13,45],[16,39],[10,43],[5,43],[2,41],[-5,36],[-9,37]]]
 const rad=Math.PI/180
 let rot=0,target=0,frame=0
 function draw(){
 rot+=(target-rot)*.12
 ctx.clearRect(0,0,800,800)
 function project(a:number,b:number){
  const lon=(a-20+rot)*rad,lat=b*rad
  return [400+393*Math.cos(lat)*Math.sin(lon),400-393*Math.sin(lat)]
 }
 ctx.strokeStyle='#ffb05a47';ctx.lineWidth=.8
 for(let i=-80;i<=80;i+=10){
  ctx.beginPath()
  for(let j=-90;j<=90;j+=2){const [x,y]=project(i+20,j);ctx.lineTo(x,y)}
  ctx.stroke();ctx.beginPath();const [x,y]=project(-70-rot,i);ctx.moveTo(x,y);ctx.lineTo(800-x,y);ctx.stroke()
 }
 geo.forEach(shape=>{ctx.beginPath();shape.forEach(([a,b])=>{const [x,y]=project(a,b);ctx.lineTo(x,y)});ctx.fillStyle='#f2983b34';ctx.fill();ctx.stroke()})
 const [x,y]=project(28.32,-15.39);ctx.fillStyle='#ffad59';ctx.shadowBlur=17;ctx.shadowColor='#ff6820';ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill()
 ctx.shadowBlur=0;ctx.beginPath();ctx.arc(x,y,16,0,Math.PI*2);ctx.strokeStyle='#ffad59';ctx.stroke()
 frame=Math.abs(target-rot)>.02?requestAnimationFrame(draw):0
 }
 function move(e:PointerEvent){target=(e.clientX/innerWidth-.5)*36;if(!frame)draw()}
 draw();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)window.addEventListener('pointermove',move)
 return()=>{cancelAnimationFrame(frame);window.removeEventListener('pointermove',move)}
 },[])
 return <div className="orb" aria-hidden><canvas width="800" height="800" ref={ref}/></div>
}
