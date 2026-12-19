import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {projects,products,hero,video,image} from './catalog.ts'

const data=name=>JSON.parse(readFileSync(new URL('../cms-content/'+name+'.json',import.meta.url)))
const sample={slug:'new-film',title:'New film',cover:'/a/new.webp',category:'Film',published:true}
const load=(projectsList=[],clients=[])=>projects({projects:projectsList},{projects:clients},{},'/a/site.mp4')

test('the published lists resolve to unique project routes and real files',()=>{
 const s=data('studios'),c=data('creatives'),settings=data('showcase')
 const rows=projects(s,c,data('escaping-lusaka'),settings.reel)
 assert.equal(rows.length,[...s.projects,...c.projects].filter(p=>p.published).length)
 const paths=rows.flatMap(p=>[...p.images,...p.pages,p.video])
 const about=data('studio-life')
 paths.push(...products(data('store')).map(p=>p[2]),...data('services').services.map(s=>s.cover),
  settings.studioArt,settings.creativeArt,settings.pencil,settings.reel,...about.sketches,...about.lines,about.portrait,about.camera)
 for(const path of paths.filter(Boolean))assert.ok(existsSync(new URL('..'+path,import.meta.url)),path)
})
test('a cover change reaches the gallery and selected hero without stale pencil art',()=>{
 const [p]=load([{...sample,cover:'/a/replaced.png',gallery:['/a/two.jpg','/a/one.webp']}])
 assert.deepEqual(p.images,['/a/replaced.png','/a/two.jpg','/a/one.webp'])
 const opts={heroSlug:p.slug,pencil:'/a/escaping-pencil.webp'}
 assert.equal(hero([p],opts).art,p.art)
 assert.equal(hero([p],opts).pencil,'')
 assert.equal(hero([p],{...opts,pencil:'/a/drawing.webp'}).pencil,'/a/drawing.webp')
})
test('feature order is stable, hidden, duplicate and reserved routes stay out',()=>{
 const add=slug=>({...sample,slug,featured:true})
 const rows=load([sample,add('a'),add('work'),add('b'),{...add('hidden'),published:false},add('b')],[add('b')])
 assert.deepEqual(rows.map(x=>x.slug),['a','b','new-film'])
 assert.equal(hero(rows,{heroSlug:'hidden',hook:'secret'}).hook,'')
 assert.equal(hero([],{}).slug,'worlds')
 assert.equal(load([]).length,0)
})
test('reader, publication, videos and purchases are driven by entries',()=>{
 const pages=['/a/page.jpg','/a/page2.jpg']
 const [book,client]=load([{...sample,pages,video:'/a/trailer.webm'}],[{...sample,slug:'brand',pages,useReel:true}])
 assert.deepEqual(book.pages,pages)
 assert.equal(book.video,'/a/trailer.webm')
 assert.equal(client.creative,true)
 assert.equal(client.video,'/a/site.mp4')
 assert.deepEqual(client.pages,[sample.cover,...pages])
 const product={...sample,price:'K20',link:'https://example.org/shop'}
 assert.deepEqual(products({products:[product,{...product,published:false}]}),[[sample.title,'K20',sample.cover,product.link]])
})
test('invalid and untrusted paths are ignored',()=>{
 assert.deepEqual(load([{...sample,cover:'/a/../bad.png'},null]),[])
 assert.equal(load([{...sample,link:'javascript:alert(1)'}])[0].link,'')
 assert.equal(video('/a/file.svg'),'')
 assert.equal(image('//example.org/pic.png'),'')
 assert.equal(image('/a/folder/my-photo_v1.jpg'),'/a/folder/my-photo_v1.jpg')
 assert.deepEqual(products({products:[{...sample,price:'100',link:'data:,bad'}]}),[])
})
