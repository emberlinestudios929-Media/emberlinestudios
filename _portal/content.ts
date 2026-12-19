import {type Item,projects,hero,products,https,str,image,video,images,list} from './catalog.ts'
export const home={
 titles:['Studios','Creatives'],cta:['Enter our worlds','Explore our work'],links:['#studios','#creatives'],
 instagram:'/contact.html',whatsapp:'/contact.html',mail:'',studio:hero([],{}),
 commercial:'',commercialTitle:'',creativeArt:'',note:''
}
export const reel={title:'',video:'',images:[] as string[],at:0}
export const services:string[][]=[],shop:string[][]=[],stories:Item[]=[]
export const life={behindTitle:'',teaser:'',sketchText:'',sketches:[] as string[],lineText:'',lines:[] as string[],portrait:'',aboutTitle:'',bio:'',camera:'',clientText:''}
async function read(file:string){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
 try{
  const r=await fetch('/cms-content/'+file+'.json',{cache:'no-cache',signal:controller.signal})
  if(!r.ok)throw Error(file)
  return (await r.json())||{}
 }catch{return null}finally{clearTimeout(timer)}
}
const url=(v:any,fallback:string)=>https(v)||(/^(?:[a-z0-9-]+\.html|#[a-z0-9-]+|\/[a-z0-9])[\w./#-]*$/i.test(str(v))?str(v):fallback)
export async function loadContent(){
 const [index,book,portal,contact,studios,creatives,store,catalog,about]=await Promise.all(
  ['pages/index','escaping-lusaka','showcase','pages/contact','studios','creatives','store','services','studio-life'].map(read))
 const mail=Object.values(contact?.page_copy||{}).find(value=>typeof value==='string'&&/^mailto:[^\s?@]+@[^\s?@]+$/i.test(value))
 if(typeof mail==='string')home.mail=mail
 const social=index?.footer_and_social_links
 home.whatsapp=url(social?.whatsapp_link,home.whatsapp)
 home.instagram=url(social?.instagram_link,home.instagram)
 const divisions=[index?.studio,index?.creatives]
 divisions.forEach((d,i)=>{
   const key=i?'creatives':'studio',title=d?.['heading_'+key],cta=d?.['text_enter_'+key],link=d?.[key+'_link']
   if(title!==['Studio','Creatives'][i])home.titles[i]=str(title,home.titles[i])
   if(cta!==['Enter Studio →','Enter Creatives →'][i])home.cta[i]=str(cta,home.cta[i])
   if(link!==key+'.html')home.links[i]=url(link,home.links[i])
 })
 reel.title=str(portal?.reelTitle,'Emberline in Motion')
 reel.video=video(portal?.reel)
 stories.push(...projects(studios,creatives,book,reel.video))
 home.studio=hero(stories,portal)
 home.commercialTitle=str(portal?.commercialTitle,'Emberline Creatives')
 home.creativeArt=image(portal?.creativeArt)||'/a/motion.webp'
 home.commercial=str(portal?.commercial)
 home.note=str(store?.note)
 shop.push(...products(store))
 for(const s of list(catalog?.services)){
  if(str(s?.title)&&image(s?.cover))services.push([str(s.title),image(s.cover),str(s.description)])
 }
 Object.assign(life,{
  behindTitle:str(about?.behindTitle),teaser:str(about?.teaser),sketchText:str(about?.sketchText),
  sketches:images(about?.sketches),lineText:str(about?.lineText),lines:images(about?.lines),
  portrait:image(about?.portrait)||'/a/jay.webp',aboutTitle:str(about?.aboutTitle,'About Emberline'),
  bio:str(about?.bio),camera:image(about?.camera)||'/a/camera.webp',clientText:str(about?.clientText)
 })
}
