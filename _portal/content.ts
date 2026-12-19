import {originals,cases,services} from './catalog'
export const stories=[...originals,...cases]
export const home={titles:['Studios','Creatives'],cta:['Enter our worlds','Explore our work'],links:['#studios','#creatives'],instagram:'/contact.html',whatsapp:'/contact.html',mail:'',hook:'The city is falling. Maya is still recording.',commercial:'Identity, print, digital campaigns and motion design from Lusaka, Zambia.'}
const read=(file:string)=>fetch('/cms-content/'+file+'.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).catch(()=>({}))
const str=(s:unknown,fallback:string)=>typeof s==='string'&&s.trim()?s.trim():fallback
const url=(v:any,fallback:string)=>typeof v==='string'&&/^(https:\/\/[^/]|[a-z0-9-]+\.html|#[a-z0-9-]+|\/[a-z0-9])/i.test(v)?v:fallback
const image=(v:any)=>typeof v==='string'&&/^\/assets\/cms\/(?:site-media|escaping-lusaka)\/[\w.-]+\.(png|jpe?g|webp|avif|gif)$/i.test(v)?v:''
export async function loadContent(){
 const [index,book,portal,contact]=await Promise.all([read('pages/index'),read('escaping-lusaka'),read('showcase'),read('pages/contact')])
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
 home.hook=str(portal?.hook,home.hook)
 home.commercial=str(portal?.commercial,home.commercial)
 services.forEach((service,i)=>{service[2]=str(portal?.['service_'+i],service[2])})
 return stories.map(p=>{
   const edit=portal?.[p.slug],el=p.slug==='escaping-lusaka'
   const art=image(el?book?.cover:edit?.cover)||p.art
   return {...p,title:str(edit?.title,p.title),description:str(el?book?.synopsis:edit?.description,p.description),art,
    images:art===p.art?p.images:[art,...p.images.slice(1)],featured:edit?.featured===true?1:0,hidden:edit?.hidden===true?1:0}
 })
}
