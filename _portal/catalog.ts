export const pic=(s:string)=>s.startsWith('/assets/cms/')?s:'/a/'+s+(s.includes('.')?'':'.webp')
export type Item={slug:string,title:string,category:string,format:string,description:string,art:string,images:string[],hidden?:number,featured?:number}
export const originals:Item[]=[
 {slug:'escaping-lusaka',title:'Escaping Lusaka',category:'Comics',format:'Supernatural thriller',art:'escaping-original',images:['escaping-original','group','escaping-pencil','wilson'],description:'Something has its claws in Lusaka. As the city falls apart, Maya keeps her camera running. For her and Chola, the way out runs straight through a story they thought was only a myth.'},
 {slug:'fantasia',title:'Fantasia',category:'Comics',format:'Epic fantasy · Vol. I',art:'fantasia',images:['fantasia','fantasia-draw','temple'],description:'A knight kneels at a sealed door. On the other side lies a history that refuses to stay buried. Follow Dastan Hover into the world of the Bowery King.'},
 {slug:'kuli-kuli',title:'Kuli//Kuli',category:'Film',format:'Action · In development',art:'kuli',images:['kuli','kuli-draw'],description:'Two fighters. A live broadcast. Every move watched by a crowd hungry for the next round. Step into the Circuit through the first artwork for Kuli//Kuli.'},
 {slug:'blazing-red',title:'Blazing Red',category:'Comics',format:'Superhero · Vol. I',art:'red',images:['red','red-draw'],description:'High above San Francisco, the last light catches a flash of red. Meet Keith Jackson in the first volume of Blazing Red.'},
 {slug:'adams-road-trip',title:'Adam’s Road Trip',category:'Animation',format:'Animated short',art:'adam',images:['adam','adam-draw','turn'],description:'Windows down, a packed car and the whole road ahead. Ride along with Adam Mwale, then see how the character takes shape from every angle.'},
 {slug:'great-expectations',title:'Great Expectations',category:'Film',format:'Short drama',art:'great',images:['great','board'],description:'Mukuka chose a steady job and put his music aside. Now the silence at home is getting harder to ignore. A short film written and directed by Jeremiah Chiedza.'},
 {slug:'lazarus',title:'Lazarus Labyrinth',category:'Film',format:'Psychological science fiction',art:'lazarus',images:['lazarus','rift'],description:'A special operations team enters a place where memory is unreliable and the rules of space begin to break. Inside the labyrinth, a familiar face could be the most dangerous thing of all.'},
 {slug:'moonlight',title:'Moonlight',category:'Comics',format:'Post-apocalyptic action',art:'moon',images:['moon','read-03.jpg','splash','evie'],description:'Four unlikely allies rise against the Phantom God who rules their broken world. Start with Rebirth, the first issue of Jeremiah Chiedza’s debut manga series.'}
]
export const num=(i:number)=>String(i).padStart(2,'0')
export const axis=Array.from({length:10},(_,i)=>'axis-'+num(i+1)+'.jpg')
export const reading=Array.from({length:30},(_,i)=>'read-'+num(i+3)+'.jpg')
export const cases:Item[]=[
 {slug:'axis-pro',title:'Axis Pro Services',category:'Print',format:'Company profile',art:axis[0],images:axis,description:'How do you put workshop repairs, vehicle sales and logistics in one document? We gave each service a clear place in the profile and carried the same navy, gold and white hierarchy from cover to closing page.'},
 {slug:'in-motion',title:'Emberline in Motion',category:'Motion',format:'Motion design',art:'motion',images:['motion','post2'],description:'An eight-second motion piece built around one portrait. The orange trail leads the eye across the frame, then clears space for the type to land on the beat.'},
 {slug:'cinematic-editorial',title:'Cinematic Editorial',category:'Campaign',format:'Art direction & social design',art:'identity',images:['post4','post9','post12','post6','post14','post7','post15','post10'],description:'A type specimen cast in amber. A flower caught in motion. Each poster starts with a single image. A fixed logo position, short headlines and a shared palette hold the series together.'},
 {slug:'world-building',title:'Behind the Worlds',category:'Illustration',format:'Comic cover design',art:'temple',images:['fantasia-draw','fantasia','red-draw','red','kuli-draw','kuli'],description:'Three covers with three different rhythms. The stillness of a temple, a rooftop leap and a pair of fighters in a broadcast arena. Compare the line work with the final colour passes.'}
]
export const services=[
 ['Brand identity','identity','Logos, colour, typography and a practical guide for using the identity across print and digital.'],
 ['Graphic design','flower','Campaign concepts, launch posters, social assets and large-format graphics for the street.'],
 ['Editorial design','book','Company profiles, annual reports, brochures and print-ready publications with a clear reading order.'],
 ['Motion design','motion','Logo animation, moving posters and short films for social feeds, presentations and events.'],
 ['Illustration','pencil','Character development, cover artwork, visual storytelling and storyboards for your production.'],
 ['Web design','portal','Responsive portfolio and campaign sites with interactive art direction and motion.']
]
export const shop=[
 ['Moonlight · Issue 1','Free','read-03.jpg','ihbpd'],['Moonlight · Issues 1–3','US$7.99+','moon','Moonlight'],['Escaping Lusaka · Poster pair','US$1+','escaping-original','abuxo']
]
export const processArt=['desk0','desk1','desk2','desk3','page1','page2','wilson']
