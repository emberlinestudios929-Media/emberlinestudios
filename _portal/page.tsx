'use client'
import React,{useEffect,useRef,useState} from 'react'
import {ArrowUpRight, ArrowRight,ArrowLeft,ArrowDown,ChevronLeft,ChevronRight,Play,X,Menu,PenLine,BookOpen,ZoomIn,ZoomOut,Pause,Maximize2,Mail,Check,MoveHorizontal,Volume2} from 'lucide-react'
import {Particles,Sound,Clock,Pencil,Globe} from './effects'
import {type Item,num} from './catalog'
import {home as gateway,stories,life,shop,services,reel} from './content'
type Viewer={title:string,images:string[],at:number,video?:string,reader?:string}
type Open=(v:Viewer)=>void
const creativePages=['creatives','services','work','brief']
const mainLinks=[['Studios','studios'],['Our worlds','worlds'],['Comics','comics'],['Film & animation','film'],['Behind the panels','behind'],['Store','store']]
const workLinks=[['Creatives','creatives'],['Services','services'],['Selected work','work'],['Start a project','brief']]
function CTA({children,to,click}:{children:React.ReactNode,to?:string,click?:()=>void}){
 const inner=<>{children}<span><ArrowUpRight size={19}/></span></>
 return to?<a className="cta" href={'#'+to}>{inner}</a>:<button className="cta" onClick={click}>{inner}</button>
}
function Intro({open}:{open:Open}){
 const box=useRef<HTMLDivElement>(null),drag=useRef(false),[side,sideSet]=useState('')
 useEffect(()=>{
  const b=box.current!,mq=matchMedia('(max-aspect-ratio: 4/5)')
  const change=()=>{b.style.removeProperty('--split');sideSet('')}
  mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)
 },[])
 function shift(s:string){
  if(drag.current)return
  box.current!.style.removeProperty('--split');sideSet(s)
 }
 function move(e:React.PointerEvent){
  if(!drag.current)return
  const v=matchMedia('(max-aspect-ratio: 4/5)').matches?e.clientY/innerHeight:e.clientX/innerWidth
  box.current!.style.setProperty('--split',Math.min(.73,Math.max(.27,v))*100+'%')
 }
 function done(e:React.PointerEvent){
  if(!drag.current)return
  drag.current=false;box.current!.classList.remove('dragging')
  const v=matchMedia('(max-aspect-ratio: 4/5)').matches?e.clientY/innerHeight:e.clientX/innerWidth
  shift('');if(v>.67)location.assign(gateway.links[0]);if(v<.33)location.assign(gateway.links[1])
 }
 return <main className={'gate '+side} ref={box} onPointerLeave={()=>shift('')}>
  {['Studios','Creatives'].map((name,i)=><a className={'half '+(i?'right':'left')} key={name} href={gateway.links[i]} onPointerMove={e=>{if(e.pointerType==='mouse'&&Math.abs(e.clientX/innerWidth-.5)>.07)shift(i?'chooseR':'chooseL')}} onFocus={()=>shift(i?'chooseR':'chooseL')} onBlur={()=>shift('')}>
    <div className="frame"><img className="keyArt" src={i?gateway.creativeArt:gateway.studio.art} alt="" fetchPriority="high"/>{i?<div className="streak"/>:<div className="lightning"/>}</div>
    <div className="gateCopy"><h1>{gateway.titles[i]}</h1><div className="gateLink"><span>{gateway.cta[i]}</span><i><ArrowUpRight strokeWidth={1.6}/></i></div></div>
  </a>)}
  <div className="slash"/>
  <button className="handle" aria-label="Drag to choose a division or click to reset" title="Drag to explore" onPointerDown={e=>{drag.current=true;box.current!.classList.add('dragging');e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={move} onPointerUp={done} onPointerCancel={()=>{drag.current=false;box.current?.classList.remove('dragging');shift('')}} onClick={()=>shift('')}><ChevronLeft/><ChevronRight/></button>
  <div className="gateBottom"><Clock/>{reel.video&&<button className="micro watch" onClick={()=>open(reel)}><span><Play size={13} fill="currentColor"/></span>Play reel</button>}</div>
 </main>
}
function Hero({creative,open}:{creative:boolean,open:Open}){
 const [full,setFull]=useState(false)
 return <section className={'hero '+(creative?'commercial':'storyHero')+(full?' full':'')}>
  {creative?<div className="commercialArt"><img alt="" src={gateway.creativeArt}/><div className="streak"/></div>:<Pencil full={full} hero={gateway.studio}/>}
  <div className="heroText">
   <div className="micro">{creative?'Emberline Creatives':'An Emberline Studios original'}</div>
   <h1>{creative?gateway.commercialTitle:gateway.studio.title}</h1>
   <p>{creative?gateway.commercial:gateway.studio.hook}</p>
   <CTA to={creative?'work':gateway.studio.slug}>{creative?'Selected work':gateway.studio.slug==='worlds'?'All projects':'Explore the story'}</CTA>
  </div>
  <div className="bottomBar">{(creative?reel.video:gateway.studio.pencil)?<button className="micro show" onClick={()=>creative?open(reel):setFull(!full)}>{creative?<Play size={17}/>:<PenLine size={17}/>}{creative?'Play reel':full?'Return to colour':'Pencil view'}</button>:<span/>}
  <button className="down" aria-label="Scroll down" onClick={()=>document.querySelector('#discover')?.scrollIntoView({behavior:'smooth'})}><ArrowDown/></button>
  <a className="micro jump" href={creative?'#brief':'#store'}>{creative?'Start a project':'Store'} <ArrowUpRight size={16}/></a></div>
 </section>
}
function Slider({items}:{items:{title:string,art:string,slug:string}[]}){
 const [n,set]=useState(0),total=items.length,ref=useRef<number|null>(null),noClick=useRef(false)
 if(!total)return <p className="note">More coming soon.</p>
 if(total<3)return <div className="tiles few">{items.map(x=><a className="tile" key={x.slug} href={'#'+x.slug}><div><img src={x.art} alt=""/></div><h3>{x.title}<ArrowUpRight/></h3></a>)}</div>
 const change=(d:number)=>set(x=>(x+d+total)%total)
 return <div className="slider" tabIndex={0} aria-label="Featured gallery" onKeyDown={e=>{if(e.key==='ArrowLeft')change(-1);if(e.key==='ArrowRight')change(1)}} onPointerDown={e=>{ref.current=e.clientX;noClick.current=false}} onPointerUp={e=>{if(ref.current!=null&&Math.abs(e.clientX-ref.current)>45){noClick.current=true;change(e.clientX>ref.current?-1:1)}ref.current=null}} onClickCapture={e=>{if(noClick.current){e.preventDefault();e.stopPropagation();noClick.current=false}}}>
  <div className="strips" key={n}>{[-1,0,1].map(d=>{const item=items[(n+d+total)%total];return <a key={item.slug} className={'strip '+(d===0?'middle':'')} href={'#'+item.slug} draggable={false}><div className="cut"><img draggable={false} src={item.art} loading="lazy" alt=""/><b>{item.title}</b></div><small className="micro">{item.title}</small></a>})}</div>
  <button className="round prev" aria-label="Previous" onClick={()=>change(-1)}><ChevronLeft/></button><button className="round next" aria-label="Next" onClick={()=>change(1)}><ChevronRight/></button>
  <div className="dots">{items.map((v,i)=><button key={v.slug} className={i===n?'on':''} aria-label={v.title} onClick={()=>set(i)}/>)}</div>
 </div>
}
function Head({tag,title}:{tag:string,title:string}){return <div className="heading"><span className="micro">{tag}</span><h2>{title}</h2></div>}
function Tiles({items}:{items:Item[]}){return <div className={items[0]?.creative?"tiles clientTiles":"tiles"}>{!items.length&&<p className="note">No projects in this category yet.</p>}{items.map(v=><a href={'#'+v.slug} key={v.slug} className="tile"><div><img loading="lazy" src={v.art} alt={v.alt}/></div><h3>{v.title}<ArrowUpRight/></h3><span>{v.format}</span></a>)}</div>}
function Catalog({id,items}:{id:string,items:Item[]}){
 const creative=id==='work',type=id==='film'?'Film & animation':id==='comics'?'Comics':id==='animation'?'Animation':'All'
 const opt=creative?Array.from(new Set(['All',...items.map(x=>x.category)])):['All','Comics','Film & animation','Animation']
 const [filter,set]=useState(type)
 return <section className="pad catalog"><Head tag={creative?'Emberline Creatives':'Emberline Studios'} title={creative?'Selected work':'Our worlds'}/>
 <div className="filters">{opt.map(x=><button aria-pressed={x===filter} key={x} onClick={()=>set(x)}>{x}</button>)}</div>
 <Tiles items={items.filter(x=>filter==='All'||x.category===filter||(filter==='Film & animation'&&['Film','Animation'].includes(x.category)))}/>{creative&&<a className="moreLink" href="/creatives.html#work">Portfolio archive <ArrowUpRight size={16}/></a>}</section>
}
function Store(){return <section className="pad store"><Head tag="Digital editions" title="The store"/><div className="shop">{shop.map(([name,price,art,url])=><a key={name+url} href={url} target="_blank" rel="noopener noreferrer"><div><img loading="lazy" src={art} alt={name}/></div><h3>{name}</h3><p>{price} <ArrowUpRight size={18}/></p></a>)}</div><p className="note">{shop.length?gateway.note:'New releases coming soon.'}</p></section>}
function Services(){
 const [n,set]=useState(Math.min(services.length-1,Math.max(0,parseInt(location.hash.split('/')[1])||0)))
 if(!services.length)return <section className="pad"><CTA to="brief">Start a project</CTA></section>
 return <section className="pad services"><Head tag="Emberline Creatives" title="What we do"/><div className="serviceGrid">
 <img key={n} src={services[Math.max(0,n)][1]} alt={services[Math.max(0,n)][0]}/>
 <div>{services.map(([title,,copy],i)=><div className="svc" key={title}><button onClick={()=>set(n===i?-1:i)} aria-expanded={n===i}><span>{title}</span><b>{n===i?'−':'+'}</b></button>{n===i&&<div><p>{copy}</p><a href={'#brief/'+i}>Request a quote <ArrowUpRight size={17}/></a></div>}</div>)}</div></div><a className="moreLink" href="/creatives.html#pricing">View pricing <ArrowUpRight size={16}/></a></section>
}
function HomeSection({creative,items,open}:{creative:boolean,items:Item[],open:Open}){
 const sc=creative?services.map(([title,art],i)=>({title,art,slug:'services/'+i})):items
 return <><Hero creative={creative} open={open}/><section id="discover" className="discovery"><Head tag={creative?'Capabilities':'The slate'} title={creative?'What we do':'Our worlds'}/>
 <Slider items={sc}/><CTA to={creative?'services':'worlds'}>{creative?'All services':'All projects'}</CTA></section>
 {creative?<><Catalog id="work" items={items}/><Workflow/></>:<>
 <section className="feature"><img src={life.sketches[0]||life.lines[0]||'/a/desk0.webp'} loading="lazy" alt="A page of pencilled comic panels"/><div><span className="micro">Process</span><h2>Behind the panels</h2><p>{life.teaser}</p><CTA to="behind">Inside the studio</CTA></div></section>
 <Store/></>}
 </>
}
function Workflow(){return <section className="pad workflow"><Head tag="From the brief to delivery" title="Our process"/><div>{[['Brief','We agree on the audience, the problem and what you need to deliver.'],['Direction','You see the idea on a sample page, a key visual or a few frames of motion.'],['Production','We develop the approved direction and refine the details with you.'],['Handover','We check the work at its final size and supply the agreed formats and source files.']].map(([a,b],i)=><div key={a}><span className="micro">{num(i+1)}</span><h3>{a}</h3><p>{b}</p></div>)}</div></section>}
function ViewerDialog({view,close}:{view:Viewer,close:()=>void}){
 const [i,set]=useState(view.at),[zoom,setZoom]=useState(false),ref=useRef<HTMLDialogElement>(null),start=useRef(0)
 const {images,title,video,reader}=view
 const step=(d:number)=>{setZoom(false);set(n=>reader?Math.min(images.length-1,Math.max(0,n+d)):(n+d+images.length)%images.length)}
 useEffect(()=>{const el=ref.current!;el.showModal();return()=>el.close()},[])
 useEffect(()=>{if(reader)try{localStorage.setItem(reader,String(i))}catch{}},[i,reader])
 return <dialog ref={ref} className={'viewer '+(zoom?'zoom':'')} onCancel={close} onKeyDown={e=>{if(!video){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}}>
 <div className="viewerTop"><span className="micro">{title}</span><div>{!video&&<button aria-label={zoom?'Zoom out':'Zoom in'} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut/>:<ZoomIn/>}</button>}<button aria-label="Close" onClick={close}><X/></button></div></div>
 {video?<video autoPlay playsInline controls loop src={video}/>:<>
 <div className="viewport" onPointerDown={e=>start.current=e.clientX} onPointerUp={e=>{if(!zoom&&Math.abs(e.clientX-start.current)>42)step(e.clientX>start.current?-1:1)}}>
 <img draggable={false} src={images[i]} alt={title+' | '+(i+1)}/></div>
 <div className="viewerBar"><button disabled={reader&&i===0} aria-label="Previous page" onClick={()=>step(-1)}><ArrowLeft/></button><span className="micro">{num(i+1)} / {num(images.length)}</span><button aria-label="Next page" disabled={reader&&i===images.length-1} onClick={()=>step(1)}><ArrowRight/></button></div>
 {reader&&i===images.length-1&&<a className="finish" href="#store" onClick={close}>{reader==='ember-moonlight-page'?'Get issues 1–3':'Visit the store'} <ArrowUpRight/></a>}
 </>}</dialog>
}
function Book({open,item}:{open:Open,item:Item}){
 const {pages:axis,title}=item
 const [pg,set]=useState(0)
 return <div className="publication"><div className="volume"><button key={pg} onClick={()=>open({title,images:axis,at:pg})} aria-label="Enlarge page"><img src={axis[pg]} alt={'Profile page '+(pg+1)}/></button></div>
 <div className="viewerBar"><button aria-label="Previous spread" onClick={()=>set((pg+axis.length-1)%axis.length)}><ArrowLeft/></button><span className="micro">{pg===0?'Cover':num(pg+1)} / {num(axis.length)}</span><button aria-label="Next spread" onClick={()=>set((pg+1)%axis.length)}><ArrowRight/></button></div></div>
}
function Details({item,open,next}:{item:Item,open:Open,next?:Item}){
 const {title,art,description,images,slug,format,creative,pages,video,link}=item
 const flip=creative&&pages.length>0,reader=!creative&&pages.length>0
 const key='ember-'+slug+'-page',issue=item.readerLabel
 const [saved]=useState(()=>{try{return Math.min(pages.length-1,Math.max(0,parseInt(localStorage.getItem(key)||'0',10)||0))}catch{return 0}})
 const read=(at:number)=>open({images:pages,title:[title,issue].filter(Boolean).join(' · '),at,reader:key})
 const gallery=(at:number)=>open({title,images:flip?pages:images,at})
 return <><section className="detail pad"><div className="halo" style={{backgroundImage:'url('+art+')'}}/>
 <button className="poster" onClick={()=>gallery(0)} aria-label="Enlarge artwork"><img src={art} alt={item.alt}/><Maximize2/></button>
 <div className="info"><a className="micro" href={creative?'#work':'#worlds'}>{creative?'Selected work':'Our worlds'} / {format}</a>
 <h1>{title}</h1><p>{description}</p>
 {reader&&<><CTA click={()=>read(saved)}>{saved?'Resume '+(issue.toLowerCase()||'reading')+' · '+(saved+1):issue?'Read '+issue.toLowerCase()+' free':'Read for free'}</CTA>{saved>0&&<button className="restart" onClick={()=>read(0)}>Start from page 1</button>}</>}
 {video&&<CTA click={()=>open({title,video,images:[],at:0})}>{item.useReel?'Play reel':creative?'Watch video':'Play trailer'}</CTA>}
 {!reader&&!video&&<CTA click={()=>gallery(0)}>{flip?'View publication':images.length>1?'View gallery':'Enlarge artwork'}</CTA>}
 {link&&<a className="moreLink" href={link} target="_blank" rel="noopener noreferrer">{item.linkLabel} <ArrowUpRight size={16}/></a>}
 {['escaping-lusaka','great-expectations','moonlight'].includes(slug)&&<a className="moreLink" href={'/'+slug+'.html'}>{slug==='escaping-lusaka'?'Follow production':'More about the project'} <ArrowUpRight size={16}/></a>}
 </div></section>
 {flip&&<section className="pad flip"><Head tag={slug==='axis-pro'?'Inside the profile':'Inside the publication'} title="Cover to detail"/><Book item={item} open={open}/></section>}
 {slug==='fantasia'&&video&&<video className="loop" src={video} loop muted autoPlay playsInline controls/>}
 {slug==='escaping-lusaka'&&<div className="interlude"><CTA to="behind">Behind the panels</CTA><CTA to="store">Get the poster pair</CTA></div>}
 {images.length>1&&<section className="pad artList"><Head tag={creative?'The work':'Inside the story'} title={creative?'Project gallery':'Art gallery'}/><Gallery images={images} open={open} title={title}/></section>}
 {next&&<a className="nextProject" href={'#'+next.slug}><img loading="lazy" src={next.art} alt=""/><span className="micro">Next project</span><h2>{next.title} <ArrowUpRight/></h2></a>}</>
}
function Gallery({title,images,open}:{title:string,images:string[],open:Open}){return <div className="gallery">{images.map((p,i)=><button key={p+i} onClick={()=>open({title,images,at:i})}><img loading="lazy" src={p} alt={title+' · '+(i+1)}/><Maximize2/></button>)}</div>}
function Behind({open}:{open:Open}){return <section className="pad artList behind"><Head tag={life.behindTitle} title="Behind the panels"/><p>{life.sketchText}</p><Gallery images={life.sketches} title="At the drawing board" open={open}/>{life.lines.length>0&&<><h2>Into the line work</h2><p>{life.lineText}</p><Gallery images={life.lines} title="Page studies" open={open}/></>}</section>}
function About(){
 return <><section className="feature founder"><img src={life.portrait} alt="Jeremiah Chiedza"/><div><span className="micro">Lusaka, Zambia</span><h1>{life.aboutTitle}</h1>{life.bio.split(/\n\n+/).map((p,i)=><p key={i}>{p}</p>)}<CTA to="worlds">Our worlds</CTA></div></section>
 <section className="feature"><img src={life.camera} loading="lazy" alt=""/><div><span className="micro">Emberline Creatives</span><h2>The client side</h2><p>{life.clientText}</p><CTA to="creatives">Meet Creatives</CTA></div></section></>
}
function Contact({brief}:{brief:boolean}){
 const [busy,b]=useState(false),[state,set]=useState(''),[other,toggle]=useState(false)
 const topics=brief?[...services.map(s=>s[0]),'Other']:['General enquiry','Publishing & distribution','Film & animation','Press','Collaborations']
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const f=e.currentTarget,data=Object.fromEntries(new FormData(f));b(true);set('')
  try{
   if(data.website)throw Error()
   const res=await fetch('https://formspree.io/f/mgoqpgwe',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,division:brief?'Creatives':'Studios',reason:data.topic,subject:'Emberline '+(brief?'project brief':'enquiry')+' · '+data.topic})})
   if(!res.ok)throw Error()
   set('done');f.reset()
  }catch{set('We couldn’t send your enquiry. Please try again or use the email address here.')}finally{b(false)}
 }
 return <section className="pad contact"><Globe/><div className="contactTitle"><span className="micro">Lusaka, Zambia</span><h1>{brief?'Start a project':'Let’s talk'}</h1><a href={gateway.mail||'/contact.html'}>{gateway.mail.slice(7)||'Contact details'}</a><a className="alternate" href={brief?'#contact':'#brief'}>{brief?'Enquire about Studios':'Request design work'} <ArrowUpRight size={17}/></a></div>
 {state==='done'?<div className="thanks"><Check size={34}/><h2>Thank you.</h2><p>Your {brief?'project brief':'message'} has been submitted.</p><button onClick={()=>set('')}>Send another</button></div>:
 <form action="https://formspree.io/f/mgoqpgwe" method="post" onSubmit={submit}><input name="website" hidden tabIndex={-1} autoComplete="off"/><label>Your name<input name="name" maxLength={100} required autoComplete="name"/></label><label>Email<input type="email" name="email" maxLength={254} required autoComplete="email"/></label>
 <label>{brief?'Service':'Subject'}<select name="topic" defaultValue={topics[Number(location.hash.split('/')[1])]||topics[0]}>{topics.map(s=><option key={s}>{s}</option>)}</select></label>
 <label>{brief?'Project brief':'Message'}<textarea rows={4} name="message" required maxLength={4000} placeholder={brief?'Tell us what you’re making, your timeline and budget.':'What would you like to discuss?'}/></label>
 <button disabled={busy} className="solid">{busy?'Sending…':brief?'Send brief':'Send message'} <ArrowUpRight size={18}/></button>{state&&<p role="alert">{state}</p>}</form>}</section>
}
function NavLinks({links,close}:{links:string[][],close?:()=>void}){return <div>{links.map(([label,slug])=><a key={slug} href={slug.startsWith('/')?slug:'#'+slug} onClick={close}>{label}</a>)}</div>}
export default function App(){
 const [hash,set]=useState(()=>location.hash.slice(1)||'home'),[menu,toggle]=useState(false),[view,open]=useState<Viewer|null>(null),[panel,swap]=useState(false),[scrolled,shade]=useState(false)
 const id=hash.split('/')[0],home=id==='home',item=stories.find(x=>x.slug===id)
 const creative=creativePages.includes(id)||!!item?.creative
 const items=stories.filter(x=>x.creative===creative)
 const logo=<img src={'/a/'+(creative?'Creatives':'Studios')+'-Reversed.png'} alt={creative?'Emberline Creatives':'Emberline Studios'}/>
 useEffect(()=>{
  let timer=0,finish=0
  history.scrollRestoration='manual'
  const go=()=>{const p=location.hash.slice(1)||'home';set(p);open(null);toggle(false);window.scrollTo(0,0)}
  const route=()=>{clearTimeout(timer);clearTimeout(finish);swap(true);timer=window.setTimeout(go,matchMedia('(prefers-reduced-motion:reduce)').matches?0:320);finish=window.setTimeout(()=>swap(false),780)}
  const scroll=()=>shade(window.scrollY>55)
  const esc=(e:KeyboardEvent)=>{if(e.key==='Escape')toggle(false)}
  const mouse=(e:PointerEvent)=>{
   if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   document.body.style.setProperty('--x',String(e.clientX/innerWidth-.5));document.body.style.setProperty('--y',String(e.clientY/innerHeight-.5))
  }
  go();window.addEventListener('hashchange',route);window.addEventListener('keydown',esc);window.addEventListener('scroll',scroll);window.addEventListener('pointermove',mouse);
  return()=>{window.removeEventListener('hashchange',route);window.removeEventListener('keydown',esc);window.removeEventListener('scroll',scroll);window.removeEventListener('pointermove',mouse);clearTimeout(timer);clearTimeout(finish)}
 },[])
 useEffect(()=>{document.title=home?'Emberline Studios & Creatives':(item?.title||[...mainLinks,...workLinks,['About','about'],['Contact','contact']].find(x=>x[1]===id)?.[0]||'Emberline')+' · Emberline';window.scrollTo(0,0)},[hash])
 useEffect(()=>{(window as any).gtag?.('event','page_view',{page_title:document.title,page_location:location.href,page_path:hash==='home'?'/':'/#'+hash})},[hash])
 function page(){
  if(home)return <Intro open={open}/>
  if(id==='studios'||id==='creatives')return <HomeSection creative={creative} items={items} open={open}/>
  if(item)return <Details item={item} open={open} next={items.length>1?items[(items.indexOf(item)+1)%items.length]:undefined}/>
  if(['comics','film','animation','work','worlds'].includes(id))return <Catalog id={id} items={items}/>
  if(id==='services')return <><Services/><Workflow/></>
  if(id==='store')return <Store/>
  if(id==='behind')return <Behind open={open}/>
  if(id==='about')return <About/>
  if(id==='brief'||id==='contact')return <Contact brief={id==='brief'}/>

  return <section className="pad"><h1>Emberline</h1><CTA to="home">Return home</CTA></section>
 }
 return <>
 <header className={scrolled?'scrolled':''}><a href="#home" className="brand" aria-label="Emberline home" onClick={()=>{toggle(false);if(home)window.scrollTo(0,0)}}>{logo}</a>
 <nav>{!home&&!menu&&<div className="quick micro">{(creative?[['Services','services'],['Our work','work'],['Start a project','brief']]:[['Our worlds','worlds'],['Store','store'],['Contact','contact']]).map(([s,t])=><a key={t} href={'#'+t}>{s}</a>)}</div>}
 <Sound/><button className="menu micro" aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'} onClick={()=>toggle(!menu)}>{menu?'Close':'Menu'}<i/></button></nav></header>
 {menu&&<nav className="drawer"><section><NavLinks links={mainLinks} close={()=>toggle(false)}/><NavLinks links={workLinks} close={()=>toggle(false)}/></section><div className="extra micro"><NavLinks close={()=>toggle(false)} links={[['Home','home'],['About','about'],['Contact','contact'],['News','/news.html'],['Portfolio','work']]}/></div></nav>}
 <div inert={menu} key={hash} className={'content '+(home?'front':'inside')}>{page()}
 {!home&&<footer>{!['contact','brief','desk'].includes(id)&&<div className="collab"><span className="micro">{creative?'Have a brief?':'Partnerships, press & enquiries'}</span><a href={creative?'#brief':'#contact'}>{creative?'Start a project':'Let’s talk'} <ArrowUpRight/></a></div>}
 <div className="footLinks"><a className="brand" href="#home">{logo}</a><NavLinks links={mainLinks}/><NavLinks links={workLinks}/><NavLinks links={[['About','about'],['Contact','contact'],['News','/news.html'],['Portfolio','work']]}/></div>
 <nav className="socialLine micro"><a href="/studio.html">Studio archive</a><a href="/creatives.html#pricing">Pricing</a><a href="/contact.html">Contact details</a><a href={gateway.instagram}>Instagram</a><a href={gateway.whatsapp}>WhatsApp</a></nav><div className="credits micro"><Clock/><span>© Emberline Studios Ltd.</span></div></footer>}</div>
 <Particles/>{view&&<ViewerDialog view={view} close={()=>open(null)}/>}<div className={'wipe '+(panel?'run':'')}><img src="/favicon.png" alt=""/></div>
 </>
}
