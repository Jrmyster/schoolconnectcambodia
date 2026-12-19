import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8')
const page=read('../../artifacts/chuy-sala/public/computing.html')
const pic=fs.readFileSync('../../artifacts/chuy-sala/public/computing.webp').toString('base64')
const addon=read("computing-link.js").replace("document.querySelector('main a[href=\"#learn/computing\"]')?.parentElement","document.querySelector('main .cxGrid a[href=\"#learn/computing\"]')?.parentElement")
const code=read('worker.template').replace('/*PAGE*/',()=>JSON.stringify(page)).replace('/*PIC*/',()=>JSON.stringify(pic)).replace('/*LINK*/',()=>JSON.stringify(addon))
fs.writeFileSync('worker.mjs',code)
