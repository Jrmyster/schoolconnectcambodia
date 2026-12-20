import fs from 'node:fs'
const read=x=>fs.readFileSync(new URL(x,import.meta.url),'utf8')
export const chapters=read('chapters.txt').trim().split('\n').map(l=>l.split('|'))
export const world='const chapters='+JSON.stringify(chapters)+';\n'+read('land.js')+'\n'+read('world.js').replace('/*ANIMALS*/',()=>read('animals.js'))
export const plates=['58','07','14'].map(f=>'data:image/webp;base64,'+read(f+'.b64'))
export const life=world+'\n'+read('film.js')+'\n'+read('display.js').replace('/*PLATES*/',()=>JSON.stringify(plates)).replace('/*TIME_CSS*/',()=>JSON.stringify(read('display.css')))
