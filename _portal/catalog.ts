export type Item = {
 slug:string, title:string, creative:boolean, category:string, format:string, description:string,
 art:string, alt:string, images:string[], pages:string[], readerLabel:string, video:string,
 link:string, linkLabel:string, featured:boolean, useReel:boolean
}
export const num=(i:number)=>String(i).padStart(2,'0')
export const str=(v:unknown,fallback='')=>typeof v==='string'&&v.trim()?v.trim():fallback
export const list=(v:unknown):any[]=>Array.isArray(v)?v:[]
export function https(v:unknown){
 const s=str(v)
 if(!/^https:\/\/[^/\s]/i.test(s))return ''
 try{const u=new URL(s);return u.username||u.password?'':u.href}catch{return ''}
}
function asset(v:unknown,ext:RegExp){
 const s=str(v)
 return /^\/(?:a|assets\/cms)\/(?:[\w-]+\/)*[\w-][\w.-]*$/.test(s)&&ext.test(s)?s:''
}
export const image=(v:unknown)=>asset(v,/\.(?:png|jpe?g|webp|gif|avif)$/i)
export const video=(v:unknown)=>asset(v,/\.(?:mp4|webm)$/i)
export const images=(v:unknown)=>list(v).map(image).filter(Boolean)
const reserved='home studios worlds comics film animation behind store creatives services work brief about contact desk news'.split(' ')
export function projects(studios:any,creatives:any,book:any,reel:string){
 const seen=new Set(reserved), result:Item[]=[]
 for(const [i,data] of [studios,creatives].entries()){
  const creative=i===1
  for(const p of list(data?.projects)){
   if(p?.published!==true)continue
   const slug=str(p.slug),title=str(p.title),category=str(p.category)
   if(!title||!category||seen.has(slug)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))continue
   const el=!creative&&slug==='escaping-lusaka'
   const original='/a/escaping-original.webp'
   let art=image(p.cover)
   if(el&&(!art||art===original))art=image(book?.cover)||original
   if(!art)continue
   seen.add(slug)
   const pages=images(p.pages), gallery=images(p.gallery).filter(src=>src!==art)
   const useReel=creative&&p.useReel===true&&!video(p.video)
   result.push({slug,title,creative,category,art,alt:str(p.coverAlt,title),format:str(p.format,category),
    description:str(p.description,el?str(book?.synopsis):''),featured:p.featured===true,
    images:[art,...gallery],pages:creative&&pages.length?[art,...pages]:pages,
    readerLabel:str(p.readerLabel),useReel,video:useReel?reel:video(p.video),
    link:https(p.link),linkLabel:str(p.linkLabel,'Learn more')})
  }
 }
 return result.sort((a,b)=>Number(b.featured)-Number(a.featured))
}
export function hero(rows:Item[],settings:any){
 const selected=rows.find(x=>!x.creative&&x.slug===settings?.heroSlug)
 const item=selected||rows.find(x=>!x.creative)
 const art=(selected&&image(settings.studioArt))||item?.art||'/a/desk0.webp'
 const layer=selected?image(settings.pencil):''
 return {slug:item?.slug||'worlds',title:item?.title||'Our worlds',art,alt:item?.alt||'',
  hook:selected?str(settings.hook):'',
  pencil:layer==='/a/escaping-pencil.webp'&&art!=='/a/escaping-original.webp'?'':layer}
}
export function products(data:any){
 return list(data?.products).filter(p=>p?.published===true).map(p=>
  [str(p.title),str(p.price),image(p.cover),https(p.link)]).filter(row=>row.every(Boolean))
}
